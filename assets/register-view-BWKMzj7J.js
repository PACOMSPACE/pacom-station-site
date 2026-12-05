import{P as hr,m as jl,R as Ao,n as Nn,k as bo,l as Cc,a as Vi,r as qc,v as Ac,o as Mc,p as Fc,q as _c,s as Dc,B as ea,t as Pc,M as To,z as Tc,h as Li,c as Rc,g as Bc}from"./contracts-q6v24Htv.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();function un(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function yr(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function La(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function _a(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function Zi(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(_a(a,e,t).map(h=>h.id)),d=n.filter(h=>h.floorId===e&&(!l||i.has(h.deviceId))),m=new Set(d.map(h=>h.id));return{alarms:d,orders:s.filter(h=>h.floorId===e&&(!l||(h.deviceId?i.has(h.deviceId):!!(h.alarmId&&m.has(h.alarmId)))))}}function zc(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function Oa(e,t){const a=e.projects.filter(h=>t.allowedProjectIds.includes(h.id)),n=new Set(a.map(h=>h.id)),s=e.buildings.filter(h=>n.has(h.projectId)&&t.allowedBuildingIds.includes(h.id)),l=new Set(s.map(h=>h.id)),i=e.floors.filter(h=>l.has(h.buildingId)&&t.allowedFloorIds.includes(h.id)),d=new Set(i.map(h=>h.id)),m=e.zones.filter(h=>d.has(h.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(h.id)));return{projects:a,buildings:s,floors:i,zones:m,...e.projectSpaces?{projectSpaces:zc(e,t)}:{}}}const qs={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Oc="密码登录尚未接通。",Nc=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Hc(e){const t=Nc.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Uc=new Set(hr.filter(e=>e!=="password-username"));function bu(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Uc;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(hr.filter(n=>a.has(n)))}let Ci;function hu(e){Ci=e}const sa={get persistent(){return Ci?.persistent??globalThis.localStorage},get tab(){return Ci?.tab??globalThis.sessionStorage}};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ui(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const Ro=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Ho(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function qi(e,t){const a=Ro(e.names.at(-1));if(a===t)return!0;const n=Ho(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Ho(a))}function Wc(e,t){const a=e.names.slice(0,-1).map(Ro);function n(l){let i=t;for(const d of l){if(!i.startsWith(d))return!1;i=i.slice(d.length).replace(/^\//,"")}return qi(e,i)}function s(l){let i=t;for(const d of[...l].reverse()){if(!i.endsWith(d))return!1;i=i.slice(0,-d.length).replace(/\/$/,"")}return qi(e,i)}return a.some((l,i)=>{const d=a.slice(i);return n(d)||s(d)})}function Vc(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Ho(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function Zc(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(h=>qi(h,n));if(s.length)return s;const l=e.filter(h=>Wc(h,n));if(l.length)return l;const i=a.join(""),d=h=>Ro(h.names.at(-1)),m=e.some(h=>h.level==="floor")?Vc(a):[];return e.filter(h=>{const r=d(h),c=h.names.slice(0,-1).map(Ro),v=c.join("");function S(w){const y=w.indexOf(c[0]??""),u=c[1];return y>=0&&u?w.every((k,D)=>D===y||(/^\d+$/.test(k)?u===k:u.includes(k))):w.every(k=>/^\d+$/.test(k)?c.includes(k):v.includes(k))}if(a.includes(r)&&S(a.filter(w=>w!==r)))return!0;if(m.length){if(h.level==="floor")return m.some(w=>(h.floorNumber===w.number||Ho(r)===w.number)&&S(w.parents));if(Ho(i)!==void 0)return!1}const f=Ro(h.place??"");return r.includes(i)||f&&f.includes(i)?!0:a.length>1&&a.some(w=>r.includes(w)||f.includes(w))&&a.every(w=>r.includes(w)||v.includes(w)||f.includes(w))})}const Gc={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Kc(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Ie(e,t=16,a=""){const n=Kc(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Gc[e]}</svg>`}const Bs="pacom.web.spaceScope.v1";function Yc(){try{if(sa.tab){const e=sa.tab.getItem(Bs);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let As;function sn(){return As??=Yc()}function wa(e){As=e;try{sa.tab&&sa.tab.setItem(Bs,JSON.stringify(e))}catch{}return As}function Xc(){try{return!!sa.tab.getItem(Bs)}catch{return!1}}function El(){As={level:"all-projects"};try{sa.tab&&sa.tab.removeItem(Bs)}catch{}}function Gi(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ra(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Jc(e){const t=Oa(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(y=>({key:"project:"+y.id,names:[y.name],level:"project",place:[y.province,y.city,y.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(y=>[y.id,y.name])),l=new Map(t.buildings.map(y=>[y.id,{key:["building",y.projectId,y.id].join(":"),names:[s.get(y.projectId),y.name],parent:"project:"+y.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),d=a==="floor"?[...t.floors].sort((y,u)=>+(u.kind==="roof")-+(y.kind==="roof")||Number(ui(u))-Number(ui(y))).map(y=>{const u=l.get(y.buildingId);return{key:"floor:"+u.key.slice(9)+":"+y.id,names:[...u.names,y.name],parent:u.key,level:"floor",floorNumber:ui(y),alarm:i.has(y.id)}}):[],m={key:"all",level:"all",names:["全部项目"]},h=[],r=new Map;if(e.includeProjectSpaces&&a!=="project")for(const y of t.projectSpaces??[]){const u="space:"+y.id,k=[s.get(y.projectId),y.name];h.push({key:u,names:k,parent:"project:"+y.projectId,level:"building"}),r.set(u,{projectId:y.projectId,id:y.id});for(const D of y.kind==="shared-underground"?y.floors:[]){const E="space-floor:"+D.id;h.push({key:E,names:[...k,D.name],parent:u,level:"floor",floorNumber:String(D.level)}),r.set(E,{projectId:y.projectId,id:y.id,floorId:D.id})}}const c=[m,...n,...a==="project"?[]:l.values(),...d,...h],v=new Map(c.map(y=>[y.key,y])),S=new Map;for(const y of c){if(!y.parent)continue;const u=S.get(y.parent);u?u.push(y):S.set(y.parent,[y])}const f=e.scope??sn();let w=ra(f);return a==="project"&&f.level!=="all-projects"&&(w="project:"+f.projectId),a==="building"&&f.level==="floor"&&(w=["building",f.projectId,f.buildingId].join(":")),{choices:c,byKey:v,children:S,spaceTargets:r,roots:[m,...n],selected:v.get(w)??m,granularity:a,projectCount:n.length}}function mi({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function $r(e,t){const a=c=>c.names.at(-1);function n(c,v=""){const S=c.key===e.selected.key,f=e.children.has(c.key),w=c.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",y=f?`<span class="pacom-space-chevron" aria-hidden="true">${Ie("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${S?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(c.key)}" aria-current="${S}" tabindex="-1"${f?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(c))}${w}</span>${v?"<small>"+o(v)+"</small>":""}</span>${y}
    </button></div>`}function s(c,v,S){const f=S?o(a(S)):"项目",w=c==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回楼宇列表">${Ie("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${c}" data-pane-path="${o(S?.key??"root")}" ${t.column===c?"data-shown":""}>
      <div class="pacom-space-pop-label">${w}<span role="heading" aria-level="2">${f}</span></div>${v.map(y=>n(y)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let d,m=!0;if(t.query.trim()){const c=Zc(e.choices,t.query),v={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},S=c[0]?.level,f=c.length&&c.every(u=>e.spaceTargets.has(u.key)&&u.level==="building")?"项目直属空间":S&&c.every(u=>u.level===S)?v[S]:"搜索结果",w=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";d=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${c.length?f+" "+c.length:w}</div>
      ${c.map(u=>n(u,u.names.slice(0,-1).join(" / ")||(u.place&&!a(u).includes(t.query.trim())?u.place:""))).join("")}</div>`;const y=e.byKey.get(t.searchRoot??"");if(!y)return d;m=y.level==="project"}else d=s("project",e.roots);if(!l||!e.children.has(l.key))return d;const h=m?s("building",e.children.get(l.key),l):"",r=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return d+h+r}function Qc(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((d,m)=>m<n.length-1?`<span class="pacom-path-muted">${o(d)}</span>`:o(d)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${Ie("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Ie("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Ie("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${$r(t,a)}</div></div>`:""}
    </div>`}function $o(){let e,t,a=!1,n=!1,s=!1,l=!1,i,d,m=null,h="",r;const c=new Map;let v,S=!1,f;function w(y){y?.querySelectorAll("[data-pane-path]").forEach(u=>{u.getClientRects().length&&c.set(u.dataset.panePath,u.scrollTop)})}return{deferWhileComposing(y){return!S||!d?.isConnected?!1:(f=y,!0)},render(y){v?.abort(),i=void 0,S=!1,f=void 0;const u=typeof document>"u"?null:document.activeElement,k=a&&y.isOpen?d:void 0;m&&u===m&&!y.isOpen&&(n=!0),k?w(k):c.clear();const D=k?.querySelector("[data-search-results]")?.scrollTop??0;if(c.set("results",D),h="",u&&k?.contains(u)){const E=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(Y=>u.hasAttribute(Y));h=E?"["+E+'="'+CSS.escape(u.getAttribute(E)??"")+'"]':"[data-global-space-search]"}return d=void 0,r=a&&y.isOpen&&typeof HTMLInputElement<"u"&&u instanceof HTMLInputElement&&u.hasAttribute("data-global-space-search")?[u.selectionStart??0,u.selectionEnd??0]:void 0,e=Jc(y),!a||!y.isOpen?t=mi(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...mi(e),query:t.query}),a=y.isOpen,Qc(y,e,t)},bind(y,u){const k=y.querySelector("button.pacom-path-trigger");m=k,n&&k&&(k.focus({preventScroll:!0}),n=!1),k?.addEventListener("pointerdown",C=>{l=C.pointerType==="mouse"}),k?.addEventListener("click",C=>{C.stopPropagation(),s=C.detail===0,u.onToggle()});function D(C){u.onPick(wa(Gi(C.key)))}const E=y.querySelector('[data-role="global-space-pop"]');if(y.querySelectorAll("[data-global-space-pick]").forEach(C=>{E?.contains(C)||C.addEventListener("click",P=>{P.stopPropagation();const ee=e.byKey.get(C.dataset.globalSpacePick);ee&&(i?.(!1),D(ee))})}),!a||!k)return;const Y=E?.querySelector("[data-global-space-search]"),b=E?.querySelector(".pacom-space-pop-cols");if(!E||!Y||!b)return;d=E,E.toggleAttribute("data-keyboard-focus",s),v=new AbortController;const{signal:se}=v;function H(){S=!1;const C=f;f=void 0,C&&queueMicrotask(()=>{y.isConnected&&C()})}function x(C=!1){se.aborted||(v?.abort(),i=void 0,a=!1,d=void 0,u.onDismiss(),H(),E.remove(),k.setAttribute("aria-expanded","false"),C&&k.focus({preventScroll:!0}))}i=x,E.addEventListener("pointerdown",()=>{s=!1,E.removeAttribute("data-keyboard-focus")});const ie=E.querySelector("[data-clear-space-search]"),ye=e.children.size?e.granularity==="floor"&&e.choices.some(C=>C.level==="floor")?3:2:1,Ee=window.matchMedia("(any-hover: hover)");function pe(){const C=k.getBoundingClientRect(),P=window.visualViewport,ee=P?.width??innerWidth,me=P?.height??innerHeight,Fe=P?.offsetLeft??0,Xe=P?.offsetTop??0;if(C.bottom<=Xe||C.top>=Xe+me||C.right<=Fe||C.left>=Fe+ee){x();return}const _=Math.max(0,ee-16),J=b.children.length,Q=_<520,fe=Math.min(_,!Q&&ye>1?520:400),ae=Math.max(Fe+8,Math.min(C.left,Fe+ee-8-fe)),be=Math.min(Fe+ee-8-ae,400+(ye-1)*240),O=ye>1?Math.min(240,Math.max(140,(be-400)/(ye-1))):0,A=Math.min(400,be-O*(ye-1)),ue=Q?fe:A+O*(J-1),T=Xe+me-C.bottom-14,te=C.top-Xe-14,De=T<220&&te>T;E.toggleAttribute("data-narrow",Q),E.toggleAttribute("data-stacked",Q&&(Ee.matches||l)),E.toggleAttribute("data-up",De),b.dataset.columns=String(J),b.style.setProperty("--pacom-picker-first",A+"px"),b.style.setProperty("--pacom-picker-child",O+"px"),b.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((De?te:T)-Y.parentElement.offsetHeight)/ye))+"px"),E.style.width=ue+"px",E.style.maxHeight=Math.max(0,De?te:T)+"px";const ct=(!P||P.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");E.style.left=ct?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${fe+8}px))`:ae+"px",E.style.top=(De?C.top-6-E.offsetHeight:C.bottom+6)+"px";const Je=new Set(Array.from(b.children).filter(nt=>nt.getClientRects().length).map(nt=>nt.dataset.panePath));b.querySelectorAll("[aria-expanded]").forEach(nt=>{nt.setAttribute("aria-expanded",String(Je.has(nt.dataset.globalSpacePick)))})}function Ce(C=b){return[...C.querySelectorAll(".pacom-space-pop-item")].filter(P=>P.getClientRects().length)}function Pe(C,P=!1,ee=!0){if(!C||(b.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(_=>{_.tabIndex=-1}),C.tabIndex=0,P&&C.focus({preventScroll:!0}),!ee))return;const me=C.closest(".pacom-space-pop-col"),Fe=C.getBoundingClientRect(),Xe=me.getBoundingClientRect();Fe.top<Xe.top?me.scrollTop+=Fe.top-Xe.top:Fe.bottom>Xe.bottom&&(me.scrollTop+=Fe.bottom-Xe.bottom)}function Le(){for(const C of b.querySelectorAll(".pacom-space-pop-col")){const P=c.get(C.dataset.panePath??"results");P!==void 0&&(C.scrollTop=P)}}function Te(C=!1,P){w(E);const ee=document.activeElement,me=ee?.closest("[data-global-space-pick]"),Fe=b.contains(ee),Xe=document.createElement("template");Xe.innerHTML=$r(e,t);const _=Array.from(Xe.content.children);for(const[ae,be]of _.entries()){const O=b.children[ae];O?O.dataset.panePath!==be.dataset.panePath||O.dataset.query!==be.dataset.query?O.replaceWith(be):O.toggleAttribute("data-shown",be.hasAttribute("data-shown")):b.append(be)}for(;b.children.length>_.length;)b.lastElementChild.remove();for(const ae of b.querySelectorAll("[data-global-space-pick]")){const be=ae.dataset.globalSpacePick===e.selected.key;ae.setAttribute("aria-current",String(be)),ae.closest(".pacom-space-choice").classList.toggle("is-active",be)}ie.hidden=!t.query,pe(),Le();const J=Ce(),Q=P&&J.find(ae=>ae.dataset.globalSpacePick===P)||C&&J.find(ae=>ae.closest("[data-shown]"))||J.find(ae=>ae===me)||J.find(ae=>ae.getAttribute("aria-current")==="true")||J[0],fe=C||Fe&&!b.contains(document.activeElement);Pe(Q,fe,fe)}function qe(C,P,ee){const me=e.children.has(C.key);if(!me&&ee!=="hover")return;const Fe=!!P.closest("[data-search-results]"),Xe=ee==="confirm"?void 0:Fe?me?C.key:void 0:t.searchRoot;let _=t.project,J=t.building,Q=t.column;if(C.level==="project"||C.level==="all")_=me?C.key:"",(ee!=="hover"||_!==t.project||Xe!==t.searchRoot)&&(J="",Q=me?"building":"project");else if(C.level==="building")_=C.parent,J=me?C.key:"",Q=me?"floor":"building";else if(Fe&&ee==="hover")_="",J="",Q="project";else return;ee==="hover"&&_===t.project&&J===t.building&&Q===t.column&&Xe===t.searchRoot||(ee==="confirm"&&(Y.value=t.query=""),Object.assign(t,{project:_,building:J,column:Q,searchRoot:Xe}),Te(ee!=="hover",ee==="confirm"?C.key:void 0))}function F(C){const P=e.byKey.get(C.dataset.globalSpacePick);if(!P)return;const ee=e.spaceTargets.get(P.key);if(ee){!ee.floorId&&e.children.has(P.key)?qe(P,C,"confirm"):(x(!0),u.onProjectSpace?.(ee.id,ee.floorId));return}if(e.children.has(P.key)){const me=e.selected.key!==P.key||ra(sn())!==P.key;e.selected=P,qe(P,C,"confirm"),me&&D(P)}else n=!0,x(!0),D(P)}function N(C){const P=C==="project"?t.project:t.building;P===t.searchRoot&&(t.searchRoot=void 0),t.column=C,t.building="",C==="project"&&(t.project=""),Te(!0,P)}let G,X;function de(){clearTimeout(X),G=void 0}E.addEventListener("pointermove",C=>{if(C.pointerType!=="mouse"||C.buttons||S)return;l||(l=!0,!Ee.matches&&E.hasAttribute("data-narrow")&&pe());const P=C.target.closest("[data-global-space-pick]")??void 0;P!==G&&(de(),P&&(G=P,X=setTimeout(()=>{const ee=e.byKey.get(P.dataset.globalSpacePick);!se.aborted&&P.isConnected&&P.matches(":hover")&&ee&&qe(ee,P,"hover")},120)))}),E.addEventListener("pointerleave",de),E.addEventListener("pointerdown",de),se.addEventListener("abort",de,{once:!0}),E.showPopover?.(),pe();const xe=Ce();if(Pe(xe.find(C=>C.getAttribute("aria-current")==="true")??xe[0]),Le(),h){const C=E.querySelector(h);C?.matches(".pacom-space-pop-item")&&C.getClientRects().length?Pe(C,!0):(C?.getClientRects().length?C:Y).focus({preventScroll:!0})}r&&Y.setSelectionRange(...r);function Ve(){!S&&t.query!==Y.value&&(de(),t={...mi(e),query:Y.value},Te())}Y.addEventListener("compositionstart",()=>{S=!0}),Y.addEventListener("compositionend",()=>{H(),Ve()}),Y.addEventListener("input",Ve),E.addEventListener("click",C=>{C.stopPropagation();const P=C.target.closest("button");if(!P)return;if(P.hasAttribute("data-close-space"))return x(!0);if(P.hasAttribute("data-clear-space-search")){Y.value="",Ve(),Y.focus();return}const ee=P.dataset.spaceBack;if(ee==="project"||ee==="building")return N(ee);P.hasAttribute("data-global-space-pick")&&F(P)}),E.addEventListener("keydown",C=>{if(de(),C.isComposing||S||C.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(C.key)&&(s=!0,E.setAttribute("data-keyboard-focus","")),C.key==="Escape"||C.key==="Tab"&&C.shiftKey&&C.target===Y){C.preventDefault(),C.stopPropagation(),x(!0);return}const P=C.target;if(P===Y){if(C.key==="Enter"&&t.query.trim()){const Q=Ce(b.querySelector("[data-search-results]")??b);Q.length===1&&(C.preventDefault(),F(Q[0]));return}if(C.key!=="ArrowDown"&&C.key!=="ArrowUp")return}const ee=P.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),me=P.closest(".pacom-space-pop-col");if(C.key==="ArrowRight"&&ee){const Q=e.byKey.get(ee.dataset.globalSpacePick);Q&&e.children.has(Q.key)&&(C.preventDefault(),qe(Q,ee,"right"));return}if(C.key==="ArrowLeft"&&me&&!me.hasAttribute("data-search-results")){const Q=me.dataset.spaceColumn==="floor"?"building":me.dataset.spaceColumn==="building"?"project":void 0;Q&&(C.preventDefault(),N(Q));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(C.key))return;const Fe=Ce(me??b);if(!Fe.length)return;C.preventDefault();const Xe=ee?Fe.indexOf(ee):-1,_=Fe.length-1,J=C.key==="Home"?0:C.key==="End"?_:C.key==="ArrowDown"?Math.min(_,Xe+1):Xe<0?_:Math.max(0,Xe-1);Pe(Fe[J],!0)});const ne=C=>{C.target instanceof Node&&!E.contains(C.target)&&!k.contains(C.target)&&x()};document.addEventListener("focusin",ne,{signal:se}),document.addEventListener("pointerdown",ne,{capture:!0,signal:se});const R=()=>{if(pe(),!se.aborted&&!Ce().some(C=>C.tabIndex===0)){const C=Ce();Pe(C.find(P=>P.getAttribute("aria-current")==="true")??C[0],!!b.contains(document.activeElement))}};window.addEventListener("resize",R,{signal:se}),document.addEventListener("transitionend",C=>{!E.contains(C.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(C.propertyName)&&R()},{capture:!0,signal:se}),window.visualViewport?.addEventListener("resize",R,{signal:se}),window.visualViewport?.addEventListener("scroll",pe,{signal:se}),document.addEventListener("scroll",C=>{E.contains(C.target)||pe()},{capture:!0,signal:se});const Ze=new IntersectionObserver(C=>{C.some(P=>!P.isIntersecting)&&x()});Ze.observe(k);const Me=new MutationObserver(()=>{E.isConnected||v?.abort()});Me.observe(y.ownerDocument.body,{childList:!0,subtree:!0}),se.addEventListener("abort",()=>{Me.disconnect(),Ze.disconnect()},{once:!0})}}}function ed(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,d)=>{const m=t.get(i);if(m&&m.expiresAt>Date.now())return m.promise;const h={promise:d(),expiresAt:1/0};return t.set(i,h),h.promise.then(()=>{h.expiresAt=Date.now()+a},()=>{t.get(i)===h&&t.delete(i)}),h.promise};return{adapter:new Proxy(e,{get(i,d,m){if(d==="subscribeFloorEvents")return(r,c,v,S)=>i.subscribeFloorEvents(r,f=>((f.type==="telemetry.updated"||f.type==="device.connectivity")&&t.delete(`getFloorDevices:${r}`),f.type==="alarm.changed"&&(t.delete(`listAlarms:${r}`),t.delete(`listWorkOrders:${r}`)),c(f)),()=>{t.delete(`getFloorDevices:${r}`),t.delete(`listAlarms:${r}`),t.delete(`listWorkOrders:${r}`),v?.()},S);if(d==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(d==="getFloorDevices")return r=>s(`getFloorDevices:${r}`,()=>i.getFloorDevices(r));if(d==="listAlarms")return r=>s(`listAlarms:${r}`,()=>i.listAlarms(r));if(d==="listWorkOrders")return r=>s(`listWorkOrders:${r}`,()=>i.listWorkOrders(r));const h=Reflect.get(i,d,m);if(typeof h=="function"){const r=String(d),c=r.startsWith("get")||r.startsWith("list")||r.startsWith("subscribe")||r.startsWith("preview");return(...v)=>{c||n();const S=h.apply(i,v);return!c&&S instanceof Promise?S.finally(n):S}}return h}}),clear:n}}const Uo=new WeakMap;function Ms(e,t){const a=document.activeElement,n=a&&Uo.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function wr(e){const t=Uo.get(e);Uo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function td(e){if(e){e.addEventListener("pointerdown",()=>{Uo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>wr(e),0)})}}function an(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,Uo.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,wr(e),s(l)}),e.addEventListener("input",s)}const Sr=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",ad=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Ll=365,nd=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function xr(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function Fs(e){return e.id||JSON.stringify(e.dataset)}function Ki(e){const t=new Map;for(const a of e.querySelectorAll(Sr)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:Fs(s.parentElement),bounds:xr(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?Fs(l):void 0,scrollLeft:a.scrollLeft})}return t}function ho(e,t=Ki(e)){for(const a of e.querySelectorAll(Sr)){const n=a.querySelector(nd);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(S=>Fs(S)===s.focused)?.focus({preventScroll:!0})),!s||s.button===Fs(n))continue;l.getAnimations?.().forEach(v=>v.cancel());const i=s.bounds,d=xr(l,a);if(!i.width||!d.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const m=i.x-d.x,h=i.y-d.y,r=d.width-i.width-m,c=d.height-i.height-h;l.animate(ad.map(([v,S])=>({offset:v/Ll,left:m*(1-S)+"px",right:r*(1-S)+"px",top:h*(1-S)+"px",bottom:c*(1-S)+"px"})),{duration:Ll,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),d=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:d})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Cl=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function ql(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function od(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(Cl))(s.scrollLeft||s.scrollTop)&&n.set(ql(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Cl)){const i=n.get(ql(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Fa={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Na(e,t,a){const n=Fa[t],s=JSON.stringify(a.scrollContext??[]),l=od(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Ki(e):new Map,d=document.activeElement,m=d?.closest('[role="tablist"]'),h=m&&e.contains(m)?{label:m.getAttribute("aria-label"),index:[...m.querySelectorAll(kr)].indexOf(d)}:void 0,r=d?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(d),c=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${c}">
            ${a.menu?a.body:`<div class="pacom-page-layout">${a.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${a.dock??""}
      </div>
    </div>
    ${a.dialogs??""}`;const v=e.querySelector(`#${t}-content`);v&&(v.dataset.scrollKey=s,l?.(v)),sd(e,h),ho(e,i);const S=e.querySelector(".pacom-unified-rail"),f=S?.querySelector('[aria-current="true"]');S?.addEventListener("focusin",w=>{w.target instanceof HTMLElement&&_s(S,w.target,!0)}),S&&f&&(r&&f.focus({preventScroll:!0}),_s(S,f,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function _s(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),d=a?parseFloat(getComputedStyle(e).paddingLeft):0,m=(h,r,c,v)=>h<c?h-c:Math.max(0,r-v);if(n){const h=l.left+e.clientLeft;e.scrollLeft+=m(i.left,i.right,h+d,h+e.clientWidth-d)}if(s){const h=l.top+e.clientTop;e.scrollTop+=m(i.top,i.bottom,h+d,h+e.clientHeight-d)}}const kr='button[role="tab"]:not(:disabled)';function sd(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(kr)],s=m=>n.forEach(h=>{h.tabIndex=h===m?0:-1}),l=n.find(m=>m.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),d=i&&n[t.index]||l;s(d),d&&(i&&d.focus({preventScroll:!0}),_s(a,d)),a.addEventListener("focusout",m=>{(!(m.relatedTarget instanceof Node)||!a.contains(m.relatedTarget))&&s(n.find(h=>h.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",m=>{const h=n.indexOf(m.target);if(h<0||m.altKey||m.ctrlKey||m.metaKey)return;let r;switch(m.key){case"ArrowLeft":r=(h+n.length-1)%n.length;break;case"ArrowRight":r=(h+1)%n.length;break;case"Home":r=0;break;case"End":r=n.length-1;break;default:return}m.preventDefault(),s(n[r]);const c=n[r];c&&(c.focus({preventScroll:!0}),_s(a,c))})}}const fi=["org_admin","project_admin","operator","space_user"],id=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function vt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function gi(e){return e?e.slice(0,16).replace("T"," "):"—"}function fs(e){return e==="deployment"?"系统部署":"运行设置"}async function ld(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,d=a.scope.canViewAuditLogs,m=i||a.role==="operator",h=a.scope.deploymentAccess==="project-directory",r=!h&&a.role!=="space_user";let c="profile";const v=t.mode==="live";let S=[],f=[],w=[],y={state:"loaded"},u={state:"loaded"},k={state:"loaded"};function D(Me,C){const{status:P,detail:ee}=La(Me);return P==="forbidden"?{state:"forbidden",message:`无权查看${C}（403）`}:{state:"error",message:`${C}加载失败：${ee}`}}let E="",Y="all",b="all",se="all",H=!1,x=!1,ie="",ye=a.displayName,Ee=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",pe=v?"":"138-0013-8072",Ce="",Pe="";const Le={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Te(Me){const[C,P,ee,me]=await Promise.allSettled([Me?t.getSession():Promise.resolve(null),r?t.listOrgMembers():Promise.resolve([]),m?t.listOverrides():Promise.resolve([]),d?t.listAuditLogs():Promise.resolve([])]);P.status==="fulfilled"?(S=P.value,y={state:"loaded"}):(S=[],y=D(P.reason,"成员列表")),ee.status==="fulfilled"?(f=ee.value,u={state:"loaded"}):(f=[],u=D(ee.reason,"限时提权记录")),me.status==="fulfilled"?(w=me.value,k={state:"loaded"}):(w=[],k=D(me.reason,"审计日志")),Me&&C.status==="fulfilled"&&C.value&&(a=C.value,n(C.value))}async function qe(){await Te(!0),R()}await Te(!1);function F(){const Me=["profile"];return r&&Me.push("members","roles"),m&&Me.push("overrides"),d&&Me.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Me.map(C=>{const P=Le[C],ee=C==="overrides"?f.filter(me=>me.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${c===C}" data-anav="${C}">
                  ${Ie(P.icon,16)}
                  <span>${P.label}</span>
                  ${ee>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ee}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function N(){return c==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':c==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':c==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function G(){const Me=a.scope.activeOverrides.filter(P=>P.status==="active"),C=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${vt(a.roleLabel)}</span>
        </div>
        ${v?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${vt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${vt(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${vt(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${vt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${vt(ye)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${vt(Ee)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${vt(pe)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${vt(C)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${vt(h?"按云平台授权查看项目和空间目录。":jl[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${vt(a.roleLabel)}</span>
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
          ${Me.length>0?Me.map(P=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${vt(fs(P.module))}（${P.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${vt(P.approvedBy)} ｜ 到期时间：${vt(gi(P.expiresAt))} ｜ 事由：${vt(P.reason)}</span>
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
    `}function X(){if(y.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${vt(y.message??"成员列表加载失败")}</div>`;const Me=E.trim().toLowerCase(),C=S.filter(P=>Y!=="all"&&P.role!==Y?!1:Me?`${P.displayName} ${P.email} ${P.roleLabel} ${P.scopeSummary}`.toLowerCase().includes(Me):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${vt(E)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${Y==="all"?"selected":""}>全部角色（${S.length}）</option>
            ${fi.map(P=>`<option value="${P}" ${Y===P?"selected":""}>${vt(Ao[P])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${C.length} / ${S.length} 人</span>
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
              ${C.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':C.map(P=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${vt(P.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${vt(P.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${vt(P.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${P.role==="org_admin"||P.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${vt(P.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${vt(P.scopeSummary)}</span></td>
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
    `}function de(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${fi.map(Me=>{const C=y.state==="loaded"?S.filter(P=>P.role===Me).length+" 人":y.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${vt(Ao[Me])}</span>
                  <span class="pacom-setting-desc">${vt(jl[Me])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${C}</span>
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
                ${id.map(Me=>`
                  <tr>
                    <td><strong style="font-weight:450;">${vt(Me.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Me.org_admin.tone}">${vt(Me.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Me.project_admin.tone}">${vt(Me.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Me.operator.tone}">${vt(Me.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Me.space_user.tone}">${vt(Me.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function xe(){return u.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${vt(u.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${f.filter(C=>C.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${f.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${f.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:f.map(C=>`
                          <tr>
                            <td><strong style="font-weight:450;">${vt(C.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${vt(fs(C.module))}</span></td>
                            <td>
                              <div>${C.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${vt(gi(C.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${vt(C.approvedBy)}</div>
                              <div class="pacom-row-sub">${vt(C.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${C.status==="active"?"pacom-badge--online":C.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${C.status==="active"?"生效中":C.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${C.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${vt(C.id)}">提前收回</button>`:`<span class="pacom-row-sub">${C.revokedBy?`${vt(C.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ve(){if(k.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${vt(k.message??"审计日志加载失败")}</div>`;const Me=w.filter(C=>{if(b==="success"&&C.result!=="success"||b==="denied"&&C.result==="success")return!1;if(se!=="all"){const P=`${C.action} ${C.target}`.toLowerCase();if(se==="control"&&!P.includes("control")&&!P.includes("scene")||se==="alarm"&&!P.includes("alarm")&&!P.includes("work")||se==="deploy"&&!P.includes("deploy")&&!P.includes("plan")&&!P.includes("hardware")&&!P.includes("project")&&!P.includes("building")&&!P.includes("floor")&&!P.includes("zone")||se==="settings"&&!P.includes("settings")||se==="override"&&!P.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${se==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${se==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${se==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${se==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${se==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${se==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${b==="all"}" data-audit-filter="all">全部（${w.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${b==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${b==="denied"}" data-audit-filter="denied">已拦截</button>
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
              ${Me.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Me.map(C=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${vt(C.action)}</div>
                            ${C.detail?`<div class="pacom-row-sub">${vt(C.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${vt(C.target)}</code></td>
                          <td>
                            <div>${vt(C.actor)}</div>
                            <div class="pacom-row-sub">${vt(Ao[C.role]??C.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${vt(gi(C.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${C.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${C.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function ne(){const Me=[];if(H&&l){const C=a.role==="org_admin"?fi:["project_admin","operator","space_user"];Me.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ie?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${vt(ie)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${C.map(P=>`<option value="${P}" ${P==="space_user"?"selected":""}>${vt(Ao[P])}</option>`).join("")}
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
        </div>`)}if(x&&i){const C=S.filter(P=>P.role==="operator");Me.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ie?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${vt(ie)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${C.length===0?'<option value="">暂无运营人员</option>':C.map(P=>`<option value="${vt(P.userId)}">${vt(P.displayName)}（${vt(P.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${vt(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${C.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return Me.join("")}function R(){const Me=Le[c],C=N();Na(e,"account",{scrollContext:[c],menu:F(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${vt(a.roleLabel)}</span>`,dialogs:ne(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${C?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Me.label}</h2>
                  <p class="pacom-unified-subtitle">${Me.subtitle}</p>
                </div>
                ${C?`<div class="pacom-unified-head-actions">${C}</div>`:""}
              </div>
              ${Ce?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${vt(Ce)}</span></div>`:""}
              ${Pe?`<div class="pacom-alert-banner">${vt(Pe)}</div>`:""}
              ${c==="profile"?G():c==="members"?X():c==="roles"?de():c==="overrides"?xe():Ve()}
            </div>
          </div>`}),Ze()}function Ze(){e.querySelectorAll("[data-anav]").forEach(C=>{C.addEventListener("click",()=>{c=C.dataset.anav??"profile",Ce="",Pe="",R()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",C=>{C.preventDefault();const P=new FormData(C.currentTarget);ye=String(P.get("displayName")??"").trim()||a.displayName,Ee=String(P.get("jobTitle")??"").trim()||Ee,pe=String(P.get("phone")??"").trim()||pe,Ce=`已保存个人资料：${ye}（${Ee}）｜ ${pe}`,R()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{H=!0,x=!1,ie="",R()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{x=!0,H=!1,ie="",R()}),e.querySelectorAll("[data-close-modals]").forEach(C=>{C.addEventListener("click",()=>{H=!1,x=!1,ie="",R()})}),e.querySelectorAll("[data-modal-scrim]").forEach(C=>{C.addEventListener("click",P=>{P.target===C&&(H=!1,x=!1,ie="",R())})});const Me=e.querySelector("[data-member-search]");an(Me,C=>{const P=C.currentTarget,ee=P.selectionStart??P.value.length;E=P.value,R();const me=e.querySelector("[data-member-search]");me&&(me.focus(),me.setSelectionRange(ee,ee))}),e.querySelector("[data-role-filter]")?.addEventListener("change",C=>{Y=C.currentTarget.value,R()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async C=>{C.preventDefault(),ie="",Pe="";const P=C.currentTarget;if(P.inert)return;const ee=new FormData(P);P.inert=!0;try{const me=await t.inviteOrgMember(String(ee.get("email")??""),String(ee.get("role")));H=!1,ie="",Ce=`已向 ${me.email} 发送「${me.roleLabel}」邀请。`,await qe()}catch(me){if(ie=me instanceof Error?me.message:String(me),P.isConnected){const Fe=P.querySelector('[data-role="account-modal-error"]'),Xe=Fe??document.createElement("div");Xe.className="pacom-alert-banner",Xe.setAttribute("role","alert"),Xe.setAttribute("data-role","account-modal-error"),Xe.textContent=ie,Fe||P.querySelector(".dep-modal-body")?.prepend(Xe)}}finally{P.inert=!1,ie&&P.isConnected&&P.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async C=>{C.preventDefault(),ie="",Pe="";const P=C.currentTarget;if(P.inert)return;const ee=new FormData(P);P.inert=!0;try{const me=await t.grantOverride({targetUserId:String(ee.get("targetUserId")??""),module:String(ee.get("module")??"deployment"),durationHours:Number(ee.get("durationHours")??8),reason:String(ee.get("reason")??"")});x=!1,ie="",Ce=`已为「${me.targetUserName}」开启「${fs(me.module)}」${me.durationHours} 小时限时修改权，到期自动收回。`,await qe()}catch(me){if(ie=me instanceof Error?me.message:String(me),P.isConnected){const Fe=P.querySelector('[data-role="account-modal-error"]'),Xe=Fe??document.createElement("div");Xe.className="pacom-alert-banner",Xe.setAttribute("role","alert"),Xe.setAttribute("data-role","account-modal-error"),Xe.textContent=ie,Fe||P.querySelector(".dep-modal-body")?.prepend(Xe)}}finally{P.inert=!1,ie&&P.isConnected&&P.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(C=>{C.addEventListener("click",async()=>{const P=C.dataset.revokeOverride;if(P){Pe="";try{const ee=await t.revokeOverride(P);Ce=`已提前收回「${ee.targetUserName}」的「${fs(ee.module)}」限时修改权。`,await qe()}catch(ee){Pe=ee instanceof Error?ee.message:String(ee),R()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(C=>{C.addEventListener("click",()=>{b=C.dataset.auditFilter??"all",R()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",C=>{se=C.currentTarget.value??"all",R()})}R()}function Yi(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Ir(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!Yi(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function jr(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(d=>[d.targetId,d])).size!==t.results.length||t.results.some(d=>!n.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(d=>d.status==="confirmed").length,i=t.results.filter(d=>d.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function Er(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function ro(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function Ds(e){return e.status==="degraded"||e.status==="disconnected"}function rd(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function cn(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function zs(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function nn(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const Mn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},cd={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},dd={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function pd(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function ud(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function vi(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function md(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let d=Oa(await t.getSpatialTree(),a.scope);function m(ee){return ee.level==="floor"?d.floors.some(me=>me.id===ee.floorId)?ee:{level:"all-projects"}:ee.level==="building"?d.buildings.some(me=>me.id===ee.buildingId)?ee:{level:"all-projects"}:ee.level==="project"?d.projects.some(me=>me.id===ee.projectId)?ee:{level:"all-projects"}:{level:"all-projects"}}let h=m(sn());const r=d.floors.find(ee=>ee.id===n.get("floor")),c=d.buildings.find(ee=>ee.id===r?.buildingId);(s||l)&&r&&c&&(h={level:"floor",projectId:c.projectId,buildingId:c.id,floorId:r.id});const v=$o();let S=!1,f=[],w=[],y=[],u=l?"workorders":"alarms",k="all",D="all",E="all",Y=t.mode==="demo"?"impact":"time",b=!1,se="",H=s,x=l,ie=null,ye=null,Ee="resolved";const pe=new Set,Ce=new Map,Pe=new Map,Le=new Set,Te=new Map,qe=new Map;let F=0,N=!1,G="loaded",X="loaded",de=[],xe="",Ve="";function ne(ee){if(ee.level==="floor")return d.floors.some(me=>me.id===ee.floorId)?[ee.floorId]:[];if(ee.level==="building")return d.buildings.some(me=>me.id===ee.buildingId)?d.floors.filter(me=>me.buildingId===ee.buildingId).map(me=>me.id):[];if(ee.level==="project"){if(!d.projects.some(Fe=>Fe.id===ee.projectId))return[];const me=new Set(d.buildings.filter(Fe=>Fe.projectId===ee.projectId).map(Fe=>Fe.id));return d.floors.filter(Fe=>me.has(Fe.buildingId)).map(Fe=>Fe.id)}return d.floors.map(me=>me.id)}function R(ee){const me=qe.get(ee.id);if(me)return me;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:ee.assigneeId??"",tasks:[],history:[]};const Fe=ee.id.match(/(\d+)$/),Xe=`WO-2026-${Fe?Fe[1]:ee.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,_={estCost:"¥ 450",actualCost:ee.status==="closed"?"¥ 380":"--",cmmsNo:Xe,assigneeGroup:"暖通运维组",tasks:[{id:`${ee.id}-t1`,label:"核查设备供电与现场指示灯状态",done:ee.status!=="open"},{id:`${ee.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:ee.status==="resolved"||ee.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:ee.createdAt?ee.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${Xe}）`}]};return qe.set(ee.id,_),_}async function Ze(){const ee=++F,me=ne(h);if(G="loaded",X="loaded",de=[],me.length===0){N=!1,f=[],w=[],y=[],pe.clear(),P();return}const Fe=[],Xe=[],_=[],J=[];let Q=0,fe=0,ae=0,be=0,O=0,A=0;for(let T=0;T<me.length;T+=4){const te=await Promise.all(me.slice(T,T+4).map(async De=>{const[ct,Je,nt]=await Promise.allSettled([t.listAlarms(De),t.listWorkOrders(De),t.getFloorDevices(De)]);return{fid:De,aRes:ct,wRes:Je,dRes:nt}}));if(ee!==F)return;for(const{fid:De,aRes:ct,wRes:Je,dRes:nt}of te){const j=d.floors.find(re=>re.id===De),U=[(j?d.buildings.find(re=>re.id===j.buildingId):void 0)?.name,j?.name].filter(Boolean).join(" ")||De,W=Zi(De,a.scope,nt.status==="fulfilled"?nt.value:[],ct.status==="fulfilled"?ct.value:[],Je.status==="fulfilled"?Je.value:[]);if(a.scope.allowedZoneIds?.length&&nt.status==="rejected"){const re=La(nt.reason);re.status==="forbidden"?(fe++,O++):(ae++,A++),J.push(`${U} 无法核实功能区的设备范围：${re.detail}`);continue}if(ct.status==="fulfilled")Q+=1,Fe.push(...W.alarms);else{const re=La(ct.reason);re.status==="forbidden"?fe+=1:ae+=1,J.push(`${U} 告警：${re.status==="forbidden"?"无权查看（403）":re.detail}`)}if(Je.status==="fulfilled")be+=1,Xe.push(...W.orders);else{const re=La(Je.reason);re.status==="forbidden"?O+=1:A+=1,J.push(`${U} 工单：${re.status==="forbidden"?"无权查看（403）":re.detail}`)}if(nt.status==="fulfilled")_.push(..._a(nt.value,De,a.scope));else{const re=La(nt.reason);J.push(`${U} 设备资料：${re.status==="forbidden"?"无权查看（403）":re.detail}`)}}}if(ee!==F)return;N=!1,f=Fe,w=Xe,y=_,de=J,G=fe+ae===0?"loaded":Q>0?"partial":ae===0?"forbidden":"error",X=O+A===0?"loaded":be>0?"partial":A===0?"forbidden":"error";const ue=new Set(f.filter(T=>T.status==="active"&&!Ce.has(T.id)).map(T=>T.id));for(const T of Array.from(pe))ue.has(T)||pe.delete(T);w.forEach(T=>R(T)),P()}function Me(ee){if(!ee)return{name:"楼层通用",zone:"当前范围",dev:null};const me=y.find(_=>_.id===ee)??null;if(!me)return{name:ee,zone:"当前范围",dev:null};const Fe=me.logicalZoneId?d.zones.find(_=>_.id===me.logicalZoneId)?.name??dd[me.logicalZoneId]:void 0,Xe=d.floors.find(_=>_.id===me.floorId)?.name??"当前楼层";return{name:me.name,zone:Fe??Xe,dev:me}}async function C(ee){const me=Me(ee.deviceId).dev;if(!me){Te.set(ee.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${ee.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),H=ee.id,P();return}if(me.connectivity==="offline"){Te.set(ee.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${me.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),H=ee.id,P();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Te.set(ee.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),H=ee.id,P();return}try{if(Le.has(ee.id))return;Le.add(ee.id);const Fe=Pe.get(ee.id),Xe=Fe??{requestId:`ftt-alm-${ee.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:me.projectId,floorId:me.floorId,objectId:me.id,deviceIds:[me.id]},_=Fe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Fe.requestId,Fe):await t.runDeploymentDiagnostic(Xe);if(jr(Xe,_,t.mode).waiting){Pe.set(ee.id,Xe),Te.set(ee.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+Xe.requestId]}),f.some(ae=>ae.id===ee.id)&&P();return}Pe.delete(ee.id);const Q=_.results.find(ae=>ae.targetId===me.id),fe=Q?.status==="confirmed";Te.set(ee.id,{verdict:fe?"pass":"fail",summary:fe?`自检通过（PASS）：「${me.name}」已收到网关诊断确认回执（${_.requestId}）。`:`自检未通过（FAIL）：「${me.name}」诊断状态 ${Q?.status??"failed"}（${Q?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${_.requestId}（模式：${_.mode}）`,`2. 设备回执状态：${Q?.status??"failed"}${Q?.message?` ｜ ${Q.message}`:""}`]})}catch(Fe){Te.set(ee.id,{verdict:"fail",summary:`单机自检请求失败：${Fe instanceof Error?Fe.message:String(Fe)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{Le.delete(ee.id)}f.some(Fe=>Fe.id===ee.id)&&(H=ee.id,P())}function P(){if(S&&v.deferWhileComposing(P))return;const ee=f.filter(O=>O.status==="active"&&!Ce.has(O.id)),me=w.filter(O=>!R(O).cancelled&&(O.status==="open"||O.status==="assigned"||O.status==="in_progress")),Fe=new Set(f.filter(O=>O.status==="acknowledged").map(O=>O.id)).size,Xe=f.filter(O=>Ce.has(O.id)).length,_=se.trim().toLowerCase(),J=f.filter(O=>{const A=Ce.has(O.id);if(k==="snoozed"){if(!A)return!1}else if(k==="active"){if(O.status!=="active"||A)return!1}else if(k==="acknowledged"){if(O.status!=="acknowledged")return!1}else if(A)return!1;if(E!=="all"&&O.severity!==E)return!1;if(!_)return!0;const ue=Me(O.deviceId);return`${O.title} ${O.message} ${ue.name} ${ue.zone} ${O.deviceId}`.toLowerCase().includes(_)}),Q=new Map;for(const O of J){const A=Me(O.deviceId),ue=A.dev?.hardwareBinding?.gatewayId,T=ue?y.find(Je=>Je.id===ue&&Je.floorId===O.floorId):void 0,te=b?ue?`gw:${O.projectId}:${O.floorId}:${ue}`:`dev:${O.projectId}:${O.floorId}:${O.deviceId}`:O.id,De=ue?`根因网关：${T?.name??ue}`:`根因设备：${A.name}`,ct=Q.get(te)??{rootLabel:De,items:[]};ct.items.push(O),Q.set(te,ct)}const fe=Array.from(Q.values());Y==="impact"&&fe.sort((O,A)=>vi(A.items[0]).costYuan-vi(O.items[0]).costYuan);const ae=w.filter(O=>{const A=R(O);if(D==="cancelled"){if(!A.cancelled)return!1}else if(A.cancelled||D==="open"&&(O.status==="resolved"||O.status==="closed")||D==="resolved"&&O.status!=="resolved"||D==="closed"&&O.status!=="closed")return!1;if(!_)return!0;const ue=Me(O.deviceId);return`${O.title} ${O.description} ${O.id} ${A.cmmsNo} ${ue.name}`.toLowerCase().includes(_)});Na(e,"alarms",{scrollContext:[u,h],body:`
          <div class="pacom-workspace-tools">
            ${v.render({placement:"content",tree:d,session:a,scope:h,alarmFloorIds:ee.map(O=>O.floorId),isOpen:S})}
            <div class="pacom-workspace-actions">
              ${u==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${b}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Ie("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u==="alarms"}" data-main-tab="alarms">实时告警${N?"":G==="loaded"?`（${f.length-Xe}）`:G==="partial"?`（${f.length-Xe}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u==="workorders"}" data-main-tab="workorders">运维工单${N?"":X==="loaded"?`（${w.length}）`:X==="partial"?`（${w.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${N?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${u==="alarms"&&k==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${G==="forbidden"?"无权查看":G==="error"?"加载失败":`${ee.length}<span class="pacom-kpi-unit">条${G==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${u==="workorders"&&D==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${X==="forbidden"?"无权查看":X==="error"?"加载失败":`${me.length}<span class="pacom-kpi-unit">单${X==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${u==="alarms"&&k==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${G==="loaded"||G==="partial"?`${Fe}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(xe)}</span></div>`:""}
          ${de.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${G==="partial"||X==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(de.slice(0,3).join("；"))}${de.length>3?` 等 ${de.length} 项`:""}</div>`:""}
          ${Ve?`<div class="pacom-alert-banner">${o(Ve)}</div>`:""}

          ${u==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(se)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${E==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${E==="critical"?"selected":""}>严重</option>
                      <option value="major" ${E==="major"?"selected":""}>重要</option>
                      <option value="minor" ${E==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${Y==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${Y==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${k==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${k==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${k==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${k==="snoozed"}" data-status-pill="snoozed">已忽略（${Xe}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${pe.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${pe.size}）</button>`:""}
                    <span class="pacom-row-sub">${G==="forbidden"?"无权查看":G==="error"?"加载失败":`共 ${fe.length} 项${G==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${G==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':G==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ne(h).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':fe.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${fe.map(O=>{const A=O.items[0],ue=cd[A.severity]??{label:A.severity,cls:"pacom-badge--neutral"},T=Me(A.deviceId),te=t.mode==="demo"?ud(A):null,De=(Date.now()-Date.parse(A.triggeredAt))/6e4,ct=vi(A),Je=H===A.id,nt=Ce.get(A.id),j=!!nt,B=pe.has(A.id),U=Te.get(A.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(A.id)}" data-check-alarm="${o(A.id)}" ${B?"checked":""} ${!i||A.status!=="active"||j?"disabled":""} aria-label="选择 ${o(A.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${ue.cls}">${o(ue.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(A.title)}</span>
                                      ${b?`<span class="pacom-badge pacom-badge--accent">${o(O.rootLabel)}${O.items.length>1?` ｜ 影响 ${O.items.length} 项`:""}</span>`:""}
                                      ${U?`<span class="pacom-badge ${U.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(U.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(A.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(T.name)}</div>
                                    <div class="pacom-row-sub">${o(T.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(ct.costLabel)}</div><div class="pacom-row-sub">${o(ct.comfortLabel)}</div>`:o(A.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${te?o(te.duration):A.status!=="resolved"&&Number.isFinite(De)&&De>=0?`${Math.floor(De)} 分钟`:"暂无数据"}</div>
                                    ${te?`<div class="pacom-row-sub" style="color:${te.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(te.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${j?"pacom-badge--neutral":A.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${j?`忽略 ${o(nt?.duration)}`:A.status==="active"?"待处理":A.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${j?`<button class="pacom-btn" data-unsnooze="${o(A.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${A.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(A.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${A.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(A.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(A.id)}">${Je?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Je?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(pd(A))}
                                            </div>
                                            ${nt?`<div class="pacom-info-banner">忽略周期：${o(nt.duration)} ｜ 原因备注：${o(nt.reason)}</div>`:""}
                                            ${U?`
                                                <div class="pacom-banner ${U.verdict==="pass"?"pacom-banner--ok":U.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(U.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${U.steps.map(W=>`<span>${o(W)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(A.id)}</code> ｜ 设备编号 <code>${o(A.deviceId)}</code> ｜ 关联工单 ${o(A.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(A.id)}">${Pe.has(A.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!j&&A.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(A.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(A.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(A.deviceId)}" data-device-floor="${o(A.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&ie===A.id?`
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
              ${(()=>{const O=x?w.find(A=>A.id===x)??null:null;if(O){const A=Me(O.deviceId),ue=R(O),T=!!(!i||ue.cancelled||O.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(O.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(O.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?ue.cmmsNo:O.id)}</span>
                        ${ue.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(O.id)}" data-wo-status="${o(O.id)}" aria-label="更新工单状态" ${T?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(te=>`<option value="${te}" ${O.status===te?"selected":""}>${Mn[te]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${ue.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${ye===O.id?`
                        <form data-close-wo-form="${o(O.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Mn[Ee]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(ue.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(ue.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(ue.actualCost==="--"?"":ue.actualCost)}" />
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
                            ${ue.tasks.map(te=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(te.id)}" data-wo-task="${o(O.id)}" data-task-id="${o(te.id)}" ${te.done?"checked":""} ${T?"disabled":""} />
                                    <span>${o(te.label)}</span>
                                  </span>
                                  ${te.unit?`<span class="pacom-row-sub">实测：${o(te.reading??"--")} ${o(te.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${ue.history.map(te=>`<span>• <span class="pacom-row-sub">${o(te.at)}</span> — ${o(te.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(O.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(ue.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(A.name)}（${o(A.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(ue.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(ue.estCost)} / 实际 ${o(ue.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(ue.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(ue.solution??"待完单填写")}</span>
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
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(se)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${D==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${D==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${D==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${D==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${D==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${ae.length} 条工单</span>
                  </div>
                  ${ae.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${ae.map(A=>{const ue=Me(A.deviceId),T=R(A),te=!!(!i||T.cancelled||A.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(A.title)}</span>
                                        ${T.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(A.description)} ｜ <code>${o(A.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(ue.name)}</div>
                                      <div class="pacom-row-sub">${o(ue.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(A.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(T.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(T.assigneeGroup)} ｜ 预估 ${o(T.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(A.id)}" data-wo-status="${o(A.id)}" aria-label="更新工单状态" ${te?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(De=>`<option value="${De}" ${A.status===De?"selected":""}>${Mn[De]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${T.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(A.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${ye===A.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(A.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Mn[Ee]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(T.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(T.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(T.actualCost==="--"?"":T.actualCost)}" />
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
    `}),v.bind(e,{onToggle:()=>{S=!S,P(),S&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{S=!1},onPick:O=>{h=O,f=[],w=[],y=[],N=!0,pe.clear(),H=null,x=null,ie=null,ye=null,xe="",Ve="",P(),Ze()}}),e.querySelectorAll("[data-main-tab]").forEach(O=>{O.addEventListener("click",()=>{u=O.dataset.mainTab??"alarms",xe="",P()})}),e.querySelectorAll("[data-kpi-filter]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.kpiFilter;xe="",A==="workorders"?(u="workorders",D=D==="open"?"all":"open"):(A==="active"||A==="acknowledged")&&(u="alarms",k=k===A?"all":A),P()})}),e.querySelectorAll("[data-status-pill]").forEach(O=>{O.addEventListener("click",()=>{k=O.dataset.statusPill??"all",P()})}),e.querySelectorAll("[data-wo-pill]").forEach(O=>{O.addEventListener("click",()=>{D=O.dataset.woPill??"all",P()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{xe="",Ze()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{b=!b,P()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",O=>{E=O.currentTarget.value,P()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",O=>{Y=O.currentTarget.value??"impact",P()});const be=e.querySelector("[data-alarm-search]");an(be,O=>{const A=O.currentTarget,ue=A.selectionStart??A.value.length;se=A.value,P();const T=e.querySelector("[data-alarm-search]");T&&(T.focus(),T.setSelectionRange(ue,ue))}),e.querySelectorAll("[data-check-alarm]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const A=O.dataset.checkAlarm;A&&(O.checked?pe.add(A):pe.delete(A),P())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Ve="";const O=new Set(f.filter(ue=>ue.status==="active"&&!Ce.has(ue.id)).map(ue=>ue.id)),A=Array.from(pe).filter(ue=>O.has(ue));if(A.length===0){pe.clear(),P();return}try{for(const ue of A)await t.acknowledgeAlarm(ue,"告警中心批量确认");pe.clear(),xe=`已批量确认 ${A.length} 条告警。`,await Ze()}catch(ue){Ve=ue instanceof Error?ue.message:String(ue),P()}}),e.querySelectorAll("[data-expand-alarm]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.expandAlarm??null;H=H===A?null:A,ie=null,P(),A&&e.querySelector(`[data-expand-alarm="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.expandWo??null;x=x===A?null:A,P(),A&&e.querySelector(`[data-expand-wo="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(O=>{O.addEventListener("click",()=>{const A=f.find(ue=>ue.id===O.dataset.runFtt);A&&C(A)})}),e.querySelectorAll("[data-open-snooze]").forEach(O=>{O.addEventListener("click",()=>{i&&(ie=O.dataset.openSnooze??null,P())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ie=null,P()}),e.querySelectorAll("[data-snooze-form]").forEach(O=>{O.addEventListener("submit",A=>{if(A.preventDefault(),!i)return;const ue=O.dataset.snoozeForm;if(!ue)return;const T=new FormData(O),te=String(T.get("duration")??"24h"),De=String(T.get("reason")??"").trim()||"现场核查中";Ce.set(ue,{duration:te,reason:De}),pe.delete(ue),ie=null,xe=`已限时忽略该告警（${te} ｜ ${De}），可在「已忽略」页签中随时恢复。`,P()})}),e.querySelectorAll("[data-unsnooze]").forEach(O=>{O.addEventListener("click",()=>{if(!i)return;const A=O.dataset.unsnooze;A&&(Ce.delete(A),xe="已恢复该告警的实时监控。",P())})}),e.querySelectorAll("[data-go-ts]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-locate-home]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.locateHome??"",ue=O.dataset.deviceFloor;window.location.hash=A&&ue?`#home?${new URLSearchParams({floor:ue,device:A})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;Ve="";const A=O.dataset.markActioned;try{await t.acknowledgeAlarm(A,"现场自处理完成（Mark Actioned）"),pe.delete(A),xe="已确认该告警并记录现场处理说明。",await Ze()}catch(ue){Ve=ue instanceof Error?ue.message:String(ue),P()}})}),e.querySelectorAll("[data-to-wo]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;Ve="";const A=f.find(ue=>ue.id===O.dataset.toWo);if(A)try{await t.createWorkOrder({floorId:A.floorId,deviceId:A.deviceId,alarmId:A.id,title:`处置告警：${A.title}`,description:A.message}),xe=`已将「${A.title}」转为运维工单。`,await Ze()}catch(ue){Ve=ue instanceof Error?ue.message:String(ue),P()}})}),e.querySelectorAll("[data-wo-status]").forEach(O=>{O.addEventListener("change",async()=>{if(!i)return;const A=O.dataset.woStatus,ue=O.value;if(Ve="",ue==="cancelled"){if(t.mode!=="demo")return;const T=w.find(te=>te.id===A);if(T){const te=R(T);te.cancelled=!0,te.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),xe="工单已移入「已取消」分类并锁定编辑。",P()}return}if(t.mode==="demo"&&(ue==="resolved"||ue==="closed")){ye=A,Ee=ue,P();return}try{O.disabled=!0;const T=await t.updateWorkOrderStatus(A,ue);if(T?.id!==A||T.status!==ue)throw new Error("尚未收到该工单的状态确认。");const te=w.find(De=>De.id===A);te&&R(te).history.unshift({at:"刚刚",text:`状态变更为「${Mn[ue]}」`}),xe="工单状态已更新。",await Ze()}catch(T){Ve=T instanceof Error?T.message:String(T),await Ze()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{ye=null,P()}),e.querySelectorAll("[data-close-wo-form]").forEach(O=>{O.addEventListener("submit",async A=>{if(A.preventDefault(),!i||t.mode!=="demo")return;const ue=O.dataset.closeWoForm,T=new FormData(O),te=String(T.get("cause")??"").trim(),De=String(T.get("solution")??"").trim(),ct=String(T.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(ue,Ee);const Je=w.find(nt=>nt.id===ue);if(Je){const nt=R(Je);nt.cause=te,nt.solution=De,ct&&(nt.actualCost=ct),nt.history.unshift({at:"刚刚",text:`流转至「${Mn[Ee]}」｜ 根因：${te}`})}ye=null,x=ue,xe=`工单已更新为「${Mn[Ee]}」，根因与方案已沉淀归档。`,await Ze()}catch(Je){Ve=Je instanceof Error?Je.message:String(Je),P()}})}),e.querySelectorAll("[data-wo-task]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const A=w.find(te=>te.id===O.dataset.woTask);if(!A)return;const T=R(A).tasks.find(te=>te.id===O.dataset.taskId);T&&(T.done=O.checked),P()})})}await Ze()}function Ea(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const fd=Ie("chevron-down",12),gs=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],gd={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},vd=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ha=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function Lr(e){return e<Ha.length?"none":`${4+Math.floor(e/Ha.length)*2} 3`}function Ai(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ha[e%Ha.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${Lr(e)}"/></svg>`}function Mi(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ha.length}function bd(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=Mi(l);let d=0,m=i;for(;s.has(m);)d++,m=Math.floor(d/Ha.length)*Ha.length+(i+d)%Ha.length;n.set(l,m),s.add(m)}return n}function hd(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function yd(e,t){const a=Math.max(...e.series.map(v=>Math.max(v.value,v.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),d=228,m=184,h=132,r=[0,.25,.5,.75,1].map(v=>{const S=Math.round(m-v*h);return`<line x1="${l-8}" y1="${S}" x2="${i-18}" y2="${S}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${v===0?"0":"3 3"}" />`}).join(""),c=e.series.map((v,S)=>{const f=l+S*(n+s),w=Math.max(0,Math.round(v.value/a*h)),y=m-w,u=typeof v.baseline=="number"&&v.value>v.baseline*1.08,k=u?`<rect x="${f-8}" y="34" width="${n+16}" height="${m-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",D=typeof v.baseline=="number"?`<line x1="${f-5}" y1="${Math.round(m-v.baseline/a*h)}" x2="${f+n+5}" y2="${Math.round(m-v.baseline/a*h)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",E=t&&(u||S===1)?`<g><title>${u?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${f+n/2}" cy="18" r="7" fill="${u?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${f+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${u?"!":"S"}</text></g>`:"",Y=v.value>=1e4?`${(v.value/1e3).toFixed(1)}k`:v.value.toLocaleString("en-US");return`
        ${k}
        ${D}
        ${E}
        <g>
          <title>${o(v.label)}：实测 ${v.value.toLocaleString("en-US")} ${o(e.unit)}${v.baseline!==void 0?` / 基线 ${v.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${f}" y="${y}" width="${n}" height="${w}" rx="7" fill="${u?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${f+n/2}" y="${y-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${Y}</text>
        <text x="${f+n/2}" y="${m+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(v.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${d}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${r}
      ${c}
    </svg>
  `}function $d(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function wd(e){const t=e.points.filter(d=>typeof d=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((d,m)=>d+m,0)/t.length,l=e.points[e.points.length-1],i=d=>Math.abs(d)<100&&!Number.isInteger(d)?d.toFixed(1):Math.round(d).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function Sd(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,d)=>{const y=[];for(const x of i)for(const ie of x.points)typeof ie=="number"&&y.push(ie);const u=y.length?Math.min(...y)*.92:0,k=y.length?Math.max(...y)*1.08:100,D=Math.max(k-u,1),E=[0,.5,1].map(x=>{const ie=Math.round(26+106*(1-x)),ye=(u+D*x).toFixed(D<15?1:0);return`
          <line x1="44" y1="${ie}" x2="662" y2="${ie}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${x===0?"0":"3 3"}" />
          <text x="38" y="${ie+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ye}</text>
        `}).join(""),Y=n.map((x,ie)=>`<text x="${44+ie/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${x}</text>`).join(""),b=i.map((x,ie)=>{const ye=Ha[x.colorIdx%Ha.length],Ee=x.points,pe=[];let Ce=44,Pe=26+106/2,Le=!1;Ee.forEach((qe,F)=>{const N=44+F/(Ee.length-1)*618;if(typeof qe=="number"){const G=26+106*(1-(qe-u)/D);pe.push(`${N.toFixed(1)},${G.toFixed(1)}`),Ce=N,Pe=G}else Le=!0});const Te=a?Ee.map((qe,F)=>{if(typeof qe!="number")return null;const N=44+F/(Ee.length-1)*618,X=26+106*(1-(qe*.96-u)/D);return`${N.toFixed(1)},${X.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Te?`<polyline fill="none" stroke="${ye}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Te}" />`:""}
          ${pe.length?`<polyline fill="none" stroke="${ye}" stroke-width="2" stroke-dasharray="${Lr(x.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${pe.join(" ")}" />`:""}
          ${Le?`<line x1="${Ce.toFixed(1)}" y1="${Pe.toFixed(1)}" x2="662" y2="${Pe.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Pe-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),se=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,H=i.map((x,ie)=>{const ye=wd(x);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Ai(x.colorIdx)}${o(x.deviceName)} ｜ ${o(x.label)}</span></td>
            <td><strong>${o(ye.curr)}</strong> <span class="pacom-row-sub">${o(x.unit)}</span></td>
            <td>${o(ye.min)} <span class="pacom-row-sub">${o(x.unit)}</span></td>
            <td>${o(ye.avg)} <span class="pacom-row-sub">${o(x.unit)}</span></td>
            <td>${o(ye.max)} <span class="pacom-row-sub">${o(x.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(d)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((x,ie)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Ai(x.colorIdx)}${o(x.deviceName)}｜${o(x.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${E}
          ${Y}
          ${se}
          ${b}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(d)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${H}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const d=l.get(i.unit)??[];d.push(i),l.set(i.unit,d)}return Array.from(l.entries()).map(([i,d])=>s(d,`按单位分组泳道（${i}）`)).join("")}function xd(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(Ea).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(Ea).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function kd(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(d=>`${d.deviceName}｜${d.label}(${d.unit})`)].map(Ea).join(","),n=t.map((d,m)=>[d,...e.map(h=>h.points[m]??"No Data")].map(Ea).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function Id(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),d=n.get("points"),m=n.get("mode"),h=n.get("interval");let r=s==="timeseries"?"timeseries":l&&gs.some(Q=>Q.id===l)?l:"energy",c="7d",v="2026-11-16",S="2026-11-23";const f=await t.getSpatialTree(),w=Oa(f,a.scope),y=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",u=t.mode!=="demo";function k(Q){if(w.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(Q.level==="all-projects")return{scope:Q,scopeId:"",scopeLabel:"全部项目",floorIds:w.floors.map(A=>A.id)};const fe=w.floors[0],ae=fe?w.buildings.find(A=>A.id===fe.buildingId):w.buildings[0],be=ae?w.projects.find(A=>A.id===ae.projectId):w.projects[0],O=()=>fe&&ae&&be?{scope:{level:"floor",projectId:be.id,buildingId:ae.id,floorId:fe.id},scopeId:fe.id,scopeLabel:`${be.name} / ${ae.name} / ${fe.name}`,floorIds:[fe.id]}:ae&&be?{scope:{level:"building",projectId:be.id,buildingId:ae.id},scopeId:y?"":ae.id,scopeLabel:`${be.name} / ${ae.name}`,floorIds:[]}:{scope:{level:"project",projectId:be.id},scopeId:y?"":be.id,scopeLabel:be.name,floorIds:[]};if(Q.level==="floor"){const A=w.floors.find(ue=>ue.id===Q.floorId);if(A){const ue=w.buildings.find(te=>te.id===A.buildingId),T=ue?w.projects.find(te=>te.id===ue.projectId):void 0;return{scope:{level:"floor",projectId:T?.id??Q.projectId,buildingId:ue?.id??Q.buildingId,floorId:A.id},scopeId:A.id,scopeLabel:[T?.name,ue?.name,A.name].filter(Boolean).join(" / "),floorIds:[A.id]}}return O()}if(Q.level==="building"){const A=w.buildings.find(ue=>ue.id===Q.buildingId);if(A){const ue=w.projects.find(T=>T.id===A.projectId);return{scope:{level:"building",projectId:ue?.id??Q.projectId,buildingId:A.id},scopeId:y?"":A.id,scopeLabel:[ue?.name,A.name].filter(Boolean).join(" / "),floorIds:w.floors.filter(T=>T.buildingId===A.id).map(T=>T.id)}}return O()}if(Q.level==="project"){const A=w.projects.find(ue=>ue.id===Q.projectId);if(A){const ue=new Set(w.buildings.filter(T=>T.projectId===A.id).map(T=>T.id));return{scope:{level:"project",projectId:A.id},scopeId:y?"":A.id,scopeLabel:A.name,floorIds:w.floors.filter(T=>ue.has(T.buildingId)).map(T=>T.id)}}return O()}return O()}const D=k(sn());let E=D.scope;const Y=$o();let b=!1,se=D.scopeId,H=D.scopeLabel,x=D.floorIds,ie="chart",ye=!u,Ee="breakdown",pe=!1,Ce=[],Pe=null,Le=null,Te=0,qe=0,F=[],N=!1,G="",X=[];const de=new Map;let xe=[],Ve=new Map;const ne=new Set,R=new Set;let Ze=[];function Me(Q){if(de.clear(),xe=[],u){ne.clear(),R.clear(),Ze=[];return}X.forEach(ae=>{const be=$d(ae).map(O=>({...O,colorIdx:Mi(O.id)}));de.set(ae.id,be),xe.push(...be)}),ne.clear(),R.clear();const fe=[];if(Q&&d?d.split(",").forEach(ae=>{xe.some(be=>be.id===ae)&&fe.push(ae)}):Q&&i&&de.has(i)&&(de.get(i)??[]).slice(0,2).forEach(ae=>fe.push(ae.id)),!fe.length){const ae=X.find(A=>A.category==="hvac"),be=X.find(A=>A.category==="sensor"),O=X.find(A=>A.category==="lighting");ae&&(de.get(ae.id)??[]).slice(0,2).forEach(A=>fe.push(A.id)),be&&(de.get(be.id)??[]).slice(0,1).forEach(A=>fe.push(A.id)),O&&(de.get(O.id)??[]).slice(0,1).forEach(A=>fe.push(A.id)),fe.length||xe.slice(0,3).forEach(A=>fe.push(A.id))}fe.forEach(ae=>ne.add(ae)),X.filter((ae,be)=>be<2||(de.get(ae.id)??[]).some(O=>ne.has(O.id))).forEach(ae=>R.add(ae.id)),Ze=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:xe.filter(ae=>ae.pointKey==="temp"||ae.pointKey==="setpoint"||ae.pointKey==="co2").slice(0,4).map(ae=>ae.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:xe.filter(ae=>ae.pointKey==="dimming"||ae.pointKey==="power").slice(0,4).map(ae=>ae.id),mode:"grouped",interval:"15m"}]}async function C(Q){if(u)return;const fe=++qe,ae=[...x];Q||(X=[],Me(!1));const be=await Promise.allSettled(ae.map(async O=>_a(await t.getFloorDevices(O),O,a.scope)));fe===qe&&(F=ae.filter((O,A)=>be[A]?.status==="rejected"),X=be.flatMap(O=>O.status==="fulfilled"?O.value:[]),Me(Q),!Q&&r==="timeseries"&&J())}await C(!0);let P=m==="shared"||m==="grouped"?m:"grouped",ee=h==="15m"||h==="1h"||h==="1d"?h:"1h",me=!1,Fe="";function Xe(){return c==="custom"&&!u?"30d":c==="custom"?"7d":c}async function _(){const Q=++Te,fe=se,ae=H,be=r==="timeseries"?"energy":r,O=Xe();if(!fe){Pe=null,Le=null,Ce=[],G="";const A=new Set(x),ue=y?w.floors.filter(te=>A.has(te.id)).map(te=>{const De=w.buildings.find(Je=>Je.id===te.buildingId),ct=w.projects.find(Je=>Je.id===De.projectId);return{id:te.id,label:[ct.name,De.name,te.name].join(" / "),key:ra({level:"floor",projectId:ct.id,buildingId:De.id,floorId:te.id})}}):w.projects.map(te=>({id:te.id,label:te.name,key:ra({level:"project",projectId:te.id})}));if(N=ue.length>0&&r!=="timeseries",J(),!N)return;const T=await Promise.all(ue.map(async te=>{try{const De=await t.getAnalysisReport(be,O,te.id);if(De.scopeId!==te.id||De.category!==be||De.range!==O)throw Error("返回的报表范围不符");const ct=De.kpis[0];return{...te,value:ct?[ct.label,ct.value,ct.unit].filter(Boolean).join(" "):"暂无指标"}}catch(De){return{...te,value:La(De).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(Q!==Te)return;Ce=T,N=!1,J();return}N=!0,G="",J();try{const A=await t.getAnalysisReport(be,O,fe);if(Q!==Te)return;if(A?.scopeId!==fe||A.category!==be||A.range!==O)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Pe=A,Le={scopeId:fe,scopeLabel:ae,category:be,range:O},N=!1,J()}catch(A){if(Q!==Te)return;Pe=null,Le=null,N=!1,G=A instanceof Error?A.message:String(A),J()}}function J(){if(b&&Y.deferWhileComposing(J))return;if(!w.projects.length){Na(e,"analysis",{scrollContext:[r,ra(E)],body:`
          <div class="pacom-workspace-tools">
            ${Y.render({placement:"content",tree:w,session:a,scope:E,isOpen:b})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Q=r==="timeseries",fe=r==="timeseries"?"energy":r,ae=Xe(),be=!!(!N&&!G&&Pe&&Le&&Le.scopeId===se&&Le.category===fe&&Le.range===ae),O=gs.find(j=>j.id===fe)??gs[0],A=be?Pe:null,ue=E.level==="floor"?E.floorId:null,T=ue?w.floors.find(j=>j.id===ue):w.floors.find(j=>x.includes(j.id)&&!!j.plan?.imageUrl),te=A?A.zoneBreakdown.filter(j=>j.status==="warning"):[],De=gd[fe],ct=A?Math.max(...A.zoneBreakdown.map(j=>j.value),1):1,Je=xe.filter(j=>ne.has(j.id));Ve=bd(Je.map(j=>j.id),Ve);for(const j of xe)j.colorIdx=Ve.get(j.id)??Mi(j.id);const nt=Q?!F.length&&!u&&!N&&Je.length>0:be;Na(e,"analysis",{scrollContext:[r,ra(E)],body:`
          <div class="pacom-workspace-tools">
            ${Y.render({placement:"content",tree:w,session:a,scope:E,isOpen:b})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${c==="today"?"selected":""}>今日</option>
                <option value="7d" ${c==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${c==="30d"?"selected":""}>近 30 天</option>
                ${u?"":`<option value="custom" ${c==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${nt?"":"disabled"}>导出 CSV</button>
              ${!Q&&se?`<button class="pacom-btn ${pe?"pacom-btn--primary":""}" data-toggle-canvas="1">${pe?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${gs.map(j=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${r===j.id}" data-cat="${j.id}">${j.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${r==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${c==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(v)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(S)}" data-custom-end />
                </div>
              </div>`:""}


        ${!se&&!Q?`<section class="pacom-settings-card pacom-project-directory" aria-label="${y?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${y?"授权楼层":"项目"} · ${O?.label??fe}</h3>
                ${N?'<p role="status">正在读取各范围的报表…</p>':Ce.map(j=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(j.key)}">
                <strong>${o(j.label)}</strong><span>${o(j.value)} ${Ie("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:Q?u?`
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
                    <span class="pacom-row-sub">已选 ${Je.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ze.map(j=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(j.id)}">${Ie("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(j.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${X.map(j=>{const B=de.get(j.id)??[],U=R.has(j.id),W=B.filter(re=>ne.has(re.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(j.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(j.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${U?"0deg":"-90deg"}); opacity:0.65;">${fd}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(j.name)}</div>
                                <div class="pacom-row-sub">${B.length} 个测点 ｜ ${j.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${W>0?`<span class="pacom-badge pacom-badge--accent">${W}</span>`:""}
                          </button>
                          ${U?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${B.map(re=>{const Ae=ne.has(re.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Ae?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(re.id)}" data-ts-point="${o(re.id)}" ${Ae?"checked":""} />
                                            ${Ai(re.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(re.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(re.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Fe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Fe)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Ie("clock",12)} 排程(S) ｜ ${Ie("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${me}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ee==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ee==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ee==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${P==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${P==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Sd(Je,P,me)}
              </div>
            </div>`:G?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(G)}</div>
              </div>`:A?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${A.kpis.map(j=>{const B=hd(j.value,j.unit);return`
                      <div class="pacom-kpi-cell" title="${o(B.title)}">
                        <span class="pacom-kpi-label">${o(j.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(B.value)}</span>
                          ${B.unit?`<span class="pacom-kpi-unit">${o(B.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o(j.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o(O?.label??"趋势")}趋势（${o(A.unit)}）</h2>
                    ${u?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(H)} ｜ 更新于 ${o(A.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${u?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ye}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${ie==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${ie==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${te.length>0?`关注：${te.map(j=>o(j.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:u?"":`${o(O?.desc??"空间运行洞察")} ｜ ${o(De.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ie==="chart"?A.series.length?yd(A,ye&&!u):"<p>当前期间暂无趋势记录</p>":`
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
                            ${A.series.map(j=>{const B=typeof j.baseline=="number"&&j.value>j.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o(j.label)}</strong></td>
                                    <td>${j.value.toLocaleString("en-US")}</td>
                                    <td>${j.baseline!==void 0?j.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${j.baseline===void 0?"pacom-badge--neutral":B?"pacom-badge--warning":"pacom-badge--online"}">${j.baseline===void 0?"无基线":B?"超基线":"正常"}</span></td>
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
                          ${A.zoneBreakdown.map(j=>{const B=Math.max(0,Math.round(j.value/ct*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o(j.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${B}%; height:100%; border-radius:999px; background:${j.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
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
                    <h2 class="pacom-section-title">${pe?`${o(T?.name??"当前范围")} 空间对照预览`:u?"报表范围":fe==="energy"&&Ee==="load"?"峰谷负荷分布（Load Profile）":De.title}</h2>
                    ${!u&&!pe&&fe==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Ee==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Ee==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${pe?"与首页状态独立":u?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${pe?T?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(T.plan.imageUrl)}" alt="${o(T.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':u?`<strong>${o(H)}</strong><span class="pacom-row-sub">已返回 ${A.series.length} 个统计时段、${A.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${fe==="environment"?`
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
                        ${(fe==="energy"&&Ee==="load"?vd:De.items).map(j=>`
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
                      <strong>正在加载 ${o(H)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),Y.bind(e,{onToggle:()=>{b=!b,J(),b&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{b=!1},onPick:j=>{const B=k(j);E=B.scope,se=B.scopeId,H=B.scopeLabel,x=B.floorIds,Le=null,C(!1),_()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{C(!1)}),e.querySelectorAll("[data-cat]").forEach(j=>{j.addEventListener("click",()=>{r=j.dataset.cat??"energy",Fe="",r==="timeseries"?J():_()})}),e.querySelector("[data-range-select]")?.addEventListener("change",j=>{c=j.currentTarget.value??"7d",_()}),e.querySelector("[data-custom-start]")?.addEventListener("change",j=>{v=j.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",j=>{S=j.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(j=>{j.addEventListener("click",()=>{ie=j.dataset.chartMode??"chart",J()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ye=!ye,J()}),e.querySelectorAll("[data-energy-right]").forEach(j=>{j.addEventListener("click",()=>{Ee=j.dataset.energyRight??"breakdown",J()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Q?nt&&kd(Je):be&&A&&xd(A)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{pe=!pe,J()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(j=>{j.addEventListener("click",()=>{const B=j.dataset.tsExpand;B&&(R.has(B)?R.delete(B):R.add(B),J())})}),e.querySelectorAll("[data-ts-point]").forEach(j=>{j.addEventListener("change",()=>{const B=j.dataset.tsPoint;B&&(j.checked?ne.add(B):ne.delete(B),Fe="",J())})}),e.querySelectorAll("[data-ts-mode]").forEach(j=>{j.addEventListener("click",()=>{P=j.dataset.tsMode??"grouped",J()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",j=>{ee=j.currentTarget.value??"1h",J()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{me=!me,J()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const B=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ne).join(","))}&mode=${P}&interval=${ee}`,U=`${window.location.origin}${window.location.pathname}${B}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(U).catch(()=>{}),window.history.replaceState(null,"",B),Fe=`已复制分享链接（含 ${ne.size} 个测点、${P==="grouped"?"按单位分组":"单图叠合"}、${ee} 粒度）。`,J()}),e.querySelectorAll("[data-load-fav]").forEach(j=>{j.addEventListener("click",()=>{const B=Ze.find(U=>U.id===j.dataset.loadFav);B&&(ne.clear(),B.pointIds.forEach(U=>{ne.add(U);const W=U.split(":")[0];W&&R.add(W)}),P=B.mode,ee=B.interval,Fe=`已加载收藏视图「${B.name}」。`,J())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ne.size===0)return;const j=`自定义对比 #${Ze.length+1}（${ne.size} 测点）`;Ze.push({id:`fav-${Date.now()}`,name:j,pointIds:Array.from(ne),mode:P,interval:ee}),Fe=`已保存当前时序配置为「${j}」。`,J()})}await _()}const Cr={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Ua(e){return!!e&&Object.hasOwn(Cr,e)}function yo(e){return Ua(e)?Cr[e]:e?"待核对":"未记录"}function Bn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function qr(e){return Bn(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Vo(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Mo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Fi(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Ua(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Vo(a,t),valid:Bn(a),point:a}}function Ar(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${Ie("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function jd(e,t){const a=e.location;if(!a?.confirmed||!Bn(a)||!Ua(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function Al(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function Ed(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),d=i.find(f=>f.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};function m(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const w=a.querySelector(".dep-fit-area");w&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(y=>Al(y,w,t.floorZoom))}const f=n?.querySelector(".pacom-plan-img");f&&n&&Al(f,n)}function h(f){if(!l)return;const w=l.getBoundingClientRect(),y=f.getBoundingClientRect();y.top<w.top?l.scrollTop+=y.top-w.top:y.bottom>w.bottom&&(l.scrollTop+=y.bottom-w.bottom)}s?.addEventListener("keydown",f=>{if(!(f.target instanceof HTMLButtonElement))return;const w=i.indexOf(f.target);if(w<0)return;const y={ArrowUp:w-1,ArrowDown:w+1,Home:0,End:i.length-1}[f.key];if(y===void 0)return;f.preventDefault();const u=i[Math.max(0,Math.min(y,i.length-1))];i.forEach(k=>{k.tabIndex=k===u?0:-1}),u.focus({preventScroll:!0}),h(u)}),s?.querySelectorAll("[data-rail-scroll]").forEach(f=>f.onclick=()=>l?.scrollBy({top:(f.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(f=>f.onclick=()=>{t.floorZoom=f.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(f.dataset.spatialZoom))*10)/10)),m()});const r=a?.querySelector("[data-floor-inspector]"),c=()=>{r&&(r.textContent=t.detail?"收起详情":"展开详情",r.setAttribute("aria-expanded",String(t.detail)))};r&&(r.onclick=()=>{t.detail=!t.detail,c(),m()},c());const v=new ResizeObserver(m);[a,a?.querySelector(".dep-fit-area"),n,l].forEach(f=>{f&&v.observe(f)});const S=new MutationObserver(()=>m());return a&&S.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",m,!0),m(),d&&h(d),()=>{v.disconnect(),S.disconnect(),e.removeEventListener("load",m,!0)}}function Ld(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Ie("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Ie("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Ie("minus",16)}</button></div>`}function _i(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function bi(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Yt=e=>"building"in e?e.building:e.project,Zo=e=>"building"in e?"楼宇":"项目";function Ml(e,t){return e.tree.buildings.filter(a=>a.projectId===t.id).map(a=>{const n=e.tree.floors.filter(d=>d.buildingId===a.id),s=!e.hasFullSpatialInventory,l=n.filter(d=>d.kind==="above").length,i=n.filter(d=>d.kind==="below").length;return{building:a,project:t,buildingIds:[a.id],partial:s,floorCount:l+i,floors:i?`${l}，地下 ${i}`:String(l),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(a.id)}}).sort((a,n)=>a.building.name.localeCompare(n.building.name,"zh-CN",{numeric:!0}))}const Cd=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function qd(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+Cd.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${Ie(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function Ad(e,t=!1){const a=Yt(e),n=Zo(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${Ie("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,d=a.imageUrl?.trim();return`<span class="${s}${d?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${d?"封面":l}">
    ${d?`<img alt="" src="${o(d)}"><template>${i}</template>`:i}</span>`}function Mr(e,t){const a=Yt(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function Di(e,t){const a=Yt(e),n=Zo(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=d=>`<button type="button" role="menuitem" tabindex="-1" ${d?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-open-project"}="${o(a.id)}">${Ie(d?"pencil-line":"eye")}<span>${d?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${Ie("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function to(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Ps(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function Fr(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?to(e.partial?"可见楼层":"楼层",e.floors)+to("建筑面积",Ps(e.building)):to("项目类型",n.projectType)+to(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+to("项目地址",_i(n))+to("项目说明",n.description,"is-description");return Pi(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${Mr(e,"pd-title-link")}</${a}>${Di(e,t)}</header><dl class="pd-project-facts">${s}</dl></div>`}function Pi(e,t=!1){const a=Yt(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${Ad(e,t)}</button>`}function _r(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function Md(e,t,a){const n=e[0]?Zo(e[0]):"项目",s=n==="楼宇",l=r=>"building"in r?r.floorCount:r.buildingIds.length,i=[...e].sort((r,c)=>{const v=Yt(r).name.localeCompare(Yt(c).name,"zh-CN",{numeric:!0});return t==="name"?v*(a?1:-1):(l(r)-l(c))*(a?1:-1)||v}),d=(r,c)=>`<th scope="col"${r===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${r}" aria-label="按${c}${r===t&&a?"降序":"升序"}排列">${c}${Ie(r===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,m=(e.some(r=>r.partial)?"可见":"")+(s?"楼层":"楼宇数量");function h(r){return"building"in r?[r.floors,Ps(r.building)]:[r.project.projectType||"未填写",String(r.buildingIds.length),_i(r.project)||"未填写"]}return _r(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${d("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${d("count",m)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(r=>`<tr><td>${Pi(r,!0)}</td><td>${Mr(r,"pd-row-name")}</td>${h(r).map(c=>"<td>"+o(c)+"</td>").join("")}<td>${Di(r,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(r=>`<li>${Pi(r,!0)}<button type="button" class="pd-compact-open" ${"building"in r?"data-drill-building":"data-open-project"}="${o(Yt(r).id)}" aria-label="打开${o(Yt(r).name)}"><span class="pd-compact-name">${o(Yt(r).name)}</span><span>${"building"in r?m+" "+o(r.floors)+"　"+Ps(r.building):o(r.project.projectType||"类型未填写")+"　"+m+" "+r.buildingIds.length}</span>${"building"in r?"":"<span>"+o(_i(r.project)||"地址未填写")+"</span>"}</button>${Di(r,"compact")}</li>`).join("")}</ul></div>`}function Fd(e){return _r(e.length,e[0]?Zo(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(Yt(t).name)}">${Fr(t,"card")}</article>`).join("")+"</div>"}function hi(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const Ts={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},_d=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Dr={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Dd=[...new Set([...Object.keys(Dr),...Intl.supportedValuesOf?.("timeZone")??[]])],Pr=e=>Dr[e]??e;function Pd(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function Os(e,t,a=[]){return e.length?'<section class="pd-spaces" aria-label="项目直属空间">'+e.map(n=>{const s=(i,d=n.name)=>`<button type="button" class="pacom-btn pacom-btn--ghost" data-show-space="${o(n.id)}"${i?' data-space-floor="'+o(i)+'"':""}>${o(d)}${Ie("chevron-right",14)}</button>`;if(n.kind==="outdoor"||!n.floors.length)return'<div class="pd-space-row"><div class="pd-space-label">'+Ie(n.kind==="outdoor"?"map":"layers",16)+s()+"</div>"+(t?"<small>"+o(a.filter(i=>n.relatedBuildingIds.includes(i.id)).map(i=>i.name).join("、"))+"</small>":"")+"</div>";const l='<div class="pd-space-label">'+Ie("layers",16)+s()+(n.usage?"<span>"+o(n.usage)+"</span>":"")+"</div>";return t?'<section class="pd-space-list">'+l+n.floors.map(i=>'<div class="pd-space-row">'+s(i.id,i.name)+(i.sheets?.draft?"<small>待校准图纸</small>":i.plan===void 0?"":"<small>"+(i.plan?"已上传楼层图":"未上传楼层图")+"</small>")+"</div>").join("")+"</section>":'<div class="pd-space-row">'+l+'<div class="pd-space-links">'+n.floors.map(i=>s(i.id,i.name)).join("")+"</div></div>"}).join("")+"</section>":""}function ga(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function Fl(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"暂无历史记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function Tr(e,t,a){const n=e.location,s=qr(n);return'<details class="pd-section" data-system-info><summary>系统信息'+Ie("chevron-down",14)+"</summary><dl><dt>"+t+' ID</dt><dd class="pd-id"><code title="'+o(e.id)+'">'+o(e.id)+'</code><button type="button" data-copy-id aria-label="复制完整'+t+' ID">复制</button></dd>'+ga("创建时间",Fl(e.createdAt,a))+ga("最近修改",Fl(e.updatedAt,a))+(s&&Ua(n?.crs)?ga(t+"位置",s+"（"+yo(n?.crs)+"）"):"")+'</dl><span role="status" class="pd-copy-status"></span></details>'}function Rr(e,t,a){const n=t==="项目"?"data-open-edit-proj":"data-profile-edit-building";return'<header class="pd-profile-header"><h2>'+o(e)+"</h2>"+(a?'<button type="button" class="pacom-btn pd-edit" '+n+' aria-label="编辑'+t+'">'+Ie("pencil-line",16)+"编辑</button>":"")+'<button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+Ie("x",16)+"</button></header>"}function Br(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+Ie("image",20)+"<span>暂无图片</span></div>"}function Td(e,t,a,n){const s=e.location,l=jd(e),i=l?'<a href="'+o(l)+'" target="_blank" rel="noopener noreferrer">在地图中查看</a>':"",d=s?.confirmed&&Bn(s)&&Ua(s.crs)&&t?'<details class="pd-section" data-recorded-map><summary><span>'+Ie("map-pin",16)+"项目位置</span>"+Ie("chevron-down",14)+'</summary><div class="pd-map-slot"><figure hidden><div class="pd-map-plane"><img alt="项目位置" draggable="false"><span aria-hidden="true" class="pd-position-pin">'+Ie("map-pin",20)+'</span></div><figcaption class="reg-map-attribution"></figcaption></figure><span role="status"></span></div>'+(i||'<button type="button" class="pd-map-link" data-expand-recorded-map disabled>在地图中查看</button>')+"</details>":i?'<div class="pd-section pd-location-external">'+Ie("map-pin",16)+"项目位置 "+i+"</div>":"";return Rr(e.name,"项目",a)+(n?'<p class="pacom-row-sub pd-owner">'+o(n)+"</p>":"")+Br(e.imageUrl,e.name+"项目封面")+"<dl>"+ga("项目类型",e.projectType)+ga("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+ga("详细地址",e.address)+ga("时区",e.timezone?Pr(e.timezone):void 0)+ga("项目说明",e.description)+"</dl>"+d+Tr(e,"项目",e.timezone)}function Rd(e,t,a,n,s){return Rr(e.name,"楼宇",s)+'<p class="pacom-row-sub pd-owner">'+o(t.name)+"</p>"+Br(e.imageUrl,e.name+"楼宇图片")+"<dl>"+ga("主要用途",e.usage)+ga(n?"可见楼层":"楼层",a)+ga("建筑面积",Ps(e))+ga("楼宇地址",e.address)+ga("楼宇说明",e.description)+"</dl>"+Tr(e,"楼宇",t.timezone)}function Bd(e){const t=[...e.querySelectorAll("details.pd-section")],a=new Set;for(const i of t)i.onclick=d=>{d.target.closest("summary,[data-expand-recorded-map]")&&a.add(i)};function n(){if(!(!e.open||!e.isConnected)){for(const i of t)a.has(i)||(i.open=!0);for(const i of t){if(e.scrollHeight<=e.clientHeight+1)break;a.has(i)||(i.open=!1)}}}n();const s=new ResizeObserver(n);s.observe(e),document.fonts?.ready.then(n);const l=e.querySelector("[data-copy-id]");return l&&(l.onclick=async()=>{const i=e.querySelector(".pd-id code"),d=e.querySelector(".pd-copy-status");try{await navigator.clipboard.writeText(i.textContent??""),d.textContent="已复制完整 ID。"}catch{const m=window.getSelection(),h=document.createRange();h.selectNodeContents(i),m?.removeAllRanges(),m?.addRange(h),d.textContent="请复制选中的完整 ID。"}}),()=>s.disconnect()}function zd(e,t,a,n){const s=e.floors.find(d=>d.id===a),l=[t.name,e.name,...s?[s.name]:[]].map(o).join(" › "),i=n.filter(d=>e.relatedBuildingIds.includes(d.id)).map(d=>d.name).join("、");return'<p class="pacom-row-sub">'+l+"</p><h2>"+o(s?.name??e.name)+"</h2><dl>"+ga("用途",e.usage)+ga("关联楼宇",i)+"</dl>"+(s?s.plan||s.sheets?.draft?"":'<p class="pacom-row-sub">'+(s.plan===null?"尚未上传本层楼层图。":"暂无可读取的楼层图资料。")+"</p>":e.kind==="outdoor"?'<p class="pacom-row-sub">'+(e.boundary?.length?"已登记区域边界。":"尚无可显示的区域边界。")+"</p>":e.floors.length?Os([e],!0):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}function Ca(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Od(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ua(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const ao={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},ks={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},Bo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},co={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Ti=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],zr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Ri=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Nd=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function hn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Nd.has(e.hardwareBinding.protocol))}function Or(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function vs(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const _l={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Bi={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Hd=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Ud(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function no(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const h=/^\d+$/.test(l[1])?Number(l[1]):_l[l[1]];if(h)return`B${h}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const d=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const m=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(m){const h=/^\d+$/.test(m[1])?Number(m[1]):_l[m[1]];if(h)return`${h}F`}return null}function Xi(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function Is(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await Xi(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const d=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),m=Math.max(1,Math.round(i.naturalWidth*d)),h=Math.max(1,Math.round(i.naturalHeight*d)),r=document.createElement("canvas");r.width=m,r.height=h;const c=r.getContext("2d");if(!c){s(n);return}c.drawImage(i,0,0,m,h);const v=r.toDataURL("image/webp",a);s(v.length>0&&v.length<n.length?v:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function Dl(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Nr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Cc(t.devices,e.deviceCount,a)}function Wd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function Ji(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!Nr(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function gn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Wd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&Nr(t,n,e.isDemoMode?"demo":"live"),d=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),m=Ji(e,t.floorId),h=m?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:m?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:h};if(t.status==="draft")return{actionLabel:d?"已退回整改":"阶段留档",badgeLabel:d?"已退回":"阶段留档",badgeCls:d?"pacom-badge--critical":"pacom-badge--warning",validityLabel:d?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:d,canSignOff:!1,latestEffectiveVersion:h};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:h};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:h};const r=e.tree.floors.find(w=>w.id===t.floorId),c=e.tree.buildings.find(w=>w.id===r?.buildingId),v=e.session.scope,S=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),f=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:S?f?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:S?f?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(S&&!f&&v.canReceiveDelivery&&!v.allowedZoneIds?.length&&c?.projectId===t.projectId&&v.allowedProjectIds.includes(t.projectId)&&v.allowedBuildingIds.includes(c.id)&&v.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:h}}function Hr(e,t,a){const n=a??go(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:Ji(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",d=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:d,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function go(e,t){const a=e.tree.floors.find(E=>E.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],d=e.deferredFloorIds.has(t),m=!!a?.plan,h=i.filter(E=>!!E.planPoint).length,r=i.filter(E=>E.physicalInstalled&&!!E.hardwareBinding).length,c=i.filter(E=>E.connectivity==="online").length,v=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),S=!v||v.dirty||!v.lastSyncedAt,f=e.planChangeAlerts[t]??null,w=Nn(a),y=e.floorFttRecords[t],u=y?.edgeSyncVersion!=null?y.edgeSyncVersion===v?.version:!!(y?.configSignature&&y.configSignature===e.floorCurrentSignatures?.[t]),k=!S&&!f&&!w&&u&&y?.floorId===t&&y.deviceCount===i.length&&Number.isFinite(Date.parse(y.passedAt))?y:null,D=[];return e.floorCurrentSignatures?.[t]||D.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&D.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&D.push("全层验收需要完整楼层权限"),d||(s==="forbidden"?D.push(l||"无权查看本层设备（403）"):s==="error"?D.push(l||"设备列表加载失败"):(m||D.push("待上传平面底图"),i.length===0&&D.push("本层尚无登记设备"),i.length>0&&h<i.length&&D.push(`未标记 ${i.length-h} 台`),i.length>0&&r<i.length&&D.push(`待绑定或复核 ${i.length-r} 台`),i.length>0&&c<i.length&&D.push(`待入网或离线 ${i.length-c} 台`),S&&D.push("待同步边缘配置"),f&&D.push("换图后待核对点位"),w&&D.push("管理边界待复核"),a&&e.tree.zones.some(E=>E.floorId===t&&bo(E,a))&&D.push("功能区轮廓待复核"),i.length>0&&!k&&D.push("尚未通过全层自检（FTT）"))),{hasPlan:m,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:h,boundVerifiedCount:r,onlineCount:c,syncDirty:S,planAlert:f,fttRecord:k,deferred:d,blockers:D,readyForFormalFreeze:!d&&s==="loaded"&&i.length>0&&D.length===0}}function Vd(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function Qi(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function zn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${Ie("info",14)}</button>`}function Zd(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${Ie("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${Ie("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${Ie("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${Ie("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        ${e?'<button type="button" data-map-keep-address hidden>仅保留地址</button>':""}
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const Rn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),Gd=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Tn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):Gd(Rn(a.north)+t.y*(Rn(a.south)-Rn(a.north))),crs:e.crs}}function Da(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(Rn(t.lat)-Rn(a.north))/(Rn(a.south)-Rn(a.north))}}function on(e,t){if(!On(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Vo(n.source,t))?.display;return On(a)&&a.crs===e.crs?a:void 0}function $a(e,t){if(!e||!On(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function On(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Ua(e.crs)}function Ns(e){const t=e.bounds;if(!On({lng:t.west,lat:t.north,crs:e.crs})||!On({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Hs(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function Kd(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=s.parentElement,d=e.querySelector("[role=status]"),m=l.querySelector(".pd-position-pin"),h=e.querySelector("[data-expand-recorded-map]"),r=l.parentElement;let c,v,S;function f(){if(!v||!s.naturalWidth||!l.clientWidth||!l.clientHeight)return;const k=l.clientWidth,D=l.clientHeight,E=Math.max(k/s.naturalWidth,D/s.naturalHeight),Y=c?Math.min((k-28)/s.naturalWidth,(D-48)/s.naturalHeight):Math.max(E,Math.min(1,2*E)),b=s.naturalWidth*Y,se=s.naturalHeight*Y,H=(x,ie,ye,Ee,pe)=>{const Ce=ye*ie,Pe=ie<=x?(x-ie)/2:Math.max(x-ie,Math.min(0,x/2-Ce));return Math.max(Ee-Ce,Math.min(x-pe-Ce,Pe))};i.style.width=b+"px",i.style.height=se+"px",i.style.left=H(k,b,v.x,14,14)+"px",i.style.top=H(D,se,v.y,24,4)+"px"}const w=new ResizeObserver(f);w.observe(l);function y(){c&&(r.prepend(l),c.close(),c.remove(),c=void 0,f(),h?.focus({preventScroll:!0}))}h&&(h.onclick=()=>{if(!v||c)return;c=document.createElement("dialog"),c.className="pd-map-viewer";const k=t.name+" · 项目位置";c.setAttribute("aria-label",k),c.innerHTML='<header><h2></h2><button type="button" class="pd-icon-button" aria-label="关闭地图">'+Ie("x",16)+"</button></header>",c.querySelector("h2").textContent=k,c.querySelector("button").onclick=y,c.oncancel=D=>{D.preventDefault(),y()},e.closest("dialog").append(c),c.append(l),c.showModal(),f()});const u=async()=>{if(!e.open){S?.abort(),S=void 0;return}if(v||S||!n?.confirmed)return;const k=S=new AbortController;d.textContent="正在读取地图…";try{const D=await a.frame({city:t.city,province:t.province,center:n},k.signal);if(k.signal.aborted)return;const E=Ns(D),Y=on(D,n);if(!Y||!$a(D,Y)){d.textContent=n.crs!==D.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=E,await s.decode(),k.signal.aborted)return;v=Da(D,Y),m.style.left=v.x*100+"%",m.style.top=v.y*100+"%",Hs(l.querySelector("figcaption"),D),l.hidden=!1,h&&(h.disabled=!1),f(),d.textContent=""}catch{k.signal.aborted||(d.textContent="地图暂时无法加载，重新展开可重试。")}finally{S===k&&(S=void 0)}};return e.addEventListener("toggle",u),e.open&&u(),()=>{S?.abort(),e.removeEventListener("toggle",u),w.disconnect(),c&&(c.close(),c.remove()),h&&(h.onclick=null)}}function Yd(e,t,a,n,s,l,i,d){const m=_=>e.querySelector(_),h=m("[name=pAddr]"),r=m("#reg-places"),c=m("#reg-map"),v=m("[data-map-canvas]"),S=m("[data-map-image]"),f=m(".reg-map-pin"),w=m("[data-map-attribution]"),y=m("[data-map-toggle]"),u=m("[data-map-status]"),k=m("[data-search-status]"),D=e.querySelector("[data-map-keep-address]");let E=!1;const Y=()=>d?d.preview():t.location;let b,se=!1,H=[],x=-1,ie,ye,Ee,pe,Ce={x:.5,y:.5},Pe=1,Le=0,Te=0,qe=1,F=1;const N=(_,J,Q)=>Math.max(J,Math.min(Q,_)),G=_=>{k.textContent=_,k.hidden=!_};function X(){clearTimeout(ie),ye?.abort(),H=[],x=-1,r.hidden=!0,h.setAttribute("aria-expanded","false"),h.removeAttribute("aria-activedescendant"),G("")}function de(){if(!se||!b||!t.open||!v.clientWidth||!S.naturalWidth)return;const _=v.clientWidth,J=v.clientHeight,Q=Math.max(_/S.naturalWidth,J/S.naturalHeight)*Pe;qe=S.naturalWidth*Q,F=S.naturalHeight*Q,Le=N(_/2-Ce.x*qe,_-qe,0),Te=N(J/2-Ce.y*F,J-F,0),Ce={x:(_/2-Le)/qe,y:(J/2-Te)/F},Object.assign(S.style,{width:qe+"px",height:F+"px",left:Le+"px",top:Te+"px"});const fe=on(b,t.pending??Y());if(f.hidden=!$a(b,fe),fe&&!f.hidden){const ae=Da(b,fe);f.style.left=Le+ae.x*qe+"px",f.style.top=Te+ae.y*F+"px"}}function xe(){c.hidden=!t.open,y.setAttribute("aria-expanded",String(t.open)),m("[data-map-confirm]").disabled=!se||!$a(b,t.pending),m("[data-map-use-address]").hidden=!t.nearby||!$a(b,t.pending),D&&(D.hidden=!t.pending&&!t.needsReview),t.open&&se&&t.pending&&!$a(b,t.pending)&&(u.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Ve(_){Ee?.abort(),pe?.abort();const J=Ee=new AbortController;b=void 0,se=!1,S.hidden=!0,f.hidden=!0,w.hidden=!0,u.textContent="正在读取底图…",xe();try{if(!a)throw Error();const Q=await a.frame({...n(),center:_,zoom:t.zoom},J.signal);if(J.signal.aborted||i.aborted)return;const fe=Ns(Q);b=Q,Pe=1;const ae=on(Q,_);if(Ce=ae&&$a(Q,ae)?Da(Q,ae):{x:.5,y:.5},S.src=fe,await S.decode(),J.signal.aborted||i.aborted)return;se=!0,S.hidden=!1,Hs(w,Q);const be=Y();u.textContent=t.nearby||(t.pending?"请核对落点":be&&be.crs!==Q.crs&&on(Q,be)?"原位置已按底图配准显示，可重新选点。":be&&be.crs!==Q.crs?`当前坐标为 ${yo(be.crs)}，此底图为 ${yo(Q.crs)}。可重新选点。`:"点击地图选择位置"),de(),xe()}catch{if(J.signal.aborted||i.aborted)return;u.textContent="此范围的底图暂不可用，可保留手填地址。",xe()}}function ne(_){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},X(),t.open=!0,xe(),Ve(_??t.pending??Y())}function R(_){Ee?.abort(),pe?.abort(),t.open=!1,_&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,xe(),y.focus({preventScroll:!0})}async function Ze(_,J){t.pending=_,t.source=J,t.nearby=void 0,u.textContent="落点待确认",de(),xe(),pe?.abort();const Q=pe=new AbortController;try{const fe=await a?.reverse(_,Q.signal);if(Q.signal.aborted||i.aborted)return;t.nearby=fe?.address??fe?.label,se&&$a(b,t.pending)&&(u.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),xe()}catch{!Q.signal.aborted&&!i.aborted&&(u.textContent=se&&$a(b,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Me(_){const J=H[_];J&&(X(),On(J.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(J),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,On(J.point)?(ne(J.point),Ze(J.point,"search"),v.focus({preventScroll:!0})):(d?.invalidate(),t.open&&R(!1),xe(),h.focus()))}function C(){t.beforeMap=void 0,d?.invalidate(),X(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,pe?.abort(),t.open&&(Ee?.abort(),t.open=!1),xe()}h.addEventListener("compositionstart",()=>{E=!0,X()}),h.addEventListener("compositionend",()=>{E=!1,P()}),h.addEventListener("input",P);function P(){C();const _=h.value.trim();if(E||_.length<2||!a)return;const J=ye=new AbortController;ie=setTimeout(async()=>{try{const Q=await a.search(_,n(),J.signal);if(J.signal.aborted||i.aborted)return;H=Q.slice(0,8),r.replaceChildren(),x=-1,H.forEach((fe,ae)=>{const be=document.createElement("div");be.id="reg-place-"+ae,be.dataset.place=String(ae),be.setAttribute("role","option"),be.setAttribute("aria-selected","false"),be.textContent=fe.label,r.append(be)}),r.hidden=!H.length,h.setAttribute("aria-expanded",String(!!H.length)),G(H.length?"":"未找到候选，可保留手填地址。")}catch{!J.signal.aborted&&!i.aborted&&G("地址检索暂不可用，可保留手填地址。")}},250)}r.addEventListener("pointerdown",_=>_.preventDefault()),r.addEventListener("click",_=>{const J=_.target.closest("[data-place]");J&&Me(Number(J.dataset.place))}),h.addEventListener("blur",()=>X()),h.addEventListener("keydown",_=>{if(E||_.isComposing||_.keyCode===229||!H.length)return;if(_.key==="Enter"&&x>=0){_.preventDefault(),Me(x);return}if(!["ArrowDown","ArrowUp"].includes(_.key))return;_.preventDefault(),x=N(x+(_.key==="ArrowDown"?1:-1),0,H.length-1),Array.from(r.children).forEach((Q,fe)=>Q.setAttribute("aria-selected",String(fe===x)));const J=r.children[x];h.setAttribute("aria-activedescendant",J.id),J.scrollIntoView({block:"nearest"})}),y.onclick=()=>{t.open?R(!0):(ne(),v.focus({preventScroll:!0}))},m("[data-map-confirm]").onclick=()=>{if(!se||!t.pending||!$a(b,t.pending))return;const _=t.pending,J=t.location;(!J?.confirmed||!Vo(J,_))&&(t.location={..._,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),d?.reset(),t.needsReview=!1,R(!1)},m("[data-map-cancel]").onclick=()=>R(!0);function ee(){t.location=void 0,d?.reset(),t.needsReview=!1,R(!1),(e.querySelector("[data-manual-position] > summary")??h).focus()}m("[data-map-address-only]").onclick=ee,D&&(D.onclick=ee),m("[data-map-use-address]").onclick=()=>{t.nearby&&(h.value=t.nearby,l())};function me(_){!b||!se||(b.extentLabel?(Pe=N(Pe*2**_,1,8),de()):(t.zoom=N(t.zoom+_,3,18),Ve(Tn(b,Ce))))}e.querySelectorAll("[data-map-zoom]").forEach(_=>_.onclick=()=>me(Number(_.dataset.mapZoom)));let Fe;v.addEventListener("pointerdown",_=>{!se||_.button!==0||_.target.closest("button,a")||(v.setPointerCapture(_.pointerId),Fe={id:_.pointerId,x:_.clientX,y:_.clientY,start:{...Ce},moved:!1})}),v.addEventListener("pointermove",_=>{if(!Fe||_.pointerId!==Fe.id)return;const J=_.clientX-Fe.x,Q=_.clientY-Fe.y;Math.abs(J)+Math.abs(Q)>4&&(Fe.moved=!0),Fe.moved&&(Ce={x:Fe.start.x-J/qe,y:Fe.start.y-Q/F},de())}),v.addEventListener("pointercancel",()=>{Fe=void 0}),v.addEventListener("pointerup",_=>{if(!Fe||_.pointerId!==Fe.id||!b||!se)return;const J=Fe;if(Fe=void 0,J.moved){if(!b.extentLabel){const fe={x:J.start.x-(_.clientX-J.x)/qe,y:J.start.y-(_.clientY-J.y)/F};Ve(Tn(b,fe))}return}const Q=v.getBoundingClientRect();Ze(Tn(b,{x:N((_.clientX-Q.left-Le)/qe,0,1),y:N((_.clientY-Q.top-Te)/F,0,1)}),"map")}),v.addEventListener("keydown",_=>{if(_.target!==v||!b||!se)return;if(_.key==="Enter"||_.key===" "){_.preventDefault(),t.pending?m("[data-map-confirm]").focus():Ze(Tn(b,Ce),"map");return}const J=+(_.key==="ArrowRight")-+(_.key==="ArrowLeft"),Q=+(_.key==="ArrowDown")-+(_.key==="ArrowUp");if(J||Q){_.preventDefault();const fe=on(b,t.pending??Y()),ae=fe&&$a(b,fe)?Da(b,fe):Ce,be={x:N(ae.x+J*12/qe,0,1),y:N(ae.y+Q*12/F,0,1)};Ce=be,Ze(Tn(b,be),"map")}else(_.key==="+"||_.key==="-")&&(_.preventDefault(),me(_.key==="+"?1:-1))}),e.addEventListener("keydown",_=>{E||_.isComposing||_.keyCode===229||_.key!=="Escape"||r.hidden&&!t.open||(_.preventDefault(),_.stopPropagation(),r.hidden?R(!0):X())});const Xe=new ResizeObserver(de);return Xe.observe(v),i.addEventListener("abort",()=>{X(),Ee?.abort(),pe?.abort(),Xe.disconnect()},{once:!0}),t.open?ne():xe(),{regionChanged:C}}const za=(e,t,a=!1)=>'<button type="button" class="pacom-btn'+(a?" pacom-btn--primary":"")+'" data-sp="'+e+'">'+t+"</button>",_n=e=>e instanceof Error?e.message:"操作失败，请重试。";function Ur(e){const t=e.trim().split(/[\s,，、]+/).filter(Boolean);if(t.some(a=>!/^B([1-9]|10)$/i.test(a)))throw Error("请按 B1、B2 的格式填写楼层号。");return t.map(a=>-Number(a.slice(1)))}function Xd(e,t,a,n,s,l){const i=document.createElement("dialog");i.className="sp-dialog",i.setAttribute("aria-label","创建共用空间"),i.innerHTML='<form><h2>创建共用空间</h2><p class="sp-sub">'+o(t.name)+'</p><label>空间类型<select name="spaceKind" autofocus><option value="outdoor">室外区域</option><option value="shared-underground">共用地下空间</option></select></label><label>名称<input required maxlength="100" name="spaceName" value="室外区域"></label><label>用途<input name="usage" maxlength="120"></label><label hidden>地下楼层<input disabled name="levels" placeholder="例如 B1、B2"></label>'+(a.length?"<fieldset><legend>关联楼宇</legend>"+a.map(u=>'<label><input type="checkbox" name="building" value="'+o(u.id)+'">'+o(u.name)+"</label>").join("")+"</fieldset>":"")+'<p role="alert"></p><footer>'+za("cancel","取消")+'<button class="pacom-btn pacom-btn--primary" type="submit">创建</button></footer></form>',e.append(i),i.showModal();const d=i.querySelector("form"),m=d.querySelector("[name=spaceName]"),h=d.querySelector("[name=spaceKind]"),r=d.querySelector("[name=levels]");let c=m.value;h.onchange=()=>{const u=h.selectedOptions[0].text;(!m.value.trim()||m.value===c)&&(m.value=u),c=u,r.disabled=h.value==="outdoor",r.closest("label").hidden=r.disabled};let v=!1,S="",f="",w="";const y=()=>{i.close(),i.remove(),l.isConnected&&l.focus({preventScroll:!0})};i.oncancel=u=>{u.preventDefault(),v||y()},i.querySelector("[data-sp=cancel]").onclick=y,d.onsubmit=async u=>{if(u.preventDefault(),v)return;const k=d.querySelector("[role=alert]");k.textContent="";try{if(!w){const D=new FormData(d),E=m.value.trim();if(!E)throw m.focus(),Error("请填写空间名称。");const Y={kind:h.value==="outdoor"?"outdoor":"shared-underground",name:E,usage:String(D.get("usage")??"").trim(),relatedBuildingIds:D.getAll("building").map(String),levels:Ur(String(D.get("levels")??""))},b=JSON.stringify(Y);if(b!==S&&(f=crypto.randomUUID(),S=b),v=!0,d.inert=!0,w=await n({...Y,requestId:f}),!i.isConnected)return;for(const se of d.querySelectorAll("input,select"))se.disabled=!0;d.querySelector("[type=submit]").textContent="重新读取",d.querySelector("[data-sp=cancel]").textContent="关闭"}v=!0,d.inert=!0,await s(w),i.isConnected&&y()}catch(D){k.textContent=(w?"空间已创建。":"")+_n(D)}finally{d.inert=!1,v=!1}}}function Jd(e,t,a){if(e.kind==="shared-underground"&&!t)return a?za("levels",Ie("plus",16)+" 添加地下楼层"):"";const n=Vi(e,t||void 0),s=n.draft??n.current;return'<section class="sp-sheet" data-sheet-version="'+(s?.planVersion??0)+'">'+(s?'<div class="sp-sheet-heading"><h3>'+o(s.fileName)+"</h3><span>"+(n.draft?"独立预览 · 待校准":"已校准 · V"+s.planVersion)+'</span></div><div class="sp-preview"><img alt="图纸独立预览" src="'+o(s.imageUrl)+'"><span class="sp-preview-status" role="status" hidden>图纸暂时无法读取，可打开原图重试。</span><div class="sp-points"></div></div>'+(n.current&&n.draft?'<p class="sp-sub">园区地图继续使用已校准的 V'+n.current.planVersion+"。</p>":""):"")+'<div class="sp-buttons">'+(s?za("original","查看原图"):"")+(a?za("upload",Ie("upload",16)+(s?" 更换图纸":" 上传图纸"))+(n.draft?za("calibrate","校准位置",!0)+za("discard","放弃待校准图"):"")+(e.kind==="outdoor"?za("boundary",e.boundary?.length?"编辑边界":"绘制边界"):""):"")+'</div><input type="file" aria-label="选择空间图纸" accept="image/png,image/jpeg,image/webp" hidden><p role="alert"></p></section>'}function Qd(e,t,a,n){const s=document.createElement("dialog");s.className="sp-original",s.setAttribute("aria-label","图纸原图"),s.innerHTML='<header><h2></h2><button type="button" class="pacom-btn" data-size disabled>原始尺寸</button><button type="button" class="pacom-btn" data-close>关闭</button></header><div class="sp-original-viewport" role="region" aria-label="图纸浏览区" tabindex="0"><img hidden><div class="sp-original-state"><span role="status"></span><button type="button" class="pacom-btn" data-retry hidden>重试</button></div></div>',s.querySelector("h2").textContent=t.fileName;const l=s.querySelector(".sp-original-viewport"),i=l.querySelector("img");i.alt=t.fileName;const d=s.querySelector("[data-size]"),m=l.querySelector(".sp-original-state"),h=m.querySelector("[role=status]"),r=m.querySelector("[data-retry]");i.onload=()=>{if(!s.open||n.aborted)return;m.hidden=!0,i.hidden=!1,d.disabled=!1;const S=e.querySelector(".sp-preview img");S?.complete&&!S.naturalWidth&&(S.src=t.imageUrl)},i.onerror=()=>{h.textContent="图纸暂时无法读取，请重试或重新打开资料。",r.hidden=!1};const c=()=>{h.textContent="正在读取图纸…",r.hidden=!0,m.hidden=!1,i.hidden=!0,d.disabled=!0,i.src=t.imageUrl};r.onclick=()=>{l.focus({preventScroll:!0}),c()},d.onclick=()=>{const S=l.toggleAttribute("data-native");d.textContent=S?"适应窗口":"原始尺寸",S&&l.scrollTo((l.scrollWidth-l.clientWidth)/2,(l.scrollHeight-l.clientHeight)/2),l.focus({preventScroll:!0})};const v=()=>{n.removeEventListener("abort",v),s.close(),s.remove(),a.isConnected&&a.focus({preventScroll:!0})};s.querySelector("[data-close]").onclick=v,s.oncancel=S=>{S.preventDefault(),S.stopPropagation(),v()},s.onclick=S=>{if(S.target!==s)return;const f=s.getBoundingClientRect();(S.clientX<f.left||S.clientX>f.right||S.clientY<f.top||S.clientY>f.bottom)&&v()},n.addEventListener("abort",v,{once:!0}),e.append(s),s.showModal(),c()}function ep(e,t,a,n,s,l,i){const d=new AbortController,m=a||void 0,h=b=>e.querySelector(b),r=(b,se)=>{const H=h('[data-sp="'+b+'"]');H&&(H.onclick=se)},c=e.querySelector(".sp-sheet");let v=!1;async function S(b){if(v||!e.isConnected)return;v=!0,e.setAttribute("aria-busy","true");const se=e.querySelector(".sp-edit [role=alert]")??e.querySelector(".sp-sheet>[role=alert],.sp-levels [role=alert]");try{await l(b)}catch(H){se&&(se.textContent=_n(H))}finally{v=!1,e.removeAttribute("aria-busy")}}if(r("levels",()=>{if(h(".sp-levels"))return;const b=document.createElement("form");b.className="sp-levels",b.innerHTML='<label>地下楼层<input name="levels" required placeholder="例如 B3、B4"></label><p role="alert"></p><button class="pacom-btn" type="submit">添加</button>',e.append(b),b.querySelector("input").focus(),b.onsubmit=se=>{se.preventDefault();try{S({op:"levels",levels:Ur(b.querySelector("input").value)})}catch(H){b.querySelector("[role=alert]").textContent=_n(H)}}}),!c)return()=>d.abort();const f=Vi(t,m),w=f.draft??f.current,y=h("[data-sp=original]");w&&y&&(y.onclick=()=>Qd(e,w,y,d.signal));const u=c.querySelector(".sp-preview img"),k=c.querySelector(".sp-preview-status");if(u&&k){const b=()=>{const se=u.complete&&!u.naturalWidth;u.hidden=se,k.hidden=!se,c.querySelector(".sp-points").hidden=se};u.addEventListener("load",b,{signal:d.signal}),u.addEventListener("error",b,{signal:d.signal}),b()}const D=f.draft,E=c.querySelector("input");if(r("upload",()=>E.click()),E.oncancel=()=>h("[data-sp=upload]")?.focus(),E.onchange=async()=>{const b=E.files?.[0];if(!b||v)return;const se=c.querySelector("[role=alert]");try{if(b.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const H=await Xi(b),x=new Image;x.src=H,await x.decode(),d.signal.aborted||await S({op:"upload",floorId:m,fileName:b.name,imageUrl:H,widthPx:x.naturalWidth,heightPx:x.naturalHeight})}catch(H){se.textContent=_n(H)}finally{E.value=""}},r("discard",()=>void S({op:"discard",floorId:m})),m&&f.current&&!D&&i){const b=c.querySelector(".sp-preview img");i(m).then(se=>{if(d.signal.aborted)return;const H=c.querySelector(".sp-points"),x=se.flatMap(Ee=>{const pe=Ee.planPoint&&qc(f,Ee.planPoint.planVersion,Ee.planPoint);return pe?[{pt:pe,name:Ee.name}]:[]});function ie(){const Ee=Math.min(b.clientWidth/(b.naturalWidth||1),b.clientHeight/(b.naturalHeight||1)),pe=b.naturalWidth*Ee,Ce=b.naturalHeight*Ee;H.style.inset="auto",H.style.left=(b.clientWidth-pe)/2+"px",H.style.top=(b.clientHeight-Ce)/2+"px",H.style.width=pe+"px",H.style.height=Ce+"px"}H.innerHTML=x.map(({pt:Ee,name:pe})=>'<span class="sp-device" role="img" aria-label="'+o(pe)+'" title="'+o(pe)+'" style="left:'+100*Ee.x+"%;top:"+100*Ee.y+'%"></span>').join("");const ye=new ResizeObserver(ie);ye.observe(b),b.addEventListener("load",ie,{signal:d.signal}),ie(),d.signal.addEventListener("abort",()=>ye.disconnect(),{once:!0})}).catch(()=>{d.signal.aborted||(c.querySelector("[role=alert]").textContent="本层设备点位暂不可读取。")})}function Y(b){if(e.querySelector(".sp-edit"))return;const se=D;if(!b&&!se)return;const H=document.createElement("form");H.className="sp-edit",e.classList.add("sp-editing"),c.hidden=!0,H.innerHTML="<h3>"+(b?"绘制室外边界":"校准位置")+'</h3><p class="sp-sub">'+(b?"按边界顺序选点，可直接输入测绘坐标。":"先在图纸上选点，再选择园区对应位置或填入测绘坐标。至少三个控制点和一个独立检查点。")+'</p><div class="sp-panels">'+(b?"":'<figure><figcaption>图纸</figcaption><div class="sp-image"><img alt="校准图纸" src="'+o(se.imageUrl)+'"></div></figure>')+'<figure><figcaption>园区位置</figcaption><div class="sp-image sp-reference"><span>正在读取园区底图…</span></div><small class="sp-credit"></small></figure></div><div class="sp-fields">'+(b?"":'<label>图上 X（%）<input name="x" type="number" min="0" max="100" step="any"></label><label>图上 Y（%）<input name="y" type="number" min="0" max="100" step="any"></label>')+'<label>经度<input name="lng" type="number" step="any"></label><label>纬度<input name="lat" type="number" step="any"></label><label>坐标系<select name="crs"><option>CGCS2000</option><option>WGS84</option></select></label>'+(b?"":'<label>点类型<select name="role"><option value="control">控制点</option><option value="check">检查点</option></select></label>')+za("add","添加点")+'</div><ol class="sp-pair-list"></ol>'+(b?"":'<label class="sp-tolerance">允许误差（m）<input name="tolerance" type="number" step="any" min="0" placeholder="按项目测量要求填写"></label>')+'<p role="status"></p><p role="alert"></p><footer>'+za("cancel-edit","取消")+(b?"":za("verify","检查偏差"))+'<button type="submit" class="pacom-btn pacom-btn--primary">'+(b?"保存边界":"确认校准")+"</button></footer>",e.append(H);const x=de=>H.elements.namedItem(de),ie=H.querySelector("[role=alert]"),ye=H.querySelector("[role=status]");let Ee;const pe=b?(t.boundary??[]).map(de=>({ground:de,image:{x:0,y:0},check:!1})):[];pe[0]&&(x("crs").value=pe[0].ground.crs);const Ce=H.querySelector("ol");function Pe(){Ce.innerHTML=pe.map((ne,R)=>"<li>"+(b?"顶点":ne.check?"检查点":"控制点")+" "+(R+1)+"<span>"+ne.ground.lng.toFixed(6)+"°, "+ne.ground.lat.toFixed(6)+'°</span><button type="button" data-remove="'+R+'" aria-label="移除第 '+(R+1)+' 个点">'+Ie("x",14)+"</button></li>").join("");for(const ne of H.querySelectorAll(".sp-dot"))ne.remove();const de=H.querySelector(".sp-panels figure:first-child .sp-image"),xe=H.querySelector(".sp-reference"),Ve=(ne,R,Ze)=>{const Me=ne.querySelector("img");if(!Me?.naturalWidth)return;const C=Math.min(ne.clientWidth/Me.naturalWidth,ne.clientHeight/Me.naturalHeight),P=Me.naturalWidth*C,ee=Me.naturalHeight*C,me=document.createElement("span");me.className="sp-dot",me.textContent=String(Ze+1),me.style.left=(ne.clientWidth-P)/2+P*R.x+"px",me.style.top=(ne.clientHeight-ee)/2+ee*R.y+"px",ne.append(me)};pe.forEach((ne,R)=>{!b&&de&&Ve(de,ne.image,R),Ee&&ne.ground.crs===Ee.crs&&Ve(xe,Da(Ee,ne.ground),R)})}const Le=new AbortController;d.signal.addEventListener("abort",()=>Le.abort(),{once:!0});const Te=H.querySelector(".sp-reference");s?s.frame({purpose:"directory",center:n.location,province:n.province,city:n.city},Le.signal).then(async de=>{const xe=new Image;xe.alt="园区定位底图",xe.src=Ns(de),await xe.decode(),!Le.signal.aborted&&(Ee=de,Te.replaceChildren(xe),Hs(H.querySelector(".sp-credit"),de),Pe())}).catch(()=>{Le.signal.aborted||(Te.textContent="底图暂不可用，请输入测绘坐标。")}):Te.textContent="请输入测绘坐标。";const qe=new ResizeObserver(Pe);qe.observe(Te),Le.signal.addEventListener("abort",()=>qe.disconnect(),{once:!0}),H.addEventListener("click",de=>{const xe=de.target,Ve=xe.closest(".sp-image"),ne=Ve?.querySelector("img");if(Ve&&ne?.naturalWidth){const Ze=Ve.getBoundingClientRect(),Me=Math.min(Ze.width/ne.naturalWidth,Ze.height/ne.naturalHeight),C=ne.naturalWidth*Me,P=ne.naturalHeight*Me,ee={x:(de.clientX-Ze.left-(Ze.width-C)/2)/C,y:(de.clientY-Ze.top-(Ze.height-P)/2)/P};if(ee.x<0||ee.x>1||ee.y<0||ee.y>1)return;if(Ve===Te&&Ee){const me=Tn(Ee,ee);x("lng").value=me.lng.toFixed(8),x("lat").value=me.lat.toFixed(8),x("crs").value=me.crs}else b||(x("x").value=(ee.x*100).toFixed(4),x("y").value=(ee.y*100).toFixed(4))}const R=xe.closest("[data-remove]");R&&(pe.splice(Number(R.dataset.remove),1),Pe(),ye.textContent="")});const F=de=>{if(!x(de).value.trim())throw Error("请补齐本组点位。");return Number(x(de).value)};H.querySelector("[data-sp=add]").onclick=()=>{try{const de={lng:F("lng"),lat:F("lat"),crs:x("crs").value};if(!Ac(de)||pe.some(Ve=>Ve.ground.crs!==de.crs))throw Error("请核对经纬度并使用同一坐标系。");const xe=b?{x:0,y:0}:{x:F("x")/100,y:F("y")/100};if(xe.x<0||xe.x>1||xe.y<0||xe.y>1)throw Error("图上坐标应在 0 至 100% 之间。");pe.push({ground:de,image:xe,check:!b&&x("role").value==="check"});for(const Ve of b?["lng","lat"]:["x","y","lng","lat"])x(Ve).value="";!b&&pe.filter(Ve=>!Ve.check).length>=3&&(x("role").value="check"),Pe(),ie.textContent="",ye.textContent=""}catch(de){ie.textContent=_n(de)}};const N=()=>{const de=H.querySelector(".sp-image img");return{widthPx:se.widthPx||de?.naturalWidth||0,heightPx:se.heightPx||de?.naturalHeight||0}},G=()=>{const{widthPx:de,heightPx:xe}=N(),Ve=Mc(de,xe,pe,F("tolerance"));ye.textContent="最大偏差 "+Ve.maxErrorM.toFixed(2)+" m，符合本次允许误差。",ie.textContent=""},X=H.querySelector("[data-sp=verify]");X&&(X.onclick=()=>{try{G()}catch(de){ye.textContent="",ie.textContent=_n(de)}}),H.onsubmit=de=>{de.preventDefault();try{b||G(),S(b?{op:"boundary",vertices:pe.map(xe=>xe.ground)}:{op:"calibrate",floorId:m,planVersion:se.planVersion,...N(),pairs:pe,toleranceM:F("tolerance")})}catch(xe){ie.textContent=_n(xe)}},H.querySelector("[data-sp=cancel-edit]").onclick=()=>{Le.abort(),H.remove(),c.hidden=!1,e.classList.remove("sp-editing"),h("[data-sp="+(b?"boundary":"calibrate")+"]")?.focus()},Pe(),H.querySelector("input")?.focus()}return r("calibrate",()=>Y(!1)),r("boundary",()=>Y(!0)),()=>d.abort()}function Wr(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(r=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),r&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const r=s.getBoundingClientRect(),{width:c,height:v}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-c-8,r.right-c))+"px",n.style.top=Math.max(8,Math.min(innerHeight-v-8,r.bottom+v+14<innerHeight?r.bottom+6:r.top-v-6))+"px"}function d(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function m(r,c){l();const v=document.getElementById(r.getAttribute("aria-controls")??"");if(!v||!e.contains(v))return;n=v,s=r,r.setAttribute("aria-expanded","true"),n.showPopover(),i();const S=d();(c==="first"?S[0]:c==="last"?S.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",r=>{const c=r.target.closest("[data-project-more],[data-space-create-menu]");c?c===s?l(!0):m(c,r.detail===0?"first":void 0):r.target.closest("[role=menuitem]")&&l()},a);const h=r=>{const c=r.target;n&&!n.contains(c)&&!s?.contains(c)&&l()};return document.addEventListener("pointerdown",h,{...a,capture:!0}),document.addEventListener("focusin",h,a),e.addEventListener("keydown",r=>{const c=r.target.closest("[data-project-more],[data-space-create-menu]");if(c&&(r.key==="ArrowDown"||r.key==="ArrowUp")){r.preventDefault(),r.stopPropagation(),m(c,r.key==="ArrowUp"?"last":"first");return}if(!n)return;if(r.key==="Escape"){r.preventDefault(),r.stopPropagation(),l(!0);return}if(r.key==="Tab"){l(!0);return}const v=d(),S=v.indexOf(document.activeElement),f={ArrowDown:(S+1)%v.length,ArrowUp:S<=0?v.length-1:S-1,Home:0,End:v.length-1}[r.key];f!==void 0&&(r.preventDefault(),r.stopPropagation(),v[f]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}const zi=38*Math.PI/180,yi=(e,t,a)=>Math.min(Math.max(e,t),a);function Oi(e,t,a){return{x:t,y:e.tilted?a/Math.cos(zi):a}}function zo(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(zi)-n*t.scale*Math.sin(zi):l;return{x:e.width/2+s,y:e.height/2+i}}function vo(e,t){const a=Oi(e,e.width/2,-e.height/2),n=Oi(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=yi(t.scale,l,Math.max(l*6,3));return{scale:i,x:yi(t.x,s/i,e.imageWidth-s/i),y:yi(t.y,-a.y/i,e.imageHeight-n.y/i)}}function tp(e,t,a=0){if(!t.length)return vo(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(f=>f.x),s=t.map(f=>f.y),l=Math.min(...n),i=Math.max(...n),d=Math.min(...s),m=Math.max(...s),h=Math.min(.65*e.width,Math.max(1,e.width-a-24)),r=Math.min(h/Math.max(1,i-l),.53*e.height/Math.max(1,m-d),2),c=vo(e,{x:(l+i)/2,y:(d+m)/2,scale:r}),S=e.width/2+(i-c.x)*c.scale-(e.width-a);return S<=0?c:vo(e,{...c,x:c.x+S/c.scale})}function ap(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(d=>[d,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const d=i.footprint;if(!d.length||!d.every(k=>k&&$a(e,{lng:k.lng,lat:k.lat,crs:k.crs??e.crs})))continue;const m=d.map(k=>Da(e,{...k,crs:e.crs})),h=m[m.length-1];h.x===m[0].x&&h.y===m[0].y&&m.pop();let r=1/0,c=-1/0,v=1/0,S=-1/0;for(const k of m)r=Math.min(r,k.x),c=Math.max(c,k.x),v=Math.min(v,k.y),S=Math.max(S,k.y);if(!(c>r&&S>v)||!Fc(m.map(k=>({x:(k.x-r)/(c-r),y:(k.y-v)/(S-v)}))))continue;const f=d.reduce((k,D)=>k+D.lat,0)/d.length,w=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(f*Math.PI/180);if(!(w>0))continue;const y=m.map(k=>({x:k.x*t,y:k.y*a})),u=i.heightMeters*t/w;Number.isFinite(u)&&l.push({base:y,height:u,depth:S*a})}return l.sort((i,d)=>i.depth-d.depth)}function np(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,d){const m=document.createElementNS("http://www.w3.org/2000/svg","polygon");m.setAttribute("class",d),m.setAttribute("points",i.map(h=>h.x+","+h.y).join(" ")),s.append(m)}for(const i of t){const d=i.base.map(r=>zo(a,n,r)),m=i.base.map(r=>zo(a,n,r,i.height)),h=i.base.map((r,c)=>{const v=(c+1)%i.base.length;return{depth:r.y+i.base[v].y,points:[d[c],d[v],m[v],m[c]]}});for(const r of h.sort((c,v)=>c.depth-v.depth))l(r.points,"wall");l(m,"roof")}e.replaceChildren(s)}const op=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}];function sp(e,t,a,n){const s=e.querySelector(".map-plan-layer"),l=t.flatMap(v=>v.floors.map(S=>({id:S.id,name:S.name,space:v}))),i=[];for(const v of t){const S=v.kind==="outdoor"?[void 0]:v.floors.map(f=>f.id);for(const f of S){const w=Vi(v,f).current;w?.calibration&&i.push({space:v,floor:f,drawing:w})}}i.some(v=>v.floor===a.plane)||delete a.plane;const d=v=>op.map(S=>_c(Dc(v.drawing),S)),m=i.flatMap(d),h=e.querySelector(".sp-map-plane");let r;if(l.length){const v=new Set(l.map(f=>f.space.id)).size>1;h.innerHTML='<select aria-label="地图显示层"><option value="">地表</option>'+l.map(f=>'<option value="'+o(f.id)+'">'+o(v?f.name+" · "+f.space.name:f.name)+"</option>").join("")+"</select>";const S=h.querySelector("select");S.value=a.plane??"",S.onchange=()=>{const f=l.find(y=>y.id===S.value),w=f&&i.find(y=>y.floor===f.id);if(f&&(!w||r&&!d(w).every(y=>r(y)))){S.value=a.plane??"";const y=document.createElement("button");y.type="button",y.hidden=!0,y.dataset.showSpace=f.space.id,y.dataset.spaceFloor=f.id,e.append(y),y.click(),y.remove();return}a.plane=f?.id,n()}}else h.hidden=!0;function c(v){r=v,e.toggleAttribute("data-underground",!!a.plane);const S=new Map([...s.querySelectorAll(":scope > g")].map(w=>[w.dataset.space,w])),f="http://www.w3.org/2000/svg";for(const w of i.filter(y=>y.floor===a.plane)){const y=w.floor??w.space.id,u=d(w).map(v);if(!u.every(H=>!!H))continue;const[k,D,E]=u;let Y=S.get(y);if(!Y){Y=document.createElementNS(f,"g"),Y.dataset.space=y;const H=document.createElementNS(f,"image");if(H.dataset.space=y,H.setAttribute("width","1"),H.setAttribute("height","1"),H.setAttribute("preserveAspectRatio","none"),H.setAttribute("aria-label",w.drawing.fileName),H.setAttribute("href",w.drawing.imageUrl),Y.append(H),s.append(Y),!w.floor&&w.space.boundary?.length){const x=document.createElementNS(f,"clipPath");x.id="clip-"+crypto.randomUUID(),x.append(document.createElementNS(f,"polygon")),Y.prepend(x),Y.setAttribute("clip-path","url(#"+x.id+")")}}const b=Y.querySelector("image"),se=Y.querySelector("polygon");if(se){const H=w.space.boundary.map(v);se.setAttribute("points",H.every(x=>!!x)?H.map(x=>x.x+","+x.y).join(" "):"")}S.delete(y),b.setAttribute("transform","matrix("+[D.x-k.x,D.y-k.y,E.x-k.x,E.y-k.y,k.x,k.y].join(" ")+")"),b.setAttribute("opacity",w.floor?"0.94":"0.68")}for(const w of S.values())w.remove()}return{reference:m,paint:c,fitPoints(v){return m.flatMap(S=>{const f=on(v,S);return f?[Da(v,f)]:[]})}}}function ip(e){const t=e[0];if(!t)return;const a=e.filter(c=>c.crs===t.crs),n=a.map(c=>c.lng),s=a.map(c=>c.lat),l=(Math.max(...n)+Math.min(...n))/2,i=(Math.max(...s)+Math.min(...s))/2,d=Math.cos(i*Math.PI/180),m=Math.max(25e-5,(Math.max(...n)-Math.min(...n))*d/2,(Math.max(...s)-Math.min(...s))/2)*1.5,h=document.createElement("canvas");h.width=h.height=1024;const r=h.getContext("2d");r.fillStyle="#fafafa",r.fillRect(0,0,1024,1024),r.strokeStyle="#d9ddde";for(let c=0;c<=1024;c+=64)r.beginPath(),r.moveTo(c,0),r.lineTo(c,1024),r.moveTo(0,c),r.lineTo(1024,c),r.stroke();return{crs:t.crs,projection:"web-mercator",bounds:{west:l-m/d,east:l+m/d,north:i+m,south:i-m},imageUrl:h.toDataURL(),attribution:"园区坐标网",attributionUrl:""}}function lp(e,t,a,n,s,l,i=[]){const d=t.length?Zo(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",m=i.filter(_=>_.boundary&&_.boundary.length>=3&&_.boundary.every(J=>Bn(J)&&Ua(J.crs))),h=t.filter(_=>{const J=Yt(_);return J.location?.confirmed&&Bn(J.location)&&Ua(J.location.crs)}),r=(_,J,Q)=>`<button type="button" data-map-tool="${_}" aria-label="${J}">${Q}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${d}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <svg class="map-plan-layer" aria-label="已校准空间图纸"></svg><div class="map-gesture" tabindex="0" role="group" aria-label="${d}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="项目直属空间边界"></svg><div class="map-markers"></div><label class="sp-map-plane"></label>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${r("layer","切换底图",Ie("map"))}</div>
        <div role="group" aria-label="地图视角">${r("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${r("fit","显示全部"+d,Ie("scan"))}${r("in","放大",Ie("plus"))}${r("out","缩小",Ie("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const c=e.querySelector("figure"),v=c.querySelector(".map-ground"),S=c.querySelector(".map-buildings"),f=c.querySelector(".map-gesture"),w=c.querySelector(".map-spaces"),y=m.map(_=>{const J=document.createElementNS("http://www.w3.org/2000/svg","polygon");return J.setAttribute("role","button"),J.setAttribute("aria-label",_.name),J.dataset.showSpace=_.id,J.style.display="none",J.addEventListener("keydown",Q=>{(Q.key==="Enter"||Q.key===" ")&&(Q.preventDefault(),J.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),w.append(J),{space:_,shape:J,points:[]}}),u=c.querySelector(".map-markers"),k=c.querySelector(".catalog-map-tools"),D=c.querySelector("[role=status]"),E=c.querySelector("[data-map-retry]"),Y=c.querySelector("figcaption"),b=new AbortController,se={signal:b.signal};let H,x,ie,ye,Ee=!0,pe=[],Ce=n.layer??"street",Pe=[],Le,Te,qe=0,F=l;const N=sp(c,i,n,()=>{xe(),s(),C(),Ze()}),G=[...m.flatMap(_=>_.boundary),...N.reference],X=_=>c.querySelector(`[data-map-tool="${_}"]`);function de(){return{width:c.clientWidth,height:c.clientHeight,imageWidth:x?.naturalWidth??1,imageHeight:x?.naturalHeight??1,tilted:!n.plane&&!!n.view3d&&pe.length>0}}function xe(_=!1){clearTimeout(qe);const J=Te;Le?.remove(),Le=void 0,Te=void 0,J?.setAttribute("aria-expanded","false"),_&&J?.isConnected&&J.focus({preventScroll:!0})}function Ve(){if(!Le||!Te)return;const _=c.getBoundingClientRect(),J=Te.getBoundingClientRect(),Q=Math.min(_.width-Le.offsetWidth-8,Math.max(8,J.left-_.left+J.width/2-Le.offsetWidth/2)),fe=J.top-_.top-Le.offsetHeight-5;Le.style.left=Math.max(8,Q)+"px",Le.style.top=Math.max(8,Math.min(_.height-Le.offsetHeight-26,fe>=8?fe:J.bottom-_.top+5))+"px"}function ne(_,J,Q=!1){Te!==_&&xe(),clearTimeout(qe),Te=_,_.setAttribute("aria-expanded","true"),Le||(Le=document.createElement("aside"),Le.className="catalog-popup",Le.setAttribute("aria-label",d+"摘要"),c.append(Le),Le.onpointerenter=()=>clearTimeout(qe),Le.onpointerleave=fe=>{fe.pointerType==="mouse"&&R()}),Le.innerHTML=(J.length===1?Fr(J[0],"map"):"<h4>同一位置的"+d+"</h4>"+J.map(Yt).map(fe=>`<button type="button" data-map-choice="${o(fe.id)}">${o(fe.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${d}摘要">${Ie("x",14)}</button>`,Le.querySelector(".map-close").onclick=()=>xe(!0);for(const fe of Le.querySelectorAll("[data-map-choice]"))fe.onclick=()=>{const ae=J.find(be=>Yt(be).id===fe.dataset.mapChoice);ae&&ne(_,[ae],!0)};Ve(),Q&&Le.querySelector("button")?.focus({preventScroll:!0})}function R(){clearTimeout(qe),qe=window.setTimeout(()=>{!Le?.matches(":hover,:focus-within")&&!Te?.matches(":hover,:focus-visible")&&!Le?.querySelector(":popover-open")&&xe()},220)}function Ze(){if(!x||!ie)return;const _=de();if(!_.width||!_.height)return;const J=c.getBoundingClientRect();if(Ee||!ye){const ae=Pe.find(O=>!O.pin.hidden)?.pin.offsetWidth||44,be=J.right-k.getBoundingClientRect().left+ae/2+4;ye=tp(_,[...Pe.map(O=>O.point),...y.flatMap(O=>O.points),...N.fitPoints(ie).map(O=>({x:O.x*_.imageWidth,y:O.y*_.imageHeight}))],be)}else ye=vo(_,ye);const Q=ye;np(S,pe,_,Q),N.paint(ae=>{const be=on(ie,ae);if(!be)return;const O=Da(ie,be);return zo(_,Q,{x:O.x*_.imageWidth,y:O.y*_.imageHeight})});for(const{shape:ae,points:be}of y)be.length&&ae.setAttribute("points",be.map(O=>{const A=zo(_,Q,O);return A.x+","+A.y}).join(" "));v.style.transform=_.tilted?"rotateX(38deg)":"none",x.style.width=_.imageWidth*Q.scale+"px",x.style.height=_.imageHeight*Q.scale+"px",x.style.left=_.width/2-Q.x*Q.scale+"px",x.style.top=_.height/2-Q.y*Q.scale+"px";const fe=[...c.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(ae=>!ae.hasAttribute("hidden")).map(ae=>ae.getBoundingClientRect());for(const ae of Pe){const{x:be,y:O}=zo(_,Q,ae.point),A=ae.pin;A.style.left=be+"px",A.style.top=O+"px",A.hidden=be<0||O<0||be>_.width||O>_.height,A.hidden||fe.push(A.getBoundingClientRect())}for(const{pin:ae}of Pe){const be=ae.querySelector(".map-marker-name");if(be.hidden=ae.hidden,be.hidden)continue;let O=!1;for(const A of["right","left","above","below"]){be.dataset.side=A;const ue=be.getBoundingClientRect();if(ue.left>=J.left+3&&ue.right<=J.right-3&&ue.top>=J.top+3&&ue.bottom<=J.bottom-3&&!fe.some(T=>ue.left<T.right&&ue.right>T.left&&ue.top<T.bottom&&ue.bottom>T.top)){fe.push(ue),O=!0;break}}be.hidden=!O}Te?.hidden?xe():Ve(),X("in").disabled=vo(_,{...Q,scale:Q.scale*1.4}).scale-Q.scale<1e-5,X("out").disabled=Q.scale-vo(_,{...Q,scale:Q.scale/1.4}).scale<1e-5}function Me(){if(Pe=[],u.replaceChildren(),!ie||!x)return;for(const J of y){const Q=J.space.boundary.map(fe=>on(ie,fe));J.points=Q.every(fe=>fe&&$a(ie,fe))?Q.map(fe=>{const ae=Da(ie,fe);return{x:ae.x*x.naturalWidth,y:ae.y*x.naturalHeight}}):[],J.shape.style.display=J.points.length?"":"none",J.shape.setAttribute("tabindex",J.points.length?"0":"-1")}const _=new Map;for(const J of h){const Q=on(ie,Yt(J).location);if(!Q||!$a(ie,Q))continue;const fe=Q.lng+","+Q.lat,ae=_.get(fe);ae?ae.items.push(J):_.set(fe,{items:[J],point:Da(ie,Q)})}for(const{items:J,point:Q}of _.values()){const fe=Yt(J[0]),ae=document.createElement("button");ae.type="button",ae.className="map-marker",ae.dataset.pin=fe.id,ae.setAttribute("aria-expanded","false"),ae.setAttribute("aria-label","查看"+J.map(be=>Yt(be).name).join("、")+"的"+d+"摘要"),ae.innerHTML=Ie("map-pin",20)+`<span class="map-marker-name">${o(J.length===1?fe.name:J.length+" 个"+d)}</span>`,ae.onpointerenter=be=>{be.pointerType==="mouse"&&ae!==Te&&!Le?.matches(":focus-within")&&ne(ae,J)},ae.onpointerleave=be=>{be.pointerType==="mouse"&&R()},ae.onclick=be=>ne(ae,J,be.detail===0),Pe.push({items:J,pin:ae,point:{x:Q.x*x.naturalWidth,y:Q.y*x.naturalHeight}}),u.append(ae)}}function C(){const _=X("layer"),J=ie?ie.layer??"street":Ce,Q=J==="satellite",fe=Q?"卫星影像":"标准地图",ae=Q?"标准地图":"卫星影像",be=ie?`当前${fe}，切换到${ae}`:`${fe}${H?"加载中":"未加载"}，切换到${ae}`;_.dataset.layer!==J&&(_.innerHTML=Ie(Q?"satellite":"map"),_.dataset.layer=J),_.setAttribute("aria-label",be),_.setAttribute("aria-disabled",String(!!H||!a||!h.length&&!m.length&&!N.reference.length));const O=X("camera"),A=!n.plane&&!!n.view3d&&pe.length>0;O.textContent=A?"3D":"2D",O.setAttribute("aria-label",A?"当前 3D，切换到 2D":pe.length?"当前 2D，切换到 3D":"地图视角 2D"),O.setAttribute("aria-disabled",String(!!n.plane||!pe.length)),O.disabled=!x}async function P(_=Ce){H?.abort();const J=H=new AbortController;Ce=_;const Q=h.find(fe=>Yt(fe).id===n.selectedId)??h[0];if(xe(),E.hidden=!0,x||(X("in").disabled=X("out").disabled=X("fit").disabled=!0),C(),!a&&!G.length||!Q&&!G.length){H=void 0,C(),D.textContent=h.length||m.length?"地图服务暂不可用，可在卡片或列表中查看。":"当前"+d+"没有已确认的可用位置。";return}D.textContent="正在读取地图…";try{const fe=Q?Yt(Q).location:m[0]?.boundary?.[0]??N.reference[0],ae=[...h.map(W=>Yt(W).location),...G],be=ae.filter(W=>W.crs===fe.crs),O=be.map(W=>W.lng),A=be.map(W=>W.lat),ue={west:Math.min(...O),east:Math.max(...O),south:Math.min(...A),north:Math.max(...A)};let T,te=!1;try{if(!a)throw Error("缺少底图服务");T=await a.frame({province:Q?.project.province,city:Q?.project.city,center:fe,bounds:ue,referencePoints:ae,purpose:"directory",layer:_},J.signal)}catch(W){if(J.signal.aborted||x||_==="satellite")throw W;const re=ip(G);if(!re)throw W;T=re,te=!0}if(J.signal.aborted)return;if((T.layer??"street")!==_)throw Error("服务返回的图层与所选图层不符。");const De=new Image;if(De.alt=_==="satellite"?"项目卫星影像":"项目标准地图",De.draggable=!1,De.src=te?T.imageUrl:Ns(T),te&&(De.alt="园区坐标网"),await De.decode(),J.signal.aborted)return;const ct=ie,Je=x,nt=ye,j=ap(T,De.naturalWidth,De.naturalHeight,t);if(x=De,ie=T,pe=j,v.replaceChildren(De),te?(Y.hidden=!1,Y.textContent="园区坐标网 · 地理底图未加载"):Hs(Y,T),n.view3d&&!pe.length&&(n.view3d=!1),n.layer=_,s(),xe(),Pe=[],u.replaceChildren(),!Ee&&ct&&Je&&nt&&ct.crs===T.crs){const W=Da(T,Tn(ct,{x:nt.x/Je.naturalWidth,y:nt.y/Je.naturalHeight}));ye={x:W.x*De.naturalWidth,y:W.y*De.naturalHeight,scale:nt.scale*Je.naturalWidth/De.naturalWidth*(T.bounds.east-T.bounds.west)/(ct.bounds.east-ct.bounds.west)}}else Ee=!0;Me(),C(),Ze(),X("fit").disabled=!1;const B=Pe.reduce((W,re)=>W+re.items.length,0),U=B===t.length?"显示全部"+d:"复位当前地图";if(X("fit").setAttribute("aria-label",U),D.textContent=B===t.length?"":`此图显示 ${B} / ${t.length} 个${d}。其余${d}可在卡片或列表中查看。`,F){const W=Pe.find(re=>re.items.some(Ae=>Yt(Ae).id===F));W&&W.pin.focus({preventScroll:!0}),F=void 0}}catch{if(J.signal.aborted)return;const fe=_==="satellite"?"卫星影像":"标准地图";D.textContent=fe+"暂不可用。"+(x?"已保留当前底图。":"可重试或切换底图。"),E.hidden=!1}finally{H===J&&!J.signal.aborted&&(H=void 0,C())}}function ee(_){ye&&(ye.scale*=_,Ee=!1,Ze())}c.addEventListener("click",_=>{const J=_.target.closest("[data-map-tool]")?.dataset.mapTool;if(J==="layer"&&!H&&a&&(h.length||m.length||N.reference.length)){const Q=ie?ie.layer??"street":Ce;P(Q==="street"?"satellite":"street")}J==="camera"&&x&&pe.length&&!n.plane&&(n.view3d=!n.view3d,s(),C(),Ze()),(J==="in"||J==="out")&&ee(J==="in"?1.35:1/1.35),J==="fit"&&(Ee=!0,Ze())},se),E.onclick=()=>void P();for(const _ of c.querySelectorAll("[data-map-tool]"))_.onpointerenter=_.onfocus=()=>{delete _.dataset.tipDismissed};c.addEventListener("keydown",_=>{if(_.key==="Escape"){const J=c.querySelector("[data-map-tool]:hover"),Q=c.querySelector("[data-map-tool]:focus-visible");J&&(J.dataset.tipDismissed=""),Q&&(Q.dataset.tipDismissed="")}_.key==="Escape"&&Le&&(_.stopPropagation(),_.preventDefault(),xe(!0))},se),f.onkeydown=_=>{if(!ye)return;if(_.key==="+"||_.key==="="||_.key==="-"){_.preventDefault(),ee(_.key==="-"?1/1.35:1.35);return}const J=70/ye.scale,Q={ArrowUp:[0,-J],ArrowDown:[0,J],ArrowLeft:[-J,0],ArrowRight:[J,0]}[_.key];Q&&(_.preventDefault(),ye.x+=Q[0],ye.y+=Q[1],Ee=!1,Ze())};let me;const Fe=_=>{const J=f.getBoundingClientRect();return Oi(de(),_.clientX-J.left-J.width/2,_.clientY-J.top-J.height/2)};f.onpointerdown=_=>{_.button!==0||!ye||(xe(),me={id:_.pointerId,at:Fe(_),camera:{...ye}},f.setPointerCapture(_.pointerId))},f.onpointermove=_=>{if(!me||_.pointerId!==me.id)return;const J=Fe(_),Q=me.camera;Ee=!1,ye={...Q,x:Q.x+(me.at.x-J.x)/Q.scale,y:Q.y+(me.at.y-J.y)/Q.scale},Ze()},f.onlostpointercapture=()=>{me=void 0};const Xe=new ResizeObserver(Ze);return Xe.observe(c),P(),()=>{H?.abort(),b.abort(),Xe.disconnect(),xe()}}function rp(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),d=[...i.querySelectorAll("[data-directory-mode]")],m=new AbortController,h={signal:m.signal},r=Wr(t);let c;const v=new Map(a.map(f=>[Yt(f).id,f]));function S(){c?.(),c=void 0,r.close();const f=d.find(y=>y.dataset.directoryMode===n.mode)??d[0],w=Ki(i.parentElement);for(const y of d)y.setAttribute("aria-selected",String(y===f)),y.tabIndex=y===f?0:-1;if(ho(i.parentElement,w),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",f.id),!a.length&&l.empty&&!(n.mode==="map"&&l.spaces?.length))t.innerHTML=l.empty;else if(n.mode==="map")c=lp(t,a,s,n,l.remember,l.focusMarker,l.spaces),l.focusMarker=void 0;else if(n.mode==="list"){const[y,u]=n.sort.split("-");t.innerHTML=Md(a,y==="count"?"count":"name",u!=="desc")}else t.innerHTML=Fd(a);n.mode!=="map"&&l.footer&&t.insertAdjacentHTML("beforeend",l.footer(n.mode==="list"))}for(const f of d){const w=()=>{delete f.dataset.tipDismissed,f.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};f.addEventListener("pointerenter",w,h),f.addEventListener("focus",w,h),f.addEventListener("click",()=>{const y=f.dataset.directoryMode;n.mode!==y&&(n.mode=y,l.remember(),S())},h)}return i.ownerDocument.addEventListener("keydown",f=>{if(f.key==="Escape")for(const w of d)w.matches(":hover,:focus-visible")&&(w.dataset.tipDismissed="")},h),t.addEventListener("click",f=>{const w=f.target.closest("button");if(!w)return;const y=w.dataset.sort;if(y){const k=n.sort===y+"-asc"||y==="name"&&n.sort==="default";n.sort=y+(k?"-desc":"-asc"),l.remember(),S(),t.querySelector('[data-sort="'+y+'"]')?.focus({preventScroll:!0});return}const u=w.dataset.openProject??w.dataset.drillBuilding??w.dataset.catalogImage??w.dataset.viewCatalogBuilding??w.dataset.editCatalogProject??w.dataset.editCatalogBuilding;if(!(!u||!v.has(u)))if(n.selectedId=u,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),w.hasAttribute("data-edit-catalog-project")||w.hasAttribute("data-edit-catalog-building")){if(!v.get(u).editable)return;const k=CSS.escape(u),D=n.mode==="map"?`[data-pin="${k}"]`:`#catalog-panel [data-project-more="${k}"]`;l.edit(u,D)}else l.open(u)},h),t.addEventListener("error",f=>{if(!(f.target instanceof HTMLImageElement))return;const w=f.target.closest(".pd-cover,.pd-thumb"),y=w?.querySelector("template");w&&y&&(w.classList.add("is-placeholder"),w.replaceChildren(y.content.cloneNode(!0)))},{...h,capture:!0}),S(),()=>{m.abort(),r.dispose(),c?.()}}function Ni(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",d=a?"更换图片":e==="project"?"选择图片":"上传图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop${e==="project"?" reg-project-image":""}${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(e==="project"&&a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Ie("upload",16)}<span data-upload-caption>${d}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${d}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function Vr(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const m=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(m)},s.onclick=m=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!m.target.closest("label,button,input")&&n.click()};let i=0;const d=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=m=>{!m.dataTransfer?.types.includes("Files")||t()||(m.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=m=>{m.dataTransfer?.types.includes("Files")&&(m.preventDefault(),m.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&d()},s.ondrop=m=>{m.preventDefault(),d(),t()||a(m.dataTransfer?.files[0])}}function Zr(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Gr=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,vn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',bn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',cp='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',mn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',uo='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Oo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',dp='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',pp='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Pl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Tl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Rl='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Wo=Ie("x",16),Kr=Ie("check",14),up="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Yr=up.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Bl(e){return Yr.find(([t])=>t===e)?.[1]??[]}const mp=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ba(e){return Array.from(String(e??"")).length}function Rt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function mo(e){const t=Rt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(d=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(d));return l&&i}function Us(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return mo(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=mp.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function tn(e){const t=Rt(e);if(!t)return"请输入有效的手机号码";const a=Us(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function js(e){const t=Rt(e);if(!t)return"请输入电子邮箱或手机号码";const a=Us(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function fn(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return mo(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:Us(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function zl(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Ol(e){const t=Rt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Hi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],fp="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ui(e){if(!e)return"请设置密码";const t=Ba(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>fp.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function Xr(){return"https://docs.pacom.cn".trim()}function Nl(){const e=Xr(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function Jr(){const e=Xr();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Qr(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Wo}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${dp}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${Oo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${pp}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function po(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${cp}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function ec(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,d=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const m=r=>{s.style.height=`${Math.max(d,Math.round(i+r.clientY-l))}px`},h=()=>{t.removeEventListener("pointermove",m),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",h)};t.addEventListener("pointermove",m),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",h)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function tc(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function ac(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Kr}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${Oo}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function nc(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(m=>!m.closest("[hidden]")&&m.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],d=document.activeElement;n.shiftKey?(!d||d===l||!e.contains(d))&&(n.preventDefault(),i.focus()):(!d||d===i||!e.contains(d))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function gp(e){const t=e.manual??Mo(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,d)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(d)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary><span data-position-text></span><span>坐标详情 ${Ie("chevron-down",14)}</span></summary>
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
  </details>`}function vp(e,t,a){const n=e.querySelector("[data-manual-position]"),s=D=>n.querySelector(`[name="${D}"]`),l=s("pLng"),i=s("pLat"),d=s("pConfirmLocation"),m=n.querySelector("[name=pCrs]"),h=n.querySelector("[data-manual-confirm]"),r=n.querySelector("[data-coordinate-error]"),c=n.querySelector("[data-reset-coordinates]"),v=n.querySelector("[data-crs-record]"),S=n.querySelector("[data-crs-name]"),f=n.querySelector("[data-crs-field]"),w=n.querySelector("[data-map-address-only]");function y(){const D=Mo(t.position.location);t.manual={...D,open:n.open},l.value=D.lng,i.value=D.lat,m.value=D.crs,d.checked=!1}function u(){n.hidden=t.position.open;const D=t.manual,E=D&&Fi(D,t.position.location),Y=!!D?.editCrs||!!E?.changed||!Ua(t.position.location?.crs);v.hidden=Y,f.hidden=!Y,S.textContent=yo(t.position.location?.crs),w.hidden=!t.position.location&&!D?.lng&&!D?.lat,c.hidden=!E?.changed,h.hidden=!(E?.changed&&E.valid),h.parentElement.hidden=h.hidden&&c.hidden,d.checked=!h.hidden&&!!D?.confirmed,h.querySelector("span").textContent=E?.point?"确认使用这组坐标":"确认清除项目坐标",r.hidden=!E?.changed||E.valid,r.textContent=!D?.crs&&D?.lng&&D.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const k=D=>{t.manual||(t.manual=Mo(t.position.location));const E=t.manual;(E.lng!==l.value||E.lat!==i.value||E.crs!==m.value)&&(E.confirmed=!1),Object.assign(E,{lng:l.value,lat:i.value,crs:m.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),D.target===d&&(E.confirmed=d.checked),u()};return n.addEventListener("input",k),n.addEventListener("change",k),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=Mo(t.position.location)).editCrs=!0,u(),m.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=Mo(t.position.location)).open=n.open)}),c.onclick=()=>{y(),u(),a(),l.focus()},u(),{sync:u,reset:y,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const D=t.manual&&Fi(t.manual,t.position.location);return D?.changed&&D.valid&&t.manual?.confirmed?D.point??void 0:t.position.location}}}function $i(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function bp(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function oc(e,t){return!Vo(e,t)||!!(e?.confirmed&&!t?.confirmed)}function Hl(e,t,a=!1){return e?a||!e.confirmed||!Bn(e)||!Ua(e.crs)?"地图位置待核对":oc(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function sc(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,d=e.manual&&Fi(e.manual,n),m=(r,c)=>({status:r,reason:c,next:void 0});if(s)return m("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(d?.changed){if(i)return m("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!d.valid||!e.manual?.confirmed)return m("手动坐标待确认","请核对手动坐标");const r=d.point?{...d.point,confirmed:!0,confirmedAt:a}:null;return{status:Hl(r,t?.location),reason:"",next:r}}if(l&&!(t?.location&&Vo(t.location,n)))return m("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const r=l&&["province","city","address"].some(c=>e[c].trim()!==(t[c]??"").trim());return{status:Hl(n,t.location,r),reason:"",next:n}}let h="";if(l)h="地址已更改，原落点将保留";else if(n){const r=qr(n);h=r?`${n.confirmed?"已确认":"待核对"} · ${r} · 坐标系 ${yo(n.crs)}`:"坐标无效，请核对"}return{status:h,reason:"",next:n}}function Ul(e,t,a){const{reason:n,next:s}=sc(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const d=e[i].trim();d!==(t[i]??"").trim()&&(l[i]=d)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),oc(s,t.location)&&(l.location=s??null),l}function Fo(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function Wl(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ie("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${Fo(_d,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${Fo(Object.keys(Ts),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${Fo(Ts[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Zd(!!a)}${a?gp(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${Fo(Dd,e.timezone,a&&!e.timezone?"尚未设置":void 0,Pr)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Ni("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function hp(e,t,a,n,s){const l=F=>e.querySelector(F),i=l("[name=pName]"),d=l("[name=pType]"),m=l("[name=pProvince]"),h=l("[name=pCity]"),r=l("[name=pAddr]"),c=l("[name=pTimezone]"),v=l("[name=pDescription]"),S=l("[type=submit]"),f=l("[data-object-error]"),w=l("[data-reg-drop]"),y=l("[data-object-image]"),u=l("[data-object-preview] img");let k=!1,D=!1;const E=n.kind==="edit"?n.project:void 0,Y=E?vp(e,t,x):void 0,b=e.querySelector(".reg-position"),se=l("[data-position-text]"),H=e.querySelector("[data-map-edit-note]");r.value=t.address;function x(){Object.assign(t,{name:i.value,projectType:d.value,province:m.value,city:h.value,address:r.value,timezone:c.value,description:v.value}),Y?.sync();const{status:F,reason:N}=sc(t,E);b&&(b.hidden=!F),se.textContent=F,H&&(H.hidden=!(t.position.open&&N),H.textContent=H.hidden?"":F);const G=E&&Ul(t,E);let X="";k?X=E?"正在保存项目":"正在创建项目":t.imageRead?X="正在读取图片":t.name.trim()?N?X=N:G&&!Object.keys(G).length&&(X="尚无更改"):X="请先填写项目名称",S.setAttribute("aria-disabled",String(!!X)),S.disabled=E?!!X:k,l("#reg-submit-reason").textContent=X,S.textContent=E?k?"正在保存…":"保存更改":k?"正在创建…":"创建项目";const de=D&&!t.name.trim();l("#reg-name-error").hidden=!de,i.setAttribute("aria-invalid",String(de))}function ie(F,N,G=!1){G&&F&&!Array.from(m.options).some(de=>de.value===F)&&m.add(new Option(F,F)),m.value=F;const X=Ts[F]??[];h.innerHTML=Fo(X,G||X.includes(N)?N:X.length===1?X[0]:"","城市"),h.disabled=!F,t.manualTimezone||(c.value=Pd(F))}function ye(F){F.province&&Object.hasOwn(Ts,F.province)&&ie(F.province,F.city??""),F.point?r.value=F.address??F.label:r.value="",x()}const Ee=Yd(e,t.position,a,()=>({province:m.value,city:h.value}),{apply:ye,snapshot:()=>({province:m.value,city:h.value,address:r.value,timezone:c.value}),restore:F=>{ie(F.province,F.city,!0),r.value=F.address,t.manualTimezone||(c.value=F.timezone)}},x,s,Y);m.onchange=()=>{ie(m.value,""),Ee.regionChanged(),x()},h.onchange=()=>{Ee.regionChanged(),x()},c.onchange=()=>{t.manualTimezone=!0,x()},e.addEventListener("input",x),e.addEventListener("change",x),ec(e),Zr(e,s);const pe=l("[data-image-caption]");function Ce(){t.imageUrl?t.filename?pe.textContent=t.filename:u.naturalWidth?pe.textContent=`${u.naturalWidth} × ${u.naturalHeight} px`:pe.textContent=u.complete?"图片预览暂不可用":"":pe.textContent="支持 JPG、PNG、WebP"}u.addEventListener("load",Ce,{signal:s}),u.addEventListener("error",Ce,{signal:s});function Pe(){t.imageUrl?u.getAttribute("src")!==t.imageUrl&&(u.src=t.imageUrl):u.removeAttribute("src"),u.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,w.classList.toggle("reg-has-image",!!t.imageUrl);const F=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=F,y.setAttribute("aria-label",F),Ce()}const Le=l("[data-image-status]");function Te(){const F=t.imageRead;Le.textContent=F?"正在读取图片…":t.imageError||"",F&&F.then(()=>{s.aborted||t.imageRead||(Pe(),Le.textContent=t.imageError||"",x())})}function qe(F){if(!(!F||k)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(F.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const N=Is(F,1400,.82).then(G=>{t.imageRead===N&&(t.imageUrl=G,t.filename=F.name)},G=>{t.imageRead===N&&(t.imageError=G instanceof Error?G.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===N&&(t.imageRead=void 0)});t.imageRead=N}Te(),x()}}Vr(e,()=>k,qe),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Pe(),Le.textContent="",x(),y.focus({preventScroll:!0})},e.onsubmit=async F=>{if(F.preventDefault(),k||t.imageRead)return;if(D=!0,x(),S.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const N=e.ownerDocument.activeElement;k=!0,t.saveError=f.textContent="",x(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const G=Ul(t,n.project,new Date().toISOString());G&&Object.keys(G).length&&await n.save(G)}else{const G=bp(t);G&&await n.save(G)}}catch(G){s.aborted||(t.saveError=f.textContent=G instanceof Error?G.message:"提交失败，请重试。",f.scrollIntoView({block:"nearest"}))}finally{s.aborted||(k=!1,e.removeAttribute("aria-busy"),e.inert=!1,x(),N instanceof HTMLElement&&e.contains(N)&&N.focus({preventScroll:!0}))}},Pe(),Te(),x()}function ic(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function yp(e,t){const a=t==="device"?"新增设备":"新建分组",n=zs(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(ic(e,s))}">
      ${l.map(i=>`<option value="${o(i.id)}">${o(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ie("x",16)}</button>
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
  </dialog>`}function $p(e,t){const a=zs(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const d=t.get(l.id);return d===void 0?"分组信息未提供":`${d} 个分组`}if(e.activeNav==="device_network"){const d=i.filter(m=>m.category==="gateway").length;return i.length?`${d} 网关 · ${i.length-d} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(d=>d.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(ic(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(d=>{const m=s(d);return`<button type="button" data-deploy-floor="${o(d.id)}" aria-label="${o(nn(e.tree,d.id,!0))}，${o(m)}">
            <strong>${o(d.name)}</strong><small>${o(m)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function yn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Ie(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${Ie("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function lc(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=Ca(l.connectivity,!!l.hardwareBinding),d=l.hardwareBinding,m=[e.tree.projects.find(h=>h.id===l.projectId)?.name,e.tree.buildings.find(h=>h.id===l.buildingId)?.name,e.tree.floors.find(h=>h.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(m)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),d=t.filter(m=>m.category!=="gateway"&&(m.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(m=>`<li data-binding-to="${o(m.id)}" class="${m.connectivity==="offline"?"is-offline":""}">${s(m)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Ws(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function Vl(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function wp(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return yn(a,n.spatial,"plug");const l=ro(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,d=i-e.unreadConnectionProjects,m=e.unreadConnectionProjects>0,h=m?`<div class="pacom-alert-banner" role="status">已读取 ${d} / ${i} 个项目的通道。${d?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",r=x=>[t.projects.find(ie=>ie.id===x.projectId)?.name,t.buildings.find(ie=>ie.id===x.buildingId)?.name,t.floors.find(ie=>ie.id===x.floorId)?.name].filter(Boolean).join(" / "),c=x=>o(rd(x,s.level==="floor"?t.floors.find(ie=>ie.id===x.floorId)?.name:void 0)),v=e.connSearch.trim().toLowerCase(),S=l.filter(x=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Ds(x):e.connStatusFilter===x.status))&&[x.name,x.protocol,x.endpoint,r(x)].some(ie=>ie.toLowerCase().includes(v))),f=l.filter(Ds),w=S.find(x=>x.id===e.expandedConnId),y=[...e.buildingDevicesByFloor.values()].flat(),u=Vl(a,n.manageConnections,"接入服务尚未提供编辑能力"),k=Vl(a,e.canDiagnose,"诊断服务尚未接通"),D=x=>{const ie=Vd(x,y);return ie.length?ie.map(ye=>`<div class="pacom-setting-row"><div><strong>${o(ye.pointName)}</strong><div>${o(ye.deviceName)} · ${o(ye.value)} · ${o(ye.lastSeen||"暂无采样时间")}${ye.quality==="delayed"?" · 过期":""}</div></div>${ye.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(ye.deviceId)}" data-conn-jump-floor="${o(y.find(Ee=>Ee.id===ye.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},E=x=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(x.id)}" ${k}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(x.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===x.id}">更多</button>${e.connMenuOpenId===x.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(x.id)}" data-endpoint-val="${o(x.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(x.id)}" ${u}>编辑</button><button class="pacom-btn" data-del-conn="${o(x.id)}" ${u}>删除</button></div>`:""}</div>`,Y=x=>`<span class="pacom-badge ${ks[x.status]?.cls}">${ks[x.status]?.label??"未知"}</span>`,b=x=>l.reduce((ie,ye)=>ie+ye[x],0),se=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${S.map(x=>`<tr><td><strong>${c(x)}</strong>${s.level!=="floor"?`<small>${o(r(x))}</small>`:""}</td><td>${o(x.protocol.toUpperCase())}</td><td>${o(x.endpoint)}</td><td>${x.collectedPoints} 采集 / ${x.calculatedPoints} 计算</td><td>${Y(x)}</td><td><button class="pacom-btn" data-expand-conn="${o(x.id)}" aria-expanded="${w?.id===x.id}">点位</button>${E(x)}</td></tr>${w?.id===x.id?`<tr class="pacom-table-detail-row"><td colspan="6">${D(x)}</td></tr>`:""}`).join("")}</tbody></table></div>`,H=`<div class="dep-review-split"><div class="dep-connection-graph">${S.map(x=>{const ie=y.find(ye=>ye.id===x.gatewayId);return`<div class="dep-channel-path" data-channel="${o(x.id)}" data-state="${o(x.status)}"><span class="dep-graph-node ${ie?"":"is-unknown"}">${o(ie?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(x.id)}" aria-pressed="${w?.id===x.id}"><strong>${c(x)}</strong><small>${o(x.protocol.toUpperCase())} · ${o(x.endpoint)}</small>${Y(x)}</button><i></i><span class="dep-graph-node ${x.pointMappings?.length?"":"is-unknown"}">${x.pointMappings?.length?`已映射 ${x.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${w?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(w.id)}" aria-label="关闭通道详情">×</button><h3>${c(w)}</h3><p>${o(r(w))}</p><p>端点　${o(w.endpoint)}</p><p>最近心跳　${o(w.lastHeartbeatAt||"暂无记录")}</p>${D(w)}${E(w)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${h}<div class="dep-summary-strip"><span>通道连通 <b>${d?`${l.filter(x=>x.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${d?b("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${d?b("calculatedPoints"):"未知"}</b></span></div>
    ${f.length?`<div class="dep-issue-line">${f.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(f[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Ws("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(x=>`<option value="${x}" ${e.connStatusFilter===x?"selected":""}>${x==="attention"?"异常（降级或断开）":ks[x]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${S.length?e.connViewMode==="list"?se:H:`<div class="pacom-empty-state">${d?m?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function Dn(e){const t=e.viewScope;return zs(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function Zl(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Sp(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return yn(n,a.spatial,"clipboard-check");const s=Dn(e),l=F=>nn(t,F,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(F=>s.some(N=>N.id===F.floorId)),d=new Map(s.map(F=>[F.id,go(e,F.id)])),m=s.filter(F=>!d.get(F.id)?.deferred),h=s.length-m.length,r=m.filter(F=>!!F.plan).length,c=m.filter(F=>d.get(F.id)?.deviceLoadState==="loaded"),v=m.length-c.length,S=c.flatMap(F=>e.buildingDevicesByFloor.get(F.id)??[]),f=S.filter(F=>!!F.planPoint).length,w=S.filter(F=>F.connectivity==="online").length,y=S.filter(F=>F.physicalInstalled&&!!F.hardwareBinding).length,u=c.filter(F=>d.get(F.id)?.deviceCount),k=u.filter(F=>e.edgeSyncByFloor[F.id]?.lastSyncedAt&&!e.edgeSyncByFloor[F.id]?.dirty).length,D=u.filter(F=>!!d.get(F.id)?.fttRecord).length,E=c.filter(F=>!d.get(F.id)?.deviceCount),Y=`${u.length} 层已有登记设备 · ${E.length} 层待登记`,b=v?[c.length?`已读 ${c.length} 层中，${Y}`:"设备登记状态待核实",`${v} 层读取失败/无权`].join(" · "):Y,se=new Map(s.map(F=>[F.id,Hr(e,F.id,d.get(F.id))])),H=m.filter(F=>se.get(F.id)?.curDelivery?.status==="delivered").length,x=m.filter(F=>se.get(F.id)?.curDelivery?.status==="frozen").length,ie=m.filter(F=>d.get(F.id)?.readyForFormalFreeze&&!se.get(F.id)?.curDelivery).length,ye=[];ie>0&&ye.push(`待冻结 ${ie} 层`),x>0&&ye.push(`待签收 ${x} 层`),H>0&&ye.push(`已交付 ${H} 层`);const Ee=e.acceptanceFilter,pe=Ee==="active"?u:Ee==="pending"?E:s,Ce=[["底图",r,m.length,"层"],["设备标记",f,S.length,"台"],["现场核验",y,S.length,"台"],["设备在线",w,S.length,"台"],["边缘同步",k,u.length,"层"],["全层自检",D,u.length,"层"],["签收交付",H,m.length,"层"]],Pe=u.flatMap(F=>(e.buildingDevicesByFloor.get(F.id)??[]).flatMap(N=>{const G=N.planPoint?!N.hardwareBinding||!N.physicalInstalled?"待绑定或复核":N.connectivity!=="online"?"待恢复连接":"":"待标记";return G?[{floor:F,device:N,problem:G}]:[]})),Le=u.find(F=>!se.get(F.id)?.curDelivery)??u.find(F=>se.get(F.id)?.curDelivery?.status==="frozen")??m[0],Te=()=>{if(!Le)return"";const F=o(Le.id),N=(xe,Ve)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(Le.id))}</span><button class="pacom-btn pacom-btn--primary" ${Ve}>${o(xe)}</button></div>`,G=d.get(Le.id),X=se.get(Le.id)?.curDelivery;if(G.deviceLoadState!=="loaded")return G.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':N("重新读取设备",'data-refresh-dep="1"');if(X?.status==="delivered")return"";if(X)return N("查看交付快照",`data-open-snapshot="${o(X.batch.id)}"`);if(!n)return"";if(!G.hasPlan||G.blockers.some(xe=>xe.includes("边界")||xe.includes("轮廓")))return N("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${F}"`);if(G.planAlert)return N("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${F}"`);const de=Pe.find(xe=>xe.floor.id===Le.id);return de?N(`处理 ${de.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${F}" data-matrix-device="${o(de.device.id)}"`):G.deviceCount?G.syncDirty?N("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${F}"`):!G.fttRecord&&e.canDiagnose?N("执行全层自检",`data-floor-ftt="${F}"`):G.readyForFormalFreeze?N("冻结本层基线",`data-open-freeze-floor="${F}"`):"":N("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${F}"`)},qe=e.batchFttResult&&s.some(F=>F.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(F=>F.buildingId)).size} · ${s.length} 个楼层</span>${Ws("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${m.length} 层 · 暂缓 ${h} 层 · ${b}</p>
    <div class="dep-progress-steps">${Ce.map(([F,N,G,X])=>{const de=v>0&&F!=="底图",xe=de?c.length&&G&&F!=="签收交付"?`已读 ${N} / ${G} ${X} · 部分楼层未读取`:"数据未读全":G?`${N} / ${G} ${X}`:"不适用";return`<div><span>${F}</span><strong>${xe}</strong>${G&&!de?`<progress aria-label="${F}" value="${N}" max="${G}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Te():""}
    ${Pe.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Pe.length} 台</span></h3>${Pe.map(({floor:F,device:N,problem:G})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(F.id)}" data-matrix-device="${o(N.id)}"><strong>${o(N.name)}</strong><span>${o(l(F.id))} · ${G}</span>${Ie("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${qe?`<div class="pacom-banner ${qe.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(qe.floorName)} ｜ ${qe.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${qe.passed}/${qe.total} 台${qe.failedNames.length?` ｜ 异常：${o(qe.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Ie("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${ye.length>0?`当前验收进展：${ye.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",u.length],["pending","待登记设备",E.length]].map(([F,N,G])=>{const X=F==="all"||!v?G:c.length?`已读 ${G}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Ee===F}" id="dep-accept-tab-${F}" aria-controls="dep-accept-floor-panel" data-acc-filter="${F}">${N} ${X}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${Ee}">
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
                  ${pe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${v&&Ee!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:pe.map(F=>{const N=e.buildingDevicesByFloor.get(F.id)??[],G=t.zones.filter(P=>P.floorId===F.id),X=d.get(F.id),de=N.some(P=>P.connectivity!=="online"&&!hn(P)),xe=de?"device_list":"device_network",Ve=se.get(F.id),ne=Ve.curDelivery,R=e.buildingDeliveries.find(P=>P.floorId===F.id&&P.status!=="draft"),Ze=Ve.label,Me=Ve.cls,C=a.deferredFloors&&!ne;return`
                              <tr style="${X.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(F.id))}</strong>
                                    <span class="pacom-row-sub">${F.areaSqm?`${F.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Ve.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(Ve.currentVersionTag)}</div>`:R?`<div class="pacom-row-sub dep-nowrap">历史 ${o(R.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(F.id)}">
                                    <span class="pacom-dot ${X.planAlert?"pacom-dot--warning":X.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${X.planAlert?"换图待核对":X.hasPlan?`已传图 ｜ ${G.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${X.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(F.id)}">
                                        <span class="pacom-dot ${N.length>0&&X.placedCount===N.length&&!X.planAlert?"pacom-dot--online":N.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${N.length>0?`${X.placedCount}/${N.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${N.length?"":"disabled"} data-matrix-nav="${xe}" data-matrix-floor="${o(F.id)}" ${de?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${N.length>0&&X.onlineCount===N.length?"pacom-dot--online":N.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${N.length>0?`${X.onlineCount}/${N.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${X.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${N.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(F.id)}">
                                        <span class="pacom-dot ${N.length>0&&X.boundVerifiedCount===N.length?"pacom-dot--online":N.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${N.length>0?`${X.boundVerifiedCount}/${N.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${Me}" title="${o(X.blockers.join("；"))}">${Ze}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${C?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(F.id)}" data-defer-next="${X.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${X.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!X.deferred&&N.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(F.id)}" ${!n||!e.canDiagnose||X.blockers.some(P=>!P.includes("FTT"))?`disabled title="${o(X.blockers.filter(P=>!P.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${ne?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ne.batch.id)}">查看交付</button>`:ne?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ne.batch.id)}">${gn(e,ne.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(F.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${X.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${zn("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(F=>{const N=l(F.floorId),G=gn(e,F),X=e.deliverySnapshotMetaMap[F.id];return`
                          <tr style="${G.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(F.versionTag)}</div>

                            </td>
                            <td>${o(N)}</td>
                            <td><strong>${F.verifiedCount}</strong> / ${F.deviceCount} 台</td>
                            <td>
                              <div>${o(F.frozenBy)}${G.isRejected&&X?.rejectedBy?` → ${o(X.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(F.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${G.badgeCls}">${G.badgeLabel}</span><div class="pacom-row-sub">${G.actionLabel} · ${o(G.validityLabel)}</div>${F.status==="frozen"&&(G.missingEvidence||G.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${G.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(F.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(F.id)}">${F.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Gl(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function wi(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function xp(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(S=>S.open),i=l.at(-1),d=document.activeElement,m=Gl(i??e,d),h=d?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),r=d?.closest("[popover]")?.id,c=r?e.querySelector(`[popovertarget="${CSS.escape(r)}"]`):d?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),v=Gl(e,c??null);return function(){if(!e.isConnected)return;const f=a(),w=f.at(-1),y=i&&!f.some(k=>n(k)===n(i)),u=y?t.get(n(i)):void 0;for(const k of l)f.some(D=>n(D)===n(k))||t.delete(n(k));w&&!l.some(k=>n(k)===n(w))&&t.set(n(w),v??m);for(const k of f)l.some(D=>n(D)===n(k))&&k.setAttribute("data-redrawn",""),k.showModal();if(w){if(y&&wi(w,u)||n(w)===n(i)&&wi(w,m))return;(w.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??w.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else y?wi(e,u)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):h&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(h)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function kp(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function fo(e,t){return e==="roof"?{kind:e,level:ea.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Kl(e){if(e==="RF")return fo("roof",ea.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>ea[l]?null:fo(l,s)}function Rs(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>ea.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${ea.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>ea.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${ea.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(fo("above",s));for(let s=1;s<=Number(n);s+=1)t.push(fo("below",s));if(e.hasRoof&&t.push(fo("roof",ea.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>ea.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ea.total} 个楼层。`};const l=new Set;for(const i of s){const d=i.split("-"),m=Kl(d[0]??""),h=d.length===2?Kl(d[1]??""):null;if(!m||d.length>2||d.length===2&&(!h||m.kind!==h.kind||m.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${ea.above}F、B1–B${ea.below}、RF；范围请使用同类楼层，如 7F-9F。`};const r=[];if(h){const c=Math.min(Math.abs(m.level),Math.abs(h.level)),v=Math.max(Math.abs(m.level),Math.abs(h.level));for(let S=c;S<=v;S+=1)r.push(fo(m.kind,S))}else r.push(m);for(const c of r){if(l.has(c.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${c.name} 重复，请删除重复项或重叠范围。`};l.add(c.name),t.push(c)}if(t.length>ea.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ea.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function dn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function Yl(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function rc(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Rs(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const Xl=new WeakSet;function Ip(e){if(!e.matches("[data-create-bld]")||Xl.has(e))return;Xl.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",d={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(c=>{const v=c.dataset.projectFloorPanel===l;c.hidden=!v,c.querySelectorAll("input").forEach(S=>{S.disabled=i||!v,S.required=v&&(S.name==="bAbove"||S.name==="bSelectedFloors"),S.removeAttribute("aria-invalid")})});const m=Rs(d);if(!m.ok&&l){const c={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[m.field];e.querySelector(`[name="${c}"]`)?.setAttribute("aria-invalid","true")}const h=e.querySelector("[data-project-floor-preview]"),r=rc(d);h&&h.innerHTML!==r&&(h.innerHTML=r)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function jp(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,d=t.buildings.find(r=>r.id===e.activeBuildingId)??(i?t.buildings.find(r=>r.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(Wl(e.registration,e.organizationName??e.session.orgName??""));const m=e.editingProject;if(e.showEditProjectModal&&e.registration&&m&&s.push(Wl(e.registration,e.organizationName??e.session.orgName??"",{project:m,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(m.id),deleteSection:e.session.scope.canEditDeployment?Yl("proj",m.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const r=e.bldFormDraft,c={floorMode:r?.floorMode??"",above:r?.above??"",below:r?.below??"",hasRoof:r?.hasRoof??!1,selectedFloors:r?.selectedFloors??""},v=a&&n.createBuilding,S=v?"":"disabled",f=v&&c.floorMode==="whole"?"":"disabled",w=v&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${o(i.id)}" data-floor-plan-readonly="${!v}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${o(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(r?.name??"")}" required ${S} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${c.floorMode==="whole"?"checked":""} required ${S} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${c.floorMode==="selected"?"checked":""} required ${S} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${c.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${ea.above}" step="1" placeholder="填写实际层数" value="${o(c.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${c.floorMode==="whole"?"required":""} ${f} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${ea.below}" step="1" placeholder="留空表示无地下楼层" value="${o(c.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${f} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${c.hasRoof?"checked":""} ${f} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${c.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(c.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${c.floorMode==="selected"?"required":""} ${w} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${rc(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${o(r?.area??"")}" ${S} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${o(r?.stdFloorArea??"")}" ${S} /></label>
            ${Ni("building","newBldImg",r?.imageUrl,void 0,v,!!r?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const h=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId)??null:null;if(h){const r=e.bldFormDraft,c=e.sortedBuildingFloors(h.id),v=h.managedFloorMode==="selected",S=e.hasFullSpatialInventory&&h.managedFloorMode==="whole"?Qi(h,c,e.tree.projectSpaces):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${o(h.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${o(t.projects.find(f=>f.id===h.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(r?.name??h.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${v?"指定楼层":h.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${v?o(c.map(f=>f.name).join("、")||"尚无已建楼层"):`地上 ${h.aboveFloors} 层 · 地下 ${h.belowFloors} 层${h.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${v?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${ea.above}" value="${o(r?.above??h.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${ea.below}" value="${o(r?.below??h.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${v?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${r?.hasRoof??h.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${S.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${S.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(r?.area??h.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Ni("building","bldImgUpload",r?.imageUrl??h.imageUrl,void 0,a&&n.spatial,!!r?.imageUrl&&r.imageUrl!==h.imageUrl)}
            ${Yl("building",h.id)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&d){const r=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${o(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${o(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${dn(e.modalError)}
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
      </dialog>`)}if(e.showBatchModal&&d){const r=e.sortedBuildingFloors(d.id),{counts:c,duplicates:v,missing:S,ready:f}=Er(e.pendingBatchUploads,r),w=c.size,y=v.size>0,u=Array.from(c.keys()).filter(k=>!!r.find(D=>D.id===k)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(k=>k.id===d.projectId)?.name??"")} / ${o(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${dn(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(d.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(d.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${y?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${v.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:u>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${u} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${w} 层 · 待选 ${S} 张 · 重复 ${v.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(k=>{const D=!!(k.matchedFloorId&&v.has(k.matchedFloorId)),E=k.matchedFloorId?!!r.find(Y=>Y.id===k.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${D?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(k.file.name)}">${o(k.file.name)}</div>
                              ${D?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':E?'<span class="pacom-row-sub">将覆盖已有底图</span>':k.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(k.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(k.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(Y=>`<option value="${o(Y.id)}" ${k.matchedFloorId===Y.id?"selected":""}>${o(Y.name)}</option>`).join("")}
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
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!f||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${w} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&d){const r=t.floors.find(v=>v.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(d.id).filter(v=>v.id!==e.copyZoneSourceFloorId);r&&c.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(r.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${dn(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${c.map(v=>{const S=e.copyTargetFloorIds.has(v.id),f=t.zones.filter(w=>w.floorId===v.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${S?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(v.id)}" data-copy-target-floor="${o(v.id)}" ${S?"checked":""} style="margin:0;" />
                        <span>${o(v.name)}${f>0?` (${f}区)`:""}</span>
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
        </dialog>`)}if(e.showNewDevModal){const r=t.zones.filter(c=>c.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${dn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Ti.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${r.map(c=>`<option value="${o(c.id)}">${o(c.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(D=>D.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,v=Bi[c],S=v.includes(e.groupModal.draftType)?e.groupModal.draftType:v[0],f=new Set(e.groupModal.draftMemberIds),w=c==="mesh_auto"?e.floorDevices.filter(D=>D.category==="gateway"):[],y=new Set(w.map(D=>D.id));c==="mesh_auto"&&y.forEach(D=>f.add(D));const u=c==="mesh_auto"?e.floorDevices.filter(D=>hn(D)&&D.category!=="gateway"):e.floorDevices,k=c==="mesh_auto"&&S.includes("灯")&&!u.some(D=>D.category==="lighting"&&f.has(D.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${dn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${o(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${c==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${c==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${v.map(D=>`<option value="${D}" ${S===D?"selected":""}>${D}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${w.length>0?o(w.map(D=>D.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${w.map(D=>`<input type="hidden" name="gMemberIds" value="${o(D.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${u.length} 台）</span>
                  ${zn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${c==="mesh_auto"&&u.some(D=>D.category==="lighting"||D.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${u.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':u.map(D=>{const E=f.has(D.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(D.id)}" ${E?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(D.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${Bo[D.category]}</span>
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
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(k=>k.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,v=r?.projectId??c?.projectId??"",S=t.buildings.filter(k=>k.projectId===v),f=c?.buildingId??r?.buildingId??"",w=f?e.sortedBuildingFloors(f):[],y=c?.floorId??r?.floorId??"",u=c?.protocol??r?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${dn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${r||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(k=>k.id===v)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(k=>`<option value="${o(k.id)}" ${k.id===v?"selected":""}>${o(k.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${o(c?.name??r?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${S.map(k=>`<option value="${o(k.id)}" ${f===k.id?"selected":""}>${o(k.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${f?"":"disabled"}>
                  <option value="">${f?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${w.map(k=>`<option value="${o(k.id)}" ${y===k.id?"selected":""}>${o(k.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([k,D])=>`<option value="${k}" ${u===k?"selected":""}>${D}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${o(c?.endpoint??r?.endpoint??"")}" required />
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
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find(D=>D.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(D.id))?.id??"",v=t.floors.find(D=>D.id===c),S=c?go(e,c):null,f=c&&!S?.deferred?Ji(e,c):null,w=!S||S.deviceCount===0,y=!!S?.deferred,u=!!f,k=!!S?.readyForFormalFreeze&&!u;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${k?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${zn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${dn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(nn(t,c,!0))}</strong></div>
            ${y?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(v?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:w?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:u&&f?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${f.status==="delivered"?`当前基线已完成签收交付（${o(f.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(f.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${f.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:k?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(v?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${S.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(S.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${w||y||u?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(k?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${u&&f?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(f.batch.id)}">${f.status==="delivered"?"查看交付":gn(e,f.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!w&&!y&&!k&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${k?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!k?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:r,error:c}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(r.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ie("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:r,meta:c}=e.snapshotDetailModal,v=gn(e,r,c),S=c.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(r.versionTag)}</span>
              <span class="pacom-badge ${v.badgeCls}">${v.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${dn(e.modalError)}
            <p class="pacom-row-sub">${o(v.actionLabel)} · ${o(v.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(c.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(c.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${c.planVersion>0?`v${c.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${c.edgeSyncVersion?`v${c.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${r.verifiedCount} / ${r.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(r.frozenBy)} ｜ 时间：${o(r.frozenAt.replace("T"," ").slice(0,19))}${c.fttPassedAt?` ｜ 自检凭证：${o(c.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${S?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(f=>{const w=Ca(f.connectivity,f.bound),y=f.placed&&f.planX!==void 0&&f.planY!==void 0?`${Math.round(f.planX*100)}% / ${Math.round(f.planY*100)}%`:f.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(f.name)}</strong>
                                          <div class="pacom-row-sub">${o(f.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${y}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${f.bound?`${o((f.protocol??"").toUpperCase())} ${o(f.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o(f.gatewayName??"—")}${f.portOrChannel?` ｜ ${o(f.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o(f.paramsSummary??"未记录参数")}</span><div>${f.diagnostic?`${f.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o(f.diagnostic.recordedAt)} · ${o(f.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${f.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${f.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${w.cls}" style="margin-left:4px;">${w.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${r.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${o(c.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${c.signedOffAt?`签收时间：${o(c.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${o(c.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:v.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:v.missingEvidence?S?`<div class="pacom-row-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:v.canSignOff&&n.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                         </div>`:v.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${c.rejectedBy?`（退回人：${o(c.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${c.rejectedAt?`时间：${o(c.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(c.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${r.status==="frozen"?o(v.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const r=t.floors.find(w=>w.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],S=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(w=>!!w.planPoint),f=e.lightMarkers.filter(w=>w.floorId===e.planSwapReviewFloorId);if(r&&c){const w=Nn(r),y=a&&e.session.scope.allowedFloorIds.includes(r.id)&&!e.session.scope.allowedZoneIds?.length,u=w?"先回到该层配置，复核管理边界后再确认点位。":y?"":"确认全层点位需要该楼层的完整部署权限。",k=[...S.map(D=>({name:D.name,point:D.planPoint})),...f.map(D=>({name:D.label,point:D}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(r.name)} ｜ v${c.previousVersion} → v${c.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${S.length} 台 ｜ 关联回路灯点 ${f.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${k.length?k.map(({name:D,point:E})=>`<div class="dep-check-item">
                  <span>${o(D)}</span>
                  <span class="pacom-row-sub">${Math.round(E.x*100)}%, ${Math.round(E.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${u?`<p class="pacom-row-sub">${o(u)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(r.id)}" ${u?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const r=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${o(r.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${o(r.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ie("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Ie("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${o(e.lightboxPlan.imageUrl)}" alt="${o(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const Jl={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},Ql=4*1024*1024;function cc(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(Jl,a)?Jl[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function dc(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(Ql/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=cc(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>Ql)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,d=>d.charCodeAt(0))],{type:l})}}function pc(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function Es(e,t,a,n,s,l){return!n||!a.canEditDeployment||!un(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":yr(s)}function er(e,t,a,n,s,l,i){const d=a.buildings.filter(E=>e==="project"?E.projectId===t:E.id===t),m=new Set(d.map(E=>E.id)),h=e==="project"?t:d[0]?.projectId,r=e==="project"?(a.projectSpaces??[]).filter(E=>E.projectId===t):[],c=[...a.floors.filter(E=>m.has(E.buildingId)),...r.flatMap(E=>E.floors)],v=[e==="project"&&d.length?"楼宇":"",r.length?"项目直属空间":"",c.length?"楼层":""].filter(Boolean),S=v.length?"将一并删除所属"+v.join("、")+"及其配置。删除后无法恢复。":"删除后无法恢复。",f=s&&n.canEditDeployment&&h!==void 0&&a.projects.some(E=>E.id===h)&&n.allowedProjectIds.includes(h)&&d.every(E=>n.allowedBuildingIds.includes(E.id))&&r.every(E=>n.allowedProjectSpaceIds?.includes(E.id))&&c.every(E=>n.allowedFloorIds.includes(E.id))&&!n.allowedZoneIds?.length,w=new Map;for(const E of c){const Y=l.get(E.id);f&&Y&&i[E.id]?.state==="loaded"&&Y.every(b=>b.floorId===E.id)&&w.set(E.id,Y)}const y=new Map;let u=!1;function k(){if(!f)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!u&&y.size)return{state:"retry",reason:[...y.values()].some(b=>b==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(w.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const E=yr([...w.values()].flat());return{state:E?"blocked":"ready",reason:E}}async function D(E,Y){if(u||!f)return;const b=c.filter(se=>!w.has(se.id));u=!0;try{for(let se=0;se<b.length&&Y();se+=4)await Promise.all(b.slice(se,se+4).map(async H=>{try{const x=await E(H.id);if(x.some(ie=>ie.floorId!==H.id))throw new Error("设备清单与楼层不符");w.set(H.id,x),y.delete(H.id)}catch(x){y.set(H.id,La(x).status)}}))}finally{u=!1}}return{kind:e,id:t,impact:S,status:k,readMissing:D}}const Ep="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Lp=600,Cp=300,qp=200;let Ap=0;function el(e){const t=new AbortController;let a,n,s,l,i;function d(){clearTimeout(s),n=void 0}function m(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function h(){if(m(),!a)return;const{trigger:E,panel:Y,placeholder:b}=a;a=void 0,E.hasAttribute("data-info-hint")||E.setAttribute("aria-expanded","false");const se=(E.getAttribute("aria-describedby")??"").split(/\s+/).filter(H=>H&&H!==Y.id);se.length?E.setAttribute("aria-describedby",se.join(" ")):E.removeAttribute("aria-describedby"),b||E.removeAttribute("aria-controls"),Y.popover==="manual"&&(Y.hidePopover(),Y.removeAttribute("popover")),Y.hidden=!0,b?.isConnected?b.replaceWith(Y):Y.remove()}function r(){d(),h()}function c(){if(!a)return;const{trigger:E,panel:Y}=a;if(!E.isConnected||!E.getClientRects().length)return r();const b=E.getBoundingClientRect(),se=12,H=Y.offsetWidth,x=Y.offsetHeight,ie=(Ce,Pe)=>Math.max(se,Math.min(Ce,Pe-se));let ye=ie(b.left+(b.width-H)/2,window.innerWidth-H),Ee=b.top-x-4,pe="top";Ee<se&&(pe="bottom",Ee=b.bottom+4),E.hasAttribute("data-info-hint")&&window.innerWidth>=961&&b.right+8+H<=window.innerWidth-se&&(pe="right",ye=b.right+8,Ee=b.top+(b.height-x)/2),Y.dataset.side=pe,Y.style.left=Math.round(ye)+"px",Y.style.top=Math.round(ie(Ee,window.innerHeight-x))+"px"}function v(E,Y){if(!E.isConnected||!E.getClientRects().length)return;if(a?.trigger!==E){r();const se=E.dataset.infoTrigger?document.getElementById(E.dataset.infoTrigger):null;if(E.dataset.infoTrigger&&!se)return;const H=se??document.createElement("div"),x=se?document.createComment("info"):void 0;if(x&&H.replaceWith(x),!se)if(H.id="pacom-info-"+ ++Ap,H.className="pacom-info-popover",H.textContent=E.dataset.infoHint??E.dataset.infoNote??"",E.hasAttribute("data-info-hint"))H.dataset.menuHint="";else{const Ee=document.createElement("span");Ee.className="pacom-info-title",Ee.textContent=E.getAttribute("aria-label"),H.prepend(Ee),E.setAttribute("aria-controls",H.id)}const ie=E.closest('dialog:modal,[aria-modal="true"]');(ie??document.body).appendChild(H),H.tabIndex=-1,H.hidden=!1,ie&&typeof H.showPopover=="function"&&(H.popover="manual",H.showPopover());const ye=[E.getAttribute("aria-describedby"),H.id].filter(Boolean).join(" ");E.setAttribute("aria-describedby",ye),a={trigger:E,panel:H,placeholder:x,display:Y}}const{panel:b}=a;m(),a.display=Y,b.dataset.display=Y,b.setAttribute("role",Y==="pinned"?"dialog":"tooltip"),Y==="pinned"?(b.setAttribute("aria-modal","false"),b.setAttribute("aria-label",E.getAttribute("aria-label")??E.textContent?.trim()??"")):(b.removeAttribute("aria-modal"),b.removeAttribute("aria-label")),E.hasAttribute("data-info-hint")||E.setAttribute("aria-expanded",String(Y==="pinned")),c()}function S(E){const Y=E instanceof Element?E.closest(Ep):null;return Y&&e.contains(Y)&&!Y.matches(":disabled")?Y:null}function f(E){return E instanceof Node&&a&&(a.trigger.contains(E)||a.panel.contains(E))}function w(E){return E.hasAttribute("data-info-preview")||E.hasAttribute("data-info-note")||E.hasAttribute("data-info-hint")}function y(){m(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return h();a.panel.dataset.exiting="",l=window.setTimeout(h,qp)}},Cp)}function u(E){if(E.pointerType!=="mouse")return;const Y=i;if(Y&&(E.clientX<Y.left||E.clientX>=Y.right||E.clientY<Y.top||E.clientY>=Y.bottom)&&(i=void 0),f(E.target))return m();const b=S(E.target);b?.hasAttribute("data-info-hint")&&i||!b||E.relatedTarget instanceof Node&&b.contains(E.relatedTarget)||!w(b)||a?.display==="pinned"||(d(),n=b,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&v(b,"preview")},b.hasAttribute("data-info-hint")?0:Lp))}function k(E){if(E.pointerType!=="mouse")return;const Y=E.relatedTarget instanceof Node?E.relatedTarget:null;n&&!n.contains(Y)&&d(),a?.display==="preview"&&f(E.target)&&!f(Y)&&!a.trigger.matches(":focus-visible")&&y()}const D={signal:t.signal};return document.addEventListener("pointerover",u,D),document.addEventListener("pointerout",k,D),document.addEventListener("click",E=>{const Y=S(E.target);Y?.hasAttribute("data-info-hint")&&(i=Y.matches(":hover")?Y.getBoundingClientRect():void 0,r())},{...D,capture:!0}),document.addEventListener("focusin",E=>{const Y=S(E.target);Y&&w(Y)&&Y.matches(":focus-visible")&&a?.display!=="pinned"&&(d(),v(Y,"preview"))},D),document.addEventListener("focusout",E=>{f(E.target)&&!f(E.relatedTarget)&&r()},D),document.addEventListener("pointerdown",E=>{a&&!f(E.target)?r():d()},{...D,capture:!0}),document.addEventListener("click",E=>{const Y=S(E.target);!Y||Y.hasAttribute("data-info-hint")||(E.preventDefault(),a?.trigger===Y&&a.display==="pinned"?r():v(Y,"pinned"))},D),document.addEventListener("keydown",E=>{if(i=void 0,E.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),r();return}if(E.key!=="Escape"||(d(),!a))return;E.preventDefault(),E.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),r()},{...D,capture:!0}),window.addEventListener("resize",c,D),window.addEventListener("scroll",c,{...D,capture:!0}),{close:r,destroy(){t.abort(),r()}}}const uc={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Mp=new Set(Object.values(uc).flatMap(e=>e.fields.map(([t])=>t)));function Fp(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>Mp.has(a)&&Number.isFinite(n))}function mc(e){return uc[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function _p(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=mc(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([d,m,h,r,c],v)=>{const S=a.values?.[d];return`<label class="dep-field"${l.length===3&&v===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${m}</span>
        <input class="pacom-input" name="${d}" type="number" min="${h}" max="${r}" step="${c??1}" value="${Number.isFinite(S)?S:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function tr(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of mc(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Wi(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function tl(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Nn(e)?" needs-review":""}" points="${Wi(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const d=a.selectedId===i.id,m=bo(i,e),h=a.action==="filter-zone"&&d?"all":i.id,r=a.action?` data-${a.action}="${o(h)}"`:"",c=a.detail?.(i),v=o(i.name+(m?" · 待复核":"")+(c?` · ${c}`:""));if(s.push(`<polygon class="plan-zone-shape${d?" is-selected":""}${m?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${Wi(i.outline.vertices)}"${r}><title>${v}</title></polygon>`),a.labels===!1)continue;const S=Pc(i.outline.vertices);if(!S)continue;const f=`left:${S.x*100}%;top:${S.y*100}%`;l.push(r?`<button type="button" class="plan-zone-label" style="${f}"${r} aria-pressed="${d}">${v}</button>`:`<span class="plan-zone-label" style="${f}">${v}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function No(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function fc(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${Ie("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function gc(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(f=>f.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Or(e.activeFloorId)},i=e.lightMarkers.filter(f=>f.deviceId===a.id),d=Ca(a.connectivity,!!a.hardwareBinding),m=No(n,s.lightMarkers,"待后端回路灯点接口对接"),h=No(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),r=No(n,s.manageDevice,"待后端设备管理接口对接"),c=e.tree.zones.filter(f=>f.floorId===e.activeFloorId),v=e.floorDevices.filter(f=>f.category==="gateway"),S=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:v[0]?.id??""),protocol:a.hardwareBinding?.protocol??Ri[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${d.cls}">${d.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(e.getZoneLabel(a.logicalZoneId))} ｜ ${o(Bo[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${r}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Ie("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${o(a.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${o(a.name)}" required ${r} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${r}>
                <option value="">暂不分配</option>
                ${c.map(f=>`<option value="${o(f.id)}" ${a.logicalZoneId===f.id?"selected":""}>${o(f.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${o(a.id)}" ${r}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${r}>保存</button>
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${o(a.id)}" ${m}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(f=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(f.channel)}</strong> ｜ ${o(f.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(f.id)}" ${m}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${hn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${zn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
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
                    ${v.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${v.map(f=>`<option value="${o(f.id)}" ${S.gatewayId===f.id?"selected":""}>${o(f.name)}${f.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Ri.map(f=>`<option value="${f}" ${S.protocol===f?"selected":""}>${f.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(S.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(S.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${S.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${o(S.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${S.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:_p(e,a)}
      </div>
    </aside>
  `}function Dp(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${yn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(u=>u.id===e.activeFloorId)??s[0],i=e.floorDevices,d=t.zones.filter(u=>u.floorId===e.activeFloorId),m=e.drawerOpen?i.find(u=>u.id===e.selectedId)??null:null,h=e.canvasSearch.trim().toLowerCase(),r=i.filter(u=>!(e.deviceFilter==="unverified"&&u.physicalInstalled||e.deviceFilter==="unplaced"&&u.planPoint||h&&!`${u.name} ${e.getZoneLabel(u.logicalZoneId)}`.toLowerCase().includes(h))),c=i.filter(u=>!u.planPoint).length,v=e.planChangeAlerts[e.activeFloorId]??null,S=i.find(u=>u.category==="lighting")??null,f=e.canvasBrush==="light_marker"&&m?.category==="lighting"&&a&&n.lightMarkers,w=!!l?.plan,y=No(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${w?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Ie("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Ie("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${c>0?` ｜ 未标记 ${c}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${o(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${r.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Ie("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(u=>!u.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(u=>!u.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${r.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':r.map(u=>`
                                <div class="pacom-row ${u.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${o(u.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${o(u.name)}</div>
                                    <div class="pacom-row-sub">${o(e.getZoneLabel(u.logicalZoneId))} ｜ ${u.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${u.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${u.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${o(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Ie("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&m?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(m.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:f?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(m.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${S?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(S.id)}">选中 ${o(Dl(S))}</button>`:""}
                   </div>`:v?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${v.currentVersion}，请核对本层 ${i.filter(u=>u.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!d.some(u=>u.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||f?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${tl(l,d,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(u=>u.planPoint).map(u=>{const k=a&&e.canvasBrush==="device"&&!e.placingMode,D=u.connectivity==="online"&&!u.physicalInstalled?"pacom-dot--warning":Ca(u.connectivity,!!u.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${u.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${u.connectivity==="offline"?"pacom-pin--offline":""} ${k?"is-draggable":""}"
                          style="left:${(u.planPoint.x*100).toFixed(2)}%; top:${(u.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(u.id)}" ${k?`data-drag-pin="${o(u.id)}"`:""}
                          title="${o(u.name)}${u.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${k?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${D}"></span>
                          <span>${o(Dl(u))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(u=>i.some(k=>k.id===u.deviceId)).map(u=>`
                            <span class="dep-light-dot" style="left:${(u.x*100).toFixed(1)}%; top:${(u.y*100).toFixed(1)}%;" title="${o(u.label)}（${o(u.channel)}）">
                              ${Ie("sparkles",12)}<span>${o(u.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${o(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Ie("upload",20)}</div>
                    <strong class="dep-empty-title">${o(l?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&n.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&n.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${o(l?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${o(e.activeFloorId)}" accept="image/*" data-upload-floor="${o(e.activeFloorId)}" style="display:none;" ${y} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Ar(s,e.activeFloorId,"scrubber-floor")}

        ${w?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Ie("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Ie("plus",16)}</button>
            </div>`:""}
      </main>
      ${gc(e,!1)}
    </div>
  `}function Pp(e){if(e.tree.projects.length===0)return yn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=Ir(e),s=a.filter(w=>w.connectivity==="online").length,l=a.filter(w=>w.connectivity==="offline").length,i=a.filter(Yi).length,d=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),m=e.floorDeviceLoadState??{},h=t?Object.entries(m).filter(([,w])=>w.state!=="loaded"):e.activeFloorId&&m[e.activeFloorId]&&m[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,m[e.activeFloorId]]]:[],r=h.length>0,c=w=>r?"":`（${w}）`,v=t?Object.values(m).filter(w=>w.state==="loaded").length:r?0:1,S=r&&h.every(([,w])=>w.state==="forbidden"),f=r?v===0?S?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${v} 层，另有 ${h.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Ws("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${o(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${c(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${c(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${c(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${c(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${c(a.filter(w=>!w.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(Bo).map(w=>`<option value="${w}" ${e.listCategoryFilter===w?"selected":""}>${Bo[w]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Ie("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(f)}</span>
        </div>

        ${e.inventoryView==="topology"?lc(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?r?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${S?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(h.map(([,w])=>w.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${d?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(w=>`
                          <tr style="${t?"":"cursor:pointer;"} ${w.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(w.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(w.name)}</div>
                              <div class="pacom-row-sub">${t?o(nn(e.tree,w.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(w.logicalZoneId))} ｜ ${o(Bo[w.category])} ｜ v${w.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${w.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${w.hardwareBinding?w.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${w.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${w.physicalInstalled?"已复核":"待复核"}</span>
                                ${w.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${w.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${w.planPoint?`${Math.round(w.planPoint.x*100)}%, ${Math.round(w.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${w.hardwareBinding?`<strong>${o(w.hardwareBinding.protocol.toUpperCase())} · ${o(w.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(w.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${w.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${w.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const y=Ca(w.connectivity,!!w.hardwareBinding);return`<span class="pacom-badge ${y.cls}">${y.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(w.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(w.id)}">查看绑定</button>
                                ${fc("dep-device-"+w.id,w.name,`
                                ${w.hardwareBinding&&!w.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${o(w.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o(w.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${o(w.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${o(w.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${gc(e,!0)}
    </div>
  `}function Tp(e){if(e.tree.projects.length===0)return yn(e.canEdit,e.caps.spatial,"folder-kanban");const t=No(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(r=>[r.id,r])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(r=>[r.name,...r.deviceIds.map(c=>a.get(c)?.name??"")].some(c=>c.toLowerCase().includes(n))),l=s.filter(r=>r.track==="mesh_auto"),i=s.filter(r=>r.track==="cloud_biz"),d=s.find(r=>r.id===e.selectedGroupId)??s[0],m=r=>{const c=r.map(v=>a.get(v)?.name??v).slice(0,3);return c.length===0?"暂未编排成员设备":`${c.join("、")}${r.length>3?` 等 ${r.length} 台`:""}`},h=r=>{const c=r.deviceIds.map(S=>a.get(S)),v=r.track==="mesh_auto"&&r.groupType.includes("灯")&&!c.some(S=>S?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${r.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(r.id)}" aria-expanded="${r.id===d?.id}">${o(r.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(r.groupType)}</span>
          ${v?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${r.deviceIds.length} 台成员 · ${c.filter(S=>!S||S.connectivity!=="online").length} 台待检查 ｜ ${o(m(r.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(r.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${fc("dep-group-"+r.id,r.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(r.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(r.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${o(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${zn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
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
            ${zn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(h).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${o(d.name)} · 成员</h3>${d.deviceIds.map(r=>{const c=a.get(r);return c?`<div class="pacom-setting-row"><span>${o(c.name)} <small>${o(Ca(c.connectivity,!!c.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(r)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Rp(e){if(e.tree.projects.length===0)return yn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&hn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!hn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Ws("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?lc(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(d=>d.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function _o(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Bp(e,t,a,n="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return yn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const d=s.projects.find(h=>h.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!d)return hi(n);const m=s.buildings.filter(h=>h.projectId===d.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const h=m.find(r=>r.id===e.activeBuildingId)??m[0]??null;if(!h)return hi(n,"楼宇");if(e.session.scope.deploymentAccess==="project-directory"){const r=e.sortedBuildingFloors(h.id),c=e.projectDrill==="floor"&&r.find(S=>S.id===e.activeFloorId),v=al(d.name,h.name,c?c.name:void 0);if(c){const S=s.zones.filter(f=>f.floorId===c.id);return v+'<h3 class="dep-project-root-name">功能区</h3>'+(S.length?'<ul class="pacom-list">'+S.map(f=>"<li>"+o(f.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return v+Os((s.projectSpaces??[]).filter(S=>S.relatedBuildingIds.includes(h.id)),!1)+'<h3 class="dep-project-root-name">楼层</h3>'+(r.length?r.map(S=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+o(S.id)+'">'+o(S.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const r=e.sortedBuildingFloors(h.id),c=r.find(v=>v.id===e.activeFloorId)??r[0]??null;if(c)return Np(e,d,h,r,c,t,a)}return Op(e,d,h)}return hi(n,"楼宇")}function zp(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""}`}function al(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function Op(e,t,a){const{canEdit:n,caps:s}=e,l=_o(n,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),d=i.filter(y=>!y.plan),m=d.length,h=m===1?d[0]:null,r=i.filter(y=>e.tree.zones.filter(u=>u.floorId===y.id).length===0).length,c=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?Qi(a,i,e.tree.projectSpaces):[],v=i.filter(y=>!y.areaSqm),S=v.filter(y=>y.kind==="above"?!0:y.kind==="below"?e.batchAreaIncludeBelow:y.kind==="roof"?e.batchAreaIncludeRoof:!1),f=e.floorListSearch.trim().toLowerCase(),w=i.filter(y=>{if(e.floorListFilter==="missing_plan"&&y.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(u=>u.floorId===y.id).length>0)return!1;if(f){const u=e.tree.zones.filter(k=>k.floorId===y.id).map(k=>k.name).join(" ");if(!`${y.name} ${u}`.toLowerCase().includes(f))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${al(t.name,a.name)}
        ${Os((e.tree.projectSpaces??[]).filter(y=>y.projectId===t.id&&y.relatedBuildingIds.includes(a.id)),!1)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${o(a.imageUrl)}" alt="${o(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${n&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${o(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${o(zp(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Ie("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${o(a.id)}" ${l}>楼宇参数</button>
                   ${v.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${o(a.id)}" ${l}>批量填面积</button>`:""}
                   ${i.length>0&&c.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${o(a.id)}" ${l}>补齐缺失 ${c.length} 层</button>`:""}
                   ${i.length>0&&m===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${h?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${o(h.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o(h.id)}" accept="image/*" data-upload-floor="${o(h.id)}" ${l} />
               </label>`:m>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Ie("layers",20)}</div>
          <strong class="dep-empty-title">${o(a.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${i.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${m}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${r}</button>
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
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${S.length===0||!n||!s.spatial?"disabled":""}>应用至 ${S.length} 个空缺层</button>
                   </div>
                 </div>
                 <span class="pacom-row-sub">默认仅回填地上标准层（不覆盖已填楼层，自动排除 RF 屋面与地下室；可按需勾选扩展）。</span>
               </form>`:""}

        <div class="pacom-table-card">
          <div class="pacom-table-wrap">
            <table class="pacom-table">
              <thead>
                <tr>
                  <th>楼层</th>
                  <th>建筑面积</th>
                  <th>管理范围</th>
                  <th>2D 平面底图</th>
                  <th>功能区</th>
                  <th style="text-align:right;">操作</th>
                </tr>
              </thead>
              <tbody>
                ${w.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':w.map(y=>{const u=e.tree.zones.filter(k=>k.floorId===y.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(y.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${y.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(y.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${y.areaSqm?`${y.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${y.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${o(y.managementBoundary.areaName)}</span>${Nn(y)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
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
                                ${u.length>0?`<span>${u.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(u.slice(0,2).map(k=>k.name.replace(new RegExp(`^${y.name}\\s*`,"i"),"")).join("、"))}${u.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${w.length} / ${i.length} 层 ｜ 已传底图 ${i.length-m} 层</span>
          </div>
        </div>`}
    </div>
  `}function Np(e,t,a,n,s,l,i){const{canEdit:d,caps:m}=e,h=_o(d,m.spatial,"待后端空间建档接口对接"),r=_o(d,m.floorDocs,"待后端工程资料接口对接"),c=e.tree.zones.filter(k=>k.floorId===s.id),v=e.floorDocs.filter(k=>k.floorId===s.id),S=e.floorDevices.filter(k=>k.floorId===s.id),f=e.floorDeviceLoadState?.[s.id],w=Es(s.id,e.tree,e.session.scope,m.spatial,e.buildingDevicesByFloor.get(s.id),f),y=n.filter(k=>k.id!==s.id),u=d&&m.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${al(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${c.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Ie("building-2",16)}</button>${Ar(n,s.id,"drill-floor-btn")}${s.plan?Ld():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${u?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${u?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${h} />
        </label>
        ${s.managementBoundary?.mode==="partial"||c.some(k=>k.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${h}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Ie("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${u?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${u?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${h} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":l(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${f?.state==="loaded"?`已关联 ${S.length} 台设备`:"设备清单待核实"} ｜ ${c.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${w?`disabled title="${o(w)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${c.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${v.length}）</button>
            </div>
            ${zn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?c.length>0&&y.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${h}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!m.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!m.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${r} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${c.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${zr.map(k=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(k.key)}" data-tpl-floor="${o(s.id)}" ${h}>+ ${o(k.label)}</button>`).join("")}
                    </div>
                  </div>`:c.map(k=>e.editingZoneId===k.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(k.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(k.name)}" required ${h} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${h}>
                                  ${Object.keys(co).map(D=>`<option value="${D}" ${k.category===D?"selected":""}>${co[D]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${h}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(k.name)} <span class="pacom-badge pacom-badge--neutral">${o(co[k.category]??k.category)}</span></span><span class="pacom-row-sub">${k.outline?bo(k,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(k.id)}" ${Nn(s)?'disabled title="请先复核管理边界"':h}>${k.outline?bo(k,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(k.id)}" ${h}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(k.id)}" ${h}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(s.name)} 东侧实验区" required ${h} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${h}>
                    ${Object.keys(co).map(k=>`<option value="${k}">${co[k]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${h}>+ 添加功能区</button>
              </form>`:v.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':v.map(k=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(k.name)}</span>
                        <span class="pacom-row-sub">${o(k.boundScope)} · ${k.planVersion?`关联底图 v${k.planVersion}`:"未记录底图版本"} ｜ ${o(k.size)} ｜ ${o(k.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(k.id)}" data-doc-category="${o(k.id)}" aria-label="资料分类" style="width:108px;" ${_o(d,m.manageDocs,"待后端资料分类接口对接")}>
                          ${Hd.map(D=>`<option value="${D}" ${k.category===D?"selected":""}>${D}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(k.id)}">${k.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(k.id)}" ${_o(d,m.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function bs(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(d=>d.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function oo(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function Hp(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:oo(e,"bName"),area:oo(e,"bArea"),stdFloorArea:oo(e,"bStdFloorArea"),above:oo(e,"bAbove"),below:oo(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:oo(e,"bSelectedFloors"),imageUrl:t}}function ar(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const l=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(l)||l<0||l>ea.above||!Number.isInteger(i)||i<0||i>ea.below||!(l||i||e.hasRoof))return null;l!==t.aboveFloors&&(s.aboveFloors=l),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function Co(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function Up(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const so=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Wp={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},hs=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Vp(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const d=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:d,devices:m,canWrite:h}=l;if(!i.plan)return"";const r=e.get(i.id),c=r&&h(r.id)?r:void 0,v=d.find(k=>k.id===t.get(i.id)),S=Nn(i),f=!!(c&&(c.conflict||!Up(c,l))),w=!!c&&!f,y=d.filter(k=>k.outline).length,u=c?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${c?`<strong role="heading" aria-level="3">${c.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(k=>`<option value="${o(k.id)}"${k.id===v?.id?" selected":""}>${o(k.name)}${k.outline?bo(k,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${v&&h(v.id)?`<button type="button" class="pacom-btn" data-zone-edit${S?" disabled":""}>${v.outline?bo(v,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${h()?`<button type="button" class="pacom-btn" data-zone-new${S?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${w?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(c.name)}"${u}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${u}>${Object.entries(co).map(([k,D])=>`<option value="${k}"${c.category===k?" selected":""}>${D}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${tl(i,d,{selectedId:v?.id,omitId:w?c.id:void 0,action:c?void 0:"pick-zone",labels:!c})}
        ${m.filter(k=>k.floorId===i.id&&k.planPoint).map(k=>`<span class="dep-zone-device" data-zone-device="${o(k.id)}" style="${hs(k.planPoint)}" title="${o(k.name)}"></span>`).join("")}
        ${w?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${f?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${w?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${u}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${u}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${u}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${u}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${u}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${c.saving?"保存中…":"保存功能区"}</button></div>`:!f&&(S||y<d.length)?`<p class="pacom-row-sub">${S?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-y} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,d){const{floor:m,zones:h}=i,r=l.querySelector("[data-zone-workspace]");if(!r||r.dataset.zoneWorkspace!==m.id)return;const c=N=>r.querySelector(N),v=N=>{r.isConnected&&(r.outerHTML=n(i),s(l,i,d),l.querySelector(N)?.focus())},S=N=>{t.set(m.id,N),v("[data-zone-choice]")};c("[data-zone-search]")?.addEventListener("input",N=>{const G=N.currentTarget.value.trim().toLowerCase();r.querySelectorAll("[data-zone-choice] option").forEach(X=>{X.hidden=!!X.value&&!X.text.toLowerCase().includes(G)})}),c("[data-zone-choice]")?.addEventListener("change",N=>S(N.currentTarget.value)),r.querySelectorAll("[data-pick-zone]").forEach(N=>N.addEventListener("click",()=>S(N.dataset.pickZone)));const f=h.find(N=>N.id===t.get(m.id));c("[data-zone-new]")?.addEventListener("click",()=>{a(m),v("[data-zone-name]")}),c("[data-zone-edit]")?.addEventListener("click",()=>{a(m,f),v("[data-zone-name]")}),c("[data-zone-remove]")?.addEventListener("click",()=>{f&&d.remove(f)}),c("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(m.id),v("[data-zone-choice]")}),c("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(m.id),await d.reload()});const w=e.get(m.id),y=c("[data-zone-canvas]");if(!w||!y)return;const u=w,k=c("[data-zone-vertex]"),D=c("[data-zone-save]"),E=c("[data-zone-name]"),Y=c("[data-zone-type]"),b=c("[data-zone-drop-vertex]"),se=c("[data-zone-insert]"),H=c("[data-zone-undo]"),x=c("[data-zone-handles]"),ie=c("[data-zone-line]"),ye=c("[data-zone-cursor]"),Ee=c("[data-zone-error]"),pe=c("[data-zone-count]");function Ce(N){ie.setAttribute("points",Wi(N)),x.innerHTML=N.map((G,X)=>`<i class="dep-zone-handle${X===u.selected?" is-selected":""}" style="${hs(G)}"></i>`).join(""),ye.style.cssText=hs(u.cursor)}function Pe(){Ce(u.vertices);const N=u.insertAfter===void 0?"新增顶点":`在顶点 ${u.insertAfter+1} 后新增`;k.innerHTML=`<option value="-1">${N}</option>`+u.vertices.map((X,de)=>`<option value="${de}">顶点 ${de+1}</option>`).join(""),k.value=String(u.selected),b.disabled=u.saving||u.selected<0,se.disabled=b.disabled||u.vertices.length>=To,H.disabled=u.saving||!u.history.length,pe.textContent=`${u.vertices.length} 个顶点`;const G=Tc(m,h,u.vertices,u.id);Ee.textContent=u.error||(u.vertices.length>=3?G:""),Ee.hidden=!Ee.textContent,D.disabled=u.saving||!u.name.trim()||!!G}function Le(N,G){u.history.push(u.vertices),u.vertices=N,Co(u,G),u.error="",Pe()}function Te(N){if(!u.saving)if(u.cursor=N,u.selected>=0){const G=u.vertices[u.selected];(G.x!==N.x||G.y!==N.y)&&Le(u.vertices.map((X,de)=>de===u.selected?N:X),u.selected)}else if(u.vertices.length<To){const G=[...u.vertices];G.splice(u.insertAfter===void 0?G.length:u.insertAfter+1,0,N),Le(G,-1)}else u.error=`最多可绘制 ${To} 个顶点。`,Pe()}const qe=N=>{const G=y.getBoundingClientRect();return{x:so((N.clientX-G.left)/G.width),y:so((N.clientY-G.top)/G.height)}};let F;y.addEventListener("pointerdown",N=>{if(N.button!==0||u.saving||F)return;N.preventDefault(),y.focus({preventScroll:!0});const G=qe(N),X=y.getBoundingClientRect();let de=-1,xe=N.pointerType==="touch"?13:8;u.vertices.forEach((Ve,ne)=>{const R=Math.hypot((G.x-Ve.x)*X.width,(G.y-Ve.y)*X.height);R<xe&&(de=ne,xe=R)}),de>=0&&Co(u,de),F={id:N.pointerId,vertex:de,x:N.clientX,y:N.clientY},y.setPointerCapture(N.pointerId),Pe()}),y.addEventListener("pointermove",N=>{if(F?.id!==N.pointerId||F.vertex<0)return;const G=qe(N);Ce(u.vertices.map((X,de)=>de===F.vertex?G:X))}),y.addEventListener("pointerup",N=>{if(F?.id!==N.pointerId)return;const G=Math.hypot(N.clientX-F.x,N.clientY-F.y)>2;F.vertex<0||G?Te(qe(N)):Pe(),F=void 0}),y.addEventListener("pointercancel",()=>{F=void 0,Pe()}),y.addEventListener("keydown",N=>{if(u.saving)return;const G=Wp[N.key];if(G){N.preventDefault();const X=N.shiftKey?.05:.01;u.cursor={x:so(u.cursor.x+G[0]*X),y:so(u.cursor.y+G[1]*X)},ye.style.cssText=hs(u.cursor)}else(N.key==="Enter"||N.key===" ")&&(N.preventDefault(),Te({...u.cursor}))}),k.addEventListener("change",()=>{Co(u,Number(k.value)),Pe(),y.focus()}),E.addEventListener("input",()=>{u.name=E.value,Pe()}),Y.addEventListener("change",()=>{u.category=Y.value}),se.addEventListener("click",()=>{const N=u.selected,G=u.vertices[N],X=u.vertices[(N+1)%u.vertices.length];Co(u,-1),u.insertAfter=N,u.cursor={x:so((G.x+X.x)/2),y:so((G.y+X.y)/2)},Pe(),y.focus()}),b.addEventListener("click",()=>{Le(u.vertices.filter((N,G)=>G!==u.selected),-1),y.focus()}),H.addEventListener("click",()=>{u.vertices=u.history.pop(),Co(u,-1),u.error="",Pe(),y.focus()}),D.addEventListener("click",async()=>{if(!(D.disabled||u.saving)){u.saving=!0;for(const N of r.querySelectorAll("input,select,button"))N.disabled=!0;D.textContent="保存中…";try{const N=await d.save({id:u.id,name:u.name.trim(),category:u.category,floorId:m.id,expectedRevision:u.revision,drawing:{vertices:structuredClone(u.vertices),expectedPlanVersion:u.planVersion,expectedBoundaryRevision:u.boundaryRevision}});e.get(m.id)===u&&e.delete(m.id),t.set(m.id,N.id),d.saved(N)}catch(N){u.saving=!1,u.conflict=[404,409,412].includes(Number(N?.status))||/^(404|409|412) /.test(String(N instanceof Error?N.message:N)),u.error=(N instanceof Error?N.message:String(N)).replace(/^\d{3} [A-Z_]+: /,""),r.isConnected?v(u.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===m.id&&await d.reload()}}}),Pe()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const ys=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function vc(e,t){const a=e.map(({x:i,y:d})=>`${i*1e3},${d*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:d})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${d*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function Ls(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Li(e.vertices))}function nr(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function bc(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Zp(e,t){if(!bc(e,t))return`<div class="dep-boundary-editor">
      <p role="status">楼层图纸或管理边界已变更。请在最新图纸上重新核对后保存。</p>
      <button type="button" class="pacom-btn" data-boundary-reset>载入最新版本</button>
      <button type="button" class="pacom-btn pacom-btn--ghost" data-boundary-cancel>取消</button>
    </div>`;const n=t.mode==="partial",s=t.saving?" disabled":"";return`<div class="dep-boundary-editor">
    <label class="dep-boundary-field">
      <span>管理方式</span>
      <select class="pacom-select" data-boundary-mode${s}>
        <option value="whole"${n?"":" selected"}>整层</option>
        <option value="partial"${n?" selected":""}${e.plan?"":" disabled"}>部分区域</option>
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${vc(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Ls(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function Gp(){const e=new Map;function t(n,s){const l=n.managementBoundary,i=s?e.get(n.id):void 0,d=Nn(n),m=l?.mode==="partial"?`${l.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${o(m)}</p>
        </div>
        ${!i&&s&&n.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${n.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?Zp(n,i):""}
    </section>`}function a(n,s,l,i){const d=n.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==s.id||!l)return;function m(E){d?.isConnected&&(d.outerHTML=t(s,l),a(n,s,l,i),E&&n.querySelector(E)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,nr(s)),m("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,nr(s)),m("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),m("[data-boundary-open]")});const h=e.get(s.id);if(!h||!bc(s,h))return;const r=h,c=d.querySelector("[data-boundary-canvas]"),v=d.querySelector("[data-boundary-save]"),S=d.querySelector("[data-boundary-undo]"),f=d.querySelector("[data-boundary-count]"),w=d.querySelector("[data-boundary-error]");let y=r.vertices.at(-1)??{x:.5,y:.5},u=!1;function k(){c&&(c.innerHTML=vc(r.vertices,u?y:void 0)),v&&(v.disabled=!Ls(r)),S&&(S.disabled=!r.vertices.length||r.saving),f&&(f.textContent=`${r.vertices.length} 个顶点`),w&&(w.textContent=r.error,w.hidden=!r.error)}function D(E){r.saving||(r.vertices.length>=To?r.error=`边界最多可添加 ${To} 个顶点。`:(r.vertices.push(E),r.error=r.vertices.length>=3&&!Li(r.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),k())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",E=>{r.mode=E.currentTarget.value==="whole"?"whole":"partial",r.error="",m("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",E=>{r.areaName=E.currentTarget.value,v&&(v.disabled=!Ls(r))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{r.vertices=[],r.error="",k(),c?.focus()}),S?.addEventListener("click",()=>{r.vertices.pop(),r.error=r.vertices.length>=3&&!Li(r.vertices)?"请继续调整边界顶点。":"",k(),S.disabled&&c?.focus()}),c?.addEventListener("click",E=>{const Y=c.getBoundingClientRect();!Y.width||!Y.height||(y={x:ys((E.clientX-Y.left)/Y.width),y:ys((E.clientY-Y.top)/Y.height)},D(y))}),c?.addEventListener("focus",()=>{u=!0,k()}),c?.addEventListener("blur",()=>{u=!1,k()}),c?.addEventListener("keydown",E=>{if(r.saving)return;if(E.key==="Enter"||E.key===" "){E.preventDefault(),D({...y});return}const b={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[E.key];if(!b)return;E.preventDefault();const se=E.shiftKey?.05:.01;y={x:ys(y.x+b[0]*se),y:ys(y.y+b[1]*se)},k()}),v?.addEventListener("click",async()=>{if(!Ls(r))return;r.saving=!0,m();let E;try{E=await i({floorId:s.id,expectedPlanVersion:r.expectedPlanVersion,expectedBoundaryRevision:r.expectedBoundaryRevision,boundary:r.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:r.areaName.trim(),vertices:structuredClone(r.vertices)}}),e.get(s.id)===r&&e.delete(s.id)}catch(x){r.error=(x instanceof Error?x.message:String(x)).replace(/^\d{3} [A-Z_]+: /,""),r.saving=!1}const Y=n.querySelector("[data-floor-management-boundary]");if(!Y||Y.dataset.floorManagementBoundary!==s.id)return;const b=Number(Y.dataset.boundaryPlanVersion),se=Number(Y.dataset.boundaryRevision);if(b!==r.expectedPlanVersion||se!==r.expectedBoundaryRevision&&se!==E?.managementBoundary?.revision)return;const H=E??s;Y.outerHTML=t(H,l),a(n,H,l,i),n.querySelector(E?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function or(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=La(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function pn(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Si(){return{imageSequence:0,readingImage:!1,saving:!1}}const Kp="pacom.web.deployState.v2";function Yp(e){try{if(sa.tab){const t=sa.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Xp(e,t,a,n,s,l=new Map){let i=a;const d=Od(t),m=el(e),h=Gp(),r=Vp(),c=[Kp,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),v=Yp(c),S=new URLSearchParams(window.location.hash.split("?")[1]??"");let f=S.get("space")??"",w=S.get("spaceFloor")??"",y=".pacom-path-trigger",u="",k,D;const E=S.get("sec"),Y=S.get("floor");let b=E?E==="floorplan"||E==="devices"?"device_marking":E==="inventory"?"device_list":E==="groups"?"device_groups":E==="network"||E==="network_topo"?"device_network":E==="connections"?"connections":E==="overview"||E==="acceptance"?"acceptance":"project_config":v.activeNav??"project_config";const se=i.scope.deploymentAccess==="project-directory";se&&(b="project_config");let H=E==="floors"?"floor":E==="buildings"?"building":!E&&v.projectDrill?v.projectDrill:"overview",x=sn();const ie=$o();let ye;const Ee=new Map;for(const[I,L]of Object.entries(v.directories??{})){if(!L||!["cards","list","map"].includes(L.mode))continue;const we=["default","name-asc","name-desc","count-asc","count-desc"],V=L.sort==="reverse"?"name-desc":L.sort==="name"?"name-asc":L.sort;Ee.set(I,{mode:L.mode,sort:we.includes(V)?V:"default",layer:L.layer==="satellite"?"satellite":"street",view3d:L.view3d===!0,selectedId:typeof L.selectedId=="string"?L.selectedId:void 0,scrollTop:Number.isFinite(L.scrollTop)?L.scrollTop:0})}const pe=history.state?.catalogReturn;let Ce=!0,Pe,Le,Te,qe,F=!1,N=!0,G=b;const X=[c,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let de,xe=!1,Ve="";try{const I=JSON.parse(sa.tab.getItem(X)??"null");typeof I?.id=="string"&&typeof I.name=="string"&&(de=I)}catch{}let ne=de?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),R=Oa(ne,i.scope);function Ze(I,L){const{scope:we}=i;if(se||i.role!=="org_admin"||we.allowedZoneIds?.length)return!1;const V=new Set(we.allowedProjectIds),Oe=new Set(we.allowedBuildingIds),rt=new Set(we.allowedFloorIds);if(!I&&!L&&ne.projects.some(Ue=>!V.has(Ue.id)))return!1;const mt=ne.buildings.filter(Ue=>(!I||Ue.id===I)&&(!L||Ue.projectId===L));if(mt.some(Ue=>!V.has(Ue.projectId)||!Oe.has(Ue.id)))return!1;const tt=new Set(mt.map(Ue=>Ue.id));return ne.floors.every(Ue=>!tt.has(Ue.buildingId)||rt.has(Ue.id))}function Me(){const I=new Set(R.floors.map(L=>L.id));for(const L of l.keys())(!i.scope.canEditDeployment||!I.has(L))&&l.delete(L)}Me();let C=[];const P=new Map;let ee={},me={};const Fe=new Map;let Xe=[],_={};const J=()=>({version:0,dirty:!0,lastSyncedAt:null});let Q=J(),fe={};const ae=new Map,be=new Set,O=new Set,A=new Set;let ue=[],T=[],te=[],De=new Set,ct=[],Je={},nt={},j={},B={},U=new Set;const W=new Map;let re=0,Ae=!1;const ze=S.get("scope"),Ye=Xc()?x.level==="all-projects"?x:{level:"project",projectId:x.projectId}:void 0,gt=ze?Gi(ze):Ye??v.workScope,wt=gt&&gt.level!=="all-projects"&&!R.projects.some(I=>I.id===gt.projectId)?{level:"all-projects"}:gt;x=cn(R,wt,v.activeProjectId);const it=Y&&R.projectSpaces?.find(I=>I.floors.some(L=>L.id===Y));it&&(E==="floors"||E==="projects"||!E)&&(b="project_config",H="overview",x={level:"project",projectId:it.projectId},f=it.id,w=Y);const Ke=v.reviewScope,Ot=x.level!=="all-projects"&&Ke&&Ke.level!=="all-projects"&&Ke.projectId===x.projectId;let ft=!(ze&&(b==="acceptance"||b==="connections"))&&Ot?cn(R,Ke):x;(b==="connections"||b==="acceptance")&&(x=ft),!ze&&!Y&&b==="project_config"&&!E&&v.projectLocation?.projectId!==(x.level==="all-projects"?"":x.projectId)&&(H="overview");const ia=x.level!=="all-projects"?x.projectId:"",Wt=x.level==="building"||x.level==="floor"?x.buildingId:"",ta=x.level==="floor"?x.floorId:"",ca=Y?R.floors.find(I=>I.id===Y):null,Xt=ca?R.buildings.find(I=>I.id===ca.buildingId):null,da=!!(Y&&!it&&(!Xt||!R.projects.some(I=>I.id===Xt.projectId)));da&&(b="project_config",H="overview");let ot=da?"":Xt?.projectId??ia,ht=(da?void 0:Xt?.id)??(Wt&&R.buildings.some(I=>I.id===Wt&&I.projectId===ot)?Wt:v.activeBuildingId&&R.buildings.some(I=>I.id===v.activeBuildingId&&I.projectId===ot)?v.activeBuildingId:R.buildings.find(I=>I.projectId===ot)?.id??""),He=(da?void 0:ca?.id)??(ta&&R.floors.some(I=>I.id===ta&&I.buildingId===ht)?ta:v.activeFloorId&&R.floors.some(I=>I.id===v.activeFloorId&&I.buildingId===ht)&&H==="floor"&&b==="project_config"?v.activeFloorId:"");ca&&Xt&&!da&&(x={level:"floor",projectId:Xt.projectId,buildingId:Xt.id,floorId:ca.id},(b==="connections"||b==="acceptance")&&(ft=x)),!da&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&wa(x);let na="all",Pa="",Wa=v.projectLocation;const Sa=new Map;let At,Dt=!f&&pe?.path===window.location.hash&&typeof pe.origin=="string"?{selector:pe.origin}:void 0,Jt=!1,Ta=!1,Va=!1,oe=!1,je=S.get("tab")==="docs"?"docs":"zones",ge=null,he="device",le="",$="",M="all",Z=!1,ce=!1,ve="binding",Se=null,Be=null;const lt=new Map;let ut=!1,et=!1,$e=1,st=0,Qe=0,kt=S.get("tab")==="topology"?"topology":"list",Lt="",Nt=null,xa="",Hn="all",Vs="all",nl="mesh",Zs=[],Go=S.get("tab")==="topology"?"topology":"list",ln="",$n="all",ka=null,va=null,Gs=null,ya=!1,wo=S.get("tab")==="history"?"history":"checks",ol="all",ba=null,Bt="",Vt=null,wn=!de&&S.get("new")==="project"&&i.scope.canEditDeployment&&d.spatial;if(S.has("new")){const I=new URL(window.location.href);S.delete("new");const L=S.toString();I.hash="deployment"+(L?"?"+L:""),history.replaceState(history.state,"",I)}let Sn=wn?$i():void 0,Un;wn&&(ot=ht=He="",x=wa({level:"all-projects"}),b="project_config",H="overview");let xt=Si(),Wn=!1,Ko=!1,Za=null,Ra=null,Yo=!1,Ks=null,xn=!1,So=!1,Ia=[],kn=!1,xo=[];const ko=v.markingOrigin;if(b==="device_marking"&&(!E||Y===v.activeFloorId)&&ko?.userId===i.userId&&ko.orgId===t.getActiveOrganizationId?.()&&ko.level==="floor"&&ko.projectId===ot){const I=bs(R,ko,ot),L=R.floors.find(we=>we.id===I.floorId&&i.scope.allowedFloorIds.includes(we.id));L&&(Vt={nav:"project_config",label:`${L.name} 配置`,projectOrigin:I})}let Io=null,Ga=new Set,Vn=null,Xo=!1,Zt=null,jo=null,Zn=null,In=!1,Eo="",Ys=0,Xs,Jo;const Qo=new Set,Gn=new Set;let _t=null,Kn=!1,Lo="",es=null,oa=null,Ka=null,It="",pa="",jn,rn=null;function Qt(I){pa="",rn=null,b==="device_marking"?($=I,It=""):(It=I,$="")}function Et(I,L=null){It="",$="",pa=ua(I),rn=L}let Ct=!1,ts;function Js(I=!1){if(b==="project_config"&&(Wa=ot?bs(R,{level:H,projectId:ot,buildingId:ht,floorId:He},ot):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const L={project_config:H==="building"?"buildings":H==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},we=new URLSearchParams({sec:L[b]});x.level==="floor"?we.set("floor",x.floorId):we.set("scope",ra(x)),f&&b==="project_config"&&(we.set("space",f),w&&we.set("spaceFloor",w)),H==="floor"&&b==="project_config"&&je==="docs"&&we.set("tab","docs"),(b==="device_list"&&kt==="topology"||b==="connections"&&Go==="topology")&&we.set("tab","topology"),b==="acceptance"&&wo==="history"&&we.set("tab","history");const V="#deployment?"+we;V!==ts&&V!==window.location.hash&&(ts&&!I?history.pushState({...history.state,deploymentScopeRoute:V},"",V):history.replaceState(history.state,"",V)),ts=V}try{sa.tab&&sa.tab.setItem(c,JSON.stringify({directories:Object.fromEntries(Ee),activeNav:b,projectDrill:H,activeProjectId:ot,activeBuildingId:ht,activeFloorId:He,projectLocation:Wa,workScope:x,reviewScope:ft,markingOrigin:b==="device_marking"&&Vt?.projectOrigin?{...Vt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ha(I){if(!I){Be=null;return}const L=lt.get(I.id);if(L){Be={...L.draft};return}const we=C.filter(V=>V.category==="gateway");Be={deviceId:I.id,gatewayId:I.hardwareBinding?.gatewayId??(I.category==="gateway"?I.id:we[0]?.id??""),protocol:I.hardwareBinding?.protocol??Ri[0],networkAddress:I.hardwareBinding?.networkAddress??"",portOrChannel:I.hardwareBinding?.portOrChannel??"",modbusUnitId:String(I.hardwareBinding?.modbusUnitId??""),physicalInstalled:I.physicalInstalled}}function qa(I){return[...R.floors.filter(L=>L.buildingId===I)].sort((L,we)=>vs(we.name)-vs(L.name))}function Qs(I){if(!I)return"未分配功能区";const L=R.zones.find(V=>V.id===I);if(!L)return I;const we=R.floors.find(V=>V.id===L.floorId);return we?L.name.replace(new RegExp(`^${we.name}\\s*`,"i"),""):L.name}function sl(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function as(){oa&&(Wn||Ra)?oa=null:bt()}function bt(){if(!(kn||xt.saving)){if(_t){const I=_t.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(I)}"]`)?.focus({preventScroll:!0}))}(Wn||Ra)&&xt.catalogOrigin&&(Dt={selector:xt.catalogOrigin}),xn&&(Ia=[],xo=[],queueMicrotask(sl)),Bt="",wn&&(Dt={selector:"[data-open-new-proj]"}),wn=!1,Sn=void 0,xt=Si(),Wn=!1,Ko=!1,Za=null,Ra=null,Yo=!1,Ks=null,xn=!1,Io=null,Vn=null,Xo=!1,Zt=null,jo=null,Zn=null,In=!1,Ys++,Xs=void 0,_t=null,Kn=!1,Lo="",es=null,oa=null}}function il(){return!!(wn||Wn||Ko||Ra||Yo||xn||Io||Vn||Xo||Zt||jo||In||_t||es||oa)}function ei(){if(b==="connections"||b==="acceptance"){x=ft=cn(R,ft,ot);return}if(b==="project_config"){if(!ot){x={level:"all-projects"},H="overview";return}const I=bs(R,{level:H,projectId:ot,buildingId:ht,floorId:He},ot);I.level==="floor"?x={level:"floor",projectId:I.projectId,buildingId:I.buildingId,floorId:I.floorId}:I.level==="building"?x={level:"building",projectId:I.projectId,buildingId:I.buildingId}:x=cn(R,void 0,I.projectId)}else x=cn(R,x,ot)}function Aa(I){const L=R.floors.find(Oe=>Oe.id===I);if(!L)return;He&&He!==L.id&&(Se?W.set(He,{selectedId:Se,drawerOpen:ce,drawerTab:ve}):W.delete(He)),He=L.id,ht=L.buildingId;const we=R.buildings.find(Oe=>Oe.id===L.buildingId);we&&(ot=we.projectId,x={level:"floor",projectId:we.projectId,buildingId:we.id,floorId:L.id});const V=W.get(L.id);V?(Se=V.selectedId,ce=V.drawerOpen,ve=V.drawerTab):(Se=null,ce=!1),et=!1,ge=null,$e=1,st=0,Qe=0}function ns(){if(b!=="project_config")return;const I=H==="building"?ht:H==="overview"?ot||"all":"",L=e.querySelector("#deployment-content");if(I&&L){Sa.set(I,L.scrollTop);const we=Ee.get(ra(x));we&&(we.scrollTop=L.scrollTop)}}function ll(I){if(!I&&x.level==="all-projects"){ot=ht=He="",H="overview";return}const L=bs(R,I,ot);ot=L.projectId,ht=L.buildingId??"",He=L.floorId??"",H=L.level,Dt=L.level==="floor"?{selector:"[data-jump-floor-marking]"}:L.level==="building"?{selector:"[data-project-location-current]",scrollTop:Sa.get(ht)}:{selector:"[data-project-config-heading]",scrollTop:Sa.get(ot)}}async function Mt(){if(se)return;const I=++re,L=He;if(!L){C=[],Xe=[],_={},Q=J(),ue=[],T=[];return}let we=null;const V=[],Oe=(Ne,Ft)=>{const{status:Tt,detail:Ht}=La(Ft);V.push(Tt==="forbidden"?`无权查看${Ne}（403）`:`${Ne}加载失败：${Ht}`)},[rt,mt,tt,Ue,dt,We,yt,St]=await Promise.all([t.getFloorDevices(L).catch(Ne=>(we=Ne,null)),t.listLightMarkers?t.listLightMarkers(L).catch(Ne=>(Oe("照明灯点",Ne),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(L).catch(Ne=>(Oe("Mesh 角色",Ne),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(L).catch(Ne=>(Oe("边缘同步",Ne),J())):Promise.resolve(J()),t.listDeviceGroups?t.listDeviceGroups(L).catch(Ne=>(Oe("设备分组",Ne),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(L).catch(Ne=>(Oe("工程资料",Ne),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(L).catch(Ne=>(Oe("全层自检",Ne),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(L).catch(Ne=>(Oe("配置版本",Ne),"")):Promise.resolve("")]);if(I!==re||L!==He)return;if(we!==null){const Ne=or(we,nn(R,L,!0));C=[],P.delete(L),me[L]=Ne,Et(Ne.message??"设备列表加载失败")}else C=_a(rt??[],L,i.scope),P.set(L,C),me[L]={state:"loaded"},V.length>0&&Et(V.join("；"));const Ge=new Set(C.map(Ne=>Ne.id));if(Xe=mt.filter(Ne=>Ge.has(Ne.deviceId)&&Ne.floorId===L),_=Object.fromEntries(Object.entries(tt).filter(([Ne])=>Ge.has(Ne))),Q=Ue,fe[L]=Ue,ue=dt.filter(Ne=>Ne.floorId===L).map(Ne=>({...Ne,deviceIds:Ne.deviceIds.filter(Ft=>Ge.has(Ft))})).filter(Ne=>!i.scope.allowedZoneIds?.length||Ne.deviceIds.length>0),T=We,St?nt[L]=St:delete nt[L],yt?B[L]=yt:delete B[L],ae.clear(),t.getDeviceParams){const Ne=t.getDeviceParams.bind(t);await Promise.all(C.map(async Ft=>{try{if(!St)throw new Error("尚未读到楼层配置版本，请重新读取。");const Tt=await Ne(Ft.id);if(!Fp(Tt))throw new Error("参数响应格式无效");I===re&&ae.set(Ft.id,{state:"loaded",values:Tt,signature:St})}catch(Tt){I===re&&ae.set(Ft.id,{state:"error",message:"设备参数读取失败。"+ua(Tt)})}}))}if(I!==re||L!==He)return;Se&&!C.some(Ne=>Ne.id===Se)&&(Se=null,ce=!1,ut=!1,Be=null);const pt=C.find(Ne=>Ne.id===Se);(!Be||Be.deviceId!==pt?.id)&&ha(pt)}let os=0,ti=0;async function En(){if(se)return;const I=++ti,L=x.level==="all-projects"?R.projects.map(V=>V.id):[x.projectId].filter(Boolean),we=await Promise.allSettled(L.map(V=>t.listConnections(V)));I===ti&&(te=[],De=new Set,we.forEach((V,Oe)=>{const rt=L[Oe];V.status==="fulfilled"?te.push(...V.value.filter(mt=>mt.projectId===rt)):De.add(rt)}))}async function Ya(){if(se)return;const I=++os,L=x,we=zs(R,L),V=we.flatMap(Ge=>qa(Ge.id)).filter(Ge=>L.level!=="floor"||Ge.id===L.floorId),Oe=b==="acceptance"||L.level==="floor",rt=b==="device_groups"&&L.level!=="floor",mt=new Map;async function tt(Ge,pt,Ne){try{return await Ne}catch(Ft){const Tt=mt.get(Ge)??[];Tt.push(pt+"读取失败。"+ua(Ft)),mt.set(Ge,Tt);return}}const Ue=await Promise.all(we.map(async Ge=>{const[pt,Ne,Ft]=await Promise.all([tt(Ge.id,"图纸变更",t.listPlanChangeAlerts?.(Ge.id)),Oe?tt(Ge.id,"本期范围",t.listDeferredFloorIds?.(Ge.id)):void 0,Oe&&!i.scope.allowedZoneIds?.length?tt(Ge.id,"交付证据",t.listDeliverySnapshotMeta?.(Ge.id)):void 0]);return{alerts:pt,deferred:Ne??[],evidence:Ft}})),dt=async Ge=>{let pt=null;const[Ne,Ft,Tt,Ht,Kt,Xa]=await Promise.all([t.getFloorDevices(Ge.id).catch(aa=>(pt=aa,null)),Oe?tt(Ge.id,"边缘同步",t.getEdgeSyncState?.(Ge.id)):void 0,Oe?tt(Ge.id,"全层自检",t.getFloorFttRecord?.(Ge.id)):void 0,Oe&&un(R,i.scope,Ge.id)?tt(Ge.id,"交付批次",t.listDeliveryBatches(Ge.id)):void 0,Oe?tt(Ge.id,"配置版本",t.getFloorCurrentSignature?.(Ge.id)):void 0,rt?tt(Ge.id,"设备分组",t.listDeviceGroups?.(Ge.id)):void 0]);return{id:Ge.id,devices:Ne,deviceError:pt,sync:Ft,ftt:Tt,deliveries:Ht??[],signature:Kt,floorGroups:Xa}},We=[];for(let Ge=0;Ge<V.length;Ge+=4){if(I!==os)return;We.push(...await Promise.all(V.slice(Ge,Ge+4).map(dt)))}if(I!==os)return;Fe.clear(),P.clear(),me={},fe={},B={},j={},U=new Set,Je={},nt={};const yt=new Map;for(const Ge of Ue){Object.assign(j,Ge.alerts),Object.assign(Je,Ge.evidence);for(const pt of Ge.deferred)U.add(pt)}ee={};const St=[];for(const Ge of V){const pt=[...mt.get(Ge.buildingId)??[],...mt.get(Ge.id)??[]];pt.length&&(ee[Ge.id]=pt.join("；"),St.push(nn(R,Ge.id,!0)+"："+ee[Ge.id]))}for(const Ge of We){if(Ge.deviceError!==null||Ge.devices===null){const pt=or(Ge.deviceError,nn(R,Ge.id,!0));me[Ge.id]=pt,St.push(pt.message??"设备列表加载失败")}else P.set(Ge.id,_a(Ge.devices,Ge.id,i.scope)),me[Ge.id]={state:"loaded"};Ge.floorGroups&&Fe.set(Ge.id,Ge.floorGroups.length),Ge.sync&&(fe[Ge.id]=Ge.sync),Ge.ftt&&(B[Ge.id]=Ge.ftt),Ge.signature&&(nt[Ge.id]=Ge.signature);for(const pt of Ge.deliveries)pt.floorId===Ge.id&&yt.set(pt.id,pt)}St.length>0&&Et(St.join("；")),ct=[...yt.values()].sort((Ge,pt)=>pt.frozenAt.localeCompare(Ge.frozenAt))}async function Gt(I,L,we=!1,V=!1){pa="",rn=null;const Oe=!!(L||V||k),rt=Oe?await t.getSession():await t.getSession().catch(()=>null);if(Oe&&!rt)throw Error("当前机构授权尚未同步");if(rt&&(rt.userId!==i.userId||rt.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const mt=await t.getSpatialTree();if(Ct)return;const tt=Oa(mt,(rt??i).scope);if(L&&!tt.projects.some(Ue=>Ue.id===L.id))throw Error("当前授权空间尚未返回新项目");if(rt&&(i=rt,(L||I||we||V)&&s?.(rt)),ne=mt,R=tt,Me(),L?(b="project_config",H="overview",ot=L.id,ht=He="",x=ft=wa({level:"project",projectId:L.id}),It=`已创建项目「${L.name}」。`,Dt={selector:"[data-space-create-menu]"}):V&&(ot=ht=He="",x=wa({level:"all-projects"}),b="project_config",H="overview",It="",Dt={selector:R.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),I?.kind==="project"&&I.fromCatalog){ot=ht=He="",x=wa({level:"all-projects"});const Ue=bi(ma()),dt=Ue[Math.min(I.index,Ue.length-1)],We=Ee.get("all");We&&(We.selectedId=dt?.project.id),Dt={selector:dt?us(dt.project.id):"[data-open-new-proj]"}}else if(I?.kind==="project")ot=R.projects[Math.min(I.index,R.projects.length-1)]?.id??"",Dt={selector:ot?".pacom-path-trigger":"[data-open-new-proj]"};else if(I?.kind==="building"){const Ue=R.buildings.filter(We=>We.projectId===ot),dt=Ue[Math.min(I.index,Ue.length-1)];Dt={selector:dt?`[data-drill-building="${CSS.escape(dt.id)}"]`:"[data-space-create-menu]"}}if(R.projects.length===0)ot="",ht="",He="",H="overview";else{ot&&!R.projects.some(We=>We.id===ot)&&(ot="",H="overview");const Ue=R.buildings.filter(We=>We.projectId===ot);Ue.some(We=>We.id===ht)||(ht=Ue[0]?.id??"",H!=="overview"&&(H="overview"),He=""),(ht?qa(ht):[]).some(We=>We.id===He)||(He="",H==="floor"&&(H=ht?"building":"overview"))}if(ei(),await Promise.all([En(),Ya()]),await Mt(),I&&(jn=void 0),we&&(k=void 0),L||V){de=void 0;try{sa.tab.removeItem(X)}catch{}}K()}async function ai(){if(!(k==="reading"||Ct)){k="reading",K();try{await Gt(void 0,void 0,!0)}catch{if(Ct)return;k="retry",K(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}}async function ss(I,L=!1){if(!xe){xe=!0,de={id:I.id,name:I.name},Ve="正在读取当前机构的授权项目…";try{sa.tab.setItem(X,JSON.stringify(de))}catch{}K();try{await Gt(void 0,L?void 0:I,!1,L)}catch{if(!e.isConnected)return;Ve=L?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{xe=!1,e.isConnected&&de&&(It="",Dt={selector:"[data-reload-created]"},K())}}}async function ni(I){try{await Gt(I)}catch{if(!e.isConnected)return;jn=I,Dt={selector:"[data-reload-after-deletion]"},K()}}const oi=I=>{if(!document.body.contains(e)){document.removeEventListener("keydown",oi),document.removeEventListener("click",is),rs?.(),m.destroy();return}if(!(I.isComposing||I.keyCode===229)&&!((D?.open||e.querySelector(".sp-dialog:modal"))&&I.key==="Escape")){if(I.key==="Escape"){const L=e.querySelector(".dep-action-popover:popover-open");if(L){I.preventDefault(),L.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(L.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&I.preventDefault(),xt.saving)return;Ka?(Ka=null,K()):il()?(as(),K()):ya||va||Jt?(ya=!1,va=null,Jt=!1,K()):F?(F=!1,K(),e.querySelector(".pacom-path-trigger")?.focus()):et?(et=!1,K()):ce&&gl();return}kp(I,e)}},is=I=>{if(!document.body.contains(e)){document.removeEventListener("click",is);return}const L=I.target;ya&&!L?.closest(".dep-more-wrap")&&(ya=!1,K()),va&&!L?.closest(".dep-conn-ops")&&(va=null,K()),Jt&&!L?.closest(".dep-l2-more-wrap")&&(Jt=!1,K()),F&&!L?.closest('[data-role="global-space-wrap"]')&&(F=!1,K())};function ls(){const I=e.querySelector('[data-role="dep-viewport"]');I&&(I.style.transform=`translate(${st}px, ${Qe}px) scale(${$e})`);const L=e.querySelector('[data-role="dep-zoom-label"]');L&&(L.textContent=`${Math.round($e*100)}%`)}let Ln,si=!1;function Cn(I){return I.kind==="connection_probe"?b==="connections"&&ro(te,x,i.scope).some(L=>L.id===I.objectId&&L.projectId===I.projectId):I.kind==="floor_test"&&b==="acceptance"?Dn(ma()).some(L=>L.id===I.floorId):ot===I.projectId&&He===I.floorId}async function Yn(I,L,we,V,Oe=!1){if(si||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const rt=I==="connection_probe"?ro(te,x,i.scope).find(Ue=>Ue.id===L):void 0;if(I==="connection_probe"&&!rt)return;const mt=rt?.projectId??R.buildings.find(Ue=>Ue.id===R.floors.find(dt=>dt.id===V)?.buildingId)?.projectId;if(!mt||!i.scope.allowedProjectIds.includes(mt)||V&&!i.scope.allowedFloorIds.includes(V))return;const tt=Oe?Ln?.request:{requestId:crypto.randomUUID(),kind:I,objectId:L,projectId:mt,floorId:V,deviceIds:we};if(!(!tt||!Cn(tt))){si=!0,Oe||(Ln=void 0),pa="",It="",K();try{if(I==="floor_test"&&(!V||!un(R,i.scope,V)))throw new Error("全层自检需要完整楼层权限。");if(I==="floor_test"&&V&&!Oe&&(tt.configSignature=await t.getFloorCurrentSignature?.(V),!tt.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Ct||!Cn(tt))return;const Ue=Oe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(tt.requestId,tt):await t.runDeploymentDiagnostic(tt),dt=jr(tt,Ue,t.mode);if(Cn(tt)){Ln={request:tt,receipt:Ue};const yt=`${t.mode==="demo"?"演示回执":"设备回执"}：${dt.confirmed} 已确认、${dt.waiting} 待回读、${dt.failed} 失败。`;dt.failed?Et(yt):Qt(yt)}if(I==="floor_test"&&V&&dt.total&&dt.confirmed===dt.total&&t.recordFloorFttPass){if(Ct||!Cn(tt))return;const We=tt.configSignature,yt=await t.getFloorCurrentSignature?.(V);if(!yt||!We)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Ct||!Cn(tt))return;if(We!==yt)throw new Error("楼层配置已变化，请重新发起全层自检");const St=await t.recordFloorFttPass(V,dt.total,{requestId:tt.requestId,configSignature:We});(Dn(ma()).some(Ge=>Ge.id===V)||He===V)&&(B[V]=St)}}catch(Ue){Cn(tt)&&Et(`未取得有效设备回执。${ua(Ue)}`)}finally{si=!1,K()}}}function rl(I){Yn("device_test",I.id,[I.id],I.floorId)}async function cl(I){const L=P.get(I)??[],we=go(ma(),I);if(we.deferred||we.blockers.some(V=>!V.includes("FTT"))||!L.length||fe[I]?.dirty||L.some(V=>!V.planPoint||!V.physicalInstalled||!V.hardwareBinding||V.connectivity!=="online")){Et("请先完成本层标记、绑定、现场复核、入网与配置同步。"),K();return}await Yn("floor_test",I,L.map(V=>V.id),I)}function yc(){const I=C.filter(hn),L=[],we=I.filter(We=>We.connectivity==="offline"),V=I.filter(Yi),Oe=I.filter(We=>We.connectivity==="online"),rt=I.filter(We=>!We.planPoint),mt=I.filter(We=>_[We.id]?.proxy).length,tt=I.filter(We=>_[We.id]?.relay).length,Ue=I.length?tt/I.length:0;I.length===0?L.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(we.length>0&&we.forEach(We=>L.push({level:"fail",title:`无线节点不可达：${We.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:We.id})),V.length>0&&L.push({level:"warn",title:`尚有 ${V.length} 台无线节点待绑定入网`,detail:`${V.map(We=>We.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:V[0]?.id}),we.length===0&&V.length===0&&Oe.length>0&&L.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Oe.length} 台已绑定无线节点均正常响应心跳。`})),I.length>0&&mt<1?L.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):mt>0&&L.push({level:"ok",title:`代理节点配置合理（${mt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ue>.25&&I.length>=4&&L.push({level:"warn",title:`中继比例偏高（${Math.round(Ue*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),rt.length>0&&L.push({level:"warn",title:`尚有 ${rt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Zs=L;const dt=L.filter(We=>We.level!=="ok").length;Qt(`已完成无线蓝牙 Mesh 网络体检（检测 ${I.length} 台节点，在线 ${Oe.length} 台，待处理 ${dt} 项）。`),K()}function $c(){const I=ma(),L=Ue=>nn(R,Ue,!0);if(b==="acceptance"){if(Dn(I).some(pt=>ee[pt.id])||i.scope.allowedZoneIds?.length){Et("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),K();return}const Ue=Dn(I).filter(pt=>!I.deferredFloorIds.has(pt.id)),dt=Ue.filter(pt=>me[pt.id]&&me[pt.id].state!=="loaded");if(dt.length>0){const pt=dt.map(Ne=>me[Ne.id]?.message??`${L(Ne.id)}：设备读取失败`).join("；");Et(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${pt}）。`),K();return}const We=[`[楼层部署汇总 - ${Zl(I)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ue.map(pt=>{const Ne=go(I,pt.id),Ft=Hr(I,pt.id,Ne);return[L(pt.id),Ne.deferred?"本期不纳入（暂缓）":"纳入本期",Ne.planAlert?"换图待核对":Ne.hasPlan?`已就绪(v${pt.plan?.planVersion??1})`:"待传底图",`${Ne.placedCount}/${Ne.deviceCount}`,`${Ne.boundVerifiedCount}/${Ne.deviceCount}`,`${Ne.onlineCount}/${Ne.deviceCount}`,Ne.deferred?"本期不纳入":Ne.deviceCount===0?"未部署":Ne.syncDirty?"待同步":"已同步",Ne.deferred?"不适用":Ne.deviceCount===0?"未部署":Ne.fttRecord?"已通过":"未自检",Ft.label,Ft.currentVersionTag||"—",Ne.blockers.join(" / ")||"无"].map(Ea).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ue.flatMap(pt=>(P.get(pt.id)??[]).map(Ne=>[L(pt.id),Ne.name,Ne.category,Qs(Ne.logicalZoneId),Ne.planPoint?`${Math.round(Ne.planPoint.x*100)}%/${Math.round(Ne.planPoint.y*100)}%`:"未标记",Ne.hardwareBinding?`${Ne.hardwareBinding.protocol} ${Ne.hardwareBinding.networkAddress}`:"未绑定",Ne.physicalInstalled?"已复核":"待复核",Ca(Ne.connectivity,!!Ne.hardwareBinding).label].map(Ea).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...ct.filter(pt=>Ue.some(Ne=>Ne.id===pt.floorId)).map(pt=>{const Ne=gn(I,pt),Ft=Je[pt.id],Tt=Ft?.signedOffBy?`签收:${Ft.signedOffBy}`:Ft?.rejectedBy?`退回:${Ft.rejectedBy}`:"—";return[pt.versionTag,L(pt.floorId),`${pt.verifiedCount}/${pt.deviceCount}`,Ne.actionLabel,Ne.validityLabel,Ne.latestEffectiveVersion,pt.frozenBy,Tt,pt.frozenAt,pt.note??""].map(Ea).join(",")})],yt=new Blob([`\uFEFF${We.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),St=URL.createObjectURL(yt),Ge=document.createElement("a");Ge.href=St,Ge.download=`pacom-deployment-checklist-${Zl(I).replaceAll(" / ","-")}.csv`,Ge.click(),URL.revokeObjectURL(St);return}const we=b==="device_list"?Ir(I):C,V=(b==="device_list"&&x.level!=="floor"?Object.entries(me):He&&me[He]?[[He,me[He]]]:[]).filter(([,Ue])=>Ue.state!=="loaded");if(V.length>0&&we.length===0){Et(`当前范围设备列表读取失败或无权查看，无法导出：${V.map(([,Ue])=>Ue.message).filter(Boolean).join("；")}`),K();return}const Oe=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...we.map(Ue=>[nn(R,Ue.floorId,!0),Ue.name,Ue.category,Qs(Ue.logicalZoneId),Ue.planPoint?`${Math.round(Ue.planPoint.x*100)}%/${Math.round(Ue.planPoint.y*100)}%`:"未标记",Ue.hardwareBinding?`${Ue.hardwareBinding.protocol} ${Ue.hardwareBinding.networkAddress}`:"未绑定",Ue.physicalInstalled?"已复核":"待复核",Ca(Ue.connectivity,!!Ue.hardwareBinding).label].map(Ea).join(",")),...V.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...V.map(([Ue,dt])=>[L(Ue),dt.state==="forbidden"?"无权查看（403）":"读取失败",dt.message??""].map(Ea).join(","))]:[]],rt=new Blob([`\uFEFF${Oe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),mt=URL.createObjectURL(rt),tt=document.createElement("a");tt.href=mt,tt.download="pacom-device-list.csv",tt.click(),URL.revokeObjectURL(mt),V.length>0&&(Et(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${V.map(([Ue])=>L(Ue)).join("、")}`),K())}async function wc(I){const L=R.buildings.find(V=>V.id===I);if(!L||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!Ze(L.id)||L.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const we=Qi(L,qa(L.id),R.projectSpaces);for(const V of we)await t.upsertFloor({buildingId:L.id,kind:V.kind,level:V.level,name:V.name,expectedBuildingPlan:{aboveFloors:L.aboveFloors,belowFloors:L.belowFloors,hasRoof:L.hasRoof}});return we.length}function Sc(I,L){const we=gn(ma(),I,L),V=[`[PACOM Station 单批交付快照 - ${I.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[I.versionTag,we.actionLabel,we.validityLabel,we.latestEffectiveVersion,L.floorName,L.planVersion>0?`v${L.planVersion}`:"无底图",`v${L.edgeSyncVersion}`,`${I.verifiedCount}/${I.deviceCount}`,I.frozenBy,I.frozenAt,L.signedOffBy??"—",L.signedOffAt??"—",L.rejectedBy??"—",L.rejectReason??"—",L.signOffNote??I.note??""].map(Ea).join(","),"","[逐设备核验快照]",...L.snapshotSource==="legacy_missing"?[Ea("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...L.devices.map(tt=>[tt.name,tt.category,tt.zoneLabel,tt.placed&&tt.planX!==void 0&&tt.planY!==void 0?`${Math.round(tt.planX*100)}%/${Math.round(tt.planY*100)}%`:tt.placed?"已标记":"未标记",tt.gatewayName??"—",tt.bound?`${(tt.protocol??"").toUpperCase()} ${tt.address??""}`:"未绑定",tt.portOrChannel??"—",tt.paramsSummary??"默认参数",tt.physicalInstalled?"已复核":"待复核",Ca(tt.connectivity,tt.bound).label].map(Ea).join(","))]],Oe=new Blob([`\uFEFF${V.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),rt=URL.createObjectURL(Oe),mt=document.createElement("a");mt.href=rt,mt.download=`pacom-snapshot-${I.versionTag}.csv`,mt.click(),URL.revokeObjectURL(rt)}function dl(){return x.level==="all-projects"?De.size:Number(De.has(x.projectId))}function xc(){const I=ro(te,x,i.scope).filter(Ds).length,L=dl(),V=(I?`当前范围有 ${I} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(L?`${L} 个项目的通道未能读取。`:""),Oe=(rt,mt,tt,Ue)=>`
      <button type="button" class="pacom-unified-item" aria-current="${b===rt}" data-dep-nav="${rt}" ${Ue&&tt?`data-info-hint="${o(Ue)}"`:""}>
        ${mt?Ie(mt,16):""}
        <span>${ao[rt].title}</span>
        ${tt?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${tt}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${jn||de?'inert aria-disabled="true"':""}>
        ${Oe("project_config","layers")}
        ${se?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${b.startsWith("device_")&&!N}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${N}" aria-controls="dep-device-children" aria-label="${N?"收起":"展开"}设备部署子菜单">${Ie("network",16)}${Ie("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${N?"":"hidden"}>
            ${Oe("device_marking")}
            ${Oe("device_list")}
            ${Oe("device_groups")}
            ${Oe("device_network",void 0,He&&x.level==="floor"&&Q.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Oe("connections","plug",I?"crit":L?"warn":void 0,V)}
        ${Oe("acceptance","clipboard-check")}`}
      </nav>
    `}function ii(I){if(R.projects.length===0)return"";if(b==="project_config"){if(H!=="overview")return'<button type="button" class="pd-icon-button" data-building-info aria-label="查看楼宇资料" title="查看楼宇资料">'+Ie("info",16)+"</button>";if(x.level!=="all-projects"){const we=ms(ot),V=(I&&d.createBuilding?'<button type="button" role="menuitem" data-open-new-bld>'+Ie("building-2",16)+"楼宇</button>":"")+(we?'<button type="button" role="menuitem" data-new-space>'+Ie("layers",16)+"共用空间</button>":"");return'<div class="catalog-actions"><button type="button" class="pd-icon-button" data-project-info aria-label="查看项目资料" title="查看项目资料">'+Ie("info",16)+"</button>"+(V?'<button type="button" class="pacom-btn" data-space-create-menu aria-haspopup="menu" aria-expanded="false" aria-controls="sp-create-menu">创建'+Ie("chevron-down",14)+'</button><div class="pd-menu" tabindex="-1" role="menu" aria-label="创建空间" id="sp-create-menu" popover="manual">'+V+"</div>":"")+"</div>"}const L=pn(I,d.spatial,"待后端空间建档接口对接");return I?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${L}>${Ie("plus",16)}<span>创建项目</span></button>`:""}if(b.startsWith("device_")&&x.level!=="floor"){const L=b==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(b==="device_network")return"";const we=b==="device_groups",V=Dn(ma()).length?pn(I,we?d.deviceGroups:d.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return L+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(we?"group":"device")+'" '+V+">"+(we?"+ 新建分组":"+ 新增设备")+"</button>"}if(b==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${pn(I,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(b==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!I||C.length===0?`disabled title="${I?me[He]?.state!=="loaded"?o(me[He]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${pn(I,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(b==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${pn(I,d.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(b==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${be.has(He)?"disabled":pn(I&&un(R,i.scope,He),d.edgeSync,"待后端边缘同步接口对接")}>${Q.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(b==="connections"){const L=pn(I,d.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ya}" aria-label="更多操作" title="更多操作">${Ie("more-horizontal",16)}</button>
          ${ya?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${L}>
                     ${Ie("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${pn(I,d.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function li(I){return{floor:I,zones:R.zones.filter(L=>L.floorId===I.id),devices:C.filter(L=>L.floorId===I.id),canWrite:L=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(I.id)&&(!i.scope.allowedZoneIds?.length||!!(L&&i.scope.allowedZoneIds.includes(L)))}}function pl(I){bt(),oa={title:`删除功能区「${I.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:I.id,revision:I.revision??0}},K()}function ul(I){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(I)}function ma(){return{session:i,hasFullSpatialInventory:Ze(H==="building"||H==="floor"?ht:void 0,x.level==="all-projects"?void 0:ot),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:d,tree:R,activeNav:b,projectDrill:H,activeProjectId:ot,activeBuildingId:ht,activeFloorId:He,floorDevices:b==="device_list"&&x.level!=="floor"?[...P.values()].flat():C,buildingDevicesByFloor:P,floorDeviceLoadState:me,floorGateReadErrors:ee,lightMarkers:Xe,meshRoles:_,edgeSync:Q,edgeSyncByFloor:fe,deviceParams:ae,groups:ue,floorDocs:T,connections:te,unreadConnectionProjects:dl(),buildingDeliveries:ct,deliverySnapshotMetaMap:Je,floorCurrentSignatures:nt,planChangeAlerts:j,floorFttRecords:B,deferredFloorIds:U,floorListFilter:na,floorListSearch:Pa,l2MoreOpen:Jt,batchAreaOpen:Ta,batchAreaIncludeBelow:Va,batchAreaIncludeRoof:oe,floorDetailTab:je,editingZoneId:ge,canvasBrush:he,canvasSearch:le,canvasNotice:$,deviceFilter:M,hudPoolOpen:Z,drawerOpen:ce,drawerTab:ve,selectedId:Se,bindingDraft:Be,bindingDraftVersion:Se?lt.get(Se)?.version:void 0,editingDeviceMeta:ut,placingMode:et,zoom:$e,panX:st,panY:Qe,listSearch:xa,inventoryView:kt,groupSearch:Lt,selectedGroupId:Nt,listStatusFilter:Hn,listCategoryFilter:Vs,topoMode:nl,meshFindings:Zs,connViewMode:Go,connSearch:ln,connStatusFilter:$n,expandedConnId:ka,selectedTopoConnId:ka,viewScope:x,connMenuOpenId:va,copiedEndpointId:Gs,connMoreOpen:ya,acceptanceFilter:ol,progressView:wo,batchFttResult:ba,modalError:Bt,returnTrail:Vt,showNewProjectModal:wn,registration:Sn,organizationName:n,showEditProjectModal:Wn,editingProject:xt.project,showNewBuildingModal:Ko,bldFormDraft:Za,editingBuildingId:Ra,showNewFloorModal:Yo,floorFormDraft:Ks,showBatchModal:xn,batchDropActive:So,pendingBatchUploads:Ia,batchBusy:kn,batchCompleted:xo,copyZoneSourceFloorId:Io,copyTargetFloorIds:Ga,showNewDevModal:Xo,groupModal:Zt,connModal:jo,connFormDraft:Zn,showFreezeModal:In,freezeNoteDraft:Xs,writingSnapshot:Qo.has(Eo),freezeTargetFloorId:Eo,snapshotDetailModal:_t,snapshotRejectOpen:Kn,snapshotRejectReason:Lo,planSwapReviewFloorId:es,confirmDialog:oa,lightboxPlan:Ka,sortedBuildingFloors:qa,getZoneLabel:Qs}}const ml=new Map;let rs;const kc=xp(e);function Ic(I){const L=xt;if(L.deletion&&(Xn(),I.querySelector("[data-retry-object-inventory]").onclick=()=>{cs()}),Sn&&I.matches("[data-create-project],[data-save-project]")){Un=new AbortController;const Ue=()=>L===xt&&!Ct&&e.isConnected,dt=()=>Ue()&&!L.saving&&(i.scope.canEditDeployment||!!L.project&&!!i.scope.projectProfileWriteIds?.includes(L.project.id)),We=L.project;if(I.matches("[data-save-project]")&&(!We||I.dataset.saveProject!==We.id))return;hp(I,Sn,!i.scope.canEditDeployment&&We&&i.scope.projectProfileWriteIds?.includes(We.id)?void 0:t.projectMap,We?{kind:"edit",project:We,save:async yt=>{if(!dt()||!t.updateProject||!i.scope.allowedProjectIds.includes(We.id))throw Error("当前账号无法修改此项目。");L.saving=!0;try{await t.updateProject(We.id,yt)}finally{L.saving=!1,Ue()&&Xn()}Ue()&&(bt(),It=`已保存项目「${yt.name??We.name}」信息。`,await ai())}}:{kind:"create",save:async yt=>{if(!dt()||!t.createProject)throw Error("当前账号无法创建项目。");L.saving=!0;let St;try{St=await t.createProject(yt)}finally{L.saving=!1}Ue()&&(bt(),await ss(St))}},Un.signal);return}const we=I.matches("[data-create-bld]"),V=L.building,Oe=()=>i.scope.canEditDeployment&&(we?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(I.dataset.createBld??""):!!t.updateBuilding&&!!V&&i.scope.allowedBuildingIds.includes(V.id));Un=new AbortController,Zr(I,Un.signal),we&&Ip(I);const rt=()=>{const Ue=I.querySelector('button[type="submit"]'),dt=Hp(I,Za?.imageUrl);Za=dt;const We=!we&&V?ar(dt,V):null,yt=we?!!dt.name.trim()&&Rs(dt).ok:!!We&&Object.keys(We).length>0,St=I.querySelector("[data-plan-impact]"),Ge=We&&V?Rc(V,We,R.floors,Ze(V.id)):"";St&&(St.textContent=Ge,St.hidden=!Ge),Ue.disabled=!Oe()||L.saving||L.readingImage||!yt||!!Ge||I.matches(":invalid")};I.addEventListener("input",rt),I.addEventListener("change",rt),rt(),L.saving&&mt();function mt(){I.setAttribute("aria-busy","true"),I.querySelectorAll("input,button,select,textarea").forEach(Ue=>{Ue.disabled=!0})}const tt=I.querySelector("[data-object-image]");I.querySelector("[data-remove-photo]").onclick=()=>{!Oe()||L.saving||(L.imageSequence++,L.readingImage=!1,Za&&(Za.imageUrl=void 0),K(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},Vr(I,()=>!Oe()||L.saving,async Ue=>{if(!Ue||!Oe()||L.saving)return;const dt=++L.imageSequence;L.readingImage=!0,tt.value="",tt.focus({preventScroll:!0}),Bt="",I.querySelector("[data-object-error]").textContent="",rt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ue.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const We=await Is(Ue,1200,.84);if(L!==xt||dt!==L.imageSequence||!e.isConnected)return;Za&&(Za.imageUrl=We)}catch(We){if(L!==xt||dt!==L.imageSequence)return;Bt=ua(We)}finally{L===xt&&dt===L.imageSequence&&e.isConnected&&(L.readingImage=!1,K())}}),I.addEventListener("submit",async Ue=>{if(Ue.preventDefault(),L!==xt||L.saving||L.readingImage||!Oe()||(rt(),I.querySelector('button[type="submit"]').disabled||!I.reportValidity()))return;const dt=Za;L.saving=!0,mt();let We,yt;try{if(dt&&we){const St=Rs(dt);if(!St.ok||!dt.floorMode)throw new Error("请检查楼层范围。");const Ge={projectId:I.dataset.createBld,name:dt.name.trim(),managedFloorMode:dt.floorMode,aboveFloors:St.aboveFloors,belowFloors:St.belowFloors,hasRoof:St.hasRoof,areaSqm:dt.area?Number(dt.area):null,imageUrl:dt.imageUrl,floors:St.floors.map(Tt=>({...Tt,areaSqm:Tt.kind==="above"&&dt.stdFloorArea?Number(dt.stdFloorArea):null}))},pt=JSON.stringify(Ge);L.createRequest?.key!==pt&&(L.createRequest={key:pt,id:crypto.randomUUID()});const Ne=await t.createBuildingWithFloors({...Ge,requestId:L.createRequest.id});if(L!==xt||!e.isConnected)return;ns(),ht=Ne.building.id;const Ft=Ne.floors.length===1?Ne.floors[0]:void 0;He=Ft?.id??"",H=Ft?"floor":"building",je="zones",na="all",Pa="",We={selector:"[data-project-location-current]"},yt=Ft?`已创建「${Ne.building.name}」，请上传 ${Ft.name} 底图。`:`已创建「${Ne.building.name}」及 ${Ne.floors.length} 个楼层。`}else{const St=ar(dt,V);await t.updateBuilding(V.id,St),yt=`已保存楼宇「${dt.name.trim()}」参数。`}}catch(St){L===xt&&e.isConnected&&(L.saving=!1,Bt=ua(St),K());return}L!==xt||!e.isConnected||(L.saving=!1,bt(),It=yt,We&&(Dt=We),await ai())})}function K(){if(Ms(e,K)||F&&ie.deferWhileComposing(K)||Ct||xt.saving&&Sn&&e.querySelector("form.reg-form"))return;Pe?.(),Pe=void 0,Le?.(),Le=void 0,qe?.(),qe=void 0,Jo?.(),Un?.abort();const I=kc();rs?.(),b!==G&&b.startsWith("device_")&&(N=!0),G=b,b!=="project_config"&&(f=w=""),k||Js(),m.close();const L=ma(),{canEdit:we}=L,V=i.scope.activeOverrides.find(Ht=>Ht.module==="deployment"&&Ht.status==="active"),Oe=V?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${V.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(V.approvedBy)} ｜ 到期自动收回：${o(V.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(V.reason)}</span>
          </div>
        </div>`:"",rt=ao[b],mt=!!R.projects.length&&x.level!=="floor"&&["device_marking","device_groups","device_network"].includes(b),tt=b==="device_marking"&&!mt,Ue=R.projects.length?vl():"";!k&&b==="project_config"&&H!=="overview"&&!R.buildings.some(Ht=>Ht.id===ht&&Ht.projectId===ot)&&(H="overview");const dt=b==="project_config"&&Ue&&H==="overview",We=dt?`<div class="catalog-toolbar">${Ue}${qd(Ee.get(ra(x))?.mode??"cards")}${ii(we)}</div>`:Ue,yt=ye?.nav===b&&ye.key===ra(x),St=Ln?.request,Ge=St&&Cn(St)?Ln:void 0,pt=Ge?.request.kind==="connection_probe"?[Ge.request.objectId]:Ge?.request.deviceIds??[],Ne=Ge?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${Ge.receipt.results.length} / ${pt.length}）</summary>
      ${pt.map(Ht=>{const Kt=Ge.receipt.results.find(aa=>aa.targetId===Ht),Xa=C.find(aa=>aa.id===Ht)?.name??te.find(aa=>aa.id===Ht)?.name??Ht;return`<p>${o(Xa)} · ${Kt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Kt.status]:"待回读"} ${Kt?`<time>${o(Kt.recordedAt)}</time> ${o(Kt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",Ft=(pa?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(pa)}</span>
           ${rn?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${rn.nav}">${o(rn.label)}</button>`:""}
         </div>`:"")+Ne,Tt=Vn?{dialogs:yp(L,Vn),evidenceDock:""}:jp(L);if(Na(e,"deployment",{scrollContext:[b,x,H,ot,ht,He,kt,Go,wo],menu:xc(),status:!we&&!i.scope.projectProfileWriteIds?.includes(ot)?'<span class="pacom-badge pacom-badge--warning">只读</span>':V?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Tt.evidenceDock,dialogs:Tt.dialogs,body:`
          ${b==="project_config"&&k?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">${k==="reading"?"已保存，正在读取最新资料…":"已保存，未能读取最新资料。"}</p>
                ${k==="retry"?'<button type="button" class="pacom-btn" data-reload-saved-profile>重新读取</button>':""}</div></section>`:de?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(de.name)}」，${o(Ve)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${xe?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${xe?"disabled":""}>返回可访问项目</button></div></section>`:jn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${jn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:yt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${b==="project_config"?" dep-project-title":""}">${rt.title}</h2>
                  ${Ue}<p role="status">正在读取所选范围…</p></div></section>`:tt?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${rt.title}</h2>
                        ${Vt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ie("arrow-left",14)}<span>返回${o(Vt.label)}</span></button>`:""}
                      </div>
                      ${b==="project_config"&&!R.projects.length?"":`<p class="pacom-unified-subtitle">${rt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${ii(we)}
                    </div>
                  </div>
                  ${Ue}
                  ${Oe}
                  ${Ft}
                  ${Dp(L)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${b==="project_config"?" dep-project-title":""}" ${b==="project_config"?'tabindex="-1" data-project-config-heading':""}>${rt.title}</h2>
                              ${Vt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ie("arrow-left",14)}<span>返回${o(Vt.label)}</span></button>`:""}
                            </div>
                            ${b==="project_config"&&!R.projects.length?"":`<p class="pacom-unified-subtitle">${rt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${dt?"":ii(we)}
                          </div>
                        </div>
                  ${We}
                  ${Oe}
                  ${It?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(It)}</span></div>`:""}
                  ${Ft}
                  ${mt?$p(L,Fe):b==="project_config"?Bp(L,Ht=>h.render(Ht,ul(Ht.id)),Ht=>r.render(li(Ht)),Ee.get(ra(x))?.mode):b==="device_list"?Pp(L):b==="device_groups"?Tp(L):b==="device_network"?Rp(L):b==="connections"?wp(L):Sp(L)}
                </div>
              </div>`}
      `}),Ec(),I(),Dt&&!k&&!yt&&!f){const{selector:Ht,scrollTop:Kt}=Dt;Dt=void 0;const Xa=e.querySelector("#deployment-content");Xa&&Kt!==void 0&&(Xa.scrollTop=Kt),([...e.querySelectorAll(Ht)].find(Ja=>Ja.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Kt!==void 0})}f&&!k&&!il()&&yl()}function ri(I,L){const we=I==="project"?!!t.deleteProject:!!t.deleteBuilding;xt.deletion=er(I,L,ne,i.scope,we,P,me)}function Xn(){const I=e.querySelector(".dep-object-danger"),L=xt.deleteIssue??xt.deletion?.status();if(!I||!L)return;const we=I.querySelector("[data-delete-reason]"),V=I.querySelector("[data-retry-object-inventory]"),Oe=I.querySelector("[data-delete-proj], [data-delete-building]");V===document.activeElement&&L.state!=="retry"&&we.focus({preventScroll:!0}),V.hidden=L.state!=="retry",V.disabled=xt.saving,Oe.disabled=xt.saving||L.state!=="ready",we.textContent=L.reason||xt.deletion.impact}async function cs(){const I=xt;if(!I.deletion||I.saving||I.deleteIssue&&I.deleteIssue.state!=="retry")return;const L=()=>xt===I&&e.isConnected;if(I.deleteIssue){const{kind:V,id:Oe}=I.deletion;I.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Xn();try{const[rt,mt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!L())return;if(!rt)throw new Error("无权继续删除，请重新登录。");I.deletion=er(V,Oe,mt,rt.scope,!0,new Map,{}),I.deleteIssue=void 0}catch(rt){L()&&fl(I,rt);return}}const we=I.deletion.readMissing(V=>t.getFloorDevices(V),L);Xn(),await we,L()&&Xn()}function fl(I,L){const{status:we,detail:V}=La(L);I.deleteIssue={state:we==="forbidden"?"blocked":"retry",reason:V||"删除未获确认，请重新核查。"},Xn()}function ds(I,L){const we=xt.deletion;if(!i.scope.canEditDeployment||!we||we.id!==L||we.kind!==I)return"无法核实该对象的删除权限。";const V=xt.deleteIssue??we.status();return V.state==="ready"?"":V.reason}async function jc(I){if(xt.saving)return;const L=xt,we=I.kind==="delete_project"||I.kind==="delete_building";if(we){L.saving=!0;const V=e.querySelector("[data-confirm-dialog-ok]");V&&(V.disabled=!0)}try{if(I.kind==="delete_project"){const V=R.projects.find(tt=>tt.id===I.projectId);if(!V||!t.deleteProject)throw new Error("当前对象不可删除。");const Oe=ds("project",V.id);if(Oe)throw new Error(Oe);const rt=!!L.catalogOrigin,mt=rt?bi(ma()).findIndex(tt=>tt.project.id===V.id):R.projects.indexOf(V);if(await t.deleteProject(V.id),L!==xt||!e.isConnected)return;L.saving=!1,f=w=u="",bt(),H="overview",It=`已删除项目「${V?.name??I.projectId}」。`,await ni({kind:"project",index:mt,fromCatalog:rt})}else if(I.kind==="delete_building"){const V=R.buildings.find(mt=>mt.id===I.buildingId);if(!V||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Oe=ds("building",V.id);if(Oe)throw new Error(Oe);const rt=R.buildings.filter(mt=>mt.projectId===V.projectId).indexOf(V);if(await t.deleteBuilding(V.id),L!==xt||!e.isConnected)return;L.saving=!1,f=w=u="",bt(),H="overview",It=`已删除楼宇「${V?.name??I.buildingId}」。`,await ni({kind:"building",index:rt})}else if(I.kind==="delete_floor"){const V=R.floors.find(Ue=>Ue.id===I.floorId),Oe=t.deleteFloor?.bind(t),rt=Es(I.floorId,R,i.scope,!!Oe,P.get(I.floorId),me[I.floorId]);if(rt||!Oe)throw new Error(rt||"无法删除楼层。");const mt=await t.getFloorDevices(I.floorId),tt=Es(I.floorId,R,i.scope,!0,mt,{state:"loaded"});if(tt)throw new Error(tt);if(Ct||He!==I.floorId)return;await Oe(I.floorId),bt(),H="building",It=`已删除楼层「${V?.name??I.floorId}」。`,await Gt()}else if(I.kind==="clear_floor_plan"){const V=R.floors.find(Oe=>Oe.id===I.floorId);V&&await t.upsertFloor?.({id:V.id,buildingId:V.buildingId,kind:V.kind,level:V.level,name:V.name,areaSqm:V.areaSqm,expectedPlanVersion:V.plan?.planVersion??0,planImageUrl:null}),bt(),It=`已清空「${V?.name??""}」平面底图。`,await Gt()}else if(I.kind==="delete_zone"){const V=R.zones.find(Oe=>Oe.id===I.zoneId);await t.deleteZone?.(I.zoneId,I.revision),V&&r.removed(V.floorId,V.id),ge===I.zoneId&&(ge=null),Dt={selector:"[data-zone-choice]"},bt(),It=`已删除功能区「${V?.name??""}」。`,await Gt()}else if(I.kind==="delete_doc"){const V=T.find(Oe=>Oe.id===I.docId);await t.deleteFloorDoc?.(I.docId),bt(),It=`已移除工程资料「${V?.name??""}」。`,await Mt(),K()}else if(I.kind==="delete_device"){const V=C.find(Oe=>Oe.id===I.deviceId);await t.deleteDeploymentDevice?.(I.deviceId),Se===I.deviceId&&(Se=null,ce=!1,ut=!1,Be=null),bt(),It=`已删除设备「${V?.name??""}」（关联分组与灯点已同步清理）。`,await Ya(),await Mt(),K()}else if(I.kind==="delete_group"){const V=ue.find(Oe=>Oe.id===I.groupId);await t.deleteDeviceGroup?.(I.groupId),bt(),It=`已删除设备分组「${V?.name??""}」。`,await Mt(),K()}else if(I.kind==="delete_connection"){const V=te.find(Oe=>Oe.id===I.connectionId);await t.deleteConnection?.(I.connectionId),bt(),It=`已删除接入通道「${V?.name??""}」。`,await En(),K()}else I.kind==="restart_edge"&&(await t.restartEdgeService?.(I.projectId),bt(),It="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",K())}catch(V){if(we&&L===xt&&e.isConnected){L.saving=!1,oa=null,fl(L,V),K(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(we)return;bt(),Et(V),K()}}let ci="binding";function gl(){if(ce=!1,et=!1,ut=!1,K(),!Se)return;const I=CSS.escape(Se);(b==="device_list"?e.querySelector(ci==="binding"?`[data-view-binding="${I}"]`:`[data-object-actions="dep-device-${I}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${I}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function vl(){return ie.render({tree:R,session:i,scope:x,maxGranularity:ao[b].granularity,isOpen:F,placement:"content",includeProjectSpaces:b==="project_config"})}function bl(I){ie.bind(I,{onToggle:()=>{const L=e.querySelector('[data-role="global-space-wrap"]');if(!L)return;F=!F;const we=document.createRange().createContextualFragment(vl()),V=we.firstElementChild;L.replaceWith(we),bl(V),V.querySelector(F?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{F=!1},onPick:ps,onProjectSpace:async(L,we)=>{const V=R.projectSpaces?.find(Oe=>Oe.id===L);V&&((ot!==V.projectId||x.level==="all-projects"||H!=="overview"&&!V.relatedBuildingIds.includes(ht))&&await ps(wa({level:"project",projectId:V.projectId})),!Ct&&b==="project_config"&&ot===V.projectId&&Jn(L,we??"",".pacom-path-trigger"))}})}async function ps(I){_t&&bt(),f=w="";const L=cn(R,I,ot);if(b==="project_config"&&ra(x)===ra(L))return;It="",pa="",b==="project_config"&&(ns(),Jt=!1,(L.level!=="floor"||L.floorId!==He)&&(ge=null),(L.level!=="building"&&L.level!=="floor"||L.buildingId!==ht)&&(na="all",Pa="")),(b==="connections"||b==="acceptance"||L.level==="project"||L.level==="all-projects")&&(ft=L),b==="connections"&&($n="all",ln="",ka=null,va=null),b==="project_config"&&L.level==="all-projects"&&ot&&(Dt={selector:us(ot),scrollTop:Sa.get("all")}),x=L,ot=L.level==="all-projects"?"":L.projectId,L.level==="floor"?Aa(L.floorId):(ht=L.level==="building"?L.buildingId:"",He="",Se=null,ce=!1,et=!1),b==="project_config"&&(H=L.level==="floor"||L.level==="building"?L.level:"overview",je="zones"),Vt=null;const we=ye={nav:b,key:ra(L)};K();try{await Promise.all([Ya(),En(),Mt()])}catch(Oe){!Ct&&ye===we&&b===we.nav&&ra(x)===we.key&&Et(Oe)}if(ye!==we||(ye=void 0,Ct||b!==we.nav||ra(x)!==we.key))return;const V=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);K(),V&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function us(I){const L=CSS.escape(I);return`#catalog-panel [data-drill-building="${L}"], #catalog-panel [data-open-project="${L}"]:not([role]), #catalog-panel [data-pin="${L}"]`}function di(I,L){const we=R.projects.find(V=>V.id===I);!we||!t.updateProject||!d.updateProject||!i.scope.allowedProjectIds.includes(I)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(I)||(bt(),xt.project=we,xt.catalogOrigin=L,Sn=$i(we),Wn=!0,i.scope.canEditDeployment&&ri("project",I),K(),xt.deletion&&cs())}function hl(I,L){const we=R.buildings.find(V=>V.id===I&&V.projectId===ot);!we||!i.scope.canEditDeployment||!i.scope.allowedBuildingIds.includes(I)||!d.updateBuilding||(bt(),Ra=I,xt.building=we,xt.catalogOrigin=L,ri("building",I),K(),cs())}function Jn(I,L,we){const V=location.hash,Oe=!!f;Oe||history.replaceState({...history.state,catalogReturn:{path:V,origin:we}},""),f=I,w=L,y=we,yl(),Js(Oe),f&&!Oe&&location.hash!==V&&history.replaceState({...history.state,catalogProfileParent:V},"")}function yl(){Te?.(),Te=void 0;const I=R.projects.find(We=>We.id===ot);let L,we="";if(I&&b==="project_config")if(f==="project:"+I.id)we=Td(I,!!t.projectMap,d.updateProject&&(i.scope.canEditDeployment||!!i.scope.projectProfileWriteIds?.includes(I.id)),i.orgName);else if(f.startsWith("building:")){const We=Ml(ma(),I).find(yt=>f==="building:"+yt.building.id);We&&(we=Rd(We.building,I,We.floors,We.partial,We.editable))}else{const We=R.projectSpaces?.find(yt=>yt.id===f&&yt.projectId===I.id&&(!ht||H==="overview"||yt.relatedBuildingIds.includes(ht)));We&&(!w||We.floors.some(yt=>yt.id===w))&&(L=We,we=zd(We,I,w,R.buildings)+Jd(We,w,wl(I.id,We.id,w)))}if(qe?.(),qe=void 0,D?.remove(),D=void 0,!we){f=w="";return}const V=document.createElement("dialog");D=V,V.className="pd-profile",L&&V.classList.add("sp-has-sheet"),V.innerHTML=(L?'<button type="button" class="pacom-square-icon-btn pd-close" aria-label="关闭资料">'+Ie("x",16)+"</button>":"")+we;const Oe=V.querySelector("h2");Oe.id="catalog-profile-title",V.setAttribute("aria-labelledby",Oe.id);let rt=!1;const mt=(We=!0)=>{if(rt)return;const yt=history.state?.catalogProfileParent;if(We&&typeof yt=="string"&&yt!==location.hash){rt=!0,history.back();return}qe?.(),qe=void 0,Te?.(),Te=void 0,f=w="",V.close(),V.remove(),D=void 0;const St=new URL(window.location.href),Ge=new URLSearchParams(St.hash.split("?")[1]);Ge.delete("space"),Ge.delete("spaceFloor"),St.hash="deployment?"+Ge,history.replaceState(history.state,"",St),ts=St.hash,([...e.querySelectorAll(y)].find(pt=>pt.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};V.addEventListener("cancel",We=>{We.preventDefault(),mt()}),V.querySelector(".pd-close").onclick=()=>mt();const tt=V.querySelector("[data-open-edit-proj]");tt&&I&&(tt.onclick=()=>{u=f,V.close(),di(I.id)});const Ue=V.querySelector("[data-profile-edit-building]");if(Ue&&(Ue.onclick=()=>{u=f,V.close(),hl(f.slice(9),"[data-building-info]")}),V.addEventListener("click",We=>{const yt=We.target.closest("[data-show-space]");if(yt&&Jn(yt.dataset.showSpace,yt.dataset.spaceFloor??"",y),We.target===V){const St=V.getBoundingClientRect();(We.clientX<St.left||We.clientX>St.right||We.clientY<St.top||We.clientY>St.bottom)&&mt()}}),e.append(V),V.showModal(),L||(u===f?(tt??Ue??V.querySelector(".pd-close"))?.focus({preventScroll:!0}):V.querySelector(".pd-close")?.focus({preventScroll:!0}),u=""),L&&I){const We=L;Te=ep(V,We,w,I,t.projectMap,async yt=>{if(!wl(I.id,We.id,w)||!t.changeProjectSpace)throw Error("当前空间不可编辑。");await t.changeProjectSpace(I.id,We.id,We.revision??0,yt),!Ct&&ot===I.id&&V.isConnected&&await Sl(I.id)},yt=>t.getFloorDevices(yt))}const dt=V.querySelector("[data-recorded-map]");if(!L){const We=Bd(V),yt=dt&&I&&t.projectMap?Kd(dt,I,t.projectMap):void 0;qe=()=>{yt?.(),We()}}}function $l(I){const L=I.target?.closest("[data-show-space]");if(!L||L.closest("dialog")||b!=="project_config")return;const we=L.dataset.showSpace,V=L.dataset.spaceFloor??"",Oe=L.closest(".catalog-map")?".sp-map-plane select":'[data-show-space="'+CSS.escape(we)+'"]'+(V?'[data-space-floor="'+CSS.escape(V)+'"]':"");Jn(we,V,Oe)}e.addEventListener("click",$l);function ms(I){return!!(t.createProjectSpace&&t.changeProjectSpace&&i.scope.allowedProjectIds.includes(I)&&(i.scope.projectSpaceWriteIds?.includes(I)??i.scope.canEditDeployment))}function wl(I,L,we){const V=i.scope,Oe=V.editableProjectSpaceIds?.includes(L)??(V.canEditDeployment&&!!V.allowedProjectSpaceIds?.includes(L)),rt=!we||(V.editableProjectSpaceFloorIds?.includes(we)??V.allowedFloorIds.includes(we));return ms(I)&&Oe&&rt}async function Sl(I,L){const we=await t.getSession();if(!we||we.userId!==i.userId||we.orgId!==i.orgId)throw Error("当前身份已变更，请重新登录。");const V=await t.getSpatialTree();if(Ct||ot!==I)return;const Oe=Oa(V,we.scope);if(L&&!Oe.projectSpaces?.some(rt=>rt.id===L&&rt.projectId===I))throw Error("授权清单尚未返回该空间，请重新读取。");i=we,ne=V,R=Oe,s?.(we),K()}function Ec(){const I=e.querySelector("[data-reload-saved-profile]");I&&(I.onclick=()=>void ai());const L=e.querySelector(".catalog-actions");if(L){const p=Wr(L);Le=p.dispose;const g=L.querySelector("[data-new-space]");g&&(g.onclick=()=>{const q=R.projects.find(ke=>ke.id===ot);if(!q||!ms(q.id))return;p.close();const z=L.querySelector("[data-space-create-menu]");Xd(e,q,R.buildings.filter(ke=>ke.projectId===q.id),ke=>t.createProjectSpace(q.id,ke),async ke=>{await Sl(q.id,ke),!Ct&&ot===q.id&&R.projectSpaces?.some(_e=>_e.id===ke)&&Jn(ke,"",'[data-show-space="'+CSS.escape(ke)+'"]')},z)})}const we=e.querySelector("[data-building-info]");we&&(we.onclick=()=>Jn("building:"+ht,"","[data-building-info]"));const V=e.querySelector("[data-project-info]");V&&(V.onclick=()=>Jn("project:"+ot,"","[data-project-info]"));const Oe=e.querySelector("[data-object-directory]");if(Oe){const p=ra(x),g=Ee.get(p)??{mode:"cards",sort:"default"};Ee.set(p,g);const q=ma(),z=x.level==="all-projects"?void 0:R.projects.find(_e=>_e.id===ot),ke=z?Ml(q,z):bi(q);Pe=rp(e,Oe,ke,g,t.projectMap,{remember:Js,open:_e=>{z&&R.buildings.some(at=>at.id===_e&&at.projectId===z.id)?(Dt={selector:"[data-project-location-current]"},ps(wa({level:"building",projectId:z.id,buildingId:_e}))):!z&&R.projects.some(at=>at.id===_e)&&ps(wa({level:"project",projectId:_e}))},edit:z?hl:di,spaces:z?(R.projectSpaces??[]).filter(_e=>_e.projectId===z.id):void 0,footer:z?_e=>Os((R.projectSpaces??[]).filter(at=>at.projectId===z.id),_e,R.buildings):void 0,empty:z?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${Ie("building-2",20)}</span><h3>${q.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${ms(z.id)?"使用上方「创建」添加项目空间。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusMarker:Dt&&g.mode==="map"?g.selectedId:void 0}),Ce&&pe?.path===window.location.hash&&typeof pe.origin=="string"&&!f&&(Dt={selector:pe.origin,scrollTop:g.scrollTop}),Ce&&g.selectedId&&!Dt&&(Dt={selector:us(g.selectedId),scrollTop:g.scrollTop}),Ce=!1}const rt=e.querySelector("[data-return-whole]");rt&&(rt.onclick=()=>yt("building",!0));const mt=e.querySelector(".dep-building-photo");mt&&(mt.open=At===ht,mt.ontoggle=()=>{mt.isConnected&&(At=mt.open?ht:void 0)}),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{de&&ss(de)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{de&&ss(de,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",p=>{jn&&(p.currentTarget.disabled=!0,ni(jn))}),e.querySelectorAll(".dep-action-popover").forEach(p=>{p.addEventListener("toggle",()=>{if(!p.matches(":popover-open"))return;const g=e.querySelector(`[popovertarget="${CSS.escape(p.id)}"]`);if(g){if(!CSS.supports("position-area","bottom span-left")){const q=g.getBoundingClientRect();p.style.left=Math.max(8,Math.min(q.right-p.offsetWidth,innerWidth-p.offsetWidth-8))+"px",p.style.top=(q.bottom+p.offsetHeight+8<innerHeight?q.bottom+4:Math.max(8,q.top-p.offsetHeight-4))+"px"}p.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const tt=ht,Ue=ml.get(tt)??{floorZoom:1,detail:!0};if(ml.set(tt,Ue),rs=Ed(e,Ue),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Ln){const p=Ln.request;Yn(p.kind,p.objectId,p.deviceIds,p.floorId,!0)}}),b==="project_config"&&H==="floor"){const p=R.floors.find(g=>g.id===He&&g.buildingId===ht);p&&h.bind(e,p,ul(p.id),async g=>{if(!t.saveFloorManagementBoundary||g.floorId!==He||b!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const q=await t.saveFloorManagementBoundary(g);return R={...R,floors:R.floors.map(z=>z.id===q.id?q:z)},b==="project_config"&&H==="floor"&&He===q.id&&K(),q}),p&&r.bind(e,li(p),{save:g=>{if(!t.upsertZone||b!=="project_config"||H!=="floor"||He!==g.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(g)},saved:g=>{R={...R,zones:R.zones.some(q=>q.id===g.id)?R.zones.map(q=>q.id===g.id?g:q):[...R.zones,g]},b==="project_config"&&H==="floor"&&He===g.floorId&&(Qt(`已保存「${g.name}」的功能区轮廓。`),K(),e.querySelector("[data-zone-choice]")?.focus())},remove:pl,reload:Gt})}bl(e);const dt=e.querySelector("[data-device-disclosure]");function We(p){N=p,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(b.startsWith("device_")&&!p));const g=e.querySelector("#dep-device-children");g&&(g.hidden=!p),dt?.setAttribute("aria-expanded",String(p)),dt?.setAttribute("aria-label",p?"收起设备部署子菜单":"展开设备部署子菜单")}dt?.addEventListener("click",()=>We(!N)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{We(!0);const p=b.startsWith("device_")?b:"device_marking",g=e.querySelector(`.pacom-unified-rail [data-dep-nav="${p}"]`);p===b?g?.focus():g?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",p=>{bt(),Vn=p.currentTarget.dataset.pickTarget==="group"?"group":"device",K()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async p=>{p.preventDefault();const g=Vn,q=String(new FormData(p.currentTarget).get("target")??"");if(!g||!i.scope.canEditDeployment||!Dn(ma()).some(ke=>ke.id===q))return;const z=x;bt(),Aa(q),Vt={nav:b,label:ao[b].title,scope:z,floorId:q},await Mt(),K(),e.querySelector(g==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(p=>{p.onclick=async()=>{const g=p.dataset.deployFloor,q=x;R.floors.some(z=>z.id===g)&&(Aa(g),Vt={nav:b,label:"楼层列表",scope:q,floorId:g},await Mt(),K(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(p=>{p.addEventListener("click",async()=>{const g=p.dataset.depNav??"project_config",q=!!p.closest(".pacom-unified-rail"),z=g==="connections"&&q;if(!(b===g&&q&&!z)){if(z&&(ft=x,$n=ro(te,x,i.scope).some(Ds)?"attention":"all",ln="",ka=null),g.startsWith("device_")&&(N=!0),ns(),_t&&bt(),b=g,ce=!1,et=!1,ya=!1,va=null,Jt=!1,Vt=null,It="",$="",pa="",rn=null,g==="project_config"){ll(Wa),await Gt();return}if((g==="acceptance"||g==="connections")&&(x.level==="all-projects"?ft=x:(ft.level==="all-projects"||ft.projectId!==ot)&&(ft=cn(R,void 0,ot)),x=ft),x.level==="floor"?Aa(x.floorId):(He="",ht=x.level==="building"?x.buildingId:"",Se=null),ei(),await Promise.all([Ya(),En()]),await Mt(),K(),q){const ke=z&&$n==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${g}"]`;e.querySelector(ke)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Vt)return;const{nav:p,projectOrigin:g,scope:q,deviceId:z,floorId:ke}=Vt;if(q&&(x=cn(R,q,ot),(p==="connections"||p==="acceptance")&&(ft=x),He=x.level==="floor"?x.floorId:"",ht=x.level==="floor"||x.level==="building"?x.buildingId:"",x.level!=="all-projects"&&(ot=x.projectId),ce=!1,Se=null),Vt=null,b=p,It="",$="",pa="",p==="project_config"){ll(g),await Gt();return}await Ya(),p==="connections"&&await En(),await Mt(),K(),ke&&e.querySelector(`[data-deploy-floor="${CSS.escape(ke)}"], [data-matrix-floor="${CSS.escape(ke)}"]`)?.focus(),z&&e.querySelector(`[data-open-scoped-device="${CSS.escape(z)}"], [data-topo-jump="${CSS.escape(z)}"], [data-matrix-device="${CSS.escape(z)}"]`)?.focus(),Se&&e.querySelector(`[data-topo-jump="${CSS.escape(Se)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{$="",K()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",p=>{p.stopPropagation(),Jt=!Jt,K()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Jt=!1,Ta=!Ta,K()}),e.querySelectorAll("[data-batch-area-opt]").forEach(p=>{p.addEventListener("change",()=>{p.dataset.batchAreaOpt==="below"&&(Va=p.checked),p.dataset.batchAreaOpt==="roof"&&(oe=p.checked),K()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Ta=!1,K()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async p=>{p.preventDefault();const g=p.currentTarget,q=g.dataset.applyBatchArea,z=Number(new FormData(g).get("batchStdArea")??0);if(!Number.isFinite(z)||z<=0)return;const ke=qa(q).filter(_e=>_e.areaSqm?!1:_e.kind==="above"?!0:_e.kind==="below"?Va:_e.kind==="roof"?oe:!1);if(ke.length===0){Et("当前勾选范围内没有空缺面积的楼层。"),K();return}try{for(const _e of ke)await t.upsertFloor?.({id:_e.id,buildingId:_e.buildingId,kind:_e.kind,level:_e.level,name:_e.name,areaSqm:z});Ta=!1,Qt(`已为 ${ke.length} 个楼层（${ke.map(_e=>_e.name).slice(0,4).join("、")}${ke.length>4?" 等":""}）批量填入面积 ${z} m²。`),await Gt()}catch(_e){Et(_e),K()}});function yt(p,g=!1){g?(At=ht,Dt={selector:".dep-building-photo summary",scrollTop:0}):(At=void 0,Dt=p==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(He)}"]`,scrollTop:Sa.get(ht)}:{selector:us(ht),scrollTop:Sa.get(ot)}),H=p,ei(),ge=null,Jt=!1,It="",pa="",rn=null,K()}e.querySelectorAll("[data-proj-drill]").forEach(p=>{p.onclick=()=>yt(p.dataset.projDrill??"overview")});const St=async p=>{R.floors.some(g=>g.id===p&&g.buildingId===ht)&&(ns(),Aa(p),H="floor",Dt={selector:"[data-rail-pick][aria-pressed=true]"},await Mt(),K())};e.querySelectorAll("[data-drill-floor]").forEach(p=>{p.addEventListener("click",g=>{if(g.target?.closest("button, label, input, [data-stop-row]"))return;const q=p.dataset.drillFloor;q&&St(q)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(p=>{p.addEventListener("click",g=>{g.stopPropagation();const q=p.dataset.drillFloorBtn;q&&St(q).then(()=>{p.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(p=>{p.addEventListener("click",()=>{na=p.dataset.floorListFilter??"all",K()})}),an(e.querySelector("[data-floor-list-search]"),p=>{Pa=p.currentTarget.value,K();const g=e.querySelector("[data-floor-list-search]");g&&(g.focus(),g.setSelectionRange(Pa.length,Pa.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(p=>{p.addEventListener("click",()=>{je=p.dataset.floorDetailTab??"zones",K()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(p=>{p.addEventListener("click",async g=>{g.stopPropagation();const q=p.dataset.jumpFloorMarking,z=R.floors.find(ke=>ke.id===q&&ke.buildingId===ht);z&&(Vt={nav:"project_config",label:`${z.name} 配置`,projectOrigin:{level:"floor",projectId:ot,buildingId:ht,floorId:z.id}},Aa(z.id),b="device_marking",await Mt(),K())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async p=>{const g=p.currentTarget.dataset.jumpFloorConfig;g&&Aa(g),b="project_config",H=g?"floor":"overview",Vt=null,await Mt(),K()}),e.querySelectorAll("dialog").forEach(p=>{p.addEventListener("cancel",g=>{g.target===p&&(g.preventDefault(),!xt.saving&&(Ka?Ka=null:as(),K()))})}),e.querySelectorAll("[data-close-modals]").forEach(p=>{p.addEventListener("click",()=>{xt.saving||(as(),K())})}),e.querySelectorAll("[data-modal-scrim]").forEach(p=>{p.addEventListener("click",g=>{g.target===p&&!xt.saving&&(as(),K())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{oa&&jc(oa.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(p=>{p.addEventListener("click",()=>{bt(),wn=!0,Sn=$i(),p.focus({preventScroll:!0}),K()})});const Ge=ot;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{ot===Ge&&di(Ge)}),e.querySelectorAll("[data-open-new-bld]").forEach(p=>{p.addEventListener("click",()=>{ot!==Ge||!i.scope.canEditDeployment||!d.createBuilding||!R.projects.some(g=>g.id===Ge)||(bt(),Ko=!0,K())})}),e.querySelectorAll("[data-edit-building]").forEach(p=>{p.addEventListener("click",g=>{g.stopPropagation(),Jt=!1,bt(),Ra=p.dataset.editBuilding??null,xt.building=R.buildings.find(q=>q.id===Ra),Ra&&ri("building",Ra),p.focus({preventScroll:!0}),K(),cs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{bt(),Yo=!0,K()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{bt(),Jt=!1,xn=!0,K()}),e.querySelectorAll("[data-open-new-dev]").forEach(p=>{p.addEventListener("click",()=>{bt(),Xo=!0,K()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{bt(),Zt={mode:"create",track:"mesh_auto",draftName:"",draftType:Bi.mesh_auto[0],draftMemberIds:[]},K()}),e.querySelectorAll("[data-edit-group]").forEach(p=>{p.addEventListener("click",()=>{const g=ue.find(q=>q.id===p.dataset.editGroup);g&&(bt(),Zt={mode:"edit",groupId:g.id,track:g.track,draftName:g.name,draftType:g.groupType,draftMemberIds:[...g.deviceIds]},K())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",p=>{Zt&&(Zt.draftName=p.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",p=>{Zt&&(Zt.draftType=p.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(p=>{p.addEventListener("change",()=>{if(!Zt)return;const g=new Set(Zt.draftMemberIds);p.checked?g.add(p.value):g.delete(p.value),Zt.draftMemberIds=Array.from(g),Bt="",K()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",p=>{if(!Zt)return;const g=p.currentTarget.value??"mesh_auto",q=Bi[g],z=q.includes(Zt.draftType)?Zt.draftType:q[0],ke=new Set((g==="mesh_auto"?C.filter(hn):C).map(_e=>_e.id));Zt={...Zt,track:g,draftType:z,draftMemberIds:Zt.draftMemberIds.filter(_e=>ke.has(_e))},K()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{bt(),ya=!1,va=null,jo={mode:"create"};const p=x;Zn={projectId:p.level==="all-projects"?"":p.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:p.level==="building"||p.level==="floor"?p.buildingId:"",floorId:p.level==="floor"?p.floorId:""},K()}),e.querySelectorAll("[data-edit-conn]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.editConn;g&&(bt(),va=null,jo={mode:"edit",connectionId:g},K())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.openFreezeFloor??"";bt(),Eo=g||He,In=!0,K()})});const pt=e.querySelector("form.dep-object-form");pt&&Ic(pt),e.querySelector("[data-delete-proj]")?.addEventListener("click",p=>{const g=p.currentTarget.dataset.deleteProj,q=R.projects.find(z=>z.id===g);!g||!q||ds("project",g)||(oa={title:`删除项目「${q.name}」`,body:xt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:g}},K())}),e.querySelector("[data-delete-building]")?.addEventListener("click",p=>{const g=p.currentTarget.dataset.deleteBuilding,q=R.buildings.find(z=>z.id===g);!g||!q||ds("building",g)||(oa={title:`删除楼宇「${q.name}」`,body:xt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:g}},K())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(p=>{p.addEventListener("click",async g=>{g.stopPropagation(),Jt=!1;const q=p.dataset.fillMissingFloors;if(q)try{const z=await wc(q);Qt(z>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Gt()}catch(z){Et(z),K()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async p=>{p.preventDefault();const g=p.currentTarget,q=g.dataset.createFloor,z=new FormData(g),ke=String(z.get("fName")??"").trim().toUpperCase(),_e=String(z.get("fArea")??"").trim();if(Ks={name:ke,area:_e},!ke)return;const at=no(ke)??ke;if(qa(q).some(fa=>(no(fa.name)??fa.name.toUpperCase())===at)){Bt=`楼层「${ke}」已存在，请使用其他名称。`,K(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Pt=vs(ke),Ut=Pt>=999?"roof":Pt<0?"below":"above",qt=Pt>=999?99:Pt||1;try{const fa=await t.upsertFloor?.({buildingId:q,kind:Ut,level:qt,name:ke,areaSqm:_e?Number(_e):null});bt(),fa&&(He=fa.id),It=`已新增楼层「${ke}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Gt()}catch(fa){Bt=ua(fa),K()}});const Ne=e.querySelector("[data-save-floor]");if(Ne&&d.spatial&&i.scope.canEditDeployment){const p=Ne.dataset.saveFloor,g=Ne.elements.namedItem("fName"),q=Ne.elements.namedItem("fArea"),z=l.get(p);z&&(g.value=z.name,q.value=z.area),Ne.addEventListener("input",()=>{l.set(p,{name:g.value,area:q.value})})}Ne?.addEventListener("submit",async p=>{p.preventDefault();const g=p.currentTarget,q=g.dataset.saveFloor,z=R.floors.find(la=>la.id===q);if(!z||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(q))return;const ke=l.get(q),_e=new FormData(g),at=String(_e.get("fName")??"").trim()||z.name,jt=String(_e.get("fArea")??"").trim(),Pt=no(at)??at.toUpperCase();if(qa(z.buildingId).some(la=>la.id!==z.id&&(no(la.name)??la.name.toUpperCase())===Pt)){pa=`楼层「${at}」已存在，请避免重复命名。`,K();return}const qt=vs(at),fa=qt>=999?"roof":qt<0?"below":"above",Qn=qt>=999?99:qt||z.level;try{await t.upsertFloor({id:z.id,buildingId:z.buildingId,kind:fa,level:Qn,name:at,areaSqm:jt?Number(jt):null}),l.get(q)===ke&&l.delete(q),It=`已保存楼层「${at}」属性。`,await Gt()}catch(la){Et(la),K()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",p=>{const g=p.currentTarget.dataset.deleteFloor,q=R.floors.find(ke=>ke.id===g);if(!g||!q)return;const z=Es(g,R,i.scope,!!t.deleteFloor,P.get(g),me[g]);if(z){Et(z),K();return}bt(),oa={title:`删除楼层「${q.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:g}},K()});async function Ft(p,g){const q=R.floors.find(z=>z.id===p);if(q)try{const z=await Is(g,1800,.84);await t.upsertFloor?.({id:q.id,buildingId:q.buildingId,kind:q.kind,level:q.level,name:q.name,areaSqm:q.areaSqm,expectedPlanVersion:q.plan?.planVersion??0,planImageUrl:z}),ba?.floorId===q.id&&(ba=null),Qt(`已更新「${q.name}」平面底图（${g.name}）。`),await Gt()}catch(z){Et(z),K()}}e.querySelectorAll("[data-upload-floor]").forEach(p=>{p.addEventListener("change",()=>{const g=p.dataset.uploadFloor,q=p.files?.[0];g&&q&&Ft(g,q)})});const Tt=e.querySelector("[data-single-floor-drop]");Tt&&i.scope.canEditDeployment&&d.spatial&&(Tt.addEventListener("dragover",p=>{p.preventDefault(),Tt.classList.add("is-drop-active")}),Tt.addEventListener("dragleave",()=>{Tt.classList.remove("is-drop-active")}),Tt.addEventListener("drop",p=>{p.preventDefault(),Tt.classList.remove("is-drop-active");const g=Tt.dataset.singleFloorDrop,q=Array.from(p.dataTransfer?.files??[]).find(z=>z.type.startsWith("image/"));g&&q&&Ft(g,q)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",p=>{const g=p.currentTarget.dataset.clearFloorPlan,q=R.floors.find(z=>z.id===g);!g||!q||(bt(),oa={title:`清空「${q.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:g}},K())}),e.querySelectorAll("[data-open-lightbox]").forEach(p=>{p.addEventListener("click",g=>{g.stopPropagation();const q=p.dataset.lbTitle??"平面底图预览",z=p.dataset.lbSrc??"";z&&(Ka={title:q,imageUrl:z},K())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ka=null,K()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",p=>{p.target===p.currentTarget&&(Ka=null,K())});function Ht(p,g){if(!p||g.length===0)return;const q=qa(p),z=new Map;q.forEach(ke=>{const _e=no(ke.name)??ke.name.toUpperCase();z.set(_e,z.has(_e)?null:ke)}),!kn&&(Ia.push(...g.map(ke=>{const _e=no(ke.name),at=_e?z.get(_e):void 0;return{id:crypto.randomUUID(),file:ke,matchedFloorId:at?.id??null,error:ke.type&&!ke.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Bt="",xn=!0,K())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",p=>{const g=p.currentTarget;Ht(g.dataset.batchUploadFloors??"",Array.from(g.files??[]))});const Kt=e.querySelector("[data-batch-dropzone]");Kt&&i.scope.canEditDeployment&&d.spatial&&(Kt.addEventListener("dragover",p=>{p.preventDefault(),So||(So=!0,Kt.style.borderColor="var(--pacom-accent-solid)",Kt.style.background="var(--pacom-accent-soft)")}),Kt.addEventListener("dragleave",()=>{So=!1,Kt.style.borderColor="",Kt.style.background=""}),Kt.addEventListener("drop",p=>{p.preventDefault(),So=!1;const g=Array.from(p.dataTransfer?.files??[]);Ht(Kt.dataset.batchDropzone??"",g)})),e.querySelectorAll("[data-batch-override-floor]").forEach(p=>{p.addEventListener("change",()=>{const g=Ia.find(q=>q.id===p.dataset.batchOverrideFloor);g&&(g.matchedFloorId=p.value||null,K())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Ia=[],K()}),e.querySelectorAll("[data-remove-batch-file]").forEach(p=>{p.onclick=()=>{kn||(Ia=Ia.filter(g=>g.id!==p.dataset.removeBatchFile),K())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(kn||!i.scope.canEditDeployment||!t.upsertFloor)return;const p=qa(ht);if(!Er(Ia,p).ready){Bt="请逐张选择不同的目标楼层，或移除不需要的文件。",K();return}const g=[...Ia];kn=!0,Bt="",K();for(const q of g){const z=p.find(ke=>ke.id===q.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(z.id))throw new Error("当前账号无法更换该楼层图纸");const ke=await Is(q.file,1800,.84);await t.upsertFloor({id:z.id,buildingId:z.buildingId,kind:z.kind,level:z.level,name:z.name,areaSqm:z.areaSqm,expectedPlanVersion:z.plan?.planVersion??0,planImageUrl:ke}),Ia=Ia.filter(_e=>_e.id!==q.id),xo.push(`${q.file.name} → ${z.name}`),ba?.floorId===z.id&&(ba=null)}catch(ke){q.error=ua(ke)}}kn=!1,Ia.length?Bt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(It=`已导入 ${xo.length} 张底图：${xo.join("、")}。`,bt()),await Gt(),xn||sl()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(p=>{p.addEventListener("click",async()=>{const g=zr.find(z=>z.key===p.dataset.applyZoneTpl),q=R.floors.find(z=>z.id===p.dataset.tplFloor);if(!(!g||!q))try{for(const z of g.items)await t.upsertZone?.({floorId:q.id,name:`${q.name} ${z.suffix}`,category:z.category});It=`已按「${g.label}」模板为 ${q.name} 创建 ${g.items.length} 个功能区。`,await Gt()}catch(z){Et(z),K()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async p=>{const g=p.currentTarget,q=g.dataset.attachDoc,z=g.files?.[0],ke=R.floors.find(at=>at.id===q);if(!q||!z||!ke||!t.attachFloorDoc)return;const _e=z.size>=1024*1024?`${(z.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(z.size/1024))} KB`;try{if(!z.size||z.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");cc(z.name,z.type);const at=await Xi(z);if(Ct||He!==q)return;await t.attachFloorDoc({floorId:q,name:z.name,category:Ud(z.name),boundScope:`${ke.name} ｜ 工程资料`,planVersion:ke.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:_e,fileUrl:at,mimeType:z.type||void 0}),It=`已为 ${ke.name} 关联文档「${z.name}」。`,await Mt(),K()}catch(at){Et(at),K()}}),e.querySelectorAll("[data-doc-category]").forEach(p=>{p.addEventListener("change",async()=>{const g=p.dataset.docCategory;if(!(!g||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(g,p.value),It=`已更新资料分类为「${p.value}」。`,await Mt(),K()}catch(q){Et(q),K()}})}),e.querySelectorAll("[data-del-doc]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.delDoc,q=T.find(z=>z.id===g);!g||!q||(bt(),oa={title:`移除工程资料「${q.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:g}},K())})}),e.querySelectorAll("[data-preview-doc]").forEach(p=>{p.addEventListener("click",async()=>{const g=T.find(z=>z.id===p.dataset.previewDoc);if(!g)return;const q=re;try{const z=await dc(t,g);if(Ct||q!==re||He!==g.floorId||!T.some(ke=>ke.id===g.id))return;z.type.startsWith("image/")&&!g.name.toLowerCase().endsWith(".dwg")?Ka={title:g.name,imageUrl:z.url}:(pc(g.name,z.blob),It="已下载工程附件「"+g.name+"」。")}catch(z){if(Ct||q!==re)return;Et(z)}K()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async p=>{p.preventDefault();const g=p.currentTarget.dataset.addZone,q=new FormData(p.currentTarget),z=String(q.get("zoneName")??"").trim(),ke=String(q.get("zoneCat")??"office");if(z)try{await t.upsertZone?.({floorId:g,name:z,category:ke}),It=`已添加功能区「${z}」。`,await Gt()}catch(_e){Et(_e),K()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(p=>{p.addEventListener("click",()=>{const g=R.floors.find(z=>z.id===He),q=R.zones.find(z=>z.id===p.dataset.zoneListDraw&&z.floorId===He);!g||!q||!li(g).canWrite(q.id)||(r.open(g,q),K(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(p=>{p.addEventListener("click",()=>{ge=p.dataset.editZone??null,K()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{ge=null,K()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async p=>{p.preventDefault();const g=p.currentTarget,q=new FormData(g),z=String(q.get("zName")??"").trim(),ke=String(q.get("zCat")??"office");if(z)try{await t.upsertZone?.({id:g.dataset.saveEditZone,floorId:g.dataset.zoneFloor,name:z,category:ke,expectedRevision:R.zones.find(_e=>_e.id===g.dataset.saveEditZone)?.revision??0}),ge=null,It=`已更新功能区「${z}」。`,await Gt()}catch(_e){Et(_e),K()}}),e.querySelectorAll("[data-del-zone]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.delZone,q=R.zones.find(z=>z.id===g);q&&pl(q)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.openCopyZones??null;bt(),Io=g,Ga=new Set,K()})}),e.querySelectorAll("[data-copy-preset]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.copyPreset,q=qa(ht).filter(z=>z.id!==Io);g==="empty"?Ga=new Set(q.filter(z=>z.kind==="above"&&R.zones.filter(ke=>ke.floorId===z.id).length===0).map(z=>z.id)):g==="above"?Ga=new Set(q.filter(z=>z.kind==="above").map(z=>z.id)):Ga.clear(),K()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(p=>{p.addEventListener("change",()=>{const g=p.dataset.copyTargetFloor;g&&(p.checked?Ga.add(g):Ga.delete(g),K())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async p=>{const g=p.currentTarget.dataset.confirmCopyZones,q=Array.from(Ga);if(!(!g||q.length===0))try{const z=await t.copyZonesToFloors?.(g,q)??0;bt(),Ga.clear(),It=`已将当前层功能区复用至 ${q.length} 个目标楼层（共新增 ${z} 个功能区）。`,await Gt()}catch(z){Et(z),K()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(p=>{p.addEventListener("click",async()=>{const g=p.dataset.scrubberFloor;g&&(Aa(g),await Mt(),K(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{Z=!0,K(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Xa=e.querySelector("[data-dep-canvas-search]");Xa?.addEventListener("focus",()=>{Z||(Z=!0,K(),e.querySelector("[data-dep-canvas-search]")?.focus())}),an(Xa,p=>{le=p.currentTarget.value,Z=!0,K();const g=e.querySelector("[data-dep-canvas-search]");g&&(g.focus(),g.setSelectionRange(le.length,le.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{Z=!Z,K()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{Z=!1,K();const p=e.querySelector("[data-compact-search]");(p?.getClientRects().length?p:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(p=>{p.addEventListener("click",()=>{M=p.dataset.devFilter??"all",K()})}),e.querySelectorAll("[data-brush]").forEach(p=>{p.addEventListener("click",()=>{he=p.dataset.brush??"device",K()})}),e.querySelectorAll("[data-dep-zoom]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.depZoom;g==="in"?$e=Math.min(2.6,Number(($e+.2).toFixed(2))):g==="out"?$e=Math.max(.6,Number(($e-.2).toFixed(2))):($e=1,st=0,Qe=0),ls()})});const aa=e.querySelector('[data-role="dep-stage"]');if(aa&&!et){let p=!1,g=0,q=0,z=0,ke=0;aa.addEventListener("pointerdown",at=>{at.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(p=!0,g=at.clientX,q=at.clientY,z=st,ke=Qe,aa.classList.add("is-panning"),aa.setPointerCapture?.(at.pointerId))}),aa.addEventListener("pointermove",at=>{p&&(st=z+(at.clientX-g),Qe=ke+(at.clientY-q),ls())});const _e=()=>{p&&(p=!1,aa.classList.remove("is-panning"))};aa.addEventListener("pointerup",_e),aa.addEventListener("pointercancel",_e),aa.addEventListener("wheel",at=>{at.preventDefault();const jt=at.deltaY<0?.12:-.12;$e=Math.max(.6,Math.min(2.6,Number(($e+jt).toFixed(2)))),ls()},{passive:!1}),aa.addEventListener("dblclick",at=>{at.target?.closest("button")||($e=1,st=0,Qe=0,ls())})}e.querySelectorAll("[data-drag-pin]").forEach(p=>{p.addEventListener("pointerdown",g=>{if(g.button!==0||et||he!=="device"||!i.scope.canEditDeployment)return;const q=e.querySelector('[data-role="deploy-plan"]');if(!q)return;const z=p.dataset.dragPin,ke=p.style.left,_e=p.style.top,at=g.clientX,jt=g.clientY;let Pt=!1,Ut=.5,qt=.5;const fa=ja=>{const An=Math.hypot(ja.clientX-at,ja.clientY-jt);if(!Pt&&An<5)return;Pt=!0,p.classList.add("is-dragging");const eo=q.getBoundingClientRect();Ut=Math.max(.02,Math.min(.98,(ja.clientX-eo.left)/eo.width)),qt=Math.max(.02,Math.min(.98,(ja.clientY-eo.top)/eo.height)),p.style.left=`${(Ut*100).toFixed(2)}%`,p.style.top=`${(qt*100).toFixed(2)}%`},Qn=()=>{Jo=void 0,window.removeEventListener("pointermove",fa),window.removeEventListener("pointerup",Il),window.removeEventListener("pointercancel",la),p.classList.remove("is-dragging")},la=()=>{Qn(),p.style.left=ke,p.style.top=_e};Jo=la;const Il=async()=>{if(Qn(),Ct||!Pt)return;Ae=!0,window.setTimeout(()=>{Ae=!1},120);const ja=C.find(An=>An.id===z);if(ja){if(ja.planPoint&&Math.abs(ja.planPoint.x-Ut)<.001&&Math.abs(ja.planPoint.y-qt)<.001){p.style.left=ke,p.style.top=_e;return}try{const An=R.floors.find(eo=>eo.id===He)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:ja.id,floorId:He,planVersion:An,x:Ut,y:qt,expectedVersion:ja.version}),Qt(`已拖拽微调「${ja.name}」坐标（硬件绑定与物理复核保持不变）。`),await Mt(),K()}catch(An){p.style.left=ke,p.style.top=_e,Et(An),K()}}};window.addEventListener("pointermove",fa),window.addEventListener("pointerup",Il),window.addEventListener("pointercancel",la)})}),an(e.querySelector("[data-list-search]"),p=>{xa=p.currentTarget.value,K();const g=e.querySelector("[data-list-search]");g&&(g.focus(),g.setSelectionRange(xa.length,xa.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",p=>{Hn=p.currentTarget.value??"all",K()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",p=>{Vs=p.currentTarget.value??"all",K()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{xa="",Hn="all",Vs="all",K()}),e.querySelectorAll("[data-refresh-dep]").forEach(p=>{p.addEventListener("click",async()=>{await Gt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.createDeploymentDevice)return;const g=new FormData(p.currentTarget),q=String(g.get("devName")??"").trim(),z=String(g.get("devPreset")??"sensor"),ke=String(g.get("devZone")??"")||null,_e=Ti.find(at=>at.key===z)??Ti[0];if(!(!q||!He))try{const at=await t.createDeploymentDevice({projectId:ot,buildingId:ht,floorId:He,logicalZoneId:ke,name:q,category:_e.category,defaultProxy:_e.defaultProxy,defaultRelay:_e.defaultRelay});bt(),Se=at.id,ce=!0,ve="binding",ut=!1;const jt=!!R.floors.find(Pt=>Pt.id===He)?.plan;et=b==="device_marking"&&jt,!jt&&b==="device_marking"&&(Z=!0),Qt(et?`已新增「${q}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${q}」（待入网 ｜ 未标记，${_e.hint}）。`),await Mt(),ha(C.find(Pt=>Pt.id===at.id)),K()}catch(at){Bt=ua(at),K()}}),e.querySelectorAll("[data-pick-dev]").forEach(p=>{p.addEventListener("click",g=>{if(g.stopPropagation(),Ae)return;Se=p.dataset.pickDev??null,ce=!0,ve="binding",ut=!1;const q=C.find(z=>z.id===Se);ha(q),K()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(p=>{p.addEventListener("click",g=>{if(g.target?.closest("button"))return;Se=p.dataset.openDevDrawer??null,ce=!0,ve="binding",ut=!1;const q=C.find(z=>z.id===Se);ha(q),K()})}),e.querySelectorAll("[data-open-dev-params]").forEach(p=>{p.addEventListener("click",g=>{g.stopPropagation(),ci="more",Se=p.dataset.openDevParams??null,ce=!0,ve="params",ut=!1;const q=C.find(z=>z.id===Se);ha(q),K()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(p=>{p.addEventListener("click",async g=>{g.stopPropagation();const q=C.find(z=>z.id===p.dataset.quickVerifyDev);if(!(!q||!q.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:q.id,gatewayId:q.hardwareBinding.gatewayId,protocol:q.hardwareBinding.protocol,networkAddress:q.hardwareBinding.networkAddress,portOrChannel:q.hardwareBinding.portOrChannel,modbusUnitId:q.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:q.version}),It=`已完成「${q.name}」现场物理安装一键复核。`,await Mt(),Se===q.id&&ha(C.find(z=>z.id===q.id)),K()}catch(z){Et(z),K()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(p=>{p.addEventListener("click",()=>{ut=!ut,K()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.updateDeploymentDevice)return;const g=p.currentTarget,q=g.dataset.saveDevMeta,z=new FormData(g),ke=String(z.get("editDevName")??"").trim(),_e=String(z.get("editDevZone")??"")||null;if(ke)try{await t.updateDeploymentDevice(q,{name:ke,logicalZoneId:_e}),ut=!1,It=`已更新设备基础信息「${ke}」。`,await Mt(),K()}catch(at){Et(at),K()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",p=>{const g=p.currentTarget.dataset.delDev,q=C.find(z=>z.id===g);!g||!q||(bt(),oa={title:`删除设备「${q.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:g}},K())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",p=>{const g=p.currentTarget.dataset.openPlanSwapReview??He;bt(),es=g,K()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async p=>{const g=p.currentTarget.dataset.clearPlanAlert;if(!(!g||!t.clearPlanChangeAlert))try{const q=j[g];if(!q||g!==He)return;await t.clearPlanChangeAlert(g,{expectedPlanVersion:q.currentVersion,devices:C.filter(z=>z.floorId===g&&z.planPoint).map(z=>({deviceId:z.id,version:z.version})),lightMarkers:Xe.filter(z=>z.floorId===g).map(({id:z,x:ke,y:_e})=>({id:z,x:ke,y:_e}))}),await Mt(),delete j[g],bt(),Qt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),K()}catch(q){Et(q),K()}}),e.querySelectorAll("[data-drawer-tab]").forEach(p=>{p.addEventListener("click",()=>{ve=p.dataset.drawerTab??"binding",K()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",gl),e.querySelectorAll("[data-toggle-place]").forEach(p=>{p.addEventListener("click",()=>{b!=="device_marking"?(b="device_marking",et=!0):et=!et,K()})}),e.querySelectorAll("[data-binding-field]").forEach(p=>{const g=()=>{const q=C.find(ke=>ke.id===Se);if(!q||((!Be||Be.deviceId!==q.id)&&ha(q),!Be))return;const z=p.dataset.bindingField;if(z==="protocol"?Be.protocol=p.value:z==="gatewayId"?Be.gatewayId=p.value:z==="networkAddress"?Be.networkAddress=p.value:z==="portOrChannel"?Be.portOrChannel=p.value:z==="modbusUnitId"&&(Be.modbusUnitId=p.value),z==="protocol"){const ke=e.querySelector("[data-modbus-unit]");ke&&(ke.hidden=!p.value.startsWith("modbus_"))}lt.set(q.id,{draft:{...Be},version:lt.get(q.id)?.version??q.version})};p.addEventListener("input",g),p.addEventListener("change",g)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const p=C.find(g=>g.id===Se);p&&((!Be||Be.deviceId!==p.id)&&ha(p),Be&&(Be.physicalInstalled=!Be.physicalInstalled,lt.set(p.id,{draft:{...Be},version:lt.get(p.id)?.version??p.version})),K())}),e.querySelectorAll("[data-ping-dev]").forEach(p=>{p.addEventListener("click",g=>{g.stopPropagation();const q=C.find(z=>z.id===p.dataset.pingDev);q&&Yn("identify",q.id,[q.id],q.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async p=>{if(!t.addLightMarker)return;const g=p.currentTarget.dataset.addLightMarker,q=Xe.filter(z=>z.deviceId===g).length+1;try{await t.addLightMarker({deviceId:g,floorId:He,channel:`回路 ${q}`,label:`照明点位 ${q}`,x:Math.min(.86,.35+q*.1),y:.42}),he="light_marker",Qt(`已新增「回路 ${q}」可视化灯点。`),await Mt(),K()}catch(z){Et(z),K()}}),e.querySelectorAll("[data-del-light-marker]").forEach(p=>{p.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const g=p.dataset.delLightMarker;if(g)try{await t.deleteLightMarker(g),await Mt(),K()}catch(q){Et(q),K()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(p=>{p.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const g=p.dataset.meshDev,q=p.dataset.toggleMeshRole,z=_[g]??{proxy:!1,relay:!1,meshUuid:Or(He)};try{await t.updateMeshRole(g,He,{[q]:!z[q]}),ba?.floorId===He&&(ba=null),Qt(`已更新节点 ${q.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Mt(),K()}catch(ke){Et(ke),K()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async p=>{if(Ae)return;const g=C.find(_e=>_e.id===Se),q=p.currentTarget.getBoundingClientRect(),z=Math.max(.02,Math.min(.98,(p.clientX-q.left)/q.width)),ke=Math.max(.02,Math.min(.98,(p.clientY-q.top)/q.height));if(et&&g){try{const _e=R.floors.find(at=>at.id===He)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:g.id,floorId:He,planVersion:_e,x:z,y:ke,expectedVersion:g.version}),et=!1,Qt(`已更新「${g.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Mt(),K()}catch(_e){Et(_e),K()}return}if(he==="light_marker"&&g?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const _e=Xe.filter(at=>at.deviceId===g.id).length+1;try{await t.addLightMarker({deviceId:g.id,floorId:He,channel:`回路 ${_e}`,label:`灯点 ${_e}`,x:Number(z.toFixed(4)),y:Number(ke.toFixed(4))}),Qt(`已为「${g.name}」布置「回路 ${_e}」可视化灯点。`),await Mt(),K()}catch(at){Et(at),K()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const p=Se;p&&(lt.delete(p),await Mt(),ha(C.find(g=>g.id===p)),K(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async p=>{p.preventDefault();const g=C.find(at=>at.id===Se);if(!g)return;const q=new FormData(p.currentTarget),z=String(q.get("gatewayId")??"").trim(),ke=String(q.get("networkAddress")??"").trim(),_e=String(q.get("portOrChannel")??"").trim();if(g.category!=="gateway"&&!z){pa="请先为本层登记并选择所属上游网关，再保存硬件绑定。",K();return}if(!ke){pa="请填写设备网络地址或通信主题后再保存硬件绑定。",K();return}try{await t.updateDeviceHardwareBinding({deviceId:g.id,gatewayId:g.category==="gateway"?g.id:z,protocol:String(q.get("protocol")),networkAddress:ke,portOrChannel:_e,modbusUnitId:String(q.get("protocol")).startsWith("modbus_")&&q.get("modbusUnitId")?Number(q.get("modbusUnitId")):void 0,physicalInstalled:Be?.deviceId===g.id?Be.physicalInstalled:g.physicalInstalled,expectedVersion:lt.get(g.id)?.version??g.version}),lt.delete(g.id),pa="",ba?.floorId===He&&(ba=null),Qt(`已保存「${g.name}」硬件绑定与物理复核状态。`),await Mt(),Se===g.id&&ha(C.find(at=>at.id===g.id)),K()}catch(at){Et(at),K()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Mt(),K()});const Ja=e.querySelector("[data-save-dev-params]");if(Ja){const p=Ja.dataset.saveDevParams,g=C.find(ke=>ke.id===p),q=ae.get(p),z=Ja.querySelector("[type=submit]");if(g&&q?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const ke=t.saveDeviceParams.bind(t);Ja.addEventListener("input",()=>{z.disabled=O.has(p)||!tr(Ja,g,q.values)}),Ja.addEventListener("submit",async _e=>{_e.preventDefault();const at=tr(Ja,g,q.values);if(!(!at||O.has(p)||!i.scope.canEditDeployment||He!==g.floorId||ae.get(p)!==q)){z.disabled=!0,O.add(p);try{if(await ke(p,g.floorId,at,q.signature),Ct||He!==g.floorId)return;ba?.floorId===g.floorId&&(ba=null),Qt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Mt()}catch(jt){!Ct&&He===g.floorId&&(ae.set(p,{state:"error",message:"参数未确认保存，请重新读取。"+ua(jt)}),Et(jt))}finally{O.delete(p),!Ct&&He===g.floorId&&K()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const p=C.find(g=>g.id===Se);p&&rl(p)}),e.querySelectorAll("[data-ftt-dev]").forEach(p=>{p.addEventListener("click",g=>{g.stopPropagation();const q=C.find(z=>z.id===p.dataset.fttDev);q&&rl(q)})}),e.querySelectorAll("[data-batch-ftt]").forEach(p=>{p.addEventListener("click",()=>void cl(He))}),e.querySelectorAll("[data-floor-ftt]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.floorFtt;g&&cl(g)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ba=null,K()}),e.querySelectorAll("[data-export-inv]").forEach(p=>{p.addEventListener("click",()=>$c())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Zt)return;const p=C.filter(q=>hn(q)&&(q.category==="lighting"||q.category==="sensor")).map(q=>q.id),g=new Set([...Zt.draftMemberIds,...p]);Zt.draftMemberIds=Array.from(g),Bt="",K()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.upsertDeviceGroup)return;const g=p.currentTarget,q=g.dataset.saveGroup||void 0,z=new FormData(g),ke=String(z.get("gName")??"").trim(),_e=z.get("gTrack")??"mesh_auto",at=String(z.get("gType")??"灯光联动组"),jt=Array.from(new Set(z.getAll("gMemberIds").map(Ut=>String(Ut)).filter(Boolean)));if(!ke)return;const Pt=jt.map(Ut=>C.find(qt=>qt.id===Ut)).filter(Ut=>!!(Ut&&Ut.category!=="gateway"));if(_e==="mesh_auto"&&at.includes("灯")&&!Pt.some(Ut=>Ut.category==="lighting")){Bt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",K();return}if(Pt.length===0){Bt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",K();return}try{await t.upsertDeviceGroup({id:q,track:_e,groupType:at,name:ke,floorId:He,includesAdapter:_e==="mesh_auto",deviceIds:jt}),bt(),Qt(`${q?"已更新":"已新建"}${_e==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${ke}」（${jt.length} 台成员）。`),await Mt(),K()}catch(Ut){Bt=ua(Ut),K()}}),e.querySelectorAll("[data-del-group]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.delGroup,q=ue.find(z=>z.id===g);!g||!q||(bt(),oa={title:`删除设备分组「${q.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:g}},K())})}),e.querySelectorAll("[data-test-group]").forEach(p=>{p.addEventListener("click",()=>{const g=ue.find(z=>z.id===p.dataset.testGroup);if(!g)return;const q=C.filter(z=>g.deviceIds.includes(z.id)&&z.category!=="gateway");q.length&&Yn("group_test",g.id,q.map(z=>z.id),He)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>yc()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Zs=[],K()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!He){Et("当前未选中可同步的楼层或后端同步接口未就绪。"),K();return}const p=He;if(!i.scope.canEditDeployment||!un(R,i.scope,p)||be.has(p))return;const g=fe[p]??Q;be.add(p),K();try{const q=await t.syncEdgeGateway(p);if(Ct)return;fe[p]=q;const z=g.dirty||q.version!==g.version;z&&(delete B[p],ba?.floorId===p&&(ba=null)),He===p&&(Q=q,b==="device_network"&&Qt(z?`已同步边缘基线 v${q.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${q.version}。`))}catch(q){!Ct&&He===p&&Et(q,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{be.delete(p),!Ct&&He===p&&K()}}),e.querySelectorAll("[data-topo-mode]").forEach(p=>{p.addEventListener("click",()=>{nl=p.dataset.topoMode??"mesh",K()})}),e.querySelectorAll("[data-inventory-view]").forEach(p=>{p.onclick=()=>{kt=p.dataset.inventoryView==="topology"?"topology":"list",K(),e.querySelector(`[data-inventory-view="${kt}"]`)?.focus()}});const Lc=e.querySelector("[data-group-search]");an(Lc,p=>{Lt=p.currentTarget.value,K(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(p=>{p.onclick=()=>{Nt=p.dataset.selectGroup??null,K(),e.querySelector(`[data-select-group="${CSS.escape(Nt??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(p=>{p.onclick=()=>{ci="binding",Se=p.dataset.viewBinding??null,ce=!0,ve="binding",ha(C.find(g=>g.id===Se)),K()}});async function xl(p,g){const q=[...P.values()].flat().find(_e=>_e.id===p);if(!q||!i.scope.allowedFloorIds.includes(q.floorId))return;const z=x,ke=b;b=g,Aa(q.floorId),await Mt(),!(He!==q.floorId||!C.some(_e=>_e.id===p))&&(Se=p,ce=!0,ve="binding",Vt={nav:ke,label:ao[ke].title,scope:z,deviceId:p},ha(q),K(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(p=>{p.onclick=()=>{xl(p.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(p=>{p.addEventListener("click",()=>{if(x.level!=="floor"){xl(p.dataset.topoJump,"device_marking");return}Se=p.dataset.topoJump??null,ce=!0,ve="binding",ut=!1,Vt={nav:b,label:ao[b].title},b="device_marking";const g=C.find(q=>q.id===Se);ha(g),K()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async p=>{p.currentTarget.disabled=!0,await En(),K(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",p=>{ka=p.currentTarget.dataset.inspectConnection??null,$n="attention",ln="",K(),ka&&e.querySelector(`[data-select-topo-conn="${CSS.escape(ka)}"],[data-expand-conn="${CSS.escape(ka)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",p=>{p.stopPropagation(),ya=!ya,va=null,K()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(p=>{p.addEventListener("click",g=>{g.stopPropagation();const q=p.dataset.toggleConnRowMenu??null;va=va===q?null:q,ya=!1,K()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(p=>{p.addEventListener("click",()=>{ka=p.dataset.selectTopoConn??null,K()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(p=>{p.addEventListener("click",async()=>{const g=p.dataset.connJumpDev??null,q=p.dataset.connJumpFloor??"",z=x;q&&Aa(q),Se=g,ce=!0,ve="binding",Vt={nav:"connections",label:"系统接入",scope:z},b="device_list",await Mt(),ha(C.find(ke=>ke.id===g)),K()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ya=!1,bt(),oa={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:ot}},K()}),e.querySelectorAll("[data-conn-view]").forEach(p=>{p.addEventListener("click",()=>{Go=p.dataset.connView??"list",K()})}),an(e.querySelector("[data-conn-search]"),p=>{ln=p.currentTarget.value,K();const g=e.querySelector("[data-conn-search]");g&&(g.focus(),g.setSelectionRange(ln.length,ln.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",p=>{$n=p.currentTarget.value??"all",K()}),e.querySelector("[data-conn-project]")?.addEventListener("change",p=>{const g=p.currentTarget.value,q=e.querySelector("[data-save-conn]"),z=new FormData(q);Zn={projectId:g,buildingId:"",floorId:"",name:String(z.get("cName")??""),protocol:String(z.get("cProto")??"bacnet_ip"),endpoint:String(z.get("cEndpoint")??"")},K(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",p=>{const g=p.currentTarget.value,q=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!q)return;if(!g){q.disabled=!0,q.innerHTML='<option value="">全项目不限楼层</option>';return}q.disabled=!1;const z=qa(g);q.innerHTML=`<option value="">整栋 / 不限楼层</option>${z.map(ke=>`<option value="${o(ke.id)}">${o(ke.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.upsertConnection)return;const g=p.currentTarget,q=g.dataset.saveConn||void 0,z=new FormData(g),ke=String(z.get("cName")??"").trim(),_e=String(z.get("cProto")??"bacnet_ip"),at=String(z.get("cEndpoint")??"").trim(),jt=String(z.get("cBuilding")??"").trim(),Pt=String(z.get("cFloor")??"").trim(),Ut=te.find(qt=>qt.id===q)?.projectId??String(z.get("cProject")??Zn?.projectId??"");if(Zn={projectId:Ut,name:ke,buildingId:jt,floorId:Pt,protocol:_e,endpoint:at},!ke||!at||!R.projects.some(qt=>qt.id===Ut)||jt&&!R.buildings.some(qt=>qt.id===jt&&qt.projectId===Ut)||Pt&&!R.floors.some(qt=>qt.id===Pt&&qt.buildingId===jt)){Bt="请选择有效的项目和服务范围。",K();return}try{const qt=await t.upsertConnection({id:q,projectId:Ut,buildingId:jt,floorId:Pt,name:ke,protocol:_e,endpoint:at});bt(),pa="";const fa=ro([qt],x,i.scope).length>0;if(It=`已保存通道「${ke}」。${ks[qt.status]?.label??""}`,fa)ln="",$n="all",ka=qt.id;else{const Qn=[R.projects.find(la=>la.id===qt.projectId)?.name,R.buildings.find(la=>la.id===qt.buildingId)?.name,R.floors.find(la=>la.id===qt.floorId)?.name].filter(Boolean).join(" / ");It+=` · 归属 ${Qn}，超出当前查看范围。`}await En(),K(),fa&&e.querySelector(`[data-expand-conn="${CSS.escape(qt.id)}"],[data-select-topo-conn="${CSS.escape(qt.id)}"]`)?.focus()}catch(qt){Bt=ua(qt),K(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.delConn,q=te.find(z=>z.id===g);!g||!q||(bt(),va=null,oa={title:`删除接入通道「${q.name}」`,body:`删除后将停止对端点 ${q.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:g}},K())})}),e.querySelectorAll("[data-expand-conn]").forEach(p=>{p.addEventListener("click",()=>{const g=p.dataset.expandConn??null;ka=ka===g?null:g,K()})}),e.querySelectorAll("[data-ping-conn]").forEach(p=>{p.addEventListener("click",()=>{const g=te.find(q=>q.id===p.dataset.pingConn);g&&Yn("connection_probe",g.id,[],g.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(p=>{p.addEventListener("click",async()=>{const g=p.dataset.endpointVal??"",q=p.dataset.copyEndpoint??null;va=null;try{await navigator.clipboard.writeText(g),Gs=q,It=`已复制接入端点：${g}`,K(),window.setTimeout(()=>{Gs=null,K()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(p=>{p.addEventListener("click",()=>{ol=p.dataset.accFilter??"all",K()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(p=>{p.addEventListener("click",async()=>{const g=p.dataset.toggleDeferFloor,q=p.dataset.deferNext==="1";if(!(!g||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!un(R,i.scope,g)||A.has(g))){A.add(g);try{const z=await t.toggleFloorDeferred(g,q);if(Ct)return;if(z.includes(g)!==q)throw new Error("本期范围未确认，请重新读取。");if(q?U.add(g):U.delete(g),delete nt[g],await Ya(),Ct)return;const ke=R.floors.find(_e=>_e.id===g)?.name??g;It=q?`已将「${ke}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${ke}」恢复纳入本期交付范围。`,K()}catch(z){Et(z),K()}finally{A.delete(g)}}})});async function pi(p){const g={batch:p,meta:null};_t=g,K();try{if(!un(R,i.scope,p.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const q=await t.getDeliverySnapshotMeta(p.id);if(q&&(q.batchId!==p.id||q.floorId!==p.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");g.meta=q??{batchId:p.id,floorId:p.floorId,floorName:R.floors.find(z=>z.id===p.floorId)?.name??p.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(q){g.error="交付证据读取失败。"+ua(q)}!Ct&&_t===g&&K()}e.querySelectorAll("[data-open-snapshot]").forEach(p=>{p.onclick=()=>{const g=ct.find(q=>q.id===p.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(q.floorId));g&&(bt(),pi(g))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{_t&&pi(_t.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const g=p.currentTarget,q=g.dataset.signOffDelivery,z=new FormData(g),ke=String(z.get("signRecipient")??"").trim(),_e=String(z.get("signNote")??"").trim();if(!ke){Bt="请填写接收方签收人姓名与部门后再确认签收。",K();return}if(Gn.has(q))return;const at=_t;Gn.add(q);try{const jt=_t?.meta;if(!jt||jt.batchId!==q||!jt.configSignature||!_t||!gn(ma(),_t.batch,jt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Pt=await t.signOffDeliveryBatch(q,ke,_e,jt.configSignature);if(Pt.id!==q||Pt.floorId!==jt.floorId||Pt.versionTag!==at?.batch.versionTag||Pt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ya(),Ct||_t!==at)return;Bt="",Qt(`交付基线 ${Pt.versionTag} 已由「${ke}」正式签收交付（状态：已交付）。`),await pi(Pt)}catch(jt){!Ct&&_t===at&&(Bt=ua(jt),K())}finally{Gn.delete(q)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Kn=!Kn,Bt="",K(),Kn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Kn=!1,Lo="",Bt="",K()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",p=>{Lo=p.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const g=p.currentTarget,q=g.dataset.confirmRejectDelivery,z=String(new FormData(g).get("rejectReason")??"").trim();if(Lo=z,!z){Bt="请填写具体退回整改原因后再确认退回。",K(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Gn.has(q))return;const ke=_t;Gn.add(q);try{if(!_t?.meta||!gn(ma(),_t.batch,_t.meta).canSignOff||_t.batch.id!==q||_t.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(g.inert)return;g.inert=!0;const _e=_t.batch,at=_t.meta?.configSignature;if(!at)throw new Error("缺少冻结版本，请刷新交付记录。");const jt=await t.rejectDeliveryBatch(q,z,at);if(jt.id!==_e.id||jt.floorId!==_e.floorId||jt.projectId!==_e.projectId||jt.versionTag!==_e.versionTag||jt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ya(),Ct||_t!==ke)return;bt(),Qt(`基线 ${jt.versionTag} 已退回整改（原因：${z}）。`),K()}catch(_e){!Ct&&_t===ke&&(Bt=ua(_e),K())}finally{Gn.delete(q)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{_t?.meta&&Sc(_t.batch,_t.meta)}),e.querySelectorAll("[data-progress-view]").forEach(p=>p.onclick=()=>{wo=p.dataset.progressView==="history"?"history":"checks",K(),e.querySelector(`[data-progress-view="${wo}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(p=>{p.addEventListener("click",async()=>{const g=p.dataset.matrixFloor,q=p.dataset.matrixNav??"device_marking",z=p.dataset.matrixOffline==="1",ke=x;bt(),b=q,g&&Aa(g),Vt={nav:"acceptance",label:"配置进度",scope:ke,deviceId:p.dataset.matrixDevice,floorId:g},Se=p.dataset.matrixDevice||null,ce=!!Se,Se&&(ve="binding"),q==="project_config"&&(H=g?"floor":"overview"),q==="device_list"&&z&&(Hn="offline"),await Mt(),K()})});const qn=e.querySelector("[data-confirm-freeze]");qn?.querySelector("[name=freezeNote]")?.addEventListener("input",p=>{Xs=p.currentTarget.value});async function kl(p){const g=qn?.dataset.confirmFreeze;if(!qn||!g||!i.scope.canEditDeployment||!un(R,i.scope,g)||Qo.has(g))return;const q=Ys,z=()=>!Ct&&q===Ys&&In&&g===Eo,ke=String(new FormData(qn).get("freezeNote")??"").trim();Qo.add(g),qn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(_e=>{_e.disabled=!0});try{let _e;if(p){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");_e=await t.saveDeliveryStageSnapshot(g,ke||"阶段性施工留档")}else{const at=nt[g];if(!at||!go(ma(),g).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");_e=await t.freezeDeliveryBatch(g,ke||"全层自检通过，正式交付冻结",at)}if(Ct)return;z()&&(bt(),Qt(p?`已保存阶段留档 ${_e.versionTag}（已核验 ${_e.verifiedCount}/${_e.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${_e.versionTag}（核验 ${_e.verifiedCount}/${_e.deviceCount}），可在下方记录中执行「去签收」。`)),b==="acceptance"&&!In&&await Ya()}catch(_e){z()&&(Bt=ua(_e))}finally{Qo.delete(g),!Ct&&(!In||Eo===g)&&K()}}qn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{kl(!0)}),qn?.addEventListener("submit",p=>{p.preventDefault(),kl(!1)})}return de?await ss(de):await Gt(),document.addEventListener("keydown",oi),document.addEventListener("click",is),da&&(pa="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",K()),()=>{Ct=!0,e.removeEventListener("click",$l),Le?.(),Te?.(),D?.remove(),Pe?.(),Pe=void 0,qe?.(),re+=1,os+=1,ti+=1,document.removeEventListener("keydown",oi),document.removeEventListener("click",is),xt=Si(),Un?.abort(),Jo?.(),rs?.(),m.destroy()}}const sr="pacom.web.home.list-width",ir=400,io=320,Jp=12;function Qp(){let e=ir;try{const a=sa.persistent.getItem(sr),n=Number(a);Number.isFinite(n)&&n>=io&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=ir,d=e;const m=c=>{d=Math.max(io,Math.min(i,Math.round(c))),n.style.setProperty("--home-list-width",d+"px"),s.setAttribute("aria-valuenow",String(d)),s.setAttribute("aria-valuetext",d+" 像素")},h=()=>{const c=n.clientWidth;i=Math.max(io,Math.floor(Math.min(c*.7,c-io-Jp))),s.setAttribute("aria-valuemin",String(io)),s.setAttribute("aria-valuemax",String(i)),m(l?d:e)};function r(){e=d;try{sa.persistent.setItem(sr,String(e))}catch{}}h(),t=new ResizeObserver(h),t.observe(n),s.addEventListener("pointerdown",c=>{c.button!==0||!c.isPrimary||(l={id:c.pointerId,initial:d,offset:c.clientX-n.getBoundingClientRect().left-d},s.setPointerCapture(c.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",c=>{c.pointerId===l?.id&&m(c.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",c=>{c.pointerId===l?.id&&(m(c.clientX-n.getBoundingClientRect().left-l.offset),d!==l.initial&&r(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),m(e)}),s.addEventListener("keydown",c=>{if(c.altKey||c.ctrlKey||c.metaKey)return;const v=c.shiftKey?32:16,S={ArrowLeft:d-v,ArrowRight:d+v,Home:io,End:i};if(!Object.hasOwn(S,c.key))return;c.preventDefault();const f=d;m(S[c.key]),d!==f&&r()})}}}function lr(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function eu(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function Cs(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Ma(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function rr(e){const t=eu(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=Cs(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const cr={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},tu={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},au=Ie("chevron-down",12);function Re(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function dr(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function nu(e,t,a){const n=Oa(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,d=oe=>a.scope.allowedFloorIds.includes(oe),m=n.floors.filter(oe=>d(oe.id)),h=i||n.projects.length<=1&&n.buildings.length<=1&&m.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",r=h!=="floors-only",c=h==="floors-only"&&m.length<=1;let v=sn(),S="devices";const f=Qp(),w=$o();let y=!1,u="",k="all",D="all";const E=new URLSearchParams(window.location.hash.split("?")[1]??"");E.get("scope")==="all"&&(v={level:"all-projects"});const Y=m.find(oe=>oe.id===E.get("floor")),b=n.buildings.find(oe=>oe.id===(Y?.buildingId??E.get("building"))),se=n.projects.find(oe=>oe.id===E.get("project"));se&&(v={level:"project",projectId:se.id}),b&&(v={level:"building",projectId:b.projectId,buildingId:b.id}),Y&&b&&(v={level:"floor",projectId:b.projectId,buildingId:b.id,floorId:Y.id});const H=E.get("device"),x=E.get("zone");let ie=H,ye=!!H,Ee,pe=H||Y&&!x?"canvas":"list",Ce="control",Pe="",Le=!1,Te="today",qe="devices";const F=t.mode==="demo",N=new Set,G=new Set;let X=[],de=[],xe=[],Ve=[],ne=null,R=null,Ze=null,Me=null,C=[],P=0,ee="",me=!1,Fe="",Xe="",_=!1,J=0;const Q=new Map,fe=new Map;let ae=[],be=[];function O(oe){const je=T(oe,X,ae,be);de=je.alarms,xe=je.orders}const A={devices:new Set,alarms:new Set,orders:new Set};function ue(oe,je){const ge=A[oe].size;if(!ge)return String(je);const he=ze(v).length;return ge>=he?"暂无数据":`${je}（已读 ${he-ge}/${he} 层）`}function T(oe,je,ge,he){return Zi(oe,a.scope,je,ge,he)}let te=1,De=0,ct=0,Je=!1,nt=null,j=!1;function B(oe,je){const ge=La(oe);return ge.status==="forbidden"?`当前账号无权查看${je}（403）`:`${je}加载失败：${ge.detail}`}function U(oe,je){if(je<=1)return{left:50,top:48};if(je===2)return oe===0?{left:56,top:44}:{left:34,top:60};const ge=Math.min(3,Math.ceil(Math.sqrt(je))),he=Math.ceil(je/ge),le=oe%ge,$=Math.floor(oe/ge),M=ge===1?50:20+60/(ge-1)*le,Z=he===1?48:24+52/(he-1)*$;return{left:Math.round(M),top:Math.round(Z)}}function W(){return n.zones.filter(oe=>!(v.level==="floor"&&oe.floorId!==v.floorId||i&&!i.includes(oe.id)))}function re(oe){return[...n.floors.filter(ge=>ge.buildingId!==oe?!1:h==="floors-only"?a.scope.allowedFloorIds.includes(ge.id):!0)].sort((ge,he)=>dr(he.name)-dr(ge.name))}function Ae(oe){const je=re(oe),ge=je.filter($=>$.kind==="above").sort(($,M)=>$.level-M.level),he=ge.find($=>!!$.plan),le=ge.find($=>$.level===1)??ge[0];return he??le??je.find($=>!!$.plan)??je[0]??null}function ze(oe){if(oe.level==="floor")return m.filter(je=>je.id===oe.floorId);if(oe.level==="building")return re(oe.buildingId).filter(je=>d(je.id));if(oe.level==="project"){const je=new Set(n.buildings.filter(ge=>ge.projectId===oe.projectId).map(ge=>ge.id));return m.filter(ge=>je.has(ge.buildingId))}return m}function Ye(oe){if(oe.level==="all-projects")return"全部项目";const je=n.projects.find(le=>le.id===oe.projectId);if(oe.level==="project")return je?.name??"当前项目";const ge=n.buildings.find(le=>le.id===oe.buildingId);if(oe.level==="building")return[je?.name,ge?.name].filter(Boolean).join(" ")||"当前楼宇";const he=n.floors.find(le=>le.id===oe.floorId);return[je?.name,ge?.name,he?.name].filter(Boolean).join(" ")||"当前楼层"}function gt(oe){const je=new Set(re(oe).map(ge=>ge.id));return de.some(ge=>je.has(ge.floorId)&&ge.status==="active")}function wt(oe){return de.some(je=>je.floorId===oe&&je.status==="active")}function it(oe){const je=n.projects[0];if(!je)return{level:"all-projects"};let ge=oe;if(ge.level==="floor"){const he=ge.floorId,le=n.floors.find(M=>M.id===he&&d(M.id)),$=le?n.buildings.find(M=>M.id===le.buildingId):null;le&&$?ge={level:"floor",projectId:$.projectId,buildingId:$.id,floorId:le.id}:ge={level:"all-projects"}}else if(ge.level==="building"){const he=ge.buildingId,le=n.buildings.find($=>$.id===he);le?ge={level:"building",projectId:le.projectId,buildingId:le.id}:ge={level:"all-projects"}}else if(ge.level==="project"){const he=ge.projectId;n.projects.find($=>$.id===he)||(ge={level:"all-projects"})}if(oe.level!=="all-projects"&&ge.level==="all-projects"&&n.projects.length===1){const he=h==="floors-only"?m[0]:void 0;return he?{level:"floor",projectId:je.id,buildingId:he.buildingId,floorId:he.id}:{level:"project",projectId:je.id}}return ge}async function Ke(oe,je="navigation"){const ge=je==="initial";je!=="picker"&&(y=!1);const he=++P;if(n.projects.length===0){v={level:"all-projects"},wa(v),X=[],de=[],xe=[],Ve=[],R=null,Ze=null,Me=null,C=[],At();return}const le=it(oe),[$,M=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ge&&typeof history<"u"&&$==="home"){const Z=lr(v),ce=lr(le);if(Z!==ce){const ve=new URLSearchParams(M);if(!["scope","project","building","floor"].some(Se=>ve.has(Se))){for(const[Se,Be]of new URLSearchParams(Z.slice(Z.indexOf("?")+1)))ve.set(Se,Be);history.replaceState(history.state,"","#home?"+ve)}history.pushState(history.state,"",ce)}}if(u="",k="all",Ee=void 0,ee="",_=!1,Je=!1,ne=null,Q.clear(),ae=[],be=[],Fe="",Xe="",Object.values(A).forEach(Z=>Z.clear()),X=[],de=[],xe=[],ie=ge?H:null,ye=!1,me=!0,v=le,wa(le),R=null,Ze=null,Me=null,C=[],Ve=[],Pe="",D=ge&&x?x:"all",Le=!1,G.clear(),te=1,De=0,ct=0,nt&&(nt(),nt=null),At(),v.level==="floor"){const Z=v.floorId,[ce,ve,Se,Be]=await Promise.allSettled([t.getFloorDevices(Z),t.listAlarms(Z),t.listWorkOrders(Z),t.listFloorDocs?t.listFloorDocs(Z):Promise.resolve([])]);if(j||he!==P||v.level!=="floor"||v.floorId!==Z)return;ce.status==="fulfilled"?(X=_a(ce.value,Z,a.scope),ee=Z):(X=[],ie=null,ye=!1,A.devices.add(Z),R=B(ce.reason,"该楼层设备")),ve.status==="fulfilled"?ae=ve.value:(de=[],A.alarms.add(Z),Ze=B(ve.reason,"该楼层告警")),Se.status==="fulfilled"?be=Se.value:(xe=[],A.orders.add(Z),Me=B(Se.reason,"该楼层工单")),O(Z),i&&ce.status==="rejected"&&(A.alarms.add(Z),A.orders.add(Z)),Ve=Be.status==="fulfilled"?Be.value:[],Xe=Be.status==="rejected"?B(Be.reason,"楼层文档"):"",R||(X.some($e=>$e.id===ie)?ge&&H&&(ye=!0,pe="canvas"):(ie=X[1]?.id??X[0]?.id??null,ye=!1));const lt=()=>!j&&he===P,ut={device:0,alarm:0,receipt:0,order:0},et=async $e=>{if(!lt())return;const st=$e.type==="control.receipt.updated"?"receipt":$e.type==="alarm.changed"?"alarm":$e.type==="telemetry.updated"||$e.type==="device.connectivity"?"device":null;if(!st)return;const Qe=$e.type==="control.receipt.updated"?Q.get($e.batchId):void 0;if(st==="receipt"&&(!Qe||Qe.complete))return;const kt=Qe?++Qe.revision:++ut[st],Lt=()=>lt()&&(Qe?Qe.revision:ut[st])===kt;try{if($e.type==="control.receipt.updated"){const Nt=await t.getControlBatch($e.batchId);Lt()&&Qe&&Nt.batchId===$e.batchId&&ia(Nt,Qe)}else if(st==="device"){const Nt=await t.getFloorDevices(Z);if(!Lt())return;X=_a(Nt,Z,a.scope),ee=Z,A.devices.delete(Z),R=null,i&&(Ze||A.alarms.delete(Z),Me||A.orders.delete(Z)),O(Z)}else{const Nt=await t.listAlarms(Z);if(!Lt())return;ae=Nt,O(Z),Ze=null,(!i||!R)&&A.alarms.delete(Z)}}catch(Nt){if(!Lt())return;st==="device"?(X=[],ee="",ye=!1,i&&(de=[],xe=[],A.alarms.add(Z),A.orders.add(Z)),A.devices.add(Z),R=B(Nt,"该楼层设备")):st==="alarm"?(ae=[],O(Z),A.alarms.add(Z),Ze=B(Nt,"该楼层告警")):Fe=B(Nt,"控制回执")}Lt()&&ta()};nt=t.subscribeFloorEvents(Z,et,async()=>{if(!lt())return;Je=!1;const[$e,st,Qe]=[++ut.device,++ut.alarm,++ut.order],kt=[...Q.keys()].map(Hn=>ft(Hn,he)),[Lt,Nt,xa]=await Promise.allSettled([t.getFloorDevices(Z),t.listAlarms(Z),t.listWorkOrders(Z)]);lt()&&($e===ut.device&&(X=Lt.status==="fulfilled"?_a(Lt.value,Z,a.scope):[],ee=Lt.status==="fulfilled"?Z:"",R=Lt.status==="rejected"?B(Lt.reason,"该楼层设备"):null,R?A.devices.add(Z):A.devices.delete(Z)),st===ut.alarm&&(ae=Nt.status==="fulfilled"?Nt.value:[],Ze=Nt.status==="rejected"?B(Nt.reason,"该楼层告警"):null),Qe===ut.order&&(be=xa.status==="fulfilled"?xa.value:[],Me=xa.status==="rejected"?B(xa.reason,"该楼层工单"):null),Ze||i&&R?A.alarms.add(Z):A.alarms.delete(Z),Me||i&&R?A.orders.add(Z):A.orders.delete(Z),O(Z),ta(),await Promise.all(kt))},()=>{lt()&&(Je=!0,ta())})}else{ye=!1;const Z=ze(v);if(Z.length===0)X=[],de=[],xe=[];else{const ce=[],ve=[],Se=[],Be=[];for(let lt=0;lt<Z.length;lt+=4){const ut=await Promise.all(Z.slice(lt,lt+4).map(async et=>{const[$e,st,Qe]=await Promise.allSettled([t.getFloorDevices(et.id),t.listAlarms(et.id),t.listWorkOrders(et.id)]);return{fl:et,dRes:$e,aRes:st,wRes:Qe}}));if(he!==P)return;for(const{fl:et,dRes:$e,aRes:st,wRes:Qe}of ut){const Lt=[n.buildings.find(xa=>xa.id===et.buildingId)?.name??"",et.name].filter(Boolean).join(" ")||et.id,Nt=T(et.id,$e.status==="fulfilled"?$e.value:[],st.status==="fulfilled"?st.value:[],Qe.status==="fulfilled"?Qe.value:[]);i&&$e.status==="rejected"&&(A.alarms.add(et.id),A.orders.add(et.id)),$e.status==="fulfilled"?ce.push(..._a($e.value,et.id,a.scope)):(A.devices.add(et.id),Be.push(`${Lt} 设备：${B($e.reason,"设备")}`)),st.status==="fulfilled"?ve.push(...Nt.alarms):(A.alarms.add(et.id),Be.push(`${Lt} 告警：${B(st.reason,"告警")}`)),Qe.status==="fulfilled"?Se.push(...Nt.orders):(A.orders.add(et.id),Be.push(`${Lt} 工单：${B(Qe.reason,"工单")}`))}}if(he!==P)return;X=ce,de=ve,xe=Se,C=Be}}me=!1,At()}function Ot(oe){return oe?n.zones.find(je=>je.id===oe)?.name??oe:"未分配逻辑区"}function $t(){const oe=u.trim().toLowerCase();return X.filter(je=>D!=="all"&&je.logicalZoneId!==D||k!=="all"&&je.category!==k?!1:oe?je.name.toLowerCase().includes(oe)||je.id.toLowerCase().includes(oe)||Ot(je.logicalZoneId).toLowerCase().includes(oe):!0)}async function ft(oe,je){const ge=Q.get(oe);if(!ge||ge.complete)return;const he=++ge.revision,le=()=>!j&&je===P&&ge.revision===he;try{const $=await t.getControlBatch(oe);if(!le())return;if($.batchId!==oe)throw new Error("回执批次不匹配。");ia($,ge)}catch($){le()&&(Fe=B($,"控制回执"))}le()&&ta()}function ia(oe,je){if(v.level!=="floor"||oe.floorId!==v.floorId)throw new Error("回执范围不一致，请重新核对。");const ge=new Set(oe.receipts.map(he=>he.deviceId));if(ge.size!==oe.receipts.length||oe.receipts.some(he=>!je.ids.has(he.deviceId)||he.command!==je.command||he.targetValue!==je.value))throw new Error("控制回执与下发对象不一致。");je.complete=ge.size===je.ids.size&&oe.receipts.every(he=>["verified_success","rejected","timeout","failed"].includes(he.status)),(!ne||(Q.get(ne.batchId)?.sequence??0)<=je.sequence)&&(ne=oe,je.sequence===J&&(Fe=je.complete?"":"已提交，等待逐设备回执。"));for(const he of oe.receipts)he.status!=="verified_success"||!X.some(le=>le.id===he.deviceId)||(fe.get(he.deviceId)??0)>je.sequence||(fe.set(he.deviceId,je.sequence),he.command==="device.restore_auto"?N.delete(he.deviceId):N.add(he.deviceId))}async function Wt(oe,je,ge){if(j||_||v.level!=="floor"||ee!==v.floorId||!s||!oe.length)return;const he=[...new Set(oe)];if(he.map(Z=>X.find(ce=>ce.floorId===ee&&ce.id===Z)).some(Z=>!Z||!Ma(Z,je))){Fe="所选设备未全部开放此控制项。",ta();return}const $=P,M={sequence:++J,ids:new Set(he),command:je,value:ge,revision:0,complete:!1};_=!0,Fe="正在提交设备控制…",ta();try{const Z=await t.dispatchControlBatch({floorId:ee,idempotencyKey:crypto.randomUUID(),targets:he.map(ce=>({deviceId:ce,command:je,targetValue:ge}))});if(j||$!==P)return;if(!Z.batchId)throw new Error("缺少控制批次号。");ia(Z,M),Q.set(Z.batchId,M),M.complete||ft(Z.batchId,$)}catch(Z){if(j||$!==P)return;Fe=Z instanceof Error?`控制未确认：${Z.message}`:"控制未确认，请核对设备状态。"}finally{!j&&$===P&&(_=!1,ta())}}function ta(){if(Ms(e,ta))return;const oe=document.activeElement,je=oe?.dataset?.role,ge=oe&&"selectionStart"in oe?oe.selectionStart:null,he=oe&&"selectionEnd"in oe?oe.selectionEnd:null,le=e.querySelector(".pacom-list")?.scrollTop??0;At();const $=e.querySelector(".pacom-list");if($&&($.scrollTop=le),je==="search"||je==="space-search"){const M=e.querySelector(`[data-role="${je}"]`);M&&(M.focus(),ge!==null&&he!==null&&M.setSelectionRange(ge,he))}}function ca(){const oe=e.querySelector('[data-role="canvas-viewport"]');oe&&(oe.style.transform=`translate(${De}px, ${ct}px) scale(${te})`);const je=e.querySelector('[data-role="zoom-label"]');je&&(je.textContent=`${Math.round(te*100)}%`)}function Xt(oe,je){return`<div class="pacom-directory-empty"><span>${je?"没有匹配的":"暂无"}${oe}</span>${je?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function da(){const oe=v;if(oe.level==="all-projects"){const he=u.trim().toLowerCase(),le=n.projects.filter($=>!he||$.name.toLowerCase().includes(he));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${le.map($=>{const M=n.buildings.filter(Z=>Z.projectId===$.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Re($.id)}">
                  <div>
                    <div class="pacom-row-title">${Re($.name)}</div>
                    <div class="pacom-row-sub">${Re($.city??"")} ｜ 楼宇数量 ${M}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${le.length?"":Xt("项目",!!he)}
        </div>
      `}if(oe.level==="project"){const he=u.trim().toLowerCase(),le=n.buildings.filter($=>$.projectId===oe.projectId&&(!he||$.name.toLowerCase().includes(he)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${le.map($=>{const M=new Set(re($.id).map(Be=>Be.id)),Z=X.filter(Be=>M.has(Be.floorId)),ce=Z.filter(Be=>Be.connectivity==="online").length,ve=gt($.id),Se=Z.length?Math.round(ce/Z.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Re($.projectId)}:${Re($.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ve?"pacom-dot--warning":ce>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Re($.name)}</div>
                      <div class="pacom-row-sub">地上 ${$.aboveFloors} 层 ｜ ${$.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Se!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Se!==null?`在线 ${Se}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${le.length?"":Xt("楼宇",!!he)}
        </div>
      `}if(oe.level==="building"){const he=u.trim().toLowerCase(),le=re(oe.buildingId).filter(M=>!he||M.name.toLowerCase().includes(he)),$=n.buildings.find(M=>M.id===oe.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Re($?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${le.map(M=>{const Z=d(M.id),ce=de.filter(ve=>ve.floorId===M.id&&ve.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${Z?"":"opacity:0.6;"}" data-nav-scope="floor:${Re(oe.projectId)}:${Re(oe.buildingId)}:${Re(M.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${ce>0?"pacom-dot--warning":M.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Re($?.name??"")} ${Re(M.name)}</div>
                      <div class="pacom-row-sub">${M.plan?"2D 平面控图就绪":"暂未上传平面图"}${ce>0?` ｜ ${ce} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Z&&M.plan?"pacom-badge--online":"pacom-badge--neutral"}">${Z?M.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${le.length?"":Xt("楼层",!!he)}
        </div>
      `}if(S==="devices"){const he=$t(),le=W(),$=X.filter(M=>G.has(M.id)&&Ma(M,"lighting.power")).map(M=>M.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${k==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${k==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${k==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${k==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${k==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${he.length} 台${s&&$.length?` ｜ 已选 ${$.length}`:""}</span>
          </div>
          ${le.length>0&&!R?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${D==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${le.map(M=>`<button type="button" class="pacom-zone-pill ${D===M.id?"is-active":""}" data-filter-zone="${Re(M.id)}">${Re(M.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${R?`<div class="pacom-alert-banner">${Re(R)}</div>`:he.length===0?Xt("设备",!!u.trim()):he.map(M=>{const Z=M.id===ie&&ye,ce=G.has(M.id),ve=Ca(M.connectivity,!!M.hardwareBinding),Se=M.connectivity!=="online"?ve.label:M.category==="lighting"?`${M.telemetry.dimming?.value??"--"}%`:M.category==="hvac"?`${M.telemetry.setpoint?.value??"--"}°C`:M.category==="sensor"?`${M.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${Z?"is-selected":""}">
                          ${s&&Ma(M,"lighting.power")?`<input type="checkbox" name="devCheck-${Re(M.id)}" data-check-device="${Re(M.id)}" ${ce?"checked":""} aria-label="勾选 ${Re(M.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Re(M.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Re(M.name)}</span>
                              <span class="pacom-row-sub">${Re(Ot(M.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Re(cr[M.category])}</span>
                            </span>
                            <span class="pacom-badge ${ve.cls}">
                              <span class="pacom-dot ${ve.dot}"></span>${Re(Se)}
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
      `}const je=u.trim().toLowerCase();if(S==="zones"){const he=W().filter($=>$.name.toLowerCase().includes(je)),le={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${he.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${he.map($=>{const M=X.filter(Be=>Be.logicalZoneId===$.id),Z=M.filter(Be=>Be.connectivity==="online").length,ce=M.filter(Be=>Be.category==="lighting"||Be.category==="hvac").length,ve=D===$.id,Se=le[$.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${ve?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Re(ve?"all":$.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Re($.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${Z}/${M.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Se.temp} ｜ ${Se.occ}</div>
                  ${ce>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Re($.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Re($.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${he.length?"":Xt("功能区",!!je)}
        </div>
      `}const ge=de.filter(he=>(he.title+" "+he.message).toLowerCase().includes(je));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ge.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Ze?`<div class="pacom-alert-banner">${Re(Ze)}</div>`:ge.length===0?Xt("告警",!!je):ge.map(he=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Re(he.title)}</strong>
                      <span class="pacom-badge ${he.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${he.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Re(he.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Re(he.deviceId)}">定位设备</button>
                      ${he.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Re(he.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function ot(oe){const je=v,ge=W().length,he=je.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[S]:je.level==="building"?"搜索楼层…":je.level==="project"?"搜索楼宇…":"搜索项目…",le=je.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",ue("devices",X.length)],["zones","区域",ge],["alarms","告警",ue("alarms",oe)]].map(([$,M,Z])=>`<button type="button" class="pacom-tab" aria-pressed="${S===$}" data-hud-tab="${$}">${M} ${Z}</button>`).join("")}
        </div>`:(je.level==="project"||je.level==="building")&&oe>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${ue("alarms",oe)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Ie("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${he}" value="${Re(u)}" aria-label="${he}" />
          </label>
          ${le}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${da()}</div>
      </aside>
    `}function ht(oe){if(c||v.level!=="building"&&v.level!=="floor")return"";const je=v.buildingId,ge=v.projectId,he=re(je);return!r&&he.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${r?`<button type="button" class="pacom-elev-item ${v.level==="building"?"is-active":""}" data-nav-scope="building:${Re(ge)}:${Re(je)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${he.map(le=>{const $=d(le.id),M=v.level==="floor"&&v.floorId===le.id,Z=de.filter(ve=>ve.floorId===le.id&&ve.status==="active").length,ce=Z>0;return`
              <button type="button" class="pacom-elev-item ${M?"is-active":""} ${$?"":"is-locked"}"
                data-nav-scope="floor:${Re(ge)}:${Re(je)}:${Re(le.id)}"
                title="${Re(le.name)}${$?ce?` ｜ ${Z} 条告警`:"":"（无权限）"}">
                ${ce?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Re(le.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function He(oe,je){const ge=v;if(ge.level==="floor")return R?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Ie("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(te*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Ie("plus",14)}</button>
        </div>
      `;const he=X.length>0?Math.round(oe/X.length*100):null,le=F?ge.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",$=F?"96.2%":"暂无数据",M=F?String(Math.round(96.2*.45+93.6*.35+(he??100)*.2)):he!==null?`${he}%`:"暂无数据",Z=F?"健康":"在线率",ce=ge.level==="building"?Ae(ge.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${he!==null&&he>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${Z} <strong>${M}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${$}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${le}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${je>0||A.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${ue("alarms",je)}</strong></span>
        </button>
        ${ge.level==="building"&&ce?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Re(ge.projectId)}:${Re(ge.buildingId)}:${Re(ce.id)}">进入 ${Re(ce.name)} 平面图 →</button>`:""}
      </div>
    `}function na(oe,je){const ge=v;if(ge.level==="all-projects")return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default; background:radial-gradient(circle at 50% 45%, var(--pacom-surface-primary) 0%, var(--pacom-surface-depth) 100%);">
          <div style="position:relative; width:min(920px, 94%); height:min(520px, 74vh); border-radius:16px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-sm); overflow:hidden;">
            <svg viewBox="0 0 920 520" style="width:100%; height:100%; display:block;" aria-label="多园区空间分布底图">
              <defs>
                <pattern id="pacom-map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-width="0.75" />
                </pattern>
              </defs>
              <rect width="920" height="520" fill="url(#pacom-map-grid)" />
              <path d="M 80 340 Q 260 280 460 300 T 840 210" fill="none" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-width="18" stroke-linecap="round" />
              <path d="M 180 90 L 340 440 M 540 60 L 660 460" fill="none" stroke="color-mix(in oklch, var(--pacom-stroke-light) 70%, transparent)" stroke-width="2" stroke-dasharray="6 6" />
            </svg>
            ${n.projects.map((M,Z)=>{const ce=new Set(n.buildings.filter($e=>$e.projectId===M.id).map($e=>$e.id)),ve=new Set(n.floors.filter($e=>ce.has($e.buildingId)).map($e=>$e.id)),Se=X.filter($e=>ve.has($e.floorId)),Be=Se.filter($e=>$e.connectivity==="online").length,lt=de.filter($e=>ve.has($e.floorId)&&$e.status==="active").length,ut=[...ve].some($e=>A.devices.has($e))?"设备数据不完整":Se.length>0?`在线 ${Math.round(Be/Se.length*100)}%${lt>0?` ｜ 告警 ${lt}`:""}`:"暂无设备",et=U(Z,n.projects.length);return`
                <button type="button" class="pacom-pin ${Z===0?"is-selected":""}" style="left:${et.left}%; top:${et.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Re(M.id)}">
                  <span class="pacom-dot ${lt>0||[...ve].some($e=>A.alarms.has($e)||A.devices.has($e))?"pacom-dot--warning":Be>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Re(M.name)} ｜ ${ut}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ge.level==="project"){const M=n.projects.find(ve=>ve.id===ge.projectId)??n.projects[0],Z=n.buildings.filter(ve=>!M||ve.projectId===M.id),ce=Z.map((ve,Se)=>{const Be=new Set(re(ve.id).map(Qe=>Qe.id)),lt=X.filter(Qe=>Be.has(Qe.floorId)),ut=lt.filter(Qe=>Qe.connectivity==="online").length,et=de.filter(Qe=>Be.has(Qe.floorId)&&Qe.status==="active").length,$e=[...Be].some(Qe=>A.devices.has(Qe))?"设备数据不完整":lt.length>0?`在线 ${Math.round(ut/lt.length*100)}%${et>0?` ｜ 告警 ${et}`:""}`:"暂无设备",st=U(Se,Z.length);return`
            <button type="button" class="pacom-pin ${Se===0?"is-selected":""}" style="left:${st.left}%; top:${st.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Re(ve.projectId)}:${Re(ve.id)}">
              <span class="pacom-dot ${et>0||[...Be].some(Qe=>A.alarms.has(Qe)||A.devices.has(Qe))?"pacom-dot--warning":ut>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Re(ve.name)} ｜ ${$e}</span>
            </button>`}).join("");return M?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Re(M.imageUrl)}" alt="${Re(M.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${ce}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ie("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Re(M?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Z.map(ve=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Re(ve.projectId)}:${Re(ve.id)}">${Re(ve.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ge.level==="building"){const M=n.buildings.find(lt=>lt.id===ge.buildingId),Z=Ae(ge.buildingId),ce=re(ge.buildingId);if(!M?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ie("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Re(M?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${ce.slice(0,6).map(lt=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Re(ge.projectId)}:${Re(ge.buildingId)}:${Re(lt.id)}">${Re(lt.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const ve=Z?X.filter(lt=>lt.floorId===Z.id):[],Se=ve.filter(lt=>lt.connectivity==="online").length,Be=Z&&A.devices.has(Z.id)?"设备数据不完整":ve.length>0?`在线 ${Se}/${ve.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Re(M.imageUrl)}" alt="${Re(M.name)} 整栋实景图" style="max-height:74vh;" />
            ${Z?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Re(ge.projectId)}:${Re(ge.buildingId)}:${Re(Z.id)}">
                    <span class="pacom-dot ${wt(Z.id)||A.devices.has(Z.id)||A.alarms.has(Z.id)?"pacom-dot--warning":Se>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Re(M.name)} ${Re(Z.name)} ｜ ${Be}</span>
                  </button>`:""}
          </div>
        </div>
      `}const he=n.floors.find(M=>M.id===ge.floorId),le=n.buildings.find(M=>M.id===ge.buildingId),$=W();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${R?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Re(R)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:he?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${De}px, ${ct}px) scale(${te});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Re(he.plan.imageUrl)}" alt="${Re(le?.name??"楼宇")} ${Re(he.name)} 平面图" />
                  ${tl(he,$,{selectedId:D,action:"filter-zone",detail:M=>{if(qe==="devices")return"";const Z=X.filter(ve=>ve.floorId===he.id&&ve.logicalZoneId===M.id).map(ve=>ve.telemetry[qe]).filter(ve=>ve&&!ve.stale);if(qe==="temp"){const ve=Z.flatMap(Se=>typeof Se.value=="number"&&Se.unit==="°C"?[Se.value]:[]);return ve.length?`${(ve.reduce((Se,Be)=>Se+Be,0)/ve.length).toFixed(1)} °C`:"暂无温度数据"}const ce=Z.flatMap(ve=>typeof ve.value=="boolean"?[ve.value]:[]);return ce.length?ce.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${X.filter(M=>M.planPoint).map(M=>{const Z=de.some(lt=>lt.deviceId===M.id&&lt.status==="active"),ce=S==="alarms",ve=D!=="all"&&M.logicalZoneId!==D||ce&&!Z,Se=ce&&Z?"background:var(--pacom-status-critical);":"",Be=M.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${M.id===ie&&ye?"is-selected":""} ${M.connectivity==="offline"?"pacom-pin--offline":""} ${ve?"pacom-pin--dimmed":""}"
                          style="left:${(M.planPoint.x*100).toFixed(2)}%; top:${Be.toFixed(2)}%; ${Se}"
                          data-pin-device="${Re(M.id)}" title="${Re(M.name)}">
                          <span class="pacom-dot ${Z?"pacom-dot--critical":Ca(M.connectivity,!!M.hardwareBinding).dot}"></span>
                          <span>${Re(rr(M))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Ie("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Re(le?.name??"")} ${Re(he?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(he?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Pa(){if(v.level!=="floor"||!ye)return"";const oe=X.find($e=>$e.id===ie);if(!oe)return"";const je=oe.category==="lighting",ge=oe.category==="hvac",he=Cs(oe,"dimming"),le=typeof he=="number"?he:50,$=Cs(oe,"setpoint"),M=typeof $=="number"?$:24,Z=N.has(oe.id),ce=de.filter($e=>$e.deviceId===oe.id&&$e.status==="active"),ve=xe.filter($e=>$e.deviceId===oe.id&&$e.status!=="closed"),Se=oe.hardwareBinding?.gatewayId,Be=Se?X.find($e=>$e.id===Se)?.name??`已绑定网关（${Se}，详情不可见）`:"未绑定上游网关",lt=Ve,ut=Ca(oe.connectivity,!!oe.hardwareBinding),et=F?je?[{label:"当前开关",value:le>0?"开启":"关闭"},{label:"当前亮度",value:`${le}%`},{label:"实时功率",value:le>0?`${Math.round(le*1.4)} W`:"0 W"},{label:"运行模式",value:Z?"人工覆盖":"自动策略"}]:ge?[{label:"室内温度",value:`${oe.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${M.toFixed(1)}°C`},{label:"运行工况",value:oe.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:Z?"人工覆盖":"自动策略"}]:oe.category==="sensor"?[{label:"实时温度",value:`${oe.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${oe.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${oe.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:oe.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:oe.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:oe.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:oe.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:oe.connectivity==="online"?"18 ms":"--"}]:Object.values(oe.telemetry).map($e=>({label:$e.label||$e.key,value:Cs(oe,$e.key)===null?"暂无数据":`${$e.value}${$e.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Re(oe.name)}</h2>
            <div class="pacom-row-sub">${Re(Ot(oe.logicalZoneId))} ｜ ${Re(cr[oe.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${ut.cls}">
              ${ut.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Ie("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ce==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ce==="trend"}" data-drawer-tab="trend">趋势与告警${ce.length>0?` (${ce.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ce==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Ce==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${et.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${et.map($e=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Re($e.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Re($e.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ge&&F?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${oe.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Re(oe.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${oe.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${oe.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${oe.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${oe.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${M.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${je||ge?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${Z&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Re(oe.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${oe.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${je?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Ma(oe,"lighting.power")&&!_?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Ma(oe,"lighting.power")&&!_?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${he===null&&!F?"待选择":`${le}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${le}" data-ctrl-slider="lighting.dimming" ${s&&Ma(oe,"lighting.dimming")&&!_?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Ma(oe,"hvac.power")&&!_?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Ma(oe,"hvac.power")&&!_?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${M-.5}" ${s&&Ma(oe,"hvac.setpoint")&&typeof $=="number"&&!_?"":"disabled"}>-0.5°C</button>
                        <strong>${M.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${M+.5}" ${s&&Ma(oe,"hvac.setpoint")&&typeof $=="number"&&!_?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${ne?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Re(ne.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${ne.receipts.map($e=>{const st=tu[$e.status]??{text:$e.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Re($e.deviceId)}</strong> ｜ ${Re($e.command)} → ${Re($e.targetValue)}</div>
                              ${$e.errorMessage?`<div style="color:var(--pacom-status-critical);">${Re($e.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${st.badge}">${st.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Ce==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${je?"亮度 %":ge?"温度 °C":oe.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Re(oe.id)}">查看完整时序 →</button>
                </div>
                ${F?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${oe.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${je?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ge?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${ce.length===0&&ve.length===0?`<div class="pacom-row-sub">${Ze||Me?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${ce.map($e=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Re($e.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Re($e.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${ve.map($e=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Re($e.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Re($e.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Re(Be)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Re(rr(oe))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Re(Ot(oe.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Pe?`<div class="pacom-info-banner">${Re(Pe)}</div>`:""}
                ${lt.length===0?`<div class="pacom-row-sub">${Xe?Re(Xe):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:lt.map($e=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Re($e.name)}">${Re($e.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Re($e.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Ie("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Re(oe.id)}</code> ｜ v${oe.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${oe.planPoint?`x=${oe.planPoint.x.toFixed(2)}, y=${oe.planPoint.y.toFixed(2)} (图 v${oe.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${oe.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${oe.hardwareBinding?`${oe.hardwareBinding.protocol.toUpperCase()} ｜ ${oe.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Wa(oe,je){const ge=Te==="week",he=X.flatMap($=>{const M=$.telemetry.temp;return $.connectivity==="online"&&M&&!M.stale&&(!M.unit||["°C","℃","C"].includes(M.unit))&&typeof M.value=="number"&&Number.isFinite(M.value)?[M.value]:[]}),le=he.length?`${Number((he.reduce(($,M)=>$+M,0)/he.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ge,periodTitle:ge?"本周运行汇总简报":"今日值班晨报",filename:ge?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:F?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ge?"本周累计节能":"昨日能耗偏差",energyValue:F?ge?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:le,onlineDisplay:ue("devices",`${oe}/${X.length}`),alarmDisplay:ue("alarms",je),offlineCount:ue("devices",X.filter($=>$.connectivity==="offline").length),overrideCount:X.filter($=>N.has($.id)).length,openWorkOrderCount:ue("orders",xe.filter($=>$.status!=="closed").length)}}function Sa(oe,je){if(!Le)return"";const ge=Wa(oe,je),he=de.filter(le=>le.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Re(Ye(v))} ${ge.periodTitle}</strong>
            <div class="pacom-row-sub">${Re(ge.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!ge.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${ge.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Ie("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ge.energyLabel}</span><strong style="color:${F?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Re(ge.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Re(ge.tempDisplay)} ｜ ${ge.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ge.alarmDisplay} 告警 ｜ ${ge.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ge.overrideCount} 覆盖 ｜ ${ge.openWorkOrderCount} 工单</strong></div>
        </div>
        ${he.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${he.map(le=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Re(le.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Re(le.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function At(){if(Ms(e,At)||y&&w.deferWhileComposing(At))return;if(f.disconnect(),me){Na(e,"home",{scrollContext:[v],body:`<div class="pacom-workspace-tools">${w.render({placement:"content",tree:n,session:a,scope:v,isOpen:y})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),Dt();return}if(n.projects.length===0){const $=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Na(e,"home",{scrollContext:[v],body:yn($,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const oe=de.filter($=>$.status==="active").length,je=X.filter($=>$.connectivity==="online").length,ge=Wa(je,oe),he=[];Ze&&he.push(Ze),Me&&he.push(Me),C.length>0&&he.push(...C);const le=ge.tempDisplay!=="暂无数据"?`${ge.onlineDisplay} 在线 ｜ ${ge.tempDisplay} ｜ 简报`:`${ge.onlineDisplay} 在线 ｜ 简报`;Na(e,"home",{scrollContext:[v],body:`
          <div class="pacom-workspace-tools">
            ${w.render({placement:"content",tree:n,session:a,scope:v,alarmFloorIds:Array.from(new Set(de.filter($=>$.status==="active").map($=>$.floorId))),isOpen:y})}
            <div class="pacom-workspace-actions">
              ${R?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Le}" title="点击查看运行简报">
                      <span class="pacom-dot ${he.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Re(le)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${au}</span>
                    </button>`}
            </div>
            ${Sa(je,oe)}
          </div>

        ${Je?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${Fe?`<p class="pacom-info-banner" role="status">${Re(Fe)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${pe==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${pe==="canvas"}">${v.level==="floor"?"楼层图":v.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${pe}">
          ${ot(oe)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${he.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Re(he.slice(0,3).join("；"))}${he.length>3?` 等 ${he.length} 项`:""}
                </div>`:""}
          ${na()}
          ${ht()}
          ${He(je,oe)}
          ${Pa()}
          </section>
        </div>
    `}),Ta()}function Dt(){w.bind(e,{onToggle:()=>{y=!y,y&&(Le=!1),At(),y&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{y=!1},onPick:oe=>{Ke(oe,"picker")}})}function Jt(){ye=!1,Ee&&(pe=Ee.pane),At();const oe=e.querySelector(".pacom-list");oe&&Ee&&(oe.scrollTop=Ee.scrollTop);const je=Ee?.attribute??"data-pin-device",ge=Ee?.value??ie,he=[...e.querySelectorAll("["+je+"]")].find($=>$.getAttribute(je)===ge),le=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(he?.getClientRects().length?he:le)?.focus({preventScroll:!0}),Ee=void 0}function Ta(){Dt(),e.querySelectorAll("[data-nav-scope]").forEach(le=>{le.addEventListener("click",$=>{if($.stopPropagation(),le.dataset.navScope){const M=Gi(le.dataset.navScope);M.level==="floor"&&(pe="canvas"),Ke(M)}})}),f.bind(e),e.querySelectorAll("[data-home-pane]").forEach(le=>{le.addEventListener("click",()=>{pe=le.dataset.homePane==="canvas"?"canvas":"list",At(),e.querySelector(`[data-home-pane="${pe}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(le=>{le.addEventListener("click",()=>{S=le.dataset.hudTab,u="",At(),e.querySelector(`[data-hud-tab="${S}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{u="",At(),e.querySelector('[data-role="search"]')?.focus()});const oe=e.querySelector('[data-role="search"]');an(oe,le=>{u=le.currentTarget.value,ta()}),e.querySelector('[data-role="category"]')?.addEventListener("change",le=>{k=le.currentTarget.value,At()}),e.querySelectorAll("[data-filter-zone]").forEach(le=>{le.addEventListener("click",$=>{$.stopPropagation(),D=le.dataset.filterZone??"all",At()})});for(const le of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+le+"]").forEach($=>{$.addEventListener("click",M=>{const Z=$.getAttribute(le);!Z||!X.some(ce=>ce.id===Z)||(M.stopPropagation(),Ee={attribute:le,value:Z,pane:le==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},ie=Z,ye=!0,pe="canvas",y=!1,Le=!1,At(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(le=>{le.addEventListener("change",()=>{const $=le.dataset.checkDevice;$&&(le.checked&&X.some(M=>M.id===$&&Ma(M,"lighting.power"))?G.add($):G.delete($),At(),[...e.querySelectorAll("[data-check-device]")].find(M=>M.dataset.checkDevice===$)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Jt),e.querySelectorAll("[data-drawer-tab]").forEach(le=>{le.addEventListener("click",()=>{Ce=le.dataset.drawerTab??"control",Pe="",At()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(le=>{le.addEventListener("click",async()=>{const $=le.dataset.drawerDocId??"",M=Ve.find(Se=>Se.id===$);if(!M)return;const Z=P,ce=ie,ve=()=>!j&&Z===P&&ye&&Ce==="profile"&&ie===ce;try{const Se=await dc(t,M);if(!ve())return;pc(M.name,Se.blob),Pe="已下载「"+M.name+"」。"}catch(Se){if(!ve())return;Pe="附件读取失败。"+(Se instanceof Error?Se.message:String(Se))}At()})}),e.querySelectorAll("[data-briefing-period]").forEach(le=>{le.addEventListener("click",()=>{Te=le.dataset.briefingPeriod??"today",At()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(le=>{le.addEventListener("click",()=>{const $=le.dataset.goAlarmId??"",M=de.find(Z=>Z.id===$)?.floorId;window.location.hash=$&&M?"#alarms?"+new URLSearchParams({alarm:$,floor:M}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(le=>{le.addEventListener("click",()=>{const $=le.dataset.goWoId??"",M=xe.find(Z=>Z.id===$)?.floorId;window.location.hash=$&&M?"#alarms?"+new URLSearchParams({wo:$,floor:M}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",le=>{const $=le.currentTarget.dataset.releaseOverride;$&&Wt([$],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(le=>{le.addEventListener("click",$=>{$.stopPropagation();const M=le.dataset.zonePower,Z=le.dataset.zoneVal==="true";if(!M)return;const ce=X.filter(Se=>Se.logicalZoneId===M&&Se.category==="lighting").map(Se=>Se.id),ve=X.filter(Se=>Se.logicalZoneId===M&&Se.category==="hvac").map(Se=>Se.id);ce.length?Wt(ce,"lighting.power",Z):ve.length&&Wt(ve,"hvac.power",Z)})}),e.querySelectorAll("[data-go-alarms]").forEach(le=>{le.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(le=>{le.addEventListener("click",()=>{const $=le.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent($)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(le=>{le.addEventListener("click",()=>{const $=le.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent($)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(le=>{le.addEventListener("click",$=>{$.stopPropagation(),Le=!Le,Le&&(y=!1),At()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const le=X.filter(Be=>Be.connectivity==="online").length,$=de.filter(Be=>Be.status==="active").length,M=Wa(le,$),Z=[`PACOM Station ${M.periodTitle}（${Ye(v)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,M.weatherLine,`${M.energyLabel}：${M.energyValue}`,`当前有效测点均温：${M.tempDisplay}`,`设备在线：${M.onlineDisplay}（离线 ${M.offlineCount} 台）`,`待处理告警：${M.alarmDisplay}`,`本次确认人工覆盖：${M.overrideCount} 台 ｜ 未结工单：${M.openWorkOrderCount} 项`].join(`
`),ce=new Blob([Z],{type:"text/plain;charset=utf-8;"}),ve=URL.createObjectURL(ce),Se=document.createElement("a");Se.href=ve,Se.download=M.filename,Se.click(),URL.revokeObjectURL(ve)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(le=>{le.addEventListener("click",()=>{if(!ie||!le.dataset.ctrlCmd)return;const $=le.dataset.ctrlVal??"",M=$==="true"?!0:$==="false"?!1:Number($);Wt([ie],le.dataset.ctrlCmd,M)})});const je=e.querySelector("[data-ctrl-slider]");td(je),je?.addEventListener("change",le=>{const $=le.currentTarget;!ie||!$.dataset.ctrlSlider||Wt([ie],$.dataset.ctrlSlider,Number($.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(le=>{le.addEventListener("click",()=>{const $=Array.from(G),M=le.dataset.batchVal??"",Z=M==="true"?!0:M==="false"?!1:M;Wt($,le.dataset.batchCmd,Z)})}),e.querySelectorAll("[data-ack-alarm]").forEach(le=>{le.addEventListener("click",async()=>{if(!le.dataset.ackAlarm||v.level!=="floor"||!l||!de.some(ce=>ce.id===le.dataset.ackAlarm)||le.disabled)return;le.disabled=!0;const $=v.floorId,M=P;let Z=!1;try{await t.acknowledgeAlarm(le.dataset.ackAlarm,"首页快速确认"),Z=!0;const ce=await t.listAlarms($);if(j||M!==P||v.level!=="floor"||v.floorId!==$)return;ae=ce,O($),Fe="",A.alarms.delete($),Ze=null,At()}catch(ce){if(j||M!==P)return;Z&&(Ze=B(ce,"告警列表"),A.alarms.add($)),Fe=Z?"已确认，告警列表刷新失败。":B(ce,"告警确认"),At()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(le=>{le.addEventListener("click",()=>{const $=le.dataset.canvasLayer;$&&(qe=$,At())})}),e.querySelectorAll("[data-zoom]").forEach(le=>{le.addEventListener("click",()=>{const $=le.dataset.zoom;$==="in"?te=Math.min(2.6,Number((te+.2).toFixed(2))):$==="out"?te=Math.max(.6,Number((te-.2).toFixed(2))):(te=1,De=0,ct=0),ca()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",le=>{le.preventDefault();const $=v;if($.level!=="building"&&$.level!=="floor")return;const M=re($.buildingId),Z=[...r?[{level:"building",projectId:$.projectId,buildingId:$.buildingId}]:[],...M.map(Se=>({level:"floor",projectId:$.projectId,buildingId:$.buildingId,floorId:Se.id}))],ce=Z.findIndex(Se=>Se.level==="building"?$.level==="building":Se.level==="floor"&&$.level==="floor"&&Se.floorId===$.floorId);if(ce<0)return;const ve=Math.max(0,Math.min(Z.length-1,ce+(le.deltaY>0?1:-1)));ve!==ce&&Z[ve]&&Ke(Z[ve])},{passive:!1});const he=e.querySelector('[data-role="canvas-stage"]');if(he&&!R){let le=!1,$=!1,M=0,Z=0,ce=0,ve=0;he.addEventListener("pointerdown",Be=>{Be.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(le=!0,$=!1,M=Be.clientX,Z=Be.clientY,ce=De,ve=ct,he.classList.add("is-panning"),he.setPointerCapture?.(Be.pointerId))}),he.addEventListener("pointermove",Be=>{if(!le)return;const lt=Be.clientX-M,ut=Be.clientY-Z;(Math.abs(lt)>3||Math.abs(ut)>3)&&($=!0),De=ce+lt,ct=ve+ut,ca()});const Se=()=>{le&&(le=!1,he.classList.remove("is-panning"),!$&&(y||Le)&&(y=!1,Le=!1,At()))};he.addEventListener("pointerup",Se),he.addEventListener("pointercancel",Se),he.addEventListener("wheel",Be=>{Be.preventDefault();const lt=Be.deltaY<0?.12:-.12;te=Math.max(.6,Math.min(2.6,Number((te+lt).toFixed(2)))),ca()},{passive:!1}),he.addEventListener("dblclick",Be=>{Be.target?.closest("button")||(te=1,De=0,ct=0,ca())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",le=>{le.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(y||Le)&&(y=!1,Le=!1,At())})}const Va=oe=>{if(oe.key==="Escape")if(y||Le){const je=y?"button.pacom-path-trigger":"[data-toggle-briefing]";y=!1,Le=!1,At(),e.querySelector(je)?.focus({preventScroll:!0})}else ye&&Jt()};return e.addEventListener("keydown",Va),await Ke(v,"initial"),()=>{j=!0,f.disconnect(),P+=1,nt&&(nt(),nt=null),e.removeEventListener("keydown",Va)}}const ou=new Set(["lighting","hvac","alarm_rules"]),pr={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},$s=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function su(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function iu(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function ur(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function hc(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function ws(e){const a=hc(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function lu(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function mr(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":lu(e)}function ru(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function cu(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function du(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function fr(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Ss={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function pu(e,t,a){let n=sn();const s=$o();let l=!1;const i=await t.getSpatialTree(),d=Oa(i,a.scope);let m=fr(d,n),h=m.projectId,r=m.scopeFloorIds,c=m.defaultCreateFloorId,v=m.scopeLabel,S=[],f=Ss,w=[];const y=new Map,u=new Set,k=new Map;function D(){u.clear(),k.forEach(Q=>Q()),k.clear()}let E=0,Y=!1,b=!1,se="",H="manual",x="balanced",ie="all",ye=null,Ee="",pe=!1,Ce="",Pe="",Le=!1,Te=!1,qe="all",F=null,N="",G="";const X=t.mode==="demo",de=new Set,xe=new Map;let Ve=0,ne="",R=X?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Ze=X?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],Me=X?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let C=[];function P(){return c?y.get(c)??[]:[]}function ee(){return X?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${f.calendar.workdayStart} – ${f.calendar.workdayEnd}（节假日跳过）`,scope:`${v} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${v} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${f.calendar.nightGuardStart} – 次日 ${f.calendar.nightGuardEnd}`,scope:`${v} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let me=[];async function Fe(){const Q=++E,fe=[...r],ae=h;b=!0,D();let be=!1;const[O,A,ue]=await Promise.all([Promise.allSettled(fe.map(Je=>t.listScenes(Je))),ae?t.getRuntimeSettings(ae).catch(()=>(be=!0,Ss)):Promise.resolve(Ss),Promise.allSettled(fe.map(Je=>t.getFloorDevices(Je)))]);if(Y||Q!==E)return;de.clear();const T=[];ae&&(A.projectId!==ae||A.rules.some(Je=>Je.projectId!==ae))&&(be=!0),Ve=O.filter(Je=>Je.status==="rejected").length,be&&T.push("项目策略读取失败");const te=new Map;O.forEach((Je,nt)=>{const j=fe[nt];Je.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&ue[nt]?.status==="rejected"&&Ve++,Je.status==="rejected"&&T.push(`${d.floors.find(W=>W.id===j)?.name??j} 场景读取失败`);const B=ue[nt],U=new Set(_a(B?.status==="fulfilled"?B.value:[],j,a.scope).map(W=>W.id));if(Je.status==="fulfilled")for(const W of Je.value)W.floorId!==j||a.scope.allowedZoneIds?.length&&!W.actions.every(re=>U.has(re.deviceId))||te.has(W.id)||te.set(W.id,W)}),S=Array.from(te.values()),f=be?Ss:A,se=be?"":ae,y.clear();const De=[];fe.forEach((Je,nt)=>{const j=ue[nt];j?.status!=="fulfilled"&&(de.add(Je),T.push(`${d.floors.find(U=>U.id===Je)?.name??Je} 设备读取失败`));const B=j?.status==="fulfilled"?_a(j.value,Je,a.scope):[];y.set(Je,B),De.push(...B)}),w=De,ne=T.join("；"),(!c||!fe.includes(c))&&(c=m.defaultCreateFloorId);const ct=P();C=[ws(ct[0])],me=ee(),b=!1;for(const[Je,nt]of xe)fe.includes(nt.scene.floorId)?Xe(Je,nt.scene.floorId,Q):xe.delete(Je)}function Xe(Q,fe,ae){const be=async O=>{const A=xe.get(O);if(Y||ae!==E||!A||A.scene.floorId!==fe)return;const ue=++A.revision,T=()=>!Y&&ae===E&&xe.get(O)===A&&A.revision===ue;try{const te=await t.getControlBatch(O);if(!T())return;if(te.batchId!==O)throw new Error("返回的回执批次不一致。");const De=mr(te,A.scene),ct=Ze.find(Je=>Je.batchId===O);ct&&(ct.status=De),ye?.batchId===O&&(ye=te),De!=="pending"&&(xe.delete(O),[...xe.values()].some(Je=>Je.scene.floorId===fe)||(k.get(fe)?.(),k.delete(fe),u.delete(fe)))}catch(te){if(!T())return;G=te instanceof Error?te.message:"回执读取失败。"}_()};if(!k.has(fe)){const O=t.subscribeFloorEvents(fe,A=>{A.type==="control.receipt.updated"&&be(A.batchId)},()=>{u.delete(fe);for(const[A,ue]of xe)ue.scene.floorId===fe&&be(A)},()=>{!Y&&ae===E&&(u.add(fe),_())});k.set(fe,O)}be(Q)}await Fe();function _(){if(Ms(e,_)||l&&s.deferWhileComposing(_))return;const Q=Ee.trim().toLowerCase(),fe=Q?S.filter(j=>`${j.name} ${j.description}`.toLowerCase().includes(Q)):S,ae=f.rules.filter(j=>ou.has(j.category)),be=ie==="all"?ae:ie==="cbm"?[]:ae.filter(j=>j.category===ie),O=ie==="all"||ie==="cbm",A=qe==="issues"?Ze.filter(j=>j.status!=="verified"):Ze,ue=$s.find(j=>j.id===x)??$s[1],T=a.scope.canControlDevices,te=a.scope.canEditScenes,De=a.scope.canEditSettings,ct=a.scope.activeOverrides.find(j=>j.module==="settings"&&j.status==="active");Na(e,"scenes",{scrollContext:[H,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:d,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${H==="rules"?De?ct?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${X?`<button type="button" class="pacom-badge ${R.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${R.length>0?`人工覆盖中：${R.length} 台 ${Ie("chevron-down",12)}`:`全部自动托管 ${Ie("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Te?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Ze.length}）</button>
              ${H==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${te?"":"disabled"}>${pe?"收起表单":"+ 新建场景"}</button>`:H==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Le?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${R.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Ie("x",16)}</button>
              </div>
              ${R.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':R.map(j=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(j.name)}</div>
                            <div class="pacom-row-sub">${o(j.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(j.id)}" ${T?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${R.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${T?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${H==="manual"}" data-scene-tab="manual">快捷场景${Ve===0?`（${S.length}）`:Ve<r.length?`（已读 ${S.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${H==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${H==="rules"}" data-scene-tab="rules">条件联动（${ae.length+Me.length}）</button>
          </nav>

        ${Te?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Ie("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${qe==="all"}" data-log-filter="all">全部（${Ze.length}）</button>
                  <button class="pacom-tab" aria-pressed="${qe==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${A.length} 条</span>
              </div>
              ${!X&&!A.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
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
          ${N?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(N)}</span></div>`:""}
          ${u.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${ne?`<div class="pacom-alert-banner" role="status">${o(ne)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${G?`<div class="pacom-alert-banner">${o(G)}</div>`:""}

          ${H==="manual"?`
              ${ye?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o(ye.batchId)}</span>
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
                            ${ye.receipts.map(j=>`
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

              ${pe?(()=>{const j=P();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${r.length>1||n.level==="all-projects"&&r.length>0?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${b?"disabled":""}>
                                <option value="" disabled ${c?"":"selected"}>选择目标楼层</option>
                                ${r.map(B=>`<option value="${o(B)}" ${B===c?"selected":""}>${o(cu(d,B))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o(Ce)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(Pe)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${C.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${b||j.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${j.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':C.map((B,U)=>{const W=j.find(Ae=>Ae.id===B.deviceId)??j[0],re=hc(W);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${U}" data-draft-dev="${U}" aria-label="目标设备" ${b?"disabled":""}>
                                ${j.map(Ae=>`<option value="${o(Ae.id)}" ${Ae.id===B.deviceId?"selected":""}>${o(Ae.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${U}" data-draft-cmd="${U}" aria-label="执行指令" ${b?"disabled":""}>
                                ${re.map(Ae=>`<option value="${Ae.value}" ${B.command===Ae.value?"selected":""}>${o(Ae.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${U}" data-draft-val="${U}" value="${o(B.targetValue)}" placeholder="目标值" aria-label="目标值" ${b?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${U}" ${C.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!te||b||!c||j.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(Ee)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Ve?"已读取的场景":`共 ${fe.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${fe.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Ve?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:fe.map(j=>{const B=su(j),U=j.actions.slice(0,3).map(W=>{const re=w.find(ze=>ze.id===W.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??W.deviceId,Ae=W.command==="lighting.dimming"?`亮度 ${W.targetValue}%`:W.command==="hvac.setpoint"?`设温 ${W.targetValue}°C`:W.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(re)} → ${o(Ae)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(j.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${B.map(W=>`<span class="pacom-badge pacom-badge--accent">${o(W)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${j.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(j.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${U}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(j.lastExecutedAt?j.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(j.id)}" ${T?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:H==="schedule_oss"?X?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ue.title}</div>
                    <span class="pacom-kpi-delta">${ue.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ue.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ue.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${R.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${$s.map(j=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${x===j.id}" data-oss-mode="${j.id}" ${T?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${j.title}</strong>
                          <span class="pacom-badge ${x===j.id?"pacom-badge--online":"pacom-badge--neutral"}">${x===j.id?"当前生效":j.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${j.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${j.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${o(v)} 自动排程时间表</h2>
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
                          ${me.map(j=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(j.name)}</span>
                                    ${j.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(j.windowLabel)}</div>
                                </td>
                                <td>${iu(j.startHour,j.endHour,j.enabled)}</td>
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
                                      ${T?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(j=>{const B=j==="all"?"全部":pr[j]??j,U=j==="all"?ae.length+Me.length:j==="cbm"?Me.length:ae.filter(W=>W.category===j).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${ie===j}" data-rule-cat="${j}">
                              <span>${B}</span><span class="pacom-count-num">${U}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${be.map(j=>{const B=F===j.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(pr[j.category]??j.category)}</span>
                                  <span>${o(j.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${j.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o(j.summary)} ｜ 范围：${o(j.scopeLabel)} ｜ 回执：${o(j.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o(j.id)}">${B?"收起逻辑":"查看逻辑"}</button>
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
                                  ${De?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${B?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${X?`<div><strong>IF 触发条件：</strong>${j.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":j.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o(j.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o(j.scopeLabel)} ｜ 当前版本：v${j.version} ｜ 最近同步：${o(j.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${O?Me.map(j=>{const B=Math.min(100,Math.round(j.runtimeHours/j.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o(j.name)}</span>
                                      <span class="pacom-badge ${B>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${j.runtimeHours} / ${j.thresholdHours} h（${B}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${B}%; background:${B>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o(j.equipment)} ｜ 上次重置：${o(j.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${j.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${j.enabled}" data-toggle-cbm="${o(j.id)}" aria-label="切换 ${o(j.name)}" ${De?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,_(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:j=>{n=j,m=fr(d,j),h=m.projectId,r=m.scopeFloorIds,c=m.defaultCreateFloorId,v=m.scopeLabel,ye=null,X||(Ze.length=0),xe.clear(),ne="",N="",G="",b=!0,_(),Fe().then(()=>_())}}),e.querySelectorAll("[data-scene-tab]").forEach(j=>{j.addEventListener("click",()=>{H=j.dataset.sceneTab??"manual",N="",_()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(j=>{j.addEventListener("click",()=>{Le=!Le,_()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{T&&(R=[],N="已释放全部人工覆盖设备，自动节能策略已恢复托管。",_())}),e.querySelectorAll("[data-release-one]").forEach(j=>{j.addEventListener("click",()=>{if(!T)return;const B=j.dataset.releaseOne;R=R.filter(U=>U.id!==B),N="已恢复该设备的自动策略托管。",_()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(j=>{j.addEventListener("click",()=>{Te=!Te,_()})}),e.querySelectorAll("[data-log-filter]").forEach(j=>{j.addEventListener("click",()=>{qe=j.dataset.logFilter??"all",_()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{ye=null,_()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(j=>{j.addEventListener("click",()=>{if(!T)return;const B=j.dataset.ossMode;if(!B)return;x=B;const U=$s.find(W=>W.id===B);N=`已切换至「${U?.title??B}」模式（明日预测启动 ${U?.predictedStart??""}）。`,_()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(j=>{j.addEventListener("click",()=>{if(!T)return;const B=j.dataset.toggleSchedule,U=me.find(W=>W.id===B);U&&(U.enabled=!U.enabled,N=`排程「${U.name}」已${U.enabled?"恢复启用":"临时暂停"}。`,_())})}),e.querySelectorAll("[data-rule-cat]").forEach(j=>{j.addEventListener("click",()=>{ie=j.dataset.ruleCat??"all",_()})}),e.querySelectorAll("[data-expand-rule]").forEach(j=>{j.addEventListener("click",()=>{const B=j.dataset.expandRule??null;F=F===B?null:B,_()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(j=>{j.addEventListener("click",()=>{if(!De)return;const B=Me.find(U=>U.id===j.dataset.toggleCbm);B&&(B.enabled=!B.enabled,N=`工时维保规则「${B.name}」已${B.enabled?"启用":"停用"}。`,_())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(j=>{j.addEventListener("click",async()=>{const B=h,U=E,W=j.dataset.toggleStrategyRule,re=f.rules.find(Ae=>Ae.id===W&&Ae.projectId===B);if(!(!De||!re||b||se!==B||n.level==="all-projects")){G="";try{if(await t.toggleRuntimeRule(re.id,j.dataset.ruleNext==="true",re.version),Y||U!==E)return;const Ae=await t.getRuntimeSettings(B);if(Y||U!==E)return;if(Ae.projectId!==B||Ae.rules.some(ze=>ze.projectId!==B))throw new Error("返回的规则范围与当前项目不一致。");f=Ae,N="条件联动规则已更新。"}catch(Ae){if(Y||U!==E)return;G=Ae instanceof Error?Ae.message:String(Ae)}_()}})}),e.querySelectorAll("[data-toggle-create]").forEach(j=>{j.addEventListener("click",()=>{!te&&!pe||(pe=!pe,_())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",j=>{const B=j.currentTarget.value;if(r.includes(B)){c=B;const U=P();C=[ws(U[0])],G="",_()}});const Je=e.querySelector('[data-role="new-scene-form"]');Je?.querySelector('input[name="name"]')?.addEventListener("input",j=>{Ce=j.currentTarget.value}),Je?.querySelector('input[name="description"]')?.addEventListener("input",j=>{Pe=j.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!te||b)return;const j=P();C.push(ws(j[0])),_()}),e.querySelectorAll("[data-del-draft-action]").forEach(j=>{j.addEventListener("click",()=>{if(!te)return;const B=Number(j.dataset.delDraftAction);C.length>1&&(C.splice(B,1),_())})}),e.querySelectorAll("[data-draft-dev]").forEach(j=>{j.addEventListener("change",()=>{if(!te)return;const B=C[Number(j.dataset.draftDev)];if(!B)return;B.deviceId=j.value;const U=P().find(W=>W.id===j.value);if(U&&!ur(U,B.command).ok){const W=ws(U);B.command=W.command,B.targetValue=W.targetValue}_()})}),e.querySelectorAll("[data-draft-cmd]").forEach(j=>{j.addEventListener("change",()=>{if(!te)return;const B=C[Number(j.dataset.draftCmd)];B&&(B.command=j.value)})}),e.querySelectorAll("[data-draft-val]").forEach(j=>{j.addEventListener("change",()=>{if(!te)return;const B=C[Number(j.dataset.draftVal)];B&&(B.targetValue=j.value)})});const nt=e.querySelector("[data-scene-search]");an(nt,j=>{const B=j.currentTarget,U=B.selectionStart??B.value.length;Ee=B.value,_();const W=e.querySelector("[data-scene-search]");W&&(W.focus(),W.setSelectionRange(U,U))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Fe().then(_)),e.querySelectorAll("[data-exec-scene]").forEach(j=>{j.addEventListener("click",async()=>{if(!T)return;G="";const B=S.find(W=>W.id===j.dataset.execScene),U=E;try{if(!B||b||de.has(B.floorId)||j.disabled)return;j.disabled=!0;const W=await t.executeScene(B.id);if(Y||U!==E)return;const re=mr(W,B);re==="pending"&&(xe.set(W.batchId,{scene:B,revision:0}),Xe(W.batchId,B.floorId,U)),ye=W,B.lastExecutedAt=W.createdAt,Ze.unshift({id:`cmd-${Date.now()}`,batchId:ye.batchId,at:"刚刚",source:"快捷场景",device:B?.name??"快捷场景",action:`${ye.receipts.length} 台设备联动下发`,status:re}),_()}catch(W){if(Y||U!==E)return;G=W instanceof Error?W.message:String(W),_()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async j=>{if(j.preventDefault(),!te||b)return;const B=new FormData(j.currentTarget);Ce=String(B.get("name")??Ce),Pe=String(B.get("description")??Pe),G="";const U=c,W=U?du(d,U):"";if(!W||!U||!r.includes(U)){G="当前无可用的已授权项目或楼层，无法创建场景。",_();return}const re=P(),Ae=[];for(let ze=0;ze<C.length;ze++){const Ye=C[ze];if(!Ye.deviceId){G=`第 ${ze+1} 条动作未选择有效目标设备。`,_();return}const gt=re.find(Ke=>Ke.id===Ye.deviceId);if(!gt||gt.floorId&&gt.floorId!==U){G=`第 ${ze+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,_();return}const wt=ur(gt,Ye.command);if(!wt.ok){G=`第 ${ze+1} 条动作指令与设备能力不匹配：${wt.error}`,_();return}const it=ru(Ye.command,Ye.targetValue);if(!it.ok){G=`第 ${ze+1} 条动作参数无效：${it.error}`,_();return}Ae.push({deviceId:Ye.deviceId,command:Ye.command,targetValue:it.value})}try{await t.createScene({projectId:W,floorId:U,name:Ce,description:Pe,actions:Ae}),Ce="",Pe="",await Fe(),pe=!1,N=`快捷场景已保存（共绑定 ${Ae.length} 条联动动作）。`,_()}catch(ze){G=ze instanceof Error?ze.message:String(ze),_()}})}_();const J=()=>{Y||(Y=!0,window.removeEventListener("hashchange",J),E+=1,D())};return window.addEventListener("hashchange",J,{once:!0}),J}function uu(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${Ie("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const gr={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function qo(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function mu(e,t,a){let n="calendar",s=sn();const l=$o();let i=!1;const d=Oa(await t.getSpatialTree(),a.scope);function m(qe){return qe.level!=="all-projects"&&d.projects.some(F=>F.id===qe.projectId)?qe.projectId:""}function h(qe=""){return{projectId:qe,calendar:{projectId:qe,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function r(qe){const F=d.projects.find(Ve=>Ve.id===qe)?.name??"当前项目",G=d.buildings.filter(Ve=>Ve.projectId===qe)[0],X=G?d.floors.find(Ve=>Ve.buildingId===G.id):void 0,de=G?`${F} / ${G.name}`:F,xe=G&&X?`${G.name} ${X.name}`:de;return[{id:"nr-1",groupName:"暖通运维组",scope:de,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:xe,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${F}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let c=m(s),v="",S=0,f=!1,w="",y=h(""),u=y.calendar.workdayStart,k=y.calendar.workdayEnd,D=!0,E=[];const Y=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let b="flat";const se=t.mode!=="demo",H={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},x={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ie={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ye={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Ee=r(c),pe="",Ce="";async function Pe(qe,F=!0){const N=++S;if(c=qe,v="",f=!!qe,w="",E=[],pe="",Ce="",Ee=r(qe),!qe){y=h(""),u=y.calendar.workdayStart,k=y.calendar.workdayEnd,f=!1,Te();return}F&&Te();try{const G=await t.getRuntimeSettings(qe);if(N!==S||c!==qe)return;y={...G,projectId:qe,calendar:{...G.calendar,projectId:qe}},v=qe,u=y.calendar.workdayStart,k=y.calendar.workdayEnd,f=!1,Te()}catch(G){if(N!==S||c!==qe)return;const X=La(G);v="",y=h(""),f=!1,w=X.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${X.detail}`,Te()}}function Le(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(F=>{const N=gr[F];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===F}" data-stab="${F}">
                  ${Ie(N.icon,16)}
                  <span>${N.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Te(){if(i&&l.deferWhileComposing(Te))return;const qe=!!c&&!f&&!w&&v===c&&y.projectId===c,F=a.scope.canEditSettings&&qe,N=a.scope.activeOverrides.find(ne=>ne.module==="settings"&&ne.status==="active"),G=d.projects.find(ne=>ne.id===c)?.name??"当前项目",X=qe?y.rules.filter(ne=>ne.category==="weather_area"):[],de=qe?y.rules.filter(ne=>ne.category==="metering_carbon"):[],xe=qe?y.rules.filter(ne=>ne.category==="templates"):[],Ve=gr[n];Na(e,"settings",{scrollContext:[n,c,s],menu:Le(),status:f?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?N?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Ve.label}</h2>
                <p class="pacom-unified-subtitle">${Ve.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:d,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${N?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${N.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(N.approvedBy)} ｜ 到期自动收回：${o(N.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(N.reason)}</span>
                      </div>
                    </div>`:""}
              ${pe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(pe)}</span></div>`:""}
              ${w?`<div class="pacom-alert-banner">${o(w)}</div>`:""}
              ${Ce?`<div class="pacom-alert-banner">${o(Ce)}</div>`:""}

              ${c?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${qe?`版本 v${y.calendar.version}`:f?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(u)}" aria-label="工作日上班时间" ${F?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(k)}" aria-label="工作日下班时间" ${F?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o(y.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(y.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${se?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${D?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${D}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${F?"":"disabled"}>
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

${se?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${Y.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${Y.map(ne=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(ne.date)}</span><span class="pacom-badge pacom-badge--accent">${o(ne.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(ne.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(ne.id)}" ${F?"":"disabled"}>移除</button>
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

                  ${E.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${E.length} 条</span>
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
                                ${E.map(ne=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(ne.ruleName)}</div>
                                        ${ne.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(ne.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(ne.beforeWindow)}</td>
                                      <td><strong>${o(ne.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${ne.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${ne.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:se?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?qo([...X,...de],F):n==="guardrails"?qo(xe,F):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!F||se?"disabled":""}>
                              <option value="regional_station" ${H.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${H.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(G)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(H.billingArea)}" aria-label="计费面积" ${F?"":"disabled"} />
                          </div>
                        </div>
                        ${qo(X,F)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${b==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${b==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${b==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(H.tariffYuan)}" aria-label="综合电价" ${F?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(H.tariffPeak)}" aria-label="峰段电价" ${F?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(H.tariffFlat)}" aria-label="平段电价" ${F?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(H.tariffValley)}" aria-label="谷段电价" ${F?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${F?"":"disabled"}>
                              <option value="0.5271" ${H.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${H.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${qo(de,F)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${se?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!F||se?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(x.minTemp)}" aria-label="最低设定温度" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(x.maxTemp)}" aria-label="最高设定温度" ${F?"":"disabled"} />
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
                                <option value="2h" ${x.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${x.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${x.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${x.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(x.readbackTimeoutSec)}" aria-label="回读超时阈值" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${se?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!F||se?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${qo(xe,F)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(ye.dailyDigestTime)}" aria-label="每日简报发送时间" ${F?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ye.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${F?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ye.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${F?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(ie.delayMin)}" aria-label="自动派单延迟分钟数" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ie.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${F?"":"disabled"}>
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
                                <option value="暖通运维组" ${ie.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${ie.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${ie.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ie.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${F?"":"disabled"}>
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
                                ${Ee.map(ne=>`
                                    <tr>
                                      <td><strong>${o(ne.groupName)}</strong></td>
                                      <td>${o(ne.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(ne.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(ne.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${ne.enabled}" data-toggle-nr="${o(ne.id)}" aria-label="切换 ${o(ne.groupName)} 通知规则" ${F?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:d.projects.length?uu(d):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Te(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:ne=>{s=ne;const R=m(ne);if(R!==c||!qe){Pe(R,!0);return}Te()}}),e.querySelectorAll("[data-stab]").forEach(ne=>{ne.addEventListener("click",()=>{n=ne.dataset.stab??"calendar",pe="",Ce="",Te()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!F||se||(D=!D,pe=`法定节假日自动跳过已${D?"开启":"关闭"}。`,Te())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",ne=>{if(ne.preventDefault(),!F||se)return;const R=new FormData(ne.currentTarget);Y.push({id:`sd-${Date.now()}`,date:String(R.get("date")??""),label:String(R.get("label")??""),mode:String(R.get("mode")??"保持工作日工况")}),pe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Te()}),e.querySelectorAll("[data-del-sd]").forEach(ne=>{ne.addEventListener("click",()=>{if(!F||se)return;const R=Y.findIndex(Ze=>Ze.id===ne.dataset.delSd);R>=0&&Y.splice(R,1),Te()})}),e.querySelectorAll("[data-tariff-mode]").forEach(ne=>{ne.addEventListener("click",()=>{b=ne.dataset.tariffMode??"flat",Te()})}),e.querySelectorAll("[data-energy-field]").forEach(ne=>{ne.addEventListener("change",()=>{if(!F||se)return;const R=ne.dataset.energyField;R&&(H[R]=ne.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!F||se||(pe=b==="flat"?`能耗计费与气象口径已保存（面积 ${H.billingArea} m² ｜ 综合电价 ¥${H.tariffYuan}/kWh ｜ 因子 ${H.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${H.tariffPeak} / 平 ¥${H.tariffFlat} / 谷 ¥${H.tariffValley}）。`,Te())}),e.querySelectorAll("[data-guard-field]").forEach(ne=>{ne.addEventListener("change",()=>{if(!F||se)return;const R=ne.dataset.guardField;R&&(x[R]=ne.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!F||se||(pe=`控制保护参数已保存（温区 ${x.minTemp}–${x.maxTemp}°C ｜ 超时 ${x.readbackTimeoutSec}s）。`,Te())}),e.querySelectorAll("[data-auto-wo]").forEach(ne=>{ne.addEventListener("change",()=>{if(!F)return;const R=ne.dataset.autoWo;R&&(ie[R]=ne.value),pe="超时自动派单配置已更新。",Te()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(ne=>{ne.addEventListener("click",()=>{if(!F)return;const R=ne.dataset.toggleAutowo;R&&(ie[R]=!ie[R],pe="自动派单保护策略已更新。",Te())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",ne=>{F&&(ye.dailyDigestTime=ne.currentTarget.value,pe=`每日晨间简报发送时刻已更新为 ${ye.dailyDigestTime}。`,Te())}),e.querySelectorAll("[data-notify-key]").forEach(ne=>{ne.addEventListener("click",()=>{if(!F)return;const R=ne.dataset.notifyKey;R&&(ye[R]=!ye[R],pe="消息通知偏好已更新。",Te())})}),e.querySelectorAll("[data-toggle-nr]").forEach(ne=>{ne.addEventListener("click",()=>{if(!F)return;const R=Ee.find(Ze=>Ze.id===ne.dataset.toggleNr);R&&(R.enabled=!R.enabled,pe=`工作组「${R.groupName}」的分流推送规则已${R.enabled?"启用":"停用"}。`,Te())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",ne=>{F&&(u=ne.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",ne=>{F&&(k=ne.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!qe||!c)return;const ne=S,R=c;Ce="";try{const Ze=await t.previewCalendarImpact(R,u,k);if(ne!==S||c!==R)return;E=Ze,Te()}catch(Ze){if(ne!==S||c!==R)return;Ce=Ze instanceof Error?Ze.message:String(Ze),Te()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!F||!c||v!==c||y.projectId!==c)return;const ne=S,R=c,Ze=y.calendar.version;Ce="";try{const Me=await t.saveWorkCalendar(R,u,k,Ze);if(ne!==S||c!==R)return;y={...y,calendar:{...Me,projectId:R}},u=Me.workdayStart,k=Me.workdayEnd,pe=`工作时间配置已保存至 v${Me.version}（工作日 ${Me.workdayStart}–${Me.workdayEnd}）`,E=[],Te()}catch(Me){if(ne!==S||c!==R)return;Ce=Me instanceof Error?Me.message:String(Me),Te()}}),e.querySelectorAll("[data-toggle-rule]").forEach(ne=>{ne.addEventListener("click",async()=>{if(!F||!c||v!==c||y.projectId!==c)return;const R=ne.dataset.toggleRule,Ze=y.rules.find(P=>P.id===R);if(!Ze)return;const Me=S,C=c;Ce="";try{if(await t.toggleRuntimeRule(R,ne.dataset.ruleNext==="true",Ze.version),Me!==S||c!==C)return;const P=await t.getRuntimeSettings(C);if(Me!==S||c!==C)return;y={...P,projectId:C,calendar:{...P.calendar,projectId:C}},v=C,pe="策略状态与版本回执已更新。",Te()}catch(P){if(Me!==S||c!==C)return;Ce=P instanceof Error?P.message:String(P),Te()}})})}await Pe(c,!1)}const vr="pacom.web.sidebar.collapsed",fu=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,xi=[{id:"home",label:Fa.home,icon:"building-2"},{id:"analysis",label:Fa.analysis,icon:"chart-column"},{id:"alarms",label:Fa.alarms,icon:"triangle-alert"},{id:"scenes",label:Fa.scenes,icon:"sparkles"},{id:"settings",label:Fa.settings,icon:"settings-2"},{id:"deployment",label:Fa.deployment,icon:"network"}];function ki(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Fa,e)?e:"home"}function zt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Pn=new WeakMap;function yu(e){Pn.get(e)?.()}async function $u(e,t,a,n,s,l){Pn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:d}=ed(t);let m=a;const h=new Map;let r=ki(),c=sa.persistent.getItem(vr)==="1";const v=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",S=window.matchMedia("(max-width: 850px)");let f=!1,w=!1,y=!1,u="",k=!1,D=!1,E=!1;Pn.set(e,()=>{E=!0,d(),Pn.delete(e)});function Y(B){return m.orgId||m.orgName?[{id:m.orgId??"org-current",name:m.orgName??"当前机构",projectCount:B}]:m.scope.deploymentAccess==="project-directory"||B===0&&m.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:B}]}const b=()=>m.scope.deploymentAccess==="project-directory";let se=!b()&&i.listOrganizations?await i.listOrganizations().catch(()=>Y(m.scope.allowedProjectIds.length)):Y(m.scope.allowedProjectIds.length);if(E)return;let H=i.getActiveOrganizationId?.()||se[0]?.id||"",x="",ie=!1,ye=null,Ee=0,pe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function Ce(B){return m.scope.visibleModules.includes(B)}function Pe(){if(Ce(r))return;const B=xi.find(U=>Ce(U.id));if(!B&&!Ce("account"))throw new Error("当前账号没有可访问的工作区。");r=B?.id??"account",history.replaceState(null,"","#"+r)}Pe();function Le(){return se.find(B=>B.id===H)??se[0]??{id:m.orgId??"",name:m.orgName??"暂无机构信息",projectCount:0}}function Te(B){if(i.mode==="demo"&&B.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const U=B.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${zt(U)}</span>`}async function qe(B,U=F){if(!b()&&i.listOrganizations){const W=await i.listOrganizations().catch(()=>Y(B??m.scope.allowedProjectIds.length));if(U!==F||D||E)return;se=W,H=i.getActiveOrganizationId?.()||se[0]?.id||""}else se=Y(B??m.scope.allowedProjectIds.length),H=se[0]?.id??""}let F=0,N="loading",G=[],X=[],de=new Map;async function xe(){if(D||E)return;const B=++F;N="loading";let U=!1;const W=re=>re.catch(()=>(U=!0,[]));G=[],X=[],de=new Map,pe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const re=Oa(await i.getSpatialTree(),m.scope);if(B!==F)return;const Ae=new Map(re.projects.map($t=>[$t.id,$t.name])),ze=new Map(re.buildings.map($t=>[$t.id,[Ae.get($t.projectId),$t.name].join(" / ")]));if(b()){const $t=(ft,ia,Wt,ta,ca)=>({id:ft,title:ia,category:Wt,hash:"#deployment?sec="+ta+"&scope="+encodeURIComponent(ca)});X=[...re.projects.map(ft=>$t(ft.id,ft.name,"项目","projects","project:"+ft.id)),...re.buildings.map(ft=>$t(ft.id,ze.get(ft.id),"楼宇","buildings","building:"+ft.projectId+":"+ft.id)),...re.floors.map(ft=>{const ia=re.buildings.find(Wt=>Wt.id===ft.buildingId);return $t(ft.id,ze.get(ia.id)+" / "+ft.name,"楼层","floors","floor:"+ia.projectId+":"+ia.id+":"+ft.id)})];return}X=[...re.projects.map($t=>({id:$t.id,title:$t.name,category:"项目",hash:"#home?project="+encodeURIComponent($t.id)})),...re.buildings.map($t=>({id:$t.id,title:ze.get($t.id),category:"楼宇",hash:"#home?building="+encodeURIComponent($t.id)})),...re.floors.map($t=>({id:$t.id,title:[ze.get($t.buildingId),$t.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent($t.id)}))],R(),await qe(re.projects.length,B);const Ye=[],gt=[],wt=[],it=[],Ke=new Map,Ot=[];for(let $t=0;$t<re.floors.length;$t+=6){if(B!==F)return;await Promise.all(re.floors.slice($t,$t+6).map(async ft=>{const[ia,Wt,ta,ca]=await Promise.all([W(i.getFloorDevices(ft.id)),Ce("alarms")?W(i.listAlarms(ft.id)):[],Ce("alarms")?W(i.listWorkOrders(ft.id)):[],Ce("scenes")?W(i.listScenes(ft.id)):[]]),Xt=re.buildings.find(He=>He.id===ft.buildingId),da=[re.projects.find(He=>He.id===Xt?.projectId)?.name,Xt?.name,ft.name].filter(Boolean).join(" / ");if(Ce("deployment")){const He="#deployment?sec=floors&floor="+encodeURIComponent(ft.id);ft.plan&&Ot.push({id:ft.id,title:da+" · 楼层图",category:"图纸",hash:He});for(const na of i.listFloorDocs?await W(i.listFloorDocs(ft.id)):[])Ot.push({id:na.id,title:da+" · "+na.name,category:na.category,hash:He+"&tab=docs"})}for(const He of ia)He.floorId===ft.id&&(!m.scope.allowedZoneIds?.length||m.scope.allowedZoneIds.includes(He.logicalZoneId??""))&&(Ye.push(He),Ke.set(He.id,da));const ot=Zi(ft.id,m.scope,ia,Wt,ta);gt.push(...ot.alarms),wt.push(...ot.orders);const ht=new Set(Ye.map(He=>He.id));it.push(...ca.filter(He=>He.floorId===ft.id&&(!m.scope.allowedZoneIds?.length||He.actions.every(na=>ht.has(na.deviceId)))))}))}if(B!==F)return;G=Ot.sort(($t,ft)=>$t.title.localeCompare(ft.title,"zh-CN",{numeric:!0})),de=Ke,pe={devices:Ye,zones:re.zones,alarms:gt,workOrders:wt,scenes:it},Ee=gt.filter($t=>$t.status==="active").length,O()}catch{U=!0}finally{B===F&&(N=U?"partial":"ready",R())}}function Ve(){const B=xi.filter(W=>Ce(W.id));let U=!1;return B.map(W=>`
        ${(W.id==="settings"||W.id==="deployment")&&!U?(U=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${W.id}" data-route="${W.id}" aria-current="${r===W.id?"page":"false"}" aria-label="${W.label}" title="${W.label}">
          ${Ie(W.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${W.label}</span>
          ${W.id==="alarms"&&Ee>0?`<span class="pacom-nav-count" title="待处理告警 ${Ee} 条">${Ee}</span>`:""}
        </a>`).join("")}function ne(){const B=x.trim().toLowerCase(),U=xi.filter(Ke=>Ce(Ke.id)),W=B?U.filter(Ke=>Ke.label.toLowerCase().includes(B)).slice(0,4):U,re=B?pe.devices.filter(Ke=>`${Ke.name} ${Ke.id} ${Ke.category} ${de.get(Ke.id)??""}`.toLowerCase().includes(B)).slice(0,5):pe.devices.slice(0,3),Ae=B?pe.zones.filter(Ke=>Ke.name.toLowerCase().includes(B)).slice(0,3):[],ze=Ce("alarms")?B?pe.alarms.filter(Ke=>`${Ke.title} ${Ke.message} ${Ke.id}`.toLowerCase().includes(B)).slice(0,4):pe.alarms.filter(Ke=>Ke.status==="active").slice(0,2):[],Ye=Ce("alarms")?B?pe.workOrders.filter(Ke=>`${Ke.title} ${Ke.id}`.toLowerCase().includes(B)).slice(0,3):[]:[],gt=Ce("scenes")?B?pe.scenes.filter(Ke=>`${Ke.name} ${Ke.description}`.toLowerCase().includes(B)).slice(0,3):[]:[],wt=Ce("deployment")?B?G.filter(Ke=>`${Ke.title} ${Ke.category}`.toLowerCase().includes(B)).slice(0,4):G.slice(0,2):[],it=[];if(B){const Ke=B.split(/\s+/),Ot=X.filter($t=>Ke.every(ft=>$t.title.toLowerCase().includes(ft))).slice(0,6);Ot.length&&it.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Ot.map($t=>`<button type="button" class="pacom-search-hit" data-search-hash="${zt($t.hash)}"><span>${zt($t.title)}</span><span class="pacom-badge pacom-badge--neutral">${$t.category}</span></button>`).join(""))}return re.length&&it.push(`<div class="pacom-search-group">${B?"设备（首页）":"常用设备直达"}</div>`+re.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ke.floorId)}&amp;device=${encodeURIComponent(Ke.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ke.name)}<small class="pacom-row-sub" style="display:block">${zt(de.get(Ke.id)??"")}</small></span><span class="pacom-badge ${Ke.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ke.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Ae.length&&it.push('<div class="pacom-search-group">功能区</div>'+Ae.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ke.floorId)}&amp;zone=${encodeURIComponent(Ke.id)}"><span>${zt(Ke.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),ze.length&&it.push(`<div class="pacom-search-group">${B?"告警":"待处理告警"}</div>`+ze.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ke.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ke.title)}</span><span class="pacom-badge pacom-badge--warning">${Ke.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ye.length&&it.push('<div class="pacom-search-group">运维工单</div>'+Ye.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ke.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ke.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),gt.length&&it.push('<div class="pacom-search-group">场景</div>'+gt.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${zt(Ke.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),wt.length&&it.push('<div class="pacom-search-group">图纸与工程文档</div>'+wt.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ke.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${zt(Ke.title)}</span><span class="pacom-badge pacom-badge--neutral">${zt(Ke.category)}</span></button>`).join("")),W.length&&it.push('<div class="pacom-search-group">工作区</div>'+W.map(Ke=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ke.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Ie(Ke.icon,14)}${zt(Ke.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),N!=="ready"&&it.push(`<div class="pacom-nav-empty" role="status">${N==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),it.length?it.join(""):`<div class="pacom-nav-empty">未找到与「${zt(x)}」匹配的设备、区域、告警、工单或图纸</div>`}function R(){const B=e.querySelector('[data-role="cmd-body"]');if(!ie||!B)return;const U=document.activeElement,W=U&&B.contains(U)?U.dataset.searchHash:void 0;B.innerHTML=ne(),Ze(B),W&&(B.querySelector(`[data-search-hash="${CSS.escape(W)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Ze(B){B.querySelectorAll("[data-search-hash]").forEach(U=>{U.addEventListener("click",()=>{const W=U.dataset.searchHash||"#home";ie=!1,x="",P(),f=!1,window.location.hash===W?(r=ki(),te(!0)):window.location.hash=W})})}function Me(){ie=!1,P();const B=S.matches&&!f?"mobile-menu-btn":"open-cmd";(ye?.isConnected?ye:e.querySelector(`[data-role="${B}"]`))?.focus(),ye=null}function C(){const B=document.activeElement;ye=B instanceof HTMLElement&&B!==document.body?B:null,w=!1,A(),ie=!0,P()}function P(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!ie)return;const B=document.createElement("div");B.className="pacom-cmd-scrim",B.dataset.role="cmd-scrim",B.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Ie("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${zt(x)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ne()}
        </div>
      </div>
    `,e.appendChild(B),B.addEventListener("click",re=>{re.target===B&&Me()});const U=B.querySelector('[data-role="cmd-input"]'),W=B.querySelector('[data-role="cmd-body"]');W&&Ze(W),B.addEventListener("keydown",re=>{if(re.isComposing||re.keyCode===229)return;const Ae=Array.from(B.querySelectorAll("[data-search-hash]")),ze=Ae.indexOf(document.activeElement);if(Ae.length&&(re.key==="ArrowDown"||re.key==="ArrowUp"))re.preventDefault(),Ae[re.key==="ArrowDown"?(ze+1)%Ae.length:ze<=0?Ae.length-1:ze-1]?.focus();else if(re.key==="Tab"){const Ye=Ae.at(-1)??U;re.shiftKey&&document.activeElement===U?(re.preventDefault(),Ye?.focus()):!re.shiftKey&&document.activeElement===Ye&&(re.preventDefault(),U?.focus())}}),U?.focus(),U?.addEventListener("input",re=>{x=re.currentTarget.value,R()})}function ee(){return!b()&&m.role==="org_admin"&&!!i.createOrganization}function me(){if(!w)return"";const B=m.displayName.slice(0,1)||"U",U=ee();return`
      <div class="pacom-org-popover ${c?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${u?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${zt(u)}</div>`:""}
        ${se.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':se.map(W=>{const re=W.id===H;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${re}" data-pop-org="${zt(W.id)}" ${k?"disabled":""}>
                    ${Te(W)}
                    <span class="pacom-pop-text">
                      <b>${zt(W.name)}</b>
                      <small>${W.projectCount>0?`${W.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${re?Ie("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${U?y?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${k?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${Ie("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${Ie("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${zt(B)}</span>
          <span class="pacom-pop-text">
            <b>${zt(m.displayName)}</b>
            <small>${zt(m.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Ie("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let Fe=null,Xe=0,_=null;function J(){const B=e.querySelector(".pacom-skip-to-content");B&&(B.hidden=!_);const U=S.matches&&_?e.querySelector(".pacom-mobile-bar"):_;l?.(U)}function Q(B){B.target instanceof HTMLElement&&(_=B.target,J())}function fe(){Xe++,_=null,J(),Fe?.(),Fe=null}async function ae(B){fe(),r!=="deployment"&&h.clear();const U=Xe,W=new Proxy(i,{get(Ae,ze){const Ye=Reflect.get(Ae,ze);if(typeof Ye!="function")return Ye;const gt=()=>{if(U!==Xe)throw new DOMException("工作区已关闭","AbortError")};return(...wt)=>{gt();const it=Ye.apply(Ae,wt);return it instanceof Promise?it.then(Ke=>(gt(),Ke)):it}}}),re=Ae=>{U===Xe?Fe=Ae??null:Ae?.()};Pe(),document.title=`${Fa[r]} ｜ PACOM Station`;try{switch(r){case"home":re(await nu(B,W,m));return;case"analysis":await Id(B,W,m);return;case"alarms":await md(B,W,m);return;case"scenes":re(await pu(B,W,m));return;case"settings":await mu(B,W,m);return;case"deployment":re(await Xp(B,W,m,Le().name,Ae=>{U!==Xe||E||D||(m=Ae,s?.(Ae),O(),xe())},h));return;case"account":await ld(B,W,m,Ae=>{U===Xe&&(m=Ae,s?.(Ae),O(),A())},be);return}}catch(Ae){if(U===Xe)throw Ae}}async function be(){w=!1,f=!1,ie=!1,El(),j();try{await i.logout()}finally{window.location.hash="#login",n()}}function O(){const B=e.querySelector('[data-role="nav-list"]');if(!B)return;const U=document.activeElement,W=U instanceof HTMLElement&&B.contains(U)?U.dataset.route:void 0;B.innerHTML=Ve(),W&&B.querySelector(`[data-route="${CSS.escape(W)}"]`)?.focus({preventScroll:!0})}function A(){e.querySelector('[data-role="org-popover"]')?.remove();const B=e.querySelector('[data-role="org-menu-btn"]');if(B&&B.setAttribute("aria-expanded",String(w)),!w)return;const U=document.createElement("div");U.innerHTML=me().trim();const W=U.firstElementChild;W&&(e.appendChild(W),T())}async function ue(B){if(!i.switchOrganization||k)return;k=!0,u="";const U=sn();let W=!1;D=!0,h.clear(),s?.(null),F++,fe(),d(),w=!1,ie=!1,Ee=0,G=[],X=[],de.clear(),pe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},El();const re=(ze,Ye=!1)=>{E||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${zt(ze)}</p>${Ye?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Ae()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void be()))},Ae=async()=>{re("正在确认机构和访问范围…");try{const ze=await i.getSession();if(E)return;if(!ze){j(),window.location.hash="#login",n();return}if(W&&(ze.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==B)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ye,gt]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(E)return;m=ze,s?.(ze),se=gt??Y(Ye.projects.length),H=ze.orgId??i.getActiveOrganizationId?.()??"",wa({level:"all-projects"}),D=!1,k=!1,f=!1,y=!1,r="home",history.replaceState(null,"","#home"),await te(!0),xe()}catch(ze){re(ze instanceof Error?ze.message:"机构权限加载失败。",!0)}};re("正在切换机构…");try{await i.switchOrganization(B),W=!0,E||await Ae()}catch(ze){if(E)return;typeof ze=="object"&&ze!==null&&"status"in ze&&ze.status===403?(D=!1,k=!1,w=!0,u=ze instanceof Error?ze.message:"无权切换机构",s?.(m),wa(U),await te(!0),xe()):re(ze instanceof Error?ze.message:"未能确认机构切换结果。",!0)}}function T(){e.querySelectorAll("[data-pop-org]").forEach(B=>{B.addEventListener("click",()=>{const U=B.dataset.popOrg;if(U){if(U===H){w=!1,u="",A();return}ue(U)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",B=>{B.stopPropagation(),u="",y=!y,A(),y&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async B=>{if(B.preventDefault(),!ee()||!i.createOrganization||k)return;const U=new FormData(B.currentTarget),W=String(U.get("orgName")??"").trim();if(!W)return;k=!0,u="",A();let re;try{re=await i.createOrganization(W)}catch(Ae){k=!1,u=Ae instanceof Error&&Ae.message.trim()?Ae.message.trim():"新建机构失败，请稍后重试。",A();return}k=!1,await ue(re.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(B=>{B.addEventListener("click",()=>{w=!1,y=!1,f=!1,r="account",window.location.hash==="#account"?te(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{be()})}async function te(B){if(D||E)return;const U=e.querySelector('[data-role="main-stage"]');if(!B&&U){const re=e.querySelector(".pacom-nav-rail");re&&(re.classList.toggle("is-collapsed",c&&!S.matches),re.classList.toggle("is-mobile-open",f),re.inert=S.matches&&!f);const Ae=e.querySelector('[data-role="mobile-scrim"]');Ae&&Ae.classList.toggle("is-open",f),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(f)),A();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${r}-content" hidden>跳至${r==="deployment"?"部署":Fa[r]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${f}" aria-label="打开导航菜单">
            ${Ie("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Fa[r]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${zt(m.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${f?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${c&&!S.matches?"is-collapsed":""} ${f?"is-mobile-open":""}" aria-label="主导航" ${S.matches&&!f?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${fu}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${c?"展开侧栏":"收起侧栏"}" aria-label="${c?"展开侧栏":"收起侧栏"}">
              ${Ie("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${v}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Ie("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${v}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Ve()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${r==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${w}" aria-label="${zt(Le().name)}，机构与账户" title="${zt(Le().name)} ｜ ${zt(m.displayName)}">
              ${Te(Le())}
              <span class="pacom-org-name">${zt(Le().name)}</span>
              ${Ie("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{c=!c,w=!1,sa.persistent.setItem(vr,c?"1":"0");const re=e.querySelector(".pacom-nav-rail"),Ae=e.querySelector('[data-role="toggle-sidebar"]');re&&re.classList.toggle("is-collapsed",c),Ae&&(Ae.title=c?"展开侧栏":"收起侧栏",Ae.setAttribute("aria-label",Ae.title),Ae.innerHTML=Ie("panel-left",16)),A()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",C),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{f=!f,te(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{f=!1,w=!1,te(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",re=>{re.stopPropagation(),w=!w,w||(u=""),A()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",re=>{if(re.button!==0||re.ctrlKey||re.metaKey||re.shiftKey||re.altKey)return;const Ae=re.target instanceof Element?re.target.closest("a[data-route]"):null;Ae?.dataset.route===r&&(f&&Ae.hash!==window.location.hash||(re.preventDefault(),f&&(f=!1,te(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",re=>{re.preventDefault(),f&&(f=!1,te(!1));const Ae=e.querySelector(".pacom-workspace-content");Ae&&(Ae.scrollTop=0,Ae.focus())}),A(),P();const W=e.querySelector('[data-role="main-stage"]');W&&await ae(W)}const De=B=>{const U=B.target;w&&!U?.closest('[data-role="org-popover"]')&&!U?.closest('[data-role="org-menu-btn"]')&&(w=!1,u="",A())},ct=B=>{if(B.isComposing||B.keyCode===229||D||E)return;const U=(B.metaKey||B.ctrlKey)&&B.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){U&&B.preventDefault();return}if(U){B.preventDefault(),ie?Me():C();return}B.key==="Escape"&&(ie?(B.preventDefault(),B.stopImmediatePropagation(),Me()):w?(B.preventDefault(),B.stopImmediatePropagation(),w=!1,u="",A(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):f&&(B.preventDefault(),B.stopImmediatePropagation(),f=!1,te(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Je=()=>{if(D||E)return;d(),r=ki(),w=!1,f=!1,ie=!1,te(!0),xe()},nt=()=>{f=!1,J(),te(!1)};function j(){E=!0,h.clear(),F++,fe(),d(),e.removeEventListener("pacom-workspace-header",Q),document.removeEventListener("click",De),document.removeEventListener("keydown",ct,!0),S.removeEventListener("change",nt),window.removeEventListener("hashchange",Je),Pn.get(e)===j&&Pn.delete(e)}Pn.set(e,j),e.addEventListener("pacom-workspace-header",Q),document.addEventListener("click",De),document.addEventListener("keydown",ct,!0),S.addEventListener("change",nt),window.addEventListener("hashchange",Je),await te(!0),xe()}const Qa=["password","sms"];function Ii(e){return/^[^\s@]+@[^\s@]+$/.test(Rt(e))}function ji(e){const t=Us(e);return t==="cn"||t==="phone"}const Do=new WeakMap;function wu(e){Do.get(e)?.()}function Su(e,t,a,n){Do.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),d=s.has("password-email"),m=d&&!l&&!i,h=l&&!d&&!i,r=Hc(s),c=r??"登录账号",v=typeof a=="function"?void 0:a.reconnect;let S=!1,f=!1;const w=(n?.prefillAccount??"").trim();let y=m&&!Ii(w)?"":w,u="",k=ji(w)?w:"",D="",E=!1,Y=(n?.notice??"").trim(),b={},se="",H=!1,x="",ie=0,ye=null,Ee=0,pe=null,Ce=1,Pe="",Le="",Te="",qe="",F=!1,N=!1,G={},X="",de=0,xe=null,Ve=0,ne=null,R=null,Ze=null,Me=null,C=!1;const P=el(e);function ee(U){U.key==="Escape"&&pe&&(U.preventDefault(),te())}function me(){ie=0,ye!==null&&(window.clearInterval(ye),ye=null)}function Fe(){de=0,xe!==null&&(window.clearInterval(xe),xe=null)}function Xe(){R?.(),R=null,Ze?.(),Ze=null}function _(){C=!0,Me?.(),Me=null,Xe(),P.destroy(),me(),Fe(),document.removeEventListener("keydown",ee),e.classList.remove("bare-login"),Do.get(e)===_&&Do.delete(e)}document.addEventListener("keydown",ee),Do.set(e,_);function J(U=60){me(),ie=U,ye=window.setInterval(()=>{ie-=1,ie<=0&&me();const W=e.querySelector('[data-act="send-sms"]');W&&(W.disabled=ie>0,W.textContent=ie>0?`${ie} 秒后重发`:x?"重新获取":"获取验证码")},1e3)}function Q(U=60){Fe(),de=U,xe=window.setInterval(()=>{de-=1,de<=0&&Fe();const W=e.querySelector('[data-act="reset-resend"]');W&&(W.disabled=de>0||N,W.textContent=de>0?`${de} 秒后重发`:"重新获取")},1e3)}function fe(U){Y=U.trim();const W=e.querySelector('[data-role="login-notice"]');if(!Y){W?.remove();return}if(W){const Ae=W.querySelector("span");Ae&&(Ae.textContent=Y);return}const re=e.querySelector(".au-h1");re&&re.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${o(Y)}</span></div>`)}function ae(){const U=e.querySelector("#au-login-ferr");if(U)if(se){U.hidden=!1;const W=U.querySelector('[data-role="ferr-text"]');W&&(W.textContent=se)}else U.hidden=!0}function be(U){const W=e.querySelector(`.au-field[data-f="${U}"]`),re=e.querySelector(`#au-${U}`),Ae=e.querySelector(`#au-${U}-err`),ze=b[U]??"";W?.classList.toggle("bad",!!ze),re?.setAttribute("aria-invalid",ze?"true":"false"),Ae&&(Ae.textContent=ze)}function O(U,W){const re=U.querySelector(`.au-field[data-f="${W}"]`),Ae=U.querySelector(`#au-${W}`),ze=U.querySelector(`#au-${W}-err`),Ye=G[W]??"";re?.classList.toggle("bad",!!Ye),Ae?.setAttribute("aria-invalid",Ye?"true":"false"),ze&&(ze.textContent=Ye)}function A(U){const W=U.querySelector("#au-rs-ferr");if(W)if(X){W.hidden=!1;const re=W.querySelector('[data-role="rs-ferr-text"]');re&&(re.textContent=X)}else W.hidden=!0}function ue(){const U=e.querySelector('form[data-form="login"] fieldset'),W=e.querySelector('form[data-form="login"] button[type="submit"]');U&&(U.disabled=H),W&&(W.disabled=H,W.innerHTML=H?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function T(U,W){P.close(),ne=W??(document.activeElement instanceof HTMLElement?document.activeElement:null),pe=U,Je(),U==="reset"?e.querySelector(Ce===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function te(U=!0){if(!pe)return;P.close(),pe=null,Ve+=1,N=!1,Fe(),Xe(),Je();const W=ne;ne=null,U&&W&&document.contains(W)&&W.focus({preventScroll:!0})}function De(U){const W=U?"au-account-scrim is-no-anim":"au-account-scrim";if(Ce===1){const Ae=Pe.trim().length>0&&!N;return`
        <div class="${W}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Wo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":qs["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${N?"disabled":""}>
                  <div class="au-field ${G.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Pe)}" aria-invalid="${G.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(G.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${X?"":"hidden"}>
                    ${mn}
                    <span data-role="rs-ferr-text">${o(X)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Ae?"":"disabled"}>
                ${N?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${W}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Wo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${uo}<span>如该账户已注册，验证码已发送至 ${o(Le)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${N?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${N?"disabled":""}>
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Te)}" aria-invalid="${G.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${de>0||N?"disabled":""}>
                      ${de>0?`${de} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(G.rs_code??"")}</p>
                </div>

                <div class="au-field ${G.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${po("au-rs-pwd-info","设置新密码说明",Hi)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${F?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(qe)}" aria-invalid="${G.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${F?"隐藏密码":"显示密码"}">
                      ${F?bn:vn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(G.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${X?"":"hidden"}>
                  ${mn}
                  <span data-role="rs-ferr-text">${o(X)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${N?"disabled":""}>
              ${N?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function ct(U){return pe?pe==="reset"?De(U):pe==="contact"?Qr():"":""}function Je(){const U=e.querySelector('[data-role="modal-host"]');if(!U)return;const W=U.childElementCount>0;if(Xe(),P.close(),U.innerHTML=ct(W),!pe)return;R=nc(U.querySelector(".au-account-dlg")),Ze=ac(U),U.querySelectorAll('[data-act="close-modal"]').forEach(gt=>{gt.addEventListener("click",()=>te())}),U.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",gt=>{gt.target===gt.currentTarget&&te()});const re=U.querySelector("#au-rs_id"),Ae=U.querySelector('[data-role="reset-submit"]');re?.addEventListener("input",()=>{Pe=re.value,Ae&&(Ae.disabled=Pe.trim().length===0||N),(G.rs_id||X)&&(delete G.rs_id,X="",O(U,"rs_id"),A(U))}),U.querySelector("#au-reset-form")?.addEventListener("submit",async gt=>{if(gt.preventDefault(),N)return;G={},X="";const wt=Rt(re?.value??Pe);Pe=wt;const it=js(wt);if(it){G.rs_id=it,O(U,"rs_id"),re?.focus({preventScroll:!0});return}const Ke=++Ve;N=!0,Je();try{const Ot=await t.sendVerificationCode({target:wt,purpose:"reset"});if(C||pe!=="reset"||Ke!==Ve)return;N=!1,Le=Ot.maskedTarget||fn(wt),Te="",qe="",G={},X="",Ce=2,Q(Ot.cooldownSeconds||60),Je(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Ot){if(C||pe!=="reset"||Ke!==Ve)return;N=!1,X=Ot instanceof Error?Ot.message:"暂时无法发送验证码，请稍后再试。",Je(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),U.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{N||(Ve+=1,Fe(),Ce=1,Te="",qe="",G={},X="",Je(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const ze=U.querySelector("#au-rs_code"),Ye=U.querySelector("#au-rs_pwd");ze?.addEventListener("input",()=>{Te=ze.value.replace(/\D/g,"").slice(0,6),ze.value=Te,(G.rs_code||X)&&(delete G.rs_code,X="",O(U,"rs_code"),A(U))}),Ye?.addEventListener("input",()=>{qe=Ye.value,(G.rs_pwd||X)&&(delete G.rs_pwd,X="",O(U,"rs_pwd"),A(U))}),U.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",gt=>{F=!F;const wt=gt.currentTarget;if(Ye){const it=Ye.selectionStart,Ke=Ye.selectionEnd;Ye.type=F?"text":"password",Ye.focus({preventScroll:!0}),it!==null&&Ke!==null&&Ye.setSelectionRange(it,Ke)}wt.setAttribute("aria-label",F?"隐藏密码":"显示密码"),wt.innerHTML=F?bn:vn}),U.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(de>0||N)return;const gt=Rt(Pe),wt=++Ve,it=U.querySelector('[data-act="reset-resend"]');it&&(it.disabled=!0,it.textContent="发送中…"),X="",A(U);try{const Ke=await t.sendVerificationCode({target:gt,purpose:"reset"});if(C||pe!=="reset"||Ce!==2||wt!==Ve)return;Le=Ke.maskedTarget||fn(gt),Q(Ke.cooldownSeconds||60),it&&(it.disabled=!0,it.textContent=`${de} 秒后重发`),ze?.focus({preventScroll:!0})}catch(Ke){if(C||pe!=="reset"||Ce!==2||wt!==Ve)return;it&&(it.disabled=!1,it.textContent="重新获取"),X=Ke instanceof Error?Ke.message:"暂时无法发送验证码，请稍后再试。",A(U)}}),U.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async gt=>{if(gt.preventDefault(),N)return;G={},X="",/^\d{6}$/.test(Te.trim())||(G.rs_code="请输入 6 位验证码");const wt=Ui(qe);if(wt&&(G.rs_pwd=wt),O(U,"rs_code"),O(U,"rs_pwd"),A(U),Object.keys(G).length>0){const Ke=Object.keys(G)[0];U.querySelector(`#au-${Ke}`)?.focus({preventScroll:!0});return}const it=Rt(Pe);N=!0,Je();try{if(await t.confirmPasswordReset({account:it,verificationCode:Te.trim(),newPassword:qe}),C)return;te(!1),y=m&&!Ii(it)?"":it,u="",ji(it)&&(k=it),se="",b={},S?j("password",!1):(nt(),ae()),fe("密码已重置，请使用新密码登录"),e.querySelector(y?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(Ke){if(C||pe!=="reset")return;N=!1,X=Ke instanceof Error?Ke.message:"验证码不正确或已过期，请检查后重试。",Je(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function nt(){P.close();const U=`
      <span data-role="login-novcode-wrap" ${x?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,W=S?`
        <div class="au-field ${b.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(k)}" aria-invalid="${b.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${ie>0?"disabled":""}>
              ${ie>0?`${ie} 秒后重发`:x?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(b.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!v?qs["sms-login"]:x?`验证码已发送至 ${o(x)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${b.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${c}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${m?"email":h?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(y)}" aria-invalid="${b.id?"true":"false"}" />
          </div>
          ${r?"":`<p class="au-hint" role="status">${Oc}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(b.id??"")}</p>
        </div>
      `,re=S?`
        <div class="au-field ${b.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${U}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(D)}" aria-invalid="${b.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${o(b.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${b.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${f?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(u)}" aria-invalid="${b.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${f?"隐藏密码":"显示密码"}">
              ${f?bn:vn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(b.pwd??"")}</p>
        </div>
      `,Ae=e.querySelector('[data-role="fields-host"]');if(Ae){if(Ae.setAttribute("aria-labelledby",S?"au-tab-sms":"au-tab-password"),Ae.innerHTML=`${W}${re}`,v){Ae.querySelectorAll("input").forEach(ze=>{ze.readOnly=!0}),Ae.querySelectorAll("button").forEach(ze=>{ze.disabled=!0});return}B(Ae)}}function j(U,W=!1){const re=U==="sms";S===re||H||(re&&!k.trim()&&ji(y)?k=y.trim():!re&&l&&!y.trim()&&k.trim()&&(y=k.trim()),S=re,b={},se="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Ae=>{const ze=Ae.dataset.mode===U;Ae.setAttribute("aria-selected",String(ze)),Ae.tabIndex=ze?0:-1,ze&&W&&Ae.focus({preventScroll:!0})}),ho(e),nt(),ae(),W||(S?x?e.querySelector("#au-scode")?.focus({preventScroll:!0}):k.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(y.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function B(U){const W=U.querySelector("#au-id"),re=U.querySelector("#au-pwd"),Ae=U.querySelector("#au-sphone"),ze=U.querySelector("#au-scode");W?.addEventListener("input",()=>{y=W.value,(b.id||se)&&(delete b.id,se="",be("id"),ae())}),re?.addEventListener("input",()=>{u=re.value,(b.pwd||se)&&(delete b.pwd,se="",be("pwd"),ae())}),Ae?.addEventListener("input",()=>{if(k=Ae.value,Ee+=1,x||ie>0){x="",me();const Ye=U.querySelector("#au-sphone-hint");Ye&&(Ye.textContent="");const gt=U.querySelector('[data-role="login-novcode-wrap"]');gt&&(gt.hidden=!0),P.close();const wt=U.querySelector('[data-act="send-sms"]');wt&&(wt.disabled=!1,wt.textContent="获取验证码")}(b.sphone||se)&&(delete b.sphone,se="",be("sphone"),ae())}),ze?.addEventListener("input",()=>{D=ze.value.replace(/\D/g,"").slice(0,6),ze.value=D,(b.scode||se)&&(delete b.scode,se="",be("scode"),ae())}),U.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ye=>{f=!f;const gt=Ye.currentTarget,wt=U.querySelector("#au-pwd");if(wt){const it=wt.selectionStart,Ke=wt.selectionEnd;wt.type=f?"text":"password",wt.focus({preventScroll:!0}),it!==null&&Ke!==null&&wt.setSelectionRange(it,Ke)}gt.setAttribute("aria-label",f?"隐藏密码":"显示密码"),gt.innerHTML=f?bn:vn}),U.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ye=tn(k);if(Ye){b={...b,sphone:Ye},be("sphone"),U.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete b.sphone,be("sphone");const gt=Rt(k),wt=++Ee,it=U.querySelector('[data-act="send-sms"]');it&&(it.disabled=!0,it.textContent="发送中…");try{const Ke=await t.sendVerificationCode({target:gt,purpose:"login"});if(C||wt!==Ee||Rt(k)!==gt)return;x=Ke.maskedTarget||fn(gt);const Ot=U.querySelector("#au-sphone-hint");Ot&&(Ot.textContent=`验证码已发送至 ${x}`);const $t=U.querySelector('[data-role="login-novcode-wrap"]');$t&&($t.hidden=!1),J(Ke.cooldownSeconds||60),it&&(it.disabled=!0,it.textContent=`${ie} 秒后重发`),U.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(Ke){if(C||wt!==Ee||Rt(k)!==gt)return;it&&(it.disabled=!1,it.textContent=x?"重新获取":"获取验证码"),se=Ke instanceof Error?Ke.message:"暂时无法发送验证码，请稍后再试。",ae()}}),U.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ye=>{Ce=1,Pe=(S?k:y).trim(),Le="",Te="",qe="",F=!1,N=!1,G={},X="",Fe(),T("reset",Ye.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Gr}</div>
            <h1 class="au-h1">登录</h1>
            ${v?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${uo}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${Y?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${o(Y)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${mn}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${v?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${v?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${v?"disabled":""}>注册</button>
              </p>
            </div>
          </main>
        </div>
        ${Jr()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,v&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",v,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",U=>{E=U.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async U=>{if(U.preventDefault(),!(H||typeof a!="function")){if(b={},se="",S){const W=tn(k);W&&(b.sphone=W),/^\d{6}$/.test(D.trim())||(b.scode="请输入 6 位验证码"),be("sphone"),be("scode")}else{if(!y.trim())b.id="请输入"+c;else if(m&&!Ii(y))b.id="请输入有效的电子邮箱";else if(h){const W=tn(y);W&&(b.id=W)}u||(b.pwd="请输入密码"),be("id"),be("pwd")}if(ae(),Object.keys(b).length>0){const W=Object.keys(b)[0];e.querySelector(`#au-${W}`)?.focus({preventScroll:!0});return}H=!0,ue();try{const W=await t.login({method:S?"sms":"password",account:Rt(S?k:y),...S?{smsCode:D.trim()}:{password:u},rememberMe:E});if(C)return;_(),a(W)}catch(W){if(C)return;H=!1,se=W instanceof Error?W.message:S?"验证码不正确或已过期":"账户或密码不正确",ue(),ae()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{v||(n?.onOpenRegister?(_(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(U=>{U.addEventListener("click",()=>{const W=U.dataset.mode;W&&j(W,!1)}),U.addEventListener("keydown",W=>{const re=S?"sms":"password",Ae=Qa.indexOf(re);W.key==="ArrowRight"?(W.preventDefault(),j(Qa[(Ae+1)%Qa.length],!0)):W.key==="ArrowLeft"?(W.preventDefault(),j(Qa[(Ae-1+Qa.length)%Qa.length],!0)):W.key==="Home"?(W.preventDefault(),j(Qa[0],!0)):W.key==="End"&&(W.preventDefault(),j(Qa[Qa.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",U=>{T("contact",U.currentTarget)}),nt(),ho(e),Me=tc(e),y.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Ei="请阅读并同意《隐私保护声明》和《使用条款》。",en=["join","apply"],Fn=1e3,lo=50,xs=60,br=110,Po=new WeakMap;function gu(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(Ao,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function xu(e){Po.get(e)?.()}function ku(e,t,a){Po.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,d=null,m=null,h=null,r=a.initialJoinReceipt??null,c=a.initialApplyReceipt??null,v="",S=!1,f=null;const w=(a.inviteToken??"").trim(),y=!!(a.isInviteRoute||w),u=a.currentSession??null;let k=!1,D=null,E=null,Y="",b="",se="",H="",x=0,ie=null,ye=0,Ee="",pe=!1,Ce=!1,Pe=zl(a.prefillCode??""),Le="",Te=!1,qe=0,F="",N="",G="",X="",de="",xe=!1,Ve=!1,ne="",R=0,Ze=null,Me=0,C="",P="",ee="",me="",Fe="",Xe="",_="",J="",Q="",fe=!1,ae="",be=0,O=null,A=0,ue=null,T={},te="",De=!1;const ct=el(e);function Je($){$.key==="Escape"&&l&&($.preventDefault(),it())}function nt(){R=0,Ze!==null&&(window.clearInterval(Ze),Ze=null)}function j(){be=0,O!==null&&(window.clearInterval(O),O=null)}function B(){x=0,ie!==null&&(window.clearInterval(ie),ie=null)}function U(){m?.(),m=null,h?.(),h=null}function W(){n=!0,f?.(),f=null,U(),ct.destroy(),nt(),j(),B(),ue!==null&&(window.clearTimeout(ue),ue=null),document.removeEventListener("keydown",Je),e.classList.remove("bare-login"),Po.get(e)===W&&Po.delete(e)}document.addEventListener("keydown",Je),Po.set(e,W);function re($){nt(),R=$,Ze=window.setInterval(()=>{R-=1,R<=0&&nt();const M=e.querySelector('[data-act="jn-send-code"]');M&&(M.disabled=R>0,M.textContent=R>0?`${R} 秒后重发`:ne?"重新获取":"获取验证码")},1e3)}function Ae($){j(),be=$,O=window.setInterval(()=>{be-=1,be<=0&&j();const M=e.querySelector('[data-act="ap-send-code"]');M&&(M.disabled=be>0,M.textContent=be>0?`${be} 秒后重发`:ae?"重新获取":"获取验证码")},1e3)}function ze(){const $=e.querySelector("#au-reg-ferr");if($)if(te){$.hidden=!1;const M=$.querySelector('[data-role="ferr-text"]');M&&(M.textContent=te)}else $.hidden=!0}function Ye($){const M=e.querySelector(`.au-field[data-f="${$}"]`),Z=e.querySelector(`#au-${$}`),ce=e.querySelector(`#au-${$}-err`),ve=T[$]??"";M?.classList.toggle("bad",!!ve),Z?.setAttribute("aria-invalid",ve?"true":"false"),ce&&(ce.textContent=ve)}function gt($,M){const Z=e.querySelector("form[data-reg-form] fieldset"),ce=e.querySelector('form[data-reg-form] button[type="submit"]');Z&&(Z.disabled=De),ce&&(ce.disabled=De,ce.innerHTML=De?`<span class="au-spinner" aria-hidden="true"></span><span>${o($)}</span>`:`<span>${o(M)}</span>`)}function wt($,M){ct.close(),i=M??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=$,$t(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function it(){if(!l)return;l=null,d=null,U(),$t();const $=i;i=null,$&&document.contains($)&&$.focus({preventScroll:!0})}function Ke(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Wo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Nl()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Ot(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Wo}</button>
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
    `}function $t(){const $=e.querySelector('[data-role="modal-host"]');if($){if(U(),!l){$.innerHTML="";return}$.innerHTML=l==="contact"?Qr():l==="withdraw_confirm"?Ot():Ke(),m=nc($.querySelector(".au-account-dlg")),h=ac($),$.querySelectorAll('[data-act="close-modal"]').forEach(M=>{M.addEventListener("click",()=>it())}),$.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",M=>{M.target===M.currentTarget&&it()}),$.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const M=d;d=null,l=null,U(),$t(),M?.()}),$.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!r||!t.withdrawJoinApplication||S)){l=null,U(),$t(),S=!0,te="",ge();try{if(await t.withdrawJoinApplication(r.requestId,r.withdrawToken),n)return;S=!1,r=null,X="",ne="",Me+=1,nt(),v="申请已撤回，修改信息并重新验证后即可再次提交。",ge()}catch(M){if(n)return;S=!1,te=M instanceof Error?M.message:"暂时无法撤回申请，请稍后再试。",ge()}}})}}function ft($,M,Z,ce){return`
      <div class="au-field au-consent-field ${T[ce]?"bad":""}" data-f="${ce}">
        <div class="au-check au-consent-row">
          <input id="${$}" type="checkbox" name="${M}" aria-labelledby="${$}-text" aria-describedby="au-${ce}-err" ${Z?"checked":""} aria-invalid="${T[ce]?"true":"false"}" />
          <span class="au-consent-text" id="${$}-text">
            <label class="au-consent-label" for="${$}">我已阅读并同意 PACOM </label>${Nl()}
          </span>
        </div>
        <p class="au-err" id="au-${ce}-err" aria-live="polite">${o(T[ce]??"")}</p>
      </div>
    `}async function ia($){const M=$.replace(/\D/g,"");if(M.length!==9){Le="",Te=!1,Wt();return}const Z=++qe;Te=!0,Le="",Wt();try{const ce=await t.resolveInviteCode(M);if(n||Z!==qe)return;Te=!1,ce.valid&&ce.organizationName?(Le=ce.organizationName,delete T.jn_code):(Le="",T.jn_code=ce.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ye("jn_code"),Wt()}catch(ce){if(n||Z!==qe)return;Te=!1,Le="",T.jn_code=ce instanceof Error?ce.message:"暂时无法核验邀请码，请稍后再试。",Ye("jn_code"),Wt()}}function Wt(){const $=e.querySelector('[data-role="jn-code-match"]'),M=e.querySelector('[data-role="jn-nocode-wrap"]');$&&(Le?($.hidden=!1,$.innerHTML=`${Pl}<span>目标机构：${o(Le)}</span>`):($.hidden=!0,$.innerHTML="")),M&&(M.hidden=!!Le)}function ta(){const $=`
      <span data-role="jn-nocode-wrap" ${Le?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,M=`
      <span data-role="jn-novcode-wrap" ${ne?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${v?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${uo}<span>${o(v)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${De?"disabled":""}>
          <div class="au-field ${T.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${$}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Pe)}" aria-invalid="${T.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${Le?"":"hidden"}>
              ${Le?`${Pl}<span>目标机构：${o(Le)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(T.jn_code??"")}</p>
          </div>

          <div class="au-field ${T.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(F)}" aria-invalid="${T.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(T.jn_name??"")}</p>
          </div>

          <div class="au-field ${T.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(N)}" aria-invalid="${T.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(T.jn_dept??"")}</p>
          </div>

          <div class="au-field ${T.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(G)}" aria-invalid="${T.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${R>0?"disabled":""}>
                ${R>0?`${R} 秒后重发`:ne?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(T.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${ne?`验证码已发送至 ${o(ne)}`:""}</p>
          </div>

          <div class="au-field ${T.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${M}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(X)}" aria-invalid="${T.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(T.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${T.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${po("au-jn-pwd-info","设置密码说明",Hi)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${xe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(de)}" aria-invalid="${T.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${xe?"隐藏密码":"显示密码"}">
                ${xe?bn:vn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(T.jn_pwd??"")}</p>
          </div>

          ${ft("au-jn_consent","jn_consent",Ve,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${te?"":"hidden"}>
            ${mn}
            <span data-role="ferr-text">${o(te)}</span>
          </div>

          <button type="submit" class="au-primary" ${De?"disabled":""}>
            ${De?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function ca(){const $=Bl(P),M=Ba(Q),Z=M>=Fn*.8?`${M} / ${Fn}`:"",ce=`
      <span data-role="ap-novcode-wrap" ${ae?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${De?"disabled":""}>
          <div class="au-field ${T.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${po("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(C)}" aria-invalid="${T.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(T.ap_org??"")}</p>
          </div>

          <div class="au-field ${T.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${P?"":"is-placeholder"}" aria-label="省份" aria-invalid="${T.ap_region?"true":"false"}">
                  <option value="" ${P?"":"selected"}>省份</option>
                  ${Yr.map(([ve])=>`<option value="${o(ve)}" ${P===ve?"selected":""}>${o(ve)}</option>`).join("")}
                </select>
                ${Tl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ee?"":"is-placeholder"}" aria-label="城市" ${P?"":"disabled"} aria-invalid="${T.ap_region?"true":"false"}">
                  <option value="" ${ee?"":"selected"}>城市</option>
                  ${$.map(ve=>`<option value="${o(ve)}" ${ee===ve?"selected":""}>${o(ve)}</option>`).join("")}
                </select>
                ${Tl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(T.ap_region??"")}</p>
          </div>

          <div class="au-field ${T.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(me)}" aria-invalid="${T.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(T.ap_name??"")}</p>
          </div>

          <div class="au-field ${T.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(Fe)}" aria-invalid="${T.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(T.ap_dept??"")}</p>
          </div>

          <div class="au-field ${T.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${po("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Xe)}" aria-invalid="${T.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(T.ap_email??"")}</p>
          </div>

          <div class="au-field ${T.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(_)}" aria-invalid="${T.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${be>0?"disabled":""}>
                ${be>0?`${be} 秒后重发`:ae?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(T.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${ae?`验证码已发送至 ${o(ae)}`:""}</p>
          </div>

          <div class="au-field ${T.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${ce}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(J)}" aria-invalid="${T.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(T.ap_sms??"")}</p>
          </div>

          <div class="au-field ${T.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${T.ap_overview?"true":"false"}">${o(Q)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(T.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${Z?"":"hidden"}>${o(Z)}</p>
          </div>

          ${ft("au-ap_consent","ap_consent",fe,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${te?"":"hidden"}>
            ${mn}
            <span data-role="ferr-text">${o(te)}</span>
          </div>

          <button type="submit" class="au-primary" ${De?"disabled":""}>
            ${De?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Xt(){const $=js(G);if($){T.jn_account=$,Ye("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete T.jn_account,Ye("jn_account");const M=Rt(G),Z=++Me,ce=e.querySelector('[data-act="jn-send-code"]');ce&&(ce.disabled=!0,ce.textContent="发送中…");try{const ve=await t.sendVerificationCode({target:M,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||Z!==Me||Rt(G)!==M)return;ne=ve.maskedTarget||fn(M);const Se=e.querySelector("#au-jn_account-hint");Se&&(Se.textContent=`验证码已发送至 ${ne}`);const Be=e.querySelector('[data-role="jn-novcode-wrap"]');Be&&(Be.hidden=!1),re(ve.cooldownSeconds||60),ce&&(ce.disabled=!0,ce.textContent=`${R} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(ve){if(n||Z!==Me||Rt(G)!==M)return;ce&&(ce.disabled=!1,ce.textContent=ne?"重新获取":"获取验证码"),te=ve instanceof Error?ve.message:"暂时无法发送验证码，请稍后再试。",ze()}}async function da(){const $=tn(_);if($){T.ap_phone=$,Ye("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete T.ap_phone,Ye("ap_phone");const M=Rt(_),Z=++A,ce=e.querySelector('[data-act="ap-send-code"]');ce&&(ce.disabled=!0,ce.textContent="发送中…");try{const ve=await t.sendVerificationCode({target:M,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||Z!==A||Rt(_)!==M)return;ae=ve.maskedTarget||fn(M);const Se=e.querySelector("#au-ap_phone-hint");Se&&(Se.textContent=`验证码已发送至 ${ae}`);const Be=e.querySelector('[data-role="ap-novcode-wrap"]');Be&&(Be.hidden=!1),Ae(ve.cooldownSeconds||60),ce&&(ce.disabled=!0,ce.textContent=`${be} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(ve){if(n||Z!==A||Rt(_)!==M)return;ce&&(ce.disabled=!1,ce.textContent=ae?"重新获取":"获取验证码"),te=ve instanceof Error?ve.message:"暂时无法发送验证码，请稍后再试。",ze()}}function ot($){const M=$.querySelector("#au-jn_code"),Z=$.querySelector("#au-jn_name"),ce=$.querySelector("#au-jn_dept"),ve=$.querySelector("#au-jn_account"),Se=$.querySelector("#au-jn_vcode"),Be=$.querySelector("#au-jn_pwd"),lt=$.querySelector("#au-jn_consent");M?.addEventListener("input",()=>{Pe=zl(M.value),M.value=Pe,(T.jn_code||te)&&(delete T.jn_code,te="",Ye("jn_code"),ze()),ia(Pe)}),Z?.addEventListener("input",()=>{F=Z.value,(T.jn_name||te)&&(delete T.jn_name,te="",Ye("jn_name"),ze())}),ce?.addEventListener("input",()=>{N=ce.value,T.jn_dept&&(delete T.jn_dept,Ye("jn_dept"))}),ve?.addEventListener("input",()=>{if(G=ve.value,Me+=1,ne||R>0){ne="",nt();const ut=$.querySelector("#au-jn_account-hint");ut&&(ut.textContent="");const et=$.querySelector('[data-role="jn-novcode-wrap"]');et&&(et.hidden=!0),ct.close();const $e=$.querySelector('[data-act="jn-send-code"]');$e&&($e.disabled=!1,$e.textContent="获取验证码")}(T.jn_account||te)&&(delete T.jn_account,te="",Ye("jn_account"),ze())}),Se?.addEventListener("input",()=>{X=Se.value.replace(/\D/g,"").slice(0,6),Se.value=X,(T.jn_vcode||te)&&(delete T.jn_vcode,te="",Ye("jn_vcode"),ze())}),Be?.addEventListener("input",()=>{de=Be.value,(T.jn_pwd||te)&&(delete T.jn_pwd,te="",Ye("jn_pwd"),ze())}),lt?.addEventListener("change",()=>{Ve=lt.checked,Ve&&T.jn_consent&&(delete T.jn_consent,Ye("jn_consent"))}),$.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",ut=>{xe=!xe;const et=ut.currentTarget;if(Be){const $e=Be.selectionStart,st=Be.selectionEnd;Be.type=xe?"text":"password",Be.focus({preventScroll:!0}),$e!==null&&st!==null&&Be.setSelectionRange($e,st)}et.setAttribute("aria-label",xe?"隐藏密码":"显示密码"),et.innerHTML=xe?bn:vn}),$.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",ut=>{const et=js(G);if(et){T.jn_account=et,Ye("jn_account"),ve?.focus({preventScroll:!0});return}if(!Ve){d=()=>{Ve=!0,lt&&(lt.checked=!0),delete T.jn_consent,Ye("jn_consent"),Xt()},wt("consent_ask",ut.currentTarget);return}Xt()}),$.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async ut=>{if(ut.preventDefault(),De)return;T={},te="",v&&(v="",$.querySelector('[data-role="jn-form-notice"]')?.remove());const et=Pe.replace(/\D/g,"");if(et.length!==9)T.jn_code="请输入 9 位机构邀请码";else if(!Le){const Qe=++qe;Te=!0;try{const kt=await t.resolveInviteCode(et);if(n||Qe!==qe)return;Te=!1,kt.valid&&kt.organizationName?(Le=kt.organizationName,Wt()):T.jn_code=kt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(kt){if(n||Qe!==qe)return;Te=!1,T.jn_code=kt instanceof Error?kt.message:"暂时无法核验邀请码，请稍后再试。"}}F.trim()?Ba(F.trim())>lo&&(T.jn_name=`姓名不超过 ${lo} 个字`):T.jn_name="请输入姓名",Ba(N.trim())>xs&&(T.jn_dept=`部门 / 职务不超过 ${xs} 个字`);const $e=js(G);$e&&(T.jn_account=$e),/^\d{6}$/.test(X.trim())||(T.jn_vcode="请输入 6 位验证码");const st=Ui(de);st&&(T.jn_pwd=st),Ve||(T.jn_consent=Ei);for(const Qe of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ye(Qe);if(ze(),Object.keys(T).length>0){const Qe=Object.keys(T)[0];$.querySelector(`#au-${Qe}`)?.focus({preventScroll:!0});return}De=!0,gt("正在提交…","注册并申请加入");try{if(r=await t.registerAndJoin({inviteCode:et,displayName:F.trim(),departmentTitle:N.trim()||void 0,account:Rt(G),verificationCode:X.trim(),password:de,consentAcceptedAt:new Date().toISOString()}),n)return;De=!1,ge()}catch(Qe){if(n)return;De=!1,te=Qe instanceof Error?Qe.message:"暂时无法提交申请，请稍后再试。",gt("正在提交…","注册并申请加入"),ze()}})}function ht($){ec($);const M=$.querySelector("#au-ap_org"),Z=$.querySelector("#au-ap_prov"),ce=$.querySelector("#au-ap_city"),ve=$.querySelector("#au-ap_name"),Se=$.querySelector("#au-ap_dept"),Be=$.querySelector("#au-ap_email"),lt=$.querySelector("#au-ap_phone"),ut=$.querySelector("#au-ap_sms"),et=$.querySelector("#au-ap_overview"),$e=$.querySelector("#au-ap_overview-count"),st=$.querySelector("#au-ap_consent");M?.addEventListener("input",()=>{C=M.value,(T.ap_org||te)&&(delete T.ap_org,te="",Ye("ap_org"),ze())}),Z?.addEventListener("change",()=>{P=Z.value,Z.classList.toggle("is-placeholder",!P);const Qe=Bl(P);ee=Qe.length===1?Qe[0]:"",ce&&(ce.disabled=!P,ce.innerHTML=`<option value="" ${ee?"":"selected"}>城市</option>`+Qe.map(kt=>`<option value="${o(kt)}" ${ee===kt?"selected":""}>${o(kt)}</option>`).join(""),ce.classList.toggle("is-placeholder",!ee)),P&&ee&&T.ap_region&&(delete T.ap_region,Ye("ap_region"))}),ce?.addEventListener("change",()=>{ee=ce.value,ce.classList.toggle("is-placeholder",!ee),P&&ee&&T.ap_region&&(delete T.ap_region,Ye("ap_region"))}),ve?.addEventListener("input",()=>{me=ve.value,(T.ap_name||te)&&(delete T.ap_name,te="",Ye("ap_name"),ze())}),Se?.addEventListener("input",()=>{Fe=Se.value,T.ap_dept&&(delete T.ap_dept,Ye("ap_dept"))}),Be?.addEventListener("input",()=>{Xe=Be.value,(T.ap_email||te)&&(delete T.ap_email,te="",Ye("ap_email"),ze())}),lt?.addEventListener("input",()=>{if(_=lt.value,A+=1,ae||be>0){ae="",j();const Qe=$.querySelector("#au-ap_phone-hint");Qe&&(Qe.textContent="");const kt=$.querySelector('[data-role="ap-novcode-wrap"]');kt&&(kt.hidden=!0),ct.close();const Lt=$.querySelector('[data-act="ap-send-code"]');Lt&&(Lt.disabled=!1,Lt.textContent="获取验证码")}(T.ap_phone||te)&&(delete T.ap_phone,te="",Ye("ap_phone"),ze())}),ut?.addEventListener("input",()=>{J=ut.value.replace(/\D/g,"").slice(0,6),ut.value=J,(T.ap_sms||te)&&(delete T.ap_sms,te="",Ye("ap_sms"),ze())}),et?.addEventListener("input",()=>{Q=et.value;const Qe=Ba(Q);$e&&(Qe>=Fn*.8?($e.textContent=`${Qe} / ${Fn}`,$e.hidden=!1):$e.hidden=!0),T.ap_overview&&Qe<=Fn&&(delete T.ap_overview,Ye("ap_overview"))}),st?.addEventListener("change",()=>{fe=st.checked,fe&&T.ap_consent&&(delete T.ap_consent,Ye("ap_consent"))}),$.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Qe=>{const kt=tn(_);if(kt){T.ap_phone=kt,Ye("ap_phone"),lt?.focus({preventScroll:!0});return}if(!fe){d=()=>{fe=!0,st&&(st.checked=!0),delete T.ap_consent,Ye("ap_consent"),da()},wt("consent_ask",Qe.currentTarget);return}da()}),$.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Qe=>{if(Qe.preventDefault(),De)return;T={},te="",C.trim()?Ba(C.trim())>br&&(T.ap_org=`机构名称不超过 ${br} 个字`):T.ap_org="请输入机构名称",(!P||!ee)&&(T.ap_region="请选择所在地区"),me.trim()?Ba(me.trim())>lo&&(T.ap_name=`姓名不超过 ${lo} 个字`):T.ap_name="请输入姓名",Ba(Fe.trim())>xs&&(T.ap_dept=`部门 / 职务不超过 ${xs} 个字`),mo(Xe)||(T.ap_email="请输入有效的电子邮箱");const kt=tn(_);kt&&(T.ap_phone=kt),/^\d{6}$/.test(J.trim())||(T.ap_sms="请输入 6 位短信验证码"),Ba(Q)>Fn&&(T.ap_overview=`项目概况不超过 ${Fn} 个字`),fe||(T.ap_consent=Ei);for(const Lt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ye(Lt);if(ze(),Object.keys(T).length>0){const Lt=Object.keys(T)[0],Nt=Lt==="ap_region"?P?"au-ap_city":"au-ap_prov":`au-${Lt}`;$.querySelector(`#${Nt}`)?.focus({preventScroll:!0});return}De=!0,gt("正在提交…","提交开通申请");try{if(c=await t.submitOrgApplication({organizationName:C.trim(),province:P,city:ee,contactName:me.trim(),departmentTitle:Fe.trim()||void 0,email:Rt(Xe),phone:Rt(_),smsCode:J.trim(),projectOverview:Q.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;De=!1,ge()}catch(Lt){if(n)return;De=!1,te=Lt instanceof Error?Lt.message:"暂时无法提交开通申请，请稍后再试。",gt("正在提交…","提交开通申请"),ze()}})}function He(){ct.close();const $=e.querySelector('[data-role="reg-body-host"]');if(!$)return;$.setAttribute("aria-labelledby","au-tab-"+s);const M=s==="join"?"register-join":"org-application",Z=t.authCapabilities.has(M)?"":`<div class="au-notice-soft au-form-notice" role="status">${uo}<span>${qs[M]}</span></div>`;s==="join"?($.innerHTML=Z+ta(),ot($)):($.innerHTML=Z+ca(),ht($))}function na($,M=!1){s===$||De||(s=$,T={},te="",v="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(Z=>{const ce=Z.dataset.tab===$;Z.setAttribute("aria-selected",String(ce)),Z.tabIndex=ce?0:-1,ce&&M&&Z.focus({preventScroll:!0})}),ho(e),He(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Pa(){if(c)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(c.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(c.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${Oo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(c.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(c.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const $=r;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o($.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o($.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o($.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Oo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o($.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o($.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${te?"":"hidden"}>
          ${mn}
          <span data-role="ferr-text">${o(te)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${S?"disabled":""}>${S?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function Wa($){B(),x=$,ie=window.setInterval(()=>{x-=1,x<=0&&B();const M=e.querySelector('[data-act="iv-send-sec"]');M&&(M.disabled=x>0,M.textContent=x>0?`${x} 秒后重发`:H?"重新获取":"获取验证码")},1e3)}function Sa($){return $.requiredSecondaryChannel!==void 0?$.requiredSecondaryChannel:Bc($.kind,$.role,$.targetChannel)}function At($){return Rt($).toLowerCase().replace(/[\s\-()]/g,"")}function Dt($,M){if(!$)return!1;const Z=At(M.targetValue);if(!Z)return!1;const ce=M.targetChannel==="email"?$.email:$.phone;return!!ce&&At(ce)===Z}async function Jt($){const M=$==="phone"?tn(b):mo(b)?"":"请输入有效的电子邮箱";if(M){T.iv_sec=M,Ye("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete T.iv_sec,Ye("iv_sec");const Z=Rt(b),ce=++ye,ve=e.querySelector('[data-act="iv-send-sec"]');ve&&(ve.disabled=!0,ve.textContent="发送中…");try{const Se=await t.sendVerificationCode({target:Z,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||ce!==ye||Rt(b)!==Z)return;H=Se.maskedTarget||fn(Z);const Be=e.querySelector("#au-iv_sec-hint");Be&&(Be.textContent=`验证码已发送至 ${H}`);const lt=e.querySelector('[data-role="iv-novcode-wrap"]');lt&&(lt.hidden=!1),Wa(Se.cooldownSeconds||60),ve&&(ve.disabled=!0,ve.textContent=`${x} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Se){if(n||ce!==ye||Rt(b)!==Z)return;ve&&(ve.disabled=!1,ve.textContent=H?"重新获取":"获取验证码"),te=Se instanceof Error?Se.message:"暂时无法发送验证码，请稍后再试。",ze()}}function Ta(){if(k)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(D&&D.status==="accepted"){const $e=D.kind==="owner",st=$e?"机构已完成开通":"邀请已被接受",Qe=u?`该${$e?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(D.organizationName)}</b>。`:`该${$e?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(D.organizationName)}</b>。`;return{title:`${st} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${st}</h1>
          <p class="au-lead">${Qe}</p>
          <button type="button" class="au-secondary" data-act="${u?"iv-back-ws":"back-login"}"><span>${u?"进入工作区":"前往登录"}</span></button>
        `}}if(E||!D||D.status!=="pending"){const $e=D?.kind==="owner",st=D?.organizationName?o(D.organizationName):"",Qe=D?.inviterName?o(D.inviterName):"机构管理员";let kt="邀请链接已失效",Lt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return E==="unavailable"?(kt="暂时无法核验邀请",Lt=o(qs.invitation)):E==="temporary"?(kt="暂时无法核验链接",Lt="暂时无法读取邀请信息，请稍后重试。"):D?.status==="expired"?(kt=$e?"开通链接已过期":"邀请链接已过期",Lt=$e?`开通${st?`<b>${st}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${st?`<b>${st}</b>的`:""}邀请链接已过期，请联系${Qe}重新发送。`):D?.status==="revoked"&&(kt=$e?"开通链接已撤销":"邀请已撤销",Lt=$e?`开通${st?`<b>${st}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${st?`<b>${st}</b>的`:""}邀请已被撤销，如需加入请联系${Qe}重新发送。`),{title:`${kt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${kt}</h1>
          <p class="au-lead">${Lt}</p>
          ${E==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${u?"iv-back-ws":"back-login"}"><span>${u?"返回工作区":"返回登录"}</span></button>
        `}}const $=D,M=$.kind==="owner",Z=M?"开通机构":"加入机构",ce=$.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",ve=$.targetChannel==="phone"?Ol($.targetValue):$.targetValue;if(u){if(Dt(u,$)){const kt=M?`<b>${o($.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`:`${o($.inviterName||"机构管理员")}邀请你以${o($.roleLabel||"成员")}身份加入<b>${o($.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`;return{title:`${Z} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${Z}</h1>
            <p class="au-lead">${kt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o($.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o($.roleLabel||(M?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(u.displayName)} ｜ ${o(ve)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${te?"":"hidden"}>
              ${mn}
              <span data-role="ferr-text">${o(te)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${De?"disabled":""}>
              ${De?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${M?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const $e=fn($.targetValue),st=u.email||(u.phone?Ol(u.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${M?`该开通链接面向 <b>${o($e)}</b> 开通${o($.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o($e)}</b> 加入${o($.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(u.displayName)}${st?` ｜ ${o(st)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o($e)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if($.accountExists){const $e=M?`<b>${o($.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`:`${o($.inviterName||"机构管理员")}邀请你以${o($.roleLabel||"成员")}身份加入<b>${o($.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`;return{title:`${Z} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Z}</h1>
          <p class="au-lead">${$e}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o($.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o($.roleLabel||(M?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(ve)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${M?"登录并开通":"登录并加入"}</span></button>
        `}}const Se=M?`<b>${o($.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`:`${o($.inviterName||"机构管理员")}邀请你以${o($.roleLabel||"成员")}身份加入<b>${o($.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o($.expiresAt)}</span>`,Be=M?"完成开通":"注册并加入",lt=Sa($),ut=M?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Rl}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${$.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(ve)}</span>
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
            <span class="au-lab-t">${ce}</span>
            <span class="au-lab-status">${Rl}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(ve)}</span>
          </div>
        </div>`,et=lt?(()=>{const $e=lt==="phone",st=$e?"手机号码":"电子邮箱",Qe=$e?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",kt=$e?"短信验证码":"邮件验证码",Lt=$e?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${T.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${st}</label>
                  ${po("au-iv-sec-info",`${st}说明`,[Qe])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${$e?"tel":"email"}" inputmode="${$e?"tel":"email"}" autocomplete="${$e?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(b)}" aria-invalid="${T.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${x>0?"disabled":""}>
                  ${x>0?`${x} 秒后重发`:H?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(T.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${H?`验证码已发送至 ${o(H)}`:""}</p>
            </div>

            <div class="au-field ${T.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${kt}</label>
                <span data-role="iv-novcode-wrap" ${H?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${Lt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(se)}" aria-invalid="${T.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(T.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${Z} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${Z}</h1>
        <p class="au-lead">${Se}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${De?"disabled":""}>
            ${ut}

            <div class="au-field ${T.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(Y)}" aria-invalid="${T.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(T.iv_name??"")}</p>
            </div>

            ${et}

            <div class="au-field ${T.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${po("au-iv-pwd-info","设置密码说明",Hi)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${pe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ee)}" aria-invalid="${T.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${pe?"隐藏密码":"显示密码"}">
                  ${pe?bn:vn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(T.iv_pwd??"")}</p>
            </div>

            ${ft("au-iv_consent","iv_consent",Ce,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${te?"":"hidden"}>
              ${mn}
              <span data-role="ferr-text">${o(te)}</span>
            </div>

            <button type="submit" class="au-primary" ${De?"disabled":""}>
              ${De?`<span class="au-spinner" aria-hidden="true"></span><span>${M?"正在开通…":"正在提交…"}</span>`:`<span>${Be}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Va(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{le(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{W(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!D)return;const et=`#invite?token=${encodeURIComponent(D.token)}`,$e=D.kind==="owner"?`登录后即可开通${D.organizationName}`:`登录后即可加入${D.organizationName}`;W(),a.onGoLoginForInvite?a.onGoLoginForInvite(D.targetValue,$e,et):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!D)return;const et=`#invite?token=${encodeURIComponent(D.token)}`,st=`请使用 ${fn(D.targetValue)} 登录以${D.kind==="owner"?"开通机构":"接受邀请"}`;W(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(et,st):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(De||!D)){De=!0,te="",ge();try{const et=await t.acceptInvitation({token:D.token});if(n)return;W(),a.onAuthenticated(et)}catch(et){if(n)return;De=!1,te=et instanceof Error?et.message:"暂时无法确认加入，请稍后再试。",ge()}}});const $=e.querySelector('form[data-reg-form="invite"]');if(!$||!D)return;const M=e.querySelector("#au-iv_name"),Z=e.querySelector("#au-iv_sec"),ce=e.querySelector("#au-iv_seccode"),ve=e.querySelector("#au-iv_pwd"),Se=e.querySelector("#au-iv_consent"),Be=D.kind==="owner",lt=Be?"完成开通":"注册并加入",ut=Sa(D);M?.addEventListener("input",()=>{Y=M.value,(T.iv_name||te)&&(delete T.iv_name,te="",Ye("iv_name"),ze())}),Z?.addEventListener("input",()=>{if(b=Z.value,ye+=1,H||x>0){H="",B();const et=e.querySelector("#au-iv_sec-hint");et&&(et.textContent="");const $e=e.querySelector('[data-role="iv-novcode-wrap"]');$e&&($e.hidden=!0),ct.close();const st=e.querySelector('[data-act="iv-send-sec"]');st&&(st.disabled=!1,st.textContent="获取验证码")}(T.iv_sec||te)&&(delete T.iv_sec,te="",Ye("iv_sec"),ze())}),ce?.addEventListener("input",()=>{se=ce.value.replace(/\D/g,"").slice(0,6),ce.value=se,(T.iv_seccode||te)&&(delete T.iv_seccode,te="",Ye("iv_seccode"),ze())}),ve?.addEventListener("input",()=>{Ee=ve.value,(T.iv_pwd||te)&&(delete T.iv_pwd,te="",Ye("iv_pwd"),ze())}),Se?.addEventListener("change",()=>{Ce=Se.checked,Ce&&T.iv_consent&&(delete T.iv_consent,Ye("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",et=>{if(!ut)return;const $e=ut==="phone"?tn(b):mo(b)?"":"请输入有效的电子邮箱";if($e){T.iv_sec=$e,Ye("iv_sec"),Z?.focus({preventScroll:!0});return}if(!Ce){d=()=>{Ce=!0,Se&&(Se.checked=!0),delete T.iv_consent,Ye("iv_consent"),Jt(ut)},wt("consent_ask",et.currentTarget);return}Jt(ut)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",et=>{pe=!pe;const $e=et.currentTarget;if(ve){const st=ve.selectionStart,Qe=ve.selectionEnd;ve.type=pe?"text":"password",ve.focus({preventScroll:!0}),st!==null&&Qe!==null&&ve.setSelectionRange(st,Qe)}$e.setAttribute("aria-label",pe?"隐藏密码":"显示密码"),$e.innerHTML=pe?bn:vn}),$.addEventListener("submit",async et=>{if(et.preventDefault(),De||!D)return;if(T={},te="",Y.trim()?Ba(Y.trim())>lo&&(T.iv_name=`姓名不超过 ${lo} 个字`):T.iv_name="请输入姓名",ut){const Qe=ut==="phone"?tn(b):mo(b)?"":"请输入有效的电子邮箱";Qe&&(T.iv_sec=Qe),/^\d{6}$/.test(se.trim())||(T.iv_seccode=ut==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const $e=Ui(Ee);$e&&(T.iv_pwd=$e),Ce||(T.iv_consent=Ei);const st=ut?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Qe of st)Ye(Qe);if(ze(),Object.keys(T).length>0){const Qe=Object.keys(T)[0];e.querySelector(`#au-${Qe}`)?.focus({preventScroll:!0});return}De=!0,gt(Be?"正在开通…":"正在提交…",lt);try{const Qe=await t.acceptInvitation({token:D.token,displayName:Y.trim(),password:Ee,consentAcceptedAt:new Date().toISOString(),...ut?{secondaryContact:Rt(b),secondaryVerificationCode:se.trim()}:{}});if(n)return;W(),a.onAuthenticated(Qe)}catch(Qe){if(n)return;De=!1,te=Qe instanceof Error?Qe.message:"暂时无法完成激活，请稍后再试。",gt(Be?"正在开通…":"正在提交…",lt),ze()}})}function oe($){$.querySelectorAll('[data-act="back-login"]').forEach(M=>{M.addEventListener("click",()=>{W(),a.onBackToLogin()})})}function je($){return`<div class="au-logo">${Gr}</div>${$}`}function ge(){f?.(),f=null,ct.close();let $="";if(r||c){const M=Pa();document.title=M.title,$=M.bodyHtml}else if(y){const M=Ta();document.title=M.title,$=M.bodyHtml}else document.title="注册 ｜ PACOM Station",$=`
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
            <main class="au-group">${je($)}</main>
          </div>
          ${Jr()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,oe(e),e.querySelectorAll('[data-act="open-contact"]').forEach(M=>{M.addEventListener("click",Z=>{wt("contact",Z.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",M=>{!r||!t.withdrawJoinApplication||S||wt("withdraw_confirm",M.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(M=>{M.addEventListener("click",()=>{const Z=M.dataset.copyVal??"";Z&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(Z).catch(()=>{}),M.classList.add("is-copied"),M.setAttribute("aria-label","已复制申请单号"),M.innerHTML=Kr,ue!==null&&window.clearTimeout(ue),ue=window.setTimeout(()=>{ue=null,M.classList.remove("is-copied"),M.setAttribute("aria-label","复制申请单号"),M.innerHTML=Oo},1800))})}),!r&&!c&&!y?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(M=>{M.addEventListener("click",()=>{const Z=M.dataset.tab;Z&&na(Z,!1)}),M.addEventListener("keydown",Z=>{const ce=en.indexOf(s);Z.key==="ArrowRight"?(Z.preventDefault(),na(en[(ce+1)%en.length],!0)):Z.key==="ArrowLeft"?(Z.preventDefault(),na(en[(ce-1+en.length)%en.length],!0)):Z.key==="Home"?(Z.preventDefault(),na(en[0],!0)):Z.key==="End"&&(Z.preventDefault(),na(en[en.length-1],!0))})}),He(),ho(e)):y&&!k&&Va(),f=tc(e)}function he(){const $=e.querySelector("main.au-group");if(!$)return;const M=Ta();document.title=M.title,$.innerHTML=je(M.bodyHtml),oe($),k||Va()}async function le($=!1){if(!(n||k)){k=!0,D=null,E=null,$?he():ge();try{const M=await t.getInvitationPreview(w);if(n)return;gu(M,w)?(D=M,Y=M.prefillName??""):E="temporary"}catch(M){if(n)return;if(!t.authCapabilities.has("invitation"))E="unavailable";else{const Z=M&&typeof M=="object"&&"status"in M?M.status:void 0,ce=M&&typeof M=="object"&&"code"in M?M.code:void 0;E=Z===410||Z===404&&ce==="NOT_FOUND"?"invalid":"temporary"}}if(k=!1,he(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!u&&D?.status==="pending"&&!D.accountExists){const M=Sa(D),Z=Y.trim()?M?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(Z)?.focus({preventScroll:!0})}else if($){const M=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");M?.tagName==="H1"&&(M.tabIndex=-1),M?.focus({preventScroll:!0})}}}}y&&w&&!r&&!c?le():(ge(),!y&&!r&&!c&&Pe.replace(/\D/g,"").length===9&&(ia(Pe),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Iu(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function ju(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{qs as A,Uc as F,Oc as P,zc as a,Oa as b,yu as c,wu as d,xu as e,Su as f,$u as g,un as h,Iu as i,Ie as j,bu as k,Hc as l,ku as m,El as n,ju as p,yr as r,wa as s,hu as u,sa as w};
