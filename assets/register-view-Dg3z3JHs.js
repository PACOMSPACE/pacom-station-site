import{P as $r,m as El,R as Mo,n as Nn,k as bo,l as Mc,a as Uo,r as _c,v as Fc,o as Dc,p as Pc,q as Tc,s as Bc,B as ca,t as Rc,M as Bo,z as zc,h as Fi,c as Oc,g as Nc}from"./contracts-q6v24Htv.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();function pn(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function wr(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Ea(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function _a(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function Ki(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(_a(a,e,t).map(y=>y.id)),r=n.filter(y=>y.floorId===e&&(!l||i.has(y.deviceId))),u=new Set(r.map(y=>y.id));return{alarms:r,orders:s.filter(y=>y.floorId===e&&(!l||(y.deviceId?i.has(y.deviceId):!!(y.alarmId&&u.has(y.alarmId)))))}}function Hc(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function Ra(e,t){const a=e.projects.filter(y=>t.allowedProjectIds.includes(y.id)),n=new Set(a.map(y=>y.id)),s=e.buildings.filter(y=>n.has(y.projectId)&&t.allowedBuildingIds.includes(y.id)),l=new Set(s.map(y=>y.id)),i=e.floors.filter(y=>l.has(y.buildingId)&&t.allowedFloorIds.includes(y.id)),r=new Set(i.map(y=>y.id)),u=e.zones.filter(y=>r.has(y.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(y.id)));return{projects:a,buildings:s,floors:i,zones:u,...e.projectSpaces?{projectSpaces:Hc(e,t)}:{}}}const _s={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Uc="密码登录尚未接通。",Wc=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Vc(e){const t=Wc.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Zc=new Set($r.filter(e=>e!=="password-username"));function Eu(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Zc;const a=new Set(t.split(",").map(n=>n.trim()));return new Set($r.filter(n=>a.has(n)))}let Di;function Lu(e){Di=e}const aa={get persistent(){return Di?.persistent??globalThis.localStorage},get tab(){return Di?.tab??globalThis.sessionStorage}};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function hi(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const Ro=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Wo(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function Pi(e,t){const a=Ro(e.names.at(-1));if(a===t)return!0;const n=Wo(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Wo(a))}function Gc(e,t){const a=e.names.slice(0,-1).map(Ro);function n(l){let i=t;for(const r of l){if(!i.startsWith(r))return!1;i=i.slice(r.length).replace(/^\//,"")}return Pi(e,i)}function s(l){let i=t;for(const r of[...l].reverse()){if(!i.endsWith(r))return!1;i=i.slice(0,-r.length).replace(/\/$/,"")}return Pi(e,i)}return a.some((l,i)=>{const r=a.slice(i);return n(r)||s(r)})}function Kc(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Wo(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function Yc(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(y=>Pi(y,n));if(s.length)return s;const l=e.filter(y=>Gc(y,n));if(l.length)return l;const i=a.join(""),r=y=>Ro(y.names.at(-1)),u=e.some(y=>y.level==="floor")?Kc(a):[];return e.filter(y=>{const p=r(y),c=y.names.slice(0,-1).map(Ro),m=c.join("");function h(f){const I=f.indexOf(c[0]??""),g=c[1];return I>=0&&g?f.every(($,C)=>C===I||(/^\d+$/.test($)?g===$:g.includes($))):f.every($=>/^\d+$/.test($)?c.includes($):m.includes($))}if(a.includes(p)&&h(a.filter(f=>f!==p)))return!0;if(u.length){if(y.level==="floor")return u.some(f=>(y.floorNumber===f.number||Wo(p)===f.number)&&h(f.parents));if(Wo(i)!==void 0)return!1}const S=Ro(y.place??"");return p.includes(i)||S&&S.includes(i)?!0:a.length>1&&a.some(f=>p.includes(f)||S.includes(f))&&a.every(f=>p.includes(f)||m.includes(f)||S.includes(f))})}const Xc={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Jc(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function je(e,t=16,a=""){const n=Jc(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Xc[e]}</svg>`}const Ws="pacom.web.spaceScope.v1";function Qc(){try{if(aa.tab){const e=aa.tab.getItem(Ws);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let Fs;function an(){return Fs??=Qc()}function $a(e){Fs=e;try{aa.tab&&aa.tab.setItem(Ws,JSON.stringify(e))}catch{}return Fs}function ed(){try{return!!aa.tab.getItem(Ws)}catch{return!1}}function Ll(){Fs={level:"all-projects"};try{aa.tab&&aa.tab.removeItem(Ws)}catch{}}function Yi(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function oa(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function td(e){const t=Ra(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(I=>({key:"project:"+I.id,names:[I.name],level:"project",place:[I.province,I.city,I.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(I=>[I.id,I.name])),l=new Map(t.buildings.map(I=>[I.id,{key:["building",I.projectId,I.id].join(":"),names:[s.get(I.projectId),I.name],parent:"project:"+I.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),r=a==="floor"?[...t.floors].sort((I,g)=>+(g.kind==="roof")-+(I.kind==="roof")||Number(hi(g))-Number(hi(I))).map(I=>{const g=l.get(I.buildingId);return{key:"floor:"+g.key.slice(9)+":"+I.id,names:[...g.names,I.name],parent:g.key,level:"floor",floorNumber:hi(I),alarm:i.has(I.id)}}):[],u={key:"all",level:"all",names:["全部项目"]},y=[],p=new Map;if(e.includeProjectSpaces&&a!=="project")for(const I of t.projectSpaces??[]){const g="space:"+I.id,$=[s.get(I.projectId),I.name];y.push({key:g,names:$,parent:"project:"+I.projectId,level:"building"}),p.set(g,{projectId:I.projectId,id:I.id});for(const C of I.kind==="shared-underground"?I.floors:[]){const b="space-floor:"+C.id;y.push({key:b,names:[...$,C.name],parent:g,level:"floor",floorNumber:String(C.level)}),p.set(b,{projectId:I.projectId,id:I.id,floorId:C.id})}}const c=[u,...n,...a==="project"?[]:l.values(),...r,...y],m=new Map(c.map(I=>[I.key,I])),h=new Map;for(const I of c){if(!I.parent)continue;const g=h.get(I.parent);g?g.push(I):h.set(I.parent,[I])}const S=e.scope??an();let f=oa(S);return a==="project"&&S.level!=="all-projects"&&(f="project:"+S.projectId),a==="building"&&S.level==="floor"&&(f=["building",S.projectId,S.buildingId].join(":")),{choices:c,byKey:m,children:h,spaceTargets:p,roots:[u,...n],selected:m.get(f)??u,granularity:a,projectCount:n.length}}function yi({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Sr(e,t){const a=c=>c.names.at(-1);function n(c,m=""){const h=c.key===e.selected.key,S=e.children.has(c.key),f=c.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",I=S?`<span class="pacom-space-chevron" aria-hidden="true">${je("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${h?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(c.key)}" aria-current="${h}" tabindex="-1"${S?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(c))}${f}</span>${m?"<small>"+o(m)+"</small>":""}</span>${I}
    </button></div>`}function s(c,m,h){const S=h?o(a(h)):"项目",f=c==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回楼宇列表">${je("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${c}" data-pane-path="${o(h?.key??"root")}" ${t.column===c?"data-shown":""}>
      <div class="pacom-space-pop-label">${f}<span role="heading" aria-level="2">${S}</span></div>${m.map(I=>n(I)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let r,u=!0;if(t.query.trim()){const c=Yc(e.choices,t.query),m={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},h=c[0]?.level,S=c.length&&c.every(g=>e.spaceTargets.has(g.key)&&g.level==="building")?"项目直属空间":h&&c.every(g=>g.level===h)?m[h]:"搜索结果",f=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";r=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${c.length?S+" "+c.length:f}</div>
      ${c.map(g=>n(g,g.names.slice(0,-1).join(" / ")||(g.place&&!a(g).includes(t.query.trim())?g.place:""))).join("")}</div>`;const I=e.byKey.get(t.searchRoot??"");if(!I)return r;u=I.level==="project"}else r=s("project",e.roots);if(!l||!e.children.has(l.key))return r;const y=u?s("building",e.children.get(l.key),l):"",p=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return r+y+p}function ad(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((r,u)=>u<n.length-1?`<span class="pacom-path-muted">${o(r)}</span>`:o(r)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${je("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${je("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${je("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Sr(t,a)}</div></div>`:""}
    </div>`}function $o(){let e,t,a=!1,n=!1,s=!1,l=!1,i,r,u=null,y="",p;const c=new Map;let m,h=!1,S;function f(I){I?.querySelectorAll("[data-pane-path]").forEach(g=>{g.getClientRects().length&&c.set(g.dataset.panePath,g.scrollTop)})}return{deferWhileComposing(I){return!h||!r?.isConnected?!1:(S=I,!0)},render(I){m?.abort(),i=void 0,h=!1,S=void 0;const g=typeof document>"u"?null:document.activeElement,$=a&&I.isOpen?r:void 0;u&&g===u&&!I.isOpen&&(n=!0),$?f($):c.clear();const C=$?.querySelector("[data-search-results]")?.scrollTop??0;if(c.set("results",C),y="",g&&$?.contains(g)){const b=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(W=>g.hasAttribute(W));y=b?"["+b+'="'+CSS.escape(g.getAttribute(b)??"")+'"]':"[data-global-space-search]"}return r=void 0,p=a&&I.isOpen&&typeof HTMLInputElement<"u"&&g instanceof HTMLInputElement&&g.hasAttribute("data-global-space-search")?[g.selectionStart??0,g.selectionEnd??0]:void 0,e=td(I),!a||!I.isOpen?t=yi(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...yi(e),query:t.query}),a=I.isOpen,ad(I,e,t)},bind(I,g){const $=I.querySelector("button.pacom-path-trigger");u=$,n&&$&&($.focus({preventScroll:!0}),n=!1),$?.addEventListener("pointerdown",B=>{l=B.pointerType==="mouse"}),$?.addEventListener("click",B=>{B.stopPropagation(),s=B.detail===0,g.onToggle()});function C(B){g.onPick($a(Yi(B.key)))}const b=I.querySelector('[data-role="global-space-pop"]');if(I.querySelectorAll("[data-global-space-pick]").forEach(B=>{b?.contains(B)||B.addEventListener("click",L=>{L.stopPropagation();const te=e.byKey.get(B.dataset.globalSpacePick);te&&(i?.(!1),C(te))})}),!a||!$)return;const W=b?.querySelector("[data-global-space-search]"),U=b?.querySelector(".pacom-space-pop-cols");if(!b||!W||!U)return;r=b,b.toggleAttribute("data-keyboard-focus",s),m=new AbortController;const{signal:T}=m;function G(){h=!1;const B=S;S=void 0,B&&queueMicrotask(()=>{I.isConnected&&B()})}function q(B=!1){T.aborted||(m?.abort(),i=void 0,a=!1,r=void 0,g.onDismiss(),G(),b.remove(),$.setAttribute("aria-expanded","false"),B&&$.focus({preventScroll:!0}))}i=q,b.addEventListener("pointerdown",()=>{s=!1,b.removeAttribute("data-keyboard-focus")});const E=b.querySelector("[data-clear-space-search]"),re=e.children.size?e.granularity==="floor"&&e.choices.some(B=>B.level==="floor")?3:2:1,Be=window.matchMedia("(any-hover: hover)");function fe(){const B=$.getBoundingClientRect(),L=window.visualViewport,te=L?.width??innerWidth,xe=L?.height??innerHeight,Se=L?.offsetLeft??0,Ge=L?.offsetTop??0;if(B.bottom<=Ge||B.top>=Ge+xe||B.right<=Se||B.left>=Se+te){q();return}const D=Math.max(0,te-16),ee=U.children.length,ae=D<520,ge=Math.min(D,!ae&&re>1?520:400),oe=Math.max(Se+8,Math.min(B.left,Se+te-8-ge)),ye=Math.min(Se+te-8-oe,400+(re-1)*240),O=re>1?Math.min(240,Math.max(140,(ye-400)/(re-1))):0,A=Math.min(400,ye-O*(re-1)),me=ae?ge:A+O*(ee-1),P=Ge+xe-B.bottom-14,ne=B.top-Ge-14,Fe=P<220&&ne>P;b.toggleAttribute("data-narrow",ae),b.toggleAttribute("data-stacked",ae&&(Be.matches||l)),b.toggleAttribute("data-up",Fe),U.dataset.columns=String(ee),U.style.setProperty("--pacom-picker-first",A+"px"),U.style.setProperty("--pacom-picker-child",O+"px"),U.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((Fe?ne:P)-W.parentElement.offsetHeight)/re))+"px"),b.style.width=me+"px",b.style.maxHeight=Math.max(0,Fe?ne:P)+"px";const pt=(!L||L.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");b.style.left=pt?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${ge+8}px))`:oe+"px",b.style.top=(Fe?B.top-6-b.offsetHeight:B.bottom+6)+"px";const Qe=new Set(Array.from(U.children).filter(it=>it.getClientRects().length).map(it=>it.dataset.panePath));U.querySelectorAll("[aria-expanded]").forEach(it=>{it.setAttribute("aria-expanded",String(Qe.has(it.dataset.globalSpacePick)))})}function be(B=U){return[...B.querySelectorAll(".pacom-space-pop-item")].filter(L=>L.getClientRects().length)}function Ie(B,L=!1,te=!0){if(!B||(U.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(D=>{D.tabIndex=-1}),B.tabIndex=0,L&&B.focus({preventScroll:!0}),!te))return;const xe=B.closest(".pacom-space-pop-col"),Se=B.getBoundingClientRect(),Ge=xe.getBoundingClientRect();Se.top<Ge.top?xe.scrollTop+=Se.top-Ge.top:Se.bottom>Ge.bottom&&(xe.scrollTop+=Se.bottom-Ge.bottom)}function De(){for(const B of U.querySelectorAll(".pacom-space-pop-col")){const L=c.get(B.dataset.panePath??"results");L!==void 0&&(B.scrollTop=L)}}function Oe(B=!1,L){f(b);const te=document.activeElement,xe=te?.closest("[data-global-space-pick]"),Se=U.contains(te),Ge=document.createElement("template");Ge.innerHTML=Sr(e,t);const D=Array.from(Ge.content.children);for(const[oe,ye]of D.entries()){const O=U.children[oe];O?O.dataset.panePath!==ye.dataset.panePath||O.dataset.query!==ye.dataset.query?O.replaceWith(ye):O.toggleAttribute("data-shown",ye.hasAttribute("data-shown")):U.append(ye)}for(;U.children.length>D.length;)U.lastElementChild.remove();for(const oe of U.querySelectorAll("[data-global-space-pick]")){const ye=oe.dataset.globalSpacePick===e.selected.key;oe.setAttribute("aria-current",String(ye)),oe.closest(".pacom-space-choice").classList.toggle("is-active",ye)}E.hidden=!t.query,fe(),De();const ee=be(),ae=L&&ee.find(oe=>oe.dataset.globalSpacePick===L)||B&&ee.find(oe=>oe.closest("[data-shown]"))||ee.find(oe=>oe===xe)||ee.find(oe=>oe.getAttribute("aria-current")==="true")||ee[0],ge=B||Se&&!U.contains(document.activeElement);Ie(ae,ge,ge)}function Me(B,L,te){const xe=e.children.has(B.key);if(!xe&&te!=="hover")return;const Se=!!L.closest("[data-search-results]"),Ge=te==="confirm"?void 0:Se?xe?B.key:void 0:t.searchRoot;let D=t.project,ee=t.building,ae=t.column;if(B.level==="project"||B.level==="all")D=xe?B.key:"",(te!=="hover"||D!==t.project||Ge!==t.searchRoot)&&(ee="",ae=xe?"building":"project");else if(B.level==="building")D=B.parent,ee=xe?B.key:"",ae=xe?"floor":"building";else if(Se&&te==="hover")D="",ee="",ae="project";else return;te==="hover"&&D===t.project&&ee===t.building&&ae===t.column&&Ge===t.searchRoot||(te==="confirm"&&(W.value=t.query=""),Object.assign(t,{project:D,building:ee,column:ae,searchRoot:Ge}),Oe(te!=="hover",te==="confirm"?B.key:void 0))}function F(B){const L=e.byKey.get(B.dataset.globalSpacePick);if(!L)return;const te=e.spaceTargets.get(L.key);if(te){!te.floorId&&e.children.has(L.key)?Me(L,B,"confirm"):(q(!0),g.onProjectSpace?.(te.id,te.floorId));return}if(e.children.has(L.key)){const xe=e.selected.key!==L.key||oa(an())!==L.key;e.selected=L,Me(L,B,"confirm"),xe&&C(L)}else n=!0,q(!0),C(L)}function N(B){const L=B==="project"?t.project:t.building;L===t.searchRoot&&(t.searchRoot=void 0),t.column=B,t.building="",B==="project"&&(t.project=""),Oe(!0,L)}let K,Q;function Pe(){clearTimeout(Q),K=void 0}b.addEventListener("pointermove",B=>{if(B.pointerType!=="mouse"||B.buttons||h)return;l||(l=!0,!Be.matches&&b.hasAttribute("data-narrow")&&fe());const L=B.target.closest("[data-global-space-pick]")??void 0;L!==K&&(Pe(),L&&(K=L,Q=setTimeout(()=>{const te=e.byKey.get(L.dataset.globalSpacePick);!T.aborted&&L.isConnected&&L.matches(":hover")&&te&&Me(te,L,"hover")},120)))}),b.addEventListener("pointerleave",Pe),b.addEventListener("pointerdown",Pe),T.addEventListener("abort",Pe,{once:!0}),b.showPopover?.(),fe();const Le=be();if(Ie(Le.find(B=>B.getAttribute("aria-current")==="true")??Le[0]),De(),y){const B=b.querySelector(y);B?.matches(".pacom-space-pop-item")&&B.getClientRects().length?Ie(B,!0):(B?.getClientRects().length?B:W).focus({preventScroll:!0})}p&&W.setSelectionRange(...p);function Te(){!h&&t.query!==W.value&&(Pe(),t={...yi(e),query:W.value},Oe())}W.addEventListener("compositionstart",()=>{h=!0}),W.addEventListener("compositionend",()=>{G(),Te()}),W.addEventListener("input",Te),b.addEventListener("click",B=>{B.stopPropagation();const L=B.target.closest("button");if(!L)return;if(L.hasAttribute("data-close-space"))return q(!0);if(L.hasAttribute("data-clear-space-search")){W.value="",Te(),W.focus();return}const te=L.dataset.spaceBack;if(te==="project"||te==="building")return N(te);L.hasAttribute("data-global-space-pick")&&F(L)}),b.addEventListener("keydown",B=>{if(Pe(),B.isComposing||h||B.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(B.key)&&(s=!0,b.setAttribute("data-keyboard-focus","")),B.key==="Escape"||B.key==="Tab"&&B.shiftKey&&B.target===W){B.preventDefault(),B.stopPropagation(),q(!0);return}const L=B.target;if(L===W){if(B.key==="Enter"&&t.query.trim()){const ae=be(U.querySelector("[data-search-results]")??U);ae.length===1&&(B.preventDefault(),F(ae[0]));return}if(B.key!=="ArrowDown"&&B.key!=="ArrowUp")return}const te=L.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),xe=L.closest(".pacom-space-pop-col");if(B.key==="ArrowRight"&&te){const ae=e.byKey.get(te.dataset.globalSpacePick);ae&&e.children.has(ae.key)&&(B.preventDefault(),Me(ae,te,"right"));return}if(B.key==="ArrowLeft"&&xe&&!xe.hasAttribute("data-search-results")){const ae=xe.dataset.spaceColumn==="floor"?"building":xe.dataset.spaceColumn==="building"?"project":void 0;ae&&(B.preventDefault(),N(ae));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(B.key))return;const Se=be(xe??U);if(!Se.length)return;B.preventDefault();const Ge=te?Se.indexOf(te):-1,D=Se.length-1,ee=B.key==="Home"?0:B.key==="End"?D:B.key==="ArrowDown"?Math.min(D,Ge+1):Ge<0?D:Math.max(0,Ge-1);Ie(Se[ee],!0)});const ie=B=>{B.target instanceof Node&&!b.contains(B.target)&&!$.contains(B.target)&&q()};document.addEventListener("focusin",ie,{signal:T}),document.addEventListener("pointerdown",ie,{capture:!0,signal:T});const ce=()=>{if(fe(),!T.aborted&&!be().some(B=>B.tabIndex===0)){const B=be();Ie(B.find(L=>L.getAttribute("aria-current")==="true")??B[0],!!U.contains(document.activeElement))}};window.addEventListener("resize",ce,{signal:T}),document.addEventListener("transitionend",B=>{!b.contains(B.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(B.propertyName)&&ce()},{capture:!0,signal:T}),window.visualViewport?.addEventListener("resize",ce,{signal:T}),window.visualViewport?.addEventListener("scroll",fe,{signal:T}),document.addEventListener("scroll",B=>{b.contains(B.target)||fe()},{capture:!0,signal:T});const V=new IntersectionObserver(B=>{B.some(L=>!L.isIntersecting)&&q()});V.observe($);const _e=new MutationObserver(()=>{b.isConnected||m?.abort()});_e.observe(I.ownerDocument.body,{childList:!0,subtree:!0}),T.addEventListener("abort",()=>{_e.disconnect(),V.disconnect()},{once:!0})}}}function nd(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,r)=>{const u=t.get(i);if(u&&u.expiresAt>Date.now())return u.promise;const y={promise:r(),expiresAt:1/0};return t.set(i,y),y.promise.then(()=>{y.expiresAt=Date.now()+a},()=>{t.get(i)===y&&t.delete(i)}),y.promise};return{adapter:new Proxy(e,{get(i,r,u){if(r==="subscribeFloorEvents")return(p,c,m,h)=>i.subscribeFloorEvents(p,S=>((S.type==="telemetry.updated"||S.type==="device.connectivity")&&t.delete(`getFloorDevices:${p}`),S.type==="alarm.changed"&&(t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`)),c(S)),()=>{t.delete(`getFloorDevices:${p}`),t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`),m?.()},h);if(r==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(r==="getFloorDevices")return p=>s(`getFloorDevices:${p}`,()=>i.getFloorDevices(p));if(r==="listAlarms")return p=>s(`listAlarms:${p}`,()=>i.listAlarms(p));if(r==="listWorkOrders")return p=>s(`listWorkOrders:${p}`,()=>i.listWorkOrders(p));const y=Reflect.get(i,r,u);if(typeof y=="function"){const p=String(r),c=p.startsWith("get")||p.startsWith("list")||p.startsWith("subscribe")||p.startsWith("preview");return(...m)=>{c||n();const h=y.apply(i,m);return!c&&h instanceof Promise?h.finally(n):h}}return y}}),clear:n}}const Vo=new WeakMap;function Ds(e,t){const a=document.activeElement,n=a&&Vo.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function xr(e){const t=Vo.get(e);Vo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function od(e){if(e){e.addEventListener("pointerdown",()=>{Vo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>xr(e),0)})}}function Qa(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,Vo.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,xr(e),s(l)}),e.addEventListener("input",s)}const kr=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",sd=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Cl=365,id=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function Ir(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function Ps(e){return e.id||JSON.stringify(e.dataset)}function Xi(e){const t=new Map;for(const a of e.querySelectorAll(kr)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:Ps(s.parentElement),bounds:Ir(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?Ps(l):void 0,scrollLeft:a.scrollLeft})}return t}function ho(e,t=Xi(e)){for(const a of e.querySelectorAll(kr)){const n=a.querySelector(id);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(h=>Ps(h)===s.focused)?.focus({preventScroll:!0})),!s||s.button===Ps(n))continue;l.getAnimations?.().forEach(m=>m.cancel());const i=s.bounds,r=Ir(l,a);if(!i.width||!r.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const u=i.x-r.x,y=i.y-r.y,p=r.width-i.width-u,c=r.height-i.height-y;l.animate(sd.map(([m,h])=>({offset:m/Cl,left:u*(1-h)+"px",right:p*(1-h)+"px",top:y*(1-h)+"px",bottom:c*(1-h)+"px"})),{duration:Cl,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),r=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:r})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const ql=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Al(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function ld(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(ql))(s.scrollLeft||s.scrollTop)&&n.set(Al(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(ql)){const i=n.get(Al(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Ma={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function za(e,t,a){const n=Ma[t],s=JSON.stringify(a.scrollContext??[]),l=ld(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Xi(e):new Map,r=document.activeElement,u=r?.closest('[role="tablist"]'),y=u&&e.contains(u)?{label:u.getAttribute("aria-label"),index:[...u.querySelectorAll(jr)].indexOf(r)}:void 0,p=r?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(r),c=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const m=e.querySelector(`#${t}-content`);m&&(m.dataset.scrollKey=s,l?.(m)),rd(e,y),ho(e,i);const h=e.querySelector(".pacom-unified-rail"),S=h?.querySelector('[aria-current="true"]');h?.addEventListener("focusin",f=>{f.target instanceof HTMLElement&&Ts(h,f.target,!0)}),h&&S&&(p&&S.focus({preventScroll:!0}),Ts(h,S,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function Ts(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),r=a?parseFloat(getComputedStyle(e).paddingLeft):0,u=(y,p,c,m)=>y<c?y-c:Math.max(0,p-m);if(n){const y=l.left+e.clientLeft;e.scrollLeft+=u(i.left,i.right,y+r,y+e.clientWidth-r)}if(s){const y=l.top+e.clientTop;e.scrollTop+=u(i.top,i.bottom,y+r,y+e.clientHeight-r)}}const jr='button[role="tab"]:not(:disabled)';function rd(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(jr)],s=u=>n.forEach(y=>{y.tabIndex=y===u?0:-1}),l=n.find(u=>u.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),r=i&&n[t.index]||l;s(r),r&&(i&&r.focus({preventScroll:!0}),Ts(a,r)),a.addEventListener("focusout",u=>{(!(u.relatedTarget instanceof Node)||!a.contains(u.relatedTarget))&&s(n.find(y=>y.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",u=>{const y=n.indexOf(u.target);if(y<0||u.altKey||u.ctrlKey||u.metaKey)return;let p;switch(u.key){case"ArrowLeft":p=(y+n.length-1)%n.length;break;case"ArrowRight":p=(y+1)%n.length;break;case"Home":p=0;break;case"End":p=n.length-1;break;default:return}u.preventDefault(),s(n[p]);const c=n[p];c&&(c.focus({preventScroll:!0}),Ts(a,c))})}}const $i=["org_admin","project_admin","operator","space_user"],cd=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function vt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function wi(e){return e?e.slice(0,16).replace("T"," "):"—"}function bs(e){return e==="deployment"?"系统部署":"运行设置"}async function dd(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,r=a.scope.canViewAuditLogs,u=i||a.role==="operator",y=a.scope.deploymentAccess==="project-directory",p=!y&&a.role!=="space_user";let c="profile";const m=t.mode==="live";let h=[],S=[],f=[],I={state:"loaded"},g={state:"loaded"},$={state:"loaded"};function C(_e,B){const{status:L,detail:te}=Ea(_e);return L==="forbidden"?{state:"forbidden",message:`无权查看${B}（403）`}:{state:"error",message:`${B}加载失败：${te}`}}let b="",W="all",U="all",T="all",G=!1,q=!1,E="",re=a.displayName,Be=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",fe=m?"":"138-0013-8072",be="",Ie="";const De={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Oe(_e){const[B,L,te,xe]=await Promise.allSettled([_e?t.getSession():Promise.resolve(null),p?t.listOrgMembers():Promise.resolve([]),u?t.listOverrides():Promise.resolve([]),r?t.listAuditLogs():Promise.resolve([])]);L.status==="fulfilled"?(h=L.value,I={state:"loaded"}):(h=[],I=C(L.reason,"成员列表")),te.status==="fulfilled"?(S=te.value,g={state:"loaded"}):(S=[],g=C(te.reason,"限时提权记录")),xe.status==="fulfilled"?(f=xe.value,$={state:"loaded"}):(f=[],$=C(xe.reason,"审计日志")),_e&&B.status==="fulfilled"&&B.value&&(a=B.value,n(B.value))}async function Me(){await Oe(!0),ce()}await Oe(!1);function F(){const _e=["profile"];return p&&_e.push("members","roles"),u&&_e.push("overrides"),r&&_e.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${_e.map(B=>{const L=De[B],te=B==="overrides"?S.filter(xe=>xe.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${c===B}" data-anav="${B}">
                  ${je(L.icon,16)}
                  <span>${L.label}</span>
                  ${te>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${te}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function N(){return c==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':c==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':c==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function K(){const _e=a.scope.activeOverrides.filter(L=>L.status==="active"),B=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${vt(a.roleLabel)}</span>
        </div>
        ${m?`<div class="pacom-settings-card" data-role="profile-readonly">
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
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${vt(re)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${vt(Be)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${vt(fe)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${vt(B)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${vt(y?"按云平台授权查看项目和空间目录。":El[a.role])}</span>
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
              ${y?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${_e.length>0?_e.map(L=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${vt(bs(L.module))}（${L.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${vt(L.approvedBy)} ｜ 到期时间：${vt(wi(L.expiresAt))} ｜ 事由：${vt(L.reason)}</span>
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
    `}function Q(){if(I.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${vt(I.message??"成员列表加载失败")}</div>`;const _e=b.trim().toLowerCase(),B=h.filter(L=>W!=="all"&&L.role!==W?!1:_e?`${L.displayName} ${L.email} ${L.roleLabel} ${L.scopeSummary}`.toLowerCase().includes(_e):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${vt(b)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${W==="all"?"selected":""}>全部角色（${h.length}）</option>
            ${$i.map(L=>`<option value="${L}" ${W===L?"selected":""}>${vt(Mo[L])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${B.length} / ${h.length} 人</span>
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
              ${B.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':B.map(L=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${vt(L.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${vt(L.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${vt(L.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${L.role==="org_admin"||L.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${vt(L.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${vt(L.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${L.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${L.status==="active"?"正常":L.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function Pe(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${$i.map(_e=>{const B=I.state==="loaded"?h.filter(L=>L.role===_e).length+" 人":I.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${vt(Mo[_e])}</span>
                  <span class="pacom-setting-desc">${vt(El[_e])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${B}</span>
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
                ${cd.map(_e=>`
                  <tr>
                    <td><strong style="font-weight:450;">${vt(_e.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${_e.org_admin.tone}">${vt(_e.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${_e.project_admin.tone}">${vt(_e.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${_e.operator.tone}">${vt(_e.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${_e.space_user.tone}">${vt(_e.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Le(){return g.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${vt(g.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${S.filter(B=>B.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${S.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${S.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:S.map(B=>`
                          <tr>
                            <td><strong style="font-weight:450;">${vt(B.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${vt(bs(B.module))}</span></td>
                            <td>
                              <div>${B.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${vt(wi(B.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${vt(B.approvedBy)}</div>
                              <div class="pacom-row-sub">${vt(B.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${B.status==="active"?"pacom-badge--online":B.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${B.status==="active"?"生效中":B.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${B.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${vt(B.id)}">提前收回</button>`:`<span class="pacom-row-sub">${B.revokedBy?`${vt(B.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Te(){if($.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${vt($.message??"审计日志加载失败")}</div>`;const _e=f.filter(B=>{if(U==="success"&&B.result!=="success"||U==="denied"&&B.result==="success")return!1;if(T!=="all"){const L=`${B.action} ${B.target}`.toLowerCase();if(T==="control"&&!L.includes("control")&&!L.includes("scene")||T==="alarm"&&!L.includes("alarm")&&!L.includes("work")||T==="deploy"&&!L.includes("deploy")&&!L.includes("plan")&&!L.includes("hardware")&&!L.includes("project")&&!L.includes("building")&&!L.includes("floor")&&!L.includes("zone")||T==="settings"&&!L.includes("settings")||T==="override"&&!L.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${T==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${T==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${T==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${T==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${T==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${T==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${U==="all"}" data-audit-filter="all">全部（${f.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${U==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${U==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${_e.length} 条只读记录</span>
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
              ${_e.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':_e.map(B=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${vt(B.action)}</div>
                            ${B.detail?`<div class="pacom-row-sub">${vt(B.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${vt(B.target)}</code></td>
                          <td>
                            <div>${vt(B.actor)}</div>
                            <div class="pacom-row-sub">${vt(Mo[B.role]??B.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${vt(wi(B.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${B.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${B.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function ie(){const _e=[];if(G&&l){const B=a.role==="org_admin"?$i:["project_admin","operator","space_user"];_e.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${E?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${vt(E)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${B.map(L=>`<option value="${L}" ${L==="space_user"?"selected":""}>${vt(Mo[L])}</option>`).join("")}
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
        </div>`)}if(q&&i){const B=h.filter(L=>L.role==="operator");_e.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${E?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${vt(E)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${B.length===0?'<option value="">暂无运营人员</option>':B.map(L=>`<option value="${vt(L.userId)}">${vt(L.displayName)}（${vt(L.email)}）</option>`).join("")}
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
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${B.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return _e.join("")}function ce(){const _e=De[c],B=N();za(e,"account",{scrollContext:[c],menu:F(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${vt(a.roleLabel)}</span>`,dialogs:ie(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${B?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${_e.label}</h2>
                  <p class="pacom-unified-subtitle">${_e.subtitle}</p>
                </div>
                ${B?`<div class="pacom-unified-head-actions">${B}</div>`:""}
              </div>
              ${be?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${vt(be)}</span></div>`:""}
              ${Ie?`<div class="pacom-alert-banner">${vt(Ie)}</div>`:""}
              ${c==="profile"?K():c==="members"?Q():c==="roles"?Pe():c==="overrides"?Le():Te()}
            </div>
          </div>`}),V()}function V(){e.querySelectorAll("[data-anav]").forEach(B=>{B.addEventListener("click",()=>{c=B.dataset.anav??"profile",be="",Ie="",ce()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",B=>{B.preventDefault();const L=new FormData(B.currentTarget);re=String(L.get("displayName")??"").trim()||a.displayName,Be=String(L.get("jobTitle")??"").trim()||Be,fe=String(L.get("phone")??"").trim()||fe,be=`已保存个人资料：${re}（${Be}）｜ ${fe}`,ce()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{G=!0,q=!1,E="",ce()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{q=!0,G=!1,E="",ce()}),e.querySelectorAll("[data-close-modals]").forEach(B=>{B.addEventListener("click",()=>{G=!1,q=!1,E="",ce()})}),e.querySelectorAll("[data-modal-scrim]").forEach(B=>{B.addEventListener("click",L=>{L.target===B&&(G=!1,q=!1,E="",ce())})});const _e=e.querySelector("[data-member-search]");Qa(_e,B=>{const L=B.currentTarget,te=L.selectionStart??L.value.length;b=L.value,ce();const xe=e.querySelector("[data-member-search]");xe&&(xe.focus(),xe.setSelectionRange(te,te))}),e.querySelector("[data-role-filter]")?.addEventListener("change",B=>{W=B.currentTarget.value,ce()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async B=>{B.preventDefault(),E="",Ie="";const L=B.currentTarget;if(L.inert)return;const te=new FormData(L);L.inert=!0;try{const xe=await t.inviteOrgMember(String(te.get("email")??""),String(te.get("role")));G=!1,E="",be=`已向 ${xe.email} 发送「${xe.roleLabel}」邀请。`,await Me()}catch(xe){if(E=xe instanceof Error?xe.message:String(xe),L.isConnected){const Se=L.querySelector('[data-role="account-modal-error"]'),Ge=Se??document.createElement("div");Ge.className="pacom-alert-banner",Ge.setAttribute("role","alert"),Ge.setAttribute("data-role","account-modal-error"),Ge.textContent=E,Se||L.querySelector(".dep-modal-body")?.prepend(Ge)}}finally{L.inert=!1,E&&L.isConnected&&L.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async B=>{B.preventDefault(),E="",Ie="";const L=B.currentTarget;if(L.inert)return;const te=new FormData(L);L.inert=!0;try{const xe=await t.grantOverride({targetUserId:String(te.get("targetUserId")??""),module:String(te.get("module")??"deployment"),durationHours:Number(te.get("durationHours")??8),reason:String(te.get("reason")??"")});q=!1,E="",be=`已为「${xe.targetUserName}」开启「${bs(xe.module)}」${xe.durationHours} 小时限时修改权，到期自动收回。`,await Me()}catch(xe){if(E=xe instanceof Error?xe.message:String(xe),L.isConnected){const Se=L.querySelector('[data-role="account-modal-error"]'),Ge=Se??document.createElement("div");Ge.className="pacom-alert-banner",Ge.setAttribute("role","alert"),Ge.setAttribute("data-role","account-modal-error"),Ge.textContent=E,Se||L.querySelector(".dep-modal-body")?.prepend(Ge)}}finally{L.inert=!1,E&&L.isConnected&&L.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(B=>{B.addEventListener("click",async()=>{const L=B.dataset.revokeOverride;if(L){Ie="";try{const te=await t.revokeOverride(L);be=`已提前收回「${te.targetUserName}」的「${bs(te.module)}」限时修改权。`,await Me()}catch(te){Ie=te instanceof Error?te.message:String(te),ce()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(B=>{B.addEventListener("click",()=>{U=B.dataset.auditFilter??"all",ce()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",B=>{T=B.currentTarget.value??"all",ce()})}ce()}function Ji(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Er(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!Ji(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Lr(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(r=>[r.targetId,r])).size!==t.results.length||t.results.some(r=>!n.includes(r.targetId)||!Number.isFinite(Date.parse(r.recordedAt))||!["queued","confirmed","failed"].includes(r.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(r=>r.status==="confirmed").length,i=t.results.filter(r=>r.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function Cr(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function lo(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function Bs(e){return e.status==="degraded"||e.status==="disconnected"}function pd(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function ln(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function Vs(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function en(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const Mn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},ud={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},md={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function fd(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function gd(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Si(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function vd(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let r=Ra(await t.getSpatialTree(),a.scope);function u(te){return te.level==="floor"?r.floors.some(xe=>xe.id===te.floorId)?te:{level:"all-projects"}:te.level==="building"?r.buildings.some(xe=>xe.id===te.buildingId)?te:{level:"all-projects"}:te.level==="project"?r.projects.some(xe=>xe.id===te.projectId)?te:{level:"all-projects"}:{level:"all-projects"}}let y=u(an());const p=r.floors.find(te=>te.id===n.get("floor")),c=r.buildings.find(te=>te.id===p?.buildingId);(s||l)&&p&&c&&(y={level:"floor",projectId:c.projectId,buildingId:c.id,floorId:p.id});const m=$o();let h=!1,S=[],f=[],I=[],g=l?"workorders":"alarms",$="all",C="all",b="all",W=t.mode==="demo"?"impact":"time",U=!1,T="",G=s,q=l,E=null,re=null,Be="resolved";const fe=new Set,be=new Map,Ie=new Map,De=new Set,Oe=new Map,Me=new Map;let F=0,N=!1,K="loaded",Q="loaded",Pe=[],Le="",Te="";function ie(te){if(te.level==="floor")return r.floors.some(xe=>xe.id===te.floorId)?[te.floorId]:[];if(te.level==="building")return r.buildings.some(xe=>xe.id===te.buildingId)?r.floors.filter(xe=>xe.buildingId===te.buildingId).map(xe=>xe.id):[];if(te.level==="project"){if(!r.projects.some(Se=>Se.id===te.projectId))return[];const xe=new Set(r.buildings.filter(Se=>Se.projectId===te.projectId).map(Se=>Se.id));return r.floors.filter(Se=>xe.has(Se.buildingId)).map(Se=>Se.id)}return r.floors.map(xe=>xe.id)}function ce(te){const xe=Me.get(te.id);if(xe)return xe;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:te.assigneeId??"",tasks:[],history:[]};const Se=te.id.match(/(\d+)$/),Ge=`WO-2026-${Se?Se[1]:te.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,D={estCost:"¥ 450",actualCost:te.status==="closed"?"¥ 380":"--",cmmsNo:Ge,assigneeGroup:"暖通运维组",tasks:[{id:`${te.id}-t1`,label:"核查设备供电与现场指示灯状态",done:te.status!=="open"},{id:`${te.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:te.status==="resolved"||te.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:te.createdAt?te.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${Ge}）`}]};return Me.set(te.id,D),D}async function V(){const te=++F,xe=ie(y);if(K="loaded",Q="loaded",Pe=[],xe.length===0){N=!1,S=[],f=[],I=[],fe.clear(),L();return}const Se=[],Ge=[],D=[],ee=[];let ae=0,ge=0,oe=0,ye=0,O=0,A=0;for(let P=0;P<xe.length;P+=4){const ne=await Promise.all(xe.slice(P,P+4).map(async Fe=>{const[pt,Qe,it]=await Promise.allSettled([t.listAlarms(Fe),t.listWorkOrders(Fe),t.getFloorDevices(Fe)]);return{fid:Fe,aRes:pt,wRes:Qe,dRes:it}}));if(te!==F)return;for(const{fid:Fe,aRes:pt,wRes:Qe,dRes:it}of ne){const k=r.floors.find(ue=>ue.id===Fe),H=[(k?r.buildings.find(ue=>ue.id===k.buildingId):void 0)?.name,k?.name].filter(Boolean).join(" ")||Fe,Z=Ki(Fe,a.scope,it.status==="fulfilled"?it.value:[],pt.status==="fulfilled"?pt.value:[],Qe.status==="fulfilled"?Qe.value:[]);if(a.scope.allowedZoneIds?.length&&it.status==="rejected"){const ue=Ea(it.reason);ue.status==="forbidden"?(ge++,O++):(oe++,A++),ee.push(`${H} 无法核实功能区的设备范围：${ue.detail}`);continue}if(pt.status==="fulfilled")ae+=1,Se.push(...Z.alarms);else{const ue=Ea(pt.reason);ue.status==="forbidden"?ge+=1:oe+=1,ee.push(`${H} 告警：${ue.status==="forbidden"?"无权查看（403）":ue.detail}`)}if(Qe.status==="fulfilled")ye+=1,Ge.push(...Z.orders);else{const ue=Ea(Qe.reason);ue.status==="forbidden"?O+=1:A+=1,ee.push(`${H} 工单：${ue.status==="forbidden"?"无权查看（403）":ue.detail}`)}if(it.status==="fulfilled")D.push(..._a(it.value,Fe,a.scope));else{const ue=Ea(it.reason);ee.push(`${H} 设备资料：${ue.status==="forbidden"?"无权查看（403）":ue.detail}`)}}}if(te!==F)return;N=!1,S=Se,f=Ge,I=D,Pe=ee,K=ge+oe===0?"loaded":ae>0?"partial":oe===0?"forbidden":"error",Q=O+A===0?"loaded":ye>0?"partial":A===0?"forbidden":"error";const me=new Set(S.filter(P=>P.status==="active"&&!be.has(P.id)).map(P=>P.id));for(const P of Array.from(fe))me.has(P)||fe.delete(P);f.forEach(P=>ce(P)),L()}function _e(te){if(!te)return{name:"楼层通用",zone:"当前范围",dev:null};const xe=I.find(D=>D.id===te)??null;if(!xe)return{name:te,zone:"当前范围",dev:null};const Se=xe.logicalZoneId?r.zones.find(D=>D.id===xe.logicalZoneId)?.name??md[xe.logicalZoneId]:void 0,Ge=r.floors.find(D=>D.id===xe.floorId)?.name??"当前楼层";return{name:xe.name,zone:Se??Ge,dev:xe}}async function B(te){const xe=_e(te.deviceId).dev;if(!xe){Oe.set(te.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${te.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),G=te.id,L();return}if(xe.connectivity==="offline"){Oe.set(te.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${xe.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),G=te.id,L();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Oe.set(te.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),G=te.id,L();return}try{if(De.has(te.id))return;De.add(te.id);const Se=Ie.get(te.id),Ge=Se??{requestId:`ftt-alm-${te.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:xe.projectId,floorId:xe.floorId,objectId:xe.id,deviceIds:[xe.id]},D=Se&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Se.requestId,Se):await t.runDeploymentDiagnostic(Ge);if(Lr(Ge,D,t.mode).waiting){Ie.set(te.id,Ge),Oe.set(te.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+Ge.requestId]}),S.some(oe=>oe.id===te.id)&&L();return}Ie.delete(te.id);const ae=D.results.find(oe=>oe.targetId===xe.id),ge=ae?.status==="confirmed";Oe.set(te.id,{verdict:ge?"pass":"fail",summary:ge?`自检通过（PASS）：「${xe.name}」已收到网关诊断确认回执（${D.requestId}）。`:`自检未通过（FAIL）：「${xe.name}」诊断状态 ${ae?.status??"failed"}（${ae?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${D.requestId}（模式：${D.mode}）`,`2. 设备回执状态：${ae?.status??"failed"}${ae?.message?` ｜ ${ae.message}`:""}`]})}catch(Se){Oe.set(te.id,{verdict:"fail",summary:`单机自检请求失败：${Se instanceof Error?Se.message:String(Se)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{De.delete(te.id)}S.some(Se=>Se.id===te.id)&&(G=te.id,L())}function L(){if(h&&m.deferWhileComposing(L))return;const te=S.filter(O=>O.status==="active"&&!be.has(O.id)),xe=f.filter(O=>!ce(O).cancelled&&(O.status==="open"||O.status==="assigned"||O.status==="in_progress")),Se=new Set(S.filter(O=>O.status==="acknowledged").map(O=>O.id)).size,Ge=S.filter(O=>be.has(O.id)).length,D=T.trim().toLowerCase(),ee=S.filter(O=>{const A=be.has(O.id);if($==="snoozed"){if(!A)return!1}else if($==="active"){if(O.status!=="active"||A)return!1}else if($==="acknowledged"){if(O.status!=="acknowledged")return!1}else if(A)return!1;if(b!=="all"&&O.severity!==b)return!1;if(!D)return!0;const me=_e(O.deviceId);return`${O.title} ${O.message} ${me.name} ${me.zone} ${O.deviceId}`.toLowerCase().includes(D)}),ae=new Map;for(const O of ee){const A=_e(O.deviceId),me=A.dev?.hardwareBinding?.gatewayId,P=me?I.find(Qe=>Qe.id===me&&Qe.floorId===O.floorId):void 0,ne=U?me?`gw:${O.projectId}:${O.floorId}:${me}`:`dev:${O.projectId}:${O.floorId}:${O.deviceId}`:O.id,Fe=me?`根因网关：${P?.name??me}`:`根因设备：${A.name}`,pt=ae.get(ne)??{rootLabel:Fe,items:[]};pt.items.push(O),ae.set(ne,pt)}const ge=Array.from(ae.values());W==="impact"&&ge.sort((O,A)=>Si(A.items[0]).costYuan-Si(O.items[0]).costYuan);const oe=f.filter(O=>{const A=ce(O);if(C==="cancelled"){if(!A.cancelled)return!1}else if(A.cancelled||C==="open"&&(O.status==="resolved"||O.status==="closed")||C==="resolved"&&O.status!=="resolved"||C==="closed"&&O.status!=="closed")return!1;if(!D)return!0;const me=_e(O.deviceId);return`${O.title} ${O.description} ${O.id} ${A.cmmsNo} ${me.name}`.toLowerCase().includes(D)});za(e,"alarms",{scrollContext:[g,y],body:`
          <div class="pacom-workspace-tools">
            ${m.render({placement:"content",tree:r,session:a,scope:y,alarmFloorIds:te.map(O=>O.floorId),isOpen:h})}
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
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${je("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${g==="alarms"}" data-main-tab="alarms">实时告警${N?"":K==="loaded"?`（${S.length-Ge}）`:K==="partial"?`（${S.length-Ge}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${g==="workorders"}" data-main-tab="workorders">运维工单${N?"":Q==="loaded"?`（${f.length}）`:Q==="partial"?`（${f.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${N?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${g==="alarms"&&$==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${K==="forbidden"?"无权查看":K==="error"?"加载失败":`${te.length}<span class="pacom-kpi-unit">条${K==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${g==="workorders"&&C==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${Q==="forbidden"?"无权查看":Q==="error"?"加载失败":`${xe.length}<span class="pacom-kpi-unit">单${Q==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${g==="alarms"&&$==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${K==="loaded"||K==="partial"?`${Se}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${Le?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Le)}</span></div>`:""}
          ${Pe.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${K==="partial"||Q==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(Pe.slice(0,3).join("；"))}${Pe.length>3?` 等 ${Pe.length} 项`:""}</div>`:""}
          ${Te?`<div class="pacom-alert-banner">${o(Te)}</div>`:""}

          ${g==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(T)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${b==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${b==="critical"?"selected":""}>严重</option>
                      <option value="major" ${b==="major"?"selected":""}>重要</option>
                      <option value="minor" ${b==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${W==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${W==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${$==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${$==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${$==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${$==="snoozed"}" data-status-pill="snoozed">已忽略（${Ge}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${fe.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${fe.size}）</button>`:""}
                    <span class="pacom-row-sub">${K==="forbidden"?"无权查看":K==="error"?"加载失败":`共 ${ge.length} 项${K==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${K==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':K==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ie(y).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':ge.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${ge.map(O=>{const A=O.items[0],me=ud[A.severity]??{label:A.severity,cls:"pacom-badge--neutral"},P=_e(A.deviceId),ne=t.mode==="demo"?gd(A):null,Fe=(Date.now()-Date.parse(A.triggeredAt))/6e4,pt=Si(A),Qe=G===A.id,it=be.get(A.id),k=!!it,R=fe.has(A.id),H=Oe.get(A.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(A.id)}" data-check-alarm="${o(A.id)}" ${R?"checked":""} ${!i||A.status!=="active"||k?"disabled":""} aria-label="选择 ${o(A.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${me.cls}">${o(me.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(A.title)}</span>
                                      ${U?`<span class="pacom-badge pacom-badge--accent">${o(O.rootLabel)}${O.items.length>1?` ｜ 影响 ${O.items.length} 项`:""}</span>`:""}
                                      ${H?`<span class="pacom-badge ${H.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(H.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(A.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(P.name)}</div>
                                    <div class="pacom-row-sub">${o(P.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(pt.costLabel)}</div><div class="pacom-row-sub">${o(pt.comfortLabel)}</div>`:o(A.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${ne?o(ne.duration):A.status!=="resolved"&&Number.isFinite(Fe)&&Fe>=0?`${Math.floor(Fe)} 分钟`:"暂无数据"}</div>
                                    ${ne?`<div class="pacom-row-sub" style="color:${ne.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(ne.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${k?"pacom-badge--neutral":A.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${k?`忽略 ${o(it?.duration)}`:A.status==="active"?"待处理":A.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${k?`<button class="pacom-btn" data-unsnooze="${o(A.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${A.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(A.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${A.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(A.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(A.id)}">${Qe?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Qe?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(fd(A))}
                                            </div>
                                            ${it?`<div class="pacom-info-banner">忽略周期：${o(it.duration)} ｜ 原因备注：${o(it.reason)}</div>`:""}
                                            ${H?`
                                                <div class="pacom-banner ${H.verdict==="pass"?"pacom-banner--ok":H.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(H.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${H.steps.map(Z=>`<span>${o(Z)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(A.id)}</code> ｜ 设备编号 <code>${o(A.deviceId)}</code> ｜ 关联工单 ${o(A.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(A.id)}">${Ie.has(A.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!k&&A.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(A.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(A.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(A.deviceId)}" data-device-floor="${o(A.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&E===A.id?`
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
              ${(()=>{const O=q?f.find(A=>A.id===q)??null:null;if(O){const A=_e(O.deviceId),me=ce(O),P=!!(!i||me.cancelled||O.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(O.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(O.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?me.cmmsNo:O.id)}</span>
                        ${me.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(O.id)}" data-wo-status="${o(O.id)}" aria-label="更新工单状态" ${P?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(ne=>`<option value="${ne}" ${O.status===ne?"selected":""}>${Mn[ne]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${me.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${re===O.id?`
                        <form data-close-wo-form="${o(O.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Mn[Be]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(O.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(A.name)}</span><span>负责人</span><span>${o(O.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(O.createdAt)}</span><span>更新时间</span><span>${o(O.updatedAt)}</span></div>
                      ${O.deviceId?`<button class="pacom-btn" data-locate-home="${o(O.deviceId)}" data-device-floor="${o(O.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(O.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${me.tasks.map(ne=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(ne.id)}" data-wo-task="${o(O.id)}" data-task-id="${o(ne.id)}" ${ne.done?"checked":""} ${P?"disabled":""} />
                                    <span>${o(ne.label)}</span>
                                  </span>
                                  ${ne.unit?`<span class="pacom-row-sub">实测：${o(ne.reading??"--")} ${o(ne.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${me.history.map(ne=>`<span>• <span class="pacom-row-sub">${o(ne.at)}</span> — ${o(ne.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(O.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(me.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(A.name)}（${o(A.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(me.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(me.estCost)} / 实际 ${o(me.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(me.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(me.solution??"待完单填写")}</span>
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
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(T)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${C==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${C==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${C==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${C==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${C==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${oe.length} 条工单</span>
                  </div>
                  ${oe.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${oe.map(A=>{const me=_e(A.deviceId),P=ce(A),ne=!!(!i||P.cancelled||A.status==="closed");return`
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
                                        <select class="pacom-select" name="woStatusList-${o(A.id)}" data-wo-status="${o(A.id)}" aria-label="更新工单状态" ${ne?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Fe=>`<option value="${Fe}" ${A.status===Fe?"selected":""}>${Mn[Fe]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${P.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(A.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${re===A.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(A.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Mn[Be]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
    `}),m.bind(e,{onToggle:()=>{h=!h,L(),h&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{h=!1},onPick:O=>{y=O,S=[],f=[],I=[],N=!0,fe.clear(),G=null,q=null,E=null,re=null,Le="",Te="",L(),V()}}),e.querySelectorAll("[data-main-tab]").forEach(O=>{O.addEventListener("click",()=>{g=O.dataset.mainTab??"alarms",Le="",L()})}),e.querySelectorAll("[data-kpi-filter]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.kpiFilter;Le="",A==="workorders"?(g="workorders",C=C==="open"?"all":"open"):(A==="active"||A==="acknowledged")&&(g="alarms",$=$===A?"all":A),L()})}),e.querySelectorAll("[data-status-pill]").forEach(O=>{O.addEventListener("click",()=>{$=O.dataset.statusPill??"all",L()})}),e.querySelectorAll("[data-wo-pill]").forEach(O=>{O.addEventListener("click",()=>{C=O.dataset.woPill??"all",L()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{Le="",V()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{U=!U,L()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",O=>{b=O.currentTarget.value,L()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",O=>{W=O.currentTarget.value??"impact",L()});const ye=e.querySelector("[data-alarm-search]");Qa(ye,O=>{const A=O.currentTarget,me=A.selectionStart??A.value.length;T=A.value,L();const P=e.querySelector("[data-alarm-search]");P&&(P.focus(),P.setSelectionRange(me,me))}),e.querySelectorAll("[data-check-alarm]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const A=O.dataset.checkAlarm;A&&(O.checked?fe.add(A):fe.delete(A),L())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Te="";const O=new Set(S.filter(me=>me.status==="active"&&!be.has(me.id)).map(me=>me.id)),A=Array.from(fe).filter(me=>O.has(me));if(A.length===0){fe.clear(),L();return}try{for(const me of A)await t.acknowledgeAlarm(me,"告警中心批量确认");fe.clear(),Le=`已批量确认 ${A.length} 条告警。`,await V()}catch(me){Te=me instanceof Error?me.message:String(me),L()}}),e.querySelectorAll("[data-expand-alarm]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.expandAlarm??null;G=G===A?null:A,E=null,L(),A&&e.querySelector(`[data-expand-alarm="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.expandWo??null;q=q===A?null:A,L(),A&&e.querySelector(`[data-expand-wo="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(O=>{O.addEventListener("click",()=>{const A=S.find(me=>me.id===O.dataset.runFtt);A&&B(A)})}),e.querySelectorAll("[data-open-snooze]").forEach(O=>{O.addEventListener("click",()=>{i&&(E=O.dataset.openSnooze??null,L())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{E=null,L()}),e.querySelectorAll("[data-snooze-form]").forEach(O=>{O.addEventListener("submit",A=>{if(A.preventDefault(),!i)return;const me=O.dataset.snoozeForm;if(!me)return;const P=new FormData(O),ne=String(P.get("duration")??"24h"),Fe=String(P.get("reason")??"").trim()||"现场核查中";be.set(me,{duration:ne,reason:Fe}),fe.delete(me),E=null,Le=`已限时忽略该告警（${ne} ｜ ${Fe}），可在「已忽略」页签中随时恢复。`,L()})}),e.querySelectorAll("[data-unsnooze]").forEach(O=>{O.addEventListener("click",()=>{if(!i)return;const A=O.dataset.unsnooze;A&&(be.delete(A),Le="已恢复该告警的实时监控。",L())})}),e.querySelectorAll("[data-go-ts]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-locate-home]").forEach(O=>{O.addEventListener("click",()=>{const A=O.dataset.locateHome??"",me=O.dataset.deviceFloor;window.location.hash=A&&me?`#home?${new URLSearchParams({floor:me,device:A})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;Te="";const A=O.dataset.markActioned;try{await t.acknowledgeAlarm(A,"现场自处理完成（Mark Actioned）"),fe.delete(A),Le="已确认该告警并记录现场处理说明。",await V()}catch(me){Te=me instanceof Error?me.message:String(me),L()}})}),e.querySelectorAll("[data-to-wo]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;Te="";const A=S.find(me=>me.id===O.dataset.toWo);if(A)try{await t.createWorkOrder({floorId:A.floorId,deviceId:A.deviceId,alarmId:A.id,title:`处置告警：${A.title}`,description:A.message}),Le=`已将「${A.title}」转为运维工单。`,await V()}catch(me){Te=me instanceof Error?me.message:String(me),L()}})}),e.querySelectorAll("[data-wo-status]").forEach(O=>{O.addEventListener("change",async()=>{if(!i)return;const A=O.dataset.woStatus,me=O.value;if(Te="",me==="cancelled"){if(t.mode!=="demo")return;const P=f.find(ne=>ne.id===A);if(P){const ne=ce(P);ne.cancelled=!0,ne.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),Le="工单已移入「已取消」分类并锁定编辑。",L()}return}if(t.mode==="demo"&&(me==="resolved"||me==="closed")){re=A,Be=me,L();return}try{O.disabled=!0;const P=await t.updateWorkOrderStatus(A,me);if(P?.id!==A||P.status!==me)throw new Error("尚未收到该工单的状态确认。");const ne=f.find(Fe=>Fe.id===A);ne&&ce(ne).history.unshift({at:"刚刚",text:`状态变更为「${Mn[me]}」`}),Le="工单状态已更新。",await V()}catch(P){Te=P instanceof Error?P.message:String(P),await V()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{re=null,L()}),e.querySelectorAll("[data-close-wo-form]").forEach(O=>{O.addEventListener("submit",async A=>{if(A.preventDefault(),!i||t.mode!=="demo")return;const me=O.dataset.closeWoForm,P=new FormData(O),ne=String(P.get("cause")??"").trim(),Fe=String(P.get("solution")??"").trim(),pt=String(P.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(me,Be);const Qe=f.find(it=>it.id===me);if(Qe){const it=ce(Qe);it.cause=ne,it.solution=Fe,pt&&(it.actualCost=pt),it.history.unshift({at:"刚刚",text:`流转至「${Mn[Be]}」｜ 根因：${ne}`})}re=null,q=me,Le=`工单已更新为「${Mn[Be]}」，根因与方案已沉淀归档。`,await V()}catch(Qe){Te=Qe instanceof Error?Qe.message:String(Qe),L()}})}),e.querySelectorAll("[data-wo-task]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const A=f.find(ne=>ne.id===O.dataset.woTask);if(!A)return;const P=ce(A).tasks.find(ne=>ne.id===O.dataset.taskId);P&&(P.done=O.checked),L()})})}await V()}function ja(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const bd=je("chevron-down",12),hs=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],hd={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},yd=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Oa=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function qr(e){return e<Oa.length?"none":`${4+Math.floor(e/Oa.length)*2} 3`}function Ti(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Oa[e%Oa.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${qr(e)}"/></svg>`}function Bi(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Oa.length}function $d(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=Bi(l);let r=0,u=i;for(;s.has(u);)r++,u=Math.floor(r/Oa.length)*Oa.length+(i+r)%Oa.length;n.set(l,u),s.add(u)}return n}function wd(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function Sd(e,t){const a=Math.max(...e.series.map(m=>Math.max(m.value,m.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),r=228,u=184,y=132,p=[0,.25,.5,.75,1].map(m=>{const h=Math.round(u-m*y);return`<line x1="${l-8}" y1="${h}" x2="${i-18}" y2="${h}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${m===0?"0":"3 3"}" />`}).join(""),c=e.series.map((m,h)=>{const S=l+h*(n+s),f=Math.max(0,Math.round(m.value/a*y)),I=u-f,g=typeof m.baseline=="number"&&m.value>m.baseline*1.08,$=g?`<rect x="${S-8}" y="34" width="${n+16}" height="${u-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",C=typeof m.baseline=="number"?`<line x1="${S-5}" y1="${Math.round(u-m.baseline/a*y)}" x2="${S+n+5}" y2="${Math.round(u-m.baseline/a*y)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",b=t&&(g||h===1)?`<g><title>${g?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${S+n/2}" cy="18" r="7" fill="${g?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${S+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${g?"!":"S"}</text></g>`:"",W=m.value>=1e4?`${(m.value/1e3).toFixed(1)}k`:m.value.toLocaleString("en-US");return`
        ${$}
        ${C}
        ${b}
        <g>
          <title>${o(m.label)}：实测 ${m.value.toLocaleString("en-US")} ${o(e.unit)}${m.baseline!==void 0?` / 基线 ${m.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${S}" y="${I}" width="${n}" height="${f}" rx="7" fill="${g?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${S+n/2}" y="${I-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${W}</text>
        <text x="${S+n/2}" y="${u+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(m.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${r}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${p}
      ${c}
    </svg>
  `}function xd(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function kd(e){const t=e.points.filter(r=>typeof r=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((r,u)=>r+u,0)/t.length,l=e.points[e.points.length-1],i=r=>Math.abs(r)<100&&!Number.isInteger(r)?r.toFixed(1):Math.round(r).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function Id(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,r)=>{const I=[];for(const q of i)for(const E of q.points)typeof E=="number"&&I.push(E);const g=I.length?Math.min(...I)*.92:0,$=I.length?Math.max(...I)*1.08:100,C=Math.max($-g,1),b=[0,.5,1].map(q=>{const E=Math.round(26+106*(1-q)),re=(g+C*q).toFixed(C<15?1:0);return`
          <line x1="44" y1="${E}" x2="662" y2="${E}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${q===0?"0":"3 3"}" />
          <text x="38" y="${E+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${re}</text>
        `}).join(""),W=n.map((q,E)=>`<text x="${44+E/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${q}</text>`).join(""),U=i.map((q,E)=>{const re=Oa[q.colorIdx%Oa.length],Be=q.points,fe=[];let be=44,Ie=26+106/2,De=!1;Be.forEach((Me,F)=>{const N=44+F/(Be.length-1)*618;if(typeof Me=="number"){const K=26+106*(1-(Me-g)/C);fe.push(`${N.toFixed(1)},${K.toFixed(1)}`),be=N,Ie=K}else De=!0});const Oe=a?Be.map((Me,F)=>{if(typeof Me!="number")return null;const N=44+F/(Be.length-1)*618,Q=26+106*(1-(Me*.96-g)/C);return`${N.toFixed(1)},${Q.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Oe?`<polyline fill="none" stroke="${re}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Oe}" />`:""}
          ${fe.length?`<polyline fill="none" stroke="${re}" stroke-width="2" stroke-dasharray="${qr(q.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${fe.join(" ")}" />`:""}
          ${De?`<line x1="${be.toFixed(1)}" y1="${Ie.toFixed(1)}" x2="662" y2="${Ie.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Ie-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),T=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,G=i.map((q,E)=>{const re=kd(q);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Ti(q.colorIdx)}${o(q.deviceName)} ｜ ${o(q.label)}</span></td>
            <td><strong>${o(re.curr)}</strong> <span class="pacom-row-sub">${o(q.unit)}</span></td>
            <td>${o(re.min)} <span class="pacom-row-sub">${o(q.unit)}</span></td>
            <td>${o(re.avg)} <span class="pacom-row-sub">${o(q.unit)}</span></td>
            <td>${o(re.max)} <span class="pacom-row-sub">${o(q.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(r)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((q,E)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Ti(q.colorIdx)}${o(q.deviceName)}｜${o(q.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${b}
          ${W}
          ${T}
          ${U}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(r)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${G}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const r=l.get(i.unit)??[];r.push(i),l.set(i.unit,r)}return Array.from(l.entries()).map(([i,r])=>s(r,`按单位分组泳道（${i}）`)).join("")}function jd(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(ja).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(ja).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function Ed(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(r=>`${r.deviceName}｜${r.label}(${r.unit})`)].map(ja).join(","),n=t.map((r,u)=>[r,...e.map(y=>y.points[u]??"No Data")].map(ja).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function Ld(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),r=n.get("points"),u=n.get("mode"),y=n.get("interval");let p=s==="timeseries"?"timeseries":l&&hs.some(ae=>ae.id===l)?l:"energy",c="7d",m="2026-11-16",h="2026-11-23";const S=await t.getSpatialTree(),f=Ra(S,a.scope),I=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",g=t.mode!=="demo";function $(ae){if(f.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(ae.level==="all-projects")return{scope:ae,scopeId:"",scopeLabel:"全部项目",floorIds:f.floors.map(A=>A.id)};const ge=f.floors[0],oe=ge?f.buildings.find(A=>A.id===ge.buildingId):f.buildings[0],ye=oe?f.projects.find(A=>A.id===oe.projectId):f.projects[0],O=()=>ge&&oe&&ye?{scope:{level:"floor",projectId:ye.id,buildingId:oe.id,floorId:ge.id},scopeId:ge.id,scopeLabel:`${ye.name} / ${oe.name} / ${ge.name}`,floorIds:[ge.id]}:oe&&ye?{scope:{level:"building",projectId:ye.id,buildingId:oe.id},scopeId:I?"":oe.id,scopeLabel:`${ye.name} / ${oe.name}`,floorIds:[]}:{scope:{level:"project",projectId:ye.id},scopeId:I?"":ye.id,scopeLabel:ye.name,floorIds:[]};if(ae.level==="floor"){const A=f.floors.find(me=>me.id===ae.floorId);if(A){const me=f.buildings.find(ne=>ne.id===A.buildingId),P=me?f.projects.find(ne=>ne.id===me.projectId):void 0;return{scope:{level:"floor",projectId:P?.id??ae.projectId,buildingId:me?.id??ae.buildingId,floorId:A.id},scopeId:A.id,scopeLabel:[P?.name,me?.name,A.name].filter(Boolean).join(" / "),floorIds:[A.id]}}return O()}if(ae.level==="building"){const A=f.buildings.find(me=>me.id===ae.buildingId);if(A){const me=f.projects.find(P=>P.id===A.projectId);return{scope:{level:"building",projectId:me?.id??ae.projectId,buildingId:A.id},scopeId:I?"":A.id,scopeLabel:[me?.name,A.name].filter(Boolean).join(" / "),floorIds:f.floors.filter(P=>P.buildingId===A.id).map(P=>P.id)}}return O()}if(ae.level==="project"){const A=f.projects.find(me=>me.id===ae.projectId);if(A){const me=new Set(f.buildings.filter(P=>P.projectId===A.id).map(P=>P.id));return{scope:{level:"project",projectId:A.id},scopeId:I?"":A.id,scopeLabel:A.name,floorIds:f.floors.filter(P=>me.has(P.buildingId)).map(P=>P.id)}}return O()}return O()}const C=$(an());let b=C.scope;const W=$o();let U=!1,T=C.scopeId,G=C.scopeLabel,q=C.floorIds,E="chart",re=!g,Be="breakdown",fe=!1,be=[],Ie=null,De=null,Oe=0,Me=0,F=[],N=!1,K="",Q=[];const Pe=new Map;let Le=[],Te=new Map;const ie=new Set,ce=new Set;let V=[];function _e(ae){if(Pe.clear(),Le=[],g){ie.clear(),ce.clear(),V=[];return}Q.forEach(oe=>{const ye=xd(oe).map(O=>({...O,colorIdx:Bi(O.id)}));Pe.set(oe.id,ye),Le.push(...ye)}),ie.clear(),ce.clear();const ge=[];if(ae&&r?r.split(",").forEach(oe=>{Le.some(ye=>ye.id===oe)&&ge.push(oe)}):ae&&i&&Pe.has(i)&&(Pe.get(i)??[]).slice(0,2).forEach(oe=>ge.push(oe.id)),!ge.length){const oe=Q.find(A=>A.category==="hvac"),ye=Q.find(A=>A.category==="sensor"),O=Q.find(A=>A.category==="lighting");oe&&(Pe.get(oe.id)??[]).slice(0,2).forEach(A=>ge.push(A.id)),ye&&(Pe.get(ye.id)??[]).slice(0,1).forEach(A=>ge.push(A.id)),O&&(Pe.get(O.id)??[]).slice(0,1).forEach(A=>ge.push(A.id)),ge.length||Le.slice(0,3).forEach(A=>ge.push(A.id))}ge.forEach(oe=>ie.add(oe)),Q.filter((oe,ye)=>ye<2||(Pe.get(oe.id)??[]).some(O=>ie.has(O.id))).forEach(oe=>ce.add(oe.id)),V=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Le.filter(oe=>oe.pointKey==="temp"||oe.pointKey==="setpoint"||oe.pointKey==="co2").slice(0,4).map(oe=>oe.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Le.filter(oe=>oe.pointKey==="dimming"||oe.pointKey==="power").slice(0,4).map(oe=>oe.id),mode:"grouped",interval:"15m"}]}async function B(ae){if(g)return;const ge=++Me,oe=[...q];ae||(Q=[],_e(!1));const ye=await Promise.allSettled(oe.map(async O=>_a(await t.getFloorDevices(O),O,a.scope)));ge===Me&&(F=oe.filter((O,A)=>ye[A]?.status==="rejected"),Q=ye.flatMap(O=>O.status==="fulfilled"?O.value:[]),_e(ae),!ae&&p==="timeseries"&&ee())}await B(!0);let L=u==="shared"||u==="grouped"?u:"grouped",te=y==="15m"||y==="1h"||y==="1d"?y:"1h",xe=!1,Se="";function Ge(){return c==="custom"&&!g?"30d":c==="custom"?"7d":c}async function D(){const ae=++Oe,ge=T,oe=G,ye=p==="timeseries"?"energy":p,O=Ge();if(!ge){Ie=null,De=null,be=[],K="";const A=new Set(q),me=I?f.floors.filter(ne=>A.has(ne.id)).map(ne=>{const Fe=f.buildings.find(Qe=>Qe.id===ne.buildingId),pt=f.projects.find(Qe=>Qe.id===Fe.projectId);return{id:ne.id,label:[pt.name,Fe.name,ne.name].join(" / "),key:oa({level:"floor",projectId:pt.id,buildingId:Fe.id,floorId:ne.id})}}):f.projects.map(ne=>({id:ne.id,label:ne.name,key:oa({level:"project",projectId:ne.id})}));if(N=me.length>0&&p!=="timeseries",ee(),!N)return;const P=await Promise.all(me.map(async ne=>{try{const Fe=await t.getAnalysisReport(ye,O,ne.id);if(Fe.scopeId!==ne.id||Fe.category!==ye||Fe.range!==O)throw Error("返回的报表范围不符");const pt=Fe.kpis[0];return{...ne,value:pt?[pt.label,pt.value,pt.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Fe){return{...ne,value:Ea(Fe).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(ae!==Oe)return;be=P,N=!1,ee();return}N=!0,K="",ee();try{const A=await t.getAnalysisReport(ye,O,ge);if(ae!==Oe)return;if(A?.scopeId!==ge||A.category!==ye||A.range!==O)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Ie=A,De={scopeId:ge,scopeLabel:oe,category:ye,range:O},N=!1,ee()}catch(A){if(ae!==Oe)return;Ie=null,De=null,N=!1,K=A instanceof Error?A.message:String(A),ee()}}function ee(){if(U&&W.deferWhileComposing(ee))return;if(!f.projects.length){za(e,"analysis",{scrollContext:[p,oa(b)],body:`
          <div class="pacom-workspace-tools">
            ${W.render({placement:"content",tree:f,session:a,scope:b,isOpen:U})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const ae=p==="timeseries",ge=p==="timeseries"?"energy":p,oe=Ge(),ye=!!(!N&&!K&&Ie&&De&&De.scopeId===T&&De.category===ge&&De.range===oe),O=hs.find(k=>k.id===ge)??hs[0],A=ye?Ie:null,me=b.level==="floor"?b.floorId:null,P=me?f.floors.find(k=>k.id===me):f.floors.find(k=>q.includes(k.id)&&!!k.plan?.imageUrl),ne=A?A.zoneBreakdown.filter(k=>k.status==="warning"):[],Fe=hd[ge],pt=A?Math.max(...A.zoneBreakdown.map(k=>k.value),1):1,Qe=Le.filter(k=>ie.has(k.id));Te=$d(Qe.map(k=>k.id),Te);for(const k of Le)k.colorIdx=Te.get(k.id)??Bi(k.id);const it=ae?!F.length&&!g&&!N&&Qe.length>0:ye;za(e,"analysis",{scrollContext:[p,oa(b)],body:`
          <div class="pacom-workspace-tools">
            ${W.render({placement:"content",tree:f,session:a,scope:b,isOpen:U})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${c==="today"?"selected":""}>今日</option>
                <option value="7d" ${c==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${c==="30d"?"selected":""}>近 30 天</option>
                ${g?"":`<option value="custom" ${c==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${it?"":"disabled"}>导出 CSV</button>
              ${!ae&&T?`<button class="pacom-btn ${fe?"pacom-btn--primary":""}" data-toggle-canvas="1">${fe?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${hs.map(k=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p===k.id}" data-cat="${k.id}">${k.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${c==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(m)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(h)}" data-custom-end />
                </div>
              </div>`:""}


        ${!T&&!ae?`<section class="pacom-settings-card pacom-project-directory" aria-label="${I?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${I?"授权楼层":"项目"} · ${O?.label??ge}</h3>
                ${N?'<p role="status">正在读取各范围的报表…</p>':be.map(k=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(k.key)}">
                <strong>${o(k.label)}</strong><span>${o(k.value)} ${je("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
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
                    <span class="pacom-row-sub">已选 ${Qe.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${V.map(k=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(k.id)}">${je("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(k.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${Q.map(k=>{const R=Pe.get(k.id)??[],H=ce.has(k.id),Z=R.filter(ue=>ie.has(ue.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(k.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(k.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${H?"0deg":"-90deg"}); opacity:0.65;">${bd}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(k.name)}</div>
                                <div class="pacom-row-sub">${R.length} 个测点 ｜ ${k.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Z>0?`<span class="pacom-badge pacom-badge--accent">${Z}</span>`:""}
                          </button>
                          ${H?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${R.map(ue=>{const Ce=ie.has(ue.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Ce?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(ue.id)}" data-ts-point="${o(ue.id)}" ${Ce?"checked":""} />
                                            ${Ti(ue.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(ue.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(ue.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Se?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Se)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${je("clock",12)} 排程(S) ｜ ${je("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${xe}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${te==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${te==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${te==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${L==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${L==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Id(Qe,L,xe)}
              </div>
            </div>`:K?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(K)}</div>
              </div>`:A?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${A.kpis.map(k=>{const R=wd(k.value,k.unit);return`
                      <div class="pacom-kpi-cell" title="${o(R.title)}">
                        <span class="pacom-kpi-label">${o(k.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(R.value)}</span>
                          ${R.unit?`<span class="pacom-kpi-unit">${o(R.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o(k.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o(O?.label??"趋势")}趋势（${o(A.unit)}）</h2>
                    ${g?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(G)} ｜ 更新于 ${o(A.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${g?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${re}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${E==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${E==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${ne.length>0?`关注：${ne.map(k=>o(k.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:g?"":`${o(O?.desc??"空间运行洞察")} ｜ ${o(Fe.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${E==="chart"?A.series.length?Sd(A,re&&!g):"<p>当前期间暂无趋势记录</p>":`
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
                            ${A.series.map(k=>{const R=typeof k.baseline=="number"&&k.value>k.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o(k.label)}</strong></td>
                                    <td>${k.value.toLocaleString("en-US")}</td>
                                    <td>${k.baseline!==void 0?k.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${k.baseline===void 0?"pacom-badge--neutral":R?"pacom-badge--warning":"pacom-badge--online"}">${k.baseline===void 0?"无基线":R?"超基线":"正常"}</span></td>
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
                          ${A.zoneBreakdown.map(k=>{const R=Math.max(0,Math.round(k.value/pt*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o(k.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${R}%; height:100%; border-radius:999px; background:${k.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${k.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${o(k.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${k.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${k.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${fe?`${o(P?.name??"当前范围")} 空间对照预览`:g?"报表范围":ge==="energy"&&Be==="load"?"峰谷负荷分布（Load Profile）":Fe.title}</h2>
                    ${!g&&!fe&&ge==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Be==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Be==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${fe?"与首页状态独立":g?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${fe?P?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(P.plan.imageUrl)}" alt="${o(P.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':g?`<strong>${o(G)}</strong><span class="pacom-row-sub">已返回 ${A.series.length} 个统计时段、${A.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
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
                        ${(ge==="energy"&&Be==="load"?yd:Fe.items).map(k=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${k.name}</span>
                                <span class="pacom-row-sub">${k.detail} ｜ <strong style="color:var(--pacom-text-primary);">${k.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,k.pct)}%; height:100%; border-radius:999px; background:${k.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${o(G)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),W.bind(e,{onToggle:()=>{U=!U,ee(),U&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{U=!1},onPick:k=>{const R=$(k);b=R.scope,T=R.scopeId,G=R.scopeLabel,q=R.floorIds,De=null,B(!1),D()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{B(!1)}),e.querySelectorAll("[data-cat]").forEach(k=>{k.addEventListener("click",()=>{p=k.dataset.cat??"energy",Se="",p==="timeseries"?ee():D()})}),e.querySelector("[data-range-select]")?.addEventListener("change",k=>{c=k.currentTarget.value??"7d",D()}),e.querySelector("[data-custom-start]")?.addEventListener("change",k=>{m=k.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",k=>{h=k.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(k=>{k.addEventListener("click",()=>{E=k.dataset.chartMode??"chart",ee()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{re=!re,ee()}),e.querySelectorAll("[data-energy-right]").forEach(k=>{k.addEventListener("click",()=>{Be=k.dataset.energyRight??"breakdown",ee()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{ae?it&&Ed(Qe):ye&&A&&jd(A)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{fe=!fe,ee()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(k=>{k.addEventListener("click",()=>{const R=k.dataset.tsExpand;R&&(ce.has(R)?ce.delete(R):ce.add(R),ee())})}),e.querySelectorAll("[data-ts-point]").forEach(k=>{k.addEventListener("change",()=>{const R=k.dataset.tsPoint;R&&(k.checked?ie.add(R):ie.delete(R),Se="",ee())})}),e.querySelectorAll("[data-ts-mode]").forEach(k=>{k.addEventListener("click",()=>{L=k.dataset.tsMode??"grouped",ee()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",k=>{te=k.currentTarget.value??"1h",ee()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{xe=!xe,ee()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const R=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ie).join(","))}&mode=${L}&interval=${te}`,H=`${window.location.origin}${window.location.pathname}${R}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(H).catch(()=>{}),window.history.replaceState(null,"",R),Se=`已复制分享链接（含 ${ie.size} 个测点、${L==="grouped"?"按单位分组":"单图叠合"}、${te} 粒度）。`,ee()}),e.querySelectorAll("[data-load-fav]").forEach(k=>{k.addEventListener("click",()=>{const R=V.find(H=>H.id===k.dataset.loadFav);R&&(ie.clear(),R.pointIds.forEach(H=>{ie.add(H);const Z=H.split(":")[0];Z&&ce.add(Z)}),L=R.mode,te=R.interval,Se=`已加载收藏视图「${R.name}」。`,ee())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ie.size===0)return;const k=`自定义对比 #${V.length+1}（${ie.size} 测点）`;V.push({id:`fav-${Date.now()}`,name:k,pointIds:Array.from(ie),mode:L,interval:te}),Se=`已保存当前时序配置为「${k}」。`,ee()})}await D()}const Ar={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Na(e){return!!e&&Object.hasOwn(Ar,e)}function yo(e){return Na(e)?Ar[e]:e?"待核对":"未记录"}function Rn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Mr(e){return Rn(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Go(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function _o(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Ri(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Na(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Go(a,t),valid:Rn(a),point:a}}function _r(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${je("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function Cd(e,t){const a=e.location;if(!a?.confirmed||!Rn(a)||!Na(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function Ml(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function qd(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),r=i.find(S=>S.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};function u(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const f=a.querySelector(".dep-fit-area");f&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(I=>Ml(I,f,t.floorZoom))}const S=n?.querySelector(".pacom-plan-img");S&&n&&Ml(S,n)}function y(S){if(!l)return;const f=l.getBoundingClientRect(),I=S.getBoundingClientRect();I.top<f.top?l.scrollTop+=I.top-f.top:I.bottom>f.bottom&&(l.scrollTop+=I.bottom-f.bottom)}s?.addEventListener("keydown",S=>{if(!(S.target instanceof HTMLButtonElement))return;const f=i.indexOf(S.target);if(f<0)return;const I={ArrowUp:f-1,ArrowDown:f+1,Home:0,End:i.length-1}[S.key];if(I===void 0)return;S.preventDefault();const g=i[Math.max(0,Math.min(I,i.length-1))];i.forEach($=>{$.tabIndex=$===g?0:-1}),g.focus({preventScroll:!0}),y(g)}),s?.querySelectorAll("[data-rail-scroll]").forEach(S=>S.onclick=()=>l?.scrollBy({top:(S.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(S=>S.onclick=()=>{t.floorZoom=S.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(S.dataset.spatialZoom))*10)/10)),u()});const p=a?.querySelector("[data-floor-inspector]"),c=()=>{p&&(p.textContent=t.detail?"收起详情":"展开详情",p.setAttribute("aria-expanded",String(t.detail)))};p&&(p.onclick=()=>{t.detail=!t.detail,c(),u()},c());const m=new ResizeObserver(u);[a,a?.querySelector(".dep-fit-area"),n,l].forEach(S=>{S&&m.observe(S)});const h=new MutationObserver(()=>u());return a&&h.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",u,!0),u(),r&&y(r),()=>{m.disconnect(),h.disconnect(),e.removeEventListener("load",u,!0)}}function Ad(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${je("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${je("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${je("minus",16)}</button></div>`}function Rs(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function xi(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Yt=e=>"building"in e?e.building:e.project,Ko=e=>"building"in e?"楼宇":"项目";function _l(e,t){return e.tree.buildings.filter(a=>a.projectId===t.id).map(a=>{const n=e.tree.floors.filter(r=>r.buildingId===a.id),s=!e.hasFullSpatialInventory,l=n.filter(r=>r.kind==="above").length,i=n.filter(r=>r.kind==="below").length;return{building:a,project:t,buildingIds:[a.id],partial:s,floorCount:l+i,floors:!n.length&&a.managedFloorMode==="deferred"?s?"暂无可见楼层":"尚未建档":i?`${l}，地下 ${i}`:String(l),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(a.id)}}).sort((a,n)=>a.building.name.localeCompare(n.building.name,"zh-CN",{numeric:!0}))}const Md=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function _d(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+Md.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${je(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function Fd(e,t=!1){const a=Yt(e),n=Ko(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${je("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,r=a.imageUrl?.trim();return`<span class="${s}${r?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${r?"封面":l}">
    ${r?`<img alt="" src="${o(r)}"><template>${i}</template>`:i}</span>`}function Qi(e,t){const a=Yt(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function zs(e,t){const a=Yt(e),n=Ko(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=r=>`<button type="button" role="menuitem" tabindex="-1" ${r?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-view-catalog-project"}="${o(a.id)}">${je(r?"pencil-line":"eye")}<span>${r?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${je("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function to(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Os(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function el(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?to(e.partial?"可见楼层":"楼层",e.floors)+to("建筑面积",Os(e.building)):to("项目类型",n.projectType)+to(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+to("项目地址",Rs(n))+to("项目说明",n.description,"is-description");return Ns(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${Qi(e,"pd-title-link")}</${a}>${zs(e,t)}</header>${"building"in e?'<p class="space-kind-caption">'+o(e.building.usage?"楼宇 · "+e.building.usage:"楼宇")+"</p>":""}<dl class="pd-project-facts">${s}</dl></div>`}function Ns(e,t=!1){const a=Yt(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${Fd(e,t)}</button>`}function Fr(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function Dd(e,t,a){const n=e[0]?Ko(e[0]):"项目",s=n==="楼宇",l=p=>"building"in p?p.floorCount:p.buildingIds.length,i=[...e].sort((p,c)=>{const m=Yt(p).name.localeCompare(Yt(c).name,"zh-CN",{numeric:!0});return t==="name"?m*(a?1:-1):(l(p)-l(c))*(a?1:-1)||m}),r=(p,c)=>`<th scope="col"${p===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${p}" aria-label="按${c}${p===t&&a?"降序":"升序"}排列">${c}${je(p===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,u=(e.some(p=>p.partial)?"可见":"")+(s?"楼层":"楼宇数量");function y(p){return"building"in p?[p.floors,Os(p.building)]:[p.project.projectType||"未填写",String(p.buildingIds.length),Rs(p.project)||"未填写"]}return Fr(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${r("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${r("count",u)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(p=>`<tr><td>${Ns(p,!0)}</td><td>${Qi(p,"pd-row-name")}</td>${y(p).map(c=>"<td>"+o(c)+"</td>").join("")}<td>${zs(p,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(p=>`<li>${Ns(p,!0)}<button type="button" class="pd-compact-open" ${"building"in p?"data-drill-building":"data-open-project"}="${o(Yt(p).id)}" aria-label="打开${o(Yt(p).name)}"><span class="pd-compact-name">${o(Yt(p).name)}</span><span>${"building"in p?u+" "+o(p.floors)+"　"+Os(p.building):o(p.project.projectType||"类型未填写")+"　"+u+" "+p.buildingIds.length}</span>${"building"in p?"":"<span>"+o(Rs(p.project)||"地址未填写")+"</span>"}</button>${zs(p,"compact")}</li>`).join("")}</ul></div>`}function Pd(e){return Fr(e.length,e[0]?Ko(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(Yt(t).name)}">${el(t,"card")}</article>`).join("")+"</div>"}function ki(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const Hs={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Dr=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Pr={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Td=[...new Set([...Object.keys(Pr),...Intl.supportedValuesOf?.("timeZone")??[]])],Tr=e=>Pr[e]??e;function Bd(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function Br(e){if(!e.length)return"";const t=a=>{const n=(l,i)=>'<button type="button" class="pacom-btn pacom-btn--ghost" data-show-space="'+o(a.id)+'"'+(i?' data-space-floor="'+o(i)+'"':"")+">"+o(l)+je("chevron-right",14)+"</button>",s=a.kind==="shared-underground"?a.floors.map(l=>n(l.name,l.id)).join(""):"";return'<div class="pd-space-row"><div class="pd-space-label">'+je(a.kind==="outdoor"?"map":"layers",16)+n(a.name)+(a.usage?"<span>"+o(a.usage)+"</span>":"")+"</div>"+(s?'<div class="pd-space-links">'+s+"</div>":"")+"</div>"};return'<section class="pd-spaces" aria-label="关联共用空间">'+e.map(t).join("")+"</section>"}function da(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function Fl(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"暂无历史记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function Rr(e,t,a){const n=e.location,s=Mr(n);return'<details class="pd-section" data-system-info><summary>系统信息'+je("chevron-down",14)+"</summary><dl><dt>"+t+' ID</dt><dd class="pd-id"><code title="'+o(e.id)+'">'+o(e.id)+'</code><button type="button" data-copy-id aria-label="复制完整'+t+' ID">复制</button></dd>'+da("创建时间",Fl(e.createdAt,a))+da("最近修改",Fl(e.updatedAt,a))+(s&&Na(n?.crs)?da(t+"位置",s+"（"+yo(n?.crs)+"）"):"")+'</dl><span role="status" class="pd-copy-status"></span></details>'}function zr(e,t,a){const n=t==="项目"?"data-open-edit-proj":"data-profile-edit-building";return'<header class="pd-profile-header"><h2>'+o(e)+"</h2>"+(a?'<button type="button" class="pacom-btn pd-edit" '+n+' aria-label="编辑'+t+'">'+je("pencil-line",16)+"编辑</button>":"")+'<button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+je("x",16)+"</button></header>"}function Or(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+je("image",20)+"<span>暂无图片</span></div>"}function Rd(e,t,a,n){const s=e.location,l=Cd(e),i=l?'<a href="'+o(l)+'" target="_blank" rel="noopener noreferrer">在地图中查看</a>':"",r=s?.confirmed&&Rn(s)&&Na(s.crs)&&t?'<details class="pd-section" data-recorded-map><summary><span>'+je("map-pin",16)+"项目位置</span>"+je("chevron-down",14)+'</summary><div class="pd-map-slot"><figure hidden><div class="pd-map-plane"><img alt="项目位置" draggable="false"><span aria-hidden="true" class="pd-position-pin">'+je("map-pin",20)+'</span></div><figcaption class="reg-map-attribution"></figcaption></figure><span role="status"></span></div>'+(i||'<button type="button" class="pd-map-link" data-expand-recorded-map disabled>在地图中查看</button>')+"</details>":i?'<div class="pd-section pd-location-external">'+je("map-pin",16)+"项目位置 "+i+"</div>":"";return zr(e.name,"项目",a)+(n?'<p class="pacom-row-sub pd-owner">'+o(n)+"</p>":"")+Or(e.imageUrl,e.name+"项目封面")+"<dl>"+da("项目类型",e.projectType)+da("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+da("详细地址",e.address)+da("时区",e.timezone?Tr(e.timezone):void 0)+da("项目说明",e.description)+"</dl>"+r+Rr(e,"项目",e.timezone)}function zd(e,t,a,n,s){return zr(e.name,"楼宇",s)+'<p class="pacom-row-sub pd-owner">'+o(t.name)+"</p>"+Or(e.imageUrl,e.name+"楼宇图片")+"<dl>"+da("楼宇类型",e.usage)+da(n?"可见楼层":"楼层",a)+da("建筑面积",Os(e))+da("楼宇地址",e.address)+da("楼宇说明",e.description)+"</dl>"+Rr(e,"楼宇",t.timezone)}function Od(e){const t=[...e.querySelectorAll("details.pd-section")],a=new Set;for(const i of t)i.onclick=r=>{r.target.closest("summary,[data-expand-recorded-map]")&&a.add(i)};function n(){if(!(!e.open||!e.isConnected)){for(const i of t)a.has(i)||(i.open=!0);for(const i of t){if(e.scrollHeight<=e.clientHeight+1)break;a.has(i)||(i.open=!1)}}}n();const s=new ResizeObserver(n);s.observe(e),document.fonts?.ready.then(n);const l=e.querySelector("[data-copy-id]");return l&&(l.onclick=async()=>{const i=e.querySelector(".pd-id code"),r=e.querySelector(".pd-copy-status");try{await navigator.clipboard.writeText(i.textContent??""),r.textContent="已复制完整 ID。"}catch{const u=window.getSelection(),y=document.createRange();y.selectNodeContents(i),u?.removeAllRanges(),u?.addRange(y),r.textContent="请复制选中的完整 ID。"}}),()=>s.disconnect()}function Nd(e,t,a,n,s=!1,l=!1){const i=e.floors.find(h=>h.id===a),r=n.filter(h=>e.relatedBuildingIds.includes(h.id)).map(h=>h.name).join("、"),u=i?.name??e.name,y=i?t.name+" / "+e.name:t.name,p='<header class="pd-profile-header"><h2>'+o(u)+'</h2><button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+je("x",16)+'</button></header><p class="space-parent">'+o(y)+"</p>",c=e.kind==="outdoor"?"室外区域":"共用地下空间",m="<dl>"+(!i&&e.name!==c?da("空间类型",c):"")+da("用途",e.usage)+da("关联楼宇",r||(l||e.relatedBuildingIds.length?"暂无可见楼宇":"未关联"))+"</dl>";return i?p+m:e.kind==="outdoor"?p+m+'<section class="space-profile-section"><header class="space-section-head" data-space-boundary><h3>地表边界</h3>'+(s?'<button type="button" class="space-section-action" data-sp="boundary">'+(e.boundary?.length?"编辑边界":"绘制边界")+"</button>":"")+"</header><p>"+(e.boundary?.length?"已登记边界":"尚未登记边界")+"</p></section>":p+m+'<section class="space-profile-section"><header class="space-section-head" data-space-levels><h3>地下楼层</h3>'+(s?'<button type="button" class="space-section-action" data-sp="levels">'+je("plus",16)+" 添加地下楼层</button>":"")+"</header>"+e.floors.map(h=>'<button class="space-floor-row" type="button" aria-label="'+o(h.name)+'" data-show-space="'+o(e.id)+'" data-space-floor="'+o(h.id)+'">'+o(h.name)+"<small>"+(h.sheets?.draft?"图纸待校准":h.sheets?.current?.calibration?"图纸已校准":h.sheets?.current||h.plan?"已有楼层图":"尚无图纸")+"</small>"+je("chevron-right",16)+"</button>").join("")+(e.floors.length?"":"<p>暂无可访问的地下楼层。</p>")+"</section>"}function Es(e,t,a,n,s,l){return!n||!a.canEditDeployment||!pn(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":wr(s)}function Dl(e,t,a,n,s,l,i){const r=a.buildings.filter(b=>e==="project"?b.projectId===t:b.id===t),u=new Set(r.map(b=>b.id)),y=e==="project"?t:r[0]?.projectId,p=e==="project"?(a.projectSpaces??[]).filter(b=>b.projectId===t):[],c=[...a.floors.filter(b=>u.has(b.buildingId)),...p.flatMap(b=>b.floors)],m=[e==="project"&&r.length?"楼宇":"",p.length?"项目直属空间":"",c.length?"楼层":""].filter(Boolean),h=m.length?"将一并删除所属"+m.join("、")+"及其配置。删除后无法恢复。":"删除后无法恢复。",S=s&&n.canEditDeployment&&y!==void 0&&a.projects.some(b=>b.id===y)&&n.allowedProjectIds.includes(y)&&r.every(b=>n.allowedBuildingIds.includes(b.id))&&p.every(b=>n.allowedProjectSpaceIds?.includes(b.id))&&c.every(b=>n.allowedFloorIds.includes(b.id))&&!n.allowedZoneIds?.length,f=new Map;for(const b of c){const W=l.get(b.id);S&&W&&i[b.id]?.state==="loaded"&&W.every(U=>U.floorId===b.id)&&f.set(b.id,W)}const I=new Map;let g=!1;function $(){if(!S)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!g&&I.size)return{state:"retry",reason:[...I.values()].some(U=>U==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(f.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const b=wr([...f.values()].flat());return{state:b?"blocked":"ready",reason:b}}async function C(b,W){if(g||!S)return;const U=c.filter(T=>!f.has(T.id));g=!0;try{for(let T=0;T<U.length&&W();T+=4)await Promise.all(U.slice(T,T+4).map(async G=>{try{const q=await b(G.id);if(q.some(E=>E.floorId!==G.id))throw new Error("设备清单与楼层不符");f.set(G.id,q),I.delete(G.id)}catch(q){I.set(G.id,Ea(q).status)}}))}finally{g=!1}}return{kind:e,id:t,impact:h,status:$,readMissing:C}}function yn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${je(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${je("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function La(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Hd(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ra(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const ao={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},Ls={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},zo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},ro={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},zi=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Nr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Oi=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Ud=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function hn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Ud.has(e.hardwareBinding.protocol))}function Hr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function ys(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const Pl={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Ni={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Wd=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Vd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function no(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const y=/^\d+$/.test(l[1])?Number(l[1]):Pl[l[1]];if(y)return`B${y}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const r=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(r)return`${Number(r[1])}F`;const u=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(u){const y=/^\d+$/.test(u[1])?Number(u[1]):Pl[u[1]];if(y)return`${y}F`}return null}function tl(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function Cs(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await tl(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const r=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),u=Math.max(1,Math.round(i.naturalWidth*r)),y=Math.max(1,Math.round(i.naturalHeight*r)),p=document.createElement("canvas");p.width=u,p.height=y;const c=p.getContext("2d");if(!c){s(n);return}c.drawImage(i,0,0,u,y);const m=p.toDataURL("image/webp",a);s(m.length>0&&m.length<n.length?m:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function Tl(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Ur(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Mc(t.devices,e.deviceCount,a)}function Zd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function al(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!Ur(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function gn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Zd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&Ur(t,n,e.isDemoMode?"demo":"live"),r=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),u=al(e,t.floorId),y=u?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:u?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y};if(t.status==="draft")return{actionLabel:r?"已退回整改":"阶段留档",badgeLabel:r?"已退回":"阶段留档",badgeCls:r?"pacom-badge--critical":"pacom-badge--warning",validityLabel:r?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:r,canSignOff:!1,latestEffectiveVersion:y};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y};const p=e.tree.floors.find(f=>f.id===t.floorId),c=e.tree.buildings.find(f=>f.id===p?.buildingId),m=e.session.scope,h=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),S=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:h?S?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:h?S?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(h&&!S&&m.canReceiveDelivery&&!m.allowedZoneIds?.length&&c?.projectId===t.projectId&&m.allowedProjectIds.includes(t.projectId)&&m.allowedBuildingIds.includes(c.id)&&m.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:y}}function Wr(e,t,a){const n=a??fo(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:al(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",r=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:r,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function fo(e,t){const a=e.tree.floors.find(b=>b.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],r=e.deferredFloorIds.has(t),u=!!a?.plan,y=i.filter(b=>!!b.planPoint).length,p=i.filter(b=>b.physicalInstalled&&!!b.hardwareBinding).length,c=i.filter(b=>b.connectivity==="online").length,m=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),h=!m||m.dirty||!m.lastSyncedAt,S=e.planChangeAlerts[t]??null,f=Nn(a),I=e.floorFttRecords[t],g=I?.edgeSyncVersion!=null?I.edgeSyncVersion===m?.version:!!(I?.configSignature&&I.configSignature===e.floorCurrentSignatures?.[t]),$=!h&&!S&&!f&&g&&I?.floorId===t&&I.deviceCount===i.length&&Number.isFinite(Date.parse(I.passedAt))?I:null,C=[];return e.floorCurrentSignatures?.[t]||C.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&C.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&C.push("全层验收需要完整楼层权限"),r||(s==="forbidden"?C.push(l||"无权查看本层设备（403）"):s==="error"?C.push(l||"设备列表加载失败"):(u||C.push("待上传平面底图"),i.length===0&&C.push("本层尚无登记设备"),i.length>0&&y<i.length&&C.push(`未标记 ${i.length-y} 台`),i.length>0&&p<i.length&&C.push(`待绑定或复核 ${i.length-p} 台`),i.length>0&&c<i.length&&C.push(`待入网或离线 ${i.length-c} 台`),h&&C.push("待同步边缘配置"),S&&C.push("换图后待核对点位"),f&&C.push("管理边界待复核"),a&&e.tree.zones.some(b=>b.floorId===t&&bo(b,a))&&C.push("功能区轮廓待复核"),i.length>0&&!$&&C.push("尚未通过全层自检（FTT）"))),{hasPlan:u,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:y,boundVerifiedCount:p,onlineCount:c,syncDirty:h,planAlert:S,fttRecord:$,deferred:r,blockers:C,readyForFormalFreeze:!r&&s==="loaded"&&i.length>0&&C.length===0}}function Gd(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function nl(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function zn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${je("info",14)}</button>`}function Fo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Kd(e,t,a,n="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return yn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const r=s.projects.find(y=>y.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!r)return ki(n);const u=s.buildings.filter(y=>y.projectId===r.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const y=u.find(p=>p.id===e.activeBuildingId)??u[0]??null;if(!y)return ki(n,"楼宇");if(e.session.scope.deploymentAccess==="project-directory"){const p=e.sortedBuildingFloors(y.id),c=e.projectDrill==="floor"&&p.find(h=>h.id===e.activeFloorId),m=c?Zr(r.name,y.name,c.name):Vr(r.name);if(c){const h=s.zones.filter(S=>S.floorId===c.id);return m+'<h3 class="dep-project-root-name">功能区</h3>'+(h.length?'<ul class="pacom-list">'+h.map(S=>"<li>"+o(S.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return m+Br((s.projectSpaces??[]).filter(h=>h.relatedBuildingIds.includes(y.id)))+'<h3 class="dep-project-root-name">楼层</h3>'+(p.length?p.map(h=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+o(h.id)+'">'+o(h.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const p=e.sortedBuildingFloors(y.id),c=p.find(m=>m.id===e.activeFloorId)??p[0]??null;if(c)return Qd(e,r,y,p,c,t,a)}return Jd(e,r,y)}return ki(n,"楼宇")}function Yd(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode==="deferred"?t.length?`已建档 ${t.length} 层`:"尚未添加楼层":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""}`:`可见 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""}`}function Vr(e){return`<nav class="dep-project-location" aria-label="返回上级"><button type="button" class="dep-project-location-link" data-proj-drill="overview" aria-label="返回项目 ${o(e)}">${je("arrow-left",14)} 返回项目</button></nav>`}function Zr(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function Xd(e,t){const a=e.tree.buildings.find(r=>r.id===t);if(!a||!e.canEdit||!e.caps.spatial)return"";const n=e.sortedBuildingFloors(t),s=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?nl(a,n,e.tree.projectSpaces).length:0,l=o(t),i=(r,u)=>'<button type="button" tabindex="-1" class="catalog-floor-action" role="menuitem" '+r+">"+o(u)+"</button>";return(n.some(r=>!r.areaSqm)?i('data-batch-fill-area="'+l+'"',"批量填面积"):"")+(n.length&&s?i('data-fill-missing-floors="'+l+'"',"补齐缺失 "+s+" 层"):"")+(n.length>0&&n.every(r=>r.plan)?i('data-open-batch-modal="1"',"批量替换底图"):"")}function Jd(e,t,a){const{canEdit:n,caps:s}=e,l=Fo(n,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),r=i.filter(f=>!f.plan),u=r.length,y=u===1?r[0]:null,p=i.filter(f=>e.tree.zones.filter(I=>I.floorId===f.id).length===0).length;e.hasFullSpatialInventory&&a.managedFloorMode==="whole"&&nl(a,i,e.tree.projectSpaces);const m=i.filter(f=>!f.areaSqm).filter(f=>f.kind==="above"?!0:f.kind==="below"?e.batchAreaIncludeBelow:f.kind==="roof"?e.batchAreaIncludeRoof:!1),h=e.floorListSearch.trim().toLowerCase(),S=i.filter(f=>{if(e.floorListFilter==="missing_plan"&&f.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(I=>I.floorId===f.id).length>0)return!1;if(h){const I=e.tree.zones.filter(g=>g.floorId===f.id).map(g=>g.name).join(" ");if(!`${f.name} ${I}`.toLowerCase().includes(h))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Vr(t.name)}
        ${Br((e.tree.projectSpaces??[]).filter(f=>f.projectId===t.id&&f.relatedBuildingIds.includes(a.id)))}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${o(a.imageUrl)}" alt="${o(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${n&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${o(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${o(Yd(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${y?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${o(y.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o(y.id)}" accept="image/*" data-upload-floor="${o(y.id)}" ${l} />
               </label>`:u>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${je("layers",20)}</div>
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
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层 (RF)</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${m.length===0||!n||!s.spatial?"disabled":""}>应用至 ${m.length} 个空缺层</button>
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
                ${S.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':S.map(f=>{const I=e.tree.zones.filter(g=>g.floorId===f.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(f.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${f.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(f.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${f.areaSqm?`${f.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${f.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${o(f.managementBoundary.areaName)}</span>${Nn(f)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${f.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(f.name)} 平面底图" data-lb-src="${o(f.plan.imageUrl)}" title="查看大图"><img src="${o(f.plan.imageUrl)}" alt="${o(f.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[f.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[f.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                                    <span>${f.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${o(f.id)}" accept="image/*" data-upload-floor="${o(f.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${I.length>0?`<span>${I.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(I.slice(0,2).map(g=>g.name.replace(new RegExp(`^${f.name}\\s*`,"i"),"")).join("、"))}${I.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${o(f.id)}">${n?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${S.length} / ${i.length} 层 ｜ 已传底图 ${i.length-u} 层</span>
          </div>
        </div>`}
    </div>
  `}function Qd(e,t,a,n,s,l,i){const{canEdit:r,caps:u}=e,y=Fo(r,u.spatial,"待后端空间建档接口对接"),p=Fo(r,u.floorDocs,"待后端工程资料接口对接"),c=e.tree.zones.filter($=>$.floorId===s.id),m=e.floorDocs.filter($=>$.floorId===s.id),h=e.floorDevices.filter($=>$.floorId===s.id),S=e.floorDeviceLoadState?.[s.id],f=Es(s.id,e.tree,e.session.scope,u.spatial,e.buildingDevicesByFloor.get(s.id),S),I=n.filter($=>$.id!==s.id),g=r&&u.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Zr(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${c.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${je("building-2",16)}</button>${_r(n,s.id,"drill-floor-btn")}${s.plan?Ad():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${g?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${g?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${y} />
        </label>
        ${s.managementBoundary?.mode==="partial"||c.some($=>$.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${y}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${je("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${g?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":r?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${g?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${y} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":l(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${S?.state==="loaded"?`已关联 ${h.length} 台设备`:"设备清单待核实"} ｜ ${c.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${f?`disabled title="${o(f)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${c.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${m.length}）</button>
            </div>
            ${zn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?c.length>0&&I.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${y}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!r||!u.floorDocs?"not-allowed":"pointer"}; opacity:${!r||!u.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${p} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${c.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Nr.map($=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o($.key)}" data-tpl-floor="${o(s.id)}" ${y}>+ ${o($.label)}</button>`).join("")}
                    </div>
                  </div>`:c.map($=>e.editingZoneId===$.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o($.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o($.name)}" required ${y} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${y}>
                                  ${Object.keys(ro).map(C=>`<option value="${C}" ${$.category===C?"selected":""}>${ro[C]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${y}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o($.name)} <span class="pacom-badge pacom-badge--neutral">${o(ro[$.category]??$.category)}</span></span><span class="pacom-row-sub">${$.outline?bo($,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o($.id)}" ${Nn(s)?'disabled title="请先复核管理边界"':y}>${$.outline?bo($,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o($.id)}" ${y}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o($.id)}" ${y}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(s.name)} 东侧实验区" required ${y} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${y}>
                    ${Object.keys(ro).map($=>`<option value="${$}">${ro[$]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${y}>+ 添加功能区</button>
              </form>`:m.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':m.map($=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o($.name)}</span>
                        <span class="pacom-row-sub">${o($.boundScope)} · ${$.planVersion?`关联底图 v${$.planVersion}`:"未记录底图版本"} ｜ ${o($.size)} ｜ ${o($.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o($.id)}" data-doc-category="${o($.id)}" aria-label="资料分类" style="width:108px;" ${Fo(r,u.manageDocs,"待后端资料分类接口对接")}>
                          ${Wd.map(C=>`<option value="${C}" ${$.category===C?"selected":""}>${C}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o($.id)}">${$.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o($.id)}" ${Fo(r,u.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function ep(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const Tn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),tp=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Pn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):tp(Tn(a.north)+t.y*(Tn(a.south)-Tn(a.north))),crs:e.crs}}function Fa(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(Tn(t.lat)-Tn(a.north))/(Tn(a.south)-Tn(a.north))}}function tn(e,t){if(!On(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Go(n.source,t))?.display;return On(a)&&a.crs===e.crs?a:void 0}function ya(e,t){if(!e||!On(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function On(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Na(e.crs)}function Zs(e){const t=e.bounds;if(!On({lng:t.west,lat:t.north,crs:e.crs})||!On({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Gs(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function ap(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=s.parentElement,r=e.querySelector("[role=status]"),u=l.querySelector(".pd-position-pin"),y=e.querySelector("[data-expand-recorded-map]"),p=l.parentElement;let c,m,h;function S(){if(!m||!s.naturalWidth||!l.clientWidth||!l.clientHeight)return;const $=l.clientWidth,C=l.clientHeight,b=Math.max($/s.naturalWidth,C/s.naturalHeight),W=c?Math.min(($-28)/s.naturalWidth,(C-48)/s.naturalHeight):Math.max(b,Math.min(1,2*b)),U=s.naturalWidth*W,T=s.naturalHeight*W,G=(q,E,re,Be,fe)=>{const be=re*E,Ie=E<=q?(q-E)/2:Math.max(q-E,Math.min(0,q/2-be));return Math.max(Be-be,Math.min(q-fe-be,Ie))};i.style.width=U+"px",i.style.height=T+"px",i.style.left=G($,U,m.x,14,14)+"px",i.style.top=G(C,T,m.y,24,4)+"px"}const f=new ResizeObserver(S);f.observe(l);function I(){c&&(p.prepend(l),c.close(),c.remove(),c=void 0,S(),y?.focus({preventScroll:!0}))}y&&(y.onclick=()=>{if(!m||c)return;c=document.createElement("dialog"),c.className="pd-map-viewer";const $=t.name+" · 项目位置";c.setAttribute("aria-label",$),c.innerHTML='<header><h2></h2><button type="button" class="pd-icon-button" aria-label="关闭地图">'+je("x",16)+"</button></header>",c.querySelector("h2").textContent=$,c.querySelector("button").onclick=I,c.oncancel=C=>{C.preventDefault(),I()},e.closest("dialog").append(c),c.append(l),c.showModal(),S()});const g=async()=>{if(!e.open){h?.abort(),h=void 0;return}if(m||h||!n?.confirmed)return;const $=h=new AbortController;r.textContent="正在读取地图…";try{const C=await a.frame({city:t.city,province:t.province,center:n},$.signal);if($.signal.aborted)return;const b=Zs(C),W=tn(C,n);if(!W||!ya(C,W)){r.textContent=n.crs!==C.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=b,await s.decode(),$.signal.aborted)return;m=Fa(C,W),u.style.left=m.x*100+"%",u.style.top=m.y*100+"%",Gs(l.querySelector("figcaption"),C),l.hidden=!1,y&&(y.disabled=!1),S(),r.textContent=""}catch{$.signal.aborted||(r.textContent="地图暂时无法加载，重新展开可重试。")}finally{h===$&&(h=void 0)}};return e.addEventListener("toggle",g),e.open&&g(),()=>{h?.abort(),e.removeEventListener("toggle",g),f.disconnect(),c&&(c.close(),c.remove()),y&&(y.onclick=null)}}function np(e,t,a,n,s,l,i,r){const u=D=>e.querySelector(D),y=u("[name=pAddr]"),p=u("#reg-places"),c=u("#reg-map"),m=u("[data-map-canvas]"),h=u("[data-map-image]"),S=u(".reg-map-pin"),f=u("[data-map-attribution]"),I=u("[data-map-toggle]"),g=u("[data-map-status]"),$=u("[data-search-status]"),C=e.querySelector("[data-map-keep-address]");let b=!1;const W=()=>r?r.preview():t.location;let U,T=!1,G=[],q=-1,E,re,Be,fe,be={x:.5,y:.5},Ie=1,De=0,Oe=0,Me=1,F=1;const N=(D,ee,ae)=>Math.max(ee,Math.min(ae,D)),K=D=>{$.textContent=D,$.hidden=!D};function Q(){clearTimeout(E),re?.abort(),G=[],q=-1,p.hidden=!0,y.setAttribute("aria-expanded","false"),y.removeAttribute("aria-activedescendant"),K("")}function Pe(){if(!T||!U||!t.open||!m.clientWidth||!h.naturalWidth)return;const D=m.clientWidth,ee=m.clientHeight,ae=Math.max(D/h.naturalWidth,ee/h.naturalHeight)*Ie;Me=h.naturalWidth*ae,F=h.naturalHeight*ae,De=N(D/2-be.x*Me,D-Me,0),Oe=N(ee/2-be.y*F,ee-F,0),be={x:(D/2-De)/Me,y:(ee/2-Oe)/F},Object.assign(h.style,{width:Me+"px",height:F+"px",left:De+"px",top:Oe+"px"});const ge=tn(U,t.pending??W());if(S.hidden=!ya(U,ge),ge&&!S.hidden){const oe=Fa(U,ge);S.style.left=De+oe.x*Me+"px",S.style.top=Oe+oe.y*F+"px"}}function Le(){c.hidden=!t.open,I.setAttribute("aria-expanded",String(t.open)),u("[data-map-confirm]").disabled=!T||!ya(U,t.pending),u("[data-map-use-address]").hidden=!t.nearby||!ya(U,t.pending),C&&(C.hidden=!t.pending&&!t.needsReview),t.open&&T&&t.pending&&!ya(U,t.pending)&&(g.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Te(D){Be?.abort(),fe?.abort();const ee=Be=new AbortController;U=void 0,T=!1,h.hidden=!0,S.hidden=!0,f.hidden=!0,g.textContent="正在读取底图…",Le();try{if(!a)throw Error();const ae=await a.frame({...n(),center:D,zoom:t.zoom},ee.signal);if(ee.signal.aborted||i.aborted)return;const ge=Zs(ae);U=ae,Ie=1;const oe=tn(ae,D);if(be=oe&&ya(ae,oe)?Fa(ae,oe):{x:.5,y:.5},h.src=ge,await h.decode(),ee.signal.aborted||i.aborted)return;T=!0,h.hidden=!1,Gs(f,ae);const ye=W();g.textContent=t.nearby||(t.pending?"请核对落点":ye&&ye.crs!==ae.crs&&tn(ae,ye)?"原位置已按底图配准显示，可重新选点。":ye&&ye.crs!==ae.crs?`当前坐标为 ${yo(ye.crs)}，此底图为 ${yo(ae.crs)}。可重新选点。`:"点击地图选择位置"),Pe(),Le()}catch{if(ee.signal.aborted||i.aborted)return;g.textContent="此范围的底图暂不可用，可保留手填地址。",Le()}}function ie(D){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},Q(),t.open=!0,Le(),Te(D??t.pending??W())}function ce(D){Be?.abort(),fe?.abort(),t.open=!1,D&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,Le(),I.focus({preventScroll:!0})}async function V(D,ee){t.pending=D,t.source=ee,t.nearby=void 0,g.textContent="落点待确认",Pe(),Le(),fe?.abort();const ae=fe=new AbortController;try{const ge=await a?.reverse(D,ae.signal);if(ae.signal.aborted||i.aborted)return;t.nearby=ge?.address??ge?.label,T&&ya(U,t.pending)&&(g.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),Le()}catch{!ae.signal.aborted&&!i.aborted&&(g.textContent=T&&ya(U,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function _e(D){const ee=G[D];ee&&(Q(),On(ee.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(ee),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,On(ee.point)?(ie(ee.point),V(ee.point,"search"),m.focus({preventScroll:!0})):(r?.invalidate(),t.open&&ce(!1),Le(),y.focus()))}function B(){t.beforeMap=void 0,r?.invalidate(),Q(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,fe?.abort(),t.open&&(Be?.abort(),t.open=!1),Le()}y.addEventListener("compositionstart",()=>{b=!0,Q()}),y.addEventListener("compositionend",()=>{b=!1,L()}),y.addEventListener("input",L);function L(){B();const D=y.value.trim();if(b||D.length<2||!a)return;const ee=re=new AbortController;E=setTimeout(async()=>{try{const ae=await a.search(D,n(),ee.signal);if(ee.signal.aborted||i.aborted)return;G=ae.slice(0,8),p.replaceChildren(),q=-1,G.forEach((ge,oe)=>{const ye=document.createElement("div");ye.id="reg-place-"+oe,ye.dataset.place=String(oe),ye.setAttribute("role","option"),ye.setAttribute("aria-selected","false"),ye.textContent=ge.label,p.append(ye)}),p.hidden=!G.length,y.setAttribute("aria-expanded",String(!!G.length)),K(G.length?"":"未找到候选，可保留手填地址。")}catch{!ee.signal.aborted&&!i.aborted&&K("地址检索暂不可用，可保留手填地址。")}},250)}p.addEventListener("pointerdown",D=>D.preventDefault()),p.addEventListener("click",D=>{const ee=D.target.closest("[data-place]");ee&&_e(Number(ee.dataset.place))}),y.addEventListener("blur",()=>Q()),y.addEventListener("keydown",D=>{if(b||D.isComposing||D.keyCode===229||!G.length)return;if(D.key==="Enter"&&q>=0){D.preventDefault(),_e(q);return}if(!["ArrowDown","ArrowUp"].includes(D.key))return;D.preventDefault(),q=N(q+(D.key==="ArrowDown"?1:-1),0,G.length-1),Array.from(p.children).forEach((ae,ge)=>ae.setAttribute("aria-selected",String(ge===q)));const ee=p.children[q];y.setAttribute("aria-activedescendant",ee.id),ee.scrollIntoView({block:"nearest"})}),I.onclick=()=>{t.open?ce(!0):(ie(),m.focus({preventScroll:!0}))},u("[data-map-confirm]").onclick=()=>{if(!T||!t.pending||!ya(U,t.pending))return;const D=t.pending,ee=t.location;(!ee?.confirmed||!Go(ee,D))&&(t.location={...D,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),r?.reset(),t.needsReview=!1,ce(!1)},u("[data-map-cancel]").onclick=()=>ce(!0);function te(){t.location=void 0,r?.reset(),t.needsReview=!1,ce(!1),(e.querySelector("[data-manual-position] > summary")??y).focus()}u("[data-map-address-only]").onclick=te,C&&(C.onclick=te),u("[data-map-use-address]").onclick=()=>{t.nearby&&(y.value=t.nearby,l())};function xe(D){!U||!T||(U.extentLabel?(Ie=N(Ie*2**D,1,8),Pe()):(t.zoom=N(t.zoom+D,3,18),Te(Pn(U,be))))}e.querySelectorAll("[data-map-zoom]").forEach(D=>D.onclick=()=>xe(Number(D.dataset.mapZoom)));let Se;m.addEventListener("pointerdown",D=>{!T||D.button!==0||D.target.closest("button,a")||(m.setPointerCapture(D.pointerId),Se={id:D.pointerId,x:D.clientX,y:D.clientY,start:{...be},moved:!1})}),m.addEventListener("pointermove",D=>{if(!Se||D.pointerId!==Se.id)return;const ee=D.clientX-Se.x,ae=D.clientY-Se.y;Math.abs(ee)+Math.abs(ae)>4&&(Se.moved=!0),Se.moved&&(be={x:Se.start.x-ee/Me,y:Se.start.y-ae/F},Pe())}),m.addEventListener("pointercancel",()=>{Se=void 0}),m.addEventListener("pointerup",D=>{if(!Se||D.pointerId!==Se.id||!U||!T)return;const ee=Se;if(Se=void 0,ee.moved){if(!U.extentLabel){const ge={x:ee.start.x-(D.clientX-ee.x)/Me,y:ee.start.y-(D.clientY-ee.y)/F};Te(Pn(U,ge))}return}const ae=m.getBoundingClientRect();V(Pn(U,{x:N((D.clientX-ae.left-De)/Me,0,1),y:N((D.clientY-ae.top-Oe)/F,0,1)}),"map")}),m.addEventListener("keydown",D=>{if(D.target!==m||!U||!T)return;if(D.key==="Enter"||D.key===" "){D.preventDefault(),t.pending?u("[data-map-confirm]").focus():V(Pn(U,be),"map");return}const ee=+(D.key==="ArrowRight")-+(D.key==="ArrowLeft"),ae=+(D.key==="ArrowDown")-+(D.key==="ArrowUp");if(ee||ae){D.preventDefault();const ge=tn(U,t.pending??W()),oe=ge&&ya(U,ge)?Fa(U,ge):be,ye={x:N(oe.x+ee*12/Me,0,1),y:N(oe.y+ae*12/F,0,1)};be=ye,V(Pn(U,ye),"map")}else(D.key==="+"||D.key==="-")&&(D.preventDefault(),xe(D.key==="+"?1:-1))}),e.addEventListener("keydown",D=>{b||D.isComposing||D.keyCode===229||D.key!=="Escape"||p.hidden&&!t.open||(D.preventDefault(),D.stopPropagation(),p.hidden?ce(!0):Q())});const Ge=new ResizeObserver(Pe);return Ge.observe(m),i.addEventListener("abort",()=>{Q(),Be?.abort(),fe?.abort(),Ge.disconnect()},{once:!0}),t.open?ie():Le(),{regionChanged:B}}const Bn=(e,t,a=!1)=>'<button type="button" class="pacom-btn'+(a?" pacom-btn--primary":"")+'" data-sp="'+e+'">'+t+"</button>",un=e=>e instanceof Error?e.message:"操作失败，请重试。";function Hi(e){const t=e.trim().split(/[\s,，、]+/).filter(Boolean);if(t.some(n=>!/^B([1-9]|10)$/i.test(n)))throw Error("请按 B1、B2 的格式填写楼层号。");const a=t.map(n=>-Number(n.slice(1)));if(new Set(a).size!==a.length)throw Error("地下楼层号不能重复。");return a}function op(e,t,a,n,s,l){const i=document.createElement("dialog");i.className="dep-modal-scrim reg-dialog spatial-form-dialog sp-dialog",i.setAttribute("aria-label","创建共用空间");const r=($,C,b)=>'<label><input type="radio" name="spaceKind" value="'+$+'" '+($==="outdoor"?"checked":"")+">"+je(b,16)+C+"</label>";i.innerHTML='<form class="dep-modal-card reg-form"><header class="dep-modal-head"><div><h3 class="dep-modal-title">创建共用空间</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">'+o(t.name)+'</span></p></div><button type="button" class="pacom-drawer-close" data-close-space aria-label="关闭">'+je("x",16)+'</button></header><div class="dep-modal-body"><div class="reg-fields"><p class="dep-modal-error" role="alert"></p><fieldset class="spatial-form-set"><legend>空间类型</legend><div class="spatial-form-types">'+r("outdoor","室外区域","map")+r("shared-underground","共用地下空间","layers")+'</div></fieldset><label class="spatial-form-field"><span>空间名称</span><input class="pacom-input" required maxlength="100" name="spaceName" value="室外区域"></label><label class="spatial-form-field"><span>用途</span><input class="pacom-input" name="usage" maxlength="120"></label><div class="spatial-form-levels" hidden><label class="spatial-form-field"><span>地下楼层</span><input class="pacom-input" disabled name="levels" placeholder="如 B1、B2" aria-describedby="space-level-format"></label><small id="space-level-format">可稍后添加，每层独立保存图纸。</small></div>'+(a.length?'<fieldset class="spatial-form-set"><legend>关联楼宇</legend><div class="spatial-form-options">'+a.map($=>'<label><input type="checkbox" name="building" value="'+o($.id)+'">'+o($.name)+"</label>").join("")+"</div><small>关联后可从楼宇进入此空间，访问权限单独设置。</small></fieldset>":"")+'</div></div><footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-sp="cancel">取消</button><button class="pacom-btn reg-primary" type="submit">创建共用空间</button></footer></form>',e.append(i),i.showModal();const u=i.querySelector("form"),y=u.querySelector("[name=spaceName]"),p=()=>u.querySelector("[name=spaceKind]:checked").value,c=u.querySelector("[name=levels]");let m=y.value;u.addEventListener("input",()=>{const $=p()==="outdoor",C=$?"室外区域":"共用地下空间";C!==m&&y.value===m&&(y.value=C),m=C,c.disabled=$,c.closest(".spatial-form-levels").hidden=$;let b="";if(!$)try{Hi(c.value)}catch(W){b=un(W)}c.setCustomValidity(b),u.querySelector("[role=alert]").textContent=b,u.querySelector("[type=submit]").disabled=!y.value.trim()||!!b});let h=!1,S="",f="",I="";const g=()=>{i.close(),i.remove(),l.isConnected&&l.focus({preventScroll:!0})};i.oncancel=$=>{$.preventDefault(),h||g()},i.querySelector("[data-sp=cancel]").onclick=g,i.querySelector("[data-close-space]").onclick=()=>{h||g()},u.onsubmit=async $=>{if($.preventDefault(),h)return;const C=u.querySelector("[role=alert]");C.textContent="";try{if(!I){const b=new FormData(u),W=y.value.trim();if(!W)throw y.focus(),Error("请填写空间名称。");const U={kind:p()==="outdoor"?"outdoor":"shared-underground",name:W,usage:String(b.get("usage")??"").trim(),relatedBuildingIds:b.getAll("building").map(String),levels:Hi(String(b.get("levels")??""))},T=JSON.stringify(U);if(T!==S&&(f=crypto.randomUUID(),S=T),h=!0,u.inert=!0,I=await n({...U,requestId:f}),!i.isConnected)return;for(const G of u.querySelectorAll("input,select"))G.disabled=!0;u.querySelector("[type=submit]").textContent="重新读取",u.querySelector("[data-sp=cancel]").textContent="关闭"}h=!0,u.inert=!0,await s(I),i.isConnected&&g()}catch(b){C.textContent=(I?"空间已创建。":"")+un(b)}finally{u.inert=!1,h=!1}}}function sp(e,t,a){if(e.kind==="shared-underground"&&!t)return"";const n=Uo(e,t||void 0),s=n.draft??n.current,l=Bn("upload",je("upload",16)+(s?" 更换图纸":" 上传图纸")),i=a&&s?'<details class="space-sheet-more"><summary aria-label="更多图纸操作">'+je("more-horizontal",16)+"</summary><div>"+l+(n.draft?Bn("discard","放弃待校准图"):"")+"</div></details>":"";return'<section class="sp-sheet" data-sheet-version="'+(s?.planVersion??0)+'"><div class="sp-sheet-heading"><h3>空间图纸</h3><span>'+(n.draft?"独立预览 · 待校准":s?.calibration?"已校准 · V"+s.planVersion:"")+"</span></div>"+(s?'<div class="sp-preview"><img alt="图纸独立预览" src="'+o(s.imageUrl)+'"><span class="sp-preview-status" role="status" hidden>图纸暂时无法读取，可打开原图重试。</span><div class="sp-points"></div></div><p class="space-file-name">'+o(s.fileName)+"</p>"+(n.current&&n.draft?'<p class="sp-sub">园区地图继续使用已校准的 V'+n.current.planVersion+"。</p>":""):'<p class="sp-sub">尚无图纸。</p>')+'<div class="sp-buttons">'+(s?Bn("original","查看原图"):"")+(a&&!s?l:"")+(a&&n.draft?Bn("calibrate","校准位置",!0):"")+i+'</div><input type="file" aria-label="选择空间图纸" accept="image/png,image/jpeg,image/webp" hidden><p role="alert"></p></section>'}function ip(e,t,a,n){const s=document.createElement("dialog");s.className="sp-original",s.setAttribute("aria-label","图纸原图"),s.innerHTML='<header><h2></h2><button type="button" class="pacom-btn" data-size disabled>原始尺寸</button><button type="button" class="pacom-btn" data-close>关闭</button></header><div class="sp-original-viewport" role="region" aria-label="图纸浏览区" tabindex="0"><img hidden><div class="sp-original-state"><span role="status"></span><button type="button" class="pacom-btn" data-retry hidden>重试</button></div></div>',s.querySelector("h2").textContent=t.fileName;const l=s.querySelector(".sp-original-viewport"),i=l.querySelector("img");i.alt=t.fileName;const r=s.querySelector("[data-size]"),u=l.querySelector(".sp-original-state"),y=u.querySelector("[role=status]"),p=u.querySelector("[data-retry]");i.onload=()=>{if(!s.open||n.aborted)return;u.hidden=!0,i.hidden=!1,r.disabled=!1;const h=e.querySelector(".sp-preview img");h?.complete&&!h.naturalWidth&&(h.src=t.imageUrl)},i.onerror=()=>{y.textContent="图纸暂时无法读取，请重试或重新打开资料。",p.hidden=!1};const c=()=>{y.textContent="正在读取图纸…",p.hidden=!0,u.hidden=!1,i.hidden=!0,r.disabled=!0,i.src=t.imageUrl};p.onclick=()=>{l.focus({preventScroll:!0}),c()},r.onclick=()=>{const h=l.toggleAttribute("data-native");r.textContent=h?"适应窗口":"原始尺寸",h&&l.scrollTo((l.scrollWidth-l.clientWidth)/2,(l.scrollHeight-l.clientHeight)/2),l.focus({preventScroll:!0})};const m=()=>{n.removeEventListener("abort",m),s.close(),s.remove(),a.isConnected&&a.focus({preventScroll:!0})};s.querySelector("[data-close]").onclick=m,s.oncancel=h=>{h.preventDefault(),h.stopPropagation(),m()},s.onclick=h=>{if(h.target!==s)return;const S=s.getBoundingClientRect();(h.clientX<S.left||h.clientX>S.right||h.clientY<S.top||h.clientY>S.bottom)&&m()},n.addEventListener("abort",m,{once:!0}),e.append(s),s.showModal(),c()}function lp(e,t,a,n,s,l,i){const r=new AbortController,u=a||void 0,y=G=>e.querySelector(G),p=(G,q)=>{const E=y('[data-sp="'+G+'"]');E&&(E.onclick=q)},c=e.querySelector(".sp-sheet");let m=!1;async function h(G){if(m||!e.isConnected)return;m=!0,e.setAttribute("aria-busy","true");const q=e.querySelector(".sp-edit [role=alert]")??e.querySelector(".sp-sheet>[role=alert],.sp-levels [role=alert]");try{await l(G)}catch(E){q&&(q.textContent=un(E))}finally{m=!1,e.removeAttribute("aria-busy")}}if(p("levels",()=>{if(y(".sp-levels"))return;const G=document.createElement("form");G.className="sp-levels",G.innerHTML='<label>地下楼层<input name="levels" required placeholder="例如 B3、B4"></label><p role="alert"></p><button class="pacom-btn" type="submit">添加</button>',e.append(G),G.querySelector("input").focus(),G.onsubmit=q=>{q.preventDefault();try{h({op:"levels",levels:Hi(G.querySelector("input").value)})}catch(E){G.querySelector("[role=alert]").textContent=un(E)}}}),!c)return()=>r.abort();const S=Uo(t,u),f=S.draft??S.current,I=y("[data-sp=original]");f&&I&&(I.onclick=()=>ip(e,f,I,r.signal));const g=c.querySelector(".sp-preview img"),$=c.querySelector(".sp-preview-status");if(g&&$){const G=()=>{const q=g.complete&&!g.naturalWidth;g.hidden=q,$.hidden=!q,c.querySelector(".sp-points").hidden=q};g.addEventListener("load",G,{signal:r.signal}),g.addEventListener("error",G,{signal:r.signal}),G()}const C=S.draft,b=c.querySelector("input");p("upload",()=>b.click());const W=c.querySelector("details"),U=W?.querySelector("summary");if(W&&U&&(W.addEventListener("keydown",G=>{G.key==="Escape"&&W.open&&(G.preventDefault(),G.stopPropagation(),W.open=!1,U.focus())}),W.addEventListener("click",G=>{G.target.closest("button")&&(W.open=!1,U.focus())}),e.addEventListener("pointerdown",G=>{W.contains(G.target)||(W.open=!1)},{signal:r.signal})),b.oncancel=()=>(U??y("[data-sp=upload]"))?.focus(),b.onchange=async()=>{const G=b.files?.[0];if(!G||m)return;const q=c.querySelector("[role=alert]");try{if(G.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const E=await tl(G),re=new Image;re.src=E,await re.decode(),r.signal.aborted||await h({op:"upload",floorId:u,fileName:G.name,imageUrl:E,widthPx:re.naturalWidth,heightPx:re.naturalHeight})}catch(E){q.textContent=un(E)}finally{b.value=""}},p("discard",()=>void h({op:"discard",floorId:u})),u&&S.current&&!C&&i){const G=c.querySelector(".sp-preview img");i(u).then(q=>{if(r.signal.aborted)return;const E=c.querySelector(".sp-points"),re=q.flatMap(be=>{const Ie=be.planPoint&&_c(S,be.planPoint.planVersion,be.planPoint);return Ie?[{pt:Ie,name:be.name}]:[]});function Be(){const be=Math.min(G.clientWidth/(G.naturalWidth||1),G.clientHeight/(G.naturalHeight||1)),Ie=G.naturalWidth*be,De=G.naturalHeight*be;E.style.inset="auto",E.style.left=(G.clientWidth-Ie)/2+"px",E.style.top=(G.clientHeight-De)/2+"px",E.style.width=Ie+"px",E.style.height=De+"px"}E.innerHTML=re.map(({pt:be,name:Ie})=>'<span class="sp-device" role="img" aria-label="'+o(Ie)+'" title="'+o(Ie)+'" style="left:'+100*be.x+"%;top:"+100*be.y+'%"></span>').join("");const fe=new ResizeObserver(Be);fe.observe(G),G.addEventListener("load",Be,{signal:r.signal}),Be(),r.signal.addEventListener("abort",()=>fe.disconnect(),{once:!0})}).catch(()=>{r.signal.aborted||(c.querySelector("[role=alert]").textContent="本层设备点位暂不可读取。")})}function T(G){if(e.querySelector(".sp-edit"))return;const q=C;if(!G&&!q)return;const E=document.createElement("form");E.className="sp-edit",e.classList.add("sp-editing"),c.hidden=!0,E.innerHTML="<h3>"+(G?"绘制室外边界":"校准位置")+'</h3><p class="sp-sub">'+(G?"按边界顺序选点，可直接输入测绘坐标。":"先在图纸上选点，再选择园区对应位置或填入测绘坐标。至少三个控制点和一个独立检查点。")+'</p><div class="sp-panels">'+(G?"":'<figure><figcaption>图纸</figcaption><div class="sp-image"><img alt="校准图纸" src="'+o(q.imageUrl)+'"></div></figure>')+'<figure><figcaption>园区位置</figcaption><div class="sp-image sp-reference"><span>正在读取园区底图…</span></div><small class="sp-credit"></small></figure></div><div class="sp-fields">'+(G?"":'<label>图上 X（%）<input name="x" type="number" min="0" max="100" step="any"></label><label>图上 Y（%）<input name="y" type="number" min="0" max="100" step="any"></label>')+'<label>经度<input name="lng" type="number" step="any"></label><label>纬度<input name="lat" type="number" step="any"></label><label>坐标系<select name="crs"><option>CGCS2000</option><option>WGS84</option></select></label>'+(G?"":'<label>点类型<select name="role"><option value="control">控制点</option><option value="check">检查点</option></select></label>')+Bn("add","添加点")+'</div><ol class="sp-pair-list"></ol>'+(G?"":'<label class="sp-tolerance">允许误差（m）<input name="tolerance" type="number" step="any" min="0" placeholder="按项目测量要求填写"></label>')+'<p role="status"></p><p role="alert"></p><footer>'+Bn("cancel-edit","取消")+(G?"":Bn("verify","检查偏差"))+'<button type="submit" class="pacom-btn pacom-btn--primary">'+(G?"保存边界":"确认校准")+"</button></footer>",e.append(E);const re=Te=>E.elements.namedItem(Te),Be=E.querySelector("[role=alert]"),fe=E.querySelector("[role=status]");let be;const Ie=G?(t.boundary??[]).map(Te=>({ground:Te,image:{x:0,y:0},check:!1})):[];Ie[0]&&(re("crs").value=Ie[0].ground.crs);const De=E.querySelector("ol");function Oe(){De.innerHTML=Ie.map((V,_e)=>"<li>"+(G?"顶点":V.check?"检查点":"控制点")+" "+(_e+1)+"<span>"+V.ground.lng.toFixed(6)+"°, "+V.ground.lat.toFixed(6)+'°</span><button type="button" data-remove="'+_e+'" aria-label="移除第 '+(_e+1)+' 个点">'+je("x",14)+"</button></li>").join("");for(const V of E.querySelectorAll(".sp-dot"))V.remove();const Te=E.querySelector(".sp-panels figure:first-child .sp-image"),ie=E.querySelector(".sp-reference"),ce=(V,_e,B)=>{const L=V.querySelector("img");if(!L?.naturalWidth)return;const te=Math.min(V.clientWidth/L.naturalWidth,V.clientHeight/L.naturalHeight),xe=L.naturalWidth*te,Se=L.naturalHeight*te,Ge=document.createElement("span");Ge.className="sp-dot",Ge.textContent=String(B+1),Ge.style.left=(V.clientWidth-xe)/2+xe*_e.x+"px",Ge.style.top=(V.clientHeight-Se)/2+Se*_e.y+"px",V.append(Ge)};Ie.forEach((V,_e)=>{!G&&Te&&ce(Te,V.image,_e),be&&V.ground.crs===be.crs&&ce(ie,Fa(be,V.ground),_e)})}const Me=new AbortController;r.signal.addEventListener("abort",()=>Me.abort(),{once:!0});const F=E.querySelector(".sp-reference");s?s.frame({purpose:"directory",center:n.location,province:n.province,city:n.city},Me.signal).then(async Te=>{const ie=new Image;ie.alt="园区定位底图",ie.src=Zs(Te),await ie.decode(),!Me.signal.aborted&&(be=Te,F.replaceChildren(ie),Gs(E.querySelector(".sp-credit"),Te),Oe())}).catch(()=>{Me.signal.aborted||(F.textContent="底图暂不可用，请输入测绘坐标。")}):F.textContent="请输入测绘坐标。";const N=new ResizeObserver(Oe);N.observe(F),Me.signal.addEventListener("abort",()=>N.disconnect(),{once:!0}),E.addEventListener("click",Te=>{const ie=Te.target,ce=ie.closest(".sp-image"),V=ce?.querySelector("img");if(ce&&V?.naturalWidth){const B=ce.getBoundingClientRect(),L=Math.min(B.width/V.naturalWidth,B.height/V.naturalHeight),te=V.naturalWidth*L,xe=V.naturalHeight*L,Se={x:(Te.clientX-B.left-(B.width-te)/2)/te,y:(Te.clientY-B.top-(B.height-xe)/2)/xe};if(Se.x<0||Se.x>1||Se.y<0||Se.y>1)return;if(ce===F&&be){const Ge=Pn(be,Se);re("lng").value=Ge.lng.toFixed(8),re("lat").value=Ge.lat.toFixed(8),re("crs").value=Ge.crs}else G||(re("x").value=(Se.x*100).toFixed(4),re("y").value=(Se.y*100).toFixed(4))}const _e=ie.closest("[data-remove]");_e&&(Ie.splice(Number(_e.dataset.remove),1),Oe(),fe.textContent="")});const K=Te=>{if(!re(Te).value.trim())throw Error("请补齐本组点位。");return Number(re(Te).value)};E.querySelector("[data-sp=add]").onclick=()=>{try{const Te={lng:K("lng"),lat:K("lat"),crs:re("crs").value};if(!Fc(Te)||Ie.some(ce=>ce.ground.crs!==Te.crs))throw Error("请核对经纬度并使用同一坐标系。");const ie=G?{x:0,y:0}:{x:K("x")/100,y:K("y")/100};if(ie.x<0||ie.x>1||ie.y<0||ie.y>1)throw Error("图上坐标应在 0 至 100% 之间。");Ie.push({ground:Te,image:ie,check:!G&&re("role").value==="check"});for(const ce of G?["lng","lat"]:["x","y","lng","lat"])re(ce).value="";!G&&Ie.filter(ce=>!ce.check).length>=3&&(re("role").value="check"),Oe(),Be.textContent="",fe.textContent=""}catch(Te){Be.textContent=un(Te)}};const Q=()=>{const Te=E.querySelector(".sp-image img");return{widthPx:q.widthPx||Te?.naturalWidth||0,heightPx:q.heightPx||Te?.naturalHeight||0}},Pe=()=>{const{widthPx:Te,heightPx:ie}=Q(),ce=Dc(Te,ie,Ie,K("tolerance"));fe.textContent="最大偏差 "+ce.maxErrorM.toFixed(2)+" m，符合本次允许误差。",Be.textContent=""},Le=E.querySelector("[data-sp=verify]");Le&&(Le.onclick=()=>{try{Pe()}catch(Te){fe.textContent="",Be.textContent=un(Te)}}),E.onsubmit=Te=>{Te.preventDefault();try{G||Pe(),h(G?{op:"boundary",vertices:Ie.map(ie=>ie.ground)}:{op:"calibrate",floorId:u,planVersion:q.planVersion,...Q(),pairs:Ie,toleranceM:K("tolerance")})}catch(ie){Be.textContent=un(ie)}},E.querySelector("[data-sp=cancel-edit]").onclick=()=>{Me.abort(),E.remove(),c.hidden=!1,e.classList.remove("sp-editing"),y("[data-sp="+(G?"boundary":"calibrate")+"]")?.focus()},Oe(),E.querySelector("input")?.focus()}return p("calibrate",()=>T(!1)),p("boundary",()=>T(!0)),()=>r.abort()}function Gr(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(p=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),p&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const p=s.getBoundingClientRect(),{width:c,height:m}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-c-8,p.right-c))+"px",n.style.top=Math.max(8,Math.min(innerHeight-m-8,p.bottom+m+14<innerHeight?p.bottom+6:p.top-m-6))+"px"}function r(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function u(p,c){l();const m=document.getElementById(p.getAttribute("aria-controls")??"");if(!m||!e.contains(m))return;n=m,s=p,p.setAttribute("aria-expanded","true"),n.showPopover(),i();const h=r();(c==="first"?h[0]:c==="last"?h.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",p=>{const c=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");c?c===s?l(!0):u(c,p.detail===0?"first":void 0):p.target.closest("[role=menuitem]")&&l()},a);const y=p=>{const c=p.target;n&&!n.contains(c)&&!s?.contains(c)&&l()};return document.addEventListener("pointerdown",y,{...a,capture:!0}),document.addEventListener("focusin",y,a),e.addEventListener("keydown",p=>{const c=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");if(c&&(p.key==="ArrowDown"||p.key==="ArrowUp")){p.preventDefault(),p.stopPropagation(),u(c,p.key==="ArrowUp"?"last":"first");return}if(!n)return;if(p.key==="Escape"){p.preventDefault(),p.stopPropagation(),l(!0);return}if(p.key==="Tab"){l(!0);return}const m=r(),h=m.indexOf(document.activeElement),S={ArrowDown:(h+1)%m.length,ArrowUp:h<=0?m.length-1:h-1,Home:0,End:m.length-1}[p.key];S!==void 0&&(p.preventDefault(),p.stopPropagation(),m[S]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}function go(e,t=""){return'data-show-space="'+o(e.id)+'"'+(t?' data-space-floor="'+o(t)+'"':"")}function rp(e){return(e.kind==="outdoor"?[{id:void 0,name:""}]:e.floors).flatMap(a=>{const n=Uo(e,a.id),s=n.draft??n.current;return s?[{name:a.name,url:s.imageUrl}]:[]})}function Kr(e,t=!1){const a=rp(e),n=t?a.slice(0,1):a.slice(0,2);return'<span class="space-sheet-images '+(t?"space-sheet-thumb":"")+'">'+(n.length?n.map(s=>'<span><img src="'+o(s.url)+'" alt="'+o((s.name?s.name+" ":"")+"图纸缩略图")+'">'+(!t&&s.name?"<small>"+o(s.name)+"</small>":"")+"</span>").join(""):je(e.kind==="outdoor"?"map":"layers",20))+"</span>"}function cp(e){return'<dl class="pd-project-facts">'+e.map(([t,a])=>'<div class="pd-fact"><dt>'+o(t)+"</dt><dd>"+o(a)+"</dd></div>").join("")+"</dl>"}function dp(e,t,a){return t.filter(n=>e.relatedBuildingIds.includes(n.id)).map(n=>n.name).join("、")||(a||e.relatedBuildingIds.length?"暂无可见楼宇":"未关联")}const pp=e=>e.usage?"共用空间 · "+e.usage:"共用空间";function up(e,t,a){const n=[[e.kind==="outdoor"?"所在层":a?"可见地下楼层":"地下楼层",e.kind==="outdoor"?"地表":e.floors.map(s=>s.name).join("、")||(a?"暂无可见楼层":"尚未建档")],["关联楼宇",dp(e,t,a)]];return'<article class="pd-card" aria-label="'+o(e.name)+'"><button class="pd-image-link" type="button" tabindex="-1" '+go(e)+' aria-label="查看'+o(e.name)+'">'+Kr(e)+'</button><div class="pd-summary-body"><header class="pd-title-row"><h3 class="pd-project-title"><button type="button" class="pd-title-link" '+go(e)+">"+o(e.name)+'</button></h3><button class="space-details-button" aria-label="查看'+o(e.name)+'资料" '+go(e)+">"+je("chevron-right",16)+'</button></header><p class="space-kind-caption">'+o(pp(e))+"</p>"+cp(n)+"</div></article>"}function mp(e,t,a,n){const s=e.flatMap(u=>"building"in u?[u.building]:[]),l=[...t].sort((u,y)=>+(u.kind!=="outdoor")-+(y.kind!=="outdoor")),i='<h3 class="catalog-section">项目空间<span class="catalog-badge">'+(e.length+t.length)+"</span></h3>";if(!a)return i+'<div class="space-card-grid">'+e.map(u=>'<article class="pd-card" aria-label="'+o("building"in u?u.building.name:"")+'">'+el(u,"card")+"</article>").join("")+l.map(u=>up(u,s,n)).join("")+"</div>";const r=e.flatMap(u=>{if(!("building"in u))return[];const y=u.building;return['<tr><td><span class="space-list-name">'+(Ns(u,!0)+"<span>"+Qi(u,"pd-row-name")+(y.usage?"<small>"+o(y.usage)+"</small>":"")+"</span>")+"</span></td><td>楼宇</td><td>"+o(u.floors)+"</td><td>"+zs(u,"list")+"</td></tr>"]});for(const u of l)r.push('<tr><td><span class="space-list-name"><button class="space-thumb-button" tabindex="-1" '+go(u)+' aria-label="查看'+o(u.name)+'图纸">'+Kr(u,!0)+'</button><span><button class="pd-row-name" '+go(u)+">"+o(u.name)+"</button>"+(u.usage?"<small>"+o(u.usage)+"</small>":"")+"</span></span></td><td>共用空间</td><td>"+(u.kind==="outdoor"?'<span aria-label="不适用">—</span>':o(u.floors.map(y=>y.name).join("、")||(n?"暂无可见楼层":"尚未建档")))+'</td><td><button class="space-details-button" aria-label="查看'+o(u.name)+'资料" '+go(u)+">"+je("chevron-right",16)+"</button></td></tr>");return i+'<div class="pd-tablebox"><table class="pd-table space-list" aria-label="项目空间列表"><colgroup><col><col><col><col></colgroup><thead><tr><th scope="col">名称</th><th scope="col">类型</th><th scope="col">'+(n?"可见楼层":"楼层")+'</th><th scope="col" aria-label="操作"></th></tr></thead><tbody>'+r.join("")+"</tbody></table></div>"}const Ui=38*Math.PI/180,Ii=(e,t,a)=>Math.min(Math.max(e,t),a);function Wi(e,t,a){return{x:t,y:e.tilted?a/Math.cos(Ui):a}}function Oo(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(Ui)-n*t.scale*Math.sin(Ui):l;return{x:e.width/2+s,y:e.height/2+i}}function vo(e,t){const a=Wi(e,e.width/2,-e.height/2),n=Wi(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=Ii(t.scale,l,Math.max(l*6,3));return{scale:i,x:Ii(t.x,s/i,e.imageWidth-s/i),y:Ii(t.y,-a.y/i,e.imageHeight-n.y/i)}}function fp(e,t,a=0){if(!t.length)return vo(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(S=>S.x),s=t.map(S=>S.y),l=Math.min(...n),i=Math.max(...n),r=Math.min(...s),u=Math.max(...s),y=Math.min(.65*e.width,Math.max(1,e.width-a-24)),p=Math.min(y/Math.max(1,i-l),.53*e.height/Math.max(1,u-r),2),c=vo(e,{x:(l+i)/2,y:(r+u)/2,scale:p}),h=e.width/2+(i-c.x)*c.scale-(e.width-a);return h<=0?c:vo(e,{...c,x:c.x+h/c.scale})}function gp(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(r=>[r,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const r=i.footprint;if(!r.length||!r.every($=>$&&ya(e,{lng:$.lng,lat:$.lat,crs:$.crs??e.crs})))continue;const u=r.map($=>Fa(e,{...$,crs:e.crs})),y=u[u.length-1];y.x===u[0].x&&y.y===u[0].y&&u.pop();let p=1/0,c=-1/0,m=1/0,h=-1/0;for(const $ of u)p=Math.min(p,$.x),c=Math.max(c,$.x),m=Math.min(m,$.y),h=Math.max(h,$.y);if(!(c>p&&h>m)||!Pc(u.map($=>({x:($.x-p)/(c-p),y:($.y-m)/(h-m)}))))continue;const S=r.reduce(($,C)=>$+C.lat,0)/r.length,f=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(S*Math.PI/180);if(!(f>0))continue;const I=u.map($=>({x:$.x*t,y:$.y*a})),g=i.heightMeters*t/f;Number.isFinite(g)&&l.push({base:I,height:g,depth:h*a})}return l.sort((i,r)=>i.depth-r.depth)}function vp(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,r){const u=document.createElementNS("http://www.w3.org/2000/svg","polygon");u.setAttribute("class",r),u.setAttribute("points",i.map(y=>y.x+","+y.y).join(" ")),s.append(u)}for(const i of t){const r=i.base.map(p=>Oo(a,n,p)),u=i.base.map(p=>Oo(a,n,p,i.height)),y=i.base.map((p,c)=>{const m=(c+1)%i.base.length;return{depth:p.y+i.base[m].y,points:[r[c],r[m],u[m],u[c]]}});for(const p of y.sort((c,m)=>c.depth-m.depth))l(p.points,"wall");l(u,"roof")}e.replaceChildren(s)}const bp=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}];function hp(e,t,a,n,s){const l=e.querySelector(".map-plan-layer"),i=t.flatMap($=>$.floors.map(C=>({id:C.id,name:C.name,space:$}))),r=[];for(const $ of t){const C=$.kind==="outdoor"?[void 0]:$.floors.map(b=>b.id);for(const b of C){const W=Uo($,b).current;W?.calibration&&r.push({space:$,floor:b,drawing:W})}}r.some($=>$.floor===a.plane)||delete a.plane;const u=$=>bp.map(C=>Tc(Bc($.drawing),C)),y=r.flatMap(u),p=e.querySelector(".sp-map-plane"),c=t.flatMap($=>($.kind==="outdoor"?[{id:"",name:$.name}]:$.floors.map(b=>({id:b.id,name:$.name+" · "+b.name}))).map(b=>({...b,space:$,sheets:Uo($,b.id||void 0)})).filter(b=>b.sheets.current||b.sheets.draft)).sort(($,C)=>+($.space.kind!=="outdoor")-+(C.space.kind!=="outdoor")),m=document.createElement("button"),h=document.createElement("div");m.type="button",m.className="map-drawing-trigger",m.setAttribute("aria-expanded","false"),h.id="map-drawing-choices",h.className="map-drawing-menu",h.hidden=!0,m.setAttribute("aria-controls",h.id),p.append(m,h);const S=()=>{h.hidden=!0,m.setAttribute("aria-expanded","false")};m.onclick=()=>{h.hidden=!h.hidden,m.setAttribute("aria-expanded",String(!h.hidden))},p.addEventListener("keydown",$=>{$.key==="Escape"&&!h.hidden&&($.preventDefault(),$.stopPropagation(),S(),m.focus())},{signal:s}),e.ownerDocument.addEventListener("pointerdown",$=>{p.contains($.target)||S()},{signal:s}),p.addEventListener("focusout",$=>{p.contains($.relatedTarget)||S()},{signal:s}),h.onclick=$=>{const C=$.target.closest("button");C&&(S(),m.focus({preventScroll:!0}),C.hasAttribute("data-map-plane")&&(a.plane=C.dataset.mapPlane||void 0,n()))};let f="";function I($){const C=$?r.filter(E=>u(E).every(re=>$(re))):[],b=i.filter(E=>C.some(re=>re.floor===E.id));$&&a.plane&&!b.some(E=>E.id===a.plane)&&delete a.plane;const W=b.find(E=>E.id===a.plane),U=b.length?"<h4>地图图层</h4>"+[{id:"",name:"地表"},...b.map(E=>({id:E.id,name:b.some(re=>re.id!==E.id&&re.name===E.name)?E.space.name+" · "+E.name:E.name}))].map(E=>'<button type="button" data-map-plane="'+o(E.id)+'" aria-pressed="'+(E.id===(a.plane??""))+'">'+o(E.name)+"</button>").join(""):"",T=c.filter(E=>E.sheets.draft||!C.some(re=>re.space.id===E.space.id&&(re.floor??"")===E.id)),G=T.length?"<h4>"+(T.every(E=>E.sheets.draft)?"独立图纸 · 待校准":"独立图纸")+"</h4>"+T.map(E=>'<button type="button" data-show-space="'+o(E.space.id)+'" data-space-floor="'+o(E.id)+'">'+je("file-text",14)+o(E.name)+"</button>").join(""):"",q=U+G;p.hidden=!q,f!==q&&(f=q,h.innerHTML=q,m.innerHTML=je(b.length?"layers":"file-text",16)+o(W?.name??(b.length?"地表":"图纸"))+je("chevron-down",12))}I();function g($){I($),e.toggleAttribute("data-underground",!!a.plane);const C=new Map([...l.querySelectorAll(":scope > g")].map(W=>[W.dataset.space,W])),b="http://www.w3.org/2000/svg";for(const W of r.filter(U=>U.floor===a.plane)){const U=W.floor??W.space.id,T=u(W).map($);if(!T.every(be=>!!be))continue;const[G,q,E]=T;let re=C.get(U);if(!re){re=document.createElementNS(b,"g"),re.dataset.space=U;const be=document.createElementNS(b,"image");if(be.dataset.space=U,be.setAttribute("width","1"),be.setAttribute("height","1"),be.setAttribute("preserveAspectRatio","none"),be.setAttribute("aria-label",W.drawing.fileName),be.setAttribute("href",W.drawing.imageUrl),re.append(be),l.append(re),!W.floor&&W.space.boundary?.length){const Ie=document.createElementNS(b,"clipPath");Ie.id="clip-"+crypto.randomUUID(),Ie.append(document.createElementNS(b,"polygon")),re.prepend(Ie),re.setAttribute("clip-path","url(#"+Ie.id+")")}}const Be=re.querySelector("image"),fe=re.querySelector("polygon");if(fe){const be=W.space.boundary.map($);fe.setAttribute("points",be.every(Ie=>!!Ie)?be.map(Ie=>Ie.x+","+Ie.y).join(" "):"")}C.delete(U),Be.setAttribute("transform","matrix("+[q.x-G.x,q.y-G.y,E.x-G.x,E.y-G.y,G.x,G.y].join(" ")+")"),Be.setAttribute("opacity",W.floor?"0.94":"0.68")}for(const W of C.values())W.remove()}return{reference:y,paint:g,fitPoints($){return y.flatMap(C=>{const b=tn($,C);return b?[Fa($,b)]:[]})}}}function yp(e){const t=e[0];if(!t)return;const a=e.filter(c=>c.crs===t.crs),n=a.map(c=>c.lng),s=a.map(c=>c.lat),l=(Math.max(...n)+Math.min(...n))/2,i=(Math.max(...s)+Math.min(...s))/2,r=Math.cos(i*Math.PI/180),u=Math.max(25e-5,(Math.max(...n)-Math.min(...n))*r/2,(Math.max(...s)-Math.min(...s))/2)*1.5,y=document.createElement("canvas");y.width=y.height=1024;const p=y.getContext("2d");p.fillStyle="#fafafa",p.fillRect(0,0,1024,1024),p.strokeStyle="#d9ddde";for(let c=0;c<=1024;c+=64)p.beginPath(),p.moveTo(c,0),p.lineTo(c,1024),p.moveTo(0,c),p.lineTo(1024,c),p.stroke();return{crs:t.crs,projection:"web-mercator",bounds:{west:l-u/r,east:l+u/r,north:i+u,south:i-u},imageUrl:y.toDataURL(),attribution:"园区坐标网",attributionUrl:""}}function $p(e,t,a,n,s,l,i=[]){const r=t.length?Ko(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",u=i.filter(D=>D.boundary&&D.boundary.length>=3&&D.boundary.every(ee=>Rn(ee)&&Na(ee.crs))),y=t.filter(D=>{const ee=Yt(D);return ee.location?.confirmed&&Rn(ee.location)&&Na(ee.location.crs)}),p=(D,ee,ae)=>`<button type="button" data-map-tool="${D}" aria-label="${ee}">${ae}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${r}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <svg class="map-plan-layer" aria-label="已校准空间图纸"></svg><div class="map-gesture" tabindex="0" role="group" aria-label="${r}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="项目直属空间边界"></svg><div class="map-markers"></div><div class="sp-map-plane"></div>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${p("layer","切换底图",je("map"))}</div>
        <div role="group" aria-label="地图视角">${p("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${p("fit","显示全部"+r,je("scan"))}${p("in","放大",je("plus"))}${p("out","缩小",je("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const c=e.querySelector("figure"),m=c.querySelector(".map-ground"),h=c.querySelector(".map-buildings"),S=c.querySelector(".map-gesture"),f=c.querySelector(".map-spaces"),I=u.map(D=>{const ee=document.createElementNS("http://www.w3.org/2000/svg","polygon");return ee.setAttribute("role","button"),ee.setAttribute("aria-label",D.name),ee.dataset.showSpace=D.id,ee.style.display="none",ee.addEventListener("keydown",ae=>{(ae.key==="Enter"||ae.key===" ")&&(ae.preventDefault(),ee.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),f.append(ee),{space:D,shape:ee,points:[]}}),g=c.querySelector(".map-markers"),$=c.querySelector(".catalog-map-tools"),C=c.querySelector("[role=status]"),b=c.querySelector("[data-map-retry]"),W=c.querySelector("figcaption"),U=new AbortController,T={signal:U.signal};let G,q,E,re,Be=!0,fe=[],be=n.layer??"street",Ie=[],De,Oe,Me=0,F=l;const N=hp(c,i,n,()=>{Le(),s(),B(),V()},U.signal),K=[...u.flatMap(D=>D.boundary),...N.reference],Q=D=>c.querySelector(`[data-map-tool="${D}"]`);function Pe(){return{width:c.clientWidth,height:c.clientHeight,imageWidth:q?.naturalWidth??1,imageHeight:q?.naturalHeight??1,tilted:!n.plane&&!!n.view3d&&fe.length>0}}function Le(D=!1){clearTimeout(Me);const ee=Oe;De?.remove(),De=void 0,Oe=void 0,ee?.setAttribute("aria-expanded","false"),D&&ee?.isConnected&&ee.focus({preventScroll:!0})}function Te(){if(!De||!Oe)return;const D=c.getBoundingClientRect(),ee=Oe.getBoundingClientRect(),ae=Math.min(D.width-De.offsetWidth-8,Math.max(8,ee.left-D.left+ee.width/2-De.offsetWidth/2)),ge=ee.top-D.top-De.offsetHeight-5;De.style.left=Math.max(8,ae)+"px",De.style.top=Math.max(8,Math.min(D.height-De.offsetHeight-26,ge>=8?ge:ee.bottom-D.top+5))+"px"}function ie(D,ee,ae=!1){Oe!==D&&Le(),clearTimeout(Me),Oe=D,D.setAttribute("aria-expanded","true"),De||(De=document.createElement("aside"),De.className="catalog-popup",De.setAttribute("aria-label",r+"摘要"),c.append(De),De.onpointerenter=()=>clearTimeout(Me),De.onpointerleave=ge=>{ge.pointerType==="mouse"&&ce()}),De.innerHTML=(ee.length===1?el(ee[0],"map"):"<h4>同一位置的"+r+"</h4>"+ee.map(Yt).map(ge=>`<button type="button" data-map-choice="${o(ge.id)}">${o(ge.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${r}摘要">${je("x",14)}</button>`,De.querySelector(".map-close").onclick=()=>Le(!0);for(const ge of De.querySelectorAll("[data-map-choice]"))ge.onclick=()=>{const oe=ee.find(ye=>Yt(ye).id===ge.dataset.mapChoice);oe&&ie(D,[oe],!0)};Te(),ae&&De.querySelector("button")?.focus({preventScroll:!0})}function ce(){clearTimeout(Me),Me=window.setTimeout(()=>{!De?.matches(":hover,:focus-within")&&!Oe?.matches(":hover,:focus-visible")&&!De?.querySelector(":popover-open")&&Le()},220)}function V(){if(!q||!E)return;const D=Pe();if(!D.width||!D.height)return;const ee=c.getBoundingClientRect();if(Be||!re){const oe=Ie.find(O=>!O.pin.hidden)?.pin.offsetWidth||44,ye=ee.right-$.getBoundingClientRect().left+oe/2+4;re=fp(D,[...Ie.map(O=>O.point),...I.flatMap(O=>O.points),...N.fitPoints(E).map(O=>({x:O.x*D.imageWidth,y:O.y*D.imageHeight}))],ye)}else re=vo(D,re);const ae=re;vp(h,fe,D,ae),N.paint(oe=>{const ye=tn(E,oe);if(!ye)return;const O=Fa(E,ye);return Oo(D,ae,{x:O.x*D.imageWidth,y:O.y*D.imageHeight})});for(const{shape:oe,points:ye}of I)ye.length&&oe.setAttribute("points",ye.map(O=>{const A=Oo(D,ae,O);return A.x+","+A.y}).join(" "));m.style.transform=D.tilted?"rotateX(38deg)":"none",q.style.width=D.imageWidth*ae.scale+"px",q.style.height=D.imageHeight*ae.scale+"px",q.style.left=D.width/2-ae.x*ae.scale+"px",q.style.top=D.height/2-ae.y*ae.scale+"px";const ge=[...c.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(oe=>!oe.hasAttribute("hidden")).map(oe=>oe.getBoundingClientRect());for(const oe of Ie){const{x:ye,y:O}=Oo(D,ae,oe.point),A=oe.pin;A.style.left=ye+"px",A.style.top=O+"px",A.hidden=ye<0||O<0||ye>D.width||O>D.height,A.hidden||ge.push(A.getBoundingClientRect())}for(const{pin:oe}of Ie){const ye=oe.querySelector(".map-marker-name");if(ye.hidden=oe.hidden,ye.hidden)continue;let O=!1;for(const A of["right","left","above","below"]){ye.dataset.side=A;const me=ye.getBoundingClientRect();if(me.left>=ee.left+3&&me.right<=ee.right-3&&me.top>=ee.top+3&&me.bottom<=ee.bottom-3&&!ge.some(P=>me.left<P.right&&me.right>P.left&&me.top<P.bottom&&me.bottom>P.top)){ge.push(me),O=!0;break}}ye.hidden=!O}Oe?.hidden?Le():Te(),Q("in").disabled=vo(D,{...ae,scale:ae.scale*1.4}).scale-ae.scale<1e-5,Q("out").disabled=ae.scale-vo(D,{...ae,scale:ae.scale/1.4}).scale<1e-5}function _e(){if(Ie=[],g.replaceChildren(),!E||!q)return;for(const ee of I){const ae=ee.space.boundary.map(ge=>tn(E,ge));ee.points=ae.every(ge=>ge&&ya(E,ge))?ae.map(ge=>{const oe=Fa(E,ge);return{x:oe.x*q.naturalWidth,y:oe.y*q.naturalHeight}}):[],ee.shape.style.display=ee.points.length?"":"none",ee.shape.setAttribute("tabindex",ee.points.length?"0":"-1")}const D=new Map;for(const ee of y){const ae=tn(E,Yt(ee).location);if(!ae||!ya(E,ae))continue;const ge=ae.lng+","+ae.lat,oe=D.get(ge);oe?oe.items.push(ee):D.set(ge,{items:[ee],point:Fa(E,ae)})}for(const{items:ee,point:ae}of D.values()){const ge=Yt(ee[0]),oe=document.createElement("button");oe.type="button",oe.className="map-marker",oe.dataset.pin=ge.id,oe.setAttribute("aria-expanded","false"),oe.setAttribute("aria-label","查看"+ee.map(ye=>Yt(ye).name).join("、")+"的"+r+"摘要"),oe.innerHTML=je("map-pin",20)+`<span class="map-marker-name">${o(ee.length===1?ge.name:ee.length+" 个"+r)}</span>`,oe.onpointerenter=ye=>{ye.pointerType==="mouse"&&oe!==Oe&&!De?.matches(":focus-within")&&ie(oe,ee)},oe.onpointerleave=ye=>{ye.pointerType==="mouse"&&ce()},oe.onclick=ye=>ie(oe,ee,ye.detail===0),Ie.push({items:ee,pin:oe,point:{x:ae.x*q.naturalWidth,y:ae.y*q.naturalHeight}}),g.append(oe)}}function B(){const D=Q("layer"),ee=E?E.layer??"street":be,ae=ee==="satellite",ge=ae?"卫星影像":"标准地图",oe=ae?"标准地图":"卫星影像",ye=E?`当前${ge}，切换到${oe}`:`${ge}${G?"加载中":"未加载"}，切换到${oe}`;D.dataset.layer!==ee&&(D.innerHTML=je(ae?"satellite":"map"),D.dataset.layer=ee),D.setAttribute("aria-label",ye),D.setAttribute("aria-disabled",String(!!G||!a||!y.length&&!u.length&&!N.reference.length));const O=Q("camera"),A=!n.plane&&!!n.view3d&&fe.length>0;O.textContent=A?"3D":"2D",O.setAttribute("aria-label",A?"当前 3D，切换到 2D":fe.length?"当前 2D，切换到 3D":"地图视角 2D"),O.setAttribute("aria-disabled",String(!!n.plane||!fe.length)),O.disabled=!q}async function L(D=be){G?.abort();const ee=G=new AbortController;be=D;const ae=y.find(ge=>Yt(ge).id===n.selectedId)??y[0];if(Le(),b.hidden=!0,q||(Q("in").disabled=Q("out").disabled=Q("fit").disabled=!0),B(),!a&&!K.length||!ae&&!K.length){G=void 0,B(),C.textContent=y.length||u.length?"地图服务暂不可用，可在卡片或列表中查看。":"当前"+r+"没有已确认的可用位置。";return}C.textContent="正在读取地图…";try{const ge=ae?Yt(ae).location:u[0]?.boundary?.[0]??N.reference[0],oe=[...y.map(Z=>Yt(Z).location),...K],ye=oe.filter(Z=>Z.crs===ge.crs),O=ye.map(Z=>Z.lng),A=ye.map(Z=>Z.lat),me={west:Math.min(...O),east:Math.max(...O),south:Math.min(...A),north:Math.max(...A)};let P,ne=!1;try{if(!a)throw Error("缺少底图服务");P=await a.frame({province:ae?.project.province,city:ae?.project.city,center:ge,bounds:me,referencePoints:oe,purpose:"directory",layer:D},ee.signal)}catch(Z){if(ee.signal.aborted||q||D==="satellite")throw Z;const ue=yp(K);if(!ue)throw Z;P=ue,ne=!0}if(ee.signal.aborted)return;if((P.layer??"street")!==D)throw Error("服务返回的图层与所选图层不符。");const Fe=new Image;if(Fe.alt=D==="satellite"?"项目卫星影像":"项目标准地图",Fe.draggable=!1,Fe.src=ne?P.imageUrl:Zs(P),ne&&(Fe.alt="园区坐标网"),await Fe.decode(),ee.signal.aborted)return;const pt=E,Qe=q,it=re,k=gp(P,Fe.naturalWidth,Fe.naturalHeight,t);if(q=Fe,E=P,fe=k,m.replaceChildren(Fe),ne?(W.hidden=!1,W.textContent="园区坐标网 · 地理底图未加载"):Gs(W,P),n.view3d&&!fe.length&&(n.view3d=!1),n.layer=D,s(),Le(),Ie=[],g.replaceChildren(),!Be&&pt&&Qe&&it&&pt.crs===P.crs){const Z=Fa(P,Pn(pt,{x:it.x/Qe.naturalWidth,y:it.y/Qe.naturalHeight}));re={x:Z.x*Fe.naturalWidth,y:Z.y*Fe.naturalHeight,scale:it.scale*Qe.naturalWidth/Fe.naturalWidth*(P.bounds.east-P.bounds.west)/(pt.bounds.east-pt.bounds.west)}}else Be=!0;_e(),B(),V(),Q("fit").disabled=!1;const R=Ie.reduce((Z,ue)=>Z+ue.items.length,0),H=R===t.length?"显示全部"+r:"复位当前地图";if(Q("fit").setAttribute("aria-label",H),C.textContent=R===t.length?"":`此图显示 ${R} / ${t.length} 个${r}。其余${r}可在卡片或列表中查看。`,F){const{selector:Z,markerId:ue}=F,Ce=c.querySelector(Z),Ue=Ce?.getClientRects().length?Ce:Ie.find(Ze=>Ze.items.some(bt=>Yt(bt).id===ue))?.pin;Ue?.getClientRects().length&&Ue.focus({preventScroll:!0}),F=void 0}}catch{if(ee.signal.aborted)return;const ge=D==="satellite"?"卫星影像":"标准地图";C.textContent=ge+"暂不可用。"+(q?"已保留当前底图。":"可重试或切换底图。"),b.hidden=!1}finally{G===ee&&!ee.signal.aborted&&(G=void 0,B())}}function te(D){re&&(re.scale*=D,Be=!1,V())}c.addEventListener("click",D=>{const ee=D.target.closest("[data-map-tool]")?.dataset.mapTool;if(ee==="layer"&&!G&&a&&(y.length||u.length||N.reference.length)){const ae=E?E.layer??"street":be;L(ae==="street"?"satellite":"street")}ee==="camera"&&q&&fe.length&&!n.plane&&(n.view3d=!n.view3d,s(),B(),V()),(ee==="in"||ee==="out")&&te(ee==="in"?1.35:1/1.35),ee==="fit"&&(Be=!0,V())},T),b.onclick=()=>void L();for(const D of c.querySelectorAll("[data-map-tool]"))D.onpointerenter=D.onfocus=()=>{delete D.dataset.tipDismissed};c.addEventListener("keydown",D=>{if(D.key==="Escape"){const ee=c.querySelector("[data-map-tool]:hover"),ae=c.querySelector("[data-map-tool]:focus-visible");ee&&(ee.dataset.tipDismissed=""),ae&&(ae.dataset.tipDismissed="")}D.key==="Escape"&&De&&(D.stopPropagation(),D.preventDefault(),Le(!0))},T),S.onkeydown=D=>{if(!re)return;if(D.key==="+"||D.key==="="||D.key==="-"){D.preventDefault(),te(D.key==="-"?1/1.35:1.35);return}const ee=70/re.scale,ae={ArrowUp:[0,-ee],ArrowDown:[0,ee],ArrowLeft:[-ee,0],ArrowRight:[ee,0]}[D.key];ae&&(D.preventDefault(),re.x+=ae[0],re.y+=ae[1],Be=!1,V())};let xe;const Se=D=>{const ee=S.getBoundingClientRect();return Wi(Pe(),D.clientX-ee.left-ee.width/2,D.clientY-ee.top-ee.height/2)};S.onpointerdown=D=>{D.button!==0||!re||(Le(),xe={id:D.pointerId,at:Se(D),camera:{...re}},S.setPointerCapture(D.pointerId))},S.onpointermove=D=>{if(!xe||D.pointerId!==xe.id)return;const ee=Se(D),ae=xe.camera;Be=!1,re={...ae,x:ae.x+(xe.at.x-ee.x)/ae.scale,y:ae.y+(xe.at.y-ee.y)/ae.scale},V()},S.onlostpointercapture=()=>{xe=void 0};const Ge=new ResizeObserver(V);return Ge.observe(c),L(),()=>{G?.abort(),U.abort(),Ge.disconnect(),Le()}}function wp(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),r=[...i.querySelectorAll("[data-directory-mode]")],u=new AbortController,y={signal:u.signal},p=Gr(t);let c;const m=new Map(a.map(S=>[Yt(S).id,S]));function h(){c?.(),c=void 0,p.close();const S=r.find(I=>I.dataset.directoryMode===n.mode)??r[0],f=Xi(i.parentElement);for(const I of r)I.setAttribute("aria-selected",String(I===S)),I.tabIndex=I===S?0:-1;if(ho(i.parentElement,f),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",S.id),!a.length&&l.empty&&!l.spaces?.length)t.innerHTML=l.empty;else if(n.mode==="map")c=$p(t,a,s,n,l.remember,l.focusTarget,l.spaces),l.focusTarget=void 0;else if(l.spaces!==void 0)t.innerHTML=mp(a,l.spaces,n.mode==="list",!!l.partial);else if(n.mode==="list"){const[I,g]=n.sort.split("-");t.innerHTML=Dd(a,I==="count"?"count":"name",g!=="desc")}else t.innerHTML=Pd(a)}for(const S of r){const f=()=>{delete S.dataset.tipDismissed,S.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};S.addEventListener("pointerenter",f,y),S.addEventListener("focus",f,y),S.addEventListener("click",()=>{const I=S.dataset.directoryMode;n.mode!==I&&(n.mode=I,l.remember(),h())},y)}return i.ownerDocument.addEventListener("keydown",S=>{if(S.key==="Escape")for(const f of r)f.matches(":hover,:focus-visible")&&(f.dataset.tipDismissed="")},y),t.addEventListener("click",S=>{const f=S.target.closest("button");if(!f)return;const I=f.dataset.sort;if(I){const $=n.sort===I+"-asc"||I==="name"&&n.sort==="default";n.sort=I+($?"-desc":"-asc"),l.remember(),h(),t.querySelector('[data-sort="'+I+'"]')?.focus({preventScroll:!0});return}const g=f.dataset.openProject??f.dataset.drillBuilding??f.dataset.catalogImage??f.dataset.viewCatalogProject??f.dataset.viewCatalogBuilding??f.dataset.editCatalogProject??f.dataset.editCatalogBuilding;if(!(!g||!m.has(g)))if(n.selectedId=g,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),f.hasAttribute("data-edit-catalog-project")||f.hasAttribute("data-edit-catalog-building")){if(!m.get(g).editable)return;const $=CSS.escape(g),C=n.mode==="map"?`[data-pin="${$}"]`:`#catalog-panel [data-project-more="${$}"]`;l.edit(g,C)}else if(f.hasAttribute("data-view-catalog-project")||f.hasAttribute("data-view-catalog-building")){const $=CSS.escape(g),C=n.mode==="map"?'[data-pin="'+$+'"]':'#catalog-panel [data-project-more="'+$+'"]';l.inspect(g,C)}else l.open(g)},y),t.addEventListener("error",S=>{if(!(S.target instanceof HTMLImageElement))return;const f=S.target.closest(".pd-cover,.pd-thumb"),I=f?.querySelector("template");f&&I&&(f.classList.add("is-placeholder"),f.replaceChildren(I.content.cloneNode(!0)))},{...y,capture:!0}),h(),()=>{u.abort(),p.dispose(),c?.()}}function Yr(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",r=a?"更换图片":"选择图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop reg-project-image${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${je("upload",16)}<span data-upload-caption>${r}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${r}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>移除图片</button></div></div>`}function Xr(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const u=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(u)},s.onclick=u=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!u.target.closest("label,button,input")&&n.click()};let i=0;const r=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=u=>{!u.dataTransfer?.types.includes("Files")||t()||(u.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=u=>{u.dataTransfer?.types.includes("Files")&&(u.preventDefault(),u.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&r()},s.ondrop=u=>{u.preventDefault(),r(),t()||a(u.dataTransfer?.files[0])}}function Jr(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Qr=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,vn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',bn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Sp='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',mn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',po='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',No='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',xp='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',kp='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Bl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Rl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',zl='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Zo=je("x",16),ec=je("check",14),Ip="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",tc=Ip.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Ol(e){return tc.find(([t])=>t===e)?.[1]??[]}const jp=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ba(e){return Array.from(String(e??"")).length}function Rt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function uo(e){const t=Rt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(r=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(r));return l&&i}function Ks(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return uo(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=jp.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function Ja(e){const t=Rt(e);if(!t)return"请输入有效的手机号码";const a=Ks(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function qs(e){const t=Rt(e);if(!t)return"请输入电子邮箱或手机号码";const a=Ks(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function fn(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return uo(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:Ks(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Nl(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Hl(e){const t=Rt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Vi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Ep="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Zi(e){if(!e)return"请设置密码";const t=Ba(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>Ep.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function ac(){return"https://docs.pacom.cn".trim()}function Ul(){const e=ac(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function nc(){const e=ac();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function oc(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Zo}</button>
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
              ${`${No}<span>复制</span>`}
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
  `}function co(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${Sp}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function sc(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,r=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const u=p=>{s.style.height=`${Math.max(r,Math.round(i+p.clientY-l))}px`},y=()=>{t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",y),t.removeEventListener("pointercancel",y)};t.addEventListener("pointermove",u),t.addEventListener("pointerup",y),t.addEventListener("pointercancel",y)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function ic(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function lc(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${ec}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${No}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function rc(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(u=>!u.closest("[hidden]")&&u.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],r=document.activeElement;n.shiftKey?(!r||r===l||!e.contains(r))&&(n.preventDefault(),i.focus()):(!r||r===i||!e.contains(r))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function Lp(e){const t=e.manual??_o(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,r)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(r)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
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
  </details>`}function Cp(e,t,a){const n=e.querySelector("[data-manual-position]"),s=C=>n.querySelector(`[name="${C}"]`),l=s("pLng"),i=s("pLat"),r=s("pConfirmLocation"),u=n.querySelector("[name=pCrs]"),y=n.querySelector("[data-manual-confirm]"),p=n.querySelector("[data-coordinate-error]"),c=n.querySelector("[data-reset-coordinates]"),m=n.querySelector("[data-crs-record]"),h=n.querySelector("[data-crs-name]"),S=n.querySelector("[data-crs-field]"),f=n.querySelector("[data-map-address-only]");function I(){const C=_o(t.position.location);t.manual={...C,open:n.open},l.value=C.lng,i.value=C.lat,u.value=C.crs,r.checked=!1}function g(){n.hidden=t.position.open;const C=t.manual,b=C&&Ri(C,t.position.location),W=!!C?.editCrs||!!b?.changed||!Na(t.position.location?.crs);m.hidden=W,S.hidden=!W,h.textContent=yo(t.position.location?.crs),f.hidden=!t.position.location&&!C?.lng&&!C?.lat,c.hidden=!b?.changed,y.hidden=!(b?.changed&&b.valid),y.parentElement.hidden=y.hidden&&c.hidden,r.checked=!y.hidden&&!!C?.confirmed,y.querySelector("span").textContent=b?.point?"确认使用这组坐标":"确认清除项目坐标",p.hidden=!b?.changed||b.valid,p.textContent=!C?.crs&&C?.lng&&C.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const $=C=>{t.manual||(t.manual=_o(t.position.location));const b=t.manual;(b.lng!==l.value||b.lat!==i.value||b.crs!==u.value)&&(b.confirmed=!1),Object.assign(b,{lng:l.value,lat:i.value,crs:u.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),C.target===r&&(b.confirmed=r.checked),g()};return n.addEventListener("input",$),n.addEventListener("change",$),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=_o(t.position.location)).editCrs=!0,g(),u.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=_o(t.position.location)).open=n.open)}),c.onclick=()=>{I(),g(),a(),l.focus()},g(),{sync:g,reset:I,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const C=t.manual&&Ri(t.manual,t.position.location);return C?.changed&&C.valid&&t.manual?.confirmed?C.point??void 0:t.position.location}}}function ji(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function qp(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function cc(e,t){return!Go(e,t)||!!(e?.confirmed&&!t?.confirmed)}function Wl(e,t,a=!1){return e?a||!e.confirmed||!Rn(e)||!Na(e.crs)?"地图位置待核对":cc(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function dc(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,r=e.manual&&Ri(e.manual,n),u=(p,c)=>({status:p,reason:c,next:void 0});if(s)return u("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(r?.changed){if(i)return u("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!r.valid||!e.manual?.confirmed)return u("手动坐标待确认","请核对手动坐标");const p=r.point?{...r.point,confirmed:!0,confirmedAt:a}:null;return{status:Wl(p,t?.location),reason:"",next:p}}if(l&&!(t?.location&&Go(t.location,n)))return u("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const p=l&&["province","city","address"].some(c=>e[c].trim()!==(t[c]??"").trim());return{status:Wl(n,t.location,p),reason:"",next:n}}let y="";if(l)y="地址已更改，原落点将保留";else if(n){const p=Mr(n);y=p?`${n.confirmed?"已确认":"待核对"} · ${p} · 坐标系 ${yo(n.crs)}`:"坐标无效，请核对"}return{status:y,reason:"",next:n}}function Vl(e,t,a){const{reason:n,next:s}=dc(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const r=e[i].trim();r!==(t[i]??"").trim()&&(l[i]=r)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),cc(s,t.location)&&(l.location=s??null),l}function Do(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function Zl(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${Do(Dr,e.projectType,"请选择")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${Do(Object.keys(Hs),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${Do(Hs[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${ep(!!a)}${a?Lp(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${Do(Td,e.timezone,a&&!e.timezone?"尚未设置":void 0,Tr)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Yr("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Ap(e,t,a,n,s){const l=F=>e.querySelector(F),i=l("[name=pName]"),r=l("[name=pType]"),u=l("[name=pProvince]"),y=l("[name=pCity]"),p=l("[name=pAddr]"),c=l("[name=pTimezone]"),m=l("[name=pDescription]"),h=l("[type=submit]"),S=l("[data-object-error]"),f=l("[data-reg-drop]"),I=l("[data-object-image]"),g=l("[data-object-preview] img");let $=!1,C=!1;const b=n.kind==="edit"?n.project:void 0,W=b?Cp(e,t,q):void 0,U=e.querySelector(".reg-position"),T=l("[data-position-text]"),G=e.querySelector("[data-map-edit-note]");p.value=t.address;function q(){Object.assign(t,{name:i.value,projectType:r.value,province:u.value,city:y.value,address:p.value,timezone:c.value,description:m.value}),W?.sync();const{status:F,reason:N}=dc(t,b);U&&(U.hidden=!F),T.textContent=F,G&&(G.hidden=!(t.position.open&&N),G.textContent=G.hidden?"":F);const K=b&&Vl(t,b);let Q="";$?Q=b?"正在保存项目":"正在创建项目":t.imageRead?Q="正在读取图片":t.name.trim()?N?Q=N:K&&!Object.keys(K).length&&(Q="尚无更改"):Q="请先填写项目名称",h.setAttribute("aria-disabled",String(!!Q)),h.disabled=b?!!Q:$,l("#reg-submit-reason").textContent=Q,h.textContent=b?$?"正在保存…":"保存更改":$?"正在创建…":"创建项目";const Pe=C&&!t.name.trim();l("#reg-name-error").hidden=!Pe,i.setAttribute("aria-invalid",String(Pe))}function E(F,N,K=!1){K&&F&&!Array.from(u.options).some(Pe=>Pe.value===F)&&u.add(new Option(F,F)),u.value=F;const Q=Hs[F]??[];y.innerHTML=Do(Q,K||Q.includes(N)?N:Q.length===1?Q[0]:"","城市"),y.disabled=!F,t.manualTimezone||(c.value=Bd(F))}function re(F){F.province&&Object.hasOwn(Hs,F.province)&&E(F.province,F.city??""),F.point?p.value=F.address??F.label:p.value="",q()}const Be=np(e,t.position,a,()=>({province:u.value,city:y.value}),{apply:re,snapshot:()=>({province:u.value,city:y.value,address:p.value,timezone:c.value}),restore:F=>{E(F.province,F.city,!0),p.value=F.address,t.manualTimezone||(c.value=F.timezone)}},q,s,W);u.onchange=()=>{E(u.value,""),Be.regionChanged(),q()},y.onchange=()=>{Be.regionChanged(),q()},c.onchange=()=>{t.manualTimezone=!0,q()},e.addEventListener("input",q),e.addEventListener("change",q),sc(e),Jr(e,s);const fe=l("[data-image-caption]");function be(){t.imageUrl?t.filename?fe.textContent=t.filename:g.naturalWidth?fe.textContent=`${g.naturalWidth} × ${g.naturalHeight} px`:fe.textContent=g.complete?"图片预览暂不可用":"":fe.textContent="支持 JPG、PNG、WebP"}g.addEventListener("load",be,{signal:s}),g.addEventListener("error",be,{signal:s});function Ie(){t.imageUrl?g.getAttribute("src")!==t.imageUrl&&(g.src=t.imageUrl):g.removeAttribute("src"),g.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,f.classList.toggle("reg-has-image",!!t.imageUrl);const F=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=F,I.setAttribute("aria-label",F),be()}const De=l("[data-image-status]");function Oe(){const F=t.imageRead;De.textContent=F?"正在读取图片…":t.imageError||"",F&&F.then(()=>{s.aborted||t.imageRead||(Ie(),De.textContent=t.imageError||"",q())})}function Me(F){if(!(!F||$)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(F.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const N=Cs(F,1400,.82).then(K=>{t.imageRead===N&&(t.imageUrl=K,t.filename=F.name)},K=>{t.imageRead===N&&(t.imageError=K instanceof Error?K.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===N&&(t.imageRead=void 0)});t.imageRead=N}Oe(),q()}}Xr(e,()=>$,Me),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Ie(),De.textContent="",q(),I.focus({preventScroll:!0})},e.onsubmit=async F=>{if(F.preventDefault(),$||t.imageRead)return;if(C=!0,q(),h.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const N=e.ownerDocument.activeElement;$=!0,t.saveError=S.textContent="",q(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const K=Vl(t,n.project,new Date().toISOString());K&&Object.keys(K).length&&await n.save(K)}else{const K=qp(t);K&&await n.save(K)}}catch(K){s.aborted||(t.saveError=S.textContent=K instanceof Error?K.message:"提交失败，请重试。",S.scrollIntoView({block:"nearest"}))}finally{s.aborted||($=!1,e.removeAttribute("aria-busy"),e.inert=!1,q(),N instanceof HTMLElement&&e.contains(N)&&N.focus({preventScroll:!0}))}},Ie(),Oe(),q()}function pc(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Mp(e,t){const a=t==="device"?"新增设备":"新建分组",n=Vs(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(pc(e,s))}">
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
  </dialog>`}function _p(e,t){const a=Vs(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const r=t.get(l.id);return r===void 0?"分组信息未提供":`${r} 个分组`}if(e.activeNav==="device_network"){const r=i.filter(u=>u.category==="gateway").length;return i.length?`${r} 网关 · ${i.length-r} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(r=>r.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(pc(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(r=>{const u=s(r);return`<button type="button" data-deploy-floor="${o(r.id)}" aria-label="${o(en(e.tree,r.id,!0))}，${o(u)}">
            <strong>${o(r.name)}</strong><small>${o(u)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function uc(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=La(l.connectivity,!!l.hardwareBinding),r=l.hardwareBinding,u=[e.tree.projects.find(y=>y.id===l.projectId)?.name,e.tree.buildings.find(y=>y.id===l.buildingId)?.name,e.tree.floors.find(y=>y.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(u)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(r?[r.protocol.toUpperCase(),r.networkAddress,r.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),r=t.filter(u=>u.category!=="gateway"&&(u.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${r.map(u=>`<li data-binding-to="${o(u.id)}" class="${u.connectivity==="offline"?"is-offline":""}">${s(u)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Ys(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function Gl(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Fp(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return yn(a,n.spatial,"plug");const l=lo(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,r=i-e.unreadConnectionProjects,u=e.unreadConnectionProjects>0,y=u?`<div class="pacom-alert-banner" role="status">已读取 ${r} / ${i} 个项目的通道。${r?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",p=q=>[t.projects.find(E=>E.id===q.projectId)?.name,t.buildings.find(E=>E.id===q.buildingId)?.name,t.floors.find(E=>E.id===q.floorId)?.name].filter(Boolean).join(" / "),c=q=>o(pd(q,s.level==="floor"?t.floors.find(E=>E.id===q.floorId)?.name:void 0)),m=e.connSearch.trim().toLowerCase(),h=l.filter(q=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Bs(q):e.connStatusFilter===q.status))&&[q.name,q.protocol,q.endpoint,p(q)].some(E=>E.toLowerCase().includes(m))),S=l.filter(Bs),f=h.find(q=>q.id===e.expandedConnId),I=[...e.buildingDevicesByFloor.values()].flat(),g=Gl(a,n.manageConnections,"接入服务尚未提供编辑能力"),$=Gl(a,e.canDiagnose,"诊断服务尚未接通"),C=q=>{const E=Gd(q,I);return E.length?E.map(re=>`<div class="pacom-setting-row"><div><strong>${o(re.pointName)}</strong><div>${o(re.deviceName)} · ${o(re.value)} · ${o(re.lastSeen||"暂无采样时间")}${re.quality==="delayed"?" · 过期":""}</div></div>${re.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(re.deviceId)}" data-conn-jump-floor="${o(I.find(Be=>Be.id===re.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},b=q=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(q.id)}" ${$}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(q.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===q.id}">更多</button>${e.connMenuOpenId===q.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(q.id)}" data-endpoint-val="${o(q.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(q.id)}" ${g}>编辑</button><button class="pacom-btn" data-del-conn="${o(q.id)}" ${g}>删除</button></div>`:""}</div>`,W=q=>`<span class="pacom-badge ${Ls[q.status]?.cls}">${Ls[q.status]?.label??"未知"}</span>`,U=q=>l.reduce((E,re)=>E+re[q],0),T=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${h.map(q=>`<tr><td><strong>${c(q)}</strong>${s.level!=="floor"?`<small>${o(p(q))}</small>`:""}</td><td>${o(q.protocol.toUpperCase())}</td><td>${o(q.endpoint)}</td><td>${q.collectedPoints} 采集 / ${q.calculatedPoints} 计算</td><td>${W(q)}</td><td><button class="pacom-btn" data-expand-conn="${o(q.id)}" aria-expanded="${f?.id===q.id}">点位</button>${b(q)}</td></tr>${f?.id===q.id?`<tr class="pacom-table-detail-row"><td colspan="6">${C(q)}</td></tr>`:""}`).join("")}</tbody></table></div>`,G=`<div class="dep-review-split"><div class="dep-connection-graph">${h.map(q=>{const E=I.find(re=>re.id===q.gatewayId);return`<div class="dep-channel-path" data-channel="${o(q.id)}" data-state="${o(q.status)}"><span class="dep-graph-node ${E?"":"is-unknown"}">${o(E?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(q.id)}" aria-pressed="${f?.id===q.id}"><strong>${c(q)}</strong><small>${o(q.protocol.toUpperCase())} · ${o(q.endpoint)}</small>${W(q)}</button><i></i><span class="dep-graph-node ${q.pointMappings?.length?"":"is-unknown"}">${q.pointMappings?.length?`已映射 ${q.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${f?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(f.id)}" aria-label="关闭通道详情">×</button><h3>${c(f)}</h3><p>${o(p(f))}</p><p>端点　${o(f.endpoint)}</p><p>最近心跳　${o(f.lastHeartbeatAt||"暂无记录")}</p>${C(f)}${b(f)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${y}<div class="dep-summary-strip"><span>通道连通 <b>${r?`${l.filter(q=>q.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${r?U("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${r?U("calculatedPoints"):"未知"}</b></span></div>
    ${S.length?`<div class="dep-issue-line">${S.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(S[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Ys("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(q=>`<option value="${q}" ${e.connStatusFilter===q?"selected":""}>${q==="attention"?"异常（降级或断开）":Ls[q]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${h.length?e.connViewMode==="list"?T:G:`<div class="pacom-empty-state">${r?u?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function Fn(e){const t=e.viewScope;return Vs(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function Kl(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Dp(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return yn(n,a.spatial,"clipboard-check");const s=Fn(e),l=F=>en(t,F,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(F=>s.some(N=>N.id===F.floorId)),r=new Map(s.map(F=>[F.id,fo(e,F.id)])),u=s.filter(F=>!r.get(F.id)?.deferred),y=s.length-u.length,p=u.filter(F=>!!F.plan).length,c=u.filter(F=>r.get(F.id)?.deviceLoadState==="loaded"),m=u.length-c.length,h=c.flatMap(F=>e.buildingDevicesByFloor.get(F.id)??[]),S=h.filter(F=>!!F.planPoint).length,f=h.filter(F=>F.connectivity==="online").length,I=h.filter(F=>F.physicalInstalled&&!!F.hardwareBinding).length,g=c.filter(F=>r.get(F.id)?.deviceCount),$=g.filter(F=>e.edgeSyncByFloor[F.id]?.lastSyncedAt&&!e.edgeSyncByFloor[F.id]?.dirty).length,C=g.filter(F=>!!r.get(F.id)?.fttRecord).length,b=c.filter(F=>!r.get(F.id)?.deviceCount),W=`${g.length} 层已有登记设备 · ${b.length} 层待登记`,U=m?[c.length?`已读 ${c.length} 层中，${W}`:"设备登记状态待核实",`${m} 层读取失败/无权`].join(" · "):W,T=new Map(s.map(F=>[F.id,Wr(e,F.id,r.get(F.id))])),G=u.filter(F=>T.get(F.id)?.curDelivery?.status==="delivered").length,q=u.filter(F=>T.get(F.id)?.curDelivery?.status==="frozen").length,E=u.filter(F=>r.get(F.id)?.readyForFormalFreeze&&!T.get(F.id)?.curDelivery).length,re=[];E>0&&re.push(`待冻结 ${E} 层`),q>0&&re.push(`待签收 ${q} 层`),G>0&&re.push(`已交付 ${G} 层`);const Be=e.acceptanceFilter,fe=Be==="active"?g:Be==="pending"?b:s,be=[["底图",p,u.length,"层"],["设备标记",S,h.length,"台"],["现场核验",I,h.length,"台"],["设备在线",f,h.length,"台"],["边缘同步",$,g.length,"层"],["全层自检",C,g.length,"层"],["签收交付",G,u.length,"层"]],Ie=g.flatMap(F=>(e.buildingDevicesByFloor.get(F.id)??[]).flatMap(N=>{const K=N.planPoint?!N.hardwareBinding||!N.physicalInstalled?"待绑定或复核":N.connectivity!=="online"?"待恢复连接":"":"待标记";return K?[{floor:F,device:N,problem:K}]:[]})),De=g.find(F=>!T.get(F.id)?.curDelivery)??g.find(F=>T.get(F.id)?.curDelivery?.status==="frozen")??u[0],Oe=()=>{if(!De)return"";const F=o(De.id),N=(Le,Te)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(De.id))}</span><button class="pacom-btn pacom-btn--primary" ${Te}>${o(Le)}</button></div>`,K=r.get(De.id),Q=T.get(De.id)?.curDelivery;if(K.deviceLoadState!=="loaded")return K.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':N("重新读取设备",'data-refresh-dep="1"');if(Q?.status==="delivered")return"";if(Q)return N("查看交付快照",`data-open-snapshot="${o(Q.batch.id)}"`);if(!n)return"";if(!K.hasPlan||K.blockers.some(Le=>Le.includes("边界")||Le.includes("轮廓")))return N("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${F}"`);if(K.planAlert)return N("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${F}"`);const Pe=Ie.find(Le=>Le.floor.id===De.id);return Pe?N(`处理 ${Pe.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${F}" data-matrix-device="${o(Pe.device.id)}"`):K.deviceCount?K.syncDirty?N("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${F}"`):!K.fttRecord&&e.canDiagnose?N("执行全层自检",`data-floor-ftt="${F}"`):K.readyForFormalFreeze?N("冻结本层基线",`data-open-freeze-floor="${F}"`):"":N("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${F}"`)},Me=e.batchFttResult&&s.some(F=>F.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(F=>F.buildingId)).size} · ${s.length} 个楼层</span>${Ys("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${u.length} 层 · 暂缓 ${y} 层 · ${U}</p>
    <div class="dep-progress-steps">${be.map(([F,N,K,Q])=>{const Pe=m>0&&F!=="底图",Le=Pe?c.length&&K&&F!=="签收交付"?`已读 ${N} / ${K} ${Q} · 部分楼层未读取`:"数据未读全":K?`${N} / ${K} ${Q}`:"不适用";return`<div><span>${F}</span><strong>${Le}</strong>${K&&!Pe?`<progress aria-label="${F}" value="${N}" max="${K}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Oe():""}
    ${Ie.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Ie.length} 台</span></h3>${Ie.map(({floor:F,device:N,problem:K})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(F.id)}" data-matrix-device="${o(N.id)}"><strong>${o(N.name)}</strong><span>${o(l(F.id))} · ${K}</span>${je("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${Me?`<div class="pacom-banner ${Me.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(Me.floorName)} ｜ ${Me.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${Me.passed}/${Me.total} 台${Me.failedNames.length?` ｜ 异常：${o(Me.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${je("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${re.length>0?`当前验收进展：${re.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",g.length],["pending","待登记设备",b.length]].map(([F,N,K])=>{const Q=F==="all"||!m?K:c.length?`已读 ${K}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Be===F}" id="dep-accept-tab-${F}" aria-controls="dep-accept-floor-panel" data-acc-filter="${F}">${N} ${Q}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${Be}">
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
                  ${fe.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${m&&Be!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:fe.map(F=>{const N=e.buildingDevicesByFloor.get(F.id)??[],K=t.zones.filter(L=>L.floorId===F.id),Q=r.get(F.id),Pe=N.some(L=>L.connectivity!=="online"&&!hn(L)),Le=Pe?"device_list":"device_network",Te=T.get(F.id),ie=Te.curDelivery,ce=e.buildingDeliveries.find(L=>L.floorId===F.id&&L.status!=="draft"),V=Te.label,_e=Te.cls,B=a.deferredFloors&&!ie;return`
                              <tr style="${Q.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(F.id))}</strong>
                                    <span class="pacom-row-sub">${F.areaSqm?`${F.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Te.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(Te.currentVersionTag)}</div>`:ce?`<div class="pacom-row-sub dep-nowrap">历史 ${o(ce.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(F.id)}">
                                    <span class="pacom-dot ${Q.planAlert?"pacom-dot--warning":Q.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${Q.planAlert?"换图待核对":Q.hasPlan?`已传图 ｜ ${K.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${Q.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${Q.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(F.id)}">
                                        <span class="pacom-dot ${N.length>0&&Q.placedCount===N.length&&!Q.planAlert?"pacom-dot--online":N.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${N.length>0?`${Q.placedCount}/${N.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Q.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${N.length?"":"disabled"} data-matrix-nav="${Le}" data-matrix-floor="${o(F.id)}" ${Pe?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${N.length>0&&Q.onlineCount===N.length?"pacom-dot--online":N.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${N.length>0?`${Q.onlineCount}/${N.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Q.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${N.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(F.id)}">
                                        <span class="pacom-dot ${N.length>0&&Q.boundVerifiedCount===N.length?"pacom-dot--online":N.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${N.length>0?`${Q.boundVerifiedCount}/${N.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${_e}" title="${o(Q.blockers.join("；"))}">${V}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${B?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(F.id)}" data-defer-next="${Q.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${Q.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!Q.deferred&&N.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(F.id)}" ${!n||!e.canDiagnose||Q.blockers.some(L=>!L.includes("FTT"))?`disabled title="${o(Q.blockers.filter(L=>!L.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${ie?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ie.batch.id)}">查看交付</button>`:ie?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ie.batch.id)}">${gn(e,ie.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(F.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${Q.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(F=>{const N=l(F.floorId),K=gn(e,F),Q=e.deliverySnapshotMetaMap[F.id];return`
                          <tr style="${K.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(F.versionTag)}</div>

                            </td>
                            <td>${o(N)}</td>
                            <td><strong>${F.verifiedCount}</strong> / ${F.deviceCount} 台</td>
                            <td>
                              <div>${o(F.frozenBy)}${K.isRejected&&Q?.rejectedBy?` → ${o(Q.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(F.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${K.badgeCls}">${K.badgeLabel}</span><div class="pacom-row-sub">${K.actionLabel} · ${o(K.validityLabel)}</div>${F.status==="frozen"&&(K.missingEvidence||K.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${K.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(F.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(F.id)}">${F.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Yl(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function Ei(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Pp(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(h=>h.open),i=l.at(-1),r=document.activeElement,u=Yl(i??e,r),y=r?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),p=r?.closest("[popover]")?.id,c=p?e.querySelector(`[popovertarget="${CSS.escape(p)}"]`):r?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),m=Yl(e,c??null);return function(){if(!e.isConnected)return;const S=a(),f=S.at(-1),I=i&&!S.some($=>n($)===n(i)),g=I?t.get(n(i)):void 0;for(const $ of l)S.some(C=>n(C)===n($))||t.delete(n($));f&&!l.some($=>n($)===n(f))&&t.set(n(f),m??u);for(const $ of S)l.some(C=>n(C)===n($))&&$.setAttribute("data-redrawn",""),$.showModal();if(f){if(I&&Ei(f,g)||n(f)===n(i)&&Ei(f,u))return;(f.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??f.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else I?Ei(e,g)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):y&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(y)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Tp(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function mo(e,t){return e==="roof"?{kind:e,level:ca.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Xl(e){if(e==="RF")return mo("roof",ca.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>ca[l]?null:mo(l,s)}function Us(e){if(e.floorMode==="deferred")return{ok:!0,floors:[],aboveFloors:0,belowFloors:0,hasRoof:!1};if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim()||(e.below.trim()||e.hasRoof?"0":""),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>ca.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${ca.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>ca.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${ca.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(mo("above",s));for(let s=1;s<=Number(n);s+=1)t.push(mo("below",s));if(e.hasRoof&&t.push(mo("roof",ca.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>ca.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ca.total} 个楼层。`};const l=new Set;for(const i of s){const r=i.split("-"),u=Xl(r[0]??""),y=r.length===2?Xl(r[1]??""):null;if(!u||r.length>2||r.length===2&&(!y||u.kind!==y.kind||u.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${ca.above}F、B1–B${ca.below}、RF；范围请使用同类楼层，如 7F-9F。`};const p=[];if(y){const c=Math.min(Math.abs(u.level),Math.abs(y.level)),m=Math.max(Math.abs(u.level),Math.abs(y.level));for(let h=c;h<=m;h+=1)p.push(mo(u.kind,h))}else p.push(u);for(const c of p){if(l.has(c.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${c.name} 重复，请删除重复项或重叠范围。`};l.add(c.name),t.push(c)}if(t.length>ca.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ca.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Jl(e,t,a,n,s){const l=s?.building,i=s?"编辑楼宇":"创建楼宇",r=t?.floorMode||"deferred",u=a?"":"disabled",y=t?.usage??l?.usage??"",p=[...new Set([...Dr,...y?[y]:[]])].map(f=>`<option ${f===y?"selected":""}>${o(f)}</option>`).join(""),c=(f,I)=>`<label><input type="radio" name="bFloorMode" value="${f}" data-project-floor-input ${r===f?"checked":""} ${u}>${I}</label>`,m=s?`<div class="spatial-form-existing"><span>本栋楼层</span><div>${s.partial?"可见":"已建"} ${s.visibleFloors} 个楼层</div><small>在本栋楼层清单中维护。</small></div>`:`<fieldset class="spatial-form-set"><legend>楼层建档</legend><div class="spatial-form-options">${c("deferred","稍后添加")}${c("whole","整栋楼层")}${c("selected","指定楼层")}</div></fieldset>
    <div class="spatial-form-conditional" data-project-floor-panel="whole" ${r==="whole"?"":"hidden"}>
      <div class="spatial-form-equal">
        <label class="spatial-form-field"><span>地上层数</span><input class="pacom-input" name="bAbove" type="number" step="1" min="0" max="${ca.above}" value="${o(t?.above??"")}" data-project-floor-input></label>
        <label class="spatial-form-field"><span>本栋地下层数</span><input class="pacom-input" name="bBelow" type="number" step="1" min="0" max="${ca.below}" value="${o(t?.below??"")}" data-project-floor-input></label>
      </div><label class="spatial-form-check"><input type="checkbox" name="bRoof" data-project-floor-input ${t?.hasRoof?"checked":""}>包含屋面层（RF）</label>
      <small>多栋共用的地下楼层请在「共用空间」建档。</small></div>
    <div class="spatial-form-conditional" data-project-floor-panel="selected" ${r==="selected"?"":"hidden"}><label class="spatial-form-field"><span>指定楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(t?.selectedFloors??"")}" maxlength="4096" placeholder="如 7F、9F 或 7F–9F" data-project-floor-input aria-describedby="new-building-floor-preview"></label>
      <small>仅填写本栋楼层，多栋共用的地下楼层单独建档。</small></div>
    <div id="new-building-floor-preview" role="status" aria-live="polite" data-project-floor-preview hidden></div>`,h=Rs(e),S=t?.imageUrl??l?.imageUrl;return`<dialog class="dep-modal-scrim reg-dialog spatial-form-dialog" data-modal-scrim="1" aria-label="${i}">
    <form class="dep-modal-card dep-object-form reg-form dep-building-form" ${l?'data-save-building="'+o(l.id)+'"':'data-create-bld="'+o(e.id)+'"'} data-floor-plan-readonly="${!a}">
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${i}</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">${o(e.name)}</span></p></div>
        <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields"><div class="dep-modal-error" data-object-error role="alert">${o(n)}</div>
        <div class="spatial-form-two"><label class="spatial-form-field"><span>楼宇名称</span><input class="pacom-input" name="bName" value="${o(t?.name??l?.name??"")}" maxlength="100" required autofocus ${u}></label>
          <label class="spatial-form-field"><span>楼宇类型</span><select class="pacom-select" name="bUsage" ${u}><option value="">请选择</option>${p}</select></label></div>
        <div><div class="spatial-form-label-action"><label for="building-address">楼宇地址</label>${h&&a?'<button type="button" class="spatial-form-text" data-copy-building-address="'+o(h)+'">使用项目地址</button>':""}</div>
          <input class="pacom-input" id="building-address" name="bAddress" value="${o(t?.address??l?.address??"")}" ${u}></div>
        ${m}
        <label class="spatial-form-field"><span>建筑面积</span><span class="spatial-form-unit"><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(t?.area??l?.areaSqm??"")}" ${u}><span>m²</span></span></label>
        <label class="spatial-form-field"><span>楼宇说明</span><textarea class="pacom-input" name="bDescription" rows="3" ${u}>${o(t?.description??l?.description??"")}</textarea></label>
        ${Yr("building",s?"bldImgUpload":"newBldImg",S,void 0,a,!!S)}
        ${s?.deletion??""}</div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
        <button type="submit" class="pacom-btn reg-primary" ${s?"":"data-project-floor-submit"} disabled>${s?"保存更改":"创建楼宇"}</button></footer>
    </form></dialog>`}function rn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function Ql(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Bp(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Us(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const er=new WeakSet;function Rp(e){if(!e.matches("[data-create-bld]")||er.has(e))return;er.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="deferred"||s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",r={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(c=>{const m=c.dataset.projectFloorPanel===l;c.hidden=!m,c.querySelectorAll("input").forEach(h=>{h.disabled=i||!m,h.required=m&&h.name==="bSelectedFloors",h.removeAttribute("aria-invalid")})});const u=Us(r);if(!u.ok&&l){const c={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[u.field];e.querySelector(`[name="${c}"]`)?.setAttribute("aria-invalid","true")}const y=e.querySelector("[data-project-floor-preview]");y&&(y.hidden=l==="deferred");const p=l==="deferred"?"":Bp(r);y&&y.innerHTML!==p&&(y.innerHTML=p)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function zp(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(c=>c.id===e.activeProjectId)??t.projects[0]??null,r=t.buildings.find(c=>c.id===e.activeBuildingId)??(i?t.buildings.find(c=>c.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(Zl(e.registration,e.organizationName??e.session.orgName??""));const u=e.editingProject;e.showEditProjectModal&&e.registration&&u&&s.push(Zl(e.registration,e.organizationName??e.session.orgName??"",{project:u,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(u.id),deleteSection:e.session.scope.canEditDeployment?Ql("proj",u.id):"",error:e.modalError})),e.showNewBuildingModal&&i&&s.push(Jl(i,e.bldFormDraft,a&&n.createBuilding,e.modalError));const y=e.editingBuildingId?t.buildings.find(c=>c.id===e.editingBuildingId):void 0,p=y&&t.projects.find(c=>c.id===y.projectId);if(y&&p&&s.push(Jl(p,e.bldFormDraft,a&&n.updateBuilding,e.modalError,{building:y,visibleFloors:e.sortedBuildingFloors(y.id).length,partial:!e.hasFullSpatialInventory,deletion:Ql("building",y.id)})),e.showNewFloorModal&&r){const c=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${o(r.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${o(r.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${rn(e.modalError)}
            <div class="dep-param-grid">
              <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" placeholder="如：23F / B1 / RF" value="${o(c?.name??"")}" required /></label>
              <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" placeholder="选填" value="${o(c?.area??"")}" /></label>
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
      </dialog>`)}if(e.showBatchModal&&r){const c=e.sortedBuildingFloors(r.id),{counts:m,duplicates:h,missing:S,ready:f}=Cr(e.pendingBatchUploads,c),I=m.size,g=h.size>0,$=Array.from(m.keys()).filter(C=>!!c.find(b=>b.id===C)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(C=>C.id===r.projectId)?.name??"")} / ${o(r.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${rn(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(r.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(r.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${g?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${h.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:$>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${$} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${I} 层 · 待选 ${S} 张 · 重复 ${h.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(C=>{const b=!!(C.matchedFloorId&&h.has(C.matchedFloorId)),W=C.matchedFloorId?!!c.find(U=>U.id===C.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${b?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(C.file.name)}">${o(C.file.name)}</div>
                              ${b?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':W?'<span class="pacom-row-sub">将覆盖已有底图</span>':C.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(C.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(C.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${c.map(U=>`<option value="${o(U.id)}" ${C.matchedFloorId===U.id?"selected":""}>${o(U.name)}</option>`).join("")}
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
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!f||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${I} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&r){const c=t.floors.find(h=>h.id===e.copyZoneSourceFloorId),m=e.sortedBuildingFloors(r.id).filter(h=>h.id!==e.copyZoneSourceFloorId);c&&m.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(c.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${rn(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${m.map(h=>{const S=e.copyTargetFloorIds.has(h.id),f=t.zones.filter(I=>I.floorId===h.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${S?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(h.id)}" data-copy-target-floor="${o(h.id)}" ${S?"checked":""} style="margin:0;" />
                        <span>${o(h.name)}${f>0?` (${f}区)`:""}</span>
                      </label>`}).join("")}
              </div>
            </div>
            <div class="dep-modal-foot">
              <span></span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
                <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-copy-zones="${o(c.id)}" ${e.copyTargetFloorIds.size===0||!a||!n.spatial?"disabled":""}>确认复制（${e.copyTargetFloorIds.size} 层）</button>
              </div>
            </div>
          </div>
        </dialog>`)}if(e.showNewDevModal){const c=t.zones.filter(m=>m.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${rn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${zi.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${c.map(m=>`<option value="${o(m.id)}">${o(m.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const c=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(b=>b.id===e.groupModal.groupId)??null:null,m=e.groupModal.track,h=Ni[m],S=h.includes(e.groupModal.draftType)?e.groupModal.draftType:h[0],f=new Set(e.groupModal.draftMemberIds),I=m==="mesh_auto"?e.floorDevices.filter(b=>b.category==="gateway"):[],g=new Set(I.map(b=>b.id));m==="mesh_auto"&&g.forEach(b=>f.add(b));const $=m==="mesh_auto"?e.floorDevices.filter(b=>hn(b)&&b.category!=="gateway"):e.floorDevices,C=m==="mesh_auto"&&S.includes("灯")&&!$.some(b=>b.category==="lighting"&&f.has(b.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${c?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(c?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${c?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${rn(e.modalError)}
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
                  ${h.map(b=>`<option value="${b}" ${S===b?"selected":""}>${b}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${I.length>0?o(I.map(b=>b.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${I.map(b=>`<input type="hidden" name="gMemberIds" value="${o(b.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${$.length} 台）</span>
                  ${zn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&$.some(b=>b.category==="lighting"||b.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${$.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':$.map(b=>{const W=f.has(b.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(b.id)}" ${W?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(b.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${zo[b.category]}</span>
                            </label>`}).join("")}
              </div>
            </div>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.deviceGroups?"disabled":""}>${c?"保存分组":"创建分组"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.connModal){const c=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(C=>C.id===e.connModal.connectionId)??null:null,m=e.connFormDraft,h=c?.projectId??m?.projectId??"",S=t.buildings.filter(C=>C.projectId===h),f=m?.buildingId??c?.buildingId??"",I=f?e.sortedBuildingFloors(f):[],g=m?.floorId??c?.floorId??"",$=m?.protocol??c?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${c?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(c?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${c?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${rn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${c||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(C=>C.id===h)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(C=>`<option value="${o(C.id)}" ${C.id===h?"selected":""}>${o(C.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${o(m?.name??c?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${S.map(C=>`<option value="${o(C.id)}" ${f===C.id?"selected":""}>${o(C.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${f?"":"disabled"}>
                  <option value="">${f?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${I.map(C=>`<option value="${o(C.id)}" ${g===C.id?"selected":""}>${o(C.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([C,b])=>`<option value="${C}" ${$===C?"selected":""}>${b}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${o(m?.endpoint??c?.endpoint??"")}" required />
              </label>
            </div>
            <span class="pacom-row-sub">提交时将自动检测同项目局域网端点冲突并按已绑定同协议设备统计采集点位。</span>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn pacom-btn--primary" ${!a||!n.manageConnections?"disabled":""}>${c?"保存通道":"校验并接入"}</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showFreezeModal){const m=t.floors.find(b=>b.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(b.id))?.id??"",h=t.floors.find(b=>b.id===m),S=m?fo(e,m):null,f=m&&!S?.deferred?al(e,m):null,I=!S||S.deviceCount===0,g=!!S?.deferred,$=!!f,C=!!S?.readyForFormalFreeze&&!$;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${C?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${zn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${rn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(en(t,m,!0))}</strong></div>
            ${g?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(h?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:I?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:$&&f?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${f.status==="delivered"?`当前基线已完成签收交付（${o(f.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(f.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${f.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:C?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(h?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${S.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(S.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${I||g||$?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(C?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${$&&f?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(f.batch.id)}">${f.status==="delivered"?"查看交付":gn(e,f.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!I&&!g&&!C&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(m)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${C?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!C?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:c,error:m}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(c.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(m||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${m?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:c,meta:m}=e.snapshotDetailModal,h=gn(e,c,m),S=m.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(c.versionTag)}</span>
              <span class="pacom-badge ${h.badgeCls}">${h.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${rn(e.modalError)}
            <p class="pacom-row-sub">${o(h.actionLabel)} · ${o(h.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(m.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(m.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${m.planVersion>0?`v${m.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${m.edgeSyncVersion?`v${m.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${c.verifiedCount} / ${c.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(c.frozenBy)} ｜ 时间：${o(c.frozenAt.replace("T"," ").slice(0,19))}${m.fttPassedAt?` ｜ 自检凭证：${o(m.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map(f=>{const I=La(f.connectivity,f.bound),g=f.placed&&f.planX!==void 0&&f.planY!==void 0?`${Math.round(f.planX*100)}% / ${Math.round(f.planY*100)}%`:f.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(f.name)}</strong>
                                          <div class="pacom-row-sub">${o(f.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${g}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${f.bound?`${o((f.protocol??"").toUpperCase())} ${o(f.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o(f.gatewayName??"—")}${f.portOrChannel?` ｜ ${o(f.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o(f.paramsSummary??"未记录参数")}</span><div>${f.diagnostic?`${f.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o(f.diagnostic.recordedAt)} · ${o(f.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${f.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${f.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${I.cls}" style="margin-left:4px;">${I.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${c.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${o(m.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${m.signedOffAt?`签收时间：${o(m.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${o(m.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:h.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:h.missingEvidence?S?`<div class="pacom-row-sub">当前记录核验进度 ${c.verifiedCount}/${c.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${c.verifiedCount}/${c.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:h.canSignOff&&n.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
                           <form data-sign-off-delivery="${o(c.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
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
                           ${e.snapshotRejectOpen&&n.rejectDelivery?`<form data-confirm-reject-delivery="${o(c.id)}" style="display:flex; flex-direction:column; gap:10px; padding:12px 14px; border-radius:12px; background:var(--pacom-status-critical-soft); box-shadow:inset 0 0 0 var(--hw) rgba(217, 45, 32, 0.25);">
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
                               <span class="pacom-banner-title">已退回整改${m.rejectedBy?`（退回人：${o(m.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${m.rejectedAt?`时间：${o(m.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(m.rejectReason??c.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${c.status==="frozen"?o(h.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(c.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const c=t.floors.find(I=>I.id===e.planSwapReviewFloorId),m=e.planChangeAlerts[e.planSwapReviewFloorId],S=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(I=>!!I.planPoint),f=e.lightMarkers.filter(I=>I.floorId===e.planSwapReviewFloorId);if(c&&m){const I=Nn(c),g=a&&e.session.scope.allowedFloorIds.includes(c.id)&&!e.session.scope.allowedZoneIds?.length,$=I?"先回到该层配置，复核管理边界后再确认点位。":g?"":"确认全层点位需要该楼层的完整部署权限。",C=[...S.map(b=>({name:b.name,point:b.planPoint})),...f.map(b=>({name:b.label,point:b}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(c.name)} ｜ v${m.previousVersion} → v${m.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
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
                ${C.length?C.map(({name:b,point:W})=>`<div class="dep-check-item">
                  <span>${o(b)}</span>
                  <span class="pacom-row-sub">${Math.round(W.x*100)}%, ${Math.round(W.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${$?`<p class="pacom-row-sub">${o($)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(c.id)}" ${$?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const c=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${o(c.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${o(c.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            <p style="margin:0; font-size:14px; line-height:22px; color:var(--pacom-text-body);">${o(c.body)}</p>
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn ${c.danger?"pacom-btn--danger":"pacom-btn--primary"}" data-confirm-dialog-ok="1">${o(c.confirmLabel)}</button>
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
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const tr={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},ar=4*1024*1024;function mc(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(tr,a)?tr[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function fc(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(ar/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=mc(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>ar)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,r=>r.charCodeAt(0))],{type:l})}}function gc(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}const Op="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Np=600,Hp=300,Up=200;let Wp=0;function ol(e){const t=new AbortController;let a,n,s,l,i;function r(){clearTimeout(s),n=void 0}function u(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function y(){if(u(),!a)return;const{trigger:b,panel:W,placeholder:U}=a;a=void 0,b.hasAttribute("data-info-hint")||b.setAttribute("aria-expanded","false");const T=(b.getAttribute("aria-describedby")??"").split(/\s+/).filter(G=>G&&G!==W.id);T.length?b.setAttribute("aria-describedby",T.join(" ")):b.removeAttribute("aria-describedby"),U||b.removeAttribute("aria-controls"),W.popover==="manual"&&(W.hidePopover(),W.removeAttribute("popover")),W.hidden=!0,U?.isConnected?U.replaceWith(W):W.remove()}function p(){r(),y()}function c(){if(!a)return;const{trigger:b,panel:W}=a;if(!b.isConnected||!b.getClientRects().length)return p();const U=b.getBoundingClientRect(),T=12,G=W.offsetWidth,q=W.offsetHeight,E=(be,Ie)=>Math.max(T,Math.min(be,Ie-T));let re=E(U.left+(U.width-G)/2,window.innerWidth-G),Be=U.top-q-4,fe="top";Be<T&&(fe="bottom",Be=U.bottom+4),b.hasAttribute("data-info-hint")&&window.innerWidth>=961&&U.right+8+G<=window.innerWidth-T&&(fe="right",re=U.right+8,Be=U.top+(U.height-q)/2),W.dataset.side=fe,W.style.left=Math.round(re)+"px",W.style.top=Math.round(E(Be,window.innerHeight-q))+"px"}function m(b,W){if(!b.isConnected||!b.getClientRects().length)return;if(a?.trigger!==b){p();const T=b.dataset.infoTrigger?document.getElementById(b.dataset.infoTrigger):null;if(b.dataset.infoTrigger&&!T)return;const G=T??document.createElement("div"),q=T?document.createComment("info"):void 0;if(q&&G.replaceWith(q),!T)if(G.id="pacom-info-"+ ++Wp,G.className="pacom-info-popover",G.textContent=b.dataset.infoHint??b.dataset.infoNote??"",b.hasAttribute("data-info-hint"))G.dataset.menuHint="";else{const Be=document.createElement("span");Be.className="pacom-info-title",Be.textContent=b.getAttribute("aria-label"),G.prepend(Be),b.setAttribute("aria-controls",G.id)}const E=b.closest('dialog:modal,[aria-modal="true"]');(E??document.body).appendChild(G),G.tabIndex=-1,G.hidden=!1,E&&typeof G.showPopover=="function"&&(G.popover="manual",G.showPopover());const re=[b.getAttribute("aria-describedby"),G.id].filter(Boolean).join(" ");b.setAttribute("aria-describedby",re),a={trigger:b,panel:G,placeholder:q,display:W}}const{panel:U}=a;u(),a.display=W,U.dataset.display=W,U.setAttribute("role",W==="pinned"?"dialog":"tooltip"),W==="pinned"?(U.setAttribute("aria-modal","false"),U.setAttribute("aria-label",b.getAttribute("aria-label")??b.textContent?.trim()??"")):(U.removeAttribute("aria-modal"),U.removeAttribute("aria-label")),b.hasAttribute("data-info-hint")||b.setAttribute("aria-expanded",String(W==="pinned")),c()}function h(b){const W=b instanceof Element?b.closest(Op):null;return W&&e.contains(W)&&!W.matches(":disabled")?W:null}function S(b){return b instanceof Node&&a&&(a.trigger.contains(b)||a.panel.contains(b))}function f(b){return b.hasAttribute("data-info-preview")||b.hasAttribute("data-info-note")||b.hasAttribute("data-info-hint")}function I(){u(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return y();a.panel.dataset.exiting="",l=window.setTimeout(y,Up)}},Hp)}function g(b){if(b.pointerType!=="mouse")return;const W=i;if(W&&(b.clientX<W.left||b.clientX>=W.right||b.clientY<W.top||b.clientY>=W.bottom)&&(i=void 0),S(b.target))return u();const U=h(b.target);U?.hasAttribute("data-info-hint")&&i||!U||b.relatedTarget instanceof Node&&U.contains(b.relatedTarget)||!f(U)||a?.display==="pinned"||(r(),n=U,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&m(U,"preview")},U.hasAttribute("data-info-hint")?0:Np))}function $(b){if(b.pointerType!=="mouse")return;const W=b.relatedTarget instanceof Node?b.relatedTarget:null;n&&!n.contains(W)&&r(),a?.display==="preview"&&S(b.target)&&!S(W)&&!a.trigger.matches(":focus-visible")&&I()}const C={signal:t.signal};return document.addEventListener("pointerover",g,C),document.addEventListener("pointerout",$,C),document.addEventListener("click",b=>{const W=h(b.target);W?.hasAttribute("data-info-hint")&&(i=W.matches(":hover")?W.getBoundingClientRect():void 0,p())},{...C,capture:!0}),document.addEventListener("focusin",b=>{const W=h(b.target);W&&f(W)&&W.matches(":focus-visible")&&a?.display!=="pinned"&&(r(),m(W,"preview"))},C),document.addEventListener("focusout",b=>{S(b.target)&&!S(b.relatedTarget)&&p()},C),document.addEventListener("pointerdown",b=>{a&&!S(b.target)?p():r()},{...C,capture:!0}),document.addEventListener("click",b=>{const W=h(b.target);!W||W.hasAttribute("data-info-hint")||(b.preventDefault(),a?.trigger===W&&a.display==="pinned"?p():m(W,"pinned"))},C),document.addEventListener("keydown",b=>{if(i=void 0,b.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),p();return}if(b.key!=="Escape"||(r(),!a))return;b.preventDefault(),b.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),p()},{...C,capture:!0}),window.addEventListener("resize",c,C),window.addEventListener("scroll",c,{...C,capture:!0}),{close:p,destroy(){t.abort(),p()}}}const vc={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Vp=new Set(Object.values(vc).flatMap(e=>e.fields.map(([t])=>t)));function Zp(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>Vp.has(a)&&Number.isFinite(n))}function bc(e){return vc[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Gp(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=bc(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([r,u,y,p,c],m)=>{const h=a.values?.[r];return`<label class="dep-field"${l.length===3&&m===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${u}</span>
        <input class="pacom-input" name="${r}" type="number" min="${y}" max="${p}" step="${c??1}" value="${Number.isFinite(h)?h:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function nr(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of bc(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Gi(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function sl(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Nn(e)?" needs-review":""}" points="${Gi(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const r=a.selectedId===i.id,u=bo(i,e),y=a.action==="filter-zone"&&r?"all":i.id,p=a.action?` data-${a.action}="${o(y)}"`:"",c=a.detail?.(i),m=o(i.name+(u?" · 待复核":"")+(c?` · ${c}`:""));if(s.push(`<polygon class="plan-zone-shape${r?" is-selected":""}${u?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${Gi(i.outline.vertices)}"${p}><title>${m}</title></polygon>`),a.labels===!1)continue;const h=Rc(i.outline.vertices);if(!h)continue;const S=`left:${h.x*100}%;top:${h.y*100}%`;l.push(p?`<button type="button" class="plan-zone-label" style="${S}"${p} aria-pressed="${r}">${m}</button>`:`<span class="plan-zone-label" style="${S}">${m}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Ho(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function hc(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${je("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function yc(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(S=>S.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Hr(e.activeFloorId)},i=e.lightMarkers.filter(S=>S.deviceId===a.id),r=La(a.connectivity,!!a.hardwareBinding),u=Ho(n,s.lightMarkers,"待后端回路灯点接口对接"),y=Ho(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),p=Ho(n,s.manageDevice,"待后端设备管理接口对接"),c=e.tree.zones.filter(S=>S.floorId===e.activeFloorId),m=e.floorDevices.filter(S=>S.category==="gateway"),h=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:m[0]?.id??""),protocol:a.hardwareBinding?.protocol??Oi[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${r.cls}">${r.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(e.getZoneLabel(a.logicalZoneId))} ｜ ${o(zo[a.category])} ｜ v${a.version}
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
                ${c.map(S=>`<option value="${o(S.id)}" ${a.logicalZoneId===S.id?"selected":""}>${o(S.name)}</option>`).join("")}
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
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(S=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(S.channel)}</strong> ｜ ${o(S.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(S.id)}" ${u}>删除</button>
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
                    ${m.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${m.map(S=>`<option value="${o(S.id)}" ${h.gatewayId===S.id?"selected":""}>${o(S.name)}${S.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Oi.map(S=>`<option value="${S}" ${h.protocol===S?"selected":""}>${S.toUpperCase()}</option>`).join("")}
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
          <div style="max-width:480px; width:100%;">${yn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(g=>g.id===e.activeFloorId)??s[0],i=e.floorDevices,r=t.zones.filter(g=>g.floorId===e.activeFloorId),u=e.drawerOpen?i.find(g=>g.id===e.selectedId)??null:null,y=e.canvasSearch.trim().toLowerCase(),p=i.filter(g=>!(e.deviceFilter==="unverified"&&g.physicalInstalled||e.deviceFilter==="unplaced"&&g.planPoint||y&&!`${g.name} ${e.getZoneLabel(g.logicalZoneId)}`.toLowerCase().includes(y))),c=i.filter(g=>!g.planPoint).length,m=e.planChangeAlerts[e.activeFloorId]??null,h=i.find(g=>g.category==="lighting")??null,S=e.canvasBrush==="light_marker"&&u?.category==="lighting"&&a&&n.lightMarkers,f=!!l?.plan,I=Ho(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${f?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${je("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${je("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${c>0?` ｜ 未标记 ${c}`:""}</button>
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${je("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&u?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(u.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:S?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(u.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${h?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(h.id)}">选中 ${o(Tl(h))}</button>`:""}
                   </div>`:m?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${m.currentVersion}，请核对本层 ${i.filter(g=>g.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!r.some(g=>g.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||S?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${sl(l,r,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(g=>g.planPoint).map(g=>{const $=a&&e.canvasBrush==="device"&&!e.placingMode,C=g.connectivity==="online"&&!g.physicalInstalled?"pacom-dot--warning":La(g.connectivity,!!g.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${g.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${g.connectivity==="offline"?"pacom-pin--offline":""} ${$?"is-draggable":""}"
                          style="left:${(g.planPoint.x*100).toFixed(2)}%; top:${(g.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(g.id)}" ${$?`data-drag-pin="${o(g.id)}"`:""}
                          title="${o(g.name)}${g.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${$?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${C}"></span>
                          <span>${o(Tl(g))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(g=>i.some($=>$.id===g.deviceId)).map(g=>`
                            <span class="dep-light-dot" style="left:${(g.x*100).toFixed(1)}%; top:${(g.y*100).toFixed(1)}%;" title="${o(g.label)}（${o(g.channel)}）">
                              ${je("sparkles",12)}<span>${o(g.label.slice(0,6))}</span>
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
                               <input type="file" name="markingNoPlanUpload_${o(e.activeFloorId)}" accept="image/*" data-upload-floor="${o(e.activeFloorId)}" style="display:none;" ${I} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${_r(s,e.activeFloorId,"scrubber-floor")}

        ${f?`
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
      ${yc(e,!1)}
    </div>
  `}function Yp(e){if(e.tree.projects.length===0)return yn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=Er(e),s=a.filter(f=>f.connectivity==="online").length,l=a.filter(f=>f.connectivity==="offline").length,i=a.filter(Ji).length,r=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),u=e.floorDeviceLoadState??{},y=t?Object.entries(u).filter(([,f])=>f.state!=="loaded"):e.activeFloorId&&u[e.activeFloorId]&&u[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,u[e.activeFloorId]]]:[],p=y.length>0,c=f=>p?"":`（${f}）`,m=t?Object.values(u).filter(f=>f.state==="loaded").length:p?0:1,h=p&&y.every(([,f])=>f.state==="forbidden"),S=p?m===0?h?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${m} 层，另有 ${y.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Ys("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${o(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${c(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${c(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${c(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${c(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${c(a.filter(f=>!f.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(zo).map(f=>`<option value="${f}" ${e.listCategoryFilter===f?"selected":""}>${zo[f]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${je("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(S)}</span>
        </div>

        ${e.inventoryView==="topology"?uc(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?p?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${h?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(y.map(([,f])=>f.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${r?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(f=>`
                          <tr style="${t?"":"cursor:pointer;"} ${f.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(f.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(f.name)}</div>
                              <div class="pacom-row-sub">${t?o(en(e.tree,f.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(f.logicalZoneId))} ｜ ${o(zo[f.category])} ｜ v${f.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${f.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${f.hardwareBinding?f.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${f.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${f.physicalInstalled?"已复核":"待复核"}</span>
                                ${f.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${f.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${f.planPoint?`${Math.round(f.planPoint.x*100)}%, ${Math.round(f.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${f.hardwareBinding?`<strong>${o(f.hardwareBinding.protocol.toUpperCase())} · ${o(f.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(f.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${f.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${f.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const I=La(f.connectivity,!!f.hardwareBinding);return`<span class="pacom-badge ${I.cls}">${I.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(f.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(f.id)}">查看绑定</button>
                                ${hc("dep-device-"+f.id,f.name,`
                                ${f.hardwareBinding&&!f.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${o(f.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o(f.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${o(f.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${o(f.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${yc(e,!0)}
    </div>
  `}function Xp(e){if(e.tree.projects.length===0)return yn(e.canEdit,e.caps.spatial,"folder-kanban");const t=Ho(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(p=>[p.id,p])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(p=>[p.name,...p.deviceIds.map(c=>a.get(c)?.name??"")].some(c=>c.toLowerCase().includes(n))),l=s.filter(p=>p.track==="mesh_auto"),i=s.filter(p=>p.track==="cloud_biz"),r=s.find(p=>p.id===e.selectedGroupId)??s[0],u=p=>{const c=p.map(m=>a.get(m)?.name??m).slice(0,3);return c.length===0?"暂未编排成员设备":`${c.join("、")}${p.length>3?` 等 ${p.length} 台`:""}`},y=p=>{const c=p.deviceIds.map(h=>a.get(h)),m=p.track==="mesh_auto"&&p.groupType.includes("灯")&&!c.some(h=>h?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${p.id===r?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(p.id)}" aria-expanded="${p.id===r?.id}">${o(p.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(p.groupType)}</span>
          ${m?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${p.deviceIds.length} 台成员 · ${c.filter(h=>!h||h.connectivity!=="online").length} 台待检查 ｜ ${o(u(p.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(p.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${hc("dep-group-"+p.id,p.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(p.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(p.id)}" ${t}>删除</button>`)}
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
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:l.map(y).join("")}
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
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(y).join("")}
        </div>
      </section>
    </div>
    ${r?`<section class="dep-section-card"><h3>${o(r.name)} · 成员</h3>${r.deviceIds.map(p=>{const c=a.get(p);return c?`<div class="pacom-setting-row"><span>${o(c.name)} <small>${o(La(c.connectivity,!!c.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(p)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Jp(e){if(e.tree.projects.length===0)return yn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&hn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!hn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Ys("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?uc(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(r=>r.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function $s(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(r=>r.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function cn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function Qp(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:cn(e,"bName"),area:cn(e,"bArea"),usage:cn(e,"bUsage"),address:cn(e,"bAddress"),description:cn(e,"bDescription"),above:cn(e,"bAbove"),below:cn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="deferred"||a==="whole"||a==="selected"?a:"",selectedFloors:cn(e,"bSelectedFloors"),imageUrl:t}}function or(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl!==void 0&&e.imageUrl!==(t.imageUrl??"")&&(s.imageUrl=e.imageUrl);for(const l of["usage","address","description"]){const i=e[l].trim();i!==(t[l]??"").trim()&&(s[l]=i)}return s}function qo(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function eu(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const oo=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,tu={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},ws=e=>`left:${e.x*100}%;top:${e.y*100}%`;function au(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const r=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:r,history:[],selected:-1,cursor:r.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:r,devices:u,canWrite:y}=l;if(!i.plan)return"";const p=e.get(i.id),c=p&&y(p.id)?p:void 0,m=r.find($=>$.id===t.get(i.id)),h=Nn(i),S=!!(c&&(c.conflict||!eu(c,l))),f=!!c&&!S,I=r.filter($=>$.outline).length,g=c?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${c?`<strong role="heading" aria-level="3">${c.id?"编辑功能区":"绘制功能区"}</strong>`:`${r.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${r.length}）</option>
            ${r.map($=>`<option value="${o($.id)}"${$.id===m?.id?" selected":""}>${o($.name)}${$.outline?bo($,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${m&&y(m.id)?`<button type="button" class="pacom-btn" data-zone-edit${h?" disabled":""}>${m.outline?bo(m,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${y()?`<button type="button" class="pacom-btn" data-zone-new${h?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${f?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(c.name)}"${g}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${g}>${Object.entries(ro).map(([$,C])=>`<option value="${$}"${c.category===$?" selected":""}>${C}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${sl(i,r,{selectedId:m?.id,omitId:f?c.id:void 0,action:c?void 0:"pick-zone",labels:!c})}
        ${u.filter($=>$.floorId===i.id&&$.planPoint).map($=>`<span class="dep-zone-device" data-zone-device="${o($.id)}" style="${ws($.planPoint)}" title="${o($.name)}"></span>`).join("")}
        ${f?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${S?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${f?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${g}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${g}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${g}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${g}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${g}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${c.saving?"保存中…":"保存功能区"}</button></div>`:!S&&(h||I<r.length)?`<p class="pacom-row-sub">${h?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${r.length-I} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,r){const{floor:u,zones:y}=i,p=l.querySelector("[data-zone-workspace]");if(!p||p.dataset.zoneWorkspace!==u.id)return;const c=N=>p.querySelector(N),m=N=>{p.isConnected&&(p.outerHTML=n(i),s(l,i,r),l.querySelector(N)?.focus())},h=N=>{t.set(u.id,N),m("[data-zone-choice]")};c("[data-zone-search]")?.addEventListener("input",N=>{const K=N.currentTarget.value.trim().toLowerCase();p.querySelectorAll("[data-zone-choice] option").forEach(Q=>{Q.hidden=!!Q.value&&!Q.text.toLowerCase().includes(K)})}),c("[data-zone-choice]")?.addEventListener("change",N=>h(N.currentTarget.value)),p.querySelectorAll("[data-pick-zone]").forEach(N=>N.addEventListener("click",()=>h(N.dataset.pickZone)));const S=y.find(N=>N.id===t.get(u.id));c("[data-zone-new]")?.addEventListener("click",()=>{a(u),m("[data-zone-name]")}),c("[data-zone-edit]")?.addEventListener("click",()=>{a(u,S),m("[data-zone-name]")}),c("[data-zone-remove]")?.addEventListener("click",()=>{S&&r.remove(S)}),c("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(u.id),m("[data-zone-choice]")}),c("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(u.id),await r.reload()});const f=e.get(u.id),I=c("[data-zone-canvas]");if(!f||!I)return;const g=f,$=c("[data-zone-vertex]"),C=c("[data-zone-save]"),b=c("[data-zone-name]"),W=c("[data-zone-type]"),U=c("[data-zone-drop-vertex]"),T=c("[data-zone-insert]"),G=c("[data-zone-undo]"),q=c("[data-zone-handles]"),E=c("[data-zone-line]"),re=c("[data-zone-cursor]"),Be=c("[data-zone-error]"),fe=c("[data-zone-count]");function be(N){E.setAttribute("points",Gi(N)),q.innerHTML=N.map((K,Q)=>`<i class="dep-zone-handle${Q===g.selected?" is-selected":""}" style="${ws(K)}"></i>`).join(""),re.style.cssText=ws(g.cursor)}function Ie(){be(g.vertices);const N=g.insertAfter===void 0?"新增顶点":`在顶点 ${g.insertAfter+1} 后新增`;$.innerHTML=`<option value="-1">${N}</option>`+g.vertices.map((Q,Pe)=>`<option value="${Pe}">顶点 ${Pe+1}</option>`).join(""),$.value=String(g.selected),U.disabled=g.saving||g.selected<0,T.disabled=U.disabled||g.vertices.length>=Bo,G.disabled=g.saving||!g.history.length,fe.textContent=`${g.vertices.length} 个顶点`;const K=zc(u,y,g.vertices,g.id);Be.textContent=g.error||(g.vertices.length>=3?K:""),Be.hidden=!Be.textContent,C.disabled=g.saving||!g.name.trim()||!!K}function De(N,K){g.history.push(g.vertices),g.vertices=N,qo(g,K),g.error="",Ie()}function Oe(N){if(!g.saving)if(g.cursor=N,g.selected>=0){const K=g.vertices[g.selected];(K.x!==N.x||K.y!==N.y)&&De(g.vertices.map((Q,Pe)=>Pe===g.selected?N:Q),g.selected)}else if(g.vertices.length<Bo){const K=[...g.vertices];K.splice(g.insertAfter===void 0?K.length:g.insertAfter+1,0,N),De(K,-1)}else g.error=`最多可绘制 ${Bo} 个顶点。`,Ie()}const Me=N=>{const K=I.getBoundingClientRect();return{x:oo((N.clientX-K.left)/K.width),y:oo((N.clientY-K.top)/K.height)}};let F;I.addEventListener("pointerdown",N=>{if(N.button!==0||g.saving||F)return;N.preventDefault(),I.focus({preventScroll:!0});const K=Me(N),Q=I.getBoundingClientRect();let Pe=-1,Le=N.pointerType==="touch"?13:8;g.vertices.forEach((Te,ie)=>{const ce=Math.hypot((K.x-Te.x)*Q.width,(K.y-Te.y)*Q.height);ce<Le&&(Pe=ie,Le=ce)}),Pe>=0&&qo(g,Pe),F={id:N.pointerId,vertex:Pe,x:N.clientX,y:N.clientY},I.setPointerCapture(N.pointerId),Ie()}),I.addEventListener("pointermove",N=>{if(F?.id!==N.pointerId||F.vertex<0)return;const K=Me(N);be(g.vertices.map((Q,Pe)=>Pe===F.vertex?K:Q))}),I.addEventListener("pointerup",N=>{if(F?.id!==N.pointerId)return;const K=Math.hypot(N.clientX-F.x,N.clientY-F.y)>2;F.vertex<0||K?Oe(Me(N)):Ie(),F=void 0}),I.addEventListener("pointercancel",()=>{F=void 0,Ie()}),I.addEventListener("keydown",N=>{if(g.saving)return;const K=tu[N.key];if(K){N.preventDefault();const Q=N.shiftKey?.05:.01;g.cursor={x:oo(g.cursor.x+K[0]*Q),y:oo(g.cursor.y+K[1]*Q)},re.style.cssText=ws(g.cursor)}else(N.key==="Enter"||N.key===" ")&&(N.preventDefault(),Oe({...g.cursor}))}),$.addEventListener("change",()=>{qo(g,Number($.value)),Ie(),I.focus()}),b.addEventListener("input",()=>{g.name=b.value,Ie()}),W.addEventListener("change",()=>{g.category=W.value}),T.addEventListener("click",()=>{const N=g.selected,K=g.vertices[N],Q=g.vertices[(N+1)%g.vertices.length];qo(g,-1),g.insertAfter=N,g.cursor={x:oo((K.x+Q.x)/2),y:oo((K.y+Q.y)/2)},Ie(),I.focus()}),U.addEventListener("click",()=>{De(g.vertices.filter((N,K)=>K!==g.selected),-1),I.focus()}),G.addEventListener("click",()=>{g.vertices=g.history.pop(),qo(g,-1),g.error="",Ie(),I.focus()}),C.addEventListener("click",async()=>{if(!(C.disabled||g.saving)){g.saving=!0;for(const N of p.querySelectorAll("input,select,button"))N.disabled=!0;C.textContent="保存中…";try{const N=await r.save({id:g.id,name:g.name.trim(),category:g.category,floorId:u.id,expectedRevision:g.revision,drawing:{vertices:structuredClone(g.vertices),expectedPlanVersion:g.planVersion,expectedBoundaryRevision:g.boundaryRevision}});e.get(u.id)===g&&e.delete(u.id),t.set(u.id,N.id),r.saved(N)}catch(N){g.saving=!1,g.conflict=[404,409,412].includes(Number(N?.status))||/^(404|409|412) /.test(String(N instanceof Error?N.message:N)),g.error=(N instanceof Error?N.message:String(N)).replace(/^\d{3} [A-Z_]+: /,""),p.isConnected?m(g.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===u.id&&await r.reload()}}}),Ie()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const Ss=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function $c(e,t){const a=e.map(({x:i,y:r})=>`${i*1e3},${r*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:r})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${r*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function As(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Fi(e.vertices))}function sr(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function wc(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function nu(e,t){if(!wc(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${$c(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${As(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function ou(){const e=new Map;function t(n,s){const l=n.managementBoundary,i=s?e.get(n.id):void 0,r=Nn(n),u=l?.mode==="partial"?`${l.areaName} · 部分区域${r?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${o(u)}</p>
        </div>
        ${!i&&s&&n.plan?`<button type="button" class="pacom-btn" data-boundary-open>${r?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${n.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${r&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?nu(n,i):""}
    </section>`}function a(n,s,l,i){const r=n.querySelector("[data-floor-management-boundary]");if(!r||r.dataset.floorManagementBoundary!==s.id||!l)return;function u(b){r?.isConnected&&(r.outerHTML=t(s,l),a(n,s,l,i),b&&n.querySelector(b)?.focus())}r.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,sr(s)),u("[data-boundary-mode]")}),r.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,sr(s)),u("[data-boundary-mode]")}),r.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),u("[data-boundary-open]")});const y=e.get(s.id);if(!y||!wc(s,y))return;const p=y,c=r.querySelector("[data-boundary-canvas]"),m=r.querySelector("[data-boundary-save]"),h=r.querySelector("[data-boundary-undo]"),S=r.querySelector("[data-boundary-count]"),f=r.querySelector("[data-boundary-error]");let I=p.vertices.at(-1)??{x:.5,y:.5},g=!1;function $(){c&&(c.innerHTML=$c(p.vertices,g?I:void 0)),m&&(m.disabled=!As(p)),h&&(h.disabled=!p.vertices.length||p.saving),S&&(S.textContent=`${p.vertices.length} 个顶点`),f&&(f.textContent=p.error,f.hidden=!p.error)}function C(b){p.saving||(p.vertices.length>=Bo?p.error=`边界最多可添加 ${Bo} 个顶点。`:(p.vertices.push(b),p.error=p.vertices.length>=3&&!Fi(p.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),$())}r.querySelector("[data-boundary-mode]")?.addEventListener("change",b=>{p.mode=b.currentTarget.value==="whole"?"whole":"partial",p.error="",u("[data-boundary-mode]")}),r.querySelector("[data-boundary-name]")?.addEventListener("input",b=>{p.areaName=b.currentTarget.value,m&&(m.disabled=!As(p))}),r.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{p.vertices=[],p.error="",$(),c?.focus()}),h?.addEventListener("click",()=>{p.vertices.pop(),p.error=p.vertices.length>=3&&!Fi(p.vertices)?"请继续调整边界顶点。":"",$(),h.disabled&&c?.focus()}),c?.addEventListener("click",b=>{const W=c.getBoundingClientRect();!W.width||!W.height||(I={x:Ss((b.clientX-W.left)/W.width),y:Ss((b.clientY-W.top)/W.height)},C(I))}),c?.addEventListener("focus",()=>{g=!0,$()}),c?.addEventListener("blur",()=>{g=!1,$()}),c?.addEventListener("keydown",b=>{if(p.saving)return;if(b.key==="Enter"||b.key===" "){b.preventDefault(),C({...I});return}const U={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[b.key];if(!U)return;b.preventDefault();const T=b.shiftKey?.05:.01;I={x:Ss(I.x+U[0]*T),y:Ss(I.y+U[1]*T)},$()}),m?.addEventListener("click",async()=>{if(!As(p))return;p.saving=!0,u();let b;try{b=await i({floorId:s.id,expectedPlanVersion:p.expectedPlanVersion,expectedBoundaryRevision:p.expectedBoundaryRevision,boundary:p.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:p.areaName.trim(),vertices:structuredClone(p.vertices)}}),e.get(s.id)===p&&e.delete(s.id)}catch(q){p.error=(q instanceof Error?q.message:String(q)).replace(/^\d{3} [A-Z_]+: /,""),p.saving=!1}const W=n.querySelector("[data-floor-management-boundary]");if(!W||W.dataset.floorManagementBoundary!==s.id)return;const U=Number(W.dataset.boundaryPlanVersion),T=Number(W.dataset.boundaryRevision);if(U!==p.expectedPlanVersion||T!==p.expectedBoundaryRevision&&T!==b?.managementBoundary?.revision)return;const G=b??s;W.outerHTML=t(G,l),a(n,G,l,i),n.querySelector(b?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function ir(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=Ea(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function dn(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Li(){return{imageSequence:0,readingImage:!1,saving:!1}}const su="pacom.web.deployState.v2";function iu(e){try{if(aa.tab){const t=aa.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function lu(e,t,a,n,s,l=new Map){let i=a;const r=Hd(t),u=ol(e),y=ou(),p=au(),c=[su,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),m=iu(c),h=new URLSearchParams(window.location.hash.split("?")[1]??"");let S=h.get("space")??"",f=h.get("spaceFloor")??"",I=".pacom-path-trigger",g="",$,C,b;const W=h.get("sec"),U=h.get("floor");let T=W?W==="floorplan"||W==="devices"?"device_marking":W==="inventory"?"device_list":W==="groups"?"device_groups":W==="network"||W==="network_topo"?"device_network":W==="connections"?"connections":W==="overview"||W==="acceptance"?"acceptance":"project_config":m.activeNav??"project_config";const G=i.scope.deploymentAccess==="project-directory";G&&(T="project_config");let q=W==="floors"?"floor":W==="buildings"?"building":!W&&m.projectDrill?m.projectDrill:"overview",E=an();const re=$o();let Be;const fe=new Map;for(const[x,j]of Object.entries(m.directories??{})){if(!j||!["cards","list","map"].includes(j.mode))continue;const pe=["default","name-asc","name-desc","count-asc","count-desc"],X=j.sort==="reverse"?"name-desc":j.sort==="name"?"name-asc":j.sort;fe.set(x,{mode:j.mode,sort:pe.includes(X)?X:"default",layer:j.layer==="satellite"?"satellite":"street",view3d:j.view3d===!0,selectedId:typeof j.selectedId=="string"?j.selectedId:void 0,scrollTop:Number.isFinite(j.scrollTop)?j.scrollTop:0})}const be=history.state?.catalogReturn;let Ie=!0,De,Oe,Me,F,N=!1,K=!0,Q=T;const Pe=[c,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let Le,Te=!1,ie="";try{const x=JSON.parse(aa.tab.getItem(Pe)??"null");typeof x?.id=="string"&&typeof x.name=="string"&&(Le=x)}catch{}let ce=Le?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),V=Ra(ce,i.scope);function _e(x,j){const{scope:pe}=i;if(G||i.role!=="org_admin"||pe.allowedZoneIds?.length)return!1;const X=new Set(pe.allowedProjectIds),Re=new Set(pe.allowedBuildingIds),Ke=new Set(pe.allowedFloorIds);if(!x&&!j&&ce.projects.some(Ye=>!X.has(Ye.id)))return!1;const mt=ce.buildings.filter(Ye=>(!x||Ye.id===x)&&(!j||Ye.projectId===j));if(mt.some(Ye=>!X.has(Ye.projectId)||!Re.has(Ye.id)))return!1;const et=new Set(mt.map(Ye=>Ye.id));return ce.floors.every(Ye=>!et.has(Ye.buildingId)||Ke.has(Ye.id))}function B(){const x=new Set(V.floors.map(j=>j.id));for(const j of l.keys())(!i.scope.canEditDeployment||!x.has(j))&&l.delete(j)}B();let L=[];const te=new Map;let xe={},Se={};const Ge=new Map;let D=[],ee={};const ae=()=>({version:0,dirty:!0,lastSyncedAt:null});let ge=ae(),oe={};const ye=new Map,O=new Set,A=new Set,me=new Set;let P=[],ne=[],Fe=[],pt=new Set,Qe=[],it={},k={},R={},H={},Z=new Set;const ue=new Map;let Ce=0,Ue=!1;const Ze=h.get("scope"),bt=ed()?E.level==="all-projects"?E:{level:"project",projectId:E.projectId}:void 0,$t=Ze?Yi(Ze):bt??m.workScope,ut=$t&&$t.level!=="all-projects"&&!V.projects.some(x=>x.id===$t.projectId)?{level:"all-projects"}:$t;E=ln(V,ut,m.activeProjectId);const Ve=U&&V.projectSpaces?.find(x=>x.floors.some(j=>j.id===U));Ve&&(W==="floors"||W==="projects"||!W)&&(T="project_config",q="overview",E={level:"project",projectId:Ve.projectId},S=Ve.id,f=U);const zt=m.reviewScope,wt=E.level!=="all-projects"&&zt&&zt.level!=="all-projects"&&zt.projectId===E.projectId;let Dt=!(Ze&&(T==="acceptance"||T==="connections"))&&wt?ln(V,zt):E;(T==="connections"||T==="acceptance")&&(E=Dt),!Ze&&!U&&T==="project_config"&&!W&&m.projectLocation?.projectId!==(E.level==="all-projects"?"":E.projectId)&&(q="overview");const Xt=E.level!=="all-projects"?E.projectId:"",Qt=E.level==="building"||E.level==="floor"?E.buildingId:"",ua=E.level==="floor"?E.floorId:"",ea=U?V.floors.find(x=>x.id===U):null,sa=ea?V.buildings.find(x=>x.id===ea.buildingId):null,ma=!!(U&&!Ve&&(!sa||!V.projects.some(x=>x.id===sa.projectId)));ma&&(T="project_config",q="overview");let st=ma?"":sa?.projectId??Xt,lt=(ma?void 0:sa?.id)??(Qt&&V.buildings.some(x=>x.id===Qt&&x.projectId===st)?Qt:m.activeBuildingId&&V.buildings.some(x=>x.id===m.activeBuildingId&&x.projectId===st)?m.activeBuildingId:V.buildings.find(x=>x.projectId===st)?.id??""),Xe=(ma?void 0:ea?.id)??(ua&&V.floors.some(x=>x.id===ua&&x.buildingId===lt)?ua:m.activeFloorId&&V.floors.some(x=>x.id===m.activeFloorId&&x.buildingId===lt)&&q==="floor"&&T==="project_config"?m.activeFloorId:"");ea&&sa&&!ma&&(E={level:"floor",projectId:sa.projectId,buildingId:sa.id,floorId:ea.id},(T==="connections"||T==="acceptance")&&(Dt=E)),!ma&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&$a(E);let nn="all",wa="",Ha=m.projectLocation;const Mt=new Map;let Ua,Tt=!S&&be?.path===window.location.hash&&typeof be.origin=="string"?{selector:be.origin}:void 0,Da=!1,Wa=!1,se=!1,Ae=h.get("tab")==="docs"?"docs":"zones",ve=null,$e="device",le="",w="",_="all",Y=!1,de=!1,he="binding",ke=null,He=null;const dt=new Map;let ft=!1,nt=!1,we=1,rt=0,tt=0,kt=h.get("tab")==="topology"?"topology":"list",qt="",Wt=null,Sa="",Hn="all",Xs="all",il="mesh",Js=[],Yo=h.get("tab")==="topology"?"topology":"list",on="",$n="all",xa=null,fa=null,Qs=null,ha=!1,wo=h.get("tab")==="history"?"history":"checks",ll="all",ga=null,Ot="",Zt=null,wn=!Le&&h.get("new")==="project"&&i.scope.canEditDeployment&&r.spatial;if(h.has("new")){const x=new URL(window.location.href);h.delete("new");const j=h.toString();x.hash="deployment"+(j?"?"+j:""),history.replaceState(history.state,"",x)}let Sn=wn?ji():void 0,Un;wn&&(st=lt=Xe="",E=$a({level:"all-projects"}),T="project_config",q="overview");let xt=Li(),Wn=!1,Xo=!1,Va=null,Pa=null,Jo=!1,ei=null,xn=!1,So=!1,ka=[],kn=!1,xo=[];const ko=m.markingOrigin;if(T==="device_marking"&&(!W||U===m.activeFloorId)&&ko?.userId===i.userId&&ko.orgId===t.getActiveOrganizationId?.()&&ko.level==="floor"&&ko.projectId===st){const x=$s(V,ko,st),j=V.floors.find(pe=>pe.id===x.floorId&&i.scope.allowedFloorIds.includes(pe.id));j&&(Zt={nav:"project_config",label:`${j.name} 配置`,projectOrigin:x})}let Io=null,Za=new Set,Vn=null,Qo=!1,Gt=null,jo=null,Zn=null,In=!1,Eo="",ti=0,ai,es;const ts=new Set,Gn=new Set;let Bt=null,Kn=!1,Lo="",as=null,ta=null,Ga=null,jt="",ia="",jn,sn=null;function Jt(x){ia="",sn=null,T==="device_marking"?(w=x,jt=""):(jt=x,w="")}function Ct(x,j=null){jt="",w="",ia=ra(x),sn=j}let At=!1,ns;function ni(x=!1){if(T==="project_config"&&(Ha=st?$s(V,{level:q,projectId:st,buildingId:lt,floorId:Xe},st):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const j={project_config:q==="building"?"buildings":q==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},pe=new URLSearchParams({sec:j[T]});E.level==="floor"?pe.set("floor",E.floorId):pe.set("scope",oa(E)),S&&T==="project_config"&&(pe.set("space",S),f&&pe.set("spaceFloor",f)),q==="floor"&&T==="project_config"&&Ae==="docs"&&pe.set("tab","docs"),(T==="device_list"&&kt==="topology"||T==="connections"&&Yo==="topology")&&pe.set("tab","topology"),T==="acceptance"&&wo==="history"&&pe.set("tab","history");const X="#deployment?"+pe;X!==ns&&X!==window.location.hash&&(ns&&!x?history.pushState({...history.state,deploymentScopeRoute:X},"",X):history.replaceState(history.state,"",X)),ns=X}try{aa.tab&&aa.tab.setItem(c,JSON.stringify({directories:Object.fromEntries(fe),activeNav:T,projectDrill:q,activeProjectId:st,activeBuildingId:lt,activeFloorId:Xe,projectLocation:Ha,workScope:E,reviewScope:Dt,markingOrigin:T==="device_marking"&&Zt?.projectOrigin?{...Zt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function va(x){if(!x){He=null;return}const j=dt.get(x.id);if(j){He={...j.draft};return}const pe=L.filter(X=>X.category==="gateway");He={deviceId:x.id,gatewayId:x.hardwareBinding?.gatewayId??(x.category==="gateway"?x.id:pe[0]?.id??""),protocol:x.hardwareBinding?.protocol??Oi[0],networkAddress:x.hardwareBinding?.networkAddress??"",portOrChannel:x.hardwareBinding?.portOrChannel??"",modbusUnitId:String(x.hardwareBinding?.modbusUnitId??""),physicalInstalled:x.physicalInstalled}}function Ca(x){return[...V.floors.filter(j=>j.buildingId===x)].sort((j,pe)=>ys(pe.name)-ys(j.name))}function oi(x){if(!x)return"未分配功能区";const j=V.zones.find(X=>X.id===x);if(!j)return x;const pe=V.floors.find(X=>X.id===j.floorId);return pe?j.name.replace(new RegExp(`^${pe.name}\\s*`,"i"),""):j.name}function rl(){([...e.querySelectorAll("[data-open-batch-modal]")].find(x=>x.getClientRects().length)??e.querySelector("[data-current-actions], [data-project-building-more], [data-bld-more]"))?.focus()}function os(){ta&&(Wn||Pa)?ta=null:ht()}function ht(){if(!(kn||xt.saving)){if(Bt){const x=Bt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(x)}"]`)?.focus({preventScroll:!0}))}(Wn||Pa)&&xt.catalogOrigin&&(Tt={selector:xt.catalogOrigin}),xn&&(ka=[],xo=[],queueMicrotask(rl)),Ot="",wn&&(Tt={selector:"[data-open-new-proj]"}),wn=!1,Sn=void 0,xt=Li(),Wn=!1,Xo=!1,Va=null,Pa=null,Jo=!1,ei=null,xn=!1,Io=null,Vn=null,Qo=!1,Gt=null,jo=null,Zn=null,In=!1,ti++,ai=void 0,Bt=null,Kn=!1,Lo="",as=null,ta=null}}function cl(){return!!(wn||Wn||Xo||Pa||Jo||xn||Io||Vn||Qo||Gt||jo||In||Bt||as||ta)}function si(){if(T==="connections"||T==="acceptance"){E=Dt=ln(V,Dt,st);return}if(T==="project_config"){if(!st){E={level:"all-projects"},q="overview";return}const x=$s(V,{level:q,projectId:st,buildingId:lt,floorId:Xe},st);x.level==="floor"?E={level:"floor",projectId:x.projectId,buildingId:x.buildingId,floorId:x.floorId}:x.level==="building"?E={level:"building",projectId:x.projectId,buildingId:x.buildingId}:E=ln(V,void 0,x.projectId)}else E=ln(V,E,st)}function qa(x){const j=V.floors.find(Re=>Re.id===x);if(!j)return;Xe&&Xe!==j.id&&(ke?ue.set(Xe,{selectedId:ke,drawerOpen:de,drawerTab:he}):ue.delete(Xe)),Xe=j.id,lt=j.buildingId;const pe=V.buildings.find(Re=>Re.id===j.buildingId);pe&&(st=pe.projectId,E={level:"floor",projectId:pe.projectId,buildingId:pe.id,floorId:j.id});const X=ue.get(j.id);X?(ke=X.selectedId,de=X.drawerOpen,he=X.drawerTab):(ke=null,de=!1),nt=!1,ve=null,we=1,rt=0,tt=0}function ss(){if(T!=="project_config")return;const x=q==="building"?lt:q==="overview"?st||"all":"",j=e.querySelector("#deployment-content");if(x&&j){Mt.set(x,j.scrollTop);const pe=fe.get(oa(E));pe&&(pe.scrollTop=j.scrollTop)}}function dl(x){if(!x&&E.level==="all-projects"){st=lt=Xe="",q="overview";return}const j=$s(V,x,st);st=j.projectId,lt=j.buildingId??"",Xe=j.floorId??"",q=j.level,Tt=j.level==="floor"?{selector:"[data-jump-floor-marking]"}:j.level==="building"?{selector:"[data-project-location-current]",scrollTop:Mt.get(lt)}:{selector:"[data-project-config-heading]",scrollTop:Mt.get(st)}}async function Ft(){if(G)return;const x=++Ce,j=Xe;if(!j){L=[],D=[],ee={},ge=ae(),P=[],ne=[];return}let pe=null;const X=[],Re=(We,Et)=>{const{status:Pt,detail:Nt}=Ea(Et);X.push(Pt==="forbidden"?`无权查看${We}（403）`:`${We}加载失败：${Nt}`)},[Ke,mt,et,Ye,gt,ot,yt,ct]=await Promise.all([t.getFloorDevices(j).catch(We=>(pe=We,null)),t.listLightMarkers?t.listLightMarkers(j).catch(We=>(Re("照明灯点",We),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(j).catch(We=>(Re("Mesh 角色",We),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(j).catch(We=>(Re("边缘同步",We),ae())):Promise.resolve(ae()),t.listDeviceGroups?t.listDeviceGroups(j).catch(We=>(Re("设备分组",We),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(j).catch(We=>(Re("工程资料",We),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(j).catch(We=>(Re("全层自检",We),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(j).catch(We=>(Re("配置版本",We),"")):Promise.resolve("")]);if(x!==Ce||j!==Xe)return;if(pe!==null){const We=ir(pe,en(V,j,!0));L=[],te.delete(j),Se[j]=We,Ct(We.message??"设备列表加载失败")}else L=_a(Ke??[],j,i.scope),te.set(j,L),Se[j]={state:"loaded"},X.length>0&&Ct(X.join("；"));const Ee=new Set(L.map(We=>We.id));if(D=mt.filter(We=>Ee.has(We.deviceId)&&We.floorId===j),ee=Object.fromEntries(Object.entries(et).filter(([We])=>Ee.has(We))),ge=Ye,oe[j]=Ye,P=gt.filter(We=>We.floorId===j).map(We=>({...We,deviceIds:We.deviceIds.filter(Et=>Ee.has(Et))})).filter(We=>!i.scope.allowedZoneIds?.length||We.deviceIds.length>0),ne=ot,ct?k[j]=ct:delete k[j],yt?H[j]=yt:delete H[j],ye.clear(),t.getDeviceParams){const We=t.getDeviceParams.bind(t);await Promise.all(L.map(async Et=>{try{if(!ct)throw new Error("尚未读到楼层配置版本，请重新读取。");const Pt=await We(Et.id);if(!Zp(Pt))throw new Error("参数响应格式无效");x===Ce&&ye.set(Et.id,{state:"loaded",values:Pt,signature:ct})}catch(Pt){x===Ce&&ye.set(Et.id,{state:"error",message:"设备参数读取失败。"+ra(Pt)})}}))}if(x!==Ce||j!==Xe)return;ke&&!L.some(We=>We.id===ke)&&(ke=null,de=!1,ft=!1,He=null);const at=L.find(We=>We.id===ke);(!He||He.deviceId!==at?.id)&&va(at)}let is=0,ii=0;async function En(){if(G)return;const x=++ii,j=E.level==="all-projects"?V.projects.map(X=>X.id):[E.projectId].filter(Boolean),pe=await Promise.allSettled(j.map(X=>t.listConnections(X)));x===ii&&(Fe=[],pt=new Set,pe.forEach((X,Re)=>{const Ke=j[Re];X.status==="fulfilled"?Fe.push(...X.value.filter(mt=>mt.projectId===Ke)):pt.add(Ke)}))}async function Ka(){if(G)return;const x=++is,j=E,pe=Vs(V,j),X=pe.flatMap(Ee=>Ca(Ee.id)).filter(Ee=>j.level!=="floor"||Ee.id===j.floorId),Re=T==="acceptance"||j.level==="floor",Ke=T==="device_groups"&&j.level!=="floor",mt=new Map;async function et(Ee,at,We){try{return await We}catch(Et){const Pt=mt.get(Ee)??[];Pt.push(at+"读取失败。"+ra(Et)),mt.set(Ee,Pt);return}}const Ye=await Promise.all(pe.map(async Ee=>{const[at,We,Et]=await Promise.all([et(Ee.id,"图纸变更",t.listPlanChangeAlerts?.(Ee.id)),Re?et(Ee.id,"本期范围",t.listDeferredFloorIds?.(Ee.id)):void 0,Re&&!i.scope.allowedZoneIds?.length?et(Ee.id,"交付证据",t.listDeliverySnapshotMeta?.(Ee.id)):void 0]);return{alerts:at,deferred:We??[],evidence:Et}})),gt=async Ee=>{let at=null;const[We,Et,Pt,Nt,Vt,ba]=await Promise.all([t.getFloorDevices(Ee.id).catch(Ta=>(at=Ta,null)),Re?et(Ee.id,"边缘同步",t.getEdgeSyncState?.(Ee.id)):void 0,Re?et(Ee.id,"全层自检",t.getFloorFttRecord?.(Ee.id)):void 0,Re&&pn(V,i.scope,Ee.id)?et(Ee.id,"交付批次",t.listDeliveryBatches(Ee.id)):void 0,Re?et(Ee.id,"配置版本",t.getFloorCurrentSignature?.(Ee.id)):void 0,Ke?et(Ee.id,"设备分组",t.listDeviceGroups?.(Ee.id)):void 0]);return{id:Ee.id,devices:We,deviceError:at,sync:Et,ftt:Pt,deliveries:Nt??[],signature:Vt,floorGroups:ba}},ot=[];for(let Ee=0;Ee<X.length;Ee+=4){if(x!==is)return;ot.push(...await Promise.all(X.slice(Ee,Ee+4).map(gt)))}if(x!==is)return;Ge.clear(),te.clear(),Se={},oe={},H={},R={},Z=new Set,it={},k={};const yt=new Map;for(const Ee of Ye){Object.assign(R,Ee.alerts),Object.assign(it,Ee.evidence);for(const at of Ee.deferred)Z.add(at)}xe={};const ct=[];for(const Ee of X){const at=[...mt.get(Ee.buildingId)??[],...mt.get(Ee.id)??[]];at.length&&(xe[Ee.id]=at.join("；"),ct.push(en(V,Ee.id,!0)+"："+xe[Ee.id]))}for(const Ee of ot){if(Ee.deviceError!==null||Ee.devices===null){const at=ir(Ee.deviceError,en(V,Ee.id,!0));Se[Ee.id]=at,ct.push(at.message??"设备列表加载失败")}else te.set(Ee.id,_a(Ee.devices,Ee.id,i.scope)),Se[Ee.id]={state:"loaded"};Ee.floorGroups&&Ge.set(Ee.id,Ee.floorGroups.length),Ee.sync&&(oe[Ee.id]=Ee.sync),Ee.ftt&&(H[Ee.id]=Ee.ftt),Ee.signature&&(k[Ee.id]=Ee.signature);for(const at of Ee.deliveries)at.floorId===Ee.id&&yt.set(at.id,at)}ct.length>0&&Ct(ct.join("；")),Qe=[...yt.values()].sort((Ee,at)=>at.frozenAt.localeCompare(Ee.frozenAt))}async function Kt(x,j,pe=!1,X=!1){ia="",sn=null;const Re=!!(j||X||$),Ke=Re?await t.getSession():await t.getSession().catch(()=>null);if(Re&&!Ke)throw Error("当前机构授权尚未同步");if(Ke&&(Ke.userId!==i.userId||Ke.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const mt=await t.getSpatialTree();if(At)return;const et=Ra(mt,(Ke??i).scope);if(j&&!et.projects.some(Ye=>Ye.id===j.id))throw Error("当前授权空间尚未返回新项目");if(pe&&C){const{record:Ye,floors:gt,changed:ot}=C,yt=et.buildings.find(Ee=>Ee.id===Ye.id&&Ee.projectId===Ye.projectId),ct=yt?.updatedAt&&Ye.updatedAt&&Date.parse(yt.updatedAt)>Date.parse(Ye.updatedAt);if(!yt||gt.some(Ee=>!et.floors.some(at=>at.id===Ee&&at.buildingId===Ye.id))||!ct&&ot.some(Ee=>(yt[Ee]??"")!==(Ye[Ee]??"")))throw Error("当前授权空间尚未返回已保存的楼宇资料")}if(Ke&&(i=Ke,(j||x||pe||X)&&s?.(Ke)),ce=mt,V=et,B(),j?(T="project_config",q="overview",st=j.id,lt=Xe="",E=Dt=$a({level:"project",projectId:j.id}),jt=`已创建项目「${j.name}」。`,Tt={selector:"[data-space-create-menu]"}):X&&(st=lt=Xe="",E=$a({level:"all-projects"}),T="project_config",q="overview",jt="",Tt={selector:V.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),x?.kind==="project"&&x.fromCatalog){st=lt=Xe="",E=$a({level:"all-projects"});const Ye=xi(la()),gt=Ye[Math.min(x.index,Ye.length-1)],ot=fe.get("all");ot&&(ot.selectedId=gt?.project.id),Tt={selector:gt?fs(gt.project.id):"[data-open-new-proj]"}}else if(x?.kind==="project")st=V.projects[Math.min(x.index,V.projects.length-1)]?.id??"",Tt={selector:st?".pacom-path-trigger":"[data-open-new-proj]"};else if(x?.kind==="building"){const Ye=V.buildings.filter(ot=>ot.projectId===st),gt=Ye[Math.min(x.index,Ye.length-1)];Tt={selector:gt?`[data-drill-building="${CSS.escape(gt.id)}"]`:"[data-space-create-menu]"}}if(V.projects.length===0)st="",lt="",Xe="",q="overview";else{st&&!V.projects.some(ot=>ot.id===st)&&(st="",q="overview");const Ye=V.buildings.filter(ot=>ot.projectId===st);Ye.some(ot=>ot.id===lt)||(lt=Ye[0]?.id??"",q!=="overview"&&(q="overview"),Xe=""),(lt?Ca(lt):[]).some(ot=>ot.id===Xe)||(Xe="",q==="floor"&&(q=lt?"building":"overview"))}if(si(),await Promise.all([En(),Ka()]),await Ft(),x&&(jn=void 0),pe&&($=void 0,C=void 0),j||X){Le=void 0;try{aa.tab.removeItem(Pe)}catch{}}J()}async function li(){if(!($==="reading"||At)){$="reading",J();try{await Kt(void 0,void 0,!0)}catch{if(At)return;$="retry",J(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}}async function ls(x,j=!1){if(!Te){Te=!0,Le={id:x.id,name:x.name},ie="正在读取当前机构的授权项目…";try{aa.tab.setItem(Pe,JSON.stringify(Le))}catch{}J();try{await Kt(void 0,j?void 0:x,!1,j)}catch{if(!e.isConnected)return;ie=j?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{Te=!1,e.isConnected&&Le&&(jt="",Tt={selector:"[data-reload-created]"},J())}}}async function ri(x){try{await Kt(x)}catch{if(!e.isConnected)return;jn=x,Tt={selector:"[data-reload-after-deletion]"},J()}}const ci=x=>{if(!document.body.contains(e)){document.removeEventListener("keydown",ci),document.removeEventListener("click",rs),ds?.(),u.destroy();return}if(!(x.isComposing||x.keyCode===229)&&!((b?.open||e.querySelector(".sp-dialog:modal"))&&x.key==="Escape")){if(x.key==="Escape"){const j=e.querySelector(".dep-action-popover:popover-open");if(j){x.preventDefault(),j.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(j.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&x.preventDefault(),xt.saving)return;Ga?(Ga=null,J()):cl()?(os(),J()):ha||fa?(ha=!1,fa=null,J()):N?(N=!1,J(),e.querySelector(".pacom-path-trigger")?.focus()):nt?(nt=!1,J()):de&&yl();return}Tp(x,e)}},rs=x=>{if(!document.body.contains(e)){document.removeEventListener("click",rs);return}const j=x.target;ha&&!j?.closest(".dep-more-wrap")&&(ha=!1,J()),fa&&!j?.closest(".dep-conn-ops")&&(fa=null,J()),N&&!j?.closest('[data-role="global-space-wrap"]')&&(N=!1,J())};function cs(){const x=e.querySelector('[data-role="dep-viewport"]');x&&(x.style.transform=`translate(${rt}px, ${tt}px) scale(${we})`);const j=e.querySelector('[data-role="dep-zoom-label"]');j&&(j.textContent=`${Math.round(we*100)}%`)}let Ln,di=!1;function Cn(x){return x.kind==="connection_probe"?T==="connections"&&lo(Fe,E,i.scope).some(j=>j.id===x.objectId&&j.projectId===x.projectId):x.kind==="floor_test"&&T==="acceptance"?Fn(la()).some(j=>j.id===x.floorId):st===x.projectId&&Xe===x.floorId}async function Yn(x,j,pe,X,Re=!1){if(di||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const Ke=x==="connection_probe"?lo(Fe,E,i.scope).find(Ye=>Ye.id===j):void 0;if(x==="connection_probe"&&!Ke)return;const mt=Ke?.projectId??V.buildings.find(Ye=>Ye.id===V.floors.find(gt=>gt.id===X)?.buildingId)?.projectId;if(!mt||!i.scope.allowedProjectIds.includes(mt)||X&&!i.scope.allowedFloorIds.includes(X))return;const et=Re?Ln?.request:{requestId:crypto.randomUUID(),kind:x,objectId:j,projectId:mt,floorId:X,deviceIds:pe};if(!(!et||!Cn(et))){di=!0,Re||(Ln=void 0),ia="",jt="",J();try{if(x==="floor_test"&&(!X||!pn(V,i.scope,X)))throw new Error("全层自检需要完整楼层权限。");if(x==="floor_test"&&X&&!Re&&(et.configSignature=await t.getFloorCurrentSignature?.(X),!et.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(At||!Cn(et))return;const Ye=Re&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(et.requestId,et):await t.runDeploymentDiagnostic(et),gt=Lr(et,Ye,t.mode);if(Cn(et)){Ln={request:et,receipt:Ye};const yt=`${t.mode==="demo"?"演示回执":"设备回执"}：${gt.confirmed} 已确认、${gt.waiting} 待回读、${gt.failed} 失败。`;gt.failed?Ct(yt):Jt(yt)}if(x==="floor_test"&&X&&gt.total&&gt.confirmed===gt.total&&t.recordFloorFttPass){if(At||!Cn(et))return;const ot=et.configSignature,yt=await t.getFloorCurrentSignature?.(X);if(!yt||!ot)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(At||!Cn(et))return;if(ot!==yt)throw new Error("楼层配置已变化，请重新发起全层自检");const ct=await t.recordFloorFttPass(X,gt.total,{requestId:et.requestId,configSignature:ot});(Fn(la()).some(Ee=>Ee.id===X)||Xe===X)&&(H[X]=ct)}}catch(Ye){Cn(et)&&Ct(`未取得有效设备回执。${ra(Ye)}`)}finally{di=!1,J()}}}function pl(x){Yn("device_test",x.id,[x.id],x.floorId)}async function ul(x){const j=te.get(x)??[],pe=fo(la(),x);if(pe.deferred||pe.blockers.some(X=>!X.includes("FTT"))||!j.length||oe[x]?.dirty||j.some(X=>!X.planPoint||!X.physicalInstalled||!X.hardwareBinding||X.connectivity!=="online")){Ct("请先完成本层标记、绑定、现场复核、入网与配置同步。"),J();return}await Yn("floor_test",x,j.map(X=>X.id),x)}function xc(){const x=L.filter(hn),j=[],pe=x.filter(ot=>ot.connectivity==="offline"),X=x.filter(Ji),Re=x.filter(ot=>ot.connectivity==="online"),Ke=x.filter(ot=>!ot.planPoint),mt=x.filter(ot=>ee[ot.id]?.proxy).length,et=x.filter(ot=>ee[ot.id]?.relay).length,Ye=x.length?et/x.length:0;x.length===0?j.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(pe.length>0&&pe.forEach(ot=>j.push({level:"fail",title:`无线节点不可达：${ot.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:ot.id})),X.length>0&&j.push({level:"warn",title:`尚有 ${X.length} 台无线节点待绑定入网`,detail:`${X.map(ot=>ot.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:X[0]?.id}),pe.length===0&&X.length===0&&Re.length>0&&j.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Re.length} 台已绑定无线节点均正常响应心跳。`})),x.length>0&&mt<1?j.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):mt>0&&j.push({level:"ok",title:`代理节点配置合理（${mt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ye>.25&&x.length>=4&&j.push({level:"warn",title:`中继比例偏高（${Math.round(Ye*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Ke.length>0&&j.push({level:"warn",title:`尚有 ${Ke.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Js=j;const gt=j.filter(ot=>ot.level!=="ok").length;Jt(`已完成无线蓝牙 Mesh 网络体检（检测 ${x.length} 台节点，在线 ${Re.length} 台，待处理 ${gt} 项）。`),J()}function kc(){const x=la(),j=Ye=>en(V,Ye,!0);if(T==="acceptance"){if(Fn(x).some(at=>xe[at.id])||i.scope.allowedZoneIds?.length){Ct("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),J();return}const Ye=Fn(x).filter(at=>!x.deferredFloorIds.has(at.id)),gt=Ye.filter(at=>Se[at.id]&&Se[at.id].state!=="loaded");if(gt.length>0){const at=gt.map(We=>Se[We.id]?.message??`${j(We.id)}：设备读取失败`).join("；");Ct(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${at}）。`),J();return}const ot=[`[楼层部署汇总 - ${Kl(x)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ye.map(at=>{const We=fo(x,at.id),Et=Wr(x,at.id,We);return[j(at.id),We.deferred?"本期不纳入（暂缓）":"纳入本期",We.planAlert?"换图待核对":We.hasPlan?`已就绪(v${at.plan?.planVersion??1})`:"待传底图",`${We.placedCount}/${We.deviceCount}`,`${We.boundVerifiedCount}/${We.deviceCount}`,`${We.onlineCount}/${We.deviceCount}`,We.deferred?"本期不纳入":We.deviceCount===0?"未部署":We.syncDirty?"待同步":"已同步",We.deferred?"不适用":We.deviceCount===0?"未部署":We.fttRecord?"已通过":"未自检",Et.label,Et.currentVersionTag||"—",We.blockers.join(" / ")||"无"].map(ja).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ye.flatMap(at=>(te.get(at.id)??[]).map(We=>[j(at.id),We.name,We.category,oi(We.logicalZoneId),We.planPoint?`${Math.round(We.planPoint.x*100)}%/${Math.round(We.planPoint.y*100)}%`:"未标记",We.hardwareBinding?`${We.hardwareBinding.protocol} ${We.hardwareBinding.networkAddress}`:"未绑定",We.physicalInstalled?"已复核":"待复核",La(We.connectivity,!!We.hardwareBinding).label].map(ja).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Qe.filter(at=>Ye.some(We=>We.id===at.floorId)).map(at=>{const We=gn(x,at),Et=it[at.id],Pt=Et?.signedOffBy?`签收:${Et.signedOffBy}`:Et?.rejectedBy?`退回:${Et.rejectedBy}`:"—";return[at.versionTag,j(at.floorId),`${at.verifiedCount}/${at.deviceCount}`,We.actionLabel,We.validityLabel,We.latestEffectiveVersion,at.frozenBy,Pt,at.frozenAt,at.note??""].map(ja).join(",")})],yt=new Blob([`\uFEFF${ot.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ct=URL.createObjectURL(yt),Ee=document.createElement("a");Ee.href=ct,Ee.download=`pacom-deployment-checklist-${Kl(x).replaceAll(" / ","-")}.csv`,Ee.click(),URL.revokeObjectURL(ct);return}const pe=T==="device_list"?Er(x):L,X=(T==="device_list"&&E.level!=="floor"?Object.entries(Se):Xe&&Se[Xe]?[[Xe,Se[Xe]]]:[]).filter(([,Ye])=>Ye.state!=="loaded");if(X.length>0&&pe.length===0){Ct(`当前范围设备列表读取失败或无权查看，无法导出：${X.map(([,Ye])=>Ye.message).filter(Boolean).join("；")}`),J();return}const Re=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...pe.map(Ye=>[en(V,Ye.floorId,!0),Ye.name,Ye.category,oi(Ye.logicalZoneId),Ye.planPoint?`${Math.round(Ye.planPoint.x*100)}%/${Math.round(Ye.planPoint.y*100)}%`:"未标记",Ye.hardwareBinding?`${Ye.hardwareBinding.protocol} ${Ye.hardwareBinding.networkAddress}`:"未绑定",Ye.physicalInstalled?"已复核":"待复核",La(Ye.connectivity,!!Ye.hardwareBinding).label].map(ja).join(",")),...X.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...X.map(([Ye,gt])=>[j(Ye),gt.state==="forbidden"?"无权查看（403）":"读取失败",gt.message??""].map(ja).join(","))]:[]],Ke=new Blob([`\uFEFF${Re.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),mt=URL.createObjectURL(Ke),et=document.createElement("a");et.href=mt,et.download="pacom-device-list.csv",et.click(),URL.revokeObjectURL(mt),X.length>0&&(Ct(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${X.map(([Ye])=>j(Ye)).join("、")}`),J())}async function Ic(x){const j=V.buildings.find(X=>X.id===x);if(!j||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!_e(j.id)||j.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const pe=nl(j,Ca(j.id),V.projectSpaces);for(const X of pe)await t.upsertFloor({buildingId:j.id,kind:X.kind,level:X.level,name:X.name,expectedBuildingPlan:{aboveFloors:j.aboveFloors,belowFloors:j.belowFloors,hasRoof:j.hasRoof}});return pe.length}function jc(x,j){const pe=gn(la(),x,j),X=[`[PACOM Station 单批交付快照 - ${x.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[x.versionTag,pe.actionLabel,pe.validityLabel,pe.latestEffectiveVersion,j.floorName,j.planVersion>0?`v${j.planVersion}`:"无底图",`v${j.edgeSyncVersion}`,`${x.verifiedCount}/${x.deviceCount}`,x.frozenBy,x.frozenAt,j.signedOffBy??"—",j.signedOffAt??"—",j.rejectedBy??"—",j.rejectReason??"—",j.signOffNote??x.note??""].map(ja).join(","),"","[逐设备核验快照]",...j.snapshotSource==="legacy_missing"?[ja("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...j.devices.map(et=>[et.name,et.category,et.zoneLabel,et.placed&&et.planX!==void 0&&et.planY!==void 0?`${Math.round(et.planX*100)}%/${Math.round(et.planY*100)}%`:et.placed?"已标记":"未标记",et.gatewayName??"—",et.bound?`${(et.protocol??"").toUpperCase()} ${et.address??""}`:"未绑定",et.portOrChannel??"—",et.paramsSummary??"默认参数",et.physicalInstalled?"已复核":"待复核",La(et.connectivity,et.bound).label].map(ja).join(","))]],Re=new Blob([`\uFEFF${X.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ke=URL.createObjectURL(Re),mt=document.createElement("a");mt.href=Ke,mt.download=`pacom-snapshot-${x.versionTag}.csv`,mt.click(),URL.revokeObjectURL(Ke)}function ml(){return E.level==="all-projects"?pt.size:Number(pt.has(E.projectId))}function Ec(){const x=lo(Fe,E,i.scope).filter(Bs).length,j=ml(),X=(x?`当前范围有 ${x} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(j?`${j} 个项目的通道未能读取。`:""),Re=(Ke,mt,et,Ye)=>`
      <button type="button" class="pacom-unified-item" aria-current="${T===Ke}" data-dep-nav="${Ke}" ${Ye&&et?`data-info-hint="${o(Ye)}"`:""}>
        ${mt?je(mt,16):""}
        <span>${ao[Ke].title}</span>
        ${et?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${et}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${jn||Le?'inert aria-disabled="true"':""}>
        ${Re("project_config","layers")}
        ${G?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${T.startsWith("device_")&&!K}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${K}" aria-controls="dep-device-children" aria-label="${K?"收起":"展开"}设备部署子菜单">${je("network",16)}${je("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${K?"":"hidden"}>
            ${Re("device_marking")}
            ${Re("device_list")}
            ${Re("device_groups")}
            ${Re("device_network",void 0,Xe&&E.level==="floor"&&ge.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Re("connections","plug",x?"crit":j?"warn":void 0,X)}
        ${Re("acceptance","clipboard-check")}`}
      </nav>
    `}function fl(x,j){const pe=x?"楼宇":"项目",X=x?V.buildings.find(et=>et.id===lt)?.name:V.projects.find(et=>et.id===st)?.name;if(!X)return"";const Re=x&&q==="building"?Xd(la(),lt):"";if(!j&&!Re)return'<button type="button" class="catalog-view-record" data-current-read data-current-direct>查看'+pe+"资料</button>";const Ke="current-object-actions",mt=o(X)+"的操作";return'<span class="pd-actions catalog-current-actions"><button type="button" class="pd-more" data-object-menu data-current-actions aria-haspopup="menu" aria-expanded="false" aria-controls="'+Ke+'" aria-label="'+mt+'" title="'+pe+'操作"><span class="pd-more-face">'+je("more-horizontal",16)+'</span></button><span role="menu" popover="manual" tabindex="-1" class="pd-menu" id="'+Ke+'" aria-label="'+mt+'"><button type="button" role="menuitem" tabindex="-1" data-current-read>'+je("eye",16)+"查看"+pe+"资料</button>"+(j?'<button type="button" role="menuitem" tabindex="-1" data-current-edit>'+je("pencil-line",16)+"编辑"+pe+"</button>":"")+(Re?'<hr role="separator">'+Re:"")+"</span></span>"}function pi(x){if(V.projects.length===0)return"";if(T==="project_config"){if(q!=="overview")return'<div class="catalog-actions">'+fl(!0,x&&r.updateBuilding&&i.scope.allowedBuildingIds.includes(lt))+"</div>";if(E.level!=="all-projects"){const pe=Co(st),X=(x&&r.createBuilding?'<button type="button" role="menuitem" data-open-new-bld>'+je("building-2",16)+"楼宇</button>":"")+(pe?'<button type="button" role="menuitem" data-new-space>'+je("layers",16)+"共用空间</button>":"");return'<div class="catalog-actions">'+fl(!1,r.updateProject&&(x||!!i.scope.projectProfileWriteIds?.includes(st)))+(X?'<button type="button" class="pacom-btn" data-space-create-menu aria-haspopup="menu" aria-expanded="false" aria-controls="sp-create-menu">创建'+je("chevron-down",14)+'</button><div class="pd-menu" tabindex="-1" role="menu" aria-label="创建空间" id="sp-create-menu" popover="manual">'+X+"</div>":"")+"</div>"}const j=dn(x,r.spatial,"待后端空间建档接口对接");return x?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${j}>${je("plus",16)}<span>创建项目</span></button>`:""}if(T.startsWith("device_")&&E.level!=="floor"){const j=T==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(T==="device_network")return"";const pe=T==="device_groups",X=Fn(la()).length?dn(x,pe?r.deviceGroups:r.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return j+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(pe?"group":"device")+'" '+X+">"+(pe?"+ 新建分组":"+ 新增设备")+"</button>"}if(T==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${dn(x,r.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(T==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!x||L.length===0?`disabled title="${x?Se[Xe]?.state!=="loaded"?o(Se[Xe]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${dn(x,r.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(T==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${dn(x,r.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(T==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${O.has(Xe)?"disabled":dn(x&&pn(V,i.scope,Xe),r.edgeSync,"待后端边缘同步接口对接")}>${ge.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(T==="connections"){const j=dn(x,r.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ha}" aria-label="更多操作" title="更多操作">${je("more-horizontal",16)}</button>
          ${ha?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${j}>
                     ${je("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${dn(x,r.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function ui(x){return{floor:x,zones:V.zones.filter(j=>j.floorId===x.id),devices:L.filter(j=>j.floorId===x.id),canWrite:j=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(x.id)&&(!i.scope.allowedZoneIds?.length||!!(j&&i.scope.allowedZoneIds.includes(j)))}}function gl(x){ht(),ta={title:`删除功能区「${x.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:x.id,revision:x.revision??0}},J()}function vl(x){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(x)}function la(){return{session:i,hasFullSpatialInventory:_e(q==="building"||q==="floor"?lt:void 0,E.level==="all-projects"?void 0:st),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:r,tree:V,activeNav:T,projectDrill:q,activeProjectId:st,activeBuildingId:lt,activeFloorId:Xe,floorDevices:T==="device_list"&&E.level!=="floor"?[...te.values()].flat():L,buildingDevicesByFloor:te,floorDeviceLoadState:Se,floorGateReadErrors:xe,lightMarkers:D,meshRoles:ee,edgeSync:ge,edgeSyncByFloor:oe,deviceParams:ye,groups:P,floorDocs:ne,connections:Fe,unreadConnectionProjects:ml(),buildingDeliveries:Qe,deliverySnapshotMetaMap:it,floorCurrentSignatures:k,planChangeAlerts:R,floorFttRecords:H,deferredFloorIds:Z,floorListFilter:nn,floorListSearch:wa,batchAreaOpen:Da,batchAreaIncludeBelow:Wa,batchAreaIncludeRoof:se,floorDetailTab:Ae,editingZoneId:ve,canvasBrush:$e,canvasSearch:le,canvasNotice:w,deviceFilter:_,hudPoolOpen:Y,drawerOpen:de,drawerTab:he,selectedId:ke,bindingDraft:He,bindingDraftVersion:ke?dt.get(ke)?.version:void 0,editingDeviceMeta:ft,placingMode:nt,zoom:we,panX:rt,panY:tt,listSearch:Sa,inventoryView:kt,groupSearch:qt,selectedGroupId:Wt,listStatusFilter:Hn,listCategoryFilter:Xs,topoMode:il,meshFindings:Js,connViewMode:Yo,connSearch:on,connStatusFilter:$n,expandedConnId:xa,selectedTopoConnId:xa,viewScope:E,connMenuOpenId:fa,copiedEndpointId:Qs,connMoreOpen:ha,acceptanceFilter:ll,progressView:wo,batchFttResult:ga,modalError:Ot,returnTrail:Zt,showNewProjectModal:wn,registration:Sn,organizationName:n,showEditProjectModal:Wn,editingProject:xt.project,showNewBuildingModal:Xo,bldFormDraft:Va,editingBuildingId:Pa,showNewFloorModal:Jo,floorFormDraft:ei,showBatchModal:xn,batchDropActive:So,pendingBatchUploads:ka,batchBusy:kn,batchCompleted:xo,copyZoneSourceFloorId:Io,copyTargetFloorIds:Za,showNewDevModal:Qo,groupModal:Gt,connModal:jo,connFormDraft:Zn,showFreezeModal:In,freezeNoteDraft:ai,writingSnapshot:ts.has(Eo),freezeTargetFloorId:Eo,snapshotDetailModal:Bt,snapshotRejectOpen:Kn,snapshotRejectReason:Lo,planSwapReviewFloorId:as,confirmDialog:ta,lightboxPlan:Ga,sortedBuildingFloors:Ca,getZoneLabel:oi}}const bl=new Map;let ds;const Lc=Pp(e);function Cc(x){const j=xt;if(j.deletion&&(Xn(),x.querySelector("[data-retry-object-inventory]").onclick=()=>{ps()}),Sn&&x.matches("[data-create-project],[data-save-project]")){Un=new AbortController;const gt=()=>j===xt&&!At&&e.isConnected,ot=()=>gt()&&!j.saving&&(i.scope.canEditDeployment||!!j.project&&!!i.scope.projectProfileWriteIds?.includes(j.project.id)),yt=j.project;if(x.matches("[data-save-project]")&&(!yt||x.dataset.saveProject!==yt.id))return;Ap(x,Sn,!i.scope.canEditDeployment&&yt&&i.scope.projectProfileWriteIds?.includes(yt.id)?void 0:t.projectMap,yt?{kind:"edit",project:yt,save:async ct=>{if(!ot()||!t.updateProject||!i.scope.allowedProjectIds.includes(yt.id))throw Error("当前账号无法修改此项目。");j.saving=!0;try{await t.updateProject(yt.id,ct)}finally{j.saving=!1,gt()&&Xn()}gt()&&(ht(),jt=`已保存项目「${ct.name??yt.name}」信息。`,await li())}}:{kind:"create",save:async ct=>{if(!ot()||!t.createProject)throw Error("当前账号无法创建项目。");j.saving=!0;let Ee;try{Ee=await t.createProject(ct)}finally{j.saving=!1}gt()&&(ht(),await ls(Ee))}},Un.signal);return}const pe=x.matches("[data-create-bld]"),X=j.building,Re=()=>i.scope.canEditDeployment&&(pe?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(x.dataset.createBld??""):!!t.updateBuilding&&!!X&&i.scope.allowedBuildingIds.includes(X.id));Un=new AbortController,Jr(x,Un.signal),pe&&Rp(x);const Ke=x.querySelector("[data-copy-building-address]");Ke&&(Ke.onclick=()=>{!Re()||j.saving||(x.querySelector("[name=bAddress]").value=Ke.dataset.copyBuildingAddress??"",mt())});const mt=()=>{const gt=x.querySelector('button[type="submit"]'),ot=Qp(x,Va?.imageUrl);Va=ot;const yt=!pe&&X?or(ot,X):null,ct=pe?!!ot.name.trim()&&Us(ot).ok:!!yt&&Object.keys(yt).length>0,Ee=x.querySelector("[data-plan-impact]"),at=yt&&X?Oc(X,yt,V.floors,_e(X.id)):"";Ee&&(Ee.textContent=at,Ee.hidden=!at),gt.disabled=!Re()||j.saving||j.readingImage||!ct||!!at||x.matches(":invalid")};x.addEventListener("input",mt),x.addEventListener("change",mt),mt(),j.saving&&et();function et(){x.setAttribute("aria-busy","true"),x.querySelectorAll("input,button,select,textarea").forEach(gt=>{gt.disabled=!0})}const Ye=x.querySelector("[data-object-image]");x.querySelector("[data-remove-photo]").onclick=()=>{!Re()||j.saving||(j.imageSequence++,j.readingImage=!1,Va&&(Va.imageUrl=""),J(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},Xr(x,()=>!Re()||j.saving,async gt=>{if(!gt||!Re()||j.saving)return;const ot=++j.imageSequence;j.readingImage=!0,Ye.value="",Ye.focus({preventScroll:!0}),Ot="",x.querySelector("[data-object-error]").textContent="",mt();try{if(!["image/jpeg","image/png","image/webp"].includes(gt.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const yt=await Cs(gt,1200,.84);if(j!==xt||ot!==j.imageSequence||!e.isConnected)return;Va&&(Va.imageUrl=yt)}catch(yt){if(j!==xt||ot!==j.imageSequence)return;Ot=ra(yt)}finally{j===xt&&ot===j.imageSequence&&e.isConnected&&(j.readingImage=!1,J())}}),x.addEventListener("submit",async gt=>{if(gt.preventDefault(),j!==xt||j.saving||j.readingImage||!Re()||(mt(),x.querySelector('button[type="submit"]').disabled||!x.reportValidity()))return;const ot=Va;j.saving=!0,et();let yt,ct;try{if(ot&&pe){const Ee=Us(ot);if(!Ee.ok||!ot.floorMode)throw new Error("请检查楼层范围。");const at={projectId:x.dataset.createBld,name:ot.name.trim(),managedFloorMode:ot.floorMode,aboveFloors:Ee.aboveFloors,belowFloors:Ee.belowFloors,hasRoof:Ee.hasRoof,areaSqm:ot.area?Number(ot.area):null,imageUrl:ot.imageUrl,usage:ot.usage.trim()||void 0,address:ot.address.trim()||void 0,description:ot.description.trim()||void 0,floors:Ee.floors},We=JSON.stringify(at);j.createRequest?.key!==We&&(j.createRequest={key:We,id:crypto.randomUUID()});const Et=await t.createBuildingWithFloors({...at,requestId:j.createRequest.id});if(j!==xt||!e.isConnected)return;C={record:Et.building,floors:Et.floors.map(Nt=>Nt.id),changed:[]},ss(),lt=Et.building.id;const Pt=Et.floors.length===1?Et.floors[0]:void 0;Xe=Pt?.id??"",q=Pt?"floor":"building",Ae="zones",nn="all",wa="",yt={selector:"[data-project-location-current]"},ct=Pt?`已创建「${Et.building.name}」，请上传 ${Pt.name} 底图。`:Et.floors.length?`已创建「${Et.building.name}」及 ${Et.floors.length} 个楼层。`:`已创建「${Et.building.name}」。`}else{const Ee=or(ot,X),at=await t.updateBuilding(X.id,Ee);if(j!==xt||!e.isConnected)return;if(at.projectId!==X.projectId)throw Error("楼宇保存回执与当前项目不符。");C={record:at,floors:[],changed:Object.keys(Ee)},ct=`已保存楼宇「${ot.name.trim()}」参数。`}}catch(Ee){j===xt&&e.isConnected&&(j.saving=!1,Ot=ra(Ee),J());return}j!==xt||!e.isConnected||(j.saving=!1,ht(),jt=ct,yt&&(Tt=yt),await li())})}function J(){if(Ds(e,J)||N&&re.deferWhileComposing(J)||At||xt.saving&&Sn&&e.querySelector("form.reg-form"))return;De?.(),De=void 0,Oe?.(),Oe=void 0,F?.(),F=void 0,es?.(),Un?.abort();const x=Lc();ds?.(),T!==Q&&T.startsWith("device_")&&(K=!0),Q=T,T!=="project_config"&&(S=f=""),$||ni(),u.close();const j=la(),{canEdit:pe}=j,X=i.scope.activeOverrides.find(Nt=>Nt.module==="deployment"&&Nt.status==="active"),Re=X?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${X.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(X.approvedBy)} ｜ 到期自动收回：${o(X.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(X.reason)}</span>
          </div>
        </div>`:"",Ke=ao[T],mt=!!V.projects.length&&E.level!=="floor"&&["device_marking","device_groups","device_network"].includes(T),et=T==="device_marking"&&!mt,Ye=V.projects.length?$l():"";!$&&T==="project_config"&&q!=="overview"&&!V.buildings.some(Nt=>Nt.id===lt&&Nt.projectId===st)&&(q="overview");const gt=T==="project_config"&&!!Ye,ot=gt?`<div class="catalog-toolbar">${Ye}${q==="overview"?_d(fe.get(oa(E))?.mode??"cards"):""}${pi(pe)}</div>`:Ye,yt=Be?.nav===T&&Be.key===oa(E),ct=Ln?.request,Ee=ct&&Cn(ct)?Ln:void 0,at=Ee?.request.kind==="connection_probe"?[Ee.request.objectId]:Ee?.request.deviceIds??[],We=Ee?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${Ee.receipt.results.length} / ${at.length}）</summary>
      ${at.map(Nt=>{const Vt=Ee.receipt.results.find(Ta=>Ta.targetId===Nt),ba=L.find(Ta=>Ta.id===Nt)?.name??Fe.find(Ta=>Ta.id===Nt)?.name??Nt;return`<p>${o(ba)} · ${Vt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Vt.status]:"待回读"} ${Vt?`<time>${o(Vt.recordedAt)}</time> ${o(Vt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",Et=(ia?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(ia)}</span>
           ${sn?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${sn.nav}">${o(sn.label)}</button>`:""}
         </div>`:"")+We,Pt=Vn?{dialogs:Mp(j,Vn),evidenceDock:""}:zp(j);if(za(e,"deployment",{scrollContext:[T,E,q,st,lt,Xe,kt,Yo,wo],menu:Ec(),status:!pe&&!i.scope.projectProfileWriteIds?.includes(st)?'<span class="pacom-badge pacom-badge--warning">只读</span>':X?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Pt.evidenceDock,dialogs:Pt.dialogs,body:`
          ${T==="project_config"&&$?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">${$==="reading"?"已保存，正在读取最新资料…":"已保存，未能读取最新资料。"}</p>
                ${$==="retry"?'<button type="button" class="pacom-btn" data-reload-saved-profile>重新读取</button>':""}</div></section>`:Le?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(Le.name)}」，${o(ie)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${Te?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${Te?"disabled":""}>返回可访问项目</button></div></section>`:jn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${jn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:yt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${T==="project_config"?" dep-project-title":""}">${Ke.title}</h2>
                  ${Ye}<p role="status">正在读取所选范围…</p></div></section>`:et?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Ke.title}</h2>
                        ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${o(Zt.label)}</span></button>`:""}
                      </div>
                      ${T==="project_config"&&!V.projects.length?"":`<p class="pacom-unified-subtitle">${Ke.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${pi(pe)}
                    </div>
                  </div>
                  ${Ye}
                  ${Re}
                  ${Et}
                  ${Kp(j)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${T==="project_config"?" dep-project-title":""}" ${T==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Ke.title}</h2>
                              ${Zt?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${o(Zt.label)}</span></button>`:""}
                            </div>
                            ${T==="project_config"&&!V.projects.length?"":`<p class="pacom-unified-subtitle">${Ke.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${gt?"":pi(pe)}
                          </div>
                        </div>
                  ${ot}
                  ${Re}
                  ${jt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(jt)}</span></div>`:""}
                  ${Et}
                  ${mt?_p(j,Ge):T==="project_config"?Kd(j,Nt=>y.render(Nt,vl(Nt.id)),Nt=>p.render(ui(Nt)),fe.get(oa(E))?.mode):T==="device_list"?Yp(j):T==="device_groups"?Xp(j):T==="device_network"?Jp(j):T==="connections"?Fp(j):Dp(j)}
                </div>
              </div>`}
      `}),q==="building"&&e.querySelector(".catalog-toolbar .pacom-path-trigger")?.setAttribute("data-project-location-current",""),Ac(),x(),Tt&&!$&&!yt&&!S){const{selector:Nt,scrollTop:Vt}=Tt;Tt=void 0;const ba=e.querySelector("#deployment-content");ba&&Vt!==void 0&&(ba.scrollTop=Vt),([...e.querySelectorAll(Nt)].find(vs=>vs.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Vt!==void 0})}S&&!$&&!cl()&&Sl()}function mi(x,j){const pe=x==="project"?!!t.deleteProject:!!t.deleteBuilding;xt.deletion=Dl(x,j,ce,i.scope,pe,te,Se)}function Xn(){const x=e.querySelector(".dep-object-danger"),j=xt.deleteIssue??xt.deletion?.status();if(!x||!j)return;const pe=x.querySelector("[data-delete-reason]"),X=x.querySelector("[data-retry-object-inventory]"),Re=x.querySelector("[data-delete-proj], [data-delete-building]");X===document.activeElement&&j.state!=="retry"&&pe.focus({preventScroll:!0}),X.hidden=j.state!=="retry",X.disabled=xt.saving,Re.disabled=xt.saving||j.state!=="ready",pe.textContent=j.reason||xt.deletion.impact}async function ps(){const x=xt;if(!x.deletion||x.saving||x.deleteIssue&&x.deleteIssue.state!=="retry")return;const j=()=>xt===x&&e.isConnected;if(x.deleteIssue){const{kind:X,id:Re}=x.deletion;x.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Xn();try{const[Ke,mt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!j())return;if(!Ke)throw new Error("无权继续删除，请重新登录。");x.deletion=Dl(X,Re,mt,Ke.scope,!0,new Map,{}),x.deleteIssue=void 0}catch(Ke){j()&&hl(x,Ke);return}}const pe=x.deletion.readMissing(X=>t.getFloorDevices(X),j);Xn(),await pe,j()&&Xn()}function hl(x,j){const{status:pe,detail:X}=Ea(j);x.deleteIssue={state:pe==="forbidden"?"blocked":"retry",reason:X||"删除未获确认，请重新核查。"},Xn()}function us(x,j){const pe=xt.deletion;if(!i.scope.canEditDeployment||!pe||pe.id!==j||pe.kind!==x)return"无法核实该对象的删除权限。";const X=xt.deleteIssue??pe.status();return X.state==="ready"?"":X.reason}async function qc(x){if(xt.saving)return;const j=xt,pe=x.kind==="delete_project"||x.kind==="delete_building";if(pe){j.saving=!0;const X=e.querySelector("[data-confirm-dialog-ok]");X&&(X.disabled=!0)}try{if(x.kind==="delete_project"){const X=V.projects.find(et=>et.id===x.projectId);if(!X||!t.deleteProject)throw new Error("当前对象不可删除。");const Re=us("project",X.id);if(Re)throw new Error(Re);const Ke=!!j.catalogOrigin,mt=Ke?xi(la()).findIndex(et=>et.project.id===X.id):V.projects.indexOf(X);if(await t.deleteProject(X.id),j!==xt||!e.isConnected)return;j.saving=!1,S=f=g="",ht(),q="overview",jt=`已删除项目「${X?.name??x.projectId}」。`,await ri({kind:"project",index:mt,fromCatalog:Ke})}else if(x.kind==="delete_building"){const X=V.buildings.find(mt=>mt.id===x.buildingId);if(!X||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Re=us("building",X.id);if(Re)throw new Error(Re);const Ke=V.buildings.filter(mt=>mt.projectId===X.projectId).indexOf(X);if(await t.deleteBuilding(X.id),j!==xt||!e.isConnected)return;j.saving=!1,S=f=g="",ht(),q="overview",jt=`已删除楼宇「${X?.name??x.buildingId}」。`,await ri({kind:"building",index:Ke})}else if(x.kind==="delete_floor"){const X=V.floors.find(Ye=>Ye.id===x.floorId),Re=t.deleteFloor?.bind(t),Ke=Es(x.floorId,V,i.scope,!!Re,te.get(x.floorId),Se[x.floorId]);if(Ke||!Re)throw new Error(Ke||"无法删除楼层。");const mt=await t.getFloorDevices(x.floorId),et=Es(x.floorId,V,i.scope,!0,mt,{state:"loaded"});if(et)throw new Error(et);if(At||Xe!==x.floorId)return;await Re(x.floorId),ht(),q="building",jt=`已删除楼层「${X?.name??x.floorId}」。`,await Kt()}else if(x.kind==="clear_floor_plan"){const X=V.floors.find(Re=>Re.id===x.floorId);X&&await t.upsertFloor?.({id:X.id,buildingId:X.buildingId,kind:X.kind,level:X.level,name:X.name,areaSqm:X.areaSqm,expectedPlanVersion:X.plan?.planVersion??0,planImageUrl:null}),ht(),jt=`已清空「${X?.name??""}」平面底图。`,await Kt()}else if(x.kind==="delete_zone"){const X=V.zones.find(Re=>Re.id===x.zoneId);await t.deleteZone?.(x.zoneId,x.revision),X&&p.removed(X.floorId,X.id),ve===x.zoneId&&(ve=null),Tt={selector:"[data-zone-choice]"},ht(),jt=`已删除功能区「${X?.name??""}」。`,await Kt()}else if(x.kind==="delete_doc"){const X=ne.find(Re=>Re.id===x.docId);await t.deleteFloorDoc?.(x.docId),ht(),jt=`已移除工程资料「${X?.name??""}」。`,await Ft(),J()}else if(x.kind==="delete_device"){const X=L.find(Re=>Re.id===x.deviceId);await t.deleteDeploymentDevice?.(x.deviceId),ke===x.deviceId&&(ke=null,de=!1,ft=!1,He=null),ht(),jt=`已删除设备「${X?.name??""}」（关联分组与灯点已同步清理）。`,await Ka(),await Ft(),J()}else if(x.kind==="delete_group"){const X=P.find(Re=>Re.id===x.groupId);await t.deleteDeviceGroup?.(x.groupId),ht(),jt=`已删除设备分组「${X?.name??""}」。`,await Ft(),J()}else if(x.kind==="delete_connection"){const X=Fe.find(Re=>Re.id===x.connectionId);await t.deleteConnection?.(x.connectionId),ht(),jt=`已删除接入通道「${X?.name??""}」。`,await En(),J()}else x.kind==="restart_edge"&&(await t.restartEdgeService?.(x.projectId),ht(),jt="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",J())}catch(X){if(pe&&j===xt&&e.isConnected){j.saving=!1,ta=null,hl(j,X),J(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(pe)return;ht(),Ct(X),J()}}let fi="binding";function yl(){if(de=!1,nt=!1,ft=!1,J(),!ke)return;const x=CSS.escape(ke);(T==="device_list"?e.querySelector(fi==="binding"?`[data-view-binding="${x}"]`:`[data-object-actions="dep-device-${x}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${x}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function $l(){return re.render({tree:V,session:i,scope:E,maxGranularity:ao[T].granularity,isOpen:N,placement:"content",includeProjectSpaces:T==="project_config"})}function wl(x){re.bind(x,{onToggle:()=>{const j=e.querySelector('[data-role="global-space-wrap"]');if(!j)return;N=!N;const pe=document.createRange().createContextualFragment($l()),X=pe.firstElementChild;j.replaceWith(pe),wl(X),X.querySelector(N?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{N=!1},onPick:ms,onProjectSpace:async(j,pe)=>{const X=V.projectSpaces?.find(Re=>Re.id===j);X&&((st!==X.projectId||E.level==="all-projects"||q!=="overview"&&!X.relatedBuildingIds.includes(lt))&&await ms($a({level:"project",projectId:X.projectId})),!At&&T==="project_config"&&st===X.projectId&&Jn(j,pe??"",".pacom-path-trigger"))}})}async function ms(x){Bt&&ht(),S=f="";const j=ln(V,x,st);if(T==="project_config"&&oa(E)===oa(j))return;jt="",ia="",T==="project_config"&&(ss(),(j.level!=="floor"||j.floorId!==Xe)&&(ve=null),(j.level!=="building"&&j.level!=="floor"||j.buildingId!==lt)&&(nn="all",wa="")),(T==="connections"||T==="acceptance"||j.level==="project"||j.level==="all-projects")&&(Dt=j),T==="connections"&&($n="all",on="",xa=null,fa=null),T==="project_config"&&j.level==="all-projects"&&st&&(Tt={selector:fs(st),scrollTop:Mt.get("all")}),E=j,st=j.level==="all-projects"?"":j.projectId,j.level==="floor"?qa(j.floorId):(lt=j.level==="building"?j.buildingId:"",Xe="",ke=null,de=!1,nt=!1),T==="project_config"&&(q=j.level==="floor"||j.level==="building"?j.level:"overview",Ae="zones"),Zt=null;const pe=Be={nav:T,key:oa(j)};J();try{await Promise.all([Ka(),En(),Ft()])}catch(Re){!At&&Be===pe&&T===pe.nav&&oa(E)===pe.key&&Ct(Re)}if(Be!==pe||(Be=void 0,At||T!==pe.nav||oa(E)!==pe.key))return;const X=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);J(),X&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function fs(x){const j=CSS.escape(x);return`#catalog-panel [data-drill-building="${j}"], #catalog-panel [data-open-project="${j}"]:not([role]), #catalog-panel [data-pin="${j}"]`}function gs(x,j){const pe=V.projects.find(X=>X.id===x);!pe||!t.updateProject||!r.updateProject||!i.scope.allowedProjectIds.includes(x)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(x)||(ht(),xt.project=pe,xt.catalogOrigin=j,Sn=ji(pe),Wn=!0,i.scope.canEditDeployment&&mi("project",x),J(),xt.deletion&&ps())}function gi(x,j){const pe=V.buildings.find(X=>X.id===x&&X.projectId===st);!pe||!i.scope.canEditDeployment||!i.scope.allowedBuildingIds.includes(x)||!r.updateBuilding||(ht(),Pa=x,xt.building=pe,xt.catalogOrigin=j,mi("building",x),J(),ps())}function Jn(x,j,pe){const X=location.hash,Re=!!S;Re||history.replaceState({...history.state,catalogReturn:{path:X,origin:pe}},""),S=x,f=j,I=pe,Sl(),ni(Re),S&&!Re&&location.hash!==X&&history.replaceState({...history.state,catalogProfileParent:X},"")}function Sl(){Me?.(),Me=void 0;const x=S.startsWith("building:")?V.buildings.find(ct=>ct.id===S.slice(9)):void 0,j=S.startsWith("project:")?S.slice(8):x?.projectId??st,pe=V.projects.find(ct=>ct.id===j);let X,Re="";if(pe&&(E.level==="all-projects"||pe.id===st)&&T==="project_config")if(S==="project:"+pe.id)Re=Rd(pe,!!t.projectMap,r.updateProject&&(i.scope.canEditDeployment||!!i.scope.projectProfileWriteIds?.includes(pe.id)),i.orgName);else if(S.startsWith("building:")){const ct=_l(la(),pe).find(Ee=>S==="building:"+Ee.building.id);ct&&(Re=zd(ct.building,pe,ct.floors,ct.partial,ct.editable))}else{const ct=V.projectSpaces?.find(Ee=>Ee.id===S&&Ee.projectId===pe.id&&(!lt||q==="overview"||Ee.relatedBuildingIds.includes(lt)));ct&&(!f||ct.floors.some(Ee=>Ee.id===f))&&(X=ct,Re=Nd(ct,pe,f,V.buildings,vi(pe.id,ct.id,f),!_e(void 0,pe.id))+sp(ct,f,vi(pe.id,ct.id,f)))}if(F?.(),F=void 0,b?.remove(),b=void 0,!Re){S=f="";return}const Ke=document.createElement("dialog");b=Ke,Ke.className="pd-profile",X&&Ke.classList.add("sp-has-sheet"),Ke.innerHTML=Re;const mt=Ke.querySelector("h2");mt.id="catalog-profile-title",Ke.setAttribute("aria-labelledby",mt.id);let et=!1;const Ye=(ct=!0)=>{if(et)return;const Ee=history.state?.catalogProfileParent;if(ct&&typeof Ee=="string"&&Ee!==location.hash){et=!0,history.back();return}F?.(),F=void 0,Me?.(),Me=void 0,S=f="",Ke.close(),Ke.remove(),b=void 0;const at=new URL(window.location.href),We=new URLSearchParams(at.hash.split("?")[1]);We.delete("space"),We.delete("spaceFloor"),at.hash="deployment?"+We,history.replaceState(history.state,"",at),ns=at.hash,([...e.querySelectorAll(I)].find(Et=>Et.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};Ke.addEventListener("cancel",ct=>{ct.preventDefault(),Ye()}),Ke.querySelector(".pd-close").onclick=()=>Ye();const gt=Ke.querySelector("[data-open-edit-proj]");gt&&pe&&(gt.onclick=()=>{g=S,Ke.close(),gs(pe.id)});const ot=Ke.querySelector("[data-profile-edit-building]");if(ot&&(ot.onclick=()=>{g=S,Ke.close(),gi(S.slice(9),I||"[data-current-actions]")}),Ke.addEventListener("click",ct=>{const Ee=ct.target.closest("[data-show-space]");if(Ee&&Jn(Ee.dataset.showSpace,Ee.dataset.spaceFloor??"",I),ct.target===Ke){const at=Ke.getBoundingClientRect();(ct.clientX<at.left||ct.clientX>at.right||ct.clientY<at.top||ct.clientY>at.bottom)&&Ye()}}),e.append(Ke),Ke.showModal(),X||(g===S?(gt??ot??Ke.querySelector(".pd-close"))?.focus({preventScroll:!0}):Ke.querySelector(".pd-close")?.focus({preventScroll:!0}),g=""),X&&pe){const ct=X;Me=lp(Ke,ct,f,pe,t.projectMap,async Ee=>{if(!vi(pe.id,ct.id,f)||!t.changeProjectSpace)throw Error("当前空间不可编辑。");await t.changeProjectSpace(pe.id,ct.id,ct.revision??0,Ee),!At&&st===pe.id&&Ke.isConnected&&await kl(pe.id)},Ee=>t.getFloorDevices(Ee))}const yt=Ke.querySelector("[data-recorded-map]");if(!X){const ct=Od(Ke),Ee=yt&&pe&&t.projectMap?ap(yt,pe,t.projectMap):void 0;F=()=>{Ee?.(),ct()}}}function xl(x){const j=x.target?.closest("[data-show-space]");if(!j||j.closest("dialog")||T!=="project_config")return;const pe=j.dataset.showSpace,X=j.dataset.spaceFloor??"",Re='[data-show-space="'+CSS.escape(pe)+'"]';let Ke=Re+(X?'[data-space-floor="'+CSS.escape(X)+'"]':"");if(j.closest(".map-spaces"))Ke=".map-spaces "+Re;else if(j.closest(".sp-map-plane"))Ke=".map-drawing-trigger";else if(j.closest(".pd-card,.pd-table")){const mt=["space-details-button","pd-title-link","pd-row-name","pd-image-link","space-thumb-button"].find(et=>j.classList.contains(et));mt&&(Ke=Re+"."+mt)}Jn(pe,X,Ke)}e.addEventListener("click",xl);function Co(x){return!!(t.createProjectSpace&&t.changeProjectSpace&&i.scope.allowedProjectIds.includes(x)&&(i.scope.projectSpaceWriteIds?.includes(x)??i.scope.canEditDeployment))}function vi(x,j,pe){const X=i.scope,Re=X.editableProjectSpaceIds?.includes(j)??(X.canEditDeployment&&!!X.allowedProjectSpaceIds?.includes(j)),Ke=!pe||(X.editableProjectSpaceFloorIds?.includes(pe)??X.allowedFloorIds.includes(pe));return Co(x)&&Re&&Ke}async function kl(x,j){const pe=await t.getSession();if(!pe||pe.userId!==i.userId||pe.orgId!==i.orgId)throw Error("当前身份已变更，请重新登录。");const X=await t.getSpatialTree();if(At||st!==x)return;const Re=Ra(X,pe.scope);if(j&&!Re.projectSpaces?.some(Ke=>Ke.id===j&&Ke.projectId===x))throw Error("授权清单尚未返回该空间，请重新读取。");i=pe,ce=X,V=Re,s?.(pe),J()}function Ac(){const x=e.querySelector("[data-reload-saved-profile]");x&&(x.onclick=()=>void li());const j=e.querySelector(".catalog-actions");if(j){const d=Gr(j);Oe=d.dispose;const v=j.querySelector("[data-current-read]"),M=j.querySelector("[data-current-edit]"),z=q!=="overview",qe=j.querySelector("[data-current-actions]")?"[data-current-actions]":"[data-current-direct]";v&&(v.onclick=()=>{d.close(),Jn(z?"building:"+lt:"project:"+st,"",qe)}),M&&(M.onclick=()=>{d.close(),z?gi(lt,qe):gs(st,qe)});const ze=j.querySelector("[data-new-space]");ze&&(ze.onclick=()=>{const Je=V.projects.find(Lt=>Lt.id===st);if(!Je||!Co(Je.id))return;d.close();const St=j.querySelector("[data-space-create-menu]");op(e,Je,V.buildings.filter(Lt=>Lt.projectId===Je.id),Lt=>{if(At||st!==Je.id||!Co(Je.id))throw Error("当前项目不可创建共用空间。");return t.createProjectSpace(Je.id,Lt)},async Lt=>{await kl(Je.id,Lt),!At&&st===Je.id&&V.projectSpaces?.some(Ut=>Ut.id===Lt)&&Jn(Lt,"",'[data-show-space="'+CSS.escape(Lt)+'"]')},St)})}const pe=e.querySelector("[data-object-directory]");if(pe){const d=oa(E),v=fe.get(d)??{mode:"cards",sort:"default"};fe.set(d,v);const M=la(),z=E.level==="all-projects"?void 0:V.projects.find(Je=>Je.id===st),qe=z?_l(M,z):xi(M);Ie&&be?.path===window.location.hash&&typeof be.origin=="string"&&!S&&(Tt={selector:be.origin,scrollTop:v.scrollTop}),Ie&&v.selectedId&&!Tt&&(Tt={selector:fs(v.selectedId),scrollTop:v.scrollTop});const ze=v.mode==="map"?Tt?.selector:void 0;De=wp(e,pe,qe,v,t.projectMap,{remember:ni,open:Je=>{z&&V.buildings.some(St=>St.id===Je&&St.projectId===z.id)?(Tt={selector:"[data-project-location-current]"},ms($a({level:"building",projectId:z.id,buildingId:Je}))):!z&&V.projects.some(St=>St.id===Je)&&ms($a({level:"project",projectId:Je}))},inspect:(Je,St)=>Jn((z?"building:":"project:")+Je,"",St),edit:z?gi:gs,spaces:z?(V.projectSpaces??[]).filter(Je=>Je.projectId===z.id):void 0,partial:!M.hasFullSpatialInventory,empty:z?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${je("building-2",20)}</span><h3>${M.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${Co(z.id)?"使用上方「创建」添加项目空间。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusTarget:ze&&(ze.startsWith(".map-spaces ")||ze.includes("[data-pin="))?{selector:ze,markerId:ze.includes("[data-pin=")?v.selectedId:void 0}:void 0}),Ie=!1}const X=e.querySelector("[data-return-whole]");X&&(X.onclick=()=>gt("building",!0));const Re=e.querySelector(".dep-building-photo");Re&&(Re.open=Ua===lt,Re.ontoggle=()=>{Re.isConnected&&(Ua=Re.open?lt:void 0)}),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{Le&&ls(Le)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{Le&&ls(Le,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",d=>{jn&&(d.currentTarget.disabled=!0,ri(jn))}),e.querySelectorAll(".dep-action-popover").forEach(d=>{d.addEventListener("toggle",()=>{if(!d.matches(":popover-open"))return;const v=e.querySelector(`[popovertarget="${CSS.escape(d.id)}"]`);if(v){if(!CSS.supports("position-area","bottom span-left")){const M=v.getBoundingClientRect();d.style.left=Math.max(8,Math.min(M.right-d.offsetWidth,innerWidth-d.offsetWidth-8))+"px",d.style.top=(M.bottom+d.offsetHeight+8<innerHeight?M.bottom+4:Math.max(8,M.top-d.offsetHeight-4))+"px"}d.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const Ke=lt,mt=bl.get(Ke)??{floorZoom:1,detail:!0};if(bl.set(Ke,mt),ds=qd(e,mt),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Ln){const d=Ln.request;Yn(d.kind,d.objectId,d.deviceIds,d.floorId,!0)}}),T==="project_config"&&q==="floor"){const d=V.floors.find(v=>v.id===Xe&&v.buildingId===lt);d&&y.bind(e,d,vl(d.id),async v=>{if(!t.saveFloorManagementBoundary||v.floorId!==Xe||T!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const M=await t.saveFloorManagementBoundary(v);return V={...V,floors:V.floors.map(z=>z.id===M.id?M:z)},T==="project_config"&&q==="floor"&&Xe===M.id&&J(),M}),d&&p.bind(e,ui(d),{save:v=>{if(!t.upsertZone||T!=="project_config"||q!=="floor"||Xe!==v.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(v)},saved:v=>{V={...V,zones:V.zones.some(M=>M.id===v.id)?V.zones.map(M=>M.id===v.id?v:M):[...V.zones,v]},T==="project_config"&&q==="floor"&&Xe===v.floorId&&(Jt(`已保存「${v.name}」的功能区轮廓。`),J(),e.querySelector("[data-zone-choice]")?.focus())},remove:gl,reload:Kt})}wl(e);const et=e.querySelector("[data-device-disclosure]");function Ye(d){K=d,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(T.startsWith("device_")&&!d));const v=e.querySelector("#dep-device-children");v&&(v.hidden=!d),et?.setAttribute("aria-expanded",String(d)),et?.setAttribute("aria-label",d?"收起设备部署子菜单":"展开设备部署子菜单")}et?.addEventListener("click",()=>Ye(!K)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ye(!0);const d=T.startsWith("device_")?T:"device_marking",v=e.querySelector(`.pacom-unified-rail [data-dep-nav="${d}"]`);d===T?v?.focus():v?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",d=>{ht(),Vn=d.currentTarget.dataset.pickTarget==="group"?"group":"device",J()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async d=>{d.preventDefault();const v=Vn,M=String(new FormData(d.currentTarget).get("target")??"");if(!v||!i.scope.canEditDeployment||!Fn(la()).some(qe=>qe.id===M))return;const z=E;ht(),qa(M),Zt={nav:T,label:ao[T].title,scope:z,floorId:M},await Ft(),J(),e.querySelector(v==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(d=>{d.onclick=async()=>{const v=d.dataset.deployFloor,M=E;V.floors.some(z=>z.id===v)&&(qa(v),Zt={nav:T,label:"楼层列表",scope:M,floorId:v},await Ft(),J(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.depNav??"project_config",M=!!d.closest(".pacom-unified-rail"),z=v==="connections"&&M;if(!(T===v&&M&&!z)){if(z&&(Dt=E,$n=lo(Fe,E,i.scope).some(Bs)?"attention":"all",on="",xa=null),v.startsWith("device_")&&(K=!0),ss(),Bt&&ht(),T=v,de=!1,nt=!1,ha=!1,fa=null,Zt=null,jt="",w="",ia="",sn=null,v==="project_config"){dl(Ha),await Kt();return}if((v==="acceptance"||v==="connections")&&(E.level==="all-projects"?Dt=E:(Dt.level==="all-projects"||Dt.projectId!==st)&&(Dt=ln(V,void 0,st)),E=Dt),E.level==="floor"?qa(E.floorId):(Xe="",lt=E.level==="building"?E.buildingId:"",ke=null),si(),await Promise.all([Ka(),En()]),await Ft(),J(),M){const qe=z&&$n==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${v}"]`;e.querySelector(qe)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Zt)return;const{nav:d,projectOrigin:v,scope:M,deviceId:z,floorId:qe}=Zt;if(M&&(E=ln(V,M,st),(d==="connections"||d==="acceptance")&&(Dt=E),Xe=E.level==="floor"?E.floorId:"",lt=E.level==="floor"||E.level==="building"?E.buildingId:"",E.level!=="all-projects"&&(st=E.projectId),de=!1,ke=null),Zt=null,T=d,jt="",w="",ia="",d==="project_config"){dl(v),await Kt();return}await Ka(),d==="connections"&&await En(),await Ft(),J(),qe&&e.querySelector(`[data-deploy-floor="${CSS.escape(qe)}"], [data-matrix-floor="${CSS.escape(qe)}"]`)?.focus(),z&&e.querySelector(`[data-open-scoped-device="${CSS.escape(z)}"], [data-topo-jump="${CSS.escape(z)}"], [data-matrix-device="${CSS.escape(z)}"]`)?.focus(),ke&&e.querySelector(`[data-topo-jump="${CSS.escape(ke)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{w="",J()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Da=!Da,J()}),e.querySelectorAll("[data-batch-area-opt]").forEach(d=>{d.addEventListener("change",()=>{d.dataset.batchAreaOpt==="below"&&(Wa=d.checked),d.dataset.batchAreaOpt==="roof"&&(se=d.checked),J()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Da=!1,J()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,M=v.dataset.applyBatchArea,z=Number(new FormData(v).get("batchStdArea")??0);if(!Number.isFinite(z)||z<=0)return;const qe=Ca(M).filter(ze=>ze.areaSqm?!1:ze.kind==="above"?!0:ze.kind==="below"?Wa:ze.kind==="roof"?se:!1);if(qe.length===0){Ct("当前勾选范围内没有空缺面积的楼层。"),J();return}try{for(const ze of qe)await t.upsertFloor?.({id:ze.id,buildingId:ze.buildingId,kind:ze.kind,level:ze.level,name:ze.name,areaSqm:z});Da=!1,Jt(`已为 ${qe.length} 个楼层（${qe.map(ze=>ze.name).slice(0,4).join("、")}${qe.length>4?" 等":""}）批量填入面积 ${z} m²。`),await Kt()}catch(ze){Ct(ze),J()}});function gt(d,v=!1){v?(Ua=lt,Tt={selector:".dep-building-photo summary",scrollTop:0}):(Ua=void 0,Tt=d==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Xe)}"]`,scrollTop:Mt.get(lt)}:{selector:fs(lt),scrollTop:Mt.get(st)}),q=d,si(),ve=null,jt="",ia="",sn=null,J()}e.querySelectorAll("[data-proj-drill]").forEach(d=>{d.onclick=()=>gt(d.dataset.projDrill??"overview")});const ot=async d=>{V.floors.some(v=>v.id===d&&v.buildingId===lt)&&(ss(),qa(d),q="floor",Tt={selector:"[data-rail-pick][aria-pressed=true]"},await Ft(),J())};e.querySelectorAll("[data-drill-floor]").forEach(d=>{d.addEventListener("click",v=>{if(v.target?.closest("button, label, input, [data-stop-row]"))return;const M=d.dataset.drillFloor;M&&ot(M)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const M=d.dataset.drillFloorBtn;M&&ot(M).then(()=>{d.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(d=>{d.addEventListener("click",()=>{nn=d.dataset.floorListFilter??"all",J()})}),Qa(e.querySelector("[data-floor-list-search]"),d=>{wa=d.currentTarget.value,J();const v=e.querySelector("[data-floor-list-search]");v&&(v.focus(),v.setSelectionRange(wa.length,wa.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(d=>{d.addEventListener("click",()=>{Ae=d.dataset.floorDetailTab??"zones",J()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(d=>{d.addEventListener("click",async v=>{v.stopPropagation();const M=d.dataset.jumpFloorMarking,z=V.floors.find(qe=>qe.id===M&&qe.buildingId===lt);z&&(Zt={nav:"project_config",label:`${z.name} 配置`,projectOrigin:{level:"floor",projectId:st,buildingId:lt,floorId:z.id}},qa(z.id),T="device_marking",await Ft(),J())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async d=>{const v=d.currentTarget.dataset.jumpFloorConfig;v&&qa(v),T="project_config",q=v?"floor":"overview",Zt=null,await Ft(),J()}),e.querySelectorAll("dialog").forEach(d=>{d.addEventListener("cancel",v=>{v.target===d&&(v.preventDefault(),!xt.saving&&(Ga?Ga=null:os(),J()))})}),e.querySelectorAll("[data-close-modals]").forEach(d=>{d.addEventListener("click",()=>{xt.saving||(os(),J())})}),e.querySelectorAll("[data-modal-scrim]").forEach(d=>{d.addEventListener("click",v=>{v.target===d&&!xt.saving&&(os(),J())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{ta&&qc(ta.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(d=>{d.addEventListener("click",()=>{ht(),wn=!0,Sn=ji(),d.focus({preventScroll:!0}),J()})});const yt=st;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{st===yt&&gs(yt)}),e.querySelectorAll("[data-open-new-bld]").forEach(d=>{d.addEventListener("click",()=>{st!==yt||!i.scope.canEditDeployment||!r.createBuilding||!V.projects.some(v=>v.id===yt)||(ht(),Xo=!0,J())})}),e.querySelectorAll("[data-edit-building]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation(),ht(),Pa=d.dataset.editBuilding??null,xt.building=V.buildings.find(M=>M.id===Pa),Pa&&mi("building",Pa),d.focus({preventScroll:!0}),J(),ps()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{ht(),Jo=!0,J()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{ht(),xn=!0,J()}),e.querySelectorAll("[data-open-new-dev]").forEach(d=>{d.addEventListener("click",()=>{ht(),Qo=!0,J()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{ht(),Gt={mode:"create",track:"mesh_auto",draftName:"",draftType:Ni.mesh_auto[0],draftMemberIds:[]},J()}),e.querySelectorAll("[data-edit-group]").forEach(d=>{d.addEventListener("click",()=>{const v=P.find(M=>M.id===d.dataset.editGroup);v&&(ht(),Gt={mode:"edit",groupId:v.id,track:v.track,draftName:v.name,draftType:v.groupType,draftMemberIds:[...v.deviceIds]},J())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",d=>{Gt&&(Gt.draftName=d.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",d=>{Gt&&(Gt.draftType=d.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(d=>{d.addEventListener("change",()=>{if(!Gt)return;const v=new Set(Gt.draftMemberIds);d.checked?v.add(d.value):v.delete(d.value),Gt.draftMemberIds=Array.from(v),Ot="",J()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",d=>{if(!Gt)return;const v=d.currentTarget.value??"mesh_auto",M=Ni[v],z=M.includes(Gt.draftType)?Gt.draftType:M[0],qe=new Set((v==="mesh_auto"?L.filter(hn):L).map(ze=>ze.id));Gt={...Gt,track:v,draftType:z,draftMemberIds:Gt.draftMemberIds.filter(ze=>qe.has(ze))},J()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{ht(),ha=!1,fa=null,jo={mode:"create"};const d=E;Zn={projectId:d.level==="all-projects"?"":d.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:d.level==="building"||d.level==="floor"?d.buildingId:"",floorId:d.level==="floor"?d.floorId:""},J()}),e.querySelectorAll("[data-edit-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.editConn;v&&(ht(),fa=null,jo={mode:"edit",connectionId:v},J())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.openFreezeFloor??"";ht(),Eo=v||Xe,In=!0,J()})});const ct=e.querySelector("form.dep-object-form");ct&&Cc(ct),e.querySelector("[data-delete-proj]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.deleteProj,M=V.projects.find(z=>z.id===v);!v||!M||us("project",v)||(ta={title:`删除项目「${M.name}」`,body:xt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:v}},J())}),e.querySelector("[data-delete-building]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.deleteBuilding,M=V.buildings.find(z=>z.id===v);!v||!M||us("building",v)||(ta={title:`删除楼宇「${M.name}」`,body:xt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:v}},J())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(d=>{d.addEventListener("click",async v=>{v.stopPropagation();const M=d.dataset.fillMissingFloors;if(M)try{const z=await Ic(M);Jt(z>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Kt()}catch(z){Ct(z),J()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,M=v.dataset.createFloor,z=new FormData(v),qe=String(z.get("fName")??"").trim().toUpperCase(),ze=String(z.get("fArea")??"").trim();if(ei={name:qe,area:ze},!qe)return;const Je=no(qe)??qe;if(Ca(M).some(pa=>(no(pa.name)??pa.name.toUpperCase())===Je)){Ot=`楼层「${qe}」已存在，请使用其他名称。`,J(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Lt=ys(qe),Ut=Lt>=999?"roof":Lt<0?"below":"above",_t=Lt>=999?99:Lt||1;try{const pa=await t.upsertFloor?.({buildingId:M,kind:Ut,level:_t,name:qe,areaSqm:ze?Number(ze):null});ht(),pa&&(Xe=pa.id),jt=`已新增楼层「${qe}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Kt()}catch(pa){Ot=ra(pa),J()}});const Ee=e.querySelector("[data-save-floor]");if(Ee&&r.spatial&&i.scope.canEditDeployment){const d=Ee.dataset.saveFloor,v=Ee.elements.namedItem("fName"),M=Ee.elements.namedItem("fArea"),z=l.get(d);z&&(v.value=z.name,M.value=z.area),Ee.addEventListener("input",()=>{l.set(d,{name:v.value,area:M.value})})}Ee?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,M=v.dataset.saveFloor,z=V.floors.find(na=>na.id===M);if(!z||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(M))return;const qe=l.get(M),ze=new FormData(v),Je=String(ze.get("fName")??"").trim()||z.name,St=String(ze.get("fArea")??"").trim(),Lt=no(Je)??Je.toUpperCase();if(Ca(z.buildingId).some(na=>na.id!==z.id&&(no(na.name)??na.name.toUpperCase())===Lt)){ia=`楼层「${Je}」已存在，请避免重复命名。`,J();return}const _t=ys(Je),pa=_t>=999?"roof":_t<0?"below":"above",Qn=_t>=999?99:_t||z.level;try{await t.upsertFloor({id:z.id,buildingId:z.buildingId,kind:pa,level:Qn,name:Je,areaSqm:St?Number(St):null}),l.get(M)===qe&&l.delete(M),jt=`已保存楼层「${Je}」属性。`,await Kt()}catch(na){Ct(na),J()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.deleteFloor,M=V.floors.find(qe=>qe.id===v);if(!v||!M)return;const z=Es(v,V,i.scope,!!t.deleteFloor,te.get(v),Se[v]);if(z){Ct(z),J();return}ht(),ta={title:`删除楼层「${M.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:v}},J()});async function at(d,v){const M=V.floors.find(z=>z.id===d);if(M)try{const z=await Cs(v,1800,.84);await t.upsertFloor?.({id:M.id,buildingId:M.buildingId,kind:M.kind,level:M.level,name:M.name,areaSqm:M.areaSqm,expectedPlanVersion:M.plan?.planVersion??0,planImageUrl:z}),ga?.floorId===M.id&&(ga=null),Jt(`已更新「${M.name}」平面底图（${v.name}）。`),await Kt()}catch(z){Ct(z),J()}}e.querySelectorAll("[data-upload-floor]").forEach(d=>{d.addEventListener("change",()=>{const v=d.dataset.uploadFloor,M=d.files?.[0];v&&M&&at(v,M)})});const We=e.querySelector("[data-single-floor-drop]");We&&i.scope.canEditDeployment&&r.spatial&&(We.addEventListener("dragover",d=>{d.preventDefault(),We.classList.add("is-drop-active")}),We.addEventListener("dragleave",()=>{We.classList.remove("is-drop-active")}),We.addEventListener("drop",d=>{d.preventDefault(),We.classList.remove("is-drop-active");const v=We.dataset.singleFloorDrop,M=Array.from(d.dataTransfer?.files??[]).find(z=>z.type.startsWith("image/"));v&&M&&at(v,M)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.clearFloorPlan,M=V.floors.find(z=>z.id===v);!v||!M||(ht(),ta={title:`清空「${M.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:v}},J())}),e.querySelectorAll("[data-open-lightbox]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const M=d.dataset.lbTitle??"平面底图预览",z=d.dataset.lbSrc??"";z&&(Ga={title:M,imageUrl:z},J())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ga=null,J()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",d=>{d.target===d.currentTarget&&(Ga=null,J())});function Et(d,v){if(!d||v.length===0)return;const M=Ca(d),z=new Map;M.forEach(qe=>{const ze=no(qe.name)??qe.name.toUpperCase();z.set(ze,z.has(ze)?null:qe)}),!kn&&(ka.push(...v.map(qe=>{const ze=no(qe.name),Je=ze?z.get(ze):void 0;return{id:crypto.randomUUID(),file:qe,matchedFloorId:Je?.id??null,error:qe.type&&!qe.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Ot="",xn=!0,J())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",d=>{const v=d.currentTarget;Et(v.dataset.batchUploadFloors??"",Array.from(v.files??[]))});const Pt=e.querySelector("[data-batch-dropzone]");Pt&&i.scope.canEditDeployment&&r.spatial&&(Pt.addEventListener("dragover",d=>{d.preventDefault(),So||(So=!0,Pt.style.borderColor="var(--pacom-accent-solid)",Pt.style.background="var(--pacom-accent-soft)")}),Pt.addEventListener("dragleave",()=>{So=!1,Pt.style.borderColor="",Pt.style.background=""}),Pt.addEventListener("drop",d=>{d.preventDefault(),So=!1;const v=Array.from(d.dataTransfer?.files??[]);Et(Pt.dataset.batchDropzone??"",v)})),e.querySelectorAll("[data-batch-override-floor]").forEach(d=>{d.addEventListener("change",()=>{const v=ka.find(M=>M.id===d.dataset.batchOverrideFloor);v&&(v.matchedFloorId=d.value||null,J())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{ka=[],J()}),e.querySelectorAll("[data-remove-batch-file]").forEach(d=>{d.onclick=()=>{kn||(ka=ka.filter(v=>v.id!==d.dataset.removeBatchFile),J())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(kn||!i.scope.canEditDeployment||!t.upsertFloor)return;const d=Ca(lt);if(!Cr(ka,d).ready){Ot="请逐张选择不同的目标楼层，或移除不需要的文件。",J();return}const v=[...ka];kn=!0,Ot="",J();for(const M of v){const z=d.find(qe=>qe.id===M.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(z.id))throw new Error("当前账号无法更换该楼层图纸");const qe=await Cs(M.file,1800,.84);await t.upsertFloor({id:z.id,buildingId:z.buildingId,kind:z.kind,level:z.level,name:z.name,areaSqm:z.areaSqm,expectedPlanVersion:z.plan?.planVersion??0,planImageUrl:qe}),ka=ka.filter(ze=>ze.id!==M.id),xo.push(`${M.file.name} → ${z.name}`),ga?.floorId===z.id&&(ga=null)}catch(qe){M.error=ra(qe)}}kn=!1,ka.length?Ot="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(jt=`已导入 ${xo.length} 张底图：${xo.join("、")}。`,ht()),await Kt(),xn||rl()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(d=>{d.addEventListener("click",async()=>{const v=Nr.find(z=>z.key===d.dataset.applyZoneTpl),M=V.floors.find(z=>z.id===d.dataset.tplFloor);if(!(!v||!M))try{for(const z of v.items)await t.upsertZone?.({floorId:M.id,name:`${M.name} ${z.suffix}`,category:z.category});jt=`已按「${v.label}」模板为 ${M.name} 创建 ${v.items.length} 个功能区。`,await Kt()}catch(z){Ct(z),J()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async d=>{const v=d.currentTarget,M=v.dataset.attachDoc,z=v.files?.[0],qe=V.floors.find(Je=>Je.id===M);if(!M||!z||!qe||!t.attachFloorDoc)return;const ze=z.size>=1024*1024?`${(z.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(z.size/1024))} KB`;try{if(!z.size||z.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");mc(z.name,z.type);const Je=await tl(z);if(At||Xe!==M)return;await t.attachFloorDoc({floorId:M,name:z.name,category:Vd(z.name),boundScope:`${qe.name} ｜ 工程资料`,planVersion:qe.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:ze,fileUrl:Je,mimeType:z.type||void 0}),jt=`已为 ${qe.name} 关联文档「${z.name}」。`,await Ft(),J()}catch(Je){Ct(Je),J()}}),e.querySelectorAll("[data-doc-category]").forEach(d=>{d.addEventListener("change",async()=>{const v=d.dataset.docCategory;if(!(!v||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(v,d.value),jt=`已更新资料分类为「${d.value}」。`,await Ft(),J()}catch(M){Ct(M),J()}})}),e.querySelectorAll("[data-del-doc]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delDoc,M=ne.find(z=>z.id===v);!v||!M||(ht(),ta={title:`移除工程资料「${M.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:v}},J())})}),e.querySelectorAll("[data-preview-doc]").forEach(d=>{d.addEventListener("click",async()=>{const v=ne.find(z=>z.id===d.dataset.previewDoc);if(!v)return;const M=Ce;try{const z=await fc(t,v);if(At||M!==Ce||Xe!==v.floorId||!ne.some(qe=>qe.id===v.id))return;z.type.startsWith("image/")&&!v.name.toLowerCase().endsWith(".dwg")?Ga={title:v.name,imageUrl:z.url}:(gc(v.name,z.blob),jt="已下载工程附件「"+v.name+"」。")}catch(z){if(At||M!==Ce)return;Ct(z)}J()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget.dataset.addZone,M=new FormData(d.currentTarget),z=String(M.get("zoneName")??"").trim(),qe=String(M.get("zoneCat")??"office");if(z)try{await t.upsertZone?.({floorId:v,name:z,category:qe}),jt=`已添加功能区「${z}」。`,await Kt()}catch(ze){Ct(ze),J()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(d=>{d.addEventListener("click",()=>{const v=V.floors.find(z=>z.id===Xe),M=V.zones.find(z=>z.id===d.dataset.zoneListDraw&&z.floorId===Xe);!v||!M||!ui(v).canWrite(M.id)||(p.open(v,M),J(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(d=>{d.addEventListener("click",()=>{ve=d.dataset.editZone??null,J()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{ve=null,J()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,M=new FormData(v),z=String(M.get("zName")??"").trim(),qe=String(M.get("zCat")??"office");if(z)try{await t.upsertZone?.({id:v.dataset.saveEditZone,floorId:v.dataset.zoneFloor,name:z,category:qe,expectedRevision:V.zones.find(ze=>ze.id===v.dataset.saveEditZone)?.revision??0}),ve=null,jt=`已更新功能区「${z}」。`,await Kt()}catch(ze){Ct(ze),J()}}),e.querySelectorAll("[data-del-zone]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delZone,M=V.zones.find(z=>z.id===v);M&&gl(M)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.openCopyZones??null;ht(),Io=v,Za=new Set,J()})}),e.querySelectorAll("[data-copy-preset]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.copyPreset,M=Ca(lt).filter(z=>z.id!==Io);v==="empty"?Za=new Set(M.filter(z=>z.kind==="above"&&V.zones.filter(qe=>qe.floorId===z.id).length===0).map(z=>z.id)):v==="above"?Za=new Set(M.filter(z=>z.kind==="above").map(z=>z.id)):Za.clear(),J()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(d=>{d.addEventListener("change",()=>{const v=d.dataset.copyTargetFloor;v&&(d.checked?Za.add(v):Za.delete(v),J())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async d=>{const v=d.currentTarget.dataset.confirmCopyZones,M=Array.from(Za);if(!(!v||M.length===0))try{const z=await t.copyZonesToFloors?.(v,M)??0;ht(),Za.clear(),jt=`已将当前层功能区复用至 ${M.length} 个目标楼层（共新增 ${z} 个功能区）。`,await Kt()}catch(z){Ct(z),J()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.scrubberFloor;v&&(qa(v),await Ft(),J(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{Y=!0,J(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Nt=e.querySelector("[data-dep-canvas-search]");Nt?.addEventListener("focus",()=>{Y||(Y=!0,J(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Qa(Nt,d=>{le=d.currentTarget.value,Y=!0,J();const v=e.querySelector("[data-dep-canvas-search]");v&&(v.focus(),v.setSelectionRange(le.length,le.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{Y=!Y,J()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{Y=!1,J();const d=e.querySelector("[data-compact-search]");(d?.getClientRects().length?d:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(d=>{d.addEventListener("click",()=>{_=d.dataset.devFilter??"all",J()})}),e.querySelectorAll("[data-brush]").forEach(d=>{d.addEventListener("click",()=>{$e=d.dataset.brush??"device",J()})}),e.querySelectorAll("[data-dep-zoom]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.depZoom;v==="in"?we=Math.min(2.6,Number((we+.2).toFixed(2))):v==="out"?we=Math.max(.6,Number((we-.2).toFixed(2))):(we=1,rt=0,tt=0),cs()})});const Vt=e.querySelector('[data-role="dep-stage"]');if(Vt&&!nt){let d=!1,v=0,M=0,z=0,qe=0;Vt.addEventListener("pointerdown",Je=>{Je.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(d=!0,v=Je.clientX,M=Je.clientY,z=rt,qe=tt,Vt.classList.add("is-panning"),Vt.setPointerCapture?.(Je.pointerId))}),Vt.addEventListener("pointermove",Je=>{d&&(rt=z+(Je.clientX-v),tt=qe+(Je.clientY-M),cs())});const ze=()=>{d&&(d=!1,Vt.classList.remove("is-panning"))};Vt.addEventListener("pointerup",ze),Vt.addEventListener("pointercancel",ze),Vt.addEventListener("wheel",Je=>{Je.preventDefault();const St=Je.deltaY<0?.12:-.12;we=Math.max(.6,Math.min(2.6,Number((we+St).toFixed(2)))),cs()},{passive:!1}),Vt.addEventListener("dblclick",Je=>{Je.target?.closest("button")||(we=1,rt=0,tt=0,cs())})}e.querySelectorAll("[data-drag-pin]").forEach(d=>{d.addEventListener("pointerdown",v=>{if(v.button!==0||nt||$e!=="device"||!i.scope.canEditDeployment)return;const M=e.querySelector('[data-role="deploy-plan"]');if(!M)return;const z=d.dataset.dragPin,qe=d.style.left,ze=d.style.top,Je=v.clientX,St=v.clientY;let Lt=!1,Ut=.5,_t=.5;const pa=Ia=>{const An=Math.hypot(Ia.clientX-Je,Ia.clientY-St);if(!Lt&&An<5)return;Lt=!0,d.classList.add("is-dragging");const eo=M.getBoundingClientRect();Ut=Math.max(.02,Math.min(.98,(Ia.clientX-eo.left)/eo.width)),_t=Math.max(.02,Math.min(.98,(Ia.clientY-eo.top)/eo.height)),d.style.left=`${(Ut*100).toFixed(2)}%`,d.style.top=`${(_t*100).toFixed(2)}%`},Qn=()=>{es=void 0,window.removeEventListener("pointermove",pa),window.removeEventListener("pointerup",jl),window.removeEventListener("pointercancel",na),d.classList.remove("is-dragging")},na=()=>{Qn(),d.style.left=qe,d.style.top=ze};es=na;const jl=async()=>{if(Qn(),At||!Lt)return;Ue=!0,window.setTimeout(()=>{Ue=!1},120);const Ia=L.find(An=>An.id===z);if(Ia){if(Ia.planPoint&&Math.abs(Ia.planPoint.x-Ut)<.001&&Math.abs(Ia.planPoint.y-_t)<.001){d.style.left=qe,d.style.top=ze;return}try{const An=V.floors.find(eo=>eo.id===Xe)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:Ia.id,floorId:Xe,planVersion:An,x:Ut,y:_t,expectedVersion:Ia.version}),Jt(`已拖拽微调「${Ia.name}」坐标（硬件绑定与物理复核保持不变）。`),await Ft(),J()}catch(An){d.style.left=qe,d.style.top=ze,Ct(An),J()}}};window.addEventListener("pointermove",pa),window.addEventListener("pointerup",jl),window.addEventListener("pointercancel",na)})}),Qa(e.querySelector("[data-list-search]"),d=>{Sa=d.currentTarget.value,J();const v=e.querySelector("[data-list-search]");v&&(v.focus(),v.setSelectionRange(Sa.length,Sa.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",d=>{Hn=d.currentTarget.value??"all",J()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",d=>{Xs=d.currentTarget.value??"all",J()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Sa="",Hn="all",Xs="all",J()}),e.querySelectorAll("[data-refresh-dep]").forEach(d=>{d.addEventListener("click",async()=>{await Kt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.createDeploymentDevice)return;const v=new FormData(d.currentTarget),M=String(v.get("devName")??"").trim(),z=String(v.get("devPreset")??"sensor"),qe=String(v.get("devZone")??"")||null,ze=zi.find(Je=>Je.key===z)??zi[0];if(!(!M||!Xe))try{const Je=await t.createDeploymentDevice({projectId:st,buildingId:lt,floorId:Xe,logicalZoneId:qe,name:M,category:ze.category,defaultProxy:ze.defaultProxy,defaultRelay:ze.defaultRelay});ht(),ke=Je.id,de=!0,he="binding",ft=!1;const St=!!V.floors.find(Lt=>Lt.id===Xe)?.plan;nt=T==="device_marking"&&St,!St&&T==="device_marking"&&(Y=!0),Jt(nt?`已新增「${M}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${M}」（待入网 ｜ 未标记，${ze.hint}）。`),await Ft(),va(L.find(Lt=>Lt.id===Je.id)),J()}catch(Je){Ot=ra(Je),J()}}),e.querySelectorAll("[data-pick-dev]").forEach(d=>{d.addEventListener("click",v=>{if(v.stopPropagation(),Ue)return;ke=d.dataset.pickDev??null,de=!0,he="binding",ft=!1;const M=L.find(z=>z.id===ke);va(M),J()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(d=>{d.addEventListener("click",v=>{if(v.target?.closest("button"))return;ke=d.dataset.openDevDrawer??null,de=!0,he="binding",ft=!1;const M=L.find(z=>z.id===ke);va(M),J()})}),e.querySelectorAll("[data-open-dev-params]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation(),fi="more",ke=d.dataset.openDevParams??null,de=!0,he="params",ft=!1;const M=L.find(z=>z.id===ke);va(M),J()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(d=>{d.addEventListener("click",async v=>{v.stopPropagation();const M=L.find(z=>z.id===d.dataset.quickVerifyDev);if(!(!M||!M.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:M.id,gatewayId:M.hardwareBinding.gatewayId,protocol:M.hardwareBinding.protocol,networkAddress:M.hardwareBinding.networkAddress,portOrChannel:M.hardwareBinding.portOrChannel,modbusUnitId:M.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:M.version}),jt=`已完成「${M.name}」现场物理安装一键复核。`,await Ft(),ke===M.id&&va(L.find(z=>z.id===M.id)),J()}catch(z){Ct(z),J()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(d=>{d.addEventListener("click",()=>{ft=!ft,J()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.updateDeploymentDevice)return;const v=d.currentTarget,M=v.dataset.saveDevMeta,z=new FormData(v),qe=String(z.get("editDevName")??"").trim(),ze=String(z.get("editDevZone")??"")||null;if(qe)try{await t.updateDeploymentDevice(M,{name:qe,logicalZoneId:ze}),ft=!1,jt=`已更新设备基础信息「${qe}」。`,await Ft(),J()}catch(Je){Ct(Je),J()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.delDev,M=L.find(z=>z.id===v);!v||!M||(ht(),ta={title:`删除设备「${M.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:v}},J())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.openPlanSwapReview??Xe;ht(),as=v,J()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async d=>{const v=d.currentTarget.dataset.clearPlanAlert;if(!(!v||!t.clearPlanChangeAlert))try{const M=R[v];if(!M||v!==Xe)return;await t.clearPlanChangeAlert(v,{expectedPlanVersion:M.currentVersion,devices:L.filter(z=>z.floorId===v&&z.planPoint).map(z=>({deviceId:z.id,version:z.version})),lightMarkers:D.filter(z=>z.floorId===v).map(({id:z,x:qe,y:ze})=>({id:z,x:qe,y:ze}))}),await Ft(),delete R[v],ht(),Jt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),J()}catch(M){Ct(M),J()}}),e.querySelectorAll("[data-drawer-tab]").forEach(d=>{d.addEventListener("click",()=>{he=d.dataset.drawerTab??"binding",J()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",yl),e.querySelectorAll("[data-toggle-place]").forEach(d=>{d.addEventListener("click",()=>{T!=="device_marking"?(T="device_marking",nt=!0):nt=!nt,J()})}),e.querySelectorAll("[data-binding-field]").forEach(d=>{const v=()=>{const M=L.find(qe=>qe.id===ke);if(!M||((!He||He.deviceId!==M.id)&&va(M),!He))return;const z=d.dataset.bindingField;if(z==="protocol"?He.protocol=d.value:z==="gatewayId"?He.gatewayId=d.value:z==="networkAddress"?He.networkAddress=d.value:z==="portOrChannel"?He.portOrChannel=d.value:z==="modbusUnitId"&&(He.modbusUnitId=d.value),z==="protocol"){const qe=e.querySelector("[data-modbus-unit]");qe&&(qe.hidden=!d.value.startsWith("modbus_"))}dt.set(M.id,{draft:{...He},version:dt.get(M.id)?.version??M.version})};d.addEventListener("input",v),d.addEventListener("change",v)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const d=L.find(v=>v.id===ke);d&&((!He||He.deviceId!==d.id)&&va(d),He&&(He.physicalInstalled=!He.physicalInstalled,dt.set(d.id,{draft:{...He},version:dt.get(d.id)?.version??d.version})),J())}),e.querySelectorAll("[data-ping-dev]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const M=L.find(z=>z.id===d.dataset.pingDev);M&&Yn("identify",M.id,[M.id],M.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async d=>{if(!t.addLightMarker)return;const v=d.currentTarget.dataset.addLightMarker,M=D.filter(z=>z.deviceId===v).length+1;try{await t.addLightMarker({deviceId:v,floorId:Xe,channel:`回路 ${M}`,label:`照明点位 ${M}`,x:Math.min(.86,.35+M*.1),y:.42}),$e="light_marker",Jt(`已新增「回路 ${M}」可视化灯点。`),await Ft(),J()}catch(z){Ct(z),J()}}),e.querySelectorAll("[data-del-light-marker]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const v=d.dataset.delLightMarker;if(v)try{await t.deleteLightMarker(v),await Ft(),J()}catch(M){Ct(M),J()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const v=d.dataset.meshDev,M=d.dataset.toggleMeshRole,z=ee[v]??{proxy:!1,relay:!1,meshUuid:Hr(Xe)};try{await t.updateMeshRole(v,Xe,{[M]:!z[M]}),ga?.floorId===Xe&&(ga=null),Jt(`已更新节点 ${M.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Ft(),J()}catch(qe){Ct(qe),J()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async d=>{if(Ue)return;const v=L.find(ze=>ze.id===ke),M=d.currentTarget.getBoundingClientRect(),z=Math.max(.02,Math.min(.98,(d.clientX-M.left)/M.width)),qe=Math.max(.02,Math.min(.98,(d.clientY-M.top)/M.height));if(nt&&v){try{const ze=V.floors.find(Je=>Je.id===Xe)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:v.id,floorId:Xe,planVersion:ze,x:z,y:qe,expectedVersion:v.version}),nt=!1,Jt(`已更新「${v.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Ft(),J()}catch(ze){Ct(ze),J()}return}if($e==="light_marker"&&v?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const ze=D.filter(Je=>Je.deviceId===v.id).length+1;try{await t.addLightMarker({deviceId:v.id,floorId:Xe,channel:`回路 ${ze}`,label:`灯点 ${ze}`,x:Number(z.toFixed(4)),y:Number(qe.toFixed(4))}),Jt(`已为「${v.name}」布置「回路 ${ze}」可视化灯点。`),await Ft(),J()}catch(Je){Ct(Je),J()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const d=ke;d&&(dt.delete(d),await Ft(),va(L.find(v=>v.id===d)),J(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async d=>{d.preventDefault();const v=L.find(Je=>Je.id===ke);if(!v)return;const M=new FormData(d.currentTarget),z=String(M.get("gatewayId")??"").trim(),qe=String(M.get("networkAddress")??"").trim(),ze=String(M.get("portOrChannel")??"").trim();if(v.category!=="gateway"&&!z){ia="请先为本层登记并选择所属上游网关，再保存硬件绑定。",J();return}if(!qe){ia="请填写设备网络地址或通信主题后再保存硬件绑定。",J();return}try{await t.updateDeviceHardwareBinding({deviceId:v.id,gatewayId:v.category==="gateway"?v.id:z,protocol:String(M.get("protocol")),networkAddress:qe,portOrChannel:ze,modbusUnitId:String(M.get("protocol")).startsWith("modbus_")&&M.get("modbusUnitId")?Number(M.get("modbusUnitId")):void 0,physicalInstalled:He?.deviceId===v.id?He.physicalInstalled:v.physicalInstalled,expectedVersion:dt.get(v.id)?.version??v.version}),dt.delete(v.id),ia="",ga?.floorId===Xe&&(ga=null),Jt(`已保存「${v.name}」硬件绑定与物理复核状态。`),await Ft(),ke===v.id&&va(L.find(Je=>Je.id===v.id)),J()}catch(Je){Ct(Je),J()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Ft(),J()});const ba=e.querySelector("[data-save-dev-params]");if(ba){const d=ba.dataset.saveDevParams,v=L.find(qe=>qe.id===d),M=ye.get(d),z=ba.querySelector("[type=submit]");if(v&&M?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const qe=t.saveDeviceParams.bind(t);ba.addEventListener("input",()=>{z.disabled=A.has(d)||!nr(ba,v,M.values)}),ba.addEventListener("submit",async ze=>{ze.preventDefault();const Je=nr(ba,v,M.values);if(!(!Je||A.has(d)||!i.scope.canEditDeployment||Xe!==v.floorId||ye.get(d)!==M)){z.disabled=!0,A.add(d);try{if(await qe(d,v.floorId,Je,M.signature),At||Xe!==v.floorId)return;ga?.floorId===v.floorId&&(ga=null),Jt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Ft()}catch(St){!At&&Xe===v.floorId&&(ye.set(d,{state:"error",message:"参数未确认保存，请重新读取。"+ra(St)}),Ct(St))}finally{A.delete(d),!At&&Xe===v.floorId&&J()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const d=L.find(v=>v.id===ke);d&&pl(d)}),e.querySelectorAll("[data-ftt-dev]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const M=L.find(z=>z.id===d.dataset.fttDev);M&&pl(M)})}),e.querySelectorAll("[data-batch-ftt]").forEach(d=>{d.addEventListener("click",()=>void ul(Xe))}),e.querySelectorAll("[data-floor-ftt]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.floorFtt;v&&ul(v)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ga=null,J()}),e.querySelectorAll("[data-export-inv]").forEach(d=>{d.addEventListener("click",()=>kc())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Gt)return;const d=L.filter(M=>hn(M)&&(M.category==="lighting"||M.category==="sensor")).map(M=>M.id),v=new Set([...Gt.draftMemberIds,...d]);Gt.draftMemberIds=Array.from(v),Ot="",J()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertDeviceGroup)return;const v=d.currentTarget,M=v.dataset.saveGroup||void 0,z=new FormData(v),qe=String(z.get("gName")??"").trim(),ze=z.get("gTrack")??"mesh_auto",Je=String(z.get("gType")??"灯光联动组"),St=Array.from(new Set(z.getAll("gMemberIds").map(Ut=>String(Ut)).filter(Boolean)));if(!qe)return;const Lt=St.map(Ut=>L.find(_t=>_t.id===Ut)).filter(Ut=>!!(Ut&&Ut.category!=="gateway"));if(ze==="mesh_auto"&&Je.includes("灯")&&!Lt.some(Ut=>Ut.category==="lighting")){Ot="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",J();return}if(Lt.length===0){Ot="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",J();return}try{await t.upsertDeviceGroup({id:M,track:ze,groupType:Je,name:qe,floorId:Xe,includesAdapter:ze==="mesh_auto",deviceIds:St}),ht(),Jt(`${M?"已更新":"已新建"}${ze==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${qe}」（${St.length} 台成员）。`),await Ft(),J()}catch(Ut){Ot=ra(Ut),J()}}),e.querySelectorAll("[data-del-group]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delGroup,M=P.find(z=>z.id===v);!v||!M||(ht(),ta={title:`删除设备分组「${M.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:v}},J())})}),e.querySelectorAll("[data-test-group]").forEach(d=>{d.addEventListener("click",()=>{const v=P.find(z=>z.id===d.dataset.testGroup);if(!v)return;const M=L.filter(z=>v.deviceIds.includes(z.id)&&z.category!=="gateway");M.length&&Yn("group_test",v.id,M.map(z=>z.id),Xe)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>xc()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Js=[],J()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Xe){Ct("当前未选中可同步的楼层或后端同步接口未就绪。"),J();return}const d=Xe;if(!i.scope.canEditDeployment||!pn(V,i.scope,d)||O.has(d))return;const v=oe[d]??ge;O.add(d),J();try{const M=await t.syncEdgeGateway(d);if(At)return;oe[d]=M;const z=v.dirty||M.version!==v.version;z&&(delete H[d],ga?.floorId===d&&(ga=null)),Xe===d&&(ge=M,T==="device_network"&&Jt(z?`已同步边缘基线 v${M.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${M.version}。`))}catch(M){!At&&Xe===d&&Ct(M,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{O.delete(d),!At&&Xe===d&&J()}}),e.querySelectorAll("[data-topo-mode]").forEach(d=>{d.addEventListener("click",()=>{il=d.dataset.topoMode??"mesh",J()})}),e.querySelectorAll("[data-inventory-view]").forEach(d=>{d.onclick=()=>{kt=d.dataset.inventoryView==="topology"?"topology":"list",J(),e.querySelector(`[data-inventory-view="${kt}"]`)?.focus()}});const Ta=e.querySelector("[data-group-search]");Qa(Ta,d=>{qt=d.currentTarget.value,J(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(d=>{d.onclick=()=>{Wt=d.dataset.selectGroup??null,J(),e.querySelector(`[data-select-group="${CSS.escape(Wt??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(d=>{d.onclick=()=>{fi="binding",ke=d.dataset.viewBinding??null,de=!0,he="binding",va(L.find(v=>v.id===ke)),J()}});async function vs(d,v){const M=[...te.values()].flat().find(ze=>ze.id===d);if(!M||!i.scope.allowedFloorIds.includes(M.floorId))return;const z=E,qe=T;T=v,qa(M.floorId),await Ft(),!(Xe!==M.floorId||!L.some(ze=>ze.id===d))&&(ke=d,de=!0,he="binding",Zt={nav:qe,label:ao[qe].title,scope:z,deviceId:d},va(M),J(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(d=>{d.onclick=()=>{vs(d.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(d=>{d.addEventListener("click",()=>{if(E.level!=="floor"){vs(d.dataset.topoJump,"device_marking");return}ke=d.dataset.topoJump??null,de=!0,he="binding",ft=!1,Zt={nav:T,label:ao[T].title},T="device_marking";const v=L.find(M=>M.id===ke);va(v),J()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async d=>{d.currentTarget.disabled=!0,await En(),J(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",d=>{xa=d.currentTarget.dataset.inspectConnection??null,$n="attention",on="",J(),xa&&e.querySelector(`[data-select-topo-conn="${CSS.escape(xa)}"],[data-expand-conn="${CSS.escape(xa)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",d=>{d.stopPropagation(),ha=!ha,fa=null,J()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const M=d.dataset.toggleConnRowMenu??null;fa=fa===M?null:M,ha=!1,J()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(d=>{d.addEventListener("click",()=>{xa=d.dataset.selectTopoConn??null,J()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.connJumpDev??null,M=d.dataset.connJumpFloor??"",z=E;M&&qa(M),ke=v,de=!0,he="binding",Zt={nav:"connections",label:"系统接入",scope:z},T="device_list",await Ft(),va(L.find(qe=>qe.id===v)),J()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ha=!1,ht(),ta={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:st}},J()}),e.querySelectorAll("[data-conn-view]").forEach(d=>{d.addEventListener("click",()=>{Yo=d.dataset.connView??"list",J()})}),Qa(e.querySelector("[data-conn-search]"),d=>{on=d.currentTarget.value,J();const v=e.querySelector("[data-conn-search]");v&&(v.focus(),v.setSelectionRange(on.length,on.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",d=>{$n=d.currentTarget.value??"all",J()}),e.querySelector("[data-conn-project]")?.addEventListener("change",d=>{const v=d.currentTarget.value,M=e.querySelector("[data-save-conn]"),z=new FormData(M);Zn={projectId:v,buildingId:"",floorId:"",name:String(z.get("cName")??""),protocol:String(z.get("cProto")??"bacnet_ip"),endpoint:String(z.get("cEndpoint")??"")},J(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",d=>{const v=d.currentTarget.value,M=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!M)return;if(!v){M.disabled=!0,M.innerHTML='<option value="">全项目不限楼层</option>';return}M.disabled=!1;const z=Ca(v);M.innerHTML=`<option value="">整栋 / 不限楼层</option>${z.map(qe=>`<option value="${o(qe.id)}">${o(qe.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertConnection)return;const v=d.currentTarget,M=v.dataset.saveConn||void 0,z=new FormData(v),qe=String(z.get("cName")??"").trim(),ze=String(z.get("cProto")??"bacnet_ip"),Je=String(z.get("cEndpoint")??"").trim(),St=String(z.get("cBuilding")??"").trim(),Lt=String(z.get("cFloor")??"").trim(),Ut=Fe.find(_t=>_t.id===M)?.projectId??String(z.get("cProject")??Zn?.projectId??"");if(Zn={projectId:Ut,name:qe,buildingId:St,floorId:Lt,protocol:ze,endpoint:Je},!qe||!Je||!V.projects.some(_t=>_t.id===Ut)||St&&!V.buildings.some(_t=>_t.id===St&&_t.projectId===Ut)||Lt&&!V.floors.some(_t=>_t.id===Lt&&_t.buildingId===St)){Ot="请选择有效的项目和服务范围。",J();return}try{const _t=await t.upsertConnection({id:M,projectId:Ut,buildingId:St,floorId:Lt,name:qe,protocol:ze,endpoint:Je});ht(),ia="";const pa=lo([_t],E,i.scope).length>0;if(jt=`已保存通道「${qe}」。${Ls[_t.status]?.label??""}`,pa)on="",$n="all",xa=_t.id;else{const Qn=[V.projects.find(na=>na.id===_t.projectId)?.name,V.buildings.find(na=>na.id===_t.buildingId)?.name,V.floors.find(na=>na.id===_t.floorId)?.name].filter(Boolean).join(" / ");jt+=` · 归属 ${Qn}，超出当前查看范围。`}await En(),J(),pa&&e.querySelector(`[data-expand-conn="${CSS.escape(_t.id)}"],[data-select-topo-conn="${CSS.escape(_t.id)}"]`)?.focus()}catch(_t){Ot=ra(_t),J(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delConn,M=Fe.find(z=>z.id===v);!v||!M||(ht(),fa=null,ta={title:`删除接入通道「${M.name}」`,body:`删除后将停止对端点 ${M.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:v}},J())})}),e.querySelectorAll("[data-expand-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.expandConn??null;xa=xa===v?null:v,J()})}),e.querySelectorAll("[data-ping-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=Fe.find(M=>M.id===d.dataset.pingConn);v&&Yn("connection_probe",v.id,[],v.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.endpointVal??"",M=d.dataset.copyEndpoint??null;fa=null;try{await navigator.clipboard.writeText(v),Qs=M,jt=`已复制接入端点：${v}`,J(),window.setTimeout(()=>{Qs=null,J()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(d=>{d.addEventListener("click",()=>{ll=d.dataset.accFilter??"all",J()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.toggleDeferFloor,M=d.dataset.deferNext==="1";if(!(!v||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!pn(V,i.scope,v)||me.has(v))){me.add(v);try{const z=await t.toggleFloorDeferred(v,M);if(At)return;if(z.includes(v)!==M)throw new Error("本期范围未确认，请重新读取。");if(M?Z.add(v):Z.delete(v),delete k[v],await Ka(),At)return;const qe=V.floors.find(ze=>ze.id===v)?.name??v;jt=M?`已将「${qe}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${qe}」恢复纳入本期交付范围。`,J()}catch(z){Ct(z),J()}finally{me.delete(v)}}})});async function bi(d){const v={batch:d,meta:null};Bt=v,J();try{if(!pn(V,i.scope,d.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const M=await t.getDeliverySnapshotMeta(d.id);if(M&&(M.batchId!==d.id||M.floorId!==d.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");v.meta=M??{batchId:d.id,floorId:d.floorId,floorName:V.floors.find(z=>z.id===d.floorId)?.name??d.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(M){v.error="交付证据读取失败。"+ra(M)}!At&&Bt===v&&J()}e.querySelectorAll("[data-open-snapshot]").forEach(d=>{d.onclick=()=>{const v=Qe.find(M=>M.id===d.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(M.floorId));v&&(ht(),bi(v))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Bt&&bi(Bt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const v=d.currentTarget,M=v.dataset.signOffDelivery,z=new FormData(v),qe=String(z.get("signRecipient")??"").trim(),ze=String(z.get("signNote")??"").trim();if(!qe){Ot="请填写接收方签收人姓名与部门后再确认签收。",J();return}if(Gn.has(M))return;const Je=Bt;Gn.add(M);try{const St=Bt?.meta;if(!St||St.batchId!==M||!St.configSignature||!Bt||!gn(la(),Bt.batch,St).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Lt=await t.signOffDeliveryBatch(M,qe,ze,St.configSignature);if(Lt.id!==M||Lt.floorId!==St.floorId||Lt.versionTag!==Je?.batch.versionTag||Lt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ka(),At||Bt!==Je)return;Ot="",Jt(`交付基线 ${Lt.versionTag} 已由「${qe}」正式签收交付（状态：已交付）。`),await bi(Lt)}catch(St){!At&&Bt===Je&&(Ot=ra(St),J())}finally{Gn.delete(M)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Kn=!Kn,Ot="",J(),Kn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Kn=!1,Lo="",Ot="",J()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",d=>{Lo=d.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const v=d.currentTarget,M=v.dataset.confirmRejectDelivery,z=String(new FormData(v).get("rejectReason")??"").trim();if(Lo=z,!z){Ot="请填写具体退回整改原因后再确认退回。",J(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Gn.has(M))return;const qe=Bt;Gn.add(M);try{if(!Bt?.meta||!gn(la(),Bt.batch,Bt.meta).canSignOff||Bt.batch.id!==M||Bt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(v.inert)return;v.inert=!0;const ze=Bt.batch,Je=Bt.meta?.configSignature;if(!Je)throw new Error("缺少冻结版本，请刷新交付记录。");const St=await t.rejectDeliveryBatch(M,z,Je);if(St.id!==ze.id||St.floorId!==ze.floorId||St.projectId!==ze.projectId||St.versionTag!==ze.versionTag||St.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ka(),At||Bt!==qe)return;ht(),Jt(`基线 ${St.versionTag} 已退回整改（原因：${z}）。`),J()}catch(ze){!At&&Bt===qe&&(Ot=ra(ze),J())}finally{Gn.delete(M)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Bt?.meta&&jc(Bt.batch,Bt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(d=>d.onclick=()=>{wo=d.dataset.progressView==="history"?"history":"checks",J(),e.querySelector(`[data-progress-view="${wo}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.matrixFloor,M=d.dataset.matrixNav??"device_marking",z=d.dataset.matrixOffline==="1",qe=E;ht(),T=M,v&&qa(v),Zt={nav:"acceptance",label:"配置进度",scope:qe,deviceId:d.dataset.matrixDevice,floorId:v},ke=d.dataset.matrixDevice||null,de=!!ke,ke&&(he="binding"),M==="project_config"&&(q=v?"floor":"overview"),M==="device_list"&&z&&(Hn="offline"),await Ft(),J()})});const qn=e.querySelector("[data-confirm-freeze]");qn?.querySelector("[name=freezeNote]")?.addEventListener("input",d=>{ai=d.currentTarget.value});async function Il(d){const v=qn?.dataset.confirmFreeze;if(!qn||!v||!i.scope.canEditDeployment||!pn(V,i.scope,v)||ts.has(v))return;const M=ti,z=()=>!At&&M===ti&&In&&v===Eo,qe=String(new FormData(qn).get("freezeNote")??"").trim();ts.add(v),qn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(ze=>{ze.disabled=!0});try{let ze;if(d){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");ze=await t.saveDeliveryStageSnapshot(v,qe||"阶段性施工留档")}else{const Je=k[v];if(!Je||!fo(la(),v).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");ze=await t.freezeDeliveryBatch(v,qe||"全层自检通过，正式交付冻结",Je)}if(At)return;z()&&(ht(),Jt(d?`已保存阶段留档 ${ze.versionTag}（已核验 ${ze.verifiedCount}/${ze.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${ze.versionTag}（核验 ${ze.verifiedCount}/${ze.deviceCount}），可在下方记录中执行「去签收」。`)),T==="acceptance"&&!In&&await Ka()}catch(ze){z()&&(Ot=ra(ze))}finally{ts.delete(v),!At&&(!In||Eo===v)&&J()}}qn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Il(!0)}),qn?.addEventListener("submit",d=>{d.preventDefault(),Il(!1)})}return Le?await ls(Le):await Kt(),document.addEventListener("keydown",ci),document.addEventListener("click",rs),ma&&(ia="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",J()),()=>{At=!0,e.removeEventListener("click",xl),Oe?.(),Me?.(),b?.remove(),De?.(),De=void 0,F?.(),Ce+=1,is+=1,ii+=1,document.removeEventListener("keydown",ci),document.removeEventListener("click",rs),xt=Li(),Un?.abort(),es?.(),ds?.(),u.destroy()}}const lr="pacom.web.home.list-width",rr=400,so=320,ru=12;function cu(){let e=rr;try{const a=aa.persistent.getItem(lr),n=Number(a);Number.isFinite(n)&&n>=so&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=rr,r=e;const u=c=>{r=Math.max(so,Math.min(i,Math.round(c))),n.style.setProperty("--home-list-width",r+"px"),s.setAttribute("aria-valuenow",String(r)),s.setAttribute("aria-valuetext",r+" 像素")},y=()=>{const c=n.clientWidth;i=Math.max(so,Math.floor(Math.min(c*.7,c-so-ru))),s.setAttribute("aria-valuemin",String(so)),s.setAttribute("aria-valuemax",String(i)),u(l?r:e)};function p(){e=r;try{aa.persistent.setItem(lr,String(e))}catch{}}y(),t=new ResizeObserver(y),t.observe(n),s.addEventListener("pointerdown",c=>{c.button!==0||!c.isPrimary||(l={id:c.pointerId,initial:r,offset:c.clientX-n.getBoundingClientRect().left-r},s.setPointerCapture(c.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",c=>{c.pointerId===l?.id&&u(c.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",c=>{c.pointerId===l?.id&&(u(c.clientX-n.getBoundingClientRect().left-l.offset),r!==l.initial&&p(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),u(e)}),s.addEventListener("keydown",c=>{if(c.altKey||c.ctrlKey||c.metaKey)return;const m=c.shiftKey?32:16,h={ArrowLeft:r-m,ArrowRight:r+m,Home:so,End:i};if(!Object.hasOwn(h,c.key))return;c.preventDefault();const S=r;u(h[c.key]),r!==S&&p()})}}}function cr(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function du(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function Ms(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Aa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function dr(e){const t=du(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=Ms(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const pr={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},pu={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},uu=je("chevron-down",12);function Ne(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ur(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function mu(e,t,a){const n=Ra(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,r=se=>a.scope.allowedFloorIds.includes(se),u=n.floors.filter(se=>r(se.id)),y=i||n.projects.length<=1&&n.buildings.length<=1&&u.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",p=y!=="floors-only",c=y==="floors-only"&&u.length<=1;let m=an(),h="devices";const S=cu(),f=$o();let I=!1,g="",$="all",C="all";const b=new URLSearchParams(window.location.hash.split("?")[1]??"");b.get("scope")==="all"&&(m={level:"all-projects"});const W=u.find(se=>se.id===b.get("floor")),U=n.buildings.find(se=>se.id===(W?.buildingId??b.get("building"))),T=n.projects.find(se=>se.id===b.get("project"));T&&(m={level:"project",projectId:T.id}),U&&(m={level:"building",projectId:U.projectId,buildingId:U.id}),W&&U&&(m={level:"floor",projectId:U.projectId,buildingId:U.id,floorId:W.id});const G=b.get("device"),q=b.get("zone");let E=G,re=!!G,Be,fe=G||W&&!q?"canvas":"list",be="control",Ie="",De=!1,Oe="today",Me="devices";const F=t.mode==="demo",N=new Set,K=new Set;let Q=[],Pe=[],Le=[],Te=[],ie=null,ce=null,V=null,_e=null,B=[],L=0,te="",xe=!1,Se="",Ge="",D=!1,ee=0;const ae=new Map,ge=new Map;let oe=[],ye=[];function O(se){const Ae=P(se,Q,oe,ye);Pe=Ae.alarms,Le=Ae.orders}const A={devices:new Set,alarms:new Set,orders:new Set};function me(se,Ae){const ve=A[se].size;if(!ve)return String(Ae);const $e=Ue(m).length;return ve>=$e?"暂无数据":`${Ae}（已读 ${$e-ve}/${$e} 层）`}function P(se,Ae,ve,$e){return Ki(se,a.scope,Ae,ve,$e)}let ne=1,Fe=0,pt=0,Qe=!1,it=null,k=!1;function R(se,Ae){const ve=Ea(se);return ve.status==="forbidden"?`当前账号无权查看${Ae}（403）`:`${Ae}加载失败：${ve.detail}`}function H(se,Ae){if(Ae<=1)return{left:50,top:48};if(Ae===2)return se===0?{left:56,top:44}:{left:34,top:60};const ve=Math.min(3,Math.ceil(Math.sqrt(Ae))),$e=Math.ceil(Ae/ve),le=se%ve,w=Math.floor(se/ve),_=ve===1?50:20+60/(ve-1)*le,Y=$e===1?48:24+52/($e-1)*w;return{left:Math.round(_),top:Math.round(Y)}}function Z(){return n.zones.filter(se=>!(m.level==="floor"&&se.floorId!==m.floorId||i&&!i.includes(se.id)))}function ue(se){return[...n.floors.filter(ve=>ve.buildingId!==se?!1:y==="floors-only"?a.scope.allowedFloorIds.includes(ve.id):!0)].sort((ve,$e)=>ur($e.name)-ur(ve.name))}function Ce(se){const Ae=ue(se),ve=Ae.filter(w=>w.kind==="above").sort((w,_)=>w.level-_.level),$e=ve.find(w=>!!w.plan),le=ve.find(w=>w.level===1)??ve[0];return $e??le??Ae.find(w=>!!w.plan)??Ae[0]??null}function Ue(se){if(se.level==="floor")return u.filter(Ae=>Ae.id===se.floorId);if(se.level==="building")return ue(se.buildingId).filter(Ae=>r(Ae.id));if(se.level==="project"){const Ae=new Set(n.buildings.filter(ve=>ve.projectId===se.projectId).map(ve=>ve.id));return u.filter(ve=>Ae.has(ve.buildingId))}return u}function Ze(se){if(se.level==="all-projects")return"全部项目";const Ae=n.projects.find(le=>le.id===se.projectId);if(se.level==="project")return Ae?.name??"当前项目";const ve=n.buildings.find(le=>le.id===se.buildingId);if(se.level==="building")return[Ae?.name,ve?.name].filter(Boolean).join(" ")||"当前楼宇";const $e=n.floors.find(le=>le.id===se.floorId);return[Ae?.name,ve?.name,$e?.name].filter(Boolean).join(" ")||"当前楼层"}function bt(se){const Ae=new Set(ue(se).map(ve=>ve.id));return Pe.some(ve=>Ae.has(ve.floorId)&&ve.status==="active")}function $t(se){return Pe.some(Ae=>Ae.floorId===se&&Ae.status==="active")}function ut(se){const Ae=n.projects[0];if(!Ae)return{level:"all-projects"};let ve=se;if(ve.level==="floor"){const $e=ve.floorId,le=n.floors.find(_=>_.id===$e&&r(_.id)),w=le?n.buildings.find(_=>_.id===le.buildingId):null;le&&w?ve={level:"floor",projectId:w.projectId,buildingId:w.id,floorId:le.id}:ve={level:"all-projects"}}else if(ve.level==="building"){const $e=ve.buildingId,le=n.buildings.find(w=>w.id===$e);le?ve={level:"building",projectId:le.projectId,buildingId:le.id}:ve={level:"all-projects"}}else if(ve.level==="project"){const $e=ve.projectId;n.projects.find(w=>w.id===$e)||(ve={level:"all-projects"})}if(se.level!=="all-projects"&&ve.level==="all-projects"&&n.projects.length===1){const $e=y==="floors-only"?u[0]:void 0;return $e?{level:"floor",projectId:Ae.id,buildingId:$e.buildingId,floorId:$e.id}:{level:"project",projectId:Ae.id}}return ve}async function Ve(se,Ae="navigation"){const ve=Ae==="initial";Ae!=="picker"&&(I=!1);const $e=++L;if(n.projects.length===0){m={level:"all-projects"},$a(m),Q=[],Pe=[],Le=[],Te=[],ce=null,V=null,_e=null,B=[],Mt();return}const le=ut(se),[w,_=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ve&&typeof history<"u"&&w==="home"){const Y=cr(m),de=cr(le);if(Y!==de){const he=new URLSearchParams(_);if(!["scope","project","building","floor"].some(ke=>he.has(ke))){for(const[ke,He]of new URLSearchParams(Y.slice(Y.indexOf("?")+1)))he.set(ke,He);history.replaceState(history.state,"","#home?"+he)}history.pushState(history.state,"",de)}}if(g="",$="all",Be=void 0,te="",D=!1,Qe=!1,ie=null,ae.clear(),oe=[],ye=[],Se="",Ge="",Object.values(A).forEach(Y=>Y.clear()),Q=[],Pe=[],Le=[],E=ve?G:null,re=!1,xe=!0,m=le,$a(le),ce=null,V=null,_e=null,B=[],Te=[],Ie="",C=ve&&q?q:"all",De=!1,K.clear(),ne=1,Fe=0,pt=0,it&&(it(),it=null),Mt(),m.level==="floor"){const Y=m.floorId,[de,he,ke,He]=await Promise.allSettled([t.getFloorDevices(Y),t.listAlarms(Y),t.listWorkOrders(Y),t.listFloorDocs?t.listFloorDocs(Y):Promise.resolve([])]);if(k||$e!==L||m.level!=="floor"||m.floorId!==Y)return;de.status==="fulfilled"?(Q=_a(de.value,Y,a.scope),te=Y):(Q=[],E=null,re=!1,A.devices.add(Y),ce=R(de.reason,"该楼层设备")),he.status==="fulfilled"?oe=he.value:(Pe=[],A.alarms.add(Y),V=R(he.reason,"该楼层告警")),ke.status==="fulfilled"?ye=ke.value:(Le=[],A.orders.add(Y),_e=R(ke.reason,"该楼层工单")),O(Y),i&&de.status==="rejected"&&(A.alarms.add(Y),A.orders.add(Y)),Te=He.status==="fulfilled"?He.value:[],Ge=He.status==="rejected"?R(He.reason,"楼层文档"):"",ce||(Q.some(we=>we.id===E)?ve&&G&&(re=!0,fe="canvas"):(E=Q[1]?.id??Q[0]?.id??null,re=!1));const dt=()=>!k&&$e===L,ft={device:0,alarm:0,receipt:0,order:0},nt=async we=>{if(!dt())return;const rt=we.type==="control.receipt.updated"?"receipt":we.type==="alarm.changed"?"alarm":we.type==="telemetry.updated"||we.type==="device.connectivity"?"device":null;if(!rt)return;const tt=we.type==="control.receipt.updated"?ae.get(we.batchId):void 0;if(rt==="receipt"&&(!tt||tt.complete))return;const kt=tt?++tt.revision:++ft[rt],qt=()=>dt()&&(tt?tt.revision:ft[rt])===kt;try{if(we.type==="control.receipt.updated"){const Wt=await t.getControlBatch(we.batchId);qt()&&tt&&Wt.batchId===we.batchId&&Dt(Wt,tt)}else if(rt==="device"){const Wt=await t.getFloorDevices(Y);if(!qt())return;Q=_a(Wt,Y,a.scope),te=Y,A.devices.delete(Y),ce=null,i&&(V||A.alarms.delete(Y),_e||A.orders.delete(Y)),O(Y)}else{const Wt=await t.listAlarms(Y);if(!qt())return;oe=Wt,O(Y),V=null,(!i||!ce)&&A.alarms.delete(Y)}}catch(Wt){if(!qt())return;rt==="device"?(Q=[],te="",re=!1,i&&(Pe=[],Le=[],A.alarms.add(Y),A.orders.add(Y)),A.devices.add(Y),ce=R(Wt,"该楼层设备")):rt==="alarm"?(oe=[],O(Y),A.alarms.add(Y),V=R(Wt,"该楼层告警")):Se=R(Wt,"控制回执")}qt()&&Qt()};it=t.subscribeFloorEvents(Y,nt,async()=>{if(!dt())return;Qe=!1;const[we,rt,tt]=[++ft.device,++ft.alarm,++ft.order],kt=[...ae.keys()].map(Hn=>It(Hn,$e)),[qt,Wt,Sa]=await Promise.allSettled([t.getFloorDevices(Y),t.listAlarms(Y),t.listWorkOrders(Y)]);dt()&&(we===ft.device&&(Q=qt.status==="fulfilled"?_a(qt.value,Y,a.scope):[],te=qt.status==="fulfilled"?Y:"",ce=qt.status==="rejected"?R(qt.reason,"该楼层设备"):null,ce?A.devices.add(Y):A.devices.delete(Y)),rt===ft.alarm&&(oe=Wt.status==="fulfilled"?Wt.value:[],V=Wt.status==="rejected"?R(Wt.reason,"该楼层告警"):null),tt===ft.order&&(ye=Sa.status==="fulfilled"?Sa.value:[],_e=Sa.status==="rejected"?R(Sa.reason,"该楼层工单"):null),V||i&&ce?A.alarms.add(Y):A.alarms.delete(Y),_e||i&&ce?A.orders.add(Y):A.orders.delete(Y),O(Y),Qt(),await Promise.all(kt))},()=>{dt()&&(Qe=!0,Qt())})}else{re=!1;const Y=Ue(m);if(Y.length===0)Q=[],Pe=[],Le=[];else{const de=[],he=[],ke=[],He=[];for(let dt=0;dt<Y.length;dt+=4){const ft=await Promise.all(Y.slice(dt,dt+4).map(async nt=>{const[we,rt,tt]=await Promise.allSettled([t.getFloorDevices(nt.id),t.listAlarms(nt.id),t.listWorkOrders(nt.id)]);return{fl:nt,dRes:we,aRes:rt,wRes:tt}}));if($e!==L)return;for(const{fl:nt,dRes:we,aRes:rt,wRes:tt}of ft){const qt=[n.buildings.find(Sa=>Sa.id===nt.buildingId)?.name??"",nt.name].filter(Boolean).join(" ")||nt.id,Wt=P(nt.id,we.status==="fulfilled"?we.value:[],rt.status==="fulfilled"?rt.value:[],tt.status==="fulfilled"?tt.value:[]);i&&we.status==="rejected"&&(A.alarms.add(nt.id),A.orders.add(nt.id)),we.status==="fulfilled"?de.push(..._a(we.value,nt.id,a.scope)):(A.devices.add(nt.id),He.push(`${qt} 设备：${R(we.reason,"设备")}`)),rt.status==="fulfilled"?he.push(...Wt.alarms):(A.alarms.add(nt.id),He.push(`${qt} 告警：${R(rt.reason,"告警")}`)),tt.status==="fulfilled"?ke.push(...Wt.orders):(A.orders.add(nt.id),He.push(`${qt} 工单：${R(tt.reason,"工单")}`))}}if($e!==L)return;Q=de,Pe=he,Le=ke,B=He}}xe=!1,Mt()}function zt(se){return se?n.zones.find(Ae=>Ae.id===se)?.name??se:"未分配逻辑区"}function wt(){const se=g.trim().toLowerCase();return Q.filter(Ae=>C!=="all"&&Ae.logicalZoneId!==C||$!=="all"&&Ae.category!==$?!1:se?Ae.name.toLowerCase().includes(se)||Ae.id.toLowerCase().includes(se)||zt(Ae.logicalZoneId).toLowerCase().includes(se):!0)}async function It(se,Ae){const ve=ae.get(se);if(!ve||ve.complete)return;const $e=++ve.revision,le=()=>!k&&Ae===L&&ve.revision===$e;try{const w=await t.getControlBatch(se);if(!le())return;if(w.batchId!==se)throw new Error("回执批次不匹配。");Dt(w,ve)}catch(w){le()&&(Se=R(w,"控制回执"))}le()&&Qt()}function Dt(se,Ae){if(m.level!=="floor"||se.floorId!==m.floorId)throw new Error("回执范围不一致，请重新核对。");const ve=new Set(se.receipts.map($e=>$e.deviceId));if(ve.size!==se.receipts.length||se.receipts.some($e=>!Ae.ids.has($e.deviceId)||$e.command!==Ae.command||$e.targetValue!==Ae.value))throw new Error("控制回执与下发对象不一致。");Ae.complete=ve.size===Ae.ids.size&&se.receipts.every($e=>["verified_success","rejected","timeout","failed"].includes($e.status)),(!ie||(ae.get(ie.batchId)?.sequence??0)<=Ae.sequence)&&(ie=se,Ae.sequence===ee&&(Se=Ae.complete?"":"已提交，等待逐设备回执。"));for(const $e of se.receipts)$e.status!=="verified_success"||!Q.some(le=>le.id===$e.deviceId)||(ge.get($e.deviceId)??0)>Ae.sequence||(ge.set($e.deviceId,Ae.sequence),$e.command==="device.restore_auto"?N.delete($e.deviceId):N.add($e.deviceId))}async function Xt(se,Ae,ve){if(k||D||m.level!=="floor"||te!==m.floorId||!s||!se.length)return;const $e=[...new Set(se)];if($e.map(Y=>Q.find(de=>de.floorId===te&&de.id===Y)).some(Y=>!Y||!Aa(Y,Ae))){Se="所选设备未全部开放此控制项。",Qt();return}const w=L,_={sequence:++ee,ids:new Set($e),command:Ae,value:ve,revision:0,complete:!1};D=!0,Se="正在提交设备控制…",Qt();try{const Y=await t.dispatchControlBatch({floorId:te,idempotencyKey:crypto.randomUUID(),targets:$e.map(de=>({deviceId:de,command:Ae,targetValue:ve}))});if(k||w!==L)return;if(!Y.batchId)throw new Error("缺少控制批次号。");Dt(Y,_),ae.set(Y.batchId,_),_.complete||It(Y.batchId,w)}catch(Y){if(k||w!==L)return;Se=Y instanceof Error?`控制未确认：${Y.message}`:"控制未确认，请核对设备状态。"}finally{!k&&w===L&&(D=!1,Qt())}}function Qt(){if(Ds(e,Qt))return;const se=document.activeElement,Ae=se?.dataset?.role,ve=se&&"selectionStart"in se?se.selectionStart:null,$e=se&&"selectionEnd"in se?se.selectionEnd:null,le=e.querySelector(".pacom-list")?.scrollTop??0;Mt();const w=e.querySelector(".pacom-list");if(w&&(w.scrollTop=le),Ae==="search"||Ae==="space-search"){const _=e.querySelector(`[data-role="${Ae}"]`);_&&(_.focus(),ve!==null&&$e!==null&&_.setSelectionRange(ve,$e))}}function ua(){const se=e.querySelector('[data-role="canvas-viewport"]');se&&(se.style.transform=`translate(${Fe}px, ${pt}px) scale(${ne})`);const Ae=e.querySelector('[data-role="zoom-label"]');Ae&&(Ae.textContent=`${Math.round(ne*100)}%`)}function ea(se,Ae){return`<div class="pacom-directory-empty"><span>${Ae?"没有匹配的":"暂无"}${se}</span>${Ae?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function sa(){const se=m;if(se.level==="all-projects"){const $e=g.trim().toLowerCase(),le=n.projects.filter(w=>!$e||w.name.toLowerCase().includes($e));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${le.map(w=>{const _=n.buildings.filter(Y=>Y.projectId===w.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Ne(w.id)}">
                  <div>
                    <div class="pacom-row-title">${Ne(w.name)}</div>
                    <div class="pacom-row-sub">${Ne(w.city??"")} ｜ 楼宇数量 ${_}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${le.length?"":ea("项目",!!$e)}
        </div>
      `}if(se.level==="project"){const $e=g.trim().toLowerCase(),le=n.buildings.filter(w=>w.projectId===se.projectId&&(!$e||w.name.toLowerCase().includes($e)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${le.map(w=>{const _=new Set(ue(w.id).map(He=>He.id)),Y=Q.filter(He=>_.has(He.floorId)),de=Y.filter(He=>He.connectivity==="online").length,he=bt(w.id),ke=Y.length?Math.round(de/Y.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Ne(w.projectId)}:${Ne(w.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${he?"pacom-dot--warning":de>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ne(w.name)}</div>
                      <div class="pacom-row-sub">地上 ${w.aboveFloors} 层 ｜ ${w.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ke!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${ke!==null?`在线 ${ke}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${le.length?"":ea("楼宇",!!$e)}
        </div>
      `}if(se.level==="building"){const $e=g.trim().toLowerCase(),le=ue(se.buildingId).filter(_=>!$e||_.name.toLowerCase().includes($e)),w=n.buildings.find(_=>_.id===se.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Ne(w?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${le.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${le.map(_=>{const Y=r(_.id),de=Pe.filter(he=>he.floorId===_.id&&he.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${Y?"":"opacity:0.6;"}" data-nav-scope="floor:${Ne(se.projectId)}:${Ne(se.buildingId)}:${Ne(_.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${de>0?"pacom-dot--warning":_.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Ne(w?.name??"")} ${Ne(_.name)}</div>
                      <div class="pacom-row-sub">${_.plan?"2D 平面控图就绪":"暂未上传平面图"}${de>0?` ｜ ${de} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Y&&_.plan?"pacom-badge--online":"pacom-badge--neutral"}">${Y?_.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${le.length?"":ea("楼层",!!$e)}
        </div>
      `}if(h==="devices"){const $e=wt(),le=Z(),w=Q.filter(_=>K.has(_.id)&&Aa(_,"lighting.power")).map(_=>_.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${$==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${$==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${$==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${$==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${$==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${$e.length} 台${s&&w.length?` ｜ 已选 ${w.length}`:""}</span>
          </div>
          ${le.length>0&&!ce?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${C==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${le.map(_=>`<button type="button" class="pacom-zone-pill ${C===_.id?"is-active":""}" data-filter-zone="${Ne(_.id)}">${Ne(_.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ce?`<div class="pacom-alert-banner">${Ne(ce)}</div>`:$e.length===0?ea("设备",!!g.trim()):$e.map(_=>{const Y=_.id===E&&re,de=K.has(_.id),he=La(_.connectivity,!!_.hardwareBinding),ke=_.connectivity!=="online"?he.label:_.category==="lighting"?`${_.telemetry.dimming?.value??"--"}%`:_.category==="hvac"?`${_.telemetry.setpoint?.value??"--"}°C`:_.category==="sensor"?`${_.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${Y?"is-selected":""}">
                          ${s&&Aa(_,"lighting.power")?`<input type="checkbox" name="devCheck-${Ne(_.id)}" data-check-device="${Ne(_.id)}" ${de?"checked":""} aria-label="勾选 ${Ne(_.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Ne(_.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Ne(_.name)}</span>
                              <span class="pacom-row-sub">${Ne(zt(_.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Ne(pr[_.category])}</span>
                            </span>
                            <span class="pacom-badge ${he.cls}">
                              <span class="pacom-dot ${he.dot}"></span>${Ne(ke)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&w.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${w.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const Ae=g.trim().toLowerCase();if(h==="zones"){const $e=Z().filter(w=>w.name.toLowerCase().includes(Ae)),le={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${$e.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${$e.map(w=>{const _=Q.filter(He=>He.logicalZoneId===w.id),Y=_.filter(He=>He.connectivity==="online").length,de=_.filter(He=>He.category==="lighting"||He.category==="hvac").length,he=C===w.id,ke=le[w.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${he?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Ne(he?"all":w.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Ne(w.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${Y}/${_.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${ke.temp} ｜ ${ke.occ}</div>
                  ${de>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Ne(w.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Ne(w.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${$e.length?"":ea("功能区",!!Ae)}
        </div>
      `}const ve=Pe.filter($e=>($e.title+" "+$e.message).toLowerCase().includes(Ae));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ve.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${V?`<div class="pacom-alert-banner">${Ne(V)}</div>`:ve.length===0?ea("告警",!!Ae):ve.map($e=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Ne($e.title)}</strong>
                      <span class="pacom-badge ${$e.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${$e.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Ne($e.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Ne($e.deviceId)}">定位设备</button>
                      ${$e.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Ne($e.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function ma(se){const Ae=m,ve=Z().length,$e=Ae.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[h]:Ae.level==="building"?"搜索楼层…":Ae.level==="project"?"搜索楼宇…":"搜索项目…",le=Ae.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",me("devices",Q.length)],["zones","区域",ve],["alarms","告警",me("alarms",se)]].map(([w,_,Y])=>`<button type="button" class="pacom-tab" aria-pressed="${h===w}" data-hud-tab="${w}">${_} ${Y}</button>`).join("")}
        </div>`:(Ae.level==="project"||Ae.level==="building")&&se>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${me("alarms",se)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${je("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${$e}" value="${Ne(g)}" aria-label="${$e}" />
          </label>
          ${le}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${sa()}</div>
      </aside>
    `}function st(se){if(c||m.level!=="building"&&m.level!=="floor")return"";const Ae=m.buildingId,ve=m.projectId,$e=ue(Ae);return!p&&$e.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${p?`<button type="button" class="pacom-elev-item ${m.level==="building"?"is-active":""}" data-nav-scope="building:${Ne(ve)}:${Ne(Ae)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${$e.map(le=>{const w=r(le.id),_=m.level==="floor"&&m.floorId===le.id,Y=Pe.filter(he=>he.floorId===le.id&&he.status==="active").length,de=Y>0;return`
              <button type="button" class="pacom-elev-item ${_?"is-active":""} ${w?"":"is-locked"}"
                data-nav-scope="floor:${Ne(ve)}:${Ne(Ae)}:${Ne(le.id)}"
                title="${Ne(le.name)}${w?de?` ｜ ${Y} 条告警`:"":"（无权限）"}">
                ${de?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Ne(le.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function lt(se,Ae){const ve=m;if(ve.level==="floor")return ce?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${Me==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${Me==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${Me==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${je("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(ne*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${je("plus",14)}</button>
        </div>
      `;const $e=Q.length>0?Math.round(se/Q.length*100):null,le=F?ve.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",w=F?"96.2%":"暂无数据",_=F?String(Math.round(96.2*.45+93.6*.35+($e??100)*.2)):$e!==null?`${$e}%`:"暂无数据",Y=F?"健康":"在线率",de=ve.level==="building"?Ce(ve.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${$e!==null&&$e>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${Y} <strong>${_}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${w}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${le}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Ae>0||A.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${me("alarms",Ae)}</strong></span>
        </button>
        ${ve.level==="building"&&de?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Ne(ve.projectId)}:${Ne(ve.buildingId)}:${Ne(de.id)}">进入 ${Ne(de.name)} 平面图 →</button>`:""}
      </div>
    `}function Xe(se,Ae){const ve=m;if(ve.level==="all-projects")return`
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
            ${n.projects.map((_,Y)=>{const de=new Set(n.buildings.filter(we=>we.projectId===_.id).map(we=>we.id)),he=new Set(n.floors.filter(we=>de.has(we.buildingId)).map(we=>we.id)),ke=Q.filter(we=>he.has(we.floorId)),He=ke.filter(we=>we.connectivity==="online").length,dt=Pe.filter(we=>he.has(we.floorId)&&we.status==="active").length,ft=[...he].some(we=>A.devices.has(we))?"设备数据不完整":ke.length>0?`在线 ${Math.round(He/ke.length*100)}%${dt>0?` ｜ 告警 ${dt}`:""}`:"暂无设备",nt=H(Y,n.projects.length);return`
                <button type="button" class="pacom-pin ${Y===0?"is-selected":""}" style="left:${nt.left}%; top:${nt.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Ne(_.id)}">
                  <span class="pacom-dot ${dt>0||[...he].some(we=>A.alarms.has(we)||A.devices.has(we))?"pacom-dot--warning":He>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Ne(_.name)} ｜ ${ft}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ve.level==="project"){const _=n.projects.find(he=>he.id===ve.projectId)??n.projects[0],Y=n.buildings.filter(he=>!_||he.projectId===_.id),de=Y.map((he,ke)=>{const He=new Set(ue(he.id).map(tt=>tt.id)),dt=Q.filter(tt=>He.has(tt.floorId)),ft=dt.filter(tt=>tt.connectivity==="online").length,nt=Pe.filter(tt=>He.has(tt.floorId)&&tt.status==="active").length,we=[...He].some(tt=>A.devices.has(tt))?"设备数据不完整":dt.length>0?`在线 ${Math.round(ft/dt.length*100)}%${nt>0?` ｜ 告警 ${nt}`:""}`:"暂无设备",rt=H(ke,Y.length);return`
            <button type="button" class="pacom-pin ${ke===0?"is-selected":""}" style="left:${rt.left}%; top:${rt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Ne(he.projectId)}:${Ne(he.id)}">
              <span class="pacom-dot ${nt>0||[...He].some(tt=>A.alarms.has(tt)||A.devices.has(tt))?"pacom-dot--warning":ft>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Ne(he.name)} ｜ ${we}</span>
            </button>`}).join("");return _?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Ne(_.imageUrl)}" alt="${Ne(_.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${de}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${je("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ne(_?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Y.map(he=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Ne(he.projectId)}:${Ne(he.id)}">${Ne(he.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ve.level==="building"){const _=n.buildings.find(dt=>dt.id===ve.buildingId),Y=Ce(ve.buildingId),de=ue(ve.buildingId);if(!_?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${je("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Ne(_?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${de.slice(0,6).map(dt=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Ne(ve.projectId)}:${Ne(ve.buildingId)}:${Ne(dt.id)}">${Ne(dt.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const he=Y?Q.filter(dt=>dt.floorId===Y.id):[],ke=he.filter(dt=>dt.connectivity==="online").length,He=Y&&A.devices.has(Y.id)?"设备数据不完整":he.length>0?`在线 ${ke}/${he.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Ne(_.imageUrl)}" alt="${Ne(_.name)} 整栋实景图" style="max-height:74vh;" />
            ${Y?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Ne(ve.projectId)}:${Ne(ve.buildingId)}:${Ne(Y.id)}">
                    <span class="pacom-dot ${$t(Y.id)||A.devices.has(Y.id)||A.alarms.has(Y.id)?"pacom-dot--warning":ke>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Ne(_.name)} ${Ne(Y.name)} ｜ ${He}</span>
                  </button>`:""}
          </div>
        </div>
      `}const $e=n.floors.find(_=>_.id===ve.floorId),le=n.buildings.find(_=>_.id===ve.buildingId),w=Z();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ce?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Ne(ce)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:$e?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Fe}px, ${pt}px) scale(${ne});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Ne($e.plan.imageUrl)}" alt="${Ne(le?.name??"楼宇")} ${Ne($e.name)} 平面图" />
                  ${sl($e,w,{selectedId:C,action:"filter-zone",detail:_=>{if(Me==="devices")return"";const Y=Q.filter(he=>he.floorId===$e.id&&he.logicalZoneId===_.id).map(he=>he.telemetry[Me]).filter(he=>he&&!he.stale);if(Me==="temp"){const he=Y.flatMap(ke=>typeof ke.value=="number"&&ke.unit==="°C"?[ke.value]:[]);return he.length?`${(he.reduce((ke,He)=>ke+He,0)/he.length).toFixed(1)} °C`:"暂无温度数据"}const de=Y.flatMap(he=>typeof he.value=="boolean"?[he.value]:[]);return de.length?de.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${Q.filter(_=>_.planPoint).map(_=>{const Y=Pe.some(dt=>dt.deviceId===_.id&&dt.status==="active"),de=h==="alarms",he=C!=="all"&&_.logicalZoneId!==C||de&&!Y,ke=de&&Y?"background:var(--pacom-status-critical);":"",He=_.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${_.id===E&&re?"is-selected":""} ${_.connectivity==="offline"?"pacom-pin--offline":""} ${he?"pacom-pin--dimmed":""}"
                          style="left:${(_.planPoint.x*100).toFixed(2)}%; top:${He.toFixed(2)}%; ${ke}"
                          data-pin-device="${Ne(_.id)}" title="${Ne(_.name)}">
                          <span class="pacom-dot ${Y?"pacom-dot--critical":La(_.connectivity,!!_.hardwareBinding).dot}"></span>
                          <span>${Ne(dr(_))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${je("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Ne(le?.name??"")} ${Ne($e?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent($e?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function nn(){if(m.level!=="floor"||!re)return"";const se=Q.find(we=>we.id===E);if(!se)return"";const Ae=se.category==="lighting",ve=se.category==="hvac",$e=Ms(se,"dimming"),le=typeof $e=="number"?$e:50,w=Ms(se,"setpoint"),_=typeof w=="number"?w:24,Y=N.has(se.id),de=Pe.filter(we=>we.deviceId===se.id&&we.status==="active"),he=Le.filter(we=>we.deviceId===se.id&&we.status!=="closed"),ke=se.hardwareBinding?.gatewayId,He=ke?Q.find(we=>we.id===ke)?.name??`已绑定网关（${ke}，详情不可见）`:"未绑定上游网关",dt=Te,ft=La(se.connectivity,!!se.hardwareBinding),nt=F?Ae?[{label:"当前开关",value:le>0?"开启":"关闭"},{label:"当前亮度",value:`${le}%`},{label:"实时功率",value:le>0?`${Math.round(le*1.4)} W`:"0 W"},{label:"运行模式",value:Y?"人工覆盖":"自动策略"}]:ve?[{label:"室内温度",value:`${se.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${_.toFixed(1)}°C`},{label:"运行工况",value:se.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:Y?"人工覆盖":"自动策略"}]:se.category==="sensor"?[{label:"实时温度",value:`${se.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${se.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${se.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:se.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:se.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:se.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:se.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:se.connectivity==="online"?"18 ms":"--"}]:Object.values(se.telemetry).map(we=>({label:we.label||we.key,value:Ms(se,we.key)===null?"暂无数据":`${we.value}${we.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Ne(se.name)}</h2>
            <div class="pacom-row-sub">${Ne(zt(se.logicalZoneId))} ｜ ${Ne(pr[se.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${ft.cls}">
              ${ft.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${je("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${be==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${be==="trend"}" data-drawer-tab="trend">趋势与告警${de.length>0?` (${de.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${be==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${be==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${nt.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${nt.map(we=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Ne(we.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Ne(we.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ve&&F?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${se.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Ne(se.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${se.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${se.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${se.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${se.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${_.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Ae||ve?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${Y&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Ne(se.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${se.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Ae?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Aa(se,"lighting.power")&&!D?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Aa(se,"lighting.power")&&!D?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${$e===null&&!F?"待选择":`${le}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${le}" data-ctrl-slider="lighting.dimming" ${s&&Aa(se,"lighting.dimming")&&!D?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Aa(se,"hvac.power")&&!D?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Aa(se,"hvac.power")&&!D?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${_-.5}" ${s&&Aa(se,"hvac.setpoint")&&typeof w=="number"&&!D?"":"disabled"}>-0.5°C</button>
                        <strong>${_.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${_+.5}" ${s&&Aa(se,"hvac.setpoint")&&typeof w=="number"&&!D?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${ie?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Ne(ie.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${ie.receipts.map(we=>{const rt=pu[we.status]??{text:we.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Ne(we.deviceId)}</strong> ｜ ${Ne(we.command)} → ${Ne(we.targetValue)}</div>
                              ${we.errorMessage?`<div style="color:var(--pacom-status-critical);">${Ne(we.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${rt.badge}">${rt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:be==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Ae?"亮度 %":ve?"温度 °C":se.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Ne(se.id)}">查看完整时序 →</button>
                </div>
                ${F?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${se.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Ae?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ve?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${de.length===0&&he.length===0?`<div class="pacom-row-sub">${V||_e?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${de.map(we=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ne(we.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ne(we.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${he.map(we=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Ne(we.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ne(we.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Ne(He)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Ne(dr(se))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Ne(zt(se.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Ie?`<div class="pacom-info-banner">${Ne(Ie)}</div>`:""}
                ${dt.length===0?`<div class="pacom-row-sub">${Ge?Ne(Ge):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:dt.map(we=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Ne(we.name)}">${Ne(we.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Ne(we.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${je("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Ne(se.id)}</code> ｜ v${se.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${se.planPoint?`x=${se.planPoint.x.toFixed(2)}, y=${se.planPoint.y.toFixed(2)} (图 v${se.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${se.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${se.hardwareBinding?`${se.hardwareBinding.protocol.toUpperCase()} ｜ ${se.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function wa(se,Ae){const ve=Oe==="week",$e=Q.flatMap(w=>{const _=w.telemetry.temp;return w.connectivity==="online"&&_&&!_.stale&&(!_.unit||["°C","℃","C"].includes(_.unit))&&typeof _.value=="number"&&Number.isFinite(_.value)?[_.value]:[]}),le=$e.length?`${Number(($e.reduce((w,_)=>w+_,0)/$e.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ve,periodTitle:ve?"本周运行汇总简报":"今日值班晨报",filename:ve?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:F?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ve?"本周累计节能":"昨日能耗偏差",energyValue:F?ve?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:le,onlineDisplay:me("devices",`${se}/${Q.length}`),alarmDisplay:me("alarms",Ae),offlineCount:me("devices",Q.filter(w=>w.connectivity==="offline").length),overrideCount:Q.filter(w=>N.has(w.id)).length,openWorkOrderCount:me("orders",Le.filter(w=>w.status!=="closed").length)}}function Ha(se,Ae){if(!De)return"";const ve=wa(se,Ae),$e=Pe.filter(le=>le.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Ne(Ze(m))} ${ve.periodTitle}</strong>
            <div class="pacom-row-sub">${Ne(ve.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!ve.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${ve.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${je("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ve.energyLabel}</span><strong style="color:${F?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Ne(ve.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Ne(ve.tempDisplay)} ｜ ${ve.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ve.alarmDisplay} 告警 ｜ ${ve.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ve.overrideCount} 覆盖 ｜ ${ve.openWorkOrderCount} 工单</strong></div>
        </div>
        ${$e.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${$e.map(le=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Ne(le.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Ne(le.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function Mt(){if(Ds(e,Mt)||I&&f.deferWhileComposing(Mt))return;if(S.disconnect(),xe){za(e,"home",{scrollContext:[m],body:`<div class="pacom-workspace-tools">${f.render({placement:"content",tree:n,session:a,scope:m,isOpen:I})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),Ua();return}if(n.projects.length===0){const w=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");za(e,"home",{scrollContext:[m],body:yn(w,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const se=Pe.filter(w=>w.status==="active").length,Ae=Q.filter(w=>w.connectivity==="online").length,ve=wa(Ae,se),$e=[];V&&$e.push(V),_e&&$e.push(_e),B.length>0&&$e.push(...B);const le=ve.tempDisplay!=="暂无数据"?`${ve.onlineDisplay} 在线 ｜ ${ve.tempDisplay} ｜ 简报`:`${ve.onlineDisplay} 在线 ｜ 简报`;za(e,"home",{scrollContext:[m],body:`
          <div class="pacom-workspace-tools">
            ${f.render({placement:"content",tree:n,session:a,scope:m,alarmFloorIds:Array.from(new Set(Pe.filter(w=>w.status==="active").map(w=>w.floorId))),isOpen:I})}
            <div class="pacom-workspace-actions">
              ${ce?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${De}" title="点击查看运行简报">
                      <span class="pacom-dot ${$e.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Ne(le)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${uu}</span>
                    </button>`}
            </div>
            ${Ha(Ae,se)}
          </div>

        ${Qe?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${Se?`<p class="pacom-info-banner" role="status">${Ne(Se)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${fe==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${fe==="canvas"}">${m.level==="floor"?"楼层图":m.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${fe}">
          ${ma(se)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${$e.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Ne($e.slice(0,3).join("；"))}${$e.length>3?` 等 ${$e.length} 项`:""}
                </div>`:""}
          ${Xe()}
          ${st()}
          ${lt(Ae,se)}
          ${nn()}
          </section>
        </div>
    `}),Da()}function Ua(){f.bind(e,{onToggle:()=>{I=!I,I&&(De=!1),Mt(),I&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{I=!1},onPick:se=>{Ve(se,"picker")}})}function Tt(){re=!1,Be&&(fe=Be.pane),Mt();const se=e.querySelector(".pacom-list");se&&Be&&(se.scrollTop=Be.scrollTop);const Ae=Be?.attribute??"data-pin-device",ve=Be?.value??E,$e=[...e.querySelectorAll("["+Ae+"]")].find(w=>w.getAttribute(Ae)===ve),le=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");($e?.getClientRects().length?$e:le)?.focus({preventScroll:!0}),Be=void 0}function Da(){Ua(),e.querySelectorAll("[data-nav-scope]").forEach(le=>{le.addEventListener("click",w=>{if(w.stopPropagation(),le.dataset.navScope){const _=Yi(le.dataset.navScope);_.level==="floor"&&(fe="canvas"),Ve(_)}})}),S.bind(e),e.querySelectorAll("[data-home-pane]").forEach(le=>{le.addEventListener("click",()=>{fe=le.dataset.homePane==="canvas"?"canvas":"list",Mt(),e.querySelector(`[data-home-pane="${fe}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(le=>{le.addEventListener("click",()=>{h=le.dataset.hudTab,g="",Mt(),e.querySelector(`[data-hud-tab="${h}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{g="",Mt(),e.querySelector('[data-role="search"]')?.focus()});const se=e.querySelector('[data-role="search"]');Qa(se,le=>{g=le.currentTarget.value,Qt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",le=>{$=le.currentTarget.value,Mt()}),e.querySelectorAll("[data-filter-zone]").forEach(le=>{le.addEventListener("click",w=>{w.stopPropagation(),C=le.dataset.filterZone??"all",Mt()})});for(const le of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+le+"]").forEach(w=>{w.addEventListener("click",_=>{const Y=w.getAttribute(le);!Y||!Q.some(de=>de.id===Y)||(_.stopPropagation(),Be={attribute:le,value:Y,pane:le==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},E=Y,re=!0,fe="canvas",I=!1,De=!1,Mt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(le=>{le.addEventListener("change",()=>{const w=le.dataset.checkDevice;w&&(le.checked&&Q.some(_=>_.id===w&&Aa(_,"lighting.power"))?K.add(w):K.delete(w),Mt(),[...e.querySelectorAll("[data-check-device]")].find(_=>_.dataset.checkDevice===w)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Tt),e.querySelectorAll("[data-drawer-tab]").forEach(le=>{le.addEventListener("click",()=>{be=le.dataset.drawerTab??"control",Ie="",Mt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(le=>{le.addEventListener("click",async()=>{const w=le.dataset.drawerDocId??"",_=Te.find(ke=>ke.id===w);if(!_)return;const Y=L,de=E,he=()=>!k&&Y===L&&re&&be==="profile"&&E===de;try{const ke=await fc(t,_);if(!he())return;gc(_.name,ke.blob),Ie="已下载「"+_.name+"」。"}catch(ke){if(!he())return;Ie="附件读取失败。"+(ke instanceof Error?ke.message:String(ke))}Mt()})}),e.querySelectorAll("[data-briefing-period]").forEach(le=>{le.addEventListener("click",()=>{Oe=le.dataset.briefingPeriod??"today",Mt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(le=>{le.addEventListener("click",()=>{const w=le.dataset.goAlarmId??"",_=Pe.find(Y=>Y.id===w)?.floorId;window.location.hash=w&&_?"#alarms?"+new URLSearchParams({alarm:w,floor:_}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(le=>{le.addEventListener("click",()=>{const w=le.dataset.goWoId??"",_=Le.find(Y=>Y.id===w)?.floorId;window.location.hash=w&&_?"#alarms?"+new URLSearchParams({wo:w,floor:_}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",le=>{const w=le.currentTarget.dataset.releaseOverride;w&&Xt([w],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(le=>{le.addEventListener("click",w=>{w.stopPropagation();const _=le.dataset.zonePower,Y=le.dataset.zoneVal==="true";if(!_)return;const de=Q.filter(ke=>ke.logicalZoneId===_&&ke.category==="lighting").map(ke=>ke.id),he=Q.filter(ke=>ke.logicalZoneId===_&&ke.category==="hvac").map(ke=>ke.id);de.length?Xt(de,"lighting.power",Y):he.length&&Xt(he,"hvac.power",Y)})}),e.querySelectorAll("[data-go-alarms]").forEach(le=>{le.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(le=>{le.addEventListener("click",()=>{const w=le.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(w)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(le=>{le.addEventListener("click",()=>{const w=le.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(w)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(le=>{le.addEventListener("click",w=>{w.stopPropagation(),De=!De,De&&(I=!1),Mt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const le=Q.filter(He=>He.connectivity==="online").length,w=Pe.filter(He=>He.status==="active").length,_=wa(le,w),Y=[`PACOM Station ${_.periodTitle}（${Ze(m)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,_.weatherLine,`${_.energyLabel}：${_.energyValue}`,`当前有效测点均温：${_.tempDisplay}`,`设备在线：${_.onlineDisplay}（离线 ${_.offlineCount} 台）`,`待处理告警：${_.alarmDisplay}`,`本次确认人工覆盖：${_.overrideCount} 台 ｜ 未结工单：${_.openWorkOrderCount} 项`].join(`
`),de=new Blob([Y],{type:"text/plain;charset=utf-8;"}),he=URL.createObjectURL(de),ke=document.createElement("a");ke.href=he,ke.download=_.filename,ke.click(),URL.revokeObjectURL(he)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(le=>{le.addEventListener("click",()=>{if(!E||!le.dataset.ctrlCmd)return;const w=le.dataset.ctrlVal??"",_=w==="true"?!0:w==="false"?!1:Number(w);Xt([E],le.dataset.ctrlCmd,_)})});const Ae=e.querySelector("[data-ctrl-slider]");od(Ae),Ae?.addEventListener("change",le=>{const w=le.currentTarget;!E||!w.dataset.ctrlSlider||Xt([E],w.dataset.ctrlSlider,Number(w.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(le=>{le.addEventListener("click",()=>{const w=Array.from(K),_=le.dataset.batchVal??"",Y=_==="true"?!0:_==="false"?!1:_;Xt(w,le.dataset.batchCmd,Y)})}),e.querySelectorAll("[data-ack-alarm]").forEach(le=>{le.addEventListener("click",async()=>{if(!le.dataset.ackAlarm||m.level!=="floor"||!l||!Pe.some(de=>de.id===le.dataset.ackAlarm)||le.disabled)return;le.disabled=!0;const w=m.floorId,_=L;let Y=!1;try{await t.acknowledgeAlarm(le.dataset.ackAlarm,"首页快速确认"),Y=!0;const de=await t.listAlarms(w);if(k||_!==L||m.level!=="floor"||m.floorId!==w)return;oe=de,O(w),Se="",A.alarms.delete(w),V=null,Mt()}catch(de){if(k||_!==L)return;Y&&(V=R(de,"告警列表"),A.alarms.add(w)),Se=Y?"已确认，告警列表刷新失败。":R(de,"告警确认"),Mt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(le=>{le.addEventListener("click",()=>{const w=le.dataset.canvasLayer;w&&(Me=w,Mt())})}),e.querySelectorAll("[data-zoom]").forEach(le=>{le.addEventListener("click",()=>{const w=le.dataset.zoom;w==="in"?ne=Math.min(2.6,Number((ne+.2).toFixed(2))):w==="out"?ne=Math.max(.6,Number((ne-.2).toFixed(2))):(ne=1,Fe=0,pt=0),ua()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",le=>{le.preventDefault();const w=m;if(w.level!=="building"&&w.level!=="floor")return;const _=ue(w.buildingId),Y=[...p?[{level:"building",projectId:w.projectId,buildingId:w.buildingId}]:[],..._.map(ke=>({level:"floor",projectId:w.projectId,buildingId:w.buildingId,floorId:ke.id}))],de=Y.findIndex(ke=>ke.level==="building"?w.level==="building":ke.level==="floor"&&w.level==="floor"&&ke.floorId===w.floorId);if(de<0)return;const he=Math.max(0,Math.min(Y.length-1,de+(le.deltaY>0?1:-1)));he!==de&&Y[he]&&Ve(Y[he])},{passive:!1});const $e=e.querySelector('[data-role="canvas-stage"]');if($e&&!ce){let le=!1,w=!1,_=0,Y=0,de=0,he=0;$e.addEventListener("pointerdown",He=>{He.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(le=!0,w=!1,_=He.clientX,Y=He.clientY,de=Fe,he=pt,$e.classList.add("is-panning"),$e.setPointerCapture?.(He.pointerId))}),$e.addEventListener("pointermove",He=>{if(!le)return;const dt=He.clientX-_,ft=He.clientY-Y;(Math.abs(dt)>3||Math.abs(ft)>3)&&(w=!0),Fe=de+dt,pt=he+ft,ua()});const ke=()=>{le&&(le=!1,$e.classList.remove("is-panning"),!w&&(I||De)&&(I=!1,De=!1,Mt()))};$e.addEventListener("pointerup",ke),$e.addEventListener("pointercancel",ke),$e.addEventListener("wheel",He=>{He.preventDefault();const dt=He.deltaY<0?.12:-.12;ne=Math.max(.6,Math.min(2.6,Number((ne+dt).toFixed(2)))),ua()},{passive:!1}),$e.addEventListener("dblclick",He=>{He.target?.closest("button")||(ne=1,Fe=0,pt=0,ua())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",le=>{le.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(I||De)&&(I=!1,De=!1,Mt())})}const Wa=se=>{if(se.key==="Escape")if(I||De){const Ae=I?"button.pacom-path-trigger":"[data-toggle-briefing]";I=!1,De=!1,Mt(),e.querySelector(Ae)?.focus({preventScroll:!0})}else re&&Tt()};return e.addEventListener("keydown",Wa),await Ve(m,"initial"),()=>{k=!0,S.disconnect(),L+=1,it&&(it(),it=null),e.removeEventListener("keydown",Wa)}}const fu=new Set(["lighting","hvac","alarm_rules"]),mr={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},xs=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function gu(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function vu(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function fr(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function Sc(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function ks(e){const a=Sc(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function bu(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function gr(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":bu(e)}function hu(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function yu(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function $u(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function vr(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const Is={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function wu(e,t,a){let n=an();const s=$o();let l=!1;const i=await t.getSpatialTree(),r=Ra(i,a.scope);let u=vr(r,n),y=u.projectId,p=u.scopeFloorIds,c=u.defaultCreateFloorId,m=u.scopeLabel,h=[],S=Is,f=[];const I=new Map,g=new Set,$=new Map;function C(){g.clear(),$.forEach(ae=>ae()),$.clear()}let b=0,W=!1,U=!1,T="",G="manual",q="balanced",E="all",re=null,Be="",fe=!1,be="",Ie="",De=!1,Oe=!1,Me="all",F=null,N="",K="";const Q=t.mode==="demo",Pe=new Set,Le=new Map;let Te=0,ie="",ce=Q?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const V=Q?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],_e=Q?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let B=[];function L(){return c?I.get(c)??[]:[]}function te(){return Q?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${S.calendar.workdayStart} – ${S.calendar.workdayEnd}（节假日跳过）`,scope:`${m} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${m} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${S.calendar.nightGuardStart} – 次日 ${S.calendar.nightGuardEnd}`,scope:`${m} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let xe=[];async function Se(){const ae=++b,ge=[...p],oe=y;U=!0,C();let ye=!1;const[O,A,me]=await Promise.all([Promise.allSettled(ge.map(Qe=>t.listScenes(Qe))),oe?t.getRuntimeSettings(oe).catch(()=>(ye=!0,Is)):Promise.resolve(Is),Promise.allSettled(ge.map(Qe=>t.getFloorDevices(Qe)))]);if(W||ae!==b)return;Pe.clear();const P=[];oe&&(A.projectId!==oe||A.rules.some(Qe=>Qe.projectId!==oe))&&(ye=!0),Te=O.filter(Qe=>Qe.status==="rejected").length,ye&&P.push("项目策略读取失败");const ne=new Map;O.forEach((Qe,it)=>{const k=ge[it];Qe.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&me[it]?.status==="rejected"&&Te++,Qe.status==="rejected"&&P.push(`${r.floors.find(Z=>Z.id===k)?.name??k} 场景读取失败`);const R=me[it],H=new Set(_a(R?.status==="fulfilled"?R.value:[],k,a.scope).map(Z=>Z.id));if(Qe.status==="fulfilled")for(const Z of Qe.value)Z.floorId!==k||a.scope.allowedZoneIds?.length&&!Z.actions.every(ue=>H.has(ue.deviceId))||ne.has(Z.id)||ne.set(Z.id,Z)}),h=Array.from(ne.values()),S=ye?Is:A,T=ye?"":oe,I.clear();const Fe=[];ge.forEach((Qe,it)=>{const k=me[it];k?.status!=="fulfilled"&&(Pe.add(Qe),P.push(`${r.floors.find(H=>H.id===Qe)?.name??Qe} 设备读取失败`));const R=k?.status==="fulfilled"?_a(k.value,Qe,a.scope):[];I.set(Qe,R),Fe.push(...R)}),f=Fe,ie=P.join("；"),(!c||!ge.includes(c))&&(c=u.defaultCreateFloorId);const pt=L();B=[ks(pt[0])],xe=te(),U=!1;for(const[Qe,it]of Le)ge.includes(it.scene.floorId)?Ge(Qe,it.scene.floorId,ae):Le.delete(Qe)}function Ge(ae,ge,oe){const ye=async O=>{const A=Le.get(O);if(W||oe!==b||!A||A.scene.floorId!==ge)return;const me=++A.revision,P=()=>!W&&oe===b&&Le.get(O)===A&&A.revision===me;try{const ne=await t.getControlBatch(O);if(!P())return;if(ne.batchId!==O)throw new Error("返回的回执批次不一致。");const Fe=gr(ne,A.scene),pt=V.find(Qe=>Qe.batchId===O);pt&&(pt.status=Fe),re?.batchId===O&&(re=ne),Fe!=="pending"&&(Le.delete(O),[...Le.values()].some(Qe=>Qe.scene.floorId===ge)||($.get(ge)?.(),$.delete(ge),g.delete(ge)))}catch(ne){if(!P())return;K=ne instanceof Error?ne.message:"回执读取失败。"}D()};if(!$.has(ge)){const O=t.subscribeFloorEvents(ge,A=>{A.type==="control.receipt.updated"&&ye(A.batchId)},()=>{g.delete(ge);for(const[A,me]of Le)me.scene.floorId===ge&&ye(A)},()=>{!W&&oe===b&&(g.add(ge),D())});$.set(ge,O)}ye(ae)}await Se();function D(){if(Ds(e,D)||l&&s.deferWhileComposing(D))return;const ae=Be.trim().toLowerCase(),ge=ae?h.filter(k=>`${k.name} ${k.description}`.toLowerCase().includes(ae)):h,oe=S.rules.filter(k=>fu.has(k.category)),ye=E==="all"?oe:E==="cbm"?[]:oe.filter(k=>k.category===E),O=E==="all"||E==="cbm",A=Me==="issues"?V.filter(k=>k.status!=="verified"):V,me=xs.find(k=>k.id===q)??xs[1],P=a.scope.canControlDevices,ne=a.scope.canEditScenes,Fe=a.scope.canEditSettings,pt=a.scope.activeOverrides.find(k=>k.module==="settings"&&k.status==="active");za(e,"scenes",{scrollContext:[G,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:r,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${G==="rules"?Fe?pt?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${Q?`<button type="button" class="pacom-badge ${ce.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ce.length>0?`人工覆盖中：${ce.length} 台 ${je("chevron-down",12)}`:`全部自动托管 ${je("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Oe?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${V.length}）</button>
              ${G==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${ne?"":"disabled"}>${fe?"收起表单":"+ 新建场景"}</button>`:G==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${De?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${ce.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${je("x",16)}</button>
              </div>
              ${ce.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':ce.map(k=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(k.name)}</div>
                            <div class="pacom-row-sub">${o(k.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(k.id)}" ${P?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${ce.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${P?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${G==="manual"}" data-scene-tab="manual">快捷场景${Te===0?`（${h.length}）`:Te<p.length?`（已读 ${h.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${G==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${G==="rules"}" data-scene-tab="rules">条件联动（${oe.length+_e.length}）</button>
          </nav>

        ${Oe?`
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
                  <button class="pacom-tab" aria-pressed="${Me==="all"}" data-log-filter="all">全部（${V.length}）</button>
                  <button class="pacom-tab" aria-pressed="${Me==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${A.length} 条</span>
              </div>
              ${!Q&&!A.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${A.map(k=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${o(k.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${o(k.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${o(k.action)} ｜ ${o(k.at)}</span>
                      </div>
                      <span class="pacom-badge ${k.status==="verified"?"pacom-badge--online":k.status==="pending"?"pacom-badge--accent":k.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${k.status==="verified"?"回读确认":k.status==="pending"?"等待回读":k.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${N?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(N)}</span></div>`:""}
          ${g.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${ie?`<div class="pacom-alert-banner" role="status">${o(ie)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${K?`<div class="pacom-alert-banner">${o(K)}</div>`:""}

          ${G==="manual"?`
              ${re?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o(re.batchId)}</span>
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
                            ${re.receipts.map(k=>`
                                <tr>
                                  <td><code style="font-size:12px;">${o(k.deviceId)}</code></td>
                                  <td>${o(k.command)}</td>
                                  <td>${o(String(k.targetValue))}${k.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(k.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${k.status==="verified_success"?"pacom-badge--online":k.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${o(k.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${fe?(()=>{const k=L();return`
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
                                <option value="" disabled ${c?"":"selected"}>选择目标楼层</option>
                                ${p.map(R=>`<option value="${o(R)}" ${R===c?"selected":""}>${o(yu(r,R))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o(be)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(Ie)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${B.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${U||k.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${k.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':B.map((R,H)=>{const Z=k.find(Ce=>Ce.id===R.deviceId)??k[0],ue=Sc(Z);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${H}" data-draft-dev="${H}" aria-label="目标设备" ${U?"disabled":""}>
                                ${k.map(Ce=>`<option value="${o(Ce.id)}" ${Ce.id===R.deviceId?"selected":""}>${o(Ce.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${H}" data-draft-cmd="${H}" aria-label="执行指令" ${U?"disabled":""}>
                                ${ue.map(Ce=>`<option value="${Ce.value}" ${R.command===Ce.value?"selected":""}>${o(Ce.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${H}" data-draft-val="${H}" value="${o(R.targetValue)}" placeholder="目标值" aria-label="目标值" ${U?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${H}" ${B.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!ne||U||!c||k.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(Be)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Te?"已读取的场景":`共 ${ge.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ge.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Te?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ge.map(k=>{const R=gu(k),H=k.actions.slice(0,3).map(Z=>{const ue=f.find(Ue=>Ue.id===Z.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??Z.deviceId,Ce=Z.command==="lighting.dimming"?`亮度 ${Z.targetValue}%`:Z.command==="hvac.setpoint"?`设温 ${Z.targetValue}°C`:Z.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(ue)} → ${o(Ce)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(k.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${R.map(Z=>`<span class="pacom-badge pacom-badge--accent">${o(Z)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${k.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(k.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${H}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(k.lastExecutedAt?k.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(k.id)}" ${P?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:G==="schedule_oss"?Q?`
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
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${ce.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${xs.map(k=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${q===k.id}" data-oss-mode="${k.id}" ${P?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${k.title}</strong>
                          <span class="pacom-badge ${q===k.id?"pacom-badge--online":"pacom-badge--neutral"}">${q===k.id?"当前生效":k.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${k.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${k.estSaving}</span>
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
                          ${xe.map(k=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(k.name)}</span>
                                    ${k.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(k.windowLabel)}</div>
                                </td>
                                <td>${vu(k.startHour,k.endHour,k.enabled)}</td>
                                <td><span class="pacom-row-sub">${o(k.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${k.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${k.enabled}"
                                      aria-label="切换排程 ${o(k.name)}"
                                      data-toggle-schedule="${o(k.id)}"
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(k=>{const R=k==="all"?"全部":mr[k]??k,H=k==="all"?oe.length+_e.length:k==="cbm"?_e.length:oe.filter(Z=>Z.category===k).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${E===k}" data-rule-cat="${k}">
                              <span>${R}</span><span class="pacom-count-num">${H}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${ye.map(k=>{const R=F===k.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(mr[k.category]??k.category)}</span>
                                  <span>${o(k.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${k.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o(k.summary)} ｜ 范围：${o(k.scopeLabel)} ｜ 回执：${o(k.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o(k.id)}">${R?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${k.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${k.enabled?"true":"false"}"
                                  aria-label="切换 ${o(k.name)}"
                                  data-toggle-strategy-rule="${o(k.id)}"
                                  data-rule-ver="${k.version}"
                                  data-rule-next="${!k.enabled}"
                                  ${Fe?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${R?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${Q?`<div><strong>IF 触发条件：</strong>${k.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":k.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o(k.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o(k.scopeLabel)} ｜ 当前版本：v${k.version} ｜ 最近同步：${o(k.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${O?_e.map(k=>{const R=Math.min(100,Math.round(k.runtimeHours/k.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o(k.name)}</span>
                                      <span class="pacom-badge ${R>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${k.runtimeHours} / ${k.thresholdHours} h（${R}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${R}%; background:${R>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o(k.equipment)} ｜ 上次重置：${o(k.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${k.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${k.enabled}" data-toggle-cbm="${o(k.id)}" aria-label="切换 ${o(k.name)}" ${Fe?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,D(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:k=>{n=k,u=vr(r,k),y=u.projectId,p=u.scopeFloorIds,c=u.defaultCreateFloorId,m=u.scopeLabel,re=null,Q||(V.length=0),Le.clear(),ie="",N="",K="",U=!0,D(),Se().then(()=>D())}}),e.querySelectorAll("[data-scene-tab]").forEach(k=>{k.addEventListener("click",()=>{G=k.dataset.sceneTab??"manual",N="",D()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(k=>{k.addEventListener("click",()=>{De=!De,D()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{P&&(ce=[],N="已释放全部人工覆盖设备，自动节能策略已恢复托管。",D())}),e.querySelectorAll("[data-release-one]").forEach(k=>{k.addEventListener("click",()=>{if(!P)return;const R=k.dataset.releaseOne;ce=ce.filter(H=>H.id!==R),N="已恢复该设备的自动策略托管。",D()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(k=>{k.addEventListener("click",()=>{Oe=!Oe,D()})}),e.querySelectorAll("[data-log-filter]").forEach(k=>{k.addEventListener("click",()=>{Me=k.dataset.logFilter??"all",D()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{re=null,D()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(k=>{k.addEventListener("click",()=>{if(!P)return;const R=k.dataset.ossMode;if(!R)return;q=R;const H=xs.find(Z=>Z.id===R);N=`已切换至「${H?.title??R}」模式（明日预测启动 ${H?.predictedStart??""}）。`,D()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(k=>{k.addEventListener("click",()=>{if(!P)return;const R=k.dataset.toggleSchedule,H=xe.find(Z=>Z.id===R);H&&(H.enabled=!H.enabled,N=`排程「${H.name}」已${H.enabled?"恢复启用":"临时暂停"}。`,D())})}),e.querySelectorAll("[data-rule-cat]").forEach(k=>{k.addEventListener("click",()=>{E=k.dataset.ruleCat??"all",D()})}),e.querySelectorAll("[data-expand-rule]").forEach(k=>{k.addEventListener("click",()=>{const R=k.dataset.expandRule??null;F=F===R?null:R,D()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(k=>{k.addEventListener("click",()=>{if(!Fe)return;const R=_e.find(H=>H.id===k.dataset.toggleCbm);R&&(R.enabled=!R.enabled,N=`工时维保规则「${R.name}」已${R.enabled?"启用":"停用"}。`,D())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(k=>{k.addEventListener("click",async()=>{const R=y,H=b,Z=k.dataset.toggleStrategyRule,ue=S.rules.find(Ce=>Ce.id===Z&&Ce.projectId===R);if(!(!Fe||!ue||U||T!==R||n.level==="all-projects")){K="";try{if(await t.toggleRuntimeRule(ue.id,k.dataset.ruleNext==="true",ue.version),W||H!==b)return;const Ce=await t.getRuntimeSettings(R);if(W||H!==b)return;if(Ce.projectId!==R||Ce.rules.some(Ue=>Ue.projectId!==R))throw new Error("返回的规则范围与当前项目不一致。");S=Ce,N="条件联动规则已更新。"}catch(Ce){if(W||H!==b)return;K=Ce instanceof Error?Ce.message:String(Ce)}D()}})}),e.querySelectorAll("[data-toggle-create]").forEach(k=>{k.addEventListener("click",()=>{!ne&&!fe||(fe=!fe,D())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",k=>{const R=k.currentTarget.value;if(p.includes(R)){c=R;const H=L();B=[ks(H[0])],K="",D()}});const Qe=e.querySelector('[data-role="new-scene-form"]');Qe?.querySelector('input[name="name"]')?.addEventListener("input",k=>{be=k.currentTarget.value}),Qe?.querySelector('input[name="description"]')?.addEventListener("input",k=>{Ie=k.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!ne||U)return;const k=L();B.push(ks(k[0])),D()}),e.querySelectorAll("[data-del-draft-action]").forEach(k=>{k.addEventListener("click",()=>{if(!ne)return;const R=Number(k.dataset.delDraftAction);B.length>1&&(B.splice(R,1),D())})}),e.querySelectorAll("[data-draft-dev]").forEach(k=>{k.addEventListener("change",()=>{if(!ne)return;const R=B[Number(k.dataset.draftDev)];if(!R)return;R.deviceId=k.value;const H=L().find(Z=>Z.id===k.value);if(H&&!fr(H,R.command).ok){const Z=ks(H);R.command=Z.command,R.targetValue=Z.targetValue}D()})}),e.querySelectorAll("[data-draft-cmd]").forEach(k=>{k.addEventListener("change",()=>{if(!ne)return;const R=B[Number(k.dataset.draftCmd)];R&&(R.command=k.value)})}),e.querySelectorAll("[data-draft-val]").forEach(k=>{k.addEventListener("change",()=>{if(!ne)return;const R=B[Number(k.dataset.draftVal)];R&&(R.targetValue=k.value)})});const it=e.querySelector("[data-scene-search]");Qa(it,k=>{const R=k.currentTarget,H=R.selectionStart??R.value.length;Be=R.value,D();const Z=e.querySelector("[data-scene-search]");Z&&(Z.focus(),Z.setSelectionRange(H,H))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Se().then(D)),e.querySelectorAll("[data-exec-scene]").forEach(k=>{k.addEventListener("click",async()=>{if(!P)return;K="";const R=h.find(Z=>Z.id===k.dataset.execScene),H=b;try{if(!R||U||Pe.has(R.floorId)||k.disabled)return;k.disabled=!0;const Z=await t.executeScene(R.id);if(W||H!==b)return;const ue=gr(Z,R);ue==="pending"&&(Le.set(Z.batchId,{scene:R,revision:0}),Ge(Z.batchId,R.floorId,H)),re=Z,R.lastExecutedAt=Z.createdAt,V.unshift({id:`cmd-${Date.now()}`,batchId:re.batchId,at:"刚刚",source:"快捷场景",device:R?.name??"快捷场景",action:`${re.receipts.length} 台设备联动下发`,status:ue}),D()}catch(Z){if(W||H!==b)return;K=Z instanceof Error?Z.message:String(Z),D()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async k=>{if(k.preventDefault(),!ne||U)return;const R=new FormData(k.currentTarget);be=String(R.get("name")??be),Ie=String(R.get("description")??Ie),K="";const H=c,Z=H?$u(r,H):"";if(!Z||!H||!p.includes(H)){K="当前无可用的已授权项目或楼层，无法创建场景。",D();return}const ue=L(),Ce=[];for(let Ue=0;Ue<B.length;Ue++){const Ze=B[Ue];if(!Ze.deviceId){K=`第 ${Ue+1} 条动作未选择有效目标设备。`,D();return}const bt=ue.find(Ve=>Ve.id===Ze.deviceId);if(!bt||bt.floorId&&bt.floorId!==H){K=`第 ${Ue+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,D();return}const $t=fr(bt,Ze.command);if(!$t.ok){K=`第 ${Ue+1} 条动作指令与设备能力不匹配：${$t.error}`,D();return}const ut=hu(Ze.command,Ze.targetValue);if(!ut.ok){K=`第 ${Ue+1} 条动作参数无效：${ut.error}`,D();return}Ce.push({deviceId:Ze.deviceId,command:Ze.command,targetValue:ut.value})}try{await t.createScene({projectId:Z,floorId:H,name:be,description:Ie,actions:Ce}),be="",Ie="",await Se(),fe=!1,N=`快捷场景已保存（共绑定 ${Ce.length} 条联动动作）。`,D()}catch(Ue){K=Ue instanceof Error?Ue.message:String(Ue),D()}})}D();const ee=()=>{W||(W=!0,window.removeEventListener("hashchange",ee),b+=1,C())};return window.addEventListener("hashchange",ee,{once:!0}),ee}function Su(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${je("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const br={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function Ao(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function xu(e,t,a){let n="calendar",s=an();const l=$o();let i=!1;const r=Ra(await t.getSpatialTree(),a.scope);function u(Me){return Me.level!=="all-projects"&&r.projects.some(F=>F.id===Me.projectId)?Me.projectId:""}function y(Me=""){return{projectId:Me,calendar:{projectId:Me,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function p(Me){const F=r.projects.find(Te=>Te.id===Me)?.name??"当前项目",K=r.buildings.filter(Te=>Te.projectId===Me)[0],Q=K?r.floors.find(Te=>Te.buildingId===K.id):void 0,Pe=K?`${F} / ${K.name}`:F,Le=K&&Q?`${K.name} ${Q.name}`:Pe;return[{id:"nr-1",groupName:"暖通运维组",scope:Pe,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Le,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${F}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let c=u(s),m="",h=0,S=!1,f="",I=y(""),g=I.calendar.workdayStart,$=I.calendar.workdayEnd,C=!0,b=[];const W=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let U="flat";const T=t.mode!=="demo",G={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},q={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},E={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},re={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Be=p(c),fe="",be="";async function Ie(Me,F=!0){const N=++h;if(c=Me,m="",S=!!Me,f="",b=[],fe="",be="",Be=p(Me),!Me){I=y(""),g=I.calendar.workdayStart,$=I.calendar.workdayEnd,S=!1,Oe();return}F&&Oe();try{const K=await t.getRuntimeSettings(Me);if(N!==h||c!==Me)return;I={...K,projectId:Me,calendar:{...K.calendar,projectId:Me}},m=Me,g=I.calendar.workdayStart,$=I.calendar.workdayEnd,S=!1,Oe()}catch(K){if(N!==h||c!==Me)return;const Q=Ea(K);m="",I=y(""),S=!1,f=Q.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${Q.detail}`,Oe()}}function De(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(F=>{const N=br[F];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===F}" data-stab="${F}">
                  ${je(N.icon,16)}
                  <span>${N.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Oe(){if(i&&l.deferWhileComposing(Oe))return;const Me=!!c&&!S&&!f&&m===c&&I.projectId===c,F=a.scope.canEditSettings&&Me,N=a.scope.activeOverrides.find(ie=>ie.module==="settings"&&ie.status==="active"),K=r.projects.find(ie=>ie.id===c)?.name??"当前项目",Q=Me?I.rules.filter(ie=>ie.category==="weather_area"):[],Pe=Me?I.rules.filter(ie=>ie.category==="metering_carbon"):[],Le=Me?I.rules.filter(ie=>ie.category==="templates"):[],Te=br[n];za(e,"settings",{scrollContext:[n,c,s],menu:De(),status:S?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?N?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Te.label}</h2>
                <p class="pacom-unified-subtitle">${Te.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:r,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${N?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${N.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(N.approvedBy)} ｜ 到期自动收回：${o(N.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(N.reason)}</span>
                      </div>
                    </div>`:""}
              ${fe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(fe)}</span></div>`:""}
              ${f?`<div class="pacom-alert-banner">${o(f)}</div>`:""}
              ${be?`<div class="pacom-alert-banner">${o(be)}</div>`:""}

              ${c?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${Me?`版本 v${I.calendar.version}`:S?"加载中…":"未就绪"}</span>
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
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o($)}" aria-label="工作日下班时间" ${F?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o(I.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(I.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${T?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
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
                        <button class="pacom-btn" data-preview-impact="1" ${Me?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${F?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${T?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${W.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${W.map(ie=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(ie.date)}</span><span class="pacom-badge pacom-badge--accent">${o(ie.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(ie.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(ie.id)}" ${F?"":"disabled"}>移除</button>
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

                  ${b.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${b.length} 条</span>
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
                                ${b.map(ie=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(ie.ruleName)}</div>
                                        ${ie.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(ie.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(ie.beforeWindow)}</td>
                                      <td><strong>${o(ie.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${ie.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${ie.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:T?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?Ao([...Q,...Pe],F):n==="guardrails"?Ao(Le,F):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!F||T?"disabled":""}>
                              <option value="regional_station" ${G.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${G.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(K)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(G.billingArea)}" aria-label="计费面积" ${F?"":"disabled"} />
                          </div>
                        </div>
                        ${Ao(Q,F)}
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(G.tariffYuan)}" aria-label="综合电价" ${F?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(G.tariffPeak)}" aria-label="峰段电价" ${F?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(G.tariffFlat)}" aria-label="平段电价" ${F?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(G.tariffValley)}" aria-label="谷段电价" ${F?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${F?"":"disabled"}>
                              <option value="0.5271" ${G.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${G.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Ao(Pe,F)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${T?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!F||T?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(q.minTemp)}" aria-label="最低设定温度" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(q.maxTemp)}" aria-label="最高设定温度" ${F?"":"disabled"} />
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
                                <option value="2h" ${q.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${q.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${q.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${q.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(q.readbackTimeoutSec)}" aria-label="回读超时阈值" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${T?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!F||T?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Ao(Le,F)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(re.dailyDigestTime)}" aria-label="每日简报发送时间" ${F?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${re.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${F?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${re.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${F?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(E.delayMin)}" aria-label="自动派单延迟分钟数" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${E.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${F?"":"disabled"}>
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
                                <option value="暖通运维组" ${E.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${E.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${E.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${E.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${F?"":"disabled"}>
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
                                ${Be.map(ie=>`
                                    <tr>
                                      <td><strong>${o(ie.groupName)}</strong></td>
                                      <td>${o(ie.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(ie.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(ie.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${ie.enabled}" data-toggle-nr="${o(ie.id)}" aria-label="切换 ${o(ie.groupName)} 通知规则" ${F?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:r.projects.length?Su(r):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Oe(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:ie=>{s=ie;const ce=u(ie);if(ce!==c||!Me){Ie(ce,!0);return}Oe()}}),e.querySelectorAll("[data-stab]").forEach(ie=>{ie.addEventListener("click",()=>{n=ie.dataset.stab??"calendar",fe="",be="",Oe()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!F||T||(C=!C,fe=`法定节假日自动跳过已${C?"开启":"关闭"}。`,Oe())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",ie=>{if(ie.preventDefault(),!F||T)return;const ce=new FormData(ie.currentTarget);W.push({id:`sd-${Date.now()}`,date:String(ce.get("date")??""),label:String(ce.get("label")??""),mode:String(ce.get("mode")??"保持工作日工况")}),fe="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Oe()}),e.querySelectorAll("[data-del-sd]").forEach(ie=>{ie.addEventListener("click",()=>{if(!F||T)return;const ce=W.findIndex(V=>V.id===ie.dataset.delSd);ce>=0&&W.splice(ce,1),Oe()})}),e.querySelectorAll("[data-tariff-mode]").forEach(ie=>{ie.addEventListener("click",()=>{U=ie.dataset.tariffMode??"flat",Oe()})}),e.querySelectorAll("[data-energy-field]").forEach(ie=>{ie.addEventListener("change",()=>{if(!F||T)return;const ce=ie.dataset.energyField;ce&&(G[ce]=ie.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!F||T||(fe=U==="flat"?`能耗计费与气象口径已保存（面积 ${G.billingArea} m² ｜ 综合电价 ¥${G.tariffYuan}/kWh ｜ 因子 ${G.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${G.tariffPeak} / 平 ¥${G.tariffFlat} / 谷 ¥${G.tariffValley}）。`,Oe())}),e.querySelectorAll("[data-guard-field]").forEach(ie=>{ie.addEventListener("change",()=>{if(!F||T)return;const ce=ie.dataset.guardField;ce&&(q[ce]=ie.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!F||T||(fe=`控制保护参数已保存（温区 ${q.minTemp}–${q.maxTemp}°C ｜ 超时 ${q.readbackTimeoutSec}s）。`,Oe())}),e.querySelectorAll("[data-auto-wo]").forEach(ie=>{ie.addEventListener("change",()=>{if(!F)return;const ce=ie.dataset.autoWo;ce&&(E[ce]=ie.value),fe="超时自动派单配置已更新。",Oe()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(ie=>{ie.addEventListener("click",()=>{if(!F)return;const ce=ie.dataset.toggleAutowo;ce&&(E[ce]=!E[ce],fe="自动派单保护策略已更新。",Oe())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",ie=>{F&&(re.dailyDigestTime=ie.currentTarget.value,fe=`每日晨间简报发送时刻已更新为 ${re.dailyDigestTime}。`,Oe())}),e.querySelectorAll("[data-notify-key]").forEach(ie=>{ie.addEventListener("click",()=>{if(!F)return;const ce=ie.dataset.notifyKey;ce&&(re[ce]=!re[ce],fe="消息通知偏好已更新。",Oe())})}),e.querySelectorAll("[data-toggle-nr]").forEach(ie=>{ie.addEventListener("click",()=>{if(!F)return;const ce=Be.find(V=>V.id===ie.dataset.toggleNr);ce&&(ce.enabled=!ce.enabled,fe=`工作组「${ce.groupName}」的分流推送规则已${ce.enabled?"启用":"停用"}。`,Oe())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",ie=>{F&&(g=ie.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",ie=>{F&&($=ie.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!Me||!c)return;const ie=h,ce=c;be="";try{const V=await t.previewCalendarImpact(ce,g,$);if(ie!==h||c!==ce)return;b=V,Oe()}catch(V){if(ie!==h||c!==ce)return;be=V instanceof Error?V.message:String(V),Oe()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!F||!c||m!==c||I.projectId!==c)return;const ie=h,ce=c,V=I.calendar.version;be="";try{const _e=await t.saveWorkCalendar(ce,g,$,V);if(ie!==h||c!==ce)return;I={...I,calendar:{..._e,projectId:ce}},g=_e.workdayStart,$=_e.workdayEnd,fe=`工作时间配置已保存至 v${_e.version}（工作日 ${_e.workdayStart}–${_e.workdayEnd}）`,b=[],Oe()}catch(_e){if(ie!==h||c!==ce)return;be=_e instanceof Error?_e.message:String(_e),Oe()}}),e.querySelectorAll("[data-toggle-rule]").forEach(ie=>{ie.addEventListener("click",async()=>{if(!F||!c||m!==c||I.projectId!==c)return;const ce=ie.dataset.toggleRule,V=I.rules.find(L=>L.id===ce);if(!V)return;const _e=h,B=c;be="";try{if(await t.toggleRuntimeRule(ce,ie.dataset.ruleNext==="true",V.version),_e!==h||c!==B)return;const L=await t.getRuntimeSettings(B);if(_e!==h||c!==B)return;I={...L,projectId:B,calendar:{...L.calendar,projectId:B}},m=B,fe="策略状态与版本回执已更新。",Oe()}catch(L){if(_e!==h||c!==B)return;be=L instanceof Error?L.message:String(L),Oe()}})})}await Ie(c,!1)}const hr="pacom.web.sidebar.collapsed",ku=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Ci=[{id:"home",label:Ma.home,icon:"building-2"},{id:"analysis",label:Ma.analysis,icon:"chart-column"},{id:"alarms",label:Ma.alarms,icon:"triangle-alert"},{id:"scenes",label:Ma.scenes,icon:"sparkles"},{id:"settings",label:Ma.settings,icon:"settings-2"},{id:"deployment",label:Ma.deployment,icon:"network"}];function qi(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Ma,e)?e:"home"}function Ht(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Dn=new WeakMap;function Cu(e){Dn.get(e)?.()}async function qu(e,t,a,n,s,l){Dn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:r}=nd(t);let u=a;const y=new Map;let p=qi(),c=aa.persistent.getItem(hr)==="1";const m=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",h=window.matchMedia("(max-width: 850px)");let S=!1,f=!1,I=!1,g="",$=!1,C=!1,b=!1;Dn.set(e,()=>{b=!0,r(),Dn.delete(e)});function W(R){return u.orgId||u.orgName?[{id:u.orgId??"org-current",name:u.orgName??"当前机构",projectCount:R}]:u.scope.deploymentAccess==="project-directory"||R===0&&u.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:R}]}const U=()=>u.scope.deploymentAccess==="project-directory";let T=!U()&&i.listOrganizations?await i.listOrganizations().catch(()=>W(u.scope.allowedProjectIds.length)):W(u.scope.allowedProjectIds.length);if(b)return;let G=i.getActiveOrganizationId?.()||T[0]?.id||"",q="",E=!1,re=null,Be=0,fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function be(R){return u.scope.visibleModules.includes(R)}function Ie(){if(be(p))return;const R=Ci.find(H=>be(H.id));if(!R&&!be("account"))throw new Error("当前账号没有可访问的工作区。");p=R?.id??"account",history.replaceState(null,"","#"+p)}Ie();function De(){return T.find(R=>R.id===G)??T[0]??{id:u.orgId??"",name:u.orgName??"暂无机构信息",projectCount:0}}function Oe(R){if(i.mode==="demo"&&R.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const H=R.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ht(H)}</span>`}async function Me(R,H=F){if(!U()&&i.listOrganizations){const Z=await i.listOrganizations().catch(()=>W(R??u.scope.allowedProjectIds.length));if(H!==F||C||b)return;T=Z,G=i.getActiveOrganizationId?.()||T[0]?.id||""}else T=W(R??u.scope.allowedProjectIds.length),G=T[0]?.id??""}let F=0,N="loading",K=[],Q=[],Pe=new Map;async function Le(){if(C||b)return;const R=++F;N="loading";let H=!1;const Z=ue=>ue.catch(()=>(H=!0,[]));K=[],Q=[],Pe=new Map,fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const ue=Ra(await i.getSpatialTree(),u.scope);if(R!==F)return;const Ce=new Map(ue.projects.map(wt=>[wt.id,wt.name])),Ue=new Map(ue.buildings.map(wt=>[wt.id,[Ce.get(wt.projectId),wt.name].join(" / ")]));if(U()){const wt=(It,Dt,Xt,Qt,ua)=>({id:It,title:Dt,category:Xt,hash:"#deployment?sec="+Qt+"&scope="+encodeURIComponent(ua)});Q=[...ue.projects.map(It=>wt(It.id,It.name,"项目","projects","project:"+It.id)),...ue.buildings.map(It=>wt(It.id,Ue.get(It.id),"楼宇","buildings","building:"+It.projectId+":"+It.id)),...ue.floors.map(It=>{const Dt=ue.buildings.find(Xt=>Xt.id===It.buildingId);return wt(It.id,Ue.get(Dt.id)+" / "+It.name,"楼层","floors","floor:"+Dt.projectId+":"+Dt.id+":"+It.id)})];return}Q=[...ue.projects.map(wt=>({id:wt.id,title:wt.name,category:"项目",hash:"#home?project="+encodeURIComponent(wt.id)})),...ue.buildings.map(wt=>({id:wt.id,title:Ue.get(wt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(wt.id)})),...ue.floors.map(wt=>({id:wt.id,title:[Ue.get(wt.buildingId),wt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(wt.id)}))],ce(),await Me(ue.projects.length,R);const Ze=[],bt=[],$t=[],ut=[],Ve=new Map,zt=[];for(let wt=0;wt<ue.floors.length;wt+=6){if(R!==F)return;await Promise.all(ue.floors.slice(wt,wt+6).map(async It=>{const[Dt,Xt,Qt,ua]=await Promise.all([Z(i.getFloorDevices(It.id)),be("alarms")?Z(i.listAlarms(It.id)):[],be("alarms")?Z(i.listWorkOrders(It.id)):[],be("scenes")?Z(i.listScenes(It.id)):[]]),ea=ue.buildings.find(lt=>lt.id===It.buildingId),sa=[ue.projects.find(lt=>lt.id===ea?.projectId)?.name,ea?.name,It.name].filter(Boolean).join(" / ");if(be("deployment")){const lt="#deployment?sec=floors&floor="+encodeURIComponent(It.id);It.plan&&zt.push({id:It.id,title:sa+" · 楼层图",category:"图纸",hash:lt});for(const Xe of i.listFloorDocs?await Z(i.listFloorDocs(It.id)):[])zt.push({id:Xe.id,title:sa+" · "+Xe.name,category:Xe.category,hash:lt+"&tab=docs"})}for(const lt of Dt)lt.floorId===It.id&&(!u.scope.allowedZoneIds?.length||u.scope.allowedZoneIds.includes(lt.logicalZoneId??""))&&(Ze.push(lt),Ve.set(lt.id,sa));const ma=Ki(It.id,u.scope,Dt,Xt,Qt);bt.push(...ma.alarms),$t.push(...ma.orders);const st=new Set(Ze.map(lt=>lt.id));ut.push(...ua.filter(lt=>lt.floorId===It.id&&(!u.scope.allowedZoneIds?.length||lt.actions.every(Xe=>st.has(Xe.deviceId)))))}))}if(R!==F)return;K=zt.sort((wt,It)=>wt.title.localeCompare(It.title,"zh-CN",{numeric:!0})),Pe=Ve,fe={devices:Ze,zones:ue.zones,alarms:bt,workOrders:$t,scenes:ut},Be=bt.filter(wt=>wt.status==="active").length,O()}catch{H=!0}finally{R===F&&(N=H?"partial":"ready",ce())}}function Te(){const R=Ci.filter(Z=>be(Z.id));let H=!1;return R.map(Z=>`
        ${(Z.id==="settings"||Z.id==="deployment")&&!H?(H=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${Z.id}" data-route="${Z.id}" aria-current="${p===Z.id?"page":"false"}" aria-label="${Z.label}" title="${Z.label}">
          ${je(Z.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${Z.label}</span>
          ${Z.id==="alarms"&&Be>0?`<span class="pacom-nav-count" title="待处理告警 ${Be} 条">${Be}</span>`:""}
        </a>`).join("")}function ie(){const R=q.trim().toLowerCase(),H=Ci.filter(Ve=>be(Ve.id)),Z=R?H.filter(Ve=>Ve.label.toLowerCase().includes(R)).slice(0,4):H,ue=R?fe.devices.filter(Ve=>`${Ve.name} ${Ve.id} ${Ve.category} ${Pe.get(Ve.id)??""}`.toLowerCase().includes(R)).slice(0,5):fe.devices.slice(0,3),Ce=R?fe.zones.filter(Ve=>Ve.name.toLowerCase().includes(R)).slice(0,3):[],Ue=be("alarms")?R?fe.alarms.filter(Ve=>`${Ve.title} ${Ve.message} ${Ve.id}`.toLowerCase().includes(R)).slice(0,4):fe.alarms.filter(Ve=>Ve.status==="active").slice(0,2):[],Ze=be("alarms")?R?fe.workOrders.filter(Ve=>`${Ve.title} ${Ve.id}`.toLowerCase().includes(R)).slice(0,3):[]:[],bt=be("scenes")?R?fe.scenes.filter(Ve=>`${Ve.name} ${Ve.description}`.toLowerCase().includes(R)).slice(0,3):[]:[],$t=be("deployment")?R?K.filter(Ve=>`${Ve.title} ${Ve.category}`.toLowerCase().includes(R)).slice(0,4):K.slice(0,2):[],ut=[];if(R){const Ve=R.split(/\s+/),zt=Q.filter(wt=>Ve.every(It=>wt.title.toLowerCase().includes(It))).slice(0,6);zt.length&&ut.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+zt.map(wt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ht(wt.hash)}"><span>${Ht(wt.title)}</span><span class="pacom-badge pacom-badge--neutral">${wt.category}</span></button>`).join(""))}return ue.length&&ut.push(`<div class="pacom-search-group">${R?"设备（首页）":"常用设备直达"}</div>`+ue.map(Ve=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ve.floorId)}&amp;device=${encodeURIComponent(Ve.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ht(Ve.name)}<small class="pacom-row-sub" style="display:block">${Ht(Pe.get(Ve.id)??"")}</small></span><span class="pacom-badge ${Ve.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ve.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Ce.length&&ut.push('<div class="pacom-search-group">功能区</div>'+Ce.map(Ve=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ve.floorId)}&amp;zone=${encodeURIComponent(Ve.id)}"><span>${Ht(Ve.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Ue.length&&ut.push(`<div class="pacom-search-group">${R?"告警":"待处理告警"}</div>`+Ue.map(Ve=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ve.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ht(Ve.title)}</span><span class="pacom-badge pacom-badge--warning">${Ve.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ze.length&&ut.push('<div class="pacom-search-group">运维工单</div>'+Ze.map(Ve=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ve.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ht(Ve.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),bt.length&&ut.push('<div class="pacom-search-group">场景</div>'+bt.map(Ve=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ht(Ve.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),$t.length&&ut.push('<div class="pacom-search-group">图纸与工程文档</div>'+$t.map(Ve=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ve.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ht(Ve.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ht(Ve.category)}</span></button>`).join("")),Z.length&&ut.push('<div class="pacom-search-group">工作区</div>'+Z.map(Ve=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ve.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${je(Ve.icon,14)}${Ht(Ve.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),N!=="ready"&&ut.push(`<div class="pacom-nav-empty" role="status">${N==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),ut.length?ut.join(""):`<div class="pacom-nav-empty">未找到与「${Ht(q)}」匹配的设备、区域、告警、工单或图纸</div>`}function ce(){const R=e.querySelector('[data-role="cmd-body"]');if(!E||!R)return;const H=document.activeElement,Z=H&&R.contains(H)?H.dataset.searchHash:void 0;R.innerHTML=ie(),V(R),Z&&(R.querySelector(`[data-search-hash="${CSS.escape(Z)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function V(R){R.querySelectorAll("[data-search-hash]").forEach(H=>{H.addEventListener("click",()=>{const Z=H.dataset.searchHash||"#home";E=!1,q="",L(),S=!1,window.location.hash===Z?(p=qi(),ne(!0)):window.location.hash=Z})})}function _e(){E=!1,L();const R=h.matches&&!S?"mobile-menu-btn":"open-cmd";(re?.isConnected?re:e.querySelector(`[data-role="${R}"]`))?.focus(),re=null}function B(){const R=document.activeElement;re=R instanceof HTMLElement&&R!==document.body?R:null,f=!1,A(),E=!0,L()}function L(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!E)return;const R=document.createElement("div");R.className="pacom-cmd-scrim",R.dataset.role="cmd-scrim",R.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${je("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ht(q)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ie()}
        </div>
      </div>
    `,e.appendChild(R),R.addEventListener("click",ue=>{ue.target===R&&_e()});const H=R.querySelector('[data-role="cmd-input"]'),Z=R.querySelector('[data-role="cmd-body"]');Z&&V(Z),R.addEventListener("keydown",ue=>{if(ue.isComposing||ue.keyCode===229)return;const Ce=Array.from(R.querySelectorAll("[data-search-hash]")),Ue=Ce.indexOf(document.activeElement);if(Ce.length&&(ue.key==="ArrowDown"||ue.key==="ArrowUp"))ue.preventDefault(),Ce[ue.key==="ArrowDown"?(Ue+1)%Ce.length:Ue<=0?Ce.length-1:Ue-1]?.focus();else if(ue.key==="Tab"){const Ze=Ce.at(-1)??H;ue.shiftKey&&document.activeElement===H?(ue.preventDefault(),Ze?.focus()):!ue.shiftKey&&document.activeElement===Ze&&(ue.preventDefault(),H?.focus())}}),H?.focus(),H?.addEventListener("input",ue=>{q=ue.currentTarget.value,ce()})}function te(){return!U()&&u.role==="org_admin"&&!!i.createOrganization}function xe(){if(!f)return"";const R=u.displayName.slice(0,1)||"U",H=te();return`
      <div class="pacom-org-popover ${c?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${g?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ht(g)}</div>`:""}
        ${T.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':T.map(Z=>{const ue=Z.id===G;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${ue}" data-pop-org="${Ht(Z.id)}" ${$?"disabled":""}>
                    ${Oe(Z)}
                    <span class="pacom-pop-text">
                      <b>${Ht(Z.name)}</b>
                      <small>${Z.projectCount>0?`${Z.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${ue?je("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${H?I?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${$?"disabled":""}>创建</button>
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
          <span class="pacom-pop-avatar" aria-hidden="true">${Ht(R)}</span>
          <span class="pacom-pop-text">
            <b>${Ht(u.displayName)}</b>
            <small>${Ht(u.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${je("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let Se=null,Ge=0,D=null;function ee(){const R=e.querySelector(".pacom-skip-to-content");R&&(R.hidden=!D);const H=h.matches&&D?e.querySelector(".pacom-mobile-bar"):D;l?.(H)}function ae(R){R.target instanceof HTMLElement&&(D=R.target,ee())}function ge(){Ge++,D=null,ee(),Se?.(),Se=null}async function oe(R){ge(),p!=="deployment"&&y.clear();const H=Ge,Z=new Proxy(i,{get(Ce,Ue){const Ze=Reflect.get(Ce,Ue);if(typeof Ze!="function")return Ze;const bt=()=>{if(H!==Ge)throw new DOMException("工作区已关闭","AbortError")};return(...$t)=>{bt();const ut=Ze.apply(Ce,$t);return ut instanceof Promise?ut.then(Ve=>(bt(),Ve)):ut}}}),ue=Ce=>{H===Ge?Se=Ce??null:Ce?.()};Ie(),document.title=`${Ma[p]} ｜ PACOM Station`;try{switch(p){case"home":ue(await mu(R,Z,u));return;case"analysis":await Ld(R,Z,u);return;case"alarms":await vd(R,Z,u);return;case"scenes":ue(await wu(R,Z,u));return;case"settings":await xu(R,Z,u);return;case"deployment":ue(await lu(R,Z,u,De().name,Ce=>{H!==Ge||b||C||(u=Ce,s?.(Ce),O(),Le())},y));return;case"account":await dd(R,Z,u,Ce=>{H===Ge&&(u=Ce,s?.(Ce),O(),A())},ye);return}}catch(Ce){if(H===Ge)throw Ce}}async function ye(){f=!1,S=!1,E=!1,Ll(),k();try{await i.logout()}finally{window.location.hash="#login",n()}}function O(){const R=e.querySelector('[data-role="nav-list"]');if(!R)return;const H=document.activeElement,Z=H instanceof HTMLElement&&R.contains(H)?H.dataset.route:void 0;R.innerHTML=Te(),Z&&R.querySelector(`[data-route="${CSS.escape(Z)}"]`)?.focus({preventScroll:!0})}function A(){e.querySelector('[data-role="org-popover"]')?.remove();const R=e.querySelector('[data-role="org-menu-btn"]');if(R&&R.setAttribute("aria-expanded",String(f)),!f)return;const H=document.createElement("div");H.innerHTML=xe().trim();const Z=H.firstElementChild;Z&&(e.appendChild(Z),P())}async function me(R){if(!i.switchOrganization||$)return;$=!0,g="";const H=an();let Z=!1;C=!0,y.clear(),s?.(null),F++,ge(),r(),f=!1,E=!1,Be=0,K=[],Q=[],Pe.clear(),fe={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Ll();const ue=(Ue,Ze=!1)=>{b||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ht(Ue)}</p>${Ze?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Ce()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void ye()))},Ce=async()=>{ue("正在确认机构和访问范围…");try{const Ue=await i.getSession();if(b)return;if(!Ue){k(),window.location.hash="#login",n();return}if(Z&&(Ue.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==R)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ze,bt]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(b)return;u=Ue,s?.(Ue),T=bt??W(Ze.projects.length),G=Ue.orgId??i.getActiveOrganizationId?.()??"",$a({level:"all-projects"}),C=!1,$=!1,S=!1,I=!1,p="home",history.replaceState(null,"","#home"),await ne(!0),Le()}catch(Ue){ue(Ue instanceof Error?Ue.message:"机构权限加载失败。",!0)}};ue("正在切换机构…");try{await i.switchOrganization(R),Z=!0,b||await Ce()}catch(Ue){if(b)return;typeof Ue=="object"&&Ue!==null&&"status"in Ue&&Ue.status===403?(C=!1,$=!1,f=!0,g=Ue instanceof Error?Ue.message:"无权切换机构",s?.(u),$a(H),await ne(!0),Le()):ue(Ue instanceof Error?Ue.message:"未能确认机构切换结果。",!0)}}function P(){e.querySelectorAll("[data-pop-org]").forEach(R=>{R.addEventListener("click",()=>{const H=R.dataset.popOrg;if(H){if(H===G){f=!1,g="",A();return}me(H)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",R=>{R.stopPropagation(),g="",I=!I,A(),I&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async R=>{if(R.preventDefault(),!te()||!i.createOrganization||$)return;const H=new FormData(R.currentTarget),Z=String(H.get("orgName")??"").trim();if(!Z)return;$=!0,g="",A();let ue;try{ue=await i.createOrganization(Z)}catch(Ce){$=!1,g=Ce instanceof Error&&Ce.message.trim()?Ce.message.trim():"新建机构失败，请稍后重试。",A();return}$=!1,await me(ue.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(R=>{R.addEventListener("click",()=>{f=!1,I=!1,S=!1,p="account",window.location.hash==="#account"?ne(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{ye()})}async function ne(R){if(C||b)return;const H=e.querySelector('[data-role="main-stage"]');if(!R&&H){const ue=e.querySelector(".pacom-nav-rail");ue&&(ue.classList.toggle("is-collapsed",c&&!h.matches),ue.classList.toggle("is-mobile-open",S),ue.inert=h.matches&&!S);const Ce=e.querySelector('[data-role="mobile-scrim"]');Ce&&Ce.classList.toggle("is-open",S),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(S)),A();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${p}-content" hidden>跳至${p==="deployment"?"部署":Ma[p]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${S}" aria-label="打开导航菜单">
            ${je("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Ma[p]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ht(u.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${S?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${c&&!h.matches?"is-collapsed":""} ${S?"is-mobile-open":""}" aria-label="主导航" ${h.matches&&!S?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${ku}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${c?"展开侧栏":"收起侧栏"}" aria-label="${c?"展开侧栏":"收起侧栏"}">
              ${je("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${m}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${je("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${m}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Te()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${p==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${f}" aria-label="${Ht(De().name)}，机构与账户" title="${Ht(De().name)} ｜ ${Ht(u.displayName)}">
              ${Oe(De())}
              <span class="pacom-org-name">${Ht(De().name)}</span>
              ${je("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{c=!c,f=!1,aa.persistent.setItem(hr,c?"1":"0");const ue=e.querySelector(".pacom-nav-rail"),Ce=e.querySelector('[data-role="toggle-sidebar"]');ue&&ue.classList.toggle("is-collapsed",c),Ce&&(Ce.title=c?"展开侧栏":"收起侧栏",Ce.setAttribute("aria-label",Ce.title),Ce.innerHTML=je("panel-left",16)),A()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",B),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{S=!S,ne(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{S=!1,f=!1,ne(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",ue=>{ue.stopPropagation(),f=!f,f||(g=""),A()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",ue=>{if(ue.button!==0||ue.ctrlKey||ue.metaKey||ue.shiftKey||ue.altKey)return;const Ce=ue.target instanceof Element?ue.target.closest("a[data-route]"):null;Ce?.dataset.route===p&&(S&&Ce.hash!==window.location.hash||(ue.preventDefault(),S&&(S=!1,ne(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",ue=>{ue.preventDefault(),S&&(S=!1,ne(!1));const Ce=e.querySelector(".pacom-workspace-content");Ce&&(Ce.scrollTop=0,Ce.focus())}),A(),L();const Z=e.querySelector('[data-role="main-stage"]');Z&&await oe(Z)}const Fe=R=>{const H=R.target;f&&!H?.closest('[data-role="org-popover"]')&&!H?.closest('[data-role="org-menu-btn"]')&&(f=!1,g="",A())},pt=R=>{if(R.isComposing||R.keyCode===229||C||b)return;const H=(R.metaKey||R.ctrlKey)&&R.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){H&&R.preventDefault();return}if(H){R.preventDefault(),E?_e():B();return}R.key==="Escape"&&(E?(R.preventDefault(),R.stopImmediatePropagation(),_e()):f?(R.preventDefault(),R.stopImmediatePropagation(),f=!1,g="",A(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):S&&(R.preventDefault(),R.stopImmediatePropagation(),S=!1,ne(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Qe=()=>{if(C||b)return;r(),p=qi(),f=!1,S=!1,E=!1,ne(!0),Le()},it=()=>{S=!1,ee(),ne(!1)};function k(){b=!0,y.clear(),F++,ge(),r(),e.removeEventListener("pacom-workspace-header",ae),document.removeEventListener("click",Fe),document.removeEventListener("keydown",pt,!0),h.removeEventListener("change",it),window.removeEventListener("hashchange",Qe),Dn.get(e)===k&&Dn.delete(e)}Dn.set(e,k),e.addEventListener("pacom-workspace-header",ae),document.addEventListener("click",Fe),document.addEventListener("keydown",pt,!0),h.addEventListener("change",it),window.addEventListener("hashchange",Qe),await ne(!0),Le()}const Ya=["password","sms"];function Ai(e){return/^[^\s@]+@[^\s@]+$/.test(Rt(e))}function Mi(e){const t=Ks(e);return t==="cn"||t==="phone"}const Po=new WeakMap;function Au(e){Po.get(e)?.()}function Mu(e,t,a,n){Po.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),r=s.has("password-email"),u=r&&!l&&!i,y=l&&!r&&!i,p=Vc(s),c=p??"登录账号",m=typeof a=="function"?void 0:a.reconnect;let h=!1,S=!1;const f=(n?.prefillAccount??"").trim();let I=u&&!Ai(f)?"":f,g="",$=Mi(f)?f:"",C="",b=!1,W=(n?.notice??"").trim(),U={},T="",G=!1,q="",E=0,re=null,Be=0,fe=null,be=1,Ie="",De="",Oe="",Me="",F=!1,N=!1,K={},Q="",Pe=0,Le=null,Te=0,ie=null,ce=null,V=null,_e=null,B=!1;const L=ol(e);function te(H){H.key==="Escape"&&fe&&(H.preventDefault(),ne())}function xe(){E=0,re!==null&&(window.clearInterval(re),re=null)}function Se(){Pe=0,Le!==null&&(window.clearInterval(Le),Le=null)}function Ge(){ce?.(),ce=null,V?.(),V=null}function D(){B=!0,_e?.(),_e=null,Ge(),L.destroy(),xe(),Se(),document.removeEventListener("keydown",te),e.classList.remove("bare-login"),Po.get(e)===D&&Po.delete(e)}document.addEventListener("keydown",te),Po.set(e,D);function ee(H=60){xe(),E=H,re=window.setInterval(()=>{E-=1,E<=0&&xe();const Z=e.querySelector('[data-act="send-sms"]');Z&&(Z.disabled=E>0,Z.textContent=E>0?`${E} 秒后重发`:q?"重新获取":"获取验证码")},1e3)}function ae(H=60){Se(),Pe=H,Le=window.setInterval(()=>{Pe-=1,Pe<=0&&Se();const Z=e.querySelector('[data-act="reset-resend"]');Z&&(Z.disabled=Pe>0||N,Z.textContent=Pe>0?`${Pe} 秒后重发`:"重新获取")},1e3)}function ge(H){W=H.trim();const Z=e.querySelector('[data-role="login-notice"]');if(!W){Z?.remove();return}if(Z){const Ce=Z.querySelector("span");Ce&&(Ce.textContent=W);return}const ue=e.querySelector(".au-h1");ue&&ue.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${po}<span>${o(W)}</span></div>`)}function oe(){const H=e.querySelector("#au-login-ferr");if(H)if(T){H.hidden=!1;const Z=H.querySelector('[data-role="ferr-text"]');Z&&(Z.textContent=T)}else H.hidden=!0}function ye(H){const Z=e.querySelector(`.au-field[data-f="${H}"]`),ue=e.querySelector(`#au-${H}`),Ce=e.querySelector(`#au-${H}-err`),Ue=U[H]??"";Z?.classList.toggle("bad",!!Ue),ue?.setAttribute("aria-invalid",Ue?"true":"false"),Ce&&(Ce.textContent=Ue)}function O(H,Z){const ue=H.querySelector(`.au-field[data-f="${Z}"]`),Ce=H.querySelector(`#au-${Z}`),Ue=H.querySelector(`#au-${Z}-err`),Ze=K[Z]??"";ue?.classList.toggle("bad",!!Ze),Ce?.setAttribute("aria-invalid",Ze?"true":"false"),Ue&&(Ue.textContent=Ze)}function A(H){const Z=H.querySelector("#au-rs-ferr");if(Z)if(Q){Z.hidden=!1;const ue=Z.querySelector('[data-role="rs-ferr-text"]');ue&&(ue.textContent=Q)}else Z.hidden=!0}function me(){const H=e.querySelector('form[data-form="login"] fieldset'),Z=e.querySelector('form[data-form="login"] button[type="submit"]');H&&(H.disabled=G),Z&&(Z.disabled=G,Z.innerHTML=G?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function P(H,Z){L.close(),ie=Z??(document.activeElement instanceof HTMLElement?document.activeElement:null),fe=H,Qe(),H==="reset"?e.querySelector(be===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ne(H=!0){if(!fe)return;L.close(),fe=null,Te+=1,N=!1,Se(),Ge(),Qe();const Z=ie;ie=null,H&&Z&&document.contains(Z)&&Z.focus({preventScroll:!0})}function Fe(H){const Z=H?"au-account-scrim is-no-anim":"au-account-scrim";if(be===1){const Ce=Ie.trim().length>0&&!N;return`
        <div class="${Z}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Zo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":_s["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${N?"disabled":""}>
                  <div class="au-field ${K.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ie)}" aria-invalid="${K.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(K.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${Q?"":"hidden"}>
                    ${mn}
                    <span data-role="rs-ferr-text">${o(Q)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Ce?"":"disabled"}>
                ${N?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${Z}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Zo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${po}<span>如该账户已注册，验证码已发送至 ${o(De)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${N?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${N?"disabled":""}>
                <div class="au-field ${K.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Oe)}" aria-invalid="${K.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${Pe>0||N?"disabled":""}>
                      ${Pe>0?`${Pe} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(K.rs_code??"")}</p>
                </div>

                <div class="au-field ${K.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${co("au-rs-pwd-info","设置新密码说明",Vi)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${F?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Me)}" aria-invalid="${K.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${F?"隐藏密码":"显示密码"}">
                      ${F?bn:vn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(K.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${Q?"":"hidden"}>
                  ${mn}
                  <span data-role="rs-ferr-text">${o(Q)}</span>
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
    `}function pt(H){return fe?fe==="reset"?Fe(H):fe==="contact"?oc():"":""}function Qe(){const H=e.querySelector('[data-role="modal-host"]');if(!H)return;const Z=H.childElementCount>0;if(Ge(),L.close(),H.innerHTML=pt(Z),!fe)return;ce=rc(H.querySelector(".au-account-dlg")),V=lc(H),H.querySelectorAll('[data-act="close-modal"]').forEach(bt=>{bt.addEventListener("click",()=>ne())}),H.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",bt=>{bt.target===bt.currentTarget&&ne()});const ue=H.querySelector("#au-rs_id"),Ce=H.querySelector('[data-role="reset-submit"]');ue?.addEventListener("input",()=>{Ie=ue.value,Ce&&(Ce.disabled=Ie.trim().length===0||N),(K.rs_id||Q)&&(delete K.rs_id,Q="",O(H,"rs_id"),A(H))}),H.querySelector("#au-reset-form")?.addEventListener("submit",async bt=>{if(bt.preventDefault(),N)return;K={},Q="";const $t=Rt(ue?.value??Ie);Ie=$t;const ut=qs($t);if(ut){K.rs_id=ut,O(H,"rs_id"),ue?.focus({preventScroll:!0});return}const Ve=++Te;N=!0,Qe();try{const zt=await t.sendVerificationCode({target:$t,purpose:"reset"});if(B||fe!=="reset"||Ve!==Te)return;N=!1,De=zt.maskedTarget||fn($t),Oe="",Me="",K={},Q="",be=2,ae(zt.cooldownSeconds||60),Qe(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(zt){if(B||fe!=="reset"||Ve!==Te)return;N=!1,Q=zt instanceof Error?zt.message:"暂时无法发送验证码，请稍后再试。",Qe(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),H.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{N||(Te+=1,Se(),be=1,Oe="",Me="",K={},Q="",Qe(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Ue=H.querySelector("#au-rs_code"),Ze=H.querySelector("#au-rs_pwd");Ue?.addEventListener("input",()=>{Oe=Ue.value.replace(/\D/g,"").slice(0,6),Ue.value=Oe,(K.rs_code||Q)&&(delete K.rs_code,Q="",O(H,"rs_code"),A(H))}),Ze?.addEventListener("input",()=>{Me=Ze.value,(K.rs_pwd||Q)&&(delete K.rs_pwd,Q="",O(H,"rs_pwd"),A(H))}),H.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",bt=>{F=!F;const $t=bt.currentTarget;if(Ze){const ut=Ze.selectionStart,Ve=Ze.selectionEnd;Ze.type=F?"text":"password",Ze.focus({preventScroll:!0}),ut!==null&&Ve!==null&&Ze.setSelectionRange(ut,Ve)}$t.setAttribute("aria-label",F?"隐藏密码":"显示密码"),$t.innerHTML=F?bn:vn}),H.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(Pe>0||N)return;const bt=Rt(Ie),$t=++Te,ut=H.querySelector('[data-act="reset-resend"]');ut&&(ut.disabled=!0,ut.textContent="发送中…"),Q="",A(H);try{const Ve=await t.sendVerificationCode({target:bt,purpose:"reset"});if(B||fe!=="reset"||be!==2||$t!==Te)return;De=Ve.maskedTarget||fn(bt),ae(Ve.cooldownSeconds||60),ut&&(ut.disabled=!0,ut.textContent=`${Pe} 秒后重发`),Ue?.focus({preventScroll:!0})}catch(Ve){if(B||fe!=="reset"||be!==2||$t!==Te)return;ut&&(ut.disabled=!1,ut.textContent="重新获取"),Q=Ve instanceof Error?Ve.message:"暂时无法发送验证码，请稍后再试。",A(H)}}),H.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async bt=>{if(bt.preventDefault(),N)return;K={},Q="",/^\d{6}$/.test(Oe.trim())||(K.rs_code="请输入 6 位验证码");const $t=Zi(Me);if($t&&(K.rs_pwd=$t),O(H,"rs_code"),O(H,"rs_pwd"),A(H),Object.keys(K).length>0){const Ve=Object.keys(K)[0];H.querySelector(`#au-${Ve}`)?.focus({preventScroll:!0});return}const ut=Rt(Ie);N=!0,Qe();try{if(await t.confirmPasswordReset({account:ut,verificationCode:Oe.trim(),newPassword:Me}),B)return;ne(!1),I=u&&!Ai(ut)?"":ut,g="",Mi(ut)&&($=ut),T="",U={},h?k("password",!1):(it(),oe()),ge("密码已重置，请使用新密码登录"),e.querySelector(I?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(Ve){if(B||fe!=="reset")return;N=!1,Q=Ve instanceof Error?Ve.message:"验证码不正确或已过期，请检查后重试。",Qe(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function it(){L.close();const H=`
      <span data-role="login-novcode-wrap" ${q?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,Z=h?`
        <div class="au-field ${U.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o($)}" aria-invalid="${U.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${E>0?"disabled":""}>
              ${E>0?`${E} 秒后重发`:q?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(U.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!m?_s["sms-login"]:q?`验证码已发送至 ${o(q)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${U.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${c}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${u?"email":y?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(I)}" aria-invalid="${U.id?"true":"false"}" />
          </div>
          ${p?"":`<p class="au-hint" role="status">${Uc}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(U.id??"")}</p>
        </div>
      `,ue=h?`
        <div class="au-field ${U.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${H}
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
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${S?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(g)}" aria-invalid="${U.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${S?"隐藏密码":"显示密码"}">
              ${S?bn:vn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(U.pwd??"")}</p>
        </div>
      `,Ce=e.querySelector('[data-role="fields-host"]');if(Ce){if(Ce.setAttribute("aria-labelledby",h?"au-tab-sms":"au-tab-password"),Ce.innerHTML=`${Z}${ue}`,m){Ce.querySelectorAll("input").forEach(Ue=>{Ue.readOnly=!0}),Ce.querySelectorAll("button").forEach(Ue=>{Ue.disabled=!0});return}R(Ce)}}function k(H,Z=!1){const ue=H==="sms";h===ue||G||(ue&&!$.trim()&&Mi(I)?$=I.trim():!ue&&l&&!I.trim()&&$.trim()&&(I=$.trim()),h=ue,U={},T="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Ce=>{const Ue=Ce.dataset.mode===H;Ce.setAttribute("aria-selected",String(Ue)),Ce.tabIndex=Ue?0:-1,Ue&&Z&&Ce.focus({preventScroll:!0})}),ho(e),it(),oe(),Z||(h?q?e.querySelector("#au-scode")?.focus({preventScroll:!0}):$.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(I.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function R(H){const Z=H.querySelector("#au-id"),ue=H.querySelector("#au-pwd"),Ce=H.querySelector("#au-sphone"),Ue=H.querySelector("#au-scode");Z?.addEventListener("input",()=>{I=Z.value,(U.id||T)&&(delete U.id,T="",ye("id"),oe())}),ue?.addEventListener("input",()=>{g=ue.value,(U.pwd||T)&&(delete U.pwd,T="",ye("pwd"),oe())}),Ce?.addEventListener("input",()=>{if($=Ce.value,Be+=1,q||E>0){q="",xe();const Ze=H.querySelector("#au-sphone-hint");Ze&&(Ze.textContent="");const bt=H.querySelector('[data-role="login-novcode-wrap"]');bt&&(bt.hidden=!0),L.close();const $t=H.querySelector('[data-act="send-sms"]');$t&&($t.disabled=!1,$t.textContent="获取验证码")}(U.sphone||T)&&(delete U.sphone,T="",ye("sphone"),oe())}),Ue?.addEventListener("input",()=>{C=Ue.value.replace(/\D/g,"").slice(0,6),Ue.value=C,(U.scode||T)&&(delete U.scode,T="",ye("scode"),oe())}),H.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ze=>{S=!S;const bt=Ze.currentTarget,$t=H.querySelector("#au-pwd");if($t){const ut=$t.selectionStart,Ve=$t.selectionEnd;$t.type=S?"text":"password",$t.focus({preventScroll:!0}),ut!==null&&Ve!==null&&$t.setSelectionRange(ut,Ve)}bt.setAttribute("aria-label",S?"隐藏密码":"显示密码"),bt.innerHTML=S?bn:vn}),H.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ze=Ja($);if(Ze){U={...U,sphone:Ze},ye("sphone"),H.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete U.sphone,ye("sphone");const bt=Rt($),$t=++Be,ut=H.querySelector('[data-act="send-sms"]');ut&&(ut.disabled=!0,ut.textContent="发送中…");try{const Ve=await t.sendVerificationCode({target:bt,purpose:"login"});if(B||$t!==Be||Rt($)!==bt)return;q=Ve.maskedTarget||fn(bt);const zt=H.querySelector("#au-sphone-hint");zt&&(zt.textContent=`验证码已发送至 ${q}`);const wt=H.querySelector('[data-role="login-novcode-wrap"]');wt&&(wt.hidden=!1),ee(Ve.cooldownSeconds||60),ut&&(ut.disabled=!0,ut.textContent=`${E} 秒后重发`),H.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(Ve){if(B||$t!==Be||Rt($)!==bt)return;ut&&(ut.disabled=!1,ut.textContent=q?"重新获取":"获取验证码"),T=Ve instanceof Error?Ve.message:"暂时无法发送验证码，请稍后再试。",oe()}}),H.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ze=>{be=1,Ie=(h?$:I).trim(),De="",Oe="",Me="",F=!1,N=!1,K={},Q="",Se(),P("reset",Ze.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Qr}</div>
            <h1 class="au-h1">登录</h1>
            ${m?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${po}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${W?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${po}<span>${o(W)}</span></div>`:""}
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
        ${nc()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,m&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",m,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",H=>{b=H.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async H=>{if(H.preventDefault(),!(G||typeof a!="function")){if(U={},T="",h){const Z=Ja($);Z&&(U.sphone=Z),/^\d{6}$/.test(C.trim())||(U.scode="请输入 6 位验证码"),ye("sphone"),ye("scode")}else{if(!I.trim())U.id="请输入"+c;else if(u&&!Ai(I))U.id="请输入有效的电子邮箱";else if(y){const Z=Ja(I);Z&&(U.id=Z)}g||(U.pwd="请输入密码"),ye("id"),ye("pwd")}if(oe(),Object.keys(U).length>0){const Z=Object.keys(U)[0];e.querySelector(`#au-${Z}`)?.focus({preventScroll:!0});return}G=!0,me();try{const Z=await t.login({method:h?"sms":"password",account:Rt(h?$:I),...h?{smsCode:C.trim()}:{password:g},rememberMe:b});if(B)return;D(),a(Z)}catch(Z){if(B)return;G=!1,T=Z instanceof Error?Z.message:h?"验证码不正确或已过期":"账户或密码不正确",me(),oe()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{m||(n?.onOpenRegister?(D(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(H=>{H.addEventListener("click",()=>{const Z=H.dataset.mode;Z&&k(Z,!1)}),H.addEventListener("keydown",Z=>{const ue=h?"sms":"password",Ce=Ya.indexOf(ue);Z.key==="ArrowRight"?(Z.preventDefault(),k(Ya[(Ce+1)%Ya.length],!0)):Z.key==="ArrowLeft"?(Z.preventDefault(),k(Ya[(Ce-1+Ya.length)%Ya.length],!0)):Z.key==="Home"?(Z.preventDefault(),k(Ya[0],!0)):Z.key==="End"&&(Z.preventDefault(),k(Ya[Ya.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",H=>{P("contact",H.currentTarget)}),it(),ho(e),_e=ic(e),I.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const _i="请阅读并同意《隐私保护声明》和《使用条款》。",Xa=["join","apply"],_n=1e3,io=50,js=60,yr=110,To=new WeakMap;function Iu(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(Mo,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function _u(e){To.get(e)?.()}function Fu(e,t,a){To.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,r=null,u=null,y=null,p=a.initialJoinReceipt??null,c=a.initialApplyReceipt??null,m="",h=!1,S=null;const f=(a.inviteToken??"").trim(),I=!!(a.isInviteRoute||f),g=a.currentSession??null;let $=!1,C=null,b=null,W="",U="",T="",G="",q=0,E=null,re=0,Be="",fe=!1,be=!1,Ie=Nl(a.prefillCode??""),De="",Oe=!1,Me=0,F="",N="",K="",Q="",Pe="",Le=!1,Te=!1,ie="",ce=0,V=null,_e=0,B="",L="",te="",xe="",Se="",Ge="",D="",ee="",ae="",ge=!1,oe="",ye=0,O=null,A=0,me=null,P={},ne="",Fe=!1;const pt=ol(e);function Qe(w){w.key==="Escape"&&l&&(w.preventDefault(),ut())}function it(){ce=0,V!==null&&(window.clearInterval(V),V=null)}function k(){ye=0,O!==null&&(window.clearInterval(O),O=null)}function R(){q=0,E!==null&&(window.clearInterval(E),E=null)}function H(){u?.(),u=null,y?.(),y=null}function Z(){n=!0,S?.(),S=null,H(),pt.destroy(),it(),k(),R(),me!==null&&(window.clearTimeout(me),me=null),document.removeEventListener("keydown",Qe),e.classList.remove("bare-login"),To.get(e)===Z&&To.delete(e)}document.addEventListener("keydown",Qe),To.set(e,Z);function ue(w){it(),ce=w,V=window.setInterval(()=>{ce-=1,ce<=0&&it();const _=e.querySelector('[data-act="jn-send-code"]');_&&(_.disabled=ce>0,_.textContent=ce>0?`${ce} 秒后重发`:ie?"重新获取":"获取验证码")},1e3)}function Ce(w){k(),ye=w,O=window.setInterval(()=>{ye-=1,ye<=0&&k();const _=e.querySelector('[data-act="ap-send-code"]');_&&(_.disabled=ye>0,_.textContent=ye>0?`${ye} 秒后重发`:oe?"重新获取":"获取验证码")},1e3)}function Ue(){const w=e.querySelector("#au-reg-ferr");if(w)if(ne){w.hidden=!1;const _=w.querySelector('[data-role="ferr-text"]');_&&(_.textContent=ne)}else w.hidden=!0}function Ze(w){const _=e.querySelector(`.au-field[data-f="${w}"]`),Y=e.querySelector(`#au-${w}`),de=e.querySelector(`#au-${w}-err`),he=P[w]??"";_?.classList.toggle("bad",!!he),Y?.setAttribute("aria-invalid",he?"true":"false"),de&&(de.textContent=he)}function bt(w,_){const Y=e.querySelector("form[data-reg-form] fieldset"),de=e.querySelector('form[data-reg-form] button[type="submit"]');Y&&(Y.disabled=Fe),de&&(de.disabled=Fe,de.innerHTML=Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${o(w)}</span>`:`<span>${o(_)}</span>`)}function $t(w,_){pt.close(),i=_??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=w,wt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ut(){if(!l)return;l=null,r=null,H(),wt();const w=i;i=null,w&&document.contains(w)&&w.focus({preventScroll:!0})}function Ve(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Zo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Ul()}。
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
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Zo}</button>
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
    `}function wt(){const w=e.querySelector('[data-role="modal-host"]');if(w){if(H(),!l){w.innerHTML="";return}w.innerHTML=l==="contact"?oc():l==="withdraw_confirm"?zt():Ve(),u=rc(w.querySelector(".au-account-dlg")),y=lc(w),w.querySelectorAll('[data-act="close-modal"]').forEach(_=>{_.addEventListener("click",()=>ut())}),w.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",_=>{_.target===_.currentTarget&&ut()}),w.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const _=r;r=null,l=null,H(),wt(),_?.()}),w.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!p||!t.withdrawJoinApplication||h)){l=null,H(),wt(),h=!0,ne="",ve();try{if(await t.withdrawJoinApplication(p.requestId,p.withdrawToken),n)return;h=!1,p=null,Q="",ie="",_e+=1,it(),m="申请已撤回，修改信息并重新验证后即可再次提交。",ve()}catch(_){if(n)return;h=!1,ne=_ instanceof Error?_.message:"暂时无法撤回申请，请稍后再试。",ve()}}})}}function It(w,_,Y,de){return`
      <div class="au-field au-consent-field ${P[de]?"bad":""}" data-f="${de}">
        <div class="au-check au-consent-row">
          <input id="${w}" type="checkbox" name="${_}" aria-labelledby="${w}-text" aria-describedby="au-${de}-err" ${Y?"checked":""} aria-invalid="${P[de]?"true":"false"}" />
          <span class="au-consent-text" id="${w}-text">
            <label class="au-consent-label" for="${w}">我已阅读并同意 PACOM </label>${Ul()}
          </span>
        </div>
        <p class="au-err" id="au-${de}-err" aria-live="polite">${o(P[de]??"")}</p>
      </div>
    `}async function Dt(w){const _=w.replace(/\D/g,"");if(_.length!==9){De="",Oe=!1,Xt();return}const Y=++Me;Oe=!0,De="",Xt();try{const de=await t.resolveInviteCode(_);if(n||Y!==Me)return;Oe=!1,de.valid&&de.organizationName?(De=de.organizationName,delete P.jn_code):(De="",P.jn_code=de.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ze("jn_code"),Xt()}catch(de){if(n||Y!==Me)return;Oe=!1,De="",P.jn_code=de instanceof Error?de.message:"暂时无法核验邀请码，请稍后再试。",Ze("jn_code"),Xt()}}function Xt(){const w=e.querySelector('[data-role="jn-code-match"]'),_=e.querySelector('[data-role="jn-nocode-wrap"]');w&&(De?(w.hidden=!1,w.innerHTML=`${Bl}<span>目标机构：${o(De)}</span>`):(w.hidden=!0,w.innerHTML="")),_&&(_.hidden=!!De)}function Qt(){const w=`
      <span data-role="jn-nocode-wrap" ${De?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,_=`
      <span data-role="jn-novcode-wrap" ${ie?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${m?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${po}<span>${o(m)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${Fe?"disabled":""}>
          <div class="au-field ${P.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${w}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ie)}" aria-invalid="${P.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${De?"":"hidden"}>
              ${De?`${Bl}<span>目标机构：${o(De)}</span>`:""}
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
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(N)}" aria-invalid="${P.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(P.jn_dept??"")}</p>
          </div>

          <div class="au-field ${P.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(K)}" aria-invalid="${P.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ce>0?"disabled":""}>
                ${ce>0?`${ce} 秒后重发`:ie?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(P.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${ie?`验证码已发送至 ${o(ie)}`:""}</p>
          </div>

          <div class="au-field ${P.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${_}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Q)}" aria-invalid="${P.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(P.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${P.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${co("au-jn-pwd-info","设置密码说明",Vi)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Le?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Pe)}" aria-invalid="${P.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Le?"隐藏密码":"显示密码"}">
                ${Le?bn:vn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(P.jn_pwd??"")}</p>
          </div>

          ${It("au-jn_consent","jn_consent",Te,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
            ${mn}
            <span data-role="ferr-text">${o(ne)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function ua(){const w=Ol(L),_=Ba(ae),Y=_>=_n*.8?`${_} / ${_n}`:"",de=`
      <span data-role="ap-novcode-wrap" ${oe?"":"hidden"}>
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
                ${co("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(B)}" aria-invalid="${P.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(P.ap_org??"")}</p>
          </div>

          <div class="au-field ${P.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${L?"":"is-placeholder"}" aria-label="省份" aria-invalid="${P.ap_region?"true":"false"}">
                  <option value="" ${L?"":"selected"}>省份</option>
                  ${tc.map(([he])=>`<option value="${o(he)}" ${L===he?"selected":""}>${o(he)}</option>`).join("")}
                </select>
                ${Rl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${te?"":"is-placeholder"}" aria-label="城市" ${L?"":"disabled"} aria-invalid="${P.ap_region?"true":"false"}">
                  <option value="" ${te?"":"selected"}>城市</option>
                  ${w.map(he=>`<option value="${o(he)}" ${te===he?"selected":""}>${o(he)}</option>`).join("")}
                </select>
                ${Rl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(P.ap_region??"")}</p>
          </div>

          <div class="au-field ${P.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(xe)}" aria-invalid="${P.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(P.ap_name??"")}</p>
          </div>

          <div class="au-field ${P.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(Se)}" aria-invalid="${P.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(P.ap_dept??"")}</p>
          </div>

          <div class="au-field ${P.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${co("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ge)}" aria-invalid="${P.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(P.ap_email??"")}</p>
          </div>

          <div class="au-field ${P.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(D)}" aria-invalid="${P.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${ye>0?"disabled":""}>
                ${ye>0?`${ye} 秒后重发`:oe?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(P.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${oe?`验证码已发送至 ${o(oe)}`:""}</p>
          </div>

          <div class="au-field ${P.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${de}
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
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${Y?"":"hidden"}>${o(Y)}</p>
          </div>

          ${It("au-ap_consent","ap_consent",ge,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
            ${mn}
            <span data-role="ferr-text">${o(ne)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function ea(){const w=qs(K);if(w){P.jn_account=w,Ze("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete P.jn_account,Ze("jn_account");const _=Rt(K),Y=++_e,de=e.querySelector('[data-act="jn-send-code"]');de&&(de.disabled=!0,de.textContent="发送中…");try{const he=await t.sendVerificationCode({target:_,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||Y!==_e||Rt(K)!==_)return;ie=he.maskedTarget||fn(_);const ke=e.querySelector("#au-jn_account-hint");ke&&(ke.textContent=`验证码已发送至 ${ie}`);const He=e.querySelector('[data-role="jn-novcode-wrap"]');He&&(He.hidden=!1),ue(he.cooldownSeconds||60),de&&(de.disabled=!0,de.textContent=`${ce} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(he){if(n||Y!==_e||Rt(K)!==_)return;de&&(de.disabled=!1,de.textContent=ie?"重新获取":"获取验证码"),ne=he instanceof Error?he.message:"暂时无法发送验证码，请稍后再试。",Ue()}}async function sa(){const w=Ja(D);if(w){P.ap_phone=w,Ze("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete P.ap_phone,Ze("ap_phone");const _=Rt(D),Y=++A,de=e.querySelector('[data-act="ap-send-code"]');de&&(de.disabled=!0,de.textContent="发送中…");try{const he=await t.sendVerificationCode({target:_,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||Y!==A||Rt(D)!==_)return;oe=he.maskedTarget||fn(_);const ke=e.querySelector("#au-ap_phone-hint");ke&&(ke.textContent=`验证码已发送至 ${oe}`);const He=e.querySelector('[data-role="ap-novcode-wrap"]');He&&(He.hidden=!1),Ce(he.cooldownSeconds||60),de&&(de.disabled=!0,de.textContent=`${ye} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(he){if(n||Y!==A||Rt(D)!==_)return;de&&(de.disabled=!1,de.textContent=oe?"重新获取":"获取验证码"),ne=he instanceof Error?he.message:"暂时无法发送验证码，请稍后再试。",Ue()}}function ma(w){const _=w.querySelector("#au-jn_code"),Y=w.querySelector("#au-jn_name"),de=w.querySelector("#au-jn_dept"),he=w.querySelector("#au-jn_account"),ke=w.querySelector("#au-jn_vcode"),He=w.querySelector("#au-jn_pwd"),dt=w.querySelector("#au-jn_consent");_?.addEventListener("input",()=>{Ie=Nl(_.value),_.value=Ie,(P.jn_code||ne)&&(delete P.jn_code,ne="",Ze("jn_code"),Ue()),Dt(Ie)}),Y?.addEventListener("input",()=>{F=Y.value,(P.jn_name||ne)&&(delete P.jn_name,ne="",Ze("jn_name"),Ue())}),de?.addEventListener("input",()=>{N=de.value,P.jn_dept&&(delete P.jn_dept,Ze("jn_dept"))}),he?.addEventListener("input",()=>{if(K=he.value,_e+=1,ie||ce>0){ie="",it();const ft=w.querySelector("#au-jn_account-hint");ft&&(ft.textContent="");const nt=w.querySelector('[data-role="jn-novcode-wrap"]');nt&&(nt.hidden=!0),pt.close();const we=w.querySelector('[data-act="jn-send-code"]');we&&(we.disabled=!1,we.textContent="获取验证码")}(P.jn_account||ne)&&(delete P.jn_account,ne="",Ze("jn_account"),Ue())}),ke?.addEventListener("input",()=>{Q=ke.value.replace(/\D/g,"").slice(0,6),ke.value=Q,(P.jn_vcode||ne)&&(delete P.jn_vcode,ne="",Ze("jn_vcode"),Ue())}),He?.addEventListener("input",()=>{Pe=He.value,(P.jn_pwd||ne)&&(delete P.jn_pwd,ne="",Ze("jn_pwd"),Ue())}),dt?.addEventListener("change",()=>{Te=dt.checked,Te&&P.jn_consent&&(delete P.jn_consent,Ze("jn_consent"))}),w.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",ft=>{Le=!Le;const nt=ft.currentTarget;if(He){const we=He.selectionStart,rt=He.selectionEnd;He.type=Le?"text":"password",He.focus({preventScroll:!0}),we!==null&&rt!==null&&He.setSelectionRange(we,rt)}nt.setAttribute("aria-label",Le?"隐藏密码":"显示密码"),nt.innerHTML=Le?bn:vn}),w.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",ft=>{const nt=qs(K);if(nt){P.jn_account=nt,Ze("jn_account"),he?.focus({preventScroll:!0});return}if(!Te){r=()=>{Te=!0,dt&&(dt.checked=!0),delete P.jn_consent,Ze("jn_consent"),ea()},$t("consent_ask",ft.currentTarget);return}ea()}),w.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async ft=>{if(ft.preventDefault(),Fe)return;P={},ne="",m&&(m="",w.querySelector('[data-role="jn-form-notice"]')?.remove());const nt=Ie.replace(/\D/g,"");if(nt.length!==9)P.jn_code="请输入 9 位机构邀请码";else if(!De){const tt=++Me;Oe=!0;try{const kt=await t.resolveInviteCode(nt);if(n||tt!==Me)return;Oe=!1,kt.valid&&kt.organizationName?(De=kt.organizationName,Xt()):P.jn_code=kt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(kt){if(n||tt!==Me)return;Oe=!1,P.jn_code=kt instanceof Error?kt.message:"暂时无法核验邀请码，请稍后再试。"}}F.trim()?Ba(F.trim())>io&&(P.jn_name=`姓名不超过 ${io} 个字`):P.jn_name="请输入姓名",Ba(N.trim())>js&&(P.jn_dept=`部门 / 职务不超过 ${js} 个字`);const we=qs(K);we&&(P.jn_account=we),/^\d{6}$/.test(Q.trim())||(P.jn_vcode="请输入 6 位验证码");const rt=Zi(Pe);rt&&(P.jn_pwd=rt),Te||(P.jn_consent=_i);for(const tt of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ze(tt);if(Ue(),Object.keys(P).length>0){const tt=Object.keys(P)[0];w.querySelector(`#au-${tt}`)?.focus({preventScroll:!0});return}Fe=!0,bt("正在提交…","注册并申请加入");try{if(p=await t.registerAndJoin({inviteCode:nt,displayName:F.trim(),departmentTitle:N.trim()||void 0,account:Rt(K),verificationCode:Q.trim(),password:Pe,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,ve()}catch(tt){if(n)return;Fe=!1,ne=tt instanceof Error?tt.message:"暂时无法提交申请，请稍后再试。",bt("正在提交…","注册并申请加入"),Ue()}})}function st(w){sc(w);const _=w.querySelector("#au-ap_org"),Y=w.querySelector("#au-ap_prov"),de=w.querySelector("#au-ap_city"),he=w.querySelector("#au-ap_name"),ke=w.querySelector("#au-ap_dept"),He=w.querySelector("#au-ap_email"),dt=w.querySelector("#au-ap_phone"),ft=w.querySelector("#au-ap_sms"),nt=w.querySelector("#au-ap_overview"),we=w.querySelector("#au-ap_overview-count"),rt=w.querySelector("#au-ap_consent");_?.addEventListener("input",()=>{B=_.value,(P.ap_org||ne)&&(delete P.ap_org,ne="",Ze("ap_org"),Ue())}),Y?.addEventListener("change",()=>{L=Y.value,Y.classList.toggle("is-placeholder",!L);const tt=Ol(L);te=tt.length===1?tt[0]:"",de&&(de.disabled=!L,de.innerHTML=`<option value="" ${te?"":"selected"}>城市</option>`+tt.map(kt=>`<option value="${o(kt)}" ${te===kt?"selected":""}>${o(kt)}</option>`).join(""),de.classList.toggle("is-placeholder",!te)),L&&te&&P.ap_region&&(delete P.ap_region,Ze("ap_region"))}),de?.addEventListener("change",()=>{te=de.value,de.classList.toggle("is-placeholder",!te),L&&te&&P.ap_region&&(delete P.ap_region,Ze("ap_region"))}),he?.addEventListener("input",()=>{xe=he.value,(P.ap_name||ne)&&(delete P.ap_name,ne="",Ze("ap_name"),Ue())}),ke?.addEventListener("input",()=>{Se=ke.value,P.ap_dept&&(delete P.ap_dept,Ze("ap_dept"))}),He?.addEventListener("input",()=>{Ge=He.value,(P.ap_email||ne)&&(delete P.ap_email,ne="",Ze("ap_email"),Ue())}),dt?.addEventListener("input",()=>{if(D=dt.value,A+=1,oe||ye>0){oe="",k();const tt=w.querySelector("#au-ap_phone-hint");tt&&(tt.textContent="");const kt=w.querySelector('[data-role="ap-novcode-wrap"]');kt&&(kt.hidden=!0),pt.close();const qt=w.querySelector('[data-act="ap-send-code"]');qt&&(qt.disabled=!1,qt.textContent="获取验证码")}(P.ap_phone||ne)&&(delete P.ap_phone,ne="",Ze("ap_phone"),Ue())}),ft?.addEventListener("input",()=>{ee=ft.value.replace(/\D/g,"").slice(0,6),ft.value=ee,(P.ap_sms||ne)&&(delete P.ap_sms,ne="",Ze("ap_sms"),Ue())}),nt?.addEventListener("input",()=>{ae=nt.value;const tt=Ba(ae);we&&(tt>=_n*.8?(we.textContent=`${tt} / ${_n}`,we.hidden=!1):we.hidden=!0),P.ap_overview&&tt<=_n&&(delete P.ap_overview,Ze("ap_overview"))}),rt?.addEventListener("change",()=>{ge=rt.checked,ge&&P.ap_consent&&(delete P.ap_consent,Ze("ap_consent"))}),w.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",tt=>{const kt=Ja(D);if(kt){P.ap_phone=kt,Ze("ap_phone"),dt?.focus({preventScroll:!0});return}if(!ge){r=()=>{ge=!0,rt&&(rt.checked=!0),delete P.ap_consent,Ze("ap_consent"),sa()},$t("consent_ask",tt.currentTarget);return}sa()}),w.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async tt=>{if(tt.preventDefault(),Fe)return;P={},ne="",B.trim()?Ba(B.trim())>yr&&(P.ap_org=`机构名称不超过 ${yr} 个字`):P.ap_org="请输入机构名称",(!L||!te)&&(P.ap_region="请选择所在地区"),xe.trim()?Ba(xe.trim())>io&&(P.ap_name=`姓名不超过 ${io} 个字`):P.ap_name="请输入姓名",Ba(Se.trim())>js&&(P.ap_dept=`部门 / 职务不超过 ${js} 个字`),uo(Ge)||(P.ap_email="请输入有效的电子邮箱");const kt=Ja(D);kt&&(P.ap_phone=kt),/^\d{6}$/.test(ee.trim())||(P.ap_sms="请输入 6 位短信验证码"),Ba(ae)>_n&&(P.ap_overview=`项目概况不超过 ${_n} 个字`),ge||(P.ap_consent=_i);for(const qt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ze(qt);if(Ue(),Object.keys(P).length>0){const qt=Object.keys(P)[0],Wt=qt==="ap_region"?L?"au-ap_city":"au-ap_prov":`au-${qt}`;w.querySelector(`#${Wt}`)?.focus({preventScroll:!0});return}Fe=!0,bt("正在提交…","提交开通申请");try{if(c=await t.submitOrgApplication({organizationName:B.trim(),province:L,city:te,contactName:xe.trim(),departmentTitle:Se.trim()||void 0,email:Rt(Ge),phone:Rt(D),smsCode:ee.trim(),projectOverview:ae.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,ve()}catch(qt){if(n)return;Fe=!1,ne=qt instanceof Error?qt.message:"暂时无法提交开通申请，请稍后再试。",bt("正在提交…","提交开通申请"),Ue()}})}function lt(){pt.close();const w=e.querySelector('[data-role="reg-body-host"]');if(!w)return;w.setAttribute("aria-labelledby","au-tab-"+s);const _=s==="join"?"register-join":"org-application",Y=t.authCapabilities.has(_)?"":`<div class="au-notice-soft au-form-notice" role="status">${po}<span>${_s[_]}</span></div>`;s==="join"?(w.innerHTML=Y+Qt(),ma(w)):(w.innerHTML=Y+ua(),st(w))}function Xe(w,_=!1){s===w||Fe||(s=w,P={},ne="",m="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(Y=>{const de=Y.dataset.tab===w;Y.setAttribute("aria-selected",String(de)),Y.tabIndex=de?0:-1,de&&_&&Y.focus({preventScroll:!0})}),ho(e),lt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function nn(){if(c)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(c.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(c.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${No}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(c.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(c.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const w=p;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(w.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(w.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(w.requestId)}" aria-label="复制申请单号" title="复制申请单号">${No}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(w.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(w.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
          ${mn}
          <span data-role="ferr-text">${o(ne)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${h?"disabled":""}>${h?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function wa(w){R(),q=w,E=window.setInterval(()=>{q-=1,q<=0&&R();const _=e.querySelector('[data-act="iv-send-sec"]');_&&(_.disabled=q>0,_.textContent=q>0?`${q} 秒后重发`:G?"重新获取":"获取验证码")},1e3)}function Ha(w){return w.requiredSecondaryChannel!==void 0?w.requiredSecondaryChannel:Nc(w.kind,w.role,w.targetChannel)}function Mt(w){return Rt(w).toLowerCase().replace(/[\s\-()]/g,"")}function Ua(w,_){if(!w)return!1;const Y=Mt(_.targetValue);if(!Y)return!1;const de=_.targetChannel==="email"?w.email:w.phone;return!!de&&Mt(de)===Y}async function Tt(w){const _=w==="phone"?Ja(U):uo(U)?"":"请输入有效的电子邮箱";if(_){P.iv_sec=_,Ze("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete P.iv_sec,Ze("iv_sec");const Y=Rt(U),de=++re,he=e.querySelector('[data-act="iv-send-sec"]');he&&(he.disabled=!0,he.textContent="发送中…");try{const ke=await t.sendVerificationCode({target:Y,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||de!==re||Rt(U)!==Y)return;G=ke.maskedTarget||fn(Y);const He=e.querySelector("#au-iv_sec-hint");He&&(He.textContent=`验证码已发送至 ${G}`);const dt=e.querySelector('[data-role="iv-novcode-wrap"]');dt&&(dt.hidden=!1),wa(ke.cooldownSeconds||60),he&&(he.disabled=!0,he.textContent=`${q} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(ke){if(n||de!==re||Rt(U)!==Y)return;he&&(he.disabled=!1,he.textContent=G?"重新获取":"获取验证码"),ne=ke instanceof Error?ke.message:"暂时无法发送验证码，请稍后再试。",Ue()}}function Da(){if($)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(C&&C.status==="accepted"){const we=C.kind==="owner",rt=we?"机构已完成开通":"邀请已被接受",tt=g?`该${we?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(C.organizationName)}</b>。`:`该${we?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(C.organizationName)}</b>。`;return{title:`${rt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${rt}</h1>
          <p class="au-lead">${tt}</p>
          <button type="button" class="au-secondary" data-act="${g?"iv-back-ws":"back-login"}"><span>${g?"进入工作区":"前往登录"}</span></button>
        `}}if(b||!C||C.status!=="pending"){const we=C?.kind==="owner",rt=C?.organizationName?o(C.organizationName):"",tt=C?.inviterName?o(C.inviterName):"机构管理员";let kt="邀请链接已失效",qt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return b==="unavailable"?(kt="暂时无法核验邀请",qt=o(_s.invitation)):b==="temporary"?(kt="暂时无法核验链接",qt="暂时无法读取邀请信息，请稍后重试。"):C?.status==="expired"?(kt=we?"开通链接已过期":"邀请链接已过期",qt=we?`开通${rt?`<b>${rt}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${rt?`<b>${rt}</b>的`:""}邀请链接已过期，请联系${tt}重新发送。`):C?.status==="revoked"&&(kt=we?"开通链接已撤销":"邀请已撤销",qt=we?`开通${rt?`<b>${rt}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${rt?`<b>${rt}</b>的`:""}邀请已被撤销，如需加入请联系${tt}重新发送。`),{title:`${kt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${kt}</h1>
          <p class="au-lead">${qt}</p>
          ${b==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${g?"iv-back-ws":"back-login"}"><span>${g?"返回工作区":"返回登录"}</span></button>
        `}}const w=C,_=w.kind==="owner",Y=_?"开通机构":"加入机构",de=w.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",he=w.targetChannel==="phone"?Hl(w.targetValue):w.targetValue;if(g){if(Ua(g,w)){const kt=_?`<b>${o(w.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`:`${o(w.inviterName||"机构管理员")}邀请你以${o(w.roleLabel||"成员")}身份加入<b>${o(w.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`;return{title:`${Y} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${Y}</h1>
            <p class="au-lead">${kt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(w.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(w.roleLabel||(_?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(g.displayName)} ｜ ${o(he)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
              ${mn}
              <span data-role="ferr-text">${o(ne)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Fe?"disabled":""}>
              ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${_?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const we=fn(w.targetValue),rt=g.email||(g.phone?Hl(g.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${_?`该开通链接面向 <b>${o(we)}</b> 开通${o(w.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(we)}</b> 加入${o(w.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(g.displayName)}${rt?` ｜ ${o(rt)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(we)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(w.accountExists){const we=_?`<b>${o(w.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`:`${o(w.inviterName||"机构管理员")}邀请你以${o(w.roleLabel||"成员")}身份加入<b>${o(w.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`;return{title:`${Y} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Y}</h1>
          <p class="au-lead">${we}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(w.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(w.roleLabel||(_?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(he)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${_?"登录并开通":"登录并加入"}</span></button>
        `}}const ke=_?`<b>${o(w.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`:`${o(w.inviterName||"机构管理员")}邀请你以${o(w.roleLabel||"成员")}身份加入<b>${o(w.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`,He=_?"完成开通":"注册并加入",dt=Ha(w),ft=_?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${zl}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${w.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(he)}</span>
            </div>
            ${w.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${w.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${o(w.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${de}</span>
            <span class="au-lab-status">${zl}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(he)}</span>
          </div>
        </div>`,nt=dt?(()=>{const we=dt==="phone",rt=we?"手机号码":"电子邮箱",tt=we?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",kt=we?"短信验证码":"邮件验证码",qt=we?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${P.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${rt}</label>
                  ${co("au-iv-sec-info",`${rt}说明`,[tt])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${we?"tel":"email"}" inputmode="${we?"tel":"email"}" autocomplete="${we?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(U)}" aria-invalid="${P.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${q>0?"disabled":""}>
                  ${q>0?`${q} 秒后重发`:G?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(P.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${G?`验证码已发送至 ${o(G)}`:""}</p>
            </div>

            <div class="au-field ${P.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${kt}</label>
                <span data-role="iv-novcode-wrap" ${G?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${qt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(T)}" aria-invalid="${P.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(P.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${Y} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${Y}</h1>
        <p class="au-lead">${ke}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Fe?"disabled":""}>
            ${ft}

            <div class="au-field ${P.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(W)}" aria-invalid="${P.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(P.iv_name??"")}</p>
            </div>

            ${nt}

            <div class="au-field ${P.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${co("au-iv-pwd-info","设置密码说明",Vi)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${fe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Be)}" aria-invalid="${P.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${fe?"隐藏密码":"显示密码"}">
                  ${fe?bn:vn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(P.iv_pwd??"")}</p>
            </div>

            ${It("au-iv_consent","iv_consent",be,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ne?"":"hidden"}>
              ${mn}
              <span data-role="ferr-text">${o(ne)}</span>
            </div>

            <button type="submit" class="au-primary" ${Fe?"disabled":""}>
              ${Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${_?"正在开通…":"正在提交…"}</span>`:`<span>${He}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Wa(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{le(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{Z(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!C)return;const nt=`#invite?token=${encodeURIComponent(C.token)}`,we=C.kind==="owner"?`登录后即可开通${C.organizationName}`:`登录后即可加入${C.organizationName}`;Z(),a.onGoLoginForInvite?a.onGoLoginForInvite(C.targetValue,we,nt):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!C)return;const nt=`#invite?token=${encodeURIComponent(C.token)}`,rt=`请使用 ${fn(C.targetValue)} 登录以${C.kind==="owner"?"开通机构":"接受邀请"}`;Z(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(nt,rt):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Fe||!C)){Fe=!0,ne="",ve();try{const nt=await t.acceptInvitation({token:C.token});if(n)return;Z(),a.onAuthenticated(nt)}catch(nt){if(n)return;Fe=!1,ne=nt instanceof Error?nt.message:"暂时无法确认加入，请稍后再试。",ve()}}});const w=e.querySelector('form[data-reg-form="invite"]');if(!w||!C)return;const _=e.querySelector("#au-iv_name"),Y=e.querySelector("#au-iv_sec"),de=e.querySelector("#au-iv_seccode"),he=e.querySelector("#au-iv_pwd"),ke=e.querySelector("#au-iv_consent"),He=C.kind==="owner",dt=He?"完成开通":"注册并加入",ft=Ha(C);_?.addEventListener("input",()=>{W=_.value,(P.iv_name||ne)&&(delete P.iv_name,ne="",Ze("iv_name"),Ue())}),Y?.addEventListener("input",()=>{if(U=Y.value,re+=1,G||q>0){G="",R();const nt=e.querySelector("#au-iv_sec-hint");nt&&(nt.textContent="");const we=e.querySelector('[data-role="iv-novcode-wrap"]');we&&(we.hidden=!0),pt.close();const rt=e.querySelector('[data-act="iv-send-sec"]');rt&&(rt.disabled=!1,rt.textContent="获取验证码")}(P.iv_sec||ne)&&(delete P.iv_sec,ne="",Ze("iv_sec"),Ue())}),de?.addEventListener("input",()=>{T=de.value.replace(/\D/g,"").slice(0,6),de.value=T,(P.iv_seccode||ne)&&(delete P.iv_seccode,ne="",Ze("iv_seccode"),Ue())}),he?.addEventListener("input",()=>{Be=he.value,(P.iv_pwd||ne)&&(delete P.iv_pwd,ne="",Ze("iv_pwd"),Ue())}),ke?.addEventListener("change",()=>{be=ke.checked,be&&P.iv_consent&&(delete P.iv_consent,Ze("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",nt=>{if(!ft)return;const we=ft==="phone"?Ja(U):uo(U)?"":"请输入有效的电子邮箱";if(we){P.iv_sec=we,Ze("iv_sec"),Y?.focus({preventScroll:!0});return}if(!be){r=()=>{be=!0,ke&&(ke.checked=!0),delete P.iv_consent,Ze("iv_consent"),Tt(ft)},$t("consent_ask",nt.currentTarget);return}Tt(ft)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",nt=>{fe=!fe;const we=nt.currentTarget;if(he){const rt=he.selectionStart,tt=he.selectionEnd;he.type=fe?"text":"password",he.focus({preventScroll:!0}),rt!==null&&tt!==null&&he.setSelectionRange(rt,tt)}we.setAttribute("aria-label",fe?"隐藏密码":"显示密码"),we.innerHTML=fe?bn:vn}),w.addEventListener("submit",async nt=>{if(nt.preventDefault(),Fe||!C)return;if(P={},ne="",W.trim()?Ba(W.trim())>io&&(P.iv_name=`姓名不超过 ${io} 个字`):P.iv_name="请输入姓名",ft){const tt=ft==="phone"?Ja(U):uo(U)?"":"请输入有效的电子邮箱";tt&&(P.iv_sec=tt),/^\d{6}$/.test(T.trim())||(P.iv_seccode=ft==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const we=Zi(Be);we&&(P.iv_pwd=we),be||(P.iv_consent=_i);const rt=ft?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const tt of rt)Ze(tt);if(Ue(),Object.keys(P).length>0){const tt=Object.keys(P)[0];e.querySelector(`#au-${tt}`)?.focus({preventScroll:!0});return}Fe=!0,bt(He?"正在开通…":"正在提交…",dt);try{const tt=await t.acceptInvitation({token:C.token,displayName:W.trim(),password:Be,consentAcceptedAt:new Date().toISOString(),...ft?{secondaryContact:Rt(U),secondaryVerificationCode:T.trim()}:{}});if(n)return;Z(),a.onAuthenticated(tt)}catch(tt){if(n)return;Fe=!1,ne=tt instanceof Error?tt.message:"暂时无法完成激活，请稍后再试。",bt(He?"正在开通…":"正在提交…",dt),Ue()}})}function se(w){w.querySelectorAll('[data-act="back-login"]').forEach(_=>{_.addEventListener("click",()=>{Z(),a.onBackToLogin()})})}function Ae(w){return`<div class="au-logo">${Qr}</div>${w}`}function ve(){S?.(),S=null,pt.close();let w="";if(p||c){const _=nn();document.title=_.title,w=_.bodyHtml}else if(I){const _=Da();document.title=_.title,w=_.bodyHtml}else document.title="注册 ｜ PACOM Station",w=`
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
            <main class="au-group">${Ae(w)}</main>
          </div>
          ${nc()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,se(e),e.querySelectorAll('[data-act="open-contact"]').forEach(_=>{_.addEventListener("click",Y=>{$t("contact",Y.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",_=>{!p||!t.withdrawJoinApplication||h||$t("withdraw_confirm",_.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(_=>{_.addEventListener("click",()=>{const Y=_.dataset.copyVal??"";Y&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(Y).catch(()=>{}),_.classList.add("is-copied"),_.setAttribute("aria-label","已复制申请单号"),_.innerHTML=ec,me!==null&&window.clearTimeout(me),me=window.setTimeout(()=>{me=null,_.classList.remove("is-copied"),_.setAttribute("aria-label","复制申请单号"),_.innerHTML=No},1800))})}),!p&&!c&&!I?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(_=>{_.addEventListener("click",()=>{const Y=_.dataset.tab;Y&&Xe(Y,!1)}),_.addEventListener("keydown",Y=>{const de=Xa.indexOf(s);Y.key==="ArrowRight"?(Y.preventDefault(),Xe(Xa[(de+1)%Xa.length],!0)):Y.key==="ArrowLeft"?(Y.preventDefault(),Xe(Xa[(de-1+Xa.length)%Xa.length],!0)):Y.key==="Home"?(Y.preventDefault(),Xe(Xa[0],!0)):Y.key==="End"&&(Y.preventDefault(),Xe(Xa[Xa.length-1],!0))})}),lt(),ho(e)):I&&!$&&Wa(),S=ic(e)}function $e(){const w=e.querySelector("main.au-group");if(!w)return;const _=Da();document.title=_.title,w.innerHTML=Ae(_.bodyHtml),se(w),$||Wa()}async function le(w=!1){if(!(n||$)){$=!0,C=null,b=null,w?$e():ve();try{const _=await t.getInvitationPreview(f);if(n)return;Iu(_,f)?(C=_,W=_.prefillName??""):b="temporary"}catch(_){if(n)return;if(!t.authCapabilities.has("invitation"))b="unavailable";else{const Y=_&&typeof _=="object"&&"status"in _?_.status:void 0,de=_&&typeof _=="object"&&"code"in _?_.code:void 0;b=Y===410||Y===404&&de==="NOT_FOUND"?"invalid":"temporary"}}if($=!1,$e(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!g&&C?.status==="pending"&&!C.accountExists){const _=Ha(C),Y=W.trim()?_?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(Y)?.focus({preventScroll:!0})}else if(w){const _=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");_?.tagName==="H1"&&(_.tabIndex=-1),_?.focus({preventScroll:!0})}}}}I&&f&&!p&&!c?le():(ve(),!I&&!p&&!c&&Ie.replace(/\D/g,"").length===9&&(Dt(Ie),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Du(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Pu(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{_s as A,Zc as F,Uc as P,Hc as a,Ra as b,Cu as c,Au as d,_u as e,Mu as f,qu as g,pn as h,Du as i,je as j,Eu as k,Vc as l,Fu as m,Ll as n,Pu as p,wr as r,$a as s,Lu as u,aa as w};
