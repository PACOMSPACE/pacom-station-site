import{P as qr,m as Pl,R as _o,n as Wn,k as bo,o as Uc,l as Wc,a as Zo,r as Vc,v as Zc,p as Gc,q as Kc,s as Yc,t as Xc,B as ra,M as zo,z as Jc,h as Oi,c as Qc,g as ed}from"./contracts-DBZnpbyt.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const Ts={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},td="密码登录尚未接通。",ad=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function nd(e){const t=ad.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const od=new Set(qr.filter(e=>e!=="password-username"));function Tu(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):od;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(qr.filter(n=>a.has(n)))}let Ni;function Bu(e){Ni=e}const ta={get persistent(){return Ni?.persistent??globalThis.localStorage},get tab(){return Ni?.tab??globalThis.sessionStorage}};function pa(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function Ar(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function La(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function Fa(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function al(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(Fa(a,e,t).map(y=>y.id)),c=n.filter(y=>y.floorId===e&&(!l||i.has(y.deviceId))),u=new Set(c.map(y=>y.id));return{alarms:c,orders:s.filter(y=>y.floorId===e&&(!l||(y.deviceId?i.has(y.deviceId):!!(y.alarmId&&u.has(y.alarmId)))))}}function sd(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function Ha(e,t){const a=e.projects.filter(y=>t.allowedProjectIds.includes(y.id)),n=new Set(a.map(y=>y.id)),s=e.buildings.filter(y=>n.has(y.projectId)&&t.allowedBuildingIds.includes(y.id)),l=new Set(s.map(y=>y.id)),i=e.floors.filter(y=>l.has(y.buildingId)&&t.allowedFloorIds.includes(y.id)),c=new Set(i.map(y=>y.id)),u=e.zones.filter(y=>c.has(y.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(y.id)));return{projects:a,buildings:s,floors:i,zones:u,...e.projectSpaces?{projectSpaces:sd(e,t)}:{}}}function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Ii(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const Oo=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Go(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function Hi(e,t){const a=Oo(e.names.at(-1));if(a===t)return!0;const n=Go(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Go(a))}function id(e,t){const a=e.names.slice(0,-1).map(Oo);function n(l){let i=t;for(const c of l){if(!i.startsWith(c))return!1;i=i.slice(c.length).replace(/^\//,"")}return Hi(e,i)}function s(l){let i=t;for(const c of[...l].reverse()){if(!i.endsWith(c))return!1;i=i.slice(0,-c.length).replace(/\/$/,"")}return Hi(e,i)}return a.some((l,i)=>{const c=a.slice(i);return n(c)||s(c)})}function ld(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Go(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function rd(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(y=>Hi(y,n));if(s.length)return s;const l=e.filter(y=>id(y,n));if(l.length)return l;const i=a.join(""),c=y=>Oo(y.names.at(-1)),u=e.some(y=>y.level==="floor")?ld(a):[];return e.filter(y=>{const p=c(y),r=y.names.slice(0,-1).map(Oo),m=r.join("");function b(x){const C=x.indexOf(r[0]??""),f=r[1];return C>=0&&f?x.every((v,k)=>k===C||(/^\d+$/.test(v)?f===v:f.includes(v))):x.every(v=>/^\d+$/.test(v)?r.includes(v):m.includes(v))}if(a.includes(p)&&b(a.filter(x=>x!==p)))return!0;if(u.length){if(y.level==="floor")return u.some(x=>(y.floorNumber===x.number||Go(p)===x.number)&&b(x.parents));if(Go(i)!==void 0)return!1}const j=Oo(y.place??"");return p.includes(i)||j&&j.includes(i)?!0:a.length>1&&a.some(x=>p.includes(x)||j.includes(x))&&a.every(x=>p.includes(x)||m.includes(x)||j.includes(x))})}const cd={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function dd(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function je(e,t=16,a=""){const n=dd(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${cd[e]}</svg>`}const Ks="pacom.web.spaceScope.v1";function pd(){try{if(ta.tab){const e=ta.tab.getItem(Ks);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let Bs;function cn(){return Bs??=pd()}function Sa(e){Bs=e;try{ta.tab&&ta.tab.setItem(Ks,JSON.stringify(e))}catch{}return Bs}function ud(){try{return!!ta.tab.getItem(Ks)}catch{return!1}}function Tl(){Bs={level:"all-projects"};try{ta.tab&&ta.tab.removeItem(Ks)}catch{}}function nl(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function oa(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function md(e){const t=Ha(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(C=>({key:"project:"+C.id,names:[C.name],level:"project",place:[C.province,C.city,C.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(C=>[C.id,C.name])),l=new Map(t.buildings.map(C=>[C.id,{key:["building",C.projectId,C.id].join(":"),names:[s.get(C.projectId),C.name],parent:"project:"+C.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),c=a==="floor"?[...t.floors].sort((C,f)=>+(f.kind==="roof")-+(C.kind==="roof")||Number(Ii(f))-Number(Ii(C))).map(C=>{const f=l.get(C.buildingId);return{key:"floor:"+f.key.slice(9)+":"+C.id,names:[...f.names,C.name],parent:f.key,level:"floor",floorNumber:Ii(C),alarm:i.has(C.id)}}):[],u={key:"all",level:"all",names:["全部项目"]},y=[],p=new Map;if(e.includeProjectSpaces&&a!=="project")for(const C of t.projectSpaces??[]){const f="space:"+C.id,v=[s.get(C.projectId),C.name];y.push({key:f,names:v,parent:"project:"+C.projectId,level:"building"}),p.set(f,{projectId:C.projectId,id:C.id});for(const k of C.kind==="shared-underground"?C.floors:[]){const g="space-floor:"+k.id;y.push({key:g,names:[...v,k.name],parent:f,level:"floor",floorNumber:String(k.level)}),p.set(g,{projectId:C.projectId,id:C.id,floorId:k.id})}}const r=[u,...n,...a==="project"?[]:l.values(),...c,...y],m=new Map(r.map(C=>[C.key,C])),b=new Map;for(const C of r){if(!C.parent)continue;const f=b.get(C.parent);f?f.push(C):b.set(C.parent,[C])}const j=e.scope??cn();let x=oa(j);return a==="project"&&j.level!=="all-projects"&&(x="project:"+j.projectId),a==="building"&&j.level==="floor"&&(x=["building",j.projectId,j.buildingId].join(":")),{choices:r,byKey:m,children:b,spaceTargets:p,roots:[u,...n],selected:m.get(x)??u,granularity:a,projectCount:n.length}}function ji({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Mr(e,t){const a=r=>r.names.at(-1);function n(r,m=""){const b=r.key===e.selected.key,j=e.children.has(r.key),x=r.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",C=j?`<span class="pacom-space-chevron" aria-hidden="true">${je("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${b?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(r.key)}" aria-current="${b}" tabindex="-1"${j?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(r))}${x}</span>${m?"<small>"+o(m)+"</small>":""}</span>${C}
    </button></div>`}function s(r,m,b){const j=b?o(a(b)):"项目",x=r==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回上一级">${je("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${r}" data-pane-path="${o(b?.key??"root")}" ${t.column===r?"data-shown":""}>
      <div class="pacom-space-pop-label">${x}<span role="heading" aria-level="2">${j}</span></div>${m.map(C=>n(C)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let c,u=!0;if(t.query.trim()){const r=rd(e.choices,t.query),m={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},b=new Set(r.map(f=>f.level==="building"&&e.spaceTargets.has(f.key)?"共用区域":m[f.level])),j=b.size===1?[...b][0]:"搜索结果",x=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";c=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${r.length?j+" "+r.length:x}</div>
      ${r.map(f=>n(f,f.names.slice(0,-1).join(" / ")||(f.place&&!a(f).includes(t.query.trim())?f.place:""))).join("")}</div>`;const C=e.byKey.get(t.searchRoot??"");if(!C)return c;u=C.level==="project"}else c=s("project",e.roots);if(!l||!e.children.has(l.key))return c;const y=u?s("building",e.children.get(l.key),l):"",p=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return c+y+p}function fd(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((c,u)=>u<n.length-1?`<span class="pacom-path-muted">${o(c)}</span>`:o(c)).join(" ｜ "),i=t.spaceTargets.size?"搜索项目或空间":t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${je("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${je("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${je("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Mr(t,a)}</div></div>`:""}
    </div>`}function $o(){let e,t,a=!1,n=!1,s=!1,l=!1,i,c,u=null,y="",p;const r=new Map;let m,b=!1,j;function x(C){C?.querySelectorAll("[data-pane-path]").forEach(f=>{f.getClientRects().length&&r.set(f.dataset.panePath,f.scrollTop)})}return{deferWhileComposing(C){return!b||!c?.isConnected?!1:(j=C,!0)},render(C){m?.abort(),i=void 0,b=!1,j=void 0;const f=typeof document>"u"?null:document.activeElement,v=a&&C.isOpen?c:void 0;u&&f===u&&!C.isOpen&&(n=!0),v?x(v):r.clear();const k=v?.querySelector("[data-search-results]")?.scrollTop??0;if(r.set("results",k),y="",f&&v?.contains(f)){const g=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(U=>f.hasAttribute(U));y=g?"["+g+'="'+CSS.escape(f.getAttribute(g)??"")+'"]':"[data-global-space-search]"}return c=void 0,p=a&&C.isOpen&&typeof HTMLInputElement<"u"&&f instanceof HTMLInputElement&&f.hasAttribute("data-global-space-search")?[f.selectionStart??0,f.selectionEnd??0]:void 0,e=md(C),!a||!C.isOpen?t=ji(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...ji(e),query:t.query}),a=C.isOpen,fd(C,e,t)},bind(C,f){const v=C.querySelector("button.pacom-path-trigger");u=v,n&&v&&(v.focus({preventScroll:!0}),n=!1),v?.addEventListener("pointerdown",D=>{l=D.pointerType==="mouse"}),v?.addEventListener("click",D=>{D.stopPropagation(),s=D.detail===0,f.onToggle()});function k(D){f.onPick(Sa(nl(D.key)))}const g=C.querySelector('[data-role="global-space-pop"]');if(C.querySelectorAll("[data-global-space-pick]").forEach(D=>{g?.contains(D)||D.addEventListener("click",P=>{P.stopPropagation();const ie=e.byKey.get(D.dataset.globalSpacePick);ie&&(i?.(!1),k(ie))})}),!a||!v)return;const U=g?.querySelector("[data-global-space-search]"),z=g?.querySelector(".pacom-space-pop-cols");if(!g||!U||!z)return;c=g,g.toggleAttribute("data-keyboard-focus",s),m=new AbortController;const{signal:ae}=m;function re(){b=!1;const D=j;j=void 0,D&&queueMicrotask(()=>{C.isConnected&&D()})}function L(D=!1){ae.aborted||(m?.abort(),i=void 0,a=!1,c=void 0,f.onDismiss(),re(),g.remove(),v.setAttribute("aria-expanded","false"),D&&v.focus({preventScroll:!0}))}i=L,g.addEventListener("pointerdown",()=>{s=!1,g.removeAttribute("data-keyboard-focus")});const N=g.querySelector("[data-clear-space-search]"),te=e.children.size?e.granularity==="floor"&&e.choices.some(D=>D.level==="floor")?3:2:1,H=window.matchMedia("(any-hover: hover)");function be(){const D=v.getBoundingClientRect(),P=window.visualViewport,ie=P?.width??innerWidth,B=P?.height??innerHeight,_e=P?.offsetLeft??0,Ye=P?.offsetTop??0;if(D.bottom<=Ye||D.top>=Ye+B||D.right<=_e||D.left>=_e+ie){L();return}const S=Math.max(0,ie-16),Q=z.children.length,oe=S<520,ge=Math.min(S,!oe&&te>1?520:400),de=Math.max(_e+8,Math.min(D.left,_e+ie-8-ge)),ye=Math.min(_e+ie-8-de,400+(te-1)*240),O=te>1?Math.min(240,Math.max(140,(ye-400)/(te-1))):0,A=Math.min(400,ye-O*(te-1)),ve=oe?ge:A+O*(Q-1),F=Ye+B-D.bottom-14,le=D.top-Ye-14,Fe=F<220&&le>F;g.toggleAttribute("data-narrow",oe),g.toggleAttribute("data-stacked",oe&&(H.matches||l)),g.toggleAttribute("data-up",Fe),z.dataset.columns=String(Q),z.style.setProperty("--pacom-picker-first",A+"px"),z.style.setProperty("--pacom-picker-child",O+"px"),z.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((Fe?le:F)-U.parentElement.offsetHeight)/te))+"px"),g.style.width=ve+"px",g.style.maxHeight=Math.max(0,Fe?le:F)+"px";const mt=(!P||P.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");g.style.left=mt?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${ge+8}px))`:de+"px",g.style.top=(Fe?D.top-6-g.offsetHeight:D.bottom+6)+"px";const nt=new Set(Array.from(z.children).filter(dt=>dt.getClientRects().length).map(dt=>dt.dataset.panePath));z.querySelectorAll("[aria-expanded]").forEach(dt=>{dt.setAttribute("aria-expanded",String(nt.has(dt.dataset.globalSpacePick)))})}function ne(D=z){return[...D.querySelectorAll(".pacom-space-pop-item")].filter(P=>P.getClientRects().length)}function G(D,P=!1,ie=!0){if(!D||(z.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(S=>{S.tabIndex=-1}),D.tabIndex=0,P&&D.focus({preventScroll:!0}),!ie))return;const B=D.closest(".pacom-space-pop-col"),_e=D.getBoundingClientRect(),Ye=B.getBoundingClientRect();_e.top<Ye.top?B.scrollTop+=_e.top-Ye.top:_e.bottom>Ye.bottom&&(B.scrollTop+=_e.bottom-Ye.bottom)}function ke(){for(const D of z.querySelectorAll(".pacom-space-pop-col")){const P=r.get(D.dataset.panePath??"results");P!==void 0&&(D.scrollTop=P)}}function Be(D=!1,P){x(g);const ie=document.activeElement,B=ie?.closest("[data-global-space-pick]"),_e=z.contains(ie),Ye=document.createElement("template");Ye.innerHTML=Mr(e,t);const S=Array.from(Ye.content.children);for(const[de,ye]of S.entries()){const O=z.children[de];O?O.dataset.panePath!==ye.dataset.panePath||O.dataset.query!==ye.dataset.query?O.replaceWith(ye):O.toggleAttribute("data-shown",ye.hasAttribute("data-shown")):z.append(ye)}for(;z.children.length>S.length;)z.lastElementChild.remove();for(const de of z.querySelectorAll("[data-global-space-pick]")){const ye=de.dataset.globalSpacePick===e.selected.key;de.setAttribute("aria-current",String(ye)),de.closest(".pacom-space-choice").classList.toggle("is-active",ye)}N.hidden=!t.query,be(),ke();const Q=ne(),oe=P&&Q.find(de=>de.dataset.globalSpacePick===P)||D&&Q.find(de=>de.closest("[data-shown]"))||Q.find(de=>de===B)||Q.find(de=>de.getAttribute("aria-current")==="true")||Q[0],ge=D||_e&&!z.contains(document.activeElement);G(oe,ge,ge)}function Ce(D,P,ie){const B=e.children.has(D.key);if(!B&&ie!=="hover")return;const _e=!!P.closest("[data-search-results]"),Ye=ie==="confirm"?void 0:_e?B?D.key:void 0:t.searchRoot;let S=t.project,Q=t.building,oe=t.column;if(D.level==="project"||D.level==="all")S=B?D.key:"",(ie!=="hover"||S!==t.project||Ye!==t.searchRoot)&&(Q="",oe=B?"building":"project");else if(D.level==="building")S=D.parent,Q=B?D.key:"",oe=B?"floor":"building";else if(_e&&ie==="hover")S="",Q="",oe="project";else return;ie==="hover"&&S===t.project&&Q===t.building&&oe===t.column&&Ye===t.searchRoot||(ie==="confirm"&&(U.value=t.query=""),Object.assign(t,{project:S,building:Q,column:oe,searchRoot:Ye}),Be(ie!=="hover",ie==="confirm"?D.key:void 0))}function _(D){const P=e.byKey.get(D.dataset.globalSpacePick);if(!P)return;const ie=e.spaceTargets.get(P.key);if(ie){!ie.floorId&&e.children.has(P.key)?Ce(P,D,"confirm"):(L(!0),f.onProjectSpace?.(ie.id,ie.floorId));return}if(e.children.has(P.key)){const B=e.selected.key!==P.key||oa(cn())!==P.key;e.selected=P,Ce(P,D,"confirm"),B&&k(P)}else n=!0,L(!0),k(P)}function W(D){const P=D==="project"?t.project:t.building;P===t.searchRoot&&(t.searchRoot=void 0),t.column=D,t.building="",D==="project"&&(t.project=""),Be(!0,P)}let Y,J;function Ae(){clearTimeout(J),Y=void 0}g.addEventListener("pointermove",D=>{if(D.pointerType!=="mouse"||D.buttons||b)return;l||(l=!0,!H.matches&&g.hasAttribute("data-narrow")&&be());const P=D.target.closest("[data-global-space-pick]")??void 0;P!==Y&&(Ae(),P&&(Y=P,J=setTimeout(()=>{const ie=e.byKey.get(P.dataset.globalSpacePick);!ae.aborted&&P.isConnected&&P.matches(":hover")&&ie&&Ce(ie,P,"hover")},120)))}),g.addEventListener("pointerleave",Ae),g.addEventListener("pointerdown",Ae),ae.addEventListener("abort",Ae,{once:!0}),g.showPopover?.(),be();const De=ne();if(G(De.find(D=>D.getAttribute("aria-current")==="true")??De[0]),ke(),y){const D=g.querySelector(y);D?.matches(".pacom-space-pop-item")&&D.getClientRects().length?G(D,!0):(D?.getClientRects().length?D:U).focus({preventScroll:!0})}p&&U.setSelectionRange(...p);function Qe(){!b&&t.query!==U.value&&(Ae(),t={...ji(e),query:U.value},Be())}U.addEventListener("compositionstart",()=>{b=!0}),U.addEventListener("compositionend",()=>{re(),Qe()}),U.addEventListener("input",Qe),g.addEventListener("click",D=>{D.stopPropagation();const P=D.target.closest("button");if(!P)return;if(P.hasAttribute("data-close-space"))return L(!0);if(P.hasAttribute("data-clear-space-search")){U.value="",Qe(),U.focus();return}const ie=P.dataset.spaceBack;if(ie==="project"||ie==="building")return W(ie);P.hasAttribute("data-global-space-pick")&&_(P)}),g.addEventListener("keydown",D=>{if(Ae(),D.isComposing||b||D.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(D.key)&&(s=!0,g.setAttribute("data-keyboard-focus","")),D.key==="Escape"||D.key==="Tab"&&D.shiftKey&&D.target===U){D.preventDefault(),D.stopPropagation(),L(!0);return}const P=D.target;if(P===U){if(D.key==="Enter"&&t.query.trim()){const oe=ne(z.querySelector("[data-search-results]")??z);oe.length===1&&(D.preventDefault(),_(oe[0]));return}if(D.key!=="ArrowDown"&&D.key!=="ArrowUp")return}const ie=P.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),B=P.closest(".pacom-space-pop-col");if(D.key==="ArrowRight"&&ie){const oe=e.byKey.get(ie.dataset.globalSpacePick);oe&&e.children.has(oe.key)&&(D.preventDefault(),Ce(oe,ie,"right"));return}if(D.key==="ArrowLeft"&&B&&!B.hasAttribute("data-search-results")){const oe=B.dataset.spaceColumn==="floor"?"building":B.dataset.spaceColumn==="building"?"project":void 0;oe&&(D.preventDefault(),W(oe));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(D.key))return;const _e=ne(B??z);if(!_e.length)return;D.preventDefault();const Ye=ie?_e.indexOf(ie):-1,S=_e.length-1,Q=D.key==="Home"?0:D.key==="End"?S:D.key==="ArrowDown"?Math.min(S,Ye+1):Ye<0?S:Math.max(0,Ye-1);G(_e[Q],!0)});const se=D=>{D.target instanceof Node&&!g.contains(D.target)&&!v.contains(D.target)&&L()};document.addEventListener("focusin",se,{signal:ae}),document.addEventListener("pointerdown",se,{capture:!0,signal:ae});const me=()=>{if(be(),!ae.aborted&&!ne().some(D=>D.tabIndex===0)){const D=ne();G(D.find(P=>P.getAttribute("aria-current")==="true")??D[0],!!z.contains(document.activeElement))}};window.addEventListener("resize",me,{signal:ae}),document.addEventListener("transitionend",D=>{!g.contains(D.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(D.propertyName)&&me()},{capture:!0,signal:ae}),window.visualViewport?.addEventListener("resize",me,{signal:ae}),window.visualViewport?.addEventListener("scroll",be,{signal:ae}),document.addEventListener("scroll",D=>{g.contains(D.target)||be()},{capture:!0,signal:ae});const Ne=new IntersectionObserver(D=>{D.some(P=>!P.isIntersecting)&&L()});Ne.observe(v);const we=new MutationObserver(()=>{g.isConnected||m?.abort()});we.observe(C.ownerDocument.body,{childList:!0,subtree:!0}),ae.addEventListener("abort",()=>{we.disconnect(),Ne.disconnect()},{once:!0})}}}function gd(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,c)=>{const u=t.get(i);if(u&&u.expiresAt>Date.now())return u.promise;const y={promise:c(),expiresAt:1/0};return t.set(i,y),y.promise.then(()=>{y.expiresAt=Date.now()+a},()=>{t.get(i)===y&&t.delete(i)}),y.promise};return{adapter:new Proxy(e,{get(i,c,u){if(c==="subscribeFloorEvents")return(p,r,m,b)=>i.subscribeFloorEvents(p,j=>((j.type==="telemetry.updated"||j.type==="device.connectivity")&&t.delete(`getFloorDevices:${p}`),j.type==="alarm.changed"&&(t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`)),r(j)),()=>{t.delete(`getFloorDevices:${p}`),t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`),m?.()},b);if(c==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(c==="getFloorDevices")return p=>s(`getFloorDevices:${p}`,()=>i.getFloorDevices(p));if(c==="listAlarms")return p=>s(`listAlarms:${p}`,()=>i.listAlarms(p));if(c==="listWorkOrders")return p=>s(`listWorkOrders:${p}`,()=>i.listWorkOrders(p));const y=Reflect.get(i,c,u);if(typeof y=="function"){const p=String(c),r=p.startsWith("get")||p.startsWith("list")||p.startsWith("subscribe")||p.startsWith("preview");return(...m)=>{r||n();const b=y.apply(i,m);return!r&&b instanceof Promise?b.finally(n):b}}return y}}),clear:n}}const Ko=new WeakMap;function Rs(e,t){const a=document.activeElement,n=a&&Ko.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function _r(e){const t=Ko.get(e);Ko.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function vd(e){if(e){e.addEventListener("pointerdown",()=>{Ko.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>_r(e),0)})}}function sn(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,Ko.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,_r(e),s(l)}),e.addEventListener("input",s)}const Fr=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",bd=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Bl=365,hd=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function Dr(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function zs(e){return e.id||JSON.stringify(e.dataset)}function ol(e){const t=new Map;for(const a of e.querySelectorAll(Fr)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:zs(s.parentElement),bounds:Dr(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?zs(l):void 0,scrollLeft:a.scrollLeft})}return t}function ho(e,t=ol(e)){for(const a of e.querySelectorAll(Fr)){const n=a.querySelector(hd);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(b=>zs(b)===s.focused)?.focus({preventScroll:!0})),!s||s.button===zs(n))continue;l.getAnimations?.().forEach(m=>m.cancel());const i=s.bounds,c=Dr(l,a);if(!i.width||!c.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const u=i.x-c.x,y=i.y-c.y,p=c.width-i.width-u,r=c.height-i.height-y;l.animate(bd.map(([m,b])=>({offset:m/Bl,left:u*(1-b)+"px",right:p*(1-b)+"px",top:y*(1-b)+"px",bottom:r*(1-b)+"px"})),{duration:Bl,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),c=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:c})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Rl=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function zl(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function yd(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(Rl))(s.scrollLeft||s.scrollTop)&&n.set(zl(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Rl)){const i=n.get(zl(l));i&&l.scrollTo(i)}s.scrollTop=a}}const _a={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Ua(e,t,a){const n=_a[t],s=JSON.stringify(a.scrollContext??[]),l=yd(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?ol(e):new Map,c=document.activeElement,u=c?.closest('[role="tablist"]'),y=u&&e.contains(u)?{label:u.getAttribute("aria-label"),index:[...u.querySelectorAll(Pr)].indexOf(c)}:void 0,p=c?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(c),r=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const m=e.querySelector(`#${t}-content`);m&&(m.dataset.scrollKey=s,l?.(m)),$d(e,y),ho(e,i);const b=e.querySelector(".pacom-unified-rail"),j=b?.querySelector('[aria-current="true"]');b?.addEventListener("focusin",x=>{x.target instanceof HTMLElement&&Os(b,x.target,!0)}),b&&j&&(p&&j.focus({preventScroll:!0}),Os(b,j,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function Os(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),c=a?parseFloat(getComputedStyle(e).paddingLeft):0,u=(y,p,r,m)=>y<r?y-r:Math.max(0,p-m);if(n){const y=l.left+e.clientLeft;e.scrollLeft+=u(i.left,i.right,y+c,y+e.clientWidth-c)}if(s){const y=l.top+e.clientTop;e.scrollTop+=u(i.top,i.bottom,y+c,y+e.clientHeight-c)}}const Pr='button[role="tab"]:not(:disabled)';function $d(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(Pr)],s=u=>n.forEach(y=>{y.tabIndex=y===u?0:-1}),l=n.find(u=>u.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),c=i&&n[t.index]||l;s(c),c&&(i&&c.focus({preventScroll:!0}),Os(a,c)),a.addEventListener("focusout",u=>{(!(u.relatedTarget instanceof Node)||!a.contains(u.relatedTarget))&&s(n.find(y=>y.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",u=>{const y=n.indexOf(u.target);if(y<0||u.altKey||u.ctrlKey||u.metaKey)return;let p;switch(u.key){case"ArrowLeft":p=(y+n.length-1)%n.length;break;case"ArrowRight":p=(y+1)%n.length;break;case"Home":p=0;break;case"End":p=n.length-1;break;default:return}u.preventDefault(),s(n[p]);const r=n[p];r&&(r.focus({preventScroll:!0}),Os(a,r))})}}const Ei=["org_admin","project_admin","operator","space_user"],wd=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function ht(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Li(e){return e?e.slice(0,16).replace("T"," "):"—"}function ws(e){return e==="deployment"?"系统部署":"运行设置"}async function Sd(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,c=a.scope.canViewAuditLogs,u=i||a.role==="operator",y=a.scope.deploymentAccess==="project-directory",p=!y&&a.role!=="space_user";let r="profile";const m=t.mode==="live";let b=[],j=[],x=[],C={state:"loaded"},f={state:"loaded"},v={state:"loaded"};function k(we,D){const{status:P,detail:ie}=La(we);return P==="forbidden"?{state:"forbidden",message:`无权查看${D}（403）`}:{state:"error",message:`${D}加载失败：${ie}`}}let g="",U="all",z="all",ae="all",re=!1,L=!1,N="",te=a.displayName,H=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"空间用户",be=m?"":"138-0013-8072",ne="",G="";const ke={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Be(we){const[D,P,ie,B]=await Promise.allSettled([we?t.getSession():Promise.resolve(null),p?t.listOrgMembers():Promise.resolve([]),u?t.listOverrides():Promise.resolve([]),c?t.listAuditLogs():Promise.resolve([])]);P.status==="fulfilled"?(b=P.value,C={state:"loaded"}):(b=[],C=k(P.reason,"成员列表")),ie.status==="fulfilled"?(j=ie.value,f={state:"loaded"}):(j=[],f=k(ie.reason,"限时提权记录")),B.status==="fulfilled"?(x=B.value,v={state:"loaded"}):(x=[],v=k(B.reason,"审计日志")),we&&D.status==="fulfilled"&&D.value&&(a=D.value,n(D.value))}async function Ce(){await Be(!0),me()}await Be(!1);function _(){const we=["profile"];return p&&we.push("members","roles"),u&&we.push("overrides"),c&&we.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${we.map(D=>{const P=ke[D],ie=D==="overrides"?j.filter(B=>B.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${r===D}" data-anav="${D}">
                  ${je(P.icon,16)}
                  <span>${P.label}</span>
                  ${ie>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ie}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function W(){return r==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':r==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':r==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function Y(){const we=a.scope.activeOverrides.filter(P=>P.status==="active"),D=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${ht(a.roleLabel)}</span>
        </div>
        ${m?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${ht(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${ht(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${ht(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${ht(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${ht(te)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${ht(H)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${ht(be)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${ht(D)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${ht(y?"按云平台授权查看项目和空间目录。":Pl[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${ht(a.roleLabel)}</span>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">当前写权限状态</span>
              <span class="pacom-setting-desc">写权限独立授予，绝不隐含在只读访问中</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <span class="pacom-badge ${a.scope.canControlDevices?"pacom-badge--online":"pacom-badge--neutral"}">设备控制：${a.scope.canControlDevices?"允许":"无"}</span>
              ${y?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${we.length>0?we.map(P=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${ht(ws(P.module))}（${P.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${ht(P.approvedBy)} ｜ 到期时间：${ht(Li(P.expiresAt))} ｜ 事由：${ht(P.reason)}</span>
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
    `}function J(){if(C.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${ht(C.message??"成员列表加载失败")}</div>`;const we=g.trim().toLowerCase(),D=b.filter(P=>U!=="all"&&P.role!==U?!1:we?`${P.displayName} ${P.email} ${P.roleLabel} ${P.scopeSummary}`.toLowerCase().includes(we):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${ht(g)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${U==="all"?"selected":""}>全部角色（${b.length}）</option>
            ${Ei.map(P=>`<option value="${P}" ${U===P?"selected":""}>${ht(_o[P])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${D.length} / ${b.length} 人</span>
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
              ${D.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':D.map(P=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${ht(P.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${ht(P.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${ht(P.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${P.role==="org_admin"||P.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${ht(P.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${ht(P.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${P.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${P.status==="active"?"正常":P.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Ae(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Ei.map(we=>{const D=C.state==="loaded"?b.filter(P=>P.role===we).length+" 人":C.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${ht(_o[we])}</span>
                  <span class="pacom-setting-desc">${ht(Pl[we])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${D}</span>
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
                ${wd.map(we=>`
                  <tr>
                    <td><strong style="font-weight:450;">${ht(we.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${we.org_admin.tone}">${ht(we.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${we.project_admin.tone}">${ht(we.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${we.operator.tone}">${ht(we.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${we.space_user.tone}">${ht(we.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function De(){return f.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${ht(f.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${j.filter(D=>D.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${j.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:j.map(D=>`
                          <tr>
                            <td><strong style="font-weight:450;">${ht(D.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${ht(ws(D.module))}</span></td>
                            <td>
                              <div>${D.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${ht(Li(D.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${ht(D.approvedBy)}</div>
                              <div class="pacom-row-sub">${ht(D.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${D.status==="active"?"pacom-badge--online":D.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${D.status==="active"?"生效中":D.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${D.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${ht(D.id)}">提前收回</button>`:`<span class="pacom-row-sub">${D.revokedBy?`${ht(D.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Qe(){if(v.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${ht(v.message??"审计日志加载失败")}</div>`;const we=x.filter(D=>{if(z==="success"&&D.result!=="success"||z==="denied"&&D.result==="success")return!1;if(ae!=="all"){const P=`${D.action} ${D.target}`.toLowerCase();if(ae==="control"&&!P.includes("control")&&!P.includes("scene")||ae==="alarm"&&!P.includes("alarm")&&!P.includes("work")||ae==="deploy"&&!P.includes("deploy")&&!P.includes("plan")&&!P.includes("hardware")&&!P.includes("project")&&!P.includes("building")&&!P.includes("floor")&&!P.includes("zone")||ae==="settings"&&!P.includes("settings")||ae==="override"&&!P.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${ae==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${ae==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${ae==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${ae==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${ae==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${ae==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${z==="all"}" data-audit-filter="all">全部（${x.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${z==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${z==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${we.length} 条只读记录</span>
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
              ${we.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':we.map(D=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${ht(D.action)}</div>
                            ${D.detail?`<div class="pacom-row-sub">${ht(D.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${ht(D.target)}</code></td>
                          <td>
                            <div>${ht(D.actor)}</div>
                            <div class="pacom-row-sub">${ht(_o[D.role]??D.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${ht(Li(D.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${D.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${D.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function se(){const we=[];if(re&&l){const D=a.role==="org_admin"?Ei:["project_admin","operator","space_user"];we.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${N?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ht(N)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${D.map(P=>`<option value="${P}" ${P==="space_user"?"selected":""}>${ht(_o[P])}</option>`).join("")}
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
        </div>`)}if(L&&i){const D=b.filter(P=>P.role==="operator");we.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${N?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ht(N)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${D.length===0?'<option value="">暂无运营人员</option>':D.map(P=>`<option value="${ht(P.userId)}">${ht(P.displayName)}（${ht(P.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${ht(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${D.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return we.join("")}function me(){const we=ke[r],D=W();Ua(e,"account",{scrollContext:[r],menu:_(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${ht(a.roleLabel)}</span>`,dialogs:se(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${D?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${we.label}</h2>
                  <p class="pacom-unified-subtitle">${we.subtitle}</p>
                </div>
                ${D?`<div class="pacom-unified-head-actions">${D}</div>`:""}
              </div>
              ${ne?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${ht(ne)}</span></div>`:""}
              ${G?`<div class="pacom-alert-banner">${ht(G)}</div>`:""}
              ${r==="profile"?Y():r==="members"?J():r==="roles"?Ae():r==="overrides"?De():Qe()}
            </div>
          </div>`}),Ne()}function Ne(){e.querySelectorAll("[data-anav]").forEach(D=>{D.addEventListener("click",()=>{r=D.dataset.anav??"profile",ne="",G="",me()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",D=>{D.preventDefault();const P=new FormData(D.currentTarget);te=String(P.get("displayName")??"").trim()||a.displayName,H=String(P.get("jobTitle")??"").trim()||H,be=String(P.get("phone")??"").trim()||be,ne=`已保存个人资料：${te}（${H}）｜ ${be}`,me()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{re=!0,L=!1,N="",me()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{L=!0,re=!1,N="",me()}),e.querySelectorAll("[data-close-modals]").forEach(D=>{D.addEventListener("click",()=>{re=!1,L=!1,N="",me()})}),e.querySelectorAll("[data-modal-scrim]").forEach(D=>{D.addEventListener("click",P=>{P.target===D&&(re=!1,L=!1,N="",me())})});const we=e.querySelector("[data-member-search]");sn(we,D=>{const P=D.currentTarget,ie=P.selectionStart??P.value.length;g=P.value,me();const B=e.querySelector("[data-member-search]");B&&(B.focus(),B.setSelectionRange(ie,ie))}),e.querySelector("[data-role-filter]")?.addEventListener("change",D=>{U=D.currentTarget.value,me()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async D=>{D.preventDefault(),N="",G="";const P=D.currentTarget;if(P.inert)return;const ie=new FormData(P);P.inert=!0;try{const B=await t.inviteOrgMember(String(ie.get("email")??""),String(ie.get("role")));re=!1,N="",ne=`已向 ${B.email} 发送「${B.roleLabel}」邀请。`,await Ce()}catch(B){if(N=B instanceof Error?B.message:String(B),P.isConnected){const _e=P.querySelector('[data-role="account-modal-error"]'),Ye=_e??document.createElement("div");Ye.className="pacom-alert-banner",Ye.setAttribute("role","alert"),Ye.setAttribute("data-role","account-modal-error"),Ye.textContent=N,_e||P.querySelector(".dep-modal-body")?.prepend(Ye)}}finally{P.inert=!1,N&&P.isConnected&&P.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async D=>{D.preventDefault(),N="",G="";const P=D.currentTarget;if(P.inert)return;const ie=new FormData(P);P.inert=!0;try{const B=await t.grantOverride({targetUserId:String(ie.get("targetUserId")??""),module:String(ie.get("module")??"deployment"),durationHours:Number(ie.get("durationHours")??8),reason:String(ie.get("reason")??"")});L=!1,N="",ne=`已为「${B.targetUserName}」开启「${ws(B.module)}」${B.durationHours} 小时限时修改权，到期自动收回。`,await Ce()}catch(B){if(N=B instanceof Error?B.message:String(B),P.isConnected){const _e=P.querySelector('[data-role="account-modal-error"]'),Ye=_e??document.createElement("div");Ye.className="pacom-alert-banner",Ye.setAttribute("role","alert"),Ye.setAttribute("data-role","account-modal-error"),Ye.textContent=N,_e||P.querySelector(".dep-modal-body")?.prepend(Ye)}}finally{P.inert=!1,N&&P.isConnected&&P.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(D=>{D.addEventListener("click",async()=>{const P=D.dataset.revokeOverride;if(P){G="";try{const ie=await t.revokeOverride(P);ne=`已提前收回「${ie.targetUserName}」的「${ws(ie.module)}」限时修改权。`,await Ce()}catch(ie){G=ie instanceof Error?ie.message:String(ie),me()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(D=>{D.addEventListener("click",()=>{z=D.dataset.auditFilter??"all",me()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",D=>{ae=D.currentTarget.value??"all",me()})}me()}function sl(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Tr(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!sl(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Br(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(c=>[c.targetId,c])).size!==t.results.length||t.results.some(c=>!n.includes(c.targetId)||!Number.isFinite(Date.parse(c.recordedAt))||!["queued","confirmed","failed"].includes(c.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(c=>c.status==="confirmed").length,i=t.results.filter(c=>c.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function Rr(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function ro(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function Ns(e){return e.status==="degraded"||e.status==="disconnected"}function xd(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function un(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function Ys(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function ln(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const Dn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},kd={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Id={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function jd(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Ed(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Ci(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Ld(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let c=Ha(await t.getSpatialTree(),a.scope);function u(ie){return ie.level==="floor"?c.floors.some(B=>B.id===ie.floorId)?ie:{level:"all-projects"}:ie.level==="building"?c.buildings.some(B=>B.id===ie.buildingId)?ie:{level:"all-projects"}:ie.level==="project"?c.projects.some(B=>B.id===ie.projectId)?ie:{level:"all-projects"}:{level:"all-projects"}}let y=u(cn());const p=c.floors.find(ie=>ie.id===n.get("floor")),r=c.buildings.find(ie=>ie.id===p?.buildingId);(s||l)&&p&&r&&(y={level:"floor",projectId:r.projectId,buildingId:r.id,floorId:p.id});const m=$o();let b=!1,j=[],x=[],C=[],f=l?"workorders":"alarms",v="all",k="all",g="all",U=t.mode==="demo"?"impact":"time",z=!1,ae="",re=s,L=l,N=null,te=null,H="resolved";const be=new Set,ne=new Map,G=new Map,ke=new Set,Be=new Map,Ce=new Map;let _=0,W=!1,Y="loaded",J="loaded",Ae=[],De="",Qe="";function se(ie){if(ie.level==="floor")return c.floors.some(B=>B.id===ie.floorId)?[ie.floorId]:[];if(ie.level==="building")return c.buildings.some(B=>B.id===ie.buildingId)?c.floors.filter(B=>B.buildingId===ie.buildingId).map(B=>B.id):[];if(ie.level==="project"){if(!c.projects.some(_e=>_e.id===ie.projectId))return[];const B=new Set(c.buildings.filter(_e=>_e.projectId===ie.projectId).map(_e=>_e.id));return c.floors.filter(_e=>B.has(_e.buildingId)).map(_e=>_e.id)}return c.floors.map(B=>B.id)}function me(ie){const B=Ce.get(ie.id);if(B)return B;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:ie.assigneeId??"",tasks:[],history:[]};const _e=ie.id.match(/(\d+)$/),Ye=`WO-2026-${_e?_e[1]:ie.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,S={estCost:"¥ 450",actualCost:ie.status==="closed"?"¥ 380":"--",cmmsNo:Ye,assigneeGroup:"暖通运维组",tasks:[{id:`${ie.id}-t1`,label:"核查设备供电与现场指示灯状态",done:ie.status!=="open"},{id:`${ie.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:ie.status==="resolved"||ie.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:ie.createdAt?ie.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${Ye}）`}]};return Ce.set(ie.id,S),S}async function Ne(){const ie=++_,B=se(y);if(Y="loaded",J="loaded",Ae=[],B.length===0){W=!1,j=[],x=[],C=[],be.clear(),P();return}const _e=[],Ye=[],S=[],Q=[];let oe=0,ge=0,de=0,ye=0,O=0,A=0;for(let F=0;F<B.length;F+=4){const le=await Promise.all(B.slice(F,F+4).map(async Fe=>{const[mt,nt,dt]=await Promise.allSettled([t.listAlarms(Fe),t.listWorkOrders(Fe),t.getFloorDevices(Fe)]);return{fid:Fe,aRes:mt,wRes:nt,dRes:dt}}));if(ie!==_)return;for(const{fid:Fe,aRes:mt,wRes:nt,dRes:dt}of le){const I=c.floors.find(fe=>fe.id===Fe),V=[(I?c.buildings.find(fe=>fe.id===I.buildingId):void 0)?.name,I?.name].filter(Boolean).join(" ")||Fe,Z=al(Fe,a.scope,dt.status==="fulfilled"?dt.value:[],mt.status==="fulfilled"?mt.value:[],nt.status==="fulfilled"?nt.value:[]);if(a.scope.allowedZoneIds?.length&&dt.status==="rejected"){const fe=La(dt.reason);fe.status==="forbidden"?(ge++,O++):(de++,A++),Q.push(`${V} 无法核实功能区的设备范围：${fe.detail}`);continue}if(mt.status==="fulfilled")oe+=1,_e.push(...Z.alarms);else{const fe=La(mt.reason);fe.status==="forbidden"?ge+=1:de+=1,Q.push(`${V} 告警：${fe.status==="forbidden"?"无权查看（403）":fe.detail}`)}if(nt.status==="fulfilled")ye+=1,Ye.push(...Z.orders);else{const fe=La(nt.reason);fe.status==="forbidden"?O+=1:A+=1,Q.push(`${V} 工单：${fe.status==="forbidden"?"无权查看（403）":fe.detail}`)}if(dt.status==="fulfilled")S.push(...Fa(dt.value,Fe,a.scope));else{const fe=La(dt.reason);Q.push(`${V} 设备资料：${fe.status==="forbidden"?"无权查看（403）":fe.detail}`)}}}if(ie!==_)return;W=!1,j=_e,x=Ye,C=S,Ae=Q,Y=ge+de===0?"loaded":oe>0?"partial":de===0?"forbidden":"error",J=O+A===0?"loaded":ye>0?"partial":A===0?"forbidden":"error";const ve=new Set(j.filter(F=>F.status==="active"&&!ne.has(F.id)).map(F=>F.id));for(const F of Array.from(be))ve.has(F)||be.delete(F);x.forEach(F=>me(F)),P()}function we(ie){if(!ie)return{name:"楼层通用",zone:"当前范围",dev:null};const B=C.find(S=>S.id===ie)??null;if(!B)return{name:ie,zone:"当前范围",dev:null};const _e=B.logicalZoneId?c.zones.find(S=>S.id===B.logicalZoneId)?.name??Id[B.logicalZoneId]:void 0,Ye=c.floors.find(S=>S.id===B.floorId)?.name??"当前楼层";return{name:B.name,zone:_e??Ye,dev:B}}async function D(ie){const B=we(ie.deviceId).dev;if(!B){Be.set(ie.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${ie.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),re=ie.id,P();return}if(B.connectivity==="offline"){Be.set(ie.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${B.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),re=ie.id,P();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Be.set(ie.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),re=ie.id,P();return}try{if(ke.has(ie.id))return;ke.add(ie.id);const _e=G.get(ie.id),Ye=_e??{requestId:`ftt-alm-${ie.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:B.projectId,floorId:B.floorId,objectId:B.id,deviceIds:[B.id]},S=_e&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(_e.requestId,_e):await t.runDeploymentDiagnostic(Ye);if(Br(Ye,S,t.mode).waiting){G.set(ie.id,Ye),Be.set(ie.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+Ye.requestId]}),j.some(de=>de.id===ie.id)&&P();return}G.delete(ie.id);const oe=S.results.find(de=>de.targetId===B.id),ge=oe?.status==="confirmed";Be.set(ie.id,{verdict:ge?"pass":"fail",summary:ge?`自检通过（PASS）：「${B.name}」已收到网关诊断确认回执（${S.requestId}）。`:`自检未通过（FAIL）：「${B.name}」诊断状态 ${oe?.status??"failed"}（${oe?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${S.requestId}（模式：${S.mode}）`,`2. 设备回执状态：${oe?.status??"failed"}${oe?.message?` ｜ ${oe.message}`:""}`]})}catch(_e){Be.set(ie.id,{verdict:"fail",summary:`单机自检请求失败：${_e instanceof Error?_e.message:String(_e)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{ke.delete(ie.id)}j.some(_e=>_e.id===ie.id)&&(re=ie.id,P())}function P(){if(b&&m.deferWhileComposing(P))return;const ie=j.filter(O=>O.status==="active"&&!ne.has(O.id)),B=x.filter(O=>!me(O).cancelled&&(O.status==="open"||O.status==="assigned"||O.status==="in_progress")),_e=new Set(j.filter(O=>O.status==="acknowledged").map(O=>O.id)).size,Ye=j.filter(O=>ne.has(O.id)).length,S=ae.trim().toLowerCase(),Q=j.filter(O=>{const A=ne.has(O.id);if(v==="snoozed"){if(!A)return!1}else if(v==="active"){if(O.status!=="active"||A)return!1}else if(v==="acknowledged"){if(O.status!=="acknowledged")return!1}else if(A)return!1;if(g!=="all"&&O.severity!==g)return!1;if(!S)return!0;const ve=we(O.deviceId);return`${O.title} ${O.message} ${ve.name} ${ve.zone} ${O.deviceId}`.toLowerCase().includes(S)}),oe=new Map;for(const O of Q){const A=we(O.deviceId),ve=A.dev?.hardwareBinding?.gatewayId,F=ve?C.find(nt=>nt.id===ve&&nt.floorId===O.floorId):void 0,le=z?ve?`gw:${O.projectId}:${O.floorId}:${ve}`:`dev:${O.projectId}:${O.floorId}:${O.deviceId}`:O.id,Fe=ve?`根因网关：${F?.name??ve}`:`根因设备：${A.name}`,mt=oe.get(le)??{rootLabel:Fe,items:[]};mt.items.push(O),oe.set(le,mt)}const ge=Array.from(oe.values());U==="impact"&&ge.sort((O,A)=>Ci(A.items[0]).costYuan-Ci(O.items[0]).costYuan);const de=x.filter(O=>{const A=me(O);if(k==="cancelled"){if(!A.cancelled)return!1}else if(A.cancelled||k==="open"&&(O.status==="resolved"||O.status==="closed")||k==="resolved"&&O.status!=="resolved"||k==="closed"&&O.status!=="closed")return!1;if(!S)return!0;const ve=we(O.deviceId);return`${O.title} ${O.description} ${O.id} ${A.cmmsNo} ${ve.name}`.toLowerCase().includes(S)});Ua(e,"alarms",{scrollContext:[f,y],body:`
          <div class="pacom-workspace-tools">
            ${m.render({placement:"content",tree:c,session:a,scope:y,alarmFloorIds:ie.map(O=>O.floorId),isOpen:b})}
            <div class="pacom-workspace-actions">
              ${f==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${z}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${je("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="alarms"}" data-main-tab="alarms">实时告警${W?"":Y==="loaded"?`（${j.length-Ye}）`:Y==="partial"?`（${j.length-Ye}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="workorders"}" data-main-tab="workorders">运维工单${W?"":J==="loaded"?`（${x.length}）`:J==="partial"?`（${x.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${W?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="alarms"&&v==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${Y==="forbidden"?"无权查看":Y==="error"?"加载失败":`${ie.length}<span class="pacom-kpi-unit">条${Y==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="workorders"&&k==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${J==="forbidden"?"无权查看":J==="error"?"加载失败":`${B.length}<span class="pacom-kpi-unit">单${J==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="alarms"&&v==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${Y==="loaded"||Y==="partial"?`${_e}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${De?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(De)}</span></div>`:""}
          ${Ae.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${Y==="partial"||J==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(Ae.slice(0,3).join("；"))}${Ae.length>3?` 等 ${Ae.length} 项`:""}</div>`:""}
          ${Qe?`<div class="pacom-alert-banner">${o(Qe)}</div>`:""}

          ${f==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(ae)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${g==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${g==="critical"?"selected":""}>严重</option>
                      <option value="major" ${g==="major"?"selected":""}>重要</option>
                      <option value="minor" ${g==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${U==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${U==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${v==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${v==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${v==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${v==="snoozed"}" data-status-pill="snoozed">已忽略（${Ye}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${be.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${be.size}）</button>`:""}
                    <span class="pacom-row-sub">${Y==="forbidden"?"无权查看":Y==="error"?"加载失败":`共 ${ge.length} 项${Y==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${Y==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':Y==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':se(y).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':ge.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${ge.map(O=>{const A=O.items[0],ve=kd[A.severity]??{label:A.severity,cls:"pacom-badge--neutral"},F=we(A.deviceId),le=t.mode==="demo"?Ed(A):null,Fe=(Date.now()-Date.parse(A.triggeredAt))/6e4,mt=Ci(A),nt=re===A.id,dt=ne.get(A.id),I=!!dt,T=be.has(A.id),V=Be.get(A.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(A.id)}" data-check-alarm="${o(A.id)}" ${T?"checked":""} ${!i||A.status!=="active"||I?"disabled":""} aria-label="选择 ${o(A.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${ve.cls}">${o(ve.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(A.title)}</span>
                                      ${z?`<span class="pacom-badge pacom-badge--accent">${o(O.rootLabel)}${O.items.length>1?` ｜ 影响 ${O.items.length} 项`:""}</span>`:""}
                                      ${V?`<span class="pacom-badge ${V.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(V.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(A.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(F.name)}</div>
                                    <div class="pacom-row-sub">${o(F.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(mt.costLabel)}</div><div class="pacom-row-sub">${o(mt.comfortLabel)}</div>`:o(A.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${le?o(le.duration):A.status!=="resolved"&&Number.isFinite(Fe)&&Fe>=0?`${Math.floor(Fe)} 分钟`:"暂无数据"}</div>
                                    ${le?`<div class="pacom-row-sub" style="color:${le.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(le.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${I?"pacom-badge--neutral":A.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${I?`忽略 ${o(dt?.duration)}`:A.status==="active"?"待处理":A.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${I?`<button class="pacom-btn" data-unsnooze="${o(A.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${A.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(A.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${A.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(A.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(A.id)}">${nt?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${nt?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(jd(A))}
                                            </div>
                                            ${dt?`<div class="pacom-info-banner">忽略周期：${o(dt.duration)} ｜ 原因备注：${o(dt.reason)}</div>`:""}
                                            ${V?`
                                                <div class="pacom-banner ${V.verdict==="pass"?"pacom-banner--ok":V.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(V.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${V.steps.map(Z=>`<span>${o(Z)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(A.id)}</code> ｜ 设备编号 <code>${o(A.deviceId)}</code> ｜ 关联工单 ${o(A.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(A.id)}">${G.has(A.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!I&&A.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(A.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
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
              ${(()=>{const O=L?x.find(A=>A.id===L)??null:null;if(O){const A=we(O.deviceId),ve=me(O),F=!!(!i||ve.cancelled||O.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(O.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(O.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?ve.cmmsNo:O.id)}</span>
                        ${ve.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(O.id)}" data-wo-status="${o(O.id)}" aria-label="更新工单状态" ${F?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(le=>`<option value="${le}" ${O.status===le?"selected":""}>${Dn[le]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${ve.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${te===O.id?`
                        <form data-close-wo-form="${o(O.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Dn[H]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(ve.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(ve.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(ve.actualCost==="--"?"":ve.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(O.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(A.name)}</span><span>负责人</span><span>${o(O.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(O.createdAt)}</span><span>更新时间</span><span>${o(O.updatedAt)}</span></div>
                      ${O.deviceId?`<button class="pacom-btn" data-locate-home="${o(O.deviceId)}" data-device-floor="${o(O.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(O.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${ve.tasks.map(le=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(le.id)}" data-wo-task="${o(O.id)}" data-task-id="${o(le.id)}" ${le.done?"checked":""} ${F?"disabled":""} />
                                    <span>${o(le.label)}</span>
                                  </span>
                                  ${le.unit?`<span class="pacom-row-sub">实测：${o(le.reading??"--")} ${o(le.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${ve.history.map(le=>`<span>• <span class="pacom-row-sub">${o(le.at)}</span> — ${o(le.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(O.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(ve.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(A.name)}（${o(A.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(ve.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(ve.estCost)} / 实际 ${o(ve.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(ve.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(ve.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${o(O.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${o(O.deviceId??"")}" data-device-floor="${o(O.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(ae)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${k==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${k==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${k==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${k==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${k==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${de.length} 条工单</span>
                  </div>
                  ${de.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${de.map(A=>{const ve=we(A.deviceId),F=me(A),le=!!(!i||F.cancelled||A.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(A.title)}</span>
                                        ${F.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(A.description)} ｜ <code>${o(A.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(ve.name)}</div>
                                      <div class="pacom-row-sub">${o(ve.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(A.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(F.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(F.assigneeGroup)} ｜ 预估 ${o(F.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(A.id)}" data-wo-status="${o(A.id)}" aria-label="更新工单状态" ${le?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Fe=>`<option value="${Fe}" ${A.status===Fe?"selected":""}>${Dn[Fe]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${F.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(A.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${te===A.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(A.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Dn[H]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(F.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(F.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(F.actualCost==="--"?"":F.actualCost)}" />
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
    `}),m.bind(e,{onToggle:()=>{b=!b,P(),b&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{b=!1},onPick:O=>{y=O,j=[],x=[],C=[],W=!0,be.clear(),re=null,L=null,N=null,te=null,De="",Qe="",P(),Ne()}}),e.querySelectorAll("[data-main-tab]").forEach(O=>{O.addEventListener("click",()=>{f=O.dataset.mainTab??"alarms",De="",P()})}),e.querySelectorAll("[data-kpi-filter]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.kpiFilter;De="",A==="workorders"?(f="workorders",k=k==="open"?"all":"open"):(A==="active"||A==="acknowledged")&&(f="alarms",v=v===A?"all":A),P()})}),e.querySelectorAll("[data-status-pill]").forEach(O=>{O.addEventListener("click",()=>{v=O.dataset.statusPill??"all",P()})}),e.querySelectorAll("[data-wo-pill]").forEach(O=>{O.addEventListener("click",()=>{k=O.dataset.woPill??"all",P()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{De="",Ne()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{z=!z,P()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",O=>{g=O.currentTarget.value,P()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",O=>{U=O.currentTarget.value??"impact",P()});const ye=e.querySelector("[data-alarm-search]");sn(ye,O=>{const A=O.currentTarget,ve=A.selectionStart??A.value.length;ae=A.value,P();const F=e.querySelector("[data-alarm-search]");F&&(F.focus(),F.setSelectionRange(ve,ve))}),e.querySelectorAll("[data-check-alarm]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const A=O.dataset.checkAlarm;A&&(O.checked?be.add(A):be.delete(A),P())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Qe="";const O=new Set(j.filter(ve=>ve.status==="active"&&!ne.has(ve.id)).map(ve=>ve.id)),A=Array.from(be).filter(ve=>O.has(ve));if(A.length===0){be.clear(),P();return}try{for(const ve of A)await t.acknowledgeAlarm(ve,"告警中心批量确认");be.clear(),De=`已批量确认 ${A.length} 条告警。`,await Ne()}catch(ve){Qe=ve instanceof Error?ve.message:String(ve),P()}}),e.querySelectorAll("[data-expand-alarm]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.expandAlarm??null;re=re===A?null:A,N=null,P(),A&&e.querySelector(`[data-expand-alarm="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.expandWo??null;L=L===A?null:A,P(),A&&e.querySelector(`[data-expand-wo="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(O=>{O.addEventListener("click",()=>{const A=j.find(ve=>ve.id===O.dataset.runFtt);A&&D(A)})}),e.querySelectorAll("[data-open-snooze]").forEach(O=>{O.addEventListener("click",()=>{i&&(N=O.dataset.openSnooze??null,P())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{N=null,P()}),e.querySelectorAll("[data-snooze-form]").forEach(O=>{O.addEventListener("submit",A=>{if(A.preventDefault(),!i)return;const ve=O.dataset.snoozeForm;if(!ve)return;const F=new FormData(O),le=String(F.get("duration")??"24h"),Fe=String(F.get("reason")??"").trim()||"现场核查中";ne.set(ve,{duration:le,reason:Fe}),be.delete(ve),N=null,De=`已限时忽略该告警（${le} ｜ ${Fe}），可在「已忽略」页签中随时恢复。`,P()})}),e.querySelectorAll("[data-unsnooze]").forEach(O=>{O.addEventListener("click",()=>{if(!i)return;const A=O.dataset.unsnooze;A&&(ne.delete(A),De="已恢复该告警的实时监控。",P())})}),e.querySelectorAll("[data-go-ts]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-locate-home]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.locateHome??"",ve=O.dataset.deviceFloor;window.location.hash=A&&ve?`#home?${new URLSearchParams({floor:ve,device:A})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;Qe="";const A=O.dataset.markActioned;try{await t.acknowledgeAlarm(A,"现场自处理完成（Mark Actioned）"),be.delete(A),De="已确认该告警并记录现场处理说明。",await Ne()}catch(ve){Qe=ve instanceof Error?ve.message:String(ve),P()}})}),e.querySelectorAll("[data-to-wo]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;Qe="";const A=j.find(ve=>ve.id===O.dataset.toWo);if(A)try{await t.createWorkOrder({floorId:A.floorId,deviceId:A.deviceId,alarmId:A.id,title:`处置告警：${A.title}`,description:A.message}),De=`已将「${A.title}」转为运维工单。`,await Ne()}catch(ve){Qe=ve instanceof Error?ve.message:String(ve),P()}})}),e.querySelectorAll("[data-wo-status]").forEach(O=>{O.addEventListener("change",async()=>{if(!i)return;const A=O.dataset.woStatus,ve=O.value;if(Qe="",ve==="cancelled"){if(t.mode!=="demo")return;const F=x.find(le=>le.id===A);if(F){const le=me(F);le.cancelled=!0,le.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),De="工单已移入「已取消」分类并锁定编辑。",P()}return}if(t.mode==="demo"&&(ve==="resolved"||ve==="closed")){te=A,H=ve,P();return}try{O.disabled=!0;const F=await t.updateWorkOrderStatus(A,ve);if(F?.id!==A||F.status!==ve)throw new Error("尚未收到该工单的状态确认。");const le=x.find(Fe=>Fe.id===A);le&&me(le).history.unshift({at:"刚刚",text:`状态变更为「${Dn[ve]}」`}),De="工单状态已更新。",await Ne()}catch(F){Qe=F instanceof Error?F.message:String(F),await Ne()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{te=null,P()}),e.querySelectorAll("[data-close-wo-form]").forEach(O=>{O.addEventListener("submit",async A=>{if(A.preventDefault(),!i||t.mode!=="demo")return;const ve=O.dataset.closeWoForm,F=new FormData(O),le=String(F.get("cause")??"").trim(),Fe=String(F.get("solution")??"").trim(),mt=String(F.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(ve,H);const nt=x.find(dt=>dt.id===ve);if(nt){const dt=me(nt);dt.cause=le,dt.solution=Fe,mt&&(dt.actualCost=mt),dt.history.unshift({at:"刚刚",text:`流转至「${Dn[H]}」｜ 根因：${le}`})}te=null,L=ve,De=`工单已更新为「${Dn[H]}」，根因与方案已沉淀归档。`,await Ne()}catch(nt){Qe=nt instanceof Error?nt.message:String(nt),P()}})}),e.querySelectorAll("[data-wo-task]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const A=x.find(le=>le.id===O.dataset.woTask);if(!A)return;const F=me(A).tasks.find(le=>le.id===O.dataset.taskId);F&&(F.done=O.checked),P()})})}await Ne()}function Ea(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const Cd=je("chevron-down",12),Ss=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],qd={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"各功能区利用率",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},Ad=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Wa=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function zr(e){return e<Wa.length?"none":`${4+Math.floor(e/Wa.length)*2} 3`}function Ui(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Wa[e%Wa.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${zr(e)}"/></svg>`}function Wi(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Wa.length}function Md(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=Wi(l);let c=0,u=i;for(;s.has(u);)c++,u=Math.floor(c/Wa.length)*Wa.length+(i+c)%Wa.length;n.set(l,u),s.add(u)}return n}function _d(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function Fd(e,t){const a=Math.max(...e.series.map(m=>Math.max(m.value,m.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),c=228,u=184,y=132,p=[0,.25,.5,.75,1].map(m=>{const b=Math.round(u-m*y);return`<line x1="${l-8}" y1="${b}" x2="${i-18}" y2="${b}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${m===0?"0":"3 3"}" />`}).join(""),r=e.series.map((m,b)=>{const j=l+b*(n+s),x=Math.max(0,Math.round(m.value/a*y)),C=u-x,f=typeof m.baseline=="number"&&m.value>m.baseline*1.08,v=f?`<rect x="${j-8}" y="34" width="${n+16}" height="${u-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",k=typeof m.baseline=="number"?`<line x1="${j-5}" y1="${Math.round(u-m.baseline/a*y)}" x2="${j+n+5}" y2="${Math.round(u-m.baseline/a*y)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",g=t&&(f||b===1)?`<g><title>${f?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${j+n/2}" cy="18" r="7" fill="${f?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${j+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${f?"!":"S"}</text></g>`:"",U=m.value>=1e4?`${(m.value/1e3).toFixed(1)}k`:m.value.toLocaleString("en-US");return`
        ${v}
        ${k}
        ${g}
        <g>
          <title>${o(m.label)}：实测 ${m.value.toLocaleString("en-US")} ${o(e.unit)}${m.baseline!==void 0?` / 基线 ${m.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${j}" y="${C}" width="${n}" height="${x}" rx="7" fill="${f?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${j+n/2}" y="${C-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${U}</text>
        <text x="${j+n/2}" y="${u+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(m.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${c}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${p}
      ${r}
    </svg>
  `}function Dd(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function Pd(e){const t=e.points.filter(c=>typeof c=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((c,u)=>c+u,0)/t.length,l=e.points[e.points.length-1],i=c=>Math.abs(c)<100&&!Number.isInteger(c)?c.toFixed(1):Math.round(c).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function Td(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,c)=>{const C=[];for(const L of i)for(const N of L.points)typeof N=="number"&&C.push(N);const f=C.length?Math.min(...C)*.92:0,v=C.length?Math.max(...C)*1.08:100,k=Math.max(v-f,1),g=[0,.5,1].map(L=>{const N=Math.round(26+106*(1-L)),te=(f+k*L).toFixed(k<15?1:0);return`
          <line x1="44" y1="${N}" x2="662" y2="${N}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${L===0?"0":"3 3"}" />
          <text x="38" y="${N+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${te}</text>
        `}).join(""),U=n.map((L,N)=>`<text x="${44+N/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${L}</text>`).join(""),z=i.map((L,N)=>{const te=Wa[L.colorIdx%Wa.length],H=L.points,be=[];let ne=44,G=26+106/2,ke=!1;H.forEach((Ce,_)=>{const W=44+_/(H.length-1)*618;if(typeof Ce=="number"){const Y=26+106*(1-(Ce-f)/k);be.push(`${W.toFixed(1)},${Y.toFixed(1)}`),ne=W,G=Y}else ke=!0});const Be=a?H.map((Ce,_)=>{if(typeof Ce!="number")return null;const W=44+_/(H.length-1)*618,J=26+106*(1-(Ce*.96-f)/k);return`${W.toFixed(1)},${J.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Be?`<polyline fill="none" stroke="${te}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Be}" />`:""}
          ${be.length?`<polyline fill="none" stroke="${te}" stroke-width="2" stroke-dasharray="${zr(L.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${be.join(" ")}" />`:""}
          ${ke?`<line x1="${ne.toFixed(1)}" y1="${G.toFixed(1)}" x2="662" y2="${G.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${G-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ae=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,re=i.map((L,N)=>{const te=Pd(L);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Ui(L.colorIdx)}${o(L.deviceName)} ｜ ${o(L.label)}</span></td>
            <td><strong>${o(te.curr)}</strong> <span class="pacom-row-sub">${o(L.unit)}</span></td>
            <td>${o(te.min)} <span class="pacom-row-sub">${o(L.unit)}</span></td>
            <td>${o(te.avg)} <span class="pacom-row-sub">${o(L.unit)}</span></td>
            <td>${o(te.max)} <span class="pacom-row-sub">${o(L.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(c)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((L,N)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Ui(L.colorIdx)}${o(L.deviceName)}｜${o(L.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${g}
          ${U}
          ${ae}
          ${z}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(c)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${re}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const c=l.get(i.unit)??[];c.push(i),l.set(i.unit,c)}return Array.from(l.entries()).map(([i,c])=>s(c,`按单位分组泳道（${i}）`)).join("")}function Bd(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(Ea).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(Ea).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function Rd(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(c=>`${c.deviceName}｜${c.label}(${c.unit})`)].map(Ea).join(","),n=t.map((c,u)=>[c,...e.map(y=>y.points[u]??"No Data")].map(Ea).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function zd(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),c=n.get("points"),u=n.get("mode"),y=n.get("interval");let p=s==="timeseries"?"timeseries":l&&Ss.some(oe=>oe.id===l)?l:"energy",r="7d",m="2026-11-16",b="2026-11-23";const j=await t.getSpatialTree(),x=Ha(j,a.scope),C=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",f=t.mode!=="demo";function v(oe){if(x.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(oe.level==="all-projects")return{scope:oe,scopeId:"",scopeLabel:"全部项目",floorIds:x.floors.map(A=>A.id)};const ge=x.floors[0],de=ge?x.buildings.find(A=>A.id===ge.buildingId):x.buildings[0],ye=de?x.projects.find(A=>A.id===de.projectId):x.projects[0],O=()=>ge&&de&&ye?{scope:{level:"floor",projectId:ye.id,buildingId:de.id,floorId:ge.id},scopeId:ge.id,scopeLabel:`${ye.name} / ${de.name} / ${ge.name}`,floorIds:[ge.id]}:de&&ye?{scope:{level:"building",projectId:ye.id,buildingId:de.id},scopeId:C?"":de.id,scopeLabel:`${ye.name} / ${de.name}`,floorIds:[]}:{scope:{level:"project",projectId:ye.id},scopeId:C?"":ye.id,scopeLabel:ye.name,floorIds:[]};if(oe.level==="floor"){const A=x.floors.find(ve=>ve.id===oe.floorId);if(A){const ve=x.buildings.find(le=>le.id===A.buildingId),F=ve?x.projects.find(le=>le.id===ve.projectId):void 0;return{scope:{level:"floor",projectId:F?.id??oe.projectId,buildingId:ve?.id??oe.buildingId,floorId:A.id},scopeId:A.id,scopeLabel:[F?.name,ve?.name,A.name].filter(Boolean).join(" / "),floorIds:[A.id]}}return O()}if(oe.level==="building"){const A=x.buildings.find(ve=>ve.id===oe.buildingId);if(A){const ve=x.projects.find(F=>F.id===A.projectId);return{scope:{level:"building",projectId:ve?.id??oe.projectId,buildingId:A.id},scopeId:C?"":A.id,scopeLabel:[ve?.name,A.name].filter(Boolean).join(" / "),floorIds:x.floors.filter(F=>F.buildingId===A.id).map(F=>F.id)}}return O()}if(oe.level==="project"){const A=x.projects.find(ve=>ve.id===oe.projectId);if(A){const ve=new Set(x.buildings.filter(F=>F.projectId===A.id).map(F=>F.id));return{scope:{level:"project",projectId:A.id},scopeId:C?"":A.id,scopeLabel:A.name,floorIds:x.floors.filter(F=>ve.has(F.buildingId)).map(F=>F.id)}}return O()}return O()}const k=v(cn());let g=k.scope;const U=$o();let z=!1,ae=k.scopeId,re=k.scopeLabel,L=k.floorIds,N="chart",te=!f,H="breakdown",be=!1,ne=[],G=null,ke=null,Be=0,Ce=0,_=[],W=!1,Y="",J=[];const Ae=new Map;let De=[],Qe=new Map;const se=new Set,me=new Set;let Ne=[];function we(oe){if(Ae.clear(),De=[],f){se.clear(),me.clear(),Ne=[];return}J.forEach(de=>{const ye=Dd(de).map(O=>({...O,colorIdx:Wi(O.id)}));Ae.set(de.id,ye),De.push(...ye)}),se.clear(),me.clear();const ge=[];if(oe&&c?c.split(",").forEach(de=>{De.some(ye=>ye.id===de)&&ge.push(de)}):oe&&i&&Ae.has(i)&&(Ae.get(i)??[]).slice(0,2).forEach(de=>ge.push(de.id)),!ge.length){const de=J.find(A=>A.category==="hvac"),ye=J.find(A=>A.category==="sensor"),O=J.find(A=>A.category==="lighting");de&&(Ae.get(de.id)??[]).slice(0,2).forEach(A=>ge.push(A.id)),ye&&(Ae.get(ye.id)??[]).slice(0,1).forEach(A=>ge.push(A.id)),O&&(Ae.get(O.id)??[]).slice(0,1).forEach(A=>ge.push(A.id)),ge.length||De.slice(0,3).forEach(A=>ge.push(A.id))}ge.forEach(de=>se.add(de)),J.filter((de,ye)=>ye<2||(Ae.get(de.id)??[]).some(O=>se.has(O.id))).forEach(de=>me.add(de.id)),Ne=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:De.filter(de=>de.pointKey==="temp"||de.pointKey==="setpoint"||de.pointKey==="co2").slice(0,4).map(de=>de.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:De.filter(de=>de.pointKey==="dimming"||de.pointKey==="power").slice(0,4).map(de=>de.id),mode:"grouped",interval:"15m"}]}async function D(oe){if(f)return;const ge=++Ce,de=[...L];oe||(J=[],we(!1));const ye=await Promise.allSettled(de.map(async O=>Fa(await t.getFloorDevices(O),O,a.scope)));ge===Ce&&(_=de.filter((O,A)=>ye[A]?.status==="rejected"),J=ye.flatMap(O=>O.status==="fulfilled"?O.value:[]),we(oe),!oe&&p==="timeseries"&&Q())}await D(!0);let P=u==="shared"||u==="grouped"?u:"grouped",ie=y==="15m"||y==="1h"||y==="1d"?y:"1h",B=!1,_e="";function Ye(){return r==="custom"&&!f?"30d":r==="custom"?"7d":r}async function S(){const oe=++Be,ge=ae,de=re,ye=p==="timeseries"?"energy":p,O=Ye();if(!ge){G=null,ke=null,ne=[],Y="";const A=new Set(L),ve=C?x.floors.filter(le=>A.has(le.id)).map(le=>{const Fe=x.buildings.find(nt=>nt.id===le.buildingId),mt=x.projects.find(nt=>nt.id===Fe.projectId);return{id:le.id,label:[mt.name,Fe.name,le.name].join(" / "),key:oa({level:"floor",projectId:mt.id,buildingId:Fe.id,floorId:le.id})}}):x.projects.map(le=>({id:le.id,label:le.name,key:oa({level:"project",projectId:le.id})}));if(W=ve.length>0&&p!=="timeseries",Q(),!W)return;const F=await Promise.all(ve.map(async le=>{try{const Fe=await t.getAnalysisReport(ye,O,le.id);if(Fe.scopeId!==le.id||Fe.category!==ye||Fe.range!==O)throw Error("返回的报表范围不符");const mt=Fe.kpis[0];return{...le,value:mt?[mt.label,mt.value,mt.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Fe){return{...le,value:La(Fe).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(oe!==Be)return;ne=F,W=!1,Q();return}W=!0,Y="",Q();try{const A=await t.getAnalysisReport(ye,O,ge);if(oe!==Be)return;if(A?.scopeId!==ge||A.category!==ye||A.range!==O)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");G=A,ke={scopeId:ge,scopeLabel:de,category:ye,range:O},W=!1,Q()}catch(A){if(oe!==Be)return;G=null,ke=null,W=!1,Y=A instanceof Error?A.message:String(A),Q()}}function Q(){if(z&&U.deferWhileComposing(Q))return;if(!x.projects.length){Ua(e,"analysis",{scrollContext:[p,oa(g)],body:`
          <div class="pacom-workspace-tools">
            ${U.render({placement:"content",tree:x,session:a,scope:g,isOpen:z})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const oe=p==="timeseries",ge=p==="timeseries"?"energy":p,de=Ye(),ye=!!(!W&&!Y&&G&&ke&&ke.scopeId===ae&&ke.category===ge&&ke.range===de),O=Ss.find(I=>I.id===ge)??Ss[0],A=ye?G:null,ve=g.level==="floor"?g.floorId:null,F=ve?x.floors.find(I=>I.id===ve):x.floors.find(I=>L.includes(I.id)&&!!I.plan?.imageUrl),le=A?A.zoneBreakdown.filter(I=>I.status==="warning"):[],Fe=qd[ge],mt=A?Math.max(...A.zoneBreakdown.map(I=>I.value),1):1,nt=De.filter(I=>se.has(I.id));Qe=Md(nt.map(I=>I.id),Qe);for(const I of De)I.colorIdx=Qe.get(I.id)??Wi(I.id);const dt=oe?!_.length&&!f&&!W&&nt.length>0:ye;Ua(e,"analysis",{scrollContext:[p,oa(g)],body:`
          <div class="pacom-workspace-tools">
            ${U.render({placement:"content",tree:x,session:a,scope:g,isOpen:z})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${r==="today"?"selected":""}>今日</option>
                <option value="7d" ${r==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${r==="30d"?"selected":""}>近 30 天</option>
                ${f?"":`<option value="custom" ${r==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${dt?"":"disabled"}>导出 CSV</button>
              ${!oe&&ae?`<button class="pacom-btn ${be?"pacom-btn--primary":""}" data-toggle-canvas="1">${be?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Ss.map(I=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p===I.id}" data-cat="${I.id}">${I.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${r==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(m)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(b)}" data-custom-end />
                </div>
              </div>`:""}


        ${!ae&&!oe?`<section class="pacom-settings-card pacom-project-directory" aria-label="${C?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${C?"授权楼层":"项目"} · ${O?.label??ge}</h3>
                ${W?'<p role="status">正在读取各范围的报表…</p>':ne.map(I=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(I.key)}">
                <strong>${o(I.label)}</strong><span>${o(I.value)} ${je("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:oe?f?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${_.length?`<p role="status">${_.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${nt.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ne.map(I=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(I.id)}">${je("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(I.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${J.map(I=>{const T=Ae.get(I.id)??[],V=me.has(I.id),Z=T.filter(fe=>se.has(fe.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(I.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(I.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${V?"0deg":"-90deg"}); opacity:0.65;">${Cd}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(I.name)}</div>
                                <div class="pacom-row-sub">${T.length} 个测点 ｜ ${I.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Z>0?`<span class="pacom-badge pacom-badge--accent">${Z}</span>`:""}
                          </button>
                          ${V?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${T.map(fe=>{const Me=se.has(fe.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Me?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(fe.id)}" data-ts-point="${o(fe.id)}" ${Me?"checked":""} />
                                            ${Ui(fe.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(fe.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(fe.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${_e?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(_e)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${je("clock",12)} 排程(S) ｜ ${je("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${B}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ie==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ie==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ie==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${P==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${P==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Td(nt,P,B)}
              </div>
            </div>`:Y?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(Y)}</div>
              </div>`:A?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${A.kpis.map(I=>{const T=_d(I.value,I.unit);return`
                      <div class="pacom-kpi-cell" title="${o(T.title)}">
                        <span class="pacom-kpi-label">${o(I.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(T.value)}</span>
                          ${T.unit?`<span class="pacom-kpi-unit">${o(T.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o(I.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o(O?.label??"趋势")}趋势（${o(A.unit)}）</h2>
                    ${f?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(re)} ｜ 更新于 ${o(A.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${f?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${te}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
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
                      ${le.length>0?`关注：${le.map(I=>o(I.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:f?"":`${o(O?.desc??"空间运行洞察")} ｜ ${o(Fe.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${N==="chart"?A.series.length?Fd(A,te&&!f):"<p>当前期间暂无趋势记录</p>":`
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
                            ${A.series.map(I=>{const T=typeof I.baseline=="number"&&I.value>I.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o(I.label)}</strong></td>
                                    <td>${I.value.toLocaleString("en-US")}</td>
                                    <td>${I.baseline!==void 0?I.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${I.baseline===void 0?"pacom-badge--neutral":T?"pacom-badge--warning":"pacom-badge--online"}">${I.baseline===void 0?"无基线":T?"超基线":"正常"}</span></td>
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
                          ${A.zoneBreakdown.map(I=>{const T=Math.max(0,Math.round(I.value/mt*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o(I.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${T}%; height:100%; border-radius:999px; background:${I.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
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
                    <h2 class="pacom-section-title">${be?`${o(F?.name??"当前范围")} 空间对照预览`:f?"报表范围":ge==="energy"&&H==="load"?"峰谷负荷分布（Load Profile）":Fe.title}</h2>
                    ${!f&&!be&&ge==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${H==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${H==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${be?"与首页状态独立":f?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${be?F?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(F.plan.imageUrl)}" alt="${o(F.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':f?`<strong>${o(re)}</strong><span class="pacom-row-sub">已返回 ${A.series.length} 个统计时段、${A.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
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
                        ${(ge==="energy"&&H==="load"?Ad:Fe.items).map(I=>`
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
                      <strong>正在加载 ${o(re)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),U.bind(e,{onToggle:()=>{z=!z,Q(),z&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{z=!1},onPick:I=>{const T=v(I);g=T.scope,ae=T.scopeId,re=T.scopeLabel,L=T.floorIds,ke=null,D(!1),S()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{D(!1)}),e.querySelectorAll("[data-cat]").forEach(I=>{I.addEventListener("click",()=>{p=I.dataset.cat??"energy",_e="",p==="timeseries"?Q():S()})}),e.querySelector("[data-range-select]")?.addEventListener("change",I=>{r=I.currentTarget.value??"7d",S()}),e.querySelector("[data-custom-start]")?.addEventListener("change",I=>{m=I.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",I=>{b=I.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(I=>{I.addEventListener("click",()=>{N=I.dataset.chartMode??"chart",Q()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{te=!te,Q()}),e.querySelectorAll("[data-energy-right]").forEach(I=>{I.addEventListener("click",()=>{H=I.dataset.energyRight??"breakdown",Q()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{oe?dt&&Rd(nt):ye&&A&&Bd(A)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{be=!be,Q()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(I=>{I.addEventListener("click",()=>{const T=I.dataset.tsExpand;T&&(me.has(T)?me.delete(T):me.add(T),Q())})}),e.querySelectorAll("[data-ts-point]").forEach(I=>{I.addEventListener("change",()=>{const T=I.dataset.tsPoint;T&&(I.checked?se.add(T):se.delete(T),_e="",Q())})}),e.querySelectorAll("[data-ts-mode]").forEach(I=>{I.addEventListener("click",()=>{P=I.dataset.tsMode??"grouped",Q()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",I=>{ie=I.currentTarget.value??"1h",Q()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{B=!B,Q()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const T=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(se).join(","))}&mode=${P}&interval=${ie}`,V=`${window.location.origin}${window.location.pathname}${T}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(V).catch(()=>{}),window.history.replaceState(null,"",T),_e=`已复制分享链接（含 ${se.size} 个测点、${P==="grouped"?"按单位分组":"单图叠合"}、${ie} 粒度）。`,Q()}),e.querySelectorAll("[data-load-fav]").forEach(I=>{I.addEventListener("click",()=>{const T=Ne.find(V=>V.id===I.dataset.loadFav);T&&(se.clear(),T.pointIds.forEach(V=>{se.add(V);const Z=V.split(":")[0];Z&&me.add(Z)}),P=T.mode,ie=T.interval,_e=`已加载收藏视图「${T.name}」。`,Q())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(se.size===0)return;const I=`自定义对比 #${Ne.length+1}（${se.size} 测点）`;Ne.push({id:`fav-${Date.now()}`,name:I,pointIds:Array.from(se),mode:P,interval:ie}),_e=`已保存当前时序配置为「${I}」。`,Q()})}await S()}function Vi(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Xs(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Wn(e)?" needs-review":""}" points="${Vi(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const c=a.selectedId===i.id,u=bo(i,e),y=a.action==="filter-zone"&&c?"all":i.id,p=a.action?` data-${a.action}="${o(y)}"`:"",r=a.detail?.(i),m=o(i.name+(u?" · 待复核":"")+(r?` · ${r}`:""));if(s.push(`<polygon class="plan-zone-shape${c?" is-selected":""}${u?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${Vi(i.outline.vertices)}"${p}><title>${m}</title></polygon>`),a.labels===!1)continue;const b=Uc(i.outline.vertices);if(!b)continue;const j=`left:${b.x*100}%;top:${b.y*100}%`;l.push(p?`<button type="button" class="plan-zone-label" style="${j}"${p} aria-pressed="${c}">${m}</button>`:`<span class="plan-zone-label" style="${j}">${m}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Or(e){const t={left:0,top:0,right:1,bottom:1};if(!e.naturalWidth||!e.naturalHeight)return t;const a=e.naturalWidth,n=e.naturalHeight,s=Math.min(1,512/Math.max(a,n)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(a*s)),l.height=Math.max(1,Math.round(n*s));const i=l.getContext("2d",{willReadFrequently:!0});if(!i)return t;let c;try{i.drawImage(e,0,0,l.width,l.height),c=i.getImageData(0,0,l.width,l.height).data}catch{return t}let u=l.width,y=l.height,p=0,r=0;for(let b=0;b<l.height;b++)for(let j=0;j<l.width;j++)c[(b*l.width+j)*4+3]<8||(u=Math.min(u,j),p=Math.max(p,j+1),y=Math.min(y,b),r=Math.max(r,b+1));if(u>=p||y>=r)return t;const m=2;return u=Math.max(0,u-m),p=Math.min(l.width,p+m),y=Math.max(0,y-m),r=Math.min(l.height,r+m),{left:u/l.width,top:y/l.height,right:p/l.width,bottom:r/l.height}}const Nr={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Va(e){return!!e&&Object.hasOwn(Nr,e)}function yo(e){return Va(e)?Nr[e]:e?"待核对":"未记录"}function Nn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Hr(e){return Nn(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Xo(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Fo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Zi(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Va(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Xo(a,t),valid:Nn(a),point:a}}function il(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${je("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function Od(e,t){const a=e.location;if(!a?.confirmed||!Nn(a)||!Va(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function Ol(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function Nd(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),c=i.find(g=>g.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};const u=e.querySelector(".bfp-scroll"),y=u?.querySelector(".bfp-sheet"),p=y?.querySelector("img"),r=y?.parentElement;let m;const b=()=>!!s&&getComputedStyle(s).flexDirection==="row";function j(){if(r&&y&&p?.naturalWidth&&u?.clientWidth&&u.clientHeight){m??=Or(p);for(const re of y.querySelectorAll("polygon"))for(const L of Array.from(re.points))m.left=Math.min(m.left,L.x/1e3),m.right=Math.max(m.right,L.x/1e3),m.top=Math.min(m.top,L.y/1e3),m.bottom=Math.max(m.bottom,L.y/1e3);const U=p.naturalWidth*(m.right-m.left),z=p.naturalHeight*(m.bottom-m.top),ae=.94*t.floorZoom*Math.min(u.clientWidth/U,u.clientHeight/z);r.style.width=U*ae+"px",r.style.height=z*ae+"px",y.style.left=-m.left*p.naturalWidth*ae+"px",y.style.top=-m.top*p.naturalHeight*ae+"px",y.style.width=p.naturalWidth*ae+"px",y.style.height=p.naturalHeight*ae+"px",y.dataset.fit="true"}if(a){a.classList.toggle("is-detail-closed",!t.detail);const U=a.querySelector(".dep-fit-area");U&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(z=>Ol(z,U,t.floorZoom))}const g=n?.querySelector(".pacom-plan-img");g&&n&&Ol(g,n)}function x(g){if(!l)return;const U=l.getBoundingClientRect(),z=g.getBoundingClientRect();if(b()){z.left<U.left?l.scrollLeft+=z.left-U.left:z.right>U.right&&(l.scrollLeft+=z.right-U.right);return}z.top<U.top?l.scrollTop+=z.top-U.top:z.bottom>U.bottom&&(l.scrollTop+=z.bottom-U.bottom)}s?.addEventListener("keydown",g=>{if(!(g.target instanceof HTMLButtonElement))return;const U=i.indexOf(g.target);if(U<0)return;const z=b()?{ArrowLeft:U-1,ArrowRight:U+1}:{ArrowUp:U-1,ArrowDown:U+1},ae=g.key==="Home"?0:g.key==="End"?i.length-1:z[g.key];if(ae===void 0)return;g.preventDefault();const re=i[Math.max(0,Math.min(ae,i.length-1))];i.forEach(L=>{L.tabIndex=L===re?0:-1}),re.focus({preventScroll:!0}),x(re)}),s?.querySelectorAll("[data-rail-scroll]").forEach(g=>g.onclick=()=>{if(!l)return;const U=g.dataset.railScroll==="up"?-1:1;l.scrollBy({[b()?"left":"top"]:U*Math.max(44,(b()?l.clientWidth:l.clientHeight)-44),behavior:"smooth"})}),e.querySelectorAll("[data-spatial-zoom]").forEach(g=>g.onclick=()=>{t.floorZoom=g.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(g.dataset.spatialZoom))*10)/10)),j()});const C=a?.querySelector("[data-floor-inspector]"),f=()=>{C&&(C.textContent=t.detail?"收起详情":"展开详情",C.setAttribute("aria-expanded",String(t.detail)))};if(C&&(C.onclick=()=>{t.detail=!t.detail,f(),j()},f()),p&&u){const g=()=>{u.textContent="图纸加载失败，请重新打开楼层图。",u.setAttribute("role","status")};p.addEventListener("error",g,{once:!0}),p.complete&&!p.naturalWidth&&g()}const v=new ResizeObserver(()=>{j(),c&&x(c);for(const g of s?.querySelectorAll("[data-rail-scroll]")??[]){const U=g.dataset.railScroll==="up";g.setAttribute("aria-label",b()?U?"向左滚动楼层":"向右滚动楼层":U?"向上滚动楼层":"向下滚动楼层")}});[a,a?.querySelector(".dep-fit-area"),n,l,u].forEach(g=>{g&&v.observe(g)});const k=new MutationObserver(()=>j());return a&&k.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",j,!0),j(),c&&x(c),()=>{v.disconnect(),k.disconnect(),e.removeEventListener("load",j,!0)}}function Ur(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${je("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${je("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${je("minus",16)}</button></div>`}function As(e,t){return e.plan?.imageUrl?"available":t&&e.plan!==null?"unreported":"missing"}function Nl(e,t,a){const n=e.filter(i=>i.plan?.imageUrl),s=i=>i.kind==="above"?0:i.kind==="below"?1:2,l=[...n.length?n:e].sort((i,c)=>s(i)-s(c)||Math.abs(i.level)-Math.abs(c.level)||i.id.localeCompare(c.id))[0];return{floor:e.find(i=>i.id===t)??l,mode:a??(n.length?"plan":"list")}}function Hd(e){return'<div class="pacom-tabs building-view-switch" role="group" aria-label="楼宇视图">'+["plan","list"].map(t=>'<button type="button" class="pacom-tab" data-building-view="'+t+'" aria-pressed="'+(t===e)+'">'+(t==="plan"?"楼层图":"楼层清单")+"</button>").join("")+"</div>"}function Ud(e,t,a){const n=o(a.name),s=o(a.id),l=e.canEdit&&e.caps.spatial&&pa(e.tree,e.session.scope,a.id),i=a.plan,c=i?.imageUrl?'<div class="bfp-scroll" role="region" aria-label="楼层图纸浏览区" tabindex="0"><div class="bfp-frame"><div class="bfp-sheet"><img src="'+o(i.imageUrl)+'" alt="'+o(t.name)+" "+n+' 平面图">'+Xs(a,e.tree.zones)+"</div></div></div>":"",y=As(a,e.session.scope.deploymentAccess==="project-directory")==="unreported"?'<div class="bfp-empty"><strong>空间目录尚未提供 '+n+" 的图纸信息</strong></div>":'<div class="bfp-empty"><strong>'+n+" 尚未上传楼层图</strong>"+(l?'<label class="pacom-btn dep-project-upload">上传图纸<input type="file" class="dep-project-file-input" aria-label="上传 '+n+' 图纸" accept="image/*" data-upload-floor="'+s+'"></label>':"<span>可由具有编辑权限的成员上传图纸。</span>")+"</div>";return'<section class="bfp" data-building-plan="'+s+'" aria-label="'+n+' 楼层图"><div class="bfp-header"><h3>'+n+"</h3>"+(e.planChangeAlerts[a.id]?'<span class="pacom-badge pacom-badge--warning">换图待核对</span>':"")+'<button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="'+s+'">楼层详情</button></div><div class="bfp-workbench"><div class="bfp-canvas">'+(c||y)+(c?Ur():"")+"</div>"+il(e.sortedBuildingFloors(t.id),a.id,"preview-floor")+"</div></section>"}function Ca(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Wd(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function la(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const ao={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Ms={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},No={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Ho={outdoor:"室外场地","shared-underground":"地下空间"},co={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Gi=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Wr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Ki=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Vd=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function $n(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Vd.has(e.hardwareBinding.protocol))}function Vr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function xs(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const Hl={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Yi={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Zd=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Gd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function no(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const y=/^\d+$/.test(l[1])?Number(l[1]):Hl[l[1]];if(y)return`B${y}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const c=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(c)return`${Number(c[1])}F`;const u=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(u){const y=/^\d+$/.test(u[1])?Number(u[1]):Hl[u[1]];if(y)return`${y}F`}return null}function ll(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function _s(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await ll(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const c=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),u=Math.max(1,Math.round(i.naturalWidth*c)),y=Math.max(1,Math.round(i.naturalHeight*c)),p=document.createElement("canvas");p.width=u,p.height=y;const r=p.getContext("2d");if(!r){s(n);return}r.drawImage(i,0,0,u,y);const m=p.toDataURL("image/webp",a);s(m.length>0&&m.length<n.length?m:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function Ul(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Zr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Wc(t.devices,e.deviceCount,a)}function Kd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function rl(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!Zr(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function bn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Kd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&Zr(t,n,e.isDemoMode?"demo":"live"),c=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),u=rl(e,t.floorId),y=u?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:u?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y};if(t.status==="draft")return{actionLabel:c?"已退回整改":"阶段留档",badgeLabel:c?"已退回":"阶段留档",badgeCls:c?"pacom-badge--critical":"pacom-badge--warning",validityLabel:c?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:c,canSignOff:!1,latestEffectiveVersion:y};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y};const p=e.tree.floors.find(x=>x.id===t.floorId),r=e.tree.buildings.find(x=>x.id===p?.buildingId),m=e.session.scope,b=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),j=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:b?j?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:b?j?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(b&&!j&&m.canReceiveDelivery&&!m.allowedZoneIds?.length&&r?.projectId===t.projectId&&m.allowedProjectIds.includes(t.projectId)&&m.allowedBuildingIds.includes(r.id)&&m.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:y}}function Gr(e,t,a){const n=a??go(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:rl(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",c=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:c,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function go(e,t){const a=e.tree.floors.find(g=>g.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],c=e.deferredFloorIds.has(t),u=!!a?.plan,y=i.filter(g=>!!g.planPoint).length,p=i.filter(g=>g.physicalInstalled&&!!g.hardwareBinding).length,r=i.filter(g=>g.connectivity==="online").length,m=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),b=!m||m.dirty||!m.lastSyncedAt,j=e.planChangeAlerts[t]??null,x=Wn(a),C=e.floorFttRecords[t],f=C?.edgeSyncVersion!=null?C.edgeSyncVersion===m?.version:!!(C?.configSignature&&C.configSignature===e.floorCurrentSignatures?.[t]),v=!b&&!j&&!x&&f&&C?.floorId===t&&C.deviceCount===i.length&&Number.isFinite(Date.parse(C.passedAt))?C:null,k=[];return e.floorCurrentSignatures?.[t]||k.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&k.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&k.push("全层验收需要完整楼层权限"),c||(s==="forbidden"?k.push(l||"无权查看本层设备（403）"):s==="error"?k.push(l||"设备列表加载失败"):(u||k.push("待上传平面底图"),i.length===0&&k.push("本层尚无登记设备"),i.length>0&&y<i.length&&k.push(`未标记 ${i.length-y} 台`),i.length>0&&p<i.length&&k.push(`待绑定或复核 ${i.length-p} 台`),i.length>0&&r<i.length&&k.push(`待入网或离线 ${i.length-r} 台`),b&&k.push("待同步边缘配置"),j&&k.push("换图后待核对点位"),x&&k.push("局部部署边界待复核"),a&&e.tree.zones.some(g=>g.floorId===t&&bo(g,a))&&k.push("功能区轮廓待复核"),i.length>0&&!v&&k.push("尚未通过全层自检（FTT）"))),{hasPlan:u,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:y,boundVerifiedCount:p,onlineCount:r,syncDirty:b,planAlert:j,fttRecord:v,deferred:c,blockers:k,readyForFormalFreeze:!c&&s==="loaded"&&i.length>0&&k.length===0}}function Yd(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function cl(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function Hn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${je("info",14)}</button>`}function Hs(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function qi(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Jt=e=>"building"in e?e.building:e.project,Jo=e=>"building"in e?"楼宇":"项目";function Wl(e,t){return e.tree.buildings.filter(a=>a.projectId===t.id).map(a=>{const n=e.tree.floors.filter(c=>c.buildingId===a.id),s=!e.hasFullSpatialInventory,l=n.filter(c=>c.kind==="above").length,i=n.filter(c=>c.kind==="below").length;return{building:a,project:t,buildingIds:[a.id],partial:s,floorCount:l+i,floors:!n.length&&a.managedFloorMode==="deferred"?s?"暂无可见楼层":"尚未建档":i?`${l}，地下 ${i}`:String(l),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(a.id)}}).sort((a,n)=>a.building.name.localeCompare(n.building.name,"zh-CN",{numeric:!0}))}const Xd=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function Jd(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+Xd.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${je(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function Qd(e,t=!1){const a=Jt(e),n=Jo(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${je("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,c=a.imageUrl?.trim();return`<span class="${s}${c?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${c?"封面":l}">
    ${c?`<img alt="" src="${o(c)}"><template>${i}</template>`:i}</span>`}function dl(e,t){const a=Jt(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function Us(e,t){const a=Jt(e),n=Jo(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=c=>`<button type="button" role="menuitem" tabindex="-1" ${c?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-view-catalog-project"}="${o(a.id)}">${je(c?"pencil-line":"eye")}<span>${c?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${je("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function oo(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Ws(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function pl(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?oo(e.partial?"可见楼层":"楼层",e.floors)+oo("建筑面积",Ws(e.building)):oo("项目类型",n.projectType)+oo(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+oo("项目地址",Hs(n))+oo("项目说明",n.description,"is-description");return Vs(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${dl(e,"pd-title-link")}</${a}>${Us(e,t)}</header>${"building"in e?'<p class="space-kind-caption">'+o(e.building.usage?"楼宇 · "+e.building.usage:"楼宇")+"</p>":""}<dl class="pd-project-facts">${s}</dl></div>`}function Vs(e,t=!1){const a=Jt(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${Qd(e,t)}</button>`}function Kr(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function ep(e,t,a){const n=e[0]?Jo(e[0]):"项目",s=n==="楼宇",l=p=>"building"in p?p.floorCount:p.buildingIds.length,i=[...e].sort((p,r)=>{const m=Jt(p).name.localeCompare(Jt(r).name,"zh-CN",{numeric:!0});return t==="name"?m*(a?1:-1):(l(p)-l(r))*(a?1:-1)||m}),c=(p,r)=>`<th scope="col"${p===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${p}" aria-label="按${r}${p===t&&a?"降序":"升序"}排列">${r}${je(p===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,u=(e.some(p=>p.partial)?"可见":"")+(s?"楼层":"楼宇数量");function y(p){return"building"in p?[p.floors,Ws(p.building)]:[p.project.projectType||"未填写",String(p.buildingIds.length),Hs(p.project)||"未填写"]}return Kr(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${c("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${c("count",u)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(p=>`<tr><td>${Vs(p,!0)}</td><td>${dl(p,"pd-row-name")}</td>${y(p).map(r=>"<td>"+o(r)+"</td>").join("")}<td>${Us(p,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(p=>`<li>${Vs(p,!0)}<button type="button" class="pd-compact-open" ${"building"in p?"data-drill-building":"data-open-project"}="${o(Jt(p).id)}" aria-label="打开${o(Jt(p).name)}"><span class="pd-compact-name">${o(Jt(p).name)}</span><span>${"building"in p?u+" "+o(p.floors)+"　"+Ws(p.building):o(p.project.projectType||"类型未填写")+"　"+u+" "+p.buildingIds.length}</span>${"building"in p?"":"<span>"+o(Hs(p.project)||"地址未填写")+"</span>"}</button>${Us(p,"compact")}</li>`).join("")}</ul></div>`}function tp(e){return Kr(e.length,e[0]?Jo(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(Jt(t).name)}">${pl(t,"card")}</article>`).join("")+"</div>"}function Ai(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const Zs={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Yr=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Xr={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},ap=[...new Set([...Object.keys(Xr),...Intl.supportedValuesOf?.("timeZone")??[]])],Jr=e=>Xr[e]??e;function np(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function Qr(e){return e.floors.map(t=>'<button type="button" class="space-level-link" data-show-space="'+o(e.id)+'" data-space-floor="'+o(t.id)+'" data-open-drawing>'+o(t.name)+"</button>").join("")}function ec(e,t){if(!e.length)return"";const n=[...e].sort((s,l)=>+(s.kind!=="outdoor")-+(l.kind!=="outdoor")).map(s=>{const l=s.kind==="outdoor",i=l?"":Qr(s);return'<div class="pd-space-row"><div class="pd-space-label">'+je(l?"map":"layers",16)+'<button class="space-name-link" type="button" data-show-space="'+o(s.id)+'"'+(l?" data-open-drawing":"")+">"+o(s.name)+"</button>"+(s.usage?"<span>"+o(s.usage)+"</span>":"")+"</div>"+(i?'<div class="pd-space-links">'+i+"</div>":"")+"</div>"}).join("");return'<section class="pd-spaces" aria-label="'+t+'"><h3 class="catalog-section">'+t+'</h3><div class="pd-space-group">'+n+"</div></section>"}function ua(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function Vl(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"暂无历史记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function tc(e,t,a){const n=e.location,s=Hr(n);return'<details class="pd-section" data-system-info><summary>系统信息'+je("chevron-down",14)+"</summary><dl><dt>"+t+' ID</dt><dd class="pd-id"><code title="'+o(e.id)+'">'+o(e.id)+'</code><button type="button" data-copy-id aria-label="复制完整'+t+' ID">复制</button></dd>'+ua("创建时间",Vl(e.createdAt,a))+ua("最近修改",Vl(e.updatedAt,a))+(s&&Va(n?.crs)?ua(t+"位置",s+"（"+yo(n?.crs)+"）"):"")+'</dl><span role="status" class="pd-copy-status"></span></details>'}function ac(e,t,a){const n=t==="项目"?"data-open-edit-proj":"data-profile-edit-building";return'<header class="pd-profile-header"><h2>'+o(e)+"</h2>"+(a?'<button type="button" class="pacom-btn pd-edit" '+n+' aria-label="编辑'+t+'">'+je("pencil-line",16)+"编辑</button>":"")+'<button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+je("x",16)+"</button></header>"}function nc(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+je("image",20)+"<span>暂无图片</span></div>"}function op(e,t,a,n){const s=e.location,l=Od(e),i=l?'<a href="'+o(l)+'" target="_blank" rel="noopener noreferrer">在地图中查看</a>':"",c=s?.confirmed&&Nn(s)&&Va(s.crs)&&t?'<details class="pd-section" data-recorded-map><summary><span>'+je("map-pin",16)+"项目位置</span>"+je("chevron-down",14)+'</summary><div class="pd-map-slot"><figure hidden><div class="pd-map-plane"><img alt="项目位置" draggable="false"><span aria-hidden="true" class="pd-position-pin">'+je("map-pin",20)+'</span></div><figcaption class="reg-map-attribution"></figcaption></figure><span role="status"></span></div>'+(i||'<button type="button" class="pd-map-link" data-expand-recorded-map disabled>在地图中查看</button>')+"</details>":i?'<div class="pd-section pd-location-external">'+je("map-pin",16)+"项目位置 "+i+"</div>":"";return ac(e.name,"项目",a)+(n?'<p class="pacom-row-sub pd-owner">'+o(n)+"</p>":"")+nc(e.imageUrl,e.name+"项目封面")+"<dl>"+ua("项目类型",e.projectType)+ua("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+ua("详细地址",e.address)+ua("时区",e.timezone?Jr(e.timezone):void 0)+ua("项目说明",e.description)+"</dl>"+c+tc(e,"项目",e.timezone)}function sp(e,t,a,n,s){return ac(e.name,"楼宇",s)+'<p class="pacom-row-sub pd-owner">'+o(t.name)+"</p>"+nc(e.imageUrl,e.name+"楼宇图片")+"<dl>"+ua("楼宇类型",e.usage)+ua(n?"可见楼层":"楼层",a)+ua("建筑面积",Ws(e))+ua("楼宇地址",e.address)+ua("楼宇说明",e.description)+"</dl>"+tc(e,"楼宇",t.timezone)}function ip(e){const t=[...e.querySelectorAll("details.pd-section")],a=new Set;for(const i of t)i.onclick=c=>{c.target.closest("summary,[data-expand-recorded-map]")&&a.add(i)};function n(){if(!(!e.open||!e.isConnected)){for(const i of t)a.has(i)||(i.open=!0);for(const i of t){if(e.scrollHeight<=e.clientHeight+1)break;a.has(i)||(i.open=!1)}}}n();const s=new ResizeObserver(n);s.observe(e),document.fonts?.ready.then(n);const l=e.querySelector("[data-copy-id]");return l&&(l.onclick=async()=>{const i=e.querySelector(".pd-id code"),c=e.querySelector(".pd-copy-status");try{await navigator.clipboard.writeText(i.textContent??""),c.textContent="已复制完整 ID。"}catch{const u=window.getSelection(),y=document.createRange();y.selectNodeContents(i),u?.removeAllRanges(),u?.addRange(y),c.textContent="请复制选中的完整 ID。"}}),()=>s.disconnect()}function lp(e,t,a,n,s=!1,l=!1){const i=e.floors.find(b=>b.id===a),c=n.filter(b=>e.relatedBuildingIds.includes(b.id)).map(b=>b.name).join("、"),u=i?.name??e.name,y=i?t.name+" / "+e.name:t.name,p='<header class="pd-profile-header"><h2>'+o(u)+'</h2><button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+je("x",16)+'</button></header><p class="space-parent">'+o(y)+"</p>",r=Ho[e.kind],m="<dl>"+(!i&&e.name!==r?ua("空间类型",r):"")+ua("用途",e.usage)+'<dt>关联楼宇</dt><dd class="space-related-value"><span>'+o(c||(l?"暂无可见楼宇":"仅项目入口"))+"</span>"+(!i&&s&&n.length?'<button type="button" class="space-section-action" data-sp="relations">编辑关联楼宇</button>':"")+"</dd></dl>";return i?p+m:e.kind==="outdoor"?p+m+'<section class="space-profile-section"><header class="space-section-head" data-space-boundary><h3>地表边界</h3>'+(s?'<button type="button" class="space-section-action" data-sp="boundary">'+(e.boundary?.length?"编辑边界":"绘制边界")+"</button>":"")+"</header><p>"+(e.boundary?.length?"已登记边界":"尚未登记边界")+"</p></section>":p+m+'<section class="space-profile-section"><header class="space-section-head" data-space-levels><h3>地下楼层</h3>'+(s?'<button type="button" class="space-section-action" data-sp="levels">'+je("plus",16)+" 添加地下楼层</button>":"")+"</header>"+e.floors.map(b=>'<button class="space-floor-row" type="button" data-open-drawing aria-label="'+o(b.name)+'" data-show-space="'+o(e.id)+'" data-space-floor="'+o(b.id)+'">'+o(b.name)+"<small>"+(b.sheets?.draft||b.sheets?.current||b.plan?"查看图纸":"暂无图纸")+"</small>"+je("chevron-right",16)+"</button>").join("")+(e.floors.length?"":"<p>暂无可访问的地下楼层。</p>")+"</section>"}function Fs(e,t,a,n,s,l){return!n||!a.canEditDeployment||!pa(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":Ar(s)}function Zl(e,t,a,n,s,l,i){const c=a.buildings.filter(g=>e==="project"?g.projectId===t:g.id===t),u=new Set(c.map(g=>g.id)),y=e==="project"?t:c[0]?.projectId,p=e==="project"?(a.projectSpaces??[]).filter(g=>g.projectId===t):[],r=[...a.floors.filter(g=>u.has(g.buildingId)),...p.flatMap(g=>g.floors)],m=[e==="project"&&c.length?"楼宇":"",p.length?"共用区域":"",r.length?"楼层":""].filter(Boolean),b=m.length?"将一并删除所属"+m.join("、")+"及其配置。删除后无法恢复。":"删除后无法恢复。",j=s&&n.canEditDeployment&&y!==void 0&&a.projects.some(g=>g.id===y)&&n.allowedProjectIds.includes(y)&&c.every(g=>n.allowedBuildingIds.includes(g.id))&&p.every(g=>n.allowedProjectSpaceIds?.includes(g.id))&&r.every(g=>n.allowedFloorIds.includes(g.id))&&!n.allowedZoneIds?.length,x=new Map;for(const g of r){const U=l.get(g.id);j&&U&&i[g.id]?.state==="loaded"&&U.every(z=>z.floorId===g.id)&&x.set(g.id,U)}const C=new Map;let f=!1;function v(){if(!j)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!f&&C.size)return{state:"retry",reason:[...C.values()].some(z=>z==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(x.size!==r.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const g=Ar([...x.values()].flat());return{state:g?"blocked":"ready",reason:g}}async function k(g,U){if(f||!j)return;const z=r.filter(ae=>!x.has(ae.id));f=!0;try{for(let ae=0;ae<z.length&&U();ae+=4)await Promise.all(z.slice(ae,ae+4).map(async re=>{try{const L=await g(re.id);if(L.some(N=>N.floorId!==re.id))throw new Error("设备清单与楼层不符");x.set(re.id,L),C.delete(re.id)}catch(L){C.set(re.id,La(L).status)}}))}finally{f=!1}}return{kind:e,id:t,impact:b,status:v,readMissing:k}}function wn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${je(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${je("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function Do(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function rp(e,t,a,n="cards",s){const{tree:l,canEdit:i,caps:c}=e;if(l.projects.length===0)return wn(i,c.spatial,"layers","deployment",e.hasFullSpatialInventory);const u=l.projects.find(p=>p.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!u)return Ai(n);const y=l.buildings.filter(p=>p.projectId===u.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const p=y.find(j=>j.id===e.activeBuildingId)??y[0]??null;if(!p)return Ai(n,"楼宇");const r=e.sortedBuildingFloors(p.id);if(e.projectDrill==="floor"){const j=r.find(x=>x.id===e.activeFloorId)??r[0];if(j){if(e.session.scope.deploymentAccess==="project-directory"){const x=l.zones.filter(C=>C.floorId===j.id);return oc(u.name,p.name,j.name)+'<h3 class="dep-project-root-name">功能区</h3>'+(x.length?'<ul class="pacom-list">'+x.map(C=>"<li>"+o(C.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return mp(e,u,p,r,j,t,a)}}const m=(l.projectSpaces??[]).filter(j=>j.projectId===u.id&&j.relatedBuildingIds.includes(p.id));return'<div class="dep-building-summary">'+dp(u.name)+'<span class="pacom-row-sub dep-project-managed-description">'+o(cp(r,e.hasFullSpatialInventory))+"</span></div>"+(s?.mode==="plan"&&s.floor?Ud(e,p,s.floor):up(e,p))+'<div class="dep-building-related">'+ec(m,"关联空间")+"</div>"}return Ai(n,"楼宇")}function cp(e,t){const a=e.filter(l=>l.kind!=="roof").length,n=e.filter(l=>l.kind==="below").length;return(t?"已建档":"可见")+" "+a+" 层"+(n?"（其中地下 "+n+" 层）":"")}function dp(e){return`<nav class="dep-project-location" aria-label="返回上级"><button type="button" class="dep-project-location-link" data-proj-drill="overview" aria-label="返回项目 ${o(e)}">${je("arrow-left",14)} 返回项目</button></nav>`}function oc(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function pp(e,t){const a=e.tree.buildings.find(c=>c.id===t);if(!a||!e.canEdit||!e.caps.spatial||e.session.scope.allowedZoneIds?.length)return"";const n=e.sortedBuildingFloors(t),s=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?cl(a,n,e.tree.projectSpaces).length:0,l=o(t),i=(c,u)=>'<button type="button" tabindex="-1" class="catalog-floor-action" role="menuitem" '+c+">"+o(u)+"</button>";return(n.some(c=>!c.areaSqm)?i('data-batch-fill-area="'+l+'"',"批量填面积"):"")+(n.length&&s?i('data-fill-missing-floors="'+l+'"',"补齐缺失 "+s+" 层"):"")+(n.length>0&&n.every(c=>c.plan)?i('data-open-batch-modal="1"',"批量替换底图"):"")}function up(e,t){const{caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length,s=e.session.scope.deploymentAccess==="project-directory",l=Do(n,a.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(t.id),c=i.filter(v=>As(v,s)==="missing"),u=i.filter(v=>v.plan?.imageUrl).length,y=u+c.length<i.length,p=c.length,r=p===1?c[0]:null,m=i.filter(v=>e.tree.zones.filter(k=>k.floorId===v.id).length===0).length;e.hasFullSpatialInventory&&t.managedFloorMode==="whole"&&cl(t,i,e.tree.projectSpaces);const j=i.filter(v=>!v.areaSqm).filter(v=>v.kind==="above"?!0:v.kind==="below"?e.batchAreaIncludeBelow:v.kind==="roof"?e.batchAreaIncludeRoof:!1),x=e.floorListSearch.trim().toLowerCase(),C=x&&i.some(v=>v.name.toLowerCase()===x),f=i.filter(v=>{if(C&&v.name.toLowerCase()!==x||e.floorListFilter==="missing_plan"&&As(v,s)!=="missing"||!s&&e.floorListFilter==="missing_zone"&&e.tree.zones.some(k=>k.floorId===v.id))return!1;if(x){const k=e.tree.zones.filter(g=>g.floorId===v.id).map(g=>g.name).join(" ");if(!`${v.name} ${k}`.toLowerCase().includes(x))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    ${n&&a.spatial&&i.length?`<div class="dep-drill-bar">
      <div class="pacom-unified-head-actions">
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${r?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!a.spatial?"0.45":"1"};">
                 <span>上传 ${o(r.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o(r.id)}" accept="image/*" data-upload-floor="${o(r.id)}" ${l} />
               </label>`:p>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>`:""}

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${je("layers",20)}</div>
          <strong class="dep-empty-title">${e.hasFullSpatialInventory?"暂无楼层":"暂无可访问的楼层"}</strong>
          <span class="pacom-row-sub">${n&&a.spatial?"添加楼层后即可上传图纸。":"请联系项目管理员核对楼层资料和访问权限。"}</span>
          ${n&&a.spatial?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1">新增楼层</button>':""}
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部记录 ${i.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">${y?"已知缺图":"缺底图"} ${p}</button>
              ${s?"":`<button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${m}</button>`}
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:220px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${o(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${o(t.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${j.length===0||!n||!a.spatial?"disabled":""}>应用至 ${j.length} 个空缺层</button>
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
                ${f.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':f.map(v=>{const k=e.tree.zones.filter(U=>U.floorId===v.id),g=As(v,s);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(v.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${g==="available"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(v.name)}</strong>
                                  ${v.managementBoundary?.mode==="partial"?`<small class="pacom-row-sub">${o(v.managementBoundary.areaName)}</small>${Wn(v)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:""}
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${v.areaSqm?`${v.areaSqm} m²`:"—"}</span></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${v.plan?.imageUrl?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(t.name)} ${o(v.name)} 平面底图" data-lb-src="${o(v.plan.imageUrl)}" title="查看大图"><img src="${o(v.plan.imageUrl)}" alt="${o(v.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[v.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[v.id]?"换图待核对":"已就绪"}</span>`:g==="unreported"?'<span class="pacom-row-sub">未提供图纸信息</span>':'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  ${n&&a.spatial?`<label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1">
                                    <span>${v.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${o(v.id)}" accept="image/*" data-upload-floor="${o(v.id)}" ${l} />
                                  </label>`:""}
                                </div>
                              </td>
                              <td>
                                ${k.length>0?`<span>${k.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(k.slice(0,2).map(U=>e.getZoneLabel(U.id)).join("、"))}${k.length>2?"…":""}</span>`:`<span class="pacom-row-sub">${s?"暂无可见功能区":"未划分"}</span>`}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${o(v.id)}">${n?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>${f.length} / ${i.length} 条记录 · ${s?"可查看图纸":"已传底图"} ${u}</span>
          </div>
        </div>`}
    </div>
  `}function mp(e,t,a,n,s,l,i){const{canEdit:c,caps:u}=e,y=Do(c,u.spatial,"待后端空间建档接口对接"),p=Do(c,u.floorDocs,"待后端工程资料接口对接"),r=e.tree.zones.filter(v=>v.floorId===s.id),m=e.floorDocs.filter(v=>v.floorId===s.id),b=e.floorDevices.filter(v=>v.floorId===s.id),j=e.floorDeviceLoadState?.[s.id],x=Fs(s.id,e.tree,e.session.scope,u.spatial,e.buildingDevicesByFloor.get(s.id),j),C=n.filter(v=>v.id!==s.id),f=c&&u.spatial&&pa(e.tree,e.session.scope,s.id);return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${oc(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${r.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${je("building-2",16)}</button>${il(n,s.id,"drill-floor-btn")}${s.plan?Ur():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${f?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        ${f?`<label class="dep-plan-tool-btn dep-project-upload">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${y} />
        </label>`:""}
        ${!f||s.managementBoundary?.mode==="partial"||r.some(v=>v.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${y}>移除底图</button>`}
        ${l(s,!0)}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${je("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${f?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":c?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${y} />
               </label>`:""}
             </div>`}
    </div>


    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${j?.state==="loaded"?`已关联 ${b.length} 台设备`:"设备清单待核实"} ｜ ${r.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${o(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${o(s.name)}" required ${y} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${o(s.areaSqm??"")}" placeholder="选填" ${y} />
            </label>
            <button type="submit" class="pacom-btn" ${y}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${x?`disabled title="${o(x)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${r.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${m.length}）</button>
            </div>
            ${Hn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?r.length>0&&C.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${y}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!c||!u.floorDocs?"not-allowed":"pointer"}; opacity:${!c||!u.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${p} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${r.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Wr.map(v=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(v.key)}" data-tpl-floor="${o(s.id)}" ${y}>+ ${o(v.label)}</button>`).join("")}
                    </div>
                  </div>`:r.map(v=>e.editingZoneId===v.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(v.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(v.name)}" required ${y} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">功能区用途</span>
                                <select class="pacom-select" name="zCat" ${y}>
                                  ${Object.keys(co).map(k=>`<option value="${k}" ${v.category===k?"selected":""}>${co[k]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${y}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(v.name)} <span class="pacom-badge pacom-badge--neutral">${o(co[v.category]??v.category)}</span></span><span class="pacom-row-sub">${v.outline?bo(v,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(v.id)}" ${Wn(s)?'disabled title="请先复核局部部署边界"':y}>${v.outline?bo(v,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(v.id)}" ${y}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(v.id)}" ${y}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(s.name)} 东侧实验区" required ${y} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">功能区用途</span>
                  <select class="pacom-select" name="zoneCat" ${y}>
                    ${Object.keys(co).map(v=>`<option value="${v}">${co[v]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${y}>+ 添加功能区</button>
              </form>`:m.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':m.map(v=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(v.name)}</span>
                        <span class="pacom-row-sub">${o(v.boundScope)} · ${v.planVersion?`关联底图 v${v.planVersion}`:"未记录底图版本"} ｜ ${o(v.size)} ｜ ${o(v.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(v.id)}" data-doc-category="${o(v.id)}" aria-label="资料分类" style="width:108px;" ${Do(c,u.manageDocs,"待后端资料分类接口对接")}>
                          ${Zd.map(k=>`<option value="${k}" ${v.category===k?"selected":""}>${k}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(v.id)}">${v.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(v.id)}" ${Do(c,u.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function fp(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${je("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${je("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${je("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${je("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        ${e?'<button type="button" data-map-keep-address hidden>仅保留地址</button>':""}
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const On=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),gp=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function zn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):gp(On(a.north)+t.y*(On(a.south)-On(a.north))),crs:e.crs}}function Da(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(On(t.lat)-On(a.north))/(On(a.south)-On(a.north))}}function rn(e,t){if(!Un(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Xo(n.source,t))?.display;return Un(a)&&a.crs===e.crs?a:void 0}function wa(e,t){if(!e||!Un(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function Un(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Va(e.crs)}function Js(e){const t=e.bounds;if(!Un({lng:t.west,lat:t.north,crs:e.crs})||!Un({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Qs(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function vp(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=s.parentElement,c=e.querySelector("[role=status]"),u=l.querySelector(".pd-position-pin"),y=e.querySelector("[data-expand-recorded-map]"),p=l.parentElement;let r,m,b;function j(){if(!m||!s.naturalWidth||!l.clientWidth||!l.clientHeight)return;const v=l.clientWidth,k=l.clientHeight,g=Math.max(v/s.naturalWidth,k/s.naturalHeight),U=r?Math.min((v-28)/s.naturalWidth,(k-48)/s.naturalHeight):Math.max(g,Math.min(1,2*g)),z=s.naturalWidth*U,ae=s.naturalHeight*U,re=(L,N,te,H,be)=>{const ne=te*N,G=N<=L?(L-N)/2:Math.max(L-N,Math.min(0,L/2-ne));return Math.max(H-ne,Math.min(L-be-ne,G))};i.style.width=z+"px",i.style.height=ae+"px",i.style.left=re(v,z,m.x,14,14)+"px",i.style.top=re(k,ae,m.y,24,4)+"px"}const x=new ResizeObserver(j);x.observe(l);function C(){r&&(p.prepend(l),r.close(),r.remove(),r=void 0,j(),y?.focus({preventScroll:!0}))}y&&(y.onclick=()=>{if(!m||r)return;r=document.createElement("dialog"),r.className="pd-map-viewer";const v=t.name+" · 项目位置";r.setAttribute("aria-label",v),r.innerHTML='<header><h2></h2><button type="button" class="pd-icon-button" aria-label="关闭地图">'+je("x",16)+"</button></header>",r.querySelector("h2").textContent=v,r.querySelector("button").onclick=C,r.oncancel=k=>{k.preventDefault(),C()},e.closest("dialog").append(r),r.append(l),r.showModal(),j()});const f=async()=>{if(!e.open){b?.abort(),b=void 0;return}if(m||b||!n?.confirmed)return;const v=b=new AbortController;c.textContent="正在读取地图…";try{const k=await a.frame({city:t.city,province:t.province,center:n},v.signal);if(v.signal.aborted)return;const g=Js(k),U=rn(k,n);if(!U||!wa(k,U)){c.textContent=n.crs!==k.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=g,await s.decode(),v.signal.aborted)return;m=Da(k,U),u.style.left=m.x*100+"%",u.style.top=m.y*100+"%",Qs(l.querySelector("figcaption"),k),l.hidden=!1,y&&(y.disabled=!1),j(),c.textContent=""}catch{v.signal.aborted||(c.textContent="地图暂时无法加载，重新展开可重试。")}finally{b===v&&(b=void 0)}};return e.addEventListener("toggle",f),e.open&&f(),()=>{b?.abort(),e.removeEventListener("toggle",f),x.disconnect(),r&&(r.close(),r.remove()),y&&(y.onclick=null)}}function bp(e,t,a,n,s,l,i,c){const u=S=>e.querySelector(S),y=u("[name=pAddr]"),p=u("#reg-places"),r=u("#reg-map"),m=u("[data-map-canvas]"),b=u("[data-map-image]"),j=u(".reg-map-pin"),x=u("[data-map-attribution]"),C=u("[data-map-toggle]"),f=u("[data-map-status]"),v=u("[data-search-status]"),k=e.querySelector("[data-map-keep-address]");let g=!1;const U=()=>c?c.preview():t.location;let z,ae=!1,re=[],L=-1,N,te,H,be,ne={x:.5,y:.5},G=1,ke=0,Be=0,Ce=1,_=1;const W=(S,Q,oe)=>Math.max(Q,Math.min(oe,S)),Y=S=>{v.textContent=S,v.hidden=!S};function J(){clearTimeout(N),te?.abort(),re=[],L=-1,p.hidden=!0,y.setAttribute("aria-expanded","false"),y.removeAttribute("aria-activedescendant"),Y("")}function Ae(){if(!ae||!z||!t.open||!m.clientWidth||!b.naturalWidth)return;const S=m.clientWidth,Q=m.clientHeight,oe=Math.max(S/b.naturalWidth,Q/b.naturalHeight)*G;Ce=b.naturalWidth*oe,_=b.naturalHeight*oe,ke=W(S/2-ne.x*Ce,S-Ce,0),Be=W(Q/2-ne.y*_,Q-_,0),ne={x:(S/2-ke)/Ce,y:(Q/2-Be)/_},Object.assign(b.style,{width:Ce+"px",height:_+"px",left:ke+"px",top:Be+"px"});const ge=rn(z,t.pending??U());if(j.hidden=!wa(z,ge),ge&&!j.hidden){const de=Da(z,ge);j.style.left=ke+de.x*Ce+"px",j.style.top=Be+de.y*_+"px"}}function De(){r.hidden=!t.open,C.setAttribute("aria-expanded",String(t.open)),u("[data-map-confirm]").disabled=!ae||!wa(z,t.pending),u("[data-map-use-address]").hidden=!t.nearby||!wa(z,t.pending),k&&(k.hidden=!t.pending&&!t.needsReview),t.open&&ae&&t.pending&&!wa(z,t.pending)&&(f.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Qe(S){H?.abort(),be?.abort();const Q=H=new AbortController;z=void 0,ae=!1,b.hidden=!0,j.hidden=!0,x.hidden=!0,f.textContent="正在读取底图…",De();try{if(!a)throw Error();const oe=await a.frame({...n(),center:S,zoom:t.zoom},Q.signal);if(Q.signal.aborted||i.aborted)return;const ge=Js(oe);z=oe,G=1;const de=rn(oe,S);if(ne=de&&wa(oe,de)?Da(oe,de):{x:.5,y:.5},b.src=ge,await b.decode(),Q.signal.aborted||i.aborted)return;ae=!0,b.hidden=!1,Qs(x,oe);const ye=U();f.textContent=t.nearby||(t.pending?"请核对落点":ye&&ye.crs!==oe.crs&&rn(oe,ye)?"原位置已按底图配准显示，可重新选点。":ye&&ye.crs!==oe.crs?`当前坐标为 ${yo(ye.crs)}，此底图为 ${yo(oe.crs)}。可重新选点。`:"点击地图选择位置"),Ae(),De()}catch{if(Q.signal.aborted||i.aborted)return;f.textContent="此范围的底图暂不可用，可保留手填地址。",De()}}function se(S){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},J(),t.open=!0,De(),Qe(S??t.pending??U())}function me(S){H?.abort(),be?.abort(),t.open=!1,S&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,De(),C.focus({preventScroll:!0})}async function Ne(S,Q){t.pending=S,t.source=Q,t.nearby=void 0,f.textContent="落点待确认",Ae(),De(),be?.abort();const oe=be=new AbortController;try{const ge=await a?.reverse(S,oe.signal);if(oe.signal.aborted||i.aborted)return;t.nearby=ge?.address??ge?.label,ae&&wa(z,t.pending)&&(f.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),De()}catch{!oe.signal.aborted&&!i.aborted&&(f.textContent=ae&&wa(z,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function we(S){const Q=re[S];Q&&(J(),Un(Q.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(Q),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,Un(Q.point)?(se(Q.point),Ne(Q.point,"search"),m.focus({preventScroll:!0})):(c?.invalidate(),t.open&&me(!1),De(),y.focus()))}function D(){t.beforeMap=void 0,c?.invalidate(),J(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,be?.abort(),t.open&&(H?.abort(),t.open=!1),De()}y.addEventListener("compositionstart",()=>{g=!0,J()}),y.addEventListener("compositionend",()=>{g=!1,P()}),y.addEventListener("input",P);function P(){D();const S=y.value.trim();if(g||S.length<2||!a)return;const Q=te=new AbortController;N=setTimeout(async()=>{try{const oe=await a.search(S,n(),Q.signal);if(Q.signal.aborted||i.aborted)return;re=oe.slice(0,8),p.replaceChildren(),L=-1,re.forEach((ge,de)=>{const ye=document.createElement("div");ye.id="reg-place-"+de,ye.dataset.place=String(de),ye.setAttribute("role","option"),ye.setAttribute("aria-selected","false"),ye.textContent=ge.label,p.append(ye)}),p.hidden=!re.length,y.setAttribute("aria-expanded",String(!!re.length)),Y(re.length?"":"未找到候选，可保留手填地址。")}catch{!Q.signal.aborted&&!i.aborted&&Y("地址检索暂不可用，可保留手填地址。")}},250)}p.addEventListener("pointerdown",S=>S.preventDefault()),p.addEventListener("click",S=>{const Q=S.target.closest("[data-place]");Q&&we(Number(Q.dataset.place))}),y.addEventListener("blur",()=>J()),y.addEventListener("keydown",S=>{if(g||S.isComposing||S.keyCode===229||!re.length)return;if(S.key==="Enter"&&L>=0){S.preventDefault(),we(L);return}if(!["ArrowDown","ArrowUp"].includes(S.key))return;S.preventDefault(),L=W(L+(S.key==="ArrowDown"?1:-1),0,re.length-1),Array.from(p.children).forEach((oe,ge)=>oe.setAttribute("aria-selected",String(ge===L)));const Q=p.children[L];y.setAttribute("aria-activedescendant",Q.id),Q.scrollIntoView({block:"nearest"})}),C.onclick=()=>{t.open?me(!0):(se(),m.focus({preventScroll:!0}))},u("[data-map-confirm]").onclick=()=>{if(!ae||!t.pending||!wa(z,t.pending))return;const S=t.pending,Q=t.location;(!Q?.confirmed||!Xo(Q,S))&&(t.location={...S,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),c?.reset(),t.needsReview=!1,me(!1)},u("[data-map-cancel]").onclick=()=>me(!0);function ie(){t.location=void 0,c?.reset(),t.needsReview=!1,me(!1),(e.querySelector("[data-manual-position] > summary")??y).focus()}u("[data-map-address-only]").onclick=ie,k&&(k.onclick=ie),u("[data-map-use-address]").onclick=()=>{t.nearby&&(y.value=t.nearby,l())};function B(S){!z||!ae||(z.extentLabel?(G=W(G*2**S,1,8),Ae()):(t.zoom=W(t.zoom+S,3,18),Qe(zn(z,ne))))}e.querySelectorAll("[data-map-zoom]").forEach(S=>S.onclick=()=>B(Number(S.dataset.mapZoom)));let _e;m.addEventListener("pointerdown",S=>{!ae||S.button!==0||S.target.closest("button,a")||(m.setPointerCapture(S.pointerId),_e={id:S.pointerId,x:S.clientX,y:S.clientY,start:{...ne},moved:!1})}),m.addEventListener("pointermove",S=>{if(!_e||S.pointerId!==_e.id)return;const Q=S.clientX-_e.x,oe=S.clientY-_e.y;Math.abs(Q)+Math.abs(oe)>4&&(_e.moved=!0),_e.moved&&(ne={x:_e.start.x-Q/Ce,y:_e.start.y-oe/_},Ae())}),m.addEventListener("pointercancel",()=>{_e=void 0}),m.addEventListener("pointerup",S=>{if(!_e||S.pointerId!==_e.id||!z||!ae)return;const Q=_e;if(_e=void 0,Q.moved){if(!z.extentLabel){const ge={x:Q.start.x-(S.clientX-Q.x)/Ce,y:Q.start.y-(S.clientY-Q.y)/_};Qe(zn(z,ge))}return}const oe=m.getBoundingClientRect();Ne(zn(z,{x:W((S.clientX-oe.left-ke)/Ce,0,1),y:W((S.clientY-oe.top-Be)/_,0,1)}),"map")}),m.addEventListener("keydown",S=>{if(S.target!==m||!z||!ae)return;if(S.key==="Enter"||S.key===" "){S.preventDefault(),t.pending?u("[data-map-confirm]").focus():Ne(zn(z,ne),"map");return}const Q=+(S.key==="ArrowRight")-+(S.key==="ArrowLeft"),oe=+(S.key==="ArrowDown")-+(S.key==="ArrowUp");if(Q||oe){S.preventDefault();const ge=rn(z,t.pending??U()),de=ge&&wa(z,ge)?Da(z,ge):ne,ye={x:W(de.x+Q*12/Ce,0,1),y:W(de.y+oe*12/_,0,1)};ne=ye,Ne(zn(z,ye),"map")}else(S.key==="+"||S.key==="-")&&(S.preventDefault(),B(S.key==="+"?1:-1))}),e.addEventListener("keydown",S=>{g||S.isComposing||S.keyCode===229||S.key!=="Escape"||p.hidden&&!t.open||(S.preventDefault(),S.stopPropagation(),p.hidden?me(!0):J())});const Ye=new ResizeObserver(Ae);return Ye.observe(m),i.addEventListener("abort",()=>{J(),H?.abort(),be?.abort(),Ye.disconnect()},{once:!0}),t.open?se():De(),{regionChanged:D}}const Na=(e,t,a=!1)=>'<button type="button" class="pacom-btn'+(a?" pacom-btn--primary":"")+'" data-sp="'+e+'">'+t+"</button>",gn=e=>e instanceof Error?e.message:"操作失败，请重试。";function Xi(e){const t=e.trim().split(/[\s,，、]+/).filter(Boolean);if(t.some(n=>!/^B([1-9]|10)$/i.test(n)))throw Error("请按 B1、B2 的格式填写楼层号。");const a=t.map(n=>-Number(n.slice(1)));if(new Set(a).size!==a.length)throw Error("地下楼层号不能重复。");return a}function sc(e,t=[]){return'<fieldset class="spatial-form-set"><legend>关联楼宇</legend><div class="spatial-form-options">'+e.map(a=>'<label><input type="checkbox" name="building" value="'+o(a.id)+'"'+(t.includes(a.id)?" checked":"")+">"+o(a.name)+"</label>").join("")+"</div><small>勾选后可从楼宇进入此空间。访问权限单独设置。</small></fieldset>"}function hp(e,t,a,n,s,l){const i=document.createElement("dialog");i.className="dep-modal-scrim reg-dialog spatial-form-dialog sp-dialog",i.setAttribute("aria-label","创建空间");const c=(v,k)=>'<label><input type="radio" name="spaceKind" value="'+v+'" '+(v==="outdoor"?"checked":"")+">"+je(k,16)+Ho[v]+"</label>";i.innerHTML='<form class="dep-modal-card reg-form"><header class="dep-modal-head"><div><h3 class="dep-modal-title">创建空间</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">'+o(t.name)+'</span></p></div><button type="button" class="pacom-drawer-close" data-close-space aria-label="关闭">'+je("x",16)+'</button></header><div class="dep-modal-body"><div class="reg-fields"><p class="dep-modal-error" role="alert"></p><fieldset class="spatial-form-set"><legend>空间类型</legend><div class="spatial-form-types">'+c("outdoor","map")+c("shared-underground","layers")+'</div></fieldset><label class="spatial-form-field"><span>空间名称</span><input class="pacom-input" required maxlength="100" name="spaceName" value="'+Ho.outdoor+'"></label><label class="spatial-form-field"><span>用途</span><input class="pacom-input" name="usage" maxlength="120"></label><div class="spatial-form-levels" hidden><label class="spatial-form-field"><span>地下楼层</span><input class="pacom-input" disabled name="levels" placeholder="如 B1、B2" aria-describedby="space-level-format"></label><small id="space-level-format">可稍后添加，每层独立保存图纸。</small></div>'+(a.length?sc(a):"")+'</div></div><footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-sp="cancel">取消</button><button class="pacom-btn reg-primary" type="submit">创建空间</button></footer></form>',e.append(i),i.showModal();const u=i.querySelector("form"),y=u.querySelector("[name=spaceName]"),p=()=>u.querySelector("[name=spaceKind]:checked").value==="outdoor"?"outdoor":"shared-underground",r=u.querySelector("[name=levels]");let m=!1;u.addEventListener("input",v=>{v.target===y&&(m=!0);const k=p(),g=k==="outdoor";m||(y.value=Ho[k]),r.disabled=g,r.closest(".spatial-form-levels").hidden=g;let U="";if(!g)try{Xi(r.value)}catch(z){U=gn(z)}r.setCustomValidity(U),u.querySelector("[role=alert]").textContent=U,u.querySelector("[type=submit]").disabled=!y.value.trim()||!!U});let b=!1,j="",x="",C="";const f=()=>{i.close(),i.remove(),l.isConnected&&l.focus({preventScroll:!0})};i.oncancel=v=>{v.preventDefault(),b||f()},i.querySelector("[data-sp=cancel]").onclick=f,i.querySelector("[data-close-space]").onclick=()=>{b||f()},u.onsubmit=async v=>{if(v.preventDefault(),b)return;const k=u.querySelector("[role=alert]");k.textContent="";try{if(!C){const g=new FormData(u),U=y.value.trim();if(!U)throw y.focus(),Error("请填写空间名称。");const z={kind:p(),name:U,usage:String(g.get("usage")??"").trim(),relatedBuildingIds:g.getAll("building").map(String),levels:Xi(String(g.get("levels")??""))},ae=JSON.stringify(z);if(ae!==j&&(x=crypto.randomUUID(),j=ae),b=!0,u.inert=!0,C=await n({...z,requestId:x}),!i.isConnected)return;for(const re of u.querySelectorAll("input,select"))re.disabled=!0;u.querySelector("[type=submit]").textContent="重新读取",u.querySelector("[data-sp=cancel]").textContent="关闭"}b=!0,u.inert=!0,await s(C),i.isConnected&&f()}catch(g){k.textContent=(C?"空间已创建。":"")+gn(g)}finally{u.inert=!1,b=!1}}}function yp(e,t,a){if(e.kind==="shared-underground"&&!t)return"";const n=Zo(e,t||void 0),s=n.draft??n.current,l=Na("upload",je("upload",16)+(s?" 更换图纸":" 上传图纸"),!s),i=n.draft?Na("calibrate","在项目地图上定位"):"",c=a&&s?'<details class="space-sheet-more"><summary aria-label="更多图纸操作">'+je("more-horizontal",16)+"</summary><div>"+i+l+(n.draft?Na("discard",n.current?"放弃新图":"移除独立图纸"):"")+"</div></details>":"";return'<section class="sp-sheet" data-sheet-version="'+(s?.planVersion??0)+'"><div class="sp-sheet-heading"><h3>空间图纸</h3><span>'+(n.draft?"独立图纸":s?.calibration?"已校准 · V"+s.planVersion:"")+"</span></div>"+(s?'<div class="sp-preview"><img alt="图纸独立预览" src="'+o(s.imageUrl)+'"><span class="sp-preview-status" role="status" hidden>图纸暂时无法读取，可打开原图重试。</span><div class="sp-points"></div></div><p class="space-file-name">'+o(s.fileName)+"</p>"+(n.current&&n.draft?'<p class="sp-sub">项目地图继续使用已校准的 V'+n.current.planVersion+"。</p>":""):'<p class="sp-sub">尚无图纸。</p>')+'<div class="sp-buttons">'+(s?Na("original","查看图纸",!0):"")+(a&&!s?l:"")+c+'</div><input type="file" aria-label="选择空间图纸" accept="image/png,image/jpeg,image/webp" hidden><p role="alert"></p></section>'}function $p(e,t){const{left:a,top:n,right:s,bottom:l}=Or(t);if(a===0&&n===0&&s===1&&l===1)return;const i=t.naturalWidth/t.naturalHeight;e.style.setProperty("--drawing-fit-width","min("+100/(s-a)+"cqw,"+100*i/(l-n)+"cqh)"),e.style.setProperty("--drawing-center-x",-50*(a+s)+"%"),e.style.setProperty("--drawing-center-y",-50*(n+l)+"%"),e.setAttribute("data-fit-ink","")}function ic(e,t,a,n){e.className="sp-original",e.removeAttribute("aria-labelledby"),e.setAttribute("aria-label","图纸原图"),e.innerHTML='<header><h2></h2><button type="button" class="pacom-btn" data-size disabled>原始尺寸</button>'+(n?'<button type="button" class="pacom-btn" data-original-details>空间资料</button>':"")+'<button type="button" class="pacom-btn" data-close>关闭</button></header><div class="sp-original-viewport" role="region" aria-label="图纸浏览区" tabindex="0"><img hidden><div class="sp-original-state"><span role="status"></span><button type="button" class="pacom-btn" data-retry hidden>重试</button></div></div>',e.querySelector("h2").textContent=t.fileName;const s=e.querySelector(".sp-original-viewport"),l=s.querySelector("img");l.alt=t.fileName;const i=e.querySelector("[data-size]"),c=s.querySelector(".sp-original-state"),u=c.querySelector("[role=status]"),y=c.querySelector("[data-retry]");l.onload=()=>{if(!e.open)return;$p(s,l),c.hidden=!0,l.hidden=!1,i.disabled=!1;const r=e.parentElement?.closest(".pd-profile")?.querySelector(".sp-preview img");r?.complete&&!r.naturalWidth&&(r.src=t.imageUrl)},l.onerror=()=>{u.textContent="图纸暂时无法读取，请重试或重新打开资料。",y.hidden=!1};const p=()=>{u.textContent="正在读取图纸…",y.hidden=!0,c.hidden=!1,l.hidden=!0,i.disabled=!0,l.src=t.imageUrl};y.onclick=()=>{s.focus({preventScroll:!0}),p()},i.onclick=()=>{const r=s.toggleAttribute("data-native");i.textContent=r?"适应窗口":"原始尺寸",r&&s.scrollTo((s.scrollWidth-s.clientWidth)/2,(s.scrollHeight-s.clientHeight)/2),s.focus({preventScroll:!0})},n&&(e.querySelector("[data-original-details]").onclick=n),e.querySelector("[data-close]").onclick=a,e.oncancel=r=>{r.preventDefault(),r.stopPropagation(),a()},e.onclick=r=>{if(r.target!==e)return;const m=e.getBoundingClientRect();(r.clientX<m.left||r.clientX>m.right||r.clientY<m.top||r.clientY>m.bottom)&&a()},e.showModal(),p()}function wp(e,t,a,n){const s=document.createElement("dialog"),l=()=>{n.removeEventListener("abort",l),s.close(),s.remove(),a.isConnected&&a.focus({preventScroll:!0})};n.addEventListener("abort",l,{once:!0}),e.append(s),ic(s,t,l)}function Sp(e,t,a,n,s,l,i,c){const u=new AbortController,y=a||void 0,p=L=>e.querySelector(L),r=(L,N)=>{const te=p('[data-sp="'+L+'"]');te&&(te.onclick=N)},m=e.querySelector(".sp-sheet");let b=!1;async function j(L){if(b||!e.isConnected)return;b=!0,e.setAttribute("aria-busy","true");const N=e.querySelector(".sp-relations [role=alert],.sp-edit [role=alert]")??e.querySelector(".sp-sheet>[role=alert],.sp-levels [role=alert]");try{await l(L)}catch(te){N&&(N.textContent=gn(te))}finally{b=!1,e.removeAttribute("aria-busy")}}if(r("relations",()=>{if(p(".sp-relations"))return;const L=p("[data-sp=relations]"),N=document.createElement("form");N.className="sp-relations",N.innerHTML=sc(i,t.relatedBuildingIds)+'<p role="alert"></p><footer>'+Na("cancel-relations","取消")+'<button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存</button></footer>',L.closest("dl").after(N),L.hidden=!0;const H=[...N.querySelectorAll("[name=building]")],be=N.querySelector("[type=submit]"),ne=()=>H.some(ke=>ke.checked!==t.relatedBuildingIds.includes(ke.value)),G=()=>{b||(N.remove(),L.hidden=!1,L.focus({preventScroll:!0}))};N.oninput=()=>{be.disabled=!ne()},N.querySelector("[data-sp=cancel-relations]").onclick=G,N.onkeydown=ke=>{ke.key==="Escape"&&(ke.preventDefault(),ke.stopPropagation(),G())},N.onsubmit=async ke=>{if(ke.preventDefault(),b||!ne())return;const Be=H.filter(Ce=>Ce.checked).map(Ce=>Ce.value);N.inert=!0;try{await j({op:"related-buildings",relatedBuildingIds:Be})}finally{N.inert=!1}},H[0]?.focus()}),r("levels",()=>{if(p(".sp-levels"))return;const L=document.createElement("form");L.className="sp-levels",L.innerHTML='<label>地下楼层<input name="levels" required placeholder="例如 B3、B4"></label><p role="alert"></p><button class="pacom-btn" type="submit">添加</button>',e.append(L),L.querySelector("input").focus(),L.onsubmit=N=>{N.preventDefault();try{j({op:"levels",levels:Xi(L.querySelector("input").value)})}catch(te){L.querySelector("[role=alert]").textContent=gn(te)}}}),!m)return()=>u.abort();const x=Zo(t,y),C=x.draft??x.current,f=p("[data-sp=original]");C&&f&&(f.onclick=()=>wp(e,C,f,u.signal));const v=m.querySelector(".sp-preview img"),k=m.querySelector(".sp-preview-status");if(v&&k){const L=()=>{const N=v.complete&&!v.naturalWidth;v.hidden=N,k.hidden=!N,m.querySelector(".sp-points").hidden=N};v.addEventListener("load",L,{signal:u.signal}),v.addEventListener("error",L,{signal:u.signal}),L()}const g=x.draft,U=m.querySelector("input");r("upload",()=>U.click());const z=m.querySelector("details"),ae=z?.querySelector("summary");if(z&&ae&&(z.addEventListener("keydown",L=>{L.key==="Escape"&&z.open&&(L.preventDefault(),L.stopPropagation(),z.open=!1,ae.focus())}),z.addEventListener("click",L=>{if(!L.target.closest("button"))return;const N=z.contains(document.activeElement);z.open=!1,N&&ae.focus()}),e.addEventListener("pointerdown",L=>{z.contains(L.target)||(z.open=!1)},{signal:u.signal})),U.oncancel=()=>(ae??p("[data-sp=upload]"))?.focus(),U.onchange=async()=>{const L=U.files?.[0];if(!L||b)return;const N=m.querySelector("[role=alert]");try{if(L.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const te=await ll(L),H=new Image;H.src=te,await H.decode(),u.signal.aborted||await j({op:"upload",floorId:y,fileName:L.name,imageUrl:te,widthPx:H.naturalWidth,heightPx:H.naturalHeight})}catch(te){N.textContent=gn(te)}finally{U.value=""}},r("discard",()=>{if(x.current){j({op:"discard",floorId:y});return}if(m.querySelector("[data-confirm-removal]"))return;const L=document.createElement("div");L.setAttribute("data-confirm-removal",""),L.innerHTML='<p>移除后，此空间将没有可查看的图纸。</p><div class="sp-buttons">'+Na("keep","保留图纸")+Na("remove","确认移除")+"</div>",m.append(L);const N=L.querySelector("[data-sp=keep]"),te=()=>{L.remove(),ae?.focus()};N.onclick=te,N.focus(),L.onkeydown=H=>{H.key==="Escape"&&(H.preventDefault(),H.stopPropagation(),te())},L.querySelector("[data-sp=remove]").onclick=()=>void j({op:"discard",floorId:y})}),y&&x.current&&!g&&c){const L=m.querySelector(".sp-preview img");c(y).then(N=>{if(u.signal.aborted)return;const te=m.querySelector(".sp-points"),H=N.flatMap(G=>{const ke=G.planPoint&&Vc(x,G.planPoint.planVersion,G.planPoint);return ke?[{pt:ke,name:G.name}]:[]});function be(){const G=Math.min(L.clientWidth/(L.naturalWidth||1),L.clientHeight/(L.naturalHeight||1)),ke=L.naturalWidth*G,Be=L.naturalHeight*G;te.style.inset="auto",te.style.left=(L.clientWidth-ke)/2+"px",te.style.top=(L.clientHeight-Be)/2+"px",te.style.width=ke+"px",te.style.height=Be+"px"}te.innerHTML=H.map(({pt:G,name:ke})=>'<span class="sp-device" role="img" aria-label="'+o(ke)+'" title="'+o(ke)+'" style="left:'+100*G.x+"%;top:"+100*G.y+'%"></span>').join("");const ne=new ResizeObserver(be);ne.observe(L),L.addEventListener("load",be,{signal:u.signal}),be(),u.signal.addEventListener("abort",()=>ne.disconnect(),{once:!0})}).catch(()=>{u.signal.aborted||(m.querySelector("[role=alert]").textContent="本层设备点位暂不可读取。")})}function re(L){if(e.querySelector(".sp-edit"))return;const N=g;if(!L&&!N)return;const te=document.createElement("form");te.className="sp-edit",e.classList.add("sp-editing"),m.hidden=!0,te.innerHTML="<h3>"+(L?"绘制室外边界":"校准位置")+'</h3><p class="sp-sub">'+(L?"按边界顺序选点，可直接输入测绘坐标。":"先在图纸上选点，再选择项目地图上的对应位置或填入测绘坐标。至少三个控制点和一个独立检查点。")+'</p><div class="sp-panels">'+(L?"":'<figure><figcaption>图纸</figcaption><div class="sp-image"><img alt="校准图纸" src="'+o(N.imageUrl)+'"></div></figure>')+'<figure><figcaption>项目位置</figcaption><div class="sp-image sp-reference"><span>正在读取项目底图…</span></div><small class="sp-credit"></small></figure></div><div class="sp-fields">'+(L?"":'<label>图上 X（%）<input name="x" type="number" min="0" max="100" step="any"></label><label>图上 Y（%）<input name="y" type="number" min="0" max="100" step="any"></label>')+'<label>经度<input name="lng" type="number" step="any"></label><label>纬度<input name="lat" type="number" step="any"></label><label>坐标系<select name="crs"><option>CGCS2000</option><option>WGS84</option></select></label>'+(L?"":'<label>点类型<select name="role"><option value="control">控制点</option><option value="check">检查点</option></select></label>')+Na("add","添加点")+'</div><ol class="sp-pair-list"></ol>'+(L?"":'<label class="sp-tolerance">允许误差（m）<input name="tolerance" type="number" step="any" min="0" placeholder="按项目测量要求填写"></label>')+'<p role="status"></p><p role="alert"></p><footer>'+Na("cancel-edit","取消")+(L?"":Na("verify","检查偏差"))+'<button type="submit" class="pacom-btn pacom-btn--primary">'+(L?"保存边界":"确认校准")+"</button></footer>",e.append(te);const H=se=>te.elements.namedItem(se),be=te.querySelector("[role=alert]"),ne=te.querySelector("[role=status]");let G;const ke=L?(t.boundary??[]).map(se=>({ground:se,image:{x:0,y:0},check:!1})):[];ke[0]&&(H("crs").value=ke[0].ground.crs);const Be=te.querySelector("ol");function Ce(){Be.innerHTML=ke.map((we,D)=>"<li>"+(L?"顶点":we.check?"检查点":"控制点")+" "+(D+1)+"<span>"+we.ground.lng.toFixed(6)+"°, "+we.ground.lat.toFixed(6)+'°</span><button type="button" data-remove="'+D+'" aria-label="移除第 '+(D+1)+' 个点">'+je("x",14)+"</button></li>").join("");for(const we of te.querySelectorAll(".sp-dot"))we.remove();const se=te.querySelector(".sp-panels figure:first-child .sp-image"),me=te.querySelector(".sp-reference"),Ne=(we,D,P)=>{const ie=we.querySelector("img");if(!ie?.naturalWidth)return;const B=Math.min(we.clientWidth/ie.naturalWidth,we.clientHeight/ie.naturalHeight),_e=ie.naturalWidth*B,Ye=ie.naturalHeight*B,S=document.createElement("span");S.className="sp-dot",S.textContent=String(P+1),S.style.left=(we.clientWidth-_e)/2+_e*D.x+"px",S.style.top=(we.clientHeight-Ye)/2+Ye*D.y+"px",we.append(S)};ke.forEach((we,D)=>{!L&&se&&Ne(se,we.image,D),G&&we.ground.crs===G.crs&&Ne(me,Da(G,we.ground),D)})}const _=new AbortController;u.signal.addEventListener("abort",()=>_.abort(),{once:!0});const W=te.querySelector(".sp-reference");s?s.frame({purpose:"directory",center:n.location,province:n.province,city:n.city},_.signal).then(async se=>{const me=new Image;me.alt="项目定位底图",me.src=Js(se),await me.decode(),!_.signal.aborted&&(G=se,W.replaceChildren(me),Qs(te.querySelector(".sp-credit"),se),Ce())}).catch(()=>{_.signal.aborted||(W.textContent="底图暂不可用，请输入测绘坐标。")}):W.textContent="请输入测绘坐标。";const Y=new ResizeObserver(Ce);Y.observe(W),_.signal.addEventListener("abort",()=>Y.disconnect(),{once:!0}),te.addEventListener("click",se=>{const me=se.target,Ne=me.closest(".sp-image"),we=Ne?.querySelector("img");if(Ne&&we?.naturalWidth){const P=Ne.getBoundingClientRect(),ie=Math.min(P.width/we.naturalWidth,P.height/we.naturalHeight),B=we.naturalWidth*ie,_e=we.naturalHeight*ie,Ye={x:(se.clientX-P.left-(P.width-B)/2)/B,y:(se.clientY-P.top-(P.height-_e)/2)/_e};if(Ye.x<0||Ye.x>1||Ye.y<0||Ye.y>1)return;if(Ne===W&&G){const S=zn(G,Ye);H("lng").value=S.lng.toFixed(8),H("lat").value=S.lat.toFixed(8),H("crs").value=S.crs}else L||(H("x").value=(Ye.x*100).toFixed(4),H("y").value=(Ye.y*100).toFixed(4))}const D=me.closest("[data-remove]");D&&(ke.splice(Number(D.dataset.remove),1),Ce(),ne.textContent="")});const J=se=>{if(!H(se).value.trim())throw Error("请补齐本组点位。");return Number(H(se).value)};te.querySelector("[data-sp=add]").onclick=()=>{try{const se={lng:J("lng"),lat:J("lat"),crs:H("crs").value};if(!Zc(se)||ke.some(Ne=>Ne.ground.crs!==se.crs))throw Error("请核对经纬度并使用同一坐标系。");const me=L?{x:0,y:0}:{x:J("x")/100,y:J("y")/100};if(me.x<0||me.x>1||me.y<0||me.y>1)throw Error("图上坐标应在 0 至 100% 之间。");ke.push({ground:se,image:me,check:!L&&H("role").value==="check"});for(const Ne of L?["lng","lat"]:["x","y","lng","lat"])H(Ne).value="";!L&&ke.filter(Ne=>!Ne.check).length>=3&&(H("role").value="check"),Ce(),be.textContent="",ne.textContent=""}catch(se){be.textContent=gn(se)}};const Ae=()=>{const se=te.querySelector(".sp-image img");return{widthPx:N.widthPx||se?.naturalWidth||0,heightPx:N.heightPx||se?.naturalHeight||0}},De=()=>{const{widthPx:se,heightPx:me}=Ae(),Ne=Gc(se,me,ke,J("tolerance"));ne.textContent="最大偏差 "+Ne.maxErrorM.toFixed(2)+" m，符合本次允许误差。",be.textContent=""},Qe=te.querySelector("[data-sp=verify]");Qe&&(Qe.onclick=()=>{try{De()}catch(se){ne.textContent="",be.textContent=gn(se)}}),te.onsubmit=se=>{se.preventDefault();try{L||De(),j(L?{op:"boundary",vertices:ke.map(me=>me.ground)}:{op:"calibrate",floorId:y,planVersion:N.planVersion,...Ae(),pairs:ke,toleranceM:J("tolerance")})}catch(me){be.textContent=gn(me)}},te.querySelector("[data-sp=cancel-edit]").onclick=()=>{_.abort(),te.remove(),m.hidden=!1,e.classList.remove("sp-editing"),(L?p("[data-sp=boundary]"):ae)?.focus()},Ce(),te.querySelector("input")?.focus()}return r("calibrate",()=>re(!1)),r("boundary",()=>re(!0)),()=>u.abort()}function lc(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(p=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),p&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const p=s.getBoundingClientRect(),{width:r,height:m}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-r-8,p.right-r))+"px",n.style.top=Math.max(8,Math.min(innerHeight-m-8,p.bottom+m+14<innerHeight?p.bottom+6:p.top-m-6))+"px"}function c(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function u(p,r){l();const m=document.getElementById(p.getAttribute("aria-controls")??"");if(!m||!e.contains(m))return;n=m,s=p,p.setAttribute("aria-expanded","true"),n.showPopover(),i();const b=c();(r==="first"?b[0]:r==="last"?b.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",p=>{const r=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");r?r===s?l(!0):u(r,p.detail===0?"first":void 0):p.target.closest("[role=menuitem]")&&l()},a);const y=p=>{const r=p.target;n&&!n.contains(r)&&!s?.contains(r)&&l()};return document.addEventListener("pointerdown",y,{...a,capture:!0}),document.addEventListener("focusin",y,a),e.addEventListener("keydown",p=>{const r=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");if(r&&(p.key==="ArrowDown"||p.key==="ArrowUp")){p.preventDefault(),p.stopPropagation(),u(r,p.key==="ArrowUp"?"last":"first");return}if(!n)return;if(p.key==="Escape"){p.preventDefault(),p.stopPropagation(),l(!0);return}if(p.key==="Tab"){l(!0);return}const m=c(),b=m.indexOf(document.activeElement),j={ArrowDown:(b+1)%m.length,ArrowUp:b<=0?m.length-1:b-1,Home:0,End:m.length-1}[p.key];j!==void 0&&(p.preventDefault(),p.stopPropagation(),m[j]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}function xp(e,t,a,n){const s=e.filter(p=>"building"in p),l=n?"可见楼宇":"楼宇";if(!a){const p=s.map(r=>'<article class="pd-card" aria-label="'+o(r.building.name)+'">'+pl(r,"card")+"</article>").join("");return'<div class="space-directory">'+(p?'<section class="space-buildings" aria-label="'+l+'"><h3 class="catalog-section">'+l+'</h3><div class="space-card-grid">'+p+"</div></section>":"")+ec(t,"共用区域")+"</div>"}const i=s.map(p=>{const r=p.building;return'<tr><td><span class="space-list-name">'+(Vs(p,!0)+"<span>"+dl(p,"pd-row-name")+(r.usage?"<small>"+o(r.usage)+"</small>":"")+"</span>")+"</span></td><td>楼宇</td><td>"+o(p.floors)+"</td><td>"+Us(p,"list")+"</td></tr>"}),u=[...t].sort((p,r)=>+(p.kind!=="outdoor")-+(r.kind!=="outdoor")).map(p=>{const r=p.kind==="outdoor",m=' data-show-space="'+o(p.id)+'"',b='<span class="space-list-symbol">'+je(r?"map":"layers",16)+'</span><span><button type="button" class="pd-row-name"'+m+(r?" data-open-drawing":"")+">"+o(p.name)+"</button>"+(p.usage?"<small>"+o(p.usage)+"</small>":"")+"</span>",j=r?"地表":Qr(p)||(n?"暂无可见楼层":"暂无楼层");return'<tr><td><span class="space-list-name">'+b+"</span></td><td>"+Ho[p.kind]+'</td><td><span class="pd-space-links">'+j+'</span></td><td><button type="button" class="space-details-button"'+m+' aria-label="查看'+o(p.name)+'资料">'+je("chevron-right",16)+"</button></td></tr>"}),y=(p,r)=>r.length?'<tbody aria-label="'+p+'"><tr class="space-table-group"><th scope="rowgroup" colspan="4">'+p+"</th></tr>"+r.join("")+"</tbody>":"";return'<div class="pd-tablebox"><table class="pd-table space-list" aria-label="项目空间列表"><colgroup><col><col><col><col></colgroup><thead><tr><th scope="col">名称</th><th scope="col">类型</th><th scope="col">'+(n?"可见楼层":"楼层")+'</th><th scope="col" aria-label="操作"></th></tr></thead>'+y(l,i)+y("共用区域",u)+"</table></div>"}const Ji=38*Math.PI/180,Mi=(e,t,a)=>Math.min(Math.max(e,t),a);function Qi(e,t,a){return{x:t,y:e.tilted?a/Math.cos(Ji):a}}function Uo(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(Ji)-n*t.scale*Math.sin(Ji):l;return{x:e.width/2+s,y:e.height/2+i}}function vo(e,t){const a=Qi(e,e.width/2,-e.height/2),n=Qi(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=Mi(t.scale,l,Math.max(l*6,3));return{scale:i,x:Mi(t.x,s/i,e.imageWidth-s/i),y:Mi(t.y,-a.y/i,e.imageHeight-n.y/i)}}function kp(e,t,a=0){if(!t.length)return vo(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(j=>j.x),s=t.map(j=>j.y),l=Math.min(...n),i=Math.max(...n),c=Math.min(...s),u=Math.max(...s),y=Math.min(.65*e.width,Math.max(1,e.width-a-24)),p=Math.min(y/Math.max(1,i-l),.53*e.height/Math.max(1,u-c),2),r=vo(e,{x:(l+i)/2,y:(c+u)/2,scale:p}),b=e.width/2+(i-r.x)*r.scale-(e.width-a);return b<=0?r:vo(e,{...r,x:r.x+b/r.scale})}function Ip(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(c=>[c,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const c=i.footprint;if(!c.length||!c.every(v=>v&&wa(e,{lng:v.lng,lat:v.lat,crs:v.crs??e.crs})))continue;const u=c.map(v=>Da(e,{...v,crs:e.crs})),y=u[u.length-1];y.x===u[0].x&&y.y===u[0].y&&u.pop();let p=1/0,r=-1/0,m=1/0,b=-1/0;for(const v of u)p=Math.min(p,v.x),r=Math.max(r,v.x),m=Math.min(m,v.y),b=Math.max(b,v.y);if(!(r>p&&b>m)||!Kc(u.map(v=>({x:(v.x-p)/(r-p),y:(v.y-m)/(b-m)}))))continue;const j=c.reduce((v,k)=>v+k.lat,0)/c.length,x=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(j*Math.PI/180);if(!(x>0))continue;const C=u.map(v=>({x:v.x*t,y:v.y*a})),f=i.heightMeters*t/x;Number.isFinite(f)&&l.push({base:C,height:f,depth:b*a})}return l.sort((i,c)=>i.depth-c.depth)}function jp(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,c){const u=document.createElementNS("http://www.w3.org/2000/svg","polygon");u.setAttribute("class",c),u.setAttribute("points",i.map(y=>y.x+","+y.y).join(" ")),s.append(u)}for(const i of t){const c=i.base.map(p=>Uo(a,n,p)),u=i.base.map(p=>Uo(a,n,p,i.height)),y=i.base.map((p,r)=>{const m=(r+1)%i.base.length;return{depth:p.y+i.base[m].y,points:[c[r],c[m],u[m],u[r]]}});for(const p of y.sort((r,m)=>r.depth-m.depth))l(p.points,"wall");l(u,"roof")}e.replaceChildren(s)}const Ep=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}];function Lp(e,t,a,n,s){const l=e.querySelector(".map-plan-layer"),i=t.flatMap(v=>v.floors.map(k=>({id:k.id,name:k.name,space:v}))),c=[];for(const v of t){const k=v.kind==="outdoor"?[void 0]:v.floors.map(g=>g.id);for(const g of k){const U=Zo(v,g).current;U?.calibration&&c.push({space:v,floor:g,drawing:U})}}c.some(v=>v.floor===a.plane)||delete a.plane;const u=v=>Ep.map(k=>Yc(Xc(v.drawing),k)),y=c.flatMap(u),p=e.querySelector(".sp-map-plane"),r=t.flatMap(v=>(v.kind==="outdoor"?[{id:"",name:v.name}]:v.floors.map(g=>({id:g.id,name:v.name+" · "+g.name}))).map(g=>({...g,space:v,sheets:Zo(v,g.id||void 0)})).filter(g=>g.sheets.current||g.sheets.draft)).sort((v,k)=>+(v.space.kind!=="outdoor")-+(k.space.kind!=="outdoor")),m=document.createElement("button"),b=document.createElement("div");m.type="button",m.className="map-drawing-trigger",m.setAttribute("aria-expanded","false"),b.id="map-drawing-choices",b.className="map-drawing-menu",b.hidden=!0,m.setAttribute("aria-controls",b.id),p.append(m,b);const j=()=>{b.hidden=!0,m.setAttribute("aria-expanded","false")};m.onclick=()=>{b.hidden=!b.hidden,m.setAttribute("aria-expanded",String(!b.hidden))},p.addEventListener("keydown",v=>{v.key==="Escape"&&!b.hidden&&(v.preventDefault(),v.stopPropagation(),j(),m.focus())},{signal:s}),e.ownerDocument.addEventListener("pointerdown",v=>{p.contains(v.target)||j()},{signal:s}),p.addEventListener("focusout",v=>{p.contains(v.relatedTarget)||j()},{signal:s}),b.onclick=v=>{const k=v.target.closest("button");k&&(j(),m.focus({preventScroll:!0}),k.hasAttribute("data-map-plane")&&(a.plane=k.dataset.mapPlane||void 0,n()))};let x="";function C(v){const k=v?c.filter(N=>u(N).every(te=>v(te))):[],g=i.filter(N=>k.some(te=>te.floor===N.id));v&&a.plane&&!g.some(N=>N.id===a.plane)&&delete a.plane;const U=g.find(N=>N.id===a.plane),z=g.length?"<h4>地图图层</h4>"+[{id:"",name:"地表"},...g.map(N=>({id:N.id,name:g.some(te=>te.id!==N.id&&te.name===N.name)?N.space.name+" · "+N.name:N.name}))].map(N=>'<button type="button" data-map-plane="'+o(N.id)+'" aria-pressed="'+(N.id===(a.plane??""))+'">'+o(N.name)+"</button>").join(""):"",ae=r.filter(N=>N.sheets.draft||!k.some(te=>te.space.id===N.space.id&&(te.floor??"")===N.id)),re=ae.length?"<h4>独立图纸</h4>"+ae.map(N=>'<button type="button" data-open-drawing data-show-space="'+o(N.space.id)+'" data-space-floor="'+o(N.id)+'">'+je("file-text",14)+o(N.name)+"</button>").join(""):"",L=z+re;p.hidden=!L,x!==L&&(x=L,b.innerHTML=L,m.innerHTML=je(g.length?"layers":"file-text",16)+o(U?.name??(g.length?"地表":"图纸"))+je("chevron-down",12))}C();function f(v){C(v),e.toggleAttribute("data-underground",!!a.plane);const k=new Map([...l.querySelectorAll(":scope > g")].map(U=>[U.dataset.space,U])),g="http://www.w3.org/2000/svg";for(const U of c.filter(z=>z.floor===a.plane)){const z=U.floor??U.space.id,ae=u(U).map(v);if(!ae.every(ne=>!!ne))continue;const[re,L,N]=ae;let te=k.get(z);if(!te){te=document.createElementNS(g,"g"),te.dataset.space=z;const ne=document.createElementNS(g,"image");if(ne.dataset.space=z,ne.setAttribute("width","1"),ne.setAttribute("height","1"),ne.setAttribute("preserveAspectRatio","none"),ne.setAttribute("aria-label",U.drawing.fileName),ne.setAttribute("href",U.drawing.imageUrl),te.append(ne),l.append(te),!U.floor&&U.space.boundary?.length){const G=document.createElementNS(g,"clipPath");G.id="clip-"+crypto.randomUUID(),G.append(document.createElementNS(g,"polygon")),te.prepend(G),te.setAttribute("clip-path","url(#"+G.id+")")}}const H=te.querySelector("image"),be=te.querySelector("polygon");if(be){const ne=U.space.boundary.map(v);be.setAttribute("points",ne.every(G=>!!G)?ne.map(G=>G.x+","+G.y).join(" "):"")}k.delete(z),H.setAttribute("transform","matrix("+[L.x-re.x,L.y-re.y,N.x-re.x,N.y-re.y,re.x,re.y].join(" ")+")"),H.setAttribute("opacity",U.floor?"0.94":"0.68")}for(const U of k.values())U.remove()}return{reference:y,paint:f,fitPoints(v){return y.flatMap(k=>{const g=rn(v,k);return g?[Da(v,g)]:[]})}}}function Cp(e){const t=e[0];if(!t)return;const a=e.filter(r=>r.crs===t.crs),n=a.map(r=>r.lng),s=a.map(r=>r.lat),l=(Math.max(...n)+Math.min(...n))/2,i=(Math.max(...s)+Math.min(...s))/2,c=Math.cos(i*Math.PI/180),u=Math.max(25e-5,(Math.max(...n)-Math.min(...n))*c/2,(Math.max(...s)-Math.min(...s))/2)*1.5,y=document.createElement("canvas");y.width=y.height=1024;const p=y.getContext("2d");p.fillStyle="#fafafa",p.fillRect(0,0,1024,1024),p.strokeStyle="#d9ddde";for(let r=0;r<=1024;r+=64)p.beginPath(),p.moveTo(r,0),p.lineTo(r,1024),p.moveTo(0,r),p.lineTo(1024,r),p.stroke();return{crs:t.crs,projection:"web-mercator",bounds:{west:l-u/c,east:l+u/c,north:i+u,south:i-u},imageUrl:y.toDataURL(),attribution:"项目坐标网",attributionUrl:""}}function qp(e,t,a,n,s,l,i=[]){const c=t.length?Jo(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",u=i.filter(S=>S.boundary&&S.boundary.length>=3&&S.boundary.every(Q=>Nn(Q)&&Va(Q.crs))),y=t.filter(S=>{const Q=Jt(S);return Q.location?.confirmed&&Nn(Q.location)&&Va(Q.location.crs)}),p=(S,Q,oe)=>`<button type="button" data-map-tool="${S}" aria-label="${Q}">${oe}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${c}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <svg class="map-plan-layer" aria-label="已校准空间图纸"></svg><div class="map-gesture" tabindex="0" role="group" aria-label="${c}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="共用区域边界"></svg><div class="map-markers"></div><div class="sp-map-plane"></div>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${p("layer","切换底图",je("map"))}</div>
        <div role="group" aria-label="地图视角">${p("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${p("fit","显示全部"+c,je("scan"))}${p("in","放大",je("plus"))}${p("out","缩小",je("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const r=e.querySelector("figure"),m=r.querySelector(".map-ground"),b=r.querySelector(".map-buildings"),j=r.querySelector(".map-gesture"),x=r.querySelector(".map-spaces"),C=u.map(S=>{const Q=document.createElementNS("http://www.w3.org/2000/svg","polygon");return Q.setAttribute("role","button"),Q.setAttribute("aria-label",S.name),Q.dataset.showSpace=S.id,Q.style.display="none",Q.addEventListener("keydown",oe=>{(oe.key==="Enter"||oe.key===" ")&&(oe.preventDefault(),Q.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),x.append(Q),{space:S,shape:Q,points:[]}}),f=r.querySelector(".map-markers"),v=r.querySelector(".catalog-map-tools"),k=r.querySelector("[role=status]"),g=r.querySelector("[data-map-retry]"),U=r.querySelector("figcaption"),z=new AbortController,ae={signal:z.signal};let re,L,N,te,H=!0,be=[],ne=n.layer??"street",G=[],ke,Be,Ce=0,_=l;const W=Lp(r,i,n,()=>{De(),s(),D(),Ne()},z.signal),Y=[...u.flatMap(S=>S.boundary),...W.reference],J=S=>r.querySelector(`[data-map-tool="${S}"]`);function Ae(){return{width:r.clientWidth,height:r.clientHeight,imageWidth:L?.naturalWidth??1,imageHeight:L?.naturalHeight??1,tilted:!n.plane&&!!n.view3d&&be.length>0}}function De(S=!1){clearTimeout(Ce);const Q=Be;ke?.remove(),ke=void 0,Be=void 0,Q?.setAttribute("aria-expanded","false"),S&&Q?.isConnected&&Q.focus({preventScroll:!0})}function Qe(){if(!ke||!Be)return;const S=r.getBoundingClientRect(),Q=Be.getBoundingClientRect(),oe=Math.min(S.width-ke.offsetWidth-8,Math.max(8,Q.left-S.left+Q.width/2-ke.offsetWidth/2)),ge=Q.top-S.top-ke.offsetHeight-5;ke.style.left=Math.max(8,oe)+"px",ke.style.top=Math.max(8,Math.min(S.height-ke.offsetHeight-26,ge>=8?ge:Q.bottom-S.top+5))+"px"}function se(S,Q,oe=!1){Be!==S&&De(),clearTimeout(Ce),Be=S,S.setAttribute("aria-expanded","true"),ke||(ke=document.createElement("aside"),ke.className="catalog-popup",ke.setAttribute("aria-label",c+"摘要"),r.append(ke),ke.onpointerenter=()=>clearTimeout(Ce),ke.onpointerleave=ge=>{ge.pointerType==="mouse"&&me()}),ke.innerHTML=(Q.length===1?pl(Q[0],"map"):"<h4>同一位置的"+c+"</h4>"+Q.map(Jt).map(ge=>`<button type="button" data-map-choice="${o(ge.id)}">${o(ge.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${c}摘要">${je("x",14)}</button>`,ke.querySelector(".map-close").onclick=()=>De(!0);for(const ge of ke.querySelectorAll("[data-map-choice]"))ge.onclick=()=>{const de=Q.find(ye=>Jt(ye).id===ge.dataset.mapChoice);de&&se(S,[de],!0)};Qe(),oe&&ke.querySelector("button")?.focus({preventScroll:!0})}function me(){clearTimeout(Ce),Ce=window.setTimeout(()=>{!ke?.matches(":hover,:focus-within")&&!Be?.matches(":hover,:focus-visible")&&!ke?.querySelector(":popover-open")&&De()},220)}function Ne(){if(!L||!N)return;const S=Ae();if(!S.width||!S.height)return;const Q=r.getBoundingClientRect();if(H||!te){const de=G.find(O=>!O.pin.hidden)?.pin.offsetWidth||44,ye=Q.right-v.getBoundingClientRect().left+de/2+4;te=kp(S,[...G.map(O=>O.point),...C.flatMap(O=>O.points),...W.fitPoints(N).map(O=>({x:O.x*S.imageWidth,y:O.y*S.imageHeight}))],ye)}else te=vo(S,te);const oe=te;jp(b,be,S,oe),W.paint(de=>{const ye=rn(N,de);if(!ye)return;const O=Da(N,ye);return Uo(S,oe,{x:O.x*S.imageWidth,y:O.y*S.imageHeight})});for(const{shape:de,points:ye}of C)ye.length&&de.setAttribute("points",ye.map(O=>{const A=Uo(S,oe,O);return A.x+","+A.y}).join(" "));m.style.transform=S.tilted?"rotateX(38deg)":"none",L.style.width=S.imageWidth*oe.scale+"px",L.style.height=S.imageHeight*oe.scale+"px",L.style.left=S.width/2-oe.x*oe.scale+"px",L.style.top=S.height/2-oe.y*oe.scale+"px";const ge=[...r.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(de=>!de.hasAttribute("hidden")).map(de=>de.getBoundingClientRect());for(const de of G){const{x:ye,y:O}=Uo(S,oe,de.point),A=de.pin;A.style.left=ye+"px",A.style.top=O+"px",A.hidden=ye<0||O<0||ye>S.width||O>S.height,A.hidden||ge.push(A.getBoundingClientRect())}for(const{pin:de}of G){const ye=de.querySelector(".map-marker-name");if(ye.hidden=de.hidden,ye.hidden)continue;let O=!1;for(const A of["right","left","above","below"]){ye.dataset.side=A;const ve=ye.getBoundingClientRect();if(ve.left>=Q.left+3&&ve.right<=Q.right-3&&ve.top>=Q.top+3&&ve.bottom<=Q.bottom-3&&!ge.some(F=>ve.left<F.right&&ve.right>F.left&&ve.top<F.bottom&&ve.bottom>F.top)){ge.push(ve),O=!0;break}}ye.hidden=!O}Be?.hidden?De():Qe(),J("in").disabled=vo(S,{...oe,scale:oe.scale*1.4}).scale-oe.scale<1e-5,J("out").disabled=oe.scale-vo(S,{...oe,scale:oe.scale/1.4}).scale<1e-5}function we(){if(G=[],f.replaceChildren(),!N||!L)return;for(const Q of C){const oe=Q.space.boundary.map(ge=>rn(N,ge));Q.points=oe.every(ge=>ge&&wa(N,ge))?oe.map(ge=>{const de=Da(N,ge);return{x:de.x*L.naturalWidth,y:de.y*L.naturalHeight}}):[],Q.shape.style.display=Q.points.length?"":"none",Q.shape.setAttribute("tabindex",Q.points.length?"0":"-1")}const S=new Map;for(const Q of y){const oe=rn(N,Jt(Q).location);if(!oe||!wa(N,oe))continue;const ge=oe.lng+","+oe.lat,de=S.get(ge);de?de.items.push(Q):S.set(ge,{items:[Q],point:Da(N,oe)})}for(const{items:Q,point:oe}of S.values()){const ge=Jt(Q[0]),de=document.createElement("button");de.type="button",de.className="map-marker",de.dataset.pin=ge.id,de.setAttribute("aria-expanded","false"),de.setAttribute("aria-label","查看"+Q.map(ye=>Jt(ye).name).join("、")+"的"+c+"摘要"),de.innerHTML=je("map-pin",20)+`<span class="map-marker-name">${o(Q.length===1?ge.name:Q.length+" 个"+c)}</span>`,de.onpointerenter=ye=>{ye.pointerType==="mouse"&&de!==Be&&!ke?.matches(":focus-within")&&se(de,Q)},de.onpointerleave=ye=>{ye.pointerType==="mouse"&&me()},de.onclick=ye=>se(de,Q,ye.detail===0),G.push({items:Q,pin:de,point:{x:oe.x*L.naturalWidth,y:oe.y*L.naturalHeight}}),f.append(de)}}function D(){const S=J("layer"),Q=N?N.layer??"street":ne,oe=Q==="satellite",ge=oe?"卫星影像":"标准地图",de=oe?"标准地图":"卫星影像",ye=N?`当前${ge}，切换到${de}`:`${ge}${re?"加载中":"未加载"}，切换到${de}`;S.dataset.layer!==Q&&(S.innerHTML=je(oe?"satellite":"map"),S.dataset.layer=Q),S.setAttribute("aria-label",ye),S.setAttribute("aria-disabled",String(!!re||!a||!y.length&&!u.length&&!W.reference.length));const O=J("camera"),A=!n.plane&&!!n.view3d&&be.length>0;O.textContent=A?"3D":"2D",O.setAttribute("aria-label",A?"当前 3D，切换到 2D":be.length?"当前 2D，切换到 3D":"地图视角 2D"),O.setAttribute("aria-disabled",String(!!n.plane||!be.length)),O.disabled=!L}async function P(S=ne){re?.abort();const Q=re=new AbortController;ne=S;const oe=y.find(ge=>Jt(ge).id===n.selectedId)??y[0];if(De(),g.hidden=!0,L||(J("in").disabled=J("out").disabled=J("fit").disabled=!0),D(),!a&&!Y.length||!oe&&!Y.length){re=void 0,D(),k.textContent=y.length||u.length?"地图服务暂不可用，可在卡片或列表中查看。":"当前"+c+"没有已确认的可用位置。";return}k.textContent="正在读取地图…";try{const ge=oe?Jt(oe).location:u[0]?.boundary?.[0]??W.reference[0],de=[...y.map(Z=>Jt(Z).location),...Y],ye=de.filter(Z=>Z.crs===ge.crs),O=ye.map(Z=>Z.lng),A=ye.map(Z=>Z.lat),ve={west:Math.min(...O),east:Math.max(...O),south:Math.min(...A),north:Math.max(...A)};let F,le=!1;try{if(!a)throw Error("缺少底图服务");F=await a.frame({province:oe?.project.province,city:oe?.project.city,center:ge,bounds:ve,referencePoints:de,purpose:"directory",layer:S},Q.signal)}catch(Z){if(Q.signal.aborted||L||S==="satellite")throw Z;const fe=Cp(Y);if(!fe)throw Z;F=fe,le=!0}if(Q.signal.aborted)return;if((F.layer??"street")!==S)throw Error("服务返回的图层与所选图层不符。");const Fe=new Image;if(Fe.alt=S==="satellite"?"项目卫星影像":"项目标准地图",Fe.draggable=!1,Fe.src=le?F.imageUrl:Js(F),le&&(Fe.alt="项目坐标网"),await Fe.decode(),Q.signal.aborted)return;const mt=N,nt=L,dt=te,I=Ip(F,Fe.naturalWidth,Fe.naturalHeight,t);if(L=Fe,N=F,be=I,m.replaceChildren(Fe),le?(U.hidden=!1,U.textContent="项目坐标网 · 地理底图未加载"):Qs(U,F),n.view3d&&!be.length&&(n.view3d=!1),n.layer=S,s(),De(),G=[],f.replaceChildren(),!H&&mt&&nt&&dt&&mt.crs===F.crs){const Z=Da(F,zn(mt,{x:dt.x/nt.naturalWidth,y:dt.y/nt.naturalHeight}));te={x:Z.x*Fe.naturalWidth,y:Z.y*Fe.naturalHeight,scale:dt.scale*nt.naturalWidth/Fe.naturalWidth*(F.bounds.east-F.bounds.west)/(mt.bounds.east-mt.bounds.west)}}else H=!0;we(),D(),Ne(),J("fit").disabled=!1;const T=G.reduce((Z,fe)=>Z+fe.items.length,0),V=T===t.length?"显示全部"+c:"复位当前地图";if(J("fit").setAttribute("aria-label",V),k.textContent=T===t.length?"":`此图显示 ${T} / ${t.length} 个${c}。其余${c}可在卡片或列表中查看。`,_){const{selector:Z,markerId:fe}=_,Me=r.querySelector(Z),Re=Me?.getClientRects().length?Me:G.find(Ve=>Ve.items.some(gt=>Jt(gt).id===fe))?.pin;Re?.getClientRects().length&&Re.focus({preventScroll:!0}),_=void 0}}catch{if(Q.signal.aborted)return;const ge=S==="satellite"?"卫星影像":"标准地图";k.textContent=ge+"暂不可用。"+(L?"已保留当前底图。":"可重试或切换底图。"),g.hidden=!1}finally{re===Q&&!Q.signal.aborted&&(re=void 0,D())}}function ie(S){te&&(te.scale*=S,H=!1,Ne())}r.addEventListener("click",S=>{const Q=S.target.closest("[data-map-tool]")?.dataset.mapTool;if(Q==="layer"&&!re&&a&&(y.length||u.length||W.reference.length)){const oe=N?N.layer??"street":ne;P(oe==="street"?"satellite":"street")}Q==="camera"&&L&&be.length&&!n.plane&&(n.view3d=!n.view3d,s(),D(),Ne()),(Q==="in"||Q==="out")&&ie(Q==="in"?1.35:1/1.35),Q==="fit"&&(H=!0,Ne())},ae),g.onclick=()=>void P();for(const S of r.querySelectorAll("[data-map-tool]"))S.onpointerenter=S.onfocus=()=>{delete S.dataset.tipDismissed};r.addEventListener("keydown",S=>{if(S.key==="Escape"){const Q=r.querySelector("[data-map-tool]:hover"),oe=r.querySelector("[data-map-tool]:focus-visible");Q&&(Q.dataset.tipDismissed=""),oe&&(oe.dataset.tipDismissed="")}S.key==="Escape"&&ke&&(S.stopPropagation(),S.preventDefault(),De(!0))},ae),j.onkeydown=S=>{if(!te)return;if(S.key==="+"||S.key==="="||S.key==="-"){S.preventDefault(),ie(S.key==="-"?1/1.35:1.35);return}const Q=70/te.scale,oe={ArrowUp:[0,-Q],ArrowDown:[0,Q],ArrowLeft:[-Q,0],ArrowRight:[Q,0]}[S.key];oe&&(S.preventDefault(),te.x+=oe[0],te.y+=oe[1],H=!1,Ne())};let B;const _e=S=>{const Q=j.getBoundingClientRect();return Qi(Ae(),S.clientX-Q.left-Q.width/2,S.clientY-Q.top-Q.height/2)};j.onpointerdown=S=>{S.button!==0||!te||(De(),B={id:S.pointerId,at:_e(S),camera:{...te}},j.setPointerCapture(S.pointerId))},j.onpointermove=S=>{if(!B||S.pointerId!==B.id)return;const Q=_e(S),oe=B.camera;H=!1,te={...oe,x:oe.x+(B.at.x-Q.x)/oe.scale,y:oe.y+(B.at.y-Q.y)/oe.scale},Ne()},j.onlostpointercapture=()=>{B=void 0};const Ye=new ResizeObserver(Ne);return Ye.observe(r),P(),()=>{re?.abort(),z.abort(),Ye.disconnect(),De()}}function Ap(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),c=[...i.querySelectorAll("[data-directory-mode]")],u=new AbortController,y={signal:u.signal},p=lc(t),r=window.matchMedia("(max-width: 640px)");function m(){const C=t.querySelector(".space-directory"),f=C?.querySelector(r.matches?".pd-spaces":".space-buildings");if(!C||!f||C.firstElementChild===f)return;const v=document.activeElement;C.prepend(f),v instanceof HTMLElement&&f.contains(v)&&v.focus({preventScroll:!0})}r.addEventListener("change",m,y);let b;const j=new Map(a.map(C=>[Jt(C).id,C]));function x(){b?.(),b=void 0,p.close();const C=c.find(v=>v.dataset.directoryMode===n.mode)??c[0],f=ol(i.parentElement);for(const v of c)v.setAttribute("aria-selected",String(v===C)),v.tabIndex=v===C?0:-1;if(ho(i.parentElement,f),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",C.id),!a.length&&l.empty&&!l.spaces?.length)t.innerHTML=l.empty;else if(n.mode==="map")b=qp(t,a,s,n,l.remember,l.focusTarget,l.spaces),l.focusTarget=void 0;else if(l.spaces!==void 0)t.innerHTML=xp(a,l.spaces,n.mode==="list",!!l.partial),m();else if(n.mode==="list"){const[v,k]=n.sort.split("-");t.innerHTML=ep(a,v==="count"?"count":"name",k!=="desc")}else t.innerHTML=tp(a)}for(const C of c){const f=()=>{delete C.dataset.tipDismissed,C.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};C.addEventListener("pointerenter",f,y),C.addEventListener("focus",f,y),C.addEventListener("click",()=>{const v=C.dataset.directoryMode;n.mode!==v&&(n.mode=v,l.remember(),x())},y)}return i.ownerDocument.addEventListener("keydown",C=>{if(C.key==="Escape")for(const f of c)f.matches(":hover,:focus-visible")&&(f.dataset.tipDismissed="")},y),t.addEventListener("click",C=>{const f=C.target.closest("button");if(!f)return;const v=f.dataset.sort;if(v){const g=n.sort===v+"-asc"||v==="name"&&n.sort==="default";n.sort=v+(g?"-desc":"-asc"),l.remember(),x(),t.querySelector('[data-sort="'+v+'"]')?.focus({preventScroll:!0});return}const k=f.dataset.openProject??f.dataset.drillBuilding??f.dataset.catalogImage??f.dataset.viewCatalogProject??f.dataset.viewCatalogBuilding??f.dataset.editCatalogProject??f.dataset.editCatalogBuilding;if(!(!k||!j.has(k)))if(n.selectedId=k,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),f.hasAttribute("data-edit-catalog-project")||f.hasAttribute("data-edit-catalog-building")){if(!j.get(k).editable)return;const g=CSS.escape(k),U=n.mode==="map"?`[data-pin="${g}"]`:`#catalog-panel [data-project-more="${g}"]`;l.edit(k,U)}else if(f.hasAttribute("data-view-catalog-project")||f.hasAttribute("data-view-catalog-building")){const g=CSS.escape(k),U=n.mode==="map"?'[data-pin="'+g+'"]':'#catalog-panel [data-project-more="'+g+'"]';l.inspect(k,U)}else l.open(k)},y),t.addEventListener("error",C=>{if(!(C.target instanceof HTMLImageElement))return;const f=C.target.closest(".pd-cover,.pd-thumb"),v=f?.querySelector("template");f&&v&&(f.classList.add("is-placeholder"),f.replaceChildren(v.content.cloneNode(!0)))},{...y,capture:!0}),x(),()=>{u.abort(),p.dispose(),b?.()}}function rc(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",c=a?"更换图片":"选择图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop reg-project-image${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${je("upload",16)}<span data-upload-caption>${c}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${c}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>移除图片</button></div></div>`}function cc(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const u=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(u)},s.onclick=u=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!u.target.closest("label,button,input")&&n.click()};let i=0;const c=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=u=>{!u.dataTransfer?.types.includes("Files")||t()||(u.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=u=>{u.dataTransfer?.types.includes("Files")&&(u.preventDefault(),u.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&c()},s.ondrop=u=>{u.preventDefault(),c(),t()||a(u.dataTransfer?.files[0])}}function dc(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const pc=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,hn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',yn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Mp='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',nn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',uo='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Wo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',_p='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Fp='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Gl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Kl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Yl='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Yo=je("x",16),uc=je("check",14),Dp="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",mc=Dp.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Xl(e){return mc.find(([t])=>t===e)?.[1]??[]}const Pp=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Oa(e){return Array.from(String(e??"")).length}function Tt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function mo(e){const t=Tt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(c=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(c));return l&&i}function ei(e){const t=Tt(e);if(!t)return"";if(t.includes("@"))return mo(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=Pp.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function on(e){const t=Tt(e);if(!t)return"请输入有效的手机号码";const a=ei(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Ds(e){const t=Tt(e);if(!t)return"请输入电子邮箱或手机号码";const a=ei(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function vn(e){const t=Tt(e);if(!t)return"";if(t.includes("@"))return mo(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:ei(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Jl(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Ql(e){const t=Tt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const el=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Tp="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function tl(e){if(!e)return"请设置密码";const t=Oa(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>Tp.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function fc(){return"https://docs.pacom.cn".trim()}function er(){const e=fc(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function gc(){const e=fc();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function vc(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Yo}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${_p}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${Wo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${Fp}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function po(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${Mp}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function bc(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,c=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const u=p=>{s.style.height=`${Math.max(c,Math.round(i+p.clientY-l))}px`},y=()=>{t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",y),t.removeEventListener("pointercancel",y)};t.addEventListener("pointermove",u),t.addEventListener("pointerup",y),t.addEventListener("pointercancel",y)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function hc(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function yc(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${uc}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${Wo}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function $c(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(u=>!u.closest("[hidden]")&&u.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],c=document.activeElement;n.shiftKey?(!c||c===l||!e.contains(c))&&(n.preventDefault(),i.focus()):(!c||c===i||!e.contains(c))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function Bp(e){const t=e.manual??Fo(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,c)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(c)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary><span data-position-text></span><span>坐标详情 ${je("chevron-down",14)}</span></summary>
    <div class="reg-region">
      ${n("经度","pLng",180,t.lng)}
      ${n("纬度","pLat",90,t.lat)}
    </div>
    <div class="reg-coordinate-source">
      <span data-crs-record>坐标系 <span data-crs-name></span> <button type="button" class="reg-text-action" data-change-crs aria-label="更改坐标系">更改</button></span>
      <label data-crs-field>坐标系 <select name="pCrs" class="pacom-select"><option value="">选择坐标系</option>
        ${a.map(s=>`<option value="${s}" ${t.crs===s?"selected":""}>${yo(s)}</option>`).join("")}</select></label>
      <button type="button" class="reg-text-action" data-map-address-only>移除地图位置</button>
    </div>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function Rp(e,t,a){const n=e.querySelector("[data-manual-position]"),s=k=>n.querySelector(`[name="${k}"]`),l=s("pLng"),i=s("pLat"),c=s("pConfirmLocation"),u=n.querySelector("[name=pCrs]"),y=n.querySelector("[data-manual-confirm]"),p=n.querySelector("[data-coordinate-error]"),r=n.querySelector("[data-reset-coordinates]"),m=n.querySelector("[data-crs-record]"),b=n.querySelector("[data-crs-name]"),j=n.querySelector("[data-crs-field]"),x=n.querySelector("[data-map-address-only]");function C(){const k=Fo(t.position.location);t.manual={...k,open:n.open},l.value=k.lng,i.value=k.lat,u.value=k.crs,c.checked=!1}function f(){n.hidden=t.position.open;const k=t.manual,g=k&&Zi(k,t.position.location),U=!!k?.editCrs||!!g?.changed||!Va(t.position.location?.crs);m.hidden=U,j.hidden=!U,b.textContent=yo(t.position.location?.crs),x.hidden=!t.position.location&&!k?.lng&&!k?.lat,r.hidden=!g?.changed,y.hidden=!(g?.changed&&g.valid),y.parentElement.hidden=y.hidden&&r.hidden,c.checked=!y.hidden&&!!k?.confirmed,y.querySelector("span").textContent=g?.point?"确认使用这组坐标":"确认清除项目坐标",p.hidden=!g?.changed||g.valid,p.textContent=!k?.crs&&k?.lng&&k.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const v=k=>{t.manual||(t.manual=Fo(t.position.location));const g=t.manual;(g.lng!==l.value||g.lat!==i.value||g.crs!==u.value)&&(g.confirmed=!1),Object.assign(g,{lng:l.value,lat:i.value,crs:u.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),k.target===c&&(g.confirmed=c.checked),f()};return n.addEventListener("input",v),n.addEventListener("change",v),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=Fo(t.position.location)).editCrs=!0,f(),u.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=Fo(t.position.location)).open=n.open)}),r.onclick=()=>{C(),f(),a(),l.focus()},f(),{sync:f,reset:C,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const k=t.manual&&Zi(t.manual,t.position.location);return k?.changed&&k.valid&&t.manual?.confirmed?k.point??void 0:t.position.location}}}function _i(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function zp(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function wc(e,t){return!Xo(e,t)||!!(e?.confirmed&&!t?.confirmed)}function tr(e,t,a=!1){return e?a||!e.confirmed||!Nn(e)||!Va(e.crs)?"地图位置待核对":wc(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function Sc(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,c=e.manual&&Zi(e.manual,n),u=(p,r)=>({status:p,reason:r,next:void 0});if(s)return u("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(c?.changed){if(i)return u("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!c.valid||!e.manual?.confirmed)return u("手动坐标待确认","请核对手动坐标");const p=c.point?{...c.point,confirmed:!0,confirmedAt:a}:null;return{status:tr(p,t?.location),reason:"",next:p}}if(l&&!(t?.location&&Xo(t.location,n)))return u("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const p=l&&["province","city","address"].some(r=>e[r].trim()!==(t[r]??"").trim());return{status:tr(n,t.location,p),reason:"",next:n}}let y="";if(l)y="地址已更改，原落点将保留";else if(n){const p=Hr(n);y=p?`${n.confirmed?"已确认":"待核对"} · ${p} · 坐标系 ${yo(n.crs)}`:"坐标无效，请核对"}return{status:y,reason:"",next:n}}function ar(e,t,a){const{reason:n,next:s}=Sc(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const c=e[i].trim();c!==(t[i]??"").trim()&&(l[i]=c)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),wc(s,t.location)&&(l.location=s??null),l}function Po(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function nr(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${Po(Yr,e.projectType,"请选择")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${Po(Object.keys(Zs),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${Po(Zs[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${fp(!!a)}${a?Bp(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${Po(ap,e.timezone,a&&!e.timezone?"尚未设置":void 0,Jr)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${rc("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Op(e,t,a,n,s){const l=_=>e.querySelector(_),i=l("[name=pName]"),c=l("[name=pType]"),u=l("[name=pProvince]"),y=l("[name=pCity]"),p=l("[name=pAddr]"),r=l("[name=pTimezone]"),m=l("[name=pDescription]"),b=l("[type=submit]"),j=l("[data-object-error]"),x=l("[data-reg-drop]"),C=l("[data-object-image]"),f=l("[data-object-preview] img");let v=!1,k=!1;const g=n.kind==="edit"?n.project:void 0,U=g?Rp(e,t,L):void 0,z=e.querySelector(".reg-position"),ae=l("[data-position-text]"),re=e.querySelector("[data-map-edit-note]");p.value=t.address;function L(){Object.assign(t,{name:i.value,projectType:c.value,province:u.value,city:y.value,address:p.value,timezone:r.value,description:m.value}),U?.sync();const{status:_,reason:W}=Sc(t,g);z&&(z.hidden=!_),ae.textContent=_,re&&(re.hidden=!(t.position.open&&W),re.textContent=re.hidden?"":_);const Y=g&&ar(t,g);let J="";v?J=g?"正在保存项目":"正在创建项目":t.imageRead?J="正在读取图片":t.name.trim()?W?J=W:Y&&!Object.keys(Y).length&&(J="尚无更改"):J="请先填写项目名称",b.setAttribute("aria-disabled",String(!!J)),b.disabled=g?!!J:v,l("#reg-submit-reason").textContent=J,b.textContent=g?v?"正在保存…":"保存更改":v?"正在创建…":"创建项目";const Ae=k&&!t.name.trim();l("#reg-name-error").hidden=!Ae,i.setAttribute("aria-invalid",String(Ae))}function N(_,W,Y=!1){Y&&_&&!Array.from(u.options).some(Ae=>Ae.value===_)&&u.add(new Option(_,_)),u.value=_;const J=Zs[_]??[];y.innerHTML=Po(J,Y||J.includes(W)?W:J.length===1?J[0]:"","城市"),y.disabled=!_,t.manualTimezone||(r.value=np(_))}function te(_){_.province&&Object.hasOwn(Zs,_.province)&&N(_.province,_.city??""),_.point?p.value=_.address??_.label:p.value="",L()}const H=bp(e,t.position,a,()=>({province:u.value,city:y.value}),{apply:te,snapshot:()=>({province:u.value,city:y.value,address:p.value,timezone:r.value}),restore:_=>{N(_.province,_.city,!0),p.value=_.address,t.manualTimezone||(r.value=_.timezone)}},L,s,U);u.onchange=()=>{N(u.value,""),H.regionChanged(),L()},y.onchange=()=>{H.regionChanged(),L()},r.onchange=()=>{t.manualTimezone=!0,L()},e.addEventListener("input",L),e.addEventListener("change",L),bc(e),dc(e,s);const be=l("[data-image-caption]");function ne(){t.imageUrl?t.filename?be.textContent=t.filename:f.naturalWidth?be.textContent=`${f.naturalWidth} × ${f.naturalHeight} px`:be.textContent=f.complete?"图片预览暂不可用":"":be.textContent="支持 JPG、PNG、WebP"}f.addEventListener("load",ne,{signal:s}),f.addEventListener("error",ne,{signal:s});function G(){t.imageUrl?f.getAttribute("src")!==t.imageUrl&&(f.src=t.imageUrl):f.removeAttribute("src"),f.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,x.classList.toggle("reg-has-image",!!t.imageUrl);const _=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=_,C.setAttribute("aria-label",_),ne()}const ke=l("[data-image-status]");function Be(){const _=t.imageRead;ke.textContent=_?"正在读取图片…":t.imageError||"",_&&_.then(()=>{s.aborted||t.imageRead||(G(),ke.textContent=t.imageError||"",L())})}function Ce(_){if(!(!_||v)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(_.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const W=_s(_,1400,.82).then(Y=>{t.imageRead===W&&(t.imageUrl=Y,t.filename=_.name)},Y=>{t.imageRead===W&&(t.imageError=Y instanceof Error?Y.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===W&&(t.imageRead=void 0)});t.imageRead=W}Be(),L()}}cc(e,()=>v,Ce),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,G(),ke.textContent="",L(),C.focus({preventScroll:!0})},e.onsubmit=async _=>{if(_.preventDefault(),v||t.imageRead)return;if(k=!0,L(),b.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const W=e.ownerDocument.activeElement;v=!0,t.saveError=j.textContent="",L(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const Y=ar(t,n.project,new Date().toISOString());Y&&Object.keys(Y).length&&await n.save(Y)}else{const Y=zp(t);Y&&await n.save(Y)}}catch(Y){s.aborted||(t.saveError=j.textContent=Y instanceof Error?Y.message:"提交失败，请重试。",j.scrollIntoView({block:"nearest"}))}finally{s.aborted||(v=!1,e.removeAttribute("aria-busy"),e.inert=!1,L(),W instanceof HTMLElement&&e.contains(W)&&W.focus({preventScroll:!0}))}},G(),Be(),L()}function xc(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Np(e,t){const a=t==="device"?"新增设备":"新建分组",n=Ys(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(xc(e,s))}">
      ${l.map(i=>`<option value="${o(i.id)}">${o(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button>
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
  </dialog>`}function Hp(e,t){const a=Ys(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const c=t.get(l.id);return c===void 0?"分组信息未提供":`${c} 个分组`}if(e.activeNav==="device_network"){const c=i.filter(u=>u.category==="gateway").length;return i.length?`${c} 网关 · ${i.length-c} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(c=>c.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(xc(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(c=>{const u=s(c);return`<button type="button" data-deploy-floor="${o(c.id)}" aria-label="${o(ln(e.tree,c.id,!0))}，${o(u)}">
            <strong>${o(c.name)}</strong><small>${o(u)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function kc(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=Ca(l.connectivity,!!l.hardwareBinding),c=l.hardwareBinding,u=[e.tree.projects.find(y=>y.id===l.projectId)?.name,e.tree.buildings.find(y=>y.id===l.buildingId)?.name,e.tree.floors.find(y=>y.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(u)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(c?[c.protocol.toUpperCase(),c.networkAddress,c.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),c=t.filter(u=>u.category!=="gateway"&&(u.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${c.map(u=>`<li data-binding-to="${o(u.id)}" class="${u.connectivity==="offline"?"is-offline":""}">${s(u)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function ti(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function or(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Up(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return wn(a,n.spatial,"plug");const l=ro(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,c=i-e.unreadConnectionProjects,u=e.unreadConnectionProjects>0,y=u?`<div class="pacom-alert-banner" role="status">已读取 ${c} / ${i} 个项目的通道。${c?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",p=L=>[t.projects.find(N=>N.id===L.projectId)?.name,t.buildings.find(N=>N.id===L.buildingId)?.name,t.floors.find(N=>N.id===L.floorId)?.name].filter(Boolean).join(" / "),r=L=>o(xd(L,s.level==="floor"?t.floors.find(N=>N.id===L.floorId)?.name:void 0)),m=e.connSearch.trim().toLowerCase(),b=l.filter(L=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Ns(L):e.connStatusFilter===L.status))&&[L.name,L.protocol,L.endpoint,p(L)].some(N=>N.toLowerCase().includes(m))),j=l.filter(Ns),x=b.find(L=>L.id===e.expandedConnId),C=[...e.buildingDevicesByFloor.values()].flat(),f=or(a,n.manageConnections,"接入服务尚未提供编辑能力"),v=or(a,e.canDiagnose,"诊断服务尚未接通"),k=L=>{const N=Yd(L,C);return N.length?N.map(te=>`<div class="pacom-setting-row"><div><strong>${o(te.pointName)}</strong><div>${o(te.deviceName)} · ${o(te.value)} · ${o(te.lastSeen||"暂无采样时间")}${te.quality==="delayed"?" · 过期":""}</div></div>${te.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(te.deviceId)}" data-conn-jump-floor="${o(C.find(H=>H.id===te.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},g=L=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(L.id)}" ${v}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(L.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===L.id}">更多</button>${e.connMenuOpenId===L.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(L.id)}" data-endpoint-val="${o(L.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(L.id)}" ${f}>编辑</button><button class="pacom-btn" data-del-conn="${o(L.id)}" ${f}>删除</button></div>`:""}</div>`,U=L=>`<span class="pacom-badge ${Ms[L.status]?.cls}">${Ms[L.status]?.label??"未知"}</span>`,z=L=>l.reduce((N,te)=>N+te[L],0),ae=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${b.map(L=>`<tr><td><strong>${r(L)}</strong>${s.level!=="floor"?`<small>${o(p(L))}</small>`:""}</td><td>${o(L.protocol.toUpperCase())}</td><td>${o(L.endpoint)}</td><td>${L.collectedPoints} 采集 / ${L.calculatedPoints} 计算</td><td>${U(L)}</td><td><button class="pacom-btn" data-expand-conn="${o(L.id)}" aria-expanded="${x?.id===L.id}">点位</button>${g(L)}</td></tr>${x?.id===L.id?`<tr class="pacom-table-detail-row"><td colspan="6">${k(L)}</td></tr>`:""}`).join("")}</tbody></table></div>`,re=`<div class="dep-review-split"><div class="dep-connection-graph">${b.map(L=>{const N=C.find(te=>te.id===L.gatewayId);return`<div class="dep-channel-path" data-channel="${o(L.id)}" data-state="${o(L.status)}"><span class="dep-graph-node ${N?"":"is-unknown"}">${o(N?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(L.id)}" aria-pressed="${x?.id===L.id}"><strong>${r(L)}</strong><small>${o(L.protocol.toUpperCase())} · ${o(L.endpoint)}</small>${U(L)}</button><i></i><span class="dep-graph-node ${L.pointMappings?.length?"":"is-unknown"}">${L.pointMappings?.length?`已映射 ${L.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${x?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(x.id)}" aria-label="关闭通道详情">×</button><h3>${r(x)}</h3><p>${o(p(x))}</p><p>端点　${o(x.endpoint)}</p><p>最近心跳　${o(x.lastHeartbeatAt||"暂无记录")}</p>${k(x)}${g(x)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${y}<div class="dep-summary-strip"><span>通道连通 <b>${c?`${l.filter(L=>L.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${c?z("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${c?z("calculatedPoints"):"未知"}</b></span></div>
    ${j.length?`<div class="dep-issue-line">${j.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(j[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${ti("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(L=>`<option value="${L}" ${e.connStatusFilter===L?"selected":""}>${L==="attention"?"异常（降级或断开）":Ms[L]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${b.length?e.connViewMode==="list"?ae:re:`<div class="pacom-empty-state">${c?u?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function Bn(e){const t=e.viewScope;return Ys(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function sr(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Wp(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return wn(n,a.spatial,"clipboard-check");const s=Bn(e),l=_=>ln(t,_,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(_=>s.some(W=>W.id===_.floorId)),c=new Map(s.map(_=>[_.id,go(e,_.id)])),u=s.filter(_=>!c.get(_.id)?.deferred),y=s.length-u.length,p=u.filter(_=>!!_.plan).length,r=u.filter(_=>c.get(_.id)?.deviceLoadState==="loaded"),m=u.length-r.length,b=r.flatMap(_=>e.buildingDevicesByFloor.get(_.id)??[]),j=b.filter(_=>!!_.planPoint).length,x=b.filter(_=>_.connectivity==="online").length,C=b.filter(_=>_.physicalInstalled&&!!_.hardwareBinding).length,f=r.filter(_=>c.get(_.id)?.deviceCount),v=f.filter(_=>e.edgeSyncByFloor[_.id]?.lastSyncedAt&&!e.edgeSyncByFloor[_.id]?.dirty).length,k=f.filter(_=>!!c.get(_.id)?.fttRecord).length,g=r.filter(_=>!c.get(_.id)?.deviceCount),U=`${f.length} 层已有登记设备 · ${g.length} 层待登记`,z=m?[r.length?`已读 ${r.length} 层中，${U}`:"设备登记状态待核实",`${m} 层读取失败/无权`].join(" · "):U,ae=new Map(s.map(_=>[_.id,Gr(e,_.id,c.get(_.id))])),re=u.filter(_=>ae.get(_.id)?.curDelivery?.status==="delivered").length,L=u.filter(_=>ae.get(_.id)?.curDelivery?.status==="frozen").length,N=u.filter(_=>c.get(_.id)?.readyForFormalFreeze&&!ae.get(_.id)?.curDelivery).length,te=[];N>0&&te.push(`待冻结 ${N} 层`),L>0&&te.push(`待签收 ${L} 层`),re>0&&te.push(`已交付 ${re} 层`);const H=e.acceptanceFilter,be=H==="active"?f:H==="pending"?g:s,ne=[["底图",p,u.length,"层"],["设备标记",j,b.length,"台"],["现场核验",C,b.length,"台"],["设备在线",x,b.length,"台"],["边缘同步",v,f.length,"层"],["全层自检",k,f.length,"层"],["签收交付",re,u.length,"层"]],G=f.flatMap(_=>(e.buildingDevicesByFloor.get(_.id)??[]).flatMap(W=>{const Y=W.planPoint?!W.hardwareBinding||!W.physicalInstalled?"待绑定或复核":W.connectivity!=="online"?"待恢复连接":"":"待标记";return Y?[{floor:_,device:W,problem:Y}]:[]})),ke=f.find(_=>!ae.get(_.id)?.curDelivery)??f.find(_=>ae.get(_.id)?.curDelivery?.status==="frozen")??u[0],Be=()=>{if(!ke)return"";const _=o(ke.id),W=(De,Qe)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(ke.id))}</span><button class="pacom-btn pacom-btn--primary" ${Qe}>${o(De)}</button></div>`,Y=c.get(ke.id),J=ae.get(ke.id)?.curDelivery;if(Y.deviceLoadState!=="loaded")return Y.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':W("重新读取设备",'data-refresh-dep="1"');if(J?.status==="delivered")return"";if(J)return W("查看交付快照",`data-open-snapshot="${o(J.batch.id)}"`);if(!n)return"";if(!Y.hasPlan||Y.blockers.some(De=>De.includes("边界")||De.includes("轮廓")))return W("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${_}"`);if(Y.planAlert)return W("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${_}"`);const Ae=G.find(De=>De.floor.id===ke.id);return Ae?W(`处理 ${Ae.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${_}" data-matrix-device="${o(Ae.device.id)}"`):Y.deviceCount?Y.syncDirty?W("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${_}"`):!Y.fttRecord&&e.canDiagnose?W("执行全层自检",`data-floor-ftt="${_}"`):Y.readyForFormalFreeze?W("冻结本层基线",`data-open-freeze-floor="${_}"`):"":W("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${_}"`)},Ce=e.batchFttResult&&s.some(_=>_.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(_=>_.buildingId)).size} · ${s.length} 个楼层</span>${ti("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${u.length} 层 · 暂缓 ${y} 层 · ${z}</p>
    <div class="dep-progress-steps">${ne.map(([_,W,Y,J])=>{const Ae=m>0&&_!=="底图",De=Ae?r.length&&Y&&_!=="签收交付"?`已读 ${W} / ${Y} ${J} · 部分楼层未读取`:"数据未读全":Y?`${W} / ${Y} ${J}`:"不适用";return`<div><span>${_}</span><strong>${De}</strong>${Y&&!Ae?`<progress aria-label="${_}" value="${W}" max="${Y}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Be():""}
    ${G.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${G.length} 台</span></h3>${G.map(({floor:_,device:W,problem:Y})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(_.id)}" data-matrix-device="${o(W.id)}"><strong>${o(W.name)}</strong><span>${o(l(_.id))} · ${Y}</span>${je("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${Ce?`<div class="pacom-banner ${Ce.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(Ce.floorName)} ｜ ${Ce.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${Ce.passed}/${Ce.total} 台${Ce.failedNames.length?` ｜ 异常：${o(Ce.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${je("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${te.length>0?`当前验收进展：${te.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",f.length],["pending","待登记设备",g.length]].map(([_,W,Y])=>{const J=_==="all"||!m?Y:r.length?`已读 ${Y}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${H===_}" id="dep-accept-tab-${_}" aria-controls="dep-accept-floor-panel" data-acc-filter="${_}">${W} ${J}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${H}">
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
                  ${be.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${m&&H!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:be.map(_=>{const W=e.buildingDevicesByFloor.get(_.id)??[],Y=t.zones.filter(P=>P.floorId===_.id),J=c.get(_.id),Ae=W.some(P=>P.connectivity!=="online"&&!$n(P)),De=Ae?"device_list":"device_network",Qe=ae.get(_.id),se=Qe.curDelivery,me=e.buildingDeliveries.find(P=>P.floorId===_.id&&P.status!=="draft"),Ne=Qe.label,we=Qe.cls,D=a.deferredFloors&&!se;return`
                              <tr style="${J.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(_.id))}</strong>
                                    <span class="pacom-row-sub">${_.areaSqm?`${_.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Qe.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(Qe.currentVersionTag)}</div>`:me?`<div class="pacom-row-sub dep-nowrap">历史 ${o(me.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(_.id)}">
                                    <span class="pacom-dot ${J.planAlert?"pacom-dot--warning":J.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${J.planAlert?"换图待核对":J.hasPlan?`已传图 ｜ ${Y.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${J.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${J.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(_.id)}">
                                        <span class="pacom-dot ${W.length>0&&J.placedCount===W.length&&!J.planAlert?"pacom-dot--online":W.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${W.length>0?`${J.placedCount}/${W.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${J.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${W.length?"":"disabled"} data-matrix-nav="${De}" data-matrix-floor="${o(_.id)}" ${Ae?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${W.length>0&&J.onlineCount===W.length?"pacom-dot--online":W.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${W.length>0?`${J.onlineCount}/${W.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${J.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${W.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(_.id)}">
                                        <span class="pacom-dot ${W.length>0&&J.boundVerifiedCount===W.length?"pacom-dot--online":W.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${W.length>0?`${J.boundVerifiedCount}/${W.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${we}" title="${o(J.blockers.join("；"))}">${Ne}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${D?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(_.id)}" data-defer-next="${J.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${J.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!J.deferred&&W.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(_.id)}" ${!n||!e.canDiagnose||J.blockers.some(P=>!P.includes("FTT"))?`disabled title="${o(J.blockers.filter(P=>!P.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${se?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(se.batch.id)}">查看交付</button>`:se?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(se.batch.id)}">${bn(e,se.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(_.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${J.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${Hn("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(_=>{const W=l(_.floorId),Y=bn(e,_),J=e.deliverySnapshotMetaMap[_.id];return`
                          <tr style="${Y.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(_.versionTag)}</div>

                            </td>
                            <td>${o(W)}</td>
                            <td><strong>${_.verifiedCount}</strong> / ${_.deviceCount} 台</td>
                            <td>
                              <div>${o(_.frozenBy)}${Y.isRejected&&J?.rejectedBy?` → ${o(J.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(_.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${Y.badgeCls}">${Y.badgeLabel}</span><div class="pacom-row-sub">${Y.actionLabel} · ${o(Y.validityLabel)}</div>${_.status==="frozen"&&(Y.missingEvidence||Y.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${Y.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(_.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(_.id)}">${_.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function ir(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function Fi(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Vp(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(b=>b.open),i=l.at(-1),c=document.activeElement,u=ir(i??e,c),y=c?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),p=c?.closest("[popover]")?.id,r=p?e.querySelector(`[popovertarget="${CSS.escape(p)}"]`):c?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),m=ir(e,r??null);return function(){if(!e.isConnected)return;const j=a(),x=j.at(-1),C=i&&!j.some(v=>n(v)===n(i)),f=C?t.get(n(i)):void 0;for(const v of l)j.some(k=>n(k)===n(v))||t.delete(n(v));x&&!l.some(v=>n(v)===n(x))&&t.set(n(x),m??u);for(const v of j)l.some(k=>n(k)===n(v))&&v.setAttribute("data-redrawn",""),v.showModal();if(x){if(C&&Fi(x,f)||n(x)===n(i)&&Fi(x,u))return;(x.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??x.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else C?Fi(e,f)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):y&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(y)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Zp(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function fo(e,t){return e==="roof"?{kind:e,level:ra.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function lr(e){if(e==="RF")return fo("roof",ra.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>ra[l]?null:fo(l,s)}function Gs(e){if(e.floorMode==="deferred")return{ok:!0,floors:[],aboveFloors:0,belowFloors:0,hasRoof:!1};if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim()||(e.below.trim()||e.hasRoof?"0":""),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>ra.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${ra.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>ra.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${ra.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(fo("above",s));for(let s=1;s<=Number(n);s+=1)t.push(fo("below",s));if(e.hasRoof&&t.push(fo("roof",ra.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上层、地下层或屋面层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>ra.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ra.total} 个楼层。`};const l=new Set;for(const i of s){const c=i.split("-"),u=lr(c[0]??""),y=c.length===2?lr(c[1]??""):null;if(!u||c.length>2||c.length===2&&(!y||u.kind!==y.kind||u.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${ra.above}F、B1–B${ra.below}、RF；范围请使用同类楼层，如 7F-9F。`};const p=[];if(y){const r=Math.min(Math.abs(u.level),Math.abs(y.level)),m=Math.max(Math.abs(u.level),Math.abs(y.level));for(let b=r;b<=m;b+=1)p.push(fo(u.kind,b))}else p.push(u);for(const r of p){if(l.has(r.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${r.name} 重复，请删除重复项或重叠范围。`};l.add(r.name),t.push(r)}if(t.length>ra.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ra.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function rr(e,t,a,n,s){const l=s?.building,i=s?"编辑楼宇":"创建楼宇",c=t?.floorMode||"deferred",u=a?"":"disabled",y=t?.usage??l?.usage??"",p=[...new Set([...Yr,...y?[y]:[]])].map(x=>`<option ${x===y?"selected":""}>${o(x)}</option>`).join(""),r=(x,C)=>`<label><input type="radio" name="bFloorMode" value="${x}" data-project-floor-input ${c===x?"checked":""} ${u}>${C}</label>`,m=s?`<div class="spatial-form-existing"><span>本栋楼层</span><div>${s.partial?"可见":"已建"} ${s.visibleFloors} 个楼层</div><small>在本栋楼层清单中维护。</small></div>`:`<fieldset class="spatial-form-set"><legend>楼层建档</legend><div class="spatial-form-options">${r("deferred","稍后添加")}${r("whole","整栋楼层")}${r("selected","指定楼层")}</div></fieldset>
    <div class="spatial-form-conditional" data-project-floor-panel="whole" ${c==="whole"?"":"hidden"}>
      <div class="spatial-form-equal">
        <label class="spatial-form-field"><span>地上层数</span><input class="pacom-input" name="bAbove" type="number" step="1" min="0" max="${ra.above}" value="${o(t?.above??"")}" data-project-floor-input></label>
        <label class="spatial-form-field"><span>本栋地下层数</span><input class="pacom-input" name="bBelow" type="number" step="1" min="0" max="${ra.below}" value="${o(t?.below??"")}" data-project-floor-input></label>
      </div><label class="spatial-form-check"><input type="checkbox" name="bRoof" data-project-floor-input ${t?.hasRoof?"checked":""}>包含屋面层（RF）</label>
      <small>多栋楼宇共用的地下层，请在项目页的「创建」菜单中选择「空间」。</small></div>
    <div class="spatial-form-conditional" data-project-floor-panel="selected" ${c==="selected"?"":"hidden"}><label class="spatial-form-field"><span>指定楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(t?.selectedFloors??"")}" maxlength="4096" placeholder="如 7F、9F 或 7F–9F" data-project-floor-input aria-describedby="new-building-floor-preview"></label>
      <small>仅填写本栋楼层，多栋共用的地下楼层单独建档。</small></div>
    <div id="new-building-floor-preview" role="status" aria-live="polite" data-project-floor-preview hidden></div>`,b=Hs(e),j=t?.imageUrl??l?.imageUrl;return`<dialog class="dep-modal-scrim reg-dialog spatial-form-dialog" data-modal-scrim="1" aria-label="${i}">
    <form class="dep-modal-card dep-object-form reg-form dep-building-form" ${l?'data-save-building="'+o(l.id)+'"':'data-create-bld="'+o(e.id)+'"'} data-floor-plan-readonly="${!a}">
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${i}</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">${o(e.name)}</span></p></div>
        <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields"><div class="dep-modal-error" data-object-error role="alert">${o(n)}</div>
        <div class="spatial-form-two"><label class="spatial-form-field"><span>楼宇名称</span><input class="pacom-input" name="bName" value="${o(t?.name??l?.name??"")}" maxlength="100" required autofocus ${u}></label>
          <label class="spatial-form-field"><span>楼宇类型</span><select class="pacom-select" name="bUsage" ${u}><option value="">请选择</option>${p}</select></label></div>
        <div><div class="spatial-form-label-action"><label for="building-address">楼宇地址</label>${b&&a?'<button type="button" class="spatial-form-text" data-copy-building-address="'+o(b)+'">使用项目地址</button>':""}</div>
          <input class="pacom-input" id="building-address" name="bAddress" value="${o(t?.address??l?.address??"")}" ${u}></div>
        ${m}
        <label class="spatial-form-field"><span>建筑面积</span><span class="spatial-form-unit"><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(t?.area??l?.areaSqm??"")}" ${u}><span>m²</span></span></label>
        <label class="spatial-form-field"><span>楼宇说明</span><textarea class="pacom-input" name="bDescription" rows="3" ${u}>${o(t?.description??l?.description??"")}</textarea></label>
        ${rc("building",s?"bldImgUpload":"newBldImg",j,void 0,a,!!j)}
        ${s?.deletion??""}</div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
        <button type="submit" class="pacom-btn reg-primary" ${s?"":"data-project-floor-submit"} disabled>${s?"保存更改":"创建楼宇"}</button></footer>
    </form></dialog>`}function mn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function cr(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Gp(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择建档方式后，可预览将创建的楼层。</span>';const t=Gs(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const dr=new WeakSet;function Kp(e){if(!e.matches("[data-create-bld]")||dr.has(e))return;dr.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="deferred"||s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",c={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(r=>{const m=r.dataset.projectFloorPanel===l;r.hidden=!m,r.querySelectorAll("input").forEach(b=>{b.disabled=i||!m,b.required=m&&b.name==="bSelectedFloors",b.removeAttribute("aria-invalid")})});const u=Gs(c);if(!u.ok&&l){const r={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[u.field];e.querySelector(`[name="${r}"]`)?.setAttribute("aria-invalid","true")}const y=e.querySelector("[data-project-floor-preview]");y&&(y.hidden=l==="deferred");const p=l==="deferred"?"":Gp(c);y&&y.innerHTML!==p&&(y.innerHTML=p)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function Yp(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,c=t.buildings.find(r=>r.id===e.activeBuildingId)??(i?t.buildings.find(r=>r.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(nr(e.registration,e.organizationName??e.session.orgName??""));const u=e.editingProject;e.showEditProjectModal&&e.registration&&u&&s.push(nr(e.registration,e.organizationName??e.session.orgName??"",{project:u,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(u.id),deleteSection:e.session.scope.canEditDeployment?cr("proj",u.id):"",error:e.modalError})),e.showNewBuildingModal&&i&&s.push(rr(i,e.bldFormDraft,a&&n.createBuilding,e.modalError));const y=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId):void 0,p=y&&t.projects.find(r=>r.id===y.projectId);if(y&&p&&s.push(rr(p,e.bldFormDraft,a&&n.updateBuilding,e.modalError,{building:y,visibleFloors:e.sortedBuildingFloors(y.id).length,partial:!e.hasFullSpatialInventory,deletion:cr("building",y.id)})),e.showNewFloorModal&&c){const r=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${o(c.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${o(c.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${mn(e.modalError)}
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
      </dialog>`)}if(e.showBatchModal&&c){const r=e.sortedBuildingFloors(c.id),{counts:m,duplicates:b,missing:j,ready:x}=Rr(e.pendingBatchUploads,r),C=m.size,f=b.size>0,v=Array.from(m.keys()).filter(k=>!!r.find(g=>g.id===k)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(k=>k.id===c.projectId)?.name??"")} / ${o(c.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${mn(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(c.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(c.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${f?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${b.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:v>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${v} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${C} 层 · 待选 ${j} 张 · 重复 ${b.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(k=>{const g=!!(k.matchedFloorId&&b.has(k.matchedFloorId)),U=k.matchedFloorId?!!r.find(z=>z.id===k.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${g?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(k.file.name)}">${o(k.file.name)}</div>
                              ${g?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':U?'<span class="pacom-row-sub">将覆盖已有底图</span>':k.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(k.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(k.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(z=>`<option value="${o(z.id)}" ${k.matchedFloorId===z.id?"selected":""}>${o(z.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${o(k.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${k.error?`<span role="alert">${o(k.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(o).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!x||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${C} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&c){const r=t.floors.find(b=>b.id===e.copyZoneSourceFloorId),m=e.sortedBuildingFloors(c.id).filter(b=>b.id!==e.copyZoneSourceFloorId);r&&m.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(r.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${mn(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${m.map(b=>{const j=e.copyTargetFloorIds.has(b.id),x=t.zones.filter(C=>C.floorId===b.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${j?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(b.id)}" data-copy-target-floor="${o(b.id)}" ${j?"checked":""} style="margin:0;" />
                        <span>${o(b.name)}${x>0?` (${x}区)`:""}</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${mn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Gi.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(g=>g.id===e.groupModal.groupId)??null:null,m=e.groupModal.track,b=Yi[m],j=b.includes(e.groupModal.draftType)?e.groupModal.draftType:b[0],x=new Set(e.groupModal.draftMemberIds),C=m==="mesh_auto"?e.floorDevices.filter(g=>g.category==="gateway"):[],f=new Set(C.map(g=>g.id));m==="mesh_auto"&&f.forEach(g=>x.add(g));const v=m==="mesh_auto"?e.floorDevices.filter(g=>$n(g)&&g.category!=="gateway"):e.floorDevices,k=m==="mesh_auto"&&j.includes("灯")&&!v.some(g=>g.category==="lighting"&&x.has(g.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${mn(e.modalError)}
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
                  ${b.map(g=>`<option value="${g}" ${j===g?"selected":""}>${g}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${C.length>0?o(C.map(g=>g.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${C.map(g=>`<input type="hidden" name="gMemberIds" value="${o(g.id)}" />`).join("")}
                   </div>`:""}
            ${k?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${v.length} 台）</span>
                  ${Hn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&v.some(g=>g.category==="lighting"||g.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${v.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':v.map(g=>{const U=x.has(g.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(g.id)}" ${U?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(g.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${No[g.category]}</span>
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
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(k=>k.id===e.connModal.connectionId)??null:null,m=e.connFormDraft,b=r?.projectId??m?.projectId??"",j=t.buildings.filter(k=>k.projectId===b),x=m?.buildingId??r?.buildingId??"",C=x?e.sortedBuildingFloors(x):[],f=m?.floorId??r?.floorId??"",v=m?.protocol??r?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${mn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${r||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(k=>k.id===b)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(k=>`<option value="${o(k.id)}" ${k.id===b?"selected":""}>${o(k.name)}</option>`).join("")}</select>`}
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
                  ${j.map(k=>`<option value="${o(k.id)}" ${x===k.id?"selected":""}>${o(k.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${x?"":"disabled"}>
                  <option value="">${x?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${C.map(k=>`<option value="${o(k.id)}" ${f===k.id?"selected":""}>${o(k.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([k,g])=>`<option value="${k}" ${v===k?"selected":""}>${g}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const m=t.floors.find(g=>g.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(g.id))?.id??"",b=t.floors.find(g=>g.id===m),j=m?go(e,m):null,x=m&&!j?.deferred?rl(e,m):null,C=!j||j.deviceCount===0,f=!!j?.deferred,v=!!x,k=!!j?.readyForFormalFreeze&&!v;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${k?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Hn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${mn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(ln(t,m,!0))}</strong></div>
            ${f?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(b?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:C?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:v&&x?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${x.status==="delivered"?`当前基线已完成签收交付（${o(x.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(x.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${x.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:k?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(b?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${j.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(j.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${C||f||v?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(k?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${v&&x?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(x.batch.id)}">${x.status==="delivered"?"查看交付":bn(e,x.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!C&&!f&&!k&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(m)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${k?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!k?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:r,error:m}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(r.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(m||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${m?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:r,meta:m}=e.snapshotDetailModal,b=bn(e,r,m),j=m.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(r.versionTag)}</span>
              <span class="pacom-badge ${b.badgeCls}">${b.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${mn(e.modalError)}
            <p class="pacom-row-sub">${o(b.actionLabel)} · ${o(b.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(m.signedOffAccountName??"尚无授权账号回执")}</p>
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
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map(x=>{const C=Ca(x.connectivity,x.bound),f=x.placed&&x.planX!==void 0&&x.planY!==void 0?`${Math.round(x.planX*100)}% / ${Math.round(x.planY*100)}%`:x.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(x.name)}</strong>
                                          <div class="pacom-row-sub">${o(x.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${f}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${x.bound?`${o((x.protocol??"").toUpperCase())} ${o(x.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o(x.gatewayName??"—")}${x.portOrChannel?` ｜ ${o(x.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o(x.paramsSummary??"未记录参数")}</span><div>${x.diagnostic?`${x.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o(x.diagnostic.recordedAt)} · ${o(x.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${C.cls}" style="margin-left:4px;">${C.label}</span>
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
                   </div>`:b.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:b.missingEvidence?j?`<div class="pacom-row-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:b.canSignOff&&n.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                         </div>`:b.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${m.rejectedBy?`（退回人：${o(m.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${m.rejectedAt?`时间：${o(m.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(m.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${r.status==="frozen"?o(b.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const r=t.floors.find(C=>C.id===e.planSwapReviewFloorId),m=e.planChangeAlerts[e.planSwapReviewFloorId],j=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(C=>!!C.planPoint),x=e.lightMarkers.filter(C=>C.floorId===e.planSwapReviewFloorId);if(r&&m){const C=Wn(r),f=a&&e.session.scope.allowedFloorIds.includes(r.id)&&!e.session.scope.allowedZoneIds?.length,v=C?"先回到该层配置，复核局部部署边界后再确认点位。":f?"":"确认全层点位需要该楼层的完整部署权限。",k=[...j.map(g=>({name:g.name,point:g.planPoint})),...x.map(g=>({name:g.label,point:g}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(r.name)} ｜ v${m.previousVersion} → v${m.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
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
                ${k.length?k.map(({name:g,point:U})=>`<div class="dep-check-item">
                  <span>${o(g)}</span>
                  <span class="pacom-row-sub">${Math.round(U.x*100)}%, ${Math.round(U.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${v?`<p class="pacom-row-sub">${o(v)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(r.id)}" ${v?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const r=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${o(r.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${o(r.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${je("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${o(e.lightboxPlan.imageUrl)}" alt="${o(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const pr={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},ur=4*1024*1024;function Ic(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(pr,a)?pr[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function jc(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(ur/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=Ic(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>ur)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,c=>c.charCodeAt(0))],{type:l})}}function Ec(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}const Xp="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Jp=600,Qp=300,eu=200;let tu=0;function ul(e){const t=new AbortController;let a,n,s,l,i;function c(){clearTimeout(s),n=void 0}function u(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function y(){if(u(),!a)return;const{trigger:g,panel:U,placeholder:z}=a;a=void 0,g.hasAttribute("data-info-hint")||g.setAttribute("aria-expanded","false");const ae=(g.getAttribute("aria-describedby")??"").split(/\s+/).filter(re=>re&&re!==U.id);ae.length?g.setAttribute("aria-describedby",ae.join(" ")):g.removeAttribute("aria-describedby"),z||g.removeAttribute("aria-controls"),U.popover==="manual"&&(U.hidePopover(),U.removeAttribute("popover")),U.hidden=!0,z?.isConnected?z.replaceWith(U):U.remove()}function p(){c(),y()}function r(){if(!a)return;const{trigger:g,panel:U}=a;if(!g.isConnected||!g.getClientRects().length)return p();const z=g.getBoundingClientRect(),ae=12,re=U.offsetWidth,L=U.offsetHeight,N=(ne,G)=>Math.max(ae,Math.min(ne,G-ae));let te=N(z.left+(z.width-re)/2,window.innerWidth-re),H=z.top-L-4,be="top";H<ae&&(be="bottom",H=z.bottom+4),g.hasAttribute("data-info-hint")&&window.innerWidth>=961&&z.right+8+re<=window.innerWidth-ae&&(be="right",te=z.right+8,H=z.top+(z.height-L)/2),U.dataset.side=be,U.style.left=Math.round(te)+"px",U.style.top=Math.round(N(H,window.innerHeight-L))+"px"}function m(g,U){if(!g.isConnected||!g.getClientRects().length)return;if(a?.trigger!==g){p();const ae=g.dataset.infoTrigger?document.getElementById(g.dataset.infoTrigger):null;if(g.dataset.infoTrigger&&!ae)return;const re=ae??document.createElement("div"),L=ae?document.createComment("info"):void 0;if(L&&re.replaceWith(L),!ae)if(re.id="pacom-info-"+ ++tu,re.className="pacom-info-popover",re.textContent=g.dataset.infoHint??g.dataset.infoNote??"",g.hasAttribute("data-info-hint"))re.dataset.menuHint="";else{const H=document.createElement("span");H.className="pacom-info-title",H.textContent=g.getAttribute("aria-label"),re.prepend(H),g.setAttribute("aria-controls",re.id)}const N=g.closest('dialog:modal,[aria-modal="true"]');(N??document.body).appendChild(re),re.tabIndex=-1,re.hidden=!1,N&&typeof re.showPopover=="function"&&(re.popover="manual",re.showPopover());const te=[g.getAttribute("aria-describedby"),re.id].filter(Boolean).join(" ");g.setAttribute("aria-describedby",te),a={trigger:g,panel:re,placeholder:L,display:U}}const{panel:z}=a;u(),a.display=U,z.dataset.display=U,z.setAttribute("role",U==="pinned"?"dialog":"tooltip"),U==="pinned"?(z.setAttribute("aria-modal","false"),z.setAttribute("aria-label",g.getAttribute("aria-label")??g.textContent?.trim()??"")):(z.removeAttribute("aria-modal"),z.removeAttribute("aria-label")),g.hasAttribute("data-info-hint")||g.setAttribute("aria-expanded",String(U==="pinned")),r()}function b(g){const U=g instanceof Element?g.closest(Xp):null;return U&&e.contains(U)&&!U.matches(":disabled")?U:null}function j(g){return g instanceof Node&&a&&(a.trigger.contains(g)||a.panel.contains(g))}function x(g){return g.hasAttribute("data-info-preview")||g.hasAttribute("data-info-note")||g.hasAttribute("data-info-hint")}function C(){u(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return y();a.panel.dataset.exiting="",l=window.setTimeout(y,eu)}},Qp)}function f(g){if(g.pointerType!=="mouse")return;const U=i;if(U&&(g.clientX<U.left||g.clientX>=U.right||g.clientY<U.top||g.clientY>=U.bottom)&&(i=void 0),j(g.target))return u();const z=b(g.target);z?.hasAttribute("data-info-hint")&&i||!z||g.relatedTarget instanceof Node&&z.contains(g.relatedTarget)||!x(z)||a?.display==="pinned"||(c(),n=z,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&m(z,"preview")},z.hasAttribute("data-info-hint")?0:Jp))}function v(g){if(g.pointerType!=="mouse")return;const U=g.relatedTarget instanceof Node?g.relatedTarget:null;n&&!n.contains(U)&&c(),a?.display==="preview"&&j(g.target)&&!j(U)&&!a.trigger.matches(":focus-visible")&&C()}const k={signal:t.signal};return document.addEventListener("pointerover",f,k),document.addEventListener("pointerout",v,k),document.addEventListener("click",g=>{const U=b(g.target);U?.hasAttribute("data-info-hint")&&(i=U.matches(":hover")?U.getBoundingClientRect():void 0,p())},{...k,capture:!0}),document.addEventListener("focusin",g=>{const U=b(g.target);U&&x(U)&&U.matches(":focus-visible")&&a?.display!=="pinned"&&(c(),m(U,"preview"))},k),document.addEventListener("focusout",g=>{j(g.target)&&!j(g.relatedTarget)&&p()},k),document.addEventListener("pointerdown",g=>{a&&!j(g.target)?p():c()},{...k,capture:!0}),document.addEventListener("click",g=>{const U=b(g.target);!U||U.hasAttribute("data-info-hint")||(g.preventDefault(),a?.trigger===U&&a.display==="pinned"?p():m(U,"pinned"))},k),document.addEventListener("keydown",g=>{if(i=void 0,g.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),p();return}if(g.key!=="Escape"||(c(),!a))return;g.preventDefault(),g.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),p()},{...k,capture:!0}),window.addEventListener("resize",r,k),window.addEventListener("scroll",r,{...k,capture:!0}),{close:p,destroy(){t.abort(),p()}}}const Lc={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},au=new Set(Object.values(Lc).flatMap(e=>e.fields.map(([t])=>t)));function nu(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>au.has(a)&&Number.isFinite(n))}function Cc(e){return Lc[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function ou(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=Cc(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([c,u,y,p,r],m)=>{const b=a.values?.[c];return`<label class="dep-field"${l.length===3&&m===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${u}</span>
        <input class="pacom-input" name="${c}" type="number" min="${y}" max="${p}" step="${r??1}" value="${Number.isFinite(b)?b:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function mr(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of Cc(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Vo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function qc(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${je("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function Ac(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(j=>j.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Vr(e.activeFloorId)},i=e.lightMarkers.filter(j=>j.deviceId===a.id),c=Ca(a.connectivity,!!a.hardwareBinding),u=Vo(n,s.lightMarkers,"待后端回路灯点接口对接"),y=Vo(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),p=Vo(n,s.manageDevice,"待后端设备管理接口对接"),r=e.tree.zones.filter(j=>j.floorId===e.activeFloorId),m=e.floorDevices.filter(j=>j.category==="gateway"),b=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:m[0]?.id??""),protocol:a.hardwareBinding?.protocol??Ki[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${c.cls}">${c.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(e.getZoneLabel(a.logicalZoneId))} ｜ ${o(No[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${p}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${je("x",16)}</button>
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

          ${$n(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Hn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${o(l.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${o(a.id)}" ${y}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${o(a.id)}" ${y}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${n?"":"disabled"}>
                    ${m.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${m.map(j=>`<option value="${o(j.id)}" ${b.gatewayId===j.id?"selected":""}>${o(j.name)}${j.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Ki.map(j=>`<option value="${j}" ${b.protocol===j?"selected":""}>${j.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(b.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(b.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${b.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${o(b.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${b.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:ou(e,a)}
      </div>
    </aside>
  `}function su(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${wn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(f=>f.id===e.activeFloorId)??s[0],i=e.floorDevices,c=t.zones.filter(f=>f.floorId===e.activeFloorId),u=e.drawerOpen?i.find(f=>f.id===e.selectedId)??null:null,y=e.canvasSearch.trim().toLowerCase(),p=i.filter(f=>!(e.deviceFilter==="unverified"&&f.physicalInstalled||e.deviceFilter==="unplaced"&&f.planPoint||y&&!`${f.name} ${e.getZoneLabel(f.logicalZoneId)}`.toLowerCase().includes(y))),r=i.filter(f=>!f.planPoint).length,m=e.planChangeAlerts[e.activeFloorId]??null,b=i.find(f=>f.category==="lighting")??null,j=e.canvasBrush==="light_marker"&&u?.category==="lighting"&&a&&n.lightMarkers,x=!!l?.plan,C=Vo(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${x?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${je("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${je("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${r>0?` ｜ 未标记 ${r}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${o(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${p.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${je("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(f=>!f.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(f=>!f.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${p.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':p.map(f=>`
                                <div class="pacom-row ${f.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${o(f.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${o(f.name)}</div>
                                    <div class="pacom-row-sub">${o(e.getZoneLabel(f.logicalZoneId))} ｜ ${f.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${f.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${f.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${o(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${je("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&u?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(u.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:j?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(u.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${b?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(b.id)}">选中 ${o(Ul(b))}</button>`:""}
                   </div>`:m?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${m.currentVersion}，请核对本层 ${i.filter(f=>f.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!c.some(f=>f.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||j?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${Xs(l,c,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(f=>f.planPoint).map(f=>{const v=a&&e.canvasBrush==="device"&&!e.placingMode,k=f.connectivity==="online"&&!f.physicalInstalled?"pacom-dot--warning":Ca(f.connectivity,!!f.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${f.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${f.connectivity==="offline"?"pacom-pin--offline":""} ${v?"is-draggable":""}"
                          style="left:${(f.planPoint.x*100).toFixed(2)}%; top:${(f.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(f.id)}" ${v?`data-drag-pin="${o(f.id)}"`:""}
                          title="${o(f.name)}${f.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${v?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${k}"></span>
                          <span>${o(Ul(f))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(f=>i.some(v=>v.id===f.deviceId)).map(f=>`
                            <span class="dep-light-dot" style="left:${(f.x*100).toFixed(1)}%; top:${(f.y*100).toFixed(1)}%;" title="${o(f.label)}（${o(f.channel)}）">
                              ${je("sparkles",12)}<span>${o(f.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${o(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${je("upload",20)}</div>
                    <strong class="dep-empty-title">${o(l?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&n.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&n.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${o(l?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${o(e.activeFloorId)}" accept="image/*" data-upload-floor="${o(e.activeFloorId)}" style="display:none;" ${C} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${il(s,e.activeFloorId,"scrubber-floor")}

        ${x?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${je("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${je("plus",16)}</button>
            </div>`:""}
      </main>
      ${Ac(e,!1)}
    </div>
  `}function iu(e){if(e.tree.projects.length===0)return wn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=Tr(e),s=a.filter(x=>x.connectivity==="online").length,l=a.filter(x=>x.connectivity==="offline").length,i=a.filter(sl).length,c=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),u=e.floorDeviceLoadState??{},y=t?Object.entries(u).filter(([,x])=>x.state!=="loaded"):e.activeFloorId&&u[e.activeFloorId]&&u[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,u[e.activeFloorId]]]:[],p=y.length>0,r=x=>p?"":`（${x}）`,m=t?Object.values(u).filter(x=>x.state==="loaded").length:p?0:1,b=p&&y.every(([,x])=>x.state==="forbidden"),j=p?m===0?b?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${m} 层，另有 ${y.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${ti("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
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
              ${Object.keys(No).map(x=>`<option value="${x}" ${e.listCategoryFilter===x?"selected":""}>${No[x]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${je("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(j)}</span>
        </div>

        ${e.inventoryView==="topology"?kc(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?p?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${b?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(y.map(([,x])=>x.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${c?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(x=>`
                          <tr style="${t?"":"cursor:pointer;"} ${x.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(x.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(x.name)}</div>
                              <div class="pacom-row-sub">${t?o(ln(e.tree,x.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(x.logicalZoneId))} ｜ ${o(No[x.category])} ｜ v${x.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${x.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${x.hardwareBinding?x.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span>
                                ${x.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${x.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${x.planPoint?`${Math.round(x.planPoint.x*100)}%, ${Math.round(x.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${x.hardwareBinding?`<strong>${o(x.hardwareBinding.protocol.toUpperCase())} · ${o(x.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(x.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const C=Ca(x.connectivity,!!x.hardwareBinding);return`<span class="pacom-badge ${C.cls}">${C.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(x.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(x.id)}">查看绑定</button>
                                ${qc("dep-device-"+x.id,x.name,`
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
      ${Ac(e,!0)}
    </div>
  `}function lu(e){if(e.tree.projects.length===0)return wn(e.canEdit,e.caps.spatial,"folder-kanban");const t=Vo(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(p=>[p.id,p])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(p=>[p.name,...p.deviceIds.map(r=>a.get(r)?.name??"")].some(r=>r.toLowerCase().includes(n))),l=s.filter(p=>p.track==="mesh_auto"),i=s.filter(p=>p.track==="cloud_biz"),c=s.find(p=>p.id===e.selectedGroupId)??s[0],u=p=>{const r=p.map(m=>a.get(m)?.name??m).slice(0,3);return r.length===0?"暂未编排成员设备":`${r.join("、")}${p.length>3?` 等 ${p.length} 台`:""}`},y=p=>{const r=p.deviceIds.map(b=>a.get(b)),m=p.track==="mesh_auto"&&p.groupType.includes("灯")&&!r.some(b=>b?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${p.id===c?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(p.id)}" aria-expanded="${p.id===c?.id}">${o(p.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(p.groupType)}</span>
          ${m?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${p.deviceIds.length} 台成员 · ${r.filter(b=>!b||b.connectivity!=="online").length} 台待检查 ｜ ${o(u(p.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(p.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${qc("dep-group-"+p.id,p.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(p.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(p.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${o(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${Hn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:l.map(y).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${i.length}）</span>
            ${Hn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(y).join("")}
        </div>
      </section>
    </div>
    ${c?`<section class="dep-section-card"><h3>${o(c.name)} · 成员</h3>${c.deviceIds.map(p=>{const r=a.get(p);return r?`<div class="pacom-setting-row"><span>${o(r.name)} <small>${o(Ca(r.connectivity,!!r.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(p)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function ru(e){if(e.tree.projects.length===0)return wn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&$n(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!$n(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${ti("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?kc(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(c=>c.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function ks(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(c=>c.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function fn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function cu(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:fn(e,"bName"),area:fn(e,"bArea"),usage:fn(e,"bUsage"),address:fn(e,"bAddress"),description:fn(e,"bDescription"),above:fn(e,"bAbove"),below:fn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="deferred"||a==="whole"||a==="selected"?a:"",selectedFloors:fn(e,"bSelectedFloors"),imageUrl:t}}function fr(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl!==void 0&&e.imageUrl!==(t.imageUrl??"")&&(s.imageUrl=e.imageUrl);for(const l of["usage","address","description"]){const i=e[l].trim();i!==(t[l]??"").trim()&&(s[l]=i)}return s}function Ao(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function du(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const so=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,pu={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Is=e=>`left:${e.x*100}%;top:${e.y*100}%`;function uu(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const c=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:c,history:[],selected:-1,cursor:c.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:c,devices:u,canWrite:y}=l;if(!i.plan)return"";const p=e.get(i.id),r=p&&y(p.id)?p:void 0,m=c.find(v=>v.id===t.get(i.id)),b=Wn(i),j=!!(r&&(r.conflict||!du(r,l))),x=!!r&&!j,C=c.filter(v=>v.outline).length,f=r?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${r?`<strong role="heading" aria-level="3">${r.id?"编辑功能区":"绘制功能区"}</strong>`:`${c.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${c.length}）</option>
            ${c.map(v=>`<option value="${o(v.id)}"${v.id===m?.id?" selected":""}>${o(v.name)}${v.outline?bo(v,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${m&&y(m.id)?`<button type="button" class="pacom-btn" data-zone-edit${b?" disabled":""}>${m.outline?bo(m,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${y()?`<button type="button" class="pacom-btn" data-zone-new${b?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${x?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(r.name)}"${f}></label>
        <label class="dep-boundary-field"><span>功能区用途</span><select class="pacom-select" data-zone-type${f}>${Object.entries(co).map(([v,k])=>`<option value="${v}"${r.category===v?" selected":""}>${k}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${Xs(i,c,{selectedId:m?.id,omitId:x?r.id:void 0,action:r?void 0:"pick-zone",labels:!r})}
        ${u.filter(v=>v.floorId===i.id&&v.planPoint).map(v=>`<span class="dep-zone-device" data-zone-device="${o(v.id)}" style="${Is(v.planPoint)}" title="${o(v.name)}"></span>`).join("")}
        ${x?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${j?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${x?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${f}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${f}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${f}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${f}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${f}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${r.saving?"保存中…":"保存功能区"}</button></div>`:!j&&(b||C<c.length)?`<p class="pacom-row-sub">${b?"请先复核局部部署边界，再编辑功能区。":`本层有 ${c.length-C} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,c){const{floor:u,zones:y}=i,p=l.querySelector("[data-zone-workspace]");if(!p||p.dataset.zoneWorkspace!==u.id)return;const r=W=>p.querySelector(W),m=W=>{p.isConnected&&(p.outerHTML=n(i),s(l,i,c),l.querySelector(W)?.focus())},b=W=>{t.set(u.id,W),m("[data-zone-choice]")};r("[data-zone-search]")?.addEventListener("input",W=>{const Y=W.currentTarget.value.trim().toLowerCase();p.querySelectorAll("[data-zone-choice] option").forEach(J=>{J.hidden=!!J.value&&!J.text.toLowerCase().includes(Y)})}),r("[data-zone-choice]")?.addEventListener("change",W=>b(W.currentTarget.value)),p.querySelectorAll("[data-pick-zone]").forEach(W=>W.addEventListener("click",()=>b(W.dataset.pickZone)));const j=y.find(W=>W.id===t.get(u.id));r("[data-zone-new]")?.addEventListener("click",()=>{a(u),m("[data-zone-name]")}),r("[data-zone-edit]")?.addEventListener("click",()=>{a(u,j),m("[data-zone-name]")}),r("[data-zone-remove]")?.addEventListener("click",()=>{j&&c.remove(j)}),r("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(u.id),m("[data-zone-choice]")}),r("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(u.id),await c.reload()});const x=e.get(u.id),C=r("[data-zone-canvas]");if(!x||!C)return;const f=x,v=r("[data-zone-vertex]"),k=r("[data-zone-save]"),g=r("[data-zone-name]"),U=r("[data-zone-type]"),z=r("[data-zone-drop-vertex]"),ae=r("[data-zone-insert]"),re=r("[data-zone-undo]"),L=r("[data-zone-handles]"),N=r("[data-zone-line]"),te=r("[data-zone-cursor]"),H=r("[data-zone-error]"),be=r("[data-zone-count]");function ne(W){N.setAttribute("points",Vi(W)),L.innerHTML=W.map((Y,J)=>`<i class="dep-zone-handle${J===f.selected?" is-selected":""}" style="${Is(Y)}"></i>`).join(""),te.style.cssText=Is(f.cursor)}function G(){ne(f.vertices);const W=f.insertAfter===void 0?"新增顶点":`在顶点 ${f.insertAfter+1} 后新增`;v.innerHTML=`<option value="-1">${W}</option>`+f.vertices.map((J,Ae)=>`<option value="${Ae}">顶点 ${Ae+1}</option>`).join(""),v.value=String(f.selected),z.disabled=f.saving||f.selected<0,ae.disabled=z.disabled||f.vertices.length>=zo,re.disabled=f.saving||!f.history.length,be.textContent=`${f.vertices.length} 个顶点`;const Y=Jc(u,y,f.vertices,f.id);H.textContent=f.error||(f.vertices.length>=3?Y:""),H.hidden=!H.textContent,k.disabled=f.saving||!f.name.trim()||!!Y}function ke(W,Y){f.history.push(f.vertices),f.vertices=W,Ao(f,Y),f.error="",G()}function Be(W){if(!f.saving)if(f.cursor=W,f.selected>=0){const Y=f.vertices[f.selected];(Y.x!==W.x||Y.y!==W.y)&&ke(f.vertices.map((J,Ae)=>Ae===f.selected?W:J),f.selected)}else if(f.vertices.length<zo){const Y=[...f.vertices];Y.splice(f.insertAfter===void 0?Y.length:f.insertAfter+1,0,W),ke(Y,-1)}else f.error=`最多可绘制 ${zo} 个顶点。`,G()}const Ce=W=>{const Y=C.getBoundingClientRect();return{x:so((W.clientX-Y.left)/Y.width),y:so((W.clientY-Y.top)/Y.height)}};let _;C.addEventListener("pointerdown",W=>{if(W.button!==0||f.saving||_)return;W.preventDefault(),C.focus({preventScroll:!0});const Y=Ce(W),J=C.getBoundingClientRect();let Ae=-1,De=W.pointerType==="touch"?13:8;f.vertices.forEach((Qe,se)=>{const me=Math.hypot((Y.x-Qe.x)*J.width,(Y.y-Qe.y)*J.height);me<De&&(Ae=se,De=me)}),Ae>=0&&Ao(f,Ae),_={id:W.pointerId,vertex:Ae,x:W.clientX,y:W.clientY},C.setPointerCapture(W.pointerId),G()}),C.addEventListener("pointermove",W=>{if(_?.id!==W.pointerId||_.vertex<0)return;const Y=Ce(W);ne(f.vertices.map((J,Ae)=>Ae===_.vertex?Y:J))}),C.addEventListener("pointerup",W=>{if(_?.id!==W.pointerId)return;const Y=Math.hypot(W.clientX-_.x,W.clientY-_.y)>2;_.vertex<0||Y?Be(Ce(W)):G(),_=void 0}),C.addEventListener("pointercancel",()=>{_=void 0,G()}),C.addEventListener("keydown",W=>{if(f.saving)return;const Y=pu[W.key];if(Y){W.preventDefault();const J=W.shiftKey?.05:.01;f.cursor={x:so(f.cursor.x+Y[0]*J),y:so(f.cursor.y+Y[1]*J)},te.style.cssText=Is(f.cursor)}else(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),Be({...f.cursor}))}),v.addEventListener("change",()=>{Ao(f,Number(v.value)),G(),C.focus()}),g.addEventListener("input",()=>{f.name=g.value,G()}),U.addEventListener("change",()=>{f.category=U.value}),ae.addEventListener("click",()=>{const W=f.selected,Y=f.vertices[W],J=f.vertices[(W+1)%f.vertices.length];Ao(f,-1),f.insertAfter=W,f.cursor={x:so((Y.x+J.x)/2),y:so((Y.y+J.y)/2)},G(),C.focus()}),z.addEventListener("click",()=>{ke(f.vertices.filter((W,Y)=>Y!==f.selected),-1),C.focus()}),re.addEventListener("click",()=>{f.vertices=f.history.pop(),Ao(f,-1),f.error="",G(),C.focus()}),k.addEventListener("click",async()=>{if(!(k.disabled||f.saving)){f.saving=!0;for(const W of p.querySelectorAll("input,select,button"))W.disabled=!0;k.textContent="保存中…";try{const W=await c.save({id:f.id,name:f.name.trim(),category:f.category,floorId:u.id,expectedRevision:f.revision,drawing:{vertices:structuredClone(f.vertices),expectedPlanVersion:f.planVersion,expectedBoundaryRevision:f.boundaryRevision}});e.get(u.id)===f&&e.delete(u.id),t.set(u.id,W.id),c.saved(W)}catch(W){f.saving=!1,f.conflict=[404,409,412].includes(Number(W?.status))||/^(404|409|412) /.test(String(W instanceof Error?W.message:W)),f.error=(W instanceof Error?W.message:String(W)).replace(/^\d{3} [A-Z_]+: /,""),p.isConnected?m(f.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===u.id&&await c.reload()}}}),G()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const js=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function Mc(e,t){const a=e.map(({x:i,y:c})=>`${i*1e3},${c*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:c})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${c*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function Ps(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Oi(e.vertices))}function gr(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function _c(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function mu(e,t){if(!_c(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="局部部署边界图纸。方向键移动，回车添加顶点。">${Mc(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Ps(t)?"":" disabled"}>${t.saving?"保存中…":"保存边界"}</button>
    </div>
  </div>`}function fu(){const e=new Map;function t(n,s,l=!1){const i=n.managementBoundary,c=s?e.get(n.id):void 0,u=Wn(n),y=i?.mode==="partial";if(l){if(!s||!n.plan)return"";const r=u?"复核局部部署边界":y?"编辑局部部署边界":"设置局部部署边界";return`<button type="button" class="pacom-square-icon-btn" popovertarget="dep-floor-tools" aria-label="楼层图更多操作">${je("more-horizontal",16)}</button>
        <div popover="auto" id="dep-floor-tools" class="dep-action-popover" role="group" aria-label="楼层图操作"><button type="button" class="pacom-btn" data-boundary-tool>${r}</button></div>`}const p=`data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${i?.revision??0}"`;return!c&&!y?s&&n.plan?`<div hidden ${p}></div>`:"":`<section class="pacom-settings-card dep-boundary-panel" ${p} aria-label="局部部署边界">
      <div class="dep-boundary-heading">
        <div><h3>局部部署边界</h3>${y?`<p class="pacom-row-sub">${o(i.areaName)}</p>`:""}</div>
        ${u&&!c&&s?'<button type="button" class="pacom-btn" data-boundary-open>复核边界</button>':""}
      </div>
      ${u&&!c?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${c?mu(n,c):""}
    </section>`}function a(n,s,l,i){const c=n.querySelector("[data-floor-management-boundary]");if(!c||c.dataset.floorManagementBoundary!==s.id||!l)return;function u(ae){c?.isConnected&&(c.outerHTML=t(s,l),a(n,s,l,i),ae&&n.querySelector(ae)?.focus())}const y=n.querySelector("[data-boundary-tool]"),p='[popovertarget="dep-floor-tools"]',r=()=>{y?.closest("[popover]")?.hidePopover();const ae=e.get(s.id);if(ae){ae.saving||c?.querySelector("[data-boundary-mode], [data-boundary-reset]")?.focus();return}e.set(s.id,gr(s)),u("[data-boundary-mode]")};y&&(y.onclick=r),c.querySelector("[data-boundary-open]")?.addEventListener("click",r),c.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,gr(s)),u("[data-boundary-mode]")}),c.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),u(p)});const m=e.get(s.id);if(!m||!_c(s,m))return;const b=m,j=c.querySelector("[data-boundary-canvas]"),x=c.querySelector("[data-boundary-save]"),C=c.querySelector("[data-boundary-undo]"),f=c.querySelector("[data-boundary-count]"),v=c.querySelector("[data-boundary-error]");let k=b.vertices.at(-1)??{x:.5,y:.5},g=!1;function U(){j&&(j.innerHTML=Mc(b.vertices,g?k:void 0)),x&&(x.disabled=!Ps(b)),C&&(C.disabled=!b.vertices.length||b.saving),f&&(f.textContent=`${b.vertices.length} 个顶点`),v&&(v.textContent=b.error,v.hidden=!b.error)}function z(ae){b.saving||(b.vertices.length>=zo?b.error=`边界最多可添加 ${zo} 个顶点。`:(b.vertices.push(ae),b.error=b.vertices.length>=3&&!Oi(b.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),U())}c.querySelector("[data-boundary-mode]")?.addEventListener("change",ae=>{b.mode=ae.currentTarget.value==="whole"?"whole":"partial",b.error="",u("[data-boundary-mode]")}),c.querySelector("[data-boundary-name]")?.addEventListener("input",ae=>{b.areaName=ae.currentTarget.value,x&&(x.disabled=!Ps(b))}),c.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{b.vertices=[],b.error="",U(),j?.focus()}),C?.addEventListener("click",()=>{b.vertices.pop(),b.error=b.vertices.length>=3&&!Oi(b.vertices)?"请继续调整边界顶点。":"",U(),C.disabled&&j?.focus()}),j?.addEventListener("click",ae=>{const re=j.getBoundingClientRect();!re.width||!re.height||(k={x:js((ae.clientX-re.left)/re.width),y:js((ae.clientY-re.top)/re.height)},z(k))}),j?.addEventListener("focus",()=>{g=!0,U()}),j?.addEventListener("blur",()=>{g=!1,U()}),j?.addEventListener("keydown",ae=>{if(b.saving)return;if(ae.key==="Enter"||ae.key===" "){ae.preventDefault(),z({...k});return}const L={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ae.key];if(!L)return;ae.preventDefault();const N=ae.shiftKey?.05:.01;k={x:js(k.x+L[0]*N),y:js(k.y+L[1]*N)},U()}),x?.addEventListener("click",async()=>{if(!Ps(b))return;b.saving=!0,u();let ae;try{ae=await i({floorId:s.id,expectedPlanVersion:b.expectedPlanVersion,expectedBoundaryRevision:b.expectedBoundaryRevision,boundary:b.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:b.areaName.trim(),vertices:structuredClone(b.vertices)}}),e.get(s.id)===b&&e.delete(s.id)}catch(H){b.error=(H instanceof Error?H.message:String(H)).replace(/^\d{3} [A-Z_]+: /,""),b.saving=!1}const re=n.querySelector("[data-floor-management-boundary]");if(!re||re.dataset.floorManagementBoundary!==s.id)return;const L=Number(re.dataset.boundaryPlanVersion),N=Number(re.dataset.boundaryRevision);if(L!==b.expectedPlanVersion||N!==b.expectedBoundaryRevision&&N!==ae?.managementBoundary?.revision)return;const te=ae??s;re.outerHTML=t(te,l),a(n,te,l,i),n.querySelector(ae?p:"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function vr(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=La(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Pn(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Di(){return{imageSequence:0,readingImage:!1,saving:!1}}const gu="pacom.web.deployState.v2";function vu(e){try{if(ta.tab){const t=ta.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function bu(e,t,a,n,s,l=new Map){let i=a;const c=Wd(t),u=fu(),y=uu(),p=[gu,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),r=vu(p),m=new URLSearchParams(window.location.hash.split("?")[1]??"");let b=m.get("space")??"",j=m.get("spaceFloor")??"",x=m.get("drawing")==="1",C=".pacom-path-trigger",f="",v,k,g,U,z=m.get("view")==="list"?"list":m.get("view")==="plan"?"plan":void 0,ae=!1;const re=new Map(Object.entries(r.previewFloors??{})),L=()=>JSON.stringify([it,st]),N=m.get("sec"),te=m.get("floor");let H=N?N==="floorplan"||N==="devices"?"device_marking":N==="inventory"?"device_list":N==="groups"?"device_groups":N==="network"||N==="network_topo"?"device_network":N==="connections"?"connections":N==="overview"||N==="acceptance"?"acceptance":"project_config":r.activeNav??"project_config";const be=i.scope.deploymentAccess==="project-directory";be&&(H="project_config");let ne=N==="floors"?"floor":N==="buildings"?"building":!N&&r.projectDrill?r.projectDrill:"overview",G=cn();const ke=$o();let Be;const Ce=new Map;for(const[w,E]of Object.entries(r.directories??{})){if(!E||!["cards","list","map"].includes(E.mode))continue;const ue=["default","name-asc","name-desc","count-asc","count-desc"],X=E.sort==="reverse"?"name-desc":E.sort==="name"?"name-asc":E.sort;Ce.set(w,{mode:E.mode,sort:ue.includes(X)?X:"default",layer:E.layer==="satellite"?"satellite":"street",view3d:E.view3d===!0,selectedId:typeof E.selectedId=="string"?E.selectedId:void 0,scrollTop:Number.isFinite(E.scrollTop)?E.scrollTop:0})}const _=history.state?.catalogReturn;let W=!0,Y,J,Ae,De,Qe=!1,se=!0,me=H;const Ne=[p,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let we,D=!1,P="";try{const w=JSON.parse(ta.tab.getItem(Ne)??"null");typeof w?.id=="string"&&typeof w.name=="string"&&(we=w)}catch{}let ie=we?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),B=Ha(ie,i.scope);function _e(w,E){const{scope:ue}=i;if(be||i.role!=="org_admin"||ue.allowedZoneIds?.length)return!1;const X=new Set(ue.allowedProjectIds),Pe=new Set(ue.allowedBuildingIds),Ue=new Set(ue.allowedFloorIds);if(!w&&!E&&ie.projects.some(Ke=>!X.has(Ke.id)))return!1;const rt=ie.buildings.filter(Ke=>(!w||Ke.id===w)&&(!E||Ke.projectId===E));if(rt.some(Ke=>!X.has(Ke.projectId)||!Pe.has(Ke.id)))return!1;const at=new Set(rt.map(Ke=>Ke.id));return ie.floors.every(Ke=>!at.has(Ke.buildingId)||Ue.has(Ke.id))}function Ye(){const w=new Set(B.floors.map(E=>E.id));for(const E of l.keys())(!i.scope.canEditDeployment||!w.has(E))&&l.delete(E)}Ye();let S=[];const Q=new Map;let oe={},ge={};const de=new Map;let ye=[],O={};const A=()=>({version:0,dirty:!0,lastSyncedAt:null});let ve=A(),F={};const le=new Map,Fe=new Set,mt=new Set,nt=new Set;let dt=[],I=[],T=[],V=new Set,Z=[],fe={},Me={},Re={},Ve={},gt=new Set;const St=new Map;let ut=0,Ze=!1;const zt=m.get("scope"),Gt=ud()?G.level==="all-projects"?G:{level:"project",projectId:G.projectId}:void 0,wt=zt?nl(zt):Gt??r.workScope,Ct=wt&&wt.level!=="all-projects"&&!B.projects.some(w=>w.id===wt.projectId)?{level:"all-projects"}:wt;G=un(B,Ct,r.activeProjectId);const Ot=te&&B.projectSpaces?.find(w=>w.floors.some(E=>E.id===te));Ot&&(N==="floors"||N==="projects"||!N)&&(H="project_config",ne="overview",G={level:"project",projectId:Ot.projectId},b=Ot.id,j=te);const Vt=r.reviewScope,xa=G.level!=="all-projects"&&Vt&&Vt.level!=="all-projects"&&Vt.projectId===G.projectId;let Wt=!(zt&&(H==="acceptance"||H==="connections"))&&xa?un(B,Vt):G;(H==="connections"||H==="acceptance")&&(G=Wt),!zt&&!te&&H==="project_config"&&!N&&r.projectLocation?.projectId!==(G.level==="all-projects"?"":G.projectId)&&(ne="overview");const Za=G.level!=="all-projects"?G.projectId:"",Pa=G.level==="building"||G.level==="floor"?G.buildingId:"",Ta=G.level==="floor"?G.floorId:"",Ft=te?B.floors.find(w=>w.id===te):null,aa=Ft?B.buildings.find(w=>w.id===Ft.buildingId):null,ya=!!(te&&!Ot&&(!aa||!B.projects.some(w=>w.id===aa.projectId)));ya&&(H="project_config",ne="overview");let it=ya?"":aa?.projectId??Za,st=(ya?void 0:aa?.id)??(Pa&&B.buildings.some(w=>w.id===Pa&&w.projectId===it)?Pa:r.activeBuildingId&&B.buildings.some(w=>w.id===r.activeBuildingId&&w.projectId===it)?r.activeBuildingId:B.buildings.find(w=>w.projectId===it)?.id??""),ot=(ya?void 0:Ft?.id)??(Ta&&B.floors.some(w=>w.id===Ta&&w.buildingId===st)?Ta:r.activeFloorId&&B.floors.some(w=>w.id===r.activeFloorId&&w.buildingId===st)&&ne==="floor"&&H==="project_config"?r.activeFloorId:"");Ft&&aa&&!ya&&(G={level:"floor",projectId:aa.projectId,buildingId:aa.id,floorId:Ft.id},(H==="connections"||H==="acceptance")&&(Wt=G)),!ya&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&Sa(G);let Ba="all",qa="",Ga=r.projectLocation;const ce=new Map;let Se=!b&&_?.path===window.location.hash&&typeof _.origin=="string"?{selector:_.origin,scrollTop:_.scrollTop}:void 0,$e=!1,Ie=!1,pe=!1,$=m.get("tab")==="docs"?"docs":"zones",M=null,K="device",he="",xe="",Ge="all",Je=!1,ct=!1,ft="binding",Oe=null,qe=null;const He=new Map;let Xe=!1,bt=!1,$t=1,Pt=0,fa=0,Sn=m.get("tab")==="topology"?"topology":"list",ml="",ai=null,wo="",Qo="all",ni="all",fl="mesh",oi=[],es=m.get("tab")==="topology"?"topology":"list",dn="",xn="all",ka=null,ga=null,si=null,va=!1,So=m.get("tab")==="history"?"history":"checks",gl="all",ba=null,Bt="",Kt=null,kn=!we&&m.get("new")==="project"&&i.scope.canEditDeployment&&c.spatial;if(m.has("new")){const w=new URL(window.location.href);m.delete("new");const E=m.toString();w.hash="deployment"+(E?"?"+E:""),history.replaceState(history.state,"",w)}let In=kn?_i():void 0,Vn;kn&&(it=st=ot="",G=Sa({level:"all-projects"}),H="project_config",ne="overview");let jt=Di(),Zn=!1,ts=!1,Ka=null,Ra=null,as=!1,ii=null,jn=!1,xo=!1,Ia=[],En=!1,ko=[];const Io=r.markingOrigin;if(H==="device_marking"&&(!N||te===r.activeFloorId)&&Io?.userId===i.userId&&Io.orgId===t.getActiveOrganizationId?.()&&Io.level==="floor"&&Io.projectId===it){const w=ks(B,Io,it),E=B.floors.find(ue=>ue.id===w.floorId&&i.scope.allowedFloorIds.includes(ue.id));E&&(Kt={nav:"project_config",label:`${E.name} 配置`,projectOrigin:w})}let jo=null,Ya=new Set,Gn=null,ns=!1,Yt=null,Eo=null,Kn=null,Ln=!1,Lo="",li=0,ri,os;const ss=new Set,Yn=new Set;let Dt=null,Xn=!1,Co="",is=null,Zt=null,Xa=null,Lt="",sa="",Cn,pn=null;function Qt(w){sa="",pn=null,H==="device_marking"?(xe=w,Lt=""):(Lt=w,xe="")}function At(w,E=null){Lt="",xe="",sa=la(w),pn=E}let Et=!1,ls;function rs(w=!1){if(H==="project_config"&&(Ga=it?ks(B,{level:ne,projectId:it,buildingId:st,floorId:ot},it):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const E={project_config:ne==="building"?"buildings":ne==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},ue=new URLSearchParams({sec:E[H]});G.level==="floor"?ue.set("floor",G.floorId):ue.set("scope",oa(G)),H==="project_config"&&ne!=="overview"&&z&&ue.set("view",z),b&&H==="project_config"&&(ue.set("space",b),j&&ue.set("spaceFloor",j),x&&ue.set("drawing","1")),ne==="floor"&&H==="project_config"&&$==="docs"&&ue.set("tab","docs"),(H==="device_list"&&Sn==="topology"||H==="connections"&&es==="topology")&&ue.set("tab","topology"),H==="acceptance"&&So==="history"&&ue.set("tab","history");const X="#deployment?"+ue;X!==ls&&X!==window.location.hash&&(ls&&!w?history.pushState({...history.state,deploymentScopeRoute:X},"",X):history.replaceState(history.state,"",X)),ls=X}try{ta.tab&&ta.tab.setItem(p,JSON.stringify({previewFloors:Object.fromEntries(re),directories:Object.fromEntries(Ce),activeNav:H,projectDrill:ne,activeProjectId:it,activeBuildingId:st,activeFloorId:ot,projectLocation:Ga,workScope:G,reviewScope:Wt,markingOrigin:H==="device_marking"&&Kt?.projectOrigin?{...Kt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ha(w){if(!w){qe=null;return}const E=He.get(w.id);if(E){qe={...E.draft};return}const ue=S.filter(X=>X.category==="gateway");qe={deviceId:w.id,gatewayId:w.hardwareBinding?.gatewayId??(w.category==="gateway"?w.id:ue[0]?.id??""),protocol:w.hardwareBinding?.protocol??Ki[0],networkAddress:w.hardwareBinding?.networkAddress??"",portOrChannel:w.hardwareBinding?.portOrChannel??"",modbusUnitId:String(w.hardwareBinding?.modbusUnitId??""),physicalInstalled:w.physicalInstalled}}function $a(w){return[...B.floors.filter(E=>E.buildingId===w)].sort((E,ue)=>xs(ue.name)-xs(E.name))}function ci(w){if(!w)return"未分配功能区";const E=B.zones.find(X=>X.id===w);if(!E)return w;const ue=B.floors.find(X=>X.id===E.floorId);return!ue?.name||!E.name.toLowerCase().startsWith(ue.name.toLowerCase())?E.name:E.name.slice(ue.name.length).trimStart()||E.name}function vl(){([...e.querySelectorAll("[data-open-batch-modal]")].find(w=>w.getClientRects().length)??e.querySelector("[data-current-actions], [data-project-building-more], [data-bld-more]"))?.focus()}function cs(){Zt&&(Zn||Ra)?Zt=null:yt()}function yt(){if(!(En||jt.saving)){if(Dt){const w=Dt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(w)}"]`)?.focus({preventScroll:!0}))}(Zn||Ra)&&jt.catalogOrigin&&(Se={selector:jt.catalogOrigin}),jn&&(Ia=[],ko=[],queueMicrotask(vl)),Bt="",kn&&(Se={selector:"[data-open-new-proj]"}),kn=!1,In=void 0,jt=Di(),Zn=!1,ts=!1,Ka=null,Ra=null,as=!1,ii=null,jn=!1,jo=null,Gn=null,ns=!1,Yt=null,Eo=null,Kn=null,Ln=!1,li++,ri=void 0,Dt=null,Xn=!1,Co="",is=null,Zt=null}}function bl(){return!!(kn||Zn||ts||Ra||as||jn||jo||Gn||ns||Yt||Eo||Ln||Dt||is||Zt)}function ds(){if(H==="connections"||H==="acceptance"){G=Wt=un(B,Wt,it);return}if(H==="project_config"){if(!it){G={level:"all-projects"},ne="overview";return}const w=ks(B,{level:ne,projectId:it,buildingId:st,floorId:ot},it);w.level==="floor"?G={level:"floor",projectId:w.projectId,buildingId:w.buildingId,floorId:w.floorId}:w.level==="building"?G={level:"building",projectId:w.projectId,buildingId:w.buildingId}:G=un(B,void 0,w.projectId)}else G=un(B,G,it)}function Aa(w){const E=B.floors.find(Pe=>Pe.id===w);if(!E)return;ot&&ot!==E.id&&(Oe?St.set(ot,{selectedId:Oe,drawerOpen:ct,drawerTab:ft}):St.delete(ot)),ot=E.id,st=E.buildingId;const ue=B.buildings.find(Pe=>Pe.id===E.buildingId);ue&&(it=ue.projectId,G={level:"floor",projectId:ue.projectId,buildingId:ue.id,floorId:E.id});const X=St.get(E.id);X?(Oe=X.selectedId,ct=X.drawerOpen,ft=X.drawerTab):(Oe=null,ct=!1),bt=!1,M=null,$t=1,Pt=0,fa=0}function qo(){if(H!=="project_config")return;const w=ne==="building"?st:ne==="overview"?it||"all":"",E=e.querySelector("#deployment-content");if(w&&E){ce.set(w,E.scrollTop);const ue=Ce.get(oa(G));ue&&(ue.scrollTop=E.scrollTop)}}function hl(w){if(!w&&G.level==="all-projects"){it=st=ot="",ne="overview";return}const E=ks(B,w,it);it=E.projectId,st=E.buildingId??"",ot=E.floorId??"",ne=E.level,Se=E.level==="floor"?{selector:"[data-jump-floor-marking]"}:E.level==="building"?{selector:"[data-project-location-current]",scrollTop:ce.get(st)}:{selector:"[data-project-config-heading]",scrollTop:ce.get(it)}}async function _t(){if(be)return;const w=++ut,E=ot;if(!E){S=[],ye=[],O={},ve=A(),dt=[],I=[];return}let ue=null;const X=[],Pe=(We,It)=>{const{status:Ut,detail:ea}=La(It);X.push(Ut==="forbidden"?`无权查看${We}（403）`:`${We}加载失败：${ea}`)},[Ue,rt,at,Ke,vt,lt,xt,pt]=await Promise.all([t.getFloorDevices(E).catch(We=>(ue=We,null)),t.listLightMarkers?t.listLightMarkers(E).catch(We=>(Pe("照明灯点",We),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(E).catch(We=>(Pe("Mesh 角色",We),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(E).catch(We=>(Pe("边缘同步",We),A())):Promise.resolve(A()),t.listDeviceGroups?t.listDeviceGroups(E).catch(We=>(Pe("设备分组",We),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(E).catch(We=>(Pe("工程资料",We),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(E).catch(We=>(Pe("全层自检",We),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(E).catch(We=>(Pe("配置版本",We),"")):Promise.resolve("")]);if(w!==ut||E!==ot)return;if(ue!==null){const We=vr(ue,ln(B,E,!0));S=[],Q.delete(E),ge[E]=We,At(We.message??"设备列表加载失败")}else S=Fa(Ue??[],E,i.scope),Q.set(E,S),ge[E]={state:"loaded"},X.length>0&&At(X.join("；"));const Ee=new Set(S.map(We=>We.id));if(ye=rt.filter(We=>Ee.has(We.deviceId)&&We.floorId===E),O=Object.fromEntries(Object.entries(at).filter(([We])=>Ee.has(We))),ve=Ke,F[E]=Ke,dt=vt.filter(We=>We.floorId===E).map(We=>({...We,deviceIds:We.deviceIds.filter(It=>Ee.has(It))})).filter(We=>!i.scope.allowedZoneIds?.length||We.deviceIds.length>0),I=lt,pt?Me[E]=pt:delete Me[E],xt?Ve[E]=xt:delete Ve[E],le.clear(),t.getDeviceParams){const We=t.getDeviceParams.bind(t);await Promise.all(S.map(async It=>{try{if(!pt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Ut=await We(It.id);if(!nu(Ut))throw new Error("参数响应格式无效");w===ut&&le.set(It.id,{state:"loaded",values:Ut,signature:pt})}catch(Ut){w===ut&&le.set(It.id,{state:"error",message:"设备参数读取失败。"+la(Ut)})}}))}if(w!==ut||E!==ot)return;Oe&&!S.some(We=>We.id===Oe)&&(Oe=null,ct=!1,Xe=!1,qe=null);const et=S.find(We=>We.id===Oe);(!qe||qe.deviceId!==et?.id)&&ha(et)}let ps=0,di=0;async function qn(){if(be)return;const w=++di,E=G.level==="all-projects"?B.projects.map(X=>X.id):[G.projectId].filter(Boolean),ue=await Promise.allSettled(E.map(X=>t.listConnections(X)));w===di&&(T=[],V=new Set,ue.forEach((X,Pe)=>{const Ue=E[Pe];X.status==="fulfilled"?T.push(...X.value.filter(rt=>rt.projectId===Ue)):V.add(Ue)}))}async function Ja(){if(be)return;const w=++ps,E=G,ue=Ys(B,E),X=ue.flatMap(Ee=>$a(Ee.id)).filter(Ee=>E.level!=="floor"||Ee.id===E.floorId),Pe=H==="acceptance"||E.level==="floor",Ue=H==="device_groups"&&E.level!=="floor",rt=new Map;async function at(Ee,et,We){try{return await We}catch(It){const Ut=rt.get(Ee)??[];Ut.push(et+"读取失败。"+la(It)),rt.set(Ee,Ut);return}}const Ke=await Promise.all(ue.map(async Ee=>{const[et,We,It]=await Promise.all([at(Ee.id,"图纸变更",t.listPlanChangeAlerts?.(Ee.id)),Pe?at(Ee.id,"本期范围",t.listDeferredFloorIds?.(Ee.id)):void 0,Pe&&!i.scope.allowedZoneIds?.length?at(Ee.id,"交付证据",t.listDeliverySnapshotMeta?.(Ee.id)):void 0]);return{alerts:et,deferred:We??[],evidence:It}})),vt=async Ee=>{let et=null;const[We,It,Ut,ea,Rt,ca]=await Promise.all([t.getFloorDevices(Ee.id).catch(Qa=>(et=Qa,null)),Pe?at(Ee.id,"边缘同步",t.getEdgeSyncState?.(Ee.id)):void 0,Pe?at(Ee.id,"全层自检",t.getFloorFttRecord?.(Ee.id)):void 0,Pe&&pa(B,i.scope,Ee.id)?at(Ee.id,"交付批次",t.listDeliveryBatches(Ee.id)):void 0,Pe?at(Ee.id,"配置版本",t.getFloorCurrentSignature?.(Ee.id)):void 0,Ue?at(Ee.id,"设备分组",t.listDeviceGroups?.(Ee.id)):void 0]);return{id:Ee.id,devices:We,deviceError:et,sync:It,ftt:Ut,deliveries:ea??[],signature:Rt,floorGroups:ca}},lt=[];for(let Ee=0;Ee<X.length;Ee+=4){if(w!==ps)return;lt.push(...await Promise.all(X.slice(Ee,Ee+4).map(vt)))}if(w!==ps)return;de.clear(),Q.clear(),ge={},F={},Ve={},Re={},gt=new Set,fe={},Me={};const xt=new Map;for(const Ee of Ke){Object.assign(Re,Ee.alerts),Object.assign(fe,Ee.evidence);for(const et of Ee.deferred)gt.add(et)}oe={};const pt=[];for(const Ee of X){const et=[...rt.get(Ee.buildingId)??[],...rt.get(Ee.id)??[]];et.length&&(oe[Ee.id]=et.join("；"),pt.push(ln(B,Ee.id,!0)+"："+oe[Ee.id]))}for(const Ee of lt){if(Ee.deviceError!==null||Ee.devices===null){const et=vr(Ee.deviceError,ln(B,Ee.id,!0));ge[Ee.id]=et,pt.push(et.message??"设备列表加载失败")}else Q.set(Ee.id,Fa(Ee.devices,Ee.id,i.scope)),ge[Ee.id]={state:"loaded"};Ee.floorGroups&&de.set(Ee.id,Ee.floorGroups.length),Ee.sync&&(F[Ee.id]=Ee.sync),Ee.ftt&&(Ve[Ee.id]=Ee.ftt),Ee.signature&&(Me[Ee.id]=Ee.signature);for(const et of Ee.deliveries)et.floorId===Ee.id&&xt.set(et.id,et)}pt.length>0&&At(pt.join("；")),Z=[...xt.values()].sort((Ee,et)=>et.frozenAt.localeCompare(Ee.frozenAt))}async function Xt(w,E,ue=!1,X=!1){sa="",pn=null;const Pe=!!(E||X||v),Ue=Pe?await t.getSession():await t.getSession().catch(()=>null);if(Pe&&!Ue)throw Error("当前机构授权尚未同步");if(Ue&&(Ue.userId!==i.userId||Ue.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const rt=await t.getSpatialTree();if(Et)return;const at=Ha(rt,(Ue??i).scope);if(E&&!at.projects.some(Ke=>Ke.id===E.id))throw Error("当前授权空间尚未返回新项目");if(ue&&g){const{record:Ke,floors:vt,changed:lt}=g,xt=at.buildings.find(Ee=>Ee.id===Ke.id&&Ee.projectId===Ke.projectId),pt=xt?.updatedAt&&Ke.updatedAt&&Date.parse(xt.updatedAt)>Date.parse(Ke.updatedAt);if(!xt||vt.some(Ee=>!at.floors.some(et=>et.id===Ee&&et.buildingId===Ke.id))||!pt&&lt.some(Ee=>(xt[Ee]??"")!==(Ke[Ee]??"")))throw Error("当前授权空间尚未返回已保存的楼宇资料")}if(Ue&&(i=Ue,(E||w||ue||X)&&s?.(Ue)),ie=rt,B=at,Ye(),E?(H="project_config",ne="overview",it=E.id,st=ot="",G=Wt=Sa({level:"project",projectId:E.id}),Lt=`已创建项目「${E.name}」。`,Se={selector:"[data-space-create-menu]"}):X&&(it=st=ot="",G=Sa({level:"all-projects"}),H="project_config",ne="overview",Lt="",Se={selector:B.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),w?.kind==="project"&&w.fromCatalog){it=st=ot="",G=Sa({level:"all-projects"});const Ke=qi(ia()),vt=Ke[Math.min(w.index,Ke.length-1)],lt=Ce.get("all");lt&&(lt.selectedId=vt?.project.id),Se={selector:vt?hs(vt.project.id):"[data-open-new-proj]"}}else if(w?.kind==="project")it=B.projects[Math.min(w.index,B.projects.length-1)]?.id??"",Se={selector:it?".pacom-path-trigger":"[data-open-new-proj]"};else if(w?.kind==="building"){const Ke=B.buildings.filter(lt=>lt.projectId===it),vt=Ke[Math.min(w.index,Ke.length-1)];Se={selector:vt?`[data-drill-building="${CSS.escape(vt.id)}"]`:"[data-space-create-menu]"}}if(B.projects.length===0)it="",st="",ot="",ne="overview";else{it&&!B.projects.some(lt=>lt.id===it)&&(it="",ne="overview");const Ke=B.buildings.filter(lt=>lt.projectId===it);Ke.some(lt=>lt.id===st)||(st=Ke[0]?.id??"",ne!=="overview"&&(ne="overview"),ot=""),(st?$a(st):[]).some(lt=>lt.id===ot)||(ot="",ne==="floor"&&(ne=st?"building":"overview"))}if(ds(),await Promise.all([qn(),Ja()]),await _t(),w&&(Cn=void 0),ue&&(v=void 0,g=void 0),E||X){we=void 0;try{ta.tab.removeItem(Ne)}catch{}}ee()}async function pi(){if(!(v==="reading"||Et)){v="reading",ee();try{k?await xi(k.projectId):await Xt(void 0,void 0,!0)}catch{if(Et)return;v="retry",ee(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}}async function us(w,E=!1){if(!D){D=!0,we={id:w.id,name:w.name},P="正在读取当前机构的授权项目…";try{ta.tab.setItem(Ne,JSON.stringify(we))}catch{}ee();try{await Xt(void 0,E?void 0:w,!1,E)}catch{if(!e.isConnected)return;P=E?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{D=!1,e.isConnected&&we&&(Lt="",Se={selector:"[data-reload-created]"},ee())}}}async function ui(w){try{await Xt(w)}catch{if(!e.isConnected)return;Cn=w,Se={selector:"[data-reload-after-deletion]"},ee()}}const yl=w=>{if(!document.body.contains(e)){ki();return}if(!(w.isComposing||w.keyCode===229)&&!((U?.open||e.querySelector(".sp-dialog:modal"))&&w.key==="Escape")){if(w.key==="Escape"){const E=e.querySelector(".dep-action-popover:popover-open");if(E){w.preventDefault(),E.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(E.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&w.preventDefault(),jt.saving)return;Xa?(Xa=null,ee()):bl()?(cs(),ee()):va||ga?(va=!1,ga=null,ee()):Qe?(Qe=!1,ee(),e.querySelector(".pacom-path-trigger")?.focus()):bt?(bt=!1,ee()):ct&&Ll();return}Zp(w,e)}},mi=w=>{if(!document.body.contains(e)){document.removeEventListener("click",mi);return}const E=w.target;va&&!E?.closest(".dep-more-wrap")&&(va=!1,ee()),ga&&!E?.closest(".dep-conn-ops")&&(ga=null,ee()),Qe&&!E?.closest('[data-role="global-space-wrap"]')&&(Qe=!1,ee())};function ms(){const w=e.querySelector('[data-role="dep-viewport"]');w&&(w.style.transform=`translate(${Pt}px, ${fa}px) scale(${$t})`);const E=e.querySelector('[data-role="dep-zoom-label"]');E&&(E.textContent=`${Math.round($t*100)}%`)}let An,fi=!1;function Mn(w){return w.kind==="connection_probe"?H==="connections"&&ro(T,G,i.scope).some(E=>E.id===w.objectId&&E.projectId===w.projectId):w.kind==="floor_test"&&H==="acceptance"?Bn(ia()).some(E=>E.id===w.floorId):it===w.projectId&&ot===w.floorId}async function Jn(w,E,ue,X,Pe=!1){if(fi||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const Ue=w==="connection_probe"?ro(T,G,i.scope).find(Ke=>Ke.id===E):void 0;if(w==="connection_probe"&&!Ue)return;const rt=Ue?.projectId??B.buildings.find(Ke=>Ke.id===B.floors.find(vt=>vt.id===X)?.buildingId)?.projectId;if(!rt||!i.scope.allowedProjectIds.includes(rt)||X&&!i.scope.allowedFloorIds.includes(X))return;const at=Pe?An?.request:{requestId:crypto.randomUUID(),kind:w,objectId:E,projectId:rt,floorId:X,deviceIds:ue};if(!(!at||!Mn(at))){fi=!0,Pe||(An=void 0),sa="",Lt="",ee();try{if(w==="floor_test"&&(!X||!pa(B,i.scope,X)))throw new Error("全层自检需要完整楼层权限。");if(w==="floor_test"&&X&&!Pe&&(at.configSignature=await t.getFloorCurrentSignature?.(X),!at.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Et||!Mn(at))return;const Ke=Pe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(at.requestId,at):await t.runDeploymentDiagnostic(at),vt=Br(at,Ke,t.mode);if(Mn(at)){An={request:at,receipt:Ke};const xt=`${t.mode==="demo"?"演示回执":"设备回执"}：${vt.confirmed} 已确认、${vt.waiting} 待回读、${vt.failed} 失败。`;vt.failed?At(xt):Qt(xt)}if(w==="floor_test"&&X&&vt.total&&vt.confirmed===vt.total&&t.recordFloorFttPass){if(Et||!Mn(at))return;const lt=at.configSignature,xt=await t.getFloorCurrentSignature?.(X);if(!xt||!lt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Et||!Mn(at))return;if(lt!==xt)throw new Error("楼层配置已变化，请重新发起全层自检");const pt=await t.recordFloorFttPass(X,vt.total,{requestId:at.requestId,configSignature:lt});(Bn(ia()).some(Ee=>Ee.id===X)||ot===X)&&(Ve[X]=pt)}}catch(Ke){Mn(at)&&At(`未取得有效设备回执。${la(Ke)}`)}finally{fi=!1,ee()}}}function $l(w){Jn("device_test",w.id,[w.id],w.floorId)}async function wl(w){const E=Q.get(w)??[],ue=go(ia(),w);if(ue.deferred||ue.blockers.some(X=>!X.includes("FTT"))||!E.length||F[w]?.dirty||E.some(X=>!X.planPoint||!X.physicalInstalled||!X.hardwareBinding||X.connectivity!=="online")){At("请先完成本层标记、绑定、现场复核、入网与配置同步。"),ee();return}await Jn("floor_test",w,E.map(X=>X.id),w)}function Dc(){const w=S.filter($n),E=[],ue=w.filter(lt=>lt.connectivity==="offline"),X=w.filter(sl),Pe=w.filter(lt=>lt.connectivity==="online"),Ue=w.filter(lt=>!lt.planPoint),rt=w.filter(lt=>O[lt.id]?.proxy).length,at=w.filter(lt=>O[lt.id]?.relay).length,Ke=w.length?at/w.length:0;w.length===0?E.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ue.length>0&&ue.forEach(lt=>E.push({level:"fail",title:`无线节点不可达：${lt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:lt.id})),X.length>0&&E.push({level:"warn",title:`尚有 ${X.length} 台无线节点待绑定入网`,detail:`${X.map(lt=>lt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:X[0]?.id}),ue.length===0&&X.length===0&&Pe.length>0&&E.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Pe.length} 台已绑定无线节点均正常响应心跳。`})),w.length>0&&rt<1?E.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):rt>0&&E.push({level:"ok",title:`代理节点配置合理（${rt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ke>.25&&w.length>=4&&E.push({level:"warn",title:`中继比例偏高（${Math.round(Ke*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Ue.length>0&&E.push({level:"warn",title:`尚有 ${Ue.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),oi=E;const vt=E.filter(lt=>lt.level!=="ok").length;Qt(`已完成无线蓝牙 Mesh 网络体检（检测 ${w.length} 台节点，在线 ${Pe.length} 台，待处理 ${vt} 项）。`),ee()}function Pc(){const w=ia(),E=Ke=>ln(B,Ke,!0);if(H==="acceptance"){if(Bn(w).some(et=>oe[et.id])||i.scope.allowedZoneIds?.length){At("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),ee();return}const Ke=Bn(w).filter(et=>!w.deferredFloorIds.has(et.id)),vt=Ke.filter(et=>ge[et.id]&&ge[et.id].state!=="loaded");if(vt.length>0){const et=vt.map(We=>ge[We.id]?.message??`${E(We.id)}：设备读取失败`).join("；");At(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${et}）。`),ee();return}const lt=[`[楼层部署汇总 - ${sr(w)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ke.map(et=>{const We=go(w,et.id),It=Gr(w,et.id,We);return[E(et.id),We.deferred?"本期不纳入（暂缓）":"纳入本期",We.planAlert?"换图待核对":We.hasPlan?`已就绪(v${et.plan?.planVersion??1})`:"待传底图",`${We.placedCount}/${We.deviceCount}`,`${We.boundVerifiedCount}/${We.deviceCount}`,`${We.onlineCount}/${We.deviceCount}`,We.deferred?"本期不纳入":We.deviceCount===0?"未部署":We.syncDirty?"待同步":"已同步",We.deferred?"不适用":We.deviceCount===0?"未部署":We.fttRecord?"已通过":"未自检",It.label,It.currentVersionTag||"—",We.blockers.join(" / ")||"无"].map(Ea).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ke.flatMap(et=>(Q.get(et.id)??[]).map(We=>[E(et.id),We.name,We.category,ci(We.logicalZoneId),We.planPoint?`${Math.round(We.planPoint.x*100)}%/${Math.round(We.planPoint.y*100)}%`:"未标记",We.hardwareBinding?`${We.hardwareBinding.protocol} ${We.hardwareBinding.networkAddress}`:"未绑定",We.physicalInstalled?"已复核":"待复核",Ca(We.connectivity,!!We.hardwareBinding).label].map(Ea).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Z.filter(et=>Ke.some(We=>We.id===et.floorId)).map(et=>{const We=bn(w,et),It=fe[et.id],Ut=It?.signedOffBy?`签收:${It.signedOffBy}`:It?.rejectedBy?`退回:${It.rejectedBy}`:"—";return[et.versionTag,E(et.floorId),`${et.verifiedCount}/${et.deviceCount}`,We.actionLabel,We.validityLabel,We.latestEffectiveVersion,et.frozenBy,Ut,et.frozenAt,et.note??""].map(Ea).join(",")})],xt=new Blob([`\uFEFF${lt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),pt=URL.createObjectURL(xt),Ee=document.createElement("a");Ee.href=pt,Ee.download=`pacom-deployment-checklist-${sr(w).replaceAll(" / ","-")}.csv`,Ee.click(),URL.revokeObjectURL(pt);return}const ue=H==="device_list"?Tr(w):S,X=(H==="device_list"&&G.level!=="floor"?Object.entries(ge):ot&&ge[ot]?[[ot,ge[ot]]]:[]).filter(([,Ke])=>Ke.state!=="loaded");if(X.length>0&&ue.length===0){At(`当前范围设备列表读取失败或无权查看，无法导出：${X.map(([,Ke])=>Ke.message).filter(Boolean).join("；")}`),ee();return}const Pe=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...ue.map(Ke=>[ln(B,Ke.floorId,!0),Ke.name,Ke.category,ci(Ke.logicalZoneId),Ke.planPoint?`${Math.round(Ke.planPoint.x*100)}%/${Math.round(Ke.planPoint.y*100)}%`:"未标记",Ke.hardwareBinding?`${Ke.hardwareBinding.protocol} ${Ke.hardwareBinding.networkAddress}`:"未绑定",Ke.physicalInstalled?"已复核":"待复核",Ca(Ke.connectivity,!!Ke.hardwareBinding).label].map(Ea).join(",")),...X.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...X.map(([Ke,vt])=>[E(Ke),vt.state==="forbidden"?"无权查看（403）":"读取失败",vt.message??""].map(Ea).join(","))]:[]],Ue=new Blob([`\uFEFF${Pe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),rt=URL.createObjectURL(Ue),at=document.createElement("a");at.href=rt,at.download="pacom-device-list.csv",at.click(),URL.revokeObjectURL(rt),X.length>0&&(At(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${X.map(([Ke])=>E(Ke)).join("、")}`),ee())}async function Tc(w){const E=B.buildings.find(X=>X.id===w);if(!E||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!_e(E.id)||E.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const ue=cl(E,$a(E.id),B.projectSpaces);for(const X of ue)await t.upsertFloor({buildingId:E.id,kind:X.kind,level:X.level,name:X.name,expectedBuildingPlan:{aboveFloors:E.aboveFloors,belowFloors:E.belowFloors,hasRoof:E.hasRoof}});return ue.length}function Bc(w,E){const ue=bn(ia(),w,E),X=[`[PACOM Station 单批交付快照 - ${w.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[w.versionTag,ue.actionLabel,ue.validityLabel,ue.latestEffectiveVersion,E.floorName,E.planVersion>0?`v${E.planVersion}`:"无底图",`v${E.edgeSyncVersion}`,`${w.verifiedCount}/${w.deviceCount}`,w.frozenBy,w.frozenAt,E.signedOffBy??"—",E.signedOffAt??"—",E.rejectedBy??"—",E.rejectReason??"—",E.signOffNote??w.note??""].map(Ea).join(","),"","[逐设备核验快照]",...E.snapshotSource==="legacy_missing"?[Ea("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...E.devices.map(at=>[at.name,at.category,at.zoneLabel,at.placed&&at.planX!==void 0&&at.planY!==void 0?`${Math.round(at.planX*100)}%/${Math.round(at.planY*100)}%`:at.placed?"已标记":"未标记",at.gatewayName??"—",at.bound?`${(at.protocol??"").toUpperCase()} ${at.address??""}`:"未绑定",at.portOrChannel??"—",at.paramsSummary??"默认参数",at.physicalInstalled?"已复核":"待复核",Ca(at.connectivity,at.bound).label].map(Ea).join(","))]],Pe=new Blob([`\uFEFF${X.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ue=URL.createObjectURL(Pe),rt=document.createElement("a");rt.href=Ue,rt.download=`pacom-snapshot-${w.versionTag}.csv`,rt.click(),URL.revokeObjectURL(Ue)}function Sl(){return G.level==="all-projects"?V.size:Number(V.has(G.projectId))}function Rc(){const w=ro(T,G,i.scope).filter(Ns).length,E=Sl(),X=(w?`当前范围有 ${w} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(E?`${E} 个项目的通道未能读取。`:""),Pe=(Ue,rt,at,Ke)=>`
      <button type="button" class="pacom-unified-item" aria-current="${H===Ue}" data-dep-nav="${Ue}" ${Ke&&at?`data-info-hint="${o(Ke)}"`:""}>
        ${rt?je(rt,16):""}
        <span>${ao[Ue].title}</span>
        ${at?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${at}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${Cn||we?'inert aria-disabled="true"':""}>
        ${Pe("project_config","layers")}
        ${be?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${H.startsWith("device_")&&!se}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${se}" aria-controls="dep-device-children" aria-label="${se?"收起":"展开"}设备部署子菜单">${je("network",16)}${je("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${se?"":"hidden"}>
            ${Pe("device_marking")}
            ${Pe("device_list")}
            ${Pe("device_groups")}
            ${Pe("device_network",void 0,ot&&G.level==="floor"&&ve.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Pe("connections","plug",w?"crit":E?"warn":void 0,X)}
        ${Pe("acceptance","clipboard-check")}`}
      </nav>
    `}function xl(w,E){const ue=w?"楼宇":"项目",X=w?B.buildings.find(at=>at.id===st)?.name:B.projects.find(at=>at.id===it)?.name;if(!X)return"";const Pe=w&&ne==="building"?pp(ia(),st):"";if(!E&&!Pe)return'<button type="button" class="catalog-view-record" data-current-read data-current-direct>查看'+ue+"资料</button>";const Ue="current-object-actions",rt=o(X)+"的操作";return'<span class="pd-actions catalog-current-actions"><button type="button" class="pd-more" data-object-menu data-current-actions aria-haspopup="menu" aria-expanded="false" aria-controls="'+Ue+'" aria-label="'+rt+'" title="'+ue+'操作"><span class="pd-more-face">'+je("more-horizontal",16)+'</span></button><span role="menu" popover="manual" tabindex="-1" class="pd-menu" id="'+Ue+'" aria-label="'+rt+'"><button type="button" role="menuitem" tabindex="-1" data-current-read>'+je("eye",16)+"查看"+ue+"资料</button>"+(E?'<button type="button" role="menuitem" tabindex="-1" data-current-edit>'+je("pencil-line",16)+"编辑"+ue+"</button>":"")+(Pe?'<hr role="separator">'+Pe:"")+"</span></span>"}let fs=!1;function gi(w){return G.level==="all-projects"||!w.trim()?"请先选择一个项目":w!==G.projectId||w!==it?"当前项目已切换，请重新确认。":H!=="connections"||be||!i.scope.canEditDeployment||!i.scope.allowedProjectIds.includes(w)?"当前账户无权重启此项目的边缘服务":t.restartEdgeService?fs?"正在提交重启请求":"":"待后端边缘维护接口对接"}function vi(w){if(B.projects.length===0)return"";if(H==="project_config"){if(ne!=="overview")return'<div class="catalog-actions">'+xl(!0,w&&c.updateBuilding&&i.scope.allowedBuildingIds.includes(st))+"</div>";if(G.level!=="all-projects"){const ue=$s(it),X=(w&&c.createBuilding?'<button type="button" role="menuitem" data-open-new-bld>'+je("building-2",16)+"楼宇</button>":"")+(ue?'<button type="button" role="menuitem" data-new-space>'+je("layers",16)+"空间</button>":"");return'<div class="catalog-actions">'+xl(!1,c.updateProject&&(w||!!i.scope.projectProfileWriteIds?.includes(it)))+(X?'<button type="button" class="pacom-btn" data-space-create-menu aria-haspopup="menu" aria-expanded="false" aria-controls="sp-create-menu">创建'+je("chevron-down",14)+'</button><div class="pd-menu" tabindex="-1" role="menu" aria-label="创建" id="sp-create-menu" popover="manual">'+X+"</div>":"")+"</div>"}const E=Pn(w,c.spatial,"待后端空间建档接口对接");return w?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${E}>${je("plus",16)}<span>创建项目</span></button>`:""}if(H.startsWith("device_")&&G.level!=="floor"){const E=H==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(H==="device_network")return"";const ue=H==="device_groups",X=Bn(ia()).length?Pn(w,ue?c.deviceGroups:c.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return E+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ue?"group":"device")+'" '+X+">"+(ue?"+ 新建分组":"+ 新增设备")+"</button>"}if(H==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Pn(w,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(H==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!w||S.length===0?`disabled title="${w?ge[ot]?.state!=="loaded"?o(ge[ot]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Pn(w,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(H==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Pn(w,c.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(H==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${Fe.has(ot)?"disabled":Pn(w&&pa(B,i.scope,ot),c.edgeSync,"待后端边缘同步接口对接")}>${ve.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(H==="connections"){const E=gi(it),ue=E?`disabled title="${o(E)}"`:"";return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${va}" aria-label="更多操作" title="更多操作">${je("more-horizontal",16)}</button>
          ${va?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${ue}>
                     ${je("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Pn(w,c.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function bi(w){return{floor:w,zones:B.zones.filter(E=>E.floorId===w.id),devices:S.filter(E=>E.floorId===w.id),canWrite:E=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(w.id)&&(!i.scope.allowedZoneIds?.length||!!(E&&i.scope.allowedZoneIds.includes(E)))}}function kl(w){yt(),Zt={title:`删除功能区「${w.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:w.id,revision:w.revision??0}},ee()}function Il(w){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(w)}function ia(){return{session:i,hasFullSpatialInventory:_e(ne==="building"||ne==="floor"?st:void 0,G.level==="all-projects"?void 0:it),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:!be&&i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:c,tree:B,activeNav:H,projectDrill:ne,activeProjectId:it,activeBuildingId:st,activeFloorId:ot,floorDevices:H==="device_list"&&G.level!=="floor"?[...Q.values()].flat():S,buildingDevicesByFloor:Q,floorDeviceLoadState:ge,floorGateReadErrors:oe,lightMarkers:ye,meshRoles:O,edgeSync:ve,edgeSyncByFloor:F,deviceParams:le,groups:dt,floorDocs:I,connections:T,unreadConnectionProjects:Sl(),buildingDeliveries:Z,deliverySnapshotMetaMap:fe,floorCurrentSignatures:Me,planChangeAlerts:Re,floorFttRecords:Ve,deferredFloorIds:gt,floorListFilter:Ba,floorListSearch:qa,batchAreaOpen:$e,batchAreaIncludeBelow:Ie,batchAreaIncludeRoof:pe,floorDetailTab:$,editingZoneId:M,canvasBrush:K,canvasSearch:he,canvasNotice:xe,deviceFilter:Ge,hudPoolOpen:Je,drawerOpen:ct,drawerTab:ft,selectedId:Oe,bindingDraft:qe,bindingDraftVersion:Oe?He.get(Oe)?.version:void 0,editingDeviceMeta:Xe,placingMode:bt,zoom:$t,panX:Pt,panY:fa,listSearch:wo,inventoryView:Sn,groupSearch:ml,selectedGroupId:ai,listStatusFilter:Qo,listCategoryFilter:ni,topoMode:fl,meshFindings:oi,connViewMode:es,connSearch:dn,connStatusFilter:xn,expandedConnId:ka,selectedTopoConnId:ka,viewScope:G,connMenuOpenId:ga,copiedEndpointId:si,connMoreOpen:va,acceptanceFilter:gl,progressView:So,batchFttResult:ba,modalError:Bt,returnTrail:Kt,showNewProjectModal:kn,registration:In,organizationName:n,showEditProjectModal:Zn,editingProject:jt.project,showNewBuildingModal:ts,bldFormDraft:Ka,editingBuildingId:Ra,showNewFloorModal:as,floorFormDraft:ii,showBatchModal:jn,batchDropActive:xo,pendingBatchUploads:Ia,batchBusy:En,batchCompleted:ko,copyZoneSourceFloorId:jo,copyTargetFloorIds:Ya,showNewDevModal:ns,groupModal:Yt,connModal:Eo,connFormDraft:Kn,showFreezeModal:Ln,freezeNoteDraft:ri,writingSnapshot:ss.has(Lo),freezeTargetFloorId:Lo,snapshotDetailModal:Dt,snapshotRejectOpen:Xn,snapshotRejectReason:Co,planSwapReviewFloorId:is,confirmDialog:Zt,lightboxPlan:Xa,sortedBuildingFloors:$a,getZoneLabel:ci}}const jl=new Map;let hi;const zc=Vp(e);function Oc(w){const E=jt;if(E.deletion&&(Qn(),w.querySelector("[data-retry-object-inventory]").onclick=()=>{gs()}),In&&w.matches("[data-create-project],[data-save-project]")){Vn=new AbortController;const vt=()=>E===jt&&!Et&&e.isConnected,lt=()=>vt()&&!E.saving&&(i.scope.canEditDeployment||!!E.project&&!!i.scope.projectProfileWriteIds?.includes(E.project.id)),xt=E.project;if(w.matches("[data-save-project]")&&(!xt||w.dataset.saveProject!==xt.id))return;Op(w,In,!i.scope.canEditDeployment&&xt&&i.scope.projectProfileWriteIds?.includes(xt.id)?void 0:t.projectMap,xt?{kind:"edit",project:xt,save:async pt=>{if(!lt()||!t.updateProject||!i.scope.allowedProjectIds.includes(xt.id))throw Error("当前账号无法修改此项目。");E.saving=!0;try{await t.updateProject(xt.id,pt)}finally{E.saving=!1,vt()&&Qn()}vt()&&(yt(),Lt=`已保存项目「${pt.name??xt.name}」信息。`,await pi())}}:{kind:"create",save:async pt=>{if(!lt()||!t.createProject)throw Error("当前账号无法创建项目。");E.saving=!0;let Ee;try{Ee=await t.createProject(pt)}finally{E.saving=!1}vt()&&(yt(),await us(Ee))}},Vn.signal);return}const ue=w.matches("[data-create-bld]"),X=E.building,Pe=()=>i.scope.canEditDeployment&&(ue?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(w.dataset.createBld??""):!!t.updateBuilding&&!!X&&i.scope.allowedBuildingIds.includes(X.id));Vn=new AbortController,dc(w,Vn.signal),ue&&Kp(w);const Ue=w.querySelector("[data-copy-building-address]");Ue&&(Ue.onclick=()=>{!Pe()||E.saving||(w.querySelector("[name=bAddress]").value=Ue.dataset.copyBuildingAddress??"",rt())});const rt=()=>{const vt=w.querySelector('button[type="submit"]'),lt=cu(w,Ka?.imageUrl);Ka=lt;const xt=!ue&&X?fr(lt,X):null,pt=ue?!!lt.name.trim()&&Gs(lt).ok:!!xt&&Object.keys(xt).length>0,Ee=w.querySelector("[data-plan-impact]"),et=xt&&X?Qc(X,xt,B.floors,_e(X.id)):"";Ee&&(Ee.textContent=et,Ee.hidden=!et),vt.disabled=!Pe()||E.saving||E.readingImage||!pt||!!et||w.matches(":invalid")};w.addEventListener("input",rt),w.addEventListener("change",rt),rt(),E.saving&&at();function at(){w.setAttribute("aria-busy","true"),w.querySelectorAll("input,button,select,textarea").forEach(vt=>{vt.disabled=!0})}const Ke=w.querySelector("[data-object-image]");w.querySelector("[data-remove-photo]").onclick=()=>{!Pe()||E.saving||(E.imageSequence++,E.readingImage=!1,Ka&&(Ka.imageUrl=""),ee(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},cc(w,()=>!Pe()||E.saving,async vt=>{if(!vt||!Pe()||E.saving)return;const lt=++E.imageSequence;E.readingImage=!0,Ke.value="",Ke.focus({preventScroll:!0}),Bt="",w.querySelector("[data-object-error]").textContent="",rt();try{if(!["image/jpeg","image/png","image/webp"].includes(vt.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const xt=await _s(vt,1200,.84);if(E!==jt||lt!==E.imageSequence||!e.isConnected)return;Ka&&(Ka.imageUrl=xt)}catch(xt){if(E!==jt||lt!==E.imageSequence)return;Bt=la(xt)}finally{E===jt&&lt===E.imageSequence&&e.isConnected&&(E.readingImage=!1,ee())}}),w.addEventListener("submit",async vt=>{if(vt.preventDefault(),E!==jt||E.saving||E.readingImage||!Pe()||(rt(),w.querySelector('button[type="submit"]').disabled||!w.reportValidity()))return;const lt=Ka;E.saving=!0,at();let xt,pt;try{if(lt&&ue){const Ee=Gs(lt);if(!Ee.ok||!lt.floorMode)throw new Error("请检查楼层范围。");const et={projectId:w.dataset.createBld,name:lt.name.trim(),managedFloorMode:lt.floorMode,aboveFloors:Ee.aboveFloors,belowFloors:Ee.belowFloors,hasRoof:Ee.hasRoof,areaSqm:lt.area?Number(lt.area):null,imageUrl:lt.imageUrl,usage:lt.usage.trim()||void 0,address:lt.address.trim()||void 0,description:lt.description.trim()||void 0,floors:Ee.floors},We=JSON.stringify(et);E.createRequest?.key!==We&&(E.createRequest={key:We,id:crypto.randomUUID()});const It=await t.createBuildingWithFloors({...et,requestId:E.createRequest.id});if(E!==jt||!e.isConnected)return;g={record:It.building,floors:It.floors.map(ea=>ea.id),changed:[]},qo(),z=void 0,st=It.building.id;const Ut=It.floors.length===1?It.floors[0]:void 0;ot=Ut?.id??"",ne=Ut?"floor":"building",$="zones",Ba="all",qa="",xt={selector:"[data-project-location-current]"},pt=Ut?`已创建「${It.building.name}」，请上传 ${Ut.name} 底图。`:It.floors.length?`已创建「${It.building.name}」及 ${It.floors.length} 个楼层。`:`已创建「${It.building.name}」。`}else{const Ee=fr(lt,X),et=await t.updateBuilding(X.id,Ee);if(E!==jt||!e.isConnected)return;if(et.projectId!==X.projectId)throw Error("楼宇保存回执与当前项目不符。");g={record:et,floors:[],changed:Object.keys(Ee)},pt=`已保存楼宇「${lt.name.trim()}」参数。`}}catch(Ee){E===jt&&e.isConnected&&(E.saving=!1,Bt=la(Ee),ee());return}E!==jt||!e.isConnected||(E.saving=!1,yt(),Lt=pt,xt&&(Se=xt),await pi())})}function ee(){if(Rs(e,ee)||Qe&&ke.deferWhileComposing(ee)||Et||jt.saving&&In&&e.querySelector("form.reg-form"))return;Y?.(),Y=void 0,J?.(),J=void 0,De?.(),De=void 0,os?.(),Vn?.abort();const w=zc();hi?.(),H!==me&&H.startsWith("device_")&&(se=!0),me=H,H!=="project_config"&&(b=j=""),v||rs(),_l.close();const E=ia(),{canEdit:ue}=E,X=i.scope.activeOverrides.find(Rt=>Rt.module==="deployment"&&Rt.status==="active"),Pe=X?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${X.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(X.approvedBy)} ｜ 到期自动收回：${o(X.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(X.reason)}</span>
          </div>
        </div>`:"",Ue=ao[H],rt=!!B.projects.length&&G.level!=="floor"&&["device_marking","device_groups","device_network"].includes(H),at=H==="device_marking"&&!rt,Ke=B.projects.length?Cl():"";!v&&H==="project_config"&&ne!=="overview"&&!B.buildings.some(Rt=>Rt.id===st&&Rt.projectId===it)&&(ne="overview");const vt=H==="project_config"&&ne!=="overview"?Nl($a(st),re.get(L()),z):void 0,lt=H==="project_config"&&!!Ke,xt=lt?`<div class="catalog-toolbar">${Ke}${ne==="overview"?Jd(Ce.get(oa(G))?.mode??"cards"):vt?.floor?Hd(ne==="floor"?"plan":vt.mode):""}${vi(ue)}</div>`:Ke,pt=Be?.nav===H&&Be.key===oa(G),Ee=An?.request,et=Ee&&Mn(Ee)?An:void 0,We=et?.request.kind==="connection_probe"?[et.request.objectId]:et?.request.deviceIds??[],It=et?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${et.receipt.results.length} / ${We.length}）</summary>
      ${We.map(Rt=>{const ca=et.receipt.results.find(za=>za.targetId===Rt),Qa=S.find(za=>za.id===Rt)?.name??T.find(za=>za.id===Rt)?.name??Rt;return`<p>${o(Qa)} · ${ca?{queued:"已排队",confirmed:"已确认",failed:"失败"}[ca.status]:"待回读"} ${ca?`<time>${o(ca.recordedAt)}</time> ${o(ca.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",Ut=(sa?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(sa)}</span>
           ${pn?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${pn.nav}">${o(pn.label)}</button>`:""}
         </div>`:"")+It,ea=Gn?{dialogs:Np(E,Gn),evidenceDock:""}:Yp(E);if(Ua(e,"deployment",{scrollContext:[H,G,ne,it,st,ot,Sn,es,So],menu:Rc(),status:!ue&&!i.scope.projectProfileWriteIds?.includes(it)?'<span class="pacom-badge pacom-badge--warning">只读</span>':X?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:ea.evidenceDock,dialogs:ea.dialogs,body:`
          ${H==="project_config"&&v?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">${v==="reading"?"已保存，正在读取最新资料…":"已保存，未能读取最新资料。"}</p>
                ${v==="retry"?'<button type="button" class="pacom-btn" data-reload-saved-profile>重新读取</button>':""}</div></section>`:we?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(we.name)}」，${o(P)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${D?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${D?"disabled":""}>返回可访问项目</button></div></section>`:Cn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${Cn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:pt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${H==="project_config"?" dep-project-title":""}">${Ue.title}</h2>
                  ${Ke}<p role="status">正在读取所选范围…</p></div></section>`:at?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Ue.title}</h2>
                        ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                      </div>
                      ${H==="project_config"&&!B.projects.length?"":`<p class="pacom-unified-subtitle">${Ue.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${vi(ue)}
                    </div>
                  </div>
                  ${Ke}
                  ${Pe}
                  ${Ut}
                  ${su(E)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${H==="project_config"?" dep-project-title":""}" ${H==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Ue.title}</h2>
                              ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                            </div>
                            ${H==="project_config"&&!B.projects.length?"":`<p class="pacom-unified-subtitle">${Ue.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${lt?"":vi(ue)}
                          </div>
                        </div>
                  ${xt}
                  ${Pe}
                  ${Lt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Lt)}</span></div>`:""}
                  ${Ut}
                  ${rt?Hp(E,de):H==="project_config"?rp(E,(Rt,ca)=>u.render(Rt,Il(Rt.id),ca),Rt=>y.render(bi(Rt)),Ce.get(oa(G))?.mode,vt):H==="device_list"?iu(E):H==="device_groups"?lu(E):H==="device_network"?ru(E):H==="connections"?Up(E):Wp(E)}
                </div>
              </div>`}
      `}),ne==="building"&&e.querySelector(".catalog-toolbar .pacom-path-trigger")?.setAttribute("data-project-location-current",""),Hc(),w(),Se&&!v&&!pt&&!b){const{selector:Rt,scrollTop:ca}=Se;Se=void 0;const Qa=e.querySelector("#deployment-content");Qa&&ca!==void 0&&(Qa.scrollTop=ca),([...e.querySelectorAll(Rt)].find(en=>en.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:ca!==void 0})}b&&!v&&!bl()&&Al()}function yi(w,E){const ue=w==="project"?!!t.deleteProject:!!t.deleteBuilding;jt.deletion=Zl(w,E,ie,i.scope,ue,Q,ge)}function Qn(){const w=e.querySelector(".dep-object-danger"),E=jt.deleteIssue??jt.deletion?.status();if(!w||!E)return;const ue=w.querySelector("[data-delete-reason]"),X=w.querySelector("[data-retry-object-inventory]"),Pe=w.querySelector("[data-delete-proj], [data-delete-building]");X===document.activeElement&&E.state!=="retry"&&ue.focus({preventScroll:!0}),X.hidden=E.state!=="retry",X.disabled=jt.saving,Pe.disabled=jt.saving||E.state!=="ready",ue.textContent=E.reason||jt.deletion.impact}async function gs(){const w=jt;if(!w.deletion||w.saving||w.deleteIssue&&w.deleteIssue.state!=="retry")return;const E=()=>jt===w&&e.isConnected;if(w.deleteIssue){const{kind:X,id:Pe}=w.deletion;w.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Qn();try{const[Ue,rt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!E())return;if(!Ue)throw new Error("无权继续删除，请重新登录。");w.deletion=Zl(X,Pe,rt,Ue.scope,!0,new Map,{}),w.deleteIssue=void 0}catch(Ue){E()&&El(w,Ue);return}}const ue=w.deletion.readMissing(X=>t.getFloorDevices(X),E);Qn(),await ue,E()&&Qn()}function El(w,E){const{status:ue,detail:X}=La(E);w.deleteIssue={state:ue==="forbidden"?"blocked":"retry",reason:X||"删除未获确认，请重新核查。"},Qn()}function vs(w,E){const ue=jt.deletion;if(!i.scope.canEditDeployment||!ue||ue.id!==E||ue.kind!==w)return"无法核实该对象的删除权限。";const X=jt.deleteIssue??ue.status();return X.state==="ready"?"":X.reason}async function Nc(w){if(jt.saving)return;const E=jt,ue=w.kind==="delete_project"||w.kind==="delete_building";if(ue){E.saving=!0;const X=e.querySelector("[data-confirm-dialog-ok]");X&&(X.disabled=!0)}try{if(w.kind==="delete_project"){const X=B.projects.find(at=>at.id===w.projectId);if(!X||!t.deleteProject)throw new Error("当前对象不可删除。");const Pe=vs("project",X.id);if(Pe)throw new Error(Pe);const Ue=!!E.catalogOrigin,rt=Ue?qi(ia()).findIndex(at=>at.project.id===X.id):B.projects.indexOf(X);if(await t.deleteProject(X.id),E!==jt||!e.isConnected)return;E.saving=!1,b=j=f="",yt(),ne="overview",Lt=`已删除项目「${X?.name??w.projectId}」。`,await ui({kind:"project",index:rt,fromCatalog:Ue})}else if(w.kind==="delete_building"){const X=B.buildings.find(rt=>rt.id===w.buildingId);if(!X||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Pe=vs("building",X.id);if(Pe)throw new Error(Pe);const Ue=B.buildings.filter(rt=>rt.projectId===X.projectId).indexOf(X);if(await t.deleteBuilding(X.id),E!==jt||!e.isConnected)return;E.saving=!1,b=j=f="",yt(),ne="overview",Lt=`已删除楼宇「${X?.name??w.buildingId}」。`,await ui({kind:"building",index:Ue})}else if(w.kind==="delete_floor"){const X=B.floors.find(Ke=>Ke.id===w.floorId),Pe=t.deleteFloor?.bind(t),Ue=Fs(w.floorId,B,i.scope,!!Pe,Q.get(w.floorId),ge[w.floorId]);if(Ue||!Pe)throw new Error(Ue||"无法删除楼层。");const rt=await t.getFloorDevices(w.floorId),at=Fs(w.floorId,B,i.scope,!0,rt,{state:"loaded"});if(at)throw new Error(at);if(Et||ot!==w.floorId)return;await Pe(w.floorId),yt(),ne="building",Lt=`已删除楼层「${X?.name??w.floorId}」。`,await Xt()}else if(w.kind==="clear_floor_plan"){if(!i.scope.canEditDeployment||!t.upsertFloor||!pa(B,i.scope,w.floorId))throw new Error("当前没有整层图纸的修改权限。");const X=B.floors.find(Pe=>Pe.id===w.floorId);X&&await t.upsertFloor?.({id:X.id,buildingId:X.buildingId,kind:X.kind,level:X.level,name:X.name,areaSqm:X.areaSqm,expectedPlanVersion:X.plan?.planVersion??0,planImageUrl:null}),yt(),Lt=`已清空「${X?.name??""}」平面底图。`,await Xt()}else if(w.kind==="delete_zone"){const X=B.zones.find(Pe=>Pe.id===w.zoneId);await t.deleteZone?.(w.zoneId,w.revision),X&&y.removed(X.floorId,X.id),M===w.zoneId&&(M=null),Se={selector:"[data-zone-choice]"},yt(),Lt=`已删除功能区「${X?.name??""}」。`,await Xt()}else if(w.kind==="delete_doc"){const X=I.find(Pe=>Pe.id===w.docId);await t.deleteFloorDoc?.(w.docId),yt(),Lt=`已移除工程资料「${X?.name??""}」。`,await _t(),ee()}else if(w.kind==="delete_device"){const X=S.find(Pe=>Pe.id===w.deviceId);await t.deleteDeploymentDevice?.(w.deviceId),Oe===w.deviceId&&(Oe=null,ct=!1,Xe=!1,qe=null),yt(),Lt=`已删除设备「${X?.name??""}」（关联分组与灯点已同步清理）。`,await Ja(),await _t(),ee()}else if(w.kind==="delete_group"){const X=dt.find(Pe=>Pe.id===w.groupId);await t.deleteDeviceGroup?.(w.groupId),yt(),Lt=`已删除设备分组「${X?.name??""}」。`,await _t(),ee()}else if(w.kind==="delete_connection"){const X=T.find(Pe=>Pe.id===w.connectionId);await t.deleteConnection?.(w.connectionId),yt(),Lt=`已删除接入通道「${X?.name??""}」。`,await qn(),ee()}else if(w.kind==="restart_edge"){if(fs)return;const X=gi(w.projectId);if(X||!t.restartEdgeService)throw new Error(X||"待后端边缘维护接口对接");fs=!0;const Pe=e.querySelector("[data-confirm-dialog-ok]");Pe&&(Pe.disabled=!0);try{await t.restartEdgeService(w.projectId)}catch(Ue){if(Et||Zt?.action!==w)return;throw Ue}finally{fs=!1,!Et&&H==="connections"&&va&&Zt?.action!==w&&ee()}if(Et||Zt?.action!==w)return;yt(),Lt="已提交边缘服务重启请求。",ee()}}catch(X){if(ue&&E===jt&&e.isConnected){E.saving=!1,Zt=null,El(E,X),ee(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(ue)return;yt(),At(X),ee()}}let $i="binding";function Ll(){if(ct=!1,bt=!1,Xe=!1,ee(),!Oe)return;const w=CSS.escape(Oe);(H==="device_list"?e.querySelector($i==="binding"?`[data-view-binding="${w}"]`:`[data-object-actions="dep-device-${w}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${w}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Cl(){return ke.render({tree:B,session:i,scope:G,maxGranularity:ao[H].granularity,isOpen:Qe,placement:"content",includeProjectSpaces:H==="project_config"})}function ql(w){ke.bind(w,{onToggle:()=>{const E=e.querySelector('[data-role="global-space-wrap"]');if(!E)return;Qe=!Qe;const ue=document.createRange().createContextualFragment(Cl()),X=ue.firstElementChild;E.replaceWith(ue),ql(X),X.querySelector(Qe?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{Qe=!1},onPick:bs,onProjectSpace:async(E,ue)=>{const X=B.projectSpaces?.find(Pe=>Pe.id===E);X&&((it!==X.projectId||G.level==="all-projects"||ne!=="overview"&&!X.relatedBuildingIds.includes(st))&&await bs(Sa({level:"project",projectId:X.projectId})),!Et&&H==="project_config"&&it===X.projectId&&_n(E,ue??"",".pacom-path-trigger",!!ue||X.kind==="outdoor"))}})}async function bs(w){Dt&&yt(),b=j="";const E=un(B,w,it);if(H==="project_config"&&oa(G)===oa(E))return;z=void 0,ae=!1,Lt="",sa="",H==="project_config"&&(qo(),(E.level!=="floor"||E.floorId!==ot)&&(M=null),(E.level!=="building"&&E.level!=="floor"||E.buildingId!==st)&&(Ba="all",qa="")),(H==="connections"||H==="acceptance"||E.level==="project"||E.level==="all-projects")&&(Wt=E),H==="connections"&&(Zt?.action.kind==="restart_edge"&&yt(),xn="all",dn="",ka=null,ga=null),H==="project_config"&&E.level==="all-projects"&&it&&(Se={selector:hs(it),scrollTop:ce.get("all")}),G=E,it=E.level==="all-projects"?"":E.projectId,E.level==="floor"?(Aa(E.floorId),H==="project_config"&&re.set(L(),E.floorId)):(st=E.level==="building"?E.buildingId:"",ot="",Oe=null,ct=!1,bt=!1),H==="project_config"&&(ne=E.level==="floor"||E.level==="building"?E.level:"overview",$="zones"),Kt=null;const ue=Be={nav:H,key:oa(E)};ee();try{await Promise.all([Ja(),qn(),_t()])}catch(Pe){!Et&&Be===ue&&H===ue.nav&&oa(G)===ue.key&&At(Pe)}if(Be!==ue||(Be=void 0,Et||H!==ue.nav||oa(G)!==ue.key))return;const X=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);ee(),X&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function hs(w){const E=CSS.escape(w);return`#catalog-panel [data-drill-building="${E}"], #catalog-panel [data-open-project="${E}"]:not([role]), #catalog-panel [data-pin="${E}"]`}function ys(w,E){const ue=B.projects.find(X=>X.id===w);!ue||!t.updateProject||!c.updateProject||!i.scope.allowedProjectIds.includes(w)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(w)||(yt(),jt.project=ue,jt.catalogOrigin=E,In=_i(ue),Zn=!0,i.scope.canEditDeployment&&yi("project",w),ee(),jt.deletion&&gs())}function wi(w,E){const ue=B.buildings.find(X=>X.id===w&&X.projectId===it);!ue||!i.scope.canEditDeployment||!i.scope.allowedBuildingIds.includes(w)||!c.updateBuilding||(yt(),Ra=w,jt.building=ue,jt.catalogOrigin=E,yi("building",w),ee(),gs())}function _n(w,E,ue,X=!1){const Pe=location.hash,Ue=!!b;if(!Ue){qo();const rt=e.querySelector("#deployment-content")?.scrollTop;history.replaceState({...history.state,catalogReturn:{path:Pe,origin:ue,scrollTop:rt}},"")}x=X,b=w,j=E,C=ue,Al(),rs(Ue),b&&!Ue&&location.hash!==Pe&&history.replaceState({...history.state,catalogProfileParent:Pe},"")}function Al(){Ae?.(),Ae=void 0;const w=b.startsWith("building:")?B.buildings.find(pt=>pt.id===b.slice(9)):void 0,E=b.startsWith("project:")?b.slice(8):w?.projectId??it,ue=B.projects.find(pt=>pt.id===E);let X,Pe="";if(ue&&(G.level==="all-projects"||ue.id===it)&&H==="project_config")if(b==="project:"+ue.id)Pe=op(ue,!!t.projectMap,c.updateProject&&(i.scope.canEditDeployment||!!i.scope.projectProfileWriteIds?.includes(ue.id)),i.orgName);else if(b.startsWith("building:")){const pt=Wl(ia(),ue).find(Ee=>b==="building:"+Ee.building.id);pt&&(Pe=sp(pt.building,ue,pt.floors,pt.partial,pt.editable))}else{const pt=B.projectSpaces?.find(Ee=>Ee.id===b&&Ee.projectId===ue.id&&(!st||ne==="overview"||Ee.relatedBuildingIds.includes(st)));pt&&(!j||pt.floors.some(Ee=>Ee.id===j))&&(X=pt,Pe=lp(pt,ue,j,B.buildings.filter(Ee=>Ee.projectId===ue.id),Si(ue.id,pt.id,j),!_e(void 0,ue.id))+yp(pt,j,Si(ue.id,pt.id,j)))}if(De?.(),De=void 0,U?.remove(),U=void 0,!Pe){b=j="";return}const Ue=document.createElement("dialog");U=Ue,Ue.className="pd-profile",X&&Ue.classList.add("sp-has-sheet"),Ue.innerHTML=Pe;const rt=Ue.querySelector("h2");rt.id="catalog-profile-title",Ue.setAttribute("aria-labelledby",rt.id);let at=!1;const Ke=(pt=!0)=>{if(at)return;const Ee=history.state?.catalogProfileParent;if(pt&&typeof Ee=="string"&&Ee!==location.hash){at=!0,history.back();return}De?.(),De=void 0,Ae?.(),Ae=void 0,b=j="",Ue.close(),Ue.remove(),U=void 0;const et=new URL(window.location.href),We=new URLSearchParams(et.hash.split("?")[1]);We.delete("space"),We.delete("spaceFloor"),We.delete("drawing"),et.hash="deployment?"+We,history.replaceState(history.state,"",et),ls=et.hash,([...e.querySelectorAll(C)].find(It=>It.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};if(x&&X&&(j||X.kind==="outdoor")){const pt=Zo(X,j||void 0),Ee=pt.draft??pt.current;if(Ee){e.append(Ue),ic(Ue,Ee,()=>Ke(),()=>_n(b,j,C));return}x=!1}Ue.addEventListener("cancel",pt=>{pt.preventDefault(),Ke()}),Ue.querySelector(".pd-close").onclick=()=>Ke();const vt=Ue.querySelector("[data-open-edit-proj]");vt&&ue&&(vt.onclick=()=>{f=b,Ue.close(),ys(ue.id)});const lt=Ue.querySelector("[data-profile-edit-building]");if(lt&&(lt.onclick=()=>{f=b,Ue.close(),wi(b.slice(9),C||"[data-current-actions]")}),Ue.addEventListener("click",pt=>{const Ee=pt.target.closest("[data-show-space]");if(Ee&&_n(Ee.dataset.showSpace,Ee.dataset.spaceFloor??"",C,Ee.hasAttribute("data-open-drawing")),pt.target===Ue){const et=Ue.getBoundingClientRect();(pt.clientX<et.left||pt.clientX>et.right||pt.clientY<et.top||pt.clientY>et.bottom)&&Ke()}}),e.append(Ue),Ue.showModal(),X||(f===b?(vt??lt??Ue.querySelector(".pd-close"))?.focus({preventScroll:!0}):Ue.querySelector(".pd-close")?.focus({preventScroll:!0}),f=""),X&&ue){const pt=X;Ae=Sp(Ue,pt,j,ue,t.projectMap,async Ee=>{if(!Si(ue.id,pt.id,j)||!t.changeProjectSpace)throw Error("当前空间不可编辑。");const et=await t.changeProjectSpace(ue.id,pt.id,pt.revision??0,Ee);if(!(Et||it!==ue.id||!Ue.isConnected)){k={id:pt.id,revision:et,projectId:ue.id};try{await xi(ue.id)}catch{if(Et||!Ue.isConnected)return;v="retry",ee(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}},B.buildings.filter(Ee=>Ee.projectId===ue.id),Ee=>t.getFloorDevices(Ee))}const xt=Ue.querySelector("[data-recorded-map]");if(!X){const pt=ip(Ue),Ee=xt&&ue&&t.projectMap?vp(xt,ue,t.projectMap):void 0;De=()=>{Ee?.(),pt()}}}function Ml(w){const E=w.target?.closest("[data-show-space]");if(!E||E.closest("dialog")||H!=="project_config")return;const ue=E.dataset.showSpace,X=E.dataset.spaceFloor??"",Pe='[data-show-space="'+CSS.escape(ue)+'"]';let Ue=Pe+(X?'[data-space-floor="'+CSS.escape(X)+'"]':"");if(E.closest(".map-spaces"))Ue=".map-spaces "+Pe;else if(E.closest(".sp-map-plane"))Ue=".map-drawing-trigger";else if(E.closest(".pd-card,.pd-table")){const rt=["space-details-button","pd-title-link","pd-row-name","pd-image-link","space-thumb-button"].find(at=>E.classList.contains(at));rt&&(Ue=Pe+"."+rt)}_n(ue,X,Ue,E.hasAttribute("data-open-drawing"))}function $s(w){return!!(t.createProjectSpace&&t.changeProjectSpace&&i.scope.allowedProjectIds.includes(w)&&(i.scope.projectSpaceWriteIds?.includes(w)??i.scope.canEditDeployment))}function Si(w,E,ue){const X=i.scope,Pe=X.editableProjectSpaceIds?.includes(E)??(X.canEditDeployment&&!!X.allowedProjectSpaceIds?.includes(E)),Ue=!ue||(X.editableProjectSpaceFloorIds?.includes(ue)??X.allowedFloorIds.includes(ue));return $s(w)&&Pe&&Ue}async function xi(w,E){const ue=await t.getSession();if(!ue||ue.userId!==i.userId||ue.orgId!==i.orgId)throw Error("当前身份已变更，请重新登录。");const X=await t.getSpatialTree();if(Et||it!==w)return;const Pe=Ha(X,ue.scope);if(k?.projectId===w){const rt=Pe.projectSpaces?.find(at=>at.id===k.id);if(rt&&(rt.revision??0)<k.revision)throw Error("空间目录尚未返回已保存的版本。");k=void 0,v=void 0}if(E&&!Pe.projectSpaces?.some(rt=>rt.id===E&&rt.projectId===w))throw Error("授权清单尚未返回该空间，请重新读取。");const Ue=b&&B.projectSpaces?.some(rt=>rt.id===b)&&!Pe.projectSpaces?.some(rt=>rt.id===b&&(!j||rt.floors.some(at=>at.id===j))&&(ne==="overview"||rt.relatedBuildingIds.includes(st)));if(i=ue,ie=X,B=Pe,s?.(ue),Ue){if(history.state?.catalogProfileParent){history.back();return}b=j="",Se={selector:".pacom-path-trigger"},rs(!0)}ee()}function Hc(){const w=e.querySelector("[data-reload-saved-profile]");w&&(w.onclick=()=>void pi());const E=e.querySelector(".catalog-actions");if(E){const d=lc(E);J=d.dispose;const h=E.querySelector("[data-current-read]"),q=E.querySelector("[data-current-edit]"),R=ne!=="overview",Le=E.querySelector("[data-current-actions]")?"[data-current-actions]":"[data-current-direct]";h&&(h.onclick=()=>{d.close(),_n(R?"building:"+st:"project:"+it,"",Le)}),q&&(q.onclick=()=>{d.close(),R?wi(st,Le):ys(it,Le)});const Te=E.querySelector("[data-new-space]");Te&&(Te.onclick=()=>{const tt=B.projects.find(qt=>qt.id===it);if(!tt||!$s(tt.id))return;d.close();const kt=E.querySelector("[data-space-create-menu]");hp(e,tt,B.buildings.filter(qt=>qt.projectId===tt.id),qt=>{if(Et||it!==tt.id||!$s(tt.id))throw Error("当前项目不可创建空间。");return t.createProjectSpace(tt.id,qt)},async qt=>{await xi(tt.id,qt),!Et&&it===tt.id&&B.projectSpaces?.some(Ht=>Ht.id===qt)&&_n(qt,"",'[data-show-space="'+CSS.escape(qt)+'"]')},kt)})}const ue=e.querySelector("[data-object-directory]");if(ue){const d=oa(G),h=Ce.get(d)??{mode:"cards",sort:"default"};Ce.set(d,h);const q=ia(),R=G.level==="all-projects"?void 0:B.projects.find(tt=>tt.id===it),Le=R?Wl(q,R):qi(q);W&&_?.path===window.location.hash&&typeof _.origin=="string"&&!b&&(Se={selector:_.origin,scrollTop:_.scrollTop??h.scrollTop}),W&&h.selectedId&&!Se&&(Se={selector:hs(h.selectedId),scrollTop:h.scrollTop});const Te=h.mode==="map"?Se?.selector:void 0;Y=Ap(e,ue,Le,h,t.projectMap,{remember:rs,open:tt=>{R&&B.buildings.some(kt=>kt.id===tt&&kt.projectId===R.id)?(Se={selector:"[data-project-location-current]"},bs(Sa({level:"building",projectId:R.id,buildingId:tt}))):!R&&B.projects.some(kt=>kt.id===tt)&&bs(Sa({level:"project",projectId:tt}))},inspect:(tt,kt)=>_n((R?"building:":"project:")+tt,"",kt),edit:R?wi:ys,spaces:R?(B.projectSpaces??[]).filter(tt=>tt.projectId===R.id):void 0,partial:!q.hasFullSpatialInventory,empty:R?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${je("building-2",20)}</span><h3>${q.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${E?.querySelector("[data-space-create-menu]")?"在上方「创建」菜单中选择要添加的对象。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusTarget:Te&&(Te.startsWith(".map-spaces ")||Te.includes("[data-pin="))?{selector:Te,markerId:Te.includes("[data-pin=")?h.selectedId:void 0}:void 0}),W=!1}for(const d of e.querySelectorAll("[data-building-view]"))d.onclick=()=>{z=d.dataset.buildingView==="list"?"list":"plan",ne==="floor"&&(re.set(L(),ot),ne="building",ds()),Se={selector:'[data-building-view="'+z+'"]',scrollTop:0},ee()};for(const d of e.querySelectorAll("[data-preview-floor]"))d.onclick=()=>{const h=d.dataset.previewFloor;!h||!B.floors.some(q=>q.id===h&&q.buildingId===st)||(re.set(L(),h),Se={selector:'[data-preview-floor][aria-pressed="true"]'},ee())};const X=e.querySelector("[data-return-whole]");X&&(X.onclick=()=>Ke("building")),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{we&&us(we)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{we&&us(we,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",d=>{Cn&&(d.currentTarget.disabled=!0,ui(Cn))}),e.querySelectorAll(".dep-action-popover").forEach(d=>{d.addEventListener("toggle",()=>{if(!d.matches(":popover-open"))return;const h=e.querySelector(`[popovertarget="${CSS.escape(d.id)}"]`);if(h){if(!CSS.supports("position-area","bottom span-left")){const q=h.getBoundingClientRect();d.style.left=Math.max(8,Math.min(q.right-d.offsetWidth,innerWidth-d.offsetWidth-8))+"px",d.style.top=(q.bottom+d.offsetHeight+8<innerHeight?q.bottom+4:Math.max(8,q.top-d.offsetHeight-4))+"px"}d.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const Pe=st,Ue=jl.get(Pe)??{floorZoom:1,detail:!0};if(jl.set(Pe,Ue),hi=Nd(e,Ue),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(An){const d=An.request;Jn(d.kind,d.objectId,d.deviceIds,d.floorId,!0)}}),H==="project_config"&&ne==="floor"){const d=B.floors.find(h=>h.id===ot&&h.buildingId===st);d&&u.bind(e,d,Il(d.id),async h=>{if(!t.saveFloorManagementBoundary||h.floorId!==ot||H!=="project_config")throw new Error("请返回原楼层后再保存局部部署边界。");const q=await t.saveFloorManagementBoundary(h);return B={...B,floors:B.floors.map(R=>R.id===q.id?q:R)},H==="project_config"&&ne==="floor"&&ot===q.id&&ee(),q}),d&&y.bind(e,bi(d),{save:h=>{if(!t.upsertZone||H!=="project_config"||ne!=="floor"||ot!==h.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(h)},saved:h=>{B={...B,zones:B.zones.some(q=>q.id===h.id)?B.zones.map(q=>q.id===h.id?h:q):[...B.zones,h]},H==="project_config"&&ne==="floor"&&ot===h.floorId&&(Qt(`已保存「${h.name}」的功能区轮廓。`),ee(),e.querySelector("[data-zone-choice]")?.focus())},remove:kl,reload:Xt})}ql(e);const rt=e.querySelector("[data-device-disclosure]");function at(d){se=d,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(H.startsWith("device_")&&!d));const h=e.querySelector("#dep-device-children");h&&(h.hidden=!d),rt?.setAttribute("aria-expanded",String(d)),rt?.setAttribute("aria-label",d?"收起设备部署子菜单":"展开设备部署子菜单")}rt?.addEventListener("click",()=>at(!se)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{at(!0);const d=H.startsWith("device_")?H:"device_marking",h=e.querySelector(`.pacom-unified-rail [data-dep-nav="${d}"]`);d===H?h?.focus():h?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",d=>{yt(),Gn=d.currentTarget.dataset.pickTarget==="group"?"group":"device",ee()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async d=>{d.preventDefault();const h=Gn,q=String(new FormData(d.currentTarget).get("target")??"");if(!h||!i.scope.canEditDeployment||!Bn(ia()).some(Le=>Le.id===q))return;const R=G;yt(),Aa(q),Kt={nav:H,label:ao[H].title,scope:R,floorId:q},await _t(),ee(),e.querySelector(h==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(d=>{d.onclick=async()=>{const h=d.dataset.deployFloor,q=G;B.floors.some(R=>R.id===h)&&(Aa(h),Kt={nav:H,label:"楼层列表",scope:q,floorId:h},await _t(),ee(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(d=>{d.addEventListener("click",async()=>{const h=d.dataset.depNav??"project_config",q=!!d.closest(".pacom-unified-rail"),R=h==="connections"&&q;if(!(H===h&&q&&!R)){if(R&&(Wt=G,xn=ro(T,G,i.scope).some(Ns)?"attention":"all",dn="",ka=null),h.startsWith("device_")&&(se=!0),qo(),Dt&&yt(),H=h,ct=!1,bt=!1,va=!1,ga=null,Kt=null,Lt="",xe="",sa="",pn=null,h==="project_config"){hl(Ga),await Xt();return}if((h==="acceptance"||h==="connections")&&(G.level==="all-projects"?Wt=G:(Wt.level==="all-projects"||Wt.projectId!==it)&&(Wt=un(B,void 0,it)),G=Wt),G.level==="floor"?Aa(G.floorId):(ot="",st=G.level==="building"?G.buildingId:"",Oe=null),ds(),await Promise.all([Ja(),qn()]),await _t(),ee(),q){const Le=R&&xn==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${h}"]`;e.querySelector(Le)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Kt)return;const{nav:d,projectOrigin:h,scope:q,deviceId:R,floorId:Le}=Kt;if(q&&(G=un(B,q,it),(d==="connections"||d==="acceptance")&&(Wt=G),ot=G.level==="floor"?G.floorId:"",st=G.level==="floor"||G.level==="building"?G.buildingId:"",G.level!=="all-projects"&&(it=G.projectId),ct=!1,Oe=null),Kt=null,H=d,Lt="",xe="",sa="",d==="project_config"){hl(h),await Xt();return}await Ja(),d==="connections"&&await qn(),await _t(),ee(),Le&&e.querySelector(`[data-deploy-floor="${CSS.escape(Le)}"], [data-matrix-floor="${CSS.escape(Le)}"]`)?.focus(),R&&e.querySelector(`[data-open-scoped-device="${CSS.escape(R)}"], [data-topo-jump="${CSS.escape(R)}"], [data-matrix-device="${CSS.escape(R)}"]`)?.focus(),Oe&&e.querySelector(`[data-topo-jump="${CSS.escape(Oe)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{xe="",ee()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{z="list",$e=!$e,ee()}),e.querySelectorAll("[data-batch-area-opt]").forEach(d=>{d.addEventListener("change",()=>{d.dataset.batchAreaOpt==="below"&&(Ie=d.checked),d.dataset.batchAreaOpt==="roof"&&(pe=d.checked),ee()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{$e=!1,ee()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async d=>{d.preventDefault();const h=d.currentTarget,q=h.dataset.applyBatchArea,R=Number(new FormData(h).get("batchStdArea")??0);if(!Number.isFinite(R)||R<=0)return;const Le=$a(q).filter(Te=>Te.areaSqm?!1:Te.kind==="above"?!0:Te.kind==="below"?Ie:Te.kind==="roof"?pe:!1);if(Le.length===0){At("当前勾选范围内没有空缺面积的楼层。"),ee();return}try{for(const Te of Le)await t.upsertFloor?.({id:Te.id,buildingId:Te.buildingId,kind:Te.kind,level:Te.level,name:Te.name,areaSqm:R});$e=!1,Qt(`已为 ${Le.length} 个楼层（${Le.map(Te=>Te.name).slice(0,4).join("、")}${Le.length>4?" 等":""}）批量填入面积 ${R} m²。`),await Xt()}catch(Te){At(Te),ee()}});function Ke(d){d==="building"&&ne==="floor"&&B.floors.some(q=>q.id===ot&&q.buildingId===st)&&re.set(L(),ot);const h=Nl($a(st),ot,z);Se=d==="building"?{selector:h.mode==="list"?`[data-drill-floor-btn="${CSS.escape(ot)}"]`:ae?".bfp-header [data-drill-floor-btn]":'[data-preview-floor][aria-pressed="true"]',scrollTop:ce.get(st)}:{selector:hs(st),scrollTop:ce.get(it)},d==="overview"&&(z=void 0),ne=d,ds(),M=null,Lt="",sa="",pn=null,ee()}e.querySelectorAll("[data-proj-drill]").forEach(d=>{d.onclick=()=>Ke(d.dataset.projDrill??"overview")});const vt=async(d,h=!1)=>{B.floors.some(q=>q.id===d&&q.buildingId===st)&&(ne==="building"&&(ae=h),qo(),re.set(L(),d),Aa(d),ne="floor",Se={selector:be?"[data-project-location-current]":"[data-rail-pick][aria-pressed=true]"},await _t(),ee())};e.querySelectorAll("[data-drill-floor]").forEach(d=>{d.addEventListener("click",h=>{if(h.target?.closest("button, label, input, [data-stop-row]"))return;const q=d.dataset.drillFloor;q&&vt(q)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(d=>{d.addEventListener("click",h=>{h.stopPropagation();const q=d.dataset.drillFloorBtn;q&&vt(q,!!d.closest(".bfp-header")).then(()=>{d.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(d=>{d.addEventListener("click",()=>{Ba=d.dataset.floorListFilter??"all",ee()})}),sn(e.querySelector("[data-floor-list-search]"),d=>{qa=d.currentTarget.value,ee();const h=e.querySelector("[data-floor-list-search]");h&&(h.focus(),h.setSelectionRange(qa.length,qa.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(d=>{d.addEventListener("click",()=>{$=d.dataset.floorDetailTab??"zones",ee()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(d=>{d.addEventListener("click",async h=>{h.stopPropagation();const q=d.dataset.jumpFloorMarking,R=B.floors.find(Le=>Le.id===q&&Le.buildingId===st);R&&(Kt={nav:"project_config",label:`${R.name} 配置`,projectOrigin:{level:"floor",projectId:it,buildingId:st,floorId:R.id}},Aa(R.id),H="device_marking",await _t(),ee())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async d=>{const h=d.currentTarget.dataset.jumpFloorConfig;h&&Aa(h),H="project_config",ne=h?"floor":"overview",Kt=null,await _t(),ee()}),e.querySelectorAll("dialog").forEach(d=>{d.addEventListener("cancel",h=>{h.target===d&&(h.preventDefault(),!jt.saving&&(Xa?Xa=null:cs(),ee()))})}),e.querySelectorAll("[data-close-modals]").forEach(d=>{d.addEventListener("click",()=>{jt.saving||(cs(),ee())})}),e.querySelectorAll("[data-modal-scrim]").forEach(d=>{d.addEventListener("click",h=>{h.target===d&&!jt.saving&&(cs(),ee())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Zt&&Nc(Zt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(d=>{d.addEventListener("click",()=>{yt(),kn=!0,In=_i(),d.focus({preventScroll:!0}),ee()})});const lt=it;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{it===lt&&ys(lt)}),e.querySelectorAll("[data-open-new-bld]").forEach(d=>{d.addEventListener("click",()=>{it!==lt||!i.scope.canEditDeployment||!c.createBuilding||!B.projects.some(h=>h.id===lt)||(yt(),ts=!0,ee())})}),e.querySelectorAll("[data-edit-building]").forEach(d=>{d.addEventListener("click",h=>{h.stopPropagation(),yt(),Ra=d.dataset.editBuilding??null,jt.building=B.buildings.find(q=>q.id===Ra),Ra&&yi("building",Ra),d.focus({preventScroll:!0}),ee(),gs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{yt(),as=!0,ee()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{!c.spatial||!i.scope.canEditDeployment||i.scope.allowedZoneIds?.length||(yt(),jn=!0,ee())}),e.querySelectorAll("[data-open-new-dev]").forEach(d=>{d.addEventListener("click",()=>{yt(),ns=!0,ee()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{yt(),Yt={mode:"create",track:"mesh_auto",draftName:"",draftType:Yi.mesh_auto[0],draftMemberIds:[]},ee()}),e.querySelectorAll("[data-edit-group]").forEach(d=>{d.addEventListener("click",()=>{const h=dt.find(q=>q.id===d.dataset.editGroup);h&&(yt(),Yt={mode:"edit",groupId:h.id,track:h.track,draftName:h.name,draftType:h.groupType,draftMemberIds:[...h.deviceIds]},ee())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",d=>{Yt&&(Yt.draftName=d.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",d=>{Yt&&(Yt.draftType=d.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(d=>{d.addEventListener("change",()=>{if(!Yt)return;const h=new Set(Yt.draftMemberIds);d.checked?h.add(d.value):h.delete(d.value),Yt.draftMemberIds=Array.from(h),Bt="",ee()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",d=>{if(!Yt)return;const h=d.currentTarget.value??"mesh_auto",q=Yi[h],R=q.includes(Yt.draftType)?Yt.draftType:q[0],Le=new Set((h==="mesh_auto"?S.filter($n):S).map(Te=>Te.id));Yt={...Yt,track:h,draftType:R,draftMemberIds:Yt.draftMemberIds.filter(Te=>Le.has(Te))},ee()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{yt(),va=!1,ga=null,Eo={mode:"create"};const d=G;Kn={projectId:d.level==="all-projects"?"":d.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:d.level==="building"||d.level==="floor"?d.buildingId:"",floorId:d.level==="floor"?d.floorId:""},ee()}),e.querySelectorAll("[data-edit-conn]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.editConn;h&&(yt(),ga=null,Eo={mode:"edit",connectionId:h},ee())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.openFreezeFloor??"";yt(),Lo=h||ot,Ln=!0,ee()})});const xt=e.querySelector("form.dep-object-form");xt&&Oc(xt),e.querySelector("[data-delete-proj]")?.addEventListener("click",d=>{const h=d.currentTarget.dataset.deleteProj,q=B.projects.find(R=>R.id===h);!h||!q||vs("project",h)||(Zt={title:`删除项目「${q.name}」`,body:jt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:h}},ee())}),e.querySelector("[data-delete-building]")?.addEventListener("click",d=>{const h=d.currentTarget.dataset.deleteBuilding,q=B.buildings.find(R=>R.id===h);!h||!q||vs("building",h)||(Zt={title:`删除楼宇「${q.name}」`,body:jt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:h}},ee())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(d=>{d.addEventListener("click",async h=>{h.stopPropagation();const q=d.dataset.fillMissingFloors;if(q)try{const R=await Tc(q);Qt(R>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Xt()}catch(R){At(R),ee()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async d=>{d.preventDefault();const h=d.currentTarget,q=h.dataset.createFloor,R=new FormData(h),Le=String(R.get("fName")??"").trim().toUpperCase(),Te=String(R.get("fArea")??"").trim();if(ii={name:Le,area:Te},!Le)return;const tt=no(Le)??Le;if($a(q).some(da=>(no(da.name)??da.name.toUpperCase())===tt)){Bt=`楼层「${Le}」已存在，请使用其他名称。`,ee(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const qt=xs(Le),Ht=qt>=999?"roof":qt<0?"below":"above",Mt=qt>=999?99:qt||1;try{const da=await t.upsertFloor?.({buildingId:q,kind:Ht,level:Mt,name:Le,areaSqm:Te?Number(Te):null});yt(),da&&(ot=da.id),Lt=`已新增楼层「${Le}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Xt()}catch(da){Bt=la(da),ee()}});const pt=e.querySelector("[data-save-floor]");if(pt&&c.spatial&&i.scope.canEditDeployment){const d=pt.dataset.saveFloor,h=pt.elements.namedItem("fName"),q=pt.elements.namedItem("fArea"),R=l.get(d);R&&(h.value=R.name,q.value=R.area),pt.addEventListener("input",()=>{l.set(d,{name:h.value,area:q.value})})}pt?.addEventListener("submit",async d=>{d.preventDefault();const h=d.currentTarget,q=h.dataset.saveFloor,R=B.floors.find(na=>na.id===q);if(!R||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(q))return;const Le=l.get(q),Te=new FormData(h),tt=String(Te.get("fName")??"").trim()||R.name,kt=String(Te.get("fArea")??"").trim(),qt=no(tt)??tt.toUpperCase();if($a(R.buildingId).some(na=>na.id!==R.id&&(no(na.name)??na.name.toUpperCase())===qt)){sa=`楼层「${tt}」已存在，请避免重复命名。`,ee();return}const Mt=xs(tt),da=Mt>=999?"roof":Mt<0?"below":"above",eo=Mt>=999?99:Mt||R.level;try{await t.upsertFloor({id:R.id,buildingId:R.buildingId,kind:da,level:eo,name:tt,areaSqm:kt?Number(kt):null}),l.get(q)===Le&&l.delete(q),Lt=`已保存楼层「${tt}」属性。`,await Xt()}catch(na){At(na),ee()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",d=>{const h=d.currentTarget.dataset.deleteFloor,q=B.floors.find(Le=>Le.id===h);if(!h||!q)return;const R=Fs(h,B,i.scope,!!t.deleteFloor,Q.get(h),ge[h]);if(R){At(R),ee();return}yt(),Zt={title:`删除楼层「${q.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:h}},ee()});async function Ee(d,h){const q=B.floors.find(Le=>Le.id===d),R=()=>!Et&&t.upsertFloor&&i.scope.canEditDeployment&&st===q?.buildingId&&pa(B,i.scope,d);if(!(!q||!R()))try{const Le=await _s(h,1800,.84);if(!R())return;await t.upsertFloor({id:q.id,buildingId:q.buildingId,kind:q.kind,level:q.level,name:q.name,areaSqm:q.areaSqm,expectedPlanVersion:q.plan?.planVersion??0,planImageUrl:Le}),ba?.floorId===q.id&&(ba=null),Qt(`已更新「${q.name}」平面底图（${h.name}）。`),await Xt()}catch(Le){At(Le),ee()}}e.querySelectorAll("[data-upload-floor]").forEach(d=>{d.addEventListener("change",()=>{const h=d.dataset.uploadFloor,q=d.files?.[0];h&&q&&Ee(h,q)})});const et=e.querySelector("[data-single-floor-drop]");et&&i.scope.canEditDeployment&&c.spatial&&(et.addEventListener("dragover",d=>{d.preventDefault(),et.classList.add("is-drop-active")}),et.addEventListener("dragleave",()=>{et.classList.remove("is-drop-active")}),et.addEventListener("drop",d=>{d.preventDefault(),et.classList.remove("is-drop-active");const h=et.dataset.singleFloorDrop,q=Array.from(d.dataTransfer?.files??[]).find(R=>R.type.startsWith("image/"));h&&q&&Ee(h,q)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",d=>{const h=d.currentTarget.dataset.clearFloorPlan,q=B.floors.find(R=>R.id===h);!h||!q||!i.scope.canEditDeployment||!pa(B,i.scope,h)||(yt(),Zt={title:`清空「${q.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:h}},ee())}),e.querySelectorAll("[data-open-lightbox]").forEach(d=>{d.addEventListener("click",h=>{h.stopPropagation();const q=d.dataset.lbTitle??"平面底图预览",R=d.dataset.lbSrc??"";R&&(Xa={title:q,imageUrl:R},ee())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Xa=null,ee()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",d=>{d.target===d.currentTarget&&(Xa=null,ee())});function We(d,h){if(!d||h.length===0)return;const q=$a(d),R=new Map;q.forEach(Le=>{const Te=no(Le.name)??Le.name.toUpperCase();R.set(Te,R.has(Te)?null:Le)}),!En&&(Ia.push(...h.map(Le=>{const Te=no(Le.name),tt=Te?R.get(Te):void 0;return{id:crypto.randomUUID(),file:Le,matchedFloorId:tt?.id??null,error:Le.type&&!Le.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Bt="",jn=!0,ee())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",d=>{const h=d.currentTarget;We(h.dataset.batchUploadFloors??"",Array.from(h.files??[]))});const It=e.querySelector("[data-batch-dropzone]");It&&i.scope.canEditDeployment&&c.spatial&&(It.addEventListener("dragover",d=>{d.preventDefault(),xo||(xo=!0,It.style.borderColor="var(--pacom-accent-solid)",It.style.background="var(--pacom-accent-soft)")}),It.addEventListener("dragleave",()=>{xo=!1,It.style.borderColor="",It.style.background=""}),It.addEventListener("drop",d=>{d.preventDefault(),xo=!1;const h=Array.from(d.dataTransfer?.files??[]);We(It.dataset.batchDropzone??"",h)})),e.querySelectorAll("[data-batch-override-floor]").forEach(d=>{d.addEventListener("change",()=>{const h=Ia.find(q=>q.id===d.dataset.batchOverrideFloor);h&&(h.matchedFloorId=d.value||null,ee())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Ia=[],ee()}),e.querySelectorAll("[data-remove-batch-file]").forEach(d=>{d.onclick=()=>{En||(Ia=Ia.filter(h=>h.id!==d.dataset.removeBatchFile),ee())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(En||!i.scope.canEditDeployment||!t.upsertFloor)return;const d=$a(st);if(!Rr(Ia,d).ready){Bt="请逐张选择不同的目标楼层，或移除不需要的文件。",ee();return}const h=[...Ia];En=!0,Bt="",ee();for(const q of h){const R=d.find(Le=>Le.id===q.matchedFloorId);try{if(!pa(B,i.scope,R.id))throw new Error("当前账号无法更换该楼层图纸");const Le=await _s(q.file,1800,.84);if(Et||!i.scope.canEditDeployment||st!==R.buildingId||!pa(B,i.scope,R.id))throw new Error("楼层范围已变更，请重新选择。");await t.upsertFloor({id:R.id,buildingId:R.buildingId,kind:R.kind,level:R.level,name:R.name,areaSqm:R.areaSqm,expectedPlanVersion:R.plan?.planVersion??0,planImageUrl:Le}),Ia=Ia.filter(Te=>Te.id!==q.id),ko.push(`${q.file.name} → ${R.name}`),ba?.floorId===R.id&&(ba=null)}catch(Le){q.error=la(Le)}}En=!1,Ia.length?Bt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(Lt=`已导入 ${ko.length} 张底图：${ko.join("、")}。`,yt()),await Xt(),jn||vl()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(d=>{d.addEventListener("click",async()=>{const h=Wr.find(R=>R.key===d.dataset.applyZoneTpl),q=B.floors.find(R=>R.id===d.dataset.tplFloor);if(!(!h||!q))try{for(const R of h.items)await t.upsertZone?.({floorId:q.id,name:`${q.name} ${R.suffix}`,category:R.category});Lt=`已按「${h.label}」模板为 ${q.name} 创建 ${h.items.length} 个功能区。`,await Xt()}catch(R){At(R),ee()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async d=>{const h=d.currentTarget,q=h.dataset.attachDoc,R=h.files?.[0],Le=B.floors.find(tt=>tt.id===q);if(!q||!R||!Le||!t.attachFloorDoc)return;const Te=R.size>=1024*1024?`${(R.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(R.size/1024))} KB`;try{if(!R.size||R.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");Ic(R.name,R.type);const tt=await ll(R);if(Et||ot!==q)return;await t.attachFloorDoc({floorId:q,name:R.name,category:Gd(R.name),boundScope:`${Le.name} ｜ 工程资料`,planVersion:Le.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Te,fileUrl:tt,mimeType:R.type||void 0}),Lt=`已为 ${Le.name} 关联文档「${R.name}」。`,await _t(),ee()}catch(tt){At(tt),ee()}}),e.querySelectorAll("[data-doc-category]").forEach(d=>{d.addEventListener("change",async()=>{const h=d.dataset.docCategory;if(!(!h||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(h,d.value),Lt=`已更新资料分类为「${d.value}」。`,await _t(),ee()}catch(q){At(q),ee()}})}),e.querySelectorAll("[data-del-doc]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.delDoc,q=I.find(R=>R.id===h);!h||!q||(yt(),Zt={title:`移除工程资料「${q.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:h}},ee())})}),e.querySelectorAll("[data-preview-doc]").forEach(d=>{d.addEventListener("click",async()=>{const h=I.find(R=>R.id===d.dataset.previewDoc);if(!h)return;const q=ut;try{const R=await jc(t,h);if(Et||q!==ut||ot!==h.floorId||!I.some(Le=>Le.id===h.id))return;R.type.startsWith("image/")&&!h.name.toLowerCase().endsWith(".dwg")?Xa={title:h.name,imageUrl:R.url}:(Ec(h.name,R.blob),Lt="已下载工程附件「"+h.name+"」。")}catch(R){if(Et||q!==ut)return;At(R)}ee()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const h=d.currentTarget.dataset.addZone,q=new FormData(d.currentTarget),R=String(q.get("zoneName")??"").trim(),Le=String(q.get("zoneCat")??"office");if(R)try{await t.upsertZone?.({floorId:h,name:R,category:Le}),Lt=`已添加功能区「${R}」。`,await Xt()}catch(Te){At(Te),ee()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(d=>{d.addEventListener("click",()=>{const h=B.floors.find(R=>R.id===ot),q=B.zones.find(R=>R.id===d.dataset.zoneListDraw&&R.floorId===ot);!h||!q||!bi(h).canWrite(q.id)||(y.open(h,q),ee(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(d=>{d.addEventListener("click",()=>{M=d.dataset.editZone??null,ee()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{M=null,ee()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const h=d.currentTarget,q=new FormData(h),R=String(q.get("zName")??"").trim(),Le=String(q.get("zCat")??"office");if(R)try{await t.upsertZone?.({id:h.dataset.saveEditZone,floorId:h.dataset.zoneFloor,name:R,category:Le,expectedRevision:B.zones.find(Te=>Te.id===h.dataset.saveEditZone)?.revision??0}),M=null,Lt=`已更新功能区「${R}」。`,await Xt()}catch(Te){At(Te),ee()}}),e.querySelectorAll("[data-del-zone]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.delZone,q=B.zones.find(R=>R.id===h);q&&kl(q)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.openCopyZones??null;yt(),jo=h,Ya=new Set,ee()})}),e.querySelectorAll("[data-copy-preset]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.copyPreset,q=$a(st).filter(R=>R.id!==jo);h==="empty"?Ya=new Set(q.filter(R=>R.kind==="above"&&B.zones.filter(Le=>Le.floorId===R.id).length===0).map(R=>R.id)):h==="above"?Ya=new Set(q.filter(R=>R.kind==="above").map(R=>R.id)):Ya.clear(),ee()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(d=>{d.addEventListener("change",()=>{const h=d.dataset.copyTargetFloor;h&&(d.checked?Ya.add(h):Ya.delete(h),ee())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async d=>{const h=d.currentTarget.dataset.confirmCopyZones,q=Array.from(Ya);if(!(!h||q.length===0))try{const R=await t.copyZonesToFloors?.(h,q)??0;yt(),Ya.clear(),Lt=`已将当前层功能区复用至 ${q.length} 个目标楼层（共新增 ${R} 个功能区）。`,await Xt()}catch(R){At(R),ee()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(d=>{d.addEventListener("click",async()=>{const h=d.dataset.scrubberFloor;h&&(Aa(h),await _t(),ee(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{Je=!0,ee(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Ut=e.querySelector("[data-dep-canvas-search]");Ut?.addEventListener("focus",()=>{Je||(Je=!0,ee(),e.querySelector("[data-dep-canvas-search]")?.focus())}),sn(Ut,d=>{he=d.currentTarget.value,Je=!0,ee();const h=e.querySelector("[data-dep-canvas-search]");h&&(h.focus(),h.setSelectionRange(he.length,he.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{Je=!Je,ee()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{Je=!1,ee();const d=e.querySelector("[data-compact-search]");(d?.getClientRects().length?d:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(d=>{d.addEventListener("click",()=>{Ge=d.dataset.devFilter??"all",ee()})}),e.querySelectorAll("[data-brush]").forEach(d=>{d.addEventListener("click",()=>{K=d.dataset.brush??"device",ee()})}),e.querySelectorAll("[data-dep-zoom]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.depZoom;h==="in"?$t=Math.min(2.6,Number(($t+.2).toFixed(2))):h==="out"?$t=Math.max(.6,Number(($t-.2).toFixed(2))):($t=1,Pt=0,fa=0),ms()})});const ea=e.querySelector('[data-role="dep-stage"]');if(ea&&!bt){let d=!1,h=0,q=0,R=0,Le=0;ea.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(d=!0,h=tt.clientX,q=tt.clientY,R=Pt,Le=fa,ea.classList.add("is-panning"),ea.setPointerCapture?.(tt.pointerId))}),ea.addEventListener("pointermove",tt=>{d&&(Pt=R+(tt.clientX-h),fa=Le+(tt.clientY-q),ms())});const Te=()=>{d&&(d=!1,ea.classList.remove("is-panning"))};ea.addEventListener("pointerup",Te),ea.addEventListener("pointercancel",Te),ea.addEventListener("wheel",tt=>{tt.preventDefault();const kt=tt.deltaY<0?.12:-.12;$t=Math.max(.6,Math.min(2.6,Number(($t+kt).toFixed(2)))),ms()},{passive:!1}),ea.addEventListener("dblclick",tt=>{tt.target?.closest("button")||($t=1,Pt=0,fa=0,ms())})}e.querySelectorAll("[data-drag-pin]").forEach(d=>{d.addEventListener("pointerdown",h=>{if(h.button!==0||bt||K!=="device"||!i.scope.canEditDeployment)return;const q=e.querySelector('[data-role="deploy-plan"]');if(!q)return;const R=d.dataset.dragPin,Le=d.style.left,Te=d.style.top,tt=h.clientX,kt=h.clientY;let qt=!1,Ht=.5,Mt=.5;const da=ja=>{const Fn=Math.hypot(ja.clientX-tt,ja.clientY-kt);if(!qt&&Fn<5)return;qt=!0,d.classList.add("is-dragging");const to=q.getBoundingClientRect();Ht=Math.max(.02,Math.min(.98,(ja.clientX-to.left)/to.width)),Mt=Math.max(.02,Math.min(.98,(ja.clientY-to.top)/to.height)),d.style.left=`${(Ht*100).toFixed(2)}%`,d.style.top=`${(Mt*100).toFixed(2)}%`},eo=()=>{os=void 0,window.removeEventListener("pointermove",da),window.removeEventListener("pointerup",Dl),window.removeEventListener("pointercancel",na),d.classList.remove("is-dragging")},na=()=>{eo(),d.style.left=Le,d.style.top=Te};os=na;const Dl=async()=>{if(eo(),Et||!qt)return;Ze=!0,window.setTimeout(()=>{Ze=!1},120);const ja=S.find(Fn=>Fn.id===R);if(ja){if(ja.planPoint&&Math.abs(ja.planPoint.x-Ht)<.001&&Math.abs(ja.planPoint.y-Mt)<.001){d.style.left=Le,d.style.top=Te;return}try{const Fn=B.floors.find(to=>to.id===ot)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:ja.id,floorId:ot,planVersion:Fn,x:Ht,y:Mt,expectedVersion:ja.version}),Qt(`已拖拽微调「${ja.name}」坐标（硬件绑定与物理复核保持不变）。`),await _t(),ee()}catch(Fn){d.style.left=Le,d.style.top=Te,At(Fn),ee()}}};window.addEventListener("pointermove",da),window.addEventListener("pointerup",Dl),window.addEventListener("pointercancel",na)})}),sn(e.querySelector("[data-list-search]"),d=>{wo=d.currentTarget.value,ee();const h=e.querySelector("[data-list-search]");h&&(h.focus(),h.setSelectionRange(wo.length,wo.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",d=>{Qo=d.currentTarget.value??"all",ee()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",d=>{ni=d.currentTarget.value??"all",ee()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{wo="",Qo="all",ni="all",ee()}),e.querySelectorAll("[data-refresh-dep]").forEach(d=>{d.addEventListener("click",async()=>{await Xt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.createDeploymentDevice)return;const h=new FormData(d.currentTarget),q=String(h.get("devName")??"").trim(),R=String(h.get("devPreset")??"sensor"),Le=String(h.get("devZone")??"")||null,Te=Gi.find(tt=>tt.key===R)??Gi[0];if(!(!q||!ot))try{const tt=await t.createDeploymentDevice({projectId:it,buildingId:st,floorId:ot,logicalZoneId:Le,name:q,category:Te.category,defaultProxy:Te.defaultProxy,defaultRelay:Te.defaultRelay});yt(),Oe=tt.id,ct=!0,ft="binding",Xe=!1;const kt=!!B.floors.find(qt=>qt.id===ot)?.plan;bt=H==="device_marking"&&kt,!kt&&H==="device_marking"&&(Je=!0),Qt(bt?`已新增「${q}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${q}」（待入网 ｜ 未标记，${Te.hint}）。`),await _t(),ha(S.find(qt=>qt.id===tt.id)),ee()}catch(tt){Bt=la(tt),ee()}}),e.querySelectorAll("[data-pick-dev]").forEach(d=>{d.addEventListener("click",h=>{if(h.stopPropagation(),Ze)return;Oe=d.dataset.pickDev??null,ct=!0,ft="binding",Xe=!1;const q=S.find(R=>R.id===Oe);ha(q),ee()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(d=>{d.addEventListener("click",h=>{if(h.target?.closest("button"))return;Oe=d.dataset.openDevDrawer??null,ct=!0,ft="binding",Xe=!1;const q=S.find(R=>R.id===Oe);ha(q),ee()})}),e.querySelectorAll("[data-open-dev-params]").forEach(d=>{d.addEventListener("click",h=>{h.stopPropagation(),$i="more",Oe=d.dataset.openDevParams??null,ct=!0,ft="params",Xe=!1;const q=S.find(R=>R.id===Oe);ha(q),ee()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(d=>{d.addEventListener("click",async h=>{h.stopPropagation();const q=S.find(R=>R.id===d.dataset.quickVerifyDev);if(!(!q||!q.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:q.id,gatewayId:q.hardwareBinding.gatewayId,protocol:q.hardwareBinding.protocol,networkAddress:q.hardwareBinding.networkAddress,portOrChannel:q.hardwareBinding.portOrChannel,modbusUnitId:q.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:q.version}),Lt=`已完成「${q.name}」现场物理安装一键复核。`,await _t(),Oe===q.id&&ha(S.find(R=>R.id===q.id)),ee()}catch(R){At(R),ee()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(d=>{d.addEventListener("click",()=>{Xe=!Xe,ee()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.updateDeploymentDevice)return;const h=d.currentTarget,q=h.dataset.saveDevMeta,R=new FormData(h),Le=String(R.get("editDevName")??"").trim(),Te=String(R.get("editDevZone")??"")||null;if(Le)try{await t.updateDeploymentDevice(q,{name:Le,logicalZoneId:Te}),Xe=!1,Lt=`已更新设备基础信息「${Le}」。`,await _t(),ee()}catch(tt){At(tt),ee()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",d=>{const h=d.currentTarget.dataset.delDev,q=S.find(R=>R.id===h);!h||!q||(yt(),Zt={title:`删除设备「${q.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:h}},ee())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",d=>{const h=d.currentTarget.dataset.openPlanSwapReview??ot;yt(),is=h,ee()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async d=>{const h=d.currentTarget.dataset.clearPlanAlert;if(!(!h||!t.clearPlanChangeAlert))try{const q=Re[h];if(!q||h!==ot)return;await t.clearPlanChangeAlert(h,{expectedPlanVersion:q.currentVersion,devices:S.filter(R=>R.floorId===h&&R.planPoint).map(R=>({deviceId:R.id,version:R.version})),lightMarkers:ye.filter(R=>R.floorId===h).map(({id:R,x:Le,y:Te})=>({id:R,x:Le,y:Te}))}),await _t(),delete Re[h],yt(),Qt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),ee()}catch(q){At(q),ee()}}),e.querySelectorAll("[data-drawer-tab]").forEach(d=>{d.addEventListener("click",()=>{ft=d.dataset.drawerTab??"binding",ee()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",Ll),e.querySelectorAll("[data-toggle-place]").forEach(d=>{d.addEventListener("click",()=>{H!=="device_marking"?(H="device_marking",bt=!0):bt=!bt,ee()})}),e.querySelectorAll("[data-binding-field]").forEach(d=>{const h=()=>{const q=S.find(Le=>Le.id===Oe);if(!q||((!qe||qe.deviceId!==q.id)&&ha(q),!qe))return;const R=d.dataset.bindingField;if(R==="protocol"?qe.protocol=d.value:R==="gatewayId"?qe.gatewayId=d.value:R==="networkAddress"?qe.networkAddress=d.value:R==="portOrChannel"?qe.portOrChannel=d.value:R==="modbusUnitId"&&(qe.modbusUnitId=d.value),R==="protocol"){const Le=e.querySelector("[data-modbus-unit]");Le&&(Le.hidden=!d.value.startsWith("modbus_"))}He.set(q.id,{draft:{...qe},version:He.get(q.id)?.version??q.version})};d.addEventListener("input",h),d.addEventListener("change",h)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const d=S.find(h=>h.id===Oe);d&&((!qe||qe.deviceId!==d.id)&&ha(d),qe&&(qe.physicalInstalled=!qe.physicalInstalled,He.set(d.id,{draft:{...qe},version:He.get(d.id)?.version??d.version})),ee())}),e.querySelectorAll("[data-ping-dev]").forEach(d=>{d.addEventListener("click",h=>{h.stopPropagation();const q=S.find(R=>R.id===d.dataset.pingDev);q&&Jn("identify",q.id,[q.id],q.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async d=>{if(!t.addLightMarker)return;const h=d.currentTarget.dataset.addLightMarker,q=ye.filter(R=>R.deviceId===h).length+1;try{await t.addLightMarker({deviceId:h,floorId:ot,channel:`回路 ${q}`,label:`照明点位 ${q}`,x:Math.min(.86,.35+q*.1),y:.42}),K="light_marker",Qt(`已新增「回路 ${q}」可视化灯点。`),await _t(),ee()}catch(R){At(R),ee()}}),e.querySelectorAll("[data-del-light-marker]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const h=d.dataset.delLightMarker;if(h)try{await t.deleteLightMarker(h),await _t(),ee()}catch(q){At(q),ee()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const h=d.dataset.meshDev,q=d.dataset.toggleMeshRole,R=O[h]??{proxy:!1,relay:!1,meshUuid:Vr(ot)};try{await t.updateMeshRole(h,ot,{[q]:!R[q]}),ba?.floorId===ot&&(ba=null),Qt(`已更新节点 ${q.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await _t(),ee()}catch(Le){At(Le),ee()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async d=>{if(Ze)return;const h=S.find(Te=>Te.id===Oe),q=d.currentTarget.getBoundingClientRect(),R=Math.max(.02,Math.min(.98,(d.clientX-q.left)/q.width)),Le=Math.max(.02,Math.min(.98,(d.clientY-q.top)/q.height));if(bt&&h){try{const Te=B.floors.find(tt=>tt.id===ot)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:h.id,floorId:ot,planVersion:Te,x:R,y:Le,expectedVersion:h.version}),bt=!1,Qt(`已更新「${h.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await _t(),ee()}catch(Te){At(Te),ee()}return}if(K==="light_marker"&&h?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Te=ye.filter(tt=>tt.deviceId===h.id).length+1;try{await t.addLightMarker({deviceId:h.id,floorId:ot,channel:`回路 ${Te}`,label:`灯点 ${Te}`,x:Number(R.toFixed(4)),y:Number(Le.toFixed(4))}),Qt(`已为「${h.name}」布置「回路 ${Te}」可视化灯点。`),await _t(),ee()}catch(tt){At(tt),ee()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const d=Oe;d&&(He.delete(d),await _t(),ha(S.find(h=>h.id===d)),ee(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async d=>{d.preventDefault();const h=S.find(tt=>tt.id===Oe);if(!h)return;const q=new FormData(d.currentTarget),R=String(q.get("gatewayId")??"").trim(),Le=String(q.get("networkAddress")??"").trim(),Te=String(q.get("portOrChannel")??"").trim();if(h.category!=="gateway"&&!R){sa="请先为本层登记并选择所属上游网关，再保存硬件绑定。",ee();return}if(!Le){sa="请填写设备网络地址或通信主题后再保存硬件绑定。",ee();return}try{await t.updateDeviceHardwareBinding({deviceId:h.id,gatewayId:h.category==="gateway"?h.id:R,protocol:String(q.get("protocol")),networkAddress:Le,portOrChannel:Te,modbusUnitId:String(q.get("protocol")).startsWith("modbus_")&&q.get("modbusUnitId")?Number(q.get("modbusUnitId")):void 0,physicalInstalled:qe?.deviceId===h.id?qe.physicalInstalled:h.physicalInstalled,expectedVersion:He.get(h.id)?.version??h.version}),He.delete(h.id),sa="",ba?.floorId===ot&&(ba=null),Qt(`已保存「${h.name}」硬件绑定与物理复核状态。`),await _t(),Oe===h.id&&ha(S.find(tt=>tt.id===h.id)),ee()}catch(tt){At(tt),ee()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await _t(),ee()});const Rt=e.querySelector("[data-save-dev-params]");if(Rt){const d=Rt.dataset.saveDevParams,h=S.find(Le=>Le.id===d),q=le.get(d),R=Rt.querySelector("[type=submit]");if(h&&q?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const Le=t.saveDeviceParams.bind(t);Rt.addEventListener("input",()=>{R.disabled=mt.has(d)||!mr(Rt,h,q.values)}),Rt.addEventListener("submit",async Te=>{Te.preventDefault();const tt=mr(Rt,h,q.values);if(!(!tt||mt.has(d)||!i.scope.canEditDeployment||ot!==h.floorId||le.get(d)!==q)){R.disabled=!0,mt.add(d);try{if(await Le(d,h.floorId,tt,q.signature),Et||ot!==h.floorId)return;ba?.floorId===h.floorId&&(ba=null),Qt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await _t()}catch(kt){!Et&&ot===h.floorId&&(le.set(d,{state:"error",message:"参数未确认保存，请重新读取。"+la(kt)}),At(kt))}finally{mt.delete(d),!Et&&ot===h.floorId&&ee()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const d=S.find(h=>h.id===Oe);d&&$l(d)}),e.querySelectorAll("[data-ftt-dev]").forEach(d=>{d.addEventListener("click",h=>{h.stopPropagation();const q=S.find(R=>R.id===d.dataset.fttDev);q&&$l(q)})}),e.querySelectorAll("[data-batch-ftt]").forEach(d=>{d.addEventListener("click",()=>void wl(ot))}),e.querySelectorAll("[data-floor-ftt]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.floorFtt;h&&wl(h)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ba=null,ee()}),e.querySelectorAll("[data-export-inv]").forEach(d=>{d.addEventListener("click",()=>Pc())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Yt)return;const d=S.filter(q=>$n(q)&&(q.category==="lighting"||q.category==="sensor")).map(q=>q.id),h=new Set([...Yt.draftMemberIds,...d]);Yt.draftMemberIds=Array.from(h),Bt="",ee()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertDeviceGroup)return;const h=d.currentTarget,q=h.dataset.saveGroup||void 0,R=new FormData(h),Le=String(R.get("gName")??"").trim(),Te=R.get("gTrack")??"mesh_auto",tt=String(R.get("gType")??"灯光联动组"),kt=Array.from(new Set(R.getAll("gMemberIds").map(Ht=>String(Ht)).filter(Boolean)));if(!Le)return;const qt=kt.map(Ht=>S.find(Mt=>Mt.id===Ht)).filter(Ht=>!!(Ht&&Ht.category!=="gateway"));if(Te==="mesh_auto"&&tt.includes("灯")&&!qt.some(Ht=>Ht.category==="lighting")){Bt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",ee();return}if(qt.length===0){Bt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",ee();return}try{await t.upsertDeviceGroup({id:q,track:Te,groupType:tt,name:Le,floorId:ot,includesAdapter:Te==="mesh_auto",deviceIds:kt}),yt(),Qt(`${q?"已更新":"已新建"}${Te==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${Le}」（${kt.length} 台成员）。`),await _t(),ee()}catch(Ht){Bt=la(Ht),ee()}}),e.querySelectorAll("[data-del-group]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.delGroup,q=dt.find(R=>R.id===h);!h||!q||(yt(),Zt={title:`删除设备分组「${q.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:h}},ee())})}),e.querySelectorAll("[data-test-group]").forEach(d=>{d.addEventListener("click",()=>{const h=dt.find(R=>R.id===d.dataset.testGroup);if(!h)return;const q=S.filter(R=>h.deviceIds.includes(R.id)&&R.category!=="gateway");q.length&&Jn("group_test",h.id,q.map(R=>R.id),ot)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Dc()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{oi=[],ee()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!ot){At("当前未选中可同步的楼层或后端同步接口未就绪。"),ee();return}const d=ot;if(!i.scope.canEditDeployment||!pa(B,i.scope,d)||Fe.has(d))return;const h=F[d]??ve;Fe.add(d),ee();try{const q=await t.syncEdgeGateway(d);if(Et)return;F[d]=q;const R=h.dirty||q.version!==h.version;R&&(delete Ve[d],ba?.floorId===d&&(ba=null)),ot===d&&(ve=q,H==="device_network"&&Qt(R?`已同步边缘基线 v${q.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${q.version}。`))}catch(q){!Et&&ot===d&&At(q,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{Fe.delete(d),!Et&&ot===d&&ee()}}),e.querySelectorAll("[data-topo-mode]").forEach(d=>{d.addEventListener("click",()=>{fl=d.dataset.topoMode??"mesh",ee()})}),e.querySelectorAll("[data-inventory-view]").forEach(d=>{d.onclick=()=>{Sn=d.dataset.inventoryView==="topology"?"topology":"list",ee(),e.querySelector(`[data-inventory-view="${Sn}"]`)?.focus()}});const ca=e.querySelector("[data-group-search]");sn(ca,d=>{ml=d.currentTarget.value,ee(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(d=>{d.onclick=()=>{ai=d.dataset.selectGroup??null,ee(),e.querySelector(`[data-select-group="${CSS.escape(ai??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(d=>{d.onclick=()=>{$i="binding",Oe=d.dataset.viewBinding??null,ct=!0,ft="binding",ha(S.find(h=>h.id===Oe)),ee()}});async function Qa(d,h){const q=[...Q.values()].flat().find(Te=>Te.id===d);if(!q||!i.scope.allowedFloorIds.includes(q.floorId))return;const R=G,Le=H;H=h,Aa(q.floorId),await _t(),!(ot!==q.floorId||!S.some(Te=>Te.id===d))&&(Oe=d,ct=!0,ft="binding",Kt={nav:Le,label:ao[Le].title,scope:R,deviceId:d},ha(q),ee(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(d=>{d.onclick=()=>{Qa(d.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(d=>{d.addEventListener("click",()=>{if(G.level!=="floor"){Qa(d.dataset.topoJump,"device_marking");return}Oe=d.dataset.topoJump??null,ct=!0,ft="binding",Xe=!1,Kt={nav:H,label:ao[H].title},H="device_marking";const h=S.find(q=>q.id===Oe);ha(h),ee()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async d=>{d.currentTarget.disabled=!0,await qn(),ee(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",d=>{ka=d.currentTarget.dataset.inspectConnection??null,xn="attention",dn="",ee(),ka&&e.querySelector(`[data-select-topo-conn="${CSS.escape(ka)}"],[data-expand-conn="${CSS.escape(ka)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",d=>{d.stopPropagation(),va=!va,ga=null,ee()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(d=>{d.addEventListener("click",h=>{h.stopPropagation();const q=d.dataset.toggleConnRowMenu??null;ga=ga===q?null:q,va=!1,ee()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(d=>{d.addEventListener("click",()=>{ka=d.dataset.selectTopoConn??null,ee()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(d=>{d.addEventListener("click",async()=>{const h=d.dataset.connJumpDev??null,q=d.dataset.connJumpFloor??"",R=G;q&&Aa(q),Oe=h,ct=!0,ft="binding",Kt={nav:"connections",label:"系统接入",scope:R},H="device_list",await _t(),ha(S.find(Le=>Le.id===h)),ee()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{gi(it)||(va=!1,yt(),Zt={title:"确认重启边缘服务",body:`重启期间边缘网关通信可能短暂中断。确认重启「${B.projects.find(d=>d.id===it)?.name??it}」的边缘服务吗？`,confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:it}},ee())}),e.querySelectorAll("[data-conn-view]").forEach(d=>{d.addEventListener("click",()=>{es=d.dataset.connView??"list",ee()})}),sn(e.querySelector("[data-conn-search]"),d=>{dn=d.currentTarget.value,ee();const h=e.querySelector("[data-conn-search]");h&&(h.focus(),h.setSelectionRange(dn.length,dn.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",d=>{xn=d.currentTarget.value??"all",ee()}),e.querySelector("[data-conn-project]")?.addEventListener("change",d=>{const h=d.currentTarget.value,q=e.querySelector("[data-save-conn]"),R=new FormData(q);Kn={projectId:h,buildingId:"",floorId:"",name:String(R.get("cName")??""),protocol:String(R.get("cProto")??"bacnet_ip"),endpoint:String(R.get("cEndpoint")??"")},ee(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",d=>{const h=d.currentTarget.value,q=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!q)return;if(!h){q.disabled=!0,q.innerHTML='<option value="">全项目不限楼层</option>';return}q.disabled=!1;const R=$a(h);q.innerHTML=`<option value="">整栋 / 不限楼层</option>${R.map(Le=>`<option value="${o(Le.id)}">${o(Le.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertConnection)return;const h=d.currentTarget,q=h.dataset.saveConn||void 0,R=new FormData(h),Le=String(R.get("cName")??"").trim(),Te=String(R.get("cProto")??"bacnet_ip"),tt=String(R.get("cEndpoint")??"").trim(),kt=String(R.get("cBuilding")??"").trim(),qt=String(R.get("cFloor")??"").trim(),Ht=T.find(Mt=>Mt.id===q)?.projectId??String(R.get("cProject")??Kn?.projectId??"");if(Kn={projectId:Ht,name:Le,buildingId:kt,floorId:qt,protocol:Te,endpoint:tt},!Le||!tt||!B.projects.some(Mt=>Mt.id===Ht)||kt&&!B.buildings.some(Mt=>Mt.id===kt&&Mt.projectId===Ht)||qt&&!B.floors.some(Mt=>Mt.id===qt&&Mt.buildingId===kt)){Bt="请选择有效的项目和服务范围。",ee();return}try{const Mt=await t.upsertConnection({id:q,projectId:Ht,buildingId:kt,floorId:qt,name:Le,protocol:Te,endpoint:tt});yt(),sa="";const da=ro([Mt],G,i.scope).length>0;if(Lt=`已保存通道「${Le}」。${Ms[Mt.status]?.label??""}`,da)dn="",xn="all",ka=Mt.id;else{const eo=[B.projects.find(na=>na.id===Mt.projectId)?.name,B.buildings.find(na=>na.id===Mt.buildingId)?.name,B.floors.find(na=>na.id===Mt.floorId)?.name].filter(Boolean).join(" / ");Lt+=` · 归属 ${eo}，超出当前查看范围。`}await qn(),ee(),da&&e.querySelector(`[data-expand-conn="${CSS.escape(Mt.id)}"],[data-select-topo-conn="${CSS.escape(Mt.id)}"]`)?.focus()}catch(Mt){Bt=la(Mt),ee(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.delConn,q=T.find(R=>R.id===h);!h||!q||(yt(),ga=null,Zt={title:`删除接入通道「${q.name}」`,body:`删除后将停止对端点 ${q.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:h}},ee())})}),e.querySelectorAll("[data-expand-conn]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.expandConn??null;ka=ka===h?null:h,ee()})}),e.querySelectorAll("[data-ping-conn]").forEach(d=>{d.addEventListener("click",()=>{const h=T.find(q=>q.id===d.dataset.pingConn);h&&Jn("connection_probe",h.id,[],h.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(d=>{d.addEventListener("click",async()=>{const h=d.dataset.endpointVal??"",q=d.dataset.copyEndpoint??null;ga=null;try{await navigator.clipboard.writeText(h),si=q,Lt=`已复制接入端点：${h}`,ee(),window.setTimeout(()=>{si=null,ee()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(d=>{d.addEventListener("click",()=>{gl=d.dataset.accFilter??"all",ee()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(d=>{d.addEventListener("click",async()=>{const h=d.dataset.toggleDeferFloor,q=d.dataset.deferNext==="1";if(!(!h||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!pa(B,i.scope,h)||nt.has(h))){nt.add(h);try{const R=await t.toggleFloorDeferred(h,q);if(Et)return;if(R.includes(h)!==q)throw new Error("本期范围未确认，请重新读取。");if(q?gt.add(h):gt.delete(h),delete Me[h],await Ja(),Et)return;const Le=B.floors.find(Te=>Te.id===h)?.name??h;Lt=q?`已将「${Le}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${Le}」恢复纳入本期交付范围。`,ee()}catch(R){At(R),ee()}finally{nt.delete(h)}}})});async function za(d){const h={batch:d,meta:null};Dt=h,ee();try{if(!pa(B,i.scope,d.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const q=await t.getDeliverySnapshotMeta(d.id);if(q&&(q.batchId!==d.id||q.floorId!==d.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");h.meta=q??{batchId:d.id,floorId:d.floorId,floorName:B.floors.find(R=>R.id===d.floorId)?.name??d.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(q){h.error="交付证据读取失败。"+la(q)}!Et&&Dt===h&&ee()}e.querySelectorAll("[data-open-snapshot]").forEach(d=>{d.onclick=()=>{const h=Z.find(q=>q.id===d.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(q.floorId));h&&(yt(),za(h))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Dt&&za(Dt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const h=d.currentTarget,q=h.dataset.signOffDelivery,R=new FormData(h),Le=String(R.get("signRecipient")??"").trim(),Te=String(R.get("signNote")??"").trim();if(!Le){Bt="请填写接收方签收人姓名与部门后再确认签收。",ee();return}if(Yn.has(q))return;const tt=Dt;Yn.add(q);try{const kt=Dt?.meta;if(!kt||kt.batchId!==q||!kt.configSignature||!Dt||!bn(ia(),Dt.batch,kt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const qt=await t.signOffDeliveryBatch(q,Le,Te,kt.configSignature);if(qt.id!==q||qt.floorId!==kt.floorId||qt.versionTag!==tt?.batch.versionTag||qt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ja(),Et||Dt!==tt)return;Bt="",Qt(`交付基线 ${qt.versionTag} 已由「${Le}」正式签收交付（状态：已交付）。`),await za(qt)}catch(kt){!Et&&Dt===tt&&(Bt=la(kt),ee())}finally{Yn.delete(q)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Xn=!Xn,Bt="",ee(),Xn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Xn=!1,Co="",Bt="",ee()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",d=>{Co=d.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const h=d.currentTarget,q=h.dataset.confirmRejectDelivery,R=String(new FormData(h).get("rejectReason")??"").trim();if(Co=R,!R){Bt="请填写具体退回整改原因后再确认退回。",ee(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Yn.has(q))return;const Le=Dt;Yn.add(q);try{if(!Dt?.meta||!bn(ia(),Dt.batch,Dt.meta).canSignOff||Dt.batch.id!==q||Dt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(h.inert)return;h.inert=!0;const Te=Dt.batch,tt=Dt.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const kt=await t.rejectDeliveryBatch(q,R,tt);if(kt.id!==Te.id||kt.floorId!==Te.floorId||kt.projectId!==Te.projectId||kt.versionTag!==Te.versionTag||kt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ja(),Et||Dt!==Le)return;yt(),Qt(`基线 ${kt.versionTag} 已退回整改（原因：${R}）。`),ee()}catch(Te){!Et&&Dt===Le&&(Bt=la(Te),ee())}finally{Yn.delete(q)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Dt?.meta&&Bc(Dt.batch,Dt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(d=>d.onclick=()=>{So=d.dataset.progressView==="history"?"history":"checks",ee(),e.querySelector(`[data-progress-view="${So}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(d=>{d.addEventListener("click",async()=>{const h=d.dataset.matrixFloor,q=d.dataset.matrixNav??"device_marking",R=d.dataset.matrixOffline==="1",Le=G;yt(),H=q,h&&Aa(h),Kt={nav:"acceptance",label:"配置进度",scope:Le,deviceId:d.dataset.matrixDevice,floorId:h},Oe=d.dataset.matrixDevice||null,ct=!!Oe,Oe&&(ft="binding"),q==="project_config"&&(ne=h?"floor":"overview"),q==="device_list"&&R&&(Qo="offline"),await _t(),ee()})});const en=e.querySelector("[data-confirm-freeze]");en?.querySelector("[name=freezeNote]")?.addEventListener("input",d=>{ri=d.currentTarget.value});async function Fl(d){const h=en?.dataset.confirmFreeze;if(!en||!h||!i.scope.canEditDeployment||!pa(B,i.scope,h)||ss.has(h))return;const q=li,R=()=>!Et&&q===li&&Ln&&h===Lo,Le=String(new FormData(en).get("freezeNote")??"").trim();ss.add(h),en.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Te=>{Te.disabled=!0});try{let Te;if(d){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Te=await t.saveDeliveryStageSnapshot(h,Le||"阶段性施工留档")}else{const tt=Me[h];if(!tt||!go(ia(),h).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Te=await t.freezeDeliveryBatch(h,Le||"全层自检通过，正式交付冻结",tt)}if(Et)return;R()&&(yt(),Qt(d?`已保存阶段留档 ${Te.versionTag}（已核验 ${Te.verifiedCount}/${Te.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Te.versionTag}（核验 ${Te.verifiedCount}/${Te.deviceCount}），可在下方记录中执行「去签收」。`)),H==="acceptance"&&!Ln&&await Ja()}catch(Te){R()&&(Bt=la(Te))}finally{ss.delete(h),!Et&&(!Ln||Lo===h)&&ee()}}en?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Fl(!0)}),en?.addEventListener("submit",d=>{d.preventDefault(),Fl(!1)})}const _l=ul(e);function ki(){Et||(Et=!0,e.removeEventListener("click",Ml),J?.(),Ae?.(),U?.remove(),Y?.(),Y=void 0,De?.(),ut+=1,ps+=1,di+=1,document.removeEventListener("keydown",yl),document.removeEventListener("click",mi),jt=Di(),Vn?.abort(),os?.(),hi?.(),_l.destroy())}try{return e.addEventListener("click",Ml),we?await us(we):await Xt(),document.addEventListener("keydown",yl),document.addEventListener("click",mi),ya&&(sa="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",ee()),ki}catch(w){throw ki(),w}}const br="pacom.web.home.list-width",hr=400,io=320,hu=12;function yu(){let e=hr;try{const a=ta.persistent.getItem(br),n=Number(a);Number.isFinite(n)&&n>=io&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=hr,c=e;const u=r=>{c=Math.max(io,Math.min(i,Math.round(r))),n.style.setProperty("--home-list-width",c+"px"),s.setAttribute("aria-valuenow",String(c)),s.setAttribute("aria-valuetext",c+" 像素")},y=()=>{const r=n.clientWidth;i=Math.max(io,Math.floor(Math.min(r*.7,r-io-hu))),s.setAttribute("aria-valuemin",String(io)),s.setAttribute("aria-valuemax",String(i)),u(l?c:e)};function p(){e=c;try{ta.persistent.setItem(br,String(e))}catch{}}y(),t=new ResizeObserver(y),t.observe(n),s.addEventListener("pointerdown",r=>{r.button!==0||!r.isPrimary||(l={id:r.pointerId,initial:c,offset:r.clientX-n.getBoundingClientRect().left-c},s.setPointerCapture(r.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",r=>{r.pointerId===l?.id&&u(r.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",r=>{r.pointerId===l?.id&&(u(r.clientX-n.getBoundingClientRect().left-l.offset),c!==l.initial&&p(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),u(e)}),s.addEventListener("keydown",r=>{if(r.altKey||r.ctrlKey||r.metaKey)return;const m=r.shiftKey?32:16,b={ArrowLeft:c-m,ArrowRight:c+m,Home:io,End:i};if(!Object.hasOwn(b,r.key))return;r.preventDefault();const j=c;u(b[r.key]),c!==j&&p()})}}}function yr(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function $u(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function To(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Ma(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function $r(e){const t=$u(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=To(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const wr={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},wu={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Su=je("chevron-down",12);function ze(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Sr(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function xu(e,t,a){const n=Ha(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,c=ce=>a.scope.allowedFloorIds.includes(ce),u=n.floors.filter(ce=>c(ce.id)),y=i||n.projects.length<=1&&n.buildings.length<=1&&u.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",p=y!=="floors-only",r=y==="floors-only"&&u.length<=1;let m=cn(),b="devices";const j=yu(),x=$o();let C=!1,f="",v="all",k="all";const g=new URLSearchParams(window.location.hash.split("?")[1]??"");g.get("scope")==="all"&&(m={level:"all-projects"});const U=u.find(ce=>ce.id===g.get("floor")),z=n.buildings.find(ce=>ce.id===(U?.buildingId??g.get("building"))),ae=n.projects.find(ce=>ce.id===g.get("project"));ae&&(m={level:"project",projectId:ae.id}),z&&(m={level:"building",projectId:z.projectId,buildingId:z.id}),U&&z&&(m={level:"floor",projectId:z.projectId,buildingId:z.id,floorId:U.id});const re=g.get("device"),L=g.get("zone");let N=re,te=!!re,H,be=re||U&&!L?"canvas":"list",ne="control",G="",ke=!1,Be="today",Ce="devices";const _=t.mode==="demo",W=new Set,Y=new Set;let J=[],Ae=[],De=[],Qe=[],se=null,me=null,Ne=null,we=null,D=[],P=0,ie="",B=!1,_e="",Ye="",S=!1,Q=0;const oe=new Map,ge=new Map;let de=[],ye=[];function O(ce){const Se=F(ce,J,de,ye);Ae=Se.alarms,De=Se.orders}const A={devices:new Set,alarms:new Set,orders:new Set};function ve(ce,Se){const $e=A[ce].size;if(!$e)return String(Se);const Ie=Re(m).length;return $e>=Ie?"暂无数据":`${Se}（已读 ${Ie-$e}/${Ie} 层）`}function F(ce,Se,$e,Ie){return al(ce,a.scope,Se,$e,Ie)}let le=1,Fe=0,mt=0,nt=!1,dt=null,I=!1;function T(ce,Se){const $e=La(ce);return $e.status==="forbidden"?`当前账号无权查看${Se}（403）`:`${Se}加载失败：${$e.detail}`}function V(ce,Se){if(Se<=1)return{left:50,top:48};if(Se===2)return ce===0?{left:56,top:44}:{left:34,top:60};const $e=Math.min(3,Math.ceil(Math.sqrt(Se))),Ie=Math.ceil(Se/$e),pe=ce%$e,$=Math.floor(ce/$e),M=$e===1?50:20+60/($e-1)*pe,K=Ie===1?48:24+52/(Ie-1)*$;return{left:Math.round(M),top:Math.round(K)}}function Z(){return n.zones.filter(ce=>!(m.level==="floor"&&ce.floorId!==m.floorId||i&&!i.includes(ce.id)))}function fe(ce){return[...n.floors.filter($e=>$e.buildingId!==ce?!1:y==="floors-only"?a.scope.allowedFloorIds.includes($e.id):!0)].sort(($e,Ie)=>Sr(Ie.name)-Sr($e.name))}function Me(ce){const Se=fe(ce),$e=Se.filter($=>$.kind==="above").sort(($,M)=>$.level-M.level),Ie=$e.find($=>!!$.plan),pe=$e.find($=>$.level===1)??$e[0];return Ie??pe??Se.find($=>!!$.plan)??Se[0]??null}function Re(ce){if(ce.level==="floor")return u.filter(Se=>Se.id===ce.floorId);if(ce.level==="building")return fe(ce.buildingId).filter(Se=>c(Se.id));if(ce.level==="project"){const Se=new Set(n.buildings.filter($e=>$e.projectId===ce.projectId).map($e=>$e.id));return u.filter($e=>Se.has($e.buildingId))}return u}function Ve(ce){if(ce.level==="all-projects")return"全部项目";const Se=n.projects.find(pe=>pe.id===ce.projectId);if(ce.level==="project")return Se?.name??"当前项目";const $e=n.buildings.find(pe=>pe.id===ce.buildingId);if(ce.level==="building")return[Se?.name,$e?.name].filter(Boolean).join(" ")||"当前楼宇";const Ie=n.floors.find(pe=>pe.id===ce.floorId);return[Se?.name,$e?.name,Ie?.name].filter(Boolean).join(" ")||"当前楼层"}function gt(ce){const Se=new Set(fe(ce).map($e=>$e.id));return Ae.some($e=>Se.has($e.floorId)&&$e.status==="active")}function St(ce){return Ae.some(Se=>Se.floorId===ce&&Se.status==="active")}function ut(ce){const Se=n.projects[0];if(!Se)return{level:"all-projects"};let $e=ce;if($e.level==="floor"){const Ie=$e.floorId,pe=n.floors.find(M=>M.id===Ie&&c(M.id)),$=pe?n.buildings.find(M=>M.id===pe.buildingId):null;pe&&$?$e={level:"floor",projectId:$.projectId,buildingId:$.id,floorId:pe.id}:$e={level:"all-projects"}}else if($e.level==="building"){const Ie=$e.buildingId,pe=n.buildings.find($=>$.id===Ie);pe?$e={level:"building",projectId:pe.projectId,buildingId:pe.id}:$e={level:"all-projects"}}else if($e.level==="project"){const Ie=$e.projectId;n.projects.find($=>$.id===Ie)||($e={level:"all-projects"})}if(ce.level!=="all-projects"&&$e.level==="all-projects"&&n.projects.length===1){const Ie=y==="floors-only"?u[0]:void 0;return Ie?{level:"floor",projectId:Se.id,buildingId:Ie.buildingId,floorId:Ie.id}:{level:"project",projectId:Se.id}}return $e}async function Ze(ce,Se="navigation"){const $e=Se==="initial";Se!=="picker"&&(C=!1);const Ie=++P;if(n.projects.length===0){m={level:"all-projects"},Sa(m),J=[],Ae=[],De=[],Qe=[],me=null,Ne=null,we=null,D=[],st();return}const pe=ut(ce),[$,M=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!$e&&typeof history<"u"&&$==="home"){const K=yr(m),he=yr(pe);if(K!==he){const xe=new URLSearchParams(M);if(!["scope","project","building","floor"].some(Ge=>xe.has(Ge))){for(const[Ge,Je]of new URLSearchParams(K.slice(K.indexOf("?")+1)))xe.set(Ge,Je);history.replaceState(history.state,"","#home?"+xe)}history.pushState(history.state,"",he)}}if(f="",v="all",H=void 0,ie="",S=!1,nt=!1,se=null,oe.clear(),de=[],ye=[],_e="",Ye="",Object.values(A).forEach(K=>K.clear()),J=[],Ae=[],De=[],N=$e?re:null,te=!1,B=!0,m=pe,Sa(pe),me=null,Ne=null,we=null,D=[],Qe=[],G="",k=$e&&L?L:"all",ke=!1,Y.clear(),le=1,Fe=0,mt=0,dt&&(dt(),dt=null),st(),m.level==="floor"){const K=m.floorId,[he,xe,Ge,Je]=await Promise.allSettled([t.getFloorDevices(K),t.listAlarms(K),t.listWorkOrders(K),t.listFloorDocs?t.listFloorDocs(K):Promise.resolve([])]);if(I||Ie!==P||m.level!=="floor"||m.floorId!==K)return;he.status==="fulfilled"?(J=Fa(he.value,K,a.scope),ie=K):(J=[],N=null,te=!1,A.devices.add(K),me=T(he.reason,"该楼层设备")),xe.status==="fulfilled"?de=xe.value:(Ae=[],A.alarms.add(K),Ne=T(xe.reason,"该楼层告警")),Ge.status==="fulfilled"?ye=Ge.value:(De=[],A.orders.add(K),we=T(Ge.reason,"该楼层工单")),O(K),i&&he.status==="rejected"&&(A.alarms.add(K),A.orders.add(K)),Qe=Je.status==="fulfilled"?Je.value:[],Ye=Je.status==="rejected"?T(Je.reason,"楼层文档"):"",me||(J.some(qe=>qe.id===N)?$e&&re&&(te=!0,be="canvas"):(N=J[1]?.id??J[0]?.id??null,te=!1));const ct=()=>!I&&Ie===P,ft={device:0,alarm:0,receipt:0,order:0},Oe=async qe=>{if(!ct())return;const He=qe.type==="control.receipt.updated"?"receipt":qe.type==="alarm.changed"?"alarm":qe.type==="telemetry.updated"||qe.type==="device.connectivity"?"device":null;if(!He)return;const Xe=qe.type==="control.receipt.updated"?oe.get(qe.batchId):void 0;if(He==="receipt"&&(!Xe||Xe.complete))return;const bt=Xe?++Xe.revision:++ft[He],$t=()=>ct()&&(Xe?Xe.revision:ft[He])===bt;try{if(qe.type==="control.receipt.updated"){const Pt=await t.getControlBatch(qe.batchId);$t()&&Xe&&Pt.batchId===qe.batchId&&Ct(Pt,Xe)}else if(He==="device"){const Pt=await t.getFloorDevices(K);if(!$t())return;J=Fa(Pt,K,a.scope),ie=K,A.devices.delete(K),me=null,i&&(Ne||A.alarms.delete(K),we||A.orders.delete(K)),O(K)}else{const Pt=await t.listAlarms(K);if(!$t())return;de=Pt,O(K),Ne=null,(!i||!me)&&A.alarms.delete(K)}}catch(Pt){if(!$t())return;He==="device"?(J=[],ie="",te=!1,i&&(Ae=[],De=[],A.alarms.add(K),A.orders.add(K)),A.devices.add(K),me=T(Pt,"该楼层设备")):He==="alarm"?(de=[],O(K),A.alarms.add(K),Ne=T(Pt,"该楼层告警")):_e=T(Pt,"控制回执")}$t()&&Vt()};dt=t.subscribeFloorEvents(K,Oe,async()=>{if(!ct())return;nt=!1;const[qe,He,Xe]=[++ft.device,++ft.alarm,++ft.order],bt=[...oe.keys()].map(Sn=>wt(Sn,Ie)),[$t,Pt,fa]=await Promise.allSettled([t.getFloorDevices(K),t.listAlarms(K),t.listWorkOrders(K)]);ct()&&(qe===ft.device&&(J=$t.status==="fulfilled"?Fa($t.value,K,a.scope):[],ie=$t.status==="fulfilled"?K:"",me=$t.status==="rejected"?T($t.reason,"该楼层设备"):null,me?A.devices.add(K):A.devices.delete(K)),He===ft.alarm&&(de=Pt.status==="fulfilled"?Pt.value:[],Ne=Pt.status==="rejected"?T(Pt.reason,"该楼层告警"):null),Xe===ft.order&&(ye=fa.status==="fulfilled"?fa.value:[],we=fa.status==="rejected"?T(fa.reason,"该楼层工单"):null),Ne||i&&me?A.alarms.add(K):A.alarms.delete(K),we||i&&me?A.orders.add(K):A.orders.delete(K),O(K),Vt(),await Promise.all(bt))},()=>{ct()&&(nt=!0,Vt())})}else{te=!1;const K=Re(m);if(K.length===0)J=[],Ae=[],De=[];else{const he=[],xe=[],Ge=[],Je=[];for(let ct=0;ct<K.length;ct+=4){const ft=await Promise.all(K.slice(ct,ct+4).map(async Oe=>{const[qe,He,Xe]=await Promise.allSettled([t.getFloorDevices(Oe.id),t.listAlarms(Oe.id),t.listWorkOrders(Oe.id)]);return{fl:Oe,dRes:qe,aRes:He,wRes:Xe}}));if(Ie!==P)return;for(const{fl:Oe,dRes:qe,aRes:He,wRes:Xe}of ft){const $t=[n.buildings.find(fa=>fa.id===Oe.buildingId)?.name??"",Oe.name].filter(Boolean).join(" ")||Oe.id,Pt=F(Oe.id,qe.status==="fulfilled"?qe.value:[],He.status==="fulfilled"?He.value:[],Xe.status==="fulfilled"?Xe.value:[]);i&&qe.status==="rejected"&&(A.alarms.add(Oe.id),A.orders.add(Oe.id)),qe.status==="fulfilled"?he.push(...Fa(qe.value,Oe.id,a.scope)):(A.devices.add(Oe.id),Je.push(`${$t} 设备：${T(qe.reason,"设备")}`)),He.status==="fulfilled"?xe.push(...Pt.alarms):(A.alarms.add(Oe.id),Je.push(`${$t} 告警：${T(He.reason,"告警")}`)),Xe.status==="fulfilled"?Ge.push(...Pt.orders):(A.orders.add(Oe.id),Je.push(`${$t} 工单：${T(Xe.reason,"工单")}`))}}if(Ie!==P)return;J=he,Ae=xe,De=Ge,D=Je}}B=!1,st()}function zt(ce){return ce?n.zones.find(Se=>Se.id===ce)?.name??ce:"未分配逻辑区"}function Gt(){const ce=f.trim().toLowerCase();return J.filter(Se=>k!=="all"&&Se.logicalZoneId!==k||v!=="all"&&Se.category!==v?!1:ce?Se.name.toLowerCase().includes(ce)||Se.id.toLowerCase().includes(ce)||zt(Se.logicalZoneId).toLowerCase().includes(ce):!0)}async function wt(ce,Se){const $e=oe.get(ce);if(!$e||$e.complete)return;const Ie=++$e.revision,pe=()=>!I&&Se===P&&$e.revision===Ie;try{const $=await t.getControlBatch(ce);if(!pe())return;if($.batchId!==ce)throw new Error("回执批次不匹配。");Ct($,$e)}catch($){pe()&&(_e=T($,"控制回执"))}pe()&&Vt()}function Ct(ce,Se){if(m.level!=="floor"||ce.floorId!==m.floorId)throw new Error("回执范围不一致，请重新核对。");const $e=new Set(ce.receipts.map(Ie=>Ie.deviceId));if($e.size!==ce.receipts.length||ce.receipts.some(Ie=>!Se.ids.has(Ie.deviceId)||Ie.command!==Se.command||Ie.targetValue!==Se.value))throw new Error("控制回执与下发对象不一致。");Se.complete=$e.size===Se.ids.size&&ce.receipts.every(Ie=>["verified_success","rejected","timeout","failed"].includes(Ie.status)),(!se||(oe.get(se.batchId)?.sequence??0)<=Se.sequence)&&(se=ce,Se.sequence===Q&&(_e=Se.complete?"":"已提交，等待逐设备回执。"));for(const Ie of ce.receipts)Ie.status!=="verified_success"||!J.some(pe=>pe.id===Ie.deviceId)||(ge.get(Ie.deviceId)??0)>Se.sequence||(ge.set(Ie.deviceId,Se.sequence),Ie.command==="device.restore_auto"?W.delete(Ie.deviceId):W.add(Ie.deviceId))}async function Ot(ce,Se,$e){if(I||S||m.level!=="floor"||ie!==m.floorId||!s||!ce.length)return;const Ie=[...new Set(ce)];if(Ie.map(K=>J.find(he=>he.floorId===ie&&he.id===K)).some(K=>!K||!Ma(K,Se))){_e="所选设备未全部开放此控制项。",Vt();return}const $=P,M={sequence:++Q,ids:new Set(Ie),command:Se,value:$e,revision:0,complete:!1};S=!0,_e="正在提交设备控制…",Vt();try{const K=await t.dispatchControlBatch({floorId:ie,idempotencyKey:crypto.randomUUID(),targets:Ie.map(he=>({deviceId:he,command:Se,targetValue:$e}))});if(I||$!==P)return;if(!K.batchId)throw new Error("缺少控制批次号。");Ct(K,M),oe.set(K.batchId,M),M.complete||wt(K.batchId,$)}catch(K){if(I||$!==P)return;_e=K instanceof Error?`控制未确认：${K.message}`:"控制未确认，请核对设备状态。"}finally{!I&&$===P&&(S=!1,Vt())}}function Vt(){if(Rs(e,Vt))return;const ce=document.activeElement,Se=ce?.dataset?.role,$e=ce&&"selectionStart"in ce?ce.selectionStart:null,Ie=ce&&"selectionEnd"in ce?ce.selectionEnd:null,pe=e.querySelector(".pacom-list")?.scrollTop??0;st();const $=e.querySelector(".pacom-list");if($&&($.scrollTop=pe),Se==="search"||Se==="space-search"){const M=e.querySelector(`[data-role="${Se}"]`);M&&(M.focus(),$e!==null&&Ie!==null&&M.setSelectionRange($e,Ie))}}function xa(){const ce=e.querySelector('[data-role="canvas-viewport"]');ce&&(ce.style.transform=`translate(${Fe}px, ${mt}px) scale(${le})`);const Se=e.querySelector('[data-role="zoom-label"]');Se&&(Se.textContent=`${Math.round(le*100)}%`)}function ma(ce,Se){return`<div class="pacom-directory-empty"><span>${Se?"没有匹配的":"暂无"}${ce}</span>${Se?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function Wt(){const ce=m;if(ce.level==="all-projects"){const Ie=f.trim().toLowerCase(),pe=n.projects.filter($=>!Ie||$.name.toLowerCase().includes(Ie));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${pe.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${pe.map($=>{const M=n.buildings.filter(K=>K.projectId===$.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${ze($.id)}">
                  <div>
                    <div class="pacom-row-title">${ze($.name)}</div>
                    <div class="pacom-row-sub">${ze($.city??"")} ｜ 楼宇数量 ${M}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${pe.length?"":ma("项目",!!Ie)}
        </div>
      `}if(ce.level==="project"){const Ie=f.trim().toLowerCase(),pe=n.buildings.filter($=>$.projectId===ce.projectId&&(!Ie||$.name.toLowerCase().includes(Ie)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${pe.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${pe.map($=>{const M=new Set(fe($.id).map(Je=>Je.id)),K=J.filter(Je=>M.has(Je.floorId)),he=K.filter(Je=>Je.connectivity==="online").length,xe=gt($.id),Ge=K.length?Math.round(he/K.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${ze($.projectId)}:${ze($.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${xe?"pacom-dot--warning":he>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ze($.name)}</div>
                      <div class="pacom-row-sub">地上 ${$.aboveFloors} 层 ｜ ${$.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Ge!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Ge!==null?`在线 ${Ge}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${pe.length?"":ma("楼宇",!!Ie)}
        </div>
      `}if(ce.level==="building"){const Ie=f.trim().toLowerCase(),pe=fe(ce.buildingId).filter(M=>!Ie||M.name.toLowerCase().includes(Ie)),$=n.buildings.find(M=>M.id===ce.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${ze($?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${pe.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${pe.map(M=>{const K=c(M.id),he=Ae.filter(xe=>xe.floorId===M.id&&xe.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${K?"":"opacity:0.6;"}" data-nav-scope="floor:${ze(ce.projectId)}:${ze(ce.buildingId)}:${ze(M.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${he>0?"pacom-dot--warning":M.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ze($?.name??"")} ${ze(M.name)}</div>
                      <div class="pacom-row-sub">${M.plan?"2D 平面控图就绪":"暂未上传平面图"}${he>0?` ｜ ${he} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${K&&M.plan?"pacom-badge--online":"pacom-badge--neutral"}">${K?M.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${pe.length?"":ma("楼层",!!Ie)}
        </div>
      `}if(b==="devices"){const Ie=Gt(),pe=Z(),$=J.filter(M=>Y.has(M.id)&&Ma(M,"lighting.power")).map(M=>M.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${v==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${v==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${v==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${v==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${v==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${Ie.length} 台${s&&$.length?` ｜ 已选 ${$.length}`:""}</span>
          </div>
          ${pe.length>0&&!me?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${k==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${pe.map(M=>`<button type="button" class="pacom-zone-pill ${k===M.id?"is-active":""}" data-filter-zone="${ze(M.id)}">${ze(M.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${me?`<div class="pacom-alert-banner">${ze(me)}</div>`:Ie.length===0?ma("设备",!!f.trim()):Ie.map(M=>{const K=M.id===N&&te,he=Y.has(M.id),xe=Ca(M.connectivity,!!M.hardwareBinding),Ge=M.connectivity!=="online"?xe.label:M.category==="lighting"?`${M.telemetry.dimming?.value??"--"}%`:M.category==="hvac"?`${M.telemetry.setpoint?.value??"--"}°C`:M.category==="sensor"?`${M.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${K?"is-selected":""}">
                          ${s&&Ma(M,"lighting.power")?`<input type="checkbox" name="devCheck-${ze(M.id)}" data-check-device="${ze(M.id)}" ${he?"checked":""} aria-label="勾选 ${ze(M.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${ze(M.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${ze(M.name)}</span>
                              <span class="pacom-row-sub">${ze(zt(M.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${ze(wr[M.category])}</span>
                            </span>
                            <span class="pacom-badge ${xe.cls}">
                              <span class="pacom-dot ${xe.dot}"></span>${ze(Ge)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&$.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${$.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const Se=f.trim().toLowerCase();if(b==="zones"){const Ie=Z().filter($=>$.name.toLowerCase().includes(Se)),pe={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${Ie.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${Ie.map($=>{const M=J.filter(Je=>Je.logicalZoneId===$.id),K=M.filter(Je=>Je.connectivity==="online").length,he=M.filter(Je=>Je.category==="lighting"||Je.category==="hvac").length,xe=k===$.id,Ge=pe[$.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${xe?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${ze(xe?"all":$.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${ze($.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${K}/${M.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Ge.temp} ｜ ${Ge.occ}</div>
                  ${he>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${ze($.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${ze($.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${Ie.length?"":ma("功能区",!!Se)}
        </div>
      `}const $e=Ae.filter(Ie=>(Ie.title+" "+Ie.message).toLowerCase().includes(Se));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${$e.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Ne?`<div class="pacom-alert-banner">${ze(Ne)}</div>`:$e.length===0?ma("告警",!!Se):$e.map(Ie=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${ze(Ie.title)}</strong>
                      <span class="pacom-badge ${Ie.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${Ie.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${ze(Ie.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${ze(Ie.deviceId)}">定位设备</button>
                      ${Ie.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${ze(Ie.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Za(ce){const Se=m,$e=Z().length,Ie=Se.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[b]:Se.level==="building"?"搜索楼层…":Se.level==="project"?"搜索楼宇…":"搜索项目…",pe=Se.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",ve("devices",J.length)],["zones","区域",$e],["alarms","告警",ve("alarms",ce)]].map(([$,M,K])=>`<button type="button" class="pacom-tab" aria-pressed="${b===$}" data-hud-tab="${$}">${M} ${K}</button>`).join("")}
        </div>`:(Se.level==="project"||Se.level==="building")&&ce>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${ve("alarms",ce)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${je("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${Ie}" value="${ze(f)}" aria-label="${Ie}" />
          </label>
          ${pe}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${Wt()}</div>
      </aside>
    `}function Pa(ce){if(r||m.level!=="building"&&m.level!=="floor")return"";const Se=m.buildingId,$e=m.projectId,Ie=fe(Se);return!p&&Ie.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${p?`<button type="button" class="pacom-elev-item ${m.level==="building"?"is-active":""}" data-nav-scope="building:${ze($e)}:${ze(Se)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${Ie.map(pe=>{const $=c(pe.id),M=m.level==="floor"&&m.floorId===pe.id,K=Ae.filter(xe=>xe.floorId===pe.id&&xe.status==="active").length,he=K>0;return`
              <button type="button" class="pacom-elev-item ${M?"is-active":""} ${$?"":"is-locked"}"
                data-nav-scope="floor:${ze($e)}:${ze(Se)}:${ze(pe.id)}"
                title="${ze(pe.name)}${$?he?` ｜ ${K} 条告警`:"":"（无权限）"}">
                ${he?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${ze(pe.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Ta(ce,Se){const $e=m;if($e.level==="floor")return me?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${Ce==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${Ce==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${Ce==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${je("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(le*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${je("plus",14)}</button>
        </div>
      `;const Ie=J.length>0?Math.round(ce/J.length*100):null,pe=_?$e.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",$=_?"96.2%":"暂无数据",M=_?String(Math.round(96.2*.45+93.6*.35+(Ie??100)*.2)):Ie!==null?`${Ie}%`:"暂无数据",K=_?"健康":"在线率",he=$e.level==="building"?Me($e.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${Ie!==null&&Ie>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${K} <strong>${M}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${$}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${pe}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Se>0||A.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${ve("alarms",Se)}</strong></span>
        </button>
        ${$e.level==="building"&&he?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${ze($e.projectId)}:${ze($e.buildingId)}:${ze(he.id)}">进入 ${ze(he.name)} 平面图 →</button>`:""}
      </div>
    `}function Ft(ce,Se){const $e=m;if($e.level==="all-projects")return`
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
            ${n.projects.map((M,K)=>{const he=new Set(n.buildings.filter(qe=>qe.projectId===M.id).map(qe=>qe.id)),xe=new Set(n.floors.filter(qe=>he.has(qe.buildingId)).map(qe=>qe.id)),Ge=J.filter(qe=>xe.has(qe.floorId)),Je=Ge.filter(qe=>qe.connectivity==="online").length,ct=Ae.filter(qe=>xe.has(qe.floorId)&&qe.status==="active").length,ft=[...xe].some(qe=>A.devices.has(qe))?"设备数据不完整":Ge.length>0?`在线 ${Math.round(Je/Ge.length*100)}%${ct>0?` ｜ 告警 ${ct}`:""}`:"暂无设备",Oe=V(K,n.projects.length);return`
                <button type="button" class="pacom-pin ${K===0?"is-selected":""}" style="left:${Oe.left}%; top:${Oe.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${ze(M.id)}">
                  <span class="pacom-dot ${ct>0||[...xe].some(qe=>A.alarms.has(qe)||A.devices.has(qe))?"pacom-dot--warning":Je>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${ze(M.name)} ｜ ${ft}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if($e.level==="project"){const M=n.projects.find(xe=>xe.id===$e.projectId)??n.projects[0],K=n.buildings.filter(xe=>!M||xe.projectId===M.id),he=K.map((xe,Ge)=>{const Je=new Set(fe(xe.id).map(Xe=>Xe.id)),ct=J.filter(Xe=>Je.has(Xe.floorId)),ft=ct.filter(Xe=>Xe.connectivity==="online").length,Oe=Ae.filter(Xe=>Je.has(Xe.floorId)&&Xe.status==="active").length,qe=[...Je].some(Xe=>A.devices.has(Xe))?"设备数据不完整":ct.length>0?`在线 ${Math.round(ft/ct.length*100)}%${Oe>0?` ｜ 告警 ${Oe}`:""}`:"暂无设备",He=V(Ge,K.length);return`
            <button type="button" class="pacom-pin ${Ge===0?"is-selected":""}" style="left:${He.left}%; top:${He.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${ze(xe.projectId)}:${ze(xe.id)}">
              <span class="pacom-dot ${Oe>0||[...Je].some(Xe=>A.alarms.has(Xe)||A.devices.has(Xe))?"pacom-dot--warning":ft>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${ze(xe.name)} ｜ ${qe}</span>
            </button>`}).join("");return M?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${ze(M.imageUrl)}" alt="${ze(M.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${he}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${je("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${ze(M?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传项目俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${K.map(xe=>`<button type="button" class="pacom-btn" data-nav-scope="building:${ze(xe.projectId)}:${ze(xe.id)}">${ze(xe.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if($e.level==="building"){const M=n.buildings.find(ct=>ct.id===$e.buildingId),K=Me($e.buildingId),he=fe($e.buildingId);if(!M?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${je("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${ze(M?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${he.slice(0,6).map(ct=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${ze($e.projectId)}:${ze($e.buildingId)}:${ze(ct.id)}">${ze(ct.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const xe=K?J.filter(ct=>ct.floorId===K.id):[],Ge=xe.filter(ct=>ct.connectivity==="online").length,Je=K&&A.devices.has(K.id)?"设备数据不完整":xe.length>0?`在线 ${Ge}/${xe.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${ze(M.imageUrl)}" alt="${ze(M.name)} 整栋实景图" style="max-height:74vh;" />
            ${K?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${ze($e.projectId)}:${ze($e.buildingId)}:${ze(K.id)}">
                    <span class="pacom-dot ${St(K.id)||A.devices.has(K.id)||A.alarms.has(K.id)?"pacom-dot--warning":Ge>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${ze(M.name)} ${ze(K.name)} ｜ ${Je}</span>
                  </button>`:""}
          </div>
        </div>
      `}const Ie=n.floors.find(M=>M.id===$e.floorId),pe=n.buildings.find(M=>M.id===$e.buildingId),$=Z();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${me?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${ze(me)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:Ie?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Fe}px, ${mt}px) scale(${le});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${ze(Ie.plan.imageUrl)}" alt="${ze(pe?.name??"楼宇")} ${ze(Ie.name)} 平面图" />
                  ${Xs(Ie,$,{selectedId:k,action:"filter-zone",detail:M=>{if(Ce==="devices")return"";const K=J.filter(xe=>xe.floorId===Ie.id&&xe.logicalZoneId===M.id).map(xe=>xe.telemetry[Ce]).filter(xe=>xe&&!xe.stale);if(Ce==="temp"){const xe=K.flatMap(Ge=>typeof Ge.value=="number"&&Ge.unit==="°C"?[Ge.value]:[]);return xe.length?`${(xe.reduce((Ge,Je)=>Ge+Je,0)/xe.length).toFixed(1)} °C`:"暂无温度数据"}const he=K.flatMap(xe=>typeof xe.value=="boolean"?[xe.value]:[]);return he.length?he.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${J.filter(M=>M.planPoint).map(M=>{const K=Ae.some(ct=>ct.deviceId===M.id&&ct.status==="active"),he=b==="alarms",xe=k!=="all"&&M.logicalZoneId!==k||he&&!K,Ge=he&&K?"background:var(--pacom-status-critical);":"",Je=M.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${M.id===N&&te?"is-selected":""} ${M.connectivity==="offline"?"pacom-pin--offline":""} ${xe?"pacom-pin--dimmed":""}"
                          style="left:${(M.planPoint.x*100).toFixed(2)}%; top:${Je.toFixed(2)}%; ${Ge}"
                          data-pin-device="${ze(M.id)}" title="${ze(M.name)}">
                          <span class="pacom-dot ${K?"pacom-dot--critical":Ca(M.connectivity,!!M.hardwareBinding).dot}"></span>
                          <span>${ze($r(M))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${je("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${ze(pe?.name??"")} ${ze(Ie?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(Ie?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function aa(){if(m.level!=="floor"||!te)return"";const ce=J.find(He=>He.id===N);if(!ce)return"";const Se=ce.category==="lighting",$e=ce.category==="hvac",Ie=To(ce,"power"),pe=To(ce,"dimming"),$=typeof pe=="number"?pe:50,M=To(ce,"setpoint"),K=typeof M=="number"?M:24,he=W.has(ce.id),xe=Ae.filter(He=>He.deviceId===ce.id&&He.status==="active"),Ge=De.filter(He=>He.deviceId===ce.id&&He.status!=="closed"),Je=ce.hardwareBinding?.gatewayId,ct=Je?J.find(He=>He.id===Je)?.name??`已绑定网关（${Je}，详情不可见）`:"未绑定上游网关",ft=Qe,Oe=Ca(ce.connectivity,!!ce.hardwareBinding),qe=_?Se?[{label:"当前开关",value:typeof Ie=="boolean"?Ie?"开启":"关闭":"暂无数据"},{label:"当前亮度",value:typeof pe=="number"?`${pe}%`:"暂无数据"},{label:"实时功率",value:Ie===!1?"0 W":Ie===!0&&typeof pe=="number"?`${Math.round(pe*1.4)} W`:"暂无数据"},{label:"运行模式",value:he?"人工覆盖":"自动策略"}]:$e?[{label:"室内温度",value:`${ce.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${K.toFixed(1)}°C`},{label:"运行工况",value:ce.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:he?"人工覆盖":"自动策略"}]:ce.category==="sensor"?[{label:"实时温度",value:`${ce.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${ce.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${ce.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:ce.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:ce.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:ce.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:ce.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:ce.connectivity==="online"?"18 ms":"--"}]:Object.values(ce.telemetry).map(He=>({label:He.label||He.key,value:To(ce,He.key)===null?"暂无数据":`${He.value}${He.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${ze(ce.name)}</h2>
            <div class="pacom-row-sub">${ze(zt(ce.logicalZoneId))} ｜ ${ze(wr[ce.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${Oe.cls}">
              ${Oe.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${je("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ne==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ne==="trend"}" data-drawer-tab="trend">趋势与告警${xe.length>0?` (${xe.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${ne==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${ne==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${qe.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${qe.map(He=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${ze(He.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${ze(He.value)}</strong>
                  </div>`).join("")}
            </div>

            ${$e&&_?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${ce.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${ze(ce.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${ce.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${ce.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${ce.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${ce.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${K.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Se||$e?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${he&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${ze(ce.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${ce.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Se?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Ma(ce,"lighting.power")&&!S?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Ma(ce,"lighting.power")&&!S?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${pe===null&&!_?"待选择":`${$}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${$}" data-ctrl-slider="lighting.dimming" ${s&&Ma(ce,"lighting.dimming")&&!S?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Ma(ce,"hvac.power")&&!S?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Ma(ce,"hvac.power")&&!S?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${K-.5}" ${s&&Ma(ce,"hvac.setpoint")&&typeof M=="number"&&!S?"":"disabled"}>-0.5°C</button>
                        <strong>${K.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${K+.5}" ${s&&Ma(ce,"hvac.setpoint")&&typeof M=="number"&&!S?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${se?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${ze(se.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${se.receipts.map(He=>{const Xe=wu[He.status]??{text:He.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${ze(He.deviceId)}</strong> ｜ ${ze(He.command)} → ${ze(He.targetValue)}</div>
                              ${He.errorMessage?`<div style="color:var(--pacom-status-critical);">${ze(He.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${Xe.badge}">${Xe.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:ne==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Se?"亮度 %":$e?"温度 °C":ce.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${ze(ce.id)}">查看完整时序 →</button>
                </div>
                ${_?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${ce.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Se?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":$e?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${xe.length===0&&Ge.length===0?`<div class="pacom-row-sub">${Ne||we?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${xe.map(He=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ze(He.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(He.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${Ge.map(He=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${ze(He.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(He.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${ze(ct)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${ze($r(ce))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${ze(zt(ce.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${G?`<div class="pacom-info-banner">${ze(G)}</div>`:""}
                ${ft.length===0?`<div class="pacom-row-sub">${Ye?ze(Ye):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:ft.map(He=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${ze(He.name)}">${ze(He.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${ze(He.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${je("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${ze(ce.id)}</code> ｜ v${ce.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${ce.planPoint?`x=${ce.planPoint.x.toFixed(2)}, y=${ce.planPoint.y.toFixed(2)} (图 v${ce.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${ce.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${ce.hardwareBinding?`${ce.hardwareBinding.protocol.toUpperCase()} ｜ ${ce.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function ya(ce,Se){const $e=Be==="week",Ie=J.flatMap($=>{const M=$.telemetry.temp;return $.connectivity==="online"&&M&&!M.stale&&(!M.unit||["°C","℃","C"].includes(M.unit))&&typeof M.value=="number"&&Number.isFinite(M.value)?[M.value]:[]}),pe=Ie.length?`${Number((Ie.reduce(($,M)=>$+M,0)/Ie.length).toFixed(1))}°C`:"暂无数据";return{isWeek:$e,periodTitle:$e?"本周运行汇总简报":"今日值班晨报",filename:$e?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:_?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:$e?"本周累计节能":"昨日能耗偏差",energyValue:_?$e?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:pe,onlineDisplay:ve("devices",`${ce}/${J.length}`),alarmDisplay:ve("alarms",Se),offlineCount:ve("devices",J.filter($=>$.connectivity==="offline").length),overrideCount:J.filter($=>W.has($.id)).length,openWorkOrderCount:ve("orders",De.filter($=>$.status!=="closed").length)}}function it(ce,Se){if(!ke)return"";const $e=ya(ce,Se),Ie=Ae.filter(pe=>pe.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${ze(Ve(m))} ${$e.periodTitle}</strong>
            <div class="pacom-row-sub">${ze($e.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!$e.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${$e.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${je("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${$e.energyLabel}</span><strong style="color:${_?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${ze($e.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${ze($e.tempDisplay)} ｜ ${$e.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${$e.alarmDisplay} 告警 ｜ ${$e.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${$e.overrideCount} 覆盖 ｜ ${$e.openWorkOrderCount} 工单</strong></div>
        </div>
        ${Ie.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${Ie.map(pe=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ze(pe.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(pe.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function st(){if(Rs(e,st)||C&&x.deferWhileComposing(st))return;if(j.disconnect(),B){Ua(e,"home",{scrollContext:[m],body:`<div class="pacom-workspace-tools">${x.render({placement:"content",tree:n,session:a,scope:m,isOpen:C})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),ot();return}if(n.projects.length===0){const $=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Ua(e,"home",{scrollContext:[m],body:wn($,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const ce=Ae.filter($=>$.status==="active").length,Se=J.filter($=>$.connectivity==="online").length,$e=ya(Se,ce),Ie=[];Ne&&Ie.push(Ne),we&&Ie.push(we),D.length>0&&Ie.push(...D);const pe=$e.tempDisplay!=="暂无数据"?`${$e.onlineDisplay} 在线 ｜ ${$e.tempDisplay} ｜ 简报`:`${$e.onlineDisplay} 在线 ｜ 简报`;Ua(e,"home",{scrollContext:[m],body:`
          <div class="pacom-workspace-tools">
            ${x.render({placement:"content",tree:n,session:a,scope:m,alarmFloorIds:Array.from(new Set(Ae.filter($=>$.status==="active").map($=>$.floorId))),isOpen:C})}
            <div class="pacom-workspace-actions">
              ${me?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${ke}" title="点击查看运行简报">
                      <span class="pacom-dot ${Ie.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${ze(pe)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Su}</span>
                    </button>`}
            </div>
            ${it(Se,ce)}
          </div>

        ${nt?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${_e?`<p class="pacom-info-banner" role="status">${ze(_e)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${be==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${be==="canvas"}">${m.level==="floor"?"楼层图":m.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${be}">
          ${Za(ce)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${Ie.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${ze(Ie.slice(0,3).join("；"))}${Ie.length>3?` 等 ${Ie.length} 项`:""}
                </div>`:""}
          ${Ft()}
          ${Pa()}
          ${Ta(Se,ce)}
          ${aa()}
          </section>
        </div>
    `}),qa()}function ot(){x.bind(e,{onToggle:()=>{C=!C,C&&(ke=!1),st(),C&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{C=!1},onPick:ce=>{Ze(ce,"picker")}})}function Ba(){te=!1,H&&(be=H.pane),st();const ce=e.querySelector(".pacom-list");ce&&H&&(ce.scrollTop=H.scrollTop);const Se=H?.attribute??"data-pin-device",$e=H?.value??N,Ie=[...e.querySelectorAll("["+Se+"]")].find($=>$.getAttribute(Se)===$e),pe=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(Ie?.getClientRects().length?Ie:pe)?.focus({preventScroll:!0}),H=void 0}function qa(){ot(),e.querySelectorAll("[data-nav-scope]").forEach(pe=>{pe.addEventListener("click",$=>{if($.stopPropagation(),pe.dataset.navScope){const M=nl(pe.dataset.navScope);M.level==="floor"&&(be="canvas"),Ze(M)}})}),j.bind(e),e.querySelectorAll("[data-home-pane]").forEach(pe=>{pe.addEventListener("click",()=>{be=pe.dataset.homePane==="canvas"?"canvas":"list",st(),e.querySelector(`[data-home-pane="${be}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(pe=>{pe.addEventListener("click",()=>{b=pe.dataset.hudTab,f="",st(),e.querySelector(`[data-hud-tab="${b}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{f="",st(),e.querySelector('[data-role="search"]')?.focus()});const ce=e.querySelector('[data-role="search"]');sn(ce,pe=>{f=pe.currentTarget.value,Vt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",pe=>{v=pe.currentTarget.value,st()}),e.querySelectorAll("[data-filter-zone]").forEach(pe=>{pe.addEventListener("click",$=>{$.stopPropagation(),k=pe.dataset.filterZone??"all",st()})});for(const pe of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+pe+"]").forEach($=>{$.addEventListener("click",M=>{const K=$.getAttribute(pe);!K||!J.some(he=>he.id===K)||(M.stopPropagation(),H={attribute:pe,value:K,pane:pe==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},N=K,te=!0,be="canvas",C=!1,ke=!1,st(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(pe=>{pe.addEventListener("change",()=>{const $=pe.dataset.checkDevice;$&&(pe.checked&&J.some(M=>M.id===$&&Ma(M,"lighting.power"))?Y.add($):Y.delete($),st(),[...e.querySelectorAll("[data-check-device]")].find(M=>M.dataset.checkDevice===$)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Ba),e.querySelectorAll("[data-drawer-tab]").forEach(pe=>{pe.addEventListener("click",()=>{ne=pe.dataset.drawerTab??"control",G="",st()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(pe=>{pe.addEventListener("click",async()=>{const $=pe.dataset.drawerDocId??"",M=Qe.find(Ge=>Ge.id===$);if(!M)return;const K=P,he=N,xe=()=>!I&&K===P&&te&&ne==="profile"&&N===he;try{const Ge=await jc(t,M);if(!xe())return;Ec(M.name,Ge.blob),G="已下载「"+M.name+"」。"}catch(Ge){if(!xe())return;G="附件读取失败。"+(Ge instanceof Error?Ge.message:String(Ge))}st()})}),e.querySelectorAll("[data-briefing-period]").forEach(pe=>{pe.addEventListener("click",()=>{Be=pe.dataset.briefingPeriod??"today",st()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(pe=>{pe.addEventListener("click",()=>{const $=pe.dataset.goAlarmId??"",M=Ae.find(K=>K.id===$)?.floorId;window.location.hash=$&&M?"#alarms?"+new URLSearchParams({alarm:$,floor:M}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(pe=>{pe.addEventListener("click",()=>{const $=pe.dataset.goWoId??"",M=De.find(K=>K.id===$)?.floorId;window.location.hash=$&&M?"#alarms?"+new URLSearchParams({wo:$,floor:M}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",pe=>{const $=pe.currentTarget.dataset.releaseOverride;$&&Ot([$],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(pe=>{pe.addEventListener("click",$=>{$.stopPropagation();const M=pe.dataset.zonePower,K=pe.dataset.zoneVal==="true";if(!M)return;const he=J.filter(Ge=>Ge.logicalZoneId===M&&Ge.category==="lighting").map(Ge=>Ge.id),xe=J.filter(Ge=>Ge.logicalZoneId===M&&Ge.category==="hvac").map(Ge=>Ge.id);he.length?Ot(he,"lighting.power",K):xe.length&&Ot(xe,"hvac.power",K)})}),e.querySelectorAll("[data-go-alarms]").forEach(pe=>{pe.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(pe=>{pe.addEventListener("click",()=>{const $=pe.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent($)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(pe=>{pe.addEventListener("click",()=>{const $=pe.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent($)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(pe=>{pe.addEventListener("click",$=>{$.stopPropagation(),ke=!ke,ke&&(C=!1),st()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const pe=J.filter(Je=>Je.connectivity==="online").length,$=Ae.filter(Je=>Je.status==="active").length,M=ya(pe,$),K=[`PACOM Station ${M.periodTitle}（${Ve(m)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,M.weatherLine,`${M.energyLabel}：${M.energyValue}`,`当前有效测点均温：${M.tempDisplay}`,`设备在线：${M.onlineDisplay}（离线 ${M.offlineCount} 台）`,`待处理告警：${M.alarmDisplay}`,`本次确认人工覆盖：${M.overrideCount} 台 ｜ 未结工单：${M.openWorkOrderCount} 项`].join(`
`),he=new Blob([K],{type:"text/plain;charset=utf-8;"}),xe=URL.createObjectURL(he),Ge=document.createElement("a");Ge.href=xe,Ge.download=M.filename,Ge.click(),URL.revokeObjectURL(xe)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(pe=>{pe.addEventListener("click",()=>{if(!N||!pe.dataset.ctrlCmd)return;const $=pe.dataset.ctrlVal??"",M=$==="true"?!0:$==="false"?!1:Number($);Ot([N],pe.dataset.ctrlCmd,M)})});const Se=e.querySelector("[data-ctrl-slider]");vd(Se),Se?.addEventListener("change",pe=>{const $=pe.currentTarget;!N||!$.dataset.ctrlSlider||Ot([N],$.dataset.ctrlSlider,Number($.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(pe=>{pe.addEventListener("click",()=>{const $=Array.from(Y),M=pe.dataset.batchVal??"",K=M==="true"?!0:M==="false"?!1:M;Ot($,pe.dataset.batchCmd,K)})}),e.querySelectorAll("[data-ack-alarm]").forEach(pe=>{pe.addEventListener("click",async()=>{if(!pe.dataset.ackAlarm||m.level!=="floor"||!l||!Ae.some(he=>he.id===pe.dataset.ackAlarm)||pe.disabled)return;pe.disabled=!0;const $=m.floorId,M=P;let K=!1;try{await t.acknowledgeAlarm(pe.dataset.ackAlarm,"首页快速确认"),K=!0;const he=await t.listAlarms($);if(I||M!==P||m.level!=="floor"||m.floorId!==$)return;de=he,O($),_e="",A.alarms.delete($),Ne=null,st()}catch(he){if(I||M!==P)return;K&&(Ne=T(he,"告警列表"),A.alarms.add($)),_e=K?"已确认，告警列表刷新失败。":T(he,"告警确认"),st()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(pe=>{pe.addEventListener("click",()=>{const $=pe.dataset.canvasLayer;$&&(Ce=$,st())})}),e.querySelectorAll("[data-zoom]").forEach(pe=>{pe.addEventListener("click",()=>{const $=pe.dataset.zoom;$==="in"?le=Math.min(2.6,Number((le+.2).toFixed(2))):$==="out"?le=Math.max(.6,Number((le-.2).toFixed(2))):(le=1,Fe=0,mt=0),xa()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",pe=>{pe.preventDefault();const $=m;if($.level!=="building"&&$.level!=="floor")return;const M=fe($.buildingId),K=[...p?[{level:"building",projectId:$.projectId,buildingId:$.buildingId}]:[],...M.map(Ge=>({level:"floor",projectId:$.projectId,buildingId:$.buildingId,floorId:Ge.id}))],he=K.findIndex(Ge=>Ge.level==="building"?$.level==="building":Ge.level==="floor"&&$.level==="floor"&&Ge.floorId===$.floorId);if(he<0)return;const xe=Math.max(0,Math.min(K.length-1,he+(pe.deltaY>0?1:-1)));xe!==he&&K[xe]&&Ze(K[xe])},{passive:!1});const Ie=e.querySelector('[data-role="canvas-stage"]');if(Ie&&!me){let pe=!1,$=!1,M=0,K=0,he=0,xe=0;Ie.addEventListener("pointerdown",Je=>{Je.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(pe=!0,$=!1,M=Je.clientX,K=Je.clientY,he=Fe,xe=mt,Ie.classList.add("is-panning"),Ie.setPointerCapture?.(Je.pointerId))}),Ie.addEventListener("pointermove",Je=>{if(!pe)return;const ct=Je.clientX-M,ft=Je.clientY-K;(Math.abs(ct)>3||Math.abs(ft)>3)&&($=!0),Fe=he+ct,mt=xe+ft,xa()});const Ge=()=>{pe&&(pe=!1,Ie.classList.remove("is-panning"),!$&&(C||ke)&&(C=!1,ke=!1,st()))};Ie.addEventListener("pointerup",Ge),Ie.addEventListener("pointercancel",Ge),Ie.addEventListener("wheel",Je=>{Je.preventDefault();const ct=Je.deltaY<0?.12:-.12;le=Math.max(.6,Math.min(2.6,Number((le+ct).toFixed(2)))),xa()},{passive:!1}),Ie.addEventListener("dblclick",Je=>{Je.target?.closest("button")||(le=1,Fe=0,mt=0,xa())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",pe=>{pe.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(C||ke)&&(C=!1,ke=!1,st())})}const Ga=ce=>{if(ce.key==="Escape")if(C||ke){const Se=C?"button.pacom-path-trigger":"[data-toggle-briefing]";C=!1,ke=!1,st(),e.querySelector(Se)?.focus({preventScroll:!0})}else te&&Ba()};return e.addEventListener("keydown",Ga),await Ze(m,"initial"),()=>{I=!0,j.disconnect(),P+=1,dt&&(dt(),dt=null),e.removeEventListener("keydown",Ga)}}const ku=new Set(["lighting","hvac","alarm_rules"]),xr={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Es=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Iu(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function ju(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function kr(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function Fc(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Ls(e){const a=Fc(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function Eu(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Ir(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":Eu(e)}function Lu(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function Cu(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function qu(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function jr(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Cs={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Au(e,t,a){let n=cn();const s=$o();let l=!1;const i=await t.getSpatialTree(),c=Ha(i,a.scope);let u=jr(c,n),y=u.projectId,p=u.scopeFloorIds,r=u.defaultCreateFloorId,m=u.scopeLabel,b=[],j=Cs,x=[];const C=new Map,f=new Set,v=new Map;function k(){f.clear(),v.forEach(oe=>oe()),v.clear()}let g=0,U=!1,z=!1,ae="",re="manual",L="balanced",N="all",te=null,H="",be=!1,ne="",G="",ke=!1,Be=!1,Ce="all",_=null,W="",Y="";const J=t.mode==="demo",Ae=new Set,De=new Map;let Qe=0,se="",me=J?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Ne=J?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],we=J?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let D=[];function P(){return r?C.get(r)??[]:[]}function ie(){return J?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${j.calendar.workdayStart} – ${j.calendar.workdayEnd}（节假日跳过）`,scope:`${m} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${m} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${j.calendar.nightGuardStart} – 次日 ${j.calendar.nightGuardEnd}`,scope:`${m} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let B=[];async function _e(){const oe=++g,ge=[...p],de=y;z=!0,k();let ye=!1;const[O,A,ve]=await Promise.all([Promise.allSettled(ge.map(nt=>t.listScenes(nt))),de?t.getRuntimeSettings(de).catch(()=>(ye=!0,Cs)):Promise.resolve(Cs),Promise.allSettled(ge.map(nt=>t.getFloorDevices(nt)))]);if(U||oe!==g)return;Ae.clear();const F=[];de&&(A.projectId!==de||A.rules.some(nt=>nt.projectId!==de))&&(ye=!0),Qe=O.filter(nt=>nt.status==="rejected").length,ye&&F.push("项目策略读取失败");const le=new Map;O.forEach((nt,dt)=>{const I=ge[dt];nt.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&ve[dt]?.status==="rejected"&&Qe++,nt.status==="rejected"&&F.push(`${c.floors.find(Z=>Z.id===I)?.name??I} 场景读取失败`);const T=ve[dt],V=new Set(Fa(T?.status==="fulfilled"?T.value:[],I,a.scope).map(Z=>Z.id));if(nt.status==="fulfilled")for(const Z of nt.value)Z.floorId!==I||a.scope.allowedZoneIds?.length&&!Z.actions.every(fe=>V.has(fe.deviceId))||le.has(Z.id)||le.set(Z.id,Z)}),b=Array.from(le.values()),j=ye?Cs:A,ae=ye?"":de,C.clear();const Fe=[];ge.forEach((nt,dt)=>{const I=ve[dt];I?.status!=="fulfilled"&&(Ae.add(nt),F.push(`${c.floors.find(V=>V.id===nt)?.name??nt} 设备读取失败`));const T=I?.status==="fulfilled"?Fa(I.value,nt,a.scope):[];C.set(nt,T),Fe.push(...T)}),x=Fe,se=F.join("；"),(!r||!ge.includes(r))&&(r=u.defaultCreateFloorId);const mt=P();D=[Ls(mt[0])],B=ie(),z=!1;for(const[nt,dt]of De)ge.includes(dt.scene.floorId)?Ye(nt,dt.scene.floorId,oe):De.delete(nt)}function Ye(oe,ge,de){const ye=async O=>{const A=De.get(O);if(U||de!==g||!A||A.scene.floorId!==ge)return;const ve=++A.revision,F=()=>!U&&de===g&&De.get(O)===A&&A.revision===ve;try{const le=await t.getControlBatch(O);if(!F())return;if(le.batchId!==O)throw new Error("返回的回执批次不一致。");const Fe=Ir(le,A.scene),mt=Ne.find(nt=>nt.batchId===O);mt&&(mt.status=Fe),te?.batchId===O&&(te=le),Fe!=="pending"&&(De.delete(O),[...De.values()].some(nt=>nt.scene.floorId===ge)||(v.get(ge)?.(),v.delete(ge),f.delete(ge)))}catch(le){if(!F())return;Y=le instanceof Error?le.message:"回执读取失败。"}S()};if(!v.has(ge)){const O=t.subscribeFloorEvents(ge,A=>{A.type==="control.receipt.updated"&&ye(A.batchId)},()=>{f.delete(ge);for(const[A,ve]of De)ve.scene.floorId===ge&&ye(A)},()=>{!U&&de===g&&(f.add(ge),S())});v.set(ge,O)}ye(oe)}await _e();function S(){if(Rs(e,S)||l&&s.deferWhileComposing(S))return;const oe=H.trim().toLowerCase(),ge=oe?b.filter(I=>`${I.name} ${I.description}`.toLowerCase().includes(oe)):b,de=j.rules.filter(I=>ku.has(I.category)),ye=N==="all"?de:N==="cbm"?[]:de.filter(I=>I.category===N),O=N==="all"||N==="cbm",A=Ce==="issues"?Ne.filter(I=>I.status!=="verified"):Ne,ve=Es.find(I=>I.id===L)??Es[1],F=a.scope.canControlDevices,le=a.scope.canEditScenes,Fe=a.scope.canEditSettings,mt=a.scope.activeOverrides.find(I=>I.module==="settings"&&I.status==="active");Ua(e,"scenes",{scrollContext:[re,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:c,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${re==="rules"?Fe?mt?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${J?`<button type="button" class="pacom-badge ${me.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${me.length>0?`人工覆盖中：${me.length} 台 ${je("chevron-down",12)}`:`全部自动托管 ${je("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Be?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Ne.length}）</button>
              ${re==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${le?"":"disabled"}>${be?"收起表单":"+ 新建场景"}</button>`:re==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${ke?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${me.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${je("x",16)}</button>
              </div>
              ${me.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':me.map(I=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(I.name)}</div>
                            <div class="pacom-row-sub">${o(I.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(I.id)}" ${F?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${me.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${F?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${re==="manual"}" data-scene-tab="manual">快捷场景${Qe===0?`（${b.length}）`:Qe<p.length?`（已读 ${b.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${re==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${re==="rules"}" data-scene-tab="rules">条件联动（${de.length+we.length}）</button>
          </nav>

        ${Be?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${je("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${Ce==="all"}" data-log-filter="all">全部（${Ne.length}）</button>
                  <button class="pacom-tab" aria-pressed="${Ce==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${A.length} 条</span>
              </div>
              ${!J&&!A.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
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
          ${W?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(W)}</span></div>`:""}
          ${f.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${se?`<div class="pacom-alert-banner" role="status">${o(se)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${Y?`<div class="pacom-alert-banner">${o(Y)}</div>`:""}

          ${re==="manual"?`
              ${te?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o(te.batchId)}</span>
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
                            ${te.receipts.map(I=>`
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

              ${be?(()=>{const I=P();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${z?"disabled":""}>
                                <option value="" disabled ${r?"":"selected"}>选择目标楼层</option>
                                ${p.map(T=>`<option value="${o(T)}" ${T===r?"selected":""}>${o(Cu(c,T))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o(ne)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(G)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${D.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${z||I.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${I.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':D.map((T,V)=>{const Z=I.find(Me=>Me.id===T.deviceId)??I[0],fe=Fc(Z);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${V}" data-draft-dev="${V}" aria-label="目标设备" ${z?"disabled":""}>
                                ${I.map(Me=>`<option value="${o(Me.id)}" ${Me.id===T.deviceId?"selected":""}>${o(Me.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${V}" data-draft-cmd="${V}" aria-label="执行指令" ${z?"disabled":""}>
                                ${fe.map(Me=>`<option value="${Me.value}" ${T.command===Me.value?"selected":""}>${o(Me.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${V}" data-draft-val="${V}" value="${o(T.targetValue)}" placeholder="目标值" aria-label="目标值" ${z?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${V}" ${D.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!le||z||!r||I.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(H)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Qe?"已读取的场景":`共 ${ge.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ge.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Qe?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ge.map(I=>{const T=Iu(I),V=I.actions.slice(0,3).map(Z=>{const fe=x.find(Re=>Re.id===Z.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??Z.deviceId,Me=Z.command==="lighting.dimming"?`亮度 ${Z.targetValue}%`:Z.command==="hvac.setpoint"?`设温 ${Z.targetValue}°C`:Z.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(fe)} → ${o(Me)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(I.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${T.map(Z=>`<span class="pacom-badge pacom-badge--accent">${o(Z)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${I.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(I.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${V}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(I.lastExecutedAt?I.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(I.id)}" ${F?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:re==="schedule_oss"?J?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ve.title}</div>
                    <span class="pacom-kpi-delta">${ve.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ve.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ve.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${me.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Es.map(I=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${L===I.id}" data-oss-mode="${I.id}" ${F?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${I.title}</strong>
                          <span class="pacom-badge ${L===I.id?"pacom-badge--online":"pacom-badge--neutral"}">${L===I.id?"当前生效":I.badge}</span>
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
                          ${B.map(I=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(I.name)}</span>
                                    ${I.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(I.windowLabel)}</div>
                                </td>
                                <td>${ju(I.startHour,I.endHour,I.enabled)}</td>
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
                                      ${F?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(I=>{const T=I==="all"?"全部":xr[I]??I,V=I==="all"?de.length+we.length:I==="cbm"?we.length:de.filter(Z=>Z.category===I).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${N===I}" data-rule-cat="${I}">
                              <span>${T}</span><span class="pacom-count-num">${V}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${ye.map(I=>{const T=_===I.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(xr[I.category]??I.category)}</span>
                                  <span>${o(I.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${I.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o(I.summary)} ｜ 范围：${o(I.scopeLabel)} ｜ 回执：${o(I.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o(I.id)}">${T?"收起逻辑":"查看逻辑"}</button>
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
                                  ${Fe?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${T?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${J?`<div><strong>IF 触发条件：</strong>${I.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":I.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o(I.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o(I.scopeLabel)} ｜ 当前版本：v${I.version} ｜ 最近同步：${o(I.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${O?we.map(I=>{const T=Math.min(100,Math.round(I.runtimeHours/I.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o(I.name)}</span>
                                      <span class="pacom-badge ${T>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${I.runtimeHours} / ${I.thresholdHours} h（${T}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${T}%; background:${T>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o(I.equipment)} ｜ 上次重置：${o(I.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${I.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${I.enabled}" data-toggle-cbm="${o(I.id)}" aria-label="切换 ${o(I.name)}" ${Fe?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,S(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:I=>{n=I,u=jr(c,I),y=u.projectId,p=u.scopeFloorIds,r=u.defaultCreateFloorId,m=u.scopeLabel,te=null,J||(Ne.length=0),De.clear(),se="",W="",Y="",z=!0,S(),_e().then(()=>S())}}),e.querySelectorAll("[data-scene-tab]").forEach(I=>{I.addEventListener("click",()=>{re=I.dataset.sceneTab??"manual",W="",S()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(I=>{I.addEventListener("click",()=>{ke=!ke,S()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{F&&(me=[],W="已释放全部人工覆盖设备，自动节能策略已恢复托管。",S())}),e.querySelectorAll("[data-release-one]").forEach(I=>{I.addEventListener("click",()=>{if(!F)return;const T=I.dataset.releaseOne;me=me.filter(V=>V.id!==T),W="已恢复该设备的自动策略托管。",S()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(I=>{I.addEventListener("click",()=>{Be=!Be,S()})}),e.querySelectorAll("[data-log-filter]").forEach(I=>{I.addEventListener("click",()=>{Ce=I.dataset.logFilter??"all",S()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{te=null,S()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(I=>{I.addEventListener("click",()=>{if(!F)return;const T=I.dataset.ossMode;if(!T)return;L=T;const V=Es.find(Z=>Z.id===T);W=`已切换至「${V?.title??T}」模式（明日预测启动 ${V?.predictedStart??""}）。`,S()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(I=>{I.addEventListener("click",()=>{if(!F)return;const T=I.dataset.toggleSchedule,V=B.find(Z=>Z.id===T);V&&(V.enabled=!V.enabled,W=`排程「${V.name}」已${V.enabled?"恢复启用":"临时暂停"}。`,S())})}),e.querySelectorAll("[data-rule-cat]").forEach(I=>{I.addEventListener("click",()=>{N=I.dataset.ruleCat??"all",S()})}),e.querySelectorAll("[data-expand-rule]").forEach(I=>{I.addEventListener("click",()=>{const T=I.dataset.expandRule??null;_=_===T?null:T,S()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(I=>{I.addEventListener("click",()=>{if(!Fe)return;const T=we.find(V=>V.id===I.dataset.toggleCbm);T&&(T.enabled=!T.enabled,W=`工时维保规则「${T.name}」已${T.enabled?"启用":"停用"}。`,S())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(I=>{I.addEventListener("click",async()=>{const T=y,V=g,Z=I.dataset.toggleStrategyRule,fe=j.rules.find(Me=>Me.id===Z&&Me.projectId===T);if(!(!Fe||!fe||z||ae!==T||n.level==="all-projects")){Y="";try{if(await t.toggleRuntimeRule(fe.id,I.dataset.ruleNext==="true",fe.version),U||V!==g)return;const Me=await t.getRuntimeSettings(T);if(U||V!==g)return;if(Me.projectId!==T||Me.rules.some(Re=>Re.projectId!==T))throw new Error("返回的规则范围与当前项目不一致。");j=Me,W="条件联动规则已更新。"}catch(Me){if(U||V!==g)return;Y=Me instanceof Error?Me.message:String(Me)}S()}})}),e.querySelectorAll("[data-toggle-create]").forEach(I=>{I.addEventListener("click",()=>{!le&&!be||(be=!be,S())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",I=>{const T=I.currentTarget.value;if(p.includes(T)){r=T;const V=P();D=[Ls(V[0])],Y="",S()}});const nt=e.querySelector('[data-role="new-scene-form"]');nt?.querySelector('input[name="name"]')?.addEventListener("input",I=>{ne=I.currentTarget.value}),nt?.querySelector('input[name="description"]')?.addEventListener("input",I=>{G=I.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!le||z)return;const I=P();D.push(Ls(I[0])),S()}),e.querySelectorAll("[data-del-draft-action]").forEach(I=>{I.addEventListener("click",()=>{if(!le)return;const T=Number(I.dataset.delDraftAction);D.length>1&&(D.splice(T,1),S())})}),e.querySelectorAll("[data-draft-dev]").forEach(I=>{I.addEventListener("change",()=>{if(!le)return;const T=D[Number(I.dataset.draftDev)];if(!T)return;T.deviceId=I.value;const V=P().find(Z=>Z.id===I.value);if(V&&!kr(V,T.command).ok){const Z=Ls(V);T.command=Z.command,T.targetValue=Z.targetValue}S()})}),e.querySelectorAll("[data-draft-cmd]").forEach(I=>{I.addEventListener("change",()=>{if(!le)return;const T=D[Number(I.dataset.draftCmd)];T&&(T.command=I.value)})}),e.querySelectorAll("[data-draft-val]").forEach(I=>{I.addEventListener("change",()=>{if(!le)return;const T=D[Number(I.dataset.draftVal)];T&&(T.targetValue=I.value)})});const dt=e.querySelector("[data-scene-search]");sn(dt,I=>{const T=I.currentTarget,V=T.selectionStart??T.value.length;H=T.value,S();const Z=e.querySelector("[data-scene-search]");Z&&(Z.focus(),Z.setSelectionRange(V,V))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void _e().then(S)),e.querySelectorAll("[data-exec-scene]").forEach(I=>{I.addEventListener("click",async()=>{if(!F)return;Y="";const T=b.find(Z=>Z.id===I.dataset.execScene),V=g;try{if(!T||z||Ae.has(T.floorId)||I.disabled)return;I.disabled=!0;const Z=await t.executeScene(T.id);if(U||V!==g)return;const fe=Ir(Z,T);fe==="pending"&&(De.set(Z.batchId,{scene:T,revision:0}),Ye(Z.batchId,T.floorId,V)),te=Z,T.lastExecutedAt=Z.createdAt,Ne.unshift({id:`cmd-${Date.now()}`,batchId:te.batchId,at:"刚刚",source:"快捷场景",device:T?.name??"快捷场景",action:`${te.receipts.length} 台设备联动下发`,status:fe}),S()}catch(Z){if(U||V!==g)return;Y=Z instanceof Error?Z.message:String(Z),S()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async I=>{if(I.preventDefault(),!le||z)return;const T=new FormData(I.currentTarget);ne=String(T.get("name")??ne),G=String(T.get("description")??G),Y="";const V=r,Z=V?qu(c,V):"";if(!Z||!V||!p.includes(V)){Y="当前无可用的已授权项目或楼层，无法创建场景。",S();return}const fe=P(),Me=[];for(let Re=0;Re<D.length;Re++){const Ve=D[Re];if(!Ve.deviceId){Y=`第 ${Re+1} 条动作未选择有效目标设备。`,S();return}const gt=fe.find(Ze=>Ze.id===Ve.deviceId);if(!gt||gt.floorId&&gt.floorId!==V){Y=`第 ${Re+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,S();return}const St=kr(gt,Ve.command);if(!St.ok){Y=`第 ${Re+1} 条动作指令与设备能力不匹配：${St.error}`,S();return}const ut=Lu(Ve.command,Ve.targetValue);if(!ut.ok){Y=`第 ${Re+1} 条动作参数无效：${ut.error}`,S();return}Me.push({deviceId:Ve.deviceId,command:Ve.command,targetValue:ut.value})}try{await t.createScene({projectId:Z,floorId:V,name:ne,description:G,actions:Me}),ne="",G="",await _e(),be=!1,W=`快捷场景已保存（共绑定 ${Me.length} 条联动动作）。`,S()}catch(Re){Y=Re instanceof Error?Re.message:String(Re),S()}})}S();const Q=()=>{U||(U=!0,window.removeEventListener("hashchange",Q),g+=1,k())};return window.addEventListener("hashchange",Q,{once:!0}),Q}function Mu(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${je("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const Er={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function Mo(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function _u(e,t,a){let n="calendar",s=cn();const l=$o();let i=!1;const c=Ha(await t.getSpatialTree(),a.scope);function u(Ce){return Ce.level!=="all-projects"&&c.projects.some(_=>_.id===Ce.projectId)?Ce.projectId:""}function y(Ce=""){return{projectId:Ce,calendar:{projectId:Ce,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function p(Ce){const _=c.projects.find(Qe=>Qe.id===Ce)?.name??"当前项目",Y=c.buildings.filter(Qe=>Qe.projectId===Ce)[0],J=Y?c.floors.find(Qe=>Qe.buildingId===Y.id):void 0,Ae=Y?`${_} / ${Y.name}`:_,De=Y&&J?`${Y.name} ${J.name}`:Ae;return[{id:"nr-1",groupName:"暖通运维组",scope:Ae,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:De,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${_}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let r=u(s),m="",b=0,j=!1,x="",C=y(""),f=C.calendar.workdayStart,v=C.calendar.workdayEnd,k=!0,g=[];const U=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let z="flat";const ae=t.mode!=="demo",re={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},L={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},N={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},te={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let H=p(r),be="",ne="";async function G(Ce,_=!0){const W=++b;if(r=Ce,m="",j=!!Ce,x="",g=[],be="",ne="",H=p(Ce),!Ce){C=y(""),f=C.calendar.workdayStart,v=C.calendar.workdayEnd,j=!1,Be();return}_&&Be();try{const Y=await t.getRuntimeSettings(Ce);if(W!==b||r!==Ce)return;C={...Y,projectId:Ce,calendar:{...Y.calendar,projectId:Ce}},m=Ce,f=C.calendar.workdayStart,v=C.calendar.workdayEnd,j=!1,Be()}catch(Y){if(W!==b||r!==Ce)return;const J=La(Y);m="",C=y(""),j=!1,x=J.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${J.detail}`,Be()}}function ke(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(_=>{const W=Er[_];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===_}" data-stab="${_}">
                  ${je(W.icon,16)}
                  <span>${W.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Be(){if(i&&l.deferWhileComposing(Be))return;const Ce=!!r&&!j&&!x&&m===r&&C.projectId===r,_=a.scope.canEditSettings&&Ce,W=a.scope.activeOverrides.find(se=>se.module==="settings"&&se.status==="active"),Y=c.projects.find(se=>se.id===r)?.name??"当前项目",J=Ce?C.rules.filter(se=>se.category==="weather_area"):[],Ae=Ce?C.rules.filter(se=>se.category==="metering_carbon"):[],De=Ce?C.rules.filter(se=>se.category==="templates"):[],Qe=Er[n];Ua(e,"settings",{scrollContext:[n,r,s],menu:ke(),status:j?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?W?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Qe.label}</h2>
                <p class="pacom-unified-subtitle">${Qe.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:c,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${W?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${W.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(W.approvedBy)} ｜ 到期自动收回：${o(W.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(W.reason)}</span>
                      </div>
                    </div>`:""}
              ${be?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(be)}</span></div>`:""}
              ${x?`<div class="pacom-alert-banner">${o(x)}</div>`:""}
              ${ne?`<div class="pacom-alert-banner">${o(ne)}</div>`:""}

              ${r?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${Ce?`版本 v${C.calendar.version}`:j?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(f)}" aria-label="工作日上班时间" ${_?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(v)}" aria-label="工作日下班时间" ${_?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o(C.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(C.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${ae?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${k?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${k}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${_?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${Ce?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${_?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ae?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${U.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${U.map(se=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(se.date)}</span><span class="pacom-badge pacom-badge--accent">${o(se.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(se.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(se.id)}" ${_?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${_?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${_?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${_?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${_?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${g.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${g.length} 条</span>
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
                                ${g.map(se=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(se.ruleName)}</div>
                                        ${se.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(se.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(se.beforeWindow)}</td>
                                      <td><strong>${o(se.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${se.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${se.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:ae?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?Mo([...J,...Ae],_):n==="guardrails"?Mo(De,_):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!_||ae?"disabled":""}>
                              <option value="regional_station" ${re.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${re.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(Y)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(re.billingArea)}" aria-label="计费面积" ${_?"":"disabled"} />
                          </div>
                        </div>
                        ${Mo(J,_)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${z==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${z==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${z==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(re.tariffYuan)}" aria-label="综合电价" ${_?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(re.tariffPeak)}" aria-label="峰段电价" ${_?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(re.tariffFlat)}" aria-label="平段电价" ${_?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(re.tariffValley)}" aria-label="谷段电价" ${_?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${_?"":"disabled"}>
                              <option value="0.5271" ${re.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${re.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Mo(Ae,_)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ae?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!_||ae?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(L.minTemp)}" aria-label="最低设定温度" ${_?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(L.maxTemp)}" aria-label="最高设定温度" ${_?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${_?"":"disabled"}>
                                <option value="2h" ${L.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${L.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${L.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${L.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(L.readbackTimeoutSec)}" aria-label="回读超时阈值" ${_?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ae?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!_||ae?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Mo(De,_)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(te.dailyDigestTime)}" aria-label="每日简报发送时间" ${_?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${te.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${_?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${te.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${_?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(N.delayMin)}" aria-label="自动派单延迟分钟数" ${_?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${N.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${_?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${_?"":"disabled"}>
                                <option value="暖通运维组" ${N.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${N.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${N.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${N.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${_?"":"disabled"}>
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
                                ${H.map(se=>`
                                    <tr>
                                      <td><strong>${o(se.groupName)}</strong></td>
                                      <td>${o(se.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(se.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(se.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${se.enabled}" data-toggle-nr="${o(se.id)}" aria-label="切换 ${o(se.groupName)} 通知规则" ${_?"":"disabled"}>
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
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Be(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:se=>{s=se;const me=u(se);if(me!==r||!Ce){G(me,!0);return}Be()}}),e.querySelectorAll("[data-stab]").forEach(se=>{se.addEventListener("click",()=>{n=se.dataset.stab??"calendar",be="",ne="",Be()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!_||ae||(k=!k,be=`法定节假日自动跳过已${k?"开启":"关闭"}。`,Be())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",se=>{if(se.preventDefault(),!_||ae)return;const me=new FormData(se.currentTarget);U.push({id:`sd-${Date.now()}`,date:String(me.get("date")??""),label:String(me.get("label")??""),mode:String(me.get("mode")??"保持工作日工况")}),be="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Be()}),e.querySelectorAll("[data-del-sd]").forEach(se=>{se.addEventListener("click",()=>{if(!_||ae)return;const me=U.findIndex(Ne=>Ne.id===se.dataset.delSd);me>=0&&U.splice(me,1),Be()})}),e.querySelectorAll("[data-tariff-mode]").forEach(se=>{se.addEventListener("click",()=>{z=se.dataset.tariffMode??"flat",Be()})}),e.querySelectorAll("[data-energy-field]").forEach(se=>{se.addEventListener("change",()=>{if(!_||ae)return;const me=se.dataset.energyField;me&&(re[me]=se.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!_||ae||(be=z==="flat"?`能耗计费与气象口径已保存（面积 ${re.billingArea} m² ｜ 综合电价 ¥${re.tariffYuan}/kWh ｜ 因子 ${re.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${re.tariffPeak} / 平 ¥${re.tariffFlat} / 谷 ¥${re.tariffValley}）。`,Be())}),e.querySelectorAll("[data-guard-field]").forEach(se=>{se.addEventListener("change",()=>{if(!_||ae)return;const me=se.dataset.guardField;me&&(L[me]=se.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!_||ae||(be=`控制保护参数已保存（温区 ${L.minTemp}–${L.maxTemp}°C ｜ 超时 ${L.readbackTimeoutSec}s）。`,Be())}),e.querySelectorAll("[data-auto-wo]").forEach(se=>{se.addEventListener("change",()=>{if(!_)return;const me=se.dataset.autoWo;me&&(N[me]=se.value),be="超时自动派单配置已更新。",Be()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(se=>{se.addEventListener("click",()=>{if(!_)return;const me=se.dataset.toggleAutowo;me&&(N[me]=!N[me],be="自动派单保护策略已更新。",Be())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",se=>{_&&(te.dailyDigestTime=se.currentTarget.value,be=`每日晨间简报发送时刻已更新为 ${te.dailyDigestTime}。`,Be())}),e.querySelectorAll("[data-notify-key]").forEach(se=>{se.addEventListener("click",()=>{if(!_)return;const me=se.dataset.notifyKey;me&&(te[me]=!te[me],be="消息通知偏好已更新。",Be())})}),e.querySelectorAll("[data-toggle-nr]").forEach(se=>{se.addEventListener("click",()=>{if(!_)return;const me=H.find(Ne=>Ne.id===se.dataset.toggleNr);me&&(me.enabled=!me.enabled,be=`工作组「${me.groupName}」的分流推送规则已${me.enabled?"启用":"停用"}。`,Be())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",se=>{_&&(f=se.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",se=>{_&&(v=se.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!Ce||!r)return;const se=b,me=r;ne="";try{const Ne=await t.previewCalendarImpact(me,f,v);if(se!==b||r!==me)return;g=Ne,Be()}catch(Ne){if(se!==b||r!==me)return;ne=Ne instanceof Error?Ne.message:String(Ne),Be()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!_||!r||m!==r||C.projectId!==r)return;const se=b,me=r,Ne=C.calendar.version;ne="";try{const we=await t.saveWorkCalendar(me,f,v,Ne);if(se!==b||r!==me)return;C={...C,calendar:{...we,projectId:me}},f=we.workdayStart,v=we.workdayEnd,be=`工作时间配置已保存至 v${we.version}（工作日 ${we.workdayStart}–${we.workdayEnd}）`,g=[],Be()}catch(we){if(se!==b||r!==me)return;ne=we instanceof Error?we.message:String(we),Be()}}),e.querySelectorAll("[data-toggle-rule]").forEach(se=>{se.addEventListener("click",async()=>{if(!_||!r||m!==r||C.projectId!==r)return;const me=se.dataset.toggleRule,Ne=C.rules.find(P=>P.id===me);if(!Ne)return;const we=b,D=r;ne="";try{if(await t.toggleRuntimeRule(me,se.dataset.ruleNext==="true",Ne.version),we!==b||r!==D)return;const P=await t.getRuntimeSettings(D);if(we!==b||r!==D)return;C={...P,projectId:D,calendar:{...P.calendar,projectId:D}},m=D,be="策略状态与版本回执已更新。",Be()}catch(P){if(we!==b||r!==D)return;ne=P instanceof Error?P.message:String(P),Be()}})})}await G(r,!1)}const Lr="pacom.web.sidebar.collapsed",Fu=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Pi=[{id:"home",label:_a.home,icon:"building-2"},{id:"analysis",label:_a.analysis,icon:"chart-column"},{id:"alarms",label:_a.alarms,icon:"triangle-alert"},{id:"scenes",label:_a.scenes,icon:"sparkles"},{id:"settings",label:_a.settings,icon:"settings-2"},{id:"deployment",label:_a.deployment,icon:"network"}];function Ti(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(_a,e)?e:"home"}function Nt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Rn=new WeakMap;function Ru(e){Rn.get(e)?.()}async function zu(e,t,a,n,s,l){Rn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:c}=gd(t);let u=a;const y=new Map;let p=Ti(),r=ta.persistent.getItem(Lr)==="1";const m=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",b=window.matchMedia("(max-width: 850px)");let j=!1,x=!1,C=!1,f="",v=!1,k=!1,g=!1;Rn.set(e,()=>{g=!0,c(),Rn.delete(e)});function U(T){return u.orgId||u.orgName?[{id:u.orgId??"org-current",name:u.orgName??"当前机构",projectCount:T}]:u.scope.deploymentAccess==="project-directory"||T===0&&u.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:T}]}const z=()=>u.scope.deploymentAccess==="project-directory";let ae=!z()&&i.listOrganizations?await i.listOrganizations().catch(()=>U(u.scope.allowedProjectIds.length)):U(u.scope.allowedProjectIds.length);if(g)return;let re=i.getActiveOrganizationId?.()||ae[0]?.id||"",L="",N=!1,te=null,H=0,be={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function ne(T){return u.scope.visibleModules.includes(T)}function G(){if(ne(p))return;const T=Pi.find(V=>ne(V.id));if(!T&&!ne("account"))throw new Error("当前账号没有可访问的工作区。");p=T?.id??"account",history.replaceState(null,"","#"+p)}G();function ke(){return ae.find(T=>T.id===re)??ae[0]??{id:u.orgId??"",name:u.orgName??"暂无机构信息",projectCount:0}}function Be(T){if(i.mode==="demo"&&T.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const V=T.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Nt(V)}</span>`}async function Ce(T,V=_){if(!z()&&i.listOrganizations){const Z=await i.listOrganizations().catch(()=>U(T??u.scope.allowedProjectIds.length));if(V!==_||k||g)return;ae=Z,re=i.getActiveOrganizationId?.()||ae[0]?.id||""}else ae=U(T??u.scope.allowedProjectIds.length),re=ae[0]?.id??""}let _=0,W="loading",Y=[],J=[],Ae=new Map;async function De(){if(k||g)return;const T=++_;W="loading";let V=!1;const Z=fe=>fe.catch(()=>(V=!0,[]));Y=[],J=[],Ae=new Map,be={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const fe=Ha(await i.getSpatialTree(),u.scope);if(T!==_)return;const Me=new Map(fe.projects.map(wt=>[wt.id,wt.name])),Re=new Map(fe.buildings.map(wt=>[wt.id,[Me.get(wt.projectId),wt.name].join(" / ")])),Ve=ne("deployment")?(fe.projectSpaces??[]).map(wt=>({id:wt.id,title:[Me.get(wt.projectId),wt.name].join(" / "),category:"共用区域",hash:"#deployment?"+new URLSearchParams({sec:"projects",scope:"project:"+wt.projectId,space:wt.id})})):[];if(z()){const wt=(Ct,Ot,Vt,xa,ma)=>({id:Ct,title:Ot,category:Vt,hash:"#deployment?sec="+xa+"&scope="+encodeURIComponent(ma)});J=[...Ve,...fe.projects.map(Ct=>wt(Ct.id,Ct.name,"项目","projects","project:"+Ct.id)),...fe.buildings.map(Ct=>wt(Ct.id,Re.get(Ct.id),"楼宇","buildings","building:"+Ct.projectId+":"+Ct.id)),...fe.floors.map(Ct=>{const Ot=fe.buildings.find(Vt=>Vt.id===Ct.buildingId);return wt(Ct.id,Re.get(Ot.id)+" / "+Ct.name,"楼层","floors","floor:"+Ot.projectId+":"+Ot.id+":"+Ct.id)})];return}J=[...Ve,...fe.projects.map(wt=>({id:wt.id,title:wt.name,category:"项目",hash:"#home?project="+encodeURIComponent(wt.id)})),...fe.buildings.map(wt=>({id:wt.id,title:Re.get(wt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(wt.id)})),...fe.floors.map(wt=>({id:wt.id,title:[Re.get(wt.buildingId),wt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(wt.id)}))],me(),await Ce(fe.projects.length,T);const gt=[],St=[],ut=[],Ze=[],zt=new Map,Gt=[];for(let wt=0;wt<fe.floors.length;wt+=6){if(T!==_)return;await Promise.all(fe.floors.slice(wt,wt+6).map(async Ct=>{const[Ot,Vt,xa,ma]=await Promise.all([Z(i.getFloorDevices(Ct.id)),ne("alarms")?Z(i.listAlarms(Ct.id)):[],ne("alarms")?Z(i.listWorkOrders(Ct.id)):[],ne("scenes")?Z(i.listScenes(Ct.id)):[]]),Wt=fe.buildings.find(Ft=>Ft.id===Ct.buildingId),Za=[fe.projects.find(Ft=>Ft.id===Wt?.projectId)?.name,Wt?.name,Ct.name].filter(Boolean).join(" / ");if(ne("deployment")){const Ft="#deployment?sec=floors&floor="+encodeURIComponent(Ct.id);Ct.plan&&Gt.push({id:Ct.id,title:Za+" · 楼层图",category:"图纸",hash:Ft});for(const aa of i.listFloorDocs?await Z(i.listFloorDocs(Ct.id)):[])Gt.push({id:aa.id,title:Za+" · "+aa.name,category:aa.category,hash:Ft+"&tab=docs"})}for(const Ft of Ot)Ft.floorId===Ct.id&&(!u.scope.allowedZoneIds?.length||u.scope.allowedZoneIds.includes(Ft.logicalZoneId??""))&&(gt.push(Ft),zt.set(Ft.id,Za));const Pa=al(Ct.id,u.scope,Ot,Vt,xa);St.push(...Pa.alarms),ut.push(...Pa.orders);const Ta=new Set(gt.map(Ft=>Ft.id));Ze.push(...ma.filter(Ft=>Ft.floorId===Ct.id&&(!u.scope.allowedZoneIds?.length||Ft.actions.every(aa=>Ta.has(aa.deviceId)))))}))}if(T!==_)return;Y=Gt.sort((wt,Ct)=>wt.title.localeCompare(Ct.title,"zh-CN",{numeric:!0})),Ae=zt,be={devices:gt,zones:fe.zones,alarms:St,workOrders:ut,scenes:Ze},H=St.filter(wt=>wt.status==="active").length,O()}catch{V=!0}finally{T===_&&(W=V?"partial":"ready",me())}}function Qe(){const T=Pi.filter(Z=>ne(Z.id));let V=!1;return T.map(Z=>`
        ${(Z.id==="settings"||Z.id==="deployment")&&!V?(V=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${Z.id}" data-route="${Z.id}" aria-current="${p===Z.id?"page":"false"}" aria-label="${Z.label}" title="${Z.label}">
          ${je(Z.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${Z.label}</span>
          ${Z.id==="alarms"&&H>0?`<span class="pacom-nav-count" title="待处理告警 ${H} 条">${H}</span>`:""}
        </a>`).join("")}function se(){const T=L.trim().toLowerCase(),V=Pi.filter(Ze=>ne(Ze.id)),Z=T?V.filter(Ze=>Ze.label.toLowerCase().includes(T)).slice(0,4):V,fe=T?be.devices.filter(Ze=>`${Ze.name} ${Ze.id} ${Ze.category} ${Ae.get(Ze.id)??""}`.toLowerCase().includes(T)).slice(0,5):be.devices.slice(0,3),Me=T?be.zones.filter(Ze=>Ze.name.toLowerCase().includes(T)).slice(0,3):[],Re=ne("alarms")?T?be.alarms.filter(Ze=>`${Ze.title} ${Ze.message} ${Ze.id}`.toLowerCase().includes(T)).slice(0,4):be.alarms.filter(Ze=>Ze.status==="active").slice(0,2):[],Ve=ne("alarms")?T?be.workOrders.filter(Ze=>`${Ze.title} ${Ze.id}`.toLowerCase().includes(T)).slice(0,3):[]:[],gt=ne("scenes")?T?be.scenes.filter(Ze=>`${Ze.name} ${Ze.description}`.toLowerCase().includes(T)).slice(0,3):[]:[],St=ne("deployment")?T?Y.filter(Ze=>`${Ze.title} ${Ze.category}`.toLowerCase().includes(T)).slice(0,4):Y.slice(0,2):[],ut=[];if(T){const Ze=T.split(/\s+/),zt=J.filter(Gt=>Ze.every(wt=>Gt.title.toLowerCase().includes(wt))).slice(0,6);zt.length&&ut.push('<div class="pacom-search-group">空间目录</div>'+zt.map(Gt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Nt(Gt.hash)}"><span>${Nt(Gt.title)}</span><span class="pacom-badge pacom-badge--neutral">${Gt.category}</span></button>`).join(""))}return fe.length&&ut.push(`<div class="pacom-search-group">${T?"设备（首页）":"常用设备直达"}</div>`+fe.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ze.floorId)}&amp;device=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.name)}<small class="pacom-row-sub" style="display:block">${Nt(Ae.get(Ze.id)??"")}</small></span><span class="pacom-badge ${Ze.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ze.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Me.length&&ut.push('<div class="pacom-search-group">功能区</div>'+Me.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ze.floorId)}&amp;zone=${encodeURIComponent(Ze.id)}"><span>${Nt(Ze.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Re.length&&ut.push(`<div class="pacom-search-group">${T?"告警":"待处理告警"}</div>`+Re.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.title)}</span><span class="pacom-badge pacom-badge--warning">${Ze.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ve.length&&ut.push('<div class="pacom-search-group">运维工单</div>'+Ve.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),gt.length&&ut.push('<div class="pacom-search-group">场景</div>'+gt.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Nt(Ze.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),St.length&&ut.push('<div class="pacom-search-group">图纸与工程文档</div>'+St.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ze.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.title)}</span><span class="pacom-badge pacom-badge--neutral">${Nt(Ze.category)}</span></button>`).join("")),Z.length&&ut.push('<div class="pacom-search-group">工作区</div>'+Z.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ze.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${je(Ze.icon,14)}${Nt(Ze.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),W!=="ready"&&ut.push(`<div class="pacom-nav-empty" role="status">${W==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),ut.length?ut.join(""):`<div class="pacom-nav-empty">未找到与「${Nt(L)}」匹配的设备、区域、告警、工单或图纸</div>`}function me(){const T=e.querySelector('[data-role="cmd-body"]');if(!N||!T)return;const V=document.activeElement,Z=V&&T.contains(V)?V.dataset.searchHash:void 0;T.innerHTML=se(),Ne(T),Z&&(T.querySelector(`[data-search-hash="${CSS.escape(Z)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Ne(T){T.querySelectorAll("[data-search-hash]").forEach(V=>{V.addEventListener("click",()=>{const Z=V.dataset.searchHash||"#home";N=!1,L="",P(),j=!1,window.location.hash===Z?(p=Ti(),le(!0)):window.location.hash=Z})})}function we(){N=!1,P();const T=b.matches&&!j?"mobile-menu-btn":"open-cmd";(te?.isConnected?te:e.querySelector(`[data-role="${T}"]`))?.focus(),te=null}function D(){const T=document.activeElement;te=T instanceof HTMLElement&&T!==document.body?T:null,x=!1,A(),N=!0,P()}function P(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!N)return;const T=document.createElement("div");T.className="pacom-cmd-scrim",T.dataset.role="cmd-scrim",T.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${je("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Nt(L)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${se()}
        </div>
      </div>
    `,e.appendChild(T),T.addEventListener("click",fe=>{fe.target===T&&we()});const V=T.querySelector('[data-role="cmd-input"]'),Z=T.querySelector('[data-role="cmd-body"]');Z&&Ne(Z),T.addEventListener("keydown",fe=>{if(fe.isComposing||fe.keyCode===229)return;const Me=Array.from(T.querySelectorAll("[data-search-hash]")),Re=Me.indexOf(document.activeElement);if(Me.length&&(fe.key==="ArrowDown"||fe.key==="ArrowUp"))fe.preventDefault(),Me[fe.key==="ArrowDown"?(Re+1)%Me.length:Re<=0?Me.length-1:Re-1]?.focus();else if(fe.key==="Tab"){const Ve=Me.at(-1)??V;fe.shiftKey&&document.activeElement===V?(fe.preventDefault(),Ve?.focus()):!fe.shiftKey&&document.activeElement===Ve&&(fe.preventDefault(),V?.focus())}}),V?.focus(),V?.addEventListener("input",fe=>{L=fe.currentTarget.value,me()})}function ie(){return!z()&&u.role==="org_admin"&&!!i.createOrganization}function B(){if(!x)return"";const T=u.displayName.slice(0,1)||"U",V=ie();return`
      <div class="pacom-org-popover ${r?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${f?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Nt(f)}</div>`:""}
        ${ae.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':ae.map(Z=>{const fe=Z.id===re;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${fe}" data-pop-org="${Nt(Z.id)}" ${v?"disabled":""}>
                    ${Be(Z)}
                    <span class="pacom-pop-text">
                      <b>${Nt(Z.name)}</b>
                      <small>${Z.projectCount>0?`${Z.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${fe?je("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${V?C?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${v?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${je("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${je("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${Nt(T)}</span>
          <span class="pacom-pop-text">
            <b>${Nt(u.displayName)}</b>
            <small>${Nt(u.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${je("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let _e=null,Ye=0,S=null;function Q(){const T=e.querySelector(".pacom-skip-to-content");T&&(T.hidden=!S);const V=b.matches&&S?e.querySelector(".pacom-mobile-bar"):S;l?.(V)}function oe(T){T.target instanceof HTMLElement&&(S=T.target,Q())}function ge(){Ye++,S=null,Q(),_e?.(),_e=null}async function de(T){ge(),p!=="deployment"&&y.clear();const V=Ye,Z=new Proxy(i,{get(Me,Re){const Ve=Reflect.get(Me,Re);if(typeof Ve!="function")return Ve;const gt=()=>{if(V!==Ye)throw new DOMException("工作区已关闭","AbortError")};return(...St)=>{gt();const ut=Ve.apply(Me,St);return ut instanceof Promise?ut.then(Ze=>(gt(),Ze)):ut}}}),fe=Me=>{V===Ye?_e=Me??null:Me?.()};G(),document.title=`${_a[p]} ｜ PACOM Station`;try{switch(p){case"home":fe(await xu(T,Z,u));return;case"analysis":await zd(T,Z,u);return;case"alarms":await Ld(T,Z,u);return;case"scenes":fe(await Au(T,Z,u));return;case"settings":await _u(T,Z,u);return;case"deployment":fe(await bu(T,Z,u,ke().name,Me=>{V!==Ye||g||k||(u=Me,s?.(Me),O(),De())},y));return;case"account":await Sd(T,Z,u,Me=>{V===Ye&&(u=Me,s?.(Me),O(),A())},ye);return}}catch(Me){if(V===Ye)throw Me}}async function ye(){x=!1,j=!1,N=!1,Tl(),I();try{await i.logout()}finally{window.location.hash="#login",n()}}function O(){const T=e.querySelector('[data-role="nav-list"]');if(!T)return;const V=document.activeElement,Z=V instanceof HTMLElement&&T.contains(V)?V.dataset.route:void 0;T.innerHTML=Qe(),Z&&T.querySelector(`[data-route="${CSS.escape(Z)}"]`)?.focus({preventScroll:!0})}function A(){e.querySelector('[data-role="org-popover"]')?.remove();const T=e.querySelector('[data-role="org-menu-btn"]');if(T&&T.setAttribute("aria-expanded",String(x)),!x)return;const V=document.createElement("div");V.innerHTML=B().trim();const Z=V.firstElementChild;Z&&(e.appendChild(Z),F())}async function ve(T){if(!i.switchOrganization||v)return;v=!0,f="";const V=cn();let Z=!1;k=!0,y.clear(),s?.(null),_++,ge(),c(),x=!1,N=!1,H=0,Y=[],J=[],Ae.clear(),be={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Tl();const fe=(Re,Ve=!1)=>{g||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Nt(Re)}</p>${Ve?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Me()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void ye()))},Me=async()=>{fe("正在确认机构和访问范围…");try{const Re=await i.getSession();if(g)return;if(!Re){I(),window.location.hash="#login",n();return}if(Z&&(Re.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==T)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ve,gt]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(g)return;u=Re,s?.(Re),ae=gt??U(Ve.projects.length),re=Re.orgId??i.getActiveOrganizationId?.()??"",Sa({level:"all-projects"}),k=!1,v=!1,j=!1,C=!1,p="home",history.replaceState(null,"","#home"),await le(!0),De()}catch(Re){fe(Re instanceof Error?Re.message:"机构权限加载失败。",!0)}};fe("正在切换机构…");try{await i.switchOrganization(T),Z=!0,g||await Me()}catch(Re){if(g)return;typeof Re=="object"&&Re!==null&&"status"in Re&&Re.status===403?(k=!1,v=!1,x=!0,f=Re instanceof Error?Re.message:"无权切换机构",s?.(u),Sa(V),await le(!0),De()):fe(Re instanceof Error?Re.message:"未能确认机构切换结果。",!0)}}function F(){e.querySelectorAll("[data-pop-org]").forEach(T=>{T.addEventListener("click",()=>{const V=T.dataset.popOrg;if(V){if(V===re){x=!1,f="",A();return}ve(V)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",T=>{T.stopPropagation(),f="",C=!C,A(),C&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async T=>{if(T.preventDefault(),!ie()||!i.createOrganization||v)return;const V=new FormData(T.currentTarget),Z=String(V.get("orgName")??"").trim();if(!Z)return;v=!0,f="",A();let fe;try{fe=await i.createOrganization(Z)}catch(Me){v=!1,f=Me instanceof Error&&Me.message.trim()?Me.message.trim():"新建机构失败，请稍后重试。",A();return}v=!1,await ve(fe.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(T=>{T.addEventListener("click",()=>{x=!1,C=!1,j=!1,p="account",window.location.hash==="#account"?le(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{ye()})}async function le(T){if(k||g)return;const V=e.querySelector('[data-role="main-stage"]');if(!T&&V){const fe=e.querySelector(".pacom-nav-rail");fe&&(fe.classList.toggle("is-collapsed",r&&!b.matches),fe.classList.toggle("is-mobile-open",j),fe.inert=b.matches&&!j);const Me=e.querySelector('[data-role="mobile-scrim"]');Me&&Me.classList.toggle("is-open",j),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(j)),A();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${p}-content" hidden>跳至${p==="deployment"?"部署":_a[p]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${j}" aria-label="打开导航菜单">
            ${je("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${_a[p]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Nt(u.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${j?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${r&&!b.matches?"is-collapsed":""} ${j?"is-mobile-open":""}" aria-label="主导航" ${b.matches&&!j?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Fu}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${r?"展开侧栏":"收起侧栏"}" aria-label="${r?"展开侧栏":"收起侧栏"}">
              ${je("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${m}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${je("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${m}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Qe()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${p==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${x}" aria-label="${Nt(ke().name)}，机构与账户" title="${Nt(ke().name)} ｜ ${Nt(u.displayName)}">
              ${Be(ke())}
              <span class="pacom-org-name">${Nt(ke().name)}</span>
              ${je("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{r=!r,x=!1,ta.persistent.setItem(Lr,r?"1":"0");const fe=e.querySelector(".pacom-nav-rail"),Me=e.querySelector('[data-role="toggle-sidebar"]');fe&&fe.classList.toggle("is-collapsed",r),Me&&(Me.title=r?"展开侧栏":"收起侧栏",Me.setAttribute("aria-label",Me.title),Me.innerHTML=je("panel-left",16)),A()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",D),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{j=!j,le(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{j=!1,x=!1,le(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",fe=>{fe.stopPropagation(),x=!x,x||(f=""),A()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",fe=>{if(fe.button!==0||fe.ctrlKey||fe.metaKey||fe.shiftKey||fe.altKey)return;const Me=fe.target instanceof Element?fe.target.closest("a[data-route]"):null;Me?.dataset.route===p&&(j&&Me.hash!==window.location.hash||(fe.preventDefault(),j&&(j=!1,le(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",fe=>{fe.preventDefault(),j&&(j=!1,le(!1));const Me=e.querySelector(".pacom-workspace-content");Me&&(Me.scrollTop=0,Me.focus())}),A(),P();const Z=e.querySelector('[data-role="main-stage"]');Z&&await de(Z)}const Fe=T=>{const V=T.target;x&&!V?.closest('[data-role="org-popover"]')&&!V?.closest('[data-role="org-menu-btn"]')&&(x=!1,f="",A())},mt=T=>{if(T.isComposing||T.keyCode===229||k||g)return;const V=(T.metaKey||T.ctrlKey)&&T.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){V&&T.preventDefault();return}if(V){T.preventDefault(),N?we():D();return}T.key==="Escape"&&(N?(T.preventDefault(),T.stopImmediatePropagation(),we()):x?(T.preventDefault(),T.stopImmediatePropagation(),x=!1,f="",A(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):j&&(T.preventDefault(),T.stopImmediatePropagation(),j=!1,le(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},nt=()=>{if(k||g)return;c(),p=Ti(),x=!1,j=!1,N=!1,le(!0),De()},dt=()=>{j=!1,Q(),le(!1)};function I(){g=!0,y.clear(),_++,ge(),c(),e.removeEventListener("pacom-workspace-header",oe),document.removeEventListener("click",Fe),document.removeEventListener("keydown",mt,!0),b.removeEventListener("change",dt),window.removeEventListener("hashchange",nt),Rn.get(e)===I&&Rn.delete(e)}Rn.set(e,I),e.addEventListener("pacom-workspace-header",oe),document.addEventListener("click",Fe),document.addEventListener("keydown",mt,!0),b.addEventListener("change",dt),window.addEventListener("hashchange",nt),await le(!0),De()}const tn=["password","sms"];function Bi(e){return/^[^\s@]+@[^\s@]+$/.test(Tt(e))}function Ri(e){const t=ei(e);return t==="cn"||t==="phone"}const Bo=new WeakMap;function Ou(e){Bo.get(e)?.()}function Nu(e,t,a,n){Bo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),c=s.has("password-email"),u=c&&!l&&!i,y=l&&!c&&!i,p=nd(s),r=p??"登录账号",m=typeof a=="function"?void 0:a.reconnect;let b=!1,j=!1;const x=(n?.prefillAccount??"").trim();let C=u&&!Bi(x)?"":x,f="",v=Ri(x)?x:"",k="",g=!1,U=(n?.notice??"").trim(),z={},ae="",re=!1,L="",N=0,te=null,H=0,be=null,ne=1,G="",ke="",Be="",Ce="",_=!1,W=!1,Y={},J="",Ae=0,De=null,Qe=0,se=null,me=null,Ne=null,we=null,D=!1;const P=ul(e);function ie(V){V.key==="Escape"&&be&&(V.preventDefault(),le())}function B(){N=0,te!==null&&(window.clearInterval(te),te=null)}function _e(){Ae=0,De!==null&&(window.clearInterval(De),De=null)}function Ye(){me?.(),me=null,Ne?.(),Ne=null}function S(){D=!0,we?.(),we=null,Ye(),P.destroy(),B(),_e(),document.removeEventListener("keydown",ie),e.classList.remove("bare-login"),Bo.get(e)===S&&Bo.delete(e)}document.addEventListener("keydown",ie),Bo.set(e,S);function Q(V=60){B(),N=V,te=window.setInterval(()=>{N-=1,N<=0&&B();const Z=e.querySelector('[data-act="send-sms"]');Z&&(Z.disabled=N>0,Z.textContent=N>0?`${N} 秒后重发`:L?"重新获取":"获取验证码")},1e3)}function oe(V=60){_e(),Ae=V,De=window.setInterval(()=>{Ae-=1,Ae<=0&&_e();const Z=e.querySelector('[data-act="reset-resend"]');Z&&(Z.disabled=Ae>0||W,Z.textContent=Ae>0?`${Ae} 秒后重发`:"重新获取")},1e3)}function ge(V){U=V.trim();const Z=e.querySelector('[data-role="login-notice"]');if(!U){Z?.remove();return}if(Z){const Me=Z.querySelector("span");Me&&(Me.textContent=U);return}const fe=e.querySelector(".au-h1");fe&&fe.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${o(U)}</span></div>`)}function de(){const V=e.querySelector("#au-login-ferr");if(V)if(ae){V.hidden=!1;const Z=V.querySelector('[data-role="ferr-text"]');Z&&(Z.textContent=ae)}else V.hidden=!0}function ye(V){const Z=e.querySelector(`.au-field[data-f="${V}"]`),fe=e.querySelector(`#au-${V}`),Me=e.querySelector(`#au-${V}-err`),Re=z[V]??"";Z?.classList.toggle("bad",!!Re),fe?.setAttribute("aria-invalid",Re?"true":"false"),Me&&(Me.textContent=Re)}function O(V,Z){const fe=V.querySelector(`.au-field[data-f="${Z}"]`),Me=V.querySelector(`#au-${Z}`),Re=V.querySelector(`#au-${Z}-err`),Ve=Y[Z]??"";fe?.classList.toggle("bad",!!Ve),Me?.setAttribute("aria-invalid",Ve?"true":"false"),Re&&(Re.textContent=Ve)}function A(V){const Z=V.querySelector("#au-rs-ferr");if(Z)if(J){Z.hidden=!1;const fe=Z.querySelector('[data-role="rs-ferr-text"]');fe&&(fe.textContent=J)}else Z.hidden=!0}function ve(){const V=e.querySelector('form[data-form="login"] fieldset'),Z=e.querySelector('form[data-form="login"] button[type="submit"]');V&&(V.disabled=re),Z&&(Z.disabled=re,Z.innerHTML=re?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function F(V,Z){P.close(),se=Z??(document.activeElement instanceof HTMLElement?document.activeElement:null),be=V,nt(),V==="reset"?e.querySelector(ne===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function le(V=!0){if(!be)return;P.close(),be=null,Qe+=1,W=!1,_e(),Ye(),nt();const Z=se;se=null,V&&Z&&document.contains(Z)&&Z.focus({preventScroll:!0})}function Fe(V){const Z=V?"au-account-scrim is-no-anim":"au-account-scrim";if(ne===1){const Me=G.trim().length>0&&!W;return`
        <div class="${Z}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Yo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":Ts["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${W?"disabled":""}>
                  <div class="au-field ${Y.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(G)}" aria-invalid="${Y.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(Y.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${J?"":"hidden"}>
                    ${nn}
                    <span data-role="rs-ferr-text">${o(J)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Me?"":"disabled"}>
                ${W?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${Z}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Yo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${uo}<span>如该账户已注册，验证码已发送至 ${o(ke)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${W?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${W?"disabled":""}>
                <div class="au-field ${Y.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Be)}" aria-invalid="${Y.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${Ae>0||W?"disabled":""}>
                      ${Ae>0?`${Ae} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(Y.rs_code??"")}</p>
                </div>

                <div class="au-field ${Y.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${po("au-rs-pwd-info","设置新密码说明",el)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${_?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ce)}" aria-invalid="${Y.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${_?"隐藏密码":"显示密码"}">
                      ${_?yn:hn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(Y.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${J?"":"hidden"}>
                  ${nn}
                  <span data-role="rs-ferr-text">${o(J)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${W?"disabled":""}>
              ${W?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function mt(V){return be?be==="reset"?Fe(V):be==="contact"?vc():"":""}function nt(){const V=e.querySelector('[data-role="modal-host"]');if(!V)return;const Z=V.childElementCount>0;if(Ye(),P.close(),V.innerHTML=mt(Z),!be)return;me=$c(V.querySelector(".au-account-dlg")),Ne=yc(V),V.querySelectorAll('[data-act="close-modal"]').forEach(gt=>{gt.addEventListener("click",()=>le())}),V.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",gt=>{gt.target===gt.currentTarget&&le()});const fe=V.querySelector("#au-rs_id"),Me=V.querySelector('[data-role="reset-submit"]');fe?.addEventListener("input",()=>{G=fe.value,Me&&(Me.disabled=G.trim().length===0||W),(Y.rs_id||J)&&(delete Y.rs_id,J="",O(V,"rs_id"),A(V))}),V.querySelector("#au-reset-form")?.addEventListener("submit",async gt=>{if(gt.preventDefault(),W)return;Y={},J="";const St=Tt(fe?.value??G);G=St;const ut=Ds(St);if(ut){Y.rs_id=ut,O(V,"rs_id"),fe?.focus({preventScroll:!0});return}const Ze=++Qe;W=!0,nt();try{const zt=await t.sendVerificationCode({target:St,purpose:"reset"});if(D||be!=="reset"||Ze!==Qe)return;W=!1,ke=zt.maskedTarget||vn(St),Be="",Ce="",Y={},J="",ne=2,oe(zt.cooldownSeconds||60),nt(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(zt){if(D||be!=="reset"||Ze!==Qe)return;W=!1,J=zt instanceof Error?zt.message:"暂时无法发送验证码，请稍后再试。",nt(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),V.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{W||(Qe+=1,_e(),ne=1,Be="",Ce="",Y={},J="",nt(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Re=V.querySelector("#au-rs_code"),Ve=V.querySelector("#au-rs_pwd");Re?.addEventListener("input",()=>{Be=Re.value.replace(/\D/g,"").slice(0,6),Re.value=Be,(Y.rs_code||J)&&(delete Y.rs_code,J="",O(V,"rs_code"),A(V))}),Ve?.addEventListener("input",()=>{Ce=Ve.value,(Y.rs_pwd||J)&&(delete Y.rs_pwd,J="",O(V,"rs_pwd"),A(V))}),V.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",gt=>{_=!_;const St=gt.currentTarget;if(Ve){const ut=Ve.selectionStart,Ze=Ve.selectionEnd;Ve.type=_?"text":"password",Ve.focus({preventScroll:!0}),ut!==null&&Ze!==null&&Ve.setSelectionRange(ut,Ze)}St.setAttribute("aria-label",_?"隐藏密码":"显示密码"),St.innerHTML=_?yn:hn}),V.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(Ae>0||W)return;const gt=Tt(G),St=++Qe,ut=V.querySelector('[data-act="reset-resend"]');ut&&(ut.disabled=!0,ut.textContent="发送中…"),J="",A(V);try{const Ze=await t.sendVerificationCode({target:gt,purpose:"reset"});if(D||be!=="reset"||ne!==2||St!==Qe)return;ke=Ze.maskedTarget||vn(gt),oe(Ze.cooldownSeconds||60),ut&&(ut.disabled=!0,ut.textContent=`${Ae} 秒后重发`),Re?.focus({preventScroll:!0})}catch(Ze){if(D||be!=="reset"||ne!==2||St!==Qe)return;ut&&(ut.disabled=!1,ut.textContent="重新获取"),J=Ze instanceof Error?Ze.message:"暂时无法发送验证码，请稍后再试。",A(V)}}),V.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async gt=>{if(gt.preventDefault(),W)return;Y={},J="",/^\d{6}$/.test(Be.trim())||(Y.rs_code="请输入 6 位验证码");const St=tl(Ce);if(St&&(Y.rs_pwd=St),O(V,"rs_code"),O(V,"rs_pwd"),A(V),Object.keys(Y).length>0){const Ze=Object.keys(Y)[0];V.querySelector(`#au-${Ze}`)?.focus({preventScroll:!0});return}const ut=Tt(G);W=!0,nt();try{if(await t.confirmPasswordReset({account:ut,verificationCode:Be.trim(),newPassword:Ce}),D)return;le(!1),C=u&&!Bi(ut)?"":ut,f="",Ri(ut)&&(v=ut),ae="",z={},b?I("password",!1):(dt(),de()),ge("密码已重置，请使用新密码登录"),e.querySelector(C?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(Ze){if(D||be!=="reset")return;W=!1,J=Ze instanceof Error?Ze.message:"验证码不正确或已过期，请检查后重试。",nt(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function dt(){P.close();const V=`
      <span data-role="login-novcode-wrap" ${L?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,Z=b?`
        <div class="au-field ${z.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(v)}" aria-invalid="${z.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${N>0?"disabled":""}>
              ${N>0?`${N} 秒后重发`:L?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(z.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!m?Ts["sms-login"]:L?`验证码已发送至 ${o(L)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${z.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${r}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${u?"email":y?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(C)}" aria-invalid="${z.id?"true":"false"}" />
          </div>
          ${p?"":`<p class="au-hint" role="status">${td}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(z.id??"")}</p>
        </div>
      `,fe=b?`
        <div class="au-field ${z.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${V}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(k)}" aria-invalid="${z.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${o(z.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${z.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${j?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(f)}" aria-invalid="${z.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${j?"隐藏密码":"显示密码"}">
              ${j?yn:hn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(z.pwd??"")}</p>
        </div>
      `,Me=e.querySelector('[data-role="fields-host"]');if(Me){if(Me.setAttribute("aria-labelledby",b?"au-tab-sms":"au-tab-password"),Me.innerHTML=`${Z}${fe}`,m){Me.querySelectorAll("input").forEach(Re=>{Re.readOnly=!0}),Me.querySelectorAll("button").forEach(Re=>{Re.disabled=!0});return}T(Me)}}function I(V,Z=!1){const fe=V==="sms";b===fe||re||(fe&&!v.trim()&&Ri(C)?v=C.trim():!fe&&l&&!C.trim()&&v.trim()&&(C=v.trim()),b=fe,z={},ae="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Me=>{const Re=Me.dataset.mode===V;Me.setAttribute("aria-selected",String(Re)),Me.tabIndex=Re?0:-1,Re&&Z&&Me.focus({preventScroll:!0})}),ho(e),dt(),de(),Z||(b?L?e.querySelector("#au-scode")?.focus({preventScroll:!0}):v.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(C.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function T(V){const Z=V.querySelector("#au-id"),fe=V.querySelector("#au-pwd"),Me=V.querySelector("#au-sphone"),Re=V.querySelector("#au-scode");Z?.addEventListener("input",()=>{C=Z.value,(z.id||ae)&&(delete z.id,ae="",ye("id"),de())}),fe?.addEventListener("input",()=>{f=fe.value,(z.pwd||ae)&&(delete z.pwd,ae="",ye("pwd"),de())}),Me?.addEventListener("input",()=>{if(v=Me.value,H+=1,L||N>0){L="",B();const Ve=V.querySelector("#au-sphone-hint");Ve&&(Ve.textContent="");const gt=V.querySelector('[data-role="login-novcode-wrap"]');gt&&(gt.hidden=!0),P.close();const St=V.querySelector('[data-act="send-sms"]');St&&(St.disabled=!1,St.textContent="获取验证码")}(z.sphone||ae)&&(delete z.sphone,ae="",ye("sphone"),de())}),Re?.addEventListener("input",()=>{k=Re.value.replace(/\D/g,"").slice(0,6),Re.value=k,(z.scode||ae)&&(delete z.scode,ae="",ye("scode"),de())}),V.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ve=>{j=!j;const gt=Ve.currentTarget,St=V.querySelector("#au-pwd");if(St){const ut=St.selectionStart,Ze=St.selectionEnd;St.type=j?"text":"password",St.focus({preventScroll:!0}),ut!==null&&Ze!==null&&St.setSelectionRange(ut,Ze)}gt.setAttribute("aria-label",j?"隐藏密码":"显示密码"),gt.innerHTML=j?yn:hn}),V.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ve=on(v);if(Ve){z={...z,sphone:Ve},ye("sphone"),V.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete z.sphone,ye("sphone");const gt=Tt(v),St=++H,ut=V.querySelector('[data-act="send-sms"]');ut&&(ut.disabled=!0,ut.textContent="发送中…");try{const Ze=await t.sendVerificationCode({target:gt,purpose:"login"});if(D||St!==H||Tt(v)!==gt)return;L=Ze.maskedTarget||vn(gt);const zt=V.querySelector("#au-sphone-hint");zt&&(zt.textContent=`验证码已发送至 ${L}`);const Gt=V.querySelector('[data-role="login-novcode-wrap"]');Gt&&(Gt.hidden=!1),Q(Ze.cooldownSeconds||60),ut&&(ut.disabled=!0,ut.textContent=`${N} 秒后重发`),V.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(Ze){if(D||St!==H||Tt(v)!==gt)return;ut&&(ut.disabled=!1,ut.textContent=L?"重新获取":"获取验证码"),ae=Ze instanceof Error?Ze.message:"暂时无法发送验证码，请稍后再试。",de()}}),V.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ve=>{ne=1,G=(b?v:C).trim(),ke="",Be="",Ce="",_=!1,W=!1,Y={},J="",_e(),F("reset",Ve.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${pc}</div>
            <h1 class="au-h1">登录</h1>
            ${m?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${uo}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${U?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${o(U)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${nn}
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
        ${gc()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,m&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",m,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",V=>{g=V.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async V=>{if(V.preventDefault(),!(re||typeof a!="function")){if(z={},ae="",b){const Z=on(v);Z&&(z.sphone=Z),/^\d{6}$/.test(k.trim())||(z.scode="请输入 6 位验证码"),ye("sphone"),ye("scode")}else{if(!C.trim())z.id="请输入"+r;else if(u&&!Bi(C))z.id="请输入有效的电子邮箱";else if(y){const Z=on(C);Z&&(z.id=Z)}f||(z.pwd="请输入密码"),ye("id"),ye("pwd")}if(de(),Object.keys(z).length>0){const Z=Object.keys(z)[0];e.querySelector(`#au-${Z}`)?.focus({preventScroll:!0});return}re=!0,ve();try{const Z=await t.login({method:b?"sms":"password",account:Tt(b?v:C),...b?{smsCode:k.trim()}:{password:f},rememberMe:g});if(D)return;S(),a(Z)}catch(Z){if(D)return;re=!1,ae=Z instanceof Error?Z.message:b?"验证码不正确或已过期":"账户或密码不正确",ve(),de()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{m||(n?.onOpenRegister?(S(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(V=>{V.addEventListener("click",()=>{const Z=V.dataset.mode;Z&&I(Z,!1)}),V.addEventListener("keydown",Z=>{const fe=b?"sms":"password",Me=tn.indexOf(fe);Z.key==="ArrowRight"?(Z.preventDefault(),I(tn[(Me+1)%tn.length],!0)):Z.key==="ArrowLeft"?(Z.preventDefault(),I(tn[(Me-1+tn.length)%tn.length],!0)):Z.key==="Home"?(Z.preventDefault(),I(tn[0],!0)):Z.key==="End"&&(Z.preventDefault(),I(tn[tn.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",V=>{F("contact",V.currentTarget)}),dt(),ho(e),we=hc(e),C.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const zi="请阅读并同意《隐私保护声明》和《使用条款》。",an=["join","apply"],Tn=1e3,lo=50,qs=60,Cr=110,Ro=new WeakMap;function Du(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(_o,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function Hu(e){Ro.get(e)?.()}function Uu(e,t,a){Ro.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,c=null,u=null,y=null,p=a.initialJoinReceipt??null,r=a.initialApplyReceipt??null,m="",b=!1,j=null;const x=(a.inviteToken??"").trim(),C=!!(a.isInviteRoute||x),f=a.currentSession??null;let v=!1,k=null,g=null,U="",z="",ae="",re="",L=0,N=null,te=0,H="",be=!1,ne=!1,G=Jl(a.prefillCode??""),ke="",Be=!1,Ce=0,_="",W="",Y="",J="",Ae="",De=!1,Qe=!1,se="",me=0,Ne=null,we=0,D="",P="",ie="",B="",_e="",Ye="",S="",Q="",oe="",ge=!1,de="",ye=0,O=null,A=0,ve=null,F={},le="",Fe=!1;const mt=ul(e);function nt($){$.key==="Escape"&&l&&($.preventDefault(),ut())}function dt(){me=0,Ne!==null&&(window.clearInterval(Ne),Ne=null)}function I(){ye=0,O!==null&&(window.clearInterval(O),O=null)}function T(){L=0,N!==null&&(window.clearInterval(N),N=null)}function V(){u?.(),u=null,y?.(),y=null}function Z(){n=!0,j?.(),j=null,V(),mt.destroy(),dt(),I(),T(),ve!==null&&(window.clearTimeout(ve),ve=null),document.removeEventListener("keydown",nt),e.classList.remove("bare-login"),Ro.get(e)===Z&&Ro.delete(e)}document.addEventListener("keydown",nt),Ro.set(e,Z);function fe($){dt(),me=$,Ne=window.setInterval(()=>{me-=1,me<=0&&dt();const M=e.querySelector('[data-act="jn-send-code"]');M&&(M.disabled=me>0,M.textContent=me>0?`${me} 秒后重发`:se?"重新获取":"获取验证码")},1e3)}function Me($){I(),ye=$,O=window.setInterval(()=>{ye-=1,ye<=0&&I();const M=e.querySelector('[data-act="ap-send-code"]');M&&(M.disabled=ye>0,M.textContent=ye>0?`${ye} 秒后重发`:de?"重新获取":"获取验证码")},1e3)}function Re(){const $=e.querySelector("#au-reg-ferr");if($)if(le){$.hidden=!1;const M=$.querySelector('[data-role="ferr-text"]');M&&(M.textContent=le)}else $.hidden=!0}function Ve($){const M=e.querySelector(`.au-field[data-f="${$}"]`),K=e.querySelector(`#au-${$}`),he=e.querySelector(`#au-${$}-err`),xe=F[$]??"";M?.classList.toggle("bad",!!xe),K?.setAttribute("aria-invalid",xe?"true":"false"),he&&(he.textContent=xe)}function gt($,M){const K=e.querySelector("form[data-reg-form] fieldset"),he=e.querySelector('form[data-reg-form] button[type="submit"]');K&&(K.disabled=Fe),he&&(he.disabled=Fe,he.innerHTML=Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${o($)}</span>`:`<span>${o(M)}</span>`)}function St($,M){mt.close(),i=M??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=$,Gt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ut(){if(!l)return;l=null,c=null,V(),Gt();const $=i;i=null,$&&document.contains($)&&$.focus({preventScroll:!0})}function Ze(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Yo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${er()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function zt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Yo}</button>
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
    `}function Gt(){const $=e.querySelector('[data-role="modal-host"]');if($){if(V(),!l){$.innerHTML="";return}$.innerHTML=l==="contact"?vc():l==="withdraw_confirm"?zt():Ze(),u=$c($.querySelector(".au-account-dlg")),y=yc($),$.querySelectorAll('[data-act="close-modal"]').forEach(M=>{M.addEventListener("click",()=>ut())}),$.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",M=>{M.target===M.currentTarget&&ut()}),$.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const M=c;c=null,l=null,V(),Gt(),M?.()}),$.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!p||!t.withdrawJoinApplication||b)){l=null,V(),Gt(),b=!0,le="",$e();try{if(await t.withdrawJoinApplication(p.requestId,p.withdrawToken),n)return;b=!1,p=null,J="",se="",we+=1,dt(),m="申请已撤回，修改信息并重新验证后即可再次提交。",$e()}catch(M){if(n)return;b=!1,le=M instanceof Error?M.message:"暂时无法撤回申请，请稍后再试。",$e()}}})}}function wt($,M,K,he){return`
      <div class="au-field au-consent-field ${F[he]?"bad":""}" data-f="${he}">
        <div class="au-check au-consent-row">
          <input id="${$}" type="checkbox" name="${M}" aria-labelledby="${$}-text" aria-describedby="au-${he}-err" ${K?"checked":""} aria-invalid="${F[he]?"true":"false"}" />
          <span class="au-consent-text" id="${$}-text">
            <label class="au-consent-label" for="${$}">我已阅读并同意 PACOM </label>${er()}
          </span>
        </div>
        <p class="au-err" id="au-${he}-err" aria-live="polite">${o(F[he]??"")}</p>
      </div>
    `}async function Ct($){const M=$.replace(/\D/g,"");if(M.length!==9){ke="",Be=!1,Ot();return}const K=++Ce;Be=!0,ke="",Ot();try{const he=await t.resolveInviteCode(M);if(n||K!==Ce)return;Be=!1,he.valid&&he.organizationName?(ke=he.organizationName,delete F.jn_code):(ke="",F.jn_code=he.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ve("jn_code"),Ot()}catch(he){if(n||K!==Ce)return;Be=!1,ke="",F.jn_code=he instanceof Error?he.message:"暂时无法核验邀请码，请稍后再试。",Ve("jn_code"),Ot()}}function Ot(){const $=e.querySelector('[data-role="jn-code-match"]'),M=e.querySelector('[data-role="jn-nocode-wrap"]');$&&(ke?($.hidden=!1,$.innerHTML=`${Gl}<span>目标机构：${o(ke)}</span>`):($.hidden=!0,$.innerHTML="")),M&&(M.hidden=!!ke)}function Vt(){const $=`
      <span data-role="jn-nocode-wrap" ${ke?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,M=`
      <span data-role="jn-novcode-wrap" ${se?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${m?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${uo}<span>${o(m)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${Fe?"disabled":""}>
          <div class="au-field ${F.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${$}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(G)}" aria-invalid="${F.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${ke?"":"hidden"}>
              ${ke?`${Gl}<span>目标机构：${o(ke)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(F.jn_code??"")}</p>
          </div>

          <div class="au-field ${F.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(_)}" aria-invalid="${F.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(F.jn_name??"")}</p>
          </div>

          <div class="au-field ${F.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(W)}" aria-invalid="${F.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(F.jn_dept??"")}</p>
          </div>

          <div class="au-field ${F.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Y)}" aria-invalid="${F.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${me>0?"disabled":""}>
                ${me>0?`${me} 秒后重发`:se?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(F.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${se?`验证码已发送至 ${o(se)}`:""}</p>
          </div>

          <div class="au-field ${F.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${M}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(J)}" aria-invalid="${F.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(F.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${F.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${po("au-jn-pwd-info","设置密码说明",el)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${De?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ae)}" aria-invalid="${F.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${De?"隐藏密码":"显示密码"}">
                ${De?yn:hn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(F.jn_pwd??"")}</p>
          </div>

          ${wt("au-jn_consent","jn_consent",Qe,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${le?"":"hidden"}>
            ${nn}
            <span data-role="ferr-text">${o(le)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function xa(){const $=Xl(P),M=Oa(oe),K=M>=Tn*.8?`${M} / ${Tn}`:"",he=`
      <span data-role="ap-novcode-wrap" ${de?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${Fe?"disabled":""}>
          <div class="au-field ${F.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${po("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(D)}" aria-invalid="${F.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(F.ap_org??"")}</p>
          </div>

          <div class="au-field ${F.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${P?"":"is-placeholder"}" aria-label="省份" aria-invalid="${F.ap_region?"true":"false"}">
                  <option value="" ${P?"":"selected"}>省份</option>
                  ${mc.map(([xe])=>`<option value="${o(xe)}" ${P===xe?"selected":""}>${o(xe)}</option>`).join("")}
                </select>
                ${Kl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ie?"":"is-placeholder"}" aria-label="城市" ${P?"":"disabled"} aria-invalid="${F.ap_region?"true":"false"}">
                  <option value="" ${ie?"":"selected"}>城市</option>
                  ${$.map(xe=>`<option value="${o(xe)}" ${ie===xe?"selected":""}>${o(xe)}</option>`).join("")}
                </select>
                ${Kl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(F.ap_region??"")}</p>
          </div>

          <div class="au-field ${F.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(B)}" aria-invalid="${F.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(F.ap_name??"")}</p>
          </div>

          <div class="au-field ${F.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(_e)}" aria-invalid="${F.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(F.ap_dept??"")}</p>
          </div>

          <div class="au-field ${F.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${po("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ye)}" aria-invalid="${F.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(F.ap_email??"")}</p>
          </div>

          <div class="au-field ${F.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(S)}" aria-invalid="${F.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${ye>0?"disabled":""}>
                ${ye>0?`${ye} 秒后重发`:de?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(F.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${de?`验证码已发送至 ${o(de)}`:""}</p>
          </div>

          <div class="au-field ${F.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${he}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Q)}" aria-invalid="${F.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(F.ap_sms??"")}</p>
          </div>

          <div class="au-field ${F.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${F.ap_overview?"true":"false"}">${o(oe)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(F.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${K?"":"hidden"}>${o(K)}</p>
          </div>

          ${wt("au-ap_consent","ap_consent",ge,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${le?"":"hidden"}>
            ${nn}
            <span data-role="ferr-text">${o(le)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function ma(){const $=Ds(Y);if($){F.jn_account=$,Ve("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete F.jn_account,Ve("jn_account");const M=Tt(Y),K=++we,he=e.querySelector('[data-act="jn-send-code"]');he&&(he.disabled=!0,he.textContent="发送中…");try{const xe=await t.sendVerificationCode({target:M,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||K!==we||Tt(Y)!==M)return;se=xe.maskedTarget||vn(M);const Ge=e.querySelector("#au-jn_account-hint");Ge&&(Ge.textContent=`验证码已发送至 ${se}`);const Je=e.querySelector('[data-role="jn-novcode-wrap"]');Je&&(Je.hidden=!1),fe(xe.cooldownSeconds||60),he&&(he.disabled=!0,he.textContent=`${me} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(xe){if(n||K!==we||Tt(Y)!==M)return;he&&(he.disabled=!1,he.textContent=se?"重新获取":"获取验证码"),le=xe instanceof Error?xe.message:"暂时无法发送验证码，请稍后再试。",Re()}}async function Wt(){const $=on(S);if($){F.ap_phone=$,Ve("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete F.ap_phone,Ve("ap_phone");const M=Tt(S),K=++A,he=e.querySelector('[data-act="ap-send-code"]');he&&(he.disabled=!0,he.textContent="发送中…");try{const xe=await t.sendVerificationCode({target:M,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||K!==A||Tt(S)!==M)return;de=xe.maskedTarget||vn(M);const Ge=e.querySelector("#au-ap_phone-hint");Ge&&(Ge.textContent=`验证码已发送至 ${de}`);const Je=e.querySelector('[data-role="ap-novcode-wrap"]');Je&&(Je.hidden=!1),Me(xe.cooldownSeconds||60),he&&(he.disabled=!0,he.textContent=`${ye} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(xe){if(n||K!==A||Tt(S)!==M)return;he&&(he.disabled=!1,he.textContent=de?"重新获取":"获取验证码"),le=xe instanceof Error?xe.message:"暂时无法发送验证码，请稍后再试。",Re()}}function Za($){const M=$.querySelector("#au-jn_code"),K=$.querySelector("#au-jn_name"),he=$.querySelector("#au-jn_dept"),xe=$.querySelector("#au-jn_account"),Ge=$.querySelector("#au-jn_vcode"),Je=$.querySelector("#au-jn_pwd"),ct=$.querySelector("#au-jn_consent");M?.addEventListener("input",()=>{G=Jl(M.value),M.value=G,(F.jn_code||le)&&(delete F.jn_code,le="",Ve("jn_code"),Re()),Ct(G)}),K?.addEventListener("input",()=>{_=K.value,(F.jn_name||le)&&(delete F.jn_name,le="",Ve("jn_name"),Re())}),he?.addEventListener("input",()=>{W=he.value,F.jn_dept&&(delete F.jn_dept,Ve("jn_dept"))}),xe?.addEventListener("input",()=>{if(Y=xe.value,we+=1,se||me>0){se="",dt();const ft=$.querySelector("#au-jn_account-hint");ft&&(ft.textContent="");const Oe=$.querySelector('[data-role="jn-novcode-wrap"]');Oe&&(Oe.hidden=!0),mt.close();const qe=$.querySelector('[data-act="jn-send-code"]');qe&&(qe.disabled=!1,qe.textContent="获取验证码")}(F.jn_account||le)&&(delete F.jn_account,le="",Ve("jn_account"),Re())}),Ge?.addEventListener("input",()=>{J=Ge.value.replace(/\D/g,"").slice(0,6),Ge.value=J,(F.jn_vcode||le)&&(delete F.jn_vcode,le="",Ve("jn_vcode"),Re())}),Je?.addEventListener("input",()=>{Ae=Je.value,(F.jn_pwd||le)&&(delete F.jn_pwd,le="",Ve("jn_pwd"),Re())}),ct?.addEventListener("change",()=>{Qe=ct.checked,Qe&&F.jn_consent&&(delete F.jn_consent,Ve("jn_consent"))}),$.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",ft=>{De=!De;const Oe=ft.currentTarget;if(Je){const qe=Je.selectionStart,He=Je.selectionEnd;Je.type=De?"text":"password",Je.focus({preventScroll:!0}),qe!==null&&He!==null&&Je.setSelectionRange(qe,He)}Oe.setAttribute("aria-label",De?"隐藏密码":"显示密码"),Oe.innerHTML=De?yn:hn}),$.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",ft=>{const Oe=Ds(Y);if(Oe){F.jn_account=Oe,Ve("jn_account"),xe?.focus({preventScroll:!0});return}if(!Qe){c=()=>{Qe=!0,ct&&(ct.checked=!0),delete F.jn_consent,Ve("jn_consent"),ma()},St("consent_ask",ft.currentTarget);return}ma()}),$.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async ft=>{if(ft.preventDefault(),Fe)return;F={},le="",m&&(m="",$.querySelector('[data-role="jn-form-notice"]')?.remove());const Oe=G.replace(/\D/g,"");if(Oe.length!==9)F.jn_code="请输入 9 位机构邀请码";else if(!ke){const Xe=++Ce;Be=!0;try{const bt=await t.resolveInviteCode(Oe);if(n||Xe!==Ce)return;Be=!1,bt.valid&&bt.organizationName?(ke=bt.organizationName,Ot()):F.jn_code=bt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(bt){if(n||Xe!==Ce)return;Be=!1,F.jn_code=bt instanceof Error?bt.message:"暂时无法核验邀请码，请稍后再试。"}}_.trim()?Oa(_.trim())>lo&&(F.jn_name=`姓名不超过 ${lo} 个字`):F.jn_name="请输入姓名",Oa(W.trim())>qs&&(F.jn_dept=`部门 / 职务不超过 ${qs} 个字`);const qe=Ds(Y);qe&&(F.jn_account=qe),/^\d{6}$/.test(J.trim())||(F.jn_vcode="请输入 6 位验证码");const He=tl(Ae);He&&(F.jn_pwd=He),Qe||(F.jn_consent=zi);for(const Xe of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ve(Xe);if(Re(),Object.keys(F).length>0){const Xe=Object.keys(F)[0];$.querySelector(`#au-${Xe}`)?.focus({preventScroll:!0});return}Fe=!0,gt("正在提交…","注册并申请加入");try{if(p=await t.registerAndJoin({inviteCode:Oe,displayName:_.trim(),departmentTitle:W.trim()||void 0,account:Tt(Y),verificationCode:J.trim(),password:Ae,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,$e()}catch(Xe){if(n)return;Fe=!1,le=Xe instanceof Error?Xe.message:"暂时无法提交申请，请稍后再试。",gt("正在提交…","注册并申请加入"),Re()}})}function Pa($){bc($);const M=$.querySelector("#au-ap_org"),K=$.querySelector("#au-ap_prov"),he=$.querySelector("#au-ap_city"),xe=$.querySelector("#au-ap_name"),Ge=$.querySelector("#au-ap_dept"),Je=$.querySelector("#au-ap_email"),ct=$.querySelector("#au-ap_phone"),ft=$.querySelector("#au-ap_sms"),Oe=$.querySelector("#au-ap_overview"),qe=$.querySelector("#au-ap_overview-count"),He=$.querySelector("#au-ap_consent");M?.addEventListener("input",()=>{D=M.value,(F.ap_org||le)&&(delete F.ap_org,le="",Ve("ap_org"),Re())}),K?.addEventListener("change",()=>{P=K.value,K.classList.toggle("is-placeholder",!P);const Xe=Xl(P);ie=Xe.length===1?Xe[0]:"",he&&(he.disabled=!P,he.innerHTML=`<option value="" ${ie?"":"selected"}>城市</option>`+Xe.map(bt=>`<option value="${o(bt)}" ${ie===bt?"selected":""}>${o(bt)}</option>`).join(""),he.classList.toggle("is-placeholder",!ie)),P&&ie&&F.ap_region&&(delete F.ap_region,Ve("ap_region"))}),he?.addEventListener("change",()=>{ie=he.value,he.classList.toggle("is-placeholder",!ie),P&&ie&&F.ap_region&&(delete F.ap_region,Ve("ap_region"))}),xe?.addEventListener("input",()=>{B=xe.value,(F.ap_name||le)&&(delete F.ap_name,le="",Ve("ap_name"),Re())}),Ge?.addEventListener("input",()=>{_e=Ge.value,F.ap_dept&&(delete F.ap_dept,Ve("ap_dept"))}),Je?.addEventListener("input",()=>{Ye=Je.value,(F.ap_email||le)&&(delete F.ap_email,le="",Ve("ap_email"),Re())}),ct?.addEventListener("input",()=>{if(S=ct.value,A+=1,de||ye>0){de="",I();const Xe=$.querySelector("#au-ap_phone-hint");Xe&&(Xe.textContent="");const bt=$.querySelector('[data-role="ap-novcode-wrap"]');bt&&(bt.hidden=!0),mt.close();const $t=$.querySelector('[data-act="ap-send-code"]');$t&&($t.disabled=!1,$t.textContent="获取验证码")}(F.ap_phone||le)&&(delete F.ap_phone,le="",Ve("ap_phone"),Re())}),ft?.addEventListener("input",()=>{Q=ft.value.replace(/\D/g,"").slice(0,6),ft.value=Q,(F.ap_sms||le)&&(delete F.ap_sms,le="",Ve("ap_sms"),Re())}),Oe?.addEventListener("input",()=>{oe=Oe.value;const Xe=Oa(oe);qe&&(Xe>=Tn*.8?(qe.textContent=`${Xe} / ${Tn}`,qe.hidden=!1):qe.hidden=!0),F.ap_overview&&Xe<=Tn&&(delete F.ap_overview,Ve("ap_overview"))}),He?.addEventListener("change",()=>{ge=He.checked,ge&&F.ap_consent&&(delete F.ap_consent,Ve("ap_consent"))}),$.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Xe=>{const bt=on(S);if(bt){F.ap_phone=bt,Ve("ap_phone"),ct?.focus({preventScroll:!0});return}if(!ge){c=()=>{ge=!0,He&&(He.checked=!0),delete F.ap_consent,Ve("ap_consent"),Wt()},St("consent_ask",Xe.currentTarget);return}Wt()}),$.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Xe=>{if(Xe.preventDefault(),Fe)return;F={},le="",D.trim()?Oa(D.trim())>Cr&&(F.ap_org=`机构名称不超过 ${Cr} 个字`):F.ap_org="请输入机构名称",(!P||!ie)&&(F.ap_region="请选择所在地区"),B.trim()?Oa(B.trim())>lo&&(F.ap_name=`姓名不超过 ${lo} 个字`):F.ap_name="请输入姓名",Oa(_e.trim())>qs&&(F.ap_dept=`部门 / 职务不超过 ${qs} 个字`),mo(Ye)||(F.ap_email="请输入有效的电子邮箱");const bt=on(S);bt&&(F.ap_phone=bt),/^\d{6}$/.test(Q.trim())||(F.ap_sms="请输入 6 位短信验证码"),Oa(oe)>Tn&&(F.ap_overview=`项目概况不超过 ${Tn} 个字`),ge||(F.ap_consent=zi);for(const $t of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ve($t);if(Re(),Object.keys(F).length>0){const $t=Object.keys(F)[0],Pt=$t==="ap_region"?P?"au-ap_city":"au-ap_prov":`au-${$t}`;$.querySelector(`#${Pt}`)?.focus({preventScroll:!0});return}Fe=!0,gt("正在提交…","提交开通申请");try{if(r=await t.submitOrgApplication({organizationName:D.trim(),province:P,city:ie,contactName:B.trim(),departmentTitle:_e.trim()||void 0,email:Tt(Ye),phone:Tt(S),smsCode:Q.trim(),projectOverview:oe.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,$e()}catch($t){if(n)return;Fe=!1,le=$t instanceof Error?$t.message:"暂时无法提交开通申请，请稍后再试。",gt("正在提交…","提交开通申请"),Re()}})}function Ta(){mt.close();const $=e.querySelector('[data-role="reg-body-host"]');if(!$)return;$.setAttribute("aria-labelledby","au-tab-"+s);const M=s==="join"?"register-join":"org-application",K=t.authCapabilities.has(M)?"":`<div class="au-notice-soft au-form-notice" role="status">${uo}<span>${Ts[M]}</span></div>`;s==="join"?($.innerHTML=K+Vt(),Za($)):($.innerHTML=K+xa(),Pa($))}function Ft($,M=!1){s===$||Fe||(s=$,F={},le="",m="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(K=>{const he=K.dataset.tab===$;K.setAttribute("aria-selected",String(he)),K.tabIndex=he?0:-1,he&&M&&K.focus({preventScroll:!0})}),ho(e),Ta(),e.querySelector(".au-left")?.scrollTo({top:0}))}function aa(){if(r)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(r.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(r.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${Wo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(r.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(r.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const $=p;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o($.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o($.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o($.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Wo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o($.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o($.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${le?"":"hidden"}>
          ${nn}
          <span data-role="ferr-text">${o(le)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${b?"disabled":""}>${b?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function ya($){T(),L=$,N=window.setInterval(()=>{L-=1,L<=0&&T();const M=e.querySelector('[data-act="iv-send-sec"]');M&&(M.disabled=L>0,M.textContent=L>0?`${L} 秒后重发`:re?"重新获取":"获取验证码")},1e3)}function it($){return $.requiredSecondaryChannel!==void 0?$.requiredSecondaryChannel:ed($.kind,$.role,$.targetChannel)}function st($){return Tt($).toLowerCase().replace(/[\s\-()]/g,"")}function ot($,M){if(!$)return!1;const K=st(M.targetValue);if(!K)return!1;const he=M.targetChannel==="email"?$.email:$.phone;return!!he&&st(he)===K}async function Ba($){const M=$==="phone"?on(z):mo(z)?"":"请输入有效的电子邮箱";if(M){F.iv_sec=M,Ve("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete F.iv_sec,Ve("iv_sec");const K=Tt(z),he=++te,xe=e.querySelector('[data-act="iv-send-sec"]');xe&&(xe.disabled=!0,xe.textContent="发送中…");try{const Ge=await t.sendVerificationCode({target:K,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||he!==te||Tt(z)!==K)return;re=Ge.maskedTarget||vn(K);const Je=e.querySelector("#au-iv_sec-hint");Je&&(Je.textContent=`验证码已发送至 ${re}`);const ct=e.querySelector('[data-role="iv-novcode-wrap"]');ct&&(ct.hidden=!1),ya(Ge.cooldownSeconds||60),xe&&(xe.disabled=!0,xe.textContent=`${L} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Ge){if(n||he!==te||Tt(z)!==K)return;xe&&(xe.disabled=!1,xe.textContent=re?"重新获取":"获取验证码"),le=Ge instanceof Error?Ge.message:"暂时无法发送验证码，请稍后再试。",Re()}}function qa(){if(v)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(k&&k.status==="accepted"){const qe=k.kind==="owner",He=qe?"机构已完成开通":"邀请已被接受",Xe=f?`该${qe?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(k.organizationName)}</b>。`:`该${qe?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(k.organizationName)}</b>。`;return{title:`${He} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${He}</h1>
          <p class="au-lead">${Xe}</p>
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"进入工作区":"前往登录"}</span></button>
        `}}if(g||!k||k.status!=="pending"){const qe=k?.kind==="owner",He=k?.organizationName?o(k.organizationName):"",Xe=k?.inviterName?o(k.inviterName):"机构管理员";let bt="邀请链接已失效",$t="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return g==="unavailable"?(bt="暂时无法核验邀请",$t=o(Ts.invitation)):g==="temporary"?(bt="暂时无法核验链接",$t="暂时无法读取邀请信息，请稍后重试。"):k?.status==="expired"?(bt=qe?"开通链接已过期":"邀请链接已过期",$t=qe?`开通${He?`<b>${He}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${He?`<b>${He}</b>的`:""}邀请链接已过期，请联系${Xe}重新发送。`):k?.status==="revoked"&&(bt=qe?"开通链接已撤销":"邀请已撤销",$t=qe?`开通${He?`<b>${He}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${He?`<b>${He}</b>的`:""}邀请已被撤销，如需加入请联系${Xe}重新发送。`),{title:`${bt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${bt}</h1>
          <p class="au-lead">${$t}</p>
          ${g==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"返回工作区":"返回登录"}</span></button>
        `}}const $=k,M=$.kind==="owner",K=M?"开通机构":"加入机构",he=$.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",xe=$.targetChannel==="phone"?Ql($.targetValue):$.targetValue;if(f){if(ot(f,$)){const bt=M?`<b>${o($.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`:`${o($.inviterName||"机构管理员")}邀请你以${o($.roleLabel||"成员")}身份加入<b>${o($.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`;return{title:`${K} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${K}</h1>
            <p class="au-lead">${bt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o($.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o($.roleLabel||(M?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(f.displayName)} ｜ ${o(xe)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${le?"":"hidden"}>
              ${nn}
              <span data-role="ferr-text">${o(le)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Fe?"disabled":""}>
              ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${M?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const qe=vn($.targetValue),He=f.email||(f.phone?Ql(f.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${M?`该开通链接面向 <b>${o(qe)}</b> 开通${o($.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(qe)}</b> 加入${o($.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(f.displayName)}${He?` ｜ ${o(He)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(qe)}</span></div>
          </div>
          <div class="au-ferr" id="au-reg-ferr" role="alert" ${le?"":"hidden"}>
            ${nn}<span data-role="ferr-text">${o(le)}</span>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account" ${Fe?"disabled":""}><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if($.accountExists){const qe=M?`<b>${o($.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`:`${o($.inviterName||"机构管理员")}邀请你以${o($.roleLabel||"成员")}身份加入<b>${o($.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`;return{title:`${K} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${K}</h1>
          <p class="au-lead">${qe}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o($.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o($.roleLabel||(M?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(xe)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${M?"登录并开通":"登录并加入"}</span></button>
        `}}const Ge=M?`<b>${o($.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`:`${o($.inviterName||"机构管理员")}邀请你以${o($.roleLabel||"成员")}身份加入<b>${o($.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`,Je=M?"完成开通":"注册并加入",ct=it($),ft=M?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Yl}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${$.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(xe)}</span>
            </div>
            ${$.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${$.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${o($.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${he}</span>
            <span class="au-lab-status">${Yl}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(xe)}</span>
          </div>
        </div>`,Oe=ct?(()=>{const qe=ct==="phone",He=qe?"手机号码":"电子邮箱",Xe=qe?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",bt=qe?"短信验证码":"邮件验证码",$t=qe?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${F.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${He}</label>
                  ${po("au-iv-sec-info",`${He}说明`,[Xe])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${qe?"tel":"email"}" inputmode="${qe?"tel":"email"}" autocomplete="${qe?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(z)}" aria-invalid="${F.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${L>0?"disabled":""}>
                  ${L>0?`${L} 秒后重发`:re?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(F.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${re?`验证码已发送至 ${o(re)}`:""}</p>
            </div>

            <div class="au-field ${F.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${bt}</label>
                <span data-role="iv-novcode-wrap" ${re?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${$t}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ae)}" aria-invalid="${F.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(F.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${K} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${K}</h1>
        <p class="au-lead">${Ge}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Fe?"disabled":""}>
            ${ft}

            <div class="au-field ${F.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(U)}" aria-invalid="${F.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(F.iv_name??"")}</p>
            </div>

            ${Oe}

            <div class="au-field ${F.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${po("au-iv-pwd-info","设置密码说明",el)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${be?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(H)}" aria-invalid="${F.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${be?"隐藏密码":"显示密码"}">
                  ${be?yn:hn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(F.iv_pwd??"")}</p>
            </div>

            ${wt("au-iv_consent","iv_consent",ne,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${le?"":"hidden"}>
              ${nn}
              <span data-role="ferr-text">${o(le)}</span>
            </div>

            <button type="submit" class="au-primary" ${Fe?"disabled":""}>
              ${Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${M?"正在开通…":"正在提交…"}</span>`:`<span>${Je}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Ga(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{pe(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",Oe=>{if(Fe||n)return;Fe=!0,Oe.currentTarget.disabled=!0;const qe=e.querySelector('[data-act="iv-switch-account"]');qe&&(qe.disabled=!0),Z(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!k)return;const Oe=`#invite?token=${encodeURIComponent(k.token)}`,qe=k.kind==="owner"?`登录后即可开通${k.organizationName}`:`登录后即可加入${k.organizationName}`;Z(),a.onGoLoginForInvite?a.onGoLoginForInvite(k.targetValue,qe,Oe):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",async Oe=>{if(Fe||n||!k)return;const qe=`#invite?token=${encodeURIComponent(k.token)}`,Xe=`请使用 ${vn(k.targetValue)} 登录以${k.kind==="owner"?"开通机构":"接受邀请"}`;if(!a.onSwitchAccountForInvite){Z(),a.onBackToLogin();return}const bt=Oe.currentTarget,$t=e.querySelector('[data-act="iv-back-ws"]');Fe=bt.disabled=!0,$t&&($t.disabled=!0),le="",Re();try{await a.onSwitchAccountForInvite(qe,Xe)}catch{n||(le="未能确认当前账户已退出，请重试。",Re())}finally{Fe=!1,n||(bt.disabled=!1,$t&&($t.disabled=!1),bt.focus({preventScroll:!0}))}}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Fe||!k)){Fe=!0,le="",$e();try{const Oe=await t.acceptInvitation({token:k.token});if(n)return;Z(),a.onAuthenticated(Oe)}catch(Oe){if(n)return;Fe=!1,le=Oe instanceof Error?Oe.message:"暂时无法确认加入，请稍后再试。",$e()}}});const $=e.querySelector('form[data-reg-form="invite"]');if(!$||!k)return;const M=e.querySelector("#au-iv_name"),K=e.querySelector("#au-iv_sec"),he=e.querySelector("#au-iv_seccode"),xe=e.querySelector("#au-iv_pwd"),Ge=e.querySelector("#au-iv_consent"),Je=k.kind==="owner",ct=Je?"完成开通":"注册并加入",ft=it(k);M?.addEventListener("input",()=>{U=M.value,(F.iv_name||le)&&(delete F.iv_name,le="",Ve("iv_name"),Re())}),K?.addEventListener("input",()=>{if(z=K.value,te+=1,re||L>0){re="",T();const Oe=e.querySelector("#au-iv_sec-hint");Oe&&(Oe.textContent="");const qe=e.querySelector('[data-role="iv-novcode-wrap"]');qe&&(qe.hidden=!0),mt.close();const He=e.querySelector('[data-act="iv-send-sec"]');He&&(He.disabled=!1,He.textContent="获取验证码")}(F.iv_sec||le)&&(delete F.iv_sec,le="",Ve("iv_sec"),Re())}),he?.addEventListener("input",()=>{ae=he.value.replace(/\D/g,"").slice(0,6),he.value=ae,(F.iv_seccode||le)&&(delete F.iv_seccode,le="",Ve("iv_seccode"),Re())}),xe?.addEventListener("input",()=>{H=xe.value,(F.iv_pwd||le)&&(delete F.iv_pwd,le="",Ve("iv_pwd"),Re())}),Ge?.addEventListener("change",()=>{ne=Ge.checked,ne&&F.iv_consent&&(delete F.iv_consent,Ve("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",Oe=>{if(!ft)return;const qe=ft==="phone"?on(z):mo(z)?"":"请输入有效的电子邮箱";if(qe){F.iv_sec=qe,Ve("iv_sec"),K?.focus({preventScroll:!0});return}if(!ne){c=()=>{ne=!0,Ge&&(Ge.checked=!0),delete F.iv_consent,Ve("iv_consent"),Ba(ft)},St("consent_ask",Oe.currentTarget);return}Ba(ft)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",Oe=>{be=!be;const qe=Oe.currentTarget;if(xe){const He=xe.selectionStart,Xe=xe.selectionEnd;xe.type=be?"text":"password",xe.focus({preventScroll:!0}),He!==null&&Xe!==null&&xe.setSelectionRange(He,Xe)}qe.setAttribute("aria-label",be?"隐藏密码":"显示密码"),qe.innerHTML=be?yn:hn}),$.addEventListener("submit",async Oe=>{if(Oe.preventDefault(),Fe||!k)return;if(F={},le="",U.trim()?Oa(U.trim())>lo&&(F.iv_name=`姓名不超过 ${lo} 个字`):F.iv_name="请输入姓名",ft){const Xe=ft==="phone"?on(z):mo(z)?"":"请输入有效的电子邮箱";Xe&&(F.iv_sec=Xe),/^\d{6}$/.test(ae.trim())||(F.iv_seccode=ft==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const qe=tl(H);qe&&(F.iv_pwd=qe),ne||(F.iv_consent=zi);const He=ft?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Xe of He)Ve(Xe);if(Re(),Object.keys(F).length>0){const Xe=Object.keys(F)[0];e.querySelector(`#au-${Xe}`)?.focus({preventScroll:!0});return}Fe=!0,gt(Je?"正在开通…":"正在提交…",ct);try{const Xe=await t.acceptInvitation({token:k.token,displayName:U.trim(),password:H,consentAcceptedAt:new Date().toISOString(),...ft?{secondaryContact:Tt(z),secondaryVerificationCode:ae.trim()}:{}});if(n)return;Z(),a.onAuthenticated(Xe)}catch(Xe){if(n)return;Fe=!1,le=Xe instanceof Error?Xe.message:"暂时无法完成激活，请稍后再试。",gt(Je?"正在开通…":"正在提交…",ct),Re()}})}function ce($){$.querySelectorAll('[data-act="back-login"]').forEach(M=>{M.addEventListener("click",()=>{Z(),a.onBackToLogin()})})}function Se($){return`<div class="au-logo">${pc}</div>${$}`}function $e(){j?.(),j=null,mt.close();let $="";if(p||r){const M=aa();document.title=M.title,$=M.bodyHtml}else if(C){const M=qa();document.title=M.title,$=M.bodyHtml}else document.title="注册 ｜ PACOM Station",$=`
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
            <main class="au-group">${Se($)}</main>
          </div>
          ${gc()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,ce(e),e.querySelectorAll('[data-act="open-contact"]').forEach(M=>{M.addEventListener("click",K=>{St("contact",K.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",M=>{!p||!t.withdrawJoinApplication||b||St("withdraw_confirm",M.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(M=>{M.addEventListener("click",()=>{const K=M.dataset.copyVal??"";K&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(K).catch(()=>{}),M.classList.add("is-copied"),M.setAttribute("aria-label","已复制申请单号"),M.innerHTML=uc,ve!==null&&window.clearTimeout(ve),ve=window.setTimeout(()=>{ve=null,M.classList.remove("is-copied"),M.setAttribute("aria-label","复制申请单号"),M.innerHTML=Wo},1800))})}),!p&&!r&&!C?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(M=>{M.addEventListener("click",()=>{const K=M.dataset.tab;K&&Ft(K,!1)}),M.addEventListener("keydown",K=>{const he=an.indexOf(s);K.key==="ArrowRight"?(K.preventDefault(),Ft(an[(he+1)%an.length],!0)):K.key==="ArrowLeft"?(K.preventDefault(),Ft(an[(he-1+an.length)%an.length],!0)):K.key==="Home"?(K.preventDefault(),Ft(an[0],!0)):K.key==="End"&&(K.preventDefault(),Ft(an[an.length-1],!0))})}),Ta(),ho(e)):C&&!v&&Ga(),j=hc(e)}function Ie(){const $=e.querySelector("main.au-group");if(!$)return;const M=qa();document.title=M.title,$.innerHTML=Se(M.bodyHtml),ce($),v||Ga()}async function pe($=!1){if(!(n||v)){v=!0,k=null,g=null,$?Ie():$e();try{const M=await t.getInvitationPreview(x);if(n)return;Du(M,x)?(k=M,U=M.prefillName??""):g="temporary"}catch(M){if(n)return;if(!t.authCapabilities.has("invitation"))g="unavailable";else{const K=M&&typeof M=="object"&&"status"in M?M.status:void 0,he=M&&typeof M=="object"&&"code"in M?M.code:void 0;g=K===410||K===404&&he==="NOT_FOUND"?"invalid":"temporary"}}if(v=!1,Ie(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!f&&k?.status==="pending"&&!k.accountExists){const M=it(k),K=U.trim()?M?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(K)?.focus({preventScroll:!0})}else if($){const M=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");M?.tagName==="H1"&&(M.tabIndex=-1),M?.focus({preventScroll:!0})}}}}C&&x&&!p&&!r?pe():($e(),!C&&!p&&!r&&G.replace(/\D/g,"").length===9&&(Ct(G),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Wu(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Vu(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Ts as A,od as F,td as P,sd as a,Ha as b,Ru as c,Ou as d,Hu as e,Fa as f,Nu as g,pa as h,Wu as i,zu as j,Tl as k,je as l,Uu as m,Tu as n,nd as o,Vu as p,Ar as r,Sa as s,Bu as u,ta as w};
