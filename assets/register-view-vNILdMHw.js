import{P as xr,m as ql,R as Mo,n as Hn,k as go,l as Pc,a as Wo,r as Tc,v as Bc,o as Rc,p as zc,q as Oc,s as Nc,B as ca,t as Hc,M as Bo,z as Uc,h as Ti,c as Wc,g as Vc}from"./contracts-DO9YoRFR.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();function un(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function kr(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function La(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function Fa(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function Ji(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(Fa(a,e,t).map(w=>w.id)),c=n.filter(w=>w.floorId===e&&(!l||i.has(w.deviceId))),u=new Set(c.map(w=>w.id));return{alarms:c,orders:s.filter(w=>w.floorId===e&&(!l||(w.deviceId?i.has(w.deviceId):!!(w.alarmId&&u.has(w.alarmId)))))}}function Zc(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function Oa(e,t){const a=e.projects.filter(w=>t.allowedProjectIds.includes(w.id)),n=new Set(a.map(w=>w.id)),s=e.buildings.filter(w=>n.has(w.projectId)&&t.allowedBuildingIds.includes(w.id)),l=new Set(s.map(w=>w.id)),i=e.floors.filter(w=>l.has(w.buildingId)&&t.allowedFloorIds.includes(w.id)),c=new Set(i.map(w=>w.id)),u=e.zones.filter(w=>c.has(w.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(w.id)));return{projects:a,buildings:s,floors:i,zones:u,...e.projectSpaces?{projectSpaces:Zc(e,t)}:{}}}const Ps={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Gc="密码登录尚未接通。",Kc=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Yc(e){const t=Kc.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Xc=new Set(xr.filter(e=>e!=="password-username"));function Eu(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Xc;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(xr.filter(n=>a.has(n)))}let Bi;function Lu(e){Bi=e}const ta={get persistent(){return Bi?.persistent??globalThis.localStorage},get tab(){return Bi?.tab??globalThis.sessionStorage}};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function wi(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const Ro=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Vo(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function Ri(e,t){const a=Ro(e.names.at(-1));if(a===t)return!0;const n=Vo(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Vo(a))}function Jc(e,t){const a=e.names.slice(0,-1).map(Ro);function n(l){let i=t;for(const c of l){if(!i.startsWith(c))return!1;i=i.slice(c.length).replace(/^\//,"")}return Ri(e,i)}function s(l){let i=t;for(const c of[...l].reverse()){if(!i.endsWith(c))return!1;i=i.slice(0,-c.length).replace(/\/$/,"")}return Ri(e,i)}return a.some((l,i)=>{const c=a.slice(i);return n(c)||s(c)})}function Qc(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Vo(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function ed(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(w=>Ri(w,n));if(s.length)return s;const l=e.filter(w=>Jc(w,n));if(l.length)return l;const i=a.join(""),c=w=>Ro(w.names.at(-1)),u=e.some(w=>w.level==="floor")?Qc(a):[];return e.filter(w=>{const p=c(w),r=w.names.slice(0,-1).map(Ro),f=r.join("");function h(y){const E=y.indexOf(r[0]??""),g=r[1];return E>=0&&g?y.every((S,C)=>C===E||(/^\d+$/.test(S)?g===S:g.includes(S))):y.every(S=>/^\d+$/.test(S)?r.includes(S):f.includes(S))}if(a.includes(p)&&h(a.filter(y=>y!==p)))return!0;if(u.length){if(w.level==="floor")return u.some(y=>(w.floorNumber===y.number||Vo(p)===y.number)&&h(y.parents));if(Vo(i)!==void 0)return!1}const k=Ro(w.place??"");return p.includes(i)||k&&k.includes(i)?!0:a.length>1&&a.some(y=>p.includes(y)||k.includes(y))&&a.every(y=>p.includes(y)||f.includes(y)||k.includes(y))})}const td={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function ad(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Ee(e,t=16,a=""){const n=ad(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${td[e]}</svg>`}const Gs="pacom.web.spaceScope.v1";function nd(){try{if(ta.tab){const e=ta.tab.getItem(Gs);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let Ts;function nn(){return Ts??=nd()}function ya(e){Ts=e;try{ta.tab&&ta.tab.setItem(Gs,JSON.stringify(e))}catch{}return Ts}function od(){try{return!!ta.tab.getItem(Gs)}catch{return!1}}function Al(){Ts={level:"all-projects"};try{ta.tab&&ta.tab.removeItem(Gs)}catch{}}function Qi(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function oa(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function sd(e){const t=Oa(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(E=>({key:"project:"+E.id,names:[E.name],level:"project",place:[E.province,E.city,E.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(E=>[E.id,E.name])),l=new Map(t.buildings.map(E=>[E.id,{key:["building",E.projectId,E.id].join(":"),names:[s.get(E.projectId),E.name],parent:"project:"+E.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),c=a==="floor"?[...t.floors].sort((E,g)=>+(g.kind==="roof")-+(E.kind==="roof")||Number(wi(g))-Number(wi(E))).map(E=>{const g=l.get(E.buildingId);return{key:"floor:"+g.key.slice(9)+":"+E.id,names:[...g.names,E.name],parent:g.key,level:"floor",floorNumber:wi(E),alarm:i.has(E.id)}}):[],u={key:"all",level:"all",names:["全部项目"]},w=[],p=new Map;if(e.includeProjectSpaces&&a!=="project")for(const E of t.projectSpaces??[]){const g="space:"+E.id,S=[s.get(E.projectId),E.name];w.push({key:g,names:S,parent:"project:"+E.projectId,level:"building"}),p.set(g,{projectId:E.projectId,id:E.id});for(const C of E.kind==="shared-underground"?E.floors:[]){const $="space-floor:"+C.id;w.push({key:$,names:[...S,C.name],parent:g,level:"floor",floorNumber:String(C.level)}),p.set($,{projectId:E.projectId,id:E.id,floorId:C.id})}}const r=[u,...n,...a==="project"?[]:l.values(),...c,...w],f=new Map(r.map(E=>[E.key,E])),h=new Map;for(const E of r){if(!E.parent)continue;const g=h.get(E.parent);g?g.push(E):h.set(E.parent,[E])}const k=e.scope??nn();let y=oa(k);return a==="project"&&k.level!=="all-projects"&&(y="project:"+k.projectId),a==="building"&&k.level==="floor"&&(y=["building",k.projectId,k.buildingId].join(":")),{choices:r,byKey:f,children:h,spaceTargets:p,roots:[u,...n],selected:f.get(y)??u,granularity:a,projectCount:n.length}}function Si({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Ir(e,t){const a=r=>r.names.at(-1);function n(r,f=""){const h=r.key===e.selected.key,k=e.children.has(r.key),y=r.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",E=k?`<span class="pacom-space-chevron" aria-hidden="true">${Ee("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${h?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(r.key)}" aria-current="${h}" tabindex="-1"${k?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(r))}${y}</span>${f?"<small>"+o(f)+"</small>":""}</span>${E}
    </button></div>`}function s(r,f,h){const k=h?o(a(h)):"项目",y=r==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回上一级">${Ee("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${r}" data-pane-path="${o(h?.key??"root")}" ${t.column===r?"data-shown":""}>
      <div class="pacom-space-pop-label">${y}<span role="heading" aria-level="2">${k}</span></div>${f.map(E=>n(E)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let c,u=!0;if(t.query.trim()){const r=ed(e.choices,t.query),f={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},h=new Set(r.map(g=>g.level==="building"&&e.spaceTargets.has(g.key)?"共用区域":f[g.level])),k=h.size===1?[...h][0]:"搜索结果",y=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";c=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${r.length?k+" "+r.length:y}</div>
      ${r.map(g=>n(g,g.names.slice(0,-1).join(" / ")||(g.place&&!a(g).includes(t.query.trim())?g.place:""))).join("")}</div>`;const E=e.byKey.get(t.searchRoot??"");if(!E)return c;u=E.level==="project"}else c=s("project",e.roots);if(!l||!e.children.has(l.key))return c;const w=u?s("building",e.children.get(l.key),l):"",p=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return c+w+p}function id(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((c,u)=>u<n.length-1?`<span class="pacom-path-muted">${o(c)}</span>`:o(c)).join(" ｜ "),i=t.spaceTargets.size?"搜索项目或空间":t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${Ee("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Ee("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Ee("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Ir(t,a)}</div></div>`:""}
    </div>`}function ho(){let e,t,a=!1,n=!1,s=!1,l=!1,i,c,u=null,w="",p;const r=new Map;let f,h=!1,k;function y(E){E?.querySelectorAll("[data-pane-path]").forEach(g=>{g.getClientRects().length&&r.set(g.dataset.panePath,g.scrollTop)})}return{deferWhileComposing(E){return!h||!c?.isConnected?!1:(k=E,!0)},render(E){f?.abort(),i=void 0,h=!1,k=void 0;const g=typeof document>"u"?null:document.activeElement,S=a&&E.isOpen?c:void 0;u&&g===u&&!E.isOpen&&(n=!0),S?y(S):r.clear();const C=S?.querySelector("[data-search-results]")?.scrollTop??0;if(r.set("results",C),w="",g&&S?.contains(g)){const $=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(K=>g.hasAttribute(K));w=$?"["+$+'="'+CSS.escape(g.getAttribute($)??"")+'"]':"[data-global-space-search]"}return c=void 0,p=a&&E.isOpen&&typeof HTMLInputElement<"u"&&g instanceof HTMLInputElement&&g.hasAttribute("data-global-space-search")?[g.selectionStart??0,g.selectionEnd??0]:void 0,e=sd(E),!a||!E.isOpen?t=Si(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...Si(e),query:t.query}),a=E.isOpen,id(E,e,t)},bind(E,g){const S=E.querySelector("button.pacom-path-trigger");u=S,n&&S&&(S.focus({preventScroll:!0}),n=!1),S?.addEventListener("pointerdown",v=>{l=v.pointerType==="mouse"}),S?.addEventListener("click",v=>{v.stopPropagation(),s=v.detail===0,g.onToggle()});function C(v){g.onPick(ya(Qi(v.key)))}const $=E.querySelector('[data-role="global-space-pop"]');if(E.querySelectorAll("[data-global-space-pick]").forEach(v=>{$?.contains(v)||v.addEventListener("click",D=>{D.stopPropagation();const ne=e.byKey.get(v.dataset.globalSpacePick);ne&&(i?.(!1),C(ne))})}),!a||!S)return;const K=$?.querySelector("[data-global-space-search]"),U=$?.querySelector(".pacom-space-pop-cols");if(!$||!K||!U)return;c=$,$.toggleAttribute("data-keyboard-focus",s),f=new AbortController;const{signal:Q}=f;function se(){h=!1;const v=k;k=void 0,v&&queueMicrotask(()=>{E.isConnected&&v()})}function m(v=!1){Q.aborted||(f?.abort(),i=void 0,a=!1,c=void 0,g.onDismiss(),se(),$.remove(),S.setAttribute("aria-expanded","false"),v&&S.focus({preventScroll:!0}))}i=m,$.addEventListener("pointerdown",()=>{s=!1,$.removeAttribute("data-keyboard-focus")});const N=$.querySelector("[data-clear-space-search]"),H=e.children.size?e.granularity==="floor"&&e.choices.some(v=>v.level==="floor")?3:2:1,V=window.matchMedia("(any-hover: hover)");function fe(){const v=S.getBoundingClientRect(),D=window.visualViewport,ne=D?.width??innerWidth,ce=D?.height??innerHeight,Le=D?.offsetLeft??0,Ze=D?.offsetTop??0;if(v.bottom<=Ze||v.top>=Ze+ce||v.right<=Le||v.left>=Le+ne){m();return}const q=Math.max(0,ne-16),ee=U.children.length,ae=q<520,ge=Math.min(q,!ae&&H>1?520:400),re=Math.max(Le+8,Math.min(v.left,Le+ne-8-ge)),be=Math.min(Le+ne-8-re,400+(H-1)*240),R=H>1?Math.min(240,Math.max(140,(be-400)/(H-1))):0,A=Math.min(400,be-R*(H-1)),me=ae?ge:A+R*(ee-1),P=Ze+ce-v.bottom-14,ie=v.top-Ze-14,Fe=P<220&&ie>P;$.toggleAttribute("data-narrow",ae),$.toggleAttribute("data-stacked",ae&&(V.matches||l)),$.toggleAttribute("data-up",Fe),U.dataset.columns=String(ee),U.style.setProperty("--pacom-picker-first",A+"px"),U.style.setProperty("--pacom-picker-child",R+"px"),U.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((Fe?ie:P)-K.parentElement.offsetHeight)/H))+"px"),$.style.width=me+"px",$.style.maxHeight=Math.max(0,Fe?ie:P)+"px";const ut=(!D||D.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");$.style.left=ut?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${ge+8}px))`:re+"px",$.style.top=(Fe?v.top-6-$.offsetHeight:v.bottom+6)+"px";const Ke=new Set(Array.from(U.children).filter(rt=>rt.getClientRects().length).map(rt=>rt.dataset.panePath));U.querySelectorAll("[aria-expanded]").forEach(rt=>{rt.setAttribute("aria-expanded",String(Ke.has(rt.dataset.globalSpacePick)))})}function Se(v=U){return[...v.querySelectorAll(".pacom-space-pop-item")].filter(D=>D.getClientRects().length)}function Ie(v,D=!1,ne=!0){if(!v||(U.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(q=>{q.tabIndex=-1}),v.tabIndex=0,D&&v.focus({preventScroll:!0}),!ne))return;const ce=v.closest(".pacom-space-pop-col"),Le=v.getBoundingClientRect(),Ze=ce.getBoundingClientRect();Le.top<Ze.top?ce.scrollTop+=Le.top-Ze.top:Le.bottom>Ze.bottom&&(ce.scrollTop+=Le.bottom-Ze.bottom)}function ve(){for(const v of U.querySelectorAll(".pacom-space-pop-col")){const D=r.get(v.dataset.panePath??"results");D!==void 0&&(v.scrollTop=D)}}function Re(v=!1,D){y($);const ne=document.activeElement,ce=ne?.closest("[data-global-space-pick]"),Le=U.contains(ne),Ze=document.createElement("template");Ze.innerHTML=Ir(e,t);const q=Array.from(Ze.content.children);for(const[re,be]of q.entries()){const R=U.children[re];R?R.dataset.panePath!==be.dataset.panePath||R.dataset.query!==be.dataset.query?R.replaceWith(be):R.toggleAttribute("data-shown",be.hasAttribute("data-shown")):U.append(be)}for(;U.children.length>q.length;)U.lastElementChild.remove();for(const re of U.querySelectorAll("[data-global-space-pick]")){const be=re.dataset.globalSpacePick===e.selected.key;re.setAttribute("aria-current",String(be)),re.closest(".pacom-space-choice").classList.toggle("is-active",be)}N.hidden=!t.query,fe(),ve();const ee=Se(),ae=D&&ee.find(re=>re.dataset.globalSpacePick===D)||v&&ee.find(re=>re.closest("[data-shown]"))||ee.find(re=>re===ce)||ee.find(re=>re.getAttribute("aria-current")==="true")||ee[0],ge=v||Le&&!U.contains(document.activeElement);Ie(ae,ge,ge)}function qe(v,D,ne){const ce=e.children.has(v.key);if(!ce&&ne!=="hover")return;const Le=!!D.closest("[data-search-results]"),Ze=ne==="confirm"?void 0:Le?ce?v.key:void 0:t.searchRoot;let q=t.project,ee=t.building,ae=t.column;if(v.level==="project"||v.level==="all")q=ce?v.key:"",(ne!=="hover"||q!==t.project||Ze!==t.searchRoot)&&(ee="",ae=ce?"building":"project");else if(v.level==="building")q=v.parent,ee=ce?v.key:"",ae=ce?"floor":"building";else if(Le&&ne==="hover")q="",ee="",ae="project";else return;ne==="hover"&&q===t.project&&ee===t.building&&ae===t.column&&Ze===t.searchRoot||(ne==="confirm"&&(K.value=t.query=""),Object.assign(t,{project:q,building:ee,column:ae,searchRoot:Ze}),Re(ne!=="hover",ne==="confirm"?v.key:void 0))}function F(v){const D=e.byKey.get(v.dataset.globalSpacePick);if(!D)return;const ne=e.spaceTargets.get(D.key);if(ne){!ne.floorId&&e.children.has(D.key)?qe(D,v,"confirm"):(m(!0),g.onProjectSpace?.(ne.id,ne.floorId));return}if(e.children.has(D.key)){const ce=e.selected.key!==D.key||oa(nn())!==D.key;e.selected=D,qe(D,v,"confirm"),ce&&C(D)}else n=!0,m(!0),C(D)}function z(v){const D=v==="project"?t.project:t.building;D===t.searchRoot&&(t.searchRoot=void 0),t.column=v,t.building="",v==="project"&&(t.project=""),Re(!0,D)}let Z,Y;function Ce(){clearTimeout(Y),Z=void 0}$.addEventListener("pointermove",v=>{if(v.pointerType!=="mouse"||v.buttons||h)return;l||(l=!0,!V.matches&&$.hasAttribute("data-narrow")&&fe());const D=v.target.closest("[data-global-space-pick]")??void 0;D!==Z&&(Ce(),D&&(Z=D,Y=setTimeout(()=>{const ne=e.byKey.get(D.dataset.globalSpacePick);!Q.aborted&&D.isConnected&&D.matches(":hover")&&ne&&qe(ne,D,"hover")},120)))}),$.addEventListener("pointerleave",Ce),$.addEventListener("pointerdown",Ce),Q.addEventListener("abort",Ce,{once:!0}),$.showPopover?.(),fe();const Te=Se();if(Ie(Te.find(v=>v.getAttribute("aria-current")==="true")??Te[0]),ve(),w){const v=$.querySelector(w);v?.matches(".pacom-space-pop-item")&&v.getClientRects().length?Ie(v,!0):(v?.getClientRects().length?v:K).focus({preventScroll:!0})}p&&K.setSelectionRange(...p);function tt(){!h&&t.query!==K.value&&(Ce(),t={...Si(e),query:K.value},Re())}K.addEventListener("compositionstart",()=>{h=!0}),K.addEventListener("compositionend",()=>{se(),tt()}),K.addEventListener("input",tt),$.addEventListener("click",v=>{v.stopPropagation();const D=v.target.closest("button");if(!D)return;if(D.hasAttribute("data-close-space"))return m(!0);if(D.hasAttribute("data-clear-space-search")){K.value="",tt(),K.focus();return}const ne=D.dataset.spaceBack;if(ne==="project"||ne==="building")return z(ne);D.hasAttribute("data-global-space-pick")&&F(D)}),$.addEventListener("keydown",v=>{if(Ce(),v.isComposing||h||v.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(v.key)&&(s=!0,$.setAttribute("data-keyboard-focus","")),v.key==="Escape"||v.key==="Tab"&&v.shiftKey&&v.target===K){v.preventDefault(),v.stopPropagation(),m(!0);return}const D=v.target;if(D===K){if(v.key==="Enter"&&t.query.trim()){const ae=Se(U.querySelector("[data-search-results]")??U);ae.length===1&&(v.preventDefault(),F(ae[0]));return}if(v.key!=="ArrowDown"&&v.key!=="ArrowUp")return}const ne=D.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),ce=D.closest(".pacom-space-pop-col");if(v.key==="ArrowRight"&&ne){const ae=e.byKey.get(ne.dataset.globalSpacePick);ae&&e.children.has(ae.key)&&(v.preventDefault(),qe(ae,ne,"right"));return}if(v.key==="ArrowLeft"&&ce&&!ce.hasAttribute("data-search-results")){const ae=ce.dataset.spaceColumn==="floor"?"building":ce.dataset.spaceColumn==="building"?"project":void 0;ae&&(v.preventDefault(),z(ae));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(v.key))return;const Le=Se(ce??U);if(!Le.length)return;v.preventDefault();const Ze=ne?Le.indexOf(ne):-1,q=Le.length-1,ee=v.key==="Home"?0:v.key==="End"?q:v.key==="ArrowDown"?Math.min(q,Ze+1):Ze<0?q:Math.max(0,Ze-1);Ie(Le[ee],!0)});const te=v=>{v.target instanceof Node&&!$.contains(v.target)&&!S.contains(v.target)&&m()};document.addEventListener("focusin",te,{signal:Q}),document.addEventListener("pointerdown",te,{capture:!0,signal:Q});const de=()=>{if(fe(),!Q.aborted&&!Se().some(v=>v.tabIndex===0)){const v=Se();Ie(v.find(D=>D.getAttribute("aria-current")==="true")??v[0],!!U.contains(document.activeElement))}};window.addEventListener("resize",de,{signal:Q}),document.addEventListener("transitionend",v=>{!$.contains(v.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(v.propertyName)&&de()},{capture:!0,signal:Q}),window.visualViewport?.addEventListener("resize",de,{signal:Q}),window.visualViewport?.addEventListener("scroll",fe,{signal:Q}),document.addEventListener("scroll",v=>{$.contains(v.target)||fe()},{capture:!0,signal:Q});const Oe=new IntersectionObserver(v=>{v.some(D=>!D.isIntersecting)&&m()});Oe.observe(S);const je=new MutationObserver(()=>{$.isConnected||f?.abort()});je.observe(E.ownerDocument.body,{childList:!0,subtree:!0}),Q.addEventListener("abort",()=>{je.disconnect(),Oe.disconnect()},{once:!0})}}}function ld(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,c)=>{const u=t.get(i);if(u&&u.expiresAt>Date.now())return u.promise;const w={promise:c(),expiresAt:1/0};return t.set(i,w),w.promise.then(()=>{w.expiresAt=Date.now()+a},()=>{t.get(i)===w&&t.delete(i)}),w.promise};return{adapter:new Proxy(e,{get(i,c,u){if(c==="subscribeFloorEvents")return(p,r,f,h)=>i.subscribeFloorEvents(p,k=>((k.type==="telemetry.updated"||k.type==="device.connectivity")&&t.delete(`getFloorDevices:${p}`),k.type==="alarm.changed"&&(t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`)),r(k)),()=>{t.delete(`getFloorDevices:${p}`),t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`),f?.()},h);if(c==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(c==="getFloorDevices")return p=>s(`getFloorDevices:${p}`,()=>i.getFloorDevices(p));if(c==="listAlarms")return p=>s(`listAlarms:${p}`,()=>i.listAlarms(p));if(c==="listWorkOrders")return p=>s(`listWorkOrders:${p}`,()=>i.listWorkOrders(p));const w=Reflect.get(i,c,u);if(typeof w=="function"){const p=String(c),r=p.startsWith("get")||p.startsWith("list")||p.startsWith("subscribe")||p.startsWith("preview");return(...f)=>{r||n();const h=w.apply(i,f);return!r&&h instanceof Promise?h.finally(n):h}}return w}}),clear:n}}const Zo=new WeakMap;function Bs(e,t){const a=document.activeElement,n=a&&Zo.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function jr(e){const t=Zo.get(e);Zo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function rd(e){if(e){e.addEventListener("pointerdown",()=>{Zo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>jr(e),0)})}}function en(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,Zo.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,jr(e),s(l)}),e.addEventListener("input",s)}const Er=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",cd=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Ml=365,dd=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function Lr(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function Rs(e){return e.id||JSON.stringify(e.dataset)}function el(e){const t=new Map;for(const a of e.querySelectorAll(Er)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:Rs(s.parentElement),bounds:Lr(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?Rs(l):void 0,scrollLeft:a.scrollLeft})}return t}function vo(e,t=el(e)){for(const a of e.querySelectorAll(Er)){const n=a.querySelector(dd);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(h=>Rs(h)===s.focused)?.focus({preventScroll:!0})),!s||s.button===Rs(n))continue;l.getAnimations?.().forEach(f=>f.cancel());const i=s.bounds,c=Lr(l,a);if(!i.width||!c.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const u=i.x-c.x,w=i.y-c.y,p=c.width-i.width-u,r=c.height-i.height-w;l.animate(cd.map(([f,h])=>({offset:f/Ml,left:u*(1-h)+"px",right:p*(1-h)+"px",top:w*(1-h)+"px",bottom:r*(1-h)+"px"})),{duration:Ml,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),c=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:c})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const _l=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Fl(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function pd(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(_l))(s.scrollLeft||s.scrollTop)&&n.set(Fl(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(_l)){const i=n.get(Fl(l));i&&l.scrollTo(i)}s.scrollTop=a}}const _a={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Na(e,t,a){const n=_a[t],s=JSON.stringify(a.scrollContext??[]),l=pd(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?el(e):new Map,c=document.activeElement,u=c?.closest('[role="tablist"]'),w=u&&e.contains(u)?{label:u.getAttribute("aria-label"),index:[...u.querySelectorAll(Cr)].indexOf(c)}:void 0,p=c?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(c),r=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const f=e.querySelector(`#${t}-content`);f&&(f.dataset.scrollKey=s,l?.(f)),ud(e,w),vo(e,i);const h=e.querySelector(".pacom-unified-rail"),k=h?.querySelector('[aria-current="true"]');h?.addEventListener("focusin",y=>{y.target instanceof HTMLElement&&zs(h,y.target,!0)}),h&&k&&(p&&k.focus({preventScroll:!0}),zs(h,k,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function zs(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),c=a?parseFloat(getComputedStyle(e).paddingLeft):0,u=(w,p,r,f)=>w<r?w-r:Math.max(0,p-f);if(n){const w=l.left+e.clientLeft;e.scrollLeft+=u(i.left,i.right,w+c,w+e.clientWidth-c)}if(s){const w=l.top+e.clientTop;e.scrollTop+=u(i.top,i.bottom,w+c,w+e.clientHeight-c)}}const Cr='button[role="tab"]:not(:disabled)';function ud(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(Cr)],s=u=>n.forEach(w=>{w.tabIndex=w===u?0:-1}),l=n.find(u=>u.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),c=i&&n[t.index]||l;s(c),c&&(i&&c.focus({preventScroll:!0}),zs(a,c)),a.addEventListener("focusout",u=>{(!(u.relatedTarget instanceof Node)||!a.contains(u.relatedTarget))&&s(n.find(w=>w.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",u=>{const w=n.indexOf(u.target);if(w<0||u.altKey||u.ctrlKey||u.metaKey)return;let p;switch(u.key){case"ArrowLeft":p=(w+n.length-1)%n.length;break;case"ArrowRight":p=(w+1)%n.length;break;case"Home":p=0;break;case"End":p=n.length-1;break;default:return}u.preventDefault(),s(n[p]);const r=n[p];r&&(r.focus({preventScroll:!0}),zs(a,r))})}}const xi=["org_admin","project_admin","operator","space_user"],md=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function bt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ki(e){return e?e.slice(0,16).replace("T"," "):"—"}function $s(e){return e==="deployment"?"系统部署":"运行设置"}async function fd(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,c=a.scope.canViewAuditLogs,u=i||a.role==="operator",w=a.scope.deploymentAccess==="project-directory",p=!w&&a.role!=="space_user";let r="profile";const f=t.mode==="live";let h=[],k=[],y=[],E={state:"loaded"},g={state:"loaded"},S={state:"loaded"};function C(je,v){const{status:D,detail:ne}=La(je);return D==="forbidden"?{state:"forbidden",message:`无权查看${v}（403）`}:{state:"error",message:`${v}加载失败：${ne}`}}let $="",K="all",U="all",Q="all",se=!1,m=!1,N="",H=a.displayName,V=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"空间用户",fe=f?"":"138-0013-8072",Se="",Ie="";const ve={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Re(je){const[v,D,ne,ce]=await Promise.allSettled([je?t.getSession():Promise.resolve(null),p?t.listOrgMembers():Promise.resolve([]),u?t.listOverrides():Promise.resolve([]),c?t.listAuditLogs():Promise.resolve([])]);D.status==="fulfilled"?(h=D.value,E={state:"loaded"}):(h=[],E=C(D.reason,"成员列表")),ne.status==="fulfilled"?(k=ne.value,g={state:"loaded"}):(k=[],g=C(ne.reason,"限时提权记录")),ce.status==="fulfilled"?(y=ce.value,S={state:"loaded"}):(y=[],S=C(ce.reason,"审计日志")),je&&v.status==="fulfilled"&&v.value&&(a=v.value,n(v.value))}async function qe(){await Re(!0),de()}await Re(!1);function F(){const je=["profile"];return p&&je.push("members","roles"),u&&je.push("overrides"),c&&je.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${je.map(v=>{const D=ve[v],ne=v==="overrides"?k.filter(ce=>ce.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${r===v}" data-anav="${v}">
                  ${Ee(D.icon,16)}
                  <span>${D.label}</span>
                  ${ne>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ne}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function z(){return r==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':r==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':r==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function Z(){const je=a.scope.activeOverrides.filter(D=>D.status==="active"),v=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${bt(a.roleLabel)}</span>
        </div>
        ${f?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${bt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${bt(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${bt(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${bt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${bt(H)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${bt(V)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${bt(fe)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${bt(v)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${bt(w?"按云平台授权查看项目和空间目录。":ql[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${bt(a.roleLabel)}</span>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">当前写权限状态</span>
              <span class="pacom-setting-desc">写权限独立授予，绝不隐含在只读访问中</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <span class="pacom-badge ${a.scope.canControlDevices?"pacom-badge--online":"pacom-badge--neutral"}">设备控制：${a.scope.canControlDevices?"允许":"无"}</span>
              ${w?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${je.length>0?je.map(D=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${bt($s(D.module))}（${D.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${bt(D.approvedBy)} ｜ 到期时间：${bt(ki(D.expiresAt))} ｜ 事由：${bt(D.reason)}</span>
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
    `}function Y(){if(E.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${bt(E.message??"成员列表加载失败")}</div>`;const je=$.trim().toLowerCase(),v=h.filter(D=>K!=="all"&&D.role!==K?!1:je?`${D.displayName} ${D.email} ${D.roleLabel} ${D.scopeSummary}`.toLowerCase().includes(je):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${bt($)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${K==="all"?"selected":""}>全部角色（${h.length}）</option>
            ${xi.map(D=>`<option value="${D}" ${K===D?"selected":""}>${bt(Mo[D])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${v.length} / ${h.length} 人</span>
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
              ${v.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':v.map(D=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${bt(D.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${bt(D.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${bt(D.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${D.role==="org_admin"||D.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${bt(D.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${bt(D.scopeSummary)}</span></td>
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
    `}function Ce(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${xi.map(je=>{const v=E.state==="loaded"?h.filter(D=>D.role===je).length+" 人":E.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${bt(Mo[je])}</span>
                  <span class="pacom-setting-desc">${bt(ql[je])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${v}</span>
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
                ${md.map(je=>`
                  <tr>
                    <td><strong style="font-weight:450;">${bt(je.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${je.org_admin.tone}">${bt(je.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${je.project_admin.tone}">${bt(je.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${je.operator.tone}">${bt(je.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${je.space_user.tone}">${bt(je.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Te(){return g.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${bt(g.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${k.filter(v=>v.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${k.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${k.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:k.map(v=>`
                          <tr>
                            <td><strong style="font-weight:450;">${bt(v.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${bt($s(v.module))}</span></td>
                            <td>
                              <div>${v.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${bt(ki(v.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${bt(v.approvedBy)}</div>
                              <div class="pacom-row-sub">${bt(v.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${v.status==="active"?"pacom-badge--online":v.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${v.status==="active"?"生效中":v.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${v.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${bt(v.id)}">提前收回</button>`:`<span class="pacom-row-sub">${v.revokedBy?`${bt(v.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function tt(){if(S.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${bt(S.message??"审计日志加载失败")}</div>`;const je=y.filter(v=>{if(U==="success"&&v.result!=="success"||U==="denied"&&v.result==="success")return!1;if(Q!=="all"){const D=`${v.action} ${v.target}`.toLowerCase();if(Q==="control"&&!D.includes("control")&&!D.includes("scene")||Q==="alarm"&&!D.includes("alarm")&&!D.includes("work")||Q==="deploy"&&!D.includes("deploy")&&!D.includes("plan")&&!D.includes("hardware")&&!D.includes("project")&&!D.includes("building")&&!D.includes("floor")&&!D.includes("zone")||Q==="settings"&&!D.includes("settings")||Q==="override"&&!D.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${Q==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${Q==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${Q==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${Q==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${Q==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${Q==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${U==="all"}" data-audit-filter="all">全部（${y.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${U==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${U==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${je.length} 条只读记录</span>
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
              ${je.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':je.map(v=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${bt(v.action)}</div>
                            ${v.detail?`<div class="pacom-row-sub">${bt(v.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${bt(v.target)}</code></td>
                          <td>
                            <div>${bt(v.actor)}</div>
                            <div class="pacom-row-sub">${bt(Mo[v.role]??v.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${bt(ki(v.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${v.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${v.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function te(){const je=[];if(se&&l){const v=a.role==="org_admin"?xi:["project_admin","operator","space_user"];je.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${N?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${bt(N)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${v.map(D=>`<option value="${D}" ${D==="space_user"?"selected":""}>${bt(Mo[D])}</option>`).join("")}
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
        </div>`)}if(m&&i){const v=h.filter(D=>D.role==="operator");je.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${N?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${bt(N)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${v.length===0?'<option value="">暂无运营人员</option>':v.map(D=>`<option value="${bt(D.userId)}">${bt(D.displayName)}（${bt(D.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${bt(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${v.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return je.join("")}function de(){const je=ve[r],v=z();Na(e,"account",{scrollContext:[r],menu:F(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${bt(a.roleLabel)}</span>`,dialogs:te(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${v?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${je.label}</h2>
                  <p class="pacom-unified-subtitle">${je.subtitle}</p>
                </div>
                ${v?`<div class="pacom-unified-head-actions">${v}</div>`:""}
              </div>
              ${Se?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${bt(Se)}</span></div>`:""}
              ${Ie?`<div class="pacom-alert-banner">${bt(Ie)}</div>`:""}
              ${r==="profile"?Z():r==="members"?Y():r==="roles"?Ce():r==="overrides"?Te():tt()}
            </div>
          </div>`}),Oe()}function Oe(){e.querySelectorAll("[data-anav]").forEach(v=>{v.addEventListener("click",()=>{r=v.dataset.anav??"profile",Se="",Ie="",de()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",v=>{v.preventDefault();const D=new FormData(v.currentTarget);H=String(D.get("displayName")??"").trim()||a.displayName,V=String(D.get("jobTitle")??"").trim()||V,fe=String(D.get("phone")??"").trim()||fe,Se=`已保存个人资料：${H}（${V}）｜ ${fe}`,de()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{se=!0,m=!1,N="",de()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{m=!0,se=!1,N="",de()}),e.querySelectorAll("[data-close-modals]").forEach(v=>{v.addEventListener("click",()=>{se=!1,m=!1,N="",de()})}),e.querySelectorAll("[data-modal-scrim]").forEach(v=>{v.addEventListener("click",D=>{D.target===v&&(se=!1,m=!1,N="",de())})});const je=e.querySelector("[data-member-search]");en(je,v=>{const D=v.currentTarget,ne=D.selectionStart??D.value.length;$=D.value,de();const ce=e.querySelector("[data-member-search]");ce&&(ce.focus(),ce.setSelectionRange(ne,ne))}),e.querySelector("[data-role-filter]")?.addEventListener("change",v=>{K=v.currentTarget.value,de()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async v=>{v.preventDefault(),N="",Ie="";const D=v.currentTarget;if(D.inert)return;const ne=new FormData(D);D.inert=!0;try{const ce=await t.inviteOrgMember(String(ne.get("email")??""),String(ne.get("role")));se=!1,N="",Se=`已向 ${ce.email} 发送「${ce.roleLabel}」邀请。`,await qe()}catch(ce){if(N=ce instanceof Error?ce.message:String(ce),D.isConnected){const Le=D.querySelector('[data-role="account-modal-error"]'),Ze=Le??document.createElement("div");Ze.className="pacom-alert-banner",Ze.setAttribute("role","alert"),Ze.setAttribute("data-role","account-modal-error"),Ze.textContent=N,Le||D.querySelector(".dep-modal-body")?.prepend(Ze)}}finally{D.inert=!1,N&&D.isConnected&&D.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async v=>{v.preventDefault(),N="",Ie="";const D=v.currentTarget;if(D.inert)return;const ne=new FormData(D);D.inert=!0;try{const ce=await t.grantOverride({targetUserId:String(ne.get("targetUserId")??""),module:String(ne.get("module")??"deployment"),durationHours:Number(ne.get("durationHours")??8),reason:String(ne.get("reason")??"")});m=!1,N="",Se=`已为「${ce.targetUserName}」开启「${$s(ce.module)}」${ce.durationHours} 小时限时修改权，到期自动收回。`,await qe()}catch(ce){if(N=ce instanceof Error?ce.message:String(ce),D.isConnected){const Le=D.querySelector('[data-role="account-modal-error"]'),Ze=Le??document.createElement("div");Ze.className="pacom-alert-banner",Ze.setAttribute("role","alert"),Ze.setAttribute("data-role","account-modal-error"),Ze.textContent=N,Le||D.querySelector(".dep-modal-body")?.prepend(Ze)}}finally{D.inert=!1,N&&D.isConnected&&D.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(v=>{v.addEventListener("click",async()=>{const D=v.dataset.revokeOverride;if(D){Ie="";try{const ne=await t.revokeOverride(D);Se=`已提前收回「${ne.targetUserName}」的「${$s(ne.module)}」限时修改权。`,await qe()}catch(ne){Ie=ne instanceof Error?ne.message:String(ne),de()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(v=>{v.addEventListener("click",()=>{U=v.dataset.auditFilter??"all",de()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",v=>{Q=v.currentTarget.value??"all",de()})}de()}function tl(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function qr(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!tl(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Ar(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(c=>[c.targetId,c])).size!==t.results.length||t.results.some(c=>!n.includes(c.targetId)||!Number.isFinite(Date.parse(c.recordedAt))||!["queued","confirmed","failed"].includes(c.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(c=>c.status==="confirmed").length,i=t.results.filter(c=>c.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function Mr(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function io(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function Os(e){return e.status==="degraded"||e.status==="disconnected"}function gd(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function rn(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function Ks(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function tn(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const Fn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},vd={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},bd={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function hd(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function yd(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Ii(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function $d(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let c=Oa(await t.getSpatialTree(),a.scope);function u(ne){return ne.level==="floor"?c.floors.some(ce=>ce.id===ne.floorId)?ne:{level:"all-projects"}:ne.level==="building"?c.buildings.some(ce=>ce.id===ne.buildingId)?ne:{level:"all-projects"}:ne.level==="project"?c.projects.some(ce=>ce.id===ne.projectId)?ne:{level:"all-projects"}:{level:"all-projects"}}let w=u(nn());const p=c.floors.find(ne=>ne.id===n.get("floor")),r=c.buildings.find(ne=>ne.id===p?.buildingId);(s||l)&&p&&r&&(w={level:"floor",projectId:r.projectId,buildingId:r.id,floorId:p.id});const f=ho();let h=!1,k=[],y=[],E=[],g=l?"workorders":"alarms",S="all",C="all",$="all",K=t.mode==="demo"?"impact":"time",U=!1,Q="",se=s,m=l,N=null,H=null,V="resolved";const fe=new Set,Se=new Map,Ie=new Map,ve=new Set,Re=new Map,qe=new Map;let F=0,z=!1,Z="loaded",Y="loaded",Ce=[],Te="",tt="";function te(ne){if(ne.level==="floor")return c.floors.some(ce=>ce.id===ne.floorId)?[ne.floorId]:[];if(ne.level==="building")return c.buildings.some(ce=>ce.id===ne.buildingId)?c.floors.filter(ce=>ce.buildingId===ne.buildingId).map(ce=>ce.id):[];if(ne.level==="project"){if(!c.projects.some(Le=>Le.id===ne.projectId))return[];const ce=new Set(c.buildings.filter(Le=>Le.projectId===ne.projectId).map(Le=>Le.id));return c.floors.filter(Le=>ce.has(Le.buildingId)).map(Le=>Le.id)}return c.floors.map(ce=>ce.id)}function de(ne){const ce=qe.get(ne.id);if(ce)return ce;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:ne.assigneeId??"",tasks:[],history:[]};const Le=ne.id.match(/(\d+)$/),Ze=`WO-2026-${Le?Le[1]:ne.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,q={estCost:"¥ 450",actualCost:ne.status==="closed"?"¥ 380":"--",cmmsNo:Ze,assigneeGroup:"暖通运维组",tasks:[{id:`${ne.id}-t1`,label:"核查设备供电与现场指示灯状态",done:ne.status!=="open"},{id:`${ne.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:ne.status==="resolved"||ne.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:ne.createdAt?ne.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${Ze}）`}]};return qe.set(ne.id,q),q}async function Oe(){const ne=++F,ce=te(w);if(Z="loaded",Y="loaded",Ce=[],ce.length===0){z=!1,k=[],y=[],E=[],fe.clear(),D();return}const Le=[],Ze=[],q=[],ee=[];let ae=0,ge=0,re=0,be=0,R=0,A=0;for(let P=0;P<ce.length;P+=4){const ie=await Promise.all(ce.slice(P,P+4).map(async Fe=>{const[ut,Ke,rt]=await Promise.allSettled([t.listAlarms(Fe),t.listWorkOrders(Fe),t.getFloorDevices(Fe)]);return{fid:Fe,aRes:ut,wRes:Ke,dRes:rt}}));if(ne!==F)return;for(const{fid:Fe,aRes:ut,wRes:Ke,dRes:rt}of ie){const j=c.floors.find(ue=>ue.id===Fe),O=[(j?c.buildings.find(ue=>ue.id===j.buildingId):void 0)?.name,j?.name].filter(Boolean).join(" ")||Fe,W=Ji(Fe,a.scope,rt.status==="fulfilled"?rt.value:[],ut.status==="fulfilled"?ut.value:[],Ke.status==="fulfilled"?Ke.value:[]);if(a.scope.allowedZoneIds?.length&&rt.status==="rejected"){const ue=La(rt.reason);ue.status==="forbidden"?(ge++,R++):(re++,A++),ee.push(`${O} 无法核实功能区的设备范围：${ue.detail}`);continue}if(ut.status==="fulfilled")ae+=1,Le.push(...W.alarms);else{const ue=La(ut.reason);ue.status==="forbidden"?ge+=1:re+=1,ee.push(`${O} 告警：${ue.status==="forbidden"?"无权查看（403）":ue.detail}`)}if(Ke.status==="fulfilled")be+=1,Ze.push(...W.orders);else{const ue=La(Ke.reason);ue.status==="forbidden"?R+=1:A+=1,ee.push(`${O} 工单：${ue.status==="forbidden"?"无权查看（403）":ue.detail}`)}if(rt.status==="fulfilled")q.push(...Fa(rt.value,Fe,a.scope));else{const ue=La(rt.reason);ee.push(`${O} 设备资料：${ue.status==="forbidden"?"无权查看（403）":ue.detail}`)}}}if(ne!==F)return;z=!1,k=Le,y=Ze,E=q,Ce=ee,Z=ge+re===0?"loaded":ae>0?"partial":re===0?"forbidden":"error",Y=R+A===0?"loaded":be>0?"partial":A===0?"forbidden":"error";const me=new Set(k.filter(P=>P.status==="active"&&!Se.has(P.id)).map(P=>P.id));for(const P of Array.from(fe))me.has(P)||fe.delete(P);y.forEach(P=>de(P)),D()}function je(ne){if(!ne)return{name:"楼层通用",zone:"当前范围",dev:null};const ce=E.find(q=>q.id===ne)??null;if(!ce)return{name:ne,zone:"当前范围",dev:null};const Le=ce.logicalZoneId?c.zones.find(q=>q.id===ce.logicalZoneId)?.name??bd[ce.logicalZoneId]:void 0,Ze=c.floors.find(q=>q.id===ce.floorId)?.name??"当前楼层";return{name:ce.name,zone:Le??Ze,dev:ce}}async function v(ne){const ce=je(ne.deviceId).dev;if(!ce){Re.set(ne.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${ne.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),se=ne.id,D();return}if(ce.connectivity==="offline"){Re.set(ne.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${ce.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),se=ne.id,D();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Re.set(ne.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),se=ne.id,D();return}try{if(ve.has(ne.id))return;ve.add(ne.id);const Le=Ie.get(ne.id),Ze=Le??{requestId:`ftt-alm-${ne.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:ce.projectId,floorId:ce.floorId,objectId:ce.id,deviceIds:[ce.id]},q=Le&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Le.requestId,Le):await t.runDeploymentDiagnostic(Ze);if(Ar(Ze,q,t.mode).waiting){Ie.set(ne.id,Ze),Re.set(ne.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+Ze.requestId]}),k.some(re=>re.id===ne.id)&&D();return}Ie.delete(ne.id);const ae=q.results.find(re=>re.targetId===ce.id),ge=ae?.status==="confirmed";Re.set(ne.id,{verdict:ge?"pass":"fail",summary:ge?`自检通过（PASS）：「${ce.name}」已收到网关诊断确认回执（${q.requestId}）。`:`自检未通过（FAIL）：「${ce.name}」诊断状态 ${ae?.status??"failed"}（${ae?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${q.requestId}（模式：${q.mode}）`,`2. 设备回执状态：${ae?.status??"failed"}${ae?.message?` ｜ ${ae.message}`:""}`]})}catch(Le){Re.set(ne.id,{verdict:"fail",summary:`单机自检请求失败：${Le instanceof Error?Le.message:String(Le)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{ve.delete(ne.id)}k.some(Le=>Le.id===ne.id)&&(se=ne.id,D())}function D(){if(h&&f.deferWhileComposing(D))return;const ne=k.filter(R=>R.status==="active"&&!Se.has(R.id)),ce=y.filter(R=>!de(R).cancelled&&(R.status==="open"||R.status==="assigned"||R.status==="in_progress")),Le=new Set(k.filter(R=>R.status==="acknowledged").map(R=>R.id)).size,Ze=k.filter(R=>Se.has(R.id)).length,q=Q.trim().toLowerCase(),ee=k.filter(R=>{const A=Se.has(R.id);if(S==="snoozed"){if(!A)return!1}else if(S==="active"){if(R.status!=="active"||A)return!1}else if(S==="acknowledged"){if(R.status!=="acknowledged")return!1}else if(A)return!1;if($!=="all"&&R.severity!==$)return!1;if(!q)return!0;const me=je(R.deviceId);return`${R.title} ${R.message} ${me.name} ${me.zone} ${R.deviceId}`.toLowerCase().includes(q)}),ae=new Map;for(const R of ee){const A=je(R.deviceId),me=A.dev?.hardwareBinding?.gatewayId,P=me?E.find(Ke=>Ke.id===me&&Ke.floorId===R.floorId):void 0,ie=U?me?`gw:${R.projectId}:${R.floorId}:${me}`:`dev:${R.projectId}:${R.floorId}:${R.deviceId}`:R.id,Fe=me?`根因网关：${P?.name??me}`:`根因设备：${A.name}`,ut=ae.get(ie)??{rootLabel:Fe,items:[]};ut.items.push(R),ae.set(ie,ut)}const ge=Array.from(ae.values());K==="impact"&&ge.sort((R,A)=>Ii(A.items[0]).costYuan-Ii(R.items[0]).costYuan);const re=y.filter(R=>{const A=de(R);if(C==="cancelled"){if(!A.cancelled)return!1}else if(A.cancelled||C==="open"&&(R.status==="resolved"||R.status==="closed")||C==="resolved"&&R.status!=="resolved"||C==="closed"&&R.status!=="closed")return!1;if(!q)return!0;const me=je(R.deviceId);return`${R.title} ${R.description} ${R.id} ${A.cmmsNo} ${me.name}`.toLowerCase().includes(q)});Na(e,"alarms",{scrollContext:[g,w],body:`
          <div class="pacom-workspace-tools">
            ${f.render({placement:"content",tree:c,session:a,scope:w,alarmFloorIds:ne.map(R=>R.floorId),isOpen:h})}
            <div class="pacom-workspace-actions">
              ${g==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${U}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Ee("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${g==="alarms"}" data-main-tab="alarms">实时告警${z?"":Z==="loaded"?`（${k.length-Ze}）`:Z==="partial"?`（${k.length-Ze}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${g==="workorders"}" data-main-tab="workorders">运维工单${z?"":Y==="loaded"?`（${y.length}）`:Y==="partial"?`（${y.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${z?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${g==="alarms"&&S==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${Z==="forbidden"?"无权查看":Z==="error"?"加载失败":`${ne.length}<span class="pacom-kpi-unit">条${Z==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${g==="workorders"&&C==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${Y==="forbidden"?"无权查看":Y==="error"?"加载失败":`${ce.length}<span class="pacom-kpi-unit">单${Y==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${g==="alarms"&&S==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${Z==="loaded"||Z==="partial"?`${Le}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${Te?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Te)}</span></div>`:""}
          ${Ce.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${Z==="partial"||Y==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(Ce.slice(0,3).join("；"))}${Ce.length>3?` 等 ${Ce.length} 项`:""}</div>`:""}
          ${tt?`<div class="pacom-alert-banner">${o(tt)}</div>`:""}

          ${g==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(Q)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${$==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${$==="critical"?"selected":""}>严重</option>
                      <option value="major" ${$==="major"?"selected":""}>重要</option>
                      <option value="minor" ${$==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${K==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${K==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${S==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${S==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${S==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${S==="snoozed"}" data-status-pill="snoozed">已忽略（${Ze}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${fe.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${fe.size}）</button>`:""}
                    <span class="pacom-row-sub">${Z==="forbidden"?"无权查看":Z==="error"?"加载失败":`共 ${ge.length} 项${Z==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${Z==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':Z==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':te(w).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':ge.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${ge.map(R=>{const A=R.items[0],me=vd[A.severity]??{label:A.severity,cls:"pacom-badge--neutral"},P=je(A.deviceId),ie=t.mode==="demo"?yd(A):null,Fe=(Date.now()-Date.parse(A.triggeredAt))/6e4,ut=Ii(A),Ke=se===A.id,rt=Se.get(A.id),j=!!rt,T=fe.has(A.id),O=Re.get(A.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(A.id)}" data-check-alarm="${o(A.id)}" ${T?"checked":""} ${!i||A.status!=="active"||j?"disabled":""} aria-label="选择 ${o(A.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${me.cls}">${o(me.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(A.title)}</span>
                                      ${U?`<span class="pacom-badge pacom-badge--accent">${o(R.rootLabel)}${R.items.length>1?` ｜ 影响 ${R.items.length} 项`:""}</span>`:""}
                                      ${O?`<span class="pacom-badge ${O.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(O.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(A.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(P.name)}</div>
                                    <div class="pacom-row-sub">${o(P.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(ut.costLabel)}</div><div class="pacom-row-sub">${o(ut.comfortLabel)}</div>`:o(A.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${ie?o(ie.duration):A.status!=="resolved"&&Number.isFinite(Fe)&&Fe>=0?`${Math.floor(Fe)} 分钟`:"暂无数据"}</div>
                                    ${ie?`<div class="pacom-row-sub" style="color:${ie.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(ie.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${j?"pacom-badge--neutral":A.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${j?`忽略 ${o(rt?.duration)}`:A.status==="active"?"待处理":A.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${j?`<button class="pacom-btn" data-unsnooze="${o(A.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${A.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(A.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${A.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(A.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(A.id)}">${Ke?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Ke?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(hd(A))}
                                            </div>
                                            ${rt?`<div class="pacom-info-banner">忽略周期：${o(rt.duration)} ｜ 原因备注：${o(rt.reason)}</div>`:""}
                                            ${O?`
                                                <div class="pacom-banner ${O.verdict==="pass"?"pacom-banner--ok":O.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(O.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${O.steps.map(W=>`<span>${o(W)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(A.id)}</code> ｜ 设备编号 <code>${o(A.deviceId)}</code> ｜ 关联工单 ${o(A.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(A.id)}">${Ie.has(A.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!j&&A.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(A.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(A.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(A.deviceId)}" data-device-floor="${o(A.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&N===A.id?`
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
              ${(()=>{const R=m?y.find(A=>A.id===m)??null:null;if(R){const A=je(R.deviceId),me=de(R),P=!!(!i||me.cancelled||R.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(R.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(R.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?me.cmmsNo:R.id)}</span>
                        ${me.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(R.id)}" data-wo-status="${o(R.id)}" aria-label="更新工单状态" ${P?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(ie=>`<option value="${ie}" ${R.status===ie?"selected":""}>${Fn[ie]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${me.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${H===R.id?`
                        <form data-close-wo-form="${o(R.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Fn[V]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(R.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(A.name)}</span><span>负责人</span><span>${o(R.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(R.createdAt)}</span><span>更新时间</span><span>${o(R.updatedAt)}</span></div>
                      ${R.deviceId?`<button class="pacom-btn" data-locate-home="${o(R.deviceId)}" data-device-floor="${o(R.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(R.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${me.tasks.map(ie=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(ie.id)}" data-wo-task="${o(R.id)}" data-task-id="${o(ie.id)}" ${ie.done?"checked":""} ${P?"disabled":""} />
                                    <span>${o(ie.label)}</span>
                                  </span>
                                  ${ie.unit?`<span class="pacom-row-sub">实测：${o(ie.reading??"--")} ${o(ie.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${me.history.map(ie=>`<span>• <span class="pacom-row-sub">${o(ie.at)}</span> — ${o(ie.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(R.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(me.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(A.name)}（${o(A.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(me.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(me.estCost)} / 实际 ${o(me.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(me.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(me.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${o(R.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${o(R.deviceId??"")}" data-device-floor="${o(R.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(Q)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${C==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${C==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${C==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${C==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${C==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${re.length} 条工单</span>
                  </div>
                  ${re.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${re.map(A=>{const me=je(A.deviceId),P=de(A),ie=!!(!i||P.cancelled||A.status==="closed");return`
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
                                        <select class="pacom-select" name="woStatusList-${o(A.id)}" data-wo-status="${o(A.id)}" aria-label="更新工单状态" ${ie?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Fe=>`<option value="${Fe}" ${A.status===Fe?"selected":""}>${Fn[Fe]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${P.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(A.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${H===A.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(A.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Fn[V]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
    `}),f.bind(e,{onToggle:()=>{h=!h,D(),h&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{h=!1},onPick:R=>{w=R,k=[],y=[],E=[],z=!0,fe.clear(),se=null,m=null,N=null,H=null,Te="",tt="",D(),Oe()}}),e.querySelectorAll("[data-main-tab]").forEach(R=>{R.addEventListener("click",()=>{g=R.dataset.mainTab??"alarms",Te="",D()})}),e.querySelectorAll("[data-kpi-filter]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.kpiFilter;Te="",A==="workorders"?(g="workorders",C=C==="open"?"all":"open"):(A==="active"||A==="acknowledged")&&(g="alarms",S=S===A?"all":A),D()})}),e.querySelectorAll("[data-status-pill]").forEach(R=>{R.addEventListener("click",()=>{S=R.dataset.statusPill??"all",D()})}),e.querySelectorAll("[data-wo-pill]").forEach(R=>{R.addEventListener("click",()=>{C=R.dataset.woPill??"all",D()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{Te="",Oe()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{U=!U,D()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",R=>{$=R.currentTarget.value,D()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",R=>{K=R.currentTarget.value??"impact",D()});const be=e.querySelector("[data-alarm-search]");en(be,R=>{const A=R.currentTarget,me=A.selectionStart??A.value.length;Q=A.value,D();const P=e.querySelector("[data-alarm-search]");P&&(P.focus(),P.setSelectionRange(me,me))}),e.querySelectorAll("[data-check-alarm]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const A=R.dataset.checkAlarm;A&&(R.checked?fe.add(A):fe.delete(A),D())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;tt="";const R=new Set(k.filter(me=>me.status==="active"&&!Se.has(me.id)).map(me=>me.id)),A=Array.from(fe).filter(me=>R.has(me));if(A.length===0){fe.clear(),D();return}try{for(const me of A)await t.acknowledgeAlarm(me,"告警中心批量确认");fe.clear(),Te=`已批量确认 ${A.length} 条告警。`,await Oe()}catch(me){tt=me instanceof Error?me.message:String(me),D()}}),e.querySelectorAll("[data-expand-alarm]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.expandAlarm??null;se=se===A?null:A,N=null,D(),A&&e.querySelector(`[data-expand-alarm="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.expandWo??null;m=m===A?null:A,D(),A&&e.querySelector(`[data-expand-wo="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(R=>{R.addEventListener("click",()=>{const A=k.find(me=>me.id===R.dataset.runFtt);A&&v(A)})}),e.querySelectorAll("[data-open-snooze]").forEach(R=>{R.addEventListener("click",()=>{i&&(N=R.dataset.openSnooze??null,D())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{N=null,D()}),e.querySelectorAll("[data-snooze-form]").forEach(R=>{R.addEventListener("submit",A=>{if(A.preventDefault(),!i)return;const me=R.dataset.snoozeForm;if(!me)return;const P=new FormData(R),ie=String(P.get("duration")??"24h"),Fe=String(P.get("reason")??"").trim()||"现场核查中";Se.set(me,{duration:ie,reason:Fe}),fe.delete(me),N=null,Te=`已限时忽略该告警（${ie} ｜ ${Fe}），可在「已忽略」页签中随时恢复。`,D()})}),e.querySelectorAll("[data-unsnooze]").forEach(R=>{R.addEventListener("click",()=>{if(!i)return;const A=R.dataset.unsnooze;A&&(Se.delete(A),Te="已恢复该告警的实时监控。",D())})}),e.querySelectorAll("[data-go-ts]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-locate-home]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.locateHome??"",me=R.dataset.deviceFloor;window.location.hash=A&&me?`#home?${new URLSearchParams({floor:me,device:A})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;tt="";const A=R.dataset.markActioned;try{await t.acknowledgeAlarm(A,"现场自处理完成（Mark Actioned）"),fe.delete(A),Te="已确认该告警并记录现场处理说明。",await Oe()}catch(me){tt=me instanceof Error?me.message:String(me),D()}})}),e.querySelectorAll("[data-to-wo]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;tt="";const A=k.find(me=>me.id===R.dataset.toWo);if(A)try{await t.createWorkOrder({floorId:A.floorId,deviceId:A.deviceId,alarmId:A.id,title:`处置告警：${A.title}`,description:A.message}),Te=`已将「${A.title}」转为运维工单。`,await Oe()}catch(me){tt=me instanceof Error?me.message:String(me),D()}})}),e.querySelectorAll("[data-wo-status]").forEach(R=>{R.addEventListener("change",async()=>{if(!i)return;const A=R.dataset.woStatus,me=R.value;if(tt="",me==="cancelled"){if(t.mode!=="demo")return;const P=y.find(ie=>ie.id===A);if(P){const ie=de(P);ie.cancelled=!0,ie.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),Te="工单已移入「已取消」分类并锁定编辑。",D()}return}if(t.mode==="demo"&&(me==="resolved"||me==="closed")){H=A,V=me,D();return}try{R.disabled=!0;const P=await t.updateWorkOrderStatus(A,me);if(P?.id!==A||P.status!==me)throw new Error("尚未收到该工单的状态确认。");const ie=y.find(Fe=>Fe.id===A);ie&&de(ie).history.unshift({at:"刚刚",text:`状态变更为「${Fn[me]}」`}),Te="工单状态已更新。",await Oe()}catch(P){tt=P instanceof Error?P.message:String(P),await Oe()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{H=null,D()}),e.querySelectorAll("[data-close-wo-form]").forEach(R=>{R.addEventListener("submit",async A=>{if(A.preventDefault(),!i||t.mode!=="demo")return;const me=R.dataset.closeWoForm,P=new FormData(R),ie=String(P.get("cause")??"").trim(),Fe=String(P.get("solution")??"").trim(),ut=String(P.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(me,V);const Ke=y.find(rt=>rt.id===me);if(Ke){const rt=de(Ke);rt.cause=ie,rt.solution=Fe,ut&&(rt.actualCost=ut),rt.history.unshift({at:"刚刚",text:`流转至「${Fn[V]}」｜ 根因：${ie}`})}H=null,m=me,Te=`工单已更新为「${Fn[V]}」，根因与方案已沉淀归档。`,await Oe()}catch(Ke){tt=Ke instanceof Error?Ke.message:String(Ke),D()}})}),e.querySelectorAll("[data-wo-task]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const A=y.find(ie=>ie.id===R.dataset.woTask);if(!A)return;const P=de(A).tasks.find(ie=>ie.id===R.dataset.taskId);P&&(P.done=R.checked),D()})})}await Oe()}function Ea(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const wd=Ee("chevron-down",12),ws=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Sd={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"各功能区利用率",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},xd=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ha=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function _r(e){return e<Ha.length?"none":`${4+Math.floor(e/Ha.length)*2} 3`}function zi(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ha[e%Ha.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${_r(e)}"/></svg>`}function Oi(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ha.length}function kd(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=Oi(l);let c=0,u=i;for(;s.has(u);)c++,u=Math.floor(c/Ha.length)*Ha.length+(i+c)%Ha.length;n.set(l,u),s.add(u)}return n}function Id(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function jd(e,t){const a=Math.max(...e.series.map(f=>Math.max(f.value,f.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),c=228,u=184,w=132,p=[0,.25,.5,.75,1].map(f=>{const h=Math.round(u-f*w);return`<line x1="${l-8}" y1="${h}" x2="${i-18}" y2="${h}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${f===0?"0":"3 3"}" />`}).join(""),r=e.series.map((f,h)=>{const k=l+h*(n+s),y=Math.max(0,Math.round(f.value/a*w)),E=u-y,g=typeof f.baseline=="number"&&f.value>f.baseline*1.08,S=g?`<rect x="${k-8}" y="34" width="${n+16}" height="${u-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",C=typeof f.baseline=="number"?`<line x1="${k-5}" y1="${Math.round(u-f.baseline/a*w)}" x2="${k+n+5}" y2="${Math.round(u-f.baseline/a*w)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",$=t&&(g||h===1)?`<g><title>${g?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${k+n/2}" cy="18" r="7" fill="${g?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${k+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${g?"!":"S"}</text></g>`:"",K=f.value>=1e4?`${(f.value/1e3).toFixed(1)}k`:f.value.toLocaleString("en-US");return`
        ${S}
        ${C}
        ${$}
        <g>
          <title>${o(f.label)}：实测 ${f.value.toLocaleString("en-US")} ${o(e.unit)}${f.baseline!==void 0?` / 基线 ${f.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${k}" y="${E}" width="${n}" height="${y}" rx="7" fill="${g?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${k+n/2}" y="${E-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${K}</text>
        <text x="${k+n/2}" y="${u+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(f.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${c}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${p}
      ${r}
    </svg>
  `}function Ed(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function Ld(e){const t=e.points.filter(c=>typeof c=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((c,u)=>c+u,0)/t.length,l=e.points[e.points.length-1],i=c=>Math.abs(c)<100&&!Number.isInteger(c)?c.toFixed(1):Math.round(c).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function Cd(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,c)=>{const E=[];for(const m of i)for(const N of m.points)typeof N=="number"&&E.push(N);const g=E.length?Math.min(...E)*.92:0,S=E.length?Math.max(...E)*1.08:100,C=Math.max(S-g,1),$=[0,.5,1].map(m=>{const N=Math.round(26+106*(1-m)),H=(g+C*m).toFixed(C<15?1:0);return`
          <line x1="44" y1="${N}" x2="662" y2="${N}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${m===0?"0":"3 3"}" />
          <text x="38" y="${N+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${H}</text>
        `}).join(""),K=n.map((m,N)=>`<text x="${44+N/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${m}</text>`).join(""),U=i.map((m,N)=>{const H=Ha[m.colorIdx%Ha.length],V=m.points,fe=[];let Se=44,Ie=26+106/2,ve=!1;V.forEach((qe,F)=>{const z=44+F/(V.length-1)*618;if(typeof qe=="number"){const Z=26+106*(1-(qe-g)/C);fe.push(`${z.toFixed(1)},${Z.toFixed(1)}`),Se=z,Ie=Z}else ve=!0});const Re=a?V.map((qe,F)=>{if(typeof qe!="number")return null;const z=44+F/(V.length-1)*618,Y=26+106*(1-(qe*.96-g)/C);return`${z.toFixed(1)},${Y.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Re?`<polyline fill="none" stroke="${H}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Re}" />`:""}
          ${fe.length?`<polyline fill="none" stroke="${H}" stroke-width="2" stroke-dasharray="${_r(m.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${fe.join(" ")}" />`:""}
          ${ve?`<line x1="${Se.toFixed(1)}" y1="${Ie.toFixed(1)}" x2="662" y2="${Ie.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Ie-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Q=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,se=i.map((m,N)=>{const H=Ld(m);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${zi(m.colorIdx)}${o(m.deviceName)} ｜ ${o(m.label)}</span></td>
            <td><strong>${o(H.curr)}</strong> <span class="pacom-row-sub">${o(m.unit)}</span></td>
            <td>${o(H.min)} <span class="pacom-row-sub">${o(m.unit)}</span></td>
            <td>${o(H.avg)} <span class="pacom-row-sub">${o(m.unit)}</span></td>
            <td>${o(H.max)} <span class="pacom-row-sub">${o(m.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(c)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((m,N)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${zi(m.colorIdx)}${o(m.deviceName)}｜${o(m.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${$}
          ${K}
          ${Q}
          ${U}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(c)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${se}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const c=l.get(i.unit)??[];c.push(i),l.set(i.unit,c)}return Array.from(l.entries()).map(([i,c])=>s(c,`按单位分组泳道（${i}）`)).join("")}function qd(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(Ea).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(Ea).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function Ad(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(c=>`${c.deviceName}｜${c.label}(${c.unit})`)].map(Ea).join(","),n=t.map((c,u)=>[c,...e.map(w=>w.points[u]??"No Data")].map(Ea).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function Md(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),c=n.get("points"),u=n.get("mode"),w=n.get("interval");let p=s==="timeseries"?"timeseries":l&&ws.some(ae=>ae.id===l)?l:"energy",r="7d",f="2026-11-16",h="2026-11-23";const k=await t.getSpatialTree(),y=Oa(k,a.scope),E=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",g=t.mode!=="demo";function S(ae){if(y.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(ae.level==="all-projects")return{scope:ae,scopeId:"",scopeLabel:"全部项目",floorIds:y.floors.map(A=>A.id)};const ge=y.floors[0],re=ge?y.buildings.find(A=>A.id===ge.buildingId):y.buildings[0],be=re?y.projects.find(A=>A.id===re.projectId):y.projects[0],R=()=>ge&&re&&be?{scope:{level:"floor",projectId:be.id,buildingId:re.id,floorId:ge.id},scopeId:ge.id,scopeLabel:`${be.name} / ${re.name} / ${ge.name}`,floorIds:[ge.id]}:re&&be?{scope:{level:"building",projectId:be.id,buildingId:re.id},scopeId:E?"":re.id,scopeLabel:`${be.name} / ${re.name}`,floorIds:[]}:{scope:{level:"project",projectId:be.id},scopeId:E?"":be.id,scopeLabel:be.name,floorIds:[]};if(ae.level==="floor"){const A=y.floors.find(me=>me.id===ae.floorId);if(A){const me=y.buildings.find(ie=>ie.id===A.buildingId),P=me?y.projects.find(ie=>ie.id===me.projectId):void 0;return{scope:{level:"floor",projectId:P?.id??ae.projectId,buildingId:me?.id??ae.buildingId,floorId:A.id},scopeId:A.id,scopeLabel:[P?.name,me?.name,A.name].filter(Boolean).join(" / "),floorIds:[A.id]}}return R()}if(ae.level==="building"){const A=y.buildings.find(me=>me.id===ae.buildingId);if(A){const me=y.projects.find(P=>P.id===A.projectId);return{scope:{level:"building",projectId:me?.id??ae.projectId,buildingId:A.id},scopeId:E?"":A.id,scopeLabel:[me?.name,A.name].filter(Boolean).join(" / "),floorIds:y.floors.filter(P=>P.buildingId===A.id).map(P=>P.id)}}return R()}if(ae.level==="project"){const A=y.projects.find(me=>me.id===ae.projectId);if(A){const me=new Set(y.buildings.filter(P=>P.projectId===A.id).map(P=>P.id));return{scope:{level:"project",projectId:A.id},scopeId:E?"":A.id,scopeLabel:A.name,floorIds:y.floors.filter(P=>me.has(P.buildingId)).map(P=>P.id)}}return R()}return R()}const C=S(nn());let $=C.scope;const K=ho();let U=!1,Q=C.scopeId,se=C.scopeLabel,m=C.floorIds,N="chart",H=!g,V="breakdown",fe=!1,Se=[],Ie=null,ve=null,Re=0,qe=0,F=[],z=!1,Z="",Y=[];const Ce=new Map;let Te=[],tt=new Map;const te=new Set,de=new Set;let Oe=[];function je(ae){if(Ce.clear(),Te=[],g){te.clear(),de.clear(),Oe=[];return}Y.forEach(re=>{const be=Ed(re).map(R=>({...R,colorIdx:Oi(R.id)}));Ce.set(re.id,be),Te.push(...be)}),te.clear(),de.clear();const ge=[];if(ae&&c?c.split(",").forEach(re=>{Te.some(be=>be.id===re)&&ge.push(re)}):ae&&i&&Ce.has(i)&&(Ce.get(i)??[]).slice(0,2).forEach(re=>ge.push(re.id)),!ge.length){const re=Y.find(A=>A.category==="hvac"),be=Y.find(A=>A.category==="sensor"),R=Y.find(A=>A.category==="lighting");re&&(Ce.get(re.id)??[]).slice(0,2).forEach(A=>ge.push(A.id)),be&&(Ce.get(be.id)??[]).slice(0,1).forEach(A=>ge.push(A.id)),R&&(Ce.get(R.id)??[]).slice(0,1).forEach(A=>ge.push(A.id)),ge.length||Te.slice(0,3).forEach(A=>ge.push(A.id))}ge.forEach(re=>te.add(re)),Y.filter((re,be)=>be<2||(Ce.get(re.id)??[]).some(R=>te.has(R.id))).forEach(re=>de.add(re.id)),Oe=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Te.filter(re=>re.pointKey==="temp"||re.pointKey==="setpoint"||re.pointKey==="co2").slice(0,4).map(re=>re.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Te.filter(re=>re.pointKey==="dimming"||re.pointKey==="power").slice(0,4).map(re=>re.id),mode:"grouped",interval:"15m"}]}async function v(ae){if(g)return;const ge=++qe,re=[...m];ae||(Y=[],je(!1));const be=await Promise.allSettled(re.map(async R=>Fa(await t.getFloorDevices(R),R,a.scope)));ge===qe&&(F=re.filter((R,A)=>be[A]?.status==="rejected"),Y=be.flatMap(R=>R.status==="fulfilled"?R.value:[]),je(ae),!ae&&p==="timeseries"&&ee())}await v(!0);let D=u==="shared"||u==="grouped"?u:"grouped",ne=w==="15m"||w==="1h"||w==="1d"?w:"1h",ce=!1,Le="";function Ze(){return r==="custom"&&!g?"30d":r==="custom"?"7d":r}async function q(){const ae=++Re,ge=Q,re=se,be=p==="timeseries"?"energy":p,R=Ze();if(!ge){Ie=null,ve=null,Se=[],Z="";const A=new Set(m),me=E?y.floors.filter(ie=>A.has(ie.id)).map(ie=>{const Fe=y.buildings.find(Ke=>Ke.id===ie.buildingId),ut=y.projects.find(Ke=>Ke.id===Fe.projectId);return{id:ie.id,label:[ut.name,Fe.name,ie.name].join(" / "),key:oa({level:"floor",projectId:ut.id,buildingId:Fe.id,floorId:ie.id})}}):y.projects.map(ie=>({id:ie.id,label:ie.name,key:oa({level:"project",projectId:ie.id})}));if(z=me.length>0&&p!=="timeseries",ee(),!z)return;const P=await Promise.all(me.map(async ie=>{try{const Fe=await t.getAnalysisReport(be,R,ie.id);if(Fe.scopeId!==ie.id||Fe.category!==be||Fe.range!==R)throw Error("返回的报表范围不符");const ut=Fe.kpis[0];return{...ie,value:ut?[ut.label,ut.value,ut.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Fe){return{...ie,value:La(Fe).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(ae!==Re)return;Se=P,z=!1,ee();return}z=!0,Z="",ee();try{const A=await t.getAnalysisReport(be,R,ge);if(ae!==Re)return;if(A?.scopeId!==ge||A.category!==be||A.range!==R)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Ie=A,ve={scopeId:ge,scopeLabel:re,category:be,range:R},z=!1,ee()}catch(A){if(ae!==Re)return;Ie=null,ve=null,z=!1,Z=A instanceof Error?A.message:String(A),ee()}}function ee(){if(U&&K.deferWhileComposing(ee))return;if(!y.projects.length){Na(e,"analysis",{scrollContext:[p,oa($)],body:`
          <div class="pacom-workspace-tools">
            ${K.render({placement:"content",tree:y,session:a,scope:$,isOpen:U})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const ae=p==="timeseries",ge=p==="timeseries"?"energy":p,re=Ze(),be=!!(!z&&!Z&&Ie&&ve&&ve.scopeId===Q&&ve.category===ge&&ve.range===re),R=ws.find(j=>j.id===ge)??ws[0],A=be?Ie:null,me=$.level==="floor"?$.floorId:null,P=me?y.floors.find(j=>j.id===me):y.floors.find(j=>m.includes(j.id)&&!!j.plan?.imageUrl),ie=A?A.zoneBreakdown.filter(j=>j.status==="warning"):[],Fe=Sd[ge],ut=A?Math.max(...A.zoneBreakdown.map(j=>j.value),1):1,Ke=Te.filter(j=>te.has(j.id));tt=kd(Ke.map(j=>j.id),tt);for(const j of Te)j.colorIdx=tt.get(j.id)??Oi(j.id);const rt=ae?!F.length&&!g&&!z&&Ke.length>0:be;Na(e,"analysis",{scrollContext:[p,oa($)],body:`
          <div class="pacom-workspace-tools">
            ${K.render({placement:"content",tree:y,session:a,scope:$,isOpen:U})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${r==="today"?"selected":""}>今日</option>
                <option value="7d" ${r==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${r==="30d"?"selected":""}>近 30 天</option>
                ${g?"":`<option value="custom" ${r==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${rt?"":"disabled"}>导出 CSV</button>
              ${!ae&&Q?`<button class="pacom-btn ${fe?"pacom-btn--primary":""}" data-toggle-canvas="1">${fe?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${ws.map(j=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p===j.id}" data-cat="${j.id}">${j.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${r==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(f)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(h)}" data-custom-end />
                </div>
              </div>`:""}


        ${!Q&&!ae?`<section class="pacom-settings-card pacom-project-directory" aria-label="${E?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${E?"授权楼层":"项目"} · ${R?.label??ge}</h3>
                ${z?'<p role="status">正在读取各范围的报表…</p>':Se.map(j=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(j.key)}">
                <strong>${o(j.label)}</strong><span>${o(j.value)} ${Ee("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:ae?g?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${F.length?`<p role="status">${F.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${Ke.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Oe.map(j=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(j.id)}">${Ee("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(j.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${Y.map(j=>{const T=Ce.get(j.id)??[],O=de.has(j.id),W=T.filter(ue=>te.has(ue.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(j.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(j.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${O?"0deg":"-90deg"}); opacity:0.65;">${wd}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(j.name)}</div>
                                <div class="pacom-row-sub">${T.length} 个测点 ｜ ${j.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${W>0?`<span class="pacom-badge pacom-badge--accent">${W}</span>`:""}
                          </button>
                          ${O?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${T.map(ue=>{const _e=te.has(ue.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${_e?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(ue.id)}" data-ts-point="${o(ue.id)}" ${_e?"checked":""} />
                                            ${zi(ue.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(ue.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(ue.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Le?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Le)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Ee("clock",12)} 排程(S) ｜ ${Ee("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ce}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ne==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ne==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ne==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${D==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${D==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Cd(Ke,D,ce)}
              </div>
            </div>`:Z?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(Z)}</div>
              </div>`:A?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${A.kpis.map(j=>{const T=Id(j.value,j.unit);return`
                      <div class="pacom-kpi-cell" title="${o(T.title)}">
                        <span class="pacom-kpi-label">${o(j.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(T.value)}</span>
                          ${T.unit?`<span class="pacom-kpi-unit">${o(T.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o(j.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o(R?.label??"趋势")}趋势（${o(A.unit)}）</h2>
                    ${g?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(se)} ｜ 更新于 ${o(A.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${g?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${H}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${N==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${N==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${ie.length>0?`关注：${ie.map(j=>o(j.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:g?"":`${o(R?.desc??"空间运行洞察")} ｜ ${o(Fe.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${N==="chart"?A.series.length?jd(A,H&&!g):"<p>当前期间暂无趋势记录</p>":`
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
                            ${A.series.map(j=>{const T=typeof j.baseline=="number"&&j.value>j.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o(j.label)}</strong></td>
                                    <td>${j.value.toLocaleString("en-US")}</td>
                                    <td>${j.baseline!==void 0?j.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${j.baseline===void 0?"pacom-badge--neutral":T?"pacom-badge--warning":"pacom-badge--online"}">${j.baseline===void 0?"无基线":T?"超基线":"正常"}</span></td>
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
                          ${A.zoneBreakdown.map(j=>{const T=Math.max(0,Math.round(j.value/ut*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o(j.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${T}%; height:100%; border-radius:999px; background:${j.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${j.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${o(j.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${j.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${j.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${fe?`${o(P?.name??"当前范围")} 空间对照预览`:g?"报表范围":ge==="energy"&&V==="load"?"峰谷负荷分布（Load Profile）":Fe.title}</h2>
                    ${!g&&!fe&&ge==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${V==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${V==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${fe?"与首页状态独立":g?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${fe?P?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(P.plan.imageUrl)}" alt="${o(P.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':g?`<strong>${o(se)}</strong><span class="pacom-row-sub">已返回 ${A.series.length} 个统计时段、${A.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${ge==="environment"?`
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
                        ${(ge==="energy"&&V==="load"?xd:Fe.items).map(j=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${j.name}</span>
                                <span class="pacom-row-sub">${j.detail} ｜ <strong style="color:var(--pacom-text-primary);">${j.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,j.pct)}%; height:100%; border-radius:999px; background:${j.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${o(se)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),K.bind(e,{onToggle:()=>{U=!U,ee(),U&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{U=!1},onPick:j=>{const T=S(j);$=T.scope,Q=T.scopeId,se=T.scopeLabel,m=T.floorIds,ve=null,v(!1),q()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{v(!1)}),e.querySelectorAll("[data-cat]").forEach(j=>{j.addEventListener("click",()=>{p=j.dataset.cat??"energy",Le="",p==="timeseries"?ee():q()})}),e.querySelector("[data-range-select]")?.addEventListener("change",j=>{r=j.currentTarget.value??"7d",q()}),e.querySelector("[data-custom-start]")?.addEventListener("change",j=>{f=j.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",j=>{h=j.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(j=>{j.addEventListener("click",()=>{N=j.dataset.chartMode??"chart",ee()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{H=!H,ee()}),e.querySelectorAll("[data-energy-right]").forEach(j=>{j.addEventListener("click",()=>{V=j.dataset.energyRight??"breakdown",ee()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{ae?rt&&Ad(Ke):be&&A&&qd(A)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{fe=!fe,ee()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(j=>{j.addEventListener("click",()=>{const T=j.dataset.tsExpand;T&&(de.has(T)?de.delete(T):de.add(T),ee())})}),e.querySelectorAll("[data-ts-point]").forEach(j=>{j.addEventListener("change",()=>{const T=j.dataset.tsPoint;T&&(j.checked?te.add(T):te.delete(T),Le="",ee())})}),e.querySelectorAll("[data-ts-mode]").forEach(j=>{j.addEventListener("click",()=>{D=j.dataset.tsMode??"grouped",ee()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",j=>{ne=j.currentTarget.value??"1h",ee()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{ce=!ce,ee()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const T=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(te).join(","))}&mode=${D}&interval=${ne}`,O=`${window.location.origin}${window.location.pathname}${T}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(O).catch(()=>{}),window.history.replaceState(null,"",T),Le=`已复制分享链接（含 ${te.size} 个测点、${D==="grouped"?"按单位分组":"单图叠合"}、${ne} 粒度）。`,ee()}),e.querySelectorAll("[data-load-fav]").forEach(j=>{j.addEventListener("click",()=>{const T=Oe.find(O=>O.id===j.dataset.loadFav);T&&(te.clear(),T.pointIds.forEach(O=>{te.add(O);const W=O.split(":")[0];W&&de.add(W)}),D=T.mode,ne=T.interval,Le=`已加载收藏视图「${T.name}」。`,ee())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(te.size===0)return;const j=`自定义对比 #${Oe.length+1}（${te.size} 测点）`;Oe.push({id:`fav-${Date.now()}`,name:j,pointIds:Array.from(te),mode:D,interval:ne}),Le=`已保存当前时序配置为「${j}」。`,ee()})}await q()}const Fr={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Ua(e){return!!e&&Object.hasOwn(Fr,e)}function bo(e){return Ua(e)?Fr[e]:e?"待核对":"未记录"}function zn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Dr(e){return zn(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Ko(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function _o(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Ni(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Ua(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Ko(a,t),valid:zn(a),point:a}}function Pr(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${Ee("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function _d(e,t){const a=e.location;if(!a?.confirmed||!zn(a)||!Ua(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function Dl(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function Fd(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),c=i.find(k=>k.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};function u(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const y=a.querySelector(".dep-fit-area");y&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(E=>Dl(E,y,t.floorZoom))}const k=n?.querySelector(".pacom-plan-img");k&&n&&Dl(k,n)}function w(k){if(!l)return;const y=l.getBoundingClientRect(),E=k.getBoundingClientRect();E.top<y.top?l.scrollTop+=E.top-y.top:E.bottom>y.bottom&&(l.scrollTop+=E.bottom-y.bottom)}s?.addEventListener("keydown",k=>{if(!(k.target instanceof HTMLButtonElement))return;const y=i.indexOf(k.target);if(y<0)return;const E={ArrowUp:y-1,ArrowDown:y+1,Home:0,End:i.length-1}[k.key];if(E===void 0)return;k.preventDefault();const g=i[Math.max(0,Math.min(E,i.length-1))];i.forEach(S=>{S.tabIndex=S===g?0:-1}),g.focus({preventScroll:!0}),w(g)}),s?.querySelectorAll("[data-rail-scroll]").forEach(k=>k.onclick=()=>l?.scrollBy({top:(k.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(k=>k.onclick=()=>{t.floorZoom=k.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(k.dataset.spatialZoom))*10)/10)),u()});const p=a?.querySelector("[data-floor-inspector]"),r=()=>{p&&(p.textContent=t.detail?"收起详情":"展开详情",p.setAttribute("aria-expanded",String(t.detail)))};p&&(p.onclick=()=>{t.detail=!t.detail,r(),u()},r());const f=new ResizeObserver(u);[a,a?.querySelector(".dep-fit-area"),n,l].forEach(k=>{k&&f.observe(k)});const h=new MutationObserver(()=>u());return a&&h.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",u,!0),u(),c&&w(c),()=>{f.disconnect(),h.disconnect(),e.removeEventListener("load",u,!0)}}function Dd(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Ee("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Ee("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Ee("minus",16)}</button></div>`}function Ca(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Pd(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ra(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const eo={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},qs={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},zo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Oo={outdoor:"室外场地","shared-underground":"地下空间"},lo={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Hi=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Tr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Ui=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Td=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function yn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Td.has(e.hardwareBinding.protocol))}function Br(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Ss(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const Pl={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Wi={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Bd=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Rd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function to(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const w=/^\d+$/.test(l[1])?Number(l[1]):Pl[l[1]];if(w)return`B${w}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const c=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(c)return`${Number(c[1])}F`;const u=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(u){const w=/^\d+$/.test(u[1])?Number(u[1]):Pl[u[1]];if(w)return`${w}F`}return null}function al(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function As(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await al(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const c=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),u=Math.max(1,Math.round(i.naturalWidth*c)),w=Math.max(1,Math.round(i.naturalHeight*c)),p=document.createElement("canvas");p.width=u,p.height=w;const r=p.getContext("2d");if(!r){s(n);return}r.drawImage(i,0,0,u,w);const f=p.toDataURL("image/webp",a);s(f.length>0&&f.length<n.length?f:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function Tl(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Rr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Pc(t.devices,e.deviceCount,a)}function zd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function nl(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!Rr(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function vn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=zd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&Rr(t,n,e.isDemoMode?"demo":"live"),c=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),u=nl(e,t.floorId),w=u?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:u?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:w};if(t.status==="draft")return{actionLabel:c?"已退回整改":"阶段留档",badgeLabel:c?"已退回":"阶段留档",badgeCls:c?"pacom-badge--critical":"pacom-badge--warning",validityLabel:c?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:c,canSignOff:!1,latestEffectiveVersion:w};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:w};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:w};const p=e.tree.floors.find(y=>y.id===t.floorId),r=e.tree.buildings.find(y=>y.id===p?.buildingId),f=e.session.scope,h=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),k=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:h?k?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:h?k?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(h&&!k&&f.canReceiveDelivery&&!f.allowedZoneIds?.length&&r?.projectId===t.projectId&&f.allowedProjectIds.includes(t.projectId)&&f.allowedBuildingIds.includes(r.id)&&f.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:w}}function zr(e,t,a){const n=a??mo(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:nl(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",c=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:c,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function mo(e,t){const a=e.tree.floors.find($=>$.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],c=e.deferredFloorIds.has(t),u=!!a?.plan,w=i.filter($=>!!$.planPoint).length,p=i.filter($=>$.physicalInstalled&&!!$.hardwareBinding).length,r=i.filter($=>$.connectivity==="online").length,f=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),h=!f||f.dirty||!f.lastSyncedAt,k=e.planChangeAlerts[t]??null,y=Hn(a),E=e.floorFttRecords[t],g=E?.edgeSyncVersion!=null?E.edgeSyncVersion===f?.version:!!(E?.configSignature&&E.configSignature===e.floorCurrentSignatures?.[t]),S=!h&&!k&&!y&&g&&E?.floorId===t&&E.deviceCount===i.length&&Number.isFinite(Date.parse(E.passedAt))?E:null,C=[];return e.floorCurrentSignatures?.[t]||C.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&C.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&C.push("全层验收需要完整楼层权限"),c||(s==="forbidden"?C.push(l||"无权查看本层设备（403）"):s==="error"?C.push(l||"设备列表加载失败"):(u||C.push("待上传平面底图"),i.length===0&&C.push("本层尚无登记设备"),i.length>0&&w<i.length&&C.push(`未标记 ${i.length-w} 台`),i.length>0&&p<i.length&&C.push(`待绑定或复核 ${i.length-p} 台`),i.length>0&&r<i.length&&C.push(`待入网或离线 ${i.length-r} 台`),h&&C.push("待同步边缘配置"),k&&C.push("换图后待核对点位"),y&&C.push("局部部署边界待复核"),a&&e.tree.zones.some($=>$.floorId===t&&go($,a))&&C.push("功能区轮廓待复核"),i.length>0&&!S&&C.push("尚未通过全层自检（FTT）"))),{hasPlan:u,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:w,boundVerifiedCount:p,onlineCount:r,syncDirty:h,planAlert:k,fttRecord:S,deferred:c,blockers:C,readyForFormalFreeze:!c&&s==="loaded"&&i.length>0&&C.length===0}}function Od(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function ol(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function On(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${Ee("info",14)}</button>`}function Ns(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function ji(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Xt=e=>"building"in e?e.building:e.project,Yo=e=>"building"in e?"楼宇":"项目";function Bl(e,t){return e.tree.buildings.filter(a=>a.projectId===t.id).map(a=>{const n=e.tree.floors.filter(c=>c.buildingId===a.id),s=!e.hasFullSpatialInventory,l=n.filter(c=>c.kind==="above").length,i=n.filter(c=>c.kind==="below").length;return{building:a,project:t,buildingIds:[a.id],partial:s,floorCount:l+i,floors:!n.length&&a.managedFloorMode==="deferred"?s?"暂无可见楼层":"尚未建档":i?`${l}，地下 ${i}`:String(l),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(a.id)}}).sort((a,n)=>a.building.name.localeCompare(n.building.name,"zh-CN",{numeric:!0}))}const Nd=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function Hd(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+Nd.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${Ee(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function Ud(e,t=!1){const a=Xt(e),n=Yo(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${Ee("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,c=a.imageUrl?.trim();return`<span class="${s}${c?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${c?"封面":l}">
    ${c?`<img alt="" src="${o(c)}"><template>${i}</template>`:i}</span>`}function sl(e,t){const a=Xt(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function Hs(e,t){const a=Xt(e),n=Yo(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=c=>`<button type="button" role="menuitem" tabindex="-1" ${c?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-view-catalog-project"}="${o(a.id)}">${Ee(c?"pencil-line":"eye")}<span>${c?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${Ee("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function ao(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Us(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function il(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?ao(e.partial?"可见楼层":"楼层",e.floors)+ao("建筑面积",Us(e.building)):ao("项目类型",n.projectType)+ao(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+ao("项目地址",Ns(n))+ao("项目说明",n.description,"is-description");return Ws(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${sl(e,"pd-title-link")}</${a}>${Hs(e,t)}</header>${"building"in e?'<p class="space-kind-caption">'+o(e.building.usage?"楼宇 · "+e.building.usage:"楼宇")+"</p>":""}<dl class="pd-project-facts">${s}</dl></div>`}function Ws(e,t=!1){const a=Xt(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${Ud(e,t)}</button>`}function Or(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function Wd(e,t,a){const n=e[0]?Yo(e[0]):"项目",s=n==="楼宇",l=p=>"building"in p?p.floorCount:p.buildingIds.length,i=[...e].sort((p,r)=>{const f=Xt(p).name.localeCompare(Xt(r).name,"zh-CN",{numeric:!0});return t==="name"?f*(a?1:-1):(l(p)-l(r))*(a?1:-1)||f}),c=(p,r)=>`<th scope="col"${p===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${p}" aria-label="按${r}${p===t&&a?"降序":"升序"}排列">${r}${Ee(p===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,u=(e.some(p=>p.partial)?"可见":"")+(s?"楼层":"楼宇数量");function w(p){return"building"in p?[p.floors,Us(p.building)]:[p.project.projectType||"未填写",String(p.buildingIds.length),Ns(p.project)||"未填写"]}return Or(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${c("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${c("count",u)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(p=>`<tr><td>${Ws(p,!0)}</td><td>${sl(p,"pd-row-name")}</td>${w(p).map(r=>"<td>"+o(r)+"</td>").join("")}<td>${Hs(p,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(p=>`<li>${Ws(p,!0)}<button type="button" class="pd-compact-open" ${"building"in p?"data-drill-building":"data-open-project"}="${o(Xt(p).id)}" aria-label="打开${o(Xt(p).name)}"><span class="pd-compact-name">${o(Xt(p).name)}</span><span>${"building"in p?u+" "+o(p.floors)+"　"+Us(p.building):o(p.project.projectType||"类型未填写")+"　"+u+" "+p.buildingIds.length}</span>${"building"in p?"":"<span>"+o(Ns(p.project)||"地址未填写")+"</span>"}</button>${Hs(p,"compact")}</li>`).join("")}</ul></div>`}function Vd(e){return Or(e.length,e[0]?Yo(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(Xt(t).name)}">${il(t,"card")}</article>`).join("")+"</div>"}function Ei(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const Vs={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Nr=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Hr={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Zd=[...new Set([...Object.keys(Hr),...Intl.supportedValuesOf?.("timeZone")??[]])],Ur=e=>Hr[e]??e;function Gd(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function Wr(e){return e.floors.map(t=>'<button type="button" class="space-level-link" data-show-space="'+o(e.id)+'" data-space-floor="'+o(t.id)+'" data-open-drawing>'+o(t.name)+"</button>").join("")}function ll(e,t){if(!e.length)return"";const n=[...e].sort((s,l)=>+(s.kind!=="outdoor")-+(l.kind!=="outdoor")).map(s=>{const l=s.kind==="outdoor",i=l?"":Wr(s);return'<div class="pd-space-row"><div class="pd-space-label">'+Ee(l?"map":"layers",16)+'<button class="space-name-link" type="button" data-show-space="'+o(s.id)+'"'+(l?" data-open-drawing":"")+">"+o(s.name)+"</button>"+(s.usage?"<span>"+o(s.usage)+"</span>":"")+"</div>"+(i?'<div class="pd-space-links">'+i+"</div>":"")+"</div>"}).join("");return'<section class="pd-spaces" aria-label="'+t+'"><h3 class="catalog-section">'+t+'</h3><div class="pd-space-group">'+n+"</div></section>"}function pa(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function Rl(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"暂无历史记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function Vr(e,t,a){const n=e.location,s=Dr(n);return'<details class="pd-section" data-system-info><summary>系统信息'+Ee("chevron-down",14)+"</summary><dl><dt>"+t+' ID</dt><dd class="pd-id"><code title="'+o(e.id)+'">'+o(e.id)+'</code><button type="button" data-copy-id aria-label="复制完整'+t+' ID">复制</button></dd>'+pa("创建时间",Rl(e.createdAt,a))+pa("最近修改",Rl(e.updatedAt,a))+(s&&Ua(n?.crs)?pa(t+"位置",s+"（"+bo(n?.crs)+"）"):"")+'</dl><span role="status" class="pd-copy-status"></span></details>'}function Zr(e,t,a){const n=t==="项目"?"data-open-edit-proj":"data-profile-edit-building";return'<header class="pd-profile-header"><h2>'+o(e)+"</h2>"+(a?'<button type="button" class="pacom-btn pd-edit" '+n+' aria-label="编辑'+t+'">'+Ee("pencil-line",16)+"编辑</button>":"")+'<button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+Ee("x",16)+"</button></header>"}function Gr(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+Ee("image",20)+"<span>暂无图片</span></div>"}function Kd(e,t,a,n){const s=e.location,l=_d(e),i=l?'<a href="'+o(l)+'" target="_blank" rel="noopener noreferrer">在地图中查看</a>':"",c=s?.confirmed&&zn(s)&&Ua(s.crs)&&t?'<details class="pd-section" data-recorded-map><summary><span>'+Ee("map-pin",16)+"项目位置</span>"+Ee("chevron-down",14)+'</summary><div class="pd-map-slot"><figure hidden><div class="pd-map-plane"><img alt="项目位置" draggable="false"><span aria-hidden="true" class="pd-position-pin">'+Ee("map-pin",20)+'</span></div><figcaption class="reg-map-attribution"></figcaption></figure><span role="status"></span></div>'+(i||'<button type="button" class="pd-map-link" data-expand-recorded-map disabled>在地图中查看</button>')+"</details>":i?'<div class="pd-section pd-location-external">'+Ee("map-pin",16)+"项目位置 "+i+"</div>":"";return Zr(e.name,"项目",a)+(n?'<p class="pacom-row-sub pd-owner">'+o(n)+"</p>":"")+Gr(e.imageUrl,e.name+"项目封面")+"<dl>"+pa("项目类型",e.projectType)+pa("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+pa("详细地址",e.address)+pa("时区",e.timezone?Ur(e.timezone):void 0)+pa("项目说明",e.description)+"</dl>"+c+Vr(e,"项目",e.timezone)}function Yd(e,t,a,n,s){return Zr(e.name,"楼宇",s)+'<p class="pacom-row-sub pd-owner">'+o(t.name)+"</p>"+Gr(e.imageUrl,e.name+"楼宇图片")+"<dl>"+pa("楼宇类型",e.usage)+pa(n?"可见楼层":"楼层",a)+pa("建筑面积",Us(e))+pa("楼宇地址",e.address)+pa("楼宇说明",e.description)+"</dl>"+Vr(e,"楼宇",t.timezone)}function Xd(e){const t=[...e.querySelectorAll("details.pd-section")],a=new Set;for(const i of t)i.onclick=c=>{c.target.closest("summary,[data-expand-recorded-map]")&&a.add(i)};function n(){if(!(!e.open||!e.isConnected)){for(const i of t)a.has(i)||(i.open=!0);for(const i of t){if(e.scrollHeight<=e.clientHeight+1)break;a.has(i)||(i.open=!1)}}}n();const s=new ResizeObserver(n);s.observe(e),document.fonts?.ready.then(n);const l=e.querySelector("[data-copy-id]");return l&&(l.onclick=async()=>{const i=e.querySelector(".pd-id code"),c=e.querySelector(".pd-copy-status");try{await navigator.clipboard.writeText(i.textContent??""),c.textContent="已复制完整 ID。"}catch{const u=window.getSelection(),w=document.createRange();w.selectNodeContents(i),u?.removeAllRanges(),u?.addRange(w),c.textContent="请复制选中的完整 ID。"}}),()=>s.disconnect()}function Jd(e,t,a,n,s=!1,l=!1){const i=e.floors.find(h=>h.id===a),c=n.filter(h=>e.relatedBuildingIds.includes(h.id)).map(h=>h.name).join("、"),u=i?.name??e.name,w=i?t.name+" / "+e.name:t.name,p='<header class="pd-profile-header"><h2>'+o(u)+'</h2><button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+Ee("x",16)+'</button></header><p class="space-parent">'+o(w)+"</p>",r=Oo[e.kind],f="<dl>"+(!i&&e.name!==r?pa("空间类型",r):"")+pa("用途",e.usage)+'<dt>关联楼宇</dt><dd class="space-related-value"><span>'+o(c||(l?"暂无可见楼宇":"仅项目入口"))+"</span>"+(!i&&s&&n.length?'<button type="button" class="space-section-action" data-sp="relations">编辑关联楼宇</button>':"")+"</dd></dl>";return i?p+f:e.kind==="outdoor"?p+f+'<section class="space-profile-section"><header class="space-section-head" data-space-boundary><h3>地表边界</h3>'+(s?'<button type="button" class="space-section-action" data-sp="boundary">'+(e.boundary?.length?"编辑边界":"绘制边界")+"</button>":"")+"</header><p>"+(e.boundary?.length?"已登记边界":"尚未登记边界")+"</p></section>":p+f+'<section class="space-profile-section"><header class="space-section-head" data-space-levels><h3>地下楼层</h3>'+(s?'<button type="button" class="space-section-action" data-sp="levels">'+Ee("plus",16)+" 添加地下楼层</button>":"")+"</header>"+e.floors.map(h=>'<button class="space-floor-row" type="button" data-open-drawing aria-label="'+o(h.name)+'" data-show-space="'+o(e.id)+'" data-space-floor="'+o(h.id)+'">'+o(h.name)+"<small>"+(h.sheets?.draft||h.sheets?.current||h.plan?"查看图纸":"暂无图纸")+"</small>"+Ee("chevron-right",16)+"</button>").join("")+(e.floors.length?"":"<p>暂无可访问的地下楼层。</p>")+"</section>"}function Ms(e,t,a,n,s,l){return!n||!a.canEditDeployment||!un(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":kr(s)}function zl(e,t,a,n,s,l,i){const c=a.buildings.filter($=>e==="project"?$.projectId===t:$.id===t),u=new Set(c.map($=>$.id)),w=e==="project"?t:c[0]?.projectId,p=e==="project"?(a.projectSpaces??[]).filter($=>$.projectId===t):[],r=[...a.floors.filter($=>u.has($.buildingId)),...p.flatMap($=>$.floors)],f=[e==="project"&&c.length?"楼宇":"",p.length?"共用区域":"",r.length?"楼层":""].filter(Boolean),h=f.length?"将一并删除所属"+f.join("、")+"及其配置。删除后无法恢复。":"删除后无法恢复。",k=s&&n.canEditDeployment&&w!==void 0&&a.projects.some($=>$.id===w)&&n.allowedProjectIds.includes(w)&&c.every($=>n.allowedBuildingIds.includes($.id))&&p.every($=>n.allowedProjectSpaceIds?.includes($.id))&&r.every($=>n.allowedFloorIds.includes($.id))&&!n.allowedZoneIds?.length,y=new Map;for(const $ of r){const K=l.get($.id);k&&K&&i[$.id]?.state==="loaded"&&K.every(U=>U.floorId===$.id)&&y.set($.id,K)}const E=new Map;let g=!1;function S(){if(!k)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!g&&E.size)return{state:"retry",reason:[...E.values()].some(U=>U==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(y.size!==r.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const $=kr([...y.values()].flat());return{state:$?"blocked":"ready",reason:$}}async function C($,K){if(g||!k)return;const U=r.filter(Q=>!y.has(Q.id));g=!0;try{for(let Q=0;Q<U.length&&K();Q+=4)await Promise.all(U.slice(Q,Q+4).map(async se=>{try{const m=await $(se.id);if(m.some(N=>N.floorId!==se.id))throw new Error("设备清单与楼层不符");y.set(se.id,m),E.delete(se.id)}catch(m){E.set(se.id,La(m).status)}}))}finally{g=!1}}return{kind:e,id:t,impact:h,status:S,readMissing:C}}function $n(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Ee(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${Ee("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function Fo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Qd(e,t,a,n="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return $n(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const c=s.projects.find(w=>w.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!c)return Ei(n);const u=s.buildings.filter(w=>w.projectId===c.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const w=u.find(p=>p.id===e.activeBuildingId)??u[0]??null;if(!w)return Ei(n,"楼宇");if(e.session.scope.deploymentAccess==="project-directory"){const p=e.sortedBuildingFloors(w.id),r=e.projectDrill==="floor"&&p.find(h=>h.id===e.activeFloorId),f=r?Yr(c.name,w.name,r.name):Kr(c.name);if(r){const h=s.zones.filter(k=>k.floorId===r.id);return f+'<h3 class="dep-project-root-name">功能区</h3>'+(h.length?'<ul class="pacom-list">'+h.map(k=>"<li>"+o(k.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return f+ll((s.projectSpaces??[]).filter(h=>h.relatedBuildingIds.includes(w.id)),"关联空间")+'<h3 class="dep-project-root-name">楼层</h3>'+(p.length?p.map(h=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+o(h.id)+'">'+o(h.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const p=e.sortedBuildingFloors(w.id),r=p.find(f=>f.id===e.activeFloorId)??p[0]??null;if(r)return np(e,c,w,p,r,t,a)}return ap(e,c,w)}return Ei(n,"楼宇")}function ep(e,t){const a=e.filter(l=>l.kind!=="roof").length,n=e.filter(l=>l.kind==="below").length;return(t?"已建档":"可见")+" "+a+" 层"+(n?"（其中地下 "+n+" 层）":"")}function Kr(e){return`<nav class="dep-project-location" aria-label="返回上级"><button type="button" class="dep-project-location-link" data-proj-drill="overview" aria-label="返回项目 ${o(e)}">${Ee("arrow-left",14)} 返回项目</button></nav>`}function Yr(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function tp(e,t){const a=e.tree.buildings.find(c=>c.id===t);if(!a||!e.canEdit||!e.caps.spatial)return"";const n=e.sortedBuildingFloors(t),s=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?ol(a,n,e.tree.projectSpaces).length:0,l=o(t),i=(c,u)=>'<button type="button" tabindex="-1" class="catalog-floor-action" role="menuitem" '+c+">"+o(u)+"</button>";return(n.some(c=>!c.areaSqm)?i('data-batch-fill-area="'+l+'"',"批量填面积"):"")+(n.length&&s?i('data-fill-missing-floors="'+l+'"',"补齐缺失 "+s+" 层"):"")+(n.length>0&&n.every(c=>c.plan)?i('data-open-batch-modal="1"',"批量替换底图"):"")}function ap(e,t,a){const{canEdit:n,caps:s}=e,l=Fo(n,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),c=i.filter(y=>!y.plan),u=c.length,w=u===1?c[0]:null,p=i.filter(y=>e.tree.zones.filter(E=>E.floorId===y.id).length===0).length;e.hasFullSpatialInventory&&a.managedFloorMode==="whole"&&ol(a,i,e.tree.projectSpaces);const f=i.filter(y=>!y.areaSqm).filter(y=>y.kind==="above"?!0:y.kind==="below"?e.batchAreaIncludeBelow:y.kind==="roof"?e.batchAreaIncludeRoof:!1),h=e.floorListSearch.trim().toLowerCase(),k=i.filter(y=>{if(e.floorListFilter==="missing_plan"&&y.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(E=>E.floorId===y.id).length>0)return!1;if(h){const E=e.tree.zones.filter(g=>g.floorId===y.id).map(g=>g.name).join(" ");if(!`${y.name} ${E}`.toLowerCase().includes(h))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Kr(t.name)}
        ${ll((e.tree.projectSpaces??[]).filter(y=>y.projectId===t.id&&y.relatedBuildingIds.includes(a.id)),"关联空间")}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${o(a.imageUrl)}" alt="${o(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${n&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${o(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${o(ep(i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${w?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${o(w.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o(w.id)}" accept="image/*" data-upload-floor="${o(w.id)}" ${l} />
               </label>`:u>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Ee("layers",20)}</div>
          <strong class="dep-empty-title">${o(a.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${i.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${u}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${p}</button>
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${o(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${o(a.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${l} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层（RF）</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${f.length===0||!n||!s.spatial?"disabled":""}>应用至 ${f.length} 个空缺层</button>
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
                  <th>2D 平面底图</th>
                  <th>功能区</th>
                  <th style="text-align:right;">操作</th>
                </tr>
              </thead>
              <tbody>
                ${k.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':k.map(y=>{const E=e.tree.zones.filter(g=>g.floorId===y.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(y.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${y.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(y.name)}</strong>
                                  ${y.managementBoundary?.mode==="partial"?`<small class="pacom-row-sub">${o(y.managementBoundary.areaName)}</small>${Hn(y)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:""}
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${y.areaSqm?`${y.areaSqm} m²`:"—"}</span></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${y.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(y.name)} 平面底图" data-lb-src="${o(y.plan.imageUrl)}" title="查看大图"><img src="${o(y.plan.imageUrl)}" alt="${o(y.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[y.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[y.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                                    <span>${y.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${o(y.id)}" accept="image/*" data-upload-floor="${o(y.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${E.length>0?`<span>${E.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(E.slice(0,2).map(g=>g.name.replace(new RegExp(`^${y.name}\\s*`,"i"),"")).join("、"))}${E.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${o(y.id)}">${n?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${k.length} / ${i.length} 层 ｜ 已传底图 ${i.length-u} 层</span>
          </div>
        </div>`}
    </div>
  `}function np(e,t,a,n,s,l,i){const{canEdit:c,caps:u}=e,w=Fo(c,u.spatial,"待后端空间建档接口对接"),p=Fo(c,u.floorDocs,"待后端工程资料接口对接"),r=e.tree.zones.filter(S=>S.floorId===s.id),f=e.floorDocs.filter(S=>S.floorId===s.id),h=e.floorDevices.filter(S=>S.floorId===s.id),k=e.floorDeviceLoadState?.[s.id],y=Ms(s.id,e.tree,e.session.scope,u.spatial,e.buildingDevicesByFloor.get(s.id),k),E=n.filter(S=>S.id!==s.id),g=c&&u.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Yr(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${r.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Ee("building-2",16)}</button>${Pr(n,s.id,"drill-floor-btn")}${s.plan?Dd():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${g?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${g?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${w} />
        </label>
        ${s.managementBoundary?.mode==="partial"||r.some(S=>S.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${w}>移除底图</button>`}
        ${l(s,!0)}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Ee("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${g?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":c?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${g?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${w} />
               </label>`:""}
             </div>`}
    </div>


    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${k?.state==="loaded"?`已关联 ${h.length} 台设备`:"设备清单待核实"} ｜ ${r.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${o(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${o(s.name)}" required ${w} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${o(s.areaSqm??"")}" placeholder="选填" ${w} />
            </label>
            <button type="submit" class="pacom-btn" ${w}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${y?`disabled title="${o(y)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${r.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${f.length}）</button>
            </div>
            ${On("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?r.length>0&&E.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${w}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!c||!u.floorDocs?"not-allowed":"pointer"}; opacity:${!c||!u.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${p} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${r.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Tr.map(S=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(S.key)}" data-tpl-floor="${o(s.id)}" ${w}>+ ${o(S.label)}</button>`).join("")}
                    </div>
                  </div>`:r.map(S=>e.editingZoneId===S.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(S.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(S.name)}" required ${w} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">功能区用途</span>
                                <select class="pacom-select" name="zCat" ${w}>
                                  ${Object.keys(lo).map(C=>`<option value="${C}" ${S.category===C?"selected":""}>${lo[C]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${w}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(S.name)} <span class="pacom-badge pacom-badge--neutral">${o(lo[S.category]??S.category)}</span></span><span class="pacom-row-sub">${S.outline?go(S,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(S.id)}" ${Hn(s)?'disabled title="请先复核局部部署边界"':w}>${S.outline?go(S,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(S.id)}" ${w}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(S.id)}" ${w}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(s.name)} 东侧实验区" required ${w} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">功能区用途</span>
                  <select class="pacom-select" name="zoneCat" ${w}>
                    ${Object.keys(lo).map(S=>`<option value="${S}">${lo[S]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${w}>+ 添加功能区</button>
              </form>`:f.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':f.map(S=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(S.name)}</span>
                        <span class="pacom-row-sub">${o(S.boundScope)} · ${S.planVersion?`关联底图 v${S.planVersion}`:"未记录底图版本"} ｜ ${o(S.size)} ｜ ${o(S.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(S.id)}" data-doc-category="${o(S.id)}" aria-label="资料分类" style="width:108px;" ${Fo(c,u.manageDocs,"待后端资料分类接口对接")}>
                          ${Bd.map(C=>`<option value="${C}" ${S.category===C?"selected":""}>${C}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(S.id)}">${S.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(S.id)}" ${Fo(c,u.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function op(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${Ee("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${Ee("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${Ee("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${Ee("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        ${e?'<button type="button" data-map-keep-address hidden>仅保留地址</button>':""}
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const Rn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),sp=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Bn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):sp(Rn(a.north)+t.y*(Rn(a.south)-Rn(a.north))),crs:e.crs}}function Da(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(Rn(t.lat)-Rn(a.north))/(Rn(a.south)-Rn(a.north))}}function an(e,t){if(!Nn(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Ko(n.source,t))?.display;return Nn(a)&&a.crs===e.crs?a:void 0}function ha(e,t){if(!e||!Nn(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function Nn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Ua(e.crs)}function Ys(e){const t=e.bounds;if(!Nn({lng:t.west,lat:t.north,crs:e.crs})||!Nn({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Xs(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function ip(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=s.parentElement,c=e.querySelector("[role=status]"),u=l.querySelector(".pd-position-pin"),w=e.querySelector("[data-expand-recorded-map]"),p=l.parentElement;let r,f,h;function k(){if(!f||!s.naturalWidth||!l.clientWidth||!l.clientHeight)return;const S=l.clientWidth,C=l.clientHeight,$=Math.max(S/s.naturalWidth,C/s.naturalHeight),K=r?Math.min((S-28)/s.naturalWidth,(C-48)/s.naturalHeight):Math.max($,Math.min(1,2*$)),U=s.naturalWidth*K,Q=s.naturalHeight*K,se=(m,N,H,V,fe)=>{const Se=H*N,Ie=N<=m?(m-N)/2:Math.max(m-N,Math.min(0,m/2-Se));return Math.max(V-Se,Math.min(m-fe-Se,Ie))};i.style.width=U+"px",i.style.height=Q+"px",i.style.left=se(S,U,f.x,14,14)+"px",i.style.top=se(C,Q,f.y,24,4)+"px"}const y=new ResizeObserver(k);y.observe(l);function E(){r&&(p.prepend(l),r.close(),r.remove(),r=void 0,k(),w?.focus({preventScroll:!0}))}w&&(w.onclick=()=>{if(!f||r)return;r=document.createElement("dialog"),r.className="pd-map-viewer";const S=t.name+" · 项目位置";r.setAttribute("aria-label",S),r.innerHTML='<header><h2></h2><button type="button" class="pd-icon-button" aria-label="关闭地图">'+Ee("x",16)+"</button></header>",r.querySelector("h2").textContent=S,r.querySelector("button").onclick=E,r.oncancel=C=>{C.preventDefault(),E()},e.closest("dialog").append(r),r.append(l),r.showModal(),k()});const g=async()=>{if(!e.open){h?.abort(),h=void 0;return}if(f||h||!n?.confirmed)return;const S=h=new AbortController;c.textContent="正在读取地图…";try{const C=await a.frame({city:t.city,province:t.province,center:n},S.signal);if(S.signal.aborted)return;const $=Ys(C),K=an(C,n);if(!K||!ha(C,K)){c.textContent=n.crs!==C.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=$,await s.decode(),S.signal.aborted)return;f=Da(C,K),u.style.left=f.x*100+"%",u.style.top=f.y*100+"%",Xs(l.querySelector("figcaption"),C),l.hidden=!1,w&&(w.disabled=!1),k(),c.textContent=""}catch{S.signal.aborted||(c.textContent="地图暂时无法加载，重新展开可重试。")}finally{h===S&&(h=void 0)}};return e.addEventListener("toggle",g),e.open&&g(),()=>{h?.abort(),e.removeEventListener("toggle",g),y.disconnect(),r&&(r.close(),r.remove()),w&&(w.onclick=null)}}function lp(e,t,a,n,s,l,i,c){const u=q=>e.querySelector(q),w=u("[name=pAddr]"),p=u("#reg-places"),r=u("#reg-map"),f=u("[data-map-canvas]"),h=u("[data-map-image]"),k=u(".reg-map-pin"),y=u("[data-map-attribution]"),E=u("[data-map-toggle]"),g=u("[data-map-status]"),S=u("[data-search-status]"),C=e.querySelector("[data-map-keep-address]");let $=!1;const K=()=>c?c.preview():t.location;let U,Q=!1,se=[],m=-1,N,H,V,fe,Se={x:.5,y:.5},Ie=1,ve=0,Re=0,qe=1,F=1;const z=(q,ee,ae)=>Math.max(ee,Math.min(ae,q)),Z=q=>{S.textContent=q,S.hidden=!q};function Y(){clearTimeout(N),H?.abort(),se=[],m=-1,p.hidden=!0,w.setAttribute("aria-expanded","false"),w.removeAttribute("aria-activedescendant"),Z("")}function Ce(){if(!Q||!U||!t.open||!f.clientWidth||!h.naturalWidth)return;const q=f.clientWidth,ee=f.clientHeight,ae=Math.max(q/h.naturalWidth,ee/h.naturalHeight)*Ie;qe=h.naturalWidth*ae,F=h.naturalHeight*ae,ve=z(q/2-Se.x*qe,q-qe,0),Re=z(ee/2-Se.y*F,ee-F,0),Se={x:(q/2-ve)/qe,y:(ee/2-Re)/F},Object.assign(h.style,{width:qe+"px",height:F+"px",left:ve+"px",top:Re+"px"});const ge=an(U,t.pending??K());if(k.hidden=!ha(U,ge),ge&&!k.hidden){const re=Da(U,ge);k.style.left=ve+re.x*qe+"px",k.style.top=Re+re.y*F+"px"}}function Te(){r.hidden=!t.open,E.setAttribute("aria-expanded",String(t.open)),u("[data-map-confirm]").disabled=!Q||!ha(U,t.pending),u("[data-map-use-address]").hidden=!t.nearby||!ha(U,t.pending),C&&(C.hidden=!t.pending&&!t.needsReview),t.open&&Q&&t.pending&&!ha(U,t.pending)&&(g.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function tt(q){V?.abort(),fe?.abort();const ee=V=new AbortController;U=void 0,Q=!1,h.hidden=!0,k.hidden=!0,y.hidden=!0,g.textContent="正在读取底图…",Te();try{if(!a)throw Error();const ae=await a.frame({...n(),center:q,zoom:t.zoom},ee.signal);if(ee.signal.aborted||i.aborted)return;const ge=Ys(ae);U=ae,Ie=1;const re=an(ae,q);if(Se=re&&ha(ae,re)?Da(ae,re):{x:.5,y:.5},h.src=ge,await h.decode(),ee.signal.aborted||i.aborted)return;Q=!0,h.hidden=!1,Xs(y,ae);const be=K();g.textContent=t.nearby||(t.pending?"请核对落点":be&&be.crs!==ae.crs&&an(ae,be)?"原位置已按底图配准显示，可重新选点。":be&&be.crs!==ae.crs?`当前坐标为 ${bo(be.crs)}，此底图为 ${bo(ae.crs)}。可重新选点。`:"点击地图选择位置"),Ce(),Te()}catch{if(ee.signal.aborted||i.aborted)return;g.textContent="此范围的底图暂不可用，可保留手填地址。",Te()}}function te(q){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},Y(),t.open=!0,Te(),tt(q??t.pending??K())}function de(q){V?.abort(),fe?.abort(),t.open=!1,q&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,Te(),E.focus({preventScroll:!0})}async function Oe(q,ee){t.pending=q,t.source=ee,t.nearby=void 0,g.textContent="落点待确认",Ce(),Te(),fe?.abort();const ae=fe=new AbortController;try{const ge=await a?.reverse(q,ae.signal);if(ae.signal.aborted||i.aborted)return;t.nearby=ge?.address??ge?.label,Q&&ha(U,t.pending)&&(g.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),Te()}catch{!ae.signal.aborted&&!i.aborted&&(g.textContent=Q&&ha(U,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function je(q){const ee=se[q];ee&&(Y(),Nn(ee.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(ee),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,Nn(ee.point)?(te(ee.point),Oe(ee.point,"search"),f.focus({preventScroll:!0})):(c?.invalidate(),t.open&&de(!1),Te(),w.focus()))}function v(){t.beforeMap=void 0,c?.invalidate(),Y(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,fe?.abort(),t.open&&(V?.abort(),t.open=!1),Te()}w.addEventListener("compositionstart",()=>{$=!0,Y()}),w.addEventListener("compositionend",()=>{$=!1,D()}),w.addEventListener("input",D);function D(){v();const q=w.value.trim();if($||q.length<2||!a)return;const ee=H=new AbortController;N=setTimeout(async()=>{try{const ae=await a.search(q,n(),ee.signal);if(ee.signal.aborted||i.aborted)return;se=ae.slice(0,8),p.replaceChildren(),m=-1,se.forEach((ge,re)=>{const be=document.createElement("div");be.id="reg-place-"+re,be.dataset.place=String(re),be.setAttribute("role","option"),be.setAttribute("aria-selected","false"),be.textContent=ge.label,p.append(be)}),p.hidden=!se.length,w.setAttribute("aria-expanded",String(!!se.length)),Z(se.length?"":"未找到候选，可保留手填地址。")}catch{!ee.signal.aborted&&!i.aborted&&Z("地址检索暂不可用，可保留手填地址。")}},250)}p.addEventListener("pointerdown",q=>q.preventDefault()),p.addEventListener("click",q=>{const ee=q.target.closest("[data-place]");ee&&je(Number(ee.dataset.place))}),w.addEventListener("blur",()=>Y()),w.addEventListener("keydown",q=>{if($||q.isComposing||q.keyCode===229||!se.length)return;if(q.key==="Enter"&&m>=0){q.preventDefault(),je(m);return}if(!["ArrowDown","ArrowUp"].includes(q.key))return;q.preventDefault(),m=z(m+(q.key==="ArrowDown"?1:-1),0,se.length-1),Array.from(p.children).forEach((ae,ge)=>ae.setAttribute("aria-selected",String(ge===m)));const ee=p.children[m];w.setAttribute("aria-activedescendant",ee.id),ee.scrollIntoView({block:"nearest"})}),E.onclick=()=>{t.open?de(!0):(te(),f.focus({preventScroll:!0}))},u("[data-map-confirm]").onclick=()=>{if(!Q||!t.pending||!ha(U,t.pending))return;const q=t.pending,ee=t.location;(!ee?.confirmed||!Ko(ee,q))&&(t.location={...q,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),c?.reset(),t.needsReview=!1,de(!1)},u("[data-map-cancel]").onclick=()=>de(!0);function ne(){t.location=void 0,c?.reset(),t.needsReview=!1,de(!1),(e.querySelector("[data-manual-position] > summary")??w).focus()}u("[data-map-address-only]").onclick=ne,C&&(C.onclick=ne),u("[data-map-use-address]").onclick=()=>{t.nearby&&(w.value=t.nearby,l())};function ce(q){!U||!Q||(U.extentLabel?(Ie=z(Ie*2**q,1,8),Ce()):(t.zoom=z(t.zoom+q,3,18),tt(Bn(U,Se))))}e.querySelectorAll("[data-map-zoom]").forEach(q=>q.onclick=()=>ce(Number(q.dataset.mapZoom)));let Le;f.addEventListener("pointerdown",q=>{!Q||q.button!==0||q.target.closest("button,a")||(f.setPointerCapture(q.pointerId),Le={id:q.pointerId,x:q.clientX,y:q.clientY,start:{...Se},moved:!1})}),f.addEventListener("pointermove",q=>{if(!Le||q.pointerId!==Le.id)return;const ee=q.clientX-Le.x,ae=q.clientY-Le.y;Math.abs(ee)+Math.abs(ae)>4&&(Le.moved=!0),Le.moved&&(Se={x:Le.start.x-ee/qe,y:Le.start.y-ae/F},Ce())}),f.addEventListener("pointercancel",()=>{Le=void 0}),f.addEventListener("pointerup",q=>{if(!Le||q.pointerId!==Le.id||!U||!Q)return;const ee=Le;if(Le=void 0,ee.moved){if(!U.extentLabel){const ge={x:ee.start.x-(q.clientX-ee.x)/qe,y:ee.start.y-(q.clientY-ee.y)/F};tt(Bn(U,ge))}return}const ae=f.getBoundingClientRect();Oe(Bn(U,{x:z((q.clientX-ae.left-ve)/qe,0,1),y:z((q.clientY-ae.top-Re)/F,0,1)}),"map")}),f.addEventListener("keydown",q=>{if(q.target!==f||!U||!Q)return;if(q.key==="Enter"||q.key===" "){q.preventDefault(),t.pending?u("[data-map-confirm]").focus():Oe(Bn(U,Se),"map");return}const ee=+(q.key==="ArrowRight")-+(q.key==="ArrowLeft"),ae=+(q.key==="ArrowDown")-+(q.key==="ArrowUp");if(ee||ae){q.preventDefault();const ge=an(U,t.pending??K()),re=ge&&ha(U,ge)?Da(U,ge):Se,be={x:z(re.x+ee*12/qe,0,1),y:z(re.y+ae*12/F,0,1)};Se=be,Oe(Bn(U,be),"map")}else(q.key==="+"||q.key==="-")&&(q.preventDefault(),ce(q.key==="+"?1:-1))}),e.addEventListener("keydown",q=>{$||q.isComposing||q.keyCode===229||q.key!=="Escape"||p.hidden&&!t.open||(q.preventDefault(),q.stopPropagation(),p.hidden?de(!0):Y())});const Ze=new ResizeObserver(Ce);return Ze.observe(f),i.addEventListener("abort",()=>{Y(),V?.abort(),fe?.abort(),Ze.disconnect()},{once:!0}),t.open?te():Te(),{regionChanged:v}}const za=(e,t,a=!1)=>'<button type="button" class="pacom-btn'+(a?" pacom-btn--primary":"")+'" data-sp="'+e+'">'+t+"</button>",mn=e=>e instanceof Error?e.message:"操作失败，请重试。";function Vi(e){const t=e.trim().split(/[\s,，、]+/).filter(Boolean);if(t.some(n=>!/^B([1-9]|10)$/i.test(n)))throw Error("请按 B1、B2 的格式填写楼层号。");const a=t.map(n=>-Number(n.slice(1)));if(new Set(a).size!==a.length)throw Error("地下楼层号不能重复。");return a}function Xr(e,t=[]){return'<fieldset class="spatial-form-set"><legend>关联楼宇</legend><div class="spatial-form-options">'+e.map(a=>'<label><input type="checkbox" name="building" value="'+o(a.id)+'"'+(t.includes(a.id)?" checked":"")+">"+o(a.name)+"</label>").join("")+"</div><small>勾选后可从楼宇进入此空间。访问权限单独设置。</small></fieldset>"}function rp(e,t,a,n,s,l){const i=document.createElement("dialog");i.className="dep-modal-scrim reg-dialog spatial-form-dialog sp-dialog",i.setAttribute("aria-label","创建空间");const c=(S,C)=>'<label><input type="radio" name="spaceKind" value="'+S+'" '+(S==="outdoor"?"checked":"")+">"+Ee(C,16)+Oo[S]+"</label>";i.innerHTML='<form class="dep-modal-card reg-form"><header class="dep-modal-head"><div><h3 class="dep-modal-title">创建空间</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">'+o(t.name)+'</span></p></div><button type="button" class="pacom-drawer-close" data-close-space aria-label="关闭">'+Ee("x",16)+'</button></header><div class="dep-modal-body"><div class="reg-fields"><p class="dep-modal-error" role="alert"></p><fieldset class="spatial-form-set"><legend>空间类型</legend><div class="spatial-form-types">'+c("outdoor","map")+c("shared-underground","layers")+'</div></fieldset><label class="spatial-form-field"><span>空间名称</span><input class="pacom-input" required maxlength="100" name="spaceName" value="'+Oo.outdoor+'"></label><label class="spatial-form-field"><span>用途</span><input class="pacom-input" name="usage" maxlength="120"></label><div class="spatial-form-levels" hidden><label class="spatial-form-field"><span>地下楼层</span><input class="pacom-input" disabled name="levels" placeholder="如 B1、B2" aria-describedby="space-level-format"></label><small id="space-level-format">可稍后添加，每层独立保存图纸。</small></div>'+(a.length?Xr(a):"")+'</div></div><footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-sp="cancel">取消</button><button class="pacom-btn reg-primary" type="submit">创建空间</button></footer></form>',e.append(i),i.showModal();const u=i.querySelector("form"),w=u.querySelector("[name=spaceName]"),p=()=>u.querySelector("[name=spaceKind]:checked").value==="outdoor"?"outdoor":"shared-underground",r=u.querySelector("[name=levels]");let f=!1;u.addEventListener("input",S=>{S.target===w&&(f=!0);const C=p(),$=C==="outdoor";f||(w.value=Oo[C]),r.disabled=$,r.closest(".spatial-form-levels").hidden=$;let K="";if(!$)try{Vi(r.value)}catch(U){K=mn(U)}r.setCustomValidity(K),u.querySelector("[role=alert]").textContent=K,u.querySelector("[type=submit]").disabled=!w.value.trim()||!!K});let h=!1,k="",y="",E="";const g=()=>{i.close(),i.remove(),l.isConnected&&l.focus({preventScroll:!0})};i.oncancel=S=>{S.preventDefault(),h||g()},i.querySelector("[data-sp=cancel]").onclick=g,i.querySelector("[data-close-space]").onclick=()=>{h||g()},u.onsubmit=async S=>{if(S.preventDefault(),h)return;const C=u.querySelector("[role=alert]");C.textContent="";try{if(!E){const $=new FormData(u),K=w.value.trim();if(!K)throw w.focus(),Error("请填写空间名称。");const U={kind:p(),name:K,usage:String($.get("usage")??"").trim(),relatedBuildingIds:$.getAll("building").map(String),levels:Vi(String($.get("levels")??""))},Q=JSON.stringify(U);if(Q!==k&&(y=crypto.randomUUID(),k=Q),h=!0,u.inert=!0,E=await n({...U,requestId:y}),!i.isConnected)return;for(const se of u.querySelectorAll("input,select"))se.disabled=!0;u.querySelector("[type=submit]").textContent="重新读取",u.querySelector("[data-sp=cancel]").textContent="关闭"}h=!0,u.inert=!0,await s(E),i.isConnected&&g()}catch($){C.textContent=(E?"空间已创建。":"")+mn($)}finally{u.inert=!1,h=!1}}}function cp(e,t,a){if(e.kind==="shared-underground"&&!t)return"";const n=Wo(e,t||void 0),s=n.draft??n.current,l=za("upload",Ee("upload",16)+(s?" 更换图纸":" 上传图纸"),!s),i=n.draft?za("calibrate","在项目地图上定位"):"",c=a&&s?'<details class="space-sheet-more"><summary aria-label="更多图纸操作">'+Ee("more-horizontal",16)+"</summary><div>"+i+l+(n.draft?za("discard",n.current?"放弃新图":"移除独立图纸"):"")+"</div></details>":"";return'<section class="sp-sheet" data-sheet-version="'+(s?.planVersion??0)+'"><div class="sp-sheet-heading"><h3>空间图纸</h3><span>'+(n.draft?"独立图纸":s?.calibration?"已校准 · V"+s.planVersion:"")+"</span></div>"+(s?'<div class="sp-preview"><img alt="图纸独立预览" src="'+o(s.imageUrl)+'"><span class="sp-preview-status" role="status" hidden>图纸暂时无法读取，可打开原图重试。</span><div class="sp-points"></div></div><p class="space-file-name">'+o(s.fileName)+"</p>"+(n.current&&n.draft?'<p class="sp-sub">项目地图继续使用已校准的 V'+n.current.planVersion+"。</p>":""):'<p class="sp-sub">尚无图纸。</p>')+'<div class="sp-buttons">'+(s?za("original","查看图纸",!0):"")+(a&&!s?l:"")+c+'</div><input type="file" aria-label="选择空间图纸" accept="image/png,image/jpeg,image/webp" hidden><p role="alert"></p></section>'}function dp(e,t){const a=t.naturalWidth,n=t.naturalHeight,s=Math.min(1,512/Math.max(a,n)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(a*s)),l.height=Math.max(1,Math.round(n*s));const i=l.getContext("2d",{willReadFrequently:!0});if(!i)return;let c;try{i.drawImage(t,0,0,l.width,l.height),c=i.getImageData(0,0,l.width,l.height).data}catch{return}let u=l.width,w=l.height,p=0,r=0;for(let h=0;h<l.height;h++)for(let k=0;k<l.width;k++)c[(h*l.width+k)*4+3]<8||(u=Math.min(u,k),p=Math.max(p,k+1),w=Math.min(w,h),r=Math.max(r,h+1));if(u>=p||w>=r)return;const f=2;u=Math.max(0,u-f),p=Math.min(l.width,p+f),w=Math.max(0,w-f),r=Math.min(l.height,r+f),!(u===0&&w===0&&p===l.width&&r===l.height)&&(e.style.setProperty("--drawing-fit-width","min("+100*l.width/(p-u)+"cqw,"+100*(a/n)*l.height/(r-w)+"cqh)"),e.style.setProperty("--drawing-center-x",-50*(u+p)/l.width+"%"),e.style.setProperty("--drawing-center-y",-50*(w+r)/l.height+"%"),e.setAttribute("data-fit-ink",""))}function Jr(e,t,a,n){e.className="sp-original",e.removeAttribute("aria-labelledby"),e.setAttribute("aria-label","图纸原图"),e.innerHTML='<header><h2></h2><button type="button" class="pacom-btn" data-size disabled>原始尺寸</button>'+(n?'<button type="button" class="pacom-btn" data-original-details>空间资料</button>':"")+'<button type="button" class="pacom-btn" data-close>关闭</button></header><div class="sp-original-viewport" role="region" aria-label="图纸浏览区" tabindex="0"><img hidden><div class="sp-original-state"><span role="status"></span><button type="button" class="pacom-btn" data-retry hidden>重试</button></div></div>',e.querySelector("h2").textContent=t.fileName;const s=e.querySelector(".sp-original-viewport"),l=s.querySelector("img");l.alt=t.fileName;const i=e.querySelector("[data-size]"),c=s.querySelector(".sp-original-state"),u=c.querySelector("[role=status]"),w=c.querySelector("[data-retry]");l.onload=()=>{if(!e.open)return;dp(s,l),c.hidden=!0,l.hidden=!1,i.disabled=!1;const r=e.parentElement?.closest(".pd-profile")?.querySelector(".sp-preview img");r?.complete&&!r.naturalWidth&&(r.src=t.imageUrl)},l.onerror=()=>{u.textContent="图纸暂时无法读取，请重试或重新打开资料。",w.hidden=!1};const p=()=>{u.textContent="正在读取图纸…",w.hidden=!0,c.hidden=!1,l.hidden=!0,i.disabled=!0,l.src=t.imageUrl};w.onclick=()=>{s.focus({preventScroll:!0}),p()},i.onclick=()=>{const r=s.toggleAttribute("data-native");i.textContent=r?"适应窗口":"原始尺寸",r&&s.scrollTo((s.scrollWidth-s.clientWidth)/2,(s.scrollHeight-s.clientHeight)/2),s.focus({preventScroll:!0})},n&&(e.querySelector("[data-original-details]").onclick=n),e.querySelector("[data-close]").onclick=a,e.oncancel=r=>{r.preventDefault(),r.stopPropagation(),a()},e.onclick=r=>{if(r.target!==e)return;const f=e.getBoundingClientRect();(r.clientX<f.left||r.clientX>f.right||r.clientY<f.top||r.clientY>f.bottom)&&a()},e.showModal(),p()}function pp(e,t,a,n){const s=document.createElement("dialog"),l=()=>{n.removeEventListener("abort",l),s.close(),s.remove(),a.isConnected&&a.focus({preventScroll:!0})};n.addEventListener("abort",l,{once:!0}),e.append(s),Jr(s,t,l)}function up(e,t,a,n,s,l,i,c){const u=new AbortController,w=a||void 0,p=m=>e.querySelector(m),r=(m,N)=>{const H=p('[data-sp="'+m+'"]');H&&(H.onclick=N)},f=e.querySelector(".sp-sheet");let h=!1;async function k(m){if(h||!e.isConnected)return;h=!0,e.setAttribute("aria-busy","true");const N=e.querySelector(".sp-relations [role=alert],.sp-edit [role=alert]")??e.querySelector(".sp-sheet>[role=alert],.sp-levels [role=alert]");try{await l(m)}catch(H){N&&(N.textContent=mn(H))}finally{h=!1,e.removeAttribute("aria-busy")}}if(r("relations",()=>{if(p(".sp-relations"))return;const m=p("[data-sp=relations]"),N=document.createElement("form");N.className="sp-relations",N.innerHTML=Xr(i,t.relatedBuildingIds)+'<p role="alert"></p><footer>'+za("cancel-relations","取消")+'<button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存</button></footer>',m.closest("dl").after(N),m.hidden=!0;const V=[...N.querySelectorAll("[name=building]")],fe=N.querySelector("[type=submit]"),Se=()=>V.some(ve=>ve.checked!==t.relatedBuildingIds.includes(ve.value)),Ie=()=>{h||(N.remove(),m.hidden=!1,m.focus({preventScroll:!0}))};N.oninput=()=>{fe.disabled=!Se()},N.querySelector("[data-sp=cancel-relations]").onclick=Ie,N.onkeydown=ve=>{ve.key==="Escape"&&(ve.preventDefault(),ve.stopPropagation(),Ie())},N.onsubmit=async ve=>{if(ve.preventDefault(),h||!Se())return;const Re=V.filter(qe=>qe.checked).map(qe=>qe.value);N.inert=!0;try{await k({op:"related-buildings",relatedBuildingIds:Re})}finally{N.inert=!1}},V[0]?.focus()}),r("levels",()=>{if(p(".sp-levels"))return;const m=document.createElement("form");m.className="sp-levels",m.innerHTML='<label>地下楼层<input name="levels" required placeholder="例如 B3、B4"></label><p role="alert"></p><button class="pacom-btn" type="submit">添加</button>',e.append(m),m.querySelector("input").focus(),m.onsubmit=N=>{N.preventDefault();try{k({op:"levels",levels:Vi(m.querySelector("input").value)})}catch(H){m.querySelector("[role=alert]").textContent=mn(H)}}}),!f)return()=>u.abort();const y=Wo(t,w),E=y.draft??y.current,g=p("[data-sp=original]");E&&g&&(g.onclick=()=>pp(e,E,g,u.signal));const S=f.querySelector(".sp-preview img"),C=f.querySelector(".sp-preview-status");if(S&&C){const m=()=>{const N=S.complete&&!S.naturalWidth;S.hidden=N,C.hidden=!N,f.querySelector(".sp-points").hidden=N};S.addEventListener("load",m,{signal:u.signal}),S.addEventListener("error",m,{signal:u.signal}),m()}const $=y.draft,K=f.querySelector("input");r("upload",()=>K.click());const U=f.querySelector("details"),Q=U?.querySelector("summary");if(U&&Q&&(U.addEventListener("keydown",m=>{m.key==="Escape"&&U.open&&(m.preventDefault(),m.stopPropagation(),U.open=!1,Q.focus())}),U.addEventListener("click",m=>{if(!m.target.closest("button"))return;const N=U.contains(document.activeElement);U.open=!1,N&&Q.focus()}),e.addEventListener("pointerdown",m=>{U.contains(m.target)||(U.open=!1)},{signal:u.signal})),K.oncancel=()=>(Q??p("[data-sp=upload]"))?.focus(),K.onchange=async()=>{const m=K.files?.[0];if(!m||h)return;const N=f.querySelector("[role=alert]");try{if(m.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const H=await al(m),V=new Image;V.src=H,await V.decode(),u.signal.aborted||await k({op:"upload",floorId:w,fileName:m.name,imageUrl:H,widthPx:V.naturalWidth,heightPx:V.naturalHeight})}catch(H){N.textContent=mn(H)}finally{K.value=""}},r("discard",()=>{if(y.current){k({op:"discard",floorId:w});return}if(f.querySelector("[data-confirm-removal]"))return;const m=document.createElement("div");m.setAttribute("data-confirm-removal",""),m.innerHTML='<p>移除后，此空间将没有可查看的图纸。</p><div class="sp-buttons">'+za("keep","保留图纸")+za("remove","确认移除")+"</div>",f.append(m);const N=m.querySelector("[data-sp=keep]"),H=()=>{m.remove(),Q?.focus()};N.onclick=H,N.focus(),m.onkeydown=V=>{V.key==="Escape"&&(V.preventDefault(),V.stopPropagation(),H())},m.querySelector("[data-sp=remove]").onclick=()=>void k({op:"discard",floorId:w})}),w&&y.current&&!$&&c){const m=f.querySelector(".sp-preview img");c(w).then(N=>{if(u.signal.aborted)return;const H=f.querySelector(".sp-points"),V=N.flatMap(Ie=>{const ve=Ie.planPoint&&Tc(y,Ie.planPoint.planVersion,Ie.planPoint);return ve?[{pt:ve,name:Ie.name}]:[]});function fe(){const Ie=Math.min(m.clientWidth/(m.naturalWidth||1),m.clientHeight/(m.naturalHeight||1)),ve=m.naturalWidth*Ie,Re=m.naturalHeight*Ie;H.style.inset="auto",H.style.left=(m.clientWidth-ve)/2+"px",H.style.top=(m.clientHeight-Re)/2+"px",H.style.width=ve+"px",H.style.height=Re+"px"}H.innerHTML=V.map(({pt:Ie,name:ve})=>'<span class="sp-device" role="img" aria-label="'+o(ve)+'" title="'+o(ve)+'" style="left:'+100*Ie.x+"%;top:"+100*Ie.y+'%"></span>').join("");const Se=new ResizeObserver(fe);Se.observe(m),m.addEventListener("load",fe,{signal:u.signal}),fe(),u.signal.addEventListener("abort",()=>Se.disconnect(),{once:!0})}).catch(()=>{u.signal.aborted||(f.querySelector("[role=alert]").textContent="本层设备点位暂不可读取。")})}function se(m){if(e.querySelector(".sp-edit"))return;const N=$;if(!m&&!N)return;const H=document.createElement("form");H.className="sp-edit",e.classList.add("sp-editing"),f.hidden=!0,H.innerHTML="<h3>"+(m?"绘制室外边界":"校准位置")+'</h3><p class="sp-sub">'+(m?"按边界顺序选点，可直接输入测绘坐标。":"先在图纸上选点，再选择项目地图上的对应位置或填入测绘坐标。至少三个控制点和一个独立检查点。")+'</p><div class="sp-panels">'+(m?"":'<figure><figcaption>图纸</figcaption><div class="sp-image"><img alt="校准图纸" src="'+o(N.imageUrl)+'"></div></figure>')+'<figure><figcaption>项目位置</figcaption><div class="sp-image sp-reference"><span>正在读取项目底图…</span></div><small class="sp-credit"></small></figure></div><div class="sp-fields">'+(m?"":'<label>图上 X（%）<input name="x" type="number" min="0" max="100" step="any"></label><label>图上 Y（%）<input name="y" type="number" min="0" max="100" step="any"></label>')+'<label>经度<input name="lng" type="number" step="any"></label><label>纬度<input name="lat" type="number" step="any"></label><label>坐标系<select name="crs"><option>CGCS2000</option><option>WGS84</option></select></label>'+(m?"":'<label>点类型<select name="role"><option value="control">控制点</option><option value="check">检查点</option></select></label>')+za("add","添加点")+'</div><ol class="sp-pair-list"></ol>'+(m?"":'<label class="sp-tolerance">允许误差（m）<input name="tolerance" type="number" step="any" min="0" placeholder="按项目测量要求填写"></label>')+'<p role="status"></p><p role="alert"></p><footer>'+za("cancel-edit","取消")+(m?"":za("verify","检查偏差"))+'<button type="submit" class="pacom-btn pacom-btn--primary">'+(m?"保存边界":"确认校准")+"</button></footer>",e.append(H);const V=te=>H.elements.namedItem(te),fe=H.querySelector("[role=alert]"),Se=H.querySelector("[role=status]");let Ie;const ve=m?(t.boundary??[]).map(te=>({ground:te,image:{x:0,y:0},check:!1})):[];ve[0]&&(V("crs").value=ve[0].ground.crs);const Re=H.querySelector("ol");function qe(){Re.innerHTML=ve.map((je,v)=>"<li>"+(m?"顶点":je.check?"检查点":"控制点")+" "+(v+1)+"<span>"+je.ground.lng.toFixed(6)+"°, "+je.ground.lat.toFixed(6)+'°</span><button type="button" data-remove="'+v+'" aria-label="移除第 '+(v+1)+' 个点">'+Ee("x",14)+"</button></li>").join("");for(const je of H.querySelectorAll(".sp-dot"))je.remove();const te=H.querySelector(".sp-panels figure:first-child .sp-image"),de=H.querySelector(".sp-reference"),Oe=(je,v,D)=>{const ne=je.querySelector("img");if(!ne?.naturalWidth)return;const ce=Math.min(je.clientWidth/ne.naturalWidth,je.clientHeight/ne.naturalHeight),Le=ne.naturalWidth*ce,Ze=ne.naturalHeight*ce,q=document.createElement("span");q.className="sp-dot",q.textContent=String(D+1),q.style.left=(je.clientWidth-Le)/2+Le*v.x+"px",q.style.top=(je.clientHeight-Ze)/2+Ze*v.y+"px",je.append(q)};ve.forEach((je,v)=>{!m&&te&&Oe(te,je.image,v),Ie&&je.ground.crs===Ie.crs&&Oe(de,Da(Ie,je.ground),v)})}const F=new AbortController;u.signal.addEventListener("abort",()=>F.abort(),{once:!0});const z=H.querySelector(".sp-reference");s?s.frame({purpose:"directory",center:n.location,province:n.province,city:n.city},F.signal).then(async te=>{const de=new Image;de.alt="项目定位底图",de.src=Ys(te),await de.decode(),!F.signal.aborted&&(Ie=te,z.replaceChildren(de),Xs(H.querySelector(".sp-credit"),te),qe())}).catch(()=>{F.signal.aborted||(z.textContent="底图暂不可用，请输入测绘坐标。")}):z.textContent="请输入测绘坐标。";const Z=new ResizeObserver(qe);Z.observe(z),F.signal.addEventListener("abort",()=>Z.disconnect(),{once:!0}),H.addEventListener("click",te=>{const de=te.target,Oe=de.closest(".sp-image"),je=Oe?.querySelector("img");if(Oe&&je?.naturalWidth){const D=Oe.getBoundingClientRect(),ne=Math.min(D.width/je.naturalWidth,D.height/je.naturalHeight),ce=je.naturalWidth*ne,Le=je.naturalHeight*ne,Ze={x:(te.clientX-D.left-(D.width-ce)/2)/ce,y:(te.clientY-D.top-(D.height-Le)/2)/Le};if(Ze.x<0||Ze.x>1||Ze.y<0||Ze.y>1)return;if(Oe===z&&Ie){const q=Bn(Ie,Ze);V("lng").value=q.lng.toFixed(8),V("lat").value=q.lat.toFixed(8),V("crs").value=q.crs}else m||(V("x").value=(Ze.x*100).toFixed(4),V("y").value=(Ze.y*100).toFixed(4))}const v=de.closest("[data-remove]");v&&(ve.splice(Number(v.dataset.remove),1),qe(),Se.textContent="")});const Y=te=>{if(!V(te).value.trim())throw Error("请补齐本组点位。");return Number(V(te).value)};H.querySelector("[data-sp=add]").onclick=()=>{try{const te={lng:Y("lng"),lat:Y("lat"),crs:V("crs").value};if(!Bc(te)||ve.some(Oe=>Oe.ground.crs!==te.crs))throw Error("请核对经纬度并使用同一坐标系。");const de=m?{x:0,y:0}:{x:Y("x")/100,y:Y("y")/100};if(de.x<0||de.x>1||de.y<0||de.y>1)throw Error("图上坐标应在 0 至 100% 之间。");ve.push({ground:te,image:de,check:!m&&V("role").value==="check"});for(const Oe of m?["lng","lat"]:["x","y","lng","lat"])V(Oe).value="";!m&&ve.filter(Oe=>!Oe.check).length>=3&&(V("role").value="check"),qe(),fe.textContent="",Se.textContent=""}catch(te){fe.textContent=mn(te)}};const Ce=()=>{const te=H.querySelector(".sp-image img");return{widthPx:N.widthPx||te?.naturalWidth||0,heightPx:N.heightPx||te?.naturalHeight||0}},Te=()=>{const{widthPx:te,heightPx:de}=Ce(),Oe=Rc(te,de,ve,Y("tolerance"));Se.textContent="最大偏差 "+Oe.maxErrorM.toFixed(2)+" m，符合本次允许误差。",fe.textContent=""},tt=H.querySelector("[data-sp=verify]");tt&&(tt.onclick=()=>{try{Te()}catch(te){Se.textContent="",fe.textContent=mn(te)}}),H.onsubmit=te=>{te.preventDefault();try{m||Te(),k(m?{op:"boundary",vertices:ve.map(de=>de.ground)}:{op:"calibrate",floorId:w,planVersion:N.planVersion,...Ce(),pairs:ve,toleranceM:Y("tolerance")})}catch(de){fe.textContent=mn(de)}},H.querySelector("[data-sp=cancel-edit]").onclick=()=>{F.abort(),H.remove(),f.hidden=!1,e.classList.remove("sp-editing"),(m?p("[data-sp=boundary]"):Q)?.focus()},qe(),H.querySelector("input")?.focus()}return r("calibrate",()=>se(!1)),r("boundary",()=>se(!0)),()=>u.abort()}function Qr(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(p=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),p&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const p=s.getBoundingClientRect(),{width:r,height:f}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-r-8,p.right-r))+"px",n.style.top=Math.max(8,Math.min(innerHeight-f-8,p.bottom+f+14<innerHeight?p.bottom+6:p.top-f-6))+"px"}function c(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function u(p,r){l();const f=document.getElementById(p.getAttribute("aria-controls")??"");if(!f||!e.contains(f))return;n=f,s=p,p.setAttribute("aria-expanded","true"),n.showPopover(),i();const h=c();(r==="first"?h[0]:r==="last"?h.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",p=>{const r=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");r?r===s?l(!0):u(r,p.detail===0?"first":void 0):p.target.closest("[role=menuitem]")&&l()},a);const w=p=>{const r=p.target;n&&!n.contains(r)&&!s?.contains(r)&&l()};return document.addEventListener("pointerdown",w,{...a,capture:!0}),document.addEventListener("focusin",w,a),e.addEventListener("keydown",p=>{const r=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");if(r&&(p.key==="ArrowDown"||p.key==="ArrowUp")){p.preventDefault(),p.stopPropagation(),u(r,p.key==="ArrowUp"?"last":"first");return}if(!n)return;if(p.key==="Escape"){p.preventDefault(),p.stopPropagation(),l(!0);return}if(p.key==="Tab"){l(!0);return}const f=c(),h=f.indexOf(document.activeElement),k={ArrowDown:(h+1)%f.length,ArrowUp:h<=0?f.length-1:h-1,Home:0,End:f.length-1}[p.key];k!==void 0&&(p.preventDefault(),p.stopPropagation(),f[k]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}function mp(e,t,a,n){const s=e.filter(p=>"building"in p),l=n?"可见楼宇":"楼宇";if(!a){const p=s.map(r=>'<article class="pd-card" aria-label="'+o(r.building.name)+'">'+il(r,"card")+"</article>").join("");return'<div class="space-directory">'+(p?'<section class="space-buildings" aria-label="'+l+'"><h3 class="catalog-section">'+l+'</h3><div class="space-card-grid">'+p+"</div></section>":"")+ll(t,"共用区域")+"</div>"}const i=s.map(p=>{const r=p.building;return'<tr><td><span class="space-list-name">'+(Ws(p,!0)+"<span>"+sl(p,"pd-row-name")+(r.usage?"<small>"+o(r.usage)+"</small>":"")+"</span>")+"</span></td><td>楼宇</td><td>"+o(p.floors)+"</td><td>"+Hs(p,"list")+"</td></tr>"}),u=[...t].sort((p,r)=>+(p.kind!=="outdoor")-+(r.kind!=="outdoor")).map(p=>{const r=p.kind==="outdoor",f=' data-show-space="'+o(p.id)+'"',h='<span class="space-list-symbol">'+Ee(r?"map":"layers",16)+'</span><span><button type="button" class="pd-row-name"'+f+(r?" data-open-drawing":"")+">"+o(p.name)+"</button>"+(p.usage?"<small>"+o(p.usage)+"</small>":"")+"</span>",k=r?"地表":Wr(p)||(n?"暂无可见楼层":"暂无楼层");return'<tr><td><span class="space-list-name">'+h+"</span></td><td>"+Oo[p.kind]+'</td><td><span class="pd-space-links">'+k+'</span></td><td><button type="button" class="space-details-button"'+f+' aria-label="查看'+o(p.name)+'资料">'+Ee("chevron-right",16)+"</button></td></tr>"}),w=(p,r)=>r.length?'<tbody aria-label="'+p+'"><tr class="space-table-group"><th scope="rowgroup" colspan="4">'+p+"</th></tr>"+r.join("")+"</tbody>":"";return'<div class="pd-tablebox"><table class="pd-table space-list" aria-label="项目空间列表"><colgroup><col><col><col><col></colgroup><thead><tr><th scope="col">名称</th><th scope="col">类型</th><th scope="col">'+(n?"可见楼层":"楼层")+'</th><th scope="col" aria-label="操作"></th></tr></thead>'+w(l,i)+w("共用区域",u)+"</table></div>"}const Zi=38*Math.PI/180,Li=(e,t,a)=>Math.min(Math.max(e,t),a);function Gi(e,t,a){return{x:t,y:e.tilted?a/Math.cos(Zi):a}}function No(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(Zi)-n*t.scale*Math.sin(Zi):l;return{x:e.width/2+s,y:e.height/2+i}}function fo(e,t){const a=Gi(e,e.width/2,-e.height/2),n=Gi(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=Li(t.scale,l,Math.max(l*6,3));return{scale:i,x:Li(t.x,s/i,e.imageWidth-s/i),y:Li(t.y,-a.y/i,e.imageHeight-n.y/i)}}function fp(e,t,a=0){if(!t.length)return fo(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(k=>k.x),s=t.map(k=>k.y),l=Math.min(...n),i=Math.max(...n),c=Math.min(...s),u=Math.max(...s),w=Math.min(.65*e.width,Math.max(1,e.width-a-24)),p=Math.min(w/Math.max(1,i-l),.53*e.height/Math.max(1,u-c),2),r=fo(e,{x:(l+i)/2,y:(c+u)/2,scale:p}),h=e.width/2+(i-r.x)*r.scale-(e.width-a);return h<=0?r:fo(e,{...r,x:r.x+h/r.scale})}function gp(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(c=>[c,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const c=i.footprint;if(!c.length||!c.every(S=>S&&ha(e,{lng:S.lng,lat:S.lat,crs:S.crs??e.crs})))continue;const u=c.map(S=>Da(e,{...S,crs:e.crs})),w=u[u.length-1];w.x===u[0].x&&w.y===u[0].y&&u.pop();let p=1/0,r=-1/0,f=1/0,h=-1/0;for(const S of u)p=Math.min(p,S.x),r=Math.max(r,S.x),f=Math.min(f,S.y),h=Math.max(h,S.y);if(!(r>p&&h>f)||!zc(u.map(S=>({x:(S.x-p)/(r-p),y:(S.y-f)/(h-f)}))))continue;const k=c.reduce((S,C)=>S+C.lat,0)/c.length,y=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(k*Math.PI/180);if(!(y>0))continue;const E=u.map(S=>({x:S.x*t,y:S.y*a})),g=i.heightMeters*t/y;Number.isFinite(g)&&l.push({base:E,height:g,depth:h*a})}return l.sort((i,c)=>i.depth-c.depth)}function vp(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,c){const u=document.createElementNS("http://www.w3.org/2000/svg","polygon");u.setAttribute("class",c),u.setAttribute("points",i.map(w=>w.x+","+w.y).join(" ")),s.append(u)}for(const i of t){const c=i.base.map(p=>No(a,n,p)),u=i.base.map(p=>No(a,n,p,i.height)),w=i.base.map((p,r)=>{const f=(r+1)%i.base.length;return{depth:p.y+i.base[f].y,points:[c[r],c[f],u[f],u[r]]}});for(const p of w.sort((r,f)=>r.depth-f.depth))l(p.points,"wall");l(u,"roof")}e.replaceChildren(s)}const bp=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}];function hp(e,t,a,n,s){const l=e.querySelector(".map-plan-layer"),i=t.flatMap(S=>S.floors.map(C=>({id:C.id,name:C.name,space:S}))),c=[];for(const S of t){const C=S.kind==="outdoor"?[void 0]:S.floors.map($=>$.id);for(const $ of C){const K=Wo(S,$).current;K?.calibration&&c.push({space:S,floor:$,drawing:K})}}c.some(S=>S.floor===a.plane)||delete a.plane;const u=S=>bp.map(C=>Oc(Nc(S.drawing),C)),w=c.flatMap(u),p=e.querySelector(".sp-map-plane"),r=t.flatMap(S=>(S.kind==="outdoor"?[{id:"",name:S.name}]:S.floors.map($=>({id:$.id,name:S.name+" · "+$.name}))).map($=>({...$,space:S,sheets:Wo(S,$.id||void 0)})).filter($=>$.sheets.current||$.sheets.draft)).sort((S,C)=>+(S.space.kind!=="outdoor")-+(C.space.kind!=="outdoor")),f=document.createElement("button"),h=document.createElement("div");f.type="button",f.className="map-drawing-trigger",f.setAttribute("aria-expanded","false"),h.id="map-drawing-choices",h.className="map-drawing-menu",h.hidden=!0,f.setAttribute("aria-controls",h.id),p.append(f,h);const k=()=>{h.hidden=!0,f.setAttribute("aria-expanded","false")};f.onclick=()=>{h.hidden=!h.hidden,f.setAttribute("aria-expanded",String(!h.hidden))},p.addEventListener("keydown",S=>{S.key==="Escape"&&!h.hidden&&(S.preventDefault(),S.stopPropagation(),k(),f.focus())},{signal:s}),e.ownerDocument.addEventListener("pointerdown",S=>{p.contains(S.target)||k()},{signal:s}),p.addEventListener("focusout",S=>{p.contains(S.relatedTarget)||k()},{signal:s}),h.onclick=S=>{const C=S.target.closest("button");C&&(k(),f.focus({preventScroll:!0}),C.hasAttribute("data-map-plane")&&(a.plane=C.dataset.mapPlane||void 0,n()))};let y="";function E(S){const C=S?c.filter(N=>u(N).every(H=>S(H))):[],$=i.filter(N=>C.some(H=>H.floor===N.id));S&&a.plane&&!$.some(N=>N.id===a.plane)&&delete a.plane;const K=$.find(N=>N.id===a.plane),U=$.length?"<h4>地图图层</h4>"+[{id:"",name:"地表"},...$.map(N=>({id:N.id,name:$.some(H=>H.id!==N.id&&H.name===N.name)?N.space.name+" · "+N.name:N.name}))].map(N=>'<button type="button" data-map-plane="'+o(N.id)+'" aria-pressed="'+(N.id===(a.plane??""))+'">'+o(N.name)+"</button>").join(""):"",Q=r.filter(N=>N.sheets.draft||!C.some(H=>H.space.id===N.space.id&&(H.floor??"")===N.id)),se=Q.length?"<h4>独立图纸</h4>"+Q.map(N=>'<button type="button" data-open-drawing data-show-space="'+o(N.space.id)+'" data-space-floor="'+o(N.id)+'">'+Ee("file-text",14)+o(N.name)+"</button>").join(""):"",m=U+se;p.hidden=!m,y!==m&&(y=m,h.innerHTML=m,f.innerHTML=Ee($.length?"layers":"file-text",16)+o(K?.name??($.length?"地表":"图纸"))+Ee("chevron-down",12))}E();function g(S){E(S),e.toggleAttribute("data-underground",!!a.plane);const C=new Map([...l.querySelectorAll(":scope > g")].map(K=>[K.dataset.space,K])),$="http://www.w3.org/2000/svg";for(const K of c.filter(U=>U.floor===a.plane)){const U=K.floor??K.space.id,Q=u(K).map(S);if(!Q.every(Se=>!!Se))continue;const[se,m,N]=Q;let H=C.get(U);if(!H){H=document.createElementNS($,"g"),H.dataset.space=U;const Se=document.createElementNS($,"image");if(Se.dataset.space=U,Se.setAttribute("width","1"),Se.setAttribute("height","1"),Se.setAttribute("preserveAspectRatio","none"),Se.setAttribute("aria-label",K.drawing.fileName),Se.setAttribute("href",K.drawing.imageUrl),H.append(Se),l.append(H),!K.floor&&K.space.boundary?.length){const Ie=document.createElementNS($,"clipPath");Ie.id="clip-"+crypto.randomUUID(),Ie.append(document.createElementNS($,"polygon")),H.prepend(Ie),H.setAttribute("clip-path","url(#"+Ie.id+")")}}const V=H.querySelector("image"),fe=H.querySelector("polygon");if(fe){const Se=K.space.boundary.map(S);fe.setAttribute("points",Se.every(Ie=>!!Ie)?Se.map(Ie=>Ie.x+","+Ie.y).join(" "):"")}C.delete(U),V.setAttribute("transform","matrix("+[m.x-se.x,m.y-se.y,N.x-se.x,N.y-se.y,se.x,se.y].join(" ")+")"),V.setAttribute("opacity",K.floor?"0.94":"0.68")}for(const K of C.values())K.remove()}return{reference:w,paint:g,fitPoints(S){return w.flatMap(C=>{const $=an(S,C);return $?[Da(S,$)]:[]})}}}function yp(e){const t=e[0];if(!t)return;const a=e.filter(r=>r.crs===t.crs),n=a.map(r=>r.lng),s=a.map(r=>r.lat),l=(Math.max(...n)+Math.min(...n))/2,i=(Math.max(...s)+Math.min(...s))/2,c=Math.cos(i*Math.PI/180),u=Math.max(25e-5,(Math.max(...n)-Math.min(...n))*c/2,(Math.max(...s)-Math.min(...s))/2)*1.5,w=document.createElement("canvas");w.width=w.height=1024;const p=w.getContext("2d");p.fillStyle="#fafafa",p.fillRect(0,0,1024,1024),p.strokeStyle="#d9ddde";for(let r=0;r<=1024;r+=64)p.beginPath(),p.moveTo(r,0),p.lineTo(r,1024),p.moveTo(0,r),p.lineTo(1024,r),p.stroke();return{crs:t.crs,projection:"web-mercator",bounds:{west:l-u/c,east:l+u/c,north:i+u,south:i-u},imageUrl:w.toDataURL(),attribution:"项目坐标网",attributionUrl:""}}function $p(e,t,a,n,s,l,i=[]){const c=t.length?Yo(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",u=i.filter(q=>q.boundary&&q.boundary.length>=3&&q.boundary.every(ee=>zn(ee)&&Ua(ee.crs))),w=t.filter(q=>{const ee=Xt(q);return ee.location?.confirmed&&zn(ee.location)&&Ua(ee.location.crs)}),p=(q,ee,ae)=>`<button type="button" data-map-tool="${q}" aria-label="${ee}">${ae}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${c}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <svg class="map-plan-layer" aria-label="已校准空间图纸"></svg><div class="map-gesture" tabindex="0" role="group" aria-label="${c}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="共用区域边界"></svg><div class="map-markers"></div><div class="sp-map-plane"></div>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${p("layer","切换底图",Ee("map"))}</div>
        <div role="group" aria-label="地图视角">${p("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${p("fit","显示全部"+c,Ee("scan"))}${p("in","放大",Ee("plus"))}${p("out","缩小",Ee("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const r=e.querySelector("figure"),f=r.querySelector(".map-ground"),h=r.querySelector(".map-buildings"),k=r.querySelector(".map-gesture"),y=r.querySelector(".map-spaces"),E=u.map(q=>{const ee=document.createElementNS("http://www.w3.org/2000/svg","polygon");return ee.setAttribute("role","button"),ee.setAttribute("aria-label",q.name),ee.dataset.showSpace=q.id,ee.style.display="none",ee.addEventListener("keydown",ae=>{(ae.key==="Enter"||ae.key===" ")&&(ae.preventDefault(),ee.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),y.append(ee),{space:q,shape:ee,points:[]}}),g=r.querySelector(".map-markers"),S=r.querySelector(".catalog-map-tools"),C=r.querySelector("[role=status]"),$=r.querySelector("[data-map-retry]"),K=r.querySelector("figcaption"),U=new AbortController,Q={signal:U.signal};let se,m,N,H,V=!0,fe=[],Se=n.layer??"street",Ie=[],ve,Re,qe=0,F=l;const z=hp(r,i,n,()=>{Te(),s(),v(),Oe()},U.signal),Z=[...u.flatMap(q=>q.boundary),...z.reference],Y=q=>r.querySelector(`[data-map-tool="${q}"]`);function Ce(){return{width:r.clientWidth,height:r.clientHeight,imageWidth:m?.naturalWidth??1,imageHeight:m?.naturalHeight??1,tilted:!n.plane&&!!n.view3d&&fe.length>0}}function Te(q=!1){clearTimeout(qe);const ee=Re;ve?.remove(),ve=void 0,Re=void 0,ee?.setAttribute("aria-expanded","false"),q&&ee?.isConnected&&ee.focus({preventScroll:!0})}function tt(){if(!ve||!Re)return;const q=r.getBoundingClientRect(),ee=Re.getBoundingClientRect(),ae=Math.min(q.width-ve.offsetWidth-8,Math.max(8,ee.left-q.left+ee.width/2-ve.offsetWidth/2)),ge=ee.top-q.top-ve.offsetHeight-5;ve.style.left=Math.max(8,ae)+"px",ve.style.top=Math.max(8,Math.min(q.height-ve.offsetHeight-26,ge>=8?ge:ee.bottom-q.top+5))+"px"}function te(q,ee,ae=!1){Re!==q&&Te(),clearTimeout(qe),Re=q,q.setAttribute("aria-expanded","true"),ve||(ve=document.createElement("aside"),ve.className="catalog-popup",ve.setAttribute("aria-label",c+"摘要"),r.append(ve),ve.onpointerenter=()=>clearTimeout(qe),ve.onpointerleave=ge=>{ge.pointerType==="mouse"&&de()}),ve.innerHTML=(ee.length===1?il(ee[0],"map"):"<h4>同一位置的"+c+"</h4>"+ee.map(Xt).map(ge=>`<button type="button" data-map-choice="${o(ge.id)}">${o(ge.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${c}摘要">${Ee("x",14)}</button>`,ve.querySelector(".map-close").onclick=()=>Te(!0);for(const ge of ve.querySelectorAll("[data-map-choice]"))ge.onclick=()=>{const re=ee.find(be=>Xt(be).id===ge.dataset.mapChoice);re&&te(q,[re],!0)};tt(),ae&&ve.querySelector("button")?.focus({preventScroll:!0})}function de(){clearTimeout(qe),qe=window.setTimeout(()=>{!ve?.matches(":hover,:focus-within")&&!Re?.matches(":hover,:focus-visible")&&!ve?.querySelector(":popover-open")&&Te()},220)}function Oe(){if(!m||!N)return;const q=Ce();if(!q.width||!q.height)return;const ee=r.getBoundingClientRect();if(V||!H){const re=Ie.find(R=>!R.pin.hidden)?.pin.offsetWidth||44,be=ee.right-S.getBoundingClientRect().left+re/2+4;H=fp(q,[...Ie.map(R=>R.point),...E.flatMap(R=>R.points),...z.fitPoints(N).map(R=>({x:R.x*q.imageWidth,y:R.y*q.imageHeight}))],be)}else H=fo(q,H);const ae=H;vp(h,fe,q,ae),z.paint(re=>{const be=an(N,re);if(!be)return;const R=Da(N,be);return No(q,ae,{x:R.x*q.imageWidth,y:R.y*q.imageHeight})});for(const{shape:re,points:be}of E)be.length&&re.setAttribute("points",be.map(R=>{const A=No(q,ae,R);return A.x+","+A.y}).join(" "));f.style.transform=q.tilted?"rotateX(38deg)":"none",m.style.width=q.imageWidth*ae.scale+"px",m.style.height=q.imageHeight*ae.scale+"px",m.style.left=q.width/2-ae.x*ae.scale+"px",m.style.top=q.height/2-ae.y*ae.scale+"px";const ge=[...r.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(re=>!re.hasAttribute("hidden")).map(re=>re.getBoundingClientRect());for(const re of Ie){const{x:be,y:R}=No(q,ae,re.point),A=re.pin;A.style.left=be+"px",A.style.top=R+"px",A.hidden=be<0||R<0||be>q.width||R>q.height,A.hidden||ge.push(A.getBoundingClientRect())}for(const{pin:re}of Ie){const be=re.querySelector(".map-marker-name");if(be.hidden=re.hidden,be.hidden)continue;let R=!1;for(const A of["right","left","above","below"]){be.dataset.side=A;const me=be.getBoundingClientRect();if(me.left>=ee.left+3&&me.right<=ee.right-3&&me.top>=ee.top+3&&me.bottom<=ee.bottom-3&&!ge.some(P=>me.left<P.right&&me.right>P.left&&me.top<P.bottom&&me.bottom>P.top)){ge.push(me),R=!0;break}}be.hidden=!R}Re?.hidden?Te():tt(),Y("in").disabled=fo(q,{...ae,scale:ae.scale*1.4}).scale-ae.scale<1e-5,Y("out").disabled=ae.scale-fo(q,{...ae,scale:ae.scale/1.4}).scale<1e-5}function je(){if(Ie=[],g.replaceChildren(),!N||!m)return;for(const ee of E){const ae=ee.space.boundary.map(ge=>an(N,ge));ee.points=ae.every(ge=>ge&&ha(N,ge))?ae.map(ge=>{const re=Da(N,ge);return{x:re.x*m.naturalWidth,y:re.y*m.naturalHeight}}):[],ee.shape.style.display=ee.points.length?"":"none",ee.shape.setAttribute("tabindex",ee.points.length?"0":"-1")}const q=new Map;for(const ee of w){const ae=an(N,Xt(ee).location);if(!ae||!ha(N,ae))continue;const ge=ae.lng+","+ae.lat,re=q.get(ge);re?re.items.push(ee):q.set(ge,{items:[ee],point:Da(N,ae)})}for(const{items:ee,point:ae}of q.values()){const ge=Xt(ee[0]),re=document.createElement("button");re.type="button",re.className="map-marker",re.dataset.pin=ge.id,re.setAttribute("aria-expanded","false"),re.setAttribute("aria-label","查看"+ee.map(be=>Xt(be).name).join("、")+"的"+c+"摘要"),re.innerHTML=Ee("map-pin",20)+`<span class="map-marker-name">${o(ee.length===1?ge.name:ee.length+" 个"+c)}</span>`,re.onpointerenter=be=>{be.pointerType==="mouse"&&re!==Re&&!ve?.matches(":focus-within")&&te(re,ee)},re.onpointerleave=be=>{be.pointerType==="mouse"&&de()},re.onclick=be=>te(re,ee,be.detail===0),Ie.push({items:ee,pin:re,point:{x:ae.x*m.naturalWidth,y:ae.y*m.naturalHeight}}),g.append(re)}}function v(){const q=Y("layer"),ee=N?N.layer??"street":Se,ae=ee==="satellite",ge=ae?"卫星影像":"标准地图",re=ae?"标准地图":"卫星影像",be=N?`当前${ge}，切换到${re}`:`${ge}${se?"加载中":"未加载"}，切换到${re}`;q.dataset.layer!==ee&&(q.innerHTML=Ee(ae?"satellite":"map"),q.dataset.layer=ee),q.setAttribute("aria-label",be),q.setAttribute("aria-disabled",String(!!se||!a||!w.length&&!u.length&&!z.reference.length));const R=Y("camera"),A=!n.plane&&!!n.view3d&&fe.length>0;R.textContent=A?"3D":"2D",R.setAttribute("aria-label",A?"当前 3D，切换到 2D":fe.length?"当前 2D，切换到 3D":"地图视角 2D"),R.setAttribute("aria-disabled",String(!!n.plane||!fe.length)),R.disabled=!m}async function D(q=Se){se?.abort();const ee=se=new AbortController;Se=q;const ae=w.find(ge=>Xt(ge).id===n.selectedId)??w[0];if(Te(),$.hidden=!0,m||(Y("in").disabled=Y("out").disabled=Y("fit").disabled=!0),v(),!a&&!Z.length||!ae&&!Z.length){se=void 0,v(),C.textContent=w.length||u.length?"地图服务暂不可用，可在卡片或列表中查看。":"当前"+c+"没有已确认的可用位置。";return}C.textContent="正在读取地图…";try{const ge=ae?Xt(ae).location:u[0]?.boundary?.[0]??z.reference[0],re=[...w.map(W=>Xt(W).location),...Z],be=re.filter(W=>W.crs===ge.crs),R=be.map(W=>W.lng),A=be.map(W=>W.lat),me={west:Math.min(...R),east:Math.max(...R),south:Math.min(...A),north:Math.max(...A)};let P,ie=!1;try{if(!a)throw Error("缺少底图服务");P=await a.frame({province:ae?.project.province,city:ae?.project.city,center:ge,bounds:me,referencePoints:re,purpose:"directory",layer:q},ee.signal)}catch(W){if(ee.signal.aborted||m||q==="satellite")throw W;const ue=yp(Z);if(!ue)throw W;P=ue,ie=!0}if(ee.signal.aborted)return;if((P.layer??"street")!==q)throw Error("服务返回的图层与所选图层不符。");const Fe=new Image;if(Fe.alt=q==="satellite"?"项目卫星影像":"项目标准地图",Fe.draggable=!1,Fe.src=ie?P.imageUrl:Ys(P),ie&&(Fe.alt="项目坐标网"),await Fe.decode(),ee.signal.aborted)return;const ut=N,Ke=m,rt=H,j=gp(P,Fe.naturalWidth,Fe.naturalHeight,t);if(m=Fe,N=P,fe=j,f.replaceChildren(Fe),ie?(K.hidden=!1,K.textContent="项目坐标网 · 地理底图未加载"):Xs(K,P),n.view3d&&!fe.length&&(n.view3d=!1),n.layer=q,s(),Te(),Ie=[],g.replaceChildren(),!V&&ut&&Ke&&rt&&ut.crs===P.crs){const W=Da(P,Bn(ut,{x:rt.x/Ke.naturalWidth,y:rt.y/Ke.naturalHeight}));H={x:W.x*Fe.naturalWidth,y:W.y*Fe.naturalHeight,scale:rt.scale*Ke.naturalWidth/Fe.naturalWidth*(P.bounds.east-P.bounds.west)/(ut.bounds.east-ut.bounds.west)}}else V=!0;je(),v(),Oe(),Y("fit").disabled=!1;const T=Ie.reduce((W,ue)=>W+ue.items.length,0),O=T===t.length?"显示全部"+c:"复位当前地图";if(Y("fit").setAttribute("aria-label",O),C.textContent=T===t.length?"":`此图显示 ${T} / ${t.length} 个${c}。其余${c}可在卡片或列表中查看。`,F){const{selector:W,markerId:ue}=F,_e=r.querySelector(W),Ne=_e?.getClientRects().length?_e:Ie.find(Ue=>Ue.items.some(ft=>Xt(ft).id===ue))?.pin;Ne?.getClientRects().length&&Ne.focus({preventScroll:!0}),F=void 0}}catch{if(ee.signal.aborted)return;const ge=q==="satellite"?"卫星影像":"标准地图";C.textContent=ge+"暂不可用。"+(m?"已保留当前底图。":"可重试或切换底图。"),$.hidden=!1}finally{se===ee&&!ee.signal.aborted&&(se=void 0,v())}}function ne(q){H&&(H.scale*=q,V=!1,Oe())}r.addEventListener("click",q=>{const ee=q.target.closest("[data-map-tool]")?.dataset.mapTool;if(ee==="layer"&&!se&&a&&(w.length||u.length||z.reference.length)){const ae=N?N.layer??"street":Se;D(ae==="street"?"satellite":"street")}ee==="camera"&&m&&fe.length&&!n.plane&&(n.view3d=!n.view3d,s(),v(),Oe()),(ee==="in"||ee==="out")&&ne(ee==="in"?1.35:1/1.35),ee==="fit"&&(V=!0,Oe())},Q),$.onclick=()=>void D();for(const q of r.querySelectorAll("[data-map-tool]"))q.onpointerenter=q.onfocus=()=>{delete q.dataset.tipDismissed};r.addEventListener("keydown",q=>{if(q.key==="Escape"){const ee=r.querySelector("[data-map-tool]:hover"),ae=r.querySelector("[data-map-tool]:focus-visible");ee&&(ee.dataset.tipDismissed=""),ae&&(ae.dataset.tipDismissed="")}q.key==="Escape"&&ve&&(q.stopPropagation(),q.preventDefault(),Te(!0))},Q),k.onkeydown=q=>{if(!H)return;if(q.key==="+"||q.key==="="||q.key==="-"){q.preventDefault(),ne(q.key==="-"?1/1.35:1.35);return}const ee=70/H.scale,ae={ArrowUp:[0,-ee],ArrowDown:[0,ee],ArrowLeft:[-ee,0],ArrowRight:[ee,0]}[q.key];ae&&(q.preventDefault(),H.x+=ae[0],H.y+=ae[1],V=!1,Oe())};let ce;const Le=q=>{const ee=k.getBoundingClientRect();return Gi(Ce(),q.clientX-ee.left-ee.width/2,q.clientY-ee.top-ee.height/2)};k.onpointerdown=q=>{q.button!==0||!H||(Te(),ce={id:q.pointerId,at:Le(q),camera:{...H}},k.setPointerCapture(q.pointerId))},k.onpointermove=q=>{if(!ce||q.pointerId!==ce.id)return;const ee=Le(q),ae=ce.camera;V=!1,H={...ae,x:ae.x+(ce.at.x-ee.x)/ae.scale,y:ae.y+(ce.at.y-ee.y)/ae.scale},Oe()},k.onlostpointercapture=()=>{ce=void 0};const Ze=new ResizeObserver(Oe);return Ze.observe(r),D(),()=>{se?.abort(),U.abort(),Ze.disconnect(),Te()}}function wp(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),c=[...i.querySelectorAll("[data-directory-mode]")],u=new AbortController,w={signal:u.signal},p=Qr(t),r=window.matchMedia("(max-width: 640px)");function f(){const E=t.querySelector(".space-directory"),g=E?.querySelector(r.matches?".pd-spaces":".space-buildings");if(!E||!g||E.firstElementChild===g)return;const S=document.activeElement;E.prepend(g),S instanceof HTMLElement&&g.contains(S)&&S.focus({preventScroll:!0})}r.addEventListener("change",f,w);let h;const k=new Map(a.map(E=>[Xt(E).id,E]));function y(){h?.(),h=void 0,p.close();const E=c.find(S=>S.dataset.directoryMode===n.mode)??c[0],g=el(i.parentElement);for(const S of c)S.setAttribute("aria-selected",String(S===E)),S.tabIndex=S===E?0:-1;if(vo(i.parentElement,g),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",E.id),!a.length&&l.empty&&!l.spaces?.length)t.innerHTML=l.empty;else if(n.mode==="map")h=$p(t,a,s,n,l.remember,l.focusTarget,l.spaces),l.focusTarget=void 0;else if(l.spaces!==void 0)t.innerHTML=mp(a,l.spaces,n.mode==="list",!!l.partial),f();else if(n.mode==="list"){const[S,C]=n.sort.split("-");t.innerHTML=Wd(a,S==="count"?"count":"name",C!=="desc")}else t.innerHTML=Vd(a)}for(const E of c){const g=()=>{delete E.dataset.tipDismissed,E.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};E.addEventListener("pointerenter",g,w),E.addEventListener("focus",g,w),E.addEventListener("click",()=>{const S=E.dataset.directoryMode;n.mode!==S&&(n.mode=S,l.remember(),y())},w)}return i.ownerDocument.addEventListener("keydown",E=>{if(E.key==="Escape")for(const g of c)g.matches(":hover,:focus-visible")&&(g.dataset.tipDismissed="")},w),t.addEventListener("click",E=>{const g=E.target.closest("button");if(!g)return;const S=g.dataset.sort;if(S){const $=n.sort===S+"-asc"||S==="name"&&n.sort==="default";n.sort=S+($?"-desc":"-asc"),l.remember(),y(),t.querySelector('[data-sort="'+S+'"]')?.focus({preventScroll:!0});return}const C=g.dataset.openProject??g.dataset.drillBuilding??g.dataset.catalogImage??g.dataset.viewCatalogProject??g.dataset.viewCatalogBuilding??g.dataset.editCatalogProject??g.dataset.editCatalogBuilding;if(!(!C||!k.has(C)))if(n.selectedId=C,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),g.hasAttribute("data-edit-catalog-project")||g.hasAttribute("data-edit-catalog-building")){if(!k.get(C).editable)return;const $=CSS.escape(C),K=n.mode==="map"?`[data-pin="${$}"]`:`#catalog-panel [data-project-more="${$}"]`;l.edit(C,K)}else if(g.hasAttribute("data-view-catalog-project")||g.hasAttribute("data-view-catalog-building")){const $=CSS.escape(C),K=n.mode==="map"?'[data-pin="'+$+'"]':'#catalog-panel [data-project-more="'+$+'"]';l.inspect(C,K)}else l.open(C)},w),t.addEventListener("error",E=>{if(!(E.target instanceof HTMLImageElement))return;const g=E.target.closest(".pd-cover,.pd-thumb"),S=g?.querySelector("template");g&&S&&(g.classList.add("is-placeholder"),g.replaceChildren(S.content.cloneNode(!0)))},{...w,capture:!0}),y(),()=>{u.abort(),p.dispose(),h?.()}}function ec(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",c=a?"更换图片":"选择图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop reg-project-image${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Ee("upload",16)}<span data-upload-caption>${c}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${c}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>移除图片</button></div></div>`}function tc(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const u=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(u)},s.onclick=u=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!u.target.closest("label,button,input")&&n.click()};let i=0;const c=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=u=>{!u.dataTransfer?.types.includes("Files")||t()||(u.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=u=>{u.dataTransfer?.types.includes("Files")&&(u.preventDefault(),u.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&c()},s.ondrop=u=>{u.preventDefault(),c(),t()||a(u.dataTransfer?.files[0])}}function ac(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const nc=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,bn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',hn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Sp='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',fn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',co='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Ho='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',xp='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',kp='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ol='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Nl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Hl='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Go=Ee("x",16),oc=Ee("check",14),Ip="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",sc=Ip.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Ul(e){return sc.find(([t])=>t===e)?.[1]??[]}const jp=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ra(e){return Array.from(String(e??"")).length}function zt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function po(e){const t=zt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(c=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(c));return l&&i}function Js(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return po(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=jp.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function Qa(e){const t=zt(e);if(!t)return"请输入有效的手机号码";const a=Js(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function _s(e){const t=zt(e);if(!t)return"请输入电子邮箱或手机号码";const a=Js(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function gn(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return po(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:Js(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Wl(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Vl(e){const t=zt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Ki=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Ep="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Yi(e){if(!e)return"请设置密码";const t=Ra(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>Ep.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function ic(){return"https://docs.pacom.cn".trim()}function Zl(){const e=ic(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function lc(){const e=ic();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function rc(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Go}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${xp}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${Ho}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${kp}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function ro(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${Sp}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function cc(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,c=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const u=p=>{s.style.height=`${Math.max(c,Math.round(i+p.clientY-l))}px`},w=()=>{t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",w),t.removeEventListener("pointercancel",w)};t.addEventListener("pointermove",u),t.addEventListener("pointerup",w),t.addEventListener("pointercancel",w)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function dc(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function pc(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${oc}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${Ho}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function uc(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(u=>!u.closest("[hidden]")&&u.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],c=document.activeElement;n.shiftKey?(!c||c===l||!e.contains(c))&&(n.preventDefault(),i.focus()):(!c||c===i||!e.contains(c))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function Lp(e){const t=e.manual??_o(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,c)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(c)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary><span data-position-text></span><span>坐标详情 ${Ee("chevron-down",14)}</span></summary>
    <div class="reg-region">
      ${n("经度","pLng",180,t.lng)}
      ${n("纬度","pLat",90,t.lat)}
    </div>
    <div class="reg-coordinate-source">
      <span data-crs-record>坐标系 <span data-crs-name></span> <button type="button" class="reg-text-action" data-change-crs aria-label="更改坐标系">更改</button></span>
      <label data-crs-field>坐标系 <select name="pCrs" class="pacom-select"><option value="">选择坐标系</option>
        ${a.map(s=>`<option value="${s}" ${t.crs===s?"selected":""}>${bo(s)}</option>`).join("")}</select></label>
      <button type="button" class="reg-text-action" data-map-address-only>移除地图位置</button>
    </div>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function Cp(e,t,a){const n=e.querySelector("[data-manual-position]"),s=C=>n.querySelector(`[name="${C}"]`),l=s("pLng"),i=s("pLat"),c=s("pConfirmLocation"),u=n.querySelector("[name=pCrs]"),w=n.querySelector("[data-manual-confirm]"),p=n.querySelector("[data-coordinate-error]"),r=n.querySelector("[data-reset-coordinates]"),f=n.querySelector("[data-crs-record]"),h=n.querySelector("[data-crs-name]"),k=n.querySelector("[data-crs-field]"),y=n.querySelector("[data-map-address-only]");function E(){const C=_o(t.position.location);t.manual={...C,open:n.open},l.value=C.lng,i.value=C.lat,u.value=C.crs,c.checked=!1}function g(){n.hidden=t.position.open;const C=t.manual,$=C&&Ni(C,t.position.location),K=!!C?.editCrs||!!$?.changed||!Ua(t.position.location?.crs);f.hidden=K,k.hidden=!K,h.textContent=bo(t.position.location?.crs),y.hidden=!t.position.location&&!C?.lng&&!C?.lat,r.hidden=!$?.changed,w.hidden=!($?.changed&&$.valid),w.parentElement.hidden=w.hidden&&r.hidden,c.checked=!w.hidden&&!!C?.confirmed,w.querySelector("span").textContent=$?.point?"确认使用这组坐标":"确认清除项目坐标",p.hidden=!$?.changed||$.valid,p.textContent=!C?.crs&&C?.lng&&C.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const S=C=>{t.manual||(t.manual=_o(t.position.location));const $=t.manual;($.lng!==l.value||$.lat!==i.value||$.crs!==u.value)&&($.confirmed=!1),Object.assign($,{lng:l.value,lat:i.value,crs:u.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),C.target===c&&($.confirmed=c.checked),g()};return n.addEventListener("input",S),n.addEventListener("change",S),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=_o(t.position.location)).editCrs=!0,g(),u.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=_o(t.position.location)).open=n.open)}),r.onclick=()=>{E(),g(),a(),l.focus()},g(),{sync:g,reset:E,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const C=t.manual&&Ni(t.manual,t.position.location);return C?.changed&&C.valid&&t.manual?.confirmed?C.point??void 0:t.position.location}}}function Ci(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function qp(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function mc(e,t){return!Ko(e,t)||!!(e?.confirmed&&!t?.confirmed)}function Gl(e,t,a=!1){return e?a||!e.confirmed||!zn(e)||!Ua(e.crs)?"地图位置待核对":mc(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function fc(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,c=e.manual&&Ni(e.manual,n),u=(p,r)=>({status:p,reason:r,next:void 0});if(s)return u("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(c?.changed){if(i)return u("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!c.valid||!e.manual?.confirmed)return u("手动坐标待确认","请核对手动坐标");const p=c.point?{...c.point,confirmed:!0,confirmedAt:a}:null;return{status:Gl(p,t?.location),reason:"",next:p}}if(l&&!(t?.location&&Ko(t.location,n)))return u("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const p=l&&["province","city","address"].some(r=>e[r].trim()!==(t[r]??"").trim());return{status:Gl(n,t.location,p),reason:"",next:n}}let w="";if(l)w="地址已更改，原落点将保留";else if(n){const p=Dr(n);w=p?`${n.confirmed?"已确认":"待核对"} · ${p} · 坐标系 ${bo(n.crs)}`:"坐标无效，请核对"}return{status:w,reason:"",next:n}}function Kl(e,t,a){const{reason:n,next:s}=fc(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const c=e[i].trim();c!==(t[i]??"").trim()&&(l[i]=c)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),mc(s,t.location)&&(l.location=s??null),l}function Do(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function Yl(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ee("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${Do(Nr,e.projectType,"请选择")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${Do(Object.keys(Vs),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${Do(Vs[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${op(!!a)}${a?Lp(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${Do(Zd,e.timezone,a&&!e.timezone?"尚未设置":void 0,Ur)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${ec("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Ap(e,t,a,n,s){const l=F=>e.querySelector(F),i=l("[name=pName]"),c=l("[name=pType]"),u=l("[name=pProvince]"),w=l("[name=pCity]"),p=l("[name=pAddr]"),r=l("[name=pTimezone]"),f=l("[name=pDescription]"),h=l("[type=submit]"),k=l("[data-object-error]"),y=l("[data-reg-drop]"),E=l("[data-object-image]"),g=l("[data-object-preview] img");let S=!1,C=!1;const $=n.kind==="edit"?n.project:void 0,K=$?Cp(e,t,m):void 0,U=e.querySelector(".reg-position"),Q=l("[data-position-text]"),se=e.querySelector("[data-map-edit-note]");p.value=t.address;function m(){Object.assign(t,{name:i.value,projectType:c.value,province:u.value,city:w.value,address:p.value,timezone:r.value,description:f.value}),K?.sync();const{status:F,reason:z}=fc(t,$);U&&(U.hidden=!F),Q.textContent=F,se&&(se.hidden=!(t.position.open&&z),se.textContent=se.hidden?"":F);const Z=$&&Kl(t,$);let Y="";S?Y=$?"正在保存项目":"正在创建项目":t.imageRead?Y="正在读取图片":t.name.trim()?z?Y=z:Z&&!Object.keys(Z).length&&(Y="尚无更改"):Y="请先填写项目名称",h.setAttribute("aria-disabled",String(!!Y)),h.disabled=$?!!Y:S,l("#reg-submit-reason").textContent=Y,h.textContent=$?S?"正在保存…":"保存更改":S?"正在创建…":"创建项目";const Ce=C&&!t.name.trim();l("#reg-name-error").hidden=!Ce,i.setAttribute("aria-invalid",String(Ce))}function N(F,z,Z=!1){Z&&F&&!Array.from(u.options).some(Ce=>Ce.value===F)&&u.add(new Option(F,F)),u.value=F;const Y=Vs[F]??[];w.innerHTML=Do(Y,Z||Y.includes(z)?z:Y.length===1?Y[0]:"","城市"),w.disabled=!F,t.manualTimezone||(r.value=Gd(F))}function H(F){F.province&&Object.hasOwn(Vs,F.province)&&N(F.province,F.city??""),F.point?p.value=F.address??F.label:p.value="",m()}const V=lp(e,t.position,a,()=>({province:u.value,city:w.value}),{apply:H,snapshot:()=>({province:u.value,city:w.value,address:p.value,timezone:r.value}),restore:F=>{N(F.province,F.city,!0),p.value=F.address,t.manualTimezone||(r.value=F.timezone)}},m,s,K);u.onchange=()=>{N(u.value,""),V.regionChanged(),m()},w.onchange=()=>{V.regionChanged(),m()},r.onchange=()=>{t.manualTimezone=!0,m()},e.addEventListener("input",m),e.addEventListener("change",m),cc(e),ac(e,s);const fe=l("[data-image-caption]");function Se(){t.imageUrl?t.filename?fe.textContent=t.filename:g.naturalWidth?fe.textContent=`${g.naturalWidth} × ${g.naturalHeight} px`:fe.textContent=g.complete?"图片预览暂不可用":"":fe.textContent="支持 JPG、PNG、WebP"}g.addEventListener("load",Se,{signal:s}),g.addEventListener("error",Se,{signal:s});function Ie(){t.imageUrl?g.getAttribute("src")!==t.imageUrl&&(g.src=t.imageUrl):g.removeAttribute("src"),g.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,y.classList.toggle("reg-has-image",!!t.imageUrl);const F=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=F,E.setAttribute("aria-label",F),Se()}const ve=l("[data-image-status]");function Re(){const F=t.imageRead;ve.textContent=F?"正在读取图片…":t.imageError||"",F&&F.then(()=>{s.aborted||t.imageRead||(Ie(),ve.textContent=t.imageError||"",m())})}function qe(F){if(!(!F||S)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(F.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const z=As(F,1400,.82).then(Z=>{t.imageRead===z&&(t.imageUrl=Z,t.filename=F.name)},Z=>{t.imageRead===z&&(t.imageError=Z instanceof Error?Z.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===z&&(t.imageRead=void 0)});t.imageRead=z}Re(),m()}}tc(e,()=>S,qe),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Ie(),ve.textContent="",m(),E.focus({preventScroll:!0})},e.onsubmit=async F=>{if(F.preventDefault(),S||t.imageRead)return;if(C=!0,m(),h.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const z=e.ownerDocument.activeElement;S=!0,t.saveError=k.textContent="",m(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const Z=Kl(t,n.project,new Date().toISOString());Z&&Object.keys(Z).length&&await n.save(Z)}else{const Z=qp(t);Z&&await n.save(Z)}}catch(Z){s.aborted||(t.saveError=k.textContent=Z instanceof Error?Z.message:"提交失败，请重试。",k.scrollIntoView({block:"nearest"}))}finally{s.aborted||(S=!1,e.removeAttribute("aria-busy"),e.inert=!1,m(),z instanceof HTMLElement&&e.contains(z)&&z.focus({preventScroll:!0}))}},Ie(),Re(),m()}function gc(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Mp(e,t){const a=t==="device"?"新增设备":"新建分组",n=Ks(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(gc(e,s))}">
      ${l.map(i=>`<option value="${o(i.id)}">${o(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ee("x",16)}</button>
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
  </dialog>`}function _p(e,t){const a=Ks(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const c=t.get(l.id);return c===void 0?"分组信息未提供":`${c} 个分组`}if(e.activeNav==="device_network"){const c=i.filter(u=>u.category==="gateway").length;return i.length?`${c} 网关 · ${i.length-c} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(c=>c.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(gc(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(c=>{const u=s(c);return`<button type="button" data-deploy-floor="${o(c.id)}" aria-label="${o(tn(e.tree,c.id,!0))}，${o(u)}">
            <strong>${o(c.name)}</strong><small>${o(u)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function vc(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=Ca(l.connectivity,!!l.hardwareBinding),c=l.hardwareBinding,u=[e.tree.projects.find(w=>w.id===l.projectId)?.name,e.tree.buildings.find(w=>w.id===l.buildingId)?.name,e.tree.floors.find(w=>w.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(u)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(c?[c.protocol.toUpperCase(),c.networkAddress,c.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),c=t.filter(u=>u.category!=="gateway"&&(u.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${c.map(u=>`<li data-binding-to="${o(u.id)}" class="${u.connectivity==="offline"?"is-offline":""}">${s(u)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Qs(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function Xl(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Fp(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return $n(a,n.spatial,"plug");const l=io(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,c=i-e.unreadConnectionProjects,u=e.unreadConnectionProjects>0,w=u?`<div class="pacom-alert-banner" role="status">已读取 ${c} / ${i} 个项目的通道。${c?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",p=m=>[t.projects.find(N=>N.id===m.projectId)?.name,t.buildings.find(N=>N.id===m.buildingId)?.name,t.floors.find(N=>N.id===m.floorId)?.name].filter(Boolean).join(" / "),r=m=>o(gd(m,s.level==="floor"?t.floors.find(N=>N.id===m.floorId)?.name:void 0)),f=e.connSearch.trim().toLowerCase(),h=l.filter(m=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Os(m):e.connStatusFilter===m.status))&&[m.name,m.protocol,m.endpoint,p(m)].some(N=>N.toLowerCase().includes(f))),k=l.filter(Os),y=h.find(m=>m.id===e.expandedConnId),E=[...e.buildingDevicesByFloor.values()].flat(),g=Xl(a,n.manageConnections,"接入服务尚未提供编辑能力"),S=Xl(a,e.canDiagnose,"诊断服务尚未接通"),C=m=>{const N=Od(m,E);return N.length?N.map(H=>`<div class="pacom-setting-row"><div><strong>${o(H.pointName)}</strong><div>${o(H.deviceName)} · ${o(H.value)} · ${o(H.lastSeen||"暂无采样时间")}${H.quality==="delayed"?" · 过期":""}</div></div>${H.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(H.deviceId)}" data-conn-jump-floor="${o(E.find(V=>V.id===H.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},$=m=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(m.id)}" ${S}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(m.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===m.id}">更多</button>${e.connMenuOpenId===m.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(m.id)}" data-endpoint-val="${o(m.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(m.id)}" ${g}>编辑</button><button class="pacom-btn" data-del-conn="${o(m.id)}" ${g}>删除</button></div>`:""}</div>`,K=m=>`<span class="pacom-badge ${qs[m.status]?.cls}">${qs[m.status]?.label??"未知"}</span>`,U=m=>l.reduce((N,H)=>N+H[m],0),Q=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${h.map(m=>`<tr><td><strong>${r(m)}</strong>${s.level!=="floor"?`<small>${o(p(m))}</small>`:""}</td><td>${o(m.protocol.toUpperCase())}</td><td>${o(m.endpoint)}</td><td>${m.collectedPoints} 采集 / ${m.calculatedPoints} 计算</td><td>${K(m)}</td><td><button class="pacom-btn" data-expand-conn="${o(m.id)}" aria-expanded="${y?.id===m.id}">点位</button>${$(m)}</td></tr>${y?.id===m.id?`<tr class="pacom-table-detail-row"><td colspan="6">${C(m)}</td></tr>`:""}`).join("")}</tbody></table></div>`,se=`<div class="dep-review-split"><div class="dep-connection-graph">${h.map(m=>{const N=E.find(H=>H.id===m.gatewayId);return`<div class="dep-channel-path" data-channel="${o(m.id)}" data-state="${o(m.status)}"><span class="dep-graph-node ${N?"":"is-unknown"}">${o(N?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(m.id)}" aria-pressed="${y?.id===m.id}"><strong>${r(m)}</strong><small>${o(m.protocol.toUpperCase())} · ${o(m.endpoint)}</small>${K(m)}</button><i></i><span class="dep-graph-node ${m.pointMappings?.length?"":"is-unknown"}">${m.pointMappings?.length?`已映射 ${m.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${y?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(y.id)}" aria-label="关闭通道详情">×</button><h3>${r(y)}</h3><p>${o(p(y))}</p><p>端点　${o(y.endpoint)}</p><p>最近心跳　${o(y.lastHeartbeatAt||"暂无记录")}</p>${C(y)}${$(y)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${w}<div class="dep-summary-strip"><span>通道连通 <b>${c?`${l.filter(m=>m.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${c?U("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${c?U("calculatedPoints"):"未知"}</b></span></div>
    ${k.length?`<div class="dep-issue-line">${k.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(k[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Qs("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(m=>`<option value="${m}" ${e.connStatusFilter===m?"selected":""}>${m==="attention"?"异常（降级或断开）":qs[m]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${h.length?e.connViewMode==="list"?Q:se:`<div class="pacom-empty-state">${c?u?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function Pn(e){const t=e.viewScope;return Ks(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function Jl(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Dp(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return $n(n,a.spatial,"clipboard-check");const s=Pn(e),l=F=>tn(t,F,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(F=>s.some(z=>z.id===F.floorId)),c=new Map(s.map(F=>[F.id,mo(e,F.id)])),u=s.filter(F=>!c.get(F.id)?.deferred),w=s.length-u.length,p=u.filter(F=>!!F.plan).length,r=u.filter(F=>c.get(F.id)?.deviceLoadState==="loaded"),f=u.length-r.length,h=r.flatMap(F=>e.buildingDevicesByFloor.get(F.id)??[]),k=h.filter(F=>!!F.planPoint).length,y=h.filter(F=>F.connectivity==="online").length,E=h.filter(F=>F.physicalInstalled&&!!F.hardwareBinding).length,g=r.filter(F=>c.get(F.id)?.deviceCount),S=g.filter(F=>e.edgeSyncByFloor[F.id]?.lastSyncedAt&&!e.edgeSyncByFloor[F.id]?.dirty).length,C=g.filter(F=>!!c.get(F.id)?.fttRecord).length,$=r.filter(F=>!c.get(F.id)?.deviceCount),K=`${g.length} 层已有登记设备 · ${$.length} 层待登记`,U=f?[r.length?`已读 ${r.length} 层中，${K}`:"设备登记状态待核实",`${f} 层读取失败/无权`].join(" · "):K,Q=new Map(s.map(F=>[F.id,zr(e,F.id,c.get(F.id))])),se=u.filter(F=>Q.get(F.id)?.curDelivery?.status==="delivered").length,m=u.filter(F=>Q.get(F.id)?.curDelivery?.status==="frozen").length,N=u.filter(F=>c.get(F.id)?.readyForFormalFreeze&&!Q.get(F.id)?.curDelivery).length,H=[];N>0&&H.push(`待冻结 ${N} 层`),m>0&&H.push(`待签收 ${m} 层`),se>0&&H.push(`已交付 ${se} 层`);const V=e.acceptanceFilter,fe=V==="active"?g:V==="pending"?$:s,Se=[["底图",p,u.length,"层"],["设备标记",k,h.length,"台"],["现场核验",E,h.length,"台"],["设备在线",y,h.length,"台"],["边缘同步",S,g.length,"层"],["全层自检",C,g.length,"层"],["签收交付",se,u.length,"层"]],Ie=g.flatMap(F=>(e.buildingDevicesByFloor.get(F.id)??[]).flatMap(z=>{const Z=z.planPoint?!z.hardwareBinding||!z.physicalInstalled?"待绑定或复核":z.connectivity!=="online"?"待恢复连接":"":"待标记";return Z?[{floor:F,device:z,problem:Z}]:[]})),ve=g.find(F=>!Q.get(F.id)?.curDelivery)??g.find(F=>Q.get(F.id)?.curDelivery?.status==="frozen")??u[0],Re=()=>{if(!ve)return"";const F=o(ve.id),z=(Te,tt)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(ve.id))}</span><button class="pacom-btn pacom-btn--primary" ${tt}>${o(Te)}</button></div>`,Z=c.get(ve.id),Y=Q.get(ve.id)?.curDelivery;if(Z.deviceLoadState!=="loaded")return Z.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':z("重新读取设备",'data-refresh-dep="1"');if(Y?.status==="delivered")return"";if(Y)return z("查看交付快照",`data-open-snapshot="${o(Y.batch.id)}"`);if(!n)return"";if(!Z.hasPlan||Z.blockers.some(Te=>Te.includes("边界")||Te.includes("轮廓")))return z("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${F}"`);if(Z.planAlert)return z("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${F}"`);const Ce=Ie.find(Te=>Te.floor.id===ve.id);return Ce?z(`处理 ${Ce.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${F}" data-matrix-device="${o(Ce.device.id)}"`):Z.deviceCount?Z.syncDirty?z("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${F}"`):!Z.fttRecord&&e.canDiagnose?z("执行全层自检",`data-floor-ftt="${F}"`):Z.readyForFormalFreeze?z("冻结本层基线",`data-open-freeze-floor="${F}"`):"":z("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${F}"`)},qe=e.batchFttResult&&s.some(F=>F.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(F=>F.buildingId)).size} · ${s.length} 个楼层</span>${Qs("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${u.length} 层 · 暂缓 ${w} 层 · ${U}</p>
    <div class="dep-progress-steps">${Se.map(([F,z,Z,Y])=>{const Ce=f>0&&F!=="底图",Te=Ce?r.length&&Z&&F!=="签收交付"?`已读 ${z} / ${Z} ${Y} · 部分楼层未读取`:"数据未读全":Z?`${z} / ${Z} ${Y}`:"不适用";return`<div><span>${F}</span><strong>${Te}</strong>${Z&&!Ce?`<progress aria-label="${F}" value="${z}" max="${Z}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Re():""}
    ${Ie.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Ie.length} 台</span></h3>${Ie.map(({floor:F,device:z,problem:Z})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(F.id)}" data-matrix-device="${o(z.id)}"><strong>${o(z.name)}</strong><span>${o(l(F.id))} · ${Z}</span>${Ee("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${qe?`<div class="pacom-banner ${qe.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(qe.floorName)} ｜ ${qe.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${qe.passed}/${qe.total} 台${qe.failedNames.length?` ｜ 异常：${o(qe.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Ee("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${H.length>0?`当前验收进展：${H.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",g.length],["pending","待登记设备",$.length]].map(([F,z,Z])=>{const Y=F==="all"||!f?Z:r.length?`已读 ${Z}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${V===F}" id="dep-accept-tab-${F}" aria-controls="dep-accept-floor-panel" data-acc-filter="${F}">${z} ${Y}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${V}">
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
                  ${fe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${f&&V!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:fe.map(F=>{const z=e.buildingDevicesByFloor.get(F.id)??[],Z=t.zones.filter(D=>D.floorId===F.id),Y=c.get(F.id),Ce=z.some(D=>D.connectivity!=="online"&&!yn(D)),Te=Ce?"device_list":"device_network",tt=Q.get(F.id),te=tt.curDelivery,de=e.buildingDeliveries.find(D=>D.floorId===F.id&&D.status!=="draft"),Oe=tt.label,je=tt.cls,v=a.deferredFloors&&!te;return`
                              <tr style="${Y.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(F.id))}</strong>
                                    <span class="pacom-row-sub">${F.areaSqm?`${F.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${tt.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(tt.currentVersionTag)}</div>`:de?`<div class="pacom-row-sub dep-nowrap">历史 ${o(de.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(F.id)}">
                                    <span class="pacom-dot ${Y.planAlert?"pacom-dot--warning":Y.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${Y.planAlert?"换图待核对":Y.hasPlan?`已传图 ｜ ${Z.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${Y.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${Y.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(F.id)}">
                                        <span class="pacom-dot ${z.length>0&&Y.placedCount===z.length&&!Y.planAlert?"pacom-dot--online":z.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${z.length>0?`${Y.placedCount}/${z.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Y.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${z.length?"":"disabled"} data-matrix-nav="${Te}" data-matrix-floor="${o(F.id)}" ${Ce?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${z.length>0&&Y.onlineCount===z.length?"pacom-dot--online":z.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${z.length>0?`${Y.onlineCount}/${z.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Y.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${z.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(F.id)}">
                                        <span class="pacom-dot ${z.length>0&&Y.boundVerifiedCount===z.length?"pacom-dot--online":z.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${z.length>0?`${Y.boundVerifiedCount}/${z.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${je}" title="${o(Y.blockers.join("；"))}">${Oe}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${v?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(F.id)}" data-defer-next="${Y.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${Y.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!Y.deferred&&z.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(F.id)}" ${!n||!e.canDiagnose||Y.blockers.some(D=>!D.includes("FTT"))?`disabled title="${o(Y.blockers.filter(D=>!D.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${te?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(te.batch.id)}">查看交付</button>`:te?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(te.batch.id)}">${vn(e,te.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(F.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${Y.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${On("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
        </h2>
        <span class="pacom-row-sub">当前范围 ${i.length} 条记录</span>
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(F=>{const z=l(F.floorId),Z=vn(e,F),Y=e.deliverySnapshotMetaMap[F.id];return`
                          <tr style="${Z.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(F.versionTag)}</div>

                            </td>
                            <td>${o(z)}</td>
                            <td><strong>${F.verifiedCount}</strong> / ${F.deviceCount} 台</td>
                            <td>
                              <div>${o(F.frozenBy)}${Z.isRejected&&Y?.rejectedBy?` → ${o(Y.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(F.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${Z.badgeCls}">${Z.badgeLabel}</span><div class="pacom-row-sub">${Z.actionLabel} · ${o(Z.validityLabel)}</div>${F.status==="frozen"&&(Z.missingEvidence||Z.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${Z.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(F.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(F.id)}">${F.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Ql(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function qi(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Pp(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(h=>h.open),i=l.at(-1),c=document.activeElement,u=Ql(i??e,c),w=c?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),p=c?.closest("[popover]")?.id,r=p?e.querySelector(`[popovertarget="${CSS.escape(p)}"]`):c?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),f=Ql(e,r??null);return function(){if(!e.isConnected)return;const k=a(),y=k.at(-1),E=i&&!k.some(S=>n(S)===n(i)),g=E?t.get(n(i)):void 0;for(const S of l)k.some(C=>n(C)===n(S))||t.delete(n(S));y&&!l.some(S=>n(S)===n(y))&&t.set(n(y),f??u);for(const S of k)l.some(C=>n(C)===n(S))&&S.setAttribute("data-redrawn",""),S.showModal();if(y){if(E&&qi(y,g)||n(y)===n(i)&&qi(y,u))return;(y.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??y.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else E?qi(e,g)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):w&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(w)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Tp(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function uo(e,t){return e==="roof"?{kind:e,level:ca.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function er(e){if(e==="RF")return uo("roof",ca.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>ca[l]?null:uo(l,s)}function Zs(e){if(e.floorMode==="deferred")return{ok:!0,floors:[],aboveFloors:0,belowFloors:0,hasRoof:!1};if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim()||(e.below.trim()||e.hasRoof?"0":""),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>ca.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${ca.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>ca.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${ca.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(uo("above",s));for(let s=1;s<=Number(n);s+=1)t.push(uo("below",s));if(e.hasRoof&&t.push(uo("roof",ca.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上层、地下层或屋面层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>ca.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ca.total} 个楼层。`};const l=new Set;for(const i of s){const c=i.split("-"),u=er(c[0]??""),w=c.length===2?er(c[1]??""):null;if(!u||c.length>2||c.length===2&&(!w||u.kind!==w.kind||u.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${ca.above}F、B1–B${ca.below}、RF；范围请使用同类楼层，如 7F-9F。`};const p=[];if(w){const r=Math.min(Math.abs(u.level),Math.abs(w.level)),f=Math.max(Math.abs(u.level),Math.abs(w.level));for(let h=r;h<=f;h+=1)p.push(uo(u.kind,h))}else p.push(u);for(const r of p){if(l.has(r.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${r.name} 重复，请删除重复项或重叠范围。`};l.add(r.name),t.push(r)}if(t.length>ca.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ca.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function tr(e,t,a,n,s){const l=s?.building,i=s?"编辑楼宇":"创建楼宇",c=t?.floorMode||"deferred",u=a?"":"disabled",w=t?.usage??l?.usage??"",p=[...new Set([...Nr,...w?[w]:[]])].map(y=>`<option ${y===w?"selected":""}>${o(y)}</option>`).join(""),r=(y,E)=>`<label><input type="radio" name="bFloorMode" value="${y}" data-project-floor-input ${c===y?"checked":""} ${u}>${E}</label>`,f=s?`<div class="spatial-form-existing"><span>本栋楼层</span><div>${s.partial?"可见":"已建"} ${s.visibleFloors} 个楼层</div><small>在本栋楼层清单中维护。</small></div>`:`<fieldset class="spatial-form-set"><legend>楼层建档</legend><div class="spatial-form-options">${r("deferred","稍后添加")}${r("whole","整栋楼层")}${r("selected","指定楼层")}</div></fieldset>
    <div class="spatial-form-conditional" data-project-floor-panel="whole" ${c==="whole"?"":"hidden"}>
      <div class="spatial-form-equal">
        <label class="spatial-form-field"><span>地上层数</span><input class="pacom-input" name="bAbove" type="number" step="1" min="0" max="${ca.above}" value="${o(t?.above??"")}" data-project-floor-input></label>
        <label class="spatial-form-field"><span>本栋地下层数</span><input class="pacom-input" name="bBelow" type="number" step="1" min="0" max="${ca.below}" value="${o(t?.below??"")}" data-project-floor-input></label>
      </div><label class="spatial-form-check"><input type="checkbox" name="bRoof" data-project-floor-input ${t?.hasRoof?"checked":""}>包含屋面层（RF）</label>
      <small>多栋楼宇共用的地下层，请在项目页的「创建」菜单中选择「空间」。</small></div>
    <div class="spatial-form-conditional" data-project-floor-panel="selected" ${c==="selected"?"":"hidden"}><label class="spatial-form-field"><span>指定楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(t?.selectedFloors??"")}" maxlength="4096" placeholder="如 7F、9F 或 7F–9F" data-project-floor-input aria-describedby="new-building-floor-preview"></label>
      <small>仅填写本栋楼层，多栋共用的地下楼层单独建档。</small></div>
    <div id="new-building-floor-preview" role="status" aria-live="polite" data-project-floor-preview hidden></div>`,h=Ns(e),k=t?.imageUrl??l?.imageUrl;return`<dialog class="dep-modal-scrim reg-dialog spatial-form-dialog" data-modal-scrim="1" aria-label="${i}">
    <form class="dep-modal-card dep-object-form reg-form dep-building-form" ${l?'data-save-building="'+o(l.id)+'"':'data-create-bld="'+o(e.id)+'"'} data-floor-plan-readonly="${!a}">
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${i}</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">${o(e.name)}</span></p></div>
        <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields"><div class="dep-modal-error" data-object-error role="alert">${o(n)}</div>
        <div class="spatial-form-two"><label class="spatial-form-field"><span>楼宇名称</span><input class="pacom-input" name="bName" value="${o(t?.name??l?.name??"")}" maxlength="100" required autofocus ${u}></label>
          <label class="spatial-form-field"><span>楼宇类型</span><select class="pacom-select" name="bUsage" ${u}><option value="">请选择</option>${p}</select></label></div>
        <div><div class="spatial-form-label-action"><label for="building-address">楼宇地址</label>${h&&a?'<button type="button" class="spatial-form-text" data-copy-building-address="'+o(h)+'">使用项目地址</button>':""}</div>
          <input class="pacom-input" id="building-address" name="bAddress" value="${o(t?.address??l?.address??"")}" ${u}></div>
        ${f}
        <label class="spatial-form-field"><span>建筑面积</span><span class="spatial-form-unit"><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(t?.area??l?.areaSqm??"")}" ${u}><span>m²</span></span></label>
        <label class="spatial-form-field"><span>楼宇说明</span><textarea class="pacom-input" name="bDescription" rows="3" ${u}>${o(t?.description??l?.description??"")}</textarea></label>
        ${ec("building",s?"bldImgUpload":"newBldImg",k,void 0,a,!!k)}
        ${s?.deletion??""}</div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
        <button type="submit" class="pacom-btn reg-primary" ${s?"":"data-project-floor-submit"} disabled>${s?"保存更改":"创建楼宇"}</button></footer>
    </form></dialog>`}function cn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function ar(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Bp(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择建档方式后，可预览将创建的楼层。</span>';const t=Zs(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const nr=new WeakSet;function Rp(e){if(!e.matches("[data-create-bld]")||nr.has(e))return;nr.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="deferred"||s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",c={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(r=>{const f=r.dataset.projectFloorPanel===l;r.hidden=!f,r.querySelectorAll("input").forEach(h=>{h.disabled=i||!f,h.required=f&&h.name==="bSelectedFloors",h.removeAttribute("aria-invalid")})});const u=Zs(c);if(!u.ok&&l){const r={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[u.field];e.querySelector(`[name="${r}"]`)?.setAttribute("aria-invalid","true")}const w=e.querySelector("[data-project-floor-preview]");w&&(w.hidden=l==="deferred");const p=l==="deferred"?"":Bp(c);w&&w.innerHTML!==p&&(w.innerHTML=p)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function zp(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,c=t.buildings.find(r=>r.id===e.activeBuildingId)??(i?t.buildings.find(r=>r.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(Yl(e.registration,e.organizationName??e.session.orgName??""));const u=e.editingProject;e.showEditProjectModal&&e.registration&&u&&s.push(Yl(e.registration,e.organizationName??e.session.orgName??"",{project:u,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(u.id),deleteSection:e.session.scope.canEditDeployment?ar("proj",u.id):"",error:e.modalError})),e.showNewBuildingModal&&i&&s.push(tr(i,e.bldFormDraft,a&&n.createBuilding,e.modalError));const w=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId):void 0,p=w&&t.projects.find(r=>r.id===w.projectId);if(w&&p&&s.push(tr(p,e.bldFormDraft,a&&n.updateBuilding,e.modalError,{building:w,visibleFloors:e.sortedBuildingFloors(w.id).length,partial:!e.hasFullSpatialInventory,deletion:ar("building",w.id)})),e.showNewFloorModal&&c){const r=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${o(c.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${o(c.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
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
      </dialog>`)}if(e.showBatchModal&&c){const r=e.sortedBuildingFloors(c.id),{counts:f,duplicates:h,missing:k,ready:y}=Mr(e.pendingBatchUploads,r),E=f.size,g=h.size>0,S=Array.from(f.keys()).filter(C=>!!r.find($=>$.id===C)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(C=>C.id===c.projectId)?.name??"")} / ${o(c.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(c.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(c.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${g?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${h.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:S>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${S} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${E} 层 · 待选 ${k} 张 · 重复 ${h.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(C=>{const $=!!(C.matchedFloorId&&h.has(C.matchedFloorId)),K=C.matchedFloorId?!!r.find(U=>U.id===C.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${$?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(C.file.name)}">${o(C.file.name)}</div>
                              ${$?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':K?'<span class="pacom-row-sub">将覆盖已有底图</span>':C.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(C.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(C.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(U=>`<option value="${o(U.id)}" ${C.matchedFloorId===U.id?"selected":""}>${o(U.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${o(C.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${C.error?`<span role="alert">${o(C.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(o).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!y||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${E} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&c){const r=t.floors.find(h=>h.id===e.copyZoneSourceFloorId),f=e.sortedBuildingFloors(c.id).filter(h=>h.id!==e.copyZoneSourceFloorId);r&&f.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(r.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${cn(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${f.map(h=>{const k=e.copyTargetFloorIds.has(h.id),y=t.zones.filter(E=>E.floorId===h.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${k?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(h.id)}" data-copy-target-floor="${o(h.id)}" ${k?"checked":""} style="margin:0;" />
                        <span>${o(h.name)}${y>0?` (${y}区)`:""}</span>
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
        </dialog>`)}if(e.showNewDevModal){const r=t.zones.filter(f=>f.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Hi.map(f=>`<option value="${f.key}">${f.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${r.map(f=>`<option value="${o(f.id)}">${o(f.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find($=>$.id===e.groupModal.groupId)??null:null,f=e.groupModal.track,h=Wi[f],k=h.includes(e.groupModal.draftType)?e.groupModal.draftType:h[0],y=new Set(e.groupModal.draftMemberIds),E=f==="mesh_auto"?e.floorDevices.filter($=>$.category==="gateway"):[],g=new Set(E.map($=>$.id));f==="mesh_auto"&&g.forEach($=>y.add($));const S=f==="mesh_auto"?e.floorDevices.filter($=>yn($)&&$.category!=="gateway"):e.floorDevices,C=f==="mesh_auto"&&k.includes("灯")&&!S.some($=>$.category==="lighting"&&y.has($.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${o(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${f==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${f==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${h.map($=>`<option value="${$}" ${k===$?"selected":""}>${$}</option>`).join("")}
                </select>
              </label>
            </div>
            ${f==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${E.length>0?o(E.map($=>$.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${E.map($=>`<input type="hidden" name="gMemberIds" value="${o($.id)}" />`).join("")}
                   </div>`:""}
            ${C?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${S.length} 台）</span>
                  ${On("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${f==="mesh_auto"&&S.some($=>$.category==="lighting"||$.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${S.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':S.map($=>{const K=y.has($.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o($.id)}" ${K?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o($.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${zo[$.category]}</span>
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
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(C=>C.id===e.connModal.connectionId)??null:null,f=e.connFormDraft,h=r?.projectId??f?.projectId??"",k=t.buildings.filter(C=>C.projectId===h),y=f?.buildingId??r?.buildingId??"",E=y?e.sortedBuildingFloors(y):[],g=f?.floorId??r?.floorId??"",S=f?.protocol??r?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${r||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(C=>C.id===h)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(C=>`<option value="${o(C.id)}" ${C.id===h?"selected":""}>${o(C.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${o(f?.name??r?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${k.map(C=>`<option value="${o(C.id)}" ${y===C.id?"selected":""}>${o(C.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${y?"":"disabled"}>
                  <option value="">${y?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${E.map(C=>`<option value="${o(C.id)}" ${g===C.id?"selected":""}>${o(C.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([C,$])=>`<option value="${C}" ${S===C?"selected":""}>${$}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${o(f?.endpoint??r?.endpoint??"")}" required />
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
      </dialog>`)}if(e.showFreezeModal){const f=t.floors.find($=>$.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes($.id))?.id??"",h=t.floors.find($=>$.id===f),k=f?mo(e,f):null,y=f&&!k?.deferred?nl(e,f):null,E=!k||k.deviceCount===0,g=!!k?.deferred,S=!!y,C=!!k?.readyForFormalFreeze&&!S;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(f)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${C?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${On("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(tn(t,f,!0))}</strong></div>
            ${g?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(h?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:E?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:S&&y?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${y.status==="delivered"?`当前基线已完成签收交付（${o(y.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(y.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${y.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:C?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(h?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${k.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(k.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${E||g||S?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(C?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${S&&y?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(y.batch.id)}">${y.status==="delivered"?"查看交付":vn(e,y.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!E&&!g&&!C&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(f)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${C?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!C?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:r,error:f}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(r.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ee("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(f||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${f?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:r,meta:f}=e.snapshotDetailModal,h=vn(e,r,f),k=f.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(r.versionTag)}</span>
              <span class="pacom-badge ${h.badgeCls}">${h.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <p class="pacom-row-sub">${o(h.actionLabel)} · ${o(h.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(f.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(f.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${f.planVersion>0?`v${f.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${f.edgeSyncVersion?`v${f.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${r.verifiedCount} / ${r.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(r.frozenBy)} ｜ 时间：${o(r.frozenAt.replace("T"," ").slice(0,19))}${f.fttPassedAt?` ｜ 自检凭证：${o(f.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${k?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${f.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':f.devices.map(y=>{const E=Ca(y.connectivity,y.bound),g=y.placed&&y.planX!==void 0&&y.planY!==void 0?`${Math.round(y.planX*100)}% / ${Math.round(y.planY*100)}%`:y.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(y.name)}</strong>
                                          <div class="pacom-row-sub">${o(y.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${g}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${y.bound?`${o((y.protocol??"").toUpperCase())} ${o(y.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o(y.gatewayName??"—")}${y.portOrChannel?` ｜ ${o(y.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o(y.paramsSummary??"未记录参数")}</span><div>${y.diagnostic?`${y.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o(y.diagnostic.recordedAt)} · ${o(y.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${y.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${y.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${E.cls}" style="margin-left:4px;">${E.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${r.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${o(f.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${f.signedOffAt?`签收时间：${o(f.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${o(f.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:h.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:h.missingEvidence?k?`<div class="pacom-row-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:h.canSignOff&&n.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                         </div>`:h.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${f.rejectedBy?`（退回人：${o(f.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${f.rejectedAt?`时间：${o(f.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(f.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${r.status==="frozen"?o(h.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const r=t.floors.find(E=>E.id===e.planSwapReviewFloorId),f=e.planChangeAlerts[e.planSwapReviewFloorId],k=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(E=>!!E.planPoint),y=e.lightMarkers.filter(E=>E.floorId===e.planSwapReviewFloorId);if(r&&f){const E=Hn(r),g=a&&e.session.scope.allowedFloorIds.includes(r.id)&&!e.session.scope.allowedZoneIds?.length,S=E?"先回到该层配置，复核局部部署边界后再确认点位。":g?"":"确认全层点位需要该楼层的完整部署权限。",C=[...k.map($=>({name:$.name,point:$.planPoint})),...y.map($=>({name:$.label,point:$}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(r.name)} ｜ v${f.previousVersion} → v${f.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${k.length} 台 ｜ 关联回路灯点 ${y.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${C.length?C.map(({name:$,point:K})=>`<div class="dep-check-item">
                  <span>${o($)}</span>
                  <span class="pacom-row-sub">${Math.round(K.x*100)}%, ${Math.round(K.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${S?`<p class="pacom-row-sub">${o(S)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(r.id)}" ${S?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const r=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${o(r.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${o(r.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ee("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Ee("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${o(e.lightboxPlan.imageUrl)}" alt="${o(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const or={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},sr=4*1024*1024;function bc(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(or,a)?or[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function hc(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(sr/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=bc(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>sr)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,c=>c.charCodeAt(0))],{type:l})}}function yc(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}const Op="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Np=600,Hp=300,Up=200;let Wp=0;function rl(e){const t=new AbortController;let a,n,s,l,i;function c(){clearTimeout(s),n=void 0}function u(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function w(){if(u(),!a)return;const{trigger:$,panel:K,placeholder:U}=a;a=void 0,$.hasAttribute("data-info-hint")||$.setAttribute("aria-expanded","false");const Q=($.getAttribute("aria-describedby")??"").split(/\s+/).filter(se=>se&&se!==K.id);Q.length?$.setAttribute("aria-describedby",Q.join(" ")):$.removeAttribute("aria-describedby"),U||$.removeAttribute("aria-controls"),K.popover==="manual"&&(K.hidePopover(),K.removeAttribute("popover")),K.hidden=!0,U?.isConnected?U.replaceWith(K):K.remove()}function p(){c(),w()}function r(){if(!a)return;const{trigger:$,panel:K}=a;if(!$.isConnected||!$.getClientRects().length)return p();const U=$.getBoundingClientRect(),Q=12,se=K.offsetWidth,m=K.offsetHeight,N=(Se,Ie)=>Math.max(Q,Math.min(Se,Ie-Q));let H=N(U.left+(U.width-se)/2,window.innerWidth-se),V=U.top-m-4,fe="top";V<Q&&(fe="bottom",V=U.bottom+4),$.hasAttribute("data-info-hint")&&window.innerWidth>=961&&U.right+8+se<=window.innerWidth-Q&&(fe="right",H=U.right+8,V=U.top+(U.height-m)/2),K.dataset.side=fe,K.style.left=Math.round(H)+"px",K.style.top=Math.round(N(V,window.innerHeight-m))+"px"}function f($,K){if(!$.isConnected||!$.getClientRects().length)return;if(a?.trigger!==$){p();const Q=$.dataset.infoTrigger?document.getElementById($.dataset.infoTrigger):null;if($.dataset.infoTrigger&&!Q)return;const se=Q??document.createElement("div"),m=Q?document.createComment("info"):void 0;if(m&&se.replaceWith(m),!Q)if(se.id="pacom-info-"+ ++Wp,se.className="pacom-info-popover",se.textContent=$.dataset.infoHint??$.dataset.infoNote??"",$.hasAttribute("data-info-hint"))se.dataset.menuHint="";else{const V=document.createElement("span");V.className="pacom-info-title",V.textContent=$.getAttribute("aria-label"),se.prepend(V),$.setAttribute("aria-controls",se.id)}const N=$.closest('dialog:modal,[aria-modal="true"]');(N??document.body).appendChild(se),se.tabIndex=-1,se.hidden=!1,N&&typeof se.showPopover=="function"&&(se.popover="manual",se.showPopover());const H=[$.getAttribute("aria-describedby"),se.id].filter(Boolean).join(" ");$.setAttribute("aria-describedby",H),a={trigger:$,panel:se,placeholder:m,display:K}}const{panel:U}=a;u(),a.display=K,U.dataset.display=K,U.setAttribute("role",K==="pinned"?"dialog":"tooltip"),K==="pinned"?(U.setAttribute("aria-modal","false"),U.setAttribute("aria-label",$.getAttribute("aria-label")??$.textContent?.trim()??"")):(U.removeAttribute("aria-modal"),U.removeAttribute("aria-label")),$.hasAttribute("data-info-hint")||$.setAttribute("aria-expanded",String(K==="pinned")),r()}function h($){const K=$ instanceof Element?$.closest(Op):null;return K&&e.contains(K)&&!K.matches(":disabled")?K:null}function k($){return $ instanceof Node&&a&&(a.trigger.contains($)||a.panel.contains($))}function y($){return $.hasAttribute("data-info-preview")||$.hasAttribute("data-info-note")||$.hasAttribute("data-info-hint")}function E(){u(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return w();a.panel.dataset.exiting="",l=window.setTimeout(w,Up)}},Hp)}function g($){if($.pointerType!=="mouse")return;const K=i;if(K&&($.clientX<K.left||$.clientX>=K.right||$.clientY<K.top||$.clientY>=K.bottom)&&(i=void 0),k($.target))return u();const U=h($.target);U?.hasAttribute("data-info-hint")&&i||!U||$.relatedTarget instanceof Node&&U.contains($.relatedTarget)||!y(U)||a?.display==="pinned"||(c(),n=U,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&f(U,"preview")},U.hasAttribute("data-info-hint")?0:Np))}function S($){if($.pointerType!=="mouse")return;const K=$.relatedTarget instanceof Node?$.relatedTarget:null;n&&!n.contains(K)&&c(),a?.display==="preview"&&k($.target)&&!k(K)&&!a.trigger.matches(":focus-visible")&&E()}const C={signal:t.signal};return document.addEventListener("pointerover",g,C),document.addEventListener("pointerout",S,C),document.addEventListener("click",$=>{const K=h($.target);K?.hasAttribute("data-info-hint")&&(i=K.matches(":hover")?K.getBoundingClientRect():void 0,p())},{...C,capture:!0}),document.addEventListener("focusin",$=>{const K=h($.target);K&&y(K)&&K.matches(":focus-visible")&&a?.display!=="pinned"&&(c(),f(K,"preview"))},C),document.addEventListener("focusout",$=>{k($.target)&&!k($.relatedTarget)&&p()},C),document.addEventListener("pointerdown",$=>{a&&!k($.target)?p():c()},{...C,capture:!0}),document.addEventListener("click",$=>{const K=h($.target);!K||K.hasAttribute("data-info-hint")||($.preventDefault(),a?.trigger===K&&a.display==="pinned"?p():f(K,"pinned"))},C),document.addEventListener("keydown",$=>{if(i=void 0,$.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),p();return}if($.key!=="Escape"||(c(),!a))return;$.preventDefault(),$.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),p()},{...C,capture:!0}),window.addEventListener("resize",r,C),window.addEventListener("scroll",r,{...C,capture:!0}),{close:p,destroy(){t.abort(),p()}}}const $c={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Vp=new Set(Object.values($c).flatMap(e=>e.fields.map(([t])=>t)));function Zp(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>Vp.has(a)&&Number.isFinite(n))}function wc(e){return $c[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Gp(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=wc(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([c,u,w,p,r],f)=>{const h=a.values?.[c];return`<label class="dep-field"${l.length===3&&f===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${u}</span>
        <input class="pacom-input" name="${c}" type="number" min="${w}" max="${p}" step="${r??1}" value="${Number.isFinite(h)?h:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function ir(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of wc(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Xi(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function cl(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Hn(e)?" needs-review":""}" points="${Xi(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const c=a.selectedId===i.id,u=go(i,e),w=a.action==="filter-zone"&&c?"all":i.id,p=a.action?` data-${a.action}="${o(w)}"`:"",r=a.detail?.(i),f=o(i.name+(u?" · 待复核":"")+(r?` · ${r}`:""));if(s.push(`<polygon class="plan-zone-shape${c?" is-selected":""}${u?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${Xi(i.outline.vertices)}"${p}><title>${f}</title></polygon>`),a.labels===!1)continue;const h=Hc(i.outline.vertices);if(!h)continue;const k=`left:${h.x*100}%;top:${h.y*100}%`;l.push(p?`<button type="button" class="plan-zone-label" style="${k}"${p} aria-pressed="${c}">${f}</button>`:`<span class="plan-zone-label" style="${k}">${f}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Uo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Sc(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${Ee("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function xc(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(k=>k.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Br(e.activeFloorId)},i=e.lightMarkers.filter(k=>k.deviceId===a.id),c=Ca(a.connectivity,!!a.hardwareBinding),u=Uo(n,s.lightMarkers,"待后端回路灯点接口对接"),w=Uo(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),p=Uo(n,s.manageDevice,"待后端设备管理接口对接"),r=e.tree.zones.filter(k=>k.floorId===e.activeFloorId),f=e.floorDevices.filter(k=>k.category==="gateway"),h=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:f[0]?.id??""),protocol:a.hardwareBinding?.protocol??Ui[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${c.cls}">${c.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(e.getZoneLabel(a.logicalZoneId))} ｜ ${o(zo[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${p}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Ee("x",16)}</button>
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
                ${r.map(k=>`<option value="${o(k.id)}" ${a.logicalZoneId===k.id?"selected":""}>${o(k.name)}</option>`).join("")}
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
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(k=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(k.channel)}</strong> ｜ ${o(k.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(k.id)}" ${u}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${yn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${On("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${o(l.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${o(a.id)}" ${w}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${o(a.id)}" ${w}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${n?"":"disabled"}>
                    ${f.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${f.map(k=>`<option value="${o(k.id)}" ${h.gatewayId===k.id?"selected":""}>${o(k.name)}${k.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Ui.map(k=>`<option value="${k}" ${h.protocol===k?"selected":""}>${k.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(h.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(h.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${h.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${o(h.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${h.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:Gp(e,a)}
      </div>
    </aside>
  `}function Kp(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${$n(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(g=>g.id===e.activeFloorId)??s[0],i=e.floorDevices,c=t.zones.filter(g=>g.floorId===e.activeFloorId),u=e.drawerOpen?i.find(g=>g.id===e.selectedId)??null:null,w=e.canvasSearch.trim().toLowerCase(),p=i.filter(g=>!(e.deviceFilter==="unverified"&&g.physicalInstalled||e.deviceFilter==="unplaced"&&g.planPoint||w&&!`${g.name} ${e.getZoneLabel(g.logicalZoneId)}`.toLowerCase().includes(w))),r=i.filter(g=>!g.planPoint).length,f=e.planChangeAlerts[e.activeFloorId]??null,h=i.find(g=>g.category==="lighting")??null,k=e.canvasBrush==="light_marker"&&u?.category==="lighting"&&a&&n.lightMarkers,y=!!l?.plan,E=Uo(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${y?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Ee("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Ee("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${r>0?` ｜ 未标记 ${r}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${o(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${p.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Ee("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(g=>!g.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(g=>!g.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${p.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':p.map(g=>`
                                <div class="pacom-row ${g.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${o(g.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${o(g.name)}</div>
                                    <div class="pacom-row-sub">${o(e.getZoneLabel(g.logicalZoneId))} ｜ ${g.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${g.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${g.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${o(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Ee("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&u?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(u.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:k?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(u.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${h?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(h.id)}">选中 ${o(Tl(h))}</button>`:""}
                   </div>`:f?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${f.currentVersion}，请核对本层 ${i.filter(g=>g.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!c.some(g=>g.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||k?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${cl(l,c,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(g=>g.planPoint).map(g=>{const S=a&&e.canvasBrush==="device"&&!e.placingMode,C=g.connectivity==="online"&&!g.physicalInstalled?"pacom-dot--warning":Ca(g.connectivity,!!g.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${g.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${g.connectivity==="offline"?"pacom-pin--offline":""} ${S?"is-draggable":""}"
                          style="left:${(g.planPoint.x*100).toFixed(2)}%; top:${(g.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(g.id)}" ${S?`data-drag-pin="${o(g.id)}"`:""}
                          title="${o(g.name)}${g.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${S?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${C}"></span>
                          <span>${o(Tl(g))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(g=>i.some(S=>S.id===g.deviceId)).map(g=>`
                            <span class="dep-light-dot" style="left:${(g.x*100).toFixed(1)}%; top:${(g.y*100).toFixed(1)}%;" title="${o(g.label)}（${o(g.channel)}）">
                              ${Ee("sparkles",12)}<span>${o(g.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${o(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Ee("upload",20)}</div>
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

        ${Pr(s,e.activeFloorId,"scrubber-floor")}

        ${y?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Ee("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Ee("plus",16)}</button>
            </div>`:""}
      </main>
      ${xc(e,!1)}
    </div>
  `}function Yp(e){if(e.tree.projects.length===0)return $n(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=qr(e),s=a.filter(y=>y.connectivity==="online").length,l=a.filter(y=>y.connectivity==="offline").length,i=a.filter(tl).length,c=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),u=e.floorDeviceLoadState??{},w=t?Object.entries(u).filter(([,y])=>y.state!=="loaded"):e.activeFloorId&&u[e.activeFloorId]&&u[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,u[e.activeFloorId]]]:[],p=w.length>0,r=y=>p?"":`（${y}）`,f=t?Object.values(u).filter(y=>y.state==="loaded").length:p?0:1,h=p&&w.every(([,y])=>y.state==="forbidden"),k=p?f===0?h?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${f} 层，另有 ${w.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Qs("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${o(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${r(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${r(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${r(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${r(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${r(a.filter(y=>!y.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(zo).map(y=>`<option value="${y}" ${e.listCategoryFilter===y?"selected":""}>${zo[y]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Ee("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(k)}</span>
        </div>

        ${e.inventoryView==="topology"?vc(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?p?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${h?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(w.map(([,y])=>y.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${c?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(y=>`
                          <tr style="${t?"":"cursor:pointer;"} ${y.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(y.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(y.name)}</div>
                              <div class="pacom-row-sub">${t?o(tn(e.tree,y.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(y.logicalZoneId))} ｜ ${o(zo[y.category])} ｜ v${y.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${y.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${y.hardwareBinding?y.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${y.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${y.physicalInstalled?"已复核":"待复核"}</span>
                                ${y.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${y.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${y.planPoint?`${Math.round(y.planPoint.x*100)}%, ${Math.round(y.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${y.hardwareBinding?`<strong>${o(y.hardwareBinding.protocol.toUpperCase())} · ${o(y.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(y.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${y.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${y.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const E=Ca(y.connectivity,!!y.hardwareBinding);return`<span class="pacom-badge ${E.cls}">${E.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(y.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(y.id)}">查看绑定</button>
                                ${Sc("dep-device-"+y.id,y.name,`
                                ${y.hardwareBinding&&!y.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${o(y.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o(y.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${o(y.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${o(y.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${xc(e,!0)}
    </div>
  `}function Xp(e){if(e.tree.projects.length===0)return $n(e.canEdit,e.caps.spatial,"folder-kanban");const t=Uo(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(p=>[p.id,p])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(p=>[p.name,...p.deviceIds.map(r=>a.get(r)?.name??"")].some(r=>r.toLowerCase().includes(n))),l=s.filter(p=>p.track==="mesh_auto"),i=s.filter(p=>p.track==="cloud_biz"),c=s.find(p=>p.id===e.selectedGroupId)??s[0],u=p=>{const r=p.map(f=>a.get(f)?.name??f).slice(0,3);return r.length===0?"暂未编排成员设备":`${r.join("、")}${p.length>3?` 等 ${p.length} 台`:""}`},w=p=>{const r=p.deviceIds.map(h=>a.get(h)),f=p.track==="mesh_auto"&&p.groupType.includes("灯")&&!r.some(h=>h?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${p.id===c?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(p.id)}" aria-expanded="${p.id===c?.id}">${o(p.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(p.groupType)}</span>
          ${f?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${p.deviceIds.length} 台成员 · ${r.filter(h=>!h||h.connectivity!=="online").length} 台待检查 ｜ ${o(u(p.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(p.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Sc("dep-group-"+p.id,p.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(p.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(p.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${o(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${On("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:l.map(w).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${i.length}）</span>
            ${On("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(w).join("")}
        </div>
      </section>
    </div>
    ${c?`<section class="dep-section-card"><h3>${o(c.name)} · 成员</h3>${c.deviceIds.map(p=>{const r=a.get(p);return r?`<div class="pacom-setting-row"><span>${o(r.name)} <small>${o(Ca(r.connectivity,!!r.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(p)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Jp(e){if(e.tree.projects.length===0)return $n(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&yn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!yn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Qs("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?vc(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(c=>c.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function xs(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(c=>c.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function dn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function Qp(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:dn(e,"bName"),area:dn(e,"bArea"),usage:dn(e,"bUsage"),address:dn(e,"bAddress"),description:dn(e,"bDescription"),above:dn(e,"bAbove"),below:dn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="deferred"||a==="whole"||a==="selected"?a:"",selectedFloors:dn(e,"bSelectedFloors"),imageUrl:t}}function lr(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl!==void 0&&e.imageUrl!==(t.imageUrl??"")&&(s.imageUrl=e.imageUrl);for(const l of["usage","address","description"]){const i=e[l].trim();i!==(t[l]??"").trim()&&(s[l]=i)}return s}function qo(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function eu(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const no=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,tu={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},ks=e=>`left:${e.x*100}%;top:${e.y*100}%`;function au(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const c=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:c,history:[],selected:-1,cursor:c.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:c,devices:u,canWrite:w}=l;if(!i.plan)return"";const p=e.get(i.id),r=p&&w(p.id)?p:void 0,f=c.find(S=>S.id===t.get(i.id)),h=Hn(i),k=!!(r&&(r.conflict||!eu(r,l))),y=!!r&&!k,E=c.filter(S=>S.outline).length,g=r?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${r?`<strong role="heading" aria-level="3">${r.id?"编辑功能区":"绘制功能区"}</strong>`:`${c.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${c.length}）</option>
            ${c.map(S=>`<option value="${o(S.id)}"${S.id===f?.id?" selected":""}>${o(S.name)}${S.outline?go(S,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${f&&w(f.id)?`<button type="button" class="pacom-btn" data-zone-edit${h?" disabled":""}>${f.outline?go(f,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${w()?`<button type="button" class="pacom-btn" data-zone-new${h?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${y?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(r.name)}"${g}></label>
        <label class="dep-boundary-field"><span>功能区用途</span><select class="pacom-select" data-zone-type${g}>${Object.entries(lo).map(([S,C])=>`<option value="${S}"${r.category===S?" selected":""}>${C}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${cl(i,c,{selectedId:f?.id,omitId:y?r.id:void 0,action:r?void 0:"pick-zone",labels:!r})}
        ${u.filter(S=>S.floorId===i.id&&S.planPoint).map(S=>`<span class="dep-zone-device" data-zone-device="${o(S.id)}" style="${ks(S.planPoint)}" title="${o(S.name)}"></span>`).join("")}
        ${y?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${k?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${y?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${g}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${g}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${g}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${g}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${g}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${r.saving?"保存中…":"保存功能区"}</button></div>`:!k&&(h||E<c.length)?`<p class="pacom-row-sub">${h?"请先复核局部部署边界，再编辑功能区。":`本层有 ${c.length-E} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,c){const{floor:u,zones:w}=i,p=l.querySelector("[data-zone-workspace]");if(!p||p.dataset.zoneWorkspace!==u.id)return;const r=z=>p.querySelector(z),f=z=>{p.isConnected&&(p.outerHTML=n(i),s(l,i,c),l.querySelector(z)?.focus())},h=z=>{t.set(u.id,z),f("[data-zone-choice]")};r("[data-zone-search]")?.addEventListener("input",z=>{const Z=z.currentTarget.value.trim().toLowerCase();p.querySelectorAll("[data-zone-choice] option").forEach(Y=>{Y.hidden=!!Y.value&&!Y.text.toLowerCase().includes(Z)})}),r("[data-zone-choice]")?.addEventListener("change",z=>h(z.currentTarget.value)),p.querySelectorAll("[data-pick-zone]").forEach(z=>z.addEventListener("click",()=>h(z.dataset.pickZone)));const k=w.find(z=>z.id===t.get(u.id));r("[data-zone-new]")?.addEventListener("click",()=>{a(u),f("[data-zone-name]")}),r("[data-zone-edit]")?.addEventListener("click",()=>{a(u,k),f("[data-zone-name]")}),r("[data-zone-remove]")?.addEventListener("click",()=>{k&&c.remove(k)}),r("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(u.id),f("[data-zone-choice]")}),r("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(u.id),await c.reload()});const y=e.get(u.id),E=r("[data-zone-canvas]");if(!y||!E)return;const g=y,S=r("[data-zone-vertex]"),C=r("[data-zone-save]"),$=r("[data-zone-name]"),K=r("[data-zone-type]"),U=r("[data-zone-drop-vertex]"),Q=r("[data-zone-insert]"),se=r("[data-zone-undo]"),m=r("[data-zone-handles]"),N=r("[data-zone-line]"),H=r("[data-zone-cursor]"),V=r("[data-zone-error]"),fe=r("[data-zone-count]");function Se(z){N.setAttribute("points",Xi(z)),m.innerHTML=z.map((Z,Y)=>`<i class="dep-zone-handle${Y===g.selected?" is-selected":""}" style="${ks(Z)}"></i>`).join(""),H.style.cssText=ks(g.cursor)}function Ie(){Se(g.vertices);const z=g.insertAfter===void 0?"新增顶点":`在顶点 ${g.insertAfter+1} 后新增`;S.innerHTML=`<option value="-1">${z}</option>`+g.vertices.map((Y,Ce)=>`<option value="${Ce}">顶点 ${Ce+1}</option>`).join(""),S.value=String(g.selected),U.disabled=g.saving||g.selected<0,Q.disabled=U.disabled||g.vertices.length>=Bo,se.disabled=g.saving||!g.history.length,fe.textContent=`${g.vertices.length} 个顶点`;const Z=Uc(u,w,g.vertices,g.id);V.textContent=g.error||(g.vertices.length>=3?Z:""),V.hidden=!V.textContent,C.disabled=g.saving||!g.name.trim()||!!Z}function ve(z,Z){g.history.push(g.vertices),g.vertices=z,qo(g,Z),g.error="",Ie()}function Re(z){if(!g.saving)if(g.cursor=z,g.selected>=0){const Z=g.vertices[g.selected];(Z.x!==z.x||Z.y!==z.y)&&ve(g.vertices.map((Y,Ce)=>Ce===g.selected?z:Y),g.selected)}else if(g.vertices.length<Bo){const Z=[...g.vertices];Z.splice(g.insertAfter===void 0?Z.length:g.insertAfter+1,0,z),ve(Z,-1)}else g.error=`最多可绘制 ${Bo} 个顶点。`,Ie()}const qe=z=>{const Z=E.getBoundingClientRect();return{x:no((z.clientX-Z.left)/Z.width),y:no((z.clientY-Z.top)/Z.height)}};let F;E.addEventListener("pointerdown",z=>{if(z.button!==0||g.saving||F)return;z.preventDefault(),E.focus({preventScroll:!0});const Z=qe(z),Y=E.getBoundingClientRect();let Ce=-1,Te=z.pointerType==="touch"?13:8;g.vertices.forEach((tt,te)=>{const de=Math.hypot((Z.x-tt.x)*Y.width,(Z.y-tt.y)*Y.height);de<Te&&(Ce=te,Te=de)}),Ce>=0&&qo(g,Ce),F={id:z.pointerId,vertex:Ce,x:z.clientX,y:z.clientY},E.setPointerCapture(z.pointerId),Ie()}),E.addEventListener("pointermove",z=>{if(F?.id!==z.pointerId||F.vertex<0)return;const Z=qe(z);Se(g.vertices.map((Y,Ce)=>Ce===F.vertex?Z:Y))}),E.addEventListener("pointerup",z=>{if(F?.id!==z.pointerId)return;const Z=Math.hypot(z.clientX-F.x,z.clientY-F.y)>2;F.vertex<0||Z?Re(qe(z)):Ie(),F=void 0}),E.addEventListener("pointercancel",()=>{F=void 0,Ie()}),E.addEventListener("keydown",z=>{if(g.saving)return;const Z=tu[z.key];if(Z){z.preventDefault();const Y=z.shiftKey?.05:.01;g.cursor={x:no(g.cursor.x+Z[0]*Y),y:no(g.cursor.y+Z[1]*Y)},H.style.cssText=ks(g.cursor)}else(z.key==="Enter"||z.key===" ")&&(z.preventDefault(),Re({...g.cursor}))}),S.addEventListener("change",()=>{qo(g,Number(S.value)),Ie(),E.focus()}),$.addEventListener("input",()=>{g.name=$.value,Ie()}),K.addEventListener("change",()=>{g.category=K.value}),Q.addEventListener("click",()=>{const z=g.selected,Z=g.vertices[z],Y=g.vertices[(z+1)%g.vertices.length];qo(g,-1),g.insertAfter=z,g.cursor={x:no((Z.x+Y.x)/2),y:no((Z.y+Y.y)/2)},Ie(),E.focus()}),U.addEventListener("click",()=>{ve(g.vertices.filter((z,Z)=>Z!==g.selected),-1),E.focus()}),se.addEventListener("click",()=>{g.vertices=g.history.pop(),qo(g,-1),g.error="",Ie(),E.focus()}),C.addEventListener("click",async()=>{if(!(C.disabled||g.saving)){g.saving=!0;for(const z of p.querySelectorAll("input,select,button"))z.disabled=!0;C.textContent="保存中…";try{const z=await c.save({id:g.id,name:g.name.trim(),category:g.category,floorId:u.id,expectedRevision:g.revision,drawing:{vertices:structuredClone(g.vertices),expectedPlanVersion:g.planVersion,expectedBoundaryRevision:g.boundaryRevision}});e.get(u.id)===g&&e.delete(u.id),t.set(u.id,z.id),c.saved(z)}catch(z){g.saving=!1,g.conflict=[404,409,412].includes(Number(z?.status))||/^(404|409|412) /.test(String(z instanceof Error?z.message:z)),g.error=(z instanceof Error?z.message:String(z)).replace(/^\d{3} [A-Z_]+: /,""),p.isConnected?f(g.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===u.id&&await c.reload()}}}),Ie()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const Is=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function kc(e,t){const a=e.map(({x:i,y:c})=>`${i*1e3},${c*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:c})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${c*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function Fs(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Ti(e.vertices))}function rr(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Ic(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function nu(e,t){if(!Ic(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="局部部署边界图纸。方向键移动，回车添加顶点。">${kc(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Fs(t)?"":" disabled"}>${t.saving?"保存中…":"保存边界"}</button>
    </div>
  </div>`}function ou(){const e=new Map;function t(n,s,l=!1){const i=n.managementBoundary,c=s?e.get(n.id):void 0,u=Hn(n),w=i?.mode==="partial";if(l){if(!s||!n.plan)return"";const r=u?"复核局部部署边界":w?"编辑局部部署边界":"设置局部部署边界";return`<button type="button" class="pacom-square-icon-btn" popovertarget="dep-floor-tools" aria-label="楼层图更多操作">${Ee("more-horizontal",16)}</button>
        <div popover="auto" id="dep-floor-tools" class="dep-action-popover" role="group" aria-label="楼层图操作"><button type="button" class="pacom-btn" data-boundary-tool>${r}</button></div>`}const p=`data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${i?.revision??0}"`;return!c&&!w?s&&n.plan?`<div hidden ${p}></div>`:"":`<section class="pacom-settings-card dep-boundary-panel" ${p} aria-label="局部部署边界">
      <div class="dep-boundary-heading">
        <div><h3>局部部署边界</h3>${w?`<p class="pacom-row-sub">${o(i.areaName)}</p>`:""}</div>
        ${u&&!c&&s?'<button type="button" class="pacom-btn" data-boundary-open>复核边界</button>':""}
      </div>
      ${u&&!c?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${c?nu(n,c):""}
    </section>`}function a(n,s,l,i){const c=n.querySelector("[data-floor-management-boundary]");if(!c||c.dataset.floorManagementBoundary!==s.id||!l)return;function u(Q){c?.isConnected&&(c.outerHTML=t(s,l),a(n,s,l,i),Q&&n.querySelector(Q)?.focus())}const w=n.querySelector("[data-boundary-tool]"),p='[popovertarget="dep-floor-tools"]',r=()=>{w?.closest("[popover]")?.hidePopover();const Q=e.get(s.id);if(Q){Q.saving||c?.querySelector("[data-boundary-mode], [data-boundary-reset]")?.focus();return}e.set(s.id,rr(s)),u("[data-boundary-mode]")};w&&(w.onclick=r),c.querySelector("[data-boundary-open]")?.addEventListener("click",r),c.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,rr(s)),u("[data-boundary-mode]")}),c.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),u(p)});const f=e.get(s.id);if(!f||!Ic(s,f))return;const h=f,k=c.querySelector("[data-boundary-canvas]"),y=c.querySelector("[data-boundary-save]"),E=c.querySelector("[data-boundary-undo]"),g=c.querySelector("[data-boundary-count]"),S=c.querySelector("[data-boundary-error]");let C=h.vertices.at(-1)??{x:.5,y:.5},$=!1;function K(){k&&(k.innerHTML=kc(h.vertices,$?C:void 0)),y&&(y.disabled=!Fs(h)),E&&(E.disabled=!h.vertices.length||h.saving),g&&(g.textContent=`${h.vertices.length} 个顶点`),S&&(S.textContent=h.error,S.hidden=!h.error)}function U(Q){h.saving||(h.vertices.length>=Bo?h.error=`边界最多可添加 ${Bo} 个顶点。`:(h.vertices.push(Q),h.error=h.vertices.length>=3&&!Ti(h.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),K())}c.querySelector("[data-boundary-mode]")?.addEventListener("change",Q=>{h.mode=Q.currentTarget.value==="whole"?"whole":"partial",h.error="",u("[data-boundary-mode]")}),c.querySelector("[data-boundary-name]")?.addEventListener("input",Q=>{h.areaName=Q.currentTarget.value,y&&(y.disabled=!Fs(h))}),c.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{h.vertices=[],h.error="",K(),k?.focus()}),E?.addEventListener("click",()=>{h.vertices.pop(),h.error=h.vertices.length>=3&&!Ti(h.vertices)?"请继续调整边界顶点。":"",K(),E.disabled&&k?.focus()}),k?.addEventListener("click",Q=>{const se=k.getBoundingClientRect();!se.width||!se.height||(C={x:Is((Q.clientX-se.left)/se.width),y:Is((Q.clientY-se.top)/se.height)},U(C))}),k?.addEventListener("focus",()=>{$=!0,K()}),k?.addEventListener("blur",()=>{$=!1,K()}),k?.addEventListener("keydown",Q=>{if(h.saving)return;if(Q.key==="Enter"||Q.key===" "){Q.preventDefault(),U({...C});return}const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[Q.key];if(!m)return;Q.preventDefault();const N=Q.shiftKey?.05:.01;C={x:Is(C.x+m[0]*N),y:Is(C.y+m[1]*N)},K()}),y?.addEventListener("click",async()=>{if(!Fs(h))return;h.saving=!0,u();let Q;try{Q=await i({floorId:s.id,expectedPlanVersion:h.expectedPlanVersion,expectedBoundaryRevision:h.expectedBoundaryRevision,boundary:h.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:h.areaName.trim(),vertices:structuredClone(h.vertices)}}),e.get(s.id)===h&&e.delete(s.id)}catch(V){h.error=(V instanceof Error?V.message:String(V)).replace(/^\d{3} [A-Z_]+: /,""),h.saving=!1}const se=n.querySelector("[data-floor-management-boundary]");if(!se||se.dataset.floorManagementBoundary!==s.id)return;const m=Number(se.dataset.boundaryPlanVersion),N=Number(se.dataset.boundaryRevision);if(m!==h.expectedPlanVersion||N!==h.expectedBoundaryRevision&&N!==Q?.managementBoundary?.revision)return;const H=Q??s;se.outerHTML=t(H,l),a(n,H,l,i),n.querySelector(Q?p:"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function cr(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=La(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function pn(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Ai(){return{imageSequence:0,readingImage:!1,saving:!1}}const su="pacom.web.deployState.v2";function iu(e){try{if(ta.tab){const t=ta.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function lu(e,t,a,n,s,l=new Map){let i=a;const c=Pd(t),u=rl(e),w=ou(),p=au(),r=[su,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),f=iu(r),h=new URLSearchParams(window.location.hash.split("?")[1]??"");let k=h.get("space")??"",y=h.get("spaceFloor")??"",E=h.get("drawing")==="1",g=".pacom-path-trigger",S="",C,$,K,U;const Q=h.get("sec"),se=h.get("floor");let m=Q?Q==="floorplan"||Q==="devices"?"device_marking":Q==="inventory"?"device_list":Q==="groups"?"device_groups":Q==="network"||Q==="network_topo"?"device_network":Q==="connections"?"connections":Q==="overview"||Q==="acceptance"?"acceptance":"project_config":f.activeNav??"project_config";const N=i.scope.deploymentAccess==="project-directory";N&&(m="project_config");let H=Q==="floors"?"floor":Q==="buildings"?"building":!Q&&f.projectDrill?f.projectDrill:"overview",V=nn();const fe=ho();let Se;const Ie=new Map;for(const[I,L]of Object.entries(f.directories??{})){if(!L||!["cards","list","map"].includes(L.mode))continue;const pe=["default","name-asc","name-desc","count-asc","count-desc"],X=L.sort==="reverse"?"name-desc":L.sort==="name"?"name-asc":L.sort;Ie.set(I,{mode:L.mode,sort:pe.includes(X)?X:"default",layer:L.layer==="satellite"?"satellite":"street",view3d:L.view3d===!0,selectedId:typeof L.selectedId=="string"?L.selectedId:void 0,scrollTop:Number.isFinite(L.scrollTop)?L.scrollTop:0})}const ve=history.state?.catalogReturn;let Re=!0,qe,F,z,Z,Y=!1,Ce=!0,Te=m;const tt=[r,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let te,de=!1,Oe="";try{const I=JSON.parse(ta.tab.getItem(tt)??"null");typeof I?.id=="string"&&typeof I.name=="string"&&(te=I)}catch{}let je=te?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),v=Oa(je,i.scope);function D(I,L){const{scope:pe}=i;if(N||i.role!=="org_admin"||pe.allowedZoneIds?.length)return!1;const X=new Set(pe.allowedProjectIds),Pe=new Set(pe.allowedBuildingIds),Ve=new Set(pe.allowedFloorIds);if(!I&&!L&&je.projects.some(Xe=>!X.has(Xe.id)))return!1;const it=je.buildings.filter(Xe=>(!I||Xe.id===I)&&(!L||Xe.projectId===L));if(it.some(Xe=>!X.has(Xe.projectId)||!Pe.has(Xe.id)))return!1;const et=new Set(it.map(Xe=>Xe.id));return je.floors.every(Xe=>!et.has(Xe.buildingId)||Ve.has(Xe.id))}function ne(){const I=new Set(v.floors.map(L=>L.id));for(const L of l.keys())(!i.scope.canEditDeployment||!I.has(L))&&l.delete(L)}ne();let ce=[];const Le=new Map;let Ze={},q={};const ee=new Map;let ae=[],ge={};const re=()=>({version:0,dirty:!0,lastSyncedAt:null});let be=re(),R={};const A=new Map,me=new Set,P=new Set,ie=new Set;let Fe=[],ut=[],Ke=[],rt=new Set,j=[],T={},O={},W={},ue={},_e=new Set;const Ne=new Map;let Ue=0,ft=!1;const wt=h.get("scope"),mt=od()?V.level==="all-projects"?V:{level:"project",projectId:V.projectId}:void 0,Ge=wt?Qi(wt):mt??f.workScope,Vt=Ge&&Ge.level!=="all-projects"&&!v.projects.some(I=>I.id===Ge.projectId)?{level:"all-projects"}:Ge;V=rn(v,Vt,f.activeProjectId);const ht=se&&v.projectSpaces?.find(I=>I.floors.some(L=>L.id===se));ht&&(Q==="floors"||Q==="projects"||!Q)&&(m="project_config",H="overview",V={level:"project",projectId:ht.projectId},k=ht.id,y=se);const xt=f.reviewScope,aa=V.level!=="all-projects"&&xt&&xt.level!=="all-projects"&&xt.projectId===V.projectId;let Dt=!(wt&&(m==="acceptance"||m==="connections"))&&aa?rn(v,xt):V;(m==="connections"||m==="acceptance")&&(V=Dt),!wt&&!se&&m==="project_config"&&!Q&&f.projectLocation?.projectId!==(V.level==="all-projects"?"":V.projectId)&&(H="overview");const $a=V.level!=="all-projects"?V.projectId:"",sa=V.level==="building"||V.level==="floor"?V.buildingId:"",wa=V.level==="floor"?V.floorId:"",Sa=se?v.floors.find(I=>I.id===se):null,va=Sa?v.buildings.find(I=>I.id===Sa.buildingId):null,Rt=!!(se&&!ht&&(!va||!v.projects.some(I=>I.id===va.projectId)));Rt&&(m="project_config",H="overview");let nt=Rt?"":va?.projectId??$a,vt=(Rt?void 0:va?.id)??(sa&&v.buildings.some(I=>I.id===sa&&I.projectId===nt)?sa:f.activeBuildingId&&v.buildings.some(I=>I.id===f.activeBuildingId&&I.projectId===nt)?f.activeBuildingId:v.buildings.find(I=>I.projectId===nt)?.id??""),at=(Rt?void 0:Sa?.id)??(wa&&v.floors.some(I=>I.id===wa&&I.buildingId===vt)?wa:f.activeFloorId&&v.floors.some(I=>I.id===f.activeFloorId&&I.buildingId===vt)&&H==="floor"&&m==="project_config"?f.activeFloorId:"");Sa&&va&&!Rt&&(V={level:"floor",projectId:va.projectId,buildingId:va.id,floorId:Sa.id},(m==="connections"||m==="acceptance")&&(Dt=V)),!Rt&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&ya(V);let Pa="all",Mt="",on=f.projectLocation;const xa=new Map;let Wa,Pt=!k&&ve?.path===window.location.hash&&typeof ve.origin=="string"?{selector:ve.origin,scrollTop:ve.scrollTop}:void 0,oe=!1,Me=!1,ye=!1,$e=h.get("tab")==="docs"?"docs":"zones",le=null,x="device",_="",G="",he="all",we=!1,De=!1,Ye="binding",We=null,pt=null;const ct=new Map;let xe=!1,st=!1,Qe=1,kt=0,jt=0,Nt=h.get("tab")==="topology"?"topology":"list",Va="",yo=null,$o="",Xo="all",ei="all",dl="mesh",ti=[],Jo=h.get("tab")==="topology"?"topology":"list",sn="",wn="all",ka=null,ua=null,ai=null,ba=!1,wo=h.get("tab")==="history"?"history":"checks",pl="all",ma=null,Ot="",Gt=null,Sn=!te&&h.get("new")==="project"&&i.scope.canEditDeployment&&c.spatial;if(h.has("new")){const I=new URL(window.location.href);h.delete("new");const L=h.toString();I.hash="deployment"+(L?"?"+L:""),history.replaceState(history.state,"",I)}let xn=Sn?Ci():void 0,Un;Sn&&(nt=vt=at="",V=ya({level:"all-projects"}),m="project_config",H="overview");let It=Ai(),Wn=!1,Qo=!1,Za=null,Ta=null,es=!1,ni=null,kn=!1,So=!1,Ia=[],In=!1,xo=[];const ko=f.markingOrigin;if(m==="device_marking"&&(!Q||se===f.activeFloorId)&&ko?.userId===i.userId&&ko.orgId===t.getActiveOrganizationId?.()&&ko.level==="floor"&&ko.projectId===nt){const I=xs(v,ko,nt),L=v.floors.find(pe=>pe.id===I.floorId&&i.scope.allowedFloorIds.includes(pe.id));L&&(Gt={nav:"project_config",label:`${L.name} 配置`,projectOrigin:I})}let Io=null,Ga=new Set,Vn=null,ts=!1,Kt=null,jo=null,Zn=null,jn=!1,Eo="",oi=0,si,as;const ns=new Set,Gn=new Set;let Bt=null,Kn=!1,Lo="",os=null,ea=null,Ka=null,Et="",ia="",En,ln=null;function Jt(I){ia="",ln=null,m==="device_marking"?(G=I,Et=""):(Et=I,G="")}function qt(I,L=null){Et="",G="",ia=ra(I),ln=L}let At=!1,ss;function is(I=!1){if(m==="project_config"&&(on=nt?xs(v,{level:H,projectId:nt,buildingId:vt,floorId:at},nt):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const L={project_config:H==="building"?"buildings":H==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},pe=new URLSearchParams({sec:L[m]});V.level==="floor"?pe.set("floor",V.floorId):pe.set("scope",oa(V)),k&&m==="project_config"&&(pe.set("space",k),y&&pe.set("spaceFloor",y),E&&pe.set("drawing","1")),H==="floor"&&m==="project_config"&&$e==="docs"&&pe.set("tab","docs"),(m==="device_list"&&Nt==="topology"||m==="connections"&&Jo==="topology")&&pe.set("tab","topology"),m==="acceptance"&&wo==="history"&&pe.set("tab","history");const X="#deployment?"+pe;X!==ss&&X!==window.location.hash&&(ss&&!I?history.pushState({...history.state,deploymentScopeRoute:X},"",X):history.replaceState(history.state,"",X)),ss=X}try{ta.tab&&ta.tab.setItem(r,JSON.stringify({directories:Object.fromEntries(Ie),activeNav:m,projectDrill:H,activeProjectId:nt,activeBuildingId:vt,activeFloorId:at,projectLocation:on,workScope:V,reviewScope:Dt,markingOrigin:m==="device_marking"&&Gt?.projectOrigin?{...Gt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function fa(I){if(!I){pt=null;return}const L=ct.get(I.id);if(L){pt={...L.draft};return}const pe=ce.filter(X=>X.category==="gateway");pt={deviceId:I.id,gatewayId:I.hardwareBinding?.gatewayId??(I.category==="gateway"?I.id:pe[0]?.id??""),protocol:I.hardwareBinding?.protocol??Ui[0],networkAddress:I.hardwareBinding?.networkAddress??"",portOrChannel:I.hardwareBinding?.portOrChannel??"",modbusUnitId:String(I.hardwareBinding?.modbusUnitId??""),physicalInstalled:I.physicalInstalled}}function qa(I){return[...v.floors.filter(L=>L.buildingId===I)].sort((L,pe)=>Ss(pe.name)-Ss(L.name))}function ii(I){if(!I)return"未分配功能区";const L=v.zones.find(X=>X.id===I);if(!L)return I;const pe=v.floors.find(X=>X.id===L.floorId);return pe?L.name.replace(new RegExp(`^${pe.name}\\s*`,"i"),""):L.name}function ul(){([...e.querySelectorAll("[data-open-batch-modal]")].find(I=>I.getClientRects().length)??e.querySelector("[data-current-actions], [data-project-building-more], [data-bld-more]"))?.focus()}function ls(){ea&&(Wn||Ta)?ea=null:yt()}function yt(){if(!(In||It.saving)){if(Bt){const I=Bt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(I)}"]`)?.focus({preventScroll:!0}))}(Wn||Ta)&&It.catalogOrigin&&(Pt={selector:It.catalogOrigin}),kn&&(Ia=[],xo=[],queueMicrotask(ul)),Ot="",Sn&&(Pt={selector:"[data-open-new-proj]"}),Sn=!1,xn=void 0,It=Ai(),Wn=!1,Qo=!1,Za=null,Ta=null,es=!1,ni=null,kn=!1,Io=null,Vn=null,ts=!1,Kt=null,jo=null,Zn=null,jn=!1,oi++,si=void 0,Bt=null,Kn=!1,Lo="",os=null,ea=null}}function ml(){return!!(Sn||Wn||Qo||Ta||es||kn||Io||Vn||ts||Kt||jo||jn||Bt||os||ea)}function li(){if(m==="connections"||m==="acceptance"){V=Dt=rn(v,Dt,nt);return}if(m==="project_config"){if(!nt){V={level:"all-projects"},H="overview";return}const I=xs(v,{level:H,projectId:nt,buildingId:vt,floorId:at},nt);I.level==="floor"?V={level:"floor",projectId:I.projectId,buildingId:I.buildingId,floorId:I.floorId}:I.level==="building"?V={level:"building",projectId:I.projectId,buildingId:I.buildingId}:V=rn(v,void 0,I.projectId)}else V=rn(v,V,nt)}function Aa(I){const L=v.floors.find(Pe=>Pe.id===I);if(!L)return;at&&at!==L.id&&(We?Ne.set(at,{selectedId:We,drawerOpen:De,drawerTab:Ye}):Ne.delete(at)),at=L.id,vt=L.buildingId;const pe=v.buildings.find(Pe=>Pe.id===L.buildingId);pe&&(nt=pe.projectId,V={level:"floor",projectId:pe.projectId,buildingId:pe.id,floorId:L.id});const X=Ne.get(L.id);X?(We=X.selectedId,De=X.drawerOpen,Ye=X.drawerTab):(We=null,De=!1),st=!1,le=null,Qe=1,kt=0,jt=0}function Co(){if(m!=="project_config")return;const I=H==="building"?vt:H==="overview"?nt||"all":"",L=e.querySelector("#deployment-content");if(I&&L){xa.set(I,L.scrollTop);const pe=Ie.get(oa(V));pe&&(pe.scrollTop=L.scrollTop)}}function fl(I){if(!I&&V.level==="all-projects"){nt=vt=at="",H="overview";return}const L=xs(v,I,nt);nt=L.projectId,vt=L.buildingId??"",at=L.floorId??"",H=L.level,Pt=L.level==="floor"?{selector:"[data-jump-floor-marking]"}:L.level==="building"?{selector:"[data-project-location-current]",scrollTop:xa.get(vt)}:{selector:"[data-project-config-heading]",scrollTop:xa.get(nt)}}async function Ft(){if(N)return;const I=++Ue,L=at;if(!L){ce=[],ae=[],ge={},be=re(),Fe=[],ut=[];return}let pe=null;const X=[],Pe=(He,Lt)=>{const{status:Tt,detail:Ht}=La(Lt);X.push(Tt==="forbidden"?`无权查看${He}（403）`:`${He}加载失败：${Ht}`)},[Ve,it,et,Xe,gt,lt,$t,dt]=await Promise.all([t.getFloorDevices(L).catch(He=>(pe=He,null)),t.listLightMarkers?t.listLightMarkers(L).catch(He=>(Pe("照明灯点",He),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(L).catch(He=>(Pe("Mesh 角色",He),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(L).catch(He=>(Pe("边缘同步",He),re())):Promise.resolve(re()),t.listDeviceGroups?t.listDeviceGroups(L).catch(He=>(Pe("设备分组",He),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(L).catch(He=>(Pe("工程资料",He),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(L).catch(He=>(Pe("全层自检",He),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(L).catch(He=>(Pe("配置版本",He),"")):Promise.resolve("")]);if(I!==Ue||L!==at)return;if(pe!==null){const He=cr(pe,tn(v,L,!0));ce=[],Le.delete(L),q[L]=He,qt(He.message??"设备列表加载失败")}else ce=Fa(Ve??[],L,i.scope),Le.set(L,ce),q[L]={state:"loaded"},X.length>0&&qt(X.join("；"));const ke=new Set(ce.map(He=>He.id));if(ae=it.filter(He=>ke.has(He.deviceId)&&He.floorId===L),ge=Object.fromEntries(Object.entries(et).filter(([He])=>ke.has(He))),be=Xe,R[L]=Xe,Fe=gt.filter(He=>He.floorId===L).map(He=>({...He,deviceIds:He.deviceIds.filter(Lt=>ke.has(Lt))})).filter(He=>!i.scope.allowedZoneIds?.length||He.deviceIds.length>0),ut=lt,dt?O[L]=dt:delete O[L],$t?ue[L]=$t:delete ue[L],A.clear(),t.getDeviceParams){const He=t.getDeviceParams.bind(t);await Promise.all(ce.map(async Lt=>{try{if(!dt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Tt=await He(Lt.id);if(!Zp(Tt))throw new Error("参数响应格式无效");I===Ue&&A.set(Lt.id,{state:"loaded",values:Tt,signature:dt})}catch(Tt){I===Ue&&A.set(Lt.id,{state:"error",message:"设备参数读取失败。"+ra(Tt)})}}))}if(I!==Ue||L!==at)return;We&&!ce.some(He=>He.id===We)&&(We=null,De=!1,xe=!1,pt=null);const ot=ce.find(He=>He.id===We);(!pt||pt.deviceId!==ot?.id)&&fa(ot)}let rs=0,ri=0;async function Ln(){if(N)return;const I=++ri,L=V.level==="all-projects"?v.projects.map(X=>X.id):[V.projectId].filter(Boolean),pe=await Promise.allSettled(L.map(X=>t.listConnections(X)));I===ri&&(Ke=[],rt=new Set,pe.forEach((X,Pe)=>{const Ve=L[Pe];X.status==="fulfilled"?Ke.push(...X.value.filter(it=>it.projectId===Ve)):rt.add(Ve)}))}async function Ya(){if(N)return;const I=++rs,L=V,pe=Ks(v,L),X=pe.flatMap(ke=>qa(ke.id)).filter(ke=>L.level!=="floor"||ke.id===L.floorId),Pe=m==="acceptance"||L.level==="floor",Ve=m==="device_groups"&&L.level!=="floor",it=new Map;async function et(ke,ot,He){try{return await He}catch(Lt){const Tt=it.get(ke)??[];Tt.push(ot+"读取失败。"+ra(Lt)),it.set(ke,Tt);return}}const Xe=await Promise.all(pe.map(async ke=>{const[ot,He,Lt]=await Promise.all([et(ke.id,"图纸变更",t.listPlanChangeAlerts?.(ke.id)),Pe?et(ke.id,"本期范围",t.listDeferredFloorIds?.(ke.id)):void 0,Pe&&!i.scope.allowedZoneIds?.length?et(ke.id,"交付证据",t.listDeliverySnapshotMeta?.(ke.id)):void 0]);return{alerts:ot,deferred:He??[],evidence:Lt}})),gt=async ke=>{let ot=null;const[He,Lt,Tt,Ht,Zt,ga]=await Promise.all([t.getFloorDevices(ke.id).catch(Ba=>(ot=Ba,null)),Pe?et(ke.id,"边缘同步",t.getEdgeSyncState?.(ke.id)):void 0,Pe?et(ke.id,"全层自检",t.getFloorFttRecord?.(ke.id)):void 0,Pe&&un(v,i.scope,ke.id)?et(ke.id,"交付批次",t.listDeliveryBatches(ke.id)):void 0,Pe?et(ke.id,"配置版本",t.getFloorCurrentSignature?.(ke.id)):void 0,Ve?et(ke.id,"设备分组",t.listDeviceGroups?.(ke.id)):void 0]);return{id:ke.id,devices:He,deviceError:ot,sync:Lt,ftt:Tt,deliveries:Ht??[],signature:Zt,floorGroups:ga}},lt=[];for(let ke=0;ke<X.length;ke+=4){if(I!==rs)return;lt.push(...await Promise.all(X.slice(ke,ke+4).map(gt)))}if(I!==rs)return;ee.clear(),Le.clear(),q={},R={},ue={},W={},_e=new Set,T={},O={};const $t=new Map;for(const ke of Xe){Object.assign(W,ke.alerts),Object.assign(T,ke.evidence);for(const ot of ke.deferred)_e.add(ot)}Ze={};const dt=[];for(const ke of X){const ot=[...it.get(ke.buildingId)??[],...it.get(ke.id)??[]];ot.length&&(Ze[ke.id]=ot.join("；"),dt.push(tn(v,ke.id,!0)+"："+Ze[ke.id]))}for(const ke of lt){if(ke.deviceError!==null||ke.devices===null){const ot=cr(ke.deviceError,tn(v,ke.id,!0));q[ke.id]=ot,dt.push(ot.message??"设备列表加载失败")}else Le.set(ke.id,Fa(ke.devices,ke.id,i.scope)),q[ke.id]={state:"loaded"};ke.floorGroups&&ee.set(ke.id,ke.floorGroups.length),ke.sync&&(R[ke.id]=ke.sync),ke.ftt&&(ue[ke.id]=ke.ftt),ke.signature&&(O[ke.id]=ke.signature);for(const ot of ke.deliveries)ot.floorId===ke.id&&$t.set(ot.id,ot)}dt.length>0&&qt(dt.join("；")),j=[...$t.values()].sort((ke,ot)=>ot.frozenAt.localeCompare(ke.frozenAt))}async function Yt(I,L,pe=!1,X=!1){ia="",ln=null;const Pe=!!(L||X||C),Ve=Pe?await t.getSession():await t.getSession().catch(()=>null);if(Pe&&!Ve)throw Error("当前机构授权尚未同步");if(Ve&&(Ve.userId!==i.userId||Ve.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const it=await t.getSpatialTree();if(At)return;const et=Oa(it,(Ve??i).scope);if(L&&!et.projects.some(Xe=>Xe.id===L.id))throw Error("当前授权空间尚未返回新项目");if(pe&&K){const{record:Xe,floors:gt,changed:lt}=K,$t=et.buildings.find(ke=>ke.id===Xe.id&&ke.projectId===Xe.projectId),dt=$t?.updatedAt&&Xe.updatedAt&&Date.parse($t.updatedAt)>Date.parse(Xe.updatedAt);if(!$t||gt.some(ke=>!et.floors.some(ot=>ot.id===ke&&ot.buildingId===Xe.id))||!dt&&lt.some(ke=>($t[ke]??"")!==(Xe[ke]??"")))throw Error("当前授权空间尚未返回已保存的楼宇资料")}if(Ve&&(i=Ve,(L||I||pe||X)&&s?.(Ve)),je=it,v=et,ne(),L?(m="project_config",H="overview",nt=L.id,vt=at="",V=Dt=ya({level:"project",projectId:L.id}),Et=`已创建项目「${L.name}」。`,Pt={selector:"[data-space-create-menu]"}):X&&(nt=vt=at="",V=ya({level:"all-projects"}),m="project_config",H="overview",Et="",Pt={selector:v.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),I?.kind==="project"&&I.fromCatalog){nt=vt=at="",V=ya({level:"all-projects"});const Xe=ji(la()),gt=Xe[Math.min(I.index,Xe.length-1)],lt=Ie.get("all");lt&&(lt.selectedId=gt?.project.id),Pt={selector:gt?vs(gt.project.id):"[data-open-new-proj]"}}else if(I?.kind==="project")nt=v.projects[Math.min(I.index,v.projects.length-1)]?.id??"",Pt={selector:nt?".pacom-path-trigger":"[data-open-new-proj]"};else if(I?.kind==="building"){const Xe=v.buildings.filter(lt=>lt.projectId===nt),gt=Xe[Math.min(I.index,Xe.length-1)];Pt={selector:gt?`[data-drill-building="${CSS.escape(gt.id)}"]`:"[data-space-create-menu]"}}if(v.projects.length===0)nt="",vt="",at="",H="overview";else{nt&&!v.projects.some(lt=>lt.id===nt)&&(nt="",H="overview");const Xe=v.buildings.filter(lt=>lt.projectId===nt);Xe.some(lt=>lt.id===vt)||(vt=Xe[0]?.id??"",H!=="overview"&&(H="overview"),at=""),(vt?qa(vt):[]).some(lt=>lt.id===at)||(at="",H==="floor"&&(H=vt?"building":"overview"))}if(li(),await Promise.all([Ln(),Ya()]),await Ft(),I&&(En=void 0),pe&&(C=void 0,K=void 0),L||X){te=void 0;try{ta.tab.removeItem(tt)}catch{}}J()}async function ci(){if(!(C==="reading"||At)){C="reading",J();try{$?await yi($.projectId):await Yt(void 0,void 0,!0)}catch{if(At)return;C="retry",J(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}}async function cs(I,L=!1){if(!de){de=!0,te={id:I.id,name:I.name},Oe="正在读取当前机构的授权项目…";try{ta.tab.setItem(tt,JSON.stringify(te))}catch{}J();try{await Yt(void 0,L?void 0:I,!1,L)}catch{if(!e.isConnected)return;Oe=L?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{de=!1,e.isConnected&&te&&(Et="",Pt={selector:"[data-reload-created]"},J())}}}async function di(I){try{await Yt(I)}catch{if(!e.isConnected)return;En=I,Pt={selector:"[data-reload-after-deletion]"},J()}}const pi=I=>{if(!document.body.contains(e)){document.removeEventListener("keydown",pi),document.removeEventListener("click",ds),us?.(),u.destroy();return}if(!(I.isComposing||I.keyCode===229)&&!((U?.open||e.querySelector(".sp-dialog:modal"))&&I.key==="Escape")){if(I.key==="Escape"){const L=e.querySelector(".dep-action-popover:popover-open");if(L){I.preventDefault(),L.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(L.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&I.preventDefault(),It.saving)return;Ka?(Ka=null,J()):ml()?(ls(),J()):ba||ua?(ba=!1,ua=null,J()):Y?(Y=!1,J(),e.querySelector(".pacom-path-trigger")?.focus()):st?(st=!1,J()):De&&xl();return}Tp(I,e)}},ds=I=>{if(!document.body.contains(e)){document.removeEventListener("click",ds);return}const L=I.target;ba&&!L?.closest(".dep-more-wrap")&&(ba=!1,J()),ua&&!L?.closest(".dep-conn-ops")&&(ua=null,J()),Y&&!L?.closest('[data-role="global-space-wrap"]')&&(Y=!1,J())};function ps(){const I=e.querySelector('[data-role="dep-viewport"]');I&&(I.style.transform=`translate(${kt}px, ${jt}px) scale(${Qe})`);const L=e.querySelector('[data-role="dep-zoom-label"]');L&&(L.textContent=`${Math.round(Qe*100)}%`)}let Cn,ui=!1;function qn(I){return I.kind==="connection_probe"?m==="connections"&&io(Ke,V,i.scope).some(L=>L.id===I.objectId&&L.projectId===I.projectId):I.kind==="floor_test"&&m==="acceptance"?Pn(la()).some(L=>L.id===I.floorId):nt===I.projectId&&at===I.floorId}async function Yn(I,L,pe,X,Pe=!1){if(ui||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const Ve=I==="connection_probe"?io(Ke,V,i.scope).find(Xe=>Xe.id===L):void 0;if(I==="connection_probe"&&!Ve)return;const it=Ve?.projectId??v.buildings.find(Xe=>Xe.id===v.floors.find(gt=>gt.id===X)?.buildingId)?.projectId;if(!it||!i.scope.allowedProjectIds.includes(it)||X&&!i.scope.allowedFloorIds.includes(X))return;const et=Pe?Cn?.request:{requestId:crypto.randomUUID(),kind:I,objectId:L,projectId:it,floorId:X,deviceIds:pe};if(!(!et||!qn(et))){ui=!0,Pe||(Cn=void 0),ia="",Et="",J();try{if(I==="floor_test"&&(!X||!un(v,i.scope,X)))throw new Error("全层自检需要完整楼层权限。");if(I==="floor_test"&&X&&!Pe&&(et.configSignature=await t.getFloorCurrentSignature?.(X),!et.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(At||!qn(et))return;const Xe=Pe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(et.requestId,et):await t.runDeploymentDiagnostic(et),gt=Ar(et,Xe,t.mode);if(qn(et)){Cn={request:et,receipt:Xe};const $t=`${t.mode==="demo"?"演示回执":"设备回执"}：${gt.confirmed} 已确认、${gt.waiting} 待回读、${gt.failed} 失败。`;gt.failed?qt($t):Jt($t)}if(I==="floor_test"&&X&&gt.total&&gt.confirmed===gt.total&&t.recordFloorFttPass){if(At||!qn(et))return;const lt=et.configSignature,$t=await t.getFloorCurrentSignature?.(X);if(!$t||!lt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(At||!qn(et))return;if(lt!==$t)throw new Error("楼层配置已变化，请重新发起全层自检");const dt=await t.recordFloorFttPass(X,gt.total,{requestId:et.requestId,configSignature:lt});(Pn(la()).some(ke=>ke.id===X)||at===X)&&(ue[X]=dt)}}catch(Xe){qn(et)&&qt(`未取得有效设备回执。${ra(Xe)}`)}finally{ui=!1,J()}}}function gl(I){Yn("device_test",I.id,[I.id],I.floorId)}async function vl(I){const L=Le.get(I)??[],pe=mo(la(),I);if(pe.deferred||pe.blockers.some(X=>!X.includes("FTT"))||!L.length||R[I]?.dirty||L.some(X=>!X.planPoint||!X.physicalInstalled||!X.hardwareBinding||X.connectivity!=="online")){qt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),J();return}await Yn("floor_test",I,L.map(X=>X.id),I)}function Ec(){const I=ce.filter(yn),L=[],pe=I.filter(lt=>lt.connectivity==="offline"),X=I.filter(tl),Pe=I.filter(lt=>lt.connectivity==="online"),Ve=I.filter(lt=>!lt.planPoint),it=I.filter(lt=>ge[lt.id]?.proxy).length,et=I.filter(lt=>ge[lt.id]?.relay).length,Xe=I.length?et/I.length:0;I.length===0?L.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(pe.length>0&&pe.forEach(lt=>L.push({level:"fail",title:`无线节点不可达：${lt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:lt.id})),X.length>0&&L.push({level:"warn",title:`尚有 ${X.length} 台无线节点待绑定入网`,detail:`${X.map(lt=>lt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:X[0]?.id}),pe.length===0&&X.length===0&&Pe.length>0&&L.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Pe.length} 台已绑定无线节点均正常响应心跳。`})),I.length>0&&it<1?L.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):it>0&&L.push({level:"ok",title:`代理节点配置合理（${it} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Xe>.25&&I.length>=4&&L.push({level:"warn",title:`中继比例偏高（${Math.round(Xe*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Ve.length>0&&L.push({level:"warn",title:`尚有 ${Ve.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),ti=L;const gt=L.filter(lt=>lt.level!=="ok").length;Jt(`已完成无线蓝牙 Mesh 网络体检（检测 ${I.length} 台节点，在线 ${Pe.length} 台，待处理 ${gt} 项）。`),J()}function Lc(){const I=la(),L=Xe=>tn(v,Xe,!0);if(m==="acceptance"){if(Pn(I).some(ot=>Ze[ot.id])||i.scope.allowedZoneIds?.length){qt("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),J();return}const Xe=Pn(I).filter(ot=>!I.deferredFloorIds.has(ot.id)),gt=Xe.filter(ot=>q[ot.id]&&q[ot.id].state!=="loaded");if(gt.length>0){const ot=gt.map(He=>q[He.id]?.message??`${L(He.id)}：设备读取失败`).join("；");qt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${ot}）。`),J();return}const lt=[`[楼层部署汇总 - ${Jl(I)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Xe.map(ot=>{const He=mo(I,ot.id),Lt=zr(I,ot.id,He);return[L(ot.id),He.deferred?"本期不纳入（暂缓）":"纳入本期",He.planAlert?"换图待核对":He.hasPlan?`已就绪(v${ot.plan?.planVersion??1})`:"待传底图",`${He.placedCount}/${He.deviceCount}`,`${He.boundVerifiedCount}/${He.deviceCount}`,`${He.onlineCount}/${He.deviceCount}`,He.deferred?"本期不纳入":He.deviceCount===0?"未部署":He.syncDirty?"待同步":"已同步",He.deferred?"不适用":He.deviceCount===0?"未部署":He.fttRecord?"已通过":"未自检",Lt.label,Lt.currentVersionTag||"—",He.blockers.join(" / ")||"无"].map(Ea).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Xe.flatMap(ot=>(Le.get(ot.id)??[]).map(He=>[L(ot.id),He.name,He.category,ii(He.logicalZoneId),He.planPoint?`${Math.round(He.planPoint.x*100)}%/${Math.round(He.planPoint.y*100)}%`:"未标记",He.hardwareBinding?`${He.hardwareBinding.protocol} ${He.hardwareBinding.networkAddress}`:"未绑定",He.physicalInstalled?"已复核":"待复核",Ca(He.connectivity,!!He.hardwareBinding).label].map(Ea).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...j.filter(ot=>Xe.some(He=>He.id===ot.floorId)).map(ot=>{const He=vn(I,ot),Lt=T[ot.id],Tt=Lt?.signedOffBy?`签收:${Lt.signedOffBy}`:Lt?.rejectedBy?`退回:${Lt.rejectedBy}`:"—";return[ot.versionTag,L(ot.floorId),`${ot.verifiedCount}/${ot.deviceCount}`,He.actionLabel,He.validityLabel,He.latestEffectiveVersion,ot.frozenBy,Tt,ot.frozenAt,ot.note??""].map(Ea).join(",")})],$t=new Blob([`\uFEFF${lt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),dt=URL.createObjectURL($t),ke=document.createElement("a");ke.href=dt,ke.download=`pacom-deployment-checklist-${Jl(I).replaceAll(" / ","-")}.csv`,ke.click(),URL.revokeObjectURL(dt);return}const pe=m==="device_list"?qr(I):ce,X=(m==="device_list"&&V.level!=="floor"?Object.entries(q):at&&q[at]?[[at,q[at]]]:[]).filter(([,Xe])=>Xe.state!=="loaded");if(X.length>0&&pe.length===0){qt(`当前范围设备列表读取失败或无权查看，无法导出：${X.map(([,Xe])=>Xe.message).filter(Boolean).join("；")}`),J();return}const Pe=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...pe.map(Xe=>[tn(v,Xe.floorId,!0),Xe.name,Xe.category,ii(Xe.logicalZoneId),Xe.planPoint?`${Math.round(Xe.planPoint.x*100)}%/${Math.round(Xe.planPoint.y*100)}%`:"未标记",Xe.hardwareBinding?`${Xe.hardwareBinding.protocol} ${Xe.hardwareBinding.networkAddress}`:"未绑定",Xe.physicalInstalled?"已复核":"待复核",Ca(Xe.connectivity,!!Xe.hardwareBinding).label].map(Ea).join(",")),...X.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...X.map(([Xe,gt])=>[L(Xe),gt.state==="forbidden"?"无权查看（403）":"读取失败",gt.message??""].map(Ea).join(","))]:[]],Ve=new Blob([`\uFEFF${Pe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),it=URL.createObjectURL(Ve),et=document.createElement("a");et.href=it,et.download="pacom-device-list.csv",et.click(),URL.revokeObjectURL(it),X.length>0&&(qt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${X.map(([Xe])=>L(Xe)).join("、")}`),J())}async function Cc(I){const L=v.buildings.find(X=>X.id===I);if(!L||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!D(L.id)||L.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const pe=ol(L,qa(L.id),v.projectSpaces);for(const X of pe)await t.upsertFloor({buildingId:L.id,kind:X.kind,level:X.level,name:X.name,expectedBuildingPlan:{aboveFloors:L.aboveFloors,belowFloors:L.belowFloors,hasRoof:L.hasRoof}});return pe.length}function qc(I,L){const pe=vn(la(),I,L),X=[`[PACOM Station 单批交付快照 - ${I.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[I.versionTag,pe.actionLabel,pe.validityLabel,pe.latestEffectiveVersion,L.floorName,L.planVersion>0?`v${L.planVersion}`:"无底图",`v${L.edgeSyncVersion}`,`${I.verifiedCount}/${I.deviceCount}`,I.frozenBy,I.frozenAt,L.signedOffBy??"—",L.signedOffAt??"—",L.rejectedBy??"—",L.rejectReason??"—",L.signOffNote??I.note??""].map(Ea).join(","),"","[逐设备核验快照]",...L.snapshotSource==="legacy_missing"?[Ea("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...L.devices.map(et=>[et.name,et.category,et.zoneLabel,et.placed&&et.planX!==void 0&&et.planY!==void 0?`${Math.round(et.planX*100)}%/${Math.round(et.planY*100)}%`:et.placed?"已标记":"未标记",et.gatewayName??"—",et.bound?`${(et.protocol??"").toUpperCase()} ${et.address??""}`:"未绑定",et.portOrChannel??"—",et.paramsSummary??"默认参数",et.physicalInstalled?"已复核":"待复核",Ca(et.connectivity,et.bound).label].map(Ea).join(","))]],Pe=new Blob([`\uFEFF${X.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ve=URL.createObjectURL(Pe),it=document.createElement("a");it.href=Ve,it.download=`pacom-snapshot-${I.versionTag}.csv`,it.click(),URL.revokeObjectURL(Ve)}function bl(){return V.level==="all-projects"?rt.size:Number(rt.has(V.projectId))}function Ac(){const I=io(Ke,V,i.scope).filter(Os).length,L=bl(),X=(I?`当前范围有 ${I} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(L?`${L} 个项目的通道未能读取。`:""),Pe=(Ve,it,et,Xe)=>`
      <button type="button" class="pacom-unified-item" aria-current="${m===Ve}" data-dep-nav="${Ve}" ${Xe&&et?`data-info-hint="${o(Xe)}"`:""}>
        ${it?Ee(it,16):""}
        <span>${eo[Ve].title}</span>
        ${et?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${et}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${En||te?'inert aria-disabled="true"':""}>
        ${Pe("project_config","layers")}
        ${N?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${m.startsWith("device_")&&!Ce}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${Ce}" aria-controls="dep-device-children" aria-label="${Ce?"收起":"展开"}设备部署子菜单">${Ee("network",16)}${Ee("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${Ce?"":"hidden"}>
            ${Pe("device_marking")}
            ${Pe("device_list")}
            ${Pe("device_groups")}
            ${Pe("device_network",void 0,at&&V.level==="floor"&&be.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Pe("connections","plug",I?"crit":L?"warn":void 0,X)}
        ${Pe("acceptance","clipboard-check")}`}
      </nav>
    `}function hl(I,L){const pe=I?"楼宇":"项目",X=I?v.buildings.find(et=>et.id===vt)?.name:v.projects.find(et=>et.id===nt)?.name;if(!X)return"";const Pe=I&&H==="building"?tp(la(),vt):"";if(!L&&!Pe)return'<button type="button" class="catalog-view-record" data-current-read data-current-direct>查看'+pe+"资料</button>";const Ve="current-object-actions",it=o(X)+"的操作";return'<span class="pd-actions catalog-current-actions"><button type="button" class="pd-more" data-object-menu data-current-actions aria-haspopup="menu" aria-expanded="false" aria-controls="'+Ve+'" aria-label="'+it+'" title="'+pe+'操作"><span class="pd-more-face">'+Ee("more-horizontal",16)+'</span></button><span role="menu" popover="manual" tabindex="-1" class="pd-menu" id="'+Ve+'" aria-label="'+it+'"><button type="button" role="menuitem" tabindex="-1" data-current-read>'+Ee("eye",16)+"查看"+pe+"资料</button>"+(L?'<button type="button" role="menuitem" tabindex="-1" data-current-edit>'+Ee("pencil-line",16)+"编辑"+pe+"</button>":"")+(Pe?'<hr role="separator">'+Pe:"")+"</span></span>"}function mi(I){if(v.projects.length===0)return"";if(m==="project_config"){if(H!=="overview")return'<div class="catalog-actions">'+hl(!0,I&&c.updateBuilding&&i.scope.allowedBuildingIds.includes(vt))+"</div>";if(V.level!=="all-projects"){const pe=hs(nt),X=(I&&c.createBuilding?'<button type="button" role="menuitem" data-open-new-bld>'+Ee("building-2",16)+"楼宇</button>":"")+(pe?'<button type="button" role="menuitem" data-new-space>'+Ee("layers",16)+"空间</button>":"");return'<div class="catalog-actions">'+hl(!1,c.updateProject&&(I||!!i.scope.projectProfileWriteIds?.includes(nt)))+(X?'<button type="button" class="pacom-btn" data-space-create-menu aria-haspopup="menu" aria-expanded="false" aria-controls="sp-create-menu">创建'+Ee("chevron-down",14)+'</button><div class="pd-menu" tabindex="-1" role="menu" aria-label="创建" id="sp-create-menu" popover="manual">'+X+"</div>":"")+"</div>"}const L=pn(I,c.spatial,"待后端空间建档接口对接");return I?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${L}>${Ee("plus",16)}<span>创建项目</span></button>`:""}if(m.startsWith("device_")&&V.level!=="floor"){const L=m==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(m==="device_network")return"";const pe=m==="device_groups",X=Pn(la()).length?pn(I,pe?c.deviceGroups:c.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return L+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(pe?"group":"device")+'" '+X+">"+(pe?"+ 新建分组":"+ 新增设备")+"</button>"}if(m==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${pn(I,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(m==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!I||ce.length===0?`disabled title="${I?q[at]?.state!=="loaded"?o(q[at]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${pn(I,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(m==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${pn(I,c.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(m==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${me.has(at)?"disabled":pn(I&&un(v,i.scope,at),c.edgeSync,"待后端边缘同步接口对接")}>${be.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(m==="connections"){const L=pn(I,c.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ba}" aria-label="更多操作" title="更多操作">${Ee("more-horizontal",16)}</button>
          ${ba?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${L}>
                     ${Ee("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${pn(I,c.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function fi(I){return{floor:I,zones:v.zones.filter(L=>L.floorId===I.id),devices:ce.filter(L=>L.floorId===I.id),canWrite:L=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(I.id)&&(!i.scope.allowedZoneIds?.length||!!(L&&i.scope.allowedZoneIds.includes(L)))}}function yl(I){yt(),ea={title:`删除功能区「${I.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:I.id,revision:I.revision??0}},J()}function $l(I){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(I)}function la(){return{session:i,hasFullSpatialInventory:D(H==="building"||H==="floor"?vt:void 0,V.level==="all-projects"?void 0:nt),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:c,tree:v,activeNav:m,projectDrill:H,activeProjectId:nt,activeBuildingId:vt,activeFloorId:at,floorDevices:m==="device_list"&&V.level!=="floor"?[...Le.values()].flat():ce,buildingDevicesByFloor:Le,floorDeviceLoadState:q,floorGateReadErrors:Ze,lightMarkers:ae,meshRoles:ge,edgeSync:be,edgeSyncByFloor:R,deviceParams:A,groups:Fe,floorDocs:ut,connections:Ke,unreadConnectionProjects:bl(),buildingDeliveries:j,deliverySnapshotMetaMap:T,floorCurrentSignatures:O,planChangeAlerts:W,floorFttRecords:ue,deferredFloorIds:_e,floorListFilter:Pa,floorListSearch:Mt,batchAreaOpen:oe,batchAreaIncludeBelow:Me,batchAreaIncludeRoof:ye,floorDetailTab:$e,editingZoneId:le,canvasBrush:x,canvasSearch:_,canvasNotice:G,deviceFilter:he,hudPoolOpen:we,drawerOpen:De,drawerTab:Ye,selectedId:We,bindingDraft:pt,bindingDraftVersion:We?ct.get(We)?.version:void 0,editingDeviceMeta:xe,placingMode:st,zoom:Qe,panX:kt,panY:jt,listSearch:$o,inventoryView:Nt,groupSearch:Va,selectedGroupId:yo,listStatusFilter:Xo,listCategoryFilter:ei,topoMode:dl,meshFindings:ti,connViewMode:Jo,connSearch:sn,connStatusFilter:wn,expandedConnId:ka,selectedTopoConnId:ka,viewScope:V,connMenuOpenId:ua,copiedEndpointId:ai,connMoreOpen:ba,acceptanceFilter:pl,progressView:wo,batchFttResult:ma,modalError:Ot,returnTrail:Gt,showNewProjectModal:Sn,registration:xn,organizationName:n,showEditProjectModal:Wn,editingProject:It.project,showNewBuildingModal:Qo,bldFormDraft:Za,editingBuildingId:Ta,showNewFloorModal:es,floorFormDraft:ni,showBatchModal:kn,batchDropActive:So,pendingBatchUploads:Ia,batchBusy:In,batchCompleted:xo,copyZoneSourceFloorId:Io,copyTargetFloorIds:Ga,showNewDevModal:ts,groupModal:Kt,connModal:jo,connFormDraft:Zn,showFreezeModal:jn,freezeNoteDraft:si,writingSnapshot:ns.has(Eo),freezeTargetFloorId:Eo,snapshotDetailModal:Bt,snapshotRejectOpen:Kn,snapshotRejectReason:Lo,planSwapReviewFloorId:os,confirmDialog:ea,lightboxPlan:Ka,sortedBuildingFloors:qa,getZoneLabel:ii}}const wl=new Map;let us;const Mc=Pp(e);function _c(I){const L=It;if(L.deletion&&(Xn(),I.querySelector("[data-retry-object-inventory]").onclick=()=>{ms()}),xn&&I.matches("[data-create-project],[data-save-project]")){Un=new AbortController;const gt=()=>L===It&&!At&&e.isConnected,lt=()=>gt()&&!L.saving&&(i.scope.canEditDeployment||!!L.project&&!!i.scope.projectProfileWriteIds?.includes(L.project.id)),$t=L.project;if(I.matches("[data-save-project]")&&(!$t||I.dataset.saveProject!==$t.id))return;Ap(I,xn,!i.scope.canEditDeployment&&$t&&i.scope.projectProfileWriteIds?.includes($t.id)?void 0:t.projectMap,$t?{kind:"edit",project:$t,save:async dt=>{if(!lt()||!t.updateProject||!i.scope.allowedProjectIds.includes($t.id))throw Error("当前账号无法修改此项目。");L.saving=!0;try{await t.updateProject($t.id,dt)}finally{L.saving=!1,gt()&&Xn()}gt()&&(yt(),Et=`已保存项目「${dt.name??$t.name}」信息。`,await ci())}}:{kind:"create",save:async dt=>{if(!lt()||!t.createProject)throw Error("当前账号无法创建项目。");L.saving=!0;let ke;try{ke=await t.createProject(dt)}finally{L.saving=!1}gt()&&(yt(),await cs(ke))}},Un.signal);return}const pe=I.matches("[data-create-bld]"),X=L.building,Pe=()=>i.scope.canEditDeployment&&(pe?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(I.dataset.createBld??""):!!t.updateBuilding&&!!X&&i.scope.allowedBuildingIds.includes(X.id));Un=new AbortController,ac(I,Un.signal),pe&&Rp(I);const Ve=I.querySelector("[data-copy-building-address]");Ve&&(Ve.onclick=()=>{!Pe()||L.saving||(I.querySelector("[name=bAddress]").value=Ve.dataset.copyBuildingAddress??"",it())});const it=()=>{const gt=I.querySelector('button[type="submit"]'),lt=Qp(I,Za?.imageUrl);Za=lt;const $t=!pe&&X?lr(lt,X):null,dt=pe?!!lt.name.trim()&&Zs(lt).ok:!!$t&&Object.keys($t).length>0,ke=I.querySelector("[data-plan-impact]"),ot=$t&&X?Wc(X,$t,v.floors,D(X.id)):"";ke&&(ke.textContent=ot,ke.hidden=!ot),gt.disabled=!Pe()||L.saving||L.readingImage||!dt||!!ot||I.matches(":invalid")};I.addEventListener("input",it),I.addEventListener("change",it),it(),L.saving&&et();function et(){I.setAttribute("aria-busy","true"),I.querySelectorAll("input,button,select,textarea").forEach(gt=>{gt.disabled=!0})}const Xe=I.querySelector("[data-object-image]");I.querySelector("[data-remove-photo]").onclick=()=>{!Pe()||L.saving||(L.imageSequence++,L.readingImage=!1,Za&&(Za.imageUrl=""),J(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},tc(I,()=>!Pe()||L.saving,async gt=>{if(!gt||!Pe()||L.saving)return;const lt=++L.imageSequence;L.readingImage=!0,Xe.value="",Xe.focus({preventScroll:!0}),Ot="",I.querySelector("[data-object-error]").textContent="",it();try{if(!["image/jpeg","image/png","image/webp"].includes(gt.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const $t=await As(gt,1200,.84);if(L!==It||lt!==L.imageSequence||!e.isConnected)return;Za&&(Za.imageUrl=$t)}catch($t){if(L!==It||lt!==L.imageSequence)return;Ot=ra($t)}finally{L===It&&lt===L.imageSequence&&e.isConnected&&(L.readingImage=!1,J())}}),I.addEventListener("submit",async gt=>{if(gt.preventDefault(),L!==It||L.saving||L.readingImage||!Pe()||(it(),I.querySelector('button[type="submit"]').disabled||!I.reportValidity()))return;const lt=Za;L.saving=!0,et();let $t,dt;try{if(lt&&pe){const ke=Zs(lt);if(!ke.ok||!lt.floorMode)throw new Error("请检查楼层范围。");const ot={projectId:I.dataset.createBld,name:lt.name.trim(),managedFloorMode:lt.floorMode,aboveFloors:ke.aboveFloors,belowFloors:ke.belowFloors,hasRoof:ke.hasRoof,areaSqm:lt.area?Number(lt.area):null,imageUrl:lt.imageUrl,usage:lt.usage.trim()||void 0,address:lt.address.trim()||void 0,description:lt.description.trim()||void 0,floors:ke.floors},He=JSON.stringify(ot);L.createRequest?.key!==He&&(L.createRequest={key:He,id:crypto.randomUUID()});const Lt=await t.createBuildingWithFloors({...ot,requestId:L.createRequest.id});if(L!==It||!e.isConnected)return;K={record:Lt.building,floors:Lt.floors.map(Ht=>Ht.id),changed:[]},Co(),vt=Lt.building.id;const Tt=Lt.floors.length===1?Lt.floors[0]:void 0;at=Tt?.id??"",H=Tt?"floor":"building",$e="zones",Pa="all",Mt="",$t={selector:"[data-project-location-current]"},dt=Tt?`已创建「${Lt.building.name}」，请上传 ${Tt.name} 底图。`:Lt.floors.length?`已创建「${Lt.building.name}」及 ${Lt.floors.length} 个楼层。`:`已创建「${Lt.building.name}」。`}else{const ke=lr(lt,X),ot=await t.updateBuilding(X.id,ke);if(L!==It||!e.isConnected)return;if(ot.projectId!==X.projectId)throw Error("楼宇保存回执与当前项目不符。");K={record:ot,floors:[],changed:Object.keys(ke)},dt=`已保存楼宇「${lt.name.trim()}」参数。`}}catch(ke){L===It&&e.isConnected&&(L.saving=!1,Ot=ra(ke),J());return}L!==It||!e.isConnected||(L.saving=!1,yt(),Et=dt,$t&&(Pt=$t),await ci())})}function J(){if(Bs(e,J)||Y&&fe.deferWhileComposing(J)||At||It.saving&&xn&&e.querySelector("form.reg-form"))return;qe?.(),qe=void 0,F?.(),F=void 0,Z?.(),Z=void 0,as?.(),Un?.abort();const I=Mc();us?.(),m!==Te&&m.startsWith("device_")&&(Ce=!0),Te=m,m!=="project_config"&&(k=y=""),C||is(),u.close();const L=la(),{canEdit:pe}=L,X=i.scope.activeOverrides.find(Ht=>Ht.module==="deployment"&&Ht.status==="active"),Pe=X?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${X.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(X.approvedBy)} ｜ 到期自动收回：${o(X.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(X.reason)}</span>
          </div>
        </div>`:"",Ve=eo[m],it=!!v.projects.length&&V.level!=="floor"&&["device_marking","device_groups","device_network"].includes(m),et=m==="device_marking"&&!it,Xe=v.projects.length?kl():"";!C&&m==="project_config"&&H!=="overview"&&!v.buildings.some(Ht=>Ht.id===vt&&Ht.projectId===nt)&&(H="overview");const gt=m==="project_config"&&!!Xe,lt=gt?`<div class="catalog-toolbar">${Xe}${H==="overview"?Hd(Ie.get(oa(V))?.mode??"cards"):""}${mi(pe)}</div>`:Xe,$t=Se?.nav===m&&Se.key===oa(V),dt=Cn?.request,ke=dt&&qn(dt)?Cn:void 0,ot=ke?.request.kind==="connection_probe"?[ke.request.objectId]:ke?.request.deviceIds??[],He=ke?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${ke.receipt.results.length} / ${ot.length}）</summary>
      ${ot.map(Ht=>{const Zt=ke.receipt.results.find(Ba=>Ba.targetId===Ht),ga=ce.find(Ba=>Ba.id===Ht)?.name??Ke.find(Ba=>Ba.id===Ht)?.name??Ht;return`<p>${o(ga)} · ${Zt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Zt.status]:"待回读"} ${Zt?`<time>${o(Zt.recordedAt)}</time> ${o(Zt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",Lt=(ia?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(ia)}</span>
           ${ln?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${ln.nav}">${o(ln.label)}</button>`:""}
         </div>`:"")+He,Tt=Vn?{dialogs:Mp(L,Vn),evidenceDock:""}:zp(L);if(Na(e,"deployment",{scrollContext:[m,V,H,nt,vt,at,Nt,Jo,wo],menu:Ac(),status:!pe&&!i.scope.projectProfileWriteIds?.includes(nt)?'<span class="pacom-badge pacom-badge--warning">只读</span>':X?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Tt.evidenceDock,dialogs:Tt.dialogs,body:`
          ${m==="project_config"&&C?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">${C==="reading"?"已保存，正在读取最新资料…":"已保存，未能读取最新资料。"}</p>
                ${C==="retry"?'<button type="button" class="pacom-btn" data-reload-saved-profile>重新读取</button>':""}</div></section>`:te?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(te.name)}」，${o(Oe)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${de?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${de?"disabled":""}>返回可访问项目</button></div></section>`:En?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${En.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:$t?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${m==="project_config"?" dep-project-title":""}">${Ve.title}</h2>
                  ${Xe}<p role="status">正在读取所选范围…</p></div></section>`:et?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Ve.title}</h2>
                        ${Gt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ee("arrow-left",14)}<span>返回${o(Gt.label)}</span></button>`:""}
                      </div>
                      ${m==="project_config"&&!v.projects.length?"":`<p class="pacom-unified-subtitle">${Ve.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${mi(pe)}
                    </div>
                  </div>
                  ${Xe}
                  ${Pe}
                  ${Lt}
                  ${Kp(L)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${m==="project_config"?" dep-project-title":""}" ${m==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Ve.title}</h2>
                              ${Gt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ee("arrow-left",14)}<span>返回${o(Gt.label)}</span></button>`:""}
                            </div>
                            ${m==="project_config"&&!v.projects.length?"":`<p class="pacom-unified-subtitle">${Ve.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${gt?"":mi(pe)}
                          </div>
                        </div>
                  ${lt}
                  ${Pe}
                  ${Et?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Et)}</span></div>`:""}
                  ${Lt}
                  ${it?_p(L,ee):m==="project_config"?Qd(L,(Ht,Zt)=>w.render(Ht,$l(Ht.id),Zt),Ht=>p.render(fi(Ht)),Ie.get(oa(V))?.mode):m==="device_list"?Yp(L):m==="device_groups"?Xp(L):m==="device_network"?Jp(L):m==="connections"?Fp(L):Dp(L)}
                </div>
              </div>`}
      `}),H==="building"&&e.querySelector(".catalog-toolbar .pacom-path-trigger")?.setAttribute("data-project-location-current",""),Dc(),I(),Pt&&!C&&!$t&&!k){const{selector:Ht,scrollTop:Zt}=Pt;Pt=void 0;const ga=e.querySelector("#deployment-content");ga&&Zt!==void 0&&(ga.scrollTop=Zt),([...e.querySelectorAll(Ht)].find(ys=>ys.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Zt!==void 0})}k&&!C&&!ml()&&jl()}function gi(I,L){const pe=I==="project"?!!t.deleteProject:!!t.deleteBuilding;It.deletion=zl(I,L,je,i.scope,pe,Le,q)}function Xn(){const I=e.querySelector(".dep-object-danger"),L=It.deleteIssue??It.deletion?.status();if(!I||!L)return;const pe=I.querySelector("[data-delete-reason]"),X=I.querySelector("[data-retry-object-inventory]"),Pe=I.querySelector("[data-delete-proj], [data-delete-building]");X===document.activeElement&&L.state!=="retry"&&pe.focus({preventScroll:!0}),X.hidden=L.state!=="retry",X.disabled=It.saving,Pe.disabled=It.saving||L.state!=="ready",pe.textContent=L.reason||It.deletion.impact}async function ms(){const I=It;if(!I.deletion||I.saving||I.deleteIssue&&I.deleteIssue.state!=="retry")return;const L=()=>It===I&&e.isConnected;if(I.deleteIssue){const{kind:X,id:Pe}=I.deletion;I.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Xn();try{const[Ve,it]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!L())return;if(!Ve)throw new Error("无权继续删除，请重新登录。");I.deletion=zl(X,Pe,it,Ve.scope,!0,new Map,{}),I.deleteIssue=void 0}catch(Ve){L()&&Sl(I,Ve);return}}const pe=I.deletion.readMissing(X=>t.getFloorDevices(X),L);Xn(),await pe,L()&&Xn()}function Sl(I,L){const{status:pe,detail:X}=La(L);I.deleteIssue={state:pe==="forbidden"?"blocked":"retry",reason:X||"删除未获确认，请重新核查。"},Xn()}function fs(I,L){const pe=It.deletion;if(!i.scope.canEditDeployment||!pe||pe.id!==L||pe.kind!==I)return"无法核实该对象的删除权限。";const X=It.deleteIssue??pe.status();return X.state==="ready"?"":X.reason}async function Fc(I){if(It.saving)return;const L=It,pe=I.kind==="delete_project"||I.kind==="delete_building";if(pe){L.saving=!0;const X=e.querySelector("[data-confirm-dialog-ok]");X&&(X.disabled=!0)}try{if(I.kind==="delete_project"){const X=v.projects.find(et=>et.id===I.projectId);if(!X||!t.deleteProject)throw new Error("当前对象不可删除。");const Pe=fs("project",X.id);if(Pe)throw new Error(Pe);const Ve=!!L.catalogOrigin,it=Ve?ji(la()).findIndex(et=>et.project.id===X.id):v.projects.indexOf(X);if(await t.deleteProject(X.id),L!==It||!e.isConnected)return;L.saving=!1,k=y=S="",yt(),H="overview",Et=`已删除项目「${X?.name??I.projectId}」。`,await di({kind:"project",index:it,fromCatalog:Ve})}else if(I.kind==="delete_building"){const X=v.buildings.find(it=>it.id===I.buildingId);if(!X||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Pe=fs("building",X.id);if(Pe)throw new Error(Pe);const Ve=v.buildings.filter(it=>it.projectId===X.projectId).indexOf(X);if(await t.deleteBuilding(X.id),L!==It||!e.isConnected)return;L.saving=!1,k=y=S="",yt(),H="overview",Et=`已删除楼宇「${X?.name??I.buildingId}」。`,await di({kind:"building",index:Ve})}else if(I.kind==="delete_floor"){const X=v.floors.find(Xe=>Xe.id===I.floorId),Pe=t.deleteFloor?.bind(t),Ve=Ms(I.floorId,v,i.scope,!!Pe,Le.get(I.floorId),q[I.floorId]);if(Ve||!Pe)throw new Error(Ve||"无法删除楼层。");const it=await t.getFloorDevices(I.floorId),et=Ms(I.floorId,v,i.scope,!0,it,{state:"loaded"});if(et)throw new Error(et);if(At||at!==I.floorId)return;await Pe(I.floorId),yt(),H="building",Et=`已删除楼层「${X?.name??I.floorId}」。`,await Yt()}else if(I.kind==="clear_floor_plan"){const X=v.floors.find(Pe=>Pe.id===I.floorId);X&&await t.upsertFloor?.({id:X.id,buildingId:X.buildingId,kind:X.kind,level:X.level,name:X.name,areaSqm:X.areaSqm,expectedPlanVersion:X.plan?.planVersion??0,planImageUrl:null}),yt(),Et=`已清空「${X?.name??""}」平面底图。`,await Yt()}else if(I.kind==="delete_zone"){const X=v.zones.find(Pe=>Pe.id===I.zoneId);await t.deleteZone?.(I.zoneId,I.revision),X&&p.removed(X.floorId,X.id),le===I.zoneId&&(le=null),Pt={selector:"[data-zone-choice]"},yt(),Et=`已删除功能区「${X?.name??""}」。`,await Yt()}else if(I.kind==="delete_doc"){const X=ut.find(Pe=>Pe.id===I.docId);await t.deleteFloorDoc?.(I.docId),yt(),Et=`已移除工程资料「${X?.name??""}」。`,await Ft(),J()}else if(I.kind==="delete_device"){const X=ce.find(Pe=>Pe.id===I.deviceId);await t.deleteDeploymentDevice?.(I.deviceId),We===I.deviceId&&(We=null,De=!1,xe=!1,pt=null),yt(),Et=`已删除设备「${X?.name??""}」（关联分组与灯点已同步清理）。`,await Ya(),await Ft(),J()}else if(I.kind==="delete_group"){const X=Fe.find(Pe=>Pe.id===I.groupId);await t.deleteDeviceGroup?.(I.groupId),yt(),Et=`已删除设备分组「${X?.name??""}」。`,await Ft(),J()}else if(I.kind==="delete_connection"){const X=Ke.find(Pe=>Pe.id===I.connectionId);await t.deleteConnection?.(I.connectionId),yt(),Et=`已删除接入通道「${X?.name??""}」。`,await Ln(),J()}else I.kind==="restart_edge"&&(await t.restartEdgeService?.(I.projectId),yt(),Et="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",J())}catch(X){if(pe&&L===It&&e.isConnected){L.saving=!1,ea=null,Sl(L,X),J(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(pe)return;yt(),qt(X),J()}}let vi="binding";function xl(){if(De=!1,st=!1,xe=!1,J(),!We)return;const I=CSS.escape(We);(m==="device_list"?e.querySelector(vi==="binding"?`[data-view-binding="${I}"]`:`[data-object-actions="dep-device-${I}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${I}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function kl(){return fe.render({tree:v,session:i,scope:V,maxGranularity:eo[m].granularity,isOpen:Y,placement:"content",includeProjectSpaces:m==="project_config"})}function Il(I){fe.bind(I,{onToggle:()=>{const L=e.querySelector('[data-role="global-space-wrap"]');if(!L)return;Y=!Y;const pe=document.createRange().createContextualFragment(kl()),X=pe.firstElementChild;L.replaceWith(pe),Il(X),X.querySelector(Y?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{Y=!1},onPick:gs,onProjectSpace:async(L,pe)=>{const X=v.projectSpaces?.find(Pe=>Pe.id===L);X&&((nt!==X.projectId||V.level==="all-projects"||H!=="overview"&&!X.relatedBuildingIds.includes(vt))&&await gs(ya({level:"project",projectId:X.projectId})),!At&&m==="project_config"&&nt===X.projectId&&An(L,pe??"",".pacom-path-trigger",!!pe||X.kind==="outdoor"))}})}async function gs(I){Bt&&yt(),k=y="";const L=rn(v,I,nt);if(m==="project_config"&&oa(V)===oa(L))return;Et="",ia="",m==="project_config"&&(Co(),(L.level!=="floor"||L.floorId!==at)&&(le=null),(L.level!=="building"&&L.level!=="floor"||L.buildingId!==vt)&&(Pa="all",Mt="")),(m==="connections"||m==="acceptance"||L.level==="project"||L.level==="all-projects")&&(Dt=L),m==="connections"&&(wn="all",sn="",ka=null,ua=null),m==="project_config"&&L.level==="all-projects"&&nt&&(Pt={selector:vs(nt),scrollTop:xa.get("all")}),V=L,nt=L.level==="all-projects"?"":L.projectId,L.level==="floor"?Aa(L.floorId):(vt=L.level==="building"?L.buildingId:"",at="",We=null,De=!1,st=!1),m==="project_config"&&(H=L.level==="floor"||L.level==="building"?L.level:"overview",$e="zones"),Gt=null;const pe=Se={nav:m,key:oa(L)};J();try{await Promise.all([Ya(),Ln(),Ft()])}catch(Pe){!At&&Se===pe&&m===pe.nav&&oa(V)===pe.key&&qt(Pe)}if(Se!==pe||(Se=void 0,At||m!==pe.nav||oa(V)!==pe.key))return;const X=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);J(),X&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function vs(I){const L=CSS.escape(I);return`#catalog-panel [data-drill-building="${L}"], #catalog-panel [data-open-project="${L}"]:not([role]), #catalog-panel [data-pin="${L}"]`}function bs(I,L){const pe=v.projects.find(X=>X.id===I);!pe||!t.updateProject||!c.updateProject||!i.scope.allowedProjectIds.includes(I)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(I)||(yt(),It.project=pe,It.catalogOrigin=L,xn=Ci(pe),Wn=!0,i.scope.canEditDeployment&&gi("project",I),J(),It.deletion&&ms())}function bi(I,L){const pe=v.buildings.find(X=>X.id===I&&X.projectId===nt);!pe||!i.scope.canEditDeployment||!i.scope.allowedBuildingIds.includes(I)||!c.updateBuilding||(yt(),Ta=I,It.building=pe,It.catalogOrigin=L,gi("building",I),J(),ms())}function An(I,L,pe,X=!1){const Pe=location.hash,Ve=!!k;if(!Ve){Co();const it=e.querySelector("#deployment-content")?.scrollTop;history.replaceState({...history.state,catalogReturn:{path:Pe,origin:pe,scrollTop:it}},"")}E=X,k=I,y=L,g=pe,jl(),is(Ve),k&&!Ve&&location.hash!==Pe&&history.replaceState({...history.state,catalogProfileParent:Pe},"")}function jl(){z?.(),z=void 0;const I=k.startsWith("building:")?v.buildings.find(dt=>dt.id===k.slice(9)):void 0,L=k.startsWith("project:")?k.slice(8):I?.projectId??nt,pe=v.projects.find(dt=>dt.id===L);let X,Pe="";if(pe&&(V.level==="all-projects"||pe.id===nt)&&m==="project_config")if(k==="project:"+pe.id)Pe=Kd(pe,!!t.projectMap,c.updateProject&&(i.scope.canEditDeployment||!!i.scope.projectProfileWriteIds?.includes(pe.id)),i.orgName);else if(k.startsWith("building:")){const dt=Bl(la(),pe).find(ke=>k==="building:"+ke.building.id);dt&&(Pe=Yd(dt.building,pe,dt.floors,dt.partial,dt.editable))}else{const dt=v.projectSpaces?.find(ke=>ke.id===k&&ke.projectId===pe.id&&(!vt||H==="overview"||ke.relatedBuildingIds.includes(vt)));dt&&(!y||dt.floors.some(ke=>ke.id===y))&&(X=dt,Pe=Jd(dt,pe,y,v.buildings.filter(ke=>ke.projectId===pe.id),hi(pe.id,dt.id,y),!D(void 0,pe.id))+cp(dt,y,hi(pe.id,dt.id,y)))}if(Z?.(),Z=void 0,U?.remove(),U=void 0,!Pe){k=y="";return}const Ve=document.createElement("dialog");U=Ve,Ve.className="pd-profile",X&&Ve.classList.add("sp-has-sheet"),Ve.innerHTML=Pe;const it=Ve.querySelector("h2");it.id="catalog-profile-title",Ve.setAttribute("aria-labelledby",it.id);let et=!1;const Xe=(dt=!0)=>{if(et)return;const ke=history.state?.catalogProfileParent;if(dt&&typeof ke=="string"&&ke!==location.hash){et=!0,history.back();return}Z?.(),Z=void 0,z?.(),z=void 0,k=y="",Ve.close(),Ve.remove(),U=void 0;const ot=new URL(window.location.href),He=new URLSearchParams(ot.hash.split("?")[1]);He.delete("space"),He.delete("spaceFloor"),He.delete("drawing"),ot.hash="deployment?"+He,history.replaceState(history.state,"",ot),ss=ot.hash,([...e.querySelectorAll(g)].find(Lt=>Lt.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};if(E&&X&&(y||X.kind==="outdoor")){const dt=Wo(X,y||void 0),ke=dt.draft??dt.current;if(ke){e.append(Ve),Jr(Ve,ke,()=>Xe(),()=>An(k,y,g));return}E=!1}Ve.addEventListener("cancel",dt=>{dt.preventDefault(),Xe()}),Ve.querySelector(".pd-close").onclick=()=>Xe();const gt=Ve.querySelector("[data-open-edit-proj]");gt&&pe&&(gt.onclick=()=>{S=k,Ve.close(),bs(pe.id)});const lt=Ve.querySelector("[data-profile-edit-building]");if(lt&&(lt.onclick=()=>{S=k,Ve.close(),bi(k.slice(9),g||"[data-current-actions]")}),Ve.addEventListener("click",dt=>{const ke=dt.target.closest("[data-show-space]");if(ke&&An(ke.dataset.showSpace,ke.dataset.spaceFloor??"",g,ke.hasAttribute("data-open-drawing")),dt.target===Ve){const ot=Ve.getBoundingClientRect();(dt.clientX<ot.left||dt.clientX>ot.right||dt.clientY<ot.top||dt.clientY>ot.bottom)&&Xe()}}),e.append(Ve),Ve.showModal(),X||(S===k?(gt??lt??Ve.querySelector(".pd-close"))?.focus({preventScroll:!0}):Ve.querySelector(".pd-close")?.focus({preventScroll:!0}),S=""),X&&pe){const dt=X;z=up(Ve,dt,y,pe,t.projectMap,async ke=>{if(!hi(pe.id,dt.id,y)||!t.changeProjectSpace)throw Error("当前空间不可编辑。");const ot=await t.changeProjectSpace(pe.id,dt.id,dt.revision??0,ke);if(!(At||nt!==pe.id||!Ve.isConnected)){$={id:dt.id,revision:ot,projectId:pe.id};try{await yi(pe.id)}catch{if(At||!Ve.isConnected)return;C="retry",J(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}},v.buildings.filter(ke=>ke.projectId===pe.id),ke=>t.getFloorDevices(ke))}const $t=Ve.querySelector("[data-recorded-map]");if(!X){const dt=Xd(Ve),ke=$t&&pe&&t.projectMap?ip($t,pe,t.projectMap):void 0;Z=()=>{ke?.(),dt()}}}function El(I){const L=I.target?.closest("[data-show-space]");if(!L||L.closest("dialog")||m!=="project_config")return;const pe=L.dataset.showSpace,X=L.dataset.spaceFloor??"",Pe='[data-show-space="'+CSS.escape(pe)+'"]';let Ve=Pe+(X?'[data-space-floor="'+CSS.escape(X)+'"]':"");if(L.closest(".map-spaces"))Ve=".map-spaces "+Pe;else if(L.closest(".sp-map-plane"))Ve=".map-drawing-trigger";else if(L.closest(".pd-card,.pd-table")){const it=["space-details-button","pd-title-link","pd-row-name","pd-image-link","space-thumb-button"].find(et=>L.classList.contains(et));it&&(Ve=Pe+"."+it)}An(pe,X,Ve,L.hasAttribute("data-open-drawing"))}e.addEventListener("click",El);function hs(I){return!!(t.createProjectSpace&&t.changeProjectSpace&&i.scope.allowedProjectIds.includes(I)&&(i.scope.projectSpaceWriteIds?.includes(I)??i.scope.canEditDeployment))}function hi(I,L,pe){const X=i.scope,Pe=X.editableProjectSpaceIds?.includes(L)??(X.canEditDeployment&&!!X.allowedProjectSpaceIds?.includes(L)),Ve=!pe||(X.editableProjectSpaceFloorIds?.includes(pe)??X.allowedFloorIds.includes(pe));return hs(I)&&Pe&&Ve}async function yi(I,L){const pe=await t.getSession();if(!pe||pe.userId!==i.userId||pe.orgId!==i.orgId)throw Error("当前身份已变更，请重新登录。");const X=await t.getSpatialTree();if(At||nt!==I)return;const Pe=Oa(X,pe.scope);if($?.projectId===I){const it=Pe.projectSpaces?.find(et=>et.id===$.id);if(it&&(it.revision??0)<$.revision)throw Error("空间目录尚未返回已保存的版本。");$=void 0,C=void 0}if(L&&!Pe.projectSpaces?.some(it=>it.id===L&&it.projectId===I))throw Error("授权清单尚未返回该空间，请重新读取。");const Ve=k&&v.projectSpaces?.some(it=>it.id===k)&&!Pe.projectSpaces?.some(it=>it.id===k&&(!y||it.floors.some(et=>et.id===y))&&(H==="overview"||it.relatedBuildingIds.includes(vt)));if(i=pe,je=X,v=Pe,s?.(pe),Ve){if(history.state?.catalogProfileParent){history.back();return}k=y="",Pt={selector:".pacom-path-trigger"},is(!0)}J()}function Dc(){const I=e.querySelector("[data-reload-saved-profile]");I&&(I.onclick=()=>void ci());const L=e.querySelector(".catalog-actions");if(L){const d=Qr(L);F=d.dispose;const b=L.querySelector("[data-current-read]"),M=L.querySelector("[data-current-edit]"),B=H!=="overview",Ae=L.querySelector("[data-current-actions]")?"[data-current-actions]":"[data-current-direct]";b&&(b.onclick=()=>{d.close(),An(B?"building:"+vt:"project:"+nt,"",Ae)}),M&&(M.onclick=()=>{d.close(),B?bi(vt,Ae):bs(nt,Ae)});const Be=L.querySelector("[data-new-space]");Be&&(Be.onclick=()=>{const Je=v.projects.find(Ct=>Ct.id===nt);if(!Je||!hs(Je.id))return;d.close();const St=L.querySelector("[data-space-create-menu]");rp(e,Je,v.buildings.filter(Ct=>Ct.projectId===Je.id),Ct=>{if(At||nt!==Je.id||!hs(Je.id))throw Error("当前项目不可创建空间。");return t.createProjectSpace(Je.id,Ct)},async Ct=>{await yi(Je.id,Ct),!At&&nt===Je.id&&v.projectSpaces?.some(Wt=>Wt.id===Ct)&&An(Ct,"",'[data-show-space="'+CSS.escape(Ct)+'"]')},St)})}const pe=e.querySelector("[data-object-directory]");if(pe){const d=oa(V),b=Ie.get(d)??{mode:"cards",sort:"default"};Ie.set(d,b);const M=la(),B=V.level==="all-projects"?void 0:v.projects.find(Je=>Je.id===nt),Ae=B?Bl(M,B):ji(M);Re&&ve?.path===window.location.hash&&typeof ve.origin=="string"&&!k&&(Pt={selector:ve.origin,scrollTop:ve.scrollTop??b.scrollTop}),Re&&b.selectedId&&!Pt&&(Pt={selector:vs(b.selectedId),scrollTop:b.scrollTop});const Be=b.mode==="map"?Pt?.selector:void 0;qe=wp(e,pe,Ae,b,t.projectMap,{remember:is,open:Je=>{B&&v.buildings.some(St=>St.id===Je&&St.projectId===B.id)?(Pt={selector:"[data-project-location-current]"},gs(ya({level:"building",projectId:B.id,buildingId:Je}))):!B&&v.projects.some(St=>St.id===Je)&&gs(ya({level:"project",projectId:Je}))},inspect:(Je,St)=>An((B?"building:":"project:")+Je,"",St),edit:B?bi:bs,spaces:B?(v.projectSpaces??[]).filter(Je=>Je.projectId===B.id):void 0,partial:!M.hasFullSpatialInventory,empty:B?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${Ee("building-2",20)}</span><h3>${M.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${L?.querySelector("[data-space-create-menu]")?"在上方「创建」菜单中选择要添加的对象。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusTarget:Be&&(Be.startsWith(".map-spaces ")||Be.includes("[data-pin="))?{selector:Be,markerId:Be.includes("[data-pin=")?b.selectedId:void 0}:void 0}),Re=!1}const X=e.querySelector("[data-return-whole]");X&&(X.onclick=()=>gt("building",!0));const Pe=e.querySelector(".dep-building-photo");Pe&&(Pe.open=Wa===vt,Pe.ontoggle=()=>{Pe.isConnected&&(Wa=Pe.open?vt:void 0)}),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{te&&cs(te)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{te&&cs(te,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",d=>{En&&(d.currentTarget.disabled=!0,di(En))}),e.querySelectorAll(".dep-action-popover").forEach(d=>{d.addEventListener("toggle",()=>{if(!d.matches(":popover-open"))return;const b=e.querySelector(`[popovertarget="${CSS.escape(d.id)}"]`);if(b){if(!CSS.supports("position-area","bottom span-left")){const M=b.getBoundingClientRect();d.style.left=Math.max(8,Math.min(M.right-d.offsetWidth,innerWidth-d.offsetWidth-8))+"px",d.style.top=(M.bottom+d.offsetHeight+8<innerHeight?M.bottom+4:Math.max(8,M.top-d.offsetHeight-4))+"px"}d.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const Ve=vt,it=wl.get(Ve)??{floorZoom:1,detail:!0};if(wl.set(Ve,it),us=Fd(e,it),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Cn){const d=Cn.request;Yn(d.kind,d.objectId,d.deviceIds,d.floorId,!0)}}),m==="project_config"&&H==="floor"){const d=v.floors.find(b=>b.id===at&&b.buildingId===vt);d&&w.bind(e,d,$l(d.id),async b=>{if(!t.saveFloorManagementBoundary||b.floorId!==at||m!=="project_config")throw new Error("请返回原楼层后再保存局部部署边界。");const M=await t.saveFloorManagementBoundary(b);return v={...v,floors:v.floors.map(B=>B.id===M.id?M:B)},m==="project_config"&&H==="floor"&&at===M.id&&J(),M}),d&&p.bind(e,fi(d),{save:b=>{if(!t.upsertZone||m!=="project_config"||H!=="floor"||at!==b.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(b)},saved:b=>{v={...v,zones:v.zones.some(M=>M.id===b.id)?v.zones.map(M=>M.id===b.id?b:M):[...v.zones,b]},m==="project_config"&&H==="floor"&&at===b.floorId&&(Jt(`已保存「${b.name}」的功能区轮廓。`),J(),e.querySelector("[data-zone-choice]")?.focus())},remove:yl,reload:Yt})}Il(e);const et=e.querySelector("[data-device-disclosure]");function Xe(d){Ce=d,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(m.startsWith("device_")&&!d));const b=e.querySelector("#dep-device-children");b&&(b.hidden=!d),et?.setAttribute("aria-expanded",String(d)),et?.setAttribute("aria-label",d?"收起设备部署子菜单":"展开设备部署子菜单")}et?.addEventListener("click",()=>Xe(!Ce)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Xe(!0);const d=m.startsWith("device_")?m:"device_marking",b=e.querySelector(`.pacom-unified-rail [data-dep-nav="${d}"]`);d===m?b?.focus():b?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",d=>{yt(),Vn=d.currentTarget.dataset.pickTarget==="group"?"group":"device",J()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async d=>{d.preventDefault();const b=Vn,M=String(new FormData(d.currentTarget).get("target")??"");if(!b||!i.scope.canEditDeployment||!Pn(la()).some(Ae=>Ae.id===M))return;const B=V;yt(),Aa(M),Gt={nav:m,label:eo[m].title,scope:B,floorId:M},await Ft(),J(),e.querySelector(b==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(d=>{d.onclick=async()=>{const b=d.dataset.deployFloor,M=V;v.floors.some(B=>B.id===b)&&(Aa(b),Gt={nav:m,label:"楼层列表",scope:M,floorId:b},await Ft(),J(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(d=>{d.addEventListener("click",async()=>{const b=d.dataset.depNav??"project_config",M=!!d.closest(".pacom-unified-rail"),B=b==="connections"&&M;if(!(m===b&&M&&!B)){if(B&&(Dt=V,wn=io(Ke,V,i.scope).some(Os)?"attention":"all",sn="",ka=null),b.startsWith("device_")&&(Ce=!0),Co(),Bt&&yt(),m=b,De=!1,st=!1,ba=!1,ua=null,Gt=null,Et="",G="",ia="",ln=null,b==="project_config"){fl(on),await Yt();return}if((b==="acceptance"||b==="connections")&&(V.level==="all-projects"?Dt=V:(Dt.level==="all-projects"||Dt.projectId!==nt)&&(Dt=rn(v,void 0,nt)),V=Dt),V.level==="floor"?Aa(V.floorId):(at="",vt=V.level==="building"?V.buildingId:"",We=null),li(),await Promise.all([Ya(),Ln()]),await Ft(),J(),M){const Ae=B&&wn==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${b}"]`;e.querySelector(Ae)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Gt)return;const{nav:d,projectOrigin:b,scope:M,deviceId:B,floorId:Ae}=Gt;if(M&&(V=rn(v,M,nt),(d==="connections"||d==="acceptance")&&(Dt=V),at=V.level==="floor"?V.floorId:"",vt=V.level==="floor"||V.level==="building"?V.buildingId:"",V.level!=="all-projects"&&(nt=V.projectId),De=!1,We=null),Gt=null,m=d,Et="",G="",ia="",d==="project_config"){fl(b),await Yt();return}await Ya(),d==="connections"&&await Ln(),await Ft(),J(),Ae&&e.querySelector(`[data-deploy-floor="${CSS.escape(Ae)}"], [data-matrix-floor="${CSS.escape(Ae)}"]`)?.focus(),B&&e.querySelector(`[data-open-scoped-device="${CSS.escape(B)}"], [data-topo-jump="${CSS.escape(B)}"], [data-matrix-device="${CSS.escape(B)}"]`)?.focus(),We&&e.querySelector(`[data-topo-jump="${CSS.escape(We)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{G="",J()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{oe=!oe,J()}),e.querySelectorAll("[data-batch-area-opt]").forEach(d=>{d.addEventListener("change",()=>{d.dataset.batchAreaOpt==="below"&&(Me=d.checked),d.dataset.batchAreaOpt==="roof"&&(ye=d.checked),J()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{oe=!1,J()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async d=>{d.preventDefault();const b=d.currentTarget,M=b.dataset.applyBatchArea,B=Number(new FormData(b).get("batchStdArea")??0);if(!Number.isFinite(B)||B<=0)return;const Ae=qa(M).filter(Be=>Be.areaSqm?!1:Be.kind==="above"?!0:Be.kind==="below"?Me:Be.kind==="roof"?ye:!1);if(Ae.length===0){qt("当前勾选范围内没有空缺面积的楼层。"),J();return}try{for(const Be of Ae)await t.upsertFloor?.({id:Be.id,buildingId:Be.buildingId,kind:Be.kind,level:Be.level,name:Be.name,areaSqm:B});oe=!1,Jt(`已为 ${Ae.length} 个楼层（${Ae.map(Be=>Be.name).slice(0,4).join("、")}${Ae.length>4?" 等":""}）批量填入面积 ${B} m²。`),await Yt()}catch(Be){qt(Be),J()}});function gt(d,b=!1){b?(Wa=vt,Pt={selector:".dep-building-photo summary",scrollTop:0}):(Wa=void 0,Pt=d==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(at)}"]`,scrollTop:xa.get(vt)}:{selector:vs(vt),scrollTop:xa.get(nt)}),H=d,li(),le=null,Et="",ia="",ln=null,J()}e.querySelectorAll("[data-proj-drill]").forEach(d=>{d.onclick=()=>gt(d.dataset.projDrill??"overview")});const lt=async d=>{v.floors.some(b=>b.id===d&&b.buildingId===vt)&&(Co(),Aa(d),H="floor",Pt={selector:"[data-rail-pick][aria-pressed=true]"},await Ft(),J())};e.querySelectorAll("[data-drill-floor]").forEach(d=>{d.addEventListener("click",b=>{if(b.target?.closest("button, label, input, [data-stop-row]"))return;const M=d.dataset.drillFloor;M&&lt(M)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(d=>{d.addEventListener("click",b=>{b.stopPropagation();const M=d.dataset.drillFloorBtn;M&&lt(M).then(()=>{d.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(d=>{d.addEventListener("click",()=>{Pa=d.dataset.floorListFilter??"all",J()})}),en(e.querySelector("[data-floor-list-search]"),d=>{Mt=d.currentTarget.value,J();const b=e.querySelector("[data-floor-list-search]");b&&(b.focus(),b.setSelectionRange(Mt.length,Mt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(d=>{d.addEventListener("click",()=>{$e=d.dataset.floorDetailTab??"zones",J()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(d=>{d.addEventListener("click",async b=>{b.stopPropagation();const M=d.dataset.jumpFloorMarking,B=v.floors.find(Ae=>Ae.id===M&&Ae.buildingId===vt);B&&(Gt={nav:"project_config",label:`${B.name} 配置`,projectOrigin:{level:"floor",projectId:nt,buildingId:vt,floorId:B.id}},Aa(B.id),m="device_marking",await Ft(),J())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async d=>{const b=d.currentTarget.dataset.jumpFloorConfig;b&&Aa(b),m="project_config",H=b?"floor":"overview",Gt=null,await Ft(),J()}),e.querySelectorAll("dialog").forEach(d=>{d.addEventListener("cancel",b=>{b.target===d&&(b.preventDefault(),!It.saving&&(Ka?Ka=null:ls(),J()))})}),e.querySelectorAll("[data-close-modals]").forEach(d=>{d.addEventListener("click",()=>{It.saving||(ls(),J())})}),e.querySelectorAll("[data-modal-scrim]").forEach(d=>{d.addEventListener("click",b=>{b.target===d&&!It.saving&&(ls(),J())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{ea&&Fc(ea.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(d=>{d.addEventListener("click",()=>{yt(),Sn=!0,xn=Ci(),d.focus({preventScroll:!0}),J()})});const $t=nt;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{nt===$t&&bs($t)}),e.querySelectorAll("[data-open-new-bld]").forEach(d=>{d.addEventListener("click",()=>{nt!==$t||!i.scope.canEditDeployment||!c.createBuilding||!v.projects.some(b=>b.id===$t)||(yt(),Qo=!0,J())})}),e.querySelectorAll("[data-edit-building]").forEach(d=>{d.addEventListener("click",b=>{b.stopPropagation(),yt(),Ta=d.dataset.editBuilding??null,It.building=v.buildings.find(M=>M.id===Ta),Ta&&gi("building",Ta),d.focus({preventScroll:!0}),J(),ms()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{yt(),es=!0,J()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{yt(),kn=!0,J()}),e.querySelectorAll("[data-open-new-dev]").forEach(d=>{d.addEventListener("click",()=>{yt(),ts=!0,J()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{yt(),Kt={mode:"create",track:"mesh_auto",draftName:"",draftType:Wi.mesh_auto[0],draftMemberIds:[]},J()}),e.querySelectorAll("[data-edit-group]").forEach(d=>{d.addEventListener("click",()=>{const b=Fe.find(M=>M.id===d.dataset.editGroup);b&&(yt(),Kt={mode:"edit",groupId:b.id,track:b.track,draftName:b.name,draftType:b.groupType,draftMemberIds:[...b.deviceIds]},J())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",d=>{Kt&&(Kt.draftName=d.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",d=>{Kt&&(Kt.draftType=d.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(d=>{d.addEventListener("change",()=>{if(!Kt)return;const b=new Set(Kt.draftMemberIds);d.checked?b.add(d.value):b.delete(d.value),Kt.draftMemberIds=Array.from(b),Ot="",J()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",d=>{if(!Kt)return;const b=d.currentTarget.value??"mesh_auto",M=Wi[b],B=M.includes(Kt.draftType)?Kt.draftType:M[0],Ae=new Set((b==="mesh_auto"?ce.filter(yn):ce).map(Be=>Be.id));Kt={...Kt,track:b,draftType:B,draftMemberIds:Kt.draftMemberIds.filter(Be=>Ae.has(Be))},J()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{yt(),ba=!1,ua=null,jo={mode:"create"};const d=V;Zn={projectId:d.level==="all-projects"?"":d.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:d.level==="building"||d.level==="floor"?d.buildingId:"",floorId:d.level==="floor"?d.floorId:""},J()}),e.querySelectorAll("[data-edit-conn]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.editConn;b&&(yt(),ua=null,jo={mode:"edit",connectionId:b},J())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.openFreezeFloor??"";yt(),Eo=b||at,jn=!0,J()})});const dt=e.querySelector("form.dep-object-form");dt&&_c(dt),e.querySelector("[data-delete-proj]")?.addEventListener("click",d=>{const b=d.currentTarget.dataset.deleteProj,M=v.projects.find(B=>B.id===b);!b||!M||fs("project",b)||(ea={title:`删除项目「${M.name}」`,body:It.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:b}},J())}),e.querySelector("[data-delete-building]")?.addEventListener("click",d=>{const b=d.currentTarget.dataset.deleteBuilding,M=v.buildings.find(B=>B.id===b);!b||!M||fs("building",b)||(ea={title:`删除楼宇「${M.name}」`,body:It.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:b}},J())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(d=>{d.addEventListener("click",async b=>{b.stopPropagation();const M=d.dataset.fillMissingFloors;if(M)try{const B=await Cc(M);Jt(B>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Yt()}catch(B){qt(B),J()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async d=>{d.preventDefault();const b=d.currentTarget,M=b.dataset.createFloor,B=new FormData(b),Ae=String(B.get("fName")??"").trim().toUpperCase(),Be=String(B.get("fArea")??"").trim();if(ni={name:Ae,area:Be},!Ae)return;const Je=to(Ae)??Ae;if(qa(M).some(da=>(to(da.name)??da.name.toUpperCase())===Je)){Ot=`楼层「${Ae}」已存在，请使用其他名称。`,J(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Ct=Ss(Ae),Wt=Ct>=999?"roof":Ct<0?"below":"above",_t=Ct>=999?99:Ct||1;try{const da=await t.upsertFloor?.({buildingId:M,kind:Wt,level:_t,name:Ae,areaSqm:Be?Number(Be):null});yt(),da&&(at=da.id),Et=`已新增楼层「${Ae}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Yt()}catch(da){Ot=ra(da),J()}});const ke=e.querySelector("[data-save-floor]");if(ke&&c.spatial&&i.scope.canEditDeployment){const d=ke.dataset.saveFloor,b=ke.elements.namedItem("fName"),M=ke.elements.namedItem("fArea"),B=l.get(d);B&&(b.value=B.name,M.value=B.area),ke.addEventListener("input",()=>{l.set(d,{name:b.value,area:M.value})})}ke?.addEventListener("submit",async d=>{d.preventDefault();const b=d.currentTarget,M=b.dataset.saveFloor,B=v.floors.find(na=>na.id===M);if(!B||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(M))return;const Ae=l.get(M),Be=new FormData(b),Je=String(Be.get("fName")??"").trim()||B.name,St=String(Be.get("fArea")??"").trim(),Ct=to(Je)??Je.toUpperCase();if(qa(B.buildingId).some(na=>na.id!==B.id&&(to(na.name)??na.name.toUpperCase())===Ct)){ia=`楼层「${Je}」已存在，请避免重复命名。`,J();return}const _t=Ss(Je),da=_t>=999?"roof":_t<0?"below":"above",Jn=_t>=999?99:_t||B.level;try{await t.upsertFloor({id:B.id,buildingId:B.buildingId,kind:da,level:Jn,name:Je,areaSqm:St?Number(St):null}),l.get(M)===Ae&&l.delete(M),Et=`已保存楼层「${Je}」属性。`,await Yt()}catch(na){qt(na),J()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",d=>{const b=d.currentTarget.dataset.deleteFloor,M=v.floors.find(Ae=>Ae.id===b);if(!b||!M)return;const B=Ms(b,v,i.scope,!!t.deleteFloor,Le.get(b),q[b]);if(B){qt(B),J();return}yt(),ea={title:`删除楼层「${M.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:b}},J()});async function ot(d,b){const M=v.floors.find(B=>B.id===d);if(M)try{const B=await As(b,1800,.84);await t.upsertFloor?.({id:M.id,buildingId:M.buildingId,kind:M.kind,level:M.level,name:M.name,areaSqm:M.areaSqm,expectedPlanVersion:M.plan?.planVersion??0,planImageUrl:B}),ma?.floorId===M.id&&(ma=null),Jt(`已更新「${M.name}」平面底图（${b.name}）。`),await Yt()}catch(B){qt(B),J()}}e.querySelectorAll("[data-upload-floor]").forEach(d=>{d.addEventListener("change",()=>{const b=d.dataset.uploadFloor,M=d.files?.[0];b&&M&&ot(b,M)})});const He=e.querySelector("[data-single-floor-drop]");He&&i.scope.canEditDeployment&&c.spatial&&(He.addEventListener("dragover",d=>{d.preventDefault(),He.classList.add("is-drop-active")}),He.addEventListener("dragleave",()=>{He.classList.remove("is-drop-active")}),He.addEventListener("drop",d=>{d.preventDefault(),He.classList.remove("is-drop-active");const b=He.dataset.singleFloorDrop,M=Array.from(d.dataTransfer?.files??[]).find(B=>B.type.startsWith("image/"));b&&M&&ot(b,M)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",d=>{const b=d.currentTarget.dataset.clearFloorPlan,M=v.floors.find(B=>B.id===b);!b||!M||(yt(),ea={title:`清空「${M.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:b}},J())}),e.querySelectorAll("[data-open-lightbox]").forEach(d=>{d.addEventListener("click",b=>{b.stopPropagation();const M=d.dataset.lbTitle??"平面底图预览",B=d.dataset.lbSrc??"";B&&(Ka={title:M,imageUrl:B},J())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ka=null,J()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",d=>{d.target===d.currentTarget&&(Ka=null,J())});function Lt(d,b){if(!d||b.length===0)return;const M=qa(d),B=new Map;M.forEach(Ae=>{const Be=to(Ae.name)??Ae.name.toUpperCase();B.set(Be,B.has(Be)?null:Ae)}),!In&&(Ia.push(...b.map(Ae=>{const Be=to(Ae.name),Je=Be?B.get(Be):void 0;return{id:crypto.randomUUID(),file:Ae,matchedFloorId:Je?.id??null,error:Ae.type&&!Ae.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Ot="",kn=!0,J())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",d=>{const b=d.currentTarget;Lt(b.dataset.batchUploadFloors??"",Array.from(b.files??[]))});const Tt=e.querySelector("[data-batch-dropzone]");Tt&&i.scope.canEditDeployment&&c.spatial&&(Tt.addEventListener("dragover",d=>{d.preventDefault(),So||(So=!0,Tt.style.borderColor="var(--pacom-accent-solid)",Tt.style.background="var(--pacom-accent-soft)")}),Tt.addEventListener("dragleave",()=>{So=!1,Tt.style.borderColor="",Tt.style.background=""}),Tt.addEventListener("drop",d=>{d.preventDefault(),So=!1;const b=Array.from(d.dataTransfer?.files??[]);Lt(Tt.dataset.batchDropzone??"",b)})),e.querySelectorAll("[data-batch-override-floor]").forEach(d=>{d.addEventListener("change",()=>{const b=Ia.find(M=>M.id===d.dataset.batchOverrideFloor);b&&(b.matchedFloorId=d.value||null,J())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Ia=[],J()}),e.querySelectorAll("[data-remove-batch-file]").forEach(d=>{d.onclick=()=>{In||(Ia=Ia.filter(b=>b.id!==d.dataset.removeBatchFile),J())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(In||!i.scope.canEditDeployment||!t.upsertFloor)return;const d=qa(vt);if(!Mr(Ia,d).ready){Ot="请逐张选择不同的目标楼层，或移除不需要的文件。",J();return}const b=[...Ia];In=!0,Ot="",J();for(const M of b){const B=d.find(Ae=>Ae.id===M.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(B.id))throw new Error("当前账号无法更换该楼层图纸");const Ae=await As(M.file,1800,.84);await t.upsertFloor({id:B.id,buildingId:B.buildingId,kind:B.kind,level:B.level,name:B.name,areaSqm:B.areaSqm,expectedPlanVersion:B.plan?.planVersion??0,planImageUrl:Ae}),Ia=Ia.filter(Be=>Be.id!==M.id),xo.push(`${M.file.name} → ${B.name}`),ma?.floorId===B.id&&(ma=null)}catch(Ae){M.error=ra(Ae)}}In=!1,Ia.length?Ot="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(Et=`已导入 ${xo.length} 张底图：${xo.join("、")}。`,yt()),await Yt(),kn||ul()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(d=>{d.addEventListener("click",async()=>{const b=Tr.find(B=>B.key===d.dataset.applyZoneTpl),M=v.floors.find(B=>B.id===d.dataset.tplFloor);if(!(!b||!M))try{for(const B of b.items)await t.upsertZone?.({floorId:M.id,name:`${M.name} ${B.suffix}`,category:B.category});Et=`已按「${b.label}」模板为 ${M.name} 创建 ${b.items.length} 个功能区。`,await Yt()}catch(B){qt(B),J()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async d=>{const b=d.currentTarget,M=b.dataset.attachDoc,B=b.files?.[0],Ae=v.floors.find(Je=>Je.id===M);if(!M||!B||!Ae||!t.attachFloorDoc)return;const Be=B.size>=1024*1024?`${(B.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(B.size/1024))} KB`;try{if(!B.size||B.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");bc(B.name,B.type);const Je=await al(B);if(At||at!==M)return;await t.attachFloorDoc({floorId:M,name:B.name,category:Rd(B.name),boundScope:`${Ae.name} ｜ 工程资料`,planVersion:Ae.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Be,fileUrl:Je,mimeType:B.type||void 0}),Et=`已为 ${Ae.name} 关联文档「${B.name}」。`,await Ft(),J()}catch(Je){qt(Je),J()}}),e.querySelectorAll("[data-doc-category]").forEach(d=>{d.addEventListener("change",async()=>{const b=d.dataset.docCategory;if(!(!b||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(b,d.value),Et=`已更新资料分类为「${d.value}」。`,await Ft(),J()}catch(M){qt(M),J()}})}),e.querySelectorAll("[data-del-doc]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.delDoc,M=ut.find(B=>B.id===b);!b||!M||(yt(),ea={title:`移除工程资料「${M.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:b}},J())})}),e.querySelectorAll("[data-preview-doc]").forEach(d=>{d.addEventListener("click",async()=>{const b=ut.find(B=>B.id===d.dataset.previewDoc);if(!b)return;const M=Ue;try{const B=await hc(t,b);if(At||M!==Ue||at!==b.floorId||!ut.some(Ae=>Ae.id===b.id))return;B.type.startsWith("image/")&&!b.name.toLowerCase().endsWith(".dwg")?Ka={title:b.name,imageUrl:B.url}:(yc(b.name,B.blob),Et="已下载工程附件「"+b.name+"」。")}catch(B){if(At||M!==Ue)return;qt(B)}J()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const b=d.currentTarget.dataset.addZone,M=new FormData(d.currentTarget),B=String(M.get("zoneName")??"").trim(),Ae=String(M.get("zoneCat")??"office");if(B)try{await t.upsertZone?.({floorId:b,name:B,category:Ae}),Et=`已添加功能区「${B}」。`,await Yt()}catch(Be){qt(Be),J()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(d=>{d.addEventListener("click",()=>{const b=v.floors.find(B=>B.id===at),M=v.zones.find(B=>B.id===d.dataset.zoneListDraw&&B.floorId===at);!b||!M||!fi(b).canWrite(M.id)||(p.open(b,M),J(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(d=>{d.addEventListener("click",()=>{le=d.dataset.editZone??null,J()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{le=null,J()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const b=d.currentTarget,M=new FormData(b),B=String(M.get("zName")??"").trim(),Ae=String(M.get("zCat")??"office");if(B)try{await t.upsertZone?.({id:b.dataset.saveEditZone,floorId:b.dataset.zoneFloor,name:B,category:Ae,expectedRevision:v.zones.find(Be=>Be.id===b.dataset.saveEditZone)?.revision??0}),le=null,Et=`已更新功能区「${B}」。`,await Yt()}catch(Be){qt(Be),J()}}),e.querySelectorAll("[data-del-zone]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.delZone,M=v.zones.find(B=>B.id===b);M&&yl(M)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.openCopyZones??null;yt(),Io=b,Ga=new Set,J()})}),e.querySelectorAll("[data-copy-preset]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.copyPreset,M=qa(vt).filter(B=>B.id!==Io);b==="empty"?Ga=new Set(M.filter(B=>B.kind==="above"&&v.zones.filter(Ae=>Ae.floorId===B.id).length===0).map(B=>B.id)):b==="above"?Ga=new Set(M.filter(B=>B.kind==="above").map(B=>B.id)):Ga.clear(),J()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(d=>{d.addEventListener("change",()=>{const b=d.dataset.copyTargetFloor;b&&(d.checked?Ga.add(b):Ga.delete(b),J())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async d=>{const b=d.currentTarget.dataset.confirmCopyZones,M=Array.from(Ga);if(!(!b||M.length===0))try{const B=await t.copyZonesToFloors?.(b,M)??0;yt(),Ga.clear(),Et=`已将当前层功能区复用至 ${M.length} 个目标楼层（共新增 ${B} 个功能区）。`,await Yt()}catch(B){qt(B),J()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(d=>{d.addEventListener("click",async()=>{const b=d.dataset.scrubberFloor;b&&(Aa(b),await Ft(),J(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{we=!0,J(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Ht=e.querySelector("[data-dep-canvas-search]");Ht?.addEventListener("focus",()=>{we||(we=!0,J(),e.querySelector("[data-dep-canvas-search]")?.focus())}),en(Ht,d=>{_=d.currentTarget.value,we=!0,J();const b=e.querySelector("[data-dep-canvas-search]");b&&(b.focus(),b.setSelectionRange(_.length,_.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{we=!we,J()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{we=!1,J();const d=e.querySelector("[data-compact-search]");(d?.getClientRects().length?d:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(d=>{d.addEventListener("click",()=>{he=d.dataset.devFilter??"all",J()})}),e.querySelectorAll("[data-brush]").forEach(d=>{d.addEventListener("click",()=>{x=d.dataset.brush??"device",J()})}),e.querySelectorAll("[data-dep-zoom]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.depZoom;b==="in"?Qe=Math.min(2.6,Number((Qe+.2).toFixed(2))):b==="out"?Qe=Math.max(.6,Number((Qe-.2).toFixed(2))):(Qe=1,kt=0,jt=0),ps()})});const Zt=e.querySelector('[data-role="dep-stage"]');if(Zt&&!st){let d=!1,b=0,M=0,B=0,Ae=0;Zt.addEventListener("pointerdown",Je=>{Je.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(d=!0,b=Je.clientX,M=Je.clientY,B=kt,Ae=jt,Zt.classList.add("is-panning"),Zt.setPointerCapture?.(Je.pointerId))}),Zt.addEventListener("pointermove",Je=>{d&&(kt=B+(Je.clientX-b),jt=Ae+(Je.clientY-M),ps())});const Be=()=>{d&&(d=!1,Zt.classList.remove("is-panning"))};Zt.addEventListener("pointerup",Be),Zt.addEventListener("pointercancel",Be),Zt.addEventListener("wheel",Je=>{Je.preventDefault();const St=Je.deltaY<0?.12:-.12;Qe=Math.max(.6,Math.min(2.6,Number((Qe+St).toFixed(2)))),ps()},{passive:!1}),Zt.addEventListener("dblclick",Je=>{Je.target?.closest("button")||(Qe=1,kt=0,jt=0,ps())})}e.querySelectorAll("[data-drag-pin]").forEach(d=>{d.addEventListener("pointerdown",b=>{if(b.button!==0||st||x!=="device"||!i.scope.canEditDeployment)return;const M=e.querySelector('[data-role="deploy-plan"]');if(!M)return;const B=d.dataset.dragPin,Ae=d.style.left,Be=d.style.top,Je=b.clientX,St=b.clientY;let Ct=!1,Wt=.5,_t=.5;const da=ja=>{const _n=Math.hypot(ja.clientX-Je,ja.clientY-St);if(!Ct&&_n<5)return;Ct=!0,d.classList.add("is-dragging");const Qn=M.getBoundingClientRect();Wt=Math.max(.02,Math.min(.98,(ja.clientX-Qn.left)/Qn.width)),_t=Math.max(.02,Math.min(.98,(ja.clientY-Qn.top)/Qn.height)),d.style.left=`${(Wt*100).toFixed(2)}%`,d.style.top=`${(_t*100).toFixed(2)}%`},Jn=()=>{as=void 0,window.removeEventListener("pointermove",da),window.removeEventListener("pointerup",Cl),window.removeEventListener("pointercancel",na),d.classList.remove("is-dragging")},na=()=>{Jn(),d.style.left=Ae,d.style.top=Be};as=na;const Cl=async()=>{if(Jn(),At||!Ct)return;ft=!0,window.setTimeout(()=>{ft=!1},120);const ja=ce.find(_n=>_n.id===B);if(ja){if(ja.planPoint&&Math.abs(ja.planPoint.x-Wt)<.001&&Math.abs(ja.planPoint.y-_t)<.001){d.style.left=Ae,d.style.top=Be;return}try{const _n=v.floors.find(Qn=>Qn.id===at)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:ja.id,floorId:at,planVersion:_n,x:Wt,y:_t,expectedVersion:ja.version}),Jt(`已拖拽微调「${ja.name}」坐标（硬件绑定与物理复核保持不变）。`),await Ft(),J()}catch(_n){d.style.left=Ae,d.style.top=Be,qt(_n),J()}}};window.addEventListener("pointermove",da),window.addEventListener("pointerup",Cl),window.addEventListener("pointercancel",na)})}),en(e.querySelector("[data-list-search]"),d=>{$o=d.currentTarget.value,J();const b=e.querySelector("[data-list-search]");b&&(b.focus(),b.setSelectionRange($o.length,$o.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",d=>{Xo=d.currentTarget.value??"all",J()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",d=>{ei=d.currentTarget.value??"all",J()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{$o="",Xo="all",ei="all",J()}),e.querySelectorAll("[data-refresh-dep]").forEach(d=>{d.addEventListener("click",async()=>{await Yt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.createDeploymentDevice)return;const b=new FormData(d.currentTarget),M=String(b.get("devName")??"").trim(),B=String(b.get("devPreset")??"sensor"),Ae=String(b.get("devZone")??"")||null,Be=Hi.find(Je=>Je.key===B)??Hi[0];if(!(!M||!at))try{const Je=await t.createDeploymentDevice({projectId:nt,buildingId:vt,floorId:at,logicalZoneId:Ae,name:M,category:Be.category,defaultProxy:Be.defaultProxy,defaultRelay:Be.defaultRelay});yt(),We=Je.id,De=!0,Ye="binding",xe=!1;const St=!!v.floors.find(Ct=>Ct.id===at)?.plan;st=m==="device_marking"&&St,!St&&m==="device_marking"&&(we=!0),Jt(st?`已新增「${M}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${M}」（待入网 ｜ 未标记，${Be.hint}）。`),await Ft(),fa(ce.find(Ct=>Ct.id===Je.id)),J()}catch(Je){Ot=ra(Je),J()}}),e.querySelectorAll("[data-pick-dev]").forEach(d=>{d.addEventListener("click",b=>{if(b.stopPropagation(),ft)return;We=d.dataset.pickDev??null,De=!0,Ye="binding",xe=!1;const M=ce.find(B=>B.id===We);fa(M),J()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(d=>{d.addEventListener("click",b=>{if(b.target?.closest("button"))return;We=d.dataset.openDevDrawer??null,De=!0,Ye="binding",xe=!1;const M=ce.find(B=>B.id===We);fa(M),J()})}),e.querySelectorAll("[data-open-dev-params]").forEach(d=>{d.addEventListener("click",b=>{b.stopPropagation(),vi="more",We=d.dataset.openDevParams??null,De=!0,Ye="params",xe=!1;const M=ce.find(B=>B.id===We);fa(M),J()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(d=>{d.addEventListener("click",async b=>{b.stopPropagation();const M=ce.find(B=>B.id===d.dataset.quickVerifyDev);if(!(!M||!M.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:M.id,gatewayId:M.hardwareBinding.gatewayId,protocol:M.hardwareBinding.protocol,networkAddress:M.hardwareBinding.networkAddress,portOrChannel:M.hardwareBinding.portOrChannel,modbusUnitId:M.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:M.version}),Et=`已完成「${M.name}」现场物理安装一键复核。`,await Ft(),We===M.id&&fa(ce.find(B=>B.id===M.id)),J()}catch(B){qt(B),J()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(d=>{d.addEventListener("click",()=>{xe=!xe,J()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.updateDeploymentDevice)return;const b=d.currentTarget,M=b.dataset.saveDevMeta,B=new FormData(b),Ae=String(B.get("editDevName")??"").trim(),Be=String(B.get("editDevZone")??"")||null;if(Ae)try{await t.updateDeploymentDevice(M,{name:Ae,logicalZoneId:Be}),xe=!1,Et=`已更新设备基础信息「${Ae}」。`,await Ft(),J()}catch(Je){qt(Je),J()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",d=>{const b=d.currentTarget.dataset.delDev,M=ce.find(B=>B.id===b);!b||!M||(yt(),ea={title:`删除设备「${M.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:b}},J())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",d=>{const b=d.currentTarget.dataset.openPlanSwapReview??at;yt(),os=b,J()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async d=>{const b=d.currentTarget.dataset.clearPlanAlert;if(!(!b||!t.clearPlanChangeAlert))try{const M=W[b];if(!M||b!==at)return;await t.clearPlanChangeAlert(b,{expectedPlanVersion:M.currentVersion,devices:ce.filter(B=>B.floorId===b&&B.planPoint).map(B=>({deviceId:B.id,version:B.version})),lightMarkers:ae.filter(B=>B.floorId===b).map(({id:B,x:Ae,y:Be})=>({id:B,x:Ae,y:Be}))}),await Ft(),delete W[b],yt(),Jt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),J()}catch(M){qt(M),J()}}),e.querySelectorAll("[data-drawer-tab]").forEach(d=>{d.addEventListener("click",()=>{Ye=d.dataset.drawerTab??"binding",J()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",xl),e.querySelectorAll("[data-toggle-place]").forEach(d=>{d.addEventListener("click",()=>{m!=="device_marking"?(m="device_marking",st=!0):st=!st,J()})}),e.querySelectorAll("[data-binding-field]").forEach(d=>{const b=()=>{const M=ce.find(Ae=>Ae.id===We);if(!M||((!pt||pt.deviceId!==M.id)&&fa(M),!pt))return;const B=d.dataset.bindingField;if(B==="protocol"?pt.protocol=d.value:B==="gatewayId"?pt.gatewayId=d.value:B==="networkAddress"?pt.networkAddress=d.value:B==="portOrChannel"?pt.portOrChannel=d.value:B==="modbusUnitId"&&(pt.modbusUnitId=d.value),B==="protocol"){const Ae=e.querySelector("[data-modbus-unit]");Ae&&(Ae.hidden=!d.value.startsWith("modbus_"))}ct.set(M.id,{draft:{...pt},version:ct.get(M.id)?.version??M.version})};d.addEventListener("input",b),d.addEventListener("change",b)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const d=ce.find(b=>b.id===We);d&&((!pt||pt.deviceId!==d.id)&&fa(d),pt&&(pt.physicalInstalled=!pt.physicalInstalled,ct.set(d.id,{draft:{...pt},version:ct.get(d.id)?.version??d.version})),J())}),e.querySelectorAll("[data-ping-dev]").forEach(d=>{d.addEventListener("click",b=>{b.stopPropagation();const M=ce.find(B=>B.id===d.dataset.pingDev);M&&Yn("identify",M.id,[M.id],M.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async d=>{if(!t.addLightMarker)return;const b=d.currentTarget.dataset.addLightMarker,M=ae.filter(B=>B.deviceId===b).length+1;try{await t.addLightMarker({deviceId:b,floorId:at,channel:`回路 ${M}`,label:`照明点位 ${M}`,x:Math.min(.86,.35+M*.1),y:.42}),x="light_marker",Jt(`已新增「回路 ${M}」可视化灯点。`),await Ft(),J()}catch(B){qt(B),J()}}),e.querySelectorAll("[data-del-light-marker]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const b=d.dataset.delLightMarker;if(b)try{await t.deleteLightMarker(b),await Ft(),J()}catch(M){qt(M),J()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const b=d.dataset.meshDev,M=d.dataset.toggleMeshRole,B=ge[b]??{proxy:!1,relay:!1,meshUuid:Br(at)};try{await t.updateMeshRole(b,at,{[M]:!B[M]}),ma?.floorId===at&&(ma=null),Jt(`已更新节点 ${M.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Ft(),J()}catch(Ae){qt(Ae),J()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async d=>{if(ft)return;const b=ce.find(Be=>Be.id===We),M=d.currentTarget.getBoundingClientRect(),B=Math.max(.02,Math.min(.98,(d.clientX-M.left)/M.width)),Ae=Math.max(.02,Math.min(.98,(d.clientY-M.top)/M.height));if(st&&b){try{const Be=v.floors.find(Je=>Je.id===at)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:b.id,floorId:at,planVersion:Be,x:B,y:Ae,expectedVersion:b.version}),st=!1,Jt(`已更新「${b.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Ft(),J()}catch(Be){qt(Be),J()}return}if(x==="light_marker"&&b?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Be=ae.filter(Je=>Je.deviceId===b.id).length+1;try{await t.addLightMarker({deviceId:b.id,floorId:at,channel:`回路 ${Be}`,label:`灯点 ${Be}`,x:Number(B.toFixed(4)),y:Number(Ae.toFixed(4))}),Jt(`已为「${b.name}」布置「回路 ${Be}」可视化灯点。`),await Ft(),J()}catch(Je){qt(Je),J()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const d=We;d&&(ct.delete(d),await Ft(),fa(ce.find(b=>b.id===d)),J(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async d=>{d.preventDefault();const b=ce.find(Je=>Je.id===We);if(!b)return;const M=new FormData(d.currentTarget),B=String(M.get("gatewayId")??"").trim(),Ae=String(M.get("networkAddress")??"").trim(),Be=String(M.get("portOrChannel")??"").trim();if(b.category!=="gateway"&&!B){ia="请先为本层登记并选择所属上游网关，再保存硬件绑定。",J();return}if(!Ae){ia="请填写设备网络地址或通信主题后再保存硬件绑定。",J();return}try{await t.updateDeviceHardwareBinding({deviceId:b.id,gatewayId:b.category==="gateway"?b.id:B,protocol:String(M.get("protocol")),networkAddress:Ae,portOrChannel:Be,modbusUnitId:String(M.get("protocol")).startsWith("modbus_")&&M.get("modbusUnitId")?Number(M.get("modbusUnitId")):void 0,physicalInstalled:pt?.deviceId===b.id?pt.physicalInstalled:b.physicalInstalled,expectedVersion:ct.get(b.id)?.version??b.version}),ct.delete(b.id),ia="",ma?.floorId===at&&(ma=null),Jt(`已保存「${b.name}」硬件绑定与物理复核状态。`),await Ft(),We===b.id&&fa(ce.find(Je=>Je.id===b.id)),J()}catch(Je){qt(Je),J()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Ft(),J()});const ga=e.querySelector("[data-save-dev-params]");if(ga){const d=ga.dataset.saveDevParams,b=ce.find(Ae=>Ae.id===d),M=A.get(d),B=ga.querySelector("[type=submit]");if(b&&M?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const Ae=t.saveDeviceParams.bind(t);ga.addEventListener("input",()=>{B.disabled=P.has(d)||!ir(ga,b,M.values)}),ga.addEventListener("submit",async Be=>{Be.preventDefault();const Je=ir(ga,b,M.values);if(!(!Je||P.has(d)||!i.scope.canEditDeployment||at!==b.floorId||A.get(d)!==M)){B.disabled=!0,P.add(d);try{if(await Ae(d,b.floorId,Je,M.signature),At||at!==b.floorId)return;ma?.floorId===b.floorId&&(ma=null),Jt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Ft()}catch(St){!At&&at===b.floorId&&(A.set(d,{state:"error",message:"参数未确认保存，请重新读取。"+ra(St)}),qt(St))}finally{P.delete(d),!At&&at===b.floorId&&J()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const d=ce.find(b=>b.id===We);d&&gl(d)}),e.querySelectorAll("[data-ftt-dev]").forEach(d=>{d.addEventListener("click",b=>{b.stopPropagation();const M=ce.find(B=>B.id===d.dataset.fttDev);M&&gl(M)})}),e.querySelectorAll("[data-batch-ftt]").forEach(d=>{d.addEventListener("click",()=>void vl(at))}),e.querySelectorAll("[data-floor-ftt]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.floorFtt;b&&vl(b)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ma=null,J()}),e.querySelectorAll("[data-export-inv]").forEach(d=>{d.addEventListener("click",()=>Lc())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Kt)return;const d=ce.filter(M=>yn(M)&&(M.category==="lighting"||M.category==="sensor")).map(M=>M.id),b=new Set([...Kt.draftMemberIds,...d]);Kt.draftMemberIds=Array.from(b),Ot="",J()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertDeviceGroup)return;const b=d.currentTarget,M=b.dataset.saveGroup||void 0,B=new FormData(b),Ae=String(B.get("gName")??"").trim(),Be=B.get("gTrack")??"mesh_auto",Je=String(B.get("gType")??"灯光联动组"),St=Array.from(new Set(B.getAll("gMemberIds").map(Wt=>String(Wt)).filter(Boolean)));if(!Ae)return;const Ct=St.map(Wt=>ce.find(_t=>_t.id===Wt)).filter(Wt=>!!(Wt&&Wt.category!=="gateway"));if(Be==="mesh_auto"&&Je.includes("灯")&&!Ct.some(Wt=>Wt.category==="lighting")){Ot="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",J();return}if(Ct.length===0){Ot="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",J();return}try{await t.upsertDeviceGroup({id:M,track:Be,groupType:Je,name:Ae,floorId:at,includesAdapter:Be==="mesh_auto",deviceIds:St}),yt(),Jt(`${M?"已更新":"已新建"}${Be==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${Ae}」（${St.length} 台成员）。`),await Ft(),J()}catch(Wt){Ot=ra(Wt),J()}}),e.querySelectorAll("[data-del-group]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.delGroup,M=Fe.find(B=>B.id===b);!b||!M||(yt(),ea={title:`删除设备分组「${M.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:b}},J())})}),e.querySelectorAll("[data-test-group]").forEach(d=>{d.addEventListener("click",()=>{const b=Fe.find(B=>B.id===d.dataset.testGroup);if(!b)return;const M=ce.filter(B=>b.deviceIds.includes(B.id)&&B.category!=="gateway");M.length&&Yn("group_test",b.id,M.map(B=>B.id),at)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Ec()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{ti=[],J()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!at){qt("当前未选中可同步的楼层或后端同步接口未就绪。"),J();return}const d=at;if(!i.scope.canEditDeployment||!un(v,i.scope,d)||me.has(d))return;const b=R[d]??be;me.add(d),J();try{const M=await t.syncEdgeGateway(d);if(At)return;R[d]=M;const B=b.dirty||M.version!==b.version;B&&(delete ue[d],ma?.floorId===d&&(ma=null)),at===d&&(be=M,m==="device_network"&&Jt(B?`已同步边缘基线 v${M.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${M.version}。`))}catch(M){!At&&at===d&&qt(M,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{me.delete(d),!At&&at===d&&J()}}),e.querySelectorAll("[data-topo-mode]").forEach(d=>{d.addEventListener("click",()=>{dl=d.dataset.topoMode??"mesh",J()})}),e.querySelectorAll("[data-inventory-view]").forEach(d=>{d.onclick=()=>{Nt=d.dataset.inventoryView==="topology"?"topology":"list",J(),e.querySelector(`[data-inventory-view="${Nt}"]`)?.focus()}});const Ba=e.querySelector("[data-group-search]");en(Ba,d=>{Va=d.currentTarget.value,J(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(d=>{d.onclick=()=>{yo=d.dataset.selectGroup??null,J(),e.querySelector(`[data-select-group="${CSS.escape(yo??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(d=>{d.onclick=()=>{vi="binding",We=d.dataset.viewBinding??null,De=!0,Ye="binding",fa(ce.find(b=>b.id===We)),J()}});async function ys(d,b){const M=[...Le.values()].flat().find(Be=>Be.id===d);if(!M||!i.scope.allowedFloorIds.includes(M.floorId))return;const B=V,Ae=m;m=b,Aa(M.floorId),await Ft(),!(at!==M.floorId||!ce.some(Be=>Be.id===d))&&(We=d,De=!0,Ye="binding",Gt={nav:Ae,label:eo[Ae].title,scope:B,deviceId:d},fa(M),J(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(d=>{d.onclick=()=>{ys(d.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(d=>{d.addEventListener("click",()=>{if(V.level!=="floor"){ys(d.dataset.topoJump,"device_marking");return}We=d.dataset.topoJump??null,De=!0,Ye="binding",xe=!1,Gt={nav:m,label:eo[m].title},m="device_marking";const b=ce.find(M=>M.id===We);fa(b),J()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async d=>{d.currentTarget.disabled=!0,await Ln(),J(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",d=>{ka=d.currentTarget.dataset.inspectConnection??null,wn="attention",sn="",J(),ka&&e.querySelector(`[data-select-topo-conn="${CSS.escape(ka)}"],[data-expand-conn="${CSS.escape(ka)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",d=>{d.stopPropagation(),ba=!ba,ua=null,J()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(d=>{d.addEventListener("click",b=>{b.stopPropagation();const M=d.dataset.toggleConnRowMenu??null;ua=ua===M?null:M,ba=!1,J()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(d=>{d.addEventListener("click",()=>{ka=d.dataset.selectTopoConn??null,J()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(d=>{d.addEventListener("click",async()=>{const b=d.dataset.connJumpDev??null,M=d.dataset.connJumpFloor??"",B=V;M&&Aa(M),We=b,De=!0,Ye="binding",Gt={nav:"connections",label:"系统接入",scope:B},m="device_list",await Ft(),fa(ce.find(Ae=>Ae.id===b)),J()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ba=!1,yt(),ea={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:nt}},J()}),e.querySelectorAll("[data-conn-view]").forEach(d=>{d.addEventListener("click",()=>{Jo=d.dataset.connView??"list",J()})}),en(e.querySelector("[data-conn-search]"),d=>{sn=d.currentTarget.value,J();const b=e.querySelector("[data-conn-search]");b&&(b.focus(),b.setSelectionRange(sn.length,sn.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",d=>{wn=d.currentTarget.value??"all",J()}),e.querySelector("[data-conn-project]")?.addEventListener("change",d=>{const b=d.currentTarget.value,M=e.querySelector("[data-save-conn]"),B=new FormData(M);Zn={projectId:b,buildingId:"",floorId:"",name:String(B.get("cName")??""),protocol:String(B.get("cProto")??"bacnet_ip"),endpoint:String(B.get("cEndpoint")??"")},J(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",d=>{const b=d.currentTarget.value,M=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!M)return;if(!b){M.disabled=!0,M.innerHTML='<option value="">全项目不限楼层</option>';return}M.disabled=!1;const B=qa(b);M.innerHTML=`<option value="">整栋 / 不限楼层</option>${B.map(Ae=>`<option value="${o(Ae.id)}">${o(Ae.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertConnection)return;const b=d.currentTarget,M=b.dataset.saveConn||void 0,B=new FormData(b),Ae=String(B.get("cName")??"").trim(),Be=String(B.get("cProto")??"bacnet_ip"),Je=String(B.get("cEndpoint")??"").trim(),St=String(B.get("cBuilding")??"").trim(),Ct=String(B.get("cFloor")??"").trim(),Wt=Ke.find(_t=>_t.id===M)?.projectId??String(B.get("cProject")??Zn?.projectId??"");if(Zn={projectId:Wt,name:Ae,buildingId:St,floorId:Ct,protocol:Be,endpoint:Je},!Ae||!Je||!v.projects.some(_t=>_t.id===Wt)||St&&!v.buildings.some(_t=>_t.id===St&&_t.projectId===Wt)||Ct&&!v.floors.some(_t=>_t.id===Ct&&_t.buildingId===St)){Ot="请选择有效的项目和服务范围。",J();return}try{const _t=await t.upsertConnection({id:M,projectId:Wt,buildingId:St,floorId:Ct,name:Ae,protocol:Be,endpoint:Je});yt(),ia="";const da=io([_t],V,i.scope).length>0;if(Et=`已保存通道「${Ae}」。${qs[_t.status]?.label??""}`,da)sn="",wn="all",ka=_t.id;else{const Jn=[v.projects.find(na=>na.id===_t.projectId)?.name,v.buildings.find(na=>na.id===_t.buildingId)?.name,v.floors.find(na=>na.id===_t.floorId)?.name].filter(Boolean).join(" / ");Et+=` · 归属 ${Jn}，超出当前查看范围。`}await Ln(),J(),da&&e.querySelector(`[data-expand-conn="${CSS.escape(_t.id)}"],[data-select-topo-conn="${CSS.escape(_t.id)}"]`)?.focus()}catch(_t){Ot=ra(_t),J(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.delConn,M=Ke.find(B=>B.id===b);!b||!M||(yt(),ua=null,ea={title:`删除接入通道「${M.name}」`,body:`删除后将停止对端点 ${M.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:b}},J())})}),e.querySelectorAll("[data-expand-conn]").forEach(d=>{d.addEventListener("click",()=>{const b=d.dataset.expandConn??null;ka=ka===b?null:b,J()})}),e.querySelectorAll("[data-ping-conn]").forEach(d=>{d.addEventListener("click",()=>{const b=Ke.find(M=>M.id===d.dataset.pingConn);b&&Yn("connection_probe",b.id,[],b.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(d=>{d.addEventListener("click",async()=>{const b=d.dataset.endpointVal??"",M=d.dataset.copyEndpoint??null;ua=null;try{await navigator.clipboard.writeText(b),ai=M,Et=`已复制接入端点：${b}`,J(),window.setTimeout(()=>{ai=null,J()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(d=>{d.addEventListener("click",()=>{pl=d.dataset.accFilter??"all",J()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(d=>{d.addEventListener("click",async()=>{const b=d.dataset.toggleDeferFloor,M=d.dataset.deferNext==="1";if(!(!b||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!un(v,i.scope,b)||ie.has(b))){ie.add(b);try{const B=await t.toggleFloorDeferred(b,M);if(At)return;if(B.includes(b)!==M)throw new Error("本期范围未确认，请重新读取。");if(M?_e.add(b):_e.delete(b),delete O[b],await Ya(),At)return;const Ae=v.floors.find(Be=>Be.id===b)?.name??b;Et=M?`已将「${Ae}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${Ae}」恢复纳入本期交付范围。`,J()}catch(B){qt(B),J()}finally{ie.delete(b)}}})});async function $i(d){const b={batch:d,meta:null};Bt=b,J();try{if(!un(v,i.scope,d.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const M=await t.getDeliverySnapshotMeta(d.id);if(M&&(M.batchId!==d.id||M.floorId!==d.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");b.meta=M??{batchId:d.id,floorId:d.floorId,floorName:v.floors.find(B=>B.id===d.floorId)?.name??d.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(M){b.error="交付证据读取失败。"+ra(M)}!At&&Bt===b&&J()}e.querySelectorAll("[data-open-snapshot]").forEach(d=>{d.onclick=()=>{const b=j.find(M=>M.id===d.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(M.floorId));b&&(yt(),$i(b))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Bt&&$i(Bt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const b=d.currentTarget,M=b.dataset.signOffDelivery,B=new FormData(b),Ae=String(B.get("signRecipient")??"").trim(),Be=String(B.get("signNote")??"").trim();if(!Ae){Ot="请填写接收方签收人姓名与部门后再确认签收。",J();return}if(Gn.has(M))return;const Je=Bt;Gn.add(M);try{const St=Bt?.meta;if(!St||St.batchId!==M||!St.configSignature||!Bt||!vn(la(),Bt.batch,St).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Ct=await t.signOffDeliveryBatch(M,Ae,Be,St.configSignature);if(Ct.id!==M||Ct.floorId!==St.floorId||Ct.versionTag!==Je?.batch.versionTag||Ct.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ya(),At||Bt!==Je)return;Ot="",Jt(`交付基线 ${Ct.versionTag} 已由「${Ae}」正式签收交付（状态：已交付）。`),await $i(Ct)}catch(St){!At&&Bt===Je&&(Ot=ra(St),J())}finally{Gn.delete(M)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Kn=!Kn,Ot="",J(),Kn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Kn=!1,Lo="",Ot="",J()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",d=>{Lo=d.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const b=d.currentTarget,M=b.dataset.confirmRejectDelivery,B=String(new FormData(b).get("rejectReason")??"").trim();if(Lo=B,!B){Ot="请填写具体退回整改原因后再确认退回。",J(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Gn.has(M))return;const Ae=Bt;Gn.add(M);try{if(!Bt?.meta||!vn(la(),Bt.batch,Bt.meta).canSignOff||Bt.batch.id!==M||Bt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(b.inert)return;b.inert=!0;const Be=Bt.batch,Je=Bt.meta?.configSignature;if(!Je)throw new Error("缺少冻结版本，请刷新交付记录。");const St=await t.rejectDeliveryBatch(M,B,Je);if(St.id!==Be.id||St.floorId!==Be.floorId||St.projectId!==Be.projectId||St.versionTag!==Be.versionTag||St.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ya(),At||Bt!==Ae)return;yt(),Jt(`基线 ${St.versionTag} 已退回整改（原因：${B}）。`),J()}catch(Be){!At&&Bt===Ae&&(Ot=ra(Be),J())}finally{Gn.delete(M)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Bt?.meta&&qc(Bt.batch,Bt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(d=>d.onclick=()=>{wo=d.dataset.progressView==="history"?"history":"checks",J(),e.querySelector(`[data-progress-view="${wo}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(d=>{d.addEventListener("click",async()=>{const b=d.dataset.matrixFloor,M=d.dataset.matrixNav??"device_marking",B=d.dataset.matrixOffline==="1",Ae=V;yt(),m=M,b&&Aa(b),Gt={nav:"acceptance",label:"配置进度",scope:Ae,deviceId:d.dataset.matrixDevice,floorId:b},We=d.dataset.matrixDevice||null,De=!!We,We&&(Ye="binding"),M==="project_config"&&(H=b?"floor":"overview"),M==="device_list"&&B&&(Xo="offline"),await Ft(),J()})});const Mn=e.querySelector("[data-confirm-freeze]");Mn?.querySelector("[name=freezeNote]")?.addEventListener("input",d=>{si=d.currentTarget.value});async function Ll(d){const b=Mn?.dataset.confirmFreeze;if(!Mn||!b||!i.scope.canEditDeployment||!un(v,i.scope,b)||ns.has(b))return;const M=oi,B=()=>!At&&M===oi&&jn&&b===Eo,Ae=String(new FormData(Mn).get("freezeNote")??"").trim();ns.add(b),Mn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Be=>{Be.disabled=!0});try{let Be;if(d){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Be=await t.saveDeliveryStageSnapshot(b,Ae||"阶段性施工留档")}else{const Je=O[b];if(!Je||!mo(la(),b).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Be=await t.freezeDeliveryBatch(b,Ae||"全层自检通过，正式交付冻结",Je)}if(At)return;B()&&(yt(),Jt(d?`已保存阶段留档 ${Be.versionTag}（已核验 ${Be.verifiedCount}/${Be.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Be.versionTag}（核验 ${Be.verifiedCount}/${Be.deviceCount}），可在下方记录中执行「去签收」。`)),m==="acceptance"&&!jn&&await Ya()}catch(Be){B()&&(Ot=ra(Be))}finally{ns.delete(b),!At&&(!jn||Eo===b)&&J()}}Mn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Ll(!0)}),Mn?.addEventListener("submit",d=>{d.preventDefault(),Ll(!1)})}return te?await cs(te):await Yt(),document.addEventListener("keydown",pi),document.addEventListener("click",ds),Rt&&(ia="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",J()),()=>{At=!0,e.removeEventListener("click",El),F?.(),z?.(),U?.remove(),qe?.(),qe=void 0,Z?.(),Ue+=1,rs+=1,ri+=1,document.removeEventListener("keydown",pi),document.removeEventListener("click",ds),It=Ai(),Un?.abort(),as?.(),us?.(),u.destroy()}}const dr="pacom.web.home.list-width",pr=400,oo=320,ru=12;function cu(){let e=pr;try{const a=ta.persistent.getItem(dr),n=Number(a);Number.isFinite(n)&&n>=oo&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=pr,c=e;const u=r=>{c=Math.max(oo,Math.min(i,Math.round(r))),n.style.setProperty("--home-list-width",c+"px"),s.setAttribute("aria-valuenow",String(c)),s.setAttribute("aria-valuetext",c+" 像素")},w=()=>{const r=n.clientWidth;i=Math.max(oo,Math.floor(Math.min(r*.7,r-oo-ru))),s.setAttribute("aria-valuemin",String(oo)),s.setAttribute("aria-valuemax",String(i)),u(l?c:e)};function p(){e=c;try{ta.persistent.setItem(dr,String(e))}catch{}}w(),t=new ResizeObserver(w),t.observe(n),s.addEventListener("pointerdown",r=>{r.button!==0||!r.isPrimary||(l={id:r.pointerId,initial:c,offset:r.clientX-n.getBoundingClientRect().left-c},s.setPointerCapture(r.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",r=>{r.pointerId===l?.id&&u(r.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",r=>{r.pointerId===l?.id&&(u(r.clientX-n.getBoundingClientRect().left-l.offset),c!==l.initial&&p(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),u(e)}),s.addEventListener("keydown",r=>{if(r.altKey||r.ctrlKey||r.metaKey)return;const f=r.shiftKey?32:16,h={ArrowLeft:c-f,ArrowRight:c+f,Home:oo,End:i};if(!Object.hasOwn(h,r.key))return;r.preventDefault();const k=c;u(h[r.key]),c!==k&&p()})}}}function ur(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function du(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function Ds(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Ma(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function mr(e){const t=du(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=Ds(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const fr={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},pu={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},uu=Ee("chevron-down",12);function ze(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function gr(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function mu(e,t,a){const n=Oa(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,c=oe=>a.scope.allowedFloorIds.includes(oe),u=n.floors.filter(oe=>c(oe.id)),w=i||n.projects.length<=1&&n.buildings.length<=1&&u.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",p=w!=="floors-only",r=w==="floors-only"&&u.length<=1;let f=nn(),h="devices";const k=cu(),y=ho();let E=!1,g="",S="all",C="all";const $=new URLSearchParams(window.location.hash.split("?")[1]??"");$.get("scope")==="all"&&(f={level:"all-projects"});const K=u.find(oe=>oe.id===$.get("floor")),U=n.buildings.find(oe=>oe.id===(K?.buildingId??$.get("building"))),Q=n.projects.find(oe=>oe.id===$.get("project"));Q&&(f={level:"project",projectId:Q.id}),U&&(f={level:"building",projectId:U.projectId,buildingId:U.id}),K&&U&&(f={level:"floor",projectId:U.projectId,buildingId:U.id,floorId:K.id});const se=$.get("device"),m=$.get("zone");let N=se,H=!!se,V,fe=se||K&&!m?"canvas":"list",Se="control",Ie="",ve=!1,Re="today",qe="devices";const F=t.mode==="demo",z=new Set,Z=new Set;let Y=[],Ce=[],Te=[],tt=[],te=null,de=null,Oe=null,je=null,v=[],D=0,ne="",ce=!1,Le="",Ze="",q=!1,ee=0;const ae=new Map,ge=new Map;let re=[],be=[];function R(oe){const Me=P(oe,Y,re,be);Ce=Me.alarms,Te=Me.orders}const A={devices:new Set,alarms:new Set,orders:new Set};function me(oe,Me){const ye=A[oe].size;if(!ye)return String(Me);const $e=Ne(f).length;return ye>=$e?"暂无数据":`${Me}（已读 ${$e-ye}/${$e} 层）`}function P(oe,Me,ye,$e){return Ji(oe,a.scope,Me,ye,$e)}let ie=1,Fe=0,ut=0,Ke=!1,rt=null,j=!1;function T(oe,Me){const ye=La(oe);return ye.status==="forbidden"?`当前账号无权查看${Me}（403）`:`${Me}加载失败：${ye.detail}`}function O(oe,Me){if(Me<=1)return{left:50,top:48};if(Me===2)return oe===0?{left:56,top:44}:{left:34,top:60};const ye=Math.min(3,Math.ceil(Math.sqrt(Me))),$e=Math.ceil(Me/ye),le=oe%ye,x=Math.floor(oe/ye),_=ye===1?50:20+60/(ye-1)*le,G=$e===1?48:24+52/($e-1)*x;return{left:Math.round(_),top:Math.round(G)}}function W(){return n.zones.filter(oe=>!(f.level==="floor"&&oe.floorId!==f.floorId||i&&!i.includes(oe.id)))}function ue(oe){return[...n.floors.filter(ye=>ye.buildingId!==oe?!1:w==="floors-only"?a.scope.allowedFloorIds.includes(ye.id):!0)].sort((ye,$e)=>gr($e.name)-gr(ye.name))}function _e(oe){const Me=ue(oe),ye=Me.filter(x=>x.kind==="above").sort((x,_)=>x.level-_.level),$e=ye.find(x=>!!x.plan),le=ye.find(x=>x.level===1)??ye[0];return $e??le??Me.find(x=>!!x.plan)??Me[0]??null}function Ne(oe){if(oe.level==="floor")return u.filter(Me=>Me.id===oe.floorId);if(oe.level==="building")return ue(oe.buildingId).filter(Me=>c(Me.id));if(oe.level==="project"){const Me=new Set(n.buildings.filter(ye=>ye.projectId===oe.projectId).map(ye=>ye.id));return u.filter(ye=>Me.has(ye.buildingId))}return u}function Ue(oe){if(oe.level==="all-projects")return"全部项目";const Me=n.projects.find(le=>le.id===oe.projectId);if(oe.level==="project")return Me?.name??"当前项目";const ye=n.buildings.find(le=>le.id===oe.buildingId);if(oe.level==="building")return[Me?.name,ye?.name].filter(Boolean).join(" ")||"当前楼宇";const $e=n.floors.find(le=>le.id===oe.floorId);return[Me?.name,ye?.name,$e?.name].filter(Boolean).join(" ")||"当前楼层"}function ft(oe){const Me=new Set(ue(oe).map(ye=>ye.id));return Ce.some(ye=>Me.has(ye.floorId)&&ye.status==="active")}function wt(oe){return Ce.some(Me=>Me.floorId===oe&&Me.status==="active")}function mt(oe){const Me=n.projects[0];if(!Me)return{level:"all-projects"};let ye=oe;if(ye.level==="floor"){const $e=ye.floorId,le=n.floors.find(_=>_.id===$e&&c(_.id)),x=le?n.buildings.find(_=>_.id===le.buildingId):null;le&&x?ye={level:"floor",projectId:x.projectId,buildingId:x.id,floorId:le.id}:ye={level:"all-projects"}}else if(ye.level==="building"){const $e=ye.buildingId,le=n.buildings.find(x=>x.id===$e);le?ye={level:"building",projectId:le.projectId,buildingId:le.id}:ye={level:"all-projects"}}else if(ye.level==="project"){const $e=ye.projectId;n.projects.find(x=>x.id===$e)||(ye={level:"all-projects"})}if(oe.level!=="all-projects"&&ye.level==="all-projects"&&n.projects.length===1){const $e=w==="floors-only"?u[0]:void 0;return $e?{level:"floor",projectId:Me.id,buildingId:$e.buildingId,floorId:$e.id}:{level:"project",projectId:Me.id}}return ye}async function Ge(oe,Me="navigation"){const ye=Me==="initial";Me!=="picker"&&(E=!1);const $e=++D;if(n.projects.length===0){f={level:"all-projects"},ya(f),Y=[],Ce=[],Te=[],tt=[],de=null,Oe=null,je=null,v=[],Mt();return}const le=mt(oe),[x,_=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ye&&typeof history<"u"&&x==="home"){const G=ur(f),he=ur(le);if(G!==he){const we=new URLSearchParams(_);if(!["scope","project","building","floor"].some(De=>we.has(De))){for(const[De,Ye]of new URLSearchParams(G.slice(G.indexOf("?")+1)))we.set(De,Ye);history.replaceState(history.state,"","#home?"+we)}history.pushState(history.state,"",he)}}if(g="",S="all",V=void 0,ne="",q=!1,Ke=!1,te=null,ae.clear(),re=[],be=[],Le="",Ze="",Object.values(A).forEach(G=>G.clear()),Y=[],Ce=[],Te=[],N=ye?se:null,H=!1,ce=!0,f=le,ya(le),de=null,Oe=null,je=null,v=[],tt=[],Ie="",C=ye&&m?m:"all",ve=!1,Z.clear(),ie=1,Fe=0,ut=0,rt&&(rt(),rt=null),Mt(),f.level==="floor"){const G=f.floorId,[he,we,De,Ye]=await Promise.allSettled([t.getFloorDevices(G),t.listAlarms(G),t.listWorkOrders(G),t.listFloorDocs?t.listFloorDocs(G):Promise.resolve([])]);if(j||$e!==D||f.level!=="floor"||f.floorId!==G)return;he.status==="fulfilled"?(Y=Fa(he.value,G,a.scope),ne=G):(Y=[],N=null,H=!1,A.devices.add(G),de=T(he.reason,"该楼层设备")),we.status==="fulfilled"?re=we.value:(Ce=[],A.alarms.add(G),Oe=T(we.reason,"该楼层告警")),De.status==="fulfilled"?be=De.value:(Te=[],A.orders.add(G),je=T(De.reason,"该楼层工单")),R(G),i&&he.status==="rejected"&&(A.alarms.add(G),A.orders.add(G)),tt=Ye.status==="fulfilled"?Ye.value:[],Ze=Ye.status==="rejected"?T(Ye.reason,"楼层文档"):"",de||(Y.some(xe=>xe.id===N)?ye&&se&&(H=!0,fe="canvas"):(N=Y[1]?.id??Y[0]?.id??null,H=!1));const We=()=>!j&&$e===D,pt={device:0,alarm:0,receipt:0,order:0},ct=async xe=>{if(!We())return;const st=xe.type==="control.receipt.updated"?"receipt":xe.type==="alarm.changed"?"alarm":xe.type==="telemetry.updated"||xe.type==="device.connectivity"?"device":null;if(!st)return;const Qe=xe.type==="control.receipt.updated"?ae.get(xe.batchId):void 0;if(st==="receipt"&&(!Qe||Qe.complete))return;const kt=Qe?++Qe.revision:++pt[st],jt=()=>We()&&(Qe?Qe.revision:pt[st])===kt;try{if(xe.type==="control.receipt.updated"){const Nt=await t.getControlBatch(xe.batchId);jt()&&Qe&&Nt.batchId===xe.batchId&&aa(Nt,Qe)}else if(st==="device"){const Nt=await t.getFloorDevices(G);if(!jt())return;Y=Fa(Nt,G,a.scope),ne=G,A.devices.delete(G),de=null,i&&(Oe||A.alarms.delete(G),je||A.orders.delete(G)),R(G)}else{const Nt=await t.listAlarms(G);if(!jt())return;re=Nt,R(G),Oe=null,(!i||!de)&&A.alarms.delete(G)}}catch(Nt){if(!jt())return;st==="device"?(Y=[],ne="",H=!1,i&&(Ce=[],Te=[],A.alarms.add(G),A.orders.add(G)),A.devices.add(G),de=T(Nt,"该楼层设备")):st==="alarm"?(re=[],R(G),A.alarms.add(G),Oe=T(Nt,"该楼层告警")):Le=T(Nt,"控制回执")}jt()&&Dt()};rt=t.subscribeFloorEvents(G,ct,async()=>{if(!We())return;Ke=!1;const[xe,st,Qe]=[++pt.device,++pt.alarm,++pt.order],kt=[...ae.keys()].map(yo=>xt(yo,$e)),[jt,Nt,Va]=await Promise.allSettled([t.getFloorDevices(G),t.listAlarms(G),t.listWorkOrders(G)]);We()&&(xe===pt.device&&(Y=jt.status==="fulfilled"?Fa(jt.value,G,a.scope):[],ne=jt.status==="fulfilled"?G:"",de=jt.status==="rejected"?T(jt.reason,"该楼层设备"):null,de?A.devices.add(G):A.devices.delete(G)),st===pt.alarm&&(re=Nt.status==="fulfilled"?Nt.value:[],Oe=Nt.status==="rejected"?T(Nt.reason,"该楼层告警"):null),Qe===pt.order&&(be=Va.status==="fulfilled"?Va.value:[],je=Va.status==="rejected"?T(Va.reason,"该楼层工单"):null),Oe||i&&de?A.alarms.add(G):A.alarms.delete(G),je||i&&de?A.orders.add(G):A.orders.delete(G),R(G),Dt(),await Promise.all(kt))},()=>{We()&&(Ke=!0,Dt())})}else{H=!1;const G=Ne(f);if(G.length===0)Y=[],Ce=[],Te=[];else{const he=[],we=[],De=[],Ye=[];for(let We=0;We<G.length;We+=4){const pt=await Promise.all(G.slice(We,We+4).map(async ct=>{const[xe,st,Qe]=await Promise.allSettled([t.getFloorDevices(ct.id),t.listAlarms(ct.id),t.listWorkOrders(ct.id)]);return{fl:ct,dRes:xe,aRes:st,wRes:Qe}}));if($e!==D)return;for(const{fl:ct,dRes:xe,aRes:st,wRes:Qe}of pt){const jt=[n.buildings.find(Va=>Va.id===ct.buildingId)?.name??"",ct.name].filter(Boolean).join(" ")||ct.id,Nt=P(ct.id,xe.status==="fulfilled"?xe.value:[],st.status==="fulfilled"?st.value:[],Qe.status==="fulfilled"?Qe.value:[]);i&&xe.status==="rejected"&&(A.alarms.add(ct.id),A.orders.add(ct.id)),xe.status==="fulfilled"?he.push(...Fa(xe.value,ct.id,a.scope)):(A.devices.add(ct.id),Ye.push(`${jt} 设备：${T(xe.reason,"设备")}`)),st.status==="fulfilled"?we.push(...Nt.alarms):(A.alarms.add(ct.id),Ye.push(`${jt} 告警：${T(st.reason,"告警")}`)),Qe.status==="fulfilled"?De.push(...Nt.orders):(A.orders.add(ct.id),Ye.push(`${jt} 工单：${T(Qe.reason,"工单")}`))}}if($e!==D)return;Y=he,Ce=we,Te=De,v=Ye}}ce=!1,Mt()}function Vt(oe){return oe?n.zones.find(Me=>Me.id===oe)?.name??oe:"未分配逻辑区"}function ht(){const oe=g.trim().toLowerCase();return Y.filter(Me=>C!=="all"&&Me.logicalZoneId!==C||S!=="all"&&Me.category!==S?!1:oe?Me.name.toLowerCase().includes(oe)||Me.id.toLowerCase().includes(oe)||Vt(Me.logicalZoneId).toLowerCase().includes(oe):!0)}async function xt(oe,Me){const ye=ae.get(oe);if(!ye||ye.complete)return;const $e=++ye.revision,le=()=>!j&&Me===D&&ye.revision===$e;try{const x=await t.getControlBatch(oe);if(!le())return;if(x.batchId!==oe)throw new Error("回执批次不匹配。");aa(x,ye)}catch(x){le()&&(Le=T(x,"控制回执"))}le()&&Dt()}function aa(oe,Me){if(f.level!=="floor"||oe.floorId!==f.floorId)throw new Error("回执范围不一致，请重新核对。");const ye=new Set(oe.receipts.map($e=>$e.deviceId));if(ye.size!==oe.receipts.length||oe.receipts.some($e=>!Me.ids.has($e.deviceId)||$e.command!==Me.command||$e.targetValue!==Me.value))throw new Error("控制回执与下发对象不一致。");Me.complete=ye.size===Me.ids.size&&oe.receipts.every($e=>["verified_success","rejected","timeout","failed"].includes($e.status)),(!te||(ae.get(te.batchId)?.sequence??0)<=Me.sequence)&&(te=oe,Me.sequence===ee&&(Le=Me.complete?"":"已提交，等待逐设备回执。"));for(const $e of oe.receipts)$e.status!=="verified_success"||!Y.some(le=>le.id===$e.deviceId)||(ge.get($e.deviceId)??0)>Me.sequence||(ge.set($e.deviceId,Me.sequence),$e.command==="device.restore_auto"?z.delete($e.deviceId):z.add($e.deviceId))}async function Qt(oe,Me,ye){if(j||q||f.level!=="floor"||ne!==f.floorId||!s||!oe.length)return;const $e=[...new Set(oe)];if($e.map(G=>Y.find(he=>he.floorId===ne&&he.id===G)).some(G=>!G||!Ma(G,Me))){Le="所选设备未全部开放此控制项。",Dt();return}const x=D,_={sequence:++ee,ids:new Set($e),command:Me,value:ye,revision:0,complete:!1};q=!0,Le="正在提交设备控制…",Dt();try{const G=await t.dispatchControlBatch({floorId:ne,idempotencyKey:crypto.randomUUID(),targets:$e.map(he=>({deviceId:he,command:Me,targetValue:ye}))});if(j||x!==D)return;if(!G.batchId)throw new Error("缺少控制批次号。");aa(G,_),ae.set(G.batchId,_),_.complete||xt(G.batchId,x)}catch(G){if(j||x!==D)return;Le=G instanceof Error?`控制未确认：${G.message}`:"控制未确认，请核对设备状态。"}finally{!j&&x===D&&(q=!1,Dt())}}function Dt(){if(Bs(e,Dt))return;const oe=document.activeElement,Me=oe?.dataset?.role,ye=oe&&"selectionStart"in oe?oe.selectionStart:null,$e=oe&&"selectionEnd"in oe?oe.selectionEnd:null,le=e.querySelector(".pacom-list")?.scrollTop??0;Mt();const x=e.querySelector(".pacom-list");if(x&&(x.scrollTop=le),Me==="search"||Me==="space-search"){const _=e.querySelector(`[data-role="${Me}"]`);_&&(_.focus(),ye!==null&&$e!==null&&_.setSelectionRange(ye,$e))}}function $a(){const oe=e.querySelector('[data-role="canvas-viewport"]');oe&&(oe.style.transform=`translate(${Fe}px, ${ut}px) scale(${ie})`);const Me=e.querySelector('[data-role="zoom-label"]');Me&&(Me.textContent=`${Math.round(ie*100)}%`)}function sa(oe,Me){return`<div class="pacom-directory-empty"><span>${Me?"没有匹配的":"暂无"}${oe}</span>${Me?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function wa(){const oe=f;if(oe.level==="all-projects"){const $e=g.trim().toLowerCase(),le=n.projects.filter(x=>!$e||x.name.toLowerCase().includes($e));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${le.map(x=>{const _=n.buildings.filter(G=>G.projectId===x.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${ze(x.id)}">
                  <div>
                    <div class="pacom-row-title">${ze(x.name)}</div>
                    <div class="pacom-row-sub">${ze(x.city??"")} ｜ 楼宇数量 ${_}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${le.length?"":sa("项目",!!$e)}
        </div>
      `}if(oe.level==="project"){const $e=g.trim().toLowerCase(),le=n.buildings.filter(x=>x.projectId===oe.projectId&&(!$e||x.name.toLowerCase().includes($e)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${le.map(x=>{const _=new Set(ue(x.id).map(Ye=>Ye.id)),G=Y.filter(Ye=>_.has(Ye.floorId)),he=G.filter(Ye=>Ye.connectivity==="online").length,we=ft(x.id),De=G.length?Math.round(he/G.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${ze(x.projectId)}:${ze(x.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${we?"pacom-dot--warning":he>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ze(x.name)}</div>
                      <div class="pacom-row-sub">地上 ${x.aboveFloors} 层 ｜ ${x.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${De!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${De!==null?`在线 ${De}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${le.length?"":sa("楼宇",!!$e)}
        </div>
      `}if(oe.level==="building"){const $e=g.trim().toLowerCase(),le=ue(oe.buildingId).filter(_=>!$e||_.name.toLowerCase().includes($e)),x=n.buildings.find(_=>_.id===oe.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${ze(x?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${le.map(_=>{const G=c(_.id),he=Ce.filter(we=>we.floorId===_.id&&we.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${G?"":"opacity:0.6;"}" data-nav-scope="floor:${ze(oe.projectId)}:${ze(oe.buildingId)}:${ze(_.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${he>0?"pacom-dot--warning":_.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ze(x?.name??"")} ${ze(_.name)}</div>
                      <div class="pacom-row-sub">${_.plan?"2D 平面控图就绪":"暂未上传平面图"}${he>0?` ｜ ${he} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${G&&_.plan?"pacom-badge--online":"pacom-badge--neutral"}">${G?_.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${le.length?"":sa("楼层",!!$e)}
        </div>
      `}if(h==="devices"){const $e=ht(),le=W(),x=Y.filter(_=>Z.has(_.id)&&Ma(_,"lighting.power")).map(_=>_.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${S==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${S==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${S==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${S==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${S==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${$e.length} 台${s&&x.length?` ｜ 已选 ${x.length}`:""}</span>
          </div>
          ${le.length>0&&!de?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${C==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${le.map(_=>`<button type="button" class="pacom-zone-pill ${C===_.id?"is-active":""}" data-filter-zone="${ze(_.id)}">${ze(_.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${de?`<div class="pacom-alert-banner">${ze(de)}</div>`:$e.length===0?sa("设备",!!g.trim()):$e.map(_=>{const G=_.id===N&&H,he=Z.has(_.id),we=Ca(_.connectivity,!!_.hardwareBinding),De=_.connectivity!=="online"?we.label:_.category==="lighting"?`${_.telemetry.dimming?.value??"--"}%`:_.category==="hvac"?`${_.telemetry.setpoint?.value??"--"}°C`:_.category==="sensor"?`${_.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${G?"is-selected":""}">
                          ${s&&Ma(_,"lighting.power")?`<input type="checkbox" name="devCheck-${ze(_.id)}" data-check-device="${ze(_.id)}" ${he?"checked":""} aria-label="勾选 ${ze(_.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${ze(_.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${ze(_.name)}</span>
                              <span class="pacom-row-sub">${ze(Vt(_.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${ze(fr[_.category])}</span>
                            </span>
                            <span class="pacom-badge ${we.cls}">
                              <span class="pacom-dot ${we.dot}"></span>${ze(De)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&x.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${x.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const Me=g.trim().toLowerCase();if(h==="zones"){const $e=W().filter(x=>x.name.toLowerCase().includes(Me)),le={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${$e.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${$e.map(x=>{const _=Y.filter(Ye=>Ye.logicalZoneId===x.id),G=_.filter(Ye=>Ye.connectivity==="online").length,he=_.filter(Ye=>Ye.category==="lighting"||Ye.category==="hvac").length,we=C===x.id,De=le[x.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${we?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${ze(we?"all":x.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${ze(x.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${G}/${_.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${De.temp} ｜ ${De.occ}</div>
                  ${he>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${ze(x.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${ze(x.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${$e.length?"":sa("功能区",!!Me)}
        </div>
      `}const ye=Ce.filter($e=>($e.title+" "+$e.message).toLowerCase().includes(Me));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ye.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Oe?`<div class="pacom-alert-banner">${ze(Oe)}</div>`:ye.length===0?sa("告警",!!Me):ye.map($e=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${ze($e.title)}</strong>
                      <span class="pacom-badge ${$e.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${$e.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${ze($e.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${ze($e.deviceId)}">定位设备</button>
                      ${$e.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${ze($e.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Sa(oe){const Me=f,ye=W().length,$e=Me.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[h]:Me.level==="building"?"搜索楼层…":Me.level==="project"?"搜索楼宇…":"搜索项目…",le=Me.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",me("devices",Y.length)],["zones","区域",ye],["alarms","告警",me("alarms",oe)]].map(([x,_,G])=>`<button type="button" class="pacom-tab" aria-pressed="${h===x}" data-hud-tab="${x}">${_} ${G}</button>`).join("")}
        </div>`:(Me.level==="project"||Me.level==="building")&&oe>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${me("alarms",oe)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Ee("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${$e}" value="${ze(g)}" aria-label="${$e}" />
          </label>
          ${le}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${wa()}</div>
      </aside>
    `}function va(oe){if(r||f.level!=="building"&&f.level!=="floor")return"";const Me=f.buildingId,ye=f.projectId,$e=ue(Me);return!p&&$e.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${p?`<button type="button" class="pacom-elev-item ${f.level==="building"?"is-active":""}" data-nav-scope="building:${ze(ye)}:${ze(Me)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${$e.map(le=>{const x=c(le.id),_=f.level==="floor"&&f.floorId===le.id,G=Ce.filter(we=>we.floorId===le.id&&we.status==="active").length,he=G>0;return`
              <button type="button" class="pacom-elev-item ${_?"is-active":""} ${x?"":"is-locked"}"
                data-nav-scope="floor:${ze(ye)}:${ze(Me)}:${ze(le.id)}"
                title="${ze(le.name)}${x?he?` ｜ ${G} 条告警`:"":"（无权限）"}">
                ${he?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${ze(le.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Rt(oe,Me){const ye=f;if(ye.level==="floor")return de?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Ee("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(ie*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Ee("plus",14)}</button>
        </div>
      `;const $e=Y.length>0?Math.round(oe/Y.length*100):null,le=F?ye.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",x=F?"96.2%":"暂无数据",_=F?String(Math.round(96.2*.45+93.6*.35+($e??100)*.2)):$e!==null?`${$e}%`:"暂无数据",G=F?"健康":"在线率",he=ye.level==="building"?_e(ye.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${$e!==null&&$e>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${G} <strong>${_}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${x}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${le}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Me>0||A.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${me("alarms",Me)}</strong></span>
        </button>
        ${ye.level==="building"&&he?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${ze(ye.projectId)}:${ze(ye.buildingId)}:${ze(he.id)}">进入 ${ze(he.name)} 平面图 →</button>`:""}
      </div>
    `}function nt(oe,Me){const ye=f;if(ye.level==="all-projects")return`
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
            ${n.projects.map((_,G)=>{const he=new Set(n.buildings.filter(xe=>xe.projectId===_.id).map(xe=>xe.id)),we=new Set(n.floors.filter(xe=>he.has(xe.buildingId)).map(xe=>xe.id)),De=Y.filter(xe=>we.has(xe.floorId)),Ye=De.filter(xe=>xe.connectivity==="online").length,We=Ce.filter(xe=>we.has(xe.floorId)&&xe.status==="active").length,pt=[...we].some(xe=>A.devices.has(xe))?"设备数据不完整":De.length>0?`在线 ${Math.round(Ye/De.length*100)}%${We>0?` ｜ 告警 ${We}`:""}`:"暂无设备",ct=O(G,n.projects.length);return`
                <button type="button" class="pacom-pin ${G===0?"is-selected":""}" style="left:${ct.left}%; top:${ct.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${ze(_.id)}">
                  <span class="pacom-dot ${We>0||[...we].some(xe=>A.alarms.has(xe)||A.devices.has(xe))?"pacom-dot--warning":Ye>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${ze(_.name)} ｜ ${pt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ye.level==="project"){const _=n.projects.find(we=>we.id===ye.projectId)??n.projects[0],G=n.buildings.filter(we=>!_||we.projectId===_.id),he=G.map((we,De)=>{const Ye=new Set(ue(we.id).map(Qe=>Qe.id)),We=Y.filter(Qe=>Ye.has(Qe.floorId)),pt=We.filter(Qe=>Qe.connectivity==="online").length,ct=Ce.filter(Qe=>Ye.has(Qe.floorId)&&Qe.status==="active").length,xe=[...Ye].some(Qe=>A.devices.has(Qe))?"设备数据不完整":We.length>0?`在线 ${Math.round(pt/We.length*100)}%${ct>0?` ｜ 告警 ${ct}`:""}`:"暂无设备",st=O(De,G.length);return`
            <button type="button" class="pacom-pin ${De===0?"is-selected":""}" style="left:${st.left}%; top:${st.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${ze(we.projectId)}:${ze(we.id)}">
              <span class="pacom-dot ${ct>0||[...Ye].some(Qe=>A.alarms.has(Qe)||A.devices.has(Qe))?"pacom-dot--warning":pt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${ze(we.name)} ｜ ${xe}</span>
            </button>`}).join("");return _?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${ze(_.imageUrl)}" alt="${ze(_.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${he}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ee("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${ze(_?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传项目俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${G.map(we=>`<button type="button" class="pacom-btn" data-nav-scope="building:${ze(we.projectId)}:${ze(we.id)}">${ze(we.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ye.level==="building"){const _=n.buildings.find(We=>We.id===ye.buildingId),G=_e(ye.buildingId),he=ue(ye.buildingId);if(!_?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ee("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${ze(_?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${he.slice(0,6).map(We=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${ze(ye.projectId)}:${ze(ye.buildingId)}:${ze(We.id)}">${ze(We.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const we=G?Y.filter(We=>We.floorId===G.id):[],De=we.filter(We=>We.connectivity==="online").length,Ye=G&&A.devices.has(G.id)?"设备数据不完整":we.length>0?`在线 ${De}/${we.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${ze(_.imageUrl)}" alt="${ze(_.name)} 整栋实景图" style="max-height:74vh;" />
            ${G?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${ze(ye.projectId)}:${ze(ye.buildingId)}:${ze(G.id)}">
                    <span class="pacom-dot ${wt(G.id)||A.devices.has(G.id)||A.alarms.has(G.id)?"pacom-dot--warning":De>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${ze(_.name)} ${ze(G.name)} ｜ ${Ye}</span>
                  </button>`:""}
          </div>
        </div>
      `}const $e=n.floors.find(_=>_.id===ye.floorId),le=n.buildings.find(_=>_.id===ye.buildingId),x=W();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${de?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${ze(de)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:$e?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Fe}px, ${ut}px) scale(${ie});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${ze($e.plan.imageUrl)}" alt="${ze(le?.name??"楼宇")} ${ze($e.name)} 平面图" />
                  ${cl($e,x,{selectedId:C,action:"filter-zone",detail:_=>{if(qe==="devices")return"";const G=Y.filter(we=>we.floorId===$e.id&&we.logicalZoneId===_.id).map(we=>we.telemetry[qe]).filter(we=>we&&!we.stale);if(qe==="temp"){const we=G.flatMap(De=>typeof De.value=="number"&&De.unit==="°C"?[De.value]:[]);return we.length?`${(we.reduce((De,Ye)=>De+Ye,0)/we.length).toFixed(1)} °C`:"暂无温度数据"}const he=G.flatMap(we=>typeof we.value=="boolean"?[we.value]:[]);return he.length?he.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${Y.filter(_=>_.planPoint).map(_=>{const G=Ce.some(We=>We.deviceId===_.id&&We.status==="active"),he=h==="alarms",we=C!=="all"&&_.logicalZoneId!==C||he&&!G,De=he&&G?"background:var(--pacom-status-critical);":"",Ye=_.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${_.id===N&&H?"is-selected":""} ${_.connectivity==="offline"?"pacom-pin--offline":""} ${we?"pacom-pin--dimmed":""}"
                          style="left:${(_.planPoint.x*100).toFixed(2)}%; top:${Ye.toFixed(2)}%; ${De}"
                          data-pin-device="${ze(_.id)}" title="${ze(_.name)}">
                          <span class="pacom-dot ${G?"pacom-dot--critical":Ca(_.connectivity,!!_.hardwareBinding).dot}"></span>
                          <span>${ze(mr(_))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Ee("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${ze(le?.name??"")} ${ze($e?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent($e?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function vt(){if(f.level!=="floor"||!H)return"";const oe=Y.find(xe=>xe.id===N);if(!oe)return"";const Me=oe.category==="lighting",ye=oe.category==="hvac",$e=Ds(oe,"dimming"),le=typeof $e=="number"?$e:50,x=Ds(oe,"setpoint"),_=typeof x=="number"?x:24,G=z.has(oe.id),he=Ce.filter(xe=>xe.deviceId===oe.id&&xe.status==="active"),we=Te.filter(xe=>xe.deviceId===oe.id&&xe.status!=="closed"),De=oe.hardwareBinding?.gatewayId,Ye=De?Y.find(xe=>xe.id===De)?.name??`已绑定网关（${De}，详情不可见）`:"未绑定上游网关",We=tt,pt=Ca(oe.connectivity,!!oe.hardwareBinding),ct=F?Me?[{label:"当前开关",value:le>0?"开启":"关闭"},{label:"当前亮度",value:`${le}%`},{label:"实时功率",value:le>0?`${Math.round(le*1.4)} W`:"0 W"},{label:"运行模式",value:G?"人工覆盖":"自动策略"}]:ye?[{label:"室内温度",value:`${oe.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${_.toFixed(1)}°C`},{label:"运行工况",value:oe.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:G?"人工覆盖":"自动策略"}]:oe.category==="sensor"?[{label:"实时温度",value:`${oe.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${oe.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${oe.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:oe.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:oe.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:oe.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:oe.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:oe.connectivity==="online"?"18 ms":"--"}]:Object.values(oe.telemetry).map(xe=>({label:xe.label||xe.key,value:Ds(oe,xe.key)===null?"暂无数据":`${xe.value}${xe.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${ze(oe.name)}</h2>
            <div class="pacom-row-sub">${ze(Vt(oe.logicalZoneId))} ｜ ${ze(fr[oe.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${pt.cls}">
              ${pt.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Ee("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Se==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Se==="trend"}" data-drawer-tab="trend">趋势与告警${he.length>0?` (${he.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Se==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Se==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${ct.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${ct.map(xe=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${ze(xe.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${ze(xe.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ye&&F?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${oe.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${ze(oe.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${oe.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${oe.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${oe.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${oe.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${_.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Me||ye?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${G&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${ze(oe.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${oe.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Me?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Ma(oe,"lighting.power")&&!q?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Ma(oe,"lighting.power")&&!q?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${$e===null&&!F?"待选择":`${le}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${le}" data-ctrl-slider="lighting.dimming" ${s&&Ma(oe,"lighting.dimming")&&!q?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Ma(oe,"hvac.power")&&!q?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Ma(oe,"hvac.power")&&!q?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${_-.5}" ${s&&Ma(oe,"hvac.setpoint")&&typeof x=="number"&&!q?"":"disabled"}>-0.5°C</button>
                        <strong>${_.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${_+.5}" ${s&&Ma(oe,"hvac.setpoint")&&typeof x=="number"&&!q?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${te?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${ze(te.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${te.receipts.map(xe=>{const st=pu[xe.status]??{text:xe.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${ze(xe.deviceId)}</strong> ｜ ${ze(xe.command)} → ${ze(xe.targetValue)}</div>
                              ${xe.errorMessage?`<div style="color:var(--pacom-status-critical);">${ze(xe.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${st.badge}">${st.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Se==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Me?"亮度 %":ye?"温度 °C":oe.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${ze(oe.id)}">查看完整时序 →</button>
                </div>
                ${F?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${oe.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Me?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ye?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${he.length===0&&we.length===0?`<div class="pacom-row-sub">${Oe||je?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${he.map(xe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ze(xe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(xe.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${we.map(xe=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${ze(xe.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(xe.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${ze(Ye)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${ze(mr(oe))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${ze(Vt(oe.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Ie?`<div class="pacom-info-banner">${ze(Ie)}</div>`:""}
                ${We.length===0?`<div class="pacom-row-sub">${Ze?ze(Ze):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:We.map(xe=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${ze(xe.name)}">${ze(xe.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${ze(xe.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Ee("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${ze(oe.id)}</code> ｜ v${oe.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${oe.planPoint?`x=${oe.planPoint.x.toFixed(2)}, y=${oe.planPoint.y.toFixed(2)} (图 v${oe.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${oe.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${oe.hardwareBinding?`${oe.hardwareBinding.protocol.toUpperCase()} ｜ ${oe.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function at(oe,Me){const ye=Re==="week",$e=Y.flatMap(x=>{const _=x.telemetry.temp;return x.connectivity==="online"&&_&&!_.stale&&(!_.unit||["°C","℃","C"].includes(_.unit))&&typeof _.value=="number"&&Number.isFinite(_.value)?[_.value]:[]}),le=$e.length?`${Number(($e.reduce((x,_)=>x+_,0)/$e.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ye,periodTitle:ye?"本周运行汇总简报":"今日值班晨报",filename:ye?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:F?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ye?"本周累计节能":"昨日能耗偏差",energyValue:F?ye?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:le,onlineDisplay:me("devices",`${oe}/${Y.length}`),alarmDisplay:me("alarms",Me),offlineCount:me("devices",Y.filter(x=>x.connectivity==="offline").length),overrideCount:Y.filter(x=>z.has(x.id)).length,openWorkOrderCount:me("orders",Te.filter(x=>x.status!=="closed").length)}}function Pa(oe,Me){if(!ve)return"";const ye=at(oe,Me),$e=Ce.filter(le=>le.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${ze(Ue(f))} ${ye.periodTitle}</strong>
            <div class="pacom-row-sub">${ze(ye.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!ye.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${ye.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Ee("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ye.energyLabel}</span><strong style="color:${F?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${ze(ye.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${ze(ye.tempDisplay)} ｜ ${ye.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ye.alarmDisplay} 告警 ｜ ${ye.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ye.overrideCount} 覆盖 ｜ ${ye.openWorkOrderCount} 工单</strong></div>
        </div>
        ${$e.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${$e.map(le=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ze(le.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(le.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function Mt(){if(Bs(e,Mt)||E&&y.deferWhileComposing(Mt))return;if(k.disconnect(),ce){Na(e,"home",{scrollContext:[f],body:`<div class="pacom-workspace-tools">${y.render({placement:"content",tree:n,session:a,scope:f,isOpen:E})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),on();return}if(n.projects.length===0){const x=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Na(e,"home",{scrollContext:[f],body:$n(x,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const oe=Ce.filter(x=>x.status==="active").length,Me=Y.filter(x=>x.connectivity==="online").length,ye=at(Me,oe),$e=[];Oe&&$e.push(Oe),je&&$e.push(je),v.length>0&&$e.push(...v);const le=ye.tempDisplay!=="暂无数据"?`${ye.onlineDisplay} 在线 ｜ ${ye.tempDisplay} ｜ 简报`:`${ye.onlineDisplay} 在线 ｜ 简报`;Na(e,"home",{scrollContext:[f],body:`
          <div class="pacom-workspace-tools">
            ${y.render({placement:"content",tree:n,session:a,scope:f,alarmFloorIds:Array.from(new Set(Ce.filter(x=>x.status==="active").map(x=>x.floorId))),isOpen:E})}
            <div class="pacom-workspace-actions">
              ${de?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${ve}" title="点击查看运行简报">
                      <span class="pacom-dot ${$e.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${ze(le)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${uu}</span>
                    </button>`}
            </div>
            ${Pa(Me,oe)}
          </div>

        ${Ke?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${Le?`<p class="pacom-info-banner" role="status">${ze(Le)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${fe==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${fe==="canvas"}">${f.level==="floor"?"楼层图":f.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${fe}">
          ${Sa(oe)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${$e.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${ze($e.slice(0,3).join("；"))}${$e.length>3?` 等 ${$e.length} 项`:""}
                </div>`:""}
          ${nt()}
          ${va()}
          ${Rt(Me,oe)}
          ${vt()}
          </section>
        </div>
    `}),Wa()}function on(){y.bind(e,{onToggle:()=>{E=!E,E&&(ve=!1),Mt(),E&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{E=!1},onPick:oe=>{Ge(oe,"picker")}})}function xa(){H=!1,V&&(fe=V.pane),Mt();const oe=e.querySelector(".pacom-list");oe&&V&&(oe.scrollTop=V.scrollTop);const Me=V?.attribute??"data-pin-device",ye=V?.value??N,$e=[...e.querySelectorAll("["+Me+"]")].find(x=>x.getAttribute(Me)===ye),le=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");($e?.getClientRects().length?$e:le)?.focus({preventScroll:!0}),V=void 0}function Wa(){on(),e.querySelectorAll("[data-nav-scope]").forEach(le=>{le.addEventListener("click",x=>{if(x.stopPropagation(),le.dataset.navScope){const _=Qi(le.dataset.navScope);_.level==="floor"&&(fe="canvas"),Ge(_)}})}),k.bind(e),e.querySelectorAll("[data-home-pane]").forEach(le=>{le.addEventListener("click",()=>{fe=le.dataset.homePane==="canvas"?"canvas":"list",Mt(),e.querySelector(`[data-home-pane="${fe}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(le=>{le.addEventListener("click",()=>{h=le.dataset.hudTab,g="",Mt(),e.querySelector(`[data-hud-tab="${h}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{g="",Mt(),e.querySelector('[data-role="search"]')?.focus()});const oe=e.querySelector('[data-role="search"]');en(oe,le=>{g=le.currentTarget.value,Dt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",le=>{S=le.currentTarget.value,Mt()}),e.querySelectorAll("[data-filter-zone]").forEach(le=>{le.addEventListener("click",x=>{x.stopPropagation(),C=le.dataset.filterZone??"all",Mt()})});for(const le of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+le+"]").forEach(x=>{x.addEventListener("click",_=>{const G=x.getAttribute(le);!G||!Y.some(he=>he.id===G)||(_.stopPropagation(),V={attribute:le,value:G,pane:le==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},N=G,H=!0,fe="canvas",E=!1,ve=!1,Mt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(le=>{le.addEventListener("change",()=>{const x=le.dataset.checkDevice;x&&(le.checked&&Y.some(_=>_.id===x&&Ma(_,"lighting.power"))?Z.add(x):Z.delete(x),Mt(),[...e.querySelectorAll("[data-check-device]")].find(_=>_.dataset.checkDevice===x)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",xa),e.querySelectorAll("[data-drawer-tab]").forEach(le=>{le.addEventListener("click",()=>{Se=le.dataset.drawerTab??"control",Ie="",Mt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(le=>{le.addEventListener("click",async()=>{const x=le.dataset.drawerDocId??"",_=tt.find(De=>De.id===x);if(!_)return;const G=D,he=N,we=()=>!j&&G===D&&H&&Se==="profile"&&N===he;try{const De=await hc(t,_);if(!we())return;yc(_.name,De.blob),Ie="已下载「"+_.name+"」。"}catch(De){if(!we())return;Ie="附件读取失败。"+(De instanceof Error?De.message:String(De))}Mt()})}),e.querySelectorAll("[data-briefing-period]").forEach(le=>{le.addEventListener("click",()=>{Re=le.dataset.briefingPeriod??"today",Mt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(le=>{le.addEventListener("click",()=>{const x=le.dataset.goAlarmId??"",_=Ce.find(G=>G.id===x)?.floorId;window.location.hash=x&&_?"#alarms?"+new URLSearchParams({alarm:x,floor:_}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(le=>{le.addEventListener("click",()=>{const x=le.dataset.goWoId??"",_=Te.find(G=>G.id===x)?.floorId;window.location.hash=x&&_?"#alarms?"+new URLSearchParams({wo:x,floor:_}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",le=>{const x=le.currentTarget.dataset.releaseOverride;x&&Qt([x],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(le=>{le.addEventListener("click",x=>{x.stopPropagation();const _=le.dataset.zonePower,G=le.dataset.zoneVal==="true";if(!_)return;const he=Y.filter(De=>De.logicalZoneId===_&&De.category==="lighting").map(De=>De.id),we=Y.filter(De=>De.logicalZoneId===_&&De.category==="hvac").map(De=>De.id);he.length?Qt(he,"lighting.power",G):we.length&&Qt(we,"hvac.power",G)})}),e.querySelectorAll("[data-go-alarms]").forEach(le=>{le.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(le=>{le.addEventListener("click",()=>{const x=le.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(x)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(le=>{le.addEventListener("click",()=>{const x=le.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(x)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(le=>{le.addEventListener("click",x=>{x.stopPropagation(),ve=!ve,ve&&(E=!1),Mt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const le=Y.filter(Ye=>Ye.connectivity==="online").length,x=Ce.filter(Ye=>Ye.status==="active").length,_=at(le,x),G=[`PACOM Station ${_.periodTitle}（${Ue(f)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,_.weatherLine,`${_.energyLabel}：${_.energyValue}`,`当前有效测点均温：${_.tempDisplay}`,`设备在线：${_.onlineDisplay}（离线 ${_.offlineCount} 台）`,`待处理告警：${_.alarmDisplay}`,`本次确认人工覆盖：${_.overrideCount} 台 ｜ 未结工单：${_.openWorkOrderCount} 项`].join(`
`),he=new Blob([G],{type:"text/plain;charset=utf-8;"}),we=URL.createObjectURL(he),De=document.createElement("a");De.href=we,De.download=_.filename,De.click(),URL.revokeObjectURL(we)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(le=>{le.addEventListener("click",()=>{if(!N||!le.dataset.ctrlCmd)return;const x=le.dataset.ctrlVal??"",_=x==="true"?!0:x==="false"?!1:Number(x);Qt([N],le.dataset.ctrlCmd,_)})});const Me=e.querySelector("[data-ctrl-slider]");rd(Me),Me?.addEventListener("change",le=>{const x=le.currentTarget;!N||!x.dataset.ctrlSlider||Qt([N],x.dataset.ctrlSlider,Number(x.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(le=>{le.addEventListener("click",()=>{const x=Array.from(Z),_=le.dataset.batchVal??"",G=_==="true"?!0:_==="false"?!1:_;Qt(x,le.dataset.batchCmd,G)})}),e.querySelectorAll("[data-ack-alarm]").forEach(le=>{le.addEventListener("click",async()=>{if(!le.dataset.ackAlarm||f.level!=="floor"||!l||!Ce.some(he=>he.id===le.dataset.ackAlarm)||le.disabled)return;le.disabled=!0;const x=f.floorId,_=D;let G=!1;try{await t.acknowledgeAlarm(le.dataset.ackAlarm,"首页快速确认"),G=!0;const he=await t.listAlarms(x);if(j||_!==D||f.level!=="floor"||f.floorId!==x)return;re=he,R(x),Le="",A.alarms.delete(x),Oe=null,Mt()}catch(he){if(j||_!==D)return;G&&(Oe=T(he,"告警列表"),A.alarms.add(x)),Le=G?"已确认，告警列表刷新失败。":T(he,"告警确认"),Mt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(le=>{le.addEventListener("click",()=>{const x=le.dataset.canvasLayer;x&&(qe=x,Mt())})}),e.querySelectorAll("[data-zoom]").forEach(le=>{le.addEventListener("click",()=>{const x=le.dataset.zoom;x==="in"?ie=Math.min(2.6,Number((ie+.2).toFixed(2))):x==="out"?ie=Math.max(.6,Number((ie-.2).toFixed(2))):(ie=1,Fe=0,ut=0),$a()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",le=>{le.preventDefault();const x=f;if(x.level!=="building"&&x.level!=="floor")return;const _=ue(x.buildingId),G=[...p?[{level:"building",projectId:x.projectId,buildingId:x.buildingId}]:[],..._.map(De=>({level:"floor",projectId:x.projectId,buildingId:x.buildingId,floorId:De.id}))],he=G.findIndex(De=>De.level==="building"?x.level==="building":De.level==="floor"&&x.level==="floor"&&De.floorId===x.floorId);if(he<0)return;const we=Math.max(0,Math.min(G.length-1,he+(le.deltaY>0?1:-1)));we!==he&&G[we]&&Ge(G[we])},{passive:!1});const $e=e.querySelector('[data-role="canvas-stage"]');if($e&&!de){let le=!1,x=!1,_=0,G=0,he=0,we=0;$e.addEventListener("pointerdown",Ye=>{Ye.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(le=!0,x=!1,_=Ye.clientX,G=Ye.clientY,he=Fe,we=ut,$e.classList.add("is-panning"),$e.setPointerCapture?.(Ye.pointerId))}),$e.addEventListener("pointermove",Ye=>{if(!le)return;const We=Ye.clientX-_,pt=Ye.clientY-G;(Math.abs(We)>3||Math.abs(pt)>3)&&(x=!0),Fe=he+We,ut=we+pt,$a()});const De=()=>{le&&(le=!1,$e.classList.remove("is-panning"),!x&&(E||ve)&&(E=!1,ve=!1,Mt()))};$e.addEventListener("pointerup",De),$e.addEventListener("pointercancel",De),$e.addEventListener("wheel",Ye=>{Ye.preventDefault();const We=Ye.deltaY<0?.12:-.12;ie=Math.max(.6,Math.min(2.6,Number((ie+We).toFixed(2)))),$a()},{passive:!1}),$e.addEventListener("dblclick",Ye=>{Ye.target?.closest("button")||(ie=1,Fe=0,ut=0,$a())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",le=>{le.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(E||ve)&&(E=!1,ve=!1,Mt())})}const Pt=oe=>{if(oe.key==="Escape")if(E||ve){const Me=E?"button.pacom-path-trigger":"[data-toggle-briefing]";E=!1,ve=!1,Mt(),e.querySelector(Me)?.focus({preventScroll:!0})}else H&&xa()};return e.addEventListener("keydown",Pt),await Ge(f,"initial"),()=>{j=!0,k.disconnect(),D+=1,rt&&(rt(),rt=null),e.removeEventListener("keydown",Pt)}}const fu=new Set(["lighting","hvac","alarm_rules"]),vr={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},js=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function gu(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function vu(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function br(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function jc(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Es(e){const a=jc(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function bu(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function hr(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":bu(e)}function hu(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function yu(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function $u(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function yr(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Ls={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function wu(e,t,a){let n=nn();const s=ho();let l=!1;const i=await t.getSpatialTree(),c=Oa(i,a.scope);let u=yr(c,n),w=u.projectId,p=u.scopeFloorIds,r=u.defaultCreateFloorId,f=u.scopeLabel,h=[],k=Ls,y=[];const E=new Map,g=new Set,S=new Map;function C(){g.clear(),S.forEach(ae=>ae()),S.clear()}let $=0,K=!1,U=!1,Q="",se="manual",m="balanced",N="all",H=null,V="",fe=!1,Se="",Ie="",ve=!1,Re=!1,qe="all",F=null,z="",Z="";const Y=t.mode==="demo",Ce=new Set,Te=new Map;let tt=0,te="",de=Y?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Oe=Y?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],je=Y?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let v=[];function D(){return r?E.get(r)??[]:[]}function ne(){return Y?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${k.calendar.workdayStart} – ${k.calendar.workdayEnd}（节假日跳过）`,scope:`${f} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${f} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${k.calendar.nightGuardStart} – 次日 ${k.calendar.nightGuardEnd}`,scope:`${f} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let ce=[];async function Le(){const ae=++$,ge=[...p],re=w;U=!0,C();let be=!1;const[R,A,me]=await Promise.all([Promise.allSettled(ge.map(Ke=>t.listScenes(Ke))),re?t.getRuntimeSettings(re).catch(()=>(be=!0,Ls)):Promise.resolve(Ls),Promise.allSettled(ge.map(Ke=>t.getFloorDevices(Ke)))]);if(K||ae!==$)return;Ce.clear();const P=[];re&&(A.projectId!==re||A.rules.some(Ke=>Ke.projectId!==re))&&(be=!0),tt=R.filter(Ke=>Ke.status==="rejected").length,be&&P.push("项目策略读取失败");const ie=new Map;R.forEach((Ke,rt)=>{const j=ge[rt];Ke.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&me[rt]?.status==="rejected"&&tt++,Ke.status==="rejected"&&P.push(`${c.floors.find(W=>W.id===j)?.name??j} 场景读取失败`);const T=me[rt],O=new Set(Fa(T?.status==="fulfilled"?T.value:[],j,a.scope).map(W=>W.id));if(Ke.status==="fulfilled")for(const W of Ke.value)W.floorId!==j||a.scope.allowedZoneIds?.length&&!W.actions.every(ue=>O.has(ue.deviceId))||ie.has(W.id)||ie.set(W.id,W)}),h=Array.from(ie.values()),k=be?Ls:A,Q=be?"":re,E.clear();const Fe=[];ge.forEach((Ke,rt)=>{const j=me[rt];j?.status!=="fulfilled"&&(Ce.add(Ke),P.push(`${c.floors.find(O=>O.id===Ke)?.name??Ke} 设备读取失败`));const T=j?.status==="fulfilled"?Fa(j.value,Ke,a.scope):[];E.set(Ke,T),Fe.push(...T)}),y=Fe,te=P.join("；"),(!r||!ge.includes(r))&&(r=u.defaultCreateFloorId);const ut=D();v=[Es(ut[0])],ce=ne(),U=!1;for(const[Ke,rt]of Te)ge.includes(rt.scene.floorId)?Ze(Ke,rt.scene.floorId,ae):Te.delete(Ke)}function Ze(ae,ge,re){const be=async R=>{const A=Te.get(R);if(K||re!==$||!A||A.scene.floorId!==ge)return;const me=++A.revision,P=()=>!K&&re===$&&Te.get(R)===A&&A.revision===me;try{const ie=await t.getControlBatch(R);if(!P())return;if(ie.batchId!==R)throw new Error("返回的回执批次不一致。");const Fe=hr(ie,A.scene),ut=Oe.find(Ke=>Ke.batchId===R);ut&&(ut.status=Fe),H?.batchId===R&&(H=ie),Fe!=="pending"&&(Te.delete(R),[...Te.values()].some(Ke=>Ke.scene.floorId===ge)||(S.get(ge)?.(),S.delete(ge),g.delete(ge)))}catch(ie){if(!P())return;Z=ie instanceof Error?ie.message:"回执读取失败。"}q()};if(!S.has(ge)){const R=t.subscribeFloorEvents(ge,A=>{A.type==="control.receipt.updated"&&be(A.batchId)},()=>{g.delete(ge);for(const[A,me]of Te)me.scene.floorId===ge&&be(A)},()=>{!K&&re===$&&(g.add(ge),q())});S.set(ge,R)}be(ae)}await Le();function q(){if(Bs(e,q)||l&&s.deferWhileComposing(q))return;const ae=V.trim().toLowerCase(),ge=ae?h.filter(j=>`${j.name} ${j.description}`.toLowerCase().includes(ae)):h,re=k.rules.filter(j=>fu.has(j.category)),be=N==="all"?re:N==="cbm"?[]:re.filter(j=>j.category===N),R=N==="all"||N==="cbm",A=qe==="issues"?Oe.filter(j=>j.status!=="verified"):Oe,me=js.find(j=>j.id===m)??js[1],P=a.scope.canControlDevices,ie=a.scope.canEditScenes,Fe=a.scope.canEditSettings,ut=a.scope.activeOverrides.find(j=>j.module==="settings"&&j.status==="active");Na(e,"scenes",{scrollContext:[se,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:c,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${se==="rules"?Fe?ut?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${Y?`<button type="button" class="pacom-badge ${de.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${de.length>0?`人工覆盖中：${de.length} 台 ${Ee("chevron-down",12)}`:`全部自动托管 ${Ee("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Re?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Oe.length}）</button>
              ${se==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${ie?"":"disabled"}>${fe?"收起表单":"+ 新建场景"}</button>`:se==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${ve?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${de.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Ee("x",16)}</button>
              </div>
              ${de.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':de.map(j=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(j.name)}</div>
                            <div class="pacom-row-sub">${o(j.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(j.id)}" ${P?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${de.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${P?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${se==="manual"}" data-scene-tab="manual">快捷场景${tt===0?`（${h.length}）`:tt<p.length?`（已读 ${h.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${se==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${se==="rules"}" data-scene-tab="rules">条件联动（${re.length+je.length}）</button>
          </nav>

        ${Re?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Ee("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${qe==="all"}" data-log-filter="all">全部（${Oe.length}）</button>
                  <button class="pacom-tab" aria-pressed="${qe==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${A.length} 条</span>
              </div>
              ${!Y&&!A.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${A.map(j=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${o(j.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${o(j.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${o(j.action)} ｜ ${o(j.at)}</span>
                      </div>
                      <span class="pacom-badge ${j.status==="verified"?"pacom-badge--online":j.status==="pending"?"pacom-badge--accent":j.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${j.status==="verified"?"回读确认":j.status==="pending"?"等待回读":j.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${z?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(z)}</span></div>`:""}
          ${g.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${te?`<div class="pacom-alert-banner" role="status">${o(te)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${Z?`<div class="pacom-alert-banner">${o(Z)}</div>`:""}

          ${se==="manual"?`
              ${H?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o(H.batchId)}</span>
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
                            ${H.receipts.map(j=>`
                                <tr>
                                  <td><code style="font-size:12px;">${o(j.deviceId)}</code></td>
                                  <td>${o(j.command)}</td>
                                  <td>${o(String(j.targetValue))}${j.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(j.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${j.status==="verified_success"?"pacom-badge--online":j.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${o(j.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${fe?(()=>{const j=D();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${U?"disabled":""}>
                                <option value="" disabled ${r?"":"selected"}>选择目标楼层</option>
                                ${p.map(T=>`<option value="${o(T)}" ${T===r?"selected":""}>${o(yu(c,T))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o(Se)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(Ie)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${v.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${U||j.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${j.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':v.map((T,O)=>{const W=j.find(_e=>_e.id===T.deviceId)??j[0],ue=jc(W);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${O}" data-draft-dev="${O}" aria-label="目标设备" ${U?"disabled":""}>
                                ${j.map(_e=>`<option value="${o(_e.id)}" ${_e.id===T.deviceId?"selected":""}>${o(_e.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${O}" data-draft-cmd="${O}" aria-label="执行指令" ${U?"disabled":""}>
                                ${ue.map(_e=>`<option value="${_e.value}" ${T.command===_e.value?"selected":""}>${o(_e.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${O}" data-draft-val="${O}" value="${o(T.targetValue)}" placeholder="目标值" aria-label="目标值" ${U?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${O}" ${v.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!ie||U||!r||j.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(V)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${tt?"已读取的场景":`共 ${ge.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ge.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${tt?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ge.map(j=>{const T=gu(j),O=j.actions.slice(0,3).map(W=>{const ue=y.find(Ne=>Ne.id===W.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??W.deviceId,_e=W.command==="lighting.dimming"?`亮度 ${W.targetValue}%`:W.command==="hvac.setpoint"?`设温 ${W.targetValue}°C`:W.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(ue)} → ${o(_e)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(j.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${T.map(W=>`<span class="pacom-badge pacom-badge--accent">${o(W)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${j.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(j.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${O}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(j.lastExecutedAt?j.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(j.id)}" ${P?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:se==="schedule_oss"?Y?`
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
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${de.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${js.map(j=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${m===j.id}" data-oss-mode="${j.id}" ${P?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${j.title}</strong>
                          <span class="pacom-badge ${m===j.id?"pacom-badge--online":"pacom-badge--neutral"}">${m===j.id?"当前生效":j.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${j.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${j.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${o(f)} 自动排程时间表</h2>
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
                          ${ce.map(j=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(j.name)}</span>
                                    ${j.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(j.windowLabel)}</div>
                                </td>
                                <td>${vu(j.startHour,j.endHour,j.enabled)}</td>
                                <td><span class="pacom-row-sub">${o(j.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${j.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${j.enabled}"
                                      aria-label="切换排程 ${o(j.name)}"
                                      data-toggle-schedule="${o(j.id)}"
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(j=>{const T=j==="all"?"全部":vr[j]??j,O=j==="all"?re.length+je.length:j==="cbm"?je.length:re.filter(W=>W.category===j).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${N===j}" data-rule-cat="${j}">
                              <span>${T}</span><span class="pacom-count-num">${O}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${be.map(j=>{const T=F===j.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(vr[j.category]??j.category)}</span>
                                  <span>${o(j.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${j.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o(j.summary)} ｜ 范围：${o(j.scopeLabel)} ｜ 回执：${o(j.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o(j.id)}">${T?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${j.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${j.enabled?"true":"false"}"
                                  aria-label="切换 ${o(j.name)}"
                                  data-toggle-strategy-rule="${o(j.id)}"
                                  data-rule-ver="${j.version}"
                                  data-rule-next="${!j.enabled}"
                                  ${Fe?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${T?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${Y?`<div><strong>IF 触发条件：</strong>${j.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":j.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o(j.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o(j.scopeLabel)} ｜ 当前版本：v${j.version} ｜ 最近同步：${o(j.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${R?je.map(j=>{const T=Math.min(100,Math.round(j.runtimeHours/j.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o(j.name)}</span>
                                      <span class="pacom-badge ${T>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${j.runtimeHours} / ${j.thresholdHours} h（${T}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${T}%; background:${T>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o(j.equipment)} ｜ 上次重置：${o(j.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${j.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${j.enabled}" data-toggle-cbm="${o(j.id)}" aria-label="切换 ${o(j.name)}" ${Fe?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,q(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:j=>{n=j,u=yr(c,j),w=u.projectId,p=u.scopeFloorIds,r=u.defaultCreateFloorId,f=u.scopeLabel,H=null,Y||(Oe.length=0),Te.clear(),te="",z="",Z="",U=!0,q(),Le().then(()=>q())}}),e.querySelectorAll("[data-scene-tab]").forEach(j=>{j.addEventListener("click",()=>{se=j.dataset.sceneTab??"manual",z="",q()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(j=>{j.addEventListener("click",()=>{ve=!ve,q()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{P&&(de=[],z="已释放全部人工覆盖设备，自动节能策略已恢复托管。",q())}),e.querySelectorAll("[data-release-one]").forEach(j=>{j.addEventListener("click",()=>{if(!P)return;const T=j.dataset.releaseOne;de=de.filter(O=>O.id!==T),z="已恢复该设备的自动策略托管。",q()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(j=>{j.addEventListener("click",()=>{Re=!Re,q()})}),e.querySelectorAll("[data-log-filter]").forEach(j=>{j.addEventListener("click",()=>{qe=j.dataset.logFilter??"all",q()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{H=null,q()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(j=>{j.addEventListener("click",()=>{if(!P)return;const T=j.dataset.ossMode;if(!T)return;m=T;const O=js.find(W=>W.id===T);z=`已切换至「${O?.title??T}」模式（明日预测启动 ${O?.predictedStart??""}）。`,q()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(j=>{j.addEventListener("click",()=>{if(!P)return;const T=j.dataset.toggleSchedule,O=ce.find(W=>W.id===T);O&&(O.enabled=!O.enabled,z=`排程「${O.name}」已${O.enabled?"恢复启用":"临时暂停"}。`,q())})}),e.querySelectorAll("[data-rule-cat]").forEach(j=>{j.addEventListener("click",()=>{N=j.dataset.ruleCat??"all",q()})}),e.querySelectorAll("[data-expand-rule]").forEach(j=>{j.addEventListener("click",()=>{const T=j.dataset.expandRule??null;F=F===T?null:T,q()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(j=>{j.addEventListener("click",()=>{if(!Fe)return;const T=je.find(O=>O.id===j.dataset.toggleCbm);T&&(T.enabled=!T.enabled,z=`工时维保规则「${T.name}」已${T.enabled?"启用":"停用"}。`,q())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(j=>{j.addEventListener("click",async()=>{const T=w,O=$,W=j.dataset.toggleStrategyRule,ue=k.rules.find(_e=>_e.id===W&&_e.projectId===T);if(!(!Fe||!ue||U||Q!==T||n.level==="all-projects")){Z="";try{if(await t.toggleRuntimeRule(ue.id,j.dataset.ruleNext==="true",ue.version),K||O!==$)return;const _e=await t.getRuntimeSettings(T);if(K||O!==$)return;if(_e.projectId!==T||_e.rules.some(Ne=>Ne.projectId!==T))throw new Error("返回的规则范围与当前项目不一致。");k=_e,z="条件联动规则已更新。"}catch(_e){if(K||O!==$)return;Z=_e instanceof Error?_e.message:String(_e)}q()}})}),e.querySelectorAll("[data-toggle-create]").forEach(j=>{j.addEventListener("click",()=>{!ie&&!fe||(fe=!fe,q())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",j=>{const T=j.currentTarget.value;if(p.includes(T)){r=T;const O=D();v=[Es(O[0])],Z="",q()}});const Ke=e.querySelector('[data-role="new-scene-form"]');Ke?.querySelector('input[name="name"]')?.addEventListener("input",j=>{Se=j.currentTarget.value}),Ke?.querySelector('input[name="description"]')?.addEventListener("input",j=>{Ie=j.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!ie||U)return;const j=D();v.push(Es(j[0])),q()}),e.querySelectorAll("[data-del-draft-action]").forEach(j=>{j.addEventListener("click",()=>{if(!ie)return;const T=Number(j.dataset.delDraftAction);v.length>1&&(v.splice(T,1),q())})}),e.querySelectorAll("[data-draft-dev]").forEach(j=>{j.addEventListener("change",()=>{if(!ie)return;const T=v[Number(j.dataset.draftDev)];if(!T)return;T.deviceId=j.value;const O=D().find(W=>W.id===j.value);if(O&&!br(O,T.command).ok){const W=Es(O);T.command=W.command,T.targetValue=W.targetValue}q()})}),e.querySelectorAll("[data-draft-cmd]").forEach(j=>{j.addEventListener("change",()=>{if(!ie)return;const T=v[Number(j.dataset.draftCmd)];T&&(T.command=j.value)})}),e.querySelectorAll("[data-draft-val]").forEach(j=>{j.addEventListener("change",()=>{if(!ie)return;const T=v[Number(j.dataset.draftVal)];T&&(T.targetValue=j.value)})});const rt=e.querySelector("[data-scene-search]");en(rt,j=>{const T=j.currentTarget,O=T.selectionStart??T.value.length;V=T.value,q();const W=e.querySelector("[data-scene-search]");W&&(W.focus(),W.setSelectionRange(O,O))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Le().then(q)),e.querySelectorAll("[data-exec-scene]").forEach(j=>{j.addEventListener("click",async()=>{if(!P)return;Z="";const T=h.find(W=>W.id===j.dataset.execScene),O=$;try{if(!T||U||Ce.has(T.floorId)||j.disabled)return;j.disabled=!0;const W=await t.executeScene(T.id);if(K||O!==$)return;const ue=hr(W,T);ue==="pending"&&(Te.set(W.batchId,{scene:T,revision:0}),Ze(W.batchId,T.floorId,O)),H=W,T.lastExecutedAt=W.createdAt,Oe.unshift({id:`cmd-${Date.now()}`,batchId:H.batchId,at:"刚刚",source:"快捷场景",device:T?.name??"快捷场景",action:`${H.receipts.length} 台设备联动下发`,status:ue}),q()}catch(W){if(K||O!==$)return;Z=W instanceof Error?W.message:String(W),q()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async j=>{if(j.preventDefault(),!ie||U)return;const T=new FormData(j.currentTarget);Se=String(T.get("name")??Se),Ie=String(T.get("description")??Ie),Z="";const O=r,W=O?$u(c,O):"";if(!W||!O||!p.includes(O)){Z="当前无可用的已授权项目或楼层，无法创建场景。",q();return}const ue=D(),_e=[];for(let Ne=0;Ne<v.length;Ne++){const Ue=v[Ne];if(!Ue.deviceId){Z=`第 ${Ne+1} 条动作未选择有效目标设备。`,q();return}const ft=ue.find(Ge=>Ge.id===Ue.deviceId);if(!ft||ft.floorId&&ft.floorId!==O){Z=`第 ${Ne+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,q();return}const wt=br(ft,Ue.command);if(!wt.ok){Z=`第 ${Ne+1} 条动作指令与设备能力不匹配：${wt.error}`,q();return}const mt=hu(Ue.command,Ue.targetValue);if(!mt.ok){Z=`第 ${Ne+1} 条动作参数无效：${mt.error}`,q();return}_e.push({deviceId:Ue.deviceId,command:Ue.command,targetValue:mt.value})}try{await t.createScene({projectId:W,floorId:O,name:Se,description:Ie,actions:_e}),Se="",Ie="",await Le(),fe=!1,z=`快捷场景已保存（共绑定 ${_e.length} 条联动动作）。`,q()}catch(Ne){Z=Ne instanceof Error?Ne.message:String(Ne),q()}})}q();const ee=()=>{K||(K=!0,window.removeEventListener("hashchange",ee),$+=1,C())};return window.addEventListener("hashchange",ee,{once:!0}),ee}function Su(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${Ee("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const $r={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function Ao(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function xu(e,t,a){let n="calendar",s=nn();const l=ho();let i=!1;const c=Oa(await t.getSpatialTree(),a.scope);function u(qe){return qe.level!=="all-projects"&&c.projects.some(F=>F.id===qe.projectId)?qe.projectId:""}function w(qe=""){return{projectId:qe,calendar:{projectId:qe,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function p(qe){const F=c.projects.find(tt=>tt.id===qe)?.name??"当前项目",Z=c.buildings.filter(tt=>tt.projectId===qe)[0],Y=Z?c.floors.find(tt=>tt.buildingId===Z.id):void 0,Ce=Z?`${F} / ${Z.name}`:F,Te=Z&&Y?`${Z.name} ${Y.name}`:Ce;return[{id:"nr-1",groupName:"暖通运维组",scope:Ce,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Te,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${F}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let r=u(s),f="",h=0,k=!1,y="",E=w(""),g=E.calendar.workdayStart,S=E.calendar.workdayEnd,C=!0,$=[];const K=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let U="flat";const Q=t.mode!=="demo",se={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},m={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},N={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},H={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let V=p(r),fe="",Se="";async function Ie(qe,F=!0){const z=++h;if(r=qe,f="",k=!!qe,y="",$=[],fe="",Se="",V=p(qe),!qe){E=w(""),g=E.calendar.workdayStart,S=E.calendar.workdayEnd,k=!1,Re();return}F&&Re();try{const Z=await t.getRuntimeSettings(qe);if(z!==h||r!==qe)return;E={...Z,projectId:qe,calendar:{...Z.calendar,projectId:qe}},f=qe,g=E.calendar.workdayStart,S=E.calendar.workdayEnd,k=!1,Re()}catch(Z){if(z!==h||r!==qe)return;const Y=La(Z);f="",E=w(""),k=!1,y=Y.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${Y.detail}`,Re()}}function ve(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(F=>{const z=$r[F];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===F}" data-stab="${F}">
                  ${Ee(z.icon,16)}
                  <span>${z.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Re(){if(i&&l.deferWhileComposing(Re))return;const qe=!!r&&!k&&!y&&f===r&&E.projectId===r,F=a.scope.canEditSettings&&qe,z=a.scope.activeOverrides.find(te=>te.module==="settings"&&te.status==="active"),Z=c.projects.find(te=>te.id===r)?.name??"当前项目",Y=qe?E.rules.filter(te=>te.category==="weather_area"):[],Ce=qe?E.rules.filter(te=>te.category==="metering_carbon"):[],Te=qe?E.rules.filter(te=>te.category==="templates"):[],tt=$r[n];Na(e,"settings",{scrollContext:[n,r,s],menu:ve(),status:k?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?z?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${tt.label}</h2>
                <p class="pacom-unified-subtitle">${tt.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:c,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${z?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${z.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(z.approvedBy)} ｜ 到期自动收回：${o(z.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(z.reason)}</span>
                      </div>
                    </div>`:""}
              ${fe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(fe)}</span></div>`:""}
              ${y?`<div class="pacom-alert-banner">${o(y)}</div>`:""}
              ${Se?`<div class="pacom-alert-banner">${o(Se)}</div>`:""}

              ${r?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${qe?`版本 v${E.calendar.version}`:k?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(g)}" aria-label="工作日上班时间" ${F?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(S)}" aria-label="工作日下班时间" ${F?"":"disabled"} />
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
${Q?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${C?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${C}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${F?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${qe?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${F?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Q?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${K.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${K.map(te=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(te.date)}</span><span class="pacom-badge pacom-badge--accent">${o(te.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(te.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(te.id)}" ${F?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${F?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${F?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${F?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${F?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${$.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${$.length} 条</span>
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
                                ${$.map(te=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(te.ruleName)}</div>
                                        ${te.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(te.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(te.beforeWindow)}</td>
                                      <td><strong>${o(te.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${te.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${te.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:Q?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?Ao([...Y,...Ce],F):n==="guardrails"?Ao(Te,F):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!F||Q?"disabled":""}>
                              <option value="regional_station" ${se.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${se.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(Z)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(se.billingArea)}" aria-label="计费面积" ${F?"":"disabled"} />
                          </div>
                        </div>
                        ${Ao(Y,F)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${U==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${U==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${U==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(se.tariffYuan)}" aria-label="综合电价" ${F?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(se.tariffPeak)}" aria-label="峰段电价" ${F?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(se.tariffFlat)}" aria-label="平段电价" ${F?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(se.tariffValley)}" aria-label="谷段电价" ${F?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${F?"":"disabled"}>
                              <option value="0.5271" ${se.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${se.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Ao(Ce,F)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${Q?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!F||Q?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(m.minTemp)}" aria-label="最低设定温度" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(m.maxTemp)}" aria-label="最高设定温度" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${F?"":"disabled"}>
                                <option value="2h" ${m.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${m.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${m.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${m.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(m.readbackTimeoutSec)}" aria-label="回读超时阈值" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${Q?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!F||Q?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Ao(Te,F)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(H.dailyDigestTime)}" aria-label="每日简报发送时间" ${F?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${H.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${F?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${H.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${F?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(N.delayMin)}" aria-label="自动派单延迟分钟数" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${N.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${F?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${F?"":"disabled"}>
                                <option value="暖通运维组" ${N.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${N.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${N.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${N.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${F?"":"disabled"}>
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
                                ${V.map(te=>`
                                    <tr>
                                      <td><strong>${o(te.groupName)}</strong></td>
                                      <td>${o(te.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(te.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(te.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${te.enabled}" data-toggle-nr="${o(te.id)}" aria-label="切换 ${o(te.groupName)} 通知规则" ${F?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:c.projects.length?Su(c):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Re(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:te=>{s=te;const de=u(te);if(de!==r||!qe){Ie(de,!0);return}Re()}}),e.querySelectorAll("[data-stab]").forEach(te=>{te.addEventListener("click",()=>{n=te.dataset.stab??"calendar",fe="",Se="",Re()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!F||Q||(C=!C,fe=`法定节假日自动跳过已${C?"开启":"关闭"}。`,Re())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",te=>{if(te.preventDefault(),!F||Q)return;const de=new FormData(te.currentTarget);K.push({id:`sd-${Date.now()}`,date:String(de.get("date")??""),label:String(de.get("label")??""),mode:String(de.get("mode")??"保持工作日工况")}),fe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Re()}),e.querySelectorAll("[data-del-sd]").forEach(te=>{te.addEventListener("click",()=>{if(!F||Q)return;const de=K.findIndex(Oe=>Oe.id===te.dataset.delSd);de>=0&&K.splice(de,1),Re()})}),e.querySelectorAll("[data-tariff-mode]").forEach(te=>{te.addEventListener("click",()=>{U=te.dataset.tariffMode??"flat",Re()})}),e.querySelectorAll("[data-energy-field]").forEach(te=>{te.addEventListener("change",()=>{if(!F||Q)return;const de=te.dataset.energyField;de&&(se[de]=te.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!F||Q||(fe=U==="flat"?`能耗计费与气象口径已保存（面积 ${se.billingArea} m² ｜ 综合电价 ¥${se.tariffYuan}/kWh ｜ 因子 ${se.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${se.tariffPeak} / 平 ¥${se.tariffFlat} / 谷 ¥${se.tariffValley}）。`,Re())}),e.querySelectorAll("[data-guard-field]").forEach(te=>{te.addEventListener("change",()=>{if(!F||Q)return;const de=te.dataset.guardField;de&&(m[de]=te.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!F||Q||(fe=`控制保护参数已保存（温区 ${m.minTemp}–${m.maxTemp}°C ｜ 超时 ${m.readbackTimeoutSec}s）。`,Re())}),e.querySelectorAll("[data-auto-wo]").forEach(te=>{te.addEventListener("change",()=>{if(!F)return;const de=te.dataset.autoWo;de&&(N[de]=te.value),fe="超时自动派单配置已更新。",Re()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(te=>{te.addEventListener("click",()=>{if(!F)return;const de=te.dataset.toggleAutowo;de&&(N[de]=!N[de],fe="自动派单保护策略已更新。",Re())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",te=>{F&&(H.dailyDigestTime=te.currentTarget.value,fe=`每日晨间简报发送时刻已更新为 ${H.dailyDigestTime}。`,Re())}),e.querySelectorAll("[data-notify-key]").forEach(te=>{te.addEventListener("click",()=>{if(!F)return;const de=te.dataset.notifyKey;de&&(H[de]=!H[de],fe="消息通知偏好已更新。",Re())})}),e.querySelectorAll("[data-toggle-nr]").forEach(te=>{te.addEventListener("click",()=>{if(!F)return;const de=V.find(Oe=>Oe.id===te.dataset.toggleNr);de&&(de.enabled=!de.enabled,fe=`工作组「${de.groupName}」的分流推送规则已${de.enabled?"启用":"停用"}。`,Re())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",te=>{F&&(g=te.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",te=>{F&&(S=te.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!qe||!r)return;const te=h,de=r;Se="";try{const Oe=await t.previewCalendarImpact(de,g,S);if(te!==h||r!==de)return;$=Oe,Re()}catch(Oe){if(te!==h||r!==de)return;Se=Oe instanceof Error?Oe.message:String(Oe),Re()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!F||!r||f!==r||E.projectId!==r)return;const te=h,de=r,Oe=E.calendar.version;Se="";try{const je=await t.saveWorkCalendar(de,g,S,Oe);if(te!==h||r!==de)return;E={...E,calendar:{...je,projectId:de}},g=je.workdayStart,S=je.workdayEnd,fe=`工作时间配置已保存至 v${je.version}（工作日 ${je.workdayStart}–${je.workdayEnd}）`,$=[],Re()}catch(je){if(te!==h||r!==de)return;Se=je instanceof Error?je.message:String(je),Re()}}),e.querySelectorAll("[data-toggle-rule]").forEach(te=>{te.addEventListener("click",async()=>{if(!F||!r||f!==r||E.projectId!==r)return;const de=te.dataset.toggleRule,Oe=E.rules.find(D=>D.id===de);if(!Oe)return;const je=h,v=r;Se="";try{if(await t.toggleRuntimeRule(de,te.dataset.ruleNext==="true",Oe.version),je!==h||r!==v)return;const D=await t.getRuntimeSettings(v);if(je!==h||r!==v)return;E={...D,projectId:v,calendar:{...D.calendar,projectId:v}},f=v,fe="策略状态与版本回执已更新。",Re()}catch(D){if(je!==h||r!==v)return;Se=D instanceof Error?D.message:String(D),Re()}})})}await Ie(r,!1)}const wr="pacom.web.sidebar.collapsed",ku=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Mi=[{id:"home",label:_a.home,icon:"building-2"},{id:"analysis",label:_a.analysis,icon:"chart-column"},{id:"alarms",label:_a.alarms,icon:"triangle-alert"},{id:"scenes",label:_a.scenes,icon:"sparkles"},{id:"settings",label:_a.settings,icon:"settings-2"},{id:"deployment",label:_a.deployment,icon:"network"}];function _i(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(_a,e)?e:"home"}function Ut(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Tn=new WeakMap;function Cu(e){Tn.get(e)?.()}async function qu(e,t,a,n,s,l){Tn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:c}=ld(t);let u=a;const w=new Map;let p=_i(),r=ta.persistent.getItem(wr)==="1";const f=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",h=window.matchMedia("(max-width: 850px)");let k=!1,y=!1,E=!1,g="",S=!1,C=!1,$=!1;Tn.set(e,()=>{$=!0,c(),Tn.delete(e)});function K(T){return u.orgId||u.orgName?[{id:u.orgId??"org-current",name:u.orgName??"当前机构",projectCount:T}]:u.scope.deploymentAccess==="project-directory"||T===0&&u.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:T}]}const U=()=>u.scope.deploymentAccess==="project-directory";let Q=!U()&&i.listOrganizations?await i.listOrganizations().catch(()=>K(u.scope.allowedProjectIds.length)):K(u.scope.allowedProjectIds.length);if($)return;let se=i.getActiveOrganizationId?.()||Q[0]?.id||"",m="",N=!1,H=null,V=0,fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function Se(T){return u.scope.visibleModules.includes(T)}function Ie(){if(Se(p))return;const T=Mi.find(O=>Se(O.id));if(!T&&!Se("account"))throw new Error("当前账号没有可访问的工作区。");p=T?.id??"account",history.replaceState(null,"","#"+p)}Ie();function ve(){return Q.find(T=>T.id===se)??Q[0]??{id:u.orgId??"",name:u.orgName??"暂无机构信息",projectCount:0}}function Re(T){if(i.mode==="demo"&&T.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const O=T.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ut(O)}</span>`}async function qe(T,O=F){if(!U()&&i.listOrganizations){const W=await i.listOrganizations().catch(()=>K(T??u.scope.allowedProjectIds.length));if(O!==F||C||$)return;Q=W,se=i.getActiveOrganizationId?.()||Q[0]?.id||""}else Q=K(T??u.scope.allowedProjectIds.length),se=Q[0]?.id??""}let F=0,z="loading",Z=[],Y=[],Ce=new Map;async function Te(){if(C||$)return;const T=++F;z="loading";let O=!1;const W=ue=>ue.catch(()=>(O=!0,[]));Z=[],Y=[],Ce=new Map,fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const ue=Oa(await i.getSpatialTree(),u.scope);if(T!==F)return;const _e=new Map(ue.projects.map(ht=>[ht.id,ht.name])),Ne=new Map(ue.buildings.map(ht=>[ht.id,[_e.get(ht.projectId),ht.name].join(" / ")]));if(U()){const ht=(xt,aa,Qt,Dt,$a)=>({id:xt,title:aa,category:Qt,hash:"#deployment?sec="+Dt+"&scope="+encodeURIComponent($a)});Y=[...ue.projects.map(xt=>ht(xt.id,xt.name,"项目","projects","project:"+xt.id)),...ue.buildings.map(xt=>ht(xt.id,Ne.get(xt.id),"楼宇","buildings","building:"+xt.projectId+":"+xt.id)),...ue.floors.map(xt=>{const aa=ue.buildings.find(Qt=>Qt.id===xt.buildingId);return ht(xt.id,Ne.get(aa.id)+" / "+xt.name,"楼层","floors","floor:"+aa.projectId+":"+aa.id+":"+xt.id)})];return}Y=[...ue.projects.map(ht=>({id:ht.id,title:ht.name,category:"项目",hash:"#home?project="+encodeURIComponent(ht.id)})),...ue.buildings.map(ht=>({id:ht.id,title:Ne.get(ht.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(ht.id)})),...ue.floors.map(ht=>({id:ht.id,title:[Ne.get(ht.buildingId),ht.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(ht.id)}))],de(),await qe(ue.projects.length,T);const Ue=[],ft=[],wt=[],mt=[],Ge=new Map,Vt=[];for(let ht=0;ht<ue.floors.length;ht+=6){if(T!==F)return;await Promise.all(ue.floors.slice(ht,ht+6).map(async xt=>{const[aa,Qt,Dt,$a]=await Promise.all([W(i.getFloorDevices(xt.id)),Se("alarms")?W(i.listAlarms(xt.id)):[],Se("alarms")?W(i.listWorkOrders(xt.id)):[],Se("scenes")?W(i.listScenes(xt.id)):[]]),sa=ue.buildings.find(Rt=>Rt.id===xt.buildingId),wa=[ue.projects.find(Rt=>Rt.id===sa?.projectId)?.name,sa?.name,xt.name].filter(Boolean).join(" / ");if(Se("deployment")){const Rt="#deployment?sec=floors&floor="+encodeURIComponent(xt.id);xt.plan&&Vt.push({id:xt.id,title:wa+" · 楼层图",category:"图纸",hash:Rt});for(const nt of i.listFloorDocs?await W(i.listFloorDocs(xt.id)):[])Vt.push({id:nt.id,title:wa+" · "+nt.name,category:nt.category,hash:Rt+"&tab=docs"})}for(const Rt of aa)Rt.floorId===xt.id&&(!u.scope.allowedZoneIds?.length||u.scope.allowedZoneIds.includes(Rt.logicalZoneId??""))&&(Ue.push(Rt),Ge.set(Rt.id,wa));const Sa=Ji(xt.id,u.scope,aa,Qt,Dt);ft.push(...Sa.alarms),wt.push(...Sa.orders);const va=new Set(Ue.map(Rt=>Rt.id));mt.push(...$a.filter(Rt=>Rt.floorId===xt.id&&(!u.scope.allowedZoneIds?.length||Rt.actions.every(nt=>va.has(nt.deviceId)))))}))}if(T!==F)return;Z=Vt.sort((ht,xt)=>ht.title.localeCompare(xt.title,"zh-CN",{numeric:!0})),Ce=Ge,fe={devices:Ue,zones:ue.zones,alarms:ft,workOrders:wt,scenes:mt},V=ft.filter(ht=>ht.status==="active").length,R()}catch{O=!0}finally{T===F&&(z=O?"partial":"ready",de())}}function tt(){const T=Mi.filter(W=>Se(W.id));let O=!1;return T.map(W=>`
        ${(W.id==="settings"||W.id==="deployment")&&!O?(O=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${W.id}" data-route="${W.id}" aria-current="${p===W.id?"page":"false"}" aria-label="${W.label}" title="${W.label}">
          ${Ee(W.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${W.label}</span>
          ${W.id==="alarms"&&V>0?`<span class="pacom-nav-count" title="待处理告警 ${V} 条">${V}</span>`:""}
        </a>`).join("")}function te(){const T=m.trim().toLowerCase(),O=Mi.filter(Ge=>Se(Ge.id)),W=T?O.filter(Ge=>Ge.label.toLowerCase().includes(T)).slice(0,4):O,ue=T?fe.devices.filter(Ge=>`${Ge.name} ${Ge.id} ${Ge.category} ${Ce.get(Ge.id)??""}`.toLowerCase().includes(T)).slice(0,5):fe.devices.slice(0,3),_e=T?fe.zones.filter(Ge=>Ge.name.toLowerCase().includes(T)).slice(0,3):[],Ne=Se("alarms")?T?fe.alarms.filter(Ge=>`${Ge.title} ${Ge.message} ${Ge.id}`.toLowerCase().includes(T)).slice(0,4):fe.alarms.filter(Ge=>Ge.status==="active").slice(0,2):[],Ue=Se("alarms")?T?fe.workOrders.filter(Ge=>`${Ge.title} ${Ge.id}`.toLowerCase().includes(T)).slice(0,3):[]:[],ft=Se("scenes")?T?fe.scenes.filter(Ge=>`${Ge.name} ${Ge.description}`.toLowerCase().includes(T)).slice(0,3):[]:[],wt=Se("deployment")?T?Z.filter(Ge=>`${Ge.title} ${Ge.category}`.toLowerCase().includes(T)).slice(0,4):Z.slice(0,2):[],mt=[];if(T){const Ge=T.split(/\s+/),Vt=Y.filter(ht=>Ge.every(xt=>ht.title.toLowerCase().includes(xt))).slice(0,6);Vt.length&&mt.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Vt.map(ht=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ut(ht.hash)}"><span>${Ut(ht.title)}</span><span class="pacom-badge pacom-badge--neutral">${ht.category}</span></button>`).join(""))}return ue.length&&mt.push(`<div class="pacom-search-group">${T?"设备（首页）":"常用设备直达"}</div>`+ue.map(Ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ge.floorId)}&amp;device=${encodeURIComponent(Ge.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(Ge.name)}<small class="pacom-row-sub" style="display:block">${Ut(Ce.get(Ge.id)??"")}</small></span><span class="pacom-badge ${Ge.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ge.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),_e.length&&mt.push('<div class="pacom-search-group">功能区</div>'+_e.map(Ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ge.floorId)}&amp;zone=${encodeURIComponent(Ge.id)}"><span>${Ut(Ge.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Ne.length&&mt.push(`<div class="pacom-search-group">${T?"告警":"待处理告警"}</div>`+Ne.map(Ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ge.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(Ge.title)}</span><span class="pacom-badge pacom-badge--warning">${Ge.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ue.length&&mt.push('<div class="pacom-search-group">运维工单</div>'+Ue.map(Ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ge.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(Ge.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ft.length&&mt.push('<div class="pacom-search-group">场景</div>'+ft.map(Ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ut(Ge.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),wt.length&&mt.push('<div class="pacom-search-group">图纸与工程文档</div>'+wt.map(Ge=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ge.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(Ge.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ut(Ge.category)}</span></button>`).join("")),W.length&&mt.push('<div class="pacom-search-group">工作区</div>'+W.map(Ge=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ge.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Ee(Ge.icon,14)}${Ut(Ge.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),z!=="ready"&&mt.push(`<div class="pacom-nav-empty" role="status">${z==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),mt.length?mt.join(""):`<div class="pacom-nav-empty">未找到与「${Ut(m)}」匹配的设备、区域、告警、工单或图纸</div>`}function de(){const T=e.querySelector('[data-role="cmd-body"]');if(!N||!T)return;const O=document.activeElement,W=O&&T.contains(O)?O.dataset.searchHash:void 0;T.innerHTML=te(),Oe(T),W&&(T.querySelector(`[data-search-hash="${CSS.escape(W)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Oe(T){T.querySelectorAll("[data-search-hash]").forEach(O=>{O.addEventListener("click",()=>{const W=O.dataset.searchHash||"#home";N=!1,m="",D(),k=!1,window.location.hash===W?(p=_i(),ie(!0)):window.location.hash=W})})}function je(){N=!1,D();const T=h.matches&&!k?"mobile-menu-btn":"open-cmd";(H?.isConnected?H:e.querySelector(`[data-role="${T}"]`))?.focus(),H=null}function v(){const T=document.activeElement;H=T instanceof HTMLElement&&T!==document.body?T:null,y=!1,A(),N=!0,D()}function D(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!N)return;const T=document.createElement("div");T.className="pacom-cmd-scrim",T.dataset.role="cmd-scrim",T.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Ee("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ut(m)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${te()}
        </div>
      </div>
    `,e.appendChild(T),T.addEventListener("click",ue=>{ue.target===T&&je()});const O=T.querySelector('[data-role="cmd-input"]'),W=T.querySelector('[data-role="cmd-body"]');W&&Oe(W),T.addEventListener("keydown",ue=>{if(ue.isComposing||ue.keyCode===229)return;const _e=Array.from(T.querySelectorAll("[data-search-hash]")),Ne=_e.indexOf(document.activeElement);if(_e.length&&(ue.key==="ArrowDown"||ue.key==="ArrowUp"))ue.preventDefault(),_e[ue.key==="ArrowDown"?(Ne+1)%_e.length:Ne<=0?_e.length-1:Ne-1]?.focus();else if(ue.key==="Tab"){const Ue=_e.at(-1)??O;ue.shiftKey&&document.activeElement===O?(ue.preventDefault(),Ue?.focus()):!ue.shiftKey&&document.activeElement===Ue&&(ue.preventDefault(),O?.focus())}}),O?.focus(),O?.addEventListener("input",ue=>{m=ue.currentTarget.value,de()})}function ne(){return!U()&&u.role==="org_admin"&&!!i.createOrganization}function ce(){if(!y)return"";const T=u.displayName.slice(0,1)||"U",O=ne();return`
      <div class="pacom-org-popover ${r?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${g?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ut(g)}</div>`:""}
        ${Q.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':Q.map(W=>{const ue=W.id===se;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${ue}" data-pop-org="${Ut(W.id)}" ${S?"disabled":""}>
                    ${Re(W)}
                    <span class="pacom-pop-text">
                      <b>${Ut(W.name)}</b>
                      <small>${W.projectCount>0?`${W.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${ue?Ee("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${O?E?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${S?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${Ee("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${Ee("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${Ut(T)}</span>
          <span class="pacom-pop-text">
            <b>${Ut(u.displayName)}</b>
            <small>${Ut(u.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Ee("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let Le=null,Ze=0,q=null;function ee(){const T=e.querySelector(".pacom-skip-to-content");T&&(T.hidden=!q);const O=h.matches&&q?e.querySelector(".pacom-mobile-bar"):q;l?.(O)}function ae(T){T.target instanceof HTMLElement&&(q=T.target,ee())}function ge(){Ze++,q=null,ee(),Le?.(),Le=null}async function re(T){ge(),p!=="deployment"&&w.clear();const O=Ze,W=new Proxy(i,{get(_e,Ne){const Ue=Reflect.get(_e,Ne);if(typeof Ue!="function")return Ue;const ft=()=>{if(O!==Ze)throw new DOMException("工作区已关闭","AbortError")};return(...wt)=>{ft();const mt=Ue.apply(_e,wt);return mt instanceof Promise?mt.then(Ge=>(ft(),Ge)):mt}}}),ue=_e=>{O===Ze?Le=_e??null:_e?.()};Ie(),document.title=`${_a[p]} ｜ PACOM Station`;try{switch(p){case"home":ue(await mu(T,W,u));return;case"analysis":await Md(T,W,u);return;case"alarms":await $d(T,W,u);return;case"scenes":ue(await wu(T,W,u));return;case"settings":await xu(T,W,u);return;case"deployment":ue(await lu(T,W,u,ve().name,_e=>{O!==Ze||$||C||(u=_e,s?.(_e),R(),Te())},w));return;case"account":await fd(T,W,u,_e=>{O===Ze&&(u=_e,s?.(_e),R(),A())},be);return}}catch(_e){if(O===Ze)throw _e}}async function be(){y=!1,k=!1,N=!1,Al(),j();try{await i.logout()}finally{window.location.hash="#login",n()}}function R(){const T=e.querySelector('[data-role="nav-list"]');if(!T)return;const O=document.activeElement,W=O instanceof HTMLElement&&T.contains(O)?O.dataset.route:void 0;T.innerHTML=tt(),W&&T.querySelector(`[data-route="${CSS.escape(W)}"]`)?.focus({preventScroll:!0})}function A(){e.querySelector('[data-role="org-popover"]')?.remove();const T=e.querySelector('[data-role="org-menu-btn"]');if(T&&T.setAttribute("aria-expanded",String(y)),!y)return;const O=document.createElement("div");O.innerHTML=ce().trim();const W=O.firstElementChild;W&&(e.appendChild(W),P())}async function me(T){if(!i.switchOrganization||S)return;S=!0,g="";const O=nn();let W=!1;C=!0,w.clear(),s?.(null),F++,ge(),c(),y=!1,N=!1,V=0,Z=[],Y=[],Ce.clear(),fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Al();const ue=(Ne,Ue=!1)=>{$||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ut(Ne)}</p>${Ue?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void _e()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void be()))},_e=async()=>{ue("正在确认机构和访问范围…");try{const Ne=await i.getSession();if($)return;if(!Ne){j(),window.location.hash="#login",n();return}if(W&&(Ne.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==T)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ue,ft]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if($)return;u=Ne,s?.(Ne),Q=ft??K(Ue.projects.length),se=Ne.orgId??i.getActiveOrganizationId?.()??"",ya({level:"all-projects"}),C=!1,S=!1,k=!1,E=!1,p="home",history.replaceState(null,"","#home"),await ie(!0),Te()}catch(Ne){ue(Ne instanceof Error?Ne.message:"机构权限加载失败。",!0)}};ue("正在切换机构…");try{await i.switchOrganization(T),W=!0,$||await _e()}catch(Ne){if($)return;typeof Ne=="object"&&Ne!==null&&"status"in Ne&&Ne.status===403?(C=!1,S=!1,y=!0,g=Ne instanceof Error?Ne.message:"无权切换机构",s?.(u),ya(O),await ie(!0),Te()):ue(Ne instanceof Error?Ne.message:"未能确认机构切换结果。",!0)}}function P(){e.querySelectorAll("[data-pop-org]").forEach(T=>{T.addEventListener("click",()=>{const O=T.dataset.popOrg;if(O){if(O===se){y=!1,g="",A();return}me(O)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",T=>{T.stopPropagation(),g="",E=!E,A(),E&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async T=>{if(T.preventDefault(),!ne()||!i.createOrganization||S)return;const O=new FormData(T.currentTarget),W=String(O.get("orgName")??"").trim();if(!W)return;S=!0,g="",A();let ue;try{ue=await i.createOrganization(W)}catch(_e){S=!1,g=_e instanceof Error&&_e.message.trim()?_e.message.trim():"新建机构失败，请稍后重试。",A();return}S=!1,await me(ue.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(T=>{T.addEventListener("click",()=>{y=!1,E=!1,k=!1,p="account",window.location.hash==="#account"?ie(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{be()})}async function ie(T){if(C||$)return;const O=e.querySelector('[data-role="main-stage"]');if(!T&&O){const ue=e.querySelector(".pacom-nav-rail");ue&&(ue.classList.toggle("is-collapsed",r&&!h.matches),ue.classList.toggle("is-mobile-open",k),ue.inert=h.matches&&!k);const _e=e.querySelector('[data-role="mobile-scrim"]');_e&&_e.classList.toggle("is-open",k),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(k)),A();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${p}-content" hidden>跳至${p==="deployment"?"部署":_a[p]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${k}" aria-label="打开导航菜单">
            ${Ee("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${_a[p]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ut(u.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${k?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${r&&!h.matches?"is-collapsed":""} ${k?"is-mobile-open":""}" aria-label="主导航" ${h.matches&&!k?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${ku}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${r?"展开侧栏":"收起侧栏"}" aria-label="${r?"展开侧栏":"收起侧栏"}">
              ${Ee("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${f}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Ee("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${f}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${tt()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${p==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${y}" aria-label="${Ut(ve().name)}，机构与账户" title="${Ut(ve().name)} ｜ ${Ut(u.displayName)}">
              ${Re(ve())}
              <span class="pacom-org-name">${Ut(ve().name)}</span>
              ${Ee("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{r=!r,y=!1,ta.persistent.setItem(wr,r?"1":"0");const ue=e.querySelector(".pacom-nav-rail"),_e=e.querySelector('[data-role="toggle-sidebar"]');ue&&ue.classList.toggle("is-collapsed",r),_e&&(_e.title=r?"展开侧栏":"收起侧栏",_e.setAttribute("aria-label",_e.title),_e.innerHTML=Ee("panel-left",16)),A()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",v),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{k=!k,ie(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{k=!1,y=!1,ie(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",ue=>{ue.stopPropagation(),y=!y,y||(g=""),A()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",ue=>{if(ue.button!==0||ue.ctrlKey||ue.metaKey||ue.shiftKey||ue.altKey)return;const _e=ue.target instanceof Element?ue.target.closest("a[data-route]"):null;_e?.dataset.route===p&&(k&&_e.hash!==window.location.hash||(ue.preventDefault(),k&&(k=!1,ie(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",ue=>{ue.preventDefault(),k&&(k=!1,ie(!1));const _e=e.querySelector(".pacom-workspace-content");_e&&(_e.scrollTop=0,_e.focus())}),A(),D();const W=e.querySelector('[data-role="main-stage"]');W&&await re(W)}const Fe=T=>{const O=T.target;y&&!O?.closest('[data-role="org-popover"]')&&!O?.closest('[data-role="org-menu-btn"]')&&(y=!1,g="",A())},ut=T=>{if(T.isComposing||T.keyCode===229||C||$)return;const O=(T.metaKey||T.ctrlKey)&&T.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){O&&T.preventDefault();return}if(O){T.preventDefault(),N?je():v();return}T.key==="Escape"&&(N?(T.preventDefault(),T.stopImmediatePropagation(),je()):y?(T.preventDefault(),T.stopImmediatePropagation(),y=!1,g="",A(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):k&&(T.preventDefault(),T.stopImmediatePropagation(),k=!1,ie(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Ke=()=>{if(C||$)return;c(),p=_i(),y=!1,k=!1,N=!1,ie(!0),Te()},rt=()=>{k=!1,ee(),ie(!1)};function j(){$=!0,w.clear(),F++,ge(),c(),e.removeEventListener("pacom-workspace-header",ae),document.removeEventListener("click",Fe),document.removeEventListener("keydown",ut,!0),h.removeEventListener("change",rt),window.removeEventListener("hashchange",Ke),Tn.get(e)===j&&Tn.delete(e)}Tn.set(e,j),e.addEventListener("pacom-workspace-header",ae),document.addEventListener("click",Fe),document.addEventListener("keydown",ut,!0),h.addEventListener("change",rt),window.addEventListener("hashchange",Ke),await ie(!0),Te()}const Xa=["password","sms"];function Fi(e){return/^[^\s@]+@[^\s@]+$/.test(zt(e))}function Di(e){const t=Js(e);return t==="cn"||t==="phone"}const Po=new WeakMap;function Au(e){Po.get(e)?.()}function Mu(e,t,a,n){Po.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),c=s.has("password-email"),u=c&&!l&&!i,w=l&&!c&&!i,p=Yc(s),r=p??"登录账号",f=typeof a=="function"?void 0:a.reconnect;let h=!1,k=!1;const y=(n?.prefillAccount??"").trim();let E=u&&!Fi(y)?"":y,g="",S=Di(y)?y:"",C="",$=!1,K=(n?.notice??"").trim(),U={},Q="",se=!1,m="",N=0,H=null,V=0,fe=null,Se=1,Ie="",ve="",Re="",qe="",F=!1,z=!1,Z={},Y="",Ce=0,Te=null,tt=0,te=null,de=null,Oe=null,je=null,v=!1;const D=rl(e);function ne(O){O.key==="Escape"&&fe&&(O.preventDefault(),ie())}function ce(){N=0,H!==null&&(window.clearInterval(H),H=null)}function Le(){Ce=0,Te!==null&&(window.clearInterval(Te),Te=null)}function Ze(){de?.(),de=null,Oe?.(),Oe=null}function q(){v=!0,je?.(),je=null,Ze(),D.destroy(),ce(),Le(),document.removeEventListener("keydown",ne),e.classList.remove("bare-login"),Po.get(e)===q&&Po.delete(e)}document.addEventListener("keydown",ne),Po.set(e,q);function ee(O=60){ce(),N=O,H=window.setInterval(()=>{N-=1,N<=0&&ce();const W=e.querySelector('[data-act="send-sms"]');W&&(W.disabled=N>0,W.textContent=N>0?`${N} 秒后重发`:m?"重新获取":"获取验证码")},1e3)}function ae(O=60){Le(),Ce=O,Te=window.setInterval(()=>{Ce-=1,Ce<=0&&Le();const W=e.querySelector('[data-act="reset-resend"]');W&&(W.disabled=Ce>0||z,W.textContent=Ce>0?`${Ce} 秒后重发`:"重新获取")},1e3)}function ge(O){K=O.trim();const W=e.querySelector('[data-role="login-notice"]');if(!K){W?.remove();return}if(W){const _e=W.querySelector("span");_e&&(_e.textContent=K);return}const ue=e.querySelector(".au-h1");ue&&ue.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${co}<span>${o(K)}</span></div>`)}function re(){const O=e.querySelector("#au-login-ferr");if(O)if(Q){O.hidden=!1;const W=O.querySelector('[data-role="ferr-text"]');W&&(W.textContent=Q)}else O.hidden=!0}function be(O){const W=e.querySelector(`.au-field[data-f="${O}"]`),ue=e.querySelector(`#au-${O}`),_e=e.querySelector(`#au-${O}-err`),Ne=U[O]??"";W?.classList.toggle("bad",!!Ne),ue?.setAttribute("aria-invalid",Ne?"true":"false"),_e&&(_e.textContent=Ne)}function R(O,W){const ue=O.querySelector(`.au-field[data-f="${W}"]`),_e=O.querySelector(`#au-${W}`),Ne=O.querySelector(`#au-${W}-err`),Ue=Z[W]??"";ue?.classList.toggle("bad",!!Ue),_e?.setAttribute("aria-invalid",Ue?"true":"false"),Ne&&(Ne.textContent=Ue)}function A(O){const W=O.querySelector("#au-rs-ferr");if(W)if(Y){W.hidden=!1;const ue=W.querySelector('[data-role="rs-ferr-text"]');ue&&(ue.textContent=Y)}else W.hidden=!0}function me(){const O=e.querySelector('form[data-form="login"] fieldset'),W=e.querySelector('form[data-form="login"] button[type="submit"]');O&&(O.disabled=se),W&&(W.disabled=se,W.innerHTML=se?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function P(O,W){D.close(),te=W??(document.activeElement instanceof HTMLElement?document.activeElement:null),fe=O,Ke(),O==="reset"?e.querySelector(Se===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ie(O=!0){if(!fe)return;D.close(),fe=null,tt+=1,z=!1,Le(),Ze(),Ke();const W=te;te=null,O&&W&&document.contains(W)&&W.focus({preventScroll:!0})}function Fe(O){const W=O?"au-account-scrim is-no-anim":"au-account-scrim";if(Se===1){const _e=Ie.trim().length>0&&!z;return`
        <div class="${W}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Go}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":Ps["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${z?"disabled":""}>
                  <div class="au-field ${Z.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ie)}" aria-invalid="${Z.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(Z.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${Y?"":"hidden"}>
                    ${fn}
                    <span data-role="rs-ferr-text">${o(Y)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${_e?"":"disabled"}>
                ${z?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${W}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Go}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${co}<span>如该账户已注册，验证码已发送至 ${o(ve)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${z?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${z?"disabled":""}>
                <div class="au-field ${Z.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Re)}" aria-invalid="${Z.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${Ce>0||z?"disabled":""}>
                      ${Ce>0?`${Ce} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(Z.rs_code??"")}</p>
                </div>

                <div class="au-field ${Z.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${ro("au-rs-pwd-info","设置新密码说明",Ki)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${F?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(qe)}" aria-invalid="${Z.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${F?"隐藏密码":"显示密码"}">
                      ${F?hn:bn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(Z.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${Y?"":"hidden"}>
                  ${fn}
                  <span data-role="rs-ferr-text">${o(Y)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${z?"disabled":""}>
              ${z?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function ut(O){return fe?fe==="reset"?Fe(O):fe==="contact"?rc():"":""}function Ke(){const O=e.querySelector('[data-role="modal-host"]');if(!O)return;const W=O.childElementCount>0;if(Ze(),D.close(),O.innerHTML=ut(W),!fe)return;de=uc(O.querySelector(".au-account-dlg")),Oe=pc(O),O.querySelectorAll('[data-act="close-modal"]').forEach(ft=>{ft.addEventListener("click",()=>ie())}),O.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ft=>{ft.target===ft.currentTarget&&ie()});const ue=O.querySelector("#au-rs_id"),_e=O.querySelector('[data-role="reset-submit"]');ue?.addEventListener("input",()=>{Ie=ue.value,_e&&(_e.disabled=Ie.trim().length===0||z),(Z.rs_id||Y)&&(delete Z.rs_id,Y="",R(O,"rs_id"),A(O))}),O.querySelector("#au-reset-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),z)return;Z={},Y="";const wt=zt(ue?.value??Ie);Ie=wt;const mt=_s(wt);if(mt){Z.rs_id=mt,R(O,"rs_id"),ue?.focus({preventScroll:!0});return}const Ge=++tt;z=!0,Ke();try{const Vt=await t.sendVerificationCode({target:wt,purpose:"reset"});if(v||fe!=="reset"||Ge!==tt)return;z=!1,ve=Vt.maskedTarget||gn(wt),Re="",qe="",Z={},Y="",Se=2,ae(Vt.cooldownSeconds||60),Ke(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Vt){if(v||fe!=="reset"||Ge!==tt)return;z=!1,Y=Vt instanceof Error?Vt.message:"暂时无法发送验证码，请稍后再试。",Ke(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),O.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{z||(tt+=1,Le(),Se=1,Re="",qe="",Z={},Y="",Ke(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Ne=O.querySelector("#au-rs_code"),Ue=O.querySelector("#au-rs_pwd");Ne?.addEventListener("input",()=>{Re=Ne.value.replace(/\D/g,"").slice(0,6),Ne.value=Re,(Z.rs_code||Y)&&(delete Z.rs_code,Y="",R(O,"rs_code"),A(O))}),Ue?.addEventListener("input",()=>{qe=Ue.value,(Z.rs_pwd||Y)&&(delete Z.rs_pwd,Y="",R(O,"rs_pwd"),A(O))}),O.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ft=>{F=!F;const wt=ft.currentTarget;if(Ue){const mt=Ue.selectionStart,Ge=Ue.selectionEnd;Ue.type=F?"text":"password",Ue.focus({preventScroll:!0}),mt!==null&&Ge!==null&&Ue.setSelectionRange(mt,Ge)}wt.setAttribute("aria-label",F?"隐藏密码":"显示密码"),wt.innerHTML=F?hn:bn}),O.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(Ce>0||z)return;const ft=zt(Ie),wt=++tt,mt=O.querySelector('[data-act="reset-resend"]');mt&&(mt.disabled=!0,mt.textContent="发送中…"),Y="",A(O);try{const Ge=await t.sendVerificationCode({target:ft,purpose:"reset"});if(v||fe!=="reset"||Se!==2||wt!==tt)return;ve=Ge.maskedTarget||gn(ft),ae(Ge.cooldownSeconds||60),mt&&(mt.disabled=!0,mt.textContent=`${Ce} 秒后重发`),Ne?.focus({preventScroll:!0})}catch(Ge){if(v||fe!=="reset"||Se!==2||wt!==tt)return;mt&&(mt.disabled=!1,mt.textContent="重新获取"),Y=Ge instanceof Error?Ge.message:"暂时无法发送验证码，请稍后再试。",A(O)}}),O.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),z)return;Z={},Y="",/^\d{6}$/.test(Re.trim())||(Z.rs_code="请输入 6 位验证码");const wt=Yi(qe);if(wt&&(Z.rs_pwd=wt),R(O,"rs_code"),R(O,"rs_pwd"),A(O),Object.keys(Z).length>0){const Ge=Object.keys(Z)[0];O.querySelector(`#au-${Ge}`)?.focus({preventScroll:!0});return}const mt=zt(Ie);z=!0,Ke();try{if(await t.confirmPasswordReset({account:mt,verificationCode:Re.trim(),newPassword:qe}),v)return;ie(!1),E=u&&!Fi(mt)?"":mt,g="",Di(mt)&&(S=mt),Q="",U={},h?j("password",!1):(rt(),re()),ge("密码已重置，请使用新密码登录"),e.querySelector(E?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(Ge){if(v||fe!=="reset")return;z=!1,Y=Ge instanceof Error?Ge.message:"验证码不正确或已过期，请检查后重试。",Ke(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function rt(){D.close();const O=`
      <span data-role="login-novcode-wrap" ${m?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,W=h?`
        <div class="au-field ${U.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(S)}" aria-invalid="${U.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${N>0?"disabled":""}>
              ${N>0?`${N} 秒后重发`:m?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(U.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!f?Ps["sms-login"]:m?`验证码已发送至 ${o(m)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${U.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${r}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${u?"email":w?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(E)}" aria-invalid="${U.id?"true":"false"}" />
          </div>
          ${p?"":`<p class="au-hint" role="status">${Gc}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(U.id??"")}</p>
        </div>
      `,ue=h?`
        <div class="au-field ${U.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${O}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(C)}" aria-invalid="${U.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${o(U.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${U.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${k?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(g)}" aria-invalid="${U.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${k?"隐藏密码":"显示密码"}">
              ${k?hn:bn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(U.pwd??"")}</p>
        </div>
      `,_e=e.querySelector('[data-role="fields-host"]');if(_e){if(_e.setAttribute("aria-labelledby",h?"au-tab-sms":"au-tab-password"),_e.innerHTML=`${W}${ue}`,f){_e.querySelectorAll("input").forEach(Ne=>{Ne.readOnly=!0}),_e.querySelectorAll("button").forEach(Ne=>{Ne.disabled=!0});return}T(_e)}}function j(O,W=!1){const ue=O==="sms";h===ue||se||(ue&&!S.trim()&&Di(E)?S=E.trim():!ue&&l&&!E.trim()&&S.trim()&&(E=S.trim()),h=ue,U={},Q="",e.querySelectorAll('[data-act="switch-mode"]').forEach(_e=>{const Ne=_e.dataset.mode===O;_e.setAttribute("aria-selected",String(Ne)),_e.tabIndex=Ne?0:-1,Ne&&W&&_e.focus({preventScroll:!0})}),vo(e),rt(),re(),W||(h?m?e.querySelector("#au-scode")?.focus({preventScroll:!0}):S.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(E.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function T(O){const W=O.querySelector("#au-id"),ue=O.querySelector("#au-pwd"),_e=O.querySelector("#au-sphone"),Ne=O.querySelector("#au-scode");W?.addEventListener("input",()=>{E=W.value,(U.id||Q)&&(delete U.id,Q="",be("id"),re())}),ue?.addEventListener("input",()=>{g=ue.value,(U.pwd||Q)&&(delete U.pwd,Q="",be("pwd"),re())}),_e?.addEventListener("input",()=>{if(S=_e.value,V+=1,m||N>0){m="",ce();const Ue=O.querySelector("#au-sphone-hint");Ue&&(Ue.textContent="");const ft=O.querySelector('[data-role="login-novcode-wrap"]');ft&&(ft.hidden=!0),D.close();const wt=O.querySelector('[data-act="send-sms"]');wt&&(wt.disabled=!1,wt.textContent="获取验证码")}(U.sphone||Q)&&(delete U.sphone,Q="",be("sphone"),re())}),Ne?.addEventListener("input",()=>{C=Ne.value.replace(/\D/g,"").slice(0,6),Ne.value=C,(U.scode||Q)&&(delete U.scode,Q="",be("scode"),re())}),O.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ue=>{k=!k;const ft=Ue.currentTarget,wt=O.querySelector("#au-pwd");if(wt){const mt=wt.selectionStart,Ge=wt.selectionEnd;wt.type=k?"text":"password",wt.focus({preventScroll:!0}),mt!==null&&Ge!==null&&wt.setSelectionRange(mt,Ge)}ft.setAttribute("aria-label",k?"隐藏密码":"显示密码"),ft.innerHTML=k?hn:bn}),O.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ue=Qa(S);if(Ue){U={...U,sphone:Ue},be("sphone"),O.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete U.sphone,be("sphone");const ft=zt(S),wt=++V,mt=O.querySelector('[data-act="send-sms"]');mt&&(mt.disabled=!0,mt.textContent="发送中…");try{const Ge=await t.sendVerificationCode({target:ft,purpose:"login"});if(v||wt!==V||zt(S)!==ft)return;m=Ge.maskedTarget||gn(ft);const Vt=O.querySelector("#au-sphone-hint");Vt&&(Vt.textContent=`验证码已发送至 ${m}`);const ht=O.querySelector('[data-role="login-novcode-wrap"]');ht&&(ht.hidden=!1),ee(Ge.cooldownSeconds||60),mt&&(mt.disabled=!0,mt.textContent=`${N} 秒后重发`),O.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(Ge){if(v||wt!==V||zt(S)!==ft)return;mt&&(mt.disabled=!1,mt.textContent=m?"重新获取":"获取验证码"),Q=Ge instanceof Error?Ge.message:"暂时无法发送验证码，请稍后再试。",re()}}),O.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ue=>{Se=1,Ie=(h?S:E).trim(),ve="",Re="",qe="",F=!1,z=!1,Z={},Y="",Le(),P("reset",Ue.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${nc}</div>
            <h1 class="au-h1">登录</h1>
            ${f?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${co}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${K?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${co}<span>${o(K)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${fn}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${f?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${f?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${f?"disabled":""}>注册</button>
              </p>
            </div>
          </main>
        </div>
        ${lc()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,f&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",f,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",O=>{$=O.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async O=>{if(O.preventDefault(),!(se||typeof a!="function")){if(U={},Q="",h){const W=Qa(S);W&&(U.sphone=W),/^\d{6}$/.test(C.trim())||(U.scode="请输入 6 位验证码"),be("sphone"),be("scode")}else{if(!E.trim())U.id="请输入"+r;else if(u&&!Fi(E))U.id="请输入有效的电子邮箱";else if(w){const W=Qa(E);W&&(U.id=W)}g||(U.pwd="请输入密码"),be("id"),be("pwd")}if(re(),Object.keys(U).length>0){const W=Object.keys(U)[0];e.querySelector(`#au-${W}`)?.focus({preventScroll:!0});return}se=!0,me();try{const W=await t.login({method:h?"sms":"password",account:zt(h?S:E),...h?{smsCode:C.trim()}:{password:g},rememberMe:$});if(v)return;q(),a(W)}catch(W){if(v)return;se=!1,Q=W instanceof Error?W.message:h?"验证码不正确或已过期":"账户或密码不正确",me(),re()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{f||(n?.onOpenRegister?(q(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(O=>{O.addEventListener("click",()=>{const W=O.dataset.mode;W&&j(W,!1)}),O.addEventListener("keydown",W=>{const ue=h?"sms":"password",_e=Xa.indexOf(ue);W.key==="ArrowRight"?(W.preventDefault(),j(Xa[(_e+1)%Xa.length],!0)):W.key==="ArrowLeft"?(W.preventDefault(),j(Xa[(_e-1+Xa.length)%Xa.length],!0)):W.key==="Home"?(W.preventDefault(),j(Xa[0],!0)):W.key==="End"&&(W.preventDefault(),j(Xa[Xa.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",O=>{P("contact",O.currentTarget)}),rt(),vo(e),je=dc(e),E.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Pi="请阅读并同意《隐私保护声明》和《使用条款》。",Ja=["join","apply"],Dn=1e3,so=50,Cs=60,Sr=110,To=new WeakMap;function Iu(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(Mo,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function _u(e){To.get(e)?.()}function Fu(e,t,a){To.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,c=null,u=null,w=null,p=a.initialJoinReceipt??null,r=a.initialApplyReceipt??null,f="",h=!1,k=null;const y=(a.inviteToken??"").trim(),E=!!(a.isInviteRoute||y),g=a.currentSession??null;let S=!1,C=null,$=null,K="",U="",Q="",se="",m=0,N=null,H=0,V="",fe=!1,Se=!1,Ie=Wl(a.prefillCode??""),ve="",Re=!1,qe=0,F="",z="",Z="",Y="",Ce="",Te=!1,tt=!1,te="",de=0,Oe=null,je=0,v="",D="",ne="",ce="",Le="",Ze="",q="",ee="",ae="",ge=!1,re="",be=0,R=null,A=0,me=null,P={},ie="",Fe=!1;const ut=rl(e);function Ke(x){x.key==="Escape"&&l&&(x.preventDefault(),mt())}function rt(){de=0,Oe!==null&&(window.clearInterval(Oe),Oe=null)}function j(){be=0,R!==null&&(window.clearInterval(R),R=null)}function T(){m=0,N!==null&&(window.clearInterval(N),N=null)}function O(){u?.(),u=null,w?.(),w=null}function W(){n=!0,k?.(),k=null,O(),ut.destroy(),rt(),j(),T(),me!==null&&(window.clearTimeout(me),me=null),document.removeEventListener("keydown",Ke),e.classList.remove("bare-login"),To.get(e)===W&&To.delete(e)}document.addEventListener("keydown",Ke),To.set(e,W);function ue(x){rt(),de=x,Oe=window.setInterval(()=>{de-=1,de<=0&&rt();const _=e.querySelector('[data-act="jn-send-code"]');_&&(_.disabled=de>0,_.textContent=de>0?`${de} 秒后重发`:te?"重新获取":"获取验证码")},1e3)}function _e(x){j(),be=x,R=window.setInterval(()=>{be-=1,be<=0&&j();const _=e.querySelector('[data-act="ap-send-code"]');_&&(_.disabled=be>0,_.textContent=be>0?`${be} 秒后重发`:re?"重新获取":"获取验证码")},1e3)}function Ne(){const x=e.querySelector("#au-reg-ferr");if(x)if(ie){x.hidden=!1;const _=x.querySelector('[data-role="ferr-text"]');_&&(_.textContent=ie)}else x.hidden=!0}function Ue(x){const _=e.querySelector(`.au-field[data-f="${x}"]`),G=e.querySelector(`#au-${x}`),he=e.querySelector(`#au-${x}-err`),we=P[x]??"";_?.classList.toggle("bad",!!we),G?.setAttribute("aria-invalid",we?"true":"false"),he&&(he.textContent=we)}function ft(x,_){const G=e.querySelector("form[data-reg-form] fieldset"),he=e.querySelector('form[data-reg-form] button[type="submit"]');G&&(G.disabled=Fe),he&&(he.disabled=Fe,he.innerHTML=Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${o(x)}</span>`:`<span>${o(_)}</span>`)}function wt(x,_){ut.close(),i=_??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=x,ht(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function mt(){if(!l)return;l=null,c=null,O(),ht();const x=i;i=null,x&&document.contains(x)&&x.focus({preventScroll:!0})}function Ge(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Go}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Zl()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Vt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Go}</button>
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
    `}function ht(){const x=e.querySelector('[data-role="modal-host"]');if(x){if(O(),!l){x.innerHTML="";return}x.innerHTML=l==="contact"?rc():l==="withdraw_confirm"?Vt():Ge(),u=uc(x.querySelector(".au-account-dlg")),w=pc(x),x.querySelectorAll('[data-act="close-modal"]').forEach(_=>{_.addEventListener("click",()=>mt())}),x.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",_=>{_.target===_.currentTarget&&mt()}),x.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const _=c;c=null,l=null,O(),ht(),_?.()}),x.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!p||!t.withdrawJoinApplication||h)){l=null,O(),ht(),h=!0,ie="",ye();try{if(await t.withdrawJoinApplication(p.requestId,p.withdrawToken),n)return;h=!1,p=null,Y="",te="",je+=1,rt(),f="申请已撤回，修改信息并重新验证后即可再次提交。",ye()}catch(_){if(n)return;h=!1,ie=_ instanceof Error?_.message:"暂时无法撤回申请，请稍后再试。",ye()}}})}}function xt(x,_,G,he){return`
      <div class="au-field au-consent-field ${P[he]?"bad":""}" data-f="${he}">
        <div class="au-check au-consent-row">
          <input id="${x}" type="checkbox" name="${_}" aria-labelledby="${x}-text" aria-describedby="au-${he}-err" ${G?"checked":""} aria-invalid="${P[he]?"true":"false"}" />
          <span class="au-consent-text" id="${x}-text">
            <label class="au-consent-label" for="${x}">我已阅读并同意 PACOM </label>${Zl()}
          </span>
        </div>
        <p class="au-err" id="au-${he}-err" aria-live="polite">${o(P[he]??"")}</p>
      </div>
    `}async function aa(x){const _=x.replace(/\D/g,"");if(_.length!==9){ve="",Re=!1,Qt();return}const G=++qe;Re=!0,ve="",Qt();try{const he=await t.resolveInviteCode(_);if(n||G!==qe)return;Re=!1,he.valid&&he.organizationName?(ve=he.organizationName,delete P.jn_code):(ve="",P.jn_code=he.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ue("jn_code"),Qt()}catch(he){if(n||G!==qe)return;Re=!1,ve="",P.jn_code=he instanceof Error?he.message:"暂时无法核验邀请码，请稍后再试。",Ue("jn_code"),Qt()}}function Qt(){const x=e.querySelector('[data-role="jn-code-match"]'),_=e.querySelector('[data-role="jn-nocode-wrap"]');x&&(ve?(x.hidden=!1,x.innerHTML=`${Ol}<span>目标机构：${o(ve)}</span>`):(x.hidden=!0,x.innerHTML="")),_&&(_.hidden=!!ve)}function Dt(){const x=`
      <span data-role="jn-nocode-wrap" ${ve?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,_=`
      <span data-role="jn-novcode-wrap" ${te?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${f?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${co}<span>${o(f)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${Fe?"disabled":""}>
          <div class="au-field ${P.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${x}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ie)}" aria-invalid="${P.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${ve?"":"hidden"}>
              ${ve?`${Ol}<span>目标机构：${o(ve)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(P.jn_code??"")}</p>
          </div>

          <div class="au-field ${P.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(F)}" aria-invalid="${P.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(P.jn_name??"")}</p>
          </div>

          <div class="au-field ${P.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(z)}" aria-invalid="${P.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(P.jn_dept??"")}</p>
          </div>

          <div class="au-field ${P.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Z)}" aria-invalid="${P.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${de>0?"disabled":""}>
                ${de>0?`${de} 秒后重发`:te?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(P.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${te?`验证码已发送至 ${o(te)}`:""}</p>
          </div>

          <div class="au-field ${P.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${_}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Y)}" aria-invalid="${P.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(P.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${P.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${ro("au-jn-pwd-info","设置密码说明",Ki)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Te?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ce)}" aria-invalid="${P.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Te?"隐藏密码":"显示密码"}">
                ${Te?hn:bn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(P.jn_pwd??"")}</p>
          </div>

          ${xt("au-jn_consent","jn_consent",tt,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ie?"":"hidden"}>
            ${fn}
            <span data-role="ferr-text">${o(ie)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function $a(){const x=Ul(D),_=Ra(ae),G=_>=Dn*.8?`${_} / ${Dn}`:"",he=`
      <span data-role="ap-novcode-wrap" ${re?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${Fe?"disabled":""}>
          <div class="au-field ${P.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${ro("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(v)}" aria-invalid="${P.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(P.ap_org??"")}</p>
          </div>

          <div class="au-field ${P.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${D?"":"is-placeholder"}" aria-label="省份" aria-invalid="${P.ap_region?"true":"false"}">
                  <option value="" ${D?"":"selected"}>省份</option>
                  ${sc.map(([we])=>`<option value="${o(we)}" ${D===we?"selected":""}>${o(we)}</option>`).join("")}
                </select>
                ${Nl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ne?"":"is-placeholder"}" aria-label="城市" ${D?"":"disabled"} aria-invalid="${P.ap_region?"true":"false"}">
                  <option value="" ${ne?"":"selected"}>城市</option>
                  ${x.map(we=>`<option value="${o(we)}" ${ne===we?"selected":""}>${o(we)}</option>`).join("")}
                </select>
                ${Nl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(P.ap_region??"")}</p>
          </div>

          <div class="au-field ${P.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(ce)}" aria-invalid="${P.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(P.ap_name??"")}</p>
          </div>

          <div class="au-field ${P.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(Le)}" aria-invalid="${P.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(P.ap_dept??"")}</p>
          </div>

          <div class="au-field ${P.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${ro("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ze)}" aria-invalid="${P.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(P.ap_email??"")}</p>
          </div>

          <div class="au-field ${P.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(q)}" aria-invalid="${P.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${be>0?"disabled":""}>
                ${be>0?`${be} 秒后重发`:re?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(P.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${re?`验证码已发送至 ${o(re)}`:""}</p>
          </div>

          <div class="au-field ${P.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${he}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ee)}" aria-invalid="${P.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(P.ap_sms??"")}</p>
          </div>

          <div class="au-field ${P.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${P.ap_overview?"true":"false"}">${o(ae)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(P.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${G?"":"hidden"}>${o(G)}</p>
          </div>

          ${xt("au-ap_consent","ap_consent",ge,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ie?"":"hidden"}>
            ${fn}
            <span data-role="ferr-text">${o(ie)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function sa(){const x=_s(Z);if(x){P.jn_account=x,Ue("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete P.jn_account,Ue("jn_account");const _=zt(Z),G=++je,he=e.querySelector('[data-act="jn-send-code"]');he&&(he.disabled=!0,he.textContent="发送中…");try{const we=await t.sendVerificationCode({target:_,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||G!==je||zt(Z)!==_)return;te=we.maskedTarget||gn(_);const De=e.querySelector("#au-jn_account-hint");De&&(De.textContent=`验证码已发送至 ${te}`);const Ye=e.querySelector('[data-role="jn-novcode-wrap"]');Ye&&(Ye.hidden=!1),ue(we.cooldownSeconds||60),he&&(he.disabled=!0,he.textContent=`${de} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(we){if(n||G!==je||zt(Z)!==_)return;he&&(he.disabled=!1,he.textContent=te?"重新获取":"获取验证码"),ie=we instanceof Error?we.message:"暂时无法发送验证码，请稍后再试。",Ne()}}async function wa(){const x=Qa(q);if(x){P.ap_phone=x,Ue("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete P.ap_phone,Ue("ap_phone");const _=zt(q),G=++A,he=e.querySelector('[data-act="ap-send-code"]');he&&(he.disabled=!0,he.textContent="发送中…");try{const we=await t.sendVerificationCode({target:_,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||G!==A||zt(q)!==_)return;re=we.maskedTarget||gn(_);const De=e.querySelector("#au-ap_phone-hint");De&&(De.textContent=`验证码已发送至 ${re}`);const Ye=e.querySelector('[data-role="ap-novcode-wrap"]');Ye&&(Ye.hidden=!1),_e(we.cooldownSeconds||60),he&&(he.disabled=!0,he.textContent=`${be} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(we){if(n||G!==A||zt(q)!==_)return;he&&(he.disabled=!1,he.textContent=re?"重新获取":"获取验证码"),ie=we instanceof Error?we.message:"暂时无法发送验证码，请稍后再试。",Ne()}}function Sa(x){const _=x.querySelector("#au-jn_code"),G=x.querySelector("#au-jn_name"),he=x.querySelector("#au-jn_dept"),we=x.querySelector("#au-jn_account"),De=x.querySelector("#au-jn_vcode"),Ye=x.querySelector("#au-jn_pwd"),We=x.querySelector("#au-jn_consent");_?.addEventListener("input",()=>{Ie=Wl(_.value),_.value=Ie,(P.jn_code||ie)&&(delete P.jn_code,ie="",Ue("jn_code"),Ne()),aa(Ie)}),G?.addEventListener("input",()=>{F=G.value,(P.jn_name||ie)&&(delete P.jn_name,ie="",Ue("jn_name"),Ne())}),he?.addEventListener("input",()=>{z=he.value,P.jn_dept&&(delete P.jn_dept,Ue("jn_dept"))}),we?.addEventListener("input",()=>{if(Z=we.value,je+=1,te||de>0){te="",rt();const pt=x.querySelector("#au-jn_account-hint");pt&&(pt.textContent="");const ct=x.querySelector('[data-role="jn-novcode-wrap"]');ct&&(ct.hidden=!0),ut.close();const xe=x.querySelector('[data-act="jn-send-code"]');xe&&(xe.disabled=!1,xe.textContent="获取验证码")}(P.jn_account||ie)&&(delete P.jn_account,ie="",Ue("jn_account"),Ne())}),De?.addEventListener("input",()=>{Y=De.value.replace(/\D/g,"").slice(0,6),De.value=Y,(P.jn_vcode||ie)&&(delete P.jn_vcode,ie="",Ue("jn_vcode"),Ne())}),Ye?.addEventListener("input",()=>{Ce=Ye.value,(P.jn_pwd||ie)&&(delete P.jn_pwd,ie="",Ue("jn_pwd"),Ne())}),We?.addEventListener("change",()=>{tt=We.checked,tt&&P.jn_consent&&(delete P.jn_consent,Ue("jn_consent"))}),x.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",pt=>{Te=!Te;const ct=pt.currentTarget;if(Ye){const xe=Ye.selectionStart,st=Ye.selectionEnd;Ye.type=Te?"text":"password",Ye.focus({preventScroll:!0}),xe!==null&&st!==null&&Ye.setSelectionRange(xe,st)}ct.setAttribute("aria-label",Te?"隐藏密码":"显示密码"),ct.innerHTML=Te?hn:bn}),x.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",pt=>{const ct=_s(Z);if(ct){P.jn_account=ct,Ue("jn_account"),we?.focus({preventScroll:!0});return}if(!tt){c=()=>{tt=!0,We&&(We.checked=!0),delete P.jn_consent,Ue("jn_consent"),sa()},wt("consent_ask",pt.currentTarget);return}sa()}),x.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async pt=>{if(pt.preventDefault(),Fe)return;P={},ie="",f&&(f="",x.querySelector('[data-role="jn-form-notice"]')?.remove());const ct=Ie.replace(/\D/g,"");if(ct.length!==9)P.jn_code="请输入 9 位机构邀请码";else if(!ve){const Qe=++qe;Re=!0;try{const kt=await t.resolveInviteCode(ct);if(n||Qe!==qe)return;Re=!1,kt.valid&&kt.organizationName?(ve=kt.organizationName,Qt()):P.jn_code=kt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(kt){if(n||Qe!==qe)return;Re=!1,P.jn_code=kt instanceof Error?kt.message:"暂时无法核验邀请码，请稍后再试。"}}F.trim()?Ra(F.trim())>so&&(P.jn_name=`姓名不超过 ${so} 个字`):P.jn_name="请输入姓名",Ra(z.trim())>Cs&&(P.jn_dept=`部门 / 职务不超过 ${Cs} 个字`);const xe=_s(Z);xe&&(P.jn_account=xe),/^\d{6}$/.test(Y.trim())||(P.jn_vcode="请输入 6 位验证码");const st=Yi(Ce);st&&(P.jn_pwd=st),tt||(P.jn_consent=Pi);for(const Qe of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ue(Qe);if(Ne(),Object.keys(P).length>0){const Qe=Object.keys(P)[0];x.querySelector(`#au-${Qe}`)?.focus({preventScroll:!0});return}Fe=!0,ft("正在提交…","注册并申请加入");try{if(p=await t.registerAndJoin({inviteCode:ct,displayName:F.trim(),departmentTitle:z.trim()||void 0,account:zt(Z),verificationCode:Y.trim(),password:Ce,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,ye()}catch(Qe){if(n)return;Fe=!1,ie=Qe instanceof Error?Qe.message:"暂时无法提交申请，请稍后再试。",ft("正在提交…","注册并申请加入"),Ne()}})}function va(x){cc(x);const _=x.querySelector("#au-ap_org"),G=x.querySelector("#au-ap_prov"),he=x.querySelector("#au-ap_city"),we=x.querySelector("#au-ap_name"),De=x.querySelector("#au-ap_dept"),Ye=x.querySelector("#au-ap_email"),We=x.querySelector("#au-ap_phone"),pt=x.querySelector("#au-ap_sms"),ct=x.querySelector("#au-ap_overview"),xe=x.querySelector("#au-ap_overview-count"),st=x.querySelector("#au-ap_consent");_?.addEventListener("input",()=>{v=_.value,(P.ap_org||ie)&&(delete P.ap_org,ie="",Ue("ap_org"),Ne())}),G?.addEventListener("change",()=>{D=G.value,G.classList.toggle("is-placeholder",!D);const Qe=Ul(D);ne=Qe.length===1?Qe[0]:"",he&&(he.disabled=!D,he.innerHTML=`<option value="" ${ne?"":"selected"}>城市</option>`+Qe.map(kt=>`<option value="${o(kt)}" ${ne===kt?"selected":""}>${o(kt)}</option>`).join(""),he.classList.toggle("is-placeholder",!ne)),D&&ne&&P.ap_region&&(delete P.ap_region,Ue("ap_region"))}),he?.addEventListener("change",()=>{ne=he.value,he.classList.toggle("is-placeholder",!ne),D&&ne&&P.ap_region&&(delete P.ap_region,Ue("ap_region"))}),we?.addEventListener("input",()=>{ce=we.value,(P.ap_name||ie)&&(delete P.ap_name,ie="",Ue("ap_name"),Ne())}),De?.addEventListener("input",()=>{Le=De.value,P.ap_dept&&(delete P.ap_dept,Ue("ap_dept"))}),Ye?.addEventListener("input",()=>{Ze=Ye.value,(P.ap_email||ie)&&(delete P.ap_email,ie="",Ue("ap_email"),Ne())}),We?.addEventListener("input",()=>{if(q=We.value,A+=1,re||be>0){re="",j();const Qe=x.querySelector("#au-ap_phone-hint");Qe&&(Qe.textContent="");const kt=x.querySelector('[data-role="ap-novcode-wrap"]');kt&&(kt.hidden=!0),ut.close();const jt=x.querySelector('[data-act="ap-send-code"]');jt&&(jt.disabled=!1,jt.textContent="获取验证码")}(P.ap_phone||ie)&&(delete P.ap_phone,ie="",Ue("ap_phone"),Ne())}),pt?.addEventListener("input",()=>{ee=pt.value.replace(/\D/g,"").slice(0,6),pt.value=ee,(P.ap_sms||ie)&&(delete P.ap_sms,ie="",Ue("ap_sms"),Ne())}),ct?.addEventListener("input",()=>{ae=ct.value;const Qe=Ra(ae);xe&&(Qe>=Dn*.8?(xe.textContent=`${Qe} / ${Dn}`,xe.hidden=!1):xe.hidden=!0),P.ap_overview&&Qe<=Dn&&(delete P.ap_overview,Ue("ap_overview"))}),st?.addEventListener("change",()=>{ge=st.checked,ge&&P.ap_consent&&(delete P.ap_consent,Ue("ap_consent"))}),x.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Qe=>{const kt=Qa(q);if(kt){P.ap_phone=kt,Ue("ap_phone"),We?.focus({preventScroll:!0});return}if(!ge){c=()=>{ge=!0,st&&(st.checked=!0),delete P.ap_consent,Ue("ap_consent"),wa()},wt("consent_ask",Qe.currentTarget);return}wa()}),x.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Qe=>{if(Qe.preventDefault(),Fe)return;P={},ie="",v.trim()?Ra(v.trim())>Sr&&(P.ap_org=`机构名称不超过 ${Sr} 个字`):P.ap_org="请输入机构名称",(!D||!ne)&&(P.ap_region="请选择所在地区"),ce.trim()?Ra(ce.trim())>so&&(P.ap_name=`姓名不超过 ${so} 个字`):P.ap_name="请输入姓名",Ra(Le.trim())>Cs&&(P.ap_dept=`部门 / 职务不超过 ${Cs} 个字`),po(Ze)||(P.ap_email="请输入有效的电子邮箱");const kt=Qa(q);kt&&(P.ap_phone=kt),/^\d{6}$/.test(ee.trim())||(P.ap_sms="请输入 6 位短信验证码"),Ra(ae)>Dn&&(P.ap_overview=`项目概况不超过 ${Dn} 个字`),ge||(P.ap_consent=Pi);for(const jt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ue(jt);if(Ne(),Object.keys(P).length>0){const jt=Object.keys(P)[0],Nt=jt==="ap_region"?D?"au-ap_city":"au-ap_prov":`au-${jt}`;x.querySelector(`#${Nt}`)?.focus({preventScroll:!0});return}Fe=!0,ft("正在提交…","提交开通申请");try{if(r=await t.submitOrgApplication({organizationName:v.trim(),province:D,city:ne,contactName:ce.trim(),departmentTitle:Le.trim()||void 0,email:zt(Ze),phone:zt(q),smsCode:ee.trim(),projectOverview:ae.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,ye()}catch(jt){if(n)return;Fe=!1,ie=jt instanceof Error?jt.message:"暂时无法提交开通申请，请稍后再试。",ft("正在提交…","提交开通申请"),Ne()}})}function Rt(){ut.close();const x=e.querySelector('[data-role="reg-body-host"]');if(!x)return;x.setAttribute("aria-labelledby","au-tab-"+s);const _=s==="join"?"register-join":"org-application",G=t.authCapabilities.has(_)?"":`<div class="au-notice-soft au-form-notice" role="status">${co}<span>${Ps[_]}</span></div>`;s==="join"?(x.innerHTML=G+Dt(),Sa(x)):(x.innerHTML=G+$a(),va(x))}function nt(x,_=!1){s===x||Fe||(s=x,P={},ie="",f="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(G=>{const he=G.dataset.tab===x;G.setAttribute("aria-selected",String(he)),G.tabIndex=he?0:-1,he&&_&&G.focus({preventScroll:!0})}),vo(e),Rt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function vt(){if(r)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(r.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(r.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${Ho}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(r.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(r.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const x=p;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(x.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(x.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(x.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Ho}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(x.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(x.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${ie?"":"hidden"}>
          ${fn}
          <span data-role="ferr-text">${o(ie)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${h?"disabled":""}>${h?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function at(x){T(),m=x,N=window.setInterval(()=>{m-=1,m<=0&&T();const _=e.querySelector('[data-act="iv-send-sec"]');_&&(_.disabled=m>0,_.textContent=m>0?`${m} 秒后重发`:se?"重新获取":"获取验证码")},1e3)}function Pa(x){return x.requiredSecondaryChannel!==void 0?x.requiredSecondaryChannel:Vc(x.kind,x.role,x.targetChannel)}function Mt(x){return zt(x).toLowerCase().replace(/[\s\-()]/g,"")}function on(x,_){if(!x)return!1;const G=Mt(_.targetValue);if(!G)return!1;const he=_.targetChannel==="email"?x.email:x.phone;return!!he&&Mt(he)===G}async function xa(x){const _=x==="phone"?Qa(U):po(U)?"":"请输入有效的电子邮箱";if(_){P.iv_sec=_,Ue("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete P.iv_sec,Ue("iv_sec");const G=zt(U),he=++H,we=e.querySelector('[data-act="iv-send-sec"]');we&&(we.disabled=!0,we.textContent="发送中…");try{const De=await t.sendVerificationCode({target:G,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||he!==H||zt(U)!==G)return;se=De.maskedTarget||gn(G);const Ye=e.querySelector("#au-iv_sec-hint");Ye&&(Ye.textContent=`验证码已发送至 ${se}`);const We=e.querySelector('[data-role="iv-novcode-wrap"]');We&&(We.hidden=!1),at(De.cooldownSeconds||60),we&&(we.disabled=!0,we.textContent=`${m} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(De){if(n||he!==H||zt(U)!==G)return;we&&(we.disabled=!1,we.textContent=se?"重新获取":"获取验证码"),ie=De instanceof Error?De.message:"暂时无法发送验证码，请稍后再试。",Ne()}}function Wa(){if(S)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(C&&C.status==="accepted"){const xe=C.kind==="owner",st=xe?"机构已完成开通":"邀请已被接受",Qe=g?`该${xe?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(C.organizationName)}</b>。`:`该${xe?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(C.organizationName)}</b>。`;return{title:`${st} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${st}</h1>
          <p class="au-lead">${Qe}</p>
          <button type="button" class="au-secondary" data-act="${g?"iv-back-ws":"back-login"}"><span>${g?"进入工作区":"前往登录"}</span></button>
        `}}if($||!C||C.status!=="pending"){const xe=C?.kind==="owner",st=C?.organizationName?o(C.organizationName):"",Qe=C?.inviterName?o(C.inviterName):"机构管理员";let kt="邀请链接已失效",jt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return $==="unavailable"?(kt="暂时无法核验邀请",jt=o(Ps.invitation)):$==="temporary"?(kt="暂时无法核验链接",jt="暂时无法读取邀请信息，请稍后重试。"):C?.status==="expired"?(kt=xe?"开通链接已过期":"邀请链接已过期",jt=xe?`开通${st?`<b>${st}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${st?`<b>${st}</b>的`:""}邀请链接已过期，请联系${Qe}重新发送。`):C?.status==="revoked"&&(kt=xe?"开通链接已撤销":"邀请已撤销",jt=xe?`开通${st?`<b>${st}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${st?`<b>${st}</b>的`:""}邀请已被撤销，如需加入请联系${Qe}重新发送。`),{title:`${kt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${kt}</h1>
          <p class="au-lead">${jt}</p>
          ${$==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${g?"iv-back-ws":"back-login"}"><span>${g?"返回工作区":"返回登录"}</span></button>
        `}}const x=C,_=x.kind==="owner",G=_?"开通机构":"加入机构",he=x.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",we=x.targetChannel==="phone"?Vl(x.targetValue):x.targetValue;if(g){if(on(g,x)){const kt=_?`<b>${o(x.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(x.expiresAt)}</span>`:`${o(x.inviterName||"机构管理员")}邀请你以${o(x.roleLabel||"成员")}身份加入<b>${o(x.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(x.expiresAt)}</span>`;return{title:`${G} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${G}</h1>
            <p class="au-lead">${kt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(x.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(x.roleLabel||(_?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(g.displayName)} ｜ ${o(we)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ie?"":"hidden"}>
              ${fn}
              <span data-role="ferr-text">${o(ie)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Fe?"disabled":""}>
              ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${_?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const xe=gn(x.targetValue),st=g.email||(g.phone?Vl(g.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${_?`该开通链接面向 <b>${o(xe)}</b> 开通${o(x.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(xe)}</b> 加入${o(x.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(g.displayName)}${st?` ｜ ${o(st)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(xe)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(x.accountExists){const xe=_?`<b>${o(x.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(x.expiresAt)}</span>`:`${o(x.inviterName||"机构管理员")}邀请你以${o(x.roleLabel||"成员")}身份加入<b>${o(x.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(x.expiresAt)}</span>`;return{title:`${G} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${G}</h1>
          <p class="au-lead">${xe}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(x.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(x.roleLabel||(_?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(we)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${_?"登录并开通":"登录并加入"}</span></button>
        `}}const De=_?`<b>${o(x.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(x.expiresAt)}</span>`:`${o(x.inviterName||"机构管理员")}邀请你以${o(x.roleLabel||"成员")}身份加入<b>${o(x.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(x.expiresAt)}</span>`,Ye=_?"完成开通":"注册并加入",We=Pa(x),pt=_?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Hl}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${x.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(we)}</span>
            </div>
            ${x.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${x.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${o(x.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${he}</span>
            <span class="au-lab-status">${Hl}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(we)}</span>
          </div>
        </div>`,ct=We?(()=>{const xe=We==="phone",st=xe?"手机号码":"电子邮箱",Qe=xe?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",kt=xe?"短信验证码":"邮件验证码",jt=xe?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${P.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${st}</label>
                  ${ro("au-iv-sec-info",`${st}说明`,[Qe])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${xe?"tel":"email"}" inputmode="${xe?"tel":"email"}" autocomplete="${xe?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(U)}" aria-invalid="${P.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${m>0?"disabled":""}>
                  ${m>0?`${m} 秒后重发`:se?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(P.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${se?`验证码已发送至 ${o(se)}`:""}</p>
            </div>

            <div class="au-field ${P.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${kt}</label>
                <span data-role="iv-novcode-wrap" ${se?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${jt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Q)}" aria-invalid="${P.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(P.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${G} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${G}</h1>
        <p class="au-lead">${De}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Fe?"disabled":""}>
            ${pt}

            <div class="au-field ${P.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(K)}" aria-invalid="${P.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(P.iv_name??"")}</p>
            </div>

            ${ct}

            <div class="au-field ${P.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${ro("au-iv-pwd-info","设置密码说明",Ki)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${fe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(V)}" aria-invalid="${P.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${fe?"隐藏密码":"显示密码"}">
                  ${fe?hn:bn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(P.iv_pwd??"")}</p>
            </div>

            ${xt("au-iv_consent","iv_consent",Se,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ie?"":"hidden"}>
              ${fn}
              <span data-role="ferr-text">${o(ie)}</span>
            </div>

            <button type="submit" class="au-primary" ${Fe?"disabled":""}>
              ${Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${_?"正在开通…":"正在提交…"}</span>`:`<span>${Ye}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Pt(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{le(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{W(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!C)return;const ct=`#invite?token=${encodeURIComponent(C.token)}`,xe=C.kind==="owner"?`登录后即可开通${C.organizationName}`:`登录后即可加入${C.organizationName}`;W(),a.onGoLoginForInvite?a.onGoLoginForInvite(C.targetValue,xe,ct):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!C)return;const ct=`#invite?token=${encodeURIComponent(C.token)}`,st=`请使用 ${gn(C.targetValue)} 登录以${C.kind==="owner"?"开通机构":"接受邀请"}`;W(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(ct,st):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Fe||!C)){Fe=!0,ie="",ye();try{const ct=await t.acceptInvitation({token:C.token});if(n)return;W(),a.onAuthenticated(ct)}catch(ct){if(n)return;Fe=!1,ie=ct instanceof Error?ct.message:"暂时无法确认加入，请稍后再试。",ye()}}});const x=e.querySelector('form[data-reg-form="invite"]');if(!x||!C)return;const _=e.querySelector("#au-iv_name"),G=e.querySelector("#au-iv_sec"),he=e.querySelector("#au-iv_seccode"),we=e.querySelector("#au-iv_pwd"),De=e.querySelector("#au-iv_consent"),Ye=C.kind==="owner",We=Ye?"完成开通":"注册并加入",pt=Pa(C);_?.addEventListener("input",()=>{K=_.value,(P.iv_name||ie)&&(delete P.iv_name,ie="",Ue("iv_name"),Ne())}),G?.addEventListener("input",()=>{if(U=G.value,H+=1,se||m>0){se="",T();const ct=e.querySelector("#au-iv_sec-hint");ct&&(ct.textContent="");const xe=e.querySelector('[data-role="iv-novcode-wrap"]');xe&&(xe.hidden=!0),ut.close();const st=e.querySelector('[data-act="iv-send-sec"]');st&&(st.disabled=!1,st.textContent="获取验证码")}(P.iv_sec||ie)&&(delete P.iv_sec,ie="",Ue("iv_sec"),Ne())}),he?.addEventListener("input",()=>{Q=he.value.replace(/\D/g,"").slice(0,6),he.value=Q,(P.iv_seccode||ie)&&(delete P.iv_seccode,ie="",Ue("iv_seccode"),Ne())}),we?.addEventListener("input",()=>{V=we.value,(P.iv_pwd||ie)&&(delete P.iv_pwd,ie="",Ue("iv_pwd"),Ne())}),De?.addEventListener("change",()=>{Se=De.checked,Se&&P.iv_consent&&(delete P.iv_consent,Ue("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",ct=>{if(!pt)return;const xe=pt==="phone"?Qa(U):po(U)?"":"请输入有效的电子邮箱";if(xe){P.iv_sec=xe,Ue("iv_sec"),G?.focus({preventScroll:!0});return}if(!Se){c=()=>{Se=!0,De&&(De.checked=!0),delete P.iv_consent,Ue("iv_consent"),xa(pt)},wt("consent_ask",ct.currentTarget);return}xa(pt)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",ct=>{fe=!fe;const xe=ct.currentTarget;if(we){const st=we.selectionStart,Qe=we.selectionEnd;we.type=fe?"text":"password",we.focus({preventScroll:!0}),st!==null&&Qe!==null&&we.setSelectionRange(st,Qe)}xe.setAttribute("aria-label",fe?"隐藏密码":"显示密码"),xe.innerHTML=fe?hn:bn}),x.addEventListener("submit",async ct=>{if(ct.preventDefault(),Fe||!C)return;if(P={},ie="",K.trim()?Ra(K.trim())>so&&(P.iv_name=`姓名不超过 ${so} 个字`):P.iv_name="请输入姓名",pt){const Qe=pt==="phone"?Qa(U):po(U)?"":"请输入有效的电子邮箱";Qe&&(P.iv_sec=Qe),/^\d{6}$/.test(Q.trim())||(P.iv_seccode=pt==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const xe=Yi(V);xe&&(P.iv_pwd=xe),Se||(P.iv_consent=Pi);const st=pt?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Qe of st)Ue(Qe);if(Ne(),Object.keys(P).length>0){const Qe=Object.keys(P)[0];e.querySelector(`#au-${Qe}`)?.focus({preventScroll:!0});return}Fe=!0,ft(Ye?"正在开通…":"正在提交…",We);try{const Qe=await t.acceptInvitation({token:C.token,displayName:K.trim(),password:V,consentAcceptedAt:new Date().toISOString(),...pt?{secondaryContact:zt(U),secondaryVerificationCode:Q.trim()}:{}});if(n)return;W(),a.onAuthenticated(Qe)}catch(Qe){if(n)return;Fe=!1,ie=Qe instanceof Error?Qe.message:"暂时无法完成激活，请稍后再试。",ft(Ye?"正在开通…":"正在提交…",We),Ne()}})}function oe(x){x.querySelectorAll('[data-act="back-login"]').forEach(_=>{_.addEventListener("click",()=>{W(),a.onBackToLogin()})})}function Me(x){return`<div class="au-logo">${nc}</div>${x}`}function ye(){k?.(),k=null,ut.close();let x="";if(p||r){const _=vt();document.title=_.title,x=_.bodyHtml}else if(E){const _=Wa();document.title=_.title,x=_.bodyHtml}else document.title="注册 ｜ PACOM Station",x=`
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
            <main class="au-group">${Me(x)}</main>
          </div>
          ${lc()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,oe(e),e.querySelectorAll('[data-act="open-contact"]').forEach(_=>{_.addEventListener("click",G=>{wt("contact",G.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",_=>{!p||!t.withdrawJoinApplication||h||wt("withdraw_confirm",_.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(_=>{_.addEventListener("click",()=>{const G=_.dataset.copyVal??"";G&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(G).catch(()=>{}),_.classList.add("is-copied"),_.setAttribute("aria-label","已复制申请单号"),_.innerHTML=oc,me!==null&&window.clearTimeout(me),me=window.setTimeout(()=>{me=null,_.classList.remove("is-copied"),_.setAttribute("aria-label","复制申请单号"),_.innerHTML=Ho},1800))})}),!p&&!r&&!E?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(_=>{_.addEventListener("click",()=>{const G=_.dataset.tab;G&&nt(G,!1)}),_.addEventListener("keydown",G=>{const he=Ja.indexOf(s);G.key==="ArrowRight"?(G.preventDefault(),nt(Ja[(he+1)%Ja.length],!0)):G.key==="ArrowLeft"?(G.preventDefault(),nt(Ja[(he-1+Ja.length)%Ja.length],!0)):G.key==="Home"?(G.preventDefault(),nt(Ja[0],!0)):G.key==="End"&&(G.preventDefault(),nt(Ja[Ja.length-1],!0))})}),Rt(),vo(e)):E&&!S&&Pt(),k=dc(e)}function $e(){const x=e.querySelector("main.au-group");if(!x)return;const _=Wa();document.title=_.title,x.innerHTML=Me(_.bodyHtml),oe(x),S||Pt()}async function le(x=!1){if(!(n||S)){S=!0,C=null,$=null,x?$e():ye();try{const _=await t.getInvitationPreview(y);if(n)return;Iu(_,y)?(C=_,K=_.prefillName??""):$="temporary"}catch(_){if(n)return;if(!t.authCapabilities.has("invitation"))$="unavailable";else{const G=_&&typeof _=="object"&&"status"in _?_.status:void 0,he=_&&typeof _=="object"&&"code"in _?_.code:void 0;$=G===410||G===404&&he==="NOT_FOUND"?"invalid":"temporary"}}if(S=!1,$e(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!g&&C?.status==="pending"&&!C.accountExists){const _=Pa(C),G=K.trim()?_?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(G)?.focus({preventScroll:!0})}else if(x){const _=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");_?.tagName==="H1"&&(_.tabIndex=-1),_?.focus({preventScroll:!0})}}}}E&&y&&!p&&!r?le():(ye(),!E&&!p&&!r&&Ie.replace(/\D/g,"").length===9&&(aa(Ie),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Du(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Pu(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Ps as A,Xc as F,Gc as P,Zc as a,Oa as b,Cu as c,Au as d,_u as e,Mu as f,qu as g,un as h,Du as i,Ee as j,Eu as k,Yc as l,Fu as m,Al as n,Pu as p,kr as r,ya as s,Lu as u,ta as w};
