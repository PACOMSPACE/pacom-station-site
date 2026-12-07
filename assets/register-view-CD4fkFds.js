import{P as Er,m as _l,R as Fo,n as Wn,k as bo,o as Oc,l as Nc,a as Zo,r as Hc,v as Uc,p as Wc,q as Vc,s as Zc,t as Gc,B as la,M as zo,z as Kc,h as zi,c as Yc,g as Xc}from"./contracts-DBZnpbyt.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();function ma(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function Lr(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function qa(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function Da(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function tl(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(Da(a,e,t).map(y=>y.id)),c=n.filter(y=>y.floorId===e&&(!l||i.has(y.deviceId))),u=new Set(c.map(y=>y.id));return{alarms:c,orders:s.filter(y=>y.floorId===e&&(!l||(y.deviceId?i.has(y.deviceId):!!(y.alarmId&&u.has(y.alarmId)))))}}function Jc(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function Na(e,t){const a=e.projects.filter(y=>t.allowedProjectIds.includes(y.id)),n=new Set(a.map(y=>y.id)),s=e.buildings.filter(y=>n.has(y.projectId)&&t.allowedBuildingIds.includes(y.id)),l=new Set(s.map(y=>y.id)),i=e.floors.filter(y=>l.has(y.buildingId)&&t.allowedFloorIds.includes(y.id)),c=new Set(i.map(y=>y.id)),u=e.zones.filter(y=>c.has(y.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(y.id)));return{projects:a,buildings:s,floors:i,zones:u,...e.projectSpaces?{projectSpaces:Jc(e,t)}:{}}}const Rs={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Qc="密码登录尚未接通。",ed=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function td(e){const t=ed.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const ad=new Set(Er.filter(e=>e!=="password-username"));function Fu(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):ad;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(Er.filter(n=>a.has(n)))}let Oi;function Du(e){Oi=e}const ta={get persistent(){return Oi?.persistent??globalThis.localStorage},get tab(){return Oi?.tab??globalThis.sessionStorage}};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ki(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const Oo=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Go(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function Ni(e,t){const a=Oo(e.names.at(-1));if(a===t)return!0;const n=Go(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Go(a))}function nd(e,t){const a=e.names.slice(0,-1).map(Oo);function n(l){let i=t;for(const c of l){if(!i.startsWith(c))return!1;i=i.slice(c.length).replace(/^\//,"")}return Ni(e,i)}function s(l){let i=t;for(const c of[...l].reverse()){if(!i.endsWith(c))return!1;i=i.slice(0,-c.length).replace(/\/$/,"")}return Ni(e,i)}return a.some((l,i)=>{const c=a.slice(i);return n(c)||s(c)})}function od(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Go(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function sd(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(y=>Ni(y,n));if(s.length)return s;const l=e.filter(y=>nd(y,n));if(l.length)return l;const i=a.join(""),c=y=>Oo(y.names.at(-1)),u=e.some(y=>y.level==="floor")?od(a):[];return e.filter(y=>{const p=c(y),r=y.names.slice(0,-1).map(Oo),m=r.join("");function h($){const L=$.indexOf(r[0]??""),g=r[1];return L>=0&&g?$.every((b,x)=>x===L||(/^\d+$/.test(b)?g===b:g.includes(b))):$.every(b=>/^\d+$/.test(b)?r.includes(b):m.includes(b))}if(a.includes(p)&&h(a.filter($=>$!==p)))return!0;if(u.length){if(y.level==="floor")return u.some($=>(y.floorNumber===$.number||Go(p)===$.number)&&h($.parents));if(Go(i)!==void 0)return!1}const S=Oo(y.place??"");return p.includes(i)||S&&S.includes(i)?!0:a.length>1&&a.some($=>p.includes($)||S.includes($))&&a.every($=>p.includes($)||m.includes($)||S.includes($))})}const id={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function ld(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function je(e,t=16,a=""){const n=ld(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${id[e]}</svg>`}const Xs="pacom.web.spaceScope.v1";function rd(){try{if(ta.tab){const e=ta.tab.getItem(Xs);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let zs;function ln(){return zs??=rd()}function ka(e){zs=e;try{ta.tab&&ta.tab.setItem(Xs,JSON.stringify(e))}catch{}return zs}function cd(){try{return!!ta.tab.getItem(Xs)}catch{return!1}}function Fl(){zs={level:"all-projects"};try{ta.tab&&ta.tab.removeItem(Xs)}catch{}}function al(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function na(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function dd(e){const t=Na(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(L=>({key:"project:"+L.id,names:[L.name],level:"project",place:[L.province,L.city,L.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(L=>[L.id,L.name])),l=new Map(t.buildings.map(L=>[L.id,{key:["building",L.projectId,L.id].join(":"),names:[s.get(L.projectId),L.name],parent:"project:"+L.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),c=a==="floor"?[...t.floors].sort((L,g)=>+(g.kind==="roof")-+(L.kind==="roof")||Number(ki(g))-Number(ki(L))).map(L=>{const g=l.get(L.buildingId);return{key:"floor:"+g.key.slice(9)+":"+L.id,names:[...g.names,L.name],parent:g.key,level:"floor",floorNumber:ki(L),alarm:i.has(L.id)}}):[],u={key:"all",level:"all",names:["全部项目"]},y=[],p=new Map;if(e.includeProjectSpaces&&a!=="project")for(const L of t.projectSpaces??[]){const g="space:"+L.id,b=[s.get(L.projectId),L.name];y.push({key:g,names:b,parent:"project:"+L.projectId,level:"building"}),p.set(g,{projectId:L.projectId,id:L.id});for(const x of L.kind==="shared-underground"?L.floors:[]){const f="space-floor:"+x.id;y.push({key:f,names:[...b,x.name],parent:g,level:"floor",floorNumber:String(x.level)}),p.set(f,{projectId:L.projectId,id:L.id,floorId:x.id})}}const r=[u,...n,...a==="project"?[]:l.values(),...c,...y],m=new Map(r.map(L=>[L.key,L])),h=new Map;for(const L of r){if(!L.parent)continue;const g=h.get(L.parent);g?g.push(L):h.set(L.parent,[L])}const S=e.scope??ln();let $=na(S);return a==="project"&&S.level!=="all-projects"&&($="project:"+S.projectId),a==="building"&&S.level==="floor"&&($=["building",S.projectId,S.buildingId].join(":")),{choices:r,byKey:m,children:h,spaceTargets:p,roots:[u,...n],selected:m.get($)??u,granularity:a,projectCount:n.length}}function Ii({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Cr(e,t){const a=r=>r.names.at(-1);function n(r,m=""){const h=r.key===e.selected.key,S=e.children.has(r.key),$=r.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",L=S?`<span class="pacom-space-chevron" aria-hidden="true">${je("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${h?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(r.key)}" aria-current="${h}" tabindex="-1"${S?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(r))}${$}</span>${m?"<small>"+o(m)+"</small>":""}</span>${L}
    </button></div>`}function s(r,m,h){const S=h?o(a(h)):"项目",$=r==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回上一级">${je("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${r}" data-pane-path="${o(h?.key??"root")}" ${t.column===r?"data-shown":""}>
      <div class="pacom-space-pop-label">${$}<span role="heading" aria-level="2">${S}</span></div>${m.map(L=>n(L)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let c,u=!0;if(t.query.trim()){const r=sd(e.choices,t.query),m={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},h=new Set(r.map(g=>g.level==="building"&&e.spaceTargets.has(g.key)?"共用区域":m[g.level])),S=h.size===1?[...h][0]:"搜索结果",$=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";c=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${r.length?S+" "+r.length:$}</div>
      ${r.map(g=>n(g,g.names.slice(0,-1).join(" / ")||(g.place&&!a(g).includes(t.query.trim())?g.place:""))).join("")}</div>`;const L=e.byKey.get(t.searchRoot??"");if(!L)return c;u=L.level==="project"}else c=s("project",e.roots);if(!l||!e.children.has(l.key))return c;const y=u?s("building",e.children.get(l.key),l):"",p=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return c+y+p}function pd(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((c,u)=>u<n.length-1?`<span class="pacom-path-muted">${o(c)}</span>`:o(c)).join(" ｜ "),i=t.spaceTargets.size?"搜索项目或空间":t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${je("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${je("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${je("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Cr(t,a)}</div></div>`:""}
    </div>`}function $o(){let e,t,a=!1,n=!1,s=!1,l=!1,i,c,u=null,y="",p;const r=new Map;let m,h=!1,S;function $(L){L?.querySelectorAll("[data-pane-path]").forEach(g=>{g.getClientRects().length&&r.set(g.dataset.panePath,g.scrollTop)})}return{deferWhileComposing(L){return!h||!c?.isConnected?!1:(S=L,!0)},render(L){m?.abort(),i=void 0,h=!1,S=void 0;const g=typeof document>"u"?null:document.activeElement,b=a&&L.isOpen?c:void 0;u&&g===u&&!L.isOpen&&(n=!0),b?$(b):r.clear();const x=b?.querySelector("[data-search-results]")?.scrollTop??0;if(r.set("results",x),y="",g&&b?.contains(g)){const f=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(W=>g.hasAttribute(W));y=f?"["+f+'="'+CSS.escape(g.getAttribute(f)??"")+'"]':"[data-global-space-search]"}return c=void 0,p=a&&L.isOpen&&typeof HTMLInputElement<"u"&&g instanceof HTMLInputElement&&g.hasAttribute("data-global-space-search")?[g.selectionStart??0,g.selectionEnd??0]:void 0,e=dd(L),!a||!L.isOpen?t=Ii(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...Ii(e),query:t.query}),a=L.isOpen,pd(L,e,t)},bind(L,g){const b=L.querySelector("button.pacom-path-trigger");u=b,n&&b&&(b.focus({preventScroll:!0}),n=!1),b?.addEventListener("pointerdown",F=>{l=F.pointerType==="mouse"}),b?.addEventListener("click",F=>{F.stopPropagation(),s=F.detail===0,g.onToggle()});function x(F){g.onPick(ka(al(F.key)))}const f=L.querySelector('[data-role="global-space-pop"]');if(L.querySelectorAll("[data-global-space-pick]").forEach(F=>{f?.contains(F)||F.addEventListener("click",P=>{P.stopPropagation();const le=e.byKey.get(F.dataset.globalSpacePick);le&&(i?.(!1),x(le))})}),!a||!b)return;const W=f?.querySelector("[data-global-space-search]"),O=f?.querySelector(".pacom-space-pop-cols");if(!f||!W||!O)return;c=f,f.toggleAttribute("data-keyboard-focus",s),m=new AbortController;const{signal:ae}=m;function ce(){h=!1;const F=S;S=void 0,F&&queueMicrotask(()=>{L.isConnected&&F()})}function E(F=!1){ae.aborted||(m?.abort(),i=void 0,a=!1,c=void 0,g.onDismiss(),ce(),f.remove(),b.setAttribute("aria-expanded","false"),F&&b.focus({preventScroll:!0}))}i=E,f.addEventListener("pointerdown",()=>{s=!1,f.removeAttribute("data-keyboard-focus")});const V=f.querySelector("[data-clear-space-search]"),ee=e.children.size?e.granularity==="floor"&&e.choices.some(F=>F.level==="floor")?3:2:1,Ie=window.matchMedia("(any-hover: hover)");function B(){const F=b.getBoundingClientRect(),P=window.visualViewport,le=P?.width??innerWidth,xe=P?.height??innerHeight,N=P?.offsetLeft??0,Ve=P?.offsetTop??0;if(F.bottom<=Ve||F.top>=Ve+xe||F.right<=N||F.left>=N+le){E();return}const M=Math.max(0,le-16),Z=O.children.length,ne=M<520,ye=Math.min(M,!ne&&ee>1?520:400),se=Math.max(N+8,Math.min(F.left,N+le-8-ye)),Se=Math.min(N+le-8-se,400+(ee-1)*240),z=ee>1?Math.min(240,Math.max(140,(Se-400)/(ee-1))):0,q=Math.min(400,Se-z*(ee-1)),be=ne?ye:q+z*(Z-1),D=Ve+xe-F.bottom-14,re=F.top-Ve-14,Fe=D<220&&re>D;f.toggleAttribute("data-narrow",ne),f.toggleAttribute("data-stacked",ne&&(Ie.matches||l)),f.toggleAttribute("data-up",Fe),O.dataset.columns=String(Z),O.style.setProperty("--pacom-picker-first",q+"px"),O.style.setProperty("--pacom-picker-child",z+"px"),O.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((Fe?re:D)-W.parentElement.offsetHeight)/ee))+"px"),f.style.width=be+"px",f.style.maxHeight=Math.max(0,Fe?re:D)+"px";const mt=(!P||P.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");f.style.left=mt?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${ye+8}px))`:se+"px",f.style.top=(Fe?F.top-6-f.offsetHeight:F.bottom+6)+"px";const et=new Set(Array.from(O.children).filter(ct=>ct.getClientRects().length).map(ct=>ct.dataset.panePath));O.querySelectorAll("[aria-expanded]").forEach(ct=>{ct.setAttribute("aria-expanded",String(et.has(ct.dataset.globalSpacePick)))})}function $e(F=O){return[...F.querySelectorAll(".pacom-space-pop-item")].filter(P=>P.getClientRects().length)}function ie(F,P=!1,le=!0){if(!F||(O.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(M=>{M.tabIndex=-1}),F.tabIndex=0,P&&F.focus({preventScroll:!0}),!le))return;const xe=F.closest(".pacom-space-pop-col"),N=F.getBoundingClientRect(),Ve=xe.getBoundingClientRect();N.top<Ve.top?xe.scrollTop+=N.top-Ve.top:N.bottom>Ve.bottom&&(xe.scrollTop+=N.bottom-Ve.bottom)}function G(){for(const F of O.querySelectorAll(".pacom-space-pop-col")){const P=r.get(F.dataset.panePath??"results");P!==void 0&&(F.scrollTop=P)}}function Be(F=!1,P){$(f);const le=document.activeElement,xe=le?.closest("[data-global-space-pick]"),N=O.contains(le),Ve=document.createElement("template");Ve.innerHTML=Cr(e,t);const M=Array.from(Ve.content.children);for(const[se,Se]of M.entries()){const z=O.children[se];z?z.dataset.panePath!==Se.dataset.panePath||z.dataset.query!==Se.dataset.query?z.replaceWith(Se):z.toggleAttribute("data-shown",Se.hasAttribute("data-shown")):O.append(Se)}for(;O.children.length>M.length;)O.lastElementChild.remove();for(const se of O.querySelectorAll("[data-global-space-pick]")){const Se=se.dataset.globalSpacePick===e.selected.key;se.setAttribute("aria-current",String(Se)),se.closest(".pacom-space-choice").classList.toggle("is-active",Se)}V.hidden=!t.query,B(),G();const Z=$e(),ne=P&&Z.find(se=>se.dataset.globalSpacePick===P)||F&&Z.find(se=>se.closest("[data-shown]"))||Z.find(se=>se===xe)||Z.find(se=>se.getAttribute("aria-current")==="true")||Z[0],ye=F||N&&!O.contains(document.activeElement);ie(ne,ye,ye)}function qe(F,P,le){const xe=e.children.has(F.key);if(!xe&&le!=="hover")return;const N=!!P.closest("[data-search-results]"),Ve=le==="confirm"?void 0:N?xe?F.key:void 0:t.searchRoot;let M=t.project,Z=t.building,ne=t.column;if(F.level==="project"||F.level==="all")M=xe?F.key:"",(le!=="hover"||M!==t.project||Ve!==t.searchRoot)&&(Z="",ne=xe?"building":"project");else if(F.level==="building")M=F.parent,Z=xe?F.key:"",ne=xe?"floor":"building";else if(N&&le==="hover")M="",Z="",ne="project";else return;le==="hover"&&M===t.project&&Z===t.building&&ne===t.column&&Ve===t.searchRoot||(le==="confirm"&&(W.value=t.query=""),Object.assign(t,{project:M,building:Z,column:ne,searchRoot:Ve}),Be(le!=="hover",le==="confirm"?F.key:void 0))}function _(F){const P=e.byKey.get(F.dataset.globalSpacePick);if(!P)return;const le=e.spaceTargets.get(P.key);if(le){!le.floorId&&e.children.has(P.key)?qe(P,F,"confirm"):(E(!0),g.onProjectSpace?.(le.id,le.floorId));return}if(e.children.has(P.key)){const xe=e.selected.key!==P.key||na(ln())!==P.key;e.selected=P,qe(P,F,"confirm"),xe&&x(P)}else n=!0,E(!0),x(P)}function U(F){const P=F==="project"?t.project:t.building;P===t.searchRoot&&(t.searchRoot=void 0),t.column=F,t.building="",F==="project"&&(t.project=""),Be(!0,P)}let X,J;function Me(){clearTimeout(J),X=void 0}f.addEventListener("pointermove",F=>{if(F.pointerType!=="mouse"||F.buttons||h)return;l||(l=!0,!Ie.matches&&f.hasAttribute("data-narrow")&&B());const P=F.target.closest("[data-global-space-pick]")??void 0;P!==X&&(Me(),P&&(X=P,J=setTimeout(()=>{const le=e.byKey.get(P.dataset.globalSpacePick);!ae.aborted&&P.isConnected&&P.matches(":hover")&&le&&qe(le,P,"hover")},120)))}),f.addEventListener("pointerleave",Me),f.addEventListener("pointerdown",Me),ae.addEventListener("abort",Me,{once:!0}),f.showPopover?.(),B();const De=$e();if(ie(De.find(F=>F.getAttribute("aria-current")==="true")??De[0]),G(),y){const F=f.querySelector(y);F?.matches(".pacom-space-pop-item")&&F.getClientRects().length?ie(F,!0):(F?.getClientRects().length?F:W).focus({preventScroll:!0})}p&&W.setSelectionRange(...p);function Ye(){!h&&t.query!==W.value&&(Me(),t={...Ii(e),query:W.value},Be())}W.addEventListener("compositionstart",()=>{h=!0}),W.addEventListener("compositionend",()=>{ce(),Ye()}),W.addEventListener("input",Ye),f.addEventListener("click",F=>{F.stopPropagation();const P=F.target.closest("button");if(!P)return;if(P.hasAttribute("data-close-space"))return E(!0);if(P.hasAttribute("data-clear-space-search")){W.value="",Ye(),W.focus();return}const le=P.dataset.spaceBack;if(le==="project"||le==="building")return U(le);P.hasAttribute("data-global-space-pick")&&_(P)}),f.addEventListener("keydown",F=>{if(Me(),F.isComposing||h||F.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(F.key)&&(s=!0,f.setAttribute("data-keyboard-focus","")),F.key==="Escape"||F.key==="Tab"&&F.shiftKey&&F.target===W){F.preventDefault(),F.stopPropagation(),E(!0);return}const P=F.target;if(P===W){if(F.key==="Enter"&&t.query.trim()){const ne=$e(O.querySelector("[data-search-results]")??O);ne.length===1&&(F.preventDefault(),_(ne[0]));return}if(F.key!=="ArrowDown"&&F.key!=="ArrowUp")return}const le=P.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),xe=P.closest(".pacom-space-pop-col");if(F.key==="ArrowRight"&&le){const ne=e.byKey.get(le.dataset.globalSpacePick);ne&&e.children.has(ne.key)&&(F.preventDefault(),qe(ne,le,"right"));return}if(F.key==="ArrowLeft"&&xe&&!xe.hasAttribute("data-search-results")){const ne=xe.dataset.spaceColumn==="floor"?"building":xe.dataset.spaceColumn==="building"?"project":void 0;ne&&(F.preventDefault(),U(ne));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(F.key))return;const N=$e(xe??O);if(!N.length)return;F.preventDefault();const Ve=le?N.indexOf(le):-1,M=N.length-1,Z=F.key==="Home"?0:F.key==="End"?M:F.key==="ArrowDown"?Math.min(M,Ve+1):Ve<0?M:Math.max(0,Ve-1);ie(N[Z],!0)});const oe=F=>{F.target instanceof Node&&!f.contains(F.target)&&!b.contains(F.target)&&E()};document.addEventListener("focusin",oe,{signal:ae}),document.addEventListener("pointerdown",oe,{capture:!0,signal:ae});const pe=()=>{if(B(),!ae.aborted&&!$e().some(F=>F.tabIndex===0)){const F=$e();ie(F.find(P=>P.getAttribute("aria-current")==="true")??F[0],!!O.contains(document.activeElement))}};window.addEventListener("resize",pe,{signal:ae}),document.addEventListener("transitionend",F=>{!f.contains(F.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(F.propertyName)&&pe()},{capture:!0,signal:ae}),window.visualViewport?.addEventListener("resize",pe,{signal:ae}),window.visualViewport?.addEventListener("scroll",B,{signal:ae}),document.addEventListener("scroll",F=>{f.contains(F.target)||B()},{capture:!0,signal:ae});const Oe=new IntersectionObserver(F=>{F.some(P=>!P.isIntersecting)&&E()});Oe.observe(b);const Le=new MutationObserver(()=>{f.isConnected||m?.abort()});Le.observe(L.ownerDocument.body,{childList:!0,subtree:!0}),ae.addEventListener("abort",()=>{Le.disconnect(),Oe.disconnect()},{once:!0})}}}function ud(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,c)=>{const u=t.get(i);if(u&&u.expiresAt>Date.now())return u.promise;const y={promise:c(),expiresAt:1/0};return t.set(i,y),y.promise.then(()=>{y.expiresAt=Date.now()+a},()=>{t.get(i)===y&&t.delete(i)}),y.promise};return{adapter:new Proxy(e,{get(i,c,u){if(c==="subscribeFloorEvents")return(p,r,m,h)=>i.subscribeFloorEvents(p,S=>((S.type==="telemetry.updated"||S.type==="device.connectivity")&&t.delete(`getFloorDevices:${p}`),S.type==="alarm.changed"&&(t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`)),r(S)),()=>{t.delete(`getFloorDevices:${p}`),t.delete(`listAlarms:${p}`),t.delete(`listWorkOrders:${p}`),m?.()},h);if(c==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(c==="getFloorDevices")return p=>s(`getFloorDevices:${p}`,()=>i.getFloorDevices(p));if(c==="listAlarms")return p=>s(`listAlarms:${p}`,()=>i.listAlarms(p));if(c==="listWorkOrders")return p=>s(`listWorkOrders:${p}`,()=>i.listWorkOrders(p));const y=Reflect.get(i,c,u);if(typeof y=="function"){const p=String(c),r=p.startsWith("get")||p.startsWith("list")||p.startsWith("subscribe")||p.startsWith("preview");return(...m)=>{r||n();const h=y.apply(i,m);return!r&&h instanceof Promise?h.finally(n):h}}return y}}),clear:n}}const Ko=new WeakMap;function Os(e,t){const a=document.activeElement,n=a&&Ko.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function qr(e){const t=Ko.get(e);Ko.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function md(e){if(e){e.addEventListener("pointerdown",()=>{Ko.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>qr(e),0)})}}function nn(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,Ko.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,qr(e),s(l)}),e.addEventListener("input",s)}const Ar=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",fd=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Dl=365,gd=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function Mr(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function Ns(e){return e.id||JSON.stringify(e.dataset)}function nl(e){const t=new Map;for(const a of e.querySelectorAll(Ar)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:Ns(s.parentElement),bounds:Mr(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?Ns(l):void 0,scrollLeft:a.scrollLeft})}return t}function ho(e,t=nl(e)){for(const a of e.querySelectorAll(Ar)){const n=a.querySelector(gd);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(h=>Ns(h)===s.focused)?.focus({preventScroll:!0})),!s||s.button===Ns(n))continue;l.getAnimations?.().forEach(m=>m.cancel());const i=s.bounds,c=Mr(l,a);if(!i.width||!c.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const u=i.x-c.x,y=i.y-c.y,p=c.width-i.width-u,r=c.height-i.height-y;l.animate(fd.map(([m,h])=>({offset:m/Dl,left:u*(1-h)+"px",right:p*(1-h)+"px",top:y*(1-h)+"px",bottom:r*(1-h)+"px"})),{duration:Dl,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),c=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:c})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Pl=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Tl(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function vd(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(Pl))(s.scrollLeft||s.scrollTop)&&n.set(Tl(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Pl)){const i=n.get(Tl(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Fa={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Ha(e,t,a){const n=Fa[t],s=JSON.stringify(a.scrollContext??[]),l=vd(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?nl(e):new Map,c=document.activeElement,u=c?.closest('[role="tablist"]'),y=u&&e.contains(u)?{label:u.getAttribute("aria-label"),index:[...u.querySelectorAll(_r)].indexOf(c)}:void 0,p=c?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(c),r=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const m=e.querySelector(`#${t}-content`);m&&(m.dataset.scrollKey=s,l?.(m)),bd(e,y),ho(e,i);const h=e.querySelector(".pacom-unified-rail"),S=h?.querySelector('[aria-current="true"]');h?.addEventListener("focusin",$=>{$.target instanceof HTMLElement&&Hs(h,$.target,!0)}),h&&S&&(p&&S.focus({preventScroll:!0}),Hs(h,S,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function Hs(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),c=a?parseFloat(getComputedStyle(e).paddingLeft):0,u=(y,p,r,m)=>y<r?y-r:Math.max(0,p-m);if(n){const y=l.left+e.clientLeft;e.scrollLeft+=u(i.left,i.right,y+c,y+e.clientWidth-c)}if(s){const y=l.top+e.clientTop;e.scrollTop+=u(i.top,i.bottom,y+c,y+e.clientHeight-c)}}const _r='button[role="tab"]:not(:disabled)';function bd(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(_r)],s=u=>n.forEach(y=>{y.tabIndex=y===u?0:-1}),l=n.find(u=>u.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),c=i&&n[t.index]||l;s(c),c&&(i&&c.focus({preventScroll:!0}),Hs(a,c)),a.addEventListener("focusout",u=>{(!(u.relatedTarget instanceof Node)||!a.contains(u.relatedTarget))&&s(n.find(y=>y.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",u=>{const y=n.indexOf(u.target);if(y<0||u.altKey||u.ctrlKey||u.metaKey)return;let p;switch(u.key){case"ArrowLeft":p=(y+n.length-1)%n.length;break;case"ArrowRight":p=(y+1)%n.length;break;case"Home":p=0;break;case"End":p=n.length-1;break;default:return}u.preventDefault(),s(n[p]);const r=n[p];r&&(r.focus({preventScroll:!0}),Hs(a,r))})}}const ji=["org_admin","project_admin","operator","space_user"],hd=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function bt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ei(e){return e?e.slice(0,16).replace("T"," "):"—"}function Ss(e){return e==="deployment"?"系统部署":"运行设置"}async function yd(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,c=a.scope.canViewAuditLogs,u=i||a.role==="operator",y=a.scope.deploymentAccess==="project-directory",p=!y&&a.role!=="space_user";let r="profile";const m=t.mode==="live";let h=[],S=[],$=[],L={state:"loaded"},g={state:"loaded"},b={state:"loaded"};function x(Le,F){const{status:P,detail:le}=qa(Le);return P==="forbidden"?{state:"forbidden",message:`无权查看${F}（403）`}:{state:"error",message:`${F}加载失败：${le}`}}let f="",W="all",O="all",ae="all",ce=!1,E=!1,V="",ee=a.displayName,Ie=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"空间用户",B=m?"":"138-0013-8072",$e="",ie="";const G={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Be(Le){const[F,P,le,xe]=await Promise.allSettled([Le?t.getSession():Promise.resolve(null),p?t.listOrgMembers():Promise.resolve([]),u?t.listOverrides():Promise.resolve([]),c?t.listAuditLogs():Promise.resolve([])]);P.status==="fulfilled"?(h=P.value,L={state:"loaded"}):(h=[],L=x(P.reason,"成员列表")),le.status==="fulfilled"?(S=le.value,g={state:"loaded"}):(S=[],g=x(le.reason,"限时提权记录")),xe.status==="fulfilled"?($=xe.value,b={state:"loaded"}):($=[],b=x(xe.reason,"审计日志")),Le&&F.status==="fulfilled"&&F.value&&(a=F.value,n(F.value))}async function qe(){await Be(!0),pe()}await Be(!1);function _(){const Le=["profile"];return p&&Le.push("members","roles"),u&&Le.push("overrides"),c&&Le.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Le.map(F=>{const P=G[F],le=F==="overrides"?S.filter(xe=>xe.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${r===F}" data-anav="${F}">
                  ${je(P.icon,16)}
                  <span>${P.label}</span>
                  ${le>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${le}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function U(){return r==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':r==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':r==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function X(){const Le=a.scope.activeOverrides.filter(P=>P.status==="active"),F=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${bt(a.roleLabel)}</span>
        </div>
        ${m?`<div class="pacom-settings-card" data-role="profile-readonly">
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
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${bt(ee)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${bt(Ie)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${bt(B)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${bt(F)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${bt(y?"按云平台授权查看项目和空间目录。":_l[a.role])}</span>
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
              ${y?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${Le.length>0?Le.map(P=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${bt(Ss(P.module))}（${P.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${bt(P.approvedBy)} ｜ 到期时间：${bt(Ei(P.expiresAt))} ｜ 事由：${bt(P.reason)}</span>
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
    `}function J(){if(L.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${bt(L.message??"成员列表加载失败")}</div>`;const Le=f.trim().toLowerCase(),F=h.filter(P=>W!=="all"&&P.role!==W?!1:Le?`${P.displayName} ${P.email} ${P.roleLabel} ${P.scopeSummary}`.toLowerCase().includes(Le):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${bt(f)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${W==="all"?"selected":""}>全部角色（${h.length}）</option>
            ${ji.map(P=>`<option value="${P}" ${W===P?"selected":""}>${bt(Fo[P])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${F.length} / ${h.length} 人</span>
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
              ${F.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':F.map(P=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${bt(P.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${bt(P.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${bt(P.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${P.role==="org_admin"||P.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${bt(P.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${bt(P.scopeSummary)}</span></td>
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
    `}function Me(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${ji.map(Le=>{const F=L.state==="loaded"?h.filter(P=>P.role===Le).length+" 人":L.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${bt(Fo[Le])}</span>
                  <span class="pacom-setting-desc">${bt(_l[Le])}</span>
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
                ${hd.map(Le=>`
                  <tr>
                    <td><strong style="font-weight:450;">${bt(Le.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Le.org_admin.tone}">${bt(Le.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Le.project_admin.tone}">${bt(Le.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Le.operator.tone}">${bt(Le.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Le.space_user.tone}">${bt(Le.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function De(){return g.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${bt(g.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${S.filter(F=>F.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${S.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:S.map(F=>`
                          <tr>
                            <td><strong style="font-weight:450;">${bt(F.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${bt(Ss(F.module))}</span></td>
                            <td>
                              <div>${F.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${bt(Ei(F.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${bt(F.approvedBy)}</div>
                              <div class="pacom-row-sub">${bt(F.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${F.status==="active"?"pacom-badge--online":F.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${F.status==="active"?"生效中":F.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${F.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${bt(F.id)}">提前收回</button>`:`<span class="pacom-row-sub">${F.revokedBy?`${bt(F.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ye(){if(b.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${bt(b.message??"审计日志加载失败")}</div>`;const Le=$.filter(F=>{if(O==="success"&&F.result!=="success"||O==="denied"&&F.result==="success")return!1;if(ae!=="all"){const P=`${F.action} ${F.target}`.toLowerCase();if(ae==="control"&&!P.includes("control")&&!P.includes("scene")||ae==="alarm"&&!P.includes("alarm")&&!P.includes("work")||ae==="deploy"&&!P.includes("deploy")&&!P.includes("plan")&&!P.includes("hardware")&&!P.includes("project")&&!P.includes("building")&&!P.includes("floor")&&!P.includes("zone")||ae==="settings"&&!P.includes("settings")||ae==="override"&&!P.includes("override"))return!1}return!0});return`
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
            <button type="button" class="pacom-tab" role="tab" aria-selected="${O==="all"}" data-audit-filter="all">全部（${$.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${O==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${O==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${Le.length} 条只读记录</span>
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
              ${Le.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Le.map(F=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${bt(F.action)}</div>
                            ${F.detail?`<div class="pacom-row-sub">${bt(F.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${bt(F.target)}</code></td>
                          <td>
                            <div>${bt(F.actor)}</div>
                            <div class="pacom-row-sub">${bt(Fo[F.role]??F.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${bt(Ei(F.at))}</span></td>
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
    `}function oe(){const Le=[];if(ce&&l){const F=a.role==="org_admin"?ji:["project_admin","operator","space_user"];Le.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${V?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${bt(V)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${F.map(P=>`<option value="${P}" ${P==="space_user"?"selected":""}>${bt(Fo[P])}</option>`).join("")}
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
        </div>`)}if(E&&i){const F=h.filter(P=>P.role==="operator");Le.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${V?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${bt(V)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${F.length===0?'<option value="">暂无运营人员</option>':F.map(P=>`<option value="${bt(P.userId)}">${bt(P.displayName)}（${bt(P.email)}）</option>`).join("")}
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
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${F.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return Le.join("")}function pe(){const Le=G[r],F=U();Ha(e,"account",{scrollContext:[r],menu:_(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${bt(a.roleLabel)}</span>`,dialogs:oe(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${F?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Le.label}</h2>
                  <p class="pacom-unified-subtitle">${Le.subtitle}</p>
                </div>
                ${F?`<div class="pacom-unified-head-actions">${F}</div>`:""}
              </div>
              ${$e?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${bt($e)}</span></div>`:""}
              ${ie?`<div class="pacom-alert-banner">${bt(ie)}</div>`:""}
              ${r==="profile"?X():r==="members"?J():r==="roles"?Me():r==="overrides"?De():Ye()}
            </div>
          </div>`}),Oe()}function Oe(){e.querySelectorAll("[data-anav]").forEach(F=>{F.addEventListener("click",()=>{r=F.dataset.anav??"profile",$e="",ie="",pe()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",F=>{F.preventDefault();const P=new FormData(F.currentTarget);ee=String(P.get("displayName")??"").trim()||a.displayName,Ie=String(P.get("jobTitle")??"").trim()||Ie,B=String(P.get("phone")??"").trim()||B,$e=`已保存个人资料：${ee}（${Ie}）｜ ${B}`,pe()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ce=!0,E=!1,V="",pe()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{E=!0,ce=!1,V="",pe()}),e.querySelectorAll("[data-close-modals]").forEach(F=>{F.addEventListener("click",()=>{ce=!1,E=!1,V="",pe()})}),e.querySelectorAll("[data-modal-scrim]").forEach(F=>{F.addEventListener("click",P=>{P.target===F&&(ce=!1,E=!1,V="",pe())})});const Le=e.querySelector("[data-member-search]");nn(Le,F=>{const P=F.currentTarget,le=P.selectionStart??P.value.length;f=P.value,pe();const xe=e.querySelector("[data-member-search]");xe&&(xe.focus(),xe.setSelectionRange(le,le))}),e.querySelector("[data-role-filter]")?.addEventListener("change",F=>{W=F.currentTarget.value,pe()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async F=>{F.preventDefault(),V="",ie="";const P=F.currentTarget;if(P.inert)return;const le=new FormData(P);P.inert=!0;try{const xe=await t.inviteOrgMember(String(le.get("email")??""),String(le.get("role")));ce=!1,V="",$e=`已向 ${xe.email} 发送「${xe.roleLabel}」邀请。`,await qe()}catch(xe){if(V=xe instanceof Error?xe.message:String(xe),P.isConnected){const N=P.querySelector('[data-role="account-modal-error"]'),Ve=N??document.createElement("div");Ve.className="pacom-alert-banner",Ve.setAttribute("role","alert"),Ve.setAttribute("data-role","account-modal-error"),Ve.textContent=V,N||P.querySelector(".dep-modal-body")?.prepend(Ve)}}finally{P.inert=!1,V&&P.isConnected&&P.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async F=>{F.preventDefault(),V="",ie="";const P=F.currentTarget;if(P.inert)return;const le=new FormData(P);P.inert=!0;try{const xe=await t.grantOverride({targetUserId:String(le.get("targetUserId")??""),module:String(le.get("module")??"deployment"),durationHours:Number(le.get("durationHours")??8),reason:String(le.get("reason")??"")});E=!1,V="",$e=`已为「${xe.targetUserName}」开启「${Ss(xe.module)}」${xe.durationHours} 小时限时修改权，到期自动收回。`,await qe()}catch(xe){if(V=xe instanceof Error?xe.message:String(xe),P.isConnected){const N=P.querySelector('[data-role="account-modal-error"]'),Ve=N??document.createElement("div");Ve.className="pacom-alert-banner",Ve.setAttribute("role","alert"),Ve.setAttribute("data-role","account-modal-error"),Ve.textContent=V,N||P.querySelector(".dep-modal-body")?.prepend(Ve)}}finally{P.inert=!1,V&&P.isConnected&&P.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(F=>{F.addEventListener("click",async()=>{const P=F.dataset.revokeOverride;if(P){ie="";try{const le=await t.revokeOverride(P);$e=`已提前收回「${le.targetUserName}」的「${Ss(le.module)}」限时修改权。`,await qe()}catch(le){ie=le instanceof Error?le.message:String(le),pe()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(F=>{F.addEventListener("click",()=>{O=F.dataset.auditFilter??"all",pe()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",F=>{ae=F.currentTarget.value??"all",pe()})}pe()}function ol(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Fr(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!ol(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Dr(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(c=>[c.targetId,c])).size!==t.results.length||t.results.some(c=>!n.includes(c.targetId)||!Number.isFinite(Date.parse(c.recordedAt))||!["queued","confirmed","failed"].includes(c.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(c=>c.status==="confirmed").length,i=t.results.filter(c=>c.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function Pr(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function ro(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function Us(e){return e.status==="degraded"||e.status==="disconnected"}function $d(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function un(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function Js(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function on(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const Pn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},wd={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Sd={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function xd(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function kd(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Li(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Id(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let c=Na(await t.getSpatialTree(),a.scope);function u(le){return le.level==="floor"?c.floors.some(xe=>xe.id===le.floorId)?le:{level:"all-projects"}:le.level==="building"?c.buildings.some(xe=>xe.id===le.buildingId)?le:{level:"all-projects"}:le.level==="project"?c.projects.some(xe=>xe.id===le.projectId)?le:{level:"all-projects"}:{level:"all-projects"}}let y=u(ln());const p=c.floors.find(le=>le.id===n.get("floor")),r=c.buildings.find(le=>le.id===p?.buildingId);(s||l)&&p&&r&&(y={level:"floor",projectId:r.projectId,buildingId:r.id,floorId:p.id});const m=$o();let h=!1,S=[],$=[],L=[],g=l?"workorders":"alarms",b="all",x="all",f="all",W=t.mode==="demo"?"impact":"time",O=!1,ae="",ce=s,E=l,V=null,ee=null,Ie="resolved";const B=new Set,$e=new Map,ie=new Map,G=new Set,Be=new Map,qe=new Map;let _=0,U=!1,X="loaded",J="loaded",Me=[],De="",Ye="";function oe(le){if(le.level==="floor")return c.floors.some(xe=>xe.id===le.floorId)?[le.floorId]:[];if(le.level==="building")return c.buildings.some(xe=>xe.id===le.buildingId)?c.floors.filter(xe=>xe.buildingId===le.buildingId).map(xe=>xe.id):[];if(le.level==="project"){if(!c.projects.some(N=>N.id===le.projectId))return[];const xe=new Set(c.buildings.filter(N=>N.projectId===le.projectId).map(N=>N.id));return c.floors.filter(N=>xe.has(N.buildingId)).map(N=>N.id)}return c.floors.map(xe=>xe.id)}function pe(le){const xe=qe.get(le.id);if(xe)return xe;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:le.assigneeId??"",tasks:[],history:[]};const N=le.id.match(/(\d+)$/),Ve=`WO-2026-${N?N[1]:le.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,M={estCost:"¥ 450",actualCost:le.status==="closed"?"¥ 380":"--",cmmsNo:Ve,assigneeGroup:"暖通运维组",tasks:[{id:`${le.id}-t1`,label:"核查设备供电与现场指示灯状态",done:le.status!=="open"},{id:`${le.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:le.status==="resolved"||le.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:le.createdAt?le.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${Ve}）`}]};return qe.set(le.id,M),M}async function Oe(){const le=++_,xe=oe(y);if(X="loaded",J="loaded",Me=[],xe.length===0){U=!1,S=[],$=[],L=[],B.clear(),P();return}const N=[],Ve=[],M=[],Z=[];let ne=0,ye=0,se=0,Se=0,z=0,q=0;for(let D=0;D<xe.length;D+=4){const re=await Promise.all(xe.slice(D,D+4).map(async Fe=>{const[mt,et,ct]=await Promise.allSettled([t.listAlarms(Fe),t.listWorkOrders(Fe),t.getFloorDevices(Fe)]);return{fid:Fe,aRes:mt,wRes:et,dRes:ct}}));if(le!==_)return;for(const{fid:Fe,aRes:mt,wRes:et,dRes:ct}of re){const I=c.floors.find(ve=>ve.id===Fe),H=[(I?c.buildings.find(ve=>ve.id===I.buildingId):void 0)?.name,I?.name].filter(Boolean).join(" ")||Fe,K=tl(Fe,a.scope,ct.status==="fulfilled"?ct.value:[],mt.status==="fulfilled"?mt.value:[],et.status==="fulfilled"?et.value:[]);if(a.scope.allowedZoneIds?.length&&ct.status==="rejected"){const ve=qa(ct.reason);ve.status==="forbidden"?(ye++,z++):(se++,q++),Z.push(`${H} 无法核实功能区的设备范围：${ve.detail}`);continue}if(mt.status==="fulfilled")ne+=1,N.push(...K.alarms);else{const ve=qa(mt.reason);ve.status==="forbidden"?ye+=1:se+=1,Z.push(`${H} 告警：${ve.status==="forbidden"?"无权查看（403）":ve.detail}`)}if(et.status==="fulfilled")Se+=1,Ve.push(...K.orders);else{const ve=qa(et.reason);ve.status==="forbidden"?z+=1:q+=1,Z.push(`${H} 工单：${ve.status==="forbidden"?"无权查看（403）":ve.detail}`)}if(ct.status==="fulfilled")M.push(...Da(ct.value,Fe,a.scope));else{const ve=qa(ct.reason);Z.push(`${H} 设备资料：${ve.status==="forbidden"?"无权查看（403）":ve.detail}`)}}}if(le!==_)return;U=!1,S=N,$=Ve,L=M,Me=Z,X=ye+se===0?"loaded":ne>0?"partial":se===0?"forbidden":"error",J=z+q===0?"loaded":Se>0?"partial":q===0?"forbidden":"error";const be=new Set(S.filter(D=>D.status==="active"&&!$e.has(D.id)).map(D=>D.id));for(const D of Array.from(B))be.has(D)||B.delete(D);$.forEach(D=>pe(D)),P()}function Le(le){if(!le)return{name:"楼层通用",zone:"当前范围",dev:null};const xe=L.find(M=>M.id===le)??null;if(!xe)return{name:le,zone:"当前范围",dev:null};const N=xe.logicalZoneId?c.zones.find(M=>M.id===xe.logicalZoneId)?.name??Sd[xe.logicalZoneId]:void 0,Ve=c.floors.find(M=>M.id===xe.floorId)?.name??"当前楼层";return{name:xe.name,zone:N??Ve,dev:xe}}async function F(le){const xe=Le(le.deviceId).dev;if(!xe){Be.set(le.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${le.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ce=le.id,P();return}if(xe.connectivity==="offline"){Be.set(le.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${xe.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ce=le.id,P();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Be.set(le.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ce=le.id,P();return}try{if(G.has(le.id))return;G.add(le.id);const N=ie.get(le.id),Ve=N??{requestId:`ftt-alm-${le.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:xe.projectId,floorId:xe.floorId,objectId:xe.id,deviceIds:[xe.id]},M=N&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(N.requestId,N):await t.runDeploymentDiagnostic(Ve);if(Dr(Ve,M,t.mode).waiting){ie.set(le.id,Ve),Be.set(le.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+Ve.requestId]}),S.some(se=>se.id===le.id)&&P();return}ie.delete(le.id);const ne=M.results.find(se=>se.targetId===xe.id),ye=ne?.status==="confirmed";Be.set(le.id,{verdict:ye?"pass":"fail",summary:ye?`自检通过（PASS）：「${xe.name}」已收到网关诊断确认回执（${M.requestId}）。`:`自检未通过（FAIL）：「${xe.name}」诊断状态 ${ne?.status??"failed"}（${ne?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${M.requestId}（模式：${M.mode}）`,`2. 设备回执状态：${ne?.status??"failed"}${ne?.message?` ｜ ${ne.message}`:""}`]})}catch(N){Be.set(le.id,{verdict:"fail",summary:`单机自检请求失败：${N instanceof Error?N.message:String(N)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{G.delete(le.id)}S.some(N=>N.id===le.id)&&(ce=le.id,P())}function P(){if(h&&m.deferWhileComposing(P))return;const le=S.filter(z=>z.status==="active"&&!$e.has(z.id)),xe=$.filter(z=>!pe(z).cancelled&&(z.status==="open"||z.status==="assigned"||z.status==="in_progress")),N=new Set(S.filter(z=>z.status==="acknowledged").map(z=>z.id)).size,Ve=S.filter(z=>$e.has(z.id)).length,M=ae.trim().toLowerCase(),Z=S.filter(z=>{const q=$e.has(z.id);if(b==="snoozed"){if(!q)return!1}else if(b==="active"){if(z.status!=="active"||q)return!1}else if(b==="acknowledged"){if(z.status!=="acknowledged")return!1}else if(q)return!1;if(f!=="all"&&z.severity!==f)return!1;if(!M)return!0;const be=Le(z.deviceId);return`${z.title} ${z.message} ${be.name} ${be.zone} ${z.deviceId}`.toLowerCase().includes(M)}),ne=new Map;for(const z of Z){const q=Le(z.deviceId),be=q.dev?.hardwareBinding?.gatewayId,D=be?L.find(et=>et.id===be&&et.floorId===z.floorId):void 0,re=O?be?`gw:${z.projectId}:${z.floorId}:${be}`:`dev:${z.projectId}:${z.floorId}:${z.deviceId}`:z.id,Fe=be?`根因网关：${D?.name??be}`:`根因设备：${q.name}`,mt=ne.get(re)??{rootLabel:Fe,items:[]};mt.items.push(z),ne.set(re,mt)}const ye=Array.from(ne.values());W==="impact"&&ye.sort((z,q)=>Li(q.items[0]).costYuan-Li(z.items[0]).costYuan);const se=$.filter(z=>{const q=pe(z);if(x==="cancelled"){if(!q.cancelled)return!1}else if(q.cancelled||x==="open"&&(z.status==="resolved"||z.status==="closed")||x==="resolved"&&z.status!=="resolved"||x==="closed"&&z.status!=="closed")return!1;if(!M)return!0;const be=Le(z.deviceId);return`${z.title} ${z.description} ${z.id} ${q.cmmsNo} ${be.name}`.toLowerCase().includes(M)});Ha(e,"alarms",{scrollContext:[g,y],body:`
          <div class="pacom-workspace-tools">
            ${m.render({placement:"content",tree:c,session:a,scope:y,alarmFloorIds:le.map(z=>z.floorId),isOpen:h})}
            <div class="pacom-workspace-actions">
              ${g==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${O}" data-toggle-group="1" aria-label="按拓扑根因归并">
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
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${g==="alarms"}" data-main-tab="alarms">实时告警${U?"":X==="loaded"?`（${S.length-Ve}）`:X==="partial"?`（${S.length-Ve}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${g==="workorders"}" data-main-tab="workorders">运维工单${U?"":J==="loaded"?`（${$.length}）`:J==="partial"?`（${$.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${U?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${g==="alarms"&&b==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${X==="forbidden"?"无权查看":X==="error"?"加载失败":`${le.length}<span class="pacom-kpi-unit">条${X==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${g==="workorders"&&x==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${J==="forbidden"?"无权查看":J==="error"?"加载失败":`${xe.length}<span class="pacom-kpi-unit">单${J==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${g==="alarms"&&b==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${X==="loaded"||X==="partial"?`${N}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${De?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(De)}</span></div>`:""}
          ${Me.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${X==="partial"||J==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(Me.slice(0,3).join("；"))}${Me.length>3?` 等 ${Me.length} 项`:""}</div>`:""}
          ${Ye?`<div class="pacom-alert-banner">${o(Ye)}</div>`:""}

          ${g==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(ae)}" aria-label="搜索告警" />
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
                      <button class="pacom-tab" aria-pressed="${b==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${b==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${b==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${b==="snoozed"}" data-status-pill="snoozed">已忽略（${Ve}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${B.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${B.size}）</button>`:""}
                    <span class="pacom-row-sub">${X==="forbidden"?"无权查看":X==="error"?"加载失败":`共 ${ye.length} 项${X==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${X==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':X==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':oe(y).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':ye.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${ye.map(z=>{const q=z.items[0],be=wd[q.severity]??{label:q.severity,cls:"pacom-badge--neutral"},D=Le(q.deviceId),re=t.mode==="demo"?kd(q):null,Fe=(Date.now()-Date.parse(q.triggeredAt))/6e4,mt=Li(q),et=ce===q.id,ct=$e.get(q.id),I=!!ct,T=B.has(q.id),H=Be.get(q.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(q.id)}" data-check-alarm="${o(q.id)}" ${T?"checked":""} ${!i||q.status!=="active"||I?"disabled":""} aria-label="选择 ${o(q.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${be.cls}">${o(be.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(q.title)}</span>
                                      ${O?`<span class="pacom-badge pacom-badge--accent">${o(z.rootLabel)}${z.items.length>1?` ｜ 影响 ${z.items.length} 项`:""}</span>`:""}
                                      ${H?`<span class="pacom-badge ${H.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(H.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(q.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(D.name)}</div>
                                    <div class="pacom-row-sub">${o(D.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(mt.costLabel)}</div><div class="pacom-row-sub">${o(mt.comfortLabel)}</div>`:o(q.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${re?o(re.duration):q.status!=="resolved"&&Number.isFinite(Fe)&&Fe>=0?`${Math.floor(Fe)} 分钟`:"暂无数据"}</div>
                                    ${re?`<div class="pacom-row-sub" style="color:${re.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(re.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${I?"pacom-badge--neutral":q.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${I?`忽略 ${o(ct?.duration)}`:q.status==="active"?"待处理":q.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${I?`<button class="pacom-btn" data-unsnooze="${o(q.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${q.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(q.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${q.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(q.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(q.id)}">${et?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${et?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(xd(q))}
                                            </div>
                                            ${ct?`<div class="pacom-info-banner">忽略周期：${o(ct.duration)} ｜ 原因备注：${o(ct.reason)}</div>`:""}
                                            ${H?`
                                                <div class="pacom-banner ${H.verdict==="pass"?"pacom-banner--ok":H.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(H.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${H.steps.map(K=>`<span>${o(K)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(q.id)}</code> ｜ 设备编号 <code>${o(q.deviceId)}</code> ｜ 关联工单 ${o(q.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(q.id)}">${ie.has(q.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!I&&q.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(q.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(q.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(q.deviceId)}" data-device-floor="${o(q.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&V===q.id?`
                                                <form data-snooze-form="${o(q.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const z=E?$.find(q=>q.id===E)??null:null;if(z){const q=Le(z.deviceId),be=pe(z),D=!!(!i||be.cancelled||z.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(z.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(z.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?be.cmmsNo:z.id)}</span>
                        ${be.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(z.id)}" data-wo-status="${o(z.id)}" aria-label="更新工单状态" ${D?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(re=>`<option value="${re}" ${z.status===re?"selected":""}>${Pn[re]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${be.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${ee===z.id?`
                        <form data-close-wo-form="${o(z.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Pn[Ie]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(be.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(be.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(be.actualCost==="--"?"":be.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(z.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(q.name)}</span><span>负责人</span><span>${o(z.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(z.createdAt)}</span><span>更新时间</span><span>${o(z.updatedAt)}</span></div>
                      ${z.deviceId?`<button class="pacom-btn" data-locate-home="${o(z.deviceId)}" data-device-floor="${o(z.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(z.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${be.tasks.map(re=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(re.id)}" data-wo-task="${o(z.id)}" data-task-id="${o(re.id)}" ${re.done?"checked":""} ${D?"disabled":""} />
                                    <span>${o(re.label)}</span>
                                  </span>
                                  ${re.unit?`<span class="pacom-row-sub">实测：${o(re.reading??"--")} ${o(re.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${be.history.map(re=>`<span>• <span class="pacom-row-sub">${o(re.at)}</span> — ${o(re.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(z.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(be.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(q.name)}（${o(q.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(be.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(be.estCost)} / 实际 ${o(be.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(be.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(be.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${o(z.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${o(z.deviceId??"")}" data-device-floor="${o(z.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(ae)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${x==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${x==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${x==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${x==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${x==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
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
                            ${se.map(q=>{const be=Le(q.deviceId),D=pe(q),re=!!(!i||D.cancelled||q.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(q.title)}</span>
                                        ${D.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(q.description)} ｜ <code>${o(q.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(be.name)}</div>
                                      <div class="pacom-row-sub">${o(be.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(q.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(D.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(D.assigneeGroup)} ｜ 预估 ${o(D.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(q.id)}" data-wo-status="${o(q.id)}" aria-label="更新工单状态" ${re?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Fe=>`<option value="${Fe}" ${q.status===Fe?"selected":""}>${Pn[Fe]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${D.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(q.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${ee===q.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(q.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Pn[Ie]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(D.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(D.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(D.actualCost==="--"?"":D.actualCost)}" />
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
    `}),m.bind(e,{onToggle:()=>{h=!h,P(),h&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{h=!1},onPick:z=>{y=z,S=[],$=[],L=[],U=!0,B.clear(),ce=null,E=null,V=null,ee=null,De="",Ye="",P(),Oe()}}),e.querySelectorAll("[data-main-tab]").forEach(z=>{z.addEventListener("click",()=>{g=z.dataset.mainTab??"alarms",De="",P()})}),e.querySelectorAll("[data-kpi-filter]").forEach(z=>{z.addEventListener("click",()=>{const q=z.dataset.kpiFilter;De="",q==="workorders"?(g="workorders",x=x==="open"?"all":"open"):(q==="active"||q==="acknowledged")&&(g="alarms",b=b===q?"all":q),P()})}),e.querySelectorAll("[data-status-pill]").forEach(z=>{z.addEventListener("click",()=>{b=z.dataset.statusPill??"all",P()})}),e.querySelectorAll("[data-wo-pill]").forEach(z=>{z.addEventListener("click",()=>{x=z.dataset.woPill??"all",P()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{De="",Oe()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{O=!O,P()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",z=>{f=z.currentTarget.value,P()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",z=>{W=z.currentTarget.value??"impact",P()});const Se=e.querySelector("[data-alarm-search]");nn(Se,z=>{const q=z.currentTarget,be=q.selectionStart??q.value.length;ae=q.value,P();const D=e.querySelector("[data-alarm-search]");D&&(D.focus(),D.setSelectionRange(be,be))}),e.querySelectorAll("[data-check-alarm]").forEach(z=>{z.addEventListener("change",()=>{if(!i)return;const q=z.dataset.checkAlarm;q&&(z.checked?B.add(q):B.delete(q),P())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Ye="";const z=new Set(S.filter(be=>be.status==="active"&&!$e.has(be.id)).map(be=>be.id)),q=Array.from(B).filter(be=>z.has(be));if(q.length===0){B.clear(),P();return}try{for(const be of q)await t.acknowledgeAlarm(be,"告警中心批量确认");B.clear(),De=`已批量确认 ${q.length} 条告警。`,await Oe()}catch(be){Ye=be instanceof Error?be.message:String(be),P()}}),e.querySelectorAll("[data-expand-alarm]").forEach(z=>{z.addEventListener("click",()=>{const q=z.dataset.expandAlarm??null;ce=ce===q?null:q,V=null,P(),q&&e.querySelector(`[data-expand-alarm="${CSS.escape(q)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(z=>{z.addEventListener("click",()=>{const q=z.dataset.expandWo??null;E=E===q?null:q,P(),q&&e.querySelector(`[data-expand-wo="${CSS.escape(q)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(z=>{z.addEventListener("click",()=>{const q=S.find(be=>be.id===z.dataset.runFtt);q&&F(q)})}),e.querySelectorAll("[data-open-snooze]").forEach(z=>{z.addEventListener("click",()=>{i&&(V=z.dataset.openSnooze??null,P())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{V=null,P()}),e.querySelectorAll("[data-snooze-form]").forEach(z=>{z.addEventListener("submit",q=>{if(q.preventDefault(),!i)return;const be=z.dataset.snoozeForm;if(!be)return;const D=new FormData(z),re=String(D.get("duration")??"24h"),Fe=String(D.get("reason")??"").trim()||"现场核查中";$e.set(be,{duration:re,reason:Fe}),B.delete(be),V=null,De=`已限时忽略该告警（${re} ｜ ${Fe}），可在「已忽略」页签中随时恢复。`,P()})}),e.querySelectorAll("[data-unsnooze]").forEach(z=>{z.addEventListener("click",()=>{if(!i)return;const q=z.dataset.unsnooze;q&&($e.delete(q),De="已恢复该告警的实时监控。",P())})}),e.querySelectorAll("[data-go-ts]").forEach(z=>{z.addEventListener("click",()=>{const q=z.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(q)}`})}),e.querySelectorAll("[data-locate-home]").forEach(z=>{z.addEventListener("click",()=>{const q=z.dataset.locateHome??"",be=z.dataset.deviceFloor;window.location.hash=q&&be?`#home?${new URLSearchParams({floor:be,device:q})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(z=>{z.addEventListener("click",async()=>{if(!i)return;Ye="";const q=z.dataset.markActioned;try{await t.acknowledgeAlarm(q,"现场自处理完成（Mark Actioned）"),B.delete(q),De="已确认该告警并记录现场处理说明。",await Oe()}catch(be){Ye=be instanceof Error?be.message:String(be),P()}})}),e.querySelectorAll("[data-to-wo]").forEach(z=>{z.addEventListener("click",async()=>{if(!i)return;Ye="";const q=S.find(be=>be.id===z.dataset.toWo);if(q)try{await t.createWorkOrder({floorId:q.floorId,deviceId:q.deviceId,alarmId:q.id,title:`处置告警：${q.title}`,description:q.message}),De=`已将「${q.title}」转为运维工单。`,await Oe()}catch(be){Ye=be instanceof Error?be.message:String(be),P()}})}),e.querySelectorAll("[data-wo-status]").forEach(z=>{z.addEventListener("change",async()=>{if(!i)return;const q=z.dataset.woStatus,be=z.value;if(Ye="",be==="cancelled"){if(t.mode!=="demo")return;const D=$.find(re=>re.id===q);if(D){const re=pe(D);re.cancelled=!0,re.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),De="工单已移入「已取消」分类并锁定编辑。",P()}return}if(t.mode==="demo"&&(be==="resolved"||be==="closed")){ee=q,Ie=be,P();return}try{z.disabled=!0;const D=await t.updateWorkOrderStatus(q,be);if(D?.id!==q||D.status!==be)throw new Error("尚未收到该工单的状态确认。");const re=$.find(Fe=>Fe.id===q);re&&pe(re).history.unshift({at:"刚刚",text:`状态变更为「${Pn[be]}」`}),De="工单状态已更新。",await Oe()}catch(D){Ye=D instanceof Error?D.message:String(D),await Oe()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{ee=null,P()}),e.querySelectorAll("[data-close-wo-form]").forEach(z=>{z.addEventListener("submit",async q=>{if(q.preventDefault(),!i||t.mode!=="demo")return;const be=z.dataset.closeWoForm,D=new FormData(z),re=String(D.get("cause")??"").trim(),Fe=String(D.get("solution")??"").trim(),mt=String(D.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(be,Ie);const et=$.find(ct=>ct.id===be);if(et){const ct=pe(et);ct.cause=re,ct.solution=Fe,mt&&(ct.actualCost=mt),ct.history.unshift({at:"刚刚",text:`流转至「${Pn[Ie]}」｜ 根因：${re}`})}ee=null,E=be,De=`工单已更新为「${Pn[Ie]}」，根因与方案已沉淀归档。`,await Oe()}catch(et){Ye=et instanceof Error?et.message:String(et),P()}})}),e.querySelectorAll("[data-wo-task]").forEach(z=>{z.addEventListener("change",()=>{if(!i)return;const q=$.find(re=>re.id===z.dataset.woTask);if(!q)return;const D=pe(q).tasks.find(re=>re.id===z.dataset.taskId);D&&(D.done=z.checked),P()})})}await Oe()}function Ca(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const jd=je("chevron-down",12),xs=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Ed={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"各功能区利用率",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},Ld=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ua=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function Tr(e){return e<Ua.length?"none":`${4+Math.floor(e/Ua.length)*2} 3`}function Hi(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ua[e%Ua.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${Tr(e)}"/></svg>`}function Ui(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ua.length}function Cd(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=Ui(l);let c=0,u=i;for(;s.has(u);)c++,u=Math.floor(c/Ua.length)*Ua.length+(i+c)%Ua.length;n.set(l,u),s.add(u)}return n}function qd(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function Ad(e,t){const a=Math.max(...e.series.map(m=>Math.max(m.value,m.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),c=228,u=184,y=132,p=[0,.25,.5,.75,1].map(m=>{const h=Math.round(u-m*y);return`<line x1="${l-8}" y1="${h}" x2="${i-18}" y2="${h}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${m===0?"0":"3 3"}" />`}).join(""),r=e.series.map((m,h)=>{const S=l+h*(n+s),$=Math.max(0,Math.round(m.value/a*y)),L=u-$,g=typeof m.baseline=="number"&&m.value>m.baseline*1.08,b=g?`<rect x="${S-8}" y="34" width="${n+16}" height="${u-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",x=typeof m.baseline=="number"?`<line x1="${S-5}" y1="${Math.round(u-m.baseline/a*y)}" x2="${S+n+5}" y2="${Math.round(u-m.baseline/a*y)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",f=t&&(g||h===1)?`<g><title>${g?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${S+n/2}" cy="18" r="7" fill="${g?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${S+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${g?"!":"S"}</text></g>`:"",W=m.value>=1e4?`${(m.value/1e3).toFixed(1)}k`:m.value.toLocaleString("en-US");return`
        ${b}
        ${x}
        ${f}
        <g>
          <title>${o(m.label)}：实测 ${m.value.toLocaleString("en-US")} ${o(e.unit)}${m.baseline!==void 0?` / 基线 ${m.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${S}" y="${L}" width="${n}" height="${$}" rx="7" fill="${g?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${S+n/2}" y="${L-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${W}</text>
        <text x="${S+n/2}" y="${u+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(m.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${c}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${p}
      ${r}
    </svg>
  `}function Md(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function _d(e){const t=e.points.filter(c=>typeof c=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((c,u)=>c+u,0)/t.length,l=e.points[e.points.length-1],i=c=>Math.abs(c)<100&&!Number.isInteger(c)?c.toFixed(1):Math.round(c).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function Fd(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,c)=>{const L=[];for(const E of i)for(const V of E.points)typeof V=="number"&&L.push(V);const g=L.length?Math.min(...L)*.92:0,b=L.length?Math.max(...L)*1.08:100,x=Math.max(b-g,1),f=[0,.5,1].map(E=>{const V=Math.round(26+106*(1-E)),ee=(g+x*E).toFixed(x<15?1:0);return`
          <line x1="44" y1="${V}" x2="662" y2="${V}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${E===0?"0":"3 3"}" />
          <text x="38" y="${V+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ee}</text>
        `}).join(""),W=n.map((E,V)=>`<text x="${44+V/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${E}</text>`).join(""),O=i.map((E,V)=>{const ee=Ua[E.colorIdx%Ua.length],Ie=E.points,B=[];let $e=44,ie=26+106/2,G=!1;Ie.forEach((qe,_)=>{const U=44+_/(Ie.length-1)*618;if(typeof qe=="number"){const X=26+106*(1-(qe-g)/x);B.push(`${U.toFixed(1)},${X.toFixed(1)}`),$e=U,ie=X}else G=!0});const Be=a?Ie.map((qe,_)=>{if(typeof qe!="number")return null;const U=44+_/(Ie.length-1)*618,J=26+106*(1-(qe*.96-g)/x);return`${U.toFixed(1)},${J.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Be?`<polyline fill="none" stroke="${ee}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Be}" />`:""}
          ${B.length?`<polyline fill="none" stroke="${ee}" stroke-width="2" stroke-dasharray="${Tr(E.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${B.join(" ")}" />`:""}
          ${G?`<line x1="${$e.toFixed(1)}" y1="${ie.toFixed(1)}" x2="662" y2="${ie.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${ie-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ae=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,ce=i.map((E,V)=>{const ee=_d(E);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Hi(E.colorIdx)}${o(E.deviceName)} ｜ ${o(E.label)}</span></td>
            <td><strong>${o(ee.curr)}</strong> <span class="pacom-row-sub">${o(E.unit)}</span></td>
            <td>${o(ee.min)} <span class="pacom-row-sub">${o(E.unit)}</span></td>
            <td>${o(ee.avg)} <span class="pacom-row-sub">${o(E.unit)}</span></td>
            <td>${o(ee.max)} <span class="pacom-row-sub">${o(E.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(c)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((E,V)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Hi(E.colorIdx)}${o(E.deviceName)}｜${o(E.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${f}
          ${W}
          ${ae}
          ${O}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(c)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ce}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const c=l.get(i.unit)??[];c.push(i),l.set(i.unit,c)}return Array.from(l.entries()).map(([i,c])=>s(c,`按单位分组泳道（${i}）`)).join("")}function Dd(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(Ca).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(Ca).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function Pd(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(c=>`${c.deviceName}｜${c.label}(${c.unit})`)].map(Ca).join(","),n=t.map((c,u)=>[c,...e.map(y=>y.points[u]??"No Data")].map(Ca).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function Td(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),c=n.get("points"),u=n.get("mode"),y=n.get("interval");let p=s==="timeseries"?"timeseries":l&&xs.some(ne=>ne.id===l)?l:"energy",r="7d",m="2026-11-16",h="2026-11-23";const S=await t.getSpatialTree(),$=Na(S,a.scope),L=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",g=t.mode!=="demo";function b(ne){if($.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(ne.level==="all-projects")return{scope:ne,scopeId:"",scopeLabel:"全部项目",floorIds:$.floors.map(q=>q.id)};const ye=$.floors[0],se=ye?$.buildings.find(q=>q.id===ye.buildingId):$.buildings[0],Se=se?$.projects.find(q=>q.id===se.projectId):$.projects[0],z=()=>ye&&se&&Se?{scope:{level:"floor",projectId:Se.id,buildingId:se.id,floorId:ye.id},scopeId:ye.id,scopeLabel:`${Se.name} / ${se.name} / ${ye.name}`,floorIds:[ye.id]}:se&&Se?{scope:{level:"building",projectId:Se.id,buildingId:se.id},scopeId:L?"":se.id,scopeLabel:`${Se.name} / ${se.name}`,floorIds:[]}:{scope:{level:"project",projectId:Se.id},scopeId:L?"":Se.id,scopeLabel:Se.name,floorIds:[]};if(ne.level==="floor"){const q=$.floors.find(be=>be.id===ne.floorId);if(q){const be=$.buildings.find(re=>re.id===q.buildingId),D=be?$.projects.find(re=>re.id===be.projectId):void 0;return{scope:{level:"floor",projectId:D?.id??ne.projectId,buildingId:be?.id??ne.buildingId,floorId:q.id},scopeId:q.id,scopeLabel:[D?.name,be?.name,q.name].filter(Boolean).join(" / "),floorIds:[q.id]}}return z()}if(ne.level==="building"){const q=$.buildings.find(be=>be.id===ne.buildingId);if(q){const be=$.projects.find(D=>D.id===q.projectId);return{scope:{level:"building",projectId:be?.id??ne.projectId,buildingId:q.id},scopeId:L?"":q.id,scopeLabel:[be?.name,q.name].filter(Boolean).join(" / "),floorIds:$.floors.filter(D=>D.buildingId===q.id).map(D=>D.id)}}return z()}if(ne.level==="project"){const q=$.projects.find(be=>be.id===ne.projectId);if(q){const be=new Set($.buildings.filter(D=>D.projectId===q.id).map(D=>D.id));return{scope:{level:"project",projectId:q.id},scopeId:L?"":q.id,scopeLabel:q.name,floorIds:$.floors.filter(D=>be.has(D.buildingId)).map(D=>D.id)}}return z()}return z()}const x=b(ln());let f=x.scope;const W=$o();let O=!1,ae=x.scopeId,ce=x.scopeLabel,E=x.floorIds,V="chart",ee=!g,Ie="breakdown",B=!1,$e=[],ie=null,G=null,Be=0,qe=0,_=[],U=!1,X="",J=[];const Me=new Map;let De=[],Ye=new Map;const oe=new Set,pe=new Set;let Oe=[];function Le(ne){if(Me.clear(),De=[],g){oe.clear(),pe.clear(),Oe=[];return}J.forEach(se=>{const Se=Md(se).map(z=>({...z,colorIdx:Ui(z.id)}));Me.set(se.id,Se),De.push(...Se)}),oe.clear(),pe.clear();const ye=[];if(ne&&c?c.split(",").forEach(se=>{De.some(Se=>Se.id===se)&&ye.push(se)}):ne&&i&&Me.has(i)&&(Me.get(i)??[]).slice(0,2).forEach(se=>ye.push(se.id)),!ye.length){const se=J.find(q=>q.category==="hvac"),Se=J.find(q=>q.category==="sensor"),z=J.find(q=>q.category==="lighting");se&&(Me.get(se.id)??[]).slice(0,2).forEach(q=>ye.push(q.id)),Se&&(Me.get(Se.id)??[]).slice(0,1).forEach(q=>ye.push(q.id)),z&&(Me.get(z.id)??[]).slice(0,1).forEach(q=>ye.push(q.id)),ye.length||De.slice(0,3).forEach(q=>ye.push(q.id))}ye.forEach(se=>oe.add(se)),J.filter((se,Se)=>Se<2||(Me.get(se.id)??[]).some(z=>oe.has(z.id))).forEach(se=>pe.add(se.id)),Oe=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:De.filter(se=>se.pointKey==="temp"||se.pointKey==="setpoint"||se.pointKey==="co2").slice(0,4).map(se=>se.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:De.filter(se=>se.pointKey==="dimming"||se.pointKey==="power").slice(0,4).map(se=>se.id),mode:"grouped",interval:"15m"}]}async function F(ne){if(g)return;const ye=++qe,se=[...E];ne||(J=[],Le(!1));const Se=await Promise.allSettled(se.map(async z=>Da(await t.getFloorDevices(z),z,a.scope)));ye===qe&&(_=se.filter((z,q)=>Se[q]?.status==="rejected"),J=Se.flatMap(z=>z.status==="fulfilled"?z.value:[]),Le(ne),!ne&&p==="timeseries"&&Z())}await F(!0);let P=u==="shared"||u==="grouped"?u:"grouped",le=y==="15m"||y==="1h"||y==="1d"?y:"1h",xe=!1,N="";function Ve(){return r==="custom"&&!g?"30d":r==="custom"?"7d":r}async function M(){const ne=++Be,ye=ae,se=ce,Se=p==="timeseries"?"energy":p,z=Ve();if(!ye){ie=null,G=null,$e=[],X="";const q=new Set(E),be=L?$.floors.filter(re=>q.has(re.id)).map(re=>{const Fe=$.buildings.find(et=>et.id===re.buildingId),mt=$.projects.find(et=>et.id===Fe.projectId);return{id:re.id,label:[mt.name,Fe.name,re.name].join(" / "),key:na({level:"floor",projectId:mt.id,buildingId:Fe.id,floorId:re.id})}}):$.projects.map(re=>({id:re.id,label:re.name,key:na({level:"project",projectId:re.id})}));if(U=be.length>0&&p!=="timeseries",Z(),!U)return;const D=await Promise.all(be.map(async re=>{try{const Fe=await t.getAnalysisReport(Se,z,re.id);if(Fe.scopeId!==re.id||Fe.category!==Se||Fe.range!==z)throw Error("返回的报表范围不符");const mt=Fe.kpis[0];return{...re,value:mt?[mt.label,mt.value,mt.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Fe){return{...re,value:qa(Fe).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(ne!==Be)return;$e=D,U=!1,Z();return}U=!0,X="",Z();try{const q=await t.getAnalysisReport(Se,z,ye);if(ne!==Be)return;if(q?.scopeId!==ye||q.category!==Se||q.range!==z)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");ie=q,G={scopeId:ye,scopeLabel:se,category:Se,range:z},U=!1,Z()}catch(q){if(ne!==Be)return;ie=null,G=null,U=!1,X=q instanceof Error?q.message:String(q),Z()}}function Z(){if(O&&W.deferWhileComposing(Z))return;if(!$.projects.length){Ha(e,"analysis",{scrollContext:[p,na(f)],body:`
          <div class="pacom-workspace-tools">
            ${W.render({placement:"content",tree:$,session:a,scope:f,isOpen:O})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const ne=p==="timeseries",ye=p==="timeseries"?"energy":p,se=Ve(),Se=!!(!U&&!X&&ie&&G&&G.scopeId===ae&&G.category===ye&&G.range===se),z=xs.find(I=>I.id===ye)??xs[0],q=Se?ie:null,be=f.level==="floor"?f.floorId:null,D=be?$.floors.find(I=>I.id===be):$.floors.find(I=>E.includes(I.id)&&!!I.plan?.imageUrl),re=q?q.zoneBreakdown.filter(I=>I.status==="warning"):[],Fe=Ed[ye],mt=q?Math.max(...q.zoneBreakdown.map(I=>I.value),1):1,et=De.filter(I=>oe.has(I.id));Ye=Cd(et.map(I=>I.id),Ye);for(const I of De)I.colorIdx=Ye.get(I.id)??Ui(I.id);const ct=ne?!_.length&&!g&&!U&&et.length>0:Se;Ha(e,"analysis",{scrollContext:[p,na(f)],body:`
          <div class="pacom-workspace-tools">
            ${W.render({placement:"content",tree:$,session:a,scope:f,isOpen:O})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${r==="today"?"selected":""}>今日</option>
                <option value="7d" ${r==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${r==="30d"?"selected":""}>近 30 天</option>
                ${g?"":`<option value="custom" ${r==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${ct?"":"disabled"}>导出 CSV</button>
              ${!ne&&ae?`<button class="pacom-btn ${B?"pacom-btn--primary":""}" data-toggle-canvas="1">${B?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${xs.map(I=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p===I.id}" data-cat="${I.id}">${I.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${p==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${r==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(m)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(h)}" data-custom-end />
                </div>
              </div>`:""}


        ${!ae&&!ne?`<section class="pacom-settings-card pacom-project-directory" aria-label="${L?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${L?"授权楼层":"项目"} · ${z?.label??ye}</h3>
                ${U?'<p role="status">正在读取各范围的报表…</p>':$e.map(I=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(I.key)}">
                <strong>${o(I.label)}</strong><span>${o(I.value)} ${je("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:ne?g?`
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
                    <span class="pacom-row-sub">已选 ${et.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Oe.map(I=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(I.id)}">${je("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(I.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${J.map(I=>{const T=Me.get(I.id)??[],H=pe.has(I.id),K=T.filter(ve=>oe.has(ve.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(I.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(I.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${H?"0deg":"-90deg"}); opacity:0.65;">${jd}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(I.name)}</div>
                                <div class="pacom-row-sub">${T.length} 个测点 ｜ ${I.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${K>0?`<span class="pacom-badge pacom-badge--accent">${K}</span>`:""}
                          </button>
                          ${H?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${T.map(ve=>{const _e=oe.has(ve.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${_e?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(ve.id)}" data-ts-point="${o(ve.id)}" ${_e?"checked":""} />
                                            ${Hi(ve.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(ve.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(ve.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${N?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(N)}</span></div>`:""}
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
                      <option value="15m" ${le==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${le==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${le==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${P==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${P==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Fd(et,P,xe)}
              </div>
            </div>`:X?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(X)}</div>
              </div>`:q?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${q.kpis.map(I=>{const T=qd(I.value,I.unit);return`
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
                    <h2 class="pacom-section-title">${o(z?.label??"趋势")}趋势（${o(q.unit)}）</h2>
                    ${g?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(ce)} ｜ 更新于 ${o(q.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${g?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ee}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${V==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${V==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${re.length>0?`关注：${re.map(I=>o(I.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:g?"":`${o(z?.desc??"空间运行洞察")} ｜ ${o(Fe.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${V==="chart"?q.series.length?Ad(q,ee&&!g):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${o(q.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${q.series.map(I=>{const T=typeof I.baseline=="number"&&I.value>I.baseline*1.08;return`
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
                    <span class="pacom-row-sub">${q.zoneBreakdown.length} 个功能区</span>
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
                          ${q.zoneBreakdown.map(I=>{const T=Math.max(0,Math.round(I.value/mt*100));return`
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
                    <h2 class="pacom-section-title">${B?`${o(D?.name??"当前范围")} 空间对照预览`:g?"报表范围":ye==="energy"&&Ie==="load"?"峰谷负荷分布（Load Profile）":Fe.title}</h2>
                    ${!g&&!B&&ye==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Ie==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Ie==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${B?"与首页状态独立":g?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${B?D?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(D.plan.imageUrl)}" alt="${o(D.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':g?`<strong>${o(ce)}</strong><span class="pacom-row-sub">已返回 ${q.series.length} 个统计时段、${q.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${ye==="environment"?`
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
                        ${(ye==="energy"&&Ie==="load"?Ld:Fe.items).map(I=>`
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
                      <strong>正在加载 ${o(ce)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),W.bind(e,{onToggle:()=>{O=!O,Z(),O&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{O=!1},onPick:I=>{const T=b(I);f=T.scope,ae=T.scopeId,ce=T.scopeLabel,E=T.floorIds,G=null,F(!1),M()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{F(!1)}),e.querySelectorAll("[data-cat]").forEach(I=>{I.addEventListener("click",()=>{p=I.dataset.cat??"energy",N="",p==="timeseries"?Z():M()})}),e.querySelector("[data-range-select]")?.addEventListener("change",I=>{r=I.currentTarget.value??"7d",M()}),e.querySelector("[data-custom-start]")?.addEventListener("change",I=>{m=I.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",I=>{h=I.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(I=>{I.addEventListener("click",()=>{V=I.dataset.chartMode??"chart",Z()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ee=!ee,Z()}),e.querySelectorAll("[data-energy-right]").forEach(I=>{I.addEventListener("click",()=>{Ie=I.dataset.energyRight??"breakdown",Z()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{ne?ct&&Pd(et):Se&&q&&Dd(q)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{B=!B,Z()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(I=>{I.addEventListener("click",()=>{const T=I.dataset.tsExpand;T&&(pe.has(T)?pe.delete(T):pe.add(T),Z())})}),e.querySelectorAll("[data-ts-point]").forEach(I=>{I.addEventListener("change",()=>{const T=I.dataset.tsPoint;T&&(I.checked?oe.add(T):oe.delete(T),N="",Z())})}),e.querySelectorAll("[data-ts-mode]").forEach(I=>{I.addEventListener("click",()=>{P=I.dataset.tsMode??"grouped",Z()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",I=>{le=I.currentTarget.value??"1h",Z()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{xe=!xe,Z()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const T=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(oe).join(","))}&mode=${P}&interval=${le}`,H=`${window.location.origin}${window.location.pathname}${T}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(H).catch(()=>{}),window.history.replaceState(null,"",T),N=`已复制分享链接（含 ${oe.size} 个测点、${P==="grouped"?"按单位分组":"单图叠合"}、${le} 粒度）。`,Z()}),e.querySelectorAll("[data-load-fav]").forEach(I=>{I.addEventListener("click",()=>{const T=Oe.find(H=>H.id===I.dataset.loadFav);T&&(oe.clear(),T.pointIds.forEach(H=>{oe.add(H);const K=H.split(":")[0];K&&pe.add(K)}),P=T.mode,le=T.interval,N=`已加载收藏视图「${T.name}」。`,Z())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(oe.size===0)return;const I=`自定义对比 #${Oe.length+1}（${oe.size} 测点）`;Oe.push({id:`fav-${Date.now()}`,name:I,pointIds:Array.from(oe),mode:P,interval:le}),N=`已保存当前时序配置为「${I}」。`,Z()})}await M()}function Wi(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Qs(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Wn(e)?" needs-review":""}" points="${Wi(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const c=a.selectedId===i.id,u=bo(i,e),y=a.action==="filter-zone"&&c?"all":i.id,p=a.action?` data-${a.action}="${o(y)}"`:"",r=a.detail?.(i),m=o(i.name+(u?" · 待复核":"")+(r?` · ${r}`:""));if(s.push(`<polygon class="plan-zone-shape${c?" is-selected":""}${u?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${Wi(i.outline.vertices)}"${p}><title>${m}</title></polygon>`),a.labels===!1)continue;const h=Oc(i.outline.vertices);if(!h)continue;const S=`left:${h.x*100}%;top:${h.y*100}%`;l.push(p?`<button type="button" class="plan-zone-label" style="${S}"${p} aria-pressed="${c}">${m}</button>`:`<span class="plan-zone-label" style="${S}">${m}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Br(e){const t={left:0,top:0,right:1,bottom:1};if(!e.naturalWidth||!e.naturalHeight)return t;const a=e.naturalWidth,n=e.naturalHeight,s=Math.min(1,512/Math.max(a,n)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(a*s)),l.height=Math.max(1,Math.round(n*s));const i=l.getContext("2d",{willReadFrequently:!0});if(!i)return t;let c;try{i.drawImage(e,0,0,l.width,l.height),c=i.getImageData(0,0,l.width,l.height).data}catch{return t}let u=l.width,y=l.height,p=0,r=0;for(let h=0;h<l.height;h++)for(let S=0;S<l.width;S++)c[(h*l.width+S)*4+3]<8||(u=Math.min(u,S),p=Math.max(p,S+1),y=Math.min(y,h),r=Math.max(r,h+1));if(u>=p||y>=r)return t;const m=2;return u=Math.max(0,u-m),p=Math.min(l.width,p+m),y=Math.max(0,y-m),r=Math.min(l.height,r+m),{left:u/l.width,top:y/l.height,right:p/l.width,bottom:r/l.height}}const Rr={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Wa(e){return!!e&&Object.hasOwn(Rr,e)}function yo(e){return Wa(e)?Rr[e]:e?"待核对":"未记录"}function Nn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function zr(e){return Nn(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Xo(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Do(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Vi(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Wa(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Xo(a,t),valid:Nn(a),point:a}}function sl(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${je("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function Bd(e,t){const a=e.location;if(!a?.confirmed||!Nn(a)||!Wa(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function Bl(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function Rd(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),c=i.find(f=>f.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};const u=e.querySelector(".bfp-scroll"),y=u?.querySelector(".bfp-sheet"),p=y?.querySelector("img"),r=y?.parentElement;let m;const h=()=>!!s&&getComputedStyle(s).flexDirection==="row";function S(){if(r&&y&&p?.naturalWidth&&u?.clientWidth&&u.clientHeight){m??=Br(p);for(const ce of y.querySelectorAll("polygon"))for(const E of Array.from(ce.points))m.left=Math.min(m.left,E.x/1e3),m.right=Math.max(m.right,E.x/1e3),m.top=Math.min(m.top,E.y/1e3),m.bottom=Math.max(m.bottom,E.y/1e3);const W=p.naturalWidth*(m.right-m.left),O=p.naturalHeight*(m.bottom-m.top),ae=.94*t.floorZoom*Math.min(u.clientWidth/W,u.clientHeight/O);r.style.width=W*ae+"px",r.style.height=O*ae+"px",y.style.left=-m.left*p.naturalWidth*ae+"px",y.style.top=-m.top*p.naturalHeight*ae+"px",y.style.width=p.naturalWidth*ae+"px",y.style.height=p.naturalHeight*ae+"px",y.dataset.fit="true"}if(a){a.classList.toggle("is-detail-closed",!t.detail);const W=a.querySelector(".dep-fit-area");W&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(O=>Bl(O,W,t.floorZoom))}const f=n?.querySelector(".pacom-plan-img");f&&n&&Bl(f,n)}function $(f){if(!l)return;const W=l.getBoundingClientRect(),O=f.getBoundingClientRect();if(h()){O.left<W.left?l.scrollLeft+=O.left-W.left:O.right>W.right&&(l.scrollLeft+=O.right-W.right);return}O.top<W.top?l.scrollTop+=O.top-W.top:O.bottom>W.bottom&&(l.scrollTop+=O.bottom-W.bottom)}s?.addEventListener("keydown",f=>{if(!(f.target instanceof HTMLButtonElement))return;const W=i.indexOf(f.target);if(W<0)return;const O=h()?{ArrowLeft:W-1,ArrowRight:W+1}:{ArrowUp:W-1,ArrowDown:W+1},ae=f.key==="Home"?0:f.key==="End"?i.length-1:O[f.key];if(ae===void 0)return;f.preventDefault();const ce=i[Math.max(0,Math.min(ae,i.length-1))];i.forEach(E=>{E.tabIndex=E===ce?0:-1}),ce.focus({preventScroll:!0}),$(ce)}),s?.querySelectorAll("[data-rail-scroll]").forEach(f=>f.onclick=()=>{if(!l)return;const W=f.dataset.railScroll==="up"?-1:1;l.scrollBy({[h()?"left":"top"]:W*Math.max(44,(h()?l.clientWidth:l.clientHeight)-44),behavior:"smooth"})}),e.querySelectorAll("[data-spatial-zoom]").forEach(f=>f.onclick=()=>{t.floorZoom=f.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(f.dataset.spatialZoom))*10)/10)),S()});const L=a?.querySelector("[data-floor-inspector]"),g=()=>{L&&(L.textContent=t.detail?"收起详情":"展开详情",L.setAttribute("aria-expanded",String(t.detail)))};if(L&&(L.onclick=()=>{t.detail=!t.detail,g(),S()},g()),p&&u){const f=()=>{u.textContent="图纸加载失败，请重新打开楼层图。",u.setAttribute("role","status")};p.addEventListener("error",f,{once:!0}),p.complete&&!p.naturalWidth&&f()}const b=new ResizeObserver(()=>{S(),c&&$(c);for(const f of s?.querySelectorAll("[data-rail-scroll]")??[]){const W=f.dataset.railScroll==="up";f.setAttribute("aria-label",h()?W?"向左滚动楼层":"向右滚动楼层":W?"向上滚动楼层":"向下滚动楼层")}});[a,a?.querySelector(".dep-fit-area"),n,l,u].forEach(f=>{f&&b.observe(f)});const x=new MutationObserver(()=>S());return a&&x.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",S,!0),S(),c&&$(c),()=>{b.disconnect(),x.disconnect(),e.removeEventListener("load",S,!0)}}function Or(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${je("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${je("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${je("minus",16)}</button></div>`}function Ms(e,t){return e.plan?.imageUrl?"available":t&&e.plan!==null?"unreported":"missing"}function Rl(e,t,a){const n=e.filter(i=>i.plan?.imageUrl),s=i=>i.kind==="above"?0:i.kind==="below"?1:2,l=[...n.length?n:e].sort((i,c)=>s(i)-s(c)||Math.abs(i.level)-Math.abs(c.level)||i.id.localeCompare(c.id))[0];return{floor:e.find(i=>i.id===t)??l,mode:a??(n.length?"plan":"list")}}function zd(e){return'<div class="pacom-tabs building-view-switch" role="group" aria-label="楼宇视图">'+["plan","list"].map(t=>'<button type="button" class="pacom-tab" data-building-view="'+t+'" aria-pressed="'+(t===e)+'">'+(t==="plan"?"楼层图":"楼层清单")+"</button>").join("")+"</div>"}function Od(e,t,a){const n=o(a.name),s=o(a.id),l=e.canEdit&&e.caps.spatial&&ma(e.tree,e.session.scope,a.id),i=a.plan,c=i?.imageUrl?'<div class="bfp-scroll" role="region" aria-label="楼层图纸浏览区" tabindex="0"><div class="bfp-frame"><div class="bfp-sheet"><img src="'+o(i.imageUrl)+'" alt="'+o(t.name)+" "+n+' 平面图">'+Qs(a,e.tree.zones)+"</div></div></div>":"",y=Ms(a,e.session.scope.deploymentAccess==="project-directory")==="unreported"?'<div class="bfp-empty"><strong>空间目录尚未提供 '+n+" 的图纸信息</strong></div>":'<div class="bfp-empty"><strong>'+n+" 尚未上传楼层图</strong>"+(l?'<label class="pacom-btn dep-project-upload">上传图纸<input type="file" class="dep-project-file-input" aria-label="上传 '+n+' 图纸" accept="image/*" data-upload-floor="'+s+'"></label>':"<span>可由具有编辑权限的成员上传图纸。</span>")+"</div>";return'<section class="bfp" data-building-plan="'+s+'" aria-label="'+n+' 楼层图"><div class="bfp-header"><h3>'+n+"</h3>"+(e.planChangeAlerts[a.id]?'<span class="pacom-badge pacom-badge--warning">换图待核对</span>':"")+'<button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="'+s+'">楼层详情</button></div><div class="bfp-workbench"><div class="bfp-canvas">'+(c||y)+(c?Or():"")+"</div>"+sl(e.sortedBuildingFloors(t.id),a.id,"preview-floor")+"</div></section>"}function Aa(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Nd(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ia(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const ao={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},_s={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},No={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Ho={outdoor:"室外场地","shared-underground":"地下空间"},co={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Zi=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Nr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Gi=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Hd=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function Sn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Hd.has(e.hardwareBinding.protocol))}function Hr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function ks(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const zl={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Ki={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Ud=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Wd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function no(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const y=/^\d+$/.test(l[1])?Number(l[1]):zl[l[1]];if(y)return`B${y}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const c=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(c)return`${Number(c[1])}F`;const u=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(u){const y=/^\d+$/.test(u[1])?Number(u[1]):zl[u[1]];if(y)return`${y}F`}return null}function il(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function Fs(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await il(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const c=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),u=Math.max(1,Math.round(i.naturalWidth*c)),y=Math.max(1,Math.round(i.naturalHeight*c)),p=document.createElement("canvas");p.width=u,p.height=y;const r=p.getContext("2d");if(!r){s(n);return}r.drawImage(i,0,0,u,y);const m=p.toDataURL("image/webp",a);s(m.length>0&&m.length<n.length?m:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function Ol(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Ur(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Nc(t.devices,e.deviceCount,a)}function Vd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function ll(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!Ur(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function yn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Vd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&Ur(t,n,e.isDemoMode?"demo":"live"),c=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),u=ll(e,t.floorId),y=u?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:u?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y};if(t.status==="draft")return{actionLabel:c?"已退回整改":"阶段留档",badgeLabel:c?"已退回":"阶段留档",badgeCls:c?"pacom-badge--critical":"pacom-badge--warning",validityLabel:c?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:c,canSignOff:!1,latestEffectiveVersion:y};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:y};const p=e.tree.floors.find($=>$.id===t.floorId),r=e.tree.buildings.find($=>$.id===p?.buildingId),m=e.session.scope,h=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),S=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:h?S?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:h?S?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(h&&!S&&m.canReceiveDelivery&&!m.allowedZoneIds?.length&&r?.projectId===t.projectId&&m.allowedProjectIds.includes(t.projectId)&&m.allowedBuildingIds.includes(r.id)&&m.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:y}}function Wr(e,t,a){const n=a??go(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:ll(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",c=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:c,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function go(e,t){const a=e.tree.floors.find(f=>f.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],c=e.deferredFloorIds.has(t),u=!!a?.plan,y=i.filter(f=>!!f.planPoint).length,p=i.filter(f=>f.physicalInstalled&&!!f.hardwareBinding).length,r=i.filter(f=>f.connectivity==="online").length,m=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),h=!m||m.dirty||!m.lastSyncedAt,S=e.planChangeAlerts[t]??null,$=Wn(a),L=e.floorFttRecords[t],g=L?.edgeSyncVersion!=null?L.edgeSyncVersion===m?.version:!!(L?.configSignature&&L.configSignature===e.floorCurrentSignatures?.[t]),b=!h&&!S&&!$&&g&&L?.floorId===t&&L.deviceCount===i.length&&Number.isFinite(Date.parse(L.passedAt))?L:null,x=[];return e.floorCurrentSignatures?.[t]||x.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&x.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&x.push("全层验收需要完整楼层权限"),c||(s==="forbidden"?x.push(l||"无权查看本层设备（403）"):s==="error"?x.push(l||"设备列表加载失败"):(u||x.push("待上传平面底图"),i.length===0&&x.push("本层尚无登记设备"),i.length>0&&y<i.length&&x.push(`未标记 ${i.length-y} 台`),i.length>0&&p<i.length&&x.push(`待绑定或复核 ${i.length-p} 台`),i.length>0&&r<i.length&&x.push(`待入网或离线 ${i.length-r} 台`),h&&x.push("待同步边缘配置"),S&&x.push("换图后待核对点位"),$&&x.push("局部部署边界待复核"),a&&e.tree.zones.some(f=>f.floorId===t&&bo(f,a))&&x.push("功能区轮廓待复核"),i.length>0&&!b&&x.push("尚未通过全层自检（FTT）"))),{hasPlan:u,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:y,boundVerifiedCount:p,onlineCount:r,syncDirty:h,planAlert:S,fttRecord:b,deferred:c,blockers:x,readyForFormalFreeze:!c&&s==="loaded"&&i.length>0&&x.length===0}}function Zd(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function rl(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function Hn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${je("info",14)}</button>`}function Ws(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function Ci(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Xt=e=>"building"in e?e.building:e.project,Jo=e=>"building"in e?"楼宇":"项目";function Nl(e,t){return e.tree.buildings.filter(a=>a.projectId===t.id).map(a=>{const n=e.tree.floors.filter(c=>c.buildingId===a.id),s=!e.hasFullSpatialInventory,l=n.filter(c=>c.kind==="above").length,i=n.filter(c=>c.kind==="below").length;return{building:a,project:t,buildingIds:[a.id],partial:s,floorCount:l+i,floors:!n.length&&a.managedFloorMode==="deferred"?s?"暂无可见楼层":"尚未建档":i?`${l}，地下 ${i}`:String(l),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(a.id)}}).sort((a,n)=>a.building.name.localeCompare(n.building.name,"zh-CN",{numeric:!0}))}const Gd=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function Kd(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+Gd.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${je(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function Yd(e,t=!1){const a=Xt(e),n=Jo(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${je("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,c=a.imageUrl?.trim();return`<span class="${s}${c?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${c?"封面":l}">
    ${c?`<img alt="" src="${o(c)}"><template>${i}</template>`:i}</span>`}function cl(e,t){const a=Xt(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function Vs(e,t){const a=Xt(e),n=Jo(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=c=>`<button type="button" role="menuitem" tabindex="-1" ${c?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-view-catalog-project"}="${o(a.id)}">${je(c?"pencil-line":"eye")}<span>${c?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${je("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function oo(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Zs(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function dl(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?oo(e.partial?"可见楼层":"楼层",e.floors)+oo("建筑面积",Zs(e.building)):oo("项目类型",n.projectType)+oo(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+oo("项目地址",Ws(n))+oo("项目说明",n.description,"is-description");return Gs(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${cl(e,"pd-title-link")}</${a}>${Vs(e,t)}</header>${"building"in e?'<p class="space-kind-caption">'+o(e.building.usage?"楼宇 · "+e.building.usage:"楼宇")+"</p>":""}<dl class="pd-project-facts">${s}</dl></div>`}function Gs(e,t=!1){const a=Xt(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${Yd(e,t)}</button>`}function Vr(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function Xd(e,t,a){const n=e[0]?Jo(e[0]):"项目",s=n==="楼宇",l=p=>"building"in p?p.floorCount:p.buildingIds.length,i=[...e].sort((p,r)=>{const m=Xt(p).name.localeCompare(Xt(r).name,"zh-CN",{numeric:!0});return t==="name"?m*(a?1:-1):(l(p)-l(r))*(a?1:-1)||m}),c=(p,r)=>`<th scope="col"${p===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${p}" aria-label="按${r}${p===t&&a?"降序":"升序"}排列">${r}${je(p===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,u=(e.some(p=>p.partial)?"可见":"")+(s?"楼层":"楼宇数量");function y(p){return"building"in p?[p.floors,Zs(p.building)]:[p.project.projectType||"未填写",String(p.buildingIds.length),Ws(p.project)||"未填写"]}return Vr(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${c("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${c("count",u)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(p=>`<tr><td>${Gs(p,!0)}</td><td>${cl(p,"pd-row-name")}</td>${y(p).map(r=>"<td>"+o(r)+"</td>").join("")}<td>${Vs(p,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(p=>`<li>${Gs(p,!0)}<button type="button" class="pd-compact-open" ${"building"in p?"data-drill-building":"data-open-project"}="${o(Xt(p).id)}" aria-label="打开${o(Xt(p).name)}"><span class="pd-compact-name">${o(Xt(p).name)}</span><span>${"building"in p?u+" "+o(p.floors)+"　"+Zs(p.building):o(p.project.projectType||"类型未填写")+"　"+u+" "+p.buildingIds.length}</span>${"building"in p?"":"<span>"+o(Ws(p.project)||"地址未填写")+"</span>"}</button>${Vs(p,"compact")}</li>`).join("")}</ul></div>`}function Jd(e){return Vr(e.length,e[0]?Jo(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(Xt(t).name)}">${dl(t,"card")}</article>`).join("")+"</div>"}function qi(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const Ks={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Zr=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Gr={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Qd=[...new Set([...Object.keys(Gr),...Intl.supportedValuesOf?.("timeZone")??[]])],Kr=e=>Gr[e]??e;function ep(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function Yr(e){return e.floors.map(t=>'<button type="button" class="space-level-link" data-show-space="'+o(e.id)+'" data-space-floor="'+o(t.id)+'" data-open-drawing>'+o(t.name)+"</button>").join("")}function Xr(e,t){if(!e.length)return"";const n=[...e].sort((s,l)=>+(s.kind!=="outdoor")-+(l.kind!=="outdoor")).map(s=>{const l=s.kind==="outdoor",i=l?"":Yr(s);return'<div class="pd-space-row"><div class="pd-space-label">'+je(l?"map":"layers",16)+'<button class="space-name-link" type="button" data-show-space="'+o(s.id)+'"'+(l?" data-open-drawing":"")+">"+o(s.name)+"</button>"+(s.usage?"<span>"+o(s.usage)+"</span>":"")+"</div>"+(i?'<div class="pd-space-links">'+i+"</div>":"")+"</div>"}).join("");return'<section class="pd-spaces" aria-label="'+t+'"><h3 class="catalog-section">'+t+'</h3><div class="pd-space-group">'+n+"</div></section>"}function fa(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function Hl(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"暂无历史记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function Jr(e,t,a){const n=e.location,s=zr(n);return'<details class="pd-section" data-system-info><summary>系统信息'+je("chevron-down",14)+"</summary><dl><dt>"+t+' ID</dt><dd class="pd-id"><code title="'+o(e.id)+'">'+o(e.id)+'</code><button type="button" data-copy-id aria-label="复制完整'+t+' ID">复制</button></dd>'+fa("创建时间",Hl(e.createdAt,a))+fa("最近修改",Hl(e.updatedAt,a))+(s&&Wa(n?.crs)?fa(t+"位置",s+"（"+yo(n?.crs)+"）"):"")+'</dl><span role="status" class="pd-copy-status"></span></details>'}function Qr(e,t,a){const n=t==="项目"?"data-open-edit-proj":"data-profile-edit-building";return'<header class="pd-profile-header"><h2>'+o(e)+"</h2>"+(a?'<button type="button" class="pacom-btn pd-edit" '+n+' aria-label="编辑'+t+'">'+je("pencil-line",16)+"编辑</button>":"")+'<button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+je("x",16)+"</button></header>"}function ec(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+je("image",20)+"<span>暂无图片</span></div>"}function tp(e,t,a,n){const s=e.location,l=Bd(e),i=l?'<a href="'+o(l)+'" target="_blank" rel="noopener noreferrer">在地图中查看</a>':"",c=s?.confirmed&&Nn(s)&&Wa(s.crs)&&t?'<details class="pd-section" data-recorded-map><summary><span>'+je("map-pin",16)+"项目位置</span>"+je("chevron-down",14)+'</summary><div class="pd-map-slot"><figure hidden><div class="pd-map-plane"><img alt="项目位置" draggable="false"><span aria-hidden="true" class="pd-position-pin">'+je("map-pin",20)+'</span></div><figcaption class="reg-map-attribution"></figcaption></figure><span role="status"></span></div>'+(i||'<button type="button" class="pd-map-link" data-expand-recorded-map disabled>在地图中查看</button>')+"</details>":i?'<div class="pd-section pd-location-external">'+je("map-pin",16)+"项目位置 "+i+"</div>":"";return Qr(e.name,"项目",a)+(n?'<p class="pacom-row-sub pd-owner">'+o(n)+"</p>":"")+ec(e.imageUrl,e.name+"项目封面")+"<dl>"+fa("项目类型",e.projectType)+fa("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+fa("详细地址",e.address)+fa("时区",e.timezone?Kr(e.timezone):void 0)+fa("项目说明",e.description)+"</dl>"+c+Jr(e,"项目",e.timezone)}function ap(e,t,a,n,s){return Qr(e.name,"楼宇",s)+'<p class="pacom-row-sub pd-owner">'+o(t.name)+"</p>"+ec(e.imageUrl,e.name+"楼宇图片")+"<dl>"+fa("楼宇类型",e.usage)+fa(n?"可见楼层":"楼层",a)+fa("建筑面积",Zs(e))+fa("楼宇地址",e.address)+fa("楼宇说明",e.description)+"</dl>"+Jr(e,"楼宇",t.timezone)}function np(e){const t=[...e.querySelectorAll("details.pd-section")],a=new Set;for(const i of t)i.onclick=c=>{c.target.closest("summary,[data-expand-recorded-map]")&&a.add(i)};function n(){if(!(!e.open||!e.isConnected)){for(const i of t)a.has(i)||(i.open=!0);for(const i of t){if(e.scrollHeight<=e.clientHeight+1)break;a.has(i)||(i.open=!1)}}}n();const s=new ResizeObserver(n);s.observe(e),document.fonts?.ready.then(n);const l=e.querySelector("[data-copy-id]");return l&&(l.onclick=async()=>{const i=e.querySelector(".pd-id code"),c=e.querySelector(".pd-copy-status");try{await navigator.clipboard.writeText(i.textContent??""),c.textContent="已复制完整 ID。"}catch{const u=window.getSelection(),y=document.createRange();y.selectNodeContents(i),u?.removeAllRanges(),u?.addRange(y),c.textContent="请复制选中的完整 ID。"}}),()=>s.disconnect()}function op(e,t,a,n,s=!1,l=!1){const i=e.floors.find(h=>h.id===a),c=n.filter(h=>e.relatedBuildingIds.includes(h.id)).map(h=>h.name).join("、"),u=i?.name??e.name,y=i?t.name+" / "+e.name:t.name,p='<header class="pd-profile-header"><h2>'+o(u)+'</h2><button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+je("x",16)+'</button></header><p class="space-parent">'+o(y)+"</p>",r=Ho[e.kind],m="<dl>"+(!i&&e.name!==r?fa("空间类型",r):"")+fa("用途",e.usage)+'<dt>关联楼宇</dt><dd class="space-related-value"><span>'+o(c||(l?"暂无可见楼宇":"仅项目入口"))+"</span>"+(!i&&s&&n.length?'<button type="button" class="space-section-action" data-sp="relations">编辑关联楼宇</button>':"")+"</dd></dl>";return i?p+m:e.kind==="outdoor"?p+m+'<section class="space-profile-section"><header class="space-section-head" data-space-boundary><h3>地表边界</h3>'+(s?'<button type="button" class="space-section-action" data-sp="boundary">'+(e.boundary?.length?"编辑边界":"绘制边界")+"</button>":"")+"</header><p>"+(e.boundary?.length?"已登记边界":"尚未登记边界")+"</p></section>":p+m+'<section class="space-profile-section"><header class="space-section-head" data-space-levels><h3>地下楼层</h3>'+(s?'<button type="button" class="space-section-action" data-sp="levels">'+je("plus",16)+" 添加地下楼层</button>":"")+"</header>"+e.floors.map(h=>'<button class="space-floor-row" type="button" data-open-drawing aria-label="'+o(h.name)+'" data-show-space="'+o(e.id)+'" data-space-floor="'+o(h.id)+'">'+o(h.name)+"<small>"+(h.sheets?.draft||h.sheets?.current||h.plan?"查看图纸":"暂无图纸")+"</small>"+je("chevron-right",16)+"</button>").join("")+(e.floors.length?"":"<p>暂无可访问的地下楼层。</p>")+"</section>"}function Ds(e,t,a,n,s,l){return!n||!a.canEditDeployment||!ma(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":Lr(s)}function Ul(e,t,a,n,s,l,i){const c=a.buildings.filter(f=>e==="project"?f.projectId===t:f.id===t),u=new Set(c.map(f=>f.id)),y=e==="project"?t:c[0]?.projectId,p=e==="project"?(a.projectSpaces??[]).filter(f=>f.projectId===t):[],r=[...a.floors.filter(f=>u.has(f.buildingId)),...p.flatMap(f=>f.floors)],m=[e==="project"&&c.length?"楼宇":"",p.length?"共用区域":"",r.length?"楼层":""].filter(Boolean),h=m.length?"将一并删除所属"+m.join("、")+"及其配置。删除后无法恢复。":"删除后无法恢复。",S=s&&n.canEditDeployment&&y!==void 0&&a.projects.some(f=>f.id===y)&&n.allowedProjectIds.includes(y)&&c.every(f=>n.allowedBuildingIds.includes(f.id))&&p.every(f=>n.allowedProjectSpaceIds?.includes(f.id))&&r.every(f=>n.allowedFloorIds.includes(f.id))&&!n.allowedZoneIds?.length,$=new Map;for(const f of r){const W=l.get(f.id);S&&W&&i[f.id]?.state==="loaded"&&W.every(O=>O.floorId===f.id)&&$.set(f.id,W)}const L=new Map;let g=!1;function b(){if(!S)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!g&&L.size)return{state:"retry",reason:[...L.values()].some(O=>O==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if($.size!==r.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const f=Lr([...$.values()].flat());return{state:f?"blocked":"ready",reason:f}}async function x(f,W){if(g||!S)return;const O=r.filter(ae=>!$.has(ae.id));g=!0;try{for(let ae=0;ae<O.length&&W();ae+=4)await Promise.all(O.slice(ae,ae+4).map(async ce=>{try{const E=await f(ce.id);if(E.some(V=>V.floorId!==ce.id))throw new Error("设备清单与楼层不符");$.set(ce.id,E),L.delete(ce.id)}catch(E){L.set(ce.id,qa(E).status)}}))}finally{g=!1}}return{kind:e,id:t,impact:h,status:b,readMissing:x}}function xn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${je(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${je("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function Po(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function sp(e,t,a,n="cards",s){const{tree:l,canEdit:i,caps:c}=e;if(l.projects.length===0)return xn(i,c.spatial,"layers","deployment",e.hasFullSpatialInventory);const u=l.projects.find(p=>p.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!u)return qi(n);const y=l.buildings.filter(p=>p.projectId===u.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const p=y.find(S=>S.id===e.activeBuildingId)??y[0]??null;if(!p)return qi(n,"楼宇");const r=e.sortedBuildingFloors(p.id);if(e.projectDrill==="floor"){const S=r.find($=>$.id===e.activeFloorId)??r[0];if(S){if(e.session.scope.deploymentAccess==="project-directory"){const $=l.zones.filter(L=>L.floorId===S.id);return tc(u.name,p.name,S.name)+'<h3 class="dep-project-root-name">功能区</h3>'+($.length?'<ul class="pacom-list">'+$.map(L=>"<li>"+o(L.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return dp(e,u,p,r,S,t,a)}}const m=(l.projectSpaces??[]).filter(S=>S.projectId===u.id&&S.relatedBuildingIds.includes(p.id));return'<div class="dep-building-summary">'+lp(u.name)+'<span class="pacom-row-sub dep-project-managed-description">'+o(ip(r,e.hasFullSpatialInventory))+"</span></div>"+(s?.mode==="plan"&&s.floor?Od(e,p,s.floor):cp(e,p))+'<div class="dep-building-related">'+Xr(m,"关联空间")+"</div>"}return qi(n,"楼宇")}function ip(e,t){const a=e.filter(l=>l.kind!=="roof").length,n=e.filter(l=>l.kind==="below").length;return(t?"已建档":"可见")+" "+a+" 层"+(n?"（其中地下 "+n+" 层）":"")}function lp(e){return`<nav class="dep-project-location" aria-label="返回上级"><button type="button" class="dep-project-location-link" data-proj-drill="overview" aria-label="返回项目 ${o(e)}">${je("arrow-left",14)} 返回项目</button></nav>`}function tc(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function rp(e,t){const a=e.tree.buildings.find(c=>c.id===t);if(!a||!e.canEdit||!e.caps.spatial||e.session.scope.allowedZoneIds?.length)return"";const n=e.sortedBuildingFloors(t),s=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?rl(a,n,e.tree.projectSpaces).length:0,l=o(t),i=(c,u)=>'<button type="button" tabindex="-1" class="catalog-floor-action" role="menuitem" '+c+">"+o(u)+"</button>";return(n.some(c=>!c.areaSqm)?i('data-batch-fill-area="'+l+'"',"批量填面积"):"")+(n.length&&s?i('data-fill-missing-floors="'+l+'"',"补齐缺失 "+s+" 层"):"")+(n.length>0&&n.every(c=>c.plan)?i('data-open-batch-modal="1"',"批量替换底图"):"")}function cp(e,t){const{caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length,s=e.session.scope.deploymentAccess==="project-directory",l=Po(n,a.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(t.id),c=i.filter(b=>Ms(b,s)==="missing"),u=i.filter(b=>b.plan?.imageUrl).length,y=u+c.length<i.length,p=c.length,r=p===1?c[0]:null,m=i.filter(b=>e.tree.zones.filter(x=>x.floorId===b.id).length===0).length;e.hasFullSpatialInventory&&t.managedFloorMode==="whole"&&rl(t,i,e.tree.projectSpaces);const S=i.filter(b=>!b.areaSqm).filter(b=>b.kind==="above"?!0:b.kind==="below"?e.batchAreaIncludeBelow:b.kind==="roof"?e.batchAreaIncludeRoof:!1),$=e.floorListSearch.trim().toLowerCase(),L=$&&i.some(b=>b.name.toLowerCase()===$),g=i.filter(b=>{if(L&&b.name.toLowerCase()!==$||e.floorListFilter==="missing_plan"&&Ms(b,s)!=="missing"||!s&&e.floorListFilter==="missing_zone"&&e.tree.zones.some(x=>x.floorId===b.id))return!1;if($){const x=e.tree.zones.filter(f=>f.floorId===b.id).map(f=>f.name).join(" ");if(!`${b.name} ${x}`.toLowerCase().includes($))return!1}return!0});return`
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${S.length===0||!n||!a.spatial?"disabled":""}>应用至 ${S.length} 个空缺层</button>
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
                ${g.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':g.map(b=>{const x=e.tree.zones.filter(W=>W.floorId===b.id),f=Ms(b,s);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(b.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${f==="available"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(b.name)}</strong>
                                  ${b.managementBoundary?.mode==="partial"?`<small class="pacom-row-sub">${o(b.managementBoundary.areaName)}</small>${Wn(b)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:""}
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${b.areaSqm?`${b.areaSqm} m²`:"—"}</span></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${b.plan?.imageUrl?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(t.name)} ${o(b.name)} 平面底图" data-lb-src="${o(b.plan.imageUrl)}" title="查看大图"><img src="${o(b.plan.imageUrl)}" alt="${o(b.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[b.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[b.id]?"换图待核对":"已就绪"}</span>`:f==="unreported"?'<span class="pacom-row-sub">未提供图纸信息</span>':'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  ${n&&a.spatial?`<label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1">
                                    <span>${b.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${o(b.id)}" accept="image/*" data-upload-floor="${o(b.id)}" ${l} />
                                  </label>`:""}
                                </div>
                              </td>
                              <td>
                                ${x.length>0?`<span>${x.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(x.slice(0,2).map(W=>e.getZoneLabel(W.id)).join("、"))}${x.length>2?"…":""}</span>`:`<span class="pacom-row-sub">${s?"暂无可见功能区":"未划分"}</span>`}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${o(b.id)}">${n?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>${g.length} / ${i.length} 条记录 · ${s?"可查看图纸":"已传底图"} ${u}</span>
          </div>
        </div>`}
    </div>
  `}function dp(e,t,a,n,s,l,i){const{canEdit:c,caps:u}=e,y=Po(c,u.spatial,"待后端空间建档接口对接"),p=Po(c,u.floorDocs,"待后端工程资料接口对接"),r=e.tree.zones.filter(b=>b.floorId===s.id),m=e.floorDocs.filter(b=>b.floorId===s.id),h=e.floorDevices.filter(b=>b.floorId===s.id),S=e.floorDeviceLoadState?.[s.id],$=Ds(s.id,e.tree,e.session.scope,u.spatial,e.buildingDevicesByFloor.get(s.id),S),L=n.filter(b=>b.id!==s.id),g=c&&u.spatial&&ma(e.tree,e.session.scope,s.id);return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${tc(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${r.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${je("building-2",16)}</button>${sl(n,s.id,"drill-floor-btn")}${s.plan?Or():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${g?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        ${g?`<label class="dep-plan-tool-btn dep-project-upload">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${y} />
        </label>`:""}
        ${!g||s.managementBoundary?.mode==="partial"||r.some(b=>b.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${y}>移除底图</button>`}
        ${l(s,!0)}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${je("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${g?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":c?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${g?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${y} />
               </label>`:""}
             </div>`}
    </div>


    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${S?.state==="loaded"?`已关联 ${h.length} 台设备`:"设备清单待核实"} ｜ ${r.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${$?`disabled title="${o($)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${r.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${m.length}）</button>
            </div>
            ${Hn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?r.length>0&&L.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${y}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!c||!u.floorDocs?"not-allowed":"pointer"}; opacity:${!c||!u.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${p} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${r.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Nr.map(b=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(b.key)}" data-tpl-floor="${o(s.id)}" ${y}>+ ${o(b.label)}</button>`).join("")}
                    </div>
                  </div>`:r.map(b=>e.editingZoneId===b.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(b.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(b.name)}" required ${y} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">功能区用途</span>
                                <select class="pacom-select" name="zCat" ${y}>
                                  ${Object.keys(co).map(x=>`<option value="${x}" ${b.category===x?"selected":""}>${co[x]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${y}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(b.name)} <span class="pacom-badge pacom-badge--neutral">${o(co[b.category]??b.category)}</span></span><span class="pacom-row-sub">${b.outline?bo(b,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(b.id)}" ${Wn(s)?'disabled title="请先复核局部部署边界"':y}>${b.outline?bo(b,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(b.id)}" ${y}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(b.id)}" ${y}>删除</button>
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
                    ${Object.keys(co).map(b=>`<option value="${b}">${co[b]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${y}>+ 添加功能区</button>
              </form>`:m.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':m.map(b=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(b.name)}</span>
                        <span class="pacom-row-sub">${o(b.boundScope)} · ${b.planVersion?`关联底图 v${b.planVersion}`:"未记录底图版本"} ｜ ${o(b.size)} ｜ ${o(b.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(b.id)}" data-doc-category="${o(b.id)}" aria-label="资料分类" style="width:108px;" ${Po(c,u.manageDocs,"待后端资料分类接口对接")}>
                          ${Ud.map(x=>`<option value="${x}" ${b.category===x?"selected":""}>${x}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(b.id)}">${b.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(b.id)}" ${Po(c,u.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function pp(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const On=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),up=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function zn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):up(On(a.north)+t.y*(On(a.south)-On(a.north))),crs:e.crs}}function Pa(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(On(t.lat)-On(a.north))/(On(a.south)-On(a.north))}}function sn(e,t){if(!Un(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Xo(n.source,t))?.display;return Un(a)&&a.crs===e.crs?a:void 0}function xa(e,t){if(!e||!Un(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function Un(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Wa(e.crs)}function ei(e){const t=e.bounds;if(!Un({lng:t.west,lat:t.north,crs:e.crs})||!Un({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function ti(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function mp(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=s.parentElement,c=e.querySelector("[role=status]"),u=l.querySelector(".pd-position-pin"),y=e.querySelector("[data-expand-recorded-map]"),p=l.parentElement;let r,m,h;function S(){if(!m||!s.naturalWidth||!l.clientWidth||!l.clientHeight)return;const b=l.clientWidth,x=l.clientHeight,f=Math.max(b/s.naturalWidth,x/s.naturalHeight),W=r?Math.min((b-28)/s.naturalWidth,(x-48)/s.naturalHeight):Math.max(f,Math.min(1,2*f)),O=s.naturalWidth*W,ae=s.naturalHeight*W,ce=(E,V,ee,Ie,B)=>{const $e=ee*V,ie=V<=E?(E-V)/2:Math.max(E-V,Math.min(0,E/2-$e));return Math.max(Ie-$e,Math.min(E-B-$e,ie))};i.style.width=O+"px",i.style.height=ae+"px",i.style.left=ce(b,O,m.x,14,14)+"px",i.style.top=ce(x,ae,m.y,24,4)+"px"}const $=new ResizeObserver(S);$.observe(l);function L(){r&&(p.prepend(l),r.close(),r.remove(),r=void 0,S(),y?.focus({preventScroll:!0}))}y&&(y.onclick=()=>{if(!m||r)return;r=document.createElement("dialog"),r.className="pd-map-viewer";const b=t.name+" · 项目位置";r.setAttribute("aria-label",b),r.innerHTML='<header><h2></h2><button type="button" class="pd-icon-button" aria-label="关闭地图">'+je("x",16)+"</button></header>",r.querySelector("h2").textContent=b,r.querySelector("button").onclick=L,r.oncancel=x=>{x.preventDefault(),L()},e.closest("dialog").append(r),r.append(l),r.showModal(),S()});const g=async()=>{if(!e.open){h?.abort(),h=void 0;return}if(m||h||!n?.confirmed)return;const b=h=new AbortController;c.textContent="正在读取地图…";try{const x=await a.frame({city:t.city,province:t.province,center:n},b.signal);if(b.signal.aborted)return;const f=ei(x),W=sn(x,n);if(!W||!xa(x,W)){c.textContent=n.crs!==x.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=f,await s.decode(),b.signal.aborted)return;m=Pa(x,W),u.style.left=m.x*100+"%",u.style.top=m.y*100+"%",ti(l.querySelector("figcaption"),x),l.hidden=!1,y&&(y.disabled=!1),S(),c.textContent=""}catch{b.signal.aborted||(c.textContent="地图暂时无法加载，重新展开可重试。")}finally{h===b&&(h=void 0)}};return e.addEventListener("toggle",g),e.open&&g(),()=>{h?.abort(),e.removeEventListener("toggle",g),$.disconnect(),r&&(r.close(),r.remove()),y&&(y.onclick=null)}}function fp(e,t,a,n,s,l,i,c){const u=M=>e.querySelector(M),y=u("[name=pAddr]"),p=u("#reg-places"),r=u("#reg-map"),m=u("[data-map-canvas]"),h=u("[data-map-image]"),S=u(".reg-map-pin"),$=u("[data-map-attribution]"),L=u("[data-map-toggle]"),g=u("[data-map-status]"),b=u("[data-search-status]"),x=e.querySelector("[data-map-keep-address]");let f=!1;const W=()=>c?c.preview():t.location;let O,ae=!1,ce=[],E=-1,V,ee,Ie,B,$e={x:.5,y:.5},ie=1,G=0,Be=0,qe=1,_=1;const U=(M,Z,ne)=>Math.max(Z,Math.min(ne,M)),X=M=>{b.textContent=M,b.hidden=!M};function J(){clearTimeout(V),ee?.abort(),ce=[],E=-1,p.hidden=!0,y.setAttribute("aria-expanded","false"),y.removeAttribute("aria-activedescendant"),X("")}function Me(){if(!ae||!O||!t.open||!m.clientWidth||!h.naturalWidth)return;const M=m.clientWidth,Z=m.clientHeight,ne=Math.max(M/h.naturalWidth,Z/h.naturalHeight)*ie;qe=h.naturalWidth*ne,_=h.naturalHeight*ne,G=U(M/2-$e.x*qe,M-qe,0),Be=U(Z/2-$e.y*_,Z-_,0),$e={x:(M/2-G)/qe,y:(Z/2-Be)/_},Object.assign(h.style,{width:qe+"px",height:_+"px",left:G+"px",top:Be+"px"});const ye=sn(O,t.pending??W());if(S.hidden=!xa(O,ye),ye&&!S.hidden){const se=Pa(O,ye);S.style.left=G+se.x*qe+"px",S.style.top=Be+se.y*_+"px"}}function De(){r.hidden=!t.open,L.setAttribute("aria-expanded",String(t.open)),u("[data-map-confirm]").disabled=!ae||!xa(O,t.pending),u("[data-map-use-address]").hidden=!t.nearby||!xa(O,t.pending),x&&(x.hidden=!t.pending&&!t.needsReview),t.open&&ae&&t.pending&&!xa(O,t.pending)&&(g.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Ye(M){Ie?.abort(),B?.abort();const Z=Ie=new AbortController;O=void 0,ae=!1,h.hidden=!0,S.hidden=!0,$.hidden=!0,g.textContent="正在读取底图…",De();try{if(!a)throw Error();const ne=await a.frame({...n(),center:M,zoom:t.zoom},Z.signal);if(Z.signal.aborted||i.aborted)return;const ye=ei(ne);O=ne,ie=1;const se=sn(ne,M);if($e=se&&xa(ne,se)?Pa(ne,se):{x:.5,y:.5},h.src=ye,await h.decode(),Z.signal.aborted||i.aborted)return;ae=!0,h.hidden=!1,ti($,ne);const Se=W();g.textContent=t.nearby||(t.pending?"请核对落点":Se&&Se.crs!==ne.crs&&sn(ne,Se)?"原位置已按底图配准显示，可重新选点。":Se&&Se.crs!==ne.crs?`当前坐标为 ${yo(Se.crs)}，此底图为 ${yo(ne.crs)}。可重新选点。`:"点击地图选择位置"),Me(),De()}catch{if(Z.signal.aborted||i.aborted)return;g.textContent="此范围的底图暂不可用，可保留手填地址。",De()}}function oe(M){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},J(),t.open=!0,De(),Ye(M??t.pending??W())}function pe(M){Ie?.abort(),B?.abort(),t.open=!1,M&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,De(),L.focus({preventScroll:!0})}async function Oe(M,Z){t.pending=M,t.source=Z,t.nearby=void 0,g.textContent="落点待确认",Me(),De(),B?.abort();const ne=B=new AbortController;try{const ye=await a?.reverse(M,ne.signal);if(ne.signal.aborted||i.aborted)return;t.nearby=ye?.address??ye?.label,ae&&xa(O,t.pending)&&(g.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),De()}catch{!ne.signal.aborted&&!i.aborted&&(g.textContent=ae&&xa(O,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Le(M){const Z=ce[M];Z&&(J(),Un(Z.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(Z),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,Un(Z.point)?(oe(Z.point),Oe(Z.point,"search"),m.focus({preventScroll:!0})):(c?.invalidate(),t.open&&pe(!1),De(),y.focus()))}function F(){t.beforeMap=void 0,c?.invalidate(),J(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,B?.abort(),t.open&&(Ie?.abort(),t.open=!1),De()}y.addEventListener("compositionstart",()=>{f=!0,J()}),y.addEventListener("compositionend",()=>{f=!1,P()}),y.addEventListener("input",P);function P(){F();const M=y.value.trim();if(f||M.length<2||!a)return;const Z=ee=new AbortController;V=setTimeout(async()=>{try{const ne=await a.search(M,n(),Z.signal);if(Z.signal.aborted||i.aborted)return;ce=ne.slice(0,8),p.replaceChildren(),E=-1,ce.forEach((ye,se)=>{const Se=document.createElement("div");Se.id="reg-place-"+se,Se.dataset.place=String(se),Se.setAttribute("role","option"),Se.setAttribute("aria-selected","false"),Se.textContent=ye.label,p.append(Se)}),p.hidden=!ce.length,y.setAttribute("aria-expanded",String(!!ce.length)),X(ce.length?"":"未找到候选，可保留手填地址。")}catch{!Z.signal.aborted&&!i.aborted&&X("地址检索暂不可用，可保留手填地址。")}},250)}p.addEventListener("pointerdown",M=>M.preventDefault()),p.addEventListener("click",M=>{const Z=M.target.closest("[data-place]");Z&&Le(Number(Z.dataset.place))}),y.addEventListener("blur",()=>J()),y.addEventListener("keydown",M=>{if(f||M.isComposing||M.keyCode===229||!ce.length)return;if(M.key==="Enter"&&E>=0){M.preventDefault(),Le(E);return}if(!["ArrowDown","ArrowUp"].includes(M.key))return;M.preventDefault(),E=U(E+(M.key==="ArrowDown"?1:-1),0,ce.length-1),Array.from(p.children).forEach((ne,ye)=>ne.setAttribute("aria-selected",String(ye===E)));const Z=p.children[E];y.setAttribute("aria-activedescendant",Z.id),Z.scrollIntoView({block:"nearest"})}),L.onclick=()=>{t.open?pe(!0):(oe(),m.focus({preventScroll:!0}))},u("[data-map-confirm]").onclick=()=>{if(!ae||!t.pending||!xa(O,t.pending))return;const M=t.pending,Z=t.location;(!Z?.confirmed||!Xo(Z,M))&&(t.location={...M,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),c?.reset(),t.needsReview=!1,pe(!1)},u("[data-map-cancel]").onclick=()=>pe(!0);function le(){t.location=void 0,c?.reset(),t.needsReview=!1,pe(!1),(e.querySelector("[data-manual-position] > summary")??y).focus()}u("[data-map-address-only]").onclick=le,x&&(x.onclick=le),u("[data-map-use-address]").onclick=()=>{t.nearby&&(y.value=t.nearby,l())};function xe(M){!O||!ae||(O.extentLabel?(ie=U(ie*2**M,1,8),Me()):(t.zoom=U(t.zoom+M,3,18),Ye(zn(O,$e))))}e.querySelectorAll("[data-map-zoom]").forEach(M=>M.onclick=()=>xe(Number(M.dataset.mapZoom)));let N;m.addEventListener("pointerdown",M=>{!ae||M.button!==0||M.target.closest("button,a")||(m.setPointerCapture(M.pointerId),N={id:M.pointerId,x:M.clientX,y:M.clientY,start:{...$e},moved:!1})}),m.addEventListener("pointermove",M=>{if(!N||M.pointerId!==N.id)return;const Z=M.clientX-N.x,ne=M.clientY-N.y;Math.abs(Z)+Math.abs(ne)>4&&(N.moved=!0),N.moved&&($e={x:N.start.x-Z/qe,y:N.start.y-ne/_},Me())}),m.addEventListener("pointercancel",()=>{N=void 0}),m.addEventListener("pointerup",M=>{if(!N||M.pointerId!==N.id||!O||!ae)return;const Z=N;if(N=void 0,Z.moved){if(!O.extentLabel){const ye={x:Z.start.x-(M.clientX-Z.x)/qe,y:Z.start.y-(M.clientY-Z.y)/_};Ye(zn(O,ye))}return}const ne=m.getBoundingClientRect();Oe(zn(O,{x:U((M.clientX-ne.left-G)/qe,0,1),y:U((M.clientY-ne.top-Be)/_,0,1)}),"map")}),m.addEventListener("keydown",M=>{if(M.target!==m||!O||!ae)return;if(M.key==="Enter"||M.key===" "){M.preventDefault(),t.pending?u("[data-map-confirm]").focus():Oe(zn(O,$e),"map");return}const Z=+(M.key==="ArrowRight")-+(M.key==="ArrowLeft"),ne=+(M.key==="ArrowDown")-+(M.key==="ArrowUp");if(Z||ne){M.preventDefault();const ye=sn(O,t.pending??W()),se=ye&&xa(O,ye)?Pa(O,ye):$e,Se={x:U(se.x+Z*12/qe,0,1),y:U(se.y+ne*12/_,0,1)};$e=Se,Oe(zn(O,Se),"map")}else(M.key==="+"||M.key==="-")&&(M.preventDefault(),xe(M.key==="+"?1:-1))}),e.addEventListener("keydown",M=>{f||M.isComposing||M.keyCode===229||M.key!=="Escape"||p.hidden&&!t.open||(M.preventDefault(),M.stopPropagation(),p.hidden?pe(!0):J())});const Ve=new ResizeObserver(Me);return Ve.observe(m),i.addEventListener("abort",()=>{J(),Ie?.abort(),B?.abort(),Ve.disconnect()},{once:!0}),t.open?oe():De(),{regionChanged:F}}const Oa=(e,t,a=!1)=>'<button type="button" class="pacom-btn'+(a?" pacom-btn--primary":"")+'" data-sp="'+e+'">'+t+"</button>",vn=e=>e instanceof Error?e.message:"操作失败，请重试。";function Yi(e){const t=e.trim().split(/[\s,，、]+/).filter(Boolean);if(t.some(n=>!/^B([1-9]|10)$/i.test(n)))throw Error("请按 B1、B2 的格式填写楼层号。");const a=t.map(n=>-Number(n.slice(1)));if(new Set(a).size!==a.length)throw Error("地下楼层号不能重复。");return a}function ac(e,t=[]){return'<fieldset class="spatial-form-set"><legend>关联楼宇</legend><div class="spatial-form-options">'+e.map(a=>'<label><input type="checkbox" name="building" value="'+o(a.id)+'"'+(t.includes(a.id)?" checked":"")+">"+o(a.name)+"</label>").join("")+"</div><small>勾选后可从楼宇进入此空间。访问权限单独设置。</small></fieldset>"}function gp(e,t,a,n,s,l){const i=document.createElement("dialog");i.className="dep-modal-scrim reg-dialog spatial-form-dialog sp-dialog",i.setAttribute("aria-label","创建空间");const c=(b,x)=>'<label><input type="radio" name="spaceKind" value="'+b+'" '+(b==="outdoor"?"checked":"")+">"+je(x,16)+Ho[b]+"</label>";i.innerHTML='<form class="dep-modal-card reg-form"><header class="dep-modal-head"><div><h3 class="dep-modal-title">创建空间</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">'+o(t.name)+'</span></p></div><button type="button" class="pacom-drawer-close" data-close-space aria-label="关闭">'+je("x",16)+'</button></header><div class="dep-modal-body"><div class="reg-fields"><p class="dep-modal-error" role="alert"></p><fieldset class="spatial-form-set"><legend>空间类型</legend><div class="spatial-form-types">'+c("outdoor","map")+c("shared-underground","layers")+'</div></fieldset><label class="spatial-form-field"><span>空间名称</span><input class="pacom-input" required maxlength="100" name="spaceName" value="'+Ho.outdoor+'"></label><label class="spatial-form-field"><span>用途</span><input class="pacom-input" name="usage" maxlength="120"></label><div class="spatial-form-levels" hidden><label class="spatial-form-field"><span>地下楼层</span><input class="pacom-input" disabled name="levels" placeholder="如 B1、B2" aria-describedby="space-level-format"></label><small id="space-level-format">可稍后添加，每层独立保存图纸。</small></div>'+(a.length?ac(a):"")+'</div></div><footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-sp="cancel">取消</button><button class="pacom-btn reg-primary" type="submit">创建空间</button></footer></form>',e.append(i),i.showModal();const u=i.querySelector("form"),y=u.querySelector("[name=spaceName]"),p=()=>u.querySelector("[name=spaceKind]:checked").value==="outdoor"?"outdoor":"shared-underground",r=u.querySelector("[name=levels]");let m=!1;u.addEventListener("input",b=>{b.target===y&&(m=!0);const x=p(),f=x==="outdoor";m||(y.value=Ho[x]),r.disabled=f,r.closest(".spatial-form-levels").hidden=f;let W="";if(!f)try{Yi(r.value)}catch(O){W=vn(O)}r.setCustomValidity(W),u.querySelector("[role=alert]").textContent=W,u.querySelector("[type=submit]").disabled=!y.value.trim()||!!W});let h=!1,S="",$="",L="";const g=()=>{i.close(),i.remove(),l.isConnected&&l.focus({preventScroll:!0})};i.oncancel=b=>{b.preventDefault(),h||g()},i.querySelector("[data-sp=cancel]").onclick=g,i.querySelector("[data-close-space]").onclick=()=>{h||g()},u.onsubmit=async b=>{if(b.preventDefault(),h)return;const x=u.querySelector("[role=alert]");x.textContent="";try{if(!L){const f=new FormData(u),W=y.value.trim();if(!W)throw y.focus(),Error("请填写空间名称。");const O={kind:p(),name:W,usage:String(f.get("usage")??"").trim(),relatedBuildingIds:f.getAll("building").map(String),levels:Yi(String(f.get("levels")??""))},ae=JSON.stringify(O);if(ae!==S&&($=crypto.randomUUID(),S=ae),h=!0,u.inert=!0,L=await n({...O,requestId:$}),!i.isConnected)return;for(const ce of u.querySelectorAll("input,select"))ce.disabled=!0;u.querySelector("[type=submit]").textContent="重新读取",u.querySelector("[data-sp=cancel]").textContent="关闭"}h=!0,u.inert=!0,await s(L),i.isConnected&&g()}catch(f){x.textContent=(L?"空间已创建。":"")+vn(f)}finally{u.inert=!1,h=!1}}}function vp(e,t,a){if(e.kind==="shared-underground"&&!t)return"";const n=Zo(e,t||void 0),s=n.draft??n.current,l=Oa("upload",je("upload",16)+(s?" 更换图纸":" 上传图纸"),!s),i=n.draft?Oa("calibrate","在项目地图上定位"):"",c=a&&s?'<details class="space-sheet-more"><summary aria-label="更多图纸操作">'+je("more-horizontal",16)+"</summary><div>"+i+l+(n.draft?Oa("discard",n.current?"放弃新图":"移除独立图纸"):"")+"</div></details>":"";return'<section class="sp-sheet" data-sheet-version="'+(s?.planVersion??0)+'"><div class="sp-sheet-heading"><h3>空间图纸</h3><span>'+(n.draft?"独立图纸":s?.calibration?"已校准 · V"+s.planVersion:"")+"</span></div>"+(s?'<div class="sp-preview"><img alt="图纸独立预览" src="'+o(s.imageUrl)+'"><span class="sp-preview-status" role="status" hidden>图纸暂时无法读取，可打开原图重试。</span><div class="sp-points"></div></div><p class="space-file-name">'+o(s.fileName)+"</p>"+(n.current&&n.draft?'<p class="sp-sub">项目地图继续使用已校准的 V'+n.current.planVersion+"。</p>":""):'<p class="sp-sub">尚无图纸。</p>')+'<div class="sp-buttons">'+(s?Oa("original","查看图纸",!0):"")+(a&&!s?l:"")+c+'</div><input type="file" aria-label="选择空间图纸" accept="image/png,image/jpeg,image/webp" hidden><p role="alert"></p></section>'}function bp(e,t){const{left:a,top:n,right:s,bottom:l}=Br(t);if(a===0&&n===0&&s===1&&l===1)return;const i=t.naturalWidth/t.naturalHeight;e.style.setProperty("--drawing-fit-width","min("+100/(s-a)+"cqw,"+100*i/(l-n)+"cqh)"),e.style.setProperty("--drawing-center-x",-50*(a+s)+"%"),e.style.setProperty("--drawing-center-y",-50*(n+l)+"%"),e.setAttribute("data-fit-ink","")}function nc(e,t,a,n){e.className="sp-original",e.removeAttribute("aria-labelledby"),e.setAttribute("aria-label","图纸原图"),e.innerHTML='<header><h2></h2><button type="button" class="pacom-btn" data-size disabled>原始尺寸</button>'+(n?'<button type="button" class="pacom-btn" data-original-details>空间资料</button>':"")+'<button type="button" class="pacom-btn" data-close>关闭</button></header><div class="sp-original-viewport" role="region" aria-label="图纸浏览区" tabindex="0"><img hidden><div class="sp-original-state"><span role="status"></span><button type="button" class="pacom-btn" data-retry hidden>重试</button></div></div>',e.querySelector("h2").textContent=t.fileName;const s=e.querySelector(".sp-original-viewport"),l=s.querySelector("img");l.alt=t.fileName;const i=e.querySelector("[data-size]"),c=s.querySelector(".sp-original-state"),u=c.querySelector("[role=status]"),y=c.querySelector("[data-retry]");l.onload=()=>{if(!e.open)return;bp(s,l),c.hidden=!0,l.hidden=!1,i.disabled=!1;const r=e.parentElement?.closest(".pd-profile")?.querySelector(".sp-preview img");r?.complete&&!r.naturalWidth&&(r.src=t.imageUrl)},l.onerror=()=>{u.textContent="图纸暂时无法读取，请重试或重新打开资料。",y.hidden=!1};const p=()=>{u.textContent="正在读取图纸…",y.hidden=!0,c.hidden=!1,l.hidden=!0,i.disabled=!0,l.src=t.imageUrl};y.onclick=()=>{s.focus({preventScroll:!0}),p()},i.onclick=()=>{const r=s.toggleAttribute("data-native");i.textContent=r?"适应窗口":"原始尺寸",r&&s.scrollTo((s.scrollWidth-s.clientWidth)/2,(s.scrollHeight-s.clientHeight)/2),s.focus({preventScroll:!0})},n&&(e.querySelector("[data-original-details]").onclick=n),e.querySelector("[data-close]").onclick=a,e.oncancel=r=>{r.preventDefault(),r.stopPropagation(),a()},e.onclick=r=>{if(r.target!==e)return;const m=e.getBoundingClientRect();(r.clientX<m.left||r.clientX>m.right||r.clientY<m.top||r.clientY>m.bottom)&&a()},e.showModal(),p()}function hp(e,t,a,n){const s=document.createElement("dialog"),l=()=>{n.removeEventListener("abort",l),s.close(),s.remove(),a.isConnected&&a.focus({preventScroll:!0})};n.addEventListener("abort",l,{once:!0}),e.append(s),nc(s,t,l)}function yp(e,t,a,n,s,l,i,c){const u=new AbortController,y=a||void 0,p=E=>e.querySelector(E),r=(E,V)=>{const ee=p('[data-sp="'+E+'"]');ee&&(ee.onclick=V)},m=e.querySelector(".sp-sheet");let h=!1;async function S(E){if(h||!e.isConnected)return;h=!0,e.setAttribute("aria-busy","true");const V=e.querySelector(".sp-relations [role=alert],.sp-edit [role=alert]")??e.querySelector(".sp-sheet>[role=alert],.sp-levels [role=alert]");try{await l(E)}catch(ee){V&&(V.textContent=vn(ee))}finally{h=!1,e.removeAttribute("aria-busy")}}if(r("relations",()=>{if(p(".sp-relations"))return;const E=p("[data-sp=relations]"),V=document.createElement("form");V.className="sp-relations",V.innerHTML=ac(i,t.relatedBuildingIds)+'<p role="alert"></p><footer>'+Oa("cancel-relations","取消")+'<button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存</button></footer>',E.closest("dl").after(V),E.hidden=!0;const Ie=[...V.querySelectorAll("[name=building]")],B=V.querySelector("[type=submit]"),$e=()=>Ie.some(G=>G.checked!==t.relatedBuildingIds.includes(G.value)),ie=()=>{h||(V.remove(),E.hidden=!1,E.focus({preventScroll:!0}))};V.oninput=()=>{B.disabled=!$e()},V.querySelector("[data-sp=cancel-relations]").onclick=ie,V.onkeydown=G=>{G.key==="Escape"&&(G.preventDefault(),G.stopPropagation(),ie())},V.onsubmit=async G=>{if(G.preventDefault(),h||!$e())return;const Be=Ie.filter(qe=>qe.checked).map(qe=>qe.value);V.inert=!0;try{await S({op:"related-buildings",relatedBuildingIds:Be})}finally{V.inert=!1}},Ie[0]?.focus()}),r("levels",()=>{if(p(".sp-levels"))return;const E=document.createElement("form");E.className="sp-levels",E.innerHTML='<label>地下楼层<input name="levels" required placeholder="例如 B3、B4"></label><p role="alert"></p><button class="pacom-btn" type="submit">添加</button>',e.append(E),E.querySelector("input").focus(),E.onsubmit=V=>{V.preventDefault();try{S({op:"levels",levels:Yi(E.querySelector("input").value)})}catch(ee){E.querySelector("[role=alert]").textContent=vn(ee)}}}),!m)return()=>u.abort();const $=Zo(t,y),L=$.draft??$.current,g=p("[data-sp=original]");L&&g&&(g.onclick=()=>hp(e,L,g,u.signal));const b=m.querySelector(".sp-preview img"),x=m.querySelector(".sp-preview-status");if(b&&x){const E=()=>{const V=b.complete&&!b.naturalWidth;b.hidden=V,x.hidden=!V,m.querySelector(".sp-points").hidden=V};b.addEventListener("load",E,{signal:u.signal}),b.addEventListener("error",E,{signal:u.signal}),E()}const f=$.draft,W=m.querySelector("input");r("upload",()=>W.click());const O=m.querySelector("details"),ae=O?.querySelector("summary");if(O&&ae&&(O.addEventListener("keydown",E=>{E.key==="Escape"&&O.open&&(E.preventDefault(),E.stopPropagation(),O.open=!1,ae.focus())}),O.addEventListener("click",E=>{if(!E.target.closest("button"))return;const V=O.contains(document.activeElement);O.open=!1,V&&ae.focus()}),e.addEventListener("pointerdown",E=>{O.contains(E.target)||(O.open=!1)},{signal:u.signal})),W.oncancel=()=>(ae??p("[data-sp=upload]"))?.focus(),W.onchange=async()=>{const E=W.files?.[0];if(!E||h)return;const V=m.querySelector("[role=alert]");try{if(E.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const ee=await il(E),Ie=new Image;Ie.src=ee,await Ie.decode(),u.signal.aborted||await S({op:"upload",floorId:y,fileName:E.name,imageUrl:ee,widthPx:Ie.naturalWidth,heightPx:Ie.naturalHeight})}catch(ee){V.textContent=vn(ee)}finally{W.value=""}},r("discard",()=>{if($.current){S({op:"discard",floorId:y});return}if(m.querySelector("[data-confirm-removal]"))return;const E=document.createElement("div");E.setAttribute("data-confirm-removal",""),E.innerHTML='<p>移除后，此空间将没有可查看的图纸。</p><div class="sp-buttons">'+Oa("keep","保留图纸")+Oa("remove","确认移除")+"</div>",m.append(E);const V=E.querySelector("[data-sp=keep]"),ee=()=>{E.remove(),ae?.focus()};V.onclick=ee,V.focus(),E.onkeydown=Ie=>{Ie.key==="Escape"&&(Ie.preventDefault(),Ie.stopPropagation(),ee())},E.querySelector("[data-sp=remove]").onclick=()=>void S({op:"discard",floorId:y})}),y&&$.current&&!f&&c){const E=m.querySelector(".sp-preview img");c(y).then(V=>{if(u.signal.aborted)return;const ee=m.querySelector(".sp-points"),Ie=V.flatMap(ie=>{const G=ie.planPoint&&Hc($,ie.planPoint.planVersion,ie.planPoint);return G?[{pt:G,name:ie.name}]:[]});function B(){const ie=Math.min(E.clientWidth/(E.naturalWidth||1),E.clientHeight/(E.naturalHeight||1)),G=E.naturalWidth*ie,Be=E.naturalHeight*ie;ee.style.inset="auto",ee.style.left=(E.clientWidth-G)/2+"px",ee.style.top=(E.clientHeight-Be)/2+"px",ee.style.width=G+"px",ee.style.height=Be+"px"}ee.innerHTML=Ie.map(({pt:ie,name:G})=>'<span class="sp-device" role="img" aria-label="'+o(G)+'" title="'+o(G)+'" style="left:'+100*ie.x+"%;top:"+100*ie.y+'%"></span>').join("");const $e=new ResizeObserver(B);$e.observe(E),E.addEventListener("load",B,{signal:u.signal}),B(),u.signal.addEventListener("abort",()=>$e.disconnect(),{once:!0})}).catch(()=>{u.signal.aborted||(m.querySelector("[role=alert]").textContent="本层设备点位暂不可读取。")})}function ce(E){if(e.querySelector(".sp-edit"))return;const V=f;if(!E&&!V)return;const ee=document.createElement("form");ee.className="sp-edit",e.classList.add("sp-editing"),m.hidden=!0,ee.innerHTML="<h3>"+(E?"绘制室外边界":"校准位置")+'</h3><p class="sp-sub">'+(E?"按边界顺序选点，可直接输入测绘坐标。":"先在图纸上选点，再选择项目地图上的对应位置或填入测绘坐标。至少三个控制点和一个独立检查点。")+'</p><div class="sp-panels">'+(E?"":'<figure><figcaption>图纸</figcaption><div class="sp-image"><img alt="校准图纸" src="'+o(V.imageUrl)+'"></div></figure>')+'<figure><figcaption>项目位置</figcaption><div class="sp-image sp-reference"><span>正在读取项目底图…</span></div><small class="sp-credit"></small></figure></div><div class="sp-fields">'+(E?"":'<label>图上 X（%）<input name="x" type="number" min="0" max="100" step="any"></label><label>图上 Y（%）<input name="y" type="number" min="0" max="100" step="any"></label>')+'<label>经度<input name="lng" type="number" step="any"></label><label>纬度<input name="lat" type="number" step="any"></label><label>坐标系<select name="crs"><option>CGCS2000</option><option>WGS84</option></select></label>'+(E?"":'<label>点类型<select name="role"><option value="control">控制点</option><option value="check">检查点</option></select></label>')+Oa("add","添加点")+'</div><ol class="sp-pair-list"></ol>'+(E?"":'<label class="sp-tolerance">允许误差（m）<input name="tolerance" type="number" step="any" min="0" placeholder="按项目测量要求填写"></label>')+'<p role="status"></p><p role="alert"></p><footer>'+Oa("cancel-edit","取消")+(E?"":Oa("verify","检查偏差"))+'<button type="submit" class="pacom-btn pacom-btn--primary">'+(E?"保存边界":"确认校准")+"</button></footer>",e.append(ee);const Ie=oe=>ee.elements.namedItem(oe),B=ee.querySelector("[role=alert]"),$e=ee.querySelector("[role=status]");let ie;const G=E?(t.boundary??[]).map(oe=>({ground:oe,image:{x:0,y:0},check:!1})):[];G[0]&&(Ie("crs").value=G[0].ground.crs);const Be=ee.querySelector("ol");function qe(){Be.innerHTML=G.map((Le,F)=>"<li>"+(E?"顶点":Le.check?"检查点":"控制点")+" "+(F+1)+"<span>"+Le.ground.lng.toFixed(6)+"°, "+Le.ground.lat.toFixed(6)+'°</span><button type="button" data-remove="'+F+'" aria-label="移除第 '+(F+1)+' 个点">'+je("x",14)+"</button></li>").join("");for(const Le of ee.querySelectorAll(".sp-dot"))Le.remove();const oe=ee.querySelector(".sp-panels figure:first-child .sp-image"),pe=ee.querySelector(".sp-reference"),Oe=(Le,F,P)=>{const le=Le.querySelector("img");if(!le?.naturalWidth)return;const xe=Math.min(Le.clientWidth/le.naturalWidth,Le.clientHeight/le.naturalHeight),N=le.naturalWidth*xe,Ve=le.naturalHeight*xe,M=document.createElement("span");M.className="sp-dot",M.textContent=String(P+1),M.style.left=(Le.clientWidth-N)/2+N*F.x+"px",M.style.top=(Le.clientHeight-Ve)/2+Ve*F.y+"px",Le.append(M)};G.forEach((Le,F)=>{!E&&oe&&Oe(oe,Le.image,F),ie&&Le.ground.crs===ie.crs&&Oe(pe,Pa(ie,Le.ground),F)})}const _=new AbortController;u.signal.addEventListener("abort",()=>_.abort(),{once:!0});const U=ee.querySelector(".sp-reference");s?s.frame({purpose:"directory",center:n.location,province:n.province,city:n.city},_.signal).then(async oe=>{const pe=new Image;pe.alt="项目定位底图",pe.src=ei(oe),await pe.decode(),!_.signal.aborted&&(ie=oe,U.replaceChildren(pe),ti(ee.querySelector(".sp-credit"),oe),qe())}).catch(()=>{_.signal.aborted||(U.textContent="底图暂不可用，请输入测绘坐标。")}):U.textContent="请输入测绘坐标。";const X=new ResizeObserver(qe);X.observe(U),_.signal.addEventListener("abort",()=>X.disconnect(),{once:!0}),ee.addEventListener("click",oe=>{const pe=oe.target,Oe=pe.closest(".sp-image"),Le=Oe?.querySelector("img");if(Oe&&Le?.naturalWidth){const P=Oe.getBoundingClientRect(),le=Math.min(P.width/Le.naturalWidth,P.height/Le.naturalHeight),xe=Le.naturalWidth*le,N=Le.naturalHeight*le,Ve={x:(oe.clientX-P.left-(P.width-xe)/2)/xe,y:(oe.clientY-P.top-(P.height-N)/2)/N};if(Ve.x<0||Ve.x>1||Ve.y<0||Ve.y>1)return;if(Oe===U&&ie){const M=zn(ie,Ve);Ie("lng").value=M.lng.toFixed(8),Ie("lat").value=M.lat.toFixed(8),Ie("crs").value=M.crs}else E||(Ie("x").value=(Ve.x*100).toFixed(4),Ie("y").value=(Ve.y*100).toFixed(4))}const F=pe.closest("[data-remove]");F&&(G.splice(Number(F.dataset.remove),1),qe(),$e.textContent="")});const J=oe=>{if(!Ie(oe).value.trim())throw Error("请补齐本组点位。");return Number(Ie(oe).value)};ee.querySelector("[data-sp=add]").onclick=()=>{try{const oe={lng:J("lng"),lat:J("lat"),crs:Ie("crs").value};if(!Uc(oe)||G.some(Oe=>Oe.ground.crs!==oe.crs))throw Error("请核对经纬度并使用同一坐标系。");const pe=E?{x:0,y:0}:{x:J("x")/100,y:J("y")/100};if(pe.x<0||pe.x>1||pe.y<0||pe.y>1)throw Error("图上坐标应在 0 至 100% 之间。");G.push({ground:oe,image:pe,check:!E&&Ie("role").value==="check"});for(const Oe of E?["lng","lat"]:["x","y","lng","lat"])Ie(Oe).value="";!E&&G.filter(Oe=>!Oe.check).length>=3&&(Ie("role").value="check"),qe(),B.textContent="",$e.textContent=""}catch(oe){B.textContent=vn(oe)}};const Me=()=>{const oe=ee.querySelector(".sp-image img");return{widthPx:V.widthPx||oe?.naturalWidth||0,heightPx:V.heightPx||oe?.naturalHeight||0}},De=()=>{const{widthPx:oe,heightPx:pe}=Me(),Oe=Wc(oe,pe,G,J("tolerance"));$e.textContent="最大偏差 "+Oe.maxErrorM.toFixed(2)+" m，符合本次允许误差。",B.textContent=""},Ye=ee.querySelector("[data-sp=verify]");Ye&&(Ye.onclick=()=>{try{De()}catch(oe){$e.textContent="",B.textContent=vn(oe)}}),ee.onsubmit=oe=>{oe.preventDefault();try{E||De(),S(E?{op:"boundary",vertices:G.map(pe=>pe.ground)}:{op:"calibrate",floorId:y,planVersion:V.planVersion,...Me(),pairs:G,toleranceM:J("tolerance")})}catch(pe){B.textContent=vn(pe)}},ee.querySelector("[data-sp=cancel-edit]").onclick=()=>{_.abort(),ee.remove(),m.hidden=!1,e.classList.remove("sp-editing"),(E?p("[data-sp=boundary]"):ae)?.focus()},qe(),ee.querySelector("input")?.focus()}return r("calibrate",()=>ce(!1)),r("boundary",()=>ce(!0)),()=>u.abort()}function oc(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(p=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),p&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const p=s.getBoundingClientRect(),{width:r,height:m}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-r-8,p.right-r))+"px",n.style.top=Math.max(8,Math.min(innerHeight-m-8,p.bottom+m+14<innerHeight?p.bottom+6:p.top-m-6))+"px"}function c(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function u(p,r){l();const m=document.getElementById(p.getAttribute("aria-controls")??"");if(!m||!e.contains(m))return;n=m,s=p,p.setAttribute("aria-expanded","true"),n.showPopover(),i();const h=c();(r==="first"?h[0]:r==="last"?h.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",p=>{const r=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");r?r===s?l(!0):u(r,p.detail===0?"first":void 0):p.target.closest("[role=menuitem]")&&l()},a);const y=p=>{const r=p.target;n&&!n.contains(r)&&!s?.contains(r)&&l()};return document.addEventListener("pointerdown",y,{...a,capture:!0}),document.addEventListener("focusin",y,a),e.addEventListener("keydown",p=>{const r=p.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");if(r&&(p.key==="ArrowDown"||p.key==="ArrowUp")){p.preventDefault(),p.stopPropagation(),u(r,p.key==="ArrowUp"?"last":"first");return}if(!n)return;if(p.key==="Escape"){p.preventDefault(),p.stopPropagation(),l(!0);return}if(p.key==="Tab"){l(!0);return}const m=c(),h=m.indexOf(document.activeElement),S={ArrowDown:(h+1)%m.length,ArrowUp:h<=0?m.length-1:h-1,Home:0,End:m.length-1}[p.key];S!==void 0&&(p.preventDefault(),p.stopPropagation(),m[S]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}function $p(e,t,a,n){const s=e.filter(p=>"building"in p),l=n?"可见楼宇":"楼宇";if(!a){const p=s.map(r=>'<article class="pd-card" aria-label="'+o(r.building.name)+'">'+dl(r,"card")+"</article>").join("");return'<div class="space-directory">'+(p?'<section class="space-buildings" aria-label="'+l+'"><h3 class="catalog-section">'+l+'</h3><div class="space-card-grid">'+p+"</div></section>":"")+Xr(t,"共用区域")+"</div>"}const i=s.map(p=>{const r=p.building;return'<tr><td><span class="space-list-name">'+(Gs(p,!0)+"<span>"+cl(p,"pd-row-name")+(r.usage?"<small>"+o(r.usage)+"</small>":"")+"</span>")+"</span></td><td>楼宇</td><td>"+o(p.floors)+"</td><td>"+Vs(p,"list")+"</td></tr>"}),u=[...t].sort((p,r)=>+(p.kind!=="outdoor")-+(r.kind!=="outdoor")).map(p=>{const r=p.kind==="outdoor",m=' data-show-space="'+o(p.id)+'"',h='<span class="space-list-symbol">'+je(r?"map":"layers",16)+'</span><span><button type="button" class="pd-row-name"'+m+(r?" data-open-drawing":"")+">"+o(p.name)+"</button>"+(p.usage?"<small>"+o(p.usage)+"</small>":"")+"</span>",S=r?"地表":Yr(p)||(n?"暂无可见楼层":"暂无楼层");return'<tr><td><span class="space-list-name">'+h+"</span></td><td>"+Ho[p.kind]+'</td><td><span class="pd-space-links">'+S+'</span></td><td><button type="button" class="space-details-button"'+m+' aria-label="查看'+o(p.name)+'资料">'+je("chevron-right",16)+"</button></td></tr>"}),y=(p,r)=>r.length?'<tbody aria-label="'+p+'"><tr class="space-table-group"><th scope="rowgroup" colspan="4">'+p+"</th></tr>"+r.join("")+"</tbody>":"";return'<div class="pd-tablebox"><table class="pd-table space-list" aria-label="项目空间列表"><colgroup><col><col><col><col></colgroup><thead><tr><th scope="col">名称</th><th scope="col">类型</th><th scope="col">'+(n?"可见楼层":"楼层")+'</th><th scope="col" aria-label="操作"></th></tr></thead>'+y(l,i)+y("共用区域",u)+"</table></div>"}const Xi=38*Math.PI/180,Ai=(e,t,a)=>Math.min(Math.max(e,t),a);function Ji(e,t,a){return{x:t,y:e.tilted?a/Math.cos(Xi):a}}function Uo(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(Xi)-n*t.scale*Math.sin(Xi):l;return{x:e.width/2+s,y:e.height/2+i}}function vo(e,t){const a=Ji(e,e.width/2,-e.height/2),n=Ji(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=Ai(t.scale,l,Math.max(l*6,3));return{scale:i,x:Ai(t.x,s/i,e.imageWidth-s/i),y:Ai(t.y,-a.y/i,e.imageHeight-n.y/i)}}function wp(e,t,a=0){if(!t.length)return vo(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(S=>S.x),s=t.map(S=>S.y),l=Math.min(...n),i=Math.max(...n),c=Math.min(...s),u=Math.max(...s),y=Math.min(.65*e.width,Math.max(1,e.width-a-24)),p=Math.min(y/Math.max(1,i-l),.53*e.height/Math.max(1,u-c),2),r=vo(e,{x:(l+i)/2,y:(c+u)/2,scale:p}),h=e.width/2+(i-r.x)*r.scale-(e.width-a);return h<=0?r:vo(e,{...r,x:r.x+h/r.scale})}function Sp(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(c=>[c,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const c=i.footprint;if(!c.length||!c.every(b=>b&&xa(e,{lng:b.lng,lat:b.lat,crs:b.crs??e.crs})))continue;const u=c.map(b=>Pa(e,{...b,crs:e.crs})),y=u[u.length-1];y.x===u[0].x&&y.y===u[0].y&&u.pop();let p=1/0,r=-1/0,m=1/0,h=-1/0;for(const b of u)p=Math.min(p,b.x),r=Math.max(r,b.x),m=Math.min(m,b.y),h=Math.max(h,b.y);if(!(r>p&&h>m)||!Vc(u.map(b=>({x:(b.x-p)/(r-p),y:(b.y-m)/(h-m)}))))continue;const S=c.reduce((b,x)=>b+x.lat,0)/c.length,$=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(S*Math.PI/180);if(!($>0))continue;const L=u.map(b=>({x:b.x*t,y:b.y*a})),g=i.heightMeters*t/$;Number.isFinite(g)&&l.push({base:L,height:g,depth:h*a})}return l.sort((i,c)=>i.depth-c.depth)}function xp(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,c){const u=document.createElementNS("http://www.w3.org/2000/svg","polygon");u.setAttribute("class",c),u.setAttribute("points",i.map(y=>y.x+","+y.y).join(" ")),s.append(u)}for(const i of t){const c=i.base.map(p=>Uo(a,n,p)),u=i.base.map(p=>Uo(a,n,p,i.height)),y=i.base.map((p,r)=>{const m=(r+1)%i.base.length;return{depth:p.y+i.base[m].y,points:[c[r],c[m],u[m],u[r]]}});for(const p of y.sort((r,m)=>r.depth-m.depth))l(p.points,"wall");l(u,"roof")}e.replaceChildren(s)}const kp=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}];function Ip(e,t,a,n,s){const l=e.querySelector(".map-plan-layer"),i=t.flatMap(b=>b.floors.map(x=>({id:x.id,name:x.name,space:b}))),c=[];for(const b of t){const x=b.kind==="outdoor"?[void 0]:b.floors.map(f=>f.id);for(const f of x){const W=Zo(b,f).current;W?.calibration&&c.push({space:b,floor:f,drawing:W})}}c.some(b=>b.floor===a.plane)||delete a.plane;const u=b=>kp.map(x=>Zc(Gc(b.drawing),x)),y=c.flatMap(u),p=e.querySelector(".sp-map-plane"),r=t.flatMap(b=>(b.kind==="outdoor"?[{id:"",name:b.name}]:b.floors.map(f=>({id:f.id,name:b.name+" · "+f.name}))).map(f=>({...f,space:b,sheets:Zo(b,f.id||void 0)})).filter(f=>f.sheets.current||f.sheets.draft)).sort((b,x)=>+(b.space.kind!=="outdoor")-+(x.space.kind!=="outdoor")),m=document.createElement("button"),h=document.createElement("div");m.type="button",m.className="map-drawing-trigger",m.setAttribute("aria-expanded","false"),h.id="map-drawing-choices",h.className="map-drawing-menu",h.hidden=!0,m.setAttribute("aria-controls",h.id),p.append(m,h);const S=()=>{h.hidden=!0,m.setAttribute("aria-expanded","false")};m.onclick=()=>{h.hidden=!h.hidden,m.setAttribute("aria-expanded",String(!h.hidden))},p.addEventListener("keydown",b=>{b.key==="Escape"&&!h.hidden&&(b.preventDefault(),b.stopPropagation(),S(),m.focus())},{signal:s}),e.ownerDocument.addEventListener("pointerdown",b=>{p.contains(b.target)||S()},{signal:s}),p.addEventListener("focusout",b=>{p.contains(b.relatedTarget)||S()},{signal:s}),h.onclick=b=>{const x=b.target.closest("button");x&&(S(),m.focus({preventScroll:!0}),x.hasAttribute("data-map-plane")&&(a.plane=x.dataset.mapPlane||void 0,n()))};let $="";function L(b){const x=b?c.filter(V=>u(V).every(ee=>b(ee))):[],f=i.filter(V=>x.some(ee=>ee.floor===V.id));b&&a.plane&&!f.some(V=>V.id===a.plane)&&delete a.plane;const W=f.find(V=>V.id===a.plane),O=f.length?"<h4>地图图层</h4>"+[{id:"",name:"地表"},...f.map(V=>({id:V.id,name:f.some(ee=>ee.id!==V.id&&ee.name===V.name)?V.space.name+" · "+V.name:V.name}))].map(V=>'<button type="button" data-map-plane="'+o(V.id)+'" aria-pressed="'+(V.id===(a.plane??""))+'">'+o(V.name)+"</button>").join(""):"",ae=r.filter(V=>V.sheets.draft||!x.some(ee=>ee.space.id===V.space.id&&(ee.floor??"")===V.id)),ce=ae.length?"<h4>独立图纸</h4>"+ae.map(V=>'<button type="button" data-open-drawing data-show-space="'+o(V.space.id)+'" data-space-floor="'+o(V.id)+'">'+je("file-text",14)+o(V.name)+"</button>").join(""):"",E=O+ce;p.hidden=!E,$!==E&&($=E,h.innerHTML=E,m.innerHTML=je(f.length?"layers":"file-text",16)+o(W?.name??(f.length?"地表":"图纸"))+je("chevron-down",12))}L();function g(b){L(b),e.toggleAttribute("data-underground",!!a.plane);const x=new Map([...l.querySelectorAll(":scope > g")].map(W=>[W.dataset.space,W])),f="http://www.w3.org/2000/svg";for(const W of c.filter(O=>O.floor===a.plane)){const O=W.floor??W.space.id,ae=u(W).map(b);if(!ae.every($e=>!!$e))continue;const[ce,E,V]=ae;let ee=x.get(O);if(!ee){ee=document.createElementNS(f,"g"),ee.dataset.space=O;const $e=document.createElementNS(f,"image");if($e.dataset.space=O,$e.setAttribute("width","1"),$e.setAttribute("height","1"),$e.setAttribute("preserveAspectRatio","none"),$e.setAttribute("aria-label",W.drawing.fileName),$e.setAttribute("href",W.drawing.imageUrl),ee.append($e),l.append(ee),!W.floor&&W.space.boundary?.length){const ie=document.createElementNS(f,"clipPath");ie.id="clip-"+crypto.randomUUID(),ie.append(document.createElementNS(f,"polygon")),ee.prepend(ie),ee.setAttribute("clip-path","url(#"+ie.id+")")}}const Ie=ee.querySelector("image"),B=ee.querySelector("polygon");if(B){const $e=W.space.boundary.map(b);B.setAttribute("points",$e.every(ie=>!!ie)?$e.map(ie=>ie.x+","+ie.y).join(" "):"")}x.delete(O),Ie.setAttribute("transform","matrix("+[E.x-ce.x,E.y-ce.y,V.x-ce.x,V.y-ce.y,ce.x,ce.y].join(" ")+")"),Ie.setAttribute("opacity",W.floor?"0.94":"0.68")}for(const W of x.values())W.remove()}return{reference:y,paint:g,fitPoints(b){return y.flatMap(x=>{const f=sn(b,x);return f?[Pa(b,f)]:[]})}}}function jp(e){const t=e[0];if(!t)return;const a=e.filter(r=>r.crs===t.crs),n=a.map(r=>r.lng),s=a.map(r=>r.lat),l=(Math.max(...n)+Math.min(...n))/2,i=(Math.max(...s)+Math.min(...s))/2,c=Math.cos(i*Math.PI/180),u=Math.max(25e-5,(Math.max(...n)-Math.min(...n))*c/2,(Math.max(...s)-Math.min(...s))/2)*1.5,y=document.createElement("canvas");y.width=y.height=1024;const p=y.getContext("2d");p.fillStyle="#fafafa",p.fillRect(0,0,1024,1024),p.strokeStyle="#d9ddde";for(let r=0;r<=1024;r+=64)p.beginPath(),p.moveTo(r,0),p.lineTo(r,1024),p.moveTo(0,r),p.lineTo(1024,r),p.stroke();return{crs:t.crs,projection:"web-mercator",bounds:{west:l-u/c,east:l+u/c,north:i+u,south:i-u},imageUrl:y.toDataURL(),attribution:"项目坐标网",attributionUrl:""}}function Ep(e,t,a,n,s,l,i=[]){const c=t.length?Jo(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",u=i.filter(M=>M.boundary&&M.boundary.length>=3&&M.boundary.every(Z=>Nn(Z)&&Wa(Z.crs))),y=t.filter(M=>{const Z=Xt(M);return Z.location?.confirmed&&Nn(Z.location)&&Wa(Z.location.crs)}),p=(M,Z,ne)=>`<button type="button" data-map-tool="${M}" aria-label="${Z}">${ne}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${c}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <svg class="map-plan-layer" aria-label="已校准空间图纸"></svg><div class="map-gesture" tabindex="0" role="group" aria-label="${c}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="共用区域边界"></svg><div class="map-markers"></div><div class="sp-map-plane"></div>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${p("layer","切换底图",je("map"))}</div>
        <div role="group" aria-label="地图视角">${p("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${p("fit","显示全部"+c,je("scan"))}${p("in","放大",je("plus"))}${p("out","缩小",je("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const r=e.querySelector("figure"),m=r.querySelector(".map-ground"),h=r.querySelector(".map-buildings"),S=r.querySelector(".map-gesture"),$=r.querySelector(".map-spaces"),L=u.map(M=>{const Z=document.createElementNS("http://www.w3.org/2000/svg","polygon");return Z.setAttribute("role","button"),Z.setAttribute("aria-label",M.name),Z.dataset.showSpace=M.id,Z.style.display="none",Z.addEventListener("keydown",ne=>{(ne.key==="Enter"||ne.key===" ")&&(ne.preventDefault(),Z.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),$.append(Z),{space:M,shape:Z,points:[]}}),g=r.querySelector(".map-markers"),b=r.querySelector(".catalog-map-tools"),x=r.querySelector("[role=status]"),f=r.querySelector("[data-map-retry]"),W=r.querySelector("figcaption"),O=new AbortController,ae={signal:O.signal};let ce,E,V,ee,Ie=!0,B=[],$e=n.layer??"street",ie=[],G,Be,qe=0,_=l;const U=Ip(r,i,n,()=>{De(),s(),F(),Oe()},O.signal),X=[...u.flatMap(M=>M.boundary),...U.reference],J=M=>r.querySelector(`[data-map-tool="${M}"]`);function Me(){return{width:r.clientWidth,height:r.clientHeight,imageWidth:E?.naturalWidth??1,imageHeight:E?.naturalHeight??1,tilted:!n.plane&&!!n.view3d&&B.length>0}}function De(M=!1){clearTimeout(qe);const Z=Be;G?.remove(),G=void 0,Be=void 0,Z?.setAttribute("aria-expanded","false"),M&&Z?.isConnected&&Z.focus({preventScroll:!0})}function Ye(){if(!G||!Be)return;const M=r.getBoundingClientRect(),Z=Be.getBoundingClientRect(),ne=Math.min(M.width-G.offsetWidth-8,Math.max(8,Z.left-M.left+Z.width/2-G.offsetWidth/2)),ye=Z.top-M.top-G.offsetHeight-5;G.style.left=Math.max(8,ne)+"px",G.style.top=Math.max(8,Math.min(M.height-G.offsetHeight-26,ye>=8?ye:Z.bottom-M.top+5))+"px"}function oe(M,Z,ne=!1){Be!==M&&De(),clearTimeout(qe),Be=M,M.setAttribute("aria-expanded","true"),G||(G=document.createElement("aside"),G.className="catalog-popup",G.setAttribute("aria-label",c+"摘要"),r.append(G),G.onpointerenter=()=>clearTimeout(qe),G.onpointerleave=ye=>{ye.pointerType==="mouse"&&pe()}),G.innerHTML=(Z.length===1?dl(Z[0],"map"):"<h4>同一位置的"+c+"</h4>"+Z.map(Xt).map(ye=>`<button type="button" data-map-choice="${o(ye.id)}">${o(ye.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${c}摘要">${je("x",14)}</button>`,G.querySelector(".map-close").onclick=()=>De(!0);for(const ye of G.querySelectorAll("[data-map-choice]"))ye.onclick=()=>{const se=Z.find(Se=>Xt(Se).id===ye.dataset.mapChoice);se&&oe(M,[se],!0)};Ye(),ne&&G.querySelector("button")?.focus({preventScroll:!0})}function pe(){clearTimeout(qe),qe=window.setTimeout(()=>{!G?.matches(":hover,:focus-within")&&!Be?.matches(":hover,:focus-visible")&&!G?.querySelector(":popover-open")&&De()},220)}function Oe(){if(!E||!V)return;const M=Me();if(!M.width||!M.height)return;const Z=r.getBoundingClientRect();if(Ie||!ee){const se=ie.find(z=>!z.pin.hidden)?.pin.offsetWidth||44,Se=Z.right-b.getBoundingClientRect().left+se/2+4;ee=wp(M,[...ie.map(z=>z.point),...L.flatMap(z=>z.points),...U.fitPoints(V).map(z=>({x:z.x*M.imageWidth,y:z.y*M.imageHeight}))],Se)}else ee=vo(M,ee);const ne=ee;xp(h,B,M,ne),U.paint(se=>{const Se=sn(V,se);if(!Se)return;const z=Pa(V,Se);return Uo(M,ne,{x:z.x*M.imageWidth,y:z.y*M.imageHeight})});for(const{shape:se,points:Se}of L)Se.length&&se.setAttribute("points",Se.map(z=>{const q=Uo(M,ne,z);return q.x+","+q.y}).join(" "));m.style.transform=M.tilted?"rotateX(38deg)":"none",E.style.width=M.imageWidth*ne.scale+"px",E.style.height=M.imageHeight*ne.scale+"px",E.style.left=M.width/2-ne.x*ne.scale+"px",E.style.top=M.height/2-ne.y*ne.scale+"px";const ye=[...r.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(se=>!se.hasAttribute("hidden")).map(se=>se.getBoundingClientRect());for(const se of ie){const{x:Se,y:z}=Uo(M,ne,se.point),q=se.pin;q.style.left=Se+"px",q.style.top=z+"px",q.hidden=Se<0||z<0||Se>M.width||z>M.height,q.hidden||ye.push(q.getBoundingClientRect())}for(const{pin:se}of ie){const Se=se.querySelector(".map-marker-name");if(Se.hidden=se.hidden,Se.hidden)continue;let z=!1;for(const q of["right","left","above","below"]){Se.dataset.side=q;const be=Se.getBoundingClientRect();if(be.left>=Z.left+3&&be.right<=Z.right-3&&be.top>=Z.top+3&&be.bottom<=Z.bottom-3&&!ye.some(D=>be.left<D.right&&be.right>D.left&&be.top<D.bottom&&be.bottom>D.top)){ye.push(be),z=!0;break}}Se.hidden=!z}Be?.hidden?De():Ye(),J("in").disabled=vo(M,{...ne,scale:ne.scale*1.4}).scale-ne.scale<1e-5,J("out").disabled=ne.scale-vo(M,{...ne,scale:ne.scale/1.4}).scale<1e-5}function Le(){if(ie=[],g.replaceChildren(),!V||!E)return;for(const Z of L){const ne=Z.space.boundary.map(ye=>sn(V,ye));Z.points=ne.every(ye=>ye&&xa(V,ye))?ne.map(ye=>{const se=Pa(V,ye);return{x:se.x*E.naturalWidth,y:se.y*E.naturalHeight}}):[],Z.shape.style.display=Z.points.length?"":"none",Z.shape.setAttribute("tabindex",Z.points.length?"0":"-1")}const M=new Map;for(const Z of y){const ne=sn(V,Xt(Z).location);if(!ne||!xa(V,ne))continue;const ye=ne.lng+","+ne.lat,se=M.get(ye);se?se.items.push(Z):M.set(ye,{items:[Z],point:Pa(V,ne)})}for(const{items:Z,point:ne}of M.values()){const ye=Xt(Z[0]),se=document.createElement("button");se.type="button",se.className="map-marker",se.dataset.pin=ye.id,se.setAttribute("aria-expanded","false"),se.setAttribute("aria-label","查看"+Z.map(Se=>Xt(Se).name).join("、")+"的"+c+"摘要"),se.innerHTML=je("map-pin",20)+`<span class="map-marker-name">${o(Z.length===1?ye.name:Z.length+" 个"+c)}</span>`,se.onpointerenter=Se=>{Se.pointerType==="mouse"&&se!==Be&&!G?.matches(":focus-within")&&oe(se,Z)},se.onpointerleave=Se=>{Se.pointerType==="mouse"&&pe()},se.onclick=Se=>oe(se,Z,Se.detail===0),ie.push({items:Z,pin:se,point:{x:ne.x*E.naturalWidth,y:ne.y*E.naturalHeight}}),g.append(se)}}function F(){const M=J("layer"),Z=V?V.layer??"street":$e,ne=Z==="satellite",ye=ne?"卫星影像":"标准地图",se=ne?"标准地图":"卫星影像",Se=V?`当前${ye}，切换到${se}`:`${ye}${ce?"加载中":"未加载"}，切换到${se}`;M.dataset.layer!==Z&&(M.innerHTML=je(ne?"satellite":"map"),M.dataset.layer=Z),M.setAttribute("aria-label",Se),M.setAttribute("aria-disabled",String(!!ce||!a||!y.length&&!u.length&&!U.reference.length));const z=J("camera"),q=!n.plane&&!!n.view3d&&B.length>0;z.textContent=q?"3D":"2D",z.setAttribute("aria-label",q?"当前 3D，切换到 2D":B.length?"当前 2D，切换到 3D":"地图视角 2D"),z.setAttribute("aria-disabled",String(!!n.plane||!B.length)),z.disabled=!E}async function P(M=$e){ce?.abort();const Z=ce=new AbortController;$e=M;const ne=y.find(ye=>Xt(ye).id===n.selectedId)??y[0];if(De(),f.hidden=!0,E||(J("in").disabled=J("out").disabled=J("fit").disabled=!0),F(),!a&&!X.length||!ne&&!X.length){ce=void 0,F(),x.textContent=y.length||u.length?"地图服务暂不可用，可在卡片或列表中查看。":"当前"+c+"没有已确认的可用位置。";return}x.textContent="正在读取地图…";try{const ye=ne?Xt(ne).location:u[0]?.boundary?.[0]??U.reference[0],se=[...y.map(K=>Xt(K).location),...X],Se=se.filter(K=>K.crs===ye.crs),z=Se.map(K=>K.lng),q=Se.map(K=>K.lat),be={west:Math.min(...z),east:Math.max(...z),south:Math.min(...q),north:Math.max(...q)};let D,re=!1;try{if(!a)throw Error("缺少底图服务");D=await a.frame({province:ne?.project.province,city:ne?.project.city,center:ye,bounds:be,referencePoints:se,purpose:"directory",layer:M},Z.signal)}catch(K){if(Z.signal.aborted||E||M==="satellite")throw K;const ve=jp(X);if(!ve)throw K;D=ve,re=!0}if(Z.signal.aborted)return;if((D.layer??"street")!==M)throw Error("服务返回的图层与所选图层不符。");const Fe=new Image;if(Fe.alt=M==="satellite"?"项目卫星影像":"项目标准地图",Fe.draggable=!1,Fe.src=re?D.imageUrl:ei(D),re&&(Fe.alt="项目坐标网"),await Fe.decode(),Z.signal.aborted)return;const mt=V,et=E,ct=ee,I=Sp(D,Fe.naturalWidth,Fe.naturalHeight,t);if(E=Fe,V=D,B=I,m.replaceChildren(Fe),re?(W.hidden=!1,W.textContent="项目坐标网 · 地理底图未加载"):ti(W,D),n.view3d&&!B.length&&(n.view3d=!1),n.layer=M,s(),De(),ie=[],g.replaceChildren(),!Ie&&mt&&et&&ct&&mt.crs===D.crs){const K=Pa(D,zn(mt,{x:ct.x/et.naturalWidth,y:ct.y/et.naturalHeight}));ee={x:K.x*Fe.naturalWidth,y:K.y*Fe.naturalHeight,scale:ct.scale*et.naturalWidth/Fe.naturalWidth*(D.bounds.east-D.bounds.west)/(mt.bounds.east-mt.bounds.west)}}else Ie=!0;Le(),F(),Oe(),J("fit").disabled=!1;const T=ie.reduce((K,ve)=>K+ve.items.length,0),H=T===t.length?"显示全部"+c:"复位当前地图";if(J("fit").setAttribute("aria-label",H),x.textContent=T===t.length?"":`此图显示 ${T} / ${t.length} 个${c}。其余${c}可在卡片或列表中查看。`,_){const{selector:K,markerId:ve}=_,_e=r.querySelector(K),Re=_e?.getClientRects().length?_e:ie.find(Ge=>Ge.items.some(ft=>Xt(ft).id===ve))?.pin;Re?.getClientRects().length&&Re.focus({preventScroll:!0}),_=void 0}}catch{if(Z.signal.aborted)return;const ye=M==="satellite"?"卫星影像":"标准地图";x.textContent=ye+"暂不可用。"+(E?"已保留当前底图。":"可重试或切换底图。"),f.hidden=!1}finally{ce===Z&&!Z.signal.aborted&&(ce=void 0,F())}}function le(M){ee&&(ee.scale*=M,Ie=!1,Oe())}r.addEventListener("click",M=>{const Z=M.target.closest("[data-map-tool]")?.dataset.mapTool;if(Z==="layer"&&!ce&&a&&(y.length||u.length||U.reference.length)){const ne=V?V.layer??"street":$e;P(ne==="street"?"satellite":"street")}Z==="camera"&&E&&B.length&&!n.plane&&(n.view3d=!n.view3d,s(),F(),Oe()),(Z==="in"||Z==="out")&&le(Z==="in"?1.35:1/1.35),Z==="fit"&&(Ie=!0,Oe())},ae),f.onclick=()=>void P();for(const M of r.querySelectorAll("[data-map-tool]"))M.onpointerenter=M.onfocus=()=>{delete M.dataset.tipDismissed};r.addEventListener("keydown",M=>{if(M.key==="Escape"){const Z=r.querySelector("[data-map-tool]:hover"),ne=r.querySelector("[data-map-tool]:focus-visible");Z&&(Z.dataset.tipDismissed=""),ne&&(ne.dataset.tipDismissed="")}M.key==="Escape"&&G&&(M.stopPropagation(),M.preventDefault(),De(!0))},ae),S.onkeydown=M=>{if(!ee)return;if(M.key==="+"||M.key==="="||M.key==="-"){M.preventDefault(),le(M.key==="-"?1/1.35:1.35);return}const Z=70/ee.scale,ne={ArrowUp:[0,-Z],ArrowDown:[0,Z],ArrowLeft:[-Z,0],ArrowRight:[Z,0]}[M.key];ne&&(M.preventDefault(),ee.x+=ne[0],ee.y+=ne[1],Ie=!1,Oe())};let xe;const N=M=>{const Z=S.getBoundingClientRect();return Ji(Me(),M.clientX-Z.left-Z.width/2,M.clientY-Z.top-Z.height/2)};S.onpointerdown=M=>{M.button!==0||!ee||(De(),xe={id:M.pointerId,at:N(M),camera:{...ee}},S.setPointerCapture(M.pointerId))},S.onpointermove=M=>{if(!xe||M.pointerId!==xe.id)return;const Z=N(M),ne=xe.camera;Ie=!1,ee={...ne,x:ne.x+(xe.at.x-Z.x)/ne.scale,y:ne.y+(xe.at.y-Z.y)/ne.scale},Oe()},S.onlostpointercapture=()=>{xe=void 0};const Ve=new ResizeObserver(Oe);return Ve.observe(r),P(),()=>{ce?.abort(),O.abort(),Ve.disconnect(),De()}}function Lp(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),c=[...i.querySelectorAll("[data-directory-mode]")],u=new AbortController,y={signal:u.signal},p=oc(t),r=window.matchMedia("(max-width: 640px)");function m(){const L=t.querySelector(".space-directory"),g=L?.querySelector(r.matches?".pd-spaces":".space-buildings");if(!L||!g||L.firstElementChild===g)return;const b=document.activeElement;L.prepend(g),b instanceof HTMLElement&&g.contains(b)&&b.focus({preventScroll:!0})}r.addEventListener("change",m,y);let h;const S=new Map(a.map(L=>[Xt(L).id,L]));function $(){h?.(),h=void 0,p.close();const L=c.find(b=>b.dataset.directoryMode===n.mode)??c[0],g=nl(i.parentElement);for(const b of c)b.setAttribute("aria-selected",String(b===L)),b.tabIndex=b===L?0:-1;if(ho(i.parentElement,g),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",L.id),!a.length&&l.empty&&!l.spaces?.length)t.innerHTML=l.empty;else if(n.mode==="map")h=Ep(t,a,s,n,l.remember,l.focusTarget,l.spaces),l.focusTarget=void 0;else if(l.spaces!==void 0)t.innerHTML=$p(a,l.spaces,n.mode==="list",!!l.partial),m();else if(n.mode==="list"){const[b,x]=n.sort.split("-");t.innerHTML=Xd(a,b==="count"?"count":"name",x!=="desc")}else t.innerHTML=Jd(a)}for(const L of c){const g=()=>{delete L.dataset.tipDismissed,L.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};L.addEventListener("pointerenter",g,y),L.addEventListener("focus",g,y),L.addEventListener("click",()=>{const b=L.dataset.directoryMode;n.mode!==b&&(n.mode=b,l.remember(),$())},y)}return i.ownerDocument.addEventListener("keydown",L=>{if(L.key==="Escape")for(const g of c)g.matches(":hover,:focus-visible")&&(g.dataset.tipDismissed="")},y),t.addEventListener("click",L=>{const g=L.target.closest("button");if(!g)return;const b=g.dataset.sort;if(b){const f=n.sort===b+"-asc"||b==="name"&&n.sort==="default";n.sort=b+(f?"-desc":"-asc"),l.remember(),$(),t.querySelector('[data-sort="'+b+'"]')?.focus({preventScroll:!0});return}const x=g.dataset.openProject??g.dataset.drillBuilding??g.dataset.catalogImage??g.dataset.viewCatalogProject??g.dataset.viewCatalogBuilding??g.dataset.editCatalogProject??g.dataset.editCatalogBuilding;if(!(!x||!S.has(x)))if(n.selectedId=x,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),g.hasAttribute("data-edit-catalog-project")||g.hasAttribute("data-edit-catalog-building")){if(!S.get(x).editable)return;const f=CSS.escape(x),W=n.mode==="map"?`[data-pin="${f}"]`:`#catalog-panel [data-project-more="${f}"]`;l.edit(x,W)}else if(g.hasAttribute("data-view-catalog-project")||g.hasAttribute("data-view-catalog-building")){const f=CSS.escape(x),W=n.mode==="map"?'[data-pin="'+f+'"]':'#catalog-panel [data-project-more="'+f+'"]';l.inspect(x,W)}else l.open(x)},y),t.addEventListener("error",L=>{if(!(L.target instanceof HTMLImageElement))return;const g=L.target.closest(".pd-cover,.pd-thumb"),b=g?.querySelector("template");g&&b&&(g.classList.add("is-placeholder"),g.replaceChildren(b.content.cloneNode(!0)))},{...y,capture:!0}),$(),()=>{u.abort(),p.dispose(),h?.()}}function sc(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",c=a?"更换图片":"选择图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop reg-project-image${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${je("upload",16)}<span data-upload-caption>${c}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${c}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>移除图片</button></div></div>`}function ic(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const u=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(u)},s.onclick=u=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!u.target.closest("label,button,input")&&n.click()};let i=0;const c=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=u=>{!u.dataTransfer?.types.includes("Files")||t()||(u.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=u=>{u.dataTransfer?.types.includes("Files")&&(u.preventDefault(),u.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&c()},s.ondrop=u=>{u.preventDefault(),c(),t()||a(u.dataTransfer?.files[0])}}function lc(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const rc=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,$n='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',wn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Cp='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',bn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',uo='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Wo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',qp='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ap='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Wl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Vl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Zl='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Yo=je("x",16),cc=je("check",14),Mp="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",dc=Mp.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Gl(e){return dc.find(([t])=>t===e)?.[1]??[]}const _p=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function za(e){return Array.from(String(e??"")).length}function Tt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function mo(e){const t=Tt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(c=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(c));return l&&i}function ai(e){const t=Tt(e);if(!t)return"";if(t.includes("@"))return mo(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=_p.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function an(e){const t=Tt(e);if(!t)return"请输入有效的手机号码";const a=ai(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Ps(e){const t=Tt(e);if(!t)return"请输入电子邮箱或手机号码";const a=ai(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function hn(e){const t=Tt(e);if(!t)return"";if(t.includes("@"))return mo(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:ai(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Kl(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Yl(e){const t=Tt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Qi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Fp="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function el(e){if(!e)return"请设置密码";const t=za(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>Fp.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function pc(){return"https://docs.pacom.cn".trim()}function Xl(){const e=pc(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function uc(){const e=pc();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function mc(e){return`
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
              <span class="au-contact-icon" aria-hidden="true">${qp}</span>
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
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${Ap}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function po(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${Cp}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function fc(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,c=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const u=p=>{s.style.height=`${Math.max(c,Math.round(i+p.clientY-l))}px`},y=()=>{t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",y),t.removeEventListener("pointercancel",y)};t.addEventListener("pointermove",u),t.addEventListener("pointerup",y),t.addEventListener("pointercancel",y)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function gc(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function vc(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${cc}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${Wo}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function bc(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(u=>!u.closest("[hidden]")&&u.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],c=document.activeElement;n.shiftKey?(!c||c===l||!e.contains(c))&&(n.preventDefault(),i.focus()):(!c||c===i||!e.contains(c))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function Dp(e){const t=e.manual??Do(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,c)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(c)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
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
  </details>`}function Pp(e,t,a){const n=e.querySelector("[data-manual-position]"),s=x=>n.querySelector(`[name="${x}"]`),l=s("pLng"),i=s("pLat"),c=s("pConfirmLocation"),u=n.querySelector("[name=pCrs]"),y=n.querySelector("[data-manual-confirm]"),p=n.querySelector("[data-coordinate-error]"),r=n.querySelector("[data-reset-coordinates]"),m=n.querySelector("[data-crs-record]"),h=n.querySelector("[data-crs-name]"),S=n.querySelector("[data-crs-field]"),$=n.querySelector("[data-map-address-only]");function L(){const x=Do(t.position.location);t.manual={...x,open:n.open},l.value=x.lng,i.value=x.lat,u.value=x.crs,c.checked=!1}function g(){n.hidden=t.position.open;const x=t.manual,f=x&&Vi(x,t.position.location),W=!!x?.editCrs||!!f?.changed||!Wa(t.position.location?.crs);m.hidden=W,S.hidden=!W,h.textContent=yo(t.position.location?.crs),$.hidden=!t.position.location&&!x?.lng&&!x?.lat,r.hidden=!f?.changed,y.hidden=!(f?.changed&&f.valid),y.parentElement.hidden=y.hidden&&r.hidden,c.checked=!y.hidden&&!!x?.confirmed,y.querySelector("span").textContent=f?.point?"确认使用这组坐标":"确认清除项目坐标",p.hidden=!f?.changed||f.valid,p.textContent=!x?.crs&&x?.lng&&x.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const b=x=>{t.manual||(t.manual=Do(t.position.location));const f=t.manual;(f.lng!==l.value||f.lat!==i.value||f.crs!==u.value)&&(f.confirmed=!1),Object.assign(f,{lng:l.value,lat:i.value,crs:u.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),x.target===c&&(f.confirmed=c.checked),g()};return n.addEventListener("input",b),n.addEventListener("change",b),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=Do(t.position.location)).editCrs=!0,g(),u.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=Do(t.position.location)).open=n.open)}),r.onclick=()=>{L(),g(),a(),l.focus()},g(),{sync:g,reset:L,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const x=t.manual&&Vi(t.manual,t.position.location);return x?.changed&&x.valid&&t.manual?.confirmed?x.point??void 0:t.position.location}}}function Mi(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function Tp(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function hc(e,t){return!Xo(e,t)||!!(e?.confirmed&&!t?.confirmed)}function Jl(e,t,a=!1){return e?a||!e.confirmed||!Nn(e)||!Wa(e.crs)?"地图位置待核对":hc(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function yc(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,c=e.manual&&Vi(e.manual,n),u=(p,r)=>({status:p,reason:r,next:void 0});if(s)return u("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(c?.changed){if(i)return u("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!c.valid||!e.manual?.confirmed)return u("手动坐标待确认","请核对手动坐标");const p=c.point?{...c.point,confirmed:!0,confirmedAt:a}:null;return{status:Jl(p,t?.location),reason:"",next:p}}if(l&&!(t?.location&&Xo(t.location,n)))return u("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const p=l&&["province","city","address"].some(r=>e[r].trim()!==(t[r]??"").trim());return{status:Jl(n,t.location,p),reason:"",next:n}}let y="";if(l)y="地址已更改，原落点将保留";else if(n){const p=zr(n);y=p?`${n.confirmed?"已确认":"待核对"} · ${p} · 坐标系 ${yo(n.crs)}`:"坐标无效，请核对"}return{status:y,reason:"",next:n}}function Ql(e,t,a){const{reason:n,next:s}=yc(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const c=e[i].trim();c!==(t[i]??"").trim()&&(l[i]=c)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),hc(s,t.location)&&(l.location=s??null),l}function To(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function er(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${To(Zr,e.projectType,"请选择")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${To(Object.keys(Ks),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${To(Ks[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${pp(!!a)}${a?Dp(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${To(Qd,e.timezone,a&&!e.timezone?"尚未设置":void 0,Kr)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${sc("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Bp(e,t,a,n,s){const l=_=>e.querySelector(_),i=l("[name=pName]"),c=l("[name=pType]"),u=l("[name=pProvince]"),y=l("[name=pCity]"),p=l("[name=pAddr]"),r=l("[name=pTimezone]"),m=l("[name=pDescription]"),h=l("[type=submit]"),S=l("[data-object-error]"),$=l("[data-reg-drop]"),L=l("[data-object-image]"),g=l("[data-object-preview] img");let b=!1,x=!1;const f=n.kind==="edit"?n.project:void 0,W=f?Pp(e,t,E):void 0,O=e.querySelector(".reg-position"),ae=l("[data-position-text]"),ce=e.querySelector("[data-map-edit-note]");p.value=t.address;function E(){Object.assign(t,{name:i.value,projectType:c.value,province:u.value,city:y.value,address:p.value,timezone:r.value,description:m.value}),W?.sync();const{status:_,reason:U}=yc(t,f);O&&(O.hidden=!_),ae.textContent=_,ce&&(ce.hidden=!(t.position.open&&U),ce.textContent=ce.hidden?"":_);const X=f&&Ql(t,f);let J="";b?J=f?"正在保存项目":"正在创建项目":t.imageRead?J="正在读取图片":t.name.trim()?U?J=U:X&&!Object.keys(X).length&&(J="尚无更改"):J="请先填写项目名称",h.setAttribute("aria-disabled",String(!!J)),h.disabled=f?!!J:b,l("#reg-submit-reason").textContent=J,h.textContent=f?b?"正在保存…":"保存更改":b?"正在创建…":"创建项目";const Me=x&&!t.name.trim();l("#reg-name-error").hidden=!Me,i.setAttribute("aria-invalid",String(Me))}function V(_,U,X=!1){X&&_&&!Array.from(u.options).some(Me=>Me.value===_)&&u.add(new Option(_,_)),u.value=_;const J=Ks[_]??[];y.innerHTML=To(J,X||J.includes(U)?U:J.length===1?J[0]:"","城市"),y.disabled=!_,t.manualTimezone||(r.value=ep(_))}function ee(_){_.province&&Object.hasOwn(Ks,_.province)&&V(_.province,_.city??""),_.point?p.value=_.address??_.label:p.value="",E()}const Ie=fp(e,t.position,a,()=>({province:u.value,city:y.value}),{apply:ee,snapshot:()=>({province:u.value,city:y.value,address:p.value,timezone:r.value}),restore:_=>{V(_.province,_.city,!0),p.value=_.address,t.manualTimezone||(r.value=_.timezone)}},E,s,W);u.onchange=()=>{V(u.value,""),Ie.regionChanged(),E()},y.onchange=()=>{Ie.regionChanged(),E()},r.onchange=()=>{t.manualTimezone=!0,E()},e.addEventListener("input",E),e.addEventListener("change",E),fc(e),lc(e,s);const B=l("[data-image-caption]");function $e(){t.imageUrl?t.filename?B.textContent=t.filename:g.naturalWidth?B.textContent=`${g.naturalWidth} × ${g.naturalHeight} px`:B.textContent=g.complete?"图片预览暂不可用":"":B.textContent="支持 JPG、PNG、WebP"}g.addEventListener("load",$e,{signal:s}),g.addEventListener("error",$e,{signal:s});function ie(){t.imageUrl?g.getAttribute("src")!==t.imageUrl&&(g.src=t.imageUrl):g.removeAttribute("src"),g.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,$.classList.toggle("reg-has-image",!!t.imageUrl);const _=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=_,L.setAttribute("aria-label",_),$e()}const G=l("[data-image-status]");function Be(){const _=t.imageRead;G.textContent=_?"正在读取图片…":t.imageError||"",_&&_.then(()=>{s.aborted||t.imageRead||(ie(),G.textContent=t.imageError||"",E())})}function qe(_){if(!(!_||b)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(_.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const U=Fs(_,1400,.82).then(X=>{t.imageRead===U&&(t.imageUrl=X,t.filename=_.name)},X=>{t.imageRead===U&&(t.imageError=X instanceof Error?X.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===U&&(t.imageRead=void 0)});t.imageRead=U}Be(),E()}}ic(e,()=>b,qe),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,ie(),G.textContent="",E(),L.focus({preventScroll:!0})},e.onsubmit=async _=>{if(_.preventDefault(),b||t.imageRead)return;if(x=!0,E(),h.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const U=e.ownerDocument.activeElement;b=!0,t.saveError=S.textContent="",E(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const X=Ql(t,n.project,new Date().toISOString());X&&Object.keys(X).length&&await n.save(X)}else{const X=Tp(t);X&&await n.save(X)}}catch(X){s.aborted||(t.saveError=S.textContent=X instanceof Error?X.message:"提交失败，请重试。",S.scrollIntoView({block:"nearest"}))}finally{s.aborted||(b=!1,e.removeAttribute("aria-busy"),e.inert=!1,E(),U instanceof HTMLElement&&e.contains(U)&&U.focus({preventScroll:!0}))}},ie(),Be(),E()}function $c(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Rp(e,t){const a=t==="device"?"新增设备":"新建分组",n=Js(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o($c(e,s))}">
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
  </dialog>`}function zp(e,t){const a=Js(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const c=t.get(l.id);return c===void 0?"分组信息未提供":`${c} 个分组`}if(e.activeNav==="device_network"){const c=i.filter(u=>u.category==="gateway").length;return i.length?`${c} 网关 · ${i.length-c} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(c=>c.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o($c(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(c=>{const u=s(c);return`<button type="button" data-deploy-floor="${o(c.id)}" aria-label="${o(on(e.tree,c.id,!0))}，${o(u)}">
            <strong>${o(c.name)}</strong><small>${o(u)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function wc(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=Aa(l.connectivity,!!l.hardwareBinding),c=l.hardwareBinding,u=[e.tree.projects.find(y=>y.id===l.projectId)?.name,e.tree.buildings.find(y=>y.id===l.buildingId)?.name,e.tree.floors.find(y=>y.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(u)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(c?[c.protocol.toUpperCase(),c.networkAddress,c.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),c=t.filter(u=>u.category!=="gateway"&&(u.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${c.map(u=>`<li data-binding-to="${o(u.id)}" class="${u.connectivity==="offline"?"is-offline":""}">${s(u)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function ni(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function tr(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Op(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return xn(a,n.spatial,"plug");const l=ro(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,c=i-e.unreadConnectionProjects,u=e.unreadConnectionProjects>0,y=u?`<div class="pacom-alert-banner" role="status">已读取 ${c} / ${i} 个项目的通道。${c?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",p=E=>[t.projects.find(V=>V.id===E.projectId)?.name,t.buildings.find(V=>V.id===E.buildingId)?.name,t.floors.find(V=>V.id===E.floorId)?.name].filter(Boolean).join(" / "),r=E=>o($d(E,s.level==="floor"?t.floors.find(V=>V.id===E.floorId)?.name:void 0)),m=e.connSearch.trim().toLowerCase(),h=l.filter(E=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Us(E):e.connStatusFilter===E.status))&&[E.name,E.protocol,E.endpoint,p(E)].some(V=>V.toLowerCase().includes(m))),S=l.filter(Us),$=h.find(E=>E.id===e.expandedConnId),L=[...e.buildingDevicesByFloor.values()].flat(),g=tr(a,n.manageConnections,"接入服务尚未提供编辑能力"),b=tr(a,e.canDiagnose,"诊断服务尚未接通"),x=E=>{const V=Zd(E,L);return V.length?V.map(ee=>`<div class="pacom-setting-row"><div><strong>${o(ee.pointName)}</strong><div>${o(ee.deviceName)} · ${o(ee.value)} · ${o(ee.lastSeen||"暂无采样时间")}${ee.quality==="delayed"?" · 过期":""}</div></div>${ee.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(ee.deviceId)}" data-conn-jump-floor="${o(L.find(Ie=>Ie.id===ee.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},f=E=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(E.id)}" ${b}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(E.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===E.id}">更多</button>${e.connMenuOpenId===E.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(E.id)}" data-endpoint-val="${o(E.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(E.id)}" ${g}>编辑</button><button class="pacom-btn" data-del-conn="${o(E.id)}" ${g}>删除</button></div>`:""}</div>`,W=E=>`<span class="pacom-badge ${_s[E.status]?.cls}">${_s[E.status]?.label??"未知"}</span>`,O=E=>l.reduce((V,ee)=>V+ee[E],0),ae=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${h.map(E=>`<tr><td><strong>${r(E)}</strong>${s.level!=="floor"?`<small>${o(p(E))}</small>`:""}</td><td>${o(E.protocol.toUpperCase())}</td><td>${o(E.endpoint)}</td><td>${E.collectedPoints} 采集 / ${E.calculatedPoints} 计算</td><td>${W(E)}</td><td><button class="pacom-btn" data-expand-conn="${o(E.id)}" aria-expanded="${$?.id===E.id}">点位</button>${f(E)}</td></tr>${$?.id===E.id?`<tr class="pacom-table-detail-row"><td colspan="6">${x(E)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ce=`<div class="dep-review-split"><div class="dep-connection-graph">${h.map(E=>{const V=L.find(ee=>ee.id===E.gatewayId);return`<div class="dep-channel-path" data-channel="${o(E.id)}" data-state="${o(E.status)}"><span class="dep-graph-node ${V?"":"is-unknown"}">${o(V?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(E.id)}" aria-pressed="${$?.id===E.id}"><strong>${r(E)}</strong><small>${o(E.protocol.toUpperCase())} · ${o(E.endpoint)}</small>${W(E)}</button><i></i><span class="dep-graph-node ${E.pointMappings?.length?"":"is-unknown"}">${E.pointMappings?.length?`已映射 ${E.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${$?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o($.id)}" aria-label="关闭通道详情">×</button><h3>${r($)}</h3><p>${o(p($))}</p><p>端点　${o($.endpoint)}</p><p>最近心跳　${o($.lastHeartbeatAt||"暂无记录")}</p>${x($)}${f($)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${y}<div class="dep-summary-strip"><span>通道连通 <b>${c?`${l.filter(E=>E.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${c?O("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${c?O("calculatedPoints"):"未知"}</b></span></div>
    ${S.length?`<div class="dep-issue-line">${S.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(S[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${ni("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(E=>`<option value="${E}" ${e.connStatusFilter===E?"selected":""}>${E==="attention"?"异常（降级或断开）":_s[E]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${h.length?e.connViewMode==="list"?ae:ce:`<div class="pacom-empty-state">${c?u?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function Bn(e){const t=e.viewScope;return Js(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function ar(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Np(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return xn(n,a.spatial,"clipboard-check");const s=Bn(e),l=_=>on(t,_,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(_=>s.some(U=>U.id===_.floorId)),c=new Map(s.map(_=>[_.id,go(e,_.id)])),u=s.filter(_=>!c.get(_.id)?.deferred),y=s.length-u.length,p=u.filter(_=>!!_.plan).length,r=u.filter(_=>c.get(_.id)?.deviceLoadState==="loaded"),m=u.length-r.length,h=r.flatMap(_=>e.buildingDevicesByFloor.get(_.id)??[]),S=h.filter(_=>!!_.planPoint).length,$=h.filter(_=>_.connectivity==="online").length,L=h.filter(_=>_.physicalInstalled&&!!_.hardwareBinding).length,g=r.filter(_=>c.get(_.id)?.deviceCount),b=g.filter(_=>e.edgeSyncByFloor[_.id]?.lastSyncedAt&&!e.edgeSyncByFloor[_.id]?.dirty).length,x=g.filter(_=>!!c.get(_.id)?.fttRecord).length,f=r.filter(_=>!c.get(_.id)?.deviceCount),W=`${g.length} 层已有登记设备 · ${f.length} 层待登记`,O=m?[r.length?`已读 ${r.length} 层中，${W}`:"设备登记状态待核实",`${m} 层读取失败/无权`].join(" · "):W,ae=new Map(s.map(_=>[_.id,Wr(e,_.id,c.get(_.id))])),ce=u.filter(_=>ae.get(_.id)?.curDelivery?.status==="delivered").length,E=u.filter(_=>ae.get(_.id)?.curDelivery?.status==="frozen").length,V=u.filter(_=>c.get(_.id)?.readyForFormalFreeze&&!ae.get(_.id)?.curDelivery).length,ee=[];V>0&&ee.push(`待冻结 ${V} 层`),E>0&&ee.push(`待签收 ${E} 层`),ce>0&&ee.push(`已交付 ${ce} 层`);const Ie=e.acceptanceFilter,B=Ie==="active"?g:Ie==="pending"?f:s,$e=[["底图",p,u.length,"层"],["设备标记",S,h.length,"台"],["现场核验",L,h.length,"台"],["设备在线",$,h.length,"台"],["边缘同步",b,g.length,"层"],["全层自检",x,g.length,"层"],["签收交付",ce,u.length,"层"]],ie=g.flatMap(_=>(e.buildingDevicesByFloor.get(_.id)??[]).flatMap(U=>{const X=U.planPoint?!U.hardwareBinding||!U.physicalInstalled?"待绑定或复核":U.connectivity!=="online"?"待恢复连接":"":"待标记";return X?[{floor:_,device:U,problem:X}]:[]})),G=g.find(_=>!ae.get(_.id)?.curDelivery)??g.find(_=>ae.get(_.id)?.curDelivery?.status==="frozen")??u[0],Be=()=>{if(!G)return"";const _=o(G.id),U=(De,Ye)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(G.id))}</span><button class="pacom-btn pacom-btn--primary" ${Ye}>${o(De)}</button></div>`,X=c.get(G.id),J=ae.get(G.id)?.curDelivery;if(X.deviceLoadState!=="loaded")return X.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':U("重新读取设备",'data-refresh-dep="1"');if(J?.status==="delivered")return"";if(J)return U("查看交付快照",`data-open-snapshot="${o(J.batch.id)}"`);if(!n)return"";if(!X.hasPlan||X.blockers.some(De=>De.includes("边界")||De.includes("轮廓")))return U("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${_}"`);if(X.planAlert)return U("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${_}"`);const Me=ie.find(De=>De.floor.id===G.id);return Me?U(`处理 ${Me.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${_}" data-matrix-device="${o(Me.device.id)}"`):X.deviceCount?X.syncDirty?U("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${_}"`):!X.fttRecord&&e.canDiagnose?U("执行全层自检",`data-floor-ftt="${_}"`):X.readyForFormalFreeze?U("冻结本层基线",`data-open-freeze-floor="${_}"`):"":U("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${_}"`)},qe=e.batchFttResult&&s.some(_=>_.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(_=>_.buildingId)).size} · ${s.length} 个楼层</span>${ni("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${u.length} 层 · 暂缓 ${y} 层 · ${O}</p>
    <div class="dep-progress-steps">${$e.map(([_,U,X,J])=>{const Me=m>0&&_!=="底图",De=Me?r.length&&X&&_!=="签收交付"?`已读 ${U} / ${X} ${J} · 部分楼层未读取`:"数据未读全":X?`${U} / ${X} ${J}`:"不适用";return`<div><span>${_}</span><strong>${De}</strong>${X&&!Me?`<progress aria-label="${_}" value="${U}" max="${X}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Be():""}
    ${ie.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${ie.length} 台</span></h3>${ie.map(({floor:_,device:U,problem:X})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(_.id)}" data-matrix-device="${o(U.id)}"><strong>${o(U.name)}</strong><span>${o(l(_.id))} · ${X}</span>${je("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${qe?`<div class="pacom-banner ${qe.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(qe.floorName)} ｜ ${qe.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${qe.passed}/${qe.total} 台${qe.failedNames.length?` ｜ 异常：${o(qe.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${je("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${ee.length>0?`当前验收进展：${ee.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",g.length],["pending","待登记设备",f.length]].map(([_,U,X])=>{const J=_==="all"||!m?X:r.length?`已读 ${X}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Ie===_}" id="dep-accept-tab-${_}" aria-controls="dep-accept-floor-panel" data-acc-filter="${_}">${U} ${J}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${Ie}">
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
                  ${B.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${m&&Ie!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:B.map(_=>{const U=e.buildingDevicesByFloor.get(_.id)??[],X=t.zones.filter(P=>P.floorId===_.id),J=c.get(_.id),Me=U.some(P=>P.connectivity!=="online"&&!Sn(P)),De=Me?"device_list":"device_network",Ye=ae.get(_.id),oe=Ye.curDelivery,pe=e.buildingDeliveries.find(P=>P.floorId===_.id&&P.status!=="draft"),Oe=Ye.label,Le=Ye.cls,F=a.deferredFloors&&!oe;return`
                              <tr style="${J.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(_.id))}</strong>
                                    <span class="pacom-row-sub">${_.areaSqm?`${_.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Ye.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(Ye.currentVersionTag)}</div>`:pe?`<div class="pacom-row-sub dep-nowrap">历史 ${o(pe.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(_.id)}">
                                    <span class="pacom-dot ${J.planAlert?"pacom-dot--warning":J.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${J.planAlert?"换图待核对":J.hasPlan?`已传图 ｜ ${X.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${J.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${J.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(_.id)}">
                                        <span class="pacom-dot ${U.length>0&&J.placedCount===U.length&&!J.planAlert?"pacom-dot--online":U.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${U.length>0?`${J.placedCount}/${U.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${J.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${U.length?"":"disabled"} data-matrix-nav="${De}" data-matrix-floor="${o(_.id)}" ${Me?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${U.length>0&&J.onlineCount===U.length?"pacom-dot--online":U.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${U.length>0?`${J.onlineCount}/${U.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${J.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${U.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(_.id)}">
                                        <span class="pacom-dot ${U.length>0&&J.boundVerifiedCount===U.length?"pacom-dot--online":U.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${U.length>0?`${J.boundVerifiedCount}/${U.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${Le}" title="${o(J.blockers.join("；"))}">${Oe}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${F?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(_.id)}" data-defer-next="${J.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${J.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!J.deferred&&U.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(_.id)}" ${!n||!e.canDiagnose||J.blockers.some(P=>!P.includes("FTT"))?`disabled title="${o(J.blockers.filter(P=>!P.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${oe?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(oe.batch.id)}">查看交付</button>`:oe?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(oe.batch.id)}">${yn(e,oe.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(_.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${J.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(_=>{const U=l(_.floorId),X=yn(e,_),J=e.deliverySnapshotMetaMap[_.id];return`
                          <tr style="${X.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(_.versionTag)}</div>

                            </td>
                            <td>${o(U)}</td>
                            <td><strong>${_.verifiedCount}</strong> / ${_.deviceCount} 台</td>
                            <td>
                              <div>${o(_.frozenBy)}${X.isRejected&&J?.rejectedBy?` → ${o(J.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(_.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${X.badgeCls}">${X.badgeLabel}</span><div class="pacom-row-sub">${X.actionLabel} · ${o(X.validityLabel)}</div>${_.status==="frozen"&&(X.missingEvidence||X.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${X.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(_.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(_.id)}">${_.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function nr(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function _i(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Hp(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(h=>h.open),i=l.at(-1),c=document.activeElement,u=nr(i??e,c),y=c?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),p=c?.closest("[popover]")?.id,r=p?e.querySelector(`[popovertarget="${CSS.escape(p)}"]`):c?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),m=nr(e,r??null);return function(){if(!e.isConnected)return;const S=a(),$=S.at(-1),L=i&&!S.some(b=>n(b)===n(i)),g=L?t.get(n(i)):void 0;for(const b of l)S.some(x=>n(x)===n(b))||t.delete(n(b));$&&!l.some(b=>n(b)===n($))&&t.set(n($),m??u);for(const b of S)l.some(x=>n(x)===n(b))&&b.setAttribute("data-redrawn",""),b.showModal();if($){if(L&&_i($,g)||n($)===n(i)&&_i($,u))return;($.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??$.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else L?_i(e,g)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):y&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(y)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Up(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function fo(e,t){return e==="roof"?{kind:e,level:la.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function or(e){if(e==="RF")return fo("roof",la.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>la[l]?null:fo(l,s)}function Ys(e){if(e.floorMode==="deferred")return{ok:!0,floors:[],aboveFloors:0,belowFloors:0,hasRoof:!1};if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim()||(e.below.trim()||e.hasRoof?"0":""),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>la.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${la.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>la.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${la.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(fo("above",s));for(let s=1;s<=Number(n);s+=1)t.push(fo("below",s));if(e.hasRoof&&t.push(fo("roof",la.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上层、地下层或屋面层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>la.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${la.total} 个楼层。`};const l=new Set;for(const i of s){const c=i.split("-"),u=or(c[0]??""),y=c.length===2?or(c[1]??""):null;if(!u||c.length>2||c.length===2&&(!y||u.kind!==y.kind||u.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${la.above}F、B1–B${la.below}、RF；范围请使用同类楼层，如 7F-9F。`};const p=[];if(y){const r=Math.min(Math.abs(u.level),Math.abs(y.level)),m=Math.max(Math.abs(u.level),Math.abs(y.level));for(let h=r;h<=m;h+=1)p.push(fo(u.kind,h))}else p.push(u);for(const r of p){if(l.has(r.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${r.name} 重复，请删除重复项或重叠范围。`};l.add(r.name),t.push(r)}if(t.length>la.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${la.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function sr(e,t,a,n,s){const l=s?.building,i=s?"编辑楼宇":"创建楼宇",c=t?.floorMode||"deferred",u=a?"":"disabled",y=t?.usage??l?.usage??"",p=[...new Set([...Zr,...y?[y]:[]])].map($=>`<option ${$===y?"selected":""}>${o($)}</option>`).join(""),r=($,L)=>`<label><input type="radio" name="bFloorMode" value="${$}" data-project-floor-input ${c===$?"checked":""} ${u}>${L}</label>`,m=s?`<div class="spatial-form-existing"><span>本栋楼层</span><div>${s.partial?"可见":"已建"} ${s.visibleFloors} 个楼层</div><small>在本栋楼层清单中维护。</small></div>`:`<fieldset class="spatial-form-set"><legend>楼层建档</legend><div class="spatial-form-options">${r("deferred","稍后添加")}${r("whole","整栋楼层")}${r("selected","指定楼层")}</div></fieldset>
    <div class="spatial-form-conditional" data-project-floor-panel="whole" ${c==="whole"?"":"hidden"}>
      <div class="spatial-form-equal">
        <label class="spatial-form-field"><span>地上层数</span><input class="pacom-input" name="bAbove" type="number" step="1" min="0" max="${la.above}" value="${o(t?.above??"")}" data-project-floor-input></label>
        <label class="spatial-form-field"><span>本栋地下层数</span><input class="pacom-input" name="bBelow" type="number" step="1" min="0" max="${la.below}" value="${o(t?.below??"")}" data-project-floor-input></label>
      </div><label class="spatial-form-check"><input type="checkbox" name="bRoof" data-project-floor-input ${t?.hasRoof?"checked":""}>包含屋面层（RF）</label>
      <small>多栋楼宇共用的地下层，请在项目页的「创建」菜单中选择「空间」。</small></div>
    <div class="spatial-form-conditional" data-project-floor-panel="selected" ${c==="selected"?"":"hidden"}><label class="spatial-form-field"><span>指定楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(t?.selectedFloors??"")}" maxlength="4096" placeholder="如 7F、9F 或 7F–9F" data-project-floor-input aria-describedby="new-building-floor-preview"></label>
      <small>仅填写本栋楼层，多栋共用的地下楼层单独建档。</small></div>
    <div id="new-building-floor-preview" role="status" aria-live="polite" data-project-floor-preview hidden></div>`,h=Ws(e),S=t?.imageUrl??l?.imageUrl;return`<dialog class="dep-modal-scrim reg-dialog spatial-form-dialog" data-modal-scrim="1" aria-label="${i}">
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
        ${sc("building",s?"bldImgUpload":"newBldImg",S,void 0,a,!!S)}
        ${s?.deletion??""}</div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
        <button type="submit" class="pacom-btn reg-primary" ${s?"":"data-project-floor-submit"} disabled>${s?"保存更改":"创建楼宇"}</button></footer>
    </form></dialog>`}function mn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function ir(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Wp(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择建档方式后，可预览将创建的楼层。</span>';const t=Ys(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const lr=new WeakSet;function Vp(e){if(!e.matches("[data-create-bld]")||lr.has(e))return;lr.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="deferred"||s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",c={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(r=>{const m=r.dataset.projectFloorPanel===l;r.hidden=!m,r.querySelectorAll("input").forEach(h=>{h.disabled=i||!m,h.required=m&&h.name==="bSelectedFloors",h.removeAttribute("aria-invalid")})});const u=Ys(c);if(!u.ok&&l){const r={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[u.field];e.querySelector(`[name="${r}"]`)?.setAttribute("aria-invalid","true")}const y=e.querySelector("[data-project-floor-preview]");y&&(y.hidden=l==="deferred");const p=l==="deferred"?"":Wp(c);y&&y.innerHTML!==p&&(y.innerHTML=p)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function Zp(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,c=t.buildings.find(r=>r.id===e.activeBuildingId)??(i?t.buildings.find(r=>r.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(er(e.registration,e.organizationName??e.session.orgName??""));const u=e.editingProject;e.showEditProjectModal&&e.registration&&u&&s.push(er(e.registration,e.organizationName??e.session.orgName??"",{project:u,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(u.id),deleteSection:e.session.scope.canEditDeployment?ir("proj",u.id):"",error:e.modalError})),e.showNewBuildingModal&&i&&s.push(sr(i,e.bldFormDraft,a&&n.createBuilding,e.modalError));const y=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId):void 0,p=y&&t.projects.find(r=>r.id===y.projectId);if(y&&p&&s.push(sr(p,e.bldFormDraft,a&&n.updateBuilding,e.modalError,{building:y,visibleFloors:e.sortedBuildingFloors(y.id).length,partial:!e.hasFullSpatialInventory,deletion:ir("building",y.id)})),e.showNewFloorModal&&c){const r=e.floorFormDraft;s.push(`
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
      </dialog>`)}if(e.showBatchModal&&c){const r=e.sortedBuildingFloors(c.id),{counts:m,duplicates:h,missing:S,ready:$}=Pr(e.pendingBatchUploads,r),L=m.size,g=h.size>0,b=Array.from(m.keys()).filter(x=>!!r.find(f=>f.id===x)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(x=>x.id===c.projectId)?.name??"")} / ${o(c.name)}</span>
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
            ${g?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${h.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:b>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${b} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${L} 层 · 待选 ${S} 张 · 重复 ${h.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(x=>{const f=!!(x.matchedFloorId&&h.has(x.matchedFloorId)),W=x.matchedFloorId?!!r.find(O=>O.id===x.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${f?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(x.file.name)}">${o(x.file.name)}</div>
                              ${f?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':W?'<span class="pacom-row-sub">将覆盖已有底图</span>':x.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(x.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(x.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(O=>`<option value="${o(O.id)}" ${x.matchedFloorId===O.id?"selected":""}>${o(O.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${o(x.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${x.error?`<span role="alert">${o(x.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(o).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!$||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${L} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&c){const r=t.floors.find(h=>h.id===e.copyZoneSourceFloorId),m=e.sortedBuildingFloors(c.id).filter(h=>h.id!==e.copyZoneSourceFloorId);r&&m.length>0&&s.push(`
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
                ${m.map(h=>{const S=e.copyTargetFloorIds.has(h.id),$=t.zones.filter(L=>L.floorId===h.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${S?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(h.id)}" data-copy-target-floor="${o(h.id)}" ${S?"checked":""} style="margin:0;" />
                        <span>${o(h.name)}${$>0?` (${$}区)`:""}</span>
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
                <select class="pacom-select" name="devPreset">${Zi.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(f=>f.id===e.groupModal.groupId)??null:null,m=e.groupModal.track,h=Ki[m],S=h.includes(e.groupModal.draftType)?e.groupModal.draftType:h[0],$=new Set(e.groupModal.draftMemberIds),L=m==="mesh_auto"?e.floorDevices.filter(f=>f.category==="gateway"):[],g=new Set(L.map(f=>f.id));m==="mesh_auto"&&g.forEach(f=>$.add(f));const b=m==="mesh_auto"?e.floorDevices.filter(f=>Sn(f)&&f.category!=="gateway"):e.floorDevices,x=m==="mesh_auto"&&S.includes("灯")&&!b.some(f=>f.category==="lighting"&&$.has(f.id));s.push(`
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
                  ${h.map(f=>`<option value="${f}" ${S===f?"selected":""}>${f}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${L.length>0?o(L.map(f=>f.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${L.map(f=>`<input type="hidden" name="gMemberIds" value="${o(f.id)}" />`).join("")}
                   </div>`:""}
            ${x?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${b.length} 台）</span>
                  ${Hn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&b.some(f=>f.category==="lighting"||f.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${b.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':b.map(f=>{const W=$.has(f.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(f.id)}" ${W?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(f.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${No[f.category]}</span>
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
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(x=>x.id===e.connModal.connectionId)??null:null,m=e.connFormDraft,h=r?.projectId??m?.projectId??"",S=t.buildings.filter(x=>x.projectId===h),$=m?.buildingId??r?.buildingId??"",L=$?e.sortedBuildingFloors($):[],g=m?.floorId??r?.floorId??"",b=m?.protocol??r?.protocol??"bacnet_ip";s.push(`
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
              ${r||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(x=>x.id===h)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(x=>`<option value="${o(x.id)}" ${x.id===h?"selected":""}>${o(x.name)}</option>`).join("")}</select>`}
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
                  ${S.map(x=>`<option value="${o(x.id)}" ${$===x.id?"selected":""}>${o(x.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${$?"":"disabled"}>
                  <option value="">${$?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${L.map(x=>`<option value="${o(x.id)}" ${g===x.id?"selected":""}>${o(x.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([x,f])=>`<option value="${x}" ${b===x?"selected":""}>${f}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const m=t.floors.find(f=>f.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(f.id))?.id??"",h=t.floors.find(f=>f.id===m),S=m?go(e,m):null,$=m&&!S?.deferred?ll(e,m):null,L=!S||S.deviceCount===0,g=!!S?.deferred,b=!!$,x=!!S?.readyForFormalFreeze&&!b;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${x?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Hn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${mn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(on(t,m,!0))}</strong></div>
            ${g?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(h?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:L?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:b&&$?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${$.status==="delivered"?`当前基线已完成签收交付（${o($.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o($.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${$.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:x?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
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
            ${L||g||b?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(x?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${b&&$?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o($.batch.id)}">${$.status==="delivered"?"查看交付":yn(e,$.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!L&&!g&&!x&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(m)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${x?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!x?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:r,error:m}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(r.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(m||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${m?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:r,meta:m}=e.snapshotDetailModal,h=yn(e,r,m),S=m.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(r.versionTag)}</span>
              <span class="pacom-badge ${h.badgeCls}">${h.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${mn(e.modalError)}
            <p class="pacom-row-sub">${o(h.actionLabel)} · ${o(h.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(m.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(m.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${m.planVersion>0?`v${m.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${m.edgeSyncVersion?`v${m.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${r.verifiedCount} / ${r.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(r.frozenBy)} ｜ 时间：${o(r.frozenAt.replace("T"," ").slice(0,19))}${m.fttPassedAt?` ｜ 自检凭证：${o(m.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map($=>{const L=Aa($.connectivity,$.bound),g=$.placed&&$.planX!==void 0&&$.planY!==void 0?`${Math.round($.planX*100)}% / ${Math.round($.planY*100)}%`:$.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o($.name)}</strong>
                                          <div class="pacom-row-sub">${o($.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${g}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${$.bound?`${o(($.protocol??"").toUpperCase())} ${o($.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o($.gatewayName??"—")}${$.portOrChannel?` ｜ ${o($.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o($.paramsSummary??"未记录参数")}</span><div>${$.diagnostic?`${$.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o($.diagnostic.recordedAt)} · ${o($.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${$.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${$.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${L.cls}" style="margin-left:4px;">${L.label}</span>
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
                   </div>`:h.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:h.missingEvidence?S?`<div class="pacom-row-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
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
                               <span class="pacom-banner-title">已退回整改${m.rejectedBy?`（退回人：${o(m.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${m.rejectedAt?`时间：${o(m.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(m.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${r.status==="frozen"?o(h.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const r=t.floors.find(L=>L.id===e.planSwapReviewFloorId),m=e.planChangeAlerts[e.planSwapReviewFloorId],S=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(L=>!!L.planPoint),$=e.lightMarkers.filter(L=>L.floorId===e.planSwapReviewFloorId);if(r&&m){const L=Wn(r),g=a&&e.session.scope.allowedFloorIds.includes(r.id)&&!e.session.scope.allowedZoneIds?.length,b=L?"先回到该层配置，复核局部部署边界后再确认点位。":g?"":"确认全层点位需要该楼层的完整部署权限。",x=[...S.map(f=>({name:f.name,point:f.planPoint})),...$.map(f=>({name:f.label,point:f}))];s.push(`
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
              <div class="pacom-row-sub">受影响已标记设备 ${S.length} 台 ｜ 关联回路灯点 ${$.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${x.length?x.map(({name:f,point:W})=>`<div class="dep-check-item">
                  <span>${o(f)}</span>
                  <span class="pacom-row-sub">${Math.round(W.x*100)}%, ${Math.round(W.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${b?`<p class="pacom-row-sub">${o(b)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(r.id)}" ${b?"disabled":""}>确认点位核对无误</button>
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
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const rr={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},cr=4*1024*1024;function Sc(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(rr,a)?rr[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function xc(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(cr/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=Sc(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>cr)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,c=>c.charCodeAt(0))],{type:l})}}function kc(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}const Gp="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Kp=600,Yp=300,Xp=200;let Jp=0;function pl(e){const t=new AbortController;let a,n,s,l,i;function c(){clearTimeout(s),n=void 0}function u(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function y(){if(u(),!a)return;const{trigger:f,panel:W,placeholder:O}=a;a=void 0,f.hasAttribute("data-info-hint")||f.setAttribute("aria-expanded","false");const ae=(f.getAttribute("aria-describedby")??"").split(/\s+/).filter(ce=>ce&&ce!==W.id);ae.length?f.setAttribute("aria-describedby",ae.join(" ")):f.removeAttribute("aria-describedby"),O||f.removeAttribute("aria-controls"),W.popover==="manual"&&(W.hidePopover(),W.removeAttribute("popover")),W.hidden=!0,O?.isConnected?O.replaceWith(W):W.remove()}function p(){c(),y()}function r(){if(!a)return;const{trigger:f,panel:W}=a;if(!f.isConnected||!f.getClientRects().length)return p();const O=f.getBoundingClientRect(),ae=12,ce=W.offsetWidth,E=W.offsetHeight,V=($e,ie)=>Math.max(ae,Math.min($e,ie-ae));let ee=V(O.left+(O.width-ce)/2,window.innerWidth-ce),Ie=O.top-E-4,B="top";Ie<ae&&(B="bottom",Ie=O.bottom+4),f.hasAttribute("data-info-hint")&&window.innerWidth>=961&&O.right+8+ce<=window.innerWidth-ae&&(B="right",ee=O.right+8,Ie=O.top+(O.height-E)/2),W.dataset.side=B,W.style.left=Math.round(ee)+"px",W.style.top=Math.round(V(Ie,window.innerHeight-E))+"px"}function m(f,W){if(!f.isConnected||!f.getClientRects().length)return;if(a?.trigger!==f){p();const ae=f.dataset.infoTrigger?document.getElementById(f.dataset.infoTrigger):null;if(f.dataset.infoTrigger&&!ae)return;const ce=ae??document.createElement("div"),E=ae?document.createComment("info"):void 0;if(E&&ce.replaceWith(E),!ae)if(ce.id="pacom-info-"+ ++Jp,ce.className="pacom-info-popover",ce.textContent=f.dataset.infoHint??f.dataset.infoNote??"",f.hasAttribute("data-info-hint"))ce.dataset.menuHint="";else{const Ie=document.createElement("span");Ie.className="pacom-info-title",Ie.textContent=f.getAttribute("aria-label"),ce.prepend(Ie),f.setAttribute("aria-controls",ce.id)}const V=f.closest('dialog:modal,[aria-modal="true"]');(V??document.body).appendChild(ce),ce.tabIndex=-1,ce.hidden=!1,V&&typeof ce.showPopover=="function"&&(ce.popover="manual",ce.showPopover());const ee=[f.getAttribute("aria-describedby"),ce.id].filter(Boolean).join(" ");f.setAttribute("aria-describedby",ee),a={trigger:f,panel:ce,placeholder:E,display:W}}const{panel:O}=a;u(),a.display=W,O.dataset.display=W,O.setAttribute("role",W==="pinned"?"dialog":"tooltip"),W==="pinned"?(O.setAttribute("aria-modal","false"),O.setAttribute("aria-label",f.getAttribute("aria-label")??f.textContent?.trim()??"")):(O.removeAttribute("aria-modal"),O.removeAttribute("aria-label")),f.hasAttribute("data-info-hint")||f.setAttribute("aria-expanded",String(W==="pinned")),r()}function h(f){const W=f instanceof Element?f.closest(Gp):null;return W&&e.contains(W)&&!W.matches(":disabled")?W:null}function S(f){return f instanceof Node&&a&&(a.trigger.contains(f)||a.panel.contains(f))}function $(f){return f.hasAttribute("data-info-preview")||f.hasAttribute("data-info-note")||f.hasAttribute("data-info-hint")}function L(){u(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return y();a.panel.dataset.exiting="",l=window.setTimeout(y,Xp)}},Yp)}function g(f){if(f.pointerType!=="mouse")return;const W=i;if(W&&(f.clientX<W.left||f.clientX>=W.right||f.clientY<W.top||f.clientY>=W.bottom)&&(i=void 0),S(f.target))return u();const O=h(f.target);O?.hasAttribute("data-info-hint")&&i||!O||f.relatedTarget instanceof Node&&O.contains(f.relatedTarget)||!$(O)||a?.display==="pinned"||(c(),n=O,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&m(O,"preview")},O.hasAttribute("data-info-hint")?0:Kp))}function b(f){if(f.pointerType!=="mouse")return;const W=f.relatedTarget instanceof Node?f.relatedTarget:null;n&&!n.contains(W)&&c(),a?.display==="preview"&&S(f.target)&&!S(W)&&!a.trigger.matches(":focus-visible")&&L()}const x={signal:t.signal};return document.addEventListener("pointerover",g,x),document.addEventListener("pointerout",b,x),document.addEventListener("click",f=>{const W=h(f.target);W?.hasAttribute("data-info-hint")&&(i=W.matches(":hover")?W.getBoundingClientRect():void 0,p())},{...x,capture:!0}),document.addEventListener("focusin",f=>{const W=h(f.target);W&&$(W)&&W.matches(":focus-visible")&&a?.display!=="pinned"&&(c(),m(W,"preview"))},x),document.addEventListener("focusout",f=>{S(f.target)&&!S(f.relatedTarget)&&p()},x),document.addEventListener("pointerdown",f=>{a&&!S(f.target)?p():c()},{...x,capture:!0}),document.addEventListener("click",f=>{const W=h(f.target);!W||W.hasAttribute("data-info-hint")||(f.preventDefault(),a?.trigger===W&&a.display==="pinned"?p():m(W,"pinned"))},x),document.addEventListener("keydown",f=>{if(i=void 0,f.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),p();return}if(f.key!=="Escape"||(c(),!a))return;f.preventDefault(),f.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),p()},{...x,capture:!0}),window.addEventListener("resize",r,x),window.addEventListener("scroll",r,{...x,capture:!0}),{close:p,destroy(){t.abort(),p()}}}const Ic={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Qp=new Set(Object.values(Ic).flatMap(e=>e.fields.map(([t])=>t)));function eu(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>Qp.has(a)&&Number.isFinite(n))}function jc(e){return Ic[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function tu(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=jc(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([c,u,y,p,r],m)=>{const h=a.values?.[c];return`<label class="dep-field"${l.length===3&&m===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${u}</span>
        <input class="pacom-input" name="${c}" type="number" min="${y}" max="${p}" step="${r??1}" value="${Number.isFinite(h)?h:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function dr(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of jc(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Vo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Ec(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${je("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function Lc(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(S=>S.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Hr(e.activeFloorId)},i=e.lightMarkers.filter(S=>S.deviceId===a.id),c=Aa(a.connectivity,!!a.hardwareBinding),u=Vo(n,s.lightMarkers,"待后端回路灯点接口对接"),y=Vo(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),p=Vo(n,s.manageDevice,"待后端设备管理接口对接"),r=e.tree.zones.filter(S=>S.floorId===e.activeFloorId),m=e.floorDevices.filter(S=>S.category==="gateway"),h=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:m[0]?.id??""),protocol:a.hardwareBinding?.protocol??Gi[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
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
                ${r.map(S=>`<option value="${o(S.id)}" ${a.logicalZoneId===S.id?"selected":""}>${o(S.name)}</option>`).join("")}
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

          ${Sn(a)?`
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
                    ${m.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${m.map(S=>`<option value="${o(S.id)}" ${h.gatewayId===S.id?"selected":""}>${o(S.name)}${S.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Gi.map(S=>`<option value="${S}" ${h.protocol===S?"selected":""}>${S.toUpperCase()}</option>`).join("")}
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
          </form>`:tu(e,a)}
      </div>
    </aside>
  `}function au(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${xn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(g=>g.id===e.activeFloorId)??s[0],i=e.floorDevices,c=t.zones.filter(g=>g.floorId===e.activeFloorId),u=e.drawerOpen?i.find(g=>g.id===e.selectedId)??null:null,y=e.canvasSearch.trim().toLowerCase(),p=i.filter(g=>!(e.deviceFilter==="unverified"&&g.physicalInstalled||e.deviceFilter==="unplaced"&&g.planPoint||y&&!`${g.name} ${e.getZoneLabel(g.logicalZoneId)}`.toLowerCase().includes(y))),r=i.filter(g=>!g.planPoint).length,m=e.planChangeAlerts[e.activeFloorId]??null,h=i.find(g=>g.category==="lighting")??null,S=e.canvasBrush==="light_marker"&&u?.category==="lighting"&&a&&n.lightMarkers,$=!!l?.plan,L=Vo(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${$?`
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
                     ${h?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(h.id)}">选中 ${o(Ol(h))}</button>`:""}
                   </div>`:m?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${m.currentVersion}，请核对本层 ${i.filter(g=>g.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!c.some(g=>g.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||S?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${Qs(l,c,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(g=>g.planPoint).map(g=>{const b=a&&e.canvasBrush==="device"&&!e.placingMode,x=g.connectivity==="online"&&!g.physicalInstalled?"pacom-dot--warning":Aa(g.connectivity,!!g.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${g.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${g.connectivity==="offline"?"pacom-pin--offline":""} ${b?"is-draggable":""}"
                          style="left:${(g.planPoint.x*100).toFixed(2)}%; top:${(g.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(g.id)}" ${b?`data-drag-pin="${o(g.id)}"`:""}
                          title="${o(g.name)}${g.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${b?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${x}"></span>
                          <span>${o(Ol(g))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(g=>i.some(b=>b.id===g.deviceId)).map(g=>`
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
                               <input type="file" name="markingNoPlanUpload_${o(e.activeFloorId)}" accept="image/*" data-upload-floor="${o(e.activeFloorId)}" style="display:none;" ${L} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${sl(s,e.activeFloorId,"scrubber-floor")}

        ${$?`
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
      ${Lc(e,!1)}
    </div>
  `}function nu(e){if(e.tree.projects.length===0)return xn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=Fr(e),s=a.filter($=>$.connectivity==="online").length,l=a.filter($=>$.connectivity==="offline").length,i=a.filter(ol).length,c=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),u=e.floorDeviceLoadState??{},y=t?Object.entries(u).filter(([,$])=>$.state!=="loaded"):e.activeFloorId&&u[e.activeFloorId]&&u[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,u[e.activeFloorId]]]:[],p=y.length>0,r=$=>p?"":`（${$}）`,m=t?Object.values(u).filter($=>$.state==="loaded").length:p?0:1,h=p&&y.every(([,$])=>$.state==="forbidden"),S=p?m===0?h?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${m} 层，另有 ${y.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${ni("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${o(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${r(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${r(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${r(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${r(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${r(a.filter($=>!$.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(No).map($=>`<option value="${$}" ${e.listCategoryFilter===$?"selected":""}>${No[$]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${je("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(S)}</span>
        </div>

        ${e.inventoryView==="topology"?wc(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?p?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${h?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(y.map(([,$])=>$.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${c?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map($=>`
                          <tr style="${t?"":"cursor:pointer;"} ${$.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o($.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o($.name)}</div>
                              <div class="pacom-row-sub">${t?o(on(e.tree,$.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel($.logicalZoneId))} ｜ ${o(No[$.category])} ｜ v${$.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${$.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${$.hardwareBinding?$.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${$.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${$.physicalInstalled?"已复核":"待复核"}</span>
                                ${$.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${$.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${$.planPoint?`${Math.round($.planPoint.x*100)}%, ${Math.round($.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${$.hardwareBinding?`<strong>${o($.hardwareBinding.protocol.toUpperCase())} · ${o($.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o($.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${$.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${$.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const L=Aa($.connectivity,!!$.hardwareBinding);return`<span class="pacom-badge ${L.cls}">${L.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o($.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o($.id)}">查看绑定</button>
                                ${Ec("dep-device-"+$.id,$.name,`
                                ${$.hardwareBinding&&!$.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${o($.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o($.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${o($.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${o($.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${Lc(e,!0)}
    </div>
  `}function ou(e){if(e.tree.projects.length===0)return xn(e.canEdit,e.caps.spatial,"folder-kanban");const t=Vo(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(p=>[p.id,p])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(p=>[p.name,...p.deviceIds.map(r=>a.get(r)?.name??"")].some(r=>r.toLowerCase().includes(n))),l=s.filter(p=>p.track==="mesh_auto"),i=s.filter(p=>p.track==="cloud_biz"),c=s.find(p=>p.id===e.selectedGroupId)??s[0],u=p=>{const r=p.map(m=>a.get(m)?.name??m).slice(0,3);return r.length===0?"暂未编排成员设备":`${r.join("、")}${p.length>3?` 等 ${p.length} 台`:""}`},y=p=>{const r=p.deviceIds.map(h=>a.get(h)),m=p.track==="mesh_auto"&&p.groupType.includes("灯")&&!r.some(h=>h?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${p.id===c?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(p.id)}" aria-expanded="${p.id===c?.id}">${o(p.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(p.groupType)}</span>
          ${m?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${p.deviceIds.length} 台成员 · ${r.filter(h=>!h||h.connectivity!=="online").length} 台待检查 ｜ ${o(u(p.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(p.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Ec("dep-group-"+p.id,p.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(p.id)}" ${t}>编辑</button>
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
    ${c?`<section class="dep-section-card"><h3>${o(c.name)} · 成员</h3>${c.deviceIds.map(p=>{const r=a.get(p);return r?`<div class="pacom-setting-row"><span>${o(r.name)} <small>${o(Aa(r.connectivity,!!r.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(p)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function su(e){if(e.tree.projects.length===0)return xn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&Sn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!Sn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${ni("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?wc(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(c=>c.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Is(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(c=>c.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function fn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function iu(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:fn(e,"bName"),area:fn(e,"bArea"),usage:fn(e,"bUsage"),address:fn(e,"bAddress"),description:fn(e,"bDescription"),above:fn(e,"bAbove"),below:fn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="deferred"||a==="whole"||a==="selected"?a:"",selectedFloors:fn(e,"bSelectedFloors"),imageUrl:t}}function pr(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl!==void 0&&e.imageUrl!==(t.imageUrl??"")&&(s.imageUrl=e.imageUrl);for(const l of["usage","address","description"]){const i=e[l].trim();i!==(t[l]??"").trim()&&(s[l]=i)}return s}function Mo(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function lu(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const so=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,ru={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},js=e=>`left:${e.x*100}%;top:${e.y*100}%`;function cu(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const c=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:c,history:[],selected:-1,cursor:c.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:c,devices:u,canWrite:y}=l;if(!i.plan)return"";const p=e.get(i.id),r=p&&y(p.id)?p:void 0,m=c.find(b=>b.id===t.get(i.id)),h=Wn(i),S=!!(r&&(r.conflict||!lu(r,l))),$=!!r&&!S,L=c.filter(b=>b.outline).length,g=r?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${r?`<strong role="heading" aria-level="3">${r.id?"编辑功能区":"绘制功能区"}</strong>`:`${c.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${c.length}）</option>
            ${c.map(b=>`<option value="${o(b.id)}"${b.id===m?.id?" selected":""}>${o(b.name)}${b.outline?bo(b,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${m&&y(m.id)?`<button type="button" class="pacom-btn" data-zone-edit${h?" disabled":""}>${m.outline?bo(m,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${y()?`<button type="button" class="pacom-btn" data-zone-new${h?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${$?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(r.name)}"${g}></label>
        <label class="dep-boundary-field"><span>功能区用途</span><select class="pacom-select" data-zone-type${g}>${Object.entries(co).map(([b,x])=>`<option value="${b}"${r.category===b?" selected":""}>${x}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${Qs(i,c,{selectedId:m?.id,omitId:$?r.id:void 0,action:r?void 0:"pick-zone",labels:!r})}
        ${u.filter(b=>b.floorId===i.id&&b.planPoint).map(b=>`<span class="dep-zone-device" data-zone-device="${o(b.id)}" style="${js(b.planPoint)}" title="${o(b.name)}"></span>`).join("")}
        ${$?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${S?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${$?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${g}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${g}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${g}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${g}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${g}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${r.saving?"保存中…":"保存功能区"}</button></div>`:!S&&(h||L<c.length)?`<p class="pacom-row-sub">${h?"请先复核局部部署边界，再编辑功能区。":`本层有 ${c.length-L} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,c){const{floor:u,zones:y}=i,p=l.querySelector("[data-zone-workspace]");if(!p||p.dataset.zoneWorkspace!==u.id)return;const r=U=>p.querySelector(U),m=U=>{p.isConnected&&(p.outerHTML=n(i),s(l,i,c),l.querySelector(U)?.focus())},h=U=>{t.set(u.id,U),m("[data-zone-choice]")};r("[data-zone-search]")?.addEventListener("input",U=>{const X=U.currentTarget.value.trim().toLowerCase();p.querySelectorAll("[data-zone-choice] option").forEach(J=>{J.hidden=!!J.value&&!J.text.toLowerCase().includes(X)})}),r("[data-zone-choice]")?.addEventListener("change",U=>h(U.currentTarget.value)),p.querySelectorAll("[data-pick-zone]").forEach(U=>U.addEventListener("click",()=>h(U.dataset.pickZone)));const S=y.find(U=>U.id===t.get(u.id));r("[data-zone-new]")?.addEventListener("click",()=>{a(u),m("[data-zone-name]")}),r("[data-zone-edit]")?.addEventListener("click",()=>{a(u,S),m("[data-zone-name]")}),r("[data-zone-remove]")?.addEventListener("click",()=>{S&&c.remove(S)}),r("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(u.id),m("[data-zone-choice]")}),r("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(u.id),await c.reload()});const $=e.get(u.id),L=r("[data-zone-canvas]");if(!$||!L)return;const g=$,b=r("[data-zone-vertex]"),x=r("[data-zone-save]"),f=r("[data-zone-name]"),W=r("[data-zone-type]"),O=r("[data-zone-drop-vertex]"),ae=r("[data-zone-insert]"),ce=r("[data-zone-undo]"),E=r("[data-zone-handles]"),V=r("[data-zone-line]"),ee=r("[data-zone-cursor]"),Ie=r("[data-zone-error]"),B=r("[data-zone-count]");function $e(U){V.setAttribute("points",Wi(U)),E.innerHTML=U.map((X,J)=>`<i class="dep-zone-handle${J===g.selected?" is-selected":""}" style="${js(X)}"></i>`).join(""),ee.style.cssText=js(g.cursor)}function ie(){$e(g.vertices);const U=g.insertAfter===void 0?"新增顶点":`在顶点 ${g.insertAfter+1} 后新增`;b.innerHTML=`<option value="-1">${U}</option>`+g.vertices.map((J,Me)=>`<option value="${Me}">顶点 ${Me+1}</option>`).join(""),b.value=String(g.selected),O.disabled=g.saving||g.selected<0,ae.disabled=O.disabled||g.vertices.length>=zo,ce.disabled=g.saving||!g.history.length,B.textContent=`${g.vertices.length} 个顶点`;const X=Kc(u,y,g.vertices,g.id);Ie.textContent=g.error||(g.vertices.length>=3?X:""),Ie.hidden=!Ie.textContent,x.disabled=g.saving||!g.name.trim()||!!X}function G(U,X){g.history.push(g.vertices),g.vertices=U,Mo(g,X),g.error="",ie()}function Be(U){if(!g.saving)if(g.cursor=U,g.selected>=0){const X=g.vertices[g.selected];(X.x!==U.x||X.y!==U.y)&&G(g.vertices.map((J,Me)=>Me===g.selected?U:J),g.selected)}else if(g.vertices.length<zo){const X=[...g.vertices];X.splice(g.insertAfter===void 0?X.length:g.insertAfter+1,0,U),G(X,-1)}else g.error=`最多可绘制 ${zo} 个顶点。`,ie()}const qe=U=>{const X=L.getBoundingClientRect();return{x:so((U.clientX-X.left)/X.width),y:so((U.clientY-X.top)/X.height)}};let _;L.addEventListener("pointerdown",U=>{if(U.button!==0||g.saving||_)return;U.preventDefault(),L.focus({preventScroll:!0});const X=qe(U),J=L.getBoundingClientRect();let Me=-1,De=U.pointerType==="touch"?13:8;g.vertices.forEach((Ye,oe)=>{const pe=Math.hypot((X.x-Ye.x)*J.width,(X.y-Ye.y)*J.height);pe<De&&(Me=oe,De=pe)}),Me>=0&&Mo(g,Me),_={id:U.pointerId,vertex:Me,x:U.clientX,y:U.clientY},L.setPointerCapture(U.pointerId),ie()}),L.addEventListener("pointermove",U=>{if(_?.id!==U.pointerId||_.vertex<0)return;const X=qe(U);$e(g.vertices.map((J,Me)=>Me===_.vertex?X:J))}),L.addEventListener("pointerup",U=>{if(_?.id!==U.pointerId)return;const X=Math.hypot(U.clientX-_.x,U.clientY-_.y)>2;_.vertex<0||X?Be(qe(U)):ie(),_=void 0}),L.addEventListener("pointercancel",()=>{_=void 0,ie()}),L.addEventListener("keydown",U=>{if(g.saving)return;const X=ru[U.key];if(X){U.preventDefault();const J=U.shiftKey?.05:.01;g.cursor={x:so(g.cursor.x+X[0]*J),y:so(g.cursor.y+X[1]*J)},ee.style.cssText=js(g.cursor)}else(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),Be({...g.cursor}))}),b.addEventListener("change",()=>{Mo(g,Number(b.value)),ie(),L.focus()}),f.addEventListener("input",()=>{g.name=f.value,ie()}),W.addEventListener("change",()=>{g.category=W.value}),ae.addEventListener("click",()=>{const U=g.selected,X=g.vertices[U],J=g.vertices[(U+1)%g.vertices.length];Mo(g,-1),g.insertAfter=U,g.cursor={x:so((X.x+J.x)/2),y:so((X.y+J.y)/2)},ie(),L.focus()}),O.addEventListener("click",()=>{G(g.vertices.filter((U,X)=>X!==g.selected),-1),L.focus()}),ce.addEventListener("click",()=>{g.vertices=g.history.pop(),Mo(g,-1),g.error="",ie(),L.focus()}),x.addEventListener("click",async()=>{if(!(x.disabled||g.saving)){g.saving=!0;for(const U of p.querySelectorAll("input,select,button"))U.disabled=!0;x.textContent="保存中…";try{const U=await c.save({id:g.id,name:g.name.trim(),category:g.category,floorId:u.id,expectedRevision:g.revision,drawing:{vertices:structuredClone(g.vertices),expectedPlanVersion:g.planVersion,expectedBoundaryRevision:g.boundaryRevision}});e.get(u.id)===g&&e.delete(u.id),t.set(u.id,U.id),c.saved(U)}catch(U){g.saving=!1,g.conflict=[404,409,412].includes(Number(U?.status))||/^(404|409|412) /.test(String(U instanceof Error?U.message:U)),g.error=(U instanceof Error?U.message:String(U)).replace(/^\d{3} [A-Z_]+: /,""),p.isConnected?m(g.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===u.id&&await c.reload()}}}),ie()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const Es=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function Cc(e,t){const a=e.map(({x:i,y:c})=>`${i*1e3},${c*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:c})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${c*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function Ts(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&zi(e.vertices))}function ur(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function qc(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function du(e,t){if(!qc(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="局部部署边界图纸。方向键移动，回车添加顶点。">${Cc(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Ts(t)?"":" disabled"}>${t.saving?"保存中…":"保存边界"}</button>
    </div>
  </div>`}function pu(){const e=new Map;function t(n,s,l=!1){const i=n.managementBoundary,c=s?e.get(n.id):void 0,u=Wn(n),y=i?.mode==="partial";if(l){if(!s||!n.plan)return"";const r=u?"复核局部部署边界":y?"编辑局部部署边界":"设置局部部署边界";return`<button type="button" class="pacom-square-icon-btn" popovertarget="dep-floor-tools" aria-label="楼层图更多操作">${je("more-horizontal",16)}</button>
        <div popover="auto" id="dep-floor-tools" class="dep-action-popover" role="group" aria-label="楼层图操作"><button type="button" class="pacom-btn" data-boundary-tool>${r}</button></div>`}const p=`data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${i?.revision??0}"`;return!c&&!y?s&&n.plan?`<div hidden ${p}></div>`:"":`<section class="pacom-settings-card dep-boundary-panel" ${p} aria-label="局部部署边界">
      <div class="dep-boundary-heading">
        <div><h3>局部部署边界</h3>${y?`<p class="pacom-row-sub">${o(i.areaName)}</p>`:""}</div>
        ${u&&!c&&s?'<button type="button" class="pacom-btn" data-boundary-open>复核边界</button>':""}
      </div>
      ${u&&!c?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${c?du(n,c):""}
    </section>`}function a(n,s,l,i){const c=n.querySelector("[data-floor-management-boundary]");if(!c||c.dataset.floorManagementBoundary!==s.id||!l)return;function u(ae){c?.isConnected&&(c.outerHTML=t(s,l),a(n,s,l,i),ae&&n.querySelector(ae)?.focus())}const y=n.querySelector("[data-boundary-tool]"),p='[popovertarget="dep-floor-tools"]',r=()=>{y?.closest("[popover]")?.hidePopover();const ae=e.get(s.id);if(ae){ae.saving||c?.querySelector("[data-boundary-mode], [data-boundary-reset]")?.focus();return}e.set(s.id,ur(s)),u("[data-boundary-mode]")};y&&(y.onclick=r),c.querySelector("[data-boundary-open]")?.addEventListener("click",r),c.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,ur(s)),u("[data-boundary-mode]")}),c.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),u(p)});const m=e.get(s.id);if(!m||!qc(s,m))return;const h=m,S=c.querySelector("[data-boundary-canvas]"),$=c.querySelector("[data-boundary-save]"),L=c.querySelector("[data-boundary-undo]"),g=c.querySelector("[data-boundary-count]"),b=c.querySelector("[data-boundary-error]");let x=h.vertices.at(-1)??{x:.5,y:.5},f=!1;function W(){S&&(S.innerHTML=Cc(h.vertices,f?x:void 0)),$&&($.disabled=!Ts(h)),L&&(L.disabled=!h.vertices.length||h.saving),g&&(g.textContent=`${h.vertices.length} 个顶点`),b&&(b.textContent=h.error,b.hidden=!h.error)}function O(ae){h.saving||(h.vertices.length>=zo?h.error=`边界最多可添加 ${zo} 个顶点。`:(h.vertices.push(ae),h.error=h.vertices.length>=3&&!zi(h.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),W())}c.querySelector("[data-boundary-mode]")?.addEventListener("change",ae=>{h.mode=ae.currentTarget.value==="whole"?"whole":"partial",h.error="",u("[data-boundary-mode]")}),c.querySelector("[data-boundary-name]")?.addEventListener("input",ae=>{h.areaName=ae.currentTarget.value,$&&($.disabled=!Ts(h))}),c.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{h.vertices=[],h.error="",W(),S?.focus()}),L?.addEventListener("click",()=>{h.vertices.pop(),h.error=h.vertices.length>=3&&!zi(h.vertices)?"请继续调整边界顶点。":"",W(),L.disabled&&S?.focus()}),S?.addEventListener("click",ae=>{const ce=S.getBoundingClientRect();!ce.width||!ce.height||(x={x:Es((ae.clientX-ce.left)/ce.width),y:Es((ae.clientY-ce.top)/ce.height)},O(x))}),S?.addEventListener("focus",()=>{f=!0,W()}),S?.addEventListener("blur",()=>{f=!1,W()}),S?.addEventListener("keydown",ae=>{if(h.saving)return;if(ae.key==="Enter"||ae.key===" "){ae.preventDefault(),O({...x});return}const E={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ae.key];if(!E)return;ae.preventDefault();const V=ae.shiftKey?.05:.01;x={x:Es(x.x+E[0]*V),y:Es(x.y+E[1]*V)},W()}),$?.addEventListener("click",async()=>{if(!Ts(h))return;h.saving=!0,u();let ae;try{ae=await i({floorId:s.id,expectedPlanVersion:h.expectedPlanVersion,expectedBoundaryRevision:h.expectedBoundaryRevision,boundary:h.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:h.areaName.trim(),vertices:structuredClone(h.vertices)}}),e.get(s.id)===h&&e.delete(s.id)}catch(Ie){h.error=(Ie instanceof Error?Ie.message:String(Ie)).replace(/^\d{3} [A-Z_]+: /,""),h.saving=!1}const ce=n.querySelector("[data-floor-management-boundary]");if(!ce||ce.dataset.floorManagementBoundary!==s.id)return;const E=Number(ce.dataset.boundaryPlanVersion),V=Number(ce.dataset.boundaryRevision);if(E!==h.expectedPlanVersion||V!==h.expectedBoundaryRevision&&V!==ae?.managementBoundary?.revision)return;const ee=ae??s;ce.outerHTML=t(ee,l),a(n,ee,l,i),n.querySelector(ae?p:"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function mr(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=qa(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function gn(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Fi(){return{imageSequence:0,readingImage:!1,saving:!1}}const uu="pacom.web.deployState.v2";function mu(e){try{if(ta.tab){const t=ta.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function fu(e,t,a,n,s,l=new Map){let i=a;const c=Nd(t),u=pl(e),y=pu(),p=cu(),r=[uu,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),m=mu(r),h=new URLSearchParams(window.location.hash.split("?")[1]??"");let S=h.get("space")??"",$=h.get("spaceFloor")??"",L=h.get("drawing")==="1",g=".pacom-path-trigger",b="",x,f,W,O,ae=h.get("view")==="list"?"list":h.get("view")==="plan"?"plan":void 0,ce=!1;const E=new Map(Object.entries(m.previewFloors??{})),V=()=>JSON.stringify([Ze,gt]),ee=h.get("sec"),Ie=h.get("floor");let B=ee?ee==="floorplan"||ee==="devices"?"device_marking":ee==="inventory"?"device_list":ee==="groups"?"device_groups":ee==="network"||ee==="network_topo"?"device_network":ee==="connections"?"connections":ee==="overview"||ee==="acceptance"?"acceptance":"project_config":m.activeNav??"project_config";const $e=i.scope.deploymentAccess==="project-directory";$e&&(B="project_config");let ie=ee==="floors"?"floor":ee==="buildings"?"building":!ee&&m.projectDrill?m.projectDrill:"overview",G=ln();const Be=$o();let qe;const _=new Map;for(const[k,j]of Object.entries(m.directories??{})){if(!j||!["cards","list","map"].includes(j.mode))continue;const fe=["default","name-asc","name-desc","count-asc","count-desc"],Q=j.sort==="reverse"?"name-desc":j.sort==="name"?"name-asc":j.sort;_.set(k,{mode:j.mode,sort:fe.includes(Q)?Q:"default",layer:j.layer==="satellite"?"satellite":"street",view3d:j.view3d===!0,selectedId:typeof j.selectedId=="string"?j.selectedId:void 0,scrollTop:Number.isFinite(j.scrollTop)?j.scrollTop:0})}const U=history.state?.catalogReturn;let X=!0,J,Me,De,Ye,oe=!1,pe=!0,Oe=B;const Le=[r,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let F,P=!1,le="";try{const k=JSON.parse(ta.tab.getItem(Le)??"null");typeof k?.id=="string"&&typeof k.name=="string"&&(F=k)}catch{}let xe=F?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),N=Na(xe,i.scope);function Ve(k,j){const{scope:fe}=i;if($e||i.role!=="org_admin"||fe.allowedZoneIds?.length)return!1;const Q=new Set(fe.allowedProjectIds),Te=new Set(fe.allowedBuildingIds),Ue=new Set(fe.allowedFloorIds);if(!k&&!j&&xe.projects.some(Ke=>!Q.has(Ke.id)))return!1;const it=xe.buildings.filter(Ke=>(!k||Ke.id===k)&&(!j||Ke.projectId===j));if(it.some(Ke=>!Q.has(Ke.projectId)||!Te.has(Ke.id)))return!1;const Qe=new Set(it.map(Ke=>Ke.id));return xe.floors.every(Ke=>!Qe.has(Ke.buildingId)||Ue.has(Ke.id))}function M(){const k=new Set(N.floors.map(j=>j.id));for(const j of l.keys())(!i.scope.canEditDeployment||!k.has(j))&&l.delete(j)}M();let Z=[];const ne=new Map;let ye={},se={};const Se=new Map;let z=[],q={};const be=()=>({version:0,dirty:!0,lastSyncedAt:null});let D=be(),re={};const Fe=new Map,mt=new Set,et=new Set,ct=new Set;let I=[],T=[],H=[],K=new Set,ve=[],_e={},Re={},Ge={},ft={},ht=new Set;const pt=new Map;let He=0,zt=!1;const Ht=h.get("scope"),wt=cd()?G.level==="all-projects"?G:{level:"project",projectId:G.projectId}:void 0,Et=Ht?al(Ht):wt??m.workScope,Wt=Et&&Et.level!=="all-projects"&&!N.projects.some(k=>k.id===Et.projectId)?{level:"all-projects"}:Et;G=un(N,Wt,m.activeProjectId);const Zt=Ie&&N.projectSpaces?.find(k=>k.floors.some(j=>j.id===Ie));Zt&&(ee==="floors"||ee==="projects"||!ee)&&(B="project_config",ie="overview",G={level:"project",projectId:Zt.projectId},S=Zt.id,$=Ie);const ra=m.reviewScope,ca=G.level!=="all-projects"&&ra&&ra.level!=="all-projects"&&ra.projectId===G.projectId;let Vt=!(Ht&&(B==="acceptance"||B==="connections"))&&ca?un(N,ra):G;(B==="connections"||B==="acceptance")&&(G=Vt),!Ht&&!Ie&&B==="project_config"&&!ee&&m.projectLocation?.projectId!==(G.level==="all-projects"?"":G.projectId)&&(ie="overview");const cn=G.level!=="all-projects"?G.projectId:"",Ta=G.level==="building"||G.level==="floor"?G.buildingId:"",Pt=G.level==="floor"?G.floorId:"",da=Ie?N.floors.find(k=>k.id===Ie):null,ya=da?N.buildings.find(k=>k.id===da.buildingId):null,$a=!!(Ie&&!Zt&&(!ya||!N.projects.some(k=>k.id===ya.projectId)));$a&&(B="project_config",ie="overview");let Ze=$a?"":ya?.projectId??cn,gt=($a?void 0:ya?.id)??(Ta&&N.buildings.some(k=>k.id===Ta&&k.projectId===Ze)?Ta:m.activeBuildingId&&N.buildings.some(k=>k.id===m.activeBuildingId&&k.projectId===Ze)?m.activeBuildingId:N.buildings.find(k=>k.projectId===Ze)?.id??""),tt=($a?void 0:da?.id)??(Pt&&N.floors.some(k=>k.id===Pt&&k.buildingId===gt)?Pt:m.activeFloorId&&N.floors.some(k=>k.id===m.activeFloorId&&k.buildingId===gt)&&ie==="floor"&&B==="project_config"?m.activeFloorId:"");da&&ya&&!$a&&(G={level:"floor",projectId:ya.projectId,buildingId:ya.id,floorId:da.id},(B==="connections"||B==="acceptance")&&(Vt=G)),!$a&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&ka(G);let Va="all",Ia="",de=m.projectLocation;const Ae=new Map;let ge=!S&&U?.path===window.location.hash&&typeof U.origin=="string"?{selector:U.origin,scrollTop:U.scrollTop}:void 0,we=!1,ue=!1,w=!1,A=h.get("tab")==="docs"?"docs":"zones",Y=null,he="device",ke="",Ne="",ot="all",dt=!1,ut=!1,lt="binding",me=null,nt=null;const at=new Map;let St=!1,$t=!1,_t=1,ga=0,Za=0,wo=h.get("tab")==="topology"?"topology":"list",ul="",oi=null,So="",Qo="all",si="all",ml="mesh",ii=[],es=h.get("tab")==="topology"?"topology":"list",dn="",kn="all",ja=null,va=null,li=null,wa=!1,xo=h.get("tab")==="history"?"history":"checks",fl="all",ba=null,Bt="",Gt=null,In=!F&&h.get("new")==="project"&&i.scope.canEditDeployment&&c.spatial;if(h.has("new")){const k=new URL(window.location.href);h.delete("new");const j=h.toString();k.hash="deployment"+(j?"?"+j:""),history.replaceState(history.state,"",k)}let jn=In?Mi():void 0,Vn;In&&(Ze=gt=tt="",G=ka({level:"all-projects"}),B="project_config",ie="overview");let jt=Fi(),Zn=!1,ts=!1,Ga=null,Ba=null,as=!1,ri=null,En=!1,ko=!1,Ea=[],Ln=!1,Io=[];const jo=m.markingOrigin;if(B==="device_marking"&&(!ee||Ie===m.activeFloorId)&&jo?.userId===i.userId&&jo.orgId===t.getActiveOrganizationId?.()&&jo.level==="floor"&&jo.projectId===Ze){const k=Is(N,jo,Ze),j=N.floors.find(fe=>fe.id===k.floorId&&i.scope.allowedFloorIds.includes(fe.id));j&&(Gt={nav:"project_config",label:`${j.name} 配置`,projectOrigin:k})}let Eo=null,Ka=new Set,Gn=null,ns=!1,Kt=null,Lo=null,Kn=null,Cn=!1,Co="",ci=0,di,os;const ss=new Set,Yn=new Set;let Dt=null,Xn=!1,qo="",is=null,ea=null,Ya=null,Lt="",oa="",qn,pn=null;function Jt(k){oa="",pn=null,B==="device_marking"?(Ne=k,Lt=""):(Lt=k,Ne="")}function At(k,j=null){Lt="",Ne="",oa=ia(k),pn=j}let Ct=!1,ls;function rs(k=!1){if(B==="project_config"&&(de=Ze?Is(N,{level:ie,projectId:Ze,buildingId:gt,floorId:tt},Ze):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const j={project_config:ie==="building"?"buildings":ie==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},fe=new URLSearchParams({sec:j[B]});G.level==="floor"?fe.set("floor",G.floorId):fe.set("scope",na(G)),B==="project_config"&&ie!=="overview"&&ae&&fe.set("view",ae),S&&B==="project_config"&&(fe.set("space",S),$&&fe.set("spaceFloor",$),L&&fe.set("drawing","1")),ie==="floor"&&B==="project_config"&&A==="docs"&&fe.set("tab","docs"),(B==="device_list"&&wo==="topology"||B==="connections"&&es==="topology")&&fe.set("tab","topology"),B==="acceptance"&&xo==="history"&&fe.set("tab","history");const Q="#deployment?"+fe;Q!==ls&&Q!==window.location.hash&&(ls&&!k?history.pushState({...history.state,deploymentScopeRoute:Q},"",Q):history.replaceState(history.state,"",Q)),ls=Q}try{ta.tab&&ta.tab.setItem(r,JSON.stringify({previewFloors:Object.fromEntries(E),directories:Object.fromEntries(_),activeNav:B,projectDrill:ie,activeProjectId:Ze,activeBuildingId:gt,activeFloorId:tt,projectLocation:de,workScope:G,reviewScope:Vt,markingOrigin:B==="device_marking"&&Gt?.projectOrigin?{...Gt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ha(k){if(!k){nt=null;return}const j=at.get(k.id);if(j){nt={...j.draft};return}const fe=Z.filter(Q=>Q.category==="gateway");nt={deviceId:k.id,gatewayId:k.hardwareBinding?.gatewayId??(k.category==="gateway"?k.id:fe[0]?.id??""),protocol:k.hardwareBinding?.protocol??Gi[0],networkAddress:k.hardwareBinding?.networkAddress??"",portOrChannel:k.hardwareBinding?.portOrChannel??"",modbusUnitId:String(k.hardwareBinding?.modbusUnitId??""),physicalInstalled:k.physicalInstalled}}function Sa(k){return[...N.floors.filter(j=>j.buildingId===k)].sort((j,fe)=>ks(fe.name)-ks(j.name))}function pi(k){if(!k)return"未分配功能区";const j=N.zones.find(Q=>Q.id===k);if(!j)return k;const fe=N.floors.find(Q=>Q.id===j.floorId);return!fe?.name||!j.name.toLowerCase().startsWith(fe.name.toLowerCase())?j.name:j.name.slice(fe.name.length).trimStart()||j.name}function gl(){([...e.querySelectorAll("[data-open-batch-modal]")].find(k=>k.getClientRects().length)??e.querySelector("[data-current-actions], [data-project-building-more], [data-bld-more]"))?.focus()}function cs(){ea&&(Zn||Ba)?ea=null:yt()}function yt(){if(!(Ln||jt.saving)){if(Dt){const k=Dt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(k)}"]`)?.focus({preventScroll:!0}))}(Zn||Ba)&&jt.catalogOrigin&&(ge={selector:jt.catalogOrigin}),En&&(Ea=[],Io=[],queueMicrotask(gl)),Bt="",In&&(ge={selector:"[data-open-new-proj]"}),In=!1,jn=void 0,jt=Fi(),Zn=!1,ts=!1,Ga=null,Ba=null,as=!1,ri=null,En=!1,Eo=null,Gn=null,ns=!1,Kt=null,Lo=null,Kn=null,Cn=!1,ci++,di=void 0,Dt=null,Xn=!1,qo="",is=null,ea=null}}function vl(){return!!(In||Zn||ts||Ba||as||En||Eo||Gn||ns||Kt||Lo||Cn||Dt||is||ea)}function ds(){if(B==="connections"||B==="acceptance"){G=Vt=un(N,Vt,Ze);return}if(B==="project_config"){if(!Ze){G={level:"all-projects"},ie="overview";return}const k=Is(N,{level:ie,projectId:Ze,buildingId:gt,floorId:tt},Ze);k.level==="floor"?G={level:"floor",projectId:k.projectId,buildingId:k.buildingId,floorId:k.floorId}:k.level==="building"?G={level:"building",projectId:k.projectId,buildingId:k.buildingId}:G=un(N,void 0,k.projectId)}else G=un(N,G,Ze)}function Ma(k){const j=N.floors.find(Te=>Te.id===k);if(!j)return;tt&&tt!==j.id&&(me?pt.set(tt,{selectedId:me,drawerOpen:ut,drawerTab:lt}):pt.delete(tt)),tt=j.id,gt=j.buildingId;const fe=N.buildings.find(Te=>Te.id===j.buildingId);fe&&(Ze=fe.projectId,G={level:"floor",projectId:fe.projectId,buildingId:fe.id,floorId:j.id});const Q=pt.get(j.id);Q?(me=Q.selectedId,ut=Q.drawerOpen,lt=Q.drawerTab):(me=null,ut=!1),$t=!1,Y=null,_t=1,ga=0,Za=0}function Ao(){if(B!=="project_config")return;const k=ie==="building"?gt:ie==="overview"?Ze||"all":"",j=e.querySelector("#deployment-content");if(k&&j){Ae.set(k,j.scrollTop);const fe=_.get(na(G));fe&&(fe.scrollTop=j.scrollTop)}}function bl(k){if(!k&&G.level==="all-projects"){Ze=gt=tt="",ie="overview";return}const j=Is(N,k,Ze);Ze=j.projectId,gt=j.buildingId??"",tt=j.floorId??"",ie=j.level,ge=j.level==="floor"?{selector:"[data-jump-floor-marking]"}:j.level==="building"?{selector:"[data-project-location-current]",scrollTop:Ae.get(gt)}:{selector:"[data-project-config-heading]",scrollTop:Ae.get(Ze)}}async function Ft(){if($e)return;const k=++He,j=tt;if(!j){Z=[],z=[],q={},D=be(),I=[],T=[];return}let fe=null;const Q=[],Te=(We,It)=>{const{status:Ut,detail:Qt}=qa(It);Q.push(Ut==="forbidden"?`无权查看${We}（403）`:`${We}加载失败：${Qt}`)},[Ue,it,Qe,Ke,vt,st,xt,rt]=await Promise.all([t.getFloorDevices(j).catch(We=>(fe=We,null)),t.listLightMarkers?t.listLightMarkers(j).catch(We=>(Te("照明灯点",We),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(j).catch(We=>(Te("Mesh 角色",We),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(j).catch(We=>(Te("边缘同步",We),be())):Promise.resolve(be()),t.listDeviceGroups?t.listDeviceGroups(j).catch(We=>(Te("设备分组",We),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(j).catch(We=>(Te("工程资料",We),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(j).catch(We=>(Te("全层自检",We),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(j).catch(We=>(Te("配置版本",We),"")):Promise.resolve("")]);if(k!==He||j!==tt)return;if(fe!==null){const We=mr(fe,on(N,j,!0));Z=[],ne.delete(j),se[j]=We,At(We.message??"设备列表加载失败")}else Z=Da(Ue??[],j,i.scope),ne.set(j,Z),se[j]={state:"loaded"},Q.length>0&&At(Q.join("；"));const Ee=new Set(Z.map(We=>We.id));if(z=it.filter(We=>Ee.has(We.deviceId)&&We.floorId===j),q=Object.fromEntries(Object.entries(Qe).filter(([We])=>Ee.has(We))),D=Ke,re[j]=Ke,I=vt.filter(We=>We.floorId===j).map(We=>({...We,deviceIds:We.deviceIds.filter(It=>Ee.has(It))})).filter(We=>!i.scope.allowedZoneIds?.length||We.deviceIds.length>0),T=st,rt?Re[j]=rt:delete Re[j],xt?ft[j]=xt:delete ft[j],Fe.clear(),t.getDeviceParams){const We=t.getDeviceParams.bind(t);await Promise.all(Z.map(async It=>{try{if(!rt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Ut=await We(It.id);if(!eu(Ut))throw new Error("参数响应格式无效");k===He&&Fe.set(It.id,{state:"loaded",values:Ut,signature:rt})}catch(Ut){k===He&&Fe.set(It.id,{state:"error",message:"设备参数读取失败。"+ia(Ut)})}}))}if(k!==He||j!==tt)return;me&&!Z.some(We=>We.id===me)&&(me=null,ut=!1,St=!1,nt=null);const Xe=Z.find(We=>We.id===me);(!nt||nt.deviceId!==Xe?.id)&&ha(Xe)}let ps=0,ui=0;async function An(){if($e)return;const k=++ui,j=G.level==="all-projects"?N.projects.map(Q=>Q.id):[G.projectId].filter(Boolean),fe=await Promise.allSettled(j.map(Q=>t.listConnections(Q)));k===ui&&(H=[],K=new Set,fe.forEach((Q,Te)=>{const Ue=j[Te];Q.status==="fulfilled"?H.push(...Q.value.filter(it=>it.projectId===Ue)):K.add(Ue)}))}async function Xa(){if($e)return;const k=++ps,j=G,fe=Js(N,j),Q=fe.flatMap(Ee=>Sa(Ee.id)).filter(Ee=>j.level!=="floor"||Ee.id===j.floorId),Te=B==="acceptance"||j.level==="floor",Ue=B==="device_groups"&&j.level!=="floor",it=new Map;async function Qe(Ee,Xe,We){try{return await We}catch(It){const Ut=it.get(Ee)??[];Ut.push(Xe+"读取失败。"+ia(It)),it.set(Ee,Ut);return}}const Ke=await Promise.all(fe.map(async Ee=>{const[Xe,We,It]=await Promise.all([Qe(Ee.id,"图纸变更",t.listPlanChangeAlerts?.(Ee.id)),Te?Qe(Ee.id,"本期范围",t.listDeferredFloorIds?.(Ee.id)):void 0,Te&&!i.scope.allowedZoneIds?.length?Qe(Ee.id,"交付证据",t.listDeliverySnapshotMeta?.(Ee.id)):void 0]);return{alerts:Xe,deferred:We??[],evidence:It}})),vt=async Ee=>{let Xe=null;const[We,It,Ut,Qt,Rt,pa]=await Promise.all([t.getFloorDevices(Ee.id).catch(Ja=>(Xe=Ja,null)),Te?Qe(Ee.id,"边缘同步",t.getEdgeSyncState?.(Ee.id)):void 0,Te?Qe(Ee.id,"全层自检",t.getFloorFttRecord?.(Ee.id)):void 0,Te&&ma(N,i.scope,Ee.id)?Qe(Ee.id,"交付批次",t.listDeliveryBatches(Ee.id)):void 0,Te?Qe(Ee.id,"配置版本",t.getFloorCurrentSignature?.(Ee.id)):void 0,Ue?Qe(Ee.id,"设备分组",t.listDeviceGroups?.(Ee.id)):void 0]);return{id:Ee.id,devices:We,deviceError:Xe,sync:It,ftt:Ut,deliveries:Qt??[],signature:Rt,floorGroups:pa}},st=[];for(let Ee=0;Ee<Q.length;Ee+=4){if(k!==ps)return;st.push(...await Promise.all(Q.slice(Ee,Ee+4).map(vt)))}if(k!==ps)return;Se.clear(),ne.clear(),se={},re={},ft={},Ge={},ht=new Set,_e={},Re={};const xt=new Map;for(const Ee of Ke){Object.assign(Ge,Ee.alerts),Object.assign(_e,Ee.evidence);for(const Xe of Ee.deferred)ht.add(Xe)}ye={};const rt=[];for(const Ee of Q){const Xe=[...it.get(Ee.buildingId)??[],...it.get(Ee.id)??[]];Xe.length&&(ye[Ee.id]=Xe.join("；"),rt.push(on(N,Ee.id,!0)+"："+ye[Ee.id]))}for(const Ee of st){if(Ee.deviceError!==null||Ee.devices===null){const Xe=mr(Ee.deviceError,on(N,Ee.id,!0));se[Ee.id]=Xe,rt.push(Xe.message??"设备列表加载失败")}else ne.set(Ee.id,Da(Ee.devices,Ee.id,i.scope)),se[Ee.id]={state:"loaded"};Ee.floorGroups&&Se.set(Ee.id,Ee.floorGroups.length),Ee.sync&&(re[Ee.id]=Ee.sync),Ee.ftt&&(ft[Ee.id]=Ee.ftt),Ee.signature&&(Re[Ee.id]=Ee.signature);for(const Xe of Ee.deliveries)Xe.floorId===Ee.id&&xt.set(Xe.id,Xe)}rt.length>0&&At(rt.join("；")),ve=[...xt.values()].sort((Ee,Xe)=>Xe.frozenAt.localeCompare(Ee.frozenAt))}async function Yt(k,j,fe=!1,Q=!1){oa="",pn=null;const Te=!!(j||Q||x),Ue=Te?await t.getSession():await t.getSession().catch(()=>null);if(Te&&!Ue)throw Error("当前机构授权尚未同步");if(Ue&&(Ue.userId!==i.userId||Ue.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const it=await t.getSpatialTree();if(Ct)return;const Qe=Na(it,(Ue??i).scope);if(j&&!Qe.projects.some(Ke=>Ke.id===j.id))throw Error("当前授权空间尚未返回新项目");if(fe&&W){const{record:Ke,floors:vt,changed:st}=W,xt=Qe.buildings.find(Ee=>Ee.id===Ke.id&&Ee.projectId===Ke.projectId),rt=xt?.updatedAt&&Ke.updatedAt&&Date.parse(xt.updatedAt)>Date.parse(Ke.updatedAt);if(!xt||vt.some(Ee=>!Qe.floors.some(Xe=>Xe.id===Ee&&Xe.buildingId===Ke.id))||!rt&&st.some(Ee=>(xt[Ee]??"")!==(Ke[Ee]??"")))throw Error("当前授权空间尚未返回已保存的楼宇资料")}if(Ue&&(i=Ue,(j||k||fe||Q)&&s?.(Ue)),xe=it,N=Qe,M(),j?(B="project_config",ie="overview",Ze=j.id,gt=tt="",G=Vt=ka({level:"project",projectId:j.id}),Lt=`已创建项目「${j.name}」。`,ge={selector:"[data-space-create-menu]"}):Q&&(Ze=gt=tt="",G=ka({level:"all-projects"}),B="project_config",ie="overview",Lt="",ge={selector:N.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),k?.kind==="project"&&k.fromCatalog){Ze=gt=tt="",G=ka({level:"all-projects"});const Ke=Ci(sa()),vt=Ke[Math.min(k.index,Ke.length-1)],st=_.get("all");st&&(st.selectedId=vt?.project.id),ge={selector:vt?ys(vt.project.id):"[data-open-new-proj]"}}else if(k?.kind==="project")Ze=N.projects[Math.min(k.index,N.projects.length-1)]?.id??"",ge={selector:Ze?".pacom-path-trigger":"[data-open-new-proj]"};else if(k?.kind==="building"){const Ke=N.buildings.filter(st=>st.projectId===Ze),vt=Ke[Math.min(k.index,Ke.length-1)];ge={selector:vt?`[data-drill-building="${CSS.escape(vt.id)}"]`:"[data-space-create-menu]"}}if(N.projects.length===0)Ze="",gt="",tt="",ie="overview";else{Ze&&!N.projects.some(st=>st.id===Ze)&&(Ze="",ie="overview");const Ke=N.buildings.filter(st=>st.projectId===Ze);Ke.some(st=>st.id===gt)||(gt=Ke[0]?.id??"",ie!=="overview"&&(ie="overview"),tt=""),(gt?Sa(gt):[]).some(st=>st.id===tt)||(tt="",ie==="floor"&&(ie=gt?"building":"overview"))}if(ds(),await Promise.all([An(),Xa()]),await Ft(),k&&(qn=void 0),fe&&(x=void 0,W=void 0),j||Q){F=void 0;try{ta.tab.removeItem(Le)}catch{}}te()}async function mi(){if(!(x==="reading"||Ct)){x="reading",te();try{f?await xi(f.projectId):await Yt(void 0,void 0,!0)}catch{if(Ct)return;x="retry",te(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}}async function us(k,j=!1){if(!P){P=!0,F={id:k.id,name:k.name},le="正在读取当前机构的授权项目…";try{ta.tab.setItem(Le,JSON.stringify(F))}catch{}te();try{await Yt(void 0,j?void 0:k,!1,j)}catch{if(!e.isConnected)return;le=j?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{P=!1,e.isConnected&&F&&(Lt="",ge={selector:"[data-reload-created]"},te())}}}async function fi(k){try{await Yt(k)}catch{if(!e.isConnected)return;qn=k,ge={selector:"[data-reload-after-deletion]"},te()}}const gi=k=>{if(!document.body.contains(e)){document.removeEventListener("keydown",gi),document.removeEventListener("click",ms),gs?.(),u.destroy();return}if(!(k.isComposing||k.keyCode===229)&&!((O?.open||e.querySelector(".sp-dialog:modal"))&&k.key==="Escape")){if(k.key==="Escape"){const j=e.querySelector(".dep-action-popover:popover-open");if(j){k.preventDefault(),j.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(j.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&k.preventDefault(),jt.saving)return;Ya?(Ya=null,te()):vl()?(cs(),te()):wa||va?(wa=!1,va=null,te()):oe?(oe=!1,te(),e.querySelector(".pacom-path-trigger")?.focus()):$t?($t=!1,te()):ut&&jl();return}Up(k,e)}},ms=k=>{if(!document.body.contains(e)){document.removeEventListener("click",ms);return}const j=k.target;wa&&!j?.closest(".dep-more-wrap")&&(wa=!1,te()),va&&!j?.closest(".dep-conn-ops")&&(va=null,te()),oe&&!j?.closest('[data-role="global-space-wrap"]')&&(oe=!1,te())};function fs(){const k=e.querySelector('[data-role="dep-viewport"]');k&&(k.style.transform=`translate(${ga}px, ${Za}px) scale(${_t})`);const j=e.querySelector('[data-role="dep-zoom-label"]');j&&(j.textContent=`${Math.round(_t*100)}%`)}let Mn,vi=!1;function _n(k){return k.kind==="connection_probe"?B==="connections"&&ro(H,G,i.scope).some(j=>j.id===k.objectId&&j.projectId===k.projectId):k.kind==="floor_test"&&B==="acceptance"?Bn(sa()).some(j=>j.id===k.floorId):Ze===k.projectId&&tt===k.floorId}async function Jn(k,j,fe,Q,Te=!1){if(vi||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const Ue=k==="connection_probe"?ro(H,G,i.scope).find(Ke=>Ke.id===j):void 0;if(k==="connection_probe"&&!Ue)return;const it=Ue?.projectId??N.buildings.find(Ke=>Ke.id===N.floors.find(vt=>vt.id===Q)?.buildingId)?.projectId;if(!it||!i.scope.allowedProjectIds.includes(it)||Q&&!i.scope.allowedFloorIds.includes(Q))return;const Qe=Te?Mn?.request:{requestId:crypto.randomUUID(),kind:k,objectId:j,projectId:it,floorId:Q,deviceIds:fe};if(!(!Qe||!_n(Qe))){vi=!0,Te||(Mn=void 0),oa="",Lt="",te();try{if(k==="floor_test"&&(!Q||!ma(N,i.scope,Q)))throw new Error("全层自检需要完整楼层权限。");if(k==="floor_test"&&Q&&!Te&&(Qe.configSignature=await t.getFloorCurrentSignature?.(Q),!Qe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Ct||!_n(Qe))return;const Ke=Te&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Qe.requestId,Qe):await t.runDeploymentDiagnostic(Qe),vt=Dr(Qe,Ke,t.mode);if(_n(Qe)){Mn={request:Qe,receipt:Ke};const xt=`${t.mode==="demo"?"演示回执":"设备回执"}：${vt.confirmed} 已确认、${vt.waiting} 待回读、${vt.failed} 失败。`;vt.failed?At(xt):Jt(xt)}if(k==="floor_test"&&Q&&vt.total&&vt.confirmed===vt.total&&t.recordFloorFttPass){if(Ct||!_n(Qe))return;const st=Qe.configSignature,xt=await t.getFloorCurrentSignature?.(Q);if(!xt||!st)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Ct||!_n(Qe))return;if(st!==xt)throw new Error("楼层配置已变化，请重新发起全层自检");const rt=await t.recordFloorFttPass(Q,vt.total,{requestId:Qe.requestId,configSignature:st});(Bn(sa()).some(Ee=>Ee.id===Q)||tt===Q)&&(ft[Q]=rt)}}catch(Ke){_n(Qe)&&At(`未取得有效设备回执。${ia(Ke)}`)}finally{vi=!1,te()}}}function hl(k){Jn("device_test",k.id,[k.id],k.floorId)}async function yl(k){const j=ne.get(k)??[],fe=go(sa(),k);if(fe.deferred||fe.blockers.some(Q=>!Q.includes("FTT"))||!j.length||re[k]?.dirty||j.some(Q=>!Q.planPoint||!Q.physicalInstalled||!Q.hardwareBinding||Q.connectivity!=="online")){At("请先完成本层标记、绑定、现场复核、入网与配置同步。"),te();return}await Jn("floor_test",k,j.map(Q=>Q.id),k)}function Mc(){const k=Z.filter(Sn),j=[],fe=k.filter(st=>st.connectivity==="offline"),Q=k.filter(ol),Te=k.filter(st=>st.connectivity==="online"),Ue=k.filter(st=>!st.planPoint),it=k.filter(st=>q[st.id]?.proxy).length,Qe=k.filter(st=>q[st.id]?.relay).length,Ke=k.length?Qe/k.length:0;k.length===0?j.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(fe.length>0&&fe.forEach(st=>j.push({level:"fail",title:`无线节点不可达：${st.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:st.id})),Q.length>0&&j.push({level:"warn",title:`尚有 ${Q.length} 台无线节点待绑定入网`,detail:`${Q.map(st=>st.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Q[0]?.id}),fe.length===0&&Q.length===0&&Te.length>0&&j.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Te.length} 台已绑定无线节点均正常响应心跳。`})),k.length>0&&it<1?j.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):it>0&&j.push({level:"ok",title:`代理节点配置合理（${it} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ke>.25&&k.length>=4&&j.push({level:"warn",title:`中继比例偏高（${Math.round(Ke*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Ue.length>0&&j.push({level:"warn",title:`尚有 ${Ue.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),ii=j;const vt=j.filter(st=>st.level!=="ok").length;Jt(`已完成无线蓝牙 Mesh 网络体检（检测 ${k.length} 台节点，在线 ${Te.length} 台，待处理 ${vt} 项）。`),te()}function _c(){const k=sa(),j=Ke=>on(N,Ke,!0);if(B==="acceptance"){if(Bn(k).some(Xe=>ye[Xe.id])||i.scope.allowedZoneIds?.length){At("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),te();return}const Ke=Bn(k).filter(Xe=>!k.deferredFloorIds.has(Xe.id)),vt=Ke.filter(Xe=>se[Xe.id]&&se[Xe.id].state!=="loaded");if(vt.length>0){const Xe=vt.map(We=>se[We.id]?.message??`${j(We.id)}：设备读取失败`).join("；");At(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${Xe}）。`),te();return}const st=[`[楼层部署汇总 - ${ar(k)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ke.map(Xe=>{const We=go(k,Xe.id),It=Wr(k,Xe.id,We);return[j(Xe.id),We.deferred?"本期不纳入（暂缓）":"纳入本期",We.planAlert?"换图待核对":We.hasPlan?`已就绪(v${Xe.plan?.planVersion??1})`:"待传底图",`${We.placedCount}/${We.deviceCount}`,`${We.boundVerifiedCount}/${We.deviceCount}`,`${We.onlineCount}/${We.deviceCount}`,We.deferred?"本期不纳入":We.deviceCount===0?"未部署":We.syncDirty?"待同步":"已同步",We.deferred?"不适用":We.deviceCount===0?"未部署":We.fttRecord?"已通过":"未自检",It.label,It.currentVersionTag||"—",We.blockers.join(" / ")||"无"].map(Ca).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ke.flatMap(Xe=>(ne.get(Xe.id)??[]).map(We=>[j(Xe.id),We.name,We.category,pi(We.logicalZoneId),We.planPoint?`${Math.round(We.planPoint.x*100)}%/${Math.round(We.planPoint.y*100)}%`:"未标记",We.hardwareBinding?`${We.hardwareBinding.protocol} ${We.hardwareBinding.networkAddress}`:"未绑定",We.physicalInstalled?"已复核":"待复核",Aa(We.connectivity,!!We.hardwareBinding).label].map(Ca).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...ve.filter(Xe=>Ke.some(We=>We.id===Xe.floorId)).map(Xe=>{const We=yn(k,Xe),It=_e[Xe.id],Ut=It?.signedOffBy?`签收:${It.signedOffBy}`:It?.rejectedBy?`退回:${It.rejectedBy}`:"—";return[Xe.versionTag,j(Xe.floorId),`${Xe.verifiedCount}/${Xe.deviceCount}`,We.actionLabel,We.validityLabel,We.latestEffectiveVersion,Xe.frozenBy,Ut,Xe.frozenAt,Xe.note??""].map(Ca).join(",")})],xt=new Blob([`\uFEFF${st.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),rt=URL.createObjectURL(xt),Ee=document.createElement("a");Ee.href=rt,Ee.download=`pacom-deployment-checklist-${ar(k).replaceAll(" / ","-")}.csv`,Ee.click(),URL.revokeObjectURL(rt);return}const fe=B==="device_list"?Fr(k):Z,Q=(B==="device_list"&&G.level!=="floor"?Object.entries(se):tt&&se[tt]?[[tt,se[tt]]]:[]).filter(([,Ke])=>Ke.state!=="loaded");if(Q.length>0&&fe.length===0){At(`当前范围设备列表读取失败或无权查看，无法导出：${Q.map(([,Ke])=>Ke.message).filter(Boolean).join("；")}`),te();return}const Te=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...fe.map(Ke=>[on(N,Ke.floorId,!0),Ke.name,Ke.category,pi(Ke.logicalZoneId),Ke.planPoint?`${Math.round(Ke.planPoint.x*100)}%/${Math.round(Ke.planPoint.y*100)}%`:"未标记",Ke.hardwareBinding?`${Ke.hardwareBinding.protocol} ${Ke.hardwareBinding.networkAddress}`:"未绑定",Ke.physicalInstalled?"已复核":"待复核",Aa(Ke.connectivity,!!Ke.hardwareBinding).label].map(Ca).join(",")),...Q.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...Q.map(([Ke,vt])=>[j(Ke),vt.state==="forbidden"?"无权查看（403）":"读取失败",vt.message??""].map(Ca).join(","))]:[]],Ue=new Blob([`\uFEFF${Te.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),it=URL.createObjectURL(Ue),Qe=document.createElement("a");Qe.href=it,Qe.download="pacom-device-list.csv",Qe.click(),URL.revokeObjectURL(it),Q.length>0&&(At(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${Q.map(([Ke])=>j(Ke)).join("、")}`),te())}async function Fc(k){const j=N.buildings.find(Q=>Q.id===k);if(!j||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!Ve(j.id)||j.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const fe=rl(j,Sa(j.id),N.projectSpaces);for(const Q of fe)await t.upsertFloor({buildingId:j.id,kind:Q.kind,level:Q.level,name:Q.name,expectedBuildingPlan:{aboveFloors:j.aboveFloors,belowFloors:j.belowFloors,hasRoof:j.hasRoof}});return fe.length}function Dc(k,j){const fe=yn(sa(),k,j),Q=[`[PACOM Station 单批交付快照 - ${k.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[k.versionTag,fe.actionLabel,fe.validityLabel,fe.latestEffectiveVersion,j.floorName,j.planVersion>0?`v${j.planVersion}`:"无底图",`v${j.edgeSyncVersion}`,`${k.verifiedCount}/${k.deviceCount}`,k.frozenBy,k.frozenAt,j.signedOffBy??"—",j.signedOffAt??"—",j.rejectedBy??"—",j.rejectReason??"—",j.signOffNote??k.note??""].map(Ca).join(","),"","[逐设备核验快照]",...j.snapshotSource==="legacy_missing"?[Ca("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...j.devices.map(Qe=>[Qe.name,Qe.category,Qe.zoneLabel,Qe.placed&&Qe.planX!==void 0&&Qe.planY!==void 0?`${Math.round(Qe.planX*100)}%/${Math.round(Qe.planY*100)}%`:Qe.placed?"已标记":"未标记",Qe.gatewayName??"—",Qe.bound?`${(Qe.protocol??"").toUpperCase()} ${Qe.address??""}`:"未绑定",Qe.portOrChannel??"—",Qe.paramsSummary??"默认参数",Qe.physicalInstalled?"已复核":"待复核",Aa(Qe.connectivity,Qe.bound).label].map(Ca).join(","))]],Te=new Blob([`\uFEFF${Q.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ue=URL.createObjectURL(Te),it=document.createElement("a");it.href=Ue,it.download=`pacom-snapshot-${k.versionTag}.csv`,it.click(),URL.revokeObjectURL(Ue)}function $l(){return G.level==="all-projects"?K.size:Number(K.has(G.projectId))}function Pc(){const k=ro(H,G,i.scope).filter(Us).length,j=$l(),Q=(k?`当前范围有 ${k} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(j?`${j} 个项目的通道未能读取。`:""),Te=(Ue,it,Qe,Ke)=>`
      <button type="button" class="pacom-unified-item" aria-current="${B===Ue}" data-dep-nav="${Ue}" ${Ke&&Qe?`data-info-hint="${o(Ke)}"`:""}>
        ${it?je(it,16):""}
        <span>${ao[Ue].title}</span>
        ${Qe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Qe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${qn||F?'inert aria-disabled="true"':""}>
        ${Te("project_config","layers")}
        ${$e?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${B.startsWith("device_")&&!pe}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${pe}" aria-controls="dep-device-children" aria-label="${pe?"收起":"展开"}设备部署子菜单">${je("network",16)}${je("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${pe?"":"hidden"}>
            ${Te("device_marking")}
            ${Te("device_list")}
            ${Te("device_groups")}
            ${Te("device_network",void 0,tt&&G.level==="floor"&&D.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Te("connections","plug",k?"crit":j?"warn":void 0,Q)}
        ${Te("acceptance","clipboard-check")}`}
      </nav>
    `}function wl(k,j){const fe=k?"楼宇":"项目",Q=k?N.buildings.find(Qe=>Qe.id===gt)?.name:N.projects.find(Qe=>Qe.id===Ze)?.name;if(!Q)return"";const Te=k&&ie==="building"?rp(sa(),gt):"";if(!j&&!Te)return'<button type="button" class="catalog-view-record" data-current-read data-current-direct>查看'+fe+"资料</button>";const Ue="current-object-actions",it=o(Q)+"的操作";return'<span class="pd-actions catalog-current-actions"><button type="button" class="pd-more" data-object-menu data-current-actions aria-haspopup="menu" aria-expanded="false" aria-controls="'+Ue+'" aria-label="'+it+'" title="'+fe+'操作"><span class="pd-more-face">'+je("more-horizontal",16)+'</span></button><span role="menu" popover="manual" tabindex="-1" class="pd-menu" id="'+Ue+'" aria-label="'+it+'"><button type="button" role="menuitem" tabindex="-1" data-current-read>'+je("eye",16)+"查看"+fe+"资料</button>"+(j?'<button type="button" role="menuitem" tabindex="-1" data-current-edit>'+je("pencil-line",16)+"编辑"+fe+"</button>":"")+(Te?'<hr role="separator">'+Te:"")+"</span></span>"}function bi(k){if(N.projects.length===0)return"";if(B==="project_config"){if(ie!=="overview")return'<div class="catalog-actions">'+wl(!0,k&&c.updateBuilding&&i.scope.allowedBuildingIds.includes(gt))+"</div>";if(G.level!=="all-projects"){const fe=ws(Ze),Q=(k&&c.createBuilding?'<button type="button" role="menuitem" data-open-new-bld>'+je("building-2",16)+"楼宇</button>":"")+(fe?'<button type="button" role="menuitem" data-new-space>'+je("layers",16)+"空间</button>":"");return'<div class="catalog-actions">'+wl(!1,c.updateProject&&(k||!!i.scope.projectProfileWriteIds?.includes(Ze)))+(Q?'<button type="button" class="pacom-btn" data-space-create-menu aria-haspopup="menu" aria-expanded="false" aria-controls="sp-create-menu">创建'+je("chevron-down",14)+'</button><div class="pd-menu" tabindex="-1" role="menu" aria-label="创建" id="sp-create-menu" popover="manual">'+Q+"</div>":"")+"</div>"}const j=gn(k,c.spatial,"待后端空间建档接口对接");return k?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${j}>${je("plus",16)}<span>创建项目</span></button>`:""}if(B.startsWith("device_")&&G.level!=="floor"){const j=B==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(B==="device_network")return"";const fe=B==="device_groups",Q=Bn(sa()).length?gn(k,fe?c.deviceGroups:c.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return j+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(fe?"group":"device")+'" '+Q+">"+(fe?"+ 新建分组":"+ 新增设备")+"</button>"}if(B==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${gn(k,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(B==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!k||Z.length===0?`disabled title="${k?se[tt]?.state!=="loaded"?o(se[tt]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${gn(k,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(B==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${gn(k,c.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(B==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${mt.has(tt)?"disabled":gn(k&&ma(N,i.scope,tt),c.edgeSync,"待后端边缘同步接口对接")}>${D.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(B==="connections"){const j=gn(k,c.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${wa}" aria-label="更多操作" title="更多操作">${je("more-horizontal",16)}</button>
          ${wa?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${j}>
                     ${je("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${gn(k,c.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function hi(k){return{floor:k,zones:N.zones.filter(j=>j.floorId===k.id),devices:Z.filter(j=>j.floorId===k.id),canWrite:j=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(k.id)&&(!i.scope.allowedZoneIds?.length||!!(j&&i.scope.allowedZoneIds.includes(j)))}}function Sl(k){yt(),ea={title:`删除功能区「${k.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:k.id,revision:k.revision??0}},te()}function xl(k){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(k)}function sa(){return{session:i,hasFullSpatialInventory:Ve(ie==="building"||ie==="floor"?gt:void 0,G.level==="all-projects"?void 0:Ze),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:!$e&&i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:c,tree:N,activeNav:B,projectDrill:ie,activeProjectId:Ze,activeBuildingId:gt,activeFloorId:tt,floorDevices:B==="device_list"&&G.level!=="floor"?[...ne.values()].flat():Z,buildingDevicesByFloor:ne,floorDeviceLoadState:se,floorGateReadErrors:ye,lightMarkers:z,meshRoles:q,edgeSync:D,edgeSyncByFloor:re,deviceParams:Fe,groups:I,floorDocs:T,connections:H,unreadConnectionProjects:$l(),buildingDeliveries:ve,deliverySnapshotMetaMap:_e,floorCurrentSignatures:Re,planChangeAlerts:Ge,floorFttRecords:ft,deferredFloorIds:ht,floorListFilter:Va,floorListSearch:Ia,batchAreaOpen:we,batchAreaIncludeBelow:ue,batchAreaIncludeRoof:w,floorDetailTab:A,editingZoneId:Y,canvasBrush:he,canvasSearch:ke,canvasNotice:Ne,deviceFilter:ot,hudPoolOpen:dt,drawerOpen:ut,drawerTab:lt,selectedId:me,bindingDraft:nt,bindingDraftVersion:me?at.get(me)?.version:void 0,editingDeviceMeta:St,placingMode:$t,zoom:_t,panX:ga,panY:Za,listSearch:So,inventoryView:wo,groupSearch:ul,selectedGroupId:oi,listStatusFilter:Qo,listCategoryFilter:si,topoMode:ml,meshFindings:ii,connViewMode:es,connSearch:dn,connStatusFilter:kn,expandedConnId:ja,selectedTopoConnId:ja,viewScope:G,connMenuOpenId:va,copiedEndpointId:li,connMoreOpen:wa,acceptanceFilter:fl,progressView:xo,batchFttResult:ba,modalError:Bt,returnTrail:Gt,showNewProjectModal:In,registration:jn,organizationName:n,showEditProjectModal:Zn,editingProject:jt.project,showNewBuildingModal:ts,bldFormDraft:Ga,editingBuildingId:Ba,showNewFloorModal:as,floorFormDraft:ri,showBatchModal:En,batchDropActive:ko,pendingBatchUploads:Ea,batchBusy:Ln,batchCompleted:Io,copyZoneSourceFloorId:Eo,copyTargetFloorIds:Ka,showNewDevModal:ns,groupModal:Kt,connModal:Lo,connFormDraft:Kn,showFreezeModal:Cn,freezeNoteDraft:di,writingSnapshot:ss.has(Co),freezeTargetFloorId:Co,snapshotDetailModal:Dt,snapshotRejectOpen:Xn,snapshotRejectReason:qo,planSwapReviewFloorId:is,confirmDialog:ea,lightboxPlan:Ya,sortedBuildingFloors:Sa,getZoneLabel:pi}}const kl=new Map;let gs;const Tc=Hp(e);function Bc(k){const j=jt;if(j.deletion&&(Qn(),k.querySelector("[data-retry-object-inventory]").onclick=()=>{vs()}),jn&&k.matches("[data-create-project],[data-save-project]")){Vn=new AbortController;const vt=()=>j===jt&&!Ct&&e.isConnected,st=()=>vt()&&!j.saving&&(i.scope.canEditDeployment||!!j.project&&!!i.scope.projectProfileWriteIds?.includes(j.project.id)),xt=j.project;if(k.matches("[data-save-project]")&&(!xt||k.dataset.saveProject!==xt.id))return;Bp(k,jn,!i.scope.canEditDeployment&&xt&&i.scope.projectProfileWriteIds?.includes(xt.id)?void 0:t.projectMap,xt?{kind:"edit",project:xt,save:async rt=>{if(!st()||!t.updateProject||!i.scope.allowedProjectIds.includes(xt.id))throw Error("当前账号无法修改此项目。");j.saving=!0;try{await t.updateProject(xt.id,rt)}finally{j.saving=!1,vt()&&Qn()}vt()&&(yt(),Lt=`已保存项目「${rt.name??xt.name}」信息。`,await mi())}}:{kind:"create",save:async rt=>{if(!st()||!t.createProject)throw Error("当前账号无法创建项目。");j.saving=!0;let Ee;try{Ee=await t.createProject(rt)}finally{j.saving=!1}vt()&&(yt(),await us(Ee))}},Vn.signal);return}const fe=k.matches("[data-create-bld]"),Q=j.building,Te=()=>i.scope.canEditDeployment&&(fe?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(k.dataset.createBld??""):!!t.updateBuilding&&!!Q&&i.scope.allowedBuildingIds.includes(Q.id));Vn=new AbortController,lc(k,Vn.signal),fe&&Vp(k);const Ue=k.querySelector("[data-copy-building-address]");Ue&&(Ue.onclick=()=>{!Te()||j.saving||(k.querySelector("[name=bAddress]").value=Ue.dataset.copyBuildingAddress??"",it())});const it=()=>{const vt=k.querySelector('button[type="submit"]'),st=iu(k,Ga?.imageUrl);Ga=st;const xt=!fe&&Q?pr(st,Q):null,rt=fe?!!st.name.trim()&&Ys(st).ok:!!xt&&Object.keys(xt).length>0,Ee=k.querySelector("[data-plan-impact]"),Xe=xt&&Q?Yc(Q,xt,N.floors,Ve(Q.id)):"";Ee&&(Ee.textContent=Xe,Ee.hidden=!Xe),vt.disabled=!Te()||j.saving||j.readingImage||!rt||!!Xe||k.matches(":invalid")};k.addEventListener("input",it),k.addEventListener("change",it),it(),j.saving&&Qe();function Qe(){k.setAttribute("aria-busy","true"),k.querySelectorAll("input,button,select,textarea").forEach(vt=>{vt.disabled=!0})}const Ke=k.querySelector("[data-object-image]");k.querySelector("[data-remove-photo]").onclick=()=>{!Te()||j.saving||(j.imageSequence++,j.readingImage=!1,Ga&&(Ga.imageUrl=""),te(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},ic(k,()=>!Te()||j.saving,async vt=>{if(!vt||!Te()||j.saving)return;const st=++j.imageSequence;j.readingImage=!0,Ke.value="",Ke.focus({preventScroll:!0}),Bt="",k.querySelector("[data-object-error]").textContent="",it();try{if(!["image/jpeg","image/png","image/webp"].includes(vt.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const xt=await Fs(vt,1200,.84);if(j!==jt||st!==j.imageSequence||!e.isConnected)return;Ga&&(Ga.imageUrl=xt)}catch(xt){if(j!==jt||st!==j.imageSequence)return;Bt=ia(xt)}finally{j===jt&&st===j.imageSequence&&e.isConnected&&(j.readingImage=!1,te())}}),k.addEventListener("submit",async vt=>{if(vt.preventDefault(),j!==jt||j.saving||j.readingImage||!Te()||(it(),k.querySelector('button[type="submit"]').disabled||!k.reportValidity()))return;const st=Ga;j.saving=!0,Qe();let xt,rt;try{if(st&&fe){const Ee=Ys(st);if(!Ee.ok||!st.floorMode)throw new Error("请检查楼层范围。");const Xe={projectId:k.dataset.createBld,name:st.name.trim(),managedFloorMode:st.floorMode,aboveFloors:Ee.aboveFloors,belowFloors:Ee.belowFloors,hasRoof:Ee.hasRoof,areaSqm:st.area?Number(st.area):null,imageUrl:st.imageUrl,usage:st.usage.trim()||void 0,address:st.address.trim()||void 0,description:st.description.trim()||void 0,floors:Ee.floors},We=JSON.stringify(Xe);j.createRequest?.key!==We&&(j.createRequest={key:We,id:crypto.randomUUID()});const It=await t.createBuildingWithFloors({...Xe,requestId:j.createRequest.id});if(j!==jt||!e.isConnected)return;W={record:It.building,floors:It.floors.map(Qt=>Qt.id),changed:[]},Ao(),ae=void 0,gt=It.building.id;const Ut=It.floors.length===1?It.floors[0]:void 0;tt=Ut?.id??"",ie=Ut?"floor":"building",A="zones",Va="all",Ia="",xt={selector:"[data-project-location-current]"},rt=Ut?`已创建「${It.building.name}」，请上传 ${Ut.name} 底图。`:It.floors.length?`已创建「${It.building.name}」及 ${It.floors.length} 个楼层。`:`已创建「${It.building.name}」。`}else{const Ee=pr(st,Q),Xe=await t.updateBuilding(Q.id,Ee);if(j!==jt||!e.isConnected)return;if(Xe.projectId!==Q.projectId)throw Error("楼宇保存回执与当前项目不符。");W={record:Xe,floors:[],changed:Object.keys(Ee)},rt=`已保存楼宇「${st.name.trim()}」参数。`}}catch(Ee){j===jt&&e.isConnected&&(j.saving=!1,Bt=ia(Ee),te());return}j!==jt||!e.isConnected||(j.saving=!1,yt(),Lt=rt,xt&&(ge=xt),await mi())})}function te(){if(Os(e,te)||oe&&Be.deferWhileComposing(te)||Ct||jt.saving&&jn&&e.querySelector("form.reg-form"))return;J?.(),J=void 0,Me?.(),Me=void 0,Ye?.(),Ye=void 0,os?.(),Vn?.abort();const k=Tc();gs?.(),B!==Oe&&B.startsWith("device_")&&(pe=!0),Oe=B,B!=="project_config"&&(S=$=""),x||rs(),u.close();const j=sa(),{canEdit:fe}=j,Q=i.scope.activeOverrides.find(Rt=>Rt.module==="deployment"&&Rt.status==="active"),Te=Q?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Q.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(Q.approvedBy)} ｜ 到期自动收回：${o(Q.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(Q.reason)}</span>
          </div>
        </div>`:"",Ue=ao[B],it=!!N.projects.length&&G.level!=="floor"&&["device_marking","device_groups","device_network"].includes(B),Qe=B==="device_marking"&&!it,Ke=N.projects.length?El():"";!x&&B==="project_config"&&ie!=="overview"&&!N.buildings.some(Rt=>Rt.id===gt&&Rt.projectId===Ze)&&(ie="overview");const vt=B==="project_config"&&ie!=="overview"?Rl(Sa(gt),E.get(V()),ae):void 0,st=B==="project_config"&&!!Ke,xt=st?`<div class="catalog-toolbar">${Ke}${ie==="overview"?Kd(_.get(na(G))?.mode??"cards"):vt?.floor?zd(ie==="floor"?"plan":vt.mode):""}${bi(fe)}</div>`:Ke,rt=qe?.nav===B&&qe.key===na(G),Ee=Mn?.request,Xe=Ee&&_n(Ee)?Mn:void 0,We=Xe?.request.kind==="connection_probe"?[Xe.request.objectId]:Xe?.request.deviceIds??[],It=Xe?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${Xe.receipt.results.length} / ${We.length}）</summary>
      ${We.map(Rt=>{const pa=Xe.receipt.results.find(Ra=>Ra.targetId===Rt),Ja=Z.find(Ra=>Ra.id===Rt)?.name??H.find(Ra=>Ra.id===Rt)?.name??Rt;return`<p>${o(Ja)} · ${pa?{queued:"已排队",confirmed:"已确认",failed:"失败"}[pa.status]:"待回读"} ${pa?`<time>${o(pa.recordedAt)}</time> ${o(pa.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",Ut=(oa?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(oa)}</span>
           ${pn?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${pn.nav}">${o(pn.label)}</button>`:""}
         </div>`:"")+It,Qt=Gn?{dialogs:Rp(j,Gn),evidenceDock:""}:Zp(j);if(Ha(e,"deployment",{scrollContext:[B,G,ie,Ze,gt,tt,wo,es,xo],menu:Pc(),status:!fe&&!i.scope.projectProfileWriteIds?.includes(Ze)?'<span class="pacom-badge pacom-badge--warning">只读</span>':Q?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Qt.evidenceDock,dialogs:Qt.dialogs,body:`
          ${B==="project_config"&&x?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">${x==="reading"?"已保存，正在读取最新资料…":"已保存，未能读取最新资料。"}</p>
                ${x==="retry"?'<button type="button" class="pacom-btn" data-reload-saved-profile>重新读取</button>':""}</div></section>`:F?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(F.name)}」，${o(le)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${P?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${P?"disabled":""}>返回可访问项目</button></div></section>`:qn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${qn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:rt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${B==="project_config"?" dep-project-title":""}">${Ue.title}</h2>
                  ${Ke}<p role="status">正在读取所选范围…</p></div></section>`:Qe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Ue.title}</h2>
                        ${Gt?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${o(Gt.label)}</span></button>`:""}
                      </div>
                      ${B==="project_config"&&!N.projects.length?"":`<p class="pacom-unified-subtitle">${Ue.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${bi(fe)}
                    </div>
                  </div>
                  ${Ke}
                  ${Te}
                  ${Ut}
                  ${au(j)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${B==="project_config"?" dep-project-title":""}" ${B==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Ue.title}</h2>
                              ${Gt?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${o(Gt.label)}</span></button>`:""}
                            </div>
                            ${B==="project_config"&&!N.projects.length?"":`<p class="pacom-unified-subtitle">${Ue.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${st?"":bi(fe)}
                          </div>
                        </div>
                  ${xt}
                  ${Te}
                  ${Lt?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Lt)}</span></div>`:""}
                  ${Ut}
                  ${it?zp(j,Se):B==="project_config"?sp(j,(Rt,pa)=>y.render(Rt,xl(Rt.id),pa),Rt=>p.render(hi(Rt)),_.get(na(G))?.mode,vt):B==="device_list"?nu(j):B==="device_groups"?ou(j):B==="device_network"?su(j):B==="connections"?Op(j):Np(j)}
                </div>
              </div>`}
      `}),ie==="building"&&e.querySelector(".catalog-toolbar .pacom-path-trigger")?.setAttribute("data-project-location-current",""),zc(),k(),ge&&!x&&!rt&&!S){const{selector:Rt,scrollTop:pa}=ge;ge=void 0;const Ja=e.querySelector("#deployment-content");Ja&&pa!==void 0&&(Ja.scrollTop=pa),([...e.querySelectorAll(Rt)].find(Qa=>Qa.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:pa!==void 0})}S&&!x&&!vl()&&Cl()}function yi(k,j){const fe=k==="project"?!!t.deleteProject:!!t.deleteBuilding;jt.deletion=Ul(k,j,xe,i.scope,fe,ne,se)}function Qn(){const k=e.querySelector(".dep-object-danger"),j=jt.deleteIssue??jt.deletion?.status();if(!k||!j)return;const fe=k.querySelector("[data-delete-reason]"),Q=k.querySelector("[data-retry-object-inventory]"),Te=k.querySelector("[data-delete-proj], [data-delete-building]");Q===document.activeElement&&j.state!=="retry"&&fe.focus({preventScroll:!0}),Q.hidden=j.state!=="retry",Q.disabled=jt.saving,Te.disabled=jt.saving||j.state!=="ready",fe.textContent=j.reason||jt.deletion.impact}async function vs(){const k=jt;if(!k.deletion||k.saving||k.deleteIssue&&k.deleteIssue.state!=="retry")return;const j=()=>jt===k&&e.isConnected;if(k.deleteIssue){const{kind:Q,id:Te}=k.deletion;k.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Qn();try{const[Ue,it]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!j())return;if(!Ue)throw new Error("无权继续删除，请重新登录。");k.deletion=Ul(Q,Te,it,Ue.scope,!0,new Map,{}),k.deleteIssue=void 0}catch(Ue){j()&&Il(k,Ue);return}}const fe=k.deletion.readMissing(Q=>t.getFloorDevices(Q),j);Qn(),await fe,j()&&Qn()}function Il(k,j){const{status:fe,detail:Q}=qa(j);k.deleteIssue={state:fe==="forbidden"?"blocked":"retry",reason:Q||"删除未获确认，请重新核查。"},Qn()}function bs(k,j){const fe=jt.deletion;if(!i.scope.canEditDeployment||!fe||fe.id!==j||fe.kind!==k)return"无法核实该对象的删除权限。";const Q=jt.deleteIssue??fe.status();return Q.state==="ready"?"":Q.reason}async function Rc(k){if(jt.saving)return;const j=jt,fe=k.kind==="delete_project"||k.kind==="delete_building";if(fe){j.saving=!0;const Q=e.querySelector("[data-confirm-dialog-ok]");Q&&(Q.disabled=!0)}try{if(k.kind==="delete_project"){const Q=N.projects.find(Qe=>Qe.id===k.projectId);if(!Q||!t.deleteProject)throw new Error("当前对象不可删除。");const Te=bs("project",Q.id);if(Te)throw new Error(Te);const Ue=!!j.catalogOrigin,it=Ue?Ci(sa()).findIndex(Qe=>Qe.project.id===Q.id):N.projects.indexOf(Q);if(await t.deleteProject(Q.id),j!==jt||!e.isConnected)return;j.saving=!1,S=$=b="",yt(),ie="overview",Lt=`已删除项目「${Q?.name??k.projectId}」。`,await fi({kind:"project",index:it,fromCatalog:Ue})}else if(k.kind==="delete_building"){const Q=N.buildings.find(it=>it.id===k.buildingId);if(!Q||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Te=bs("building",Q.id);if(Te)throw new Error(Te);const Ue=N.buildings.filter(it=>it.projectId===Q.projectId).indexOf(Q);if(await t.deleteBuilding(Q.id),j!==jt||!e.isConnected)return;j.saving=!1,S=$=b="",yt(),ie="overview",Lt=`已删除楼宇「${Q?.name??k.buildingId}」。`,await fi({kind:"building",index:Ue})}else if(k.kind==="delete_floor"){const Q=N.floors.find(Ke=>Ke.id===k.floorId),Te=t.deleteFloor?.bind(t),Ue=Ds(k.floorId,N,i.scope,!!Te,ne.get(k.floorId),se[k.floorId]);if(Ue||!Te)throw new Error(Ue||"无法删除楼层。");const it=await t.getFloorDevices(k.floorId),Qe=Ds(k.floorId,N,i.scope,!0,it,{state:"loaded"});if(Qe)throw new Error(Qe);if(Ct||tt!==k.floorId)return;await Te(k.floorId),yt(),ie="building",Lt=`已删除楼层「${Q?.name??k.floorId}」。`,await Yt()}else if(k.kind==="clear_floor_plan"){if(!i.scope.canEditDeployment||!t.upsertFloor||!ma(N,i.scope,k.floorId))throw new Error("当前没有整层图纸的修改权限。");const Q=N.floors.find(Te=>Te.id===k.floorId);Q&&await t.upsertFloor?.({id:Q.id,buildingId:Q.buildingId,kind:Q.kind,level:Q.level,name:Q.name,areaSqm:Q.areaSqm,expectedPlanVersion:Q.plan?.planVersion??0,planImageUrl:null}),yt(),Lt=`已清空「${Q?.name??""}」平面底图。`,await Yt()}else if(k.kind==="delete_zone"){const Q=N.zones.find(Te=>Te.id===k.zoneId);await t.deleteZone?.(k.zoneId,k.revision),Q&&p.removed(Q.floorId,Q.id),Y===k.zoneId&&(Y=null),ge={selector:"[data-zone-choice]"},yt(),Lt=`已删除功能区「${Q?.name??""}」。`,await Yt()}else if(k.kind==="delete_doc"){const Q=T.find(Te=>Te.id===k.docId);await t.deleteFloorDoc?.(k.docId),yt(),Lt=`已移除工程资料「${Q?.name??""}」。`,await Ft(),te()}else if(k.kind==="delete_device"){const Q=Z.find(Te=>Te.id===k.deviceId);await t.deleteDeploymentDevice?.(k.deviceId),me===k.deviceId&&(me=null,ut=!1,St=!1,nt=null),yt(),Lt=`已删除设备「${Q?.name??""}」（关联分组与灯点已同步清理）。`,await Xa(),await Ft(),te()}else if(k.kind==="delete_group"){const Q=I.find(Te=>Te.id===k.groupId);await t.deleteDeviceGroup?.(k.groupId),yt(),Lt=`已删除设备分组「${Q?.name??""}」。`,await Ft(),te()}else if(k.kind==="delete_connection"){const Q=H.find(Te=>Te.id===k.connectionId);await t.deleteConnection?.(k.connectionId),yt(),Lt=`已删除接入通道「${Q?.name??""}」。`,await An(),te()}else k.kind==="restart_edge"&&(await t.restartEdgeService?.(k.projectId),yt(),Lt="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",te())}catch(Q){if(fe&&j===jt&&e.isConnected){j.saving=!1,ea=null,Il(j,Q),te(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(fe)return;yt(),At(Q),te()}}let $i="binding";function jl(){if(ut=!1,$t=!1,St=!1,te(),!me)return;const k=CSS.escape(me);(B==="device_list"?e.querySelector($i==="binding"?`[data-view-binding="${k}"]`:`[data-object-actions="dep-device-${k}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${k}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function El(){return Be.render({tree:N,session:i,scope:G,maxGranularity:ao[B].granularity,isOpen:oe,placement:"content",includeProjectSpaces:B==="project_config"})}function Ll(k){Be.bind(k,{onToggle:()=>{const j=e.querySelector('[data-role="global-space-wrap"]');if(!j)return;oe=!oe;const fe=document.createRange().createContextualFragment(El()),Q=fe.firstElementChild;j.replaceWith(fe),Ll(Q),Q.querySelector(oe?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{oe=!1},onPick:hs,onProjectSpace:async(j,fe)=>{const Q=N.projectSpaces?.find(Te=>Te.id===j);Q&&((Ze!==Q.projectId||G.level==="all-projects"||ie!=="overview"&&!Q.relatedBuildingIds.includes(gt))&&await hs(ka({level:"project",projectId:Q.projectId})),!Ct&&B==="project_config"&&Ze===Q.projectId&&Fn(j,fe??"",".pacom-path-trigger",!!fe||Q.kind==="outdoor"))}})}async function hs(k){Dt&&yt(),S=$="";const j=un(N,k,Ze);if(B==="project_config"&&na(G)===na(j))return;ae=void 0,ce=!1,Lt="",oa="",B==="project_config"&&(Ao(),(j.level!=="floor"||j.floorId!==tt)&&(Y=null),(j.level!=="building"&&j.level!=="floor"||j.buildingId!==gt)&&(Va="all",Ia="")),(B==="connections"||B==="acceptance"||j.level==="project"||j.level==="all-projects")&&(Vt=j),B==="connections"&&(kn="all",dn="",ja=null,va=null),B==="project_config"&&j.level==="all-projects"&&Ze&&(ge={selector:ys(Ze),scrollTop:Ae.get("all")}),G=j,Ze=j.level==="all-projects"?"":j.projectId,j.level==="floor"?(Ma(j.floorId),B==="project_config"&&E.set(V(),j.floorId)):(gt=j.level==="building"?j.buildingId:"",tt="",me=null,ut=!1,$t=!1),B==="project_config"&&(ie=j.level==="floor"||j.level==="building"?j.level:"overview",A="zones"),Gt=null;const fe=qe={nav:B,key:na(j)};te();try{await Promise.all([Xa(),An(),Ft()])}catch(Te){!Ct&&qe===fe&&B===fe.nav&&na(G)===fe.key&&At(Te)}if(qe!==fe||(qe=void 0,Ct||B!==fe.nav||na(G)!==fe.key))return;const Q=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);te(),Q&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function ys(k){const j=CSS.escape(k);return`#catalog-panel [data-drill-building="${j}"], #catalog-panel [data-open-project="${j}"]:not([role]), #catalog-panel [data-pin="${j}"]`}function $s(k,j){const fe=N.projects.find(Q=>Q.id===k);!fe||!t.updateProject||!c.updateProject||!i.scope.allowedProjectIds.includes(k)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(k)||(yt(),jt.project=fe,jt.catalogOrigin=j,jn=Mi(fe),Zn=!0,i.scope.canEditDeployment&&yi("project",k),te(),jt.deletion&&vs())}function wi(k,j){const fe=N.buildings.find(Q=>Q.id===k&&Q.projectId===Ze);!fe||!i.scope.canEditDeployment||!i.scope.allowedBuildingIds.includes(k)||!c.updateBuilding||(yt(),Ba=k,jt.building=fe,jt.catalogOrigin=j,yi("building",k),te(),vs())}function Fn(k,j,fe,Q=!1){const Te=location.hash,Ue=!!S;if(!Ue){Ao();const it=e.querySelector("#deployment-content")?.scrollTop;history.replaceState({...history.state,catalogReturn:{path:Te,origin:fe,scrollTop:it}},"")}L=Q,S=k,$=j,g=fe,Cl(),rs(Ue),S&&!Ue&&location.hash!==Te&&history.replaceState({...history.state,catalogProfileParent:Te},"")}function Cl(){De?.(),De=void 0;const k=S.startsWith("building:")?N.buildings.find(rt=>rt.id===S.slice(9)):void 0,j=S.startsWith("project:")?S.slice(8):k?.projectId??Ze,fe=N.projects.find(rt=>rt.id===j);let Q,Te="";if(fe&&(G.level==="all-projects"||fe.id===Ze)&&B==="project_config")if(S==="project:"+fe.id)Te=tp(fe,!!t.projectMap,c.updateProject&&(i.scope.canEditDeployment||!!i.scope.projectProfileWriteIds?.includes(fe.id)),i.orgName);else if(S.startsWith("building:")){const rt=Nl(sa(),fe).find(Ee=>S==="building:"+Ee.building.id);rt&&(Te=ap(rt.building,fe,rt.floors,rt.partial,rt.editable))}else{const rt=N.projectSpaces?.find(Ee=>Ee.id===S&&Ee.projectId===fe.id&&(!gt||ie==="overview"||Ee.relatedBuildingIds.includes(gt)));rt&&(!$||rt.floors.some(Ee=>Ee.id===$))&&(Q=rt,Te=op(rt,fe,$,N.buildings.filter(Ee=>Ee.projectId===fe.id),Si(fe.id,rt.id,$),!Ve(void 0,fe.id))+vp(rt,$,Si(fe.id,rt.id,$)))}if(Ye?.(),Ye=void 0,O?.remove(),O=void 0,!Te){S=$="";return}const Ue=document.createElement("dialog");O=Ue,Ue.className="pd-profile",Q&&Ue.classList.add("sp-has-sheet"),Ue.innerHTML=Te;const it=Ue.querySelector("h2");it.id="catalog-profile-title",Ue.setAttribute("aria-labelledby",it.id);let Qe=!1;const Ke=(rt=!0)=>{if(Qe)return;const Ee=history.state?.catalogProfileParent;if(rt&&typeof Ee=="string"&&Ee!==location.hash){Qe=!0,history.back();return}Ye?.(),Ye=void 0,De?.(),De=void 0,S=$="",Ue.close(),Ue.remove(),O=void 0;const Xe=new URL(window.location.href),We=new URLSearchParams(Xe.hash.split("?")[1]);We.delete("space"),We.delete("spaceFloor"),We.delete("drawing"),Xe.hash="deployment?"+We,history.replaceState(history.state,"",Xe),ls=Xe.hash,([...e.querySelectorAll(g)].find(It=>It.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};if(L&&Q&&($||Q.kind==="outdoor")){const rt=Zo(Q,$||void 0),Ee=rt.draft??rt.current;if(Ee){e.append(Ue),nc(Ue,Ee,()=>Ke(),()=>Fn(S,$,g));return}L=!1}Ue.addEventListener("cancel",rt=>{rt.preventDefault(),Ke()}),Ue.querySelector(".pd-close").onclick=()=>Ke();const vt=Ue.querySelector("[data-open-edit-proj]");vt&&fe&&(vt.onclick=()=>{b=S,Ue.close(),$s(fe.id)});const st=Ue.querySelector("[data-profile-edit-building]");if(st&&(st.onclick=()=>{b=S,Ue.close(),wi(S.slice(9),g||"[data-current-actions]")}),Ue.addEventListener("click",rt=>{const Ee=rt.target.closest("[data-show-space]");if(Ee&&Fn(Ee.dataset.showSpace,Ee.dataset.spaceFloor??"",g,Ee.hasAttribute("data-open-drawing")),rt.target===Ue){const Xe=Ue.getBoundingClientRect();(rt.clientX<Xe.left||rt.clientX>Xe.right||rt.clientY<Xe.top||rt.clientY>Xe.bottom)&&Ke()}}),e.append(Ue),Ue.showModal(),Q||(b===S?(vt??st??Ue.querySelector(".pd-close"))?.focus({preventScroll:!0}):Ue.querySelector(".pd-close")?.focus({preventScroll:!0}),b=""),Q&&fe){const rt=Q;De=yp(Ue,rt,$,fe,t.projectMap,async Ee=>{if(!Si(fe.id,rt.id,$)||!t.changeProjectSpace)throw Error("当前空间不可编辑。");const Xe=await t.changeProjectSpace(fe.id,rt.id,rt.revision??0,Ee);if(!(Ct||Ze!==fe.id||!Ue.isConnected)){f={id:rt.id,revision:Xe,projectId:fe.id};try{await xi(fe.id)}catch{if(Ct||!Ue.isConnected)return;x="retry",te(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}},N.buildings.filter(Ee=>Ee.projectId===fe.id),Ee=>t.getFloorDevices(Ee))}const xt=Ue.querySelector("[data-recorded-map]");if(!Q){const rt=np(Ue),Ee=xt&&fe&&t.projectMap?mp(xt,fe,t.projectMap):void 0;Ye=()=>{Ee?.(),rt()}}}function ql(k){const j=k.target?.closest("[data-show-space]");if(!j||j.closest("dialog")||B!=="project_config")return;const fe=j.dataset.showSpace,Q=j.dataset.spaceFloor??"",Te='[data-show-space="'+CSS.escape(fe)+'"]';let Ue=Te+(Q?'[data-space-floor="'+CSS.escape(Q)+'"]':"");if(j.closest(".map-spaces"))Ue=".map-spaces "+Te;else if(j.closest(".sp-map-plane"))Ue=".map-drawing-trigger";else if(j.closest(".pd-card,.pd-table")){const it=["space-details-button","pd-title-link","pd-row-name","pd-image-link","space-thumb-button"].find(Qe=>j.classList.contains(Qe));it&&(Ue=Te+"."+it)}Fn(fe,Q,Ue,j.hasAttribute("data-open-drawing"))}e.addEventListener("click",ql);function ws(k){return!!(t.createProjectSpace&&t.changeProjectSpace&&i.scope.allowedProjectIds.includes(k)&&(i.scope.projectSpaceWriteIds?.includes(k)??i.scope.canEditDeployment))}function Si(k,j,fe){const Q=i.scope,Te=Q.editableProjectSpaceIds?.includes(j)??(Q.canEditDeployment&&!!Q.allowedProjectSpaceIds?.includes(j)),Ue=!fe||(Q.editableProjectSpaceFloorIds?.includes(fe)??Q.allowedFloorIds.includes(fe));return ws(k)&&Te&&Ue}async function xi(k,j){const fe=await t.getSession();if(!fe||fe.userId!==i.userId||fe.orgId!==i.orgId)throw Error("当前身份已变更，请重新登录。");const Q=await t.getSpatialTree();if(Ct||Ze!==k)return;const Te=Na(Q,fe.scope);if(f?.projectId===k){const it=Te.projectSpaces?.find(Qe=>Qe.id===f.id);if(it&&(it.revision??0)<f.revision)throw Error("空间目录尚未返回已保存的版本。");f=void 0,x=void 0}if(j&&!Te.projectSpaces?.some(it=>it.id===j&&it.projectId===k))throw Error("授权清单尚未返回该空间，请重新读取。");const Ue=S&&N.projectSpaces?.some(it=>it.id===S)&&!Te.projectSpaces?.some(it=>it.id===S&&(!$||it.floors.some(Qe=>Qe.id===$))&&(ie==="overview"||it.relatedBuildingIds.includes(gt)));if(i=fe,xe=Q,N=Te,s?.(fe),Ue){if(history.state?.catalogProfileParent){history.back();return}S=$="",ge={selector:".pacom-path-trigger"},rs(!0)}te()}function zc(){const k=e.querySelector("[data-reload-saved-profile]");k&&(k.onclick=()=>void mi());const j=e.querySelector(".catalog-actions");if(j){const d=oc(j);Me=d.dispose;const v=j.querySelector("[data-current-read]"),C=j.querySelector("[data-current-edit]"),R=ie!=="overview",Ce=j.querySelector("[data-current-actions]")?"[data-current-actions]":"[data-current-direct]";v&&(v.onclick=()=>{d.close(),Fn(R?"building:"+gt:"project:"+Ze,"",Ce)}),C&&(C.onclick=()=>{d.close(),R?wi(gt,Ce):$s(Ze,Ce)});const Pe=j.querySelector("[data-new-space]");Pe&&(Pe.onclick=()=>{const Je=N.projects.find(qt=>qt.id===Ze);if(!Je||!ws(Je.id))return;d.close();const kt=j.querySelector("[data-space-create-menu]");gp(e,Je,N.buildings.filter(qt=>qt.projectId===Je.id),qt=>{if(Ct||Ze!==Je.id||!ws(Je.id))throw Error("当前项目不可创建空间。");return t.createProjectSpace(Je.id,qt)},async qt=>{await xi(Je.id,qt),!Ct&&Ze===Je.id&&N.projectSpaces?.some(Nt=>Nt.id===qt)&&Fn(qt,"",'[data-show-space="'+CSS.escape(qt)+'"]')},kt)})}const fe=e.querySelector("[data-object-directory]");if(fe){const d=na(G),v=_.get(d)??{mode:"cards",sort:"default"};_.set(d,v);const C=sa(),R=G.level==="all-projects"?void 0:N.projects.find(Je=>Je.id===Ze),Ce=R?Nl(C,R):Ci(C);X&&U?.path===window.location.hash&&typeof U.origin=="string"&&!S&&(ge={selector:U.origin,scrollTop:U.scrollTop??v.scrollTop}),X&&v.selectedId&&!ge&&(ge={selector:ys(v.selectedId),scrollTop:v.scrollTop});const Pe=v.mode==="map"?ge?.selector:void 0;J=Lp(e,fe,Ce,v,t.projectMap,{remember:rs,open:Je=>{R&&N.buildings.some(kt=>kt.id===Je&&kt.projectId===R.id)?(ge={selector:"[data-project-location-current]"},hs(ka({level:"building",projectId:R.id,buildingId:Je}))):!R&&N.projects.some(kt=>kt.id===Je)&&hs(ka({level:"project",projectId:Je}))},inspect:(Je,kt)=>Fn((R?"building:":"project:")+Je,"",kt),edit:R?wi:$s,spaces:R?(N.projectSpaces??[]).filter(Je=>Je.projectId===R.id):void 0,partial:!C.hasFullSpatialInventory,empty:R?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${je("building-2",20)}</span><h3>${C.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${j?.querySelector("[data-space-create-menu]")?"在上方「创建」菜单中选择要添加的对象。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusTarget:Pe&&(Pe.startsWith(".map-spaces ")||Pe.includes("[data-pin="))?{selector:Pe,markerId:Pe.includes("[data-pin=")?v.selectedId:void 0}:void 0}),X=!1}for(const d of e.querySelectorAll("[data-building-view]"))d.onclick=()=>{ae=d.dataset.buildingView==="list"?"list":"plan",ie==="floor"&&(E.set(V(),tt),ie="building",ds()),ge={selector:'[data-building-view="'+ae+'"]',scrollTop:0},te()};for(const d of e.querySelectorAll("[data-preview-floor]"))d.onclick=()=>{const v=d.dataset.previewFloor;!v||!N.floors.some(C=>C.id===v&&C.buildingId===gt)||(E.set(V(),v),ge={selector:'[data-preview-floor][aria-pressed="true"]'},te())};const Q=e.querySelector("[data-return-whole]");Q&&(Q.onclick=()=>Ke("building")),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{F&&us(F)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{F&&us(F,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",d=>{qn&&(d.currentTarget.disabled=!0,fi(qn))}),e.querySelectorAll(".dep-action-popover").forEach(d=>{d.addEventListener("toggle",()=>{if(!d.matches(":popover-open"))return;const v=e.querySelector(`[popovertarget="${CSS.escape(d.id)}"]`);if(v){if(!CSS.supports("position-area","bottom span-left")){const C=v.getBoundingClientRect();d.style.left=Math.max(8,Math.min(C.right-d.offsetWidth,innerWidth-d.offsetWidth-8))+"px",d.style.top=(C.bottom+d.offsetHeight+8<innerHeight?C.bottom+4:Math.max(8,C.top-d.offsetHeight-4))+"px"}d.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const Te=gt,Ue=kl.get(Te)??{floorZoom:1,detail:!0};if(kl.set(Te,Ue),gs=Rd(e,Ue),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(Mn){const d=Mn.request;Jn(d.kind,d.objectId,d.deviceIds,d.floorId,!0)}}),B==="project_config"&&ie==="floor"){const d=N.floors.find(v=>v.id===tt&&v.buildingId===gt);d&&y.bind(e,d,xl(d.id),async v=>{if(!t.saveFloorManagementBoundary||v.floorId!==tt||B!=="project_config")throw new Error("请返回原楼层后再保存局部部署边界。");const C=await t.saveFloorManagementBoundary(v);return N={...N,floors:N.floors.map(R=>R.id===C.id?C:R)},B==="project_config"&&ie==="floor"&&tt===C.id&&te(),C}),d&&p.bind(e,hi(d),{save:v=>{if(!t.upsertZone||B!=="project_config"||ie!=="floor"||tt!==v.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(v)},saved:v=>{N={...N,zones:N.zones.some(C=>C.id===v.id)?N.zones.map(C=>C.id===v.id?v:C):[...N.zones,v]},B==="project_config"&&ie==="floor"&&tt===v.floorId&&(Jt(`已保存「${v.name}」的功能区轮廓。`),te(),e.querySelector("[data-zone-choice]")?.focus())},remove:Sl,reload:Yt})}Ll(e);const it=e.querySelector("[data-device-disclosure]");function Qe(d){pe=d,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(B.startsWith("device_")&&!d));const v=e.querySelector("#dep-device-children");v&&(v.hidden=!d),it?.setAttribute("aria-expanded",String(d)),it?.setAttribute("aria-label",d?"收起设备部署子菜单":"展开设备部署子菜单")}it?.addEventListener("click",()=>Qe(!pe)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Qe(!0);const d=B.startsWith("device_")?B:"device_marking",v=e.querySelector(`.pacom-unified-rail [data-dep-nav="${d}"]`);d===B?v?.focus():v?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",d=>{yt(),Gn=d.currentTarget.dataset.pickTarget==="group"?"group":"device",te()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async d=>{d.preventDefault();const v=Gn,C=String(new FormData(d.currentTarget).get("target")??"");if(!v||!i.scope.canEditDeployment||!Bn(sa()).some(Ce=>Ce.id===C))return;const R=G;yt(),Ma(C),Gt={nav:B,label:ao[B].title,scope:R,floorId:C},await Ft(),te(),e.querySelector(v==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(d=>{d.onclick=async()=>{const v=d.dataset.deployFloor,C=G;N.floors.some(R=>R.id===v)&&(Ma(v),Gt={nav:B,label:"楼层列表",scope:C,floorId:v},await Ft(),te(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.depNav??"project_config",C=!!d.closest(".pacom-unified-rail"),R=v==="connections"&&C;if(!(B===v&&C&&!R)){if(R&&(Vt=G,kn=ro(H,G,i.scope).some(Us)?"attention":"all",dn="",ja=null),v.startsWith("device_")&&(pe=!0),Ao(),Dt&&yt(),B=v,ut=!1,$t=!1,wa=!1,va=null,Gt=null,Lt="",Ne="",oa="",pn=null,v==="project_config"){bl(de),await Yt();return}if((v==="acceptance"||v==="connections")&&(G.level==="all-projects"?Vt=G:(Vt.level==="all-projects"||Vt.projectId!==Ze)&&(Vt=un(N,void 0,Ze)),G=Vt),G.level==="floor"?Ma(G.floorId):(tt="",gt=G.level==="building"?G.buildingId:"",me=null),ds(),await Promise.all([Xa(),An()]),await Ft(),te(),C){const Ce=R&&kn==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${v}"]`;e.querySelector(Ce)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Gt)return;const{nav:d,projectOrigin:v,scope:C,deviceId:R,floorId:Ce}=Gt;if(C&&(G=un(N,C,Ze),(d==="connections"||d==="acceptance")&&(Vt=G),tt=G.level==="floor"?G.floorId:"",gt=G.level==="floor"||G.level==="building"?G.buildingId:"",G.level!=="all-projects"&&(Ze=G.projectId),ut=!1,me=null),Gt=null,B=d,Lt="",Ne="",oa="",d==="project_config"){bl(v),await Yt();return}await Xa(),d==="connections"&&await An(),await Ft(),te(),Ce&&e.querySelector(`[data-deploy-floor="${CSS.escape(Ce)}"], [data-matrix-floor="${CSS.escape(Ce)}"]`)?.focus(),R&&e.querySelector(`[data-open-scoped-device="${CSS.escape(R)}"], [data-topo-jump="${CSS.escape(R)}"], [data-matrix-device="${CSS.escape(R)}"]`)?.focus(),me&&e.querySelector(`[data-topo-jump="${CSS.escape(me)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{Ne="",te()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{ae="list",we=!we,te()}),e.querySelectorAll("[data-batch-area-opt]").forEach(d=>{d.addEventListener("change",()=>{d.dataset.batchAreaOpt==="below"&&(ue=d.checked),d.dataset.batchAreaOpt==="roof"&&(w=d.checked),te()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{we=!1,te()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,C=v.dataset.applyBatchArea,R=Number(new FormData(v).get("batchStdArea")??0);if(!Number.isFinite(R)||R<=0)return;const Ce=Sa(C).filter(Pe=>Pe.areaSqm?!1:Pe.kind==="above"?!0:Pe.kind==="below"?ue:Pe.kind==="roof"?w:!1);if(Ce.length===0){At("当前勾选范围内没有空缺面积的楼层。"),te();return}try{for(const Pe of Ce)await t.upsertFloor?.({id:Pe.id,buildingId:Pe.buildingId,kind:Pe.kind,level:Pe.level,name:Pe.name,areaSqm:R});we=!1,Jt(`已为 ${Ce.length} 个楼层（${Ce.map(Pe=>Pe.name).slice(0,4).join("、")}${Ce.length>4?" 等":""}）批量填入面积 ${R} m²。`),await Yt()}catch(Pe){At(Pe),te()}});function Ke(d){d==="building"&&ie==="floor"&&N.floors.some(C=>C.id===tt&&C.buildingId===gt)&&E.set(V(),tt);const v=Rl(Sa(gt),tt,ae);ge=d==="building"?{selector:v.mode==="list"?`[data-drill-floor-btn="${CSS.escape(tt)}"]`:ce?".bfp-header [data-drill-floor-btn]":'[data-preview-floor][aria-pressed="true"]',scrollTop:Ae.get(gt)}:{selector:ys(gt),scrollTop:Ae.get(Ze)},d==="overview"&&(ae=void 0),ie=d,ds(),Y=null,Lt="",oa="",pn=null,te()}e.querySelectorAll("[data-proj-drill]").forEach(d=>{d.onclick=()=>Ke(d.dataset.projDrill??"overview")});const vt=async(d,v=!1)=>{N.floors.some(C=>C.id===d&&C.buildingId===gt)&&(ie==="building"&&(ce=v),Ao(),E.set(V(),d),Ma(d),ie="floor",ge={selector:$e?"[data-project-location-current]":"[data-rail-pick][aria-pressed=true]"},await Ft(),te())};e.querySelectorAll("[data-drill-floor]").forEach(d=>{d.addEventListener("click",v=>{if(v.target?.closest("button, label, input, [data-stop-row]"))return;const C=d.dataset.drillFloor;C&&vt(C)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=d.dataset.drillFloorBtn;C&&vt(C,!!d.closest(".bfp-header")).then(()=>{d.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(d=>{d.addEventListener("click",()=>{Va=d.dataset.floorListFilter??"all",te()})}),nn(e.querySelector("[data-floor-list-search]"),d=>{Ia=d.currentTarget.value,te();const v=e.querySelector("[data-floor-list-search]");v&&(v.focus(),v.setSelectionRange(Ia.length,Ia.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(d=>{d.addEventListener("click",()=>{A=d.dataset.floorDetailTab??"zones",te()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(d=>{d.addEventListener("click",async v=>{v.stopPropagation();const C=d.dataset.jumpFloorMarking,R=N.floors.find(Ce=>Ce.id===C&&Ce.buildingId===gt);R&&(Gt={nav:"project_config",label:`${R.name} 配置`,projectOrigin:{level:"floor",projectId:Ze,buildingId:gt,floorId:R.id}},Ma(R.id),B="device_marking",await Ft(),te())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async d=>{const v=d.currentTarget.dataset.jumpFloorConfig;v&&Ma(v),B="project_config",ie=v?"floor":"overview",Gt=null,await Ft(),te()}),e.querySelectorAll("dialog").forEach(d=>{d.addEventListener("cancel",v=>{v.target===d&&(v.preventDefault(),!jt.saving&&(Ya?Ya=null:cs(),te()))})}),e.querySelectorAll("[data-close-modals]").forEach(d=>{d.addEventListener("click",()=>{jt.saving||(cs(),te())})}),e.querySelectorAll("[data-modal-scrim]").forEach(d=>{d.addEventListener("click",v=>{v.target===d&&!jt.saving&&(cs(),te())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{ea&&Rc(ea.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(d=>{d.addEventListener("click",()=>{yt(),In=!0,jn=Mi(),d.focus({preventScroll:!0}),te()})});const st=Ze;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Ze===st&&$s(st)}),e.querySelectorAll("[data-open-new-bld]").forEach(d=>{d.addEventListener("click",()=>{Ze!==st||!i.scope.canEditDeployment||!c.createBuilding||!N.projects.some(v=>v.id===st)||(yt(),ts=!0,te())})}),e.querySelectorAll("[data-edit-building]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation(),yt(),Ba=d.dataset.editBuilding??null,jt.building=N.buildings.find(C=>C.id===Ba),Ba&&yi("building",Ba),d.focus({preventScroll:!0}),te(),vs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{yt(),as=!0,te()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{!c.spatial||!i.scope.canEditDeployment||i.scope.allowedZoneIds?.length||(yt(),En=!0,te())}),e.querySelectorAll("[data-open-new-dev]").forEach(d=>{d.addEventListener("click",()=>{yt(),ns=!0,te()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{yt(),Kt={mode:"create",track:"mesh_auto",draftName:"",draftType:Ki.mesh_auto[0],draftMemberIds:[]},te()}),e.querySelectorAll("[data-edit-group]").forEach(d=>{d.addEventListener("click",()=>{const v=I.find(C=>C.id===d.dataset.editGroup);v&&(yt(),Kt={mode:"edit",groupId:v.id,track:v.track,draftName:v.name,draftType:v.groupType,draftMemberIds:[...v.deviceIds]},te())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",d=>{Kt&&(Kt.draftName=d.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",d=>{Kt&&(Kt.draftType=d.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(d=>{d.addEventListener("change",()=>{if(!Kt)return;const v=new Set(Kt.draftMemberIds);d.checked?v.add(d.value):v.delete(d.value),Kt.draftMemberIds=Array.from(v),Bt="",te()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",d=>{if(!Kt)return;const v=d.currentTarget.value??"mesh_auto",C=Ki[v],R=C.includes(Kt.draftType)?Kt.draftType:C[0],Ce=new Set((v==="mesh_auto"?Z.filter(Sn):Z).map(Pe=>Pe.id));Kt={...Kt,track:v,draftType:R,draftMemberIds:Kt.draftMemberIds.filter(Pe=>Ce.has(Pe))},te()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{yt(),wa=!1,va=null,Lo={mode:"create"};const d=G;Kn={projectId:d.level==="all-projects"?"":d.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:d.level==="building"||d.level==="floor"?d.buildingId:"",floorId:d.level==="floor"?d.floorId:""},te()}),e.querySelectorAll("[data-edit-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.editConn;v&&(yt(),va=null,Lo={mode:"edit",connectionId:v},te())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.openFreezeFloor??"";yt(),Co=v||tt,Cn=!0,te()})});const xt=e.querySelector("form.dep-object-form");xt&&Bc(xt),e.querySelector("[data-delete-proj]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.deleteProj,C=N.projects.find(R=>R.id===v);!v||!C||bs("project",v)||(ea={title:`删除项目「${C.name}」`,body:jt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:v}},te())}),e.querySelector("[data-delete-building]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.deleteBuilding,C=N.buildings.find(R=>R.id===v);!v||!C||bs("building",v)||(ea={title:`删除楼宇「${C.name}」`,body:jt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:v}},te())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(d=>{d.addEventListener("click",async v=>{v.stopPropagation();const C=d.dataset.fillMissingFloors;if(C)try{const R=await Fc(C);Jt(R>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Yt()}catch(R){At(R),te()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,C=v.dataset.createFloor,R=new FormData(v),Ce=String(R.get("fName")??"").trim().toUpperCase(),Pe=String(R.get("fArea")??"").trim();if(ri={name:Ce,area:Pe},!Ce)return;const Je=no(Ce)??Ce;if(Sa(C).some(ua=>(no(ua.name)??ua.name.toUpperCase())===Je)){Bt=`楼层「${Ce}」已存在，请使用其他名称。`,te(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const qt=ks(Ce),Nt=qt>=999?"roof":qt<0?"below":"above",Mt=qt>=999?99:qt||1;try{const ua=await t.upsertFloor?.({buildingId:C,kind:Nt,level:Mt,name:Ce,areaSqm:Pe?Number(Pe):null});yt(),ua&&(tt=ua.id),Lt=`已新增楼层「${Ce}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Yt()}catch(ua){Bt=ia(ua),te()}});const rt=e.querySelector("[data-save-floor]");if(rt&&c.spatial&&i.scope.canEditDeployment){const d=rt.dataset.saveFloor,v=rt.elements.namedItem("fName"),C=rt.elements.namedItem("fArea"),R=l.get(d);R&&(v.value=R.name,C.value=R.area),rt.addEventListener("input",()=>{l.set(d,{name:v.value,area:C.value})})}rt?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,C=v.dataset.saveFloor,R=N.floors.find(aa=>aa.id===C);if(!R||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(C))return;const Ce=l.get(C),Pe=new FormData(v),Je=String(Pe.get("fName")??"").trim()||R.name,kt=String(Pe.get("fArea")??"").trim(),qt=no(Je)??Je.toUpperCase();if(Sa(R.buildingId).some(aa=>aa.id!==R.id&&(no(aa.name)??aa.name.toUpperCase())===qt)){oa=`楼层「${Je}」已存在，请避免重复命名。`,te();return}const Mt=ks(Je),ua=Mt>=999?"roof":Mt<0?"below":"above",eo=Mt>=999?99:Mt||R.level;try{await t.upsertFloor({id:R.id,buildingId:R.buildingId,kind:ua,level:eo,name:Je,areaSqm:kt?Number(kt):null}),l.get(C)===Ce&&l.delete(C),Lt=`已保存楼层「${Je}」属性。`,await Yt()}catch(aa){At(aa),te()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.deleteFloor,C=N.floors.find(Ce=>Ce.id===v);if(!v||!C)return;const R=Ds(v,N,i.scope,!!t.deleteFloor,ne.get(v),se[v]);if(R){At(R),te();return}yt(),ea={title:`删除楼层「${C.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:v}},te()});async function Ee(d,v){const C=N.floors.find(Ce=>Ce.id===d),R=()=>!Ct&&t.upsertFloor&&i.scope.canEditDeployment&&gt===C?.buildingId&&ma(N,i.scope,d);if(!(!C||!R()))try{const Ce=await Fs(v,1800,.84);if(!R())return;await t.upsertFloor({id:C.id,buildingId:C.buildingId,kind:C.kind,level:C.level,name:C.name,areaSqm:C.areaSqm,expectedPlanVersion:C.plan?.planVersion??0,planImageUrl:Ce}),ba?.floorId===C.id&&(ba=null),Jt(`已更新「${C.name}」平面底图（${v.name}）。`),await Yt()}catch(Ce){At(Ce),te()}}e.querySelectorAll("[data-upload-floor]").forEach(d=>{d.addEventListener("change",()=>{const v=d.dataset.uploadFloor,C=d.files?.[0];v&&C&&Ee(v,C)})});const Xe=e.querySelector("[data-single-floor-drop]");Xe&&i.scope.canEditDeployment&&c.spatial&&(Xe.addEventListener("dragover",d=>{d.preventDefault(),Xe.classList.add("is-drop-active")}),Xe.addEventListener("dragleave",()=>{Xe.classList.remove("is-drop-active")}),Xe.addEventListener("drop",d=>{d.preventDefault(),Xe.classList.remove("is-drop-active");const v=Xe.dataset.singleFloorDrop,C=Array.from(d.dataTransfer?.files??[]).find(R=>R.type.startsWith("image/"));v&&C&&Ee(v,C)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.clearFloorPlan,C=N.floors.find(R=>R.id===v);!v||!C||!i.scope.canEditDeployment||!ma(N,i.scope,v)||(yt(),ea={title:`清空「${C.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:v}},te())}),e.querySelectorAll("[data-open-lightbox]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=d.dataset.lbTitle??"平面底图预览",R=d.dataset.lbSrc??"";R&&(Ya={title:C,imageUrl:R},te())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ya=null,te()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",d=>{d.target===d.currentTarget&&(Ya=null,te())});function We(d,v){if(!d||v.length===0)return;const C=Sa(d),R=new Map;C.forEach(Ce=>{const Pe=no(Ce.name)??Ce.name.toUpperCase();R.set(Pe,R.has(Pe)?null:Ce)}),!Ln&&(Ea.push(...v.map(Ce=>{const Pe=no(Ce.name),Je=Pe?R.get(Pe):void 0;return{id:crypto.randomUUID(),file:Ce,matchedFloorId:Je?.id??null,error:Ce.type&&!Ce.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Bt="",En=!0,te())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",d=>{const v=d.currentTarget;We(v.dataset.batchUploadFloors??"",Array.from(v.files??[]))});const It=e.querySelector("[data-batch-dropzone]");It&&i.scope.canEditDeployment&&c.spatial&&(It.addEventListener("dragover",d=>{d.preventDefault(),ko||(ko=!0,It.style.borderColor="var(--pacom-accent-solid)",It.style.background="var(--pacom-accent-soft)")}),It.addEventListener("dragleave",()=>{ko=!1,It.style.borderColor="",It.style.background=""}),It.addEventListener("drop",d=>{d.preventDefault(),ko=!1;const v=Array.from(d.dataTransfer?.files??[]);We(It.dataset.batchDropzone??"",v)})),e.querySelectorAll("[data-batch-override-floor]").forEach(d=>{d.addEventListener("change",()=>{const v=Ea.find(C=>C.id===d.dataset.batchOverrideFloor);v&&(v.matchedFloorId=d.value||null,te())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Ea=[],te()}),e.querySelectorAll("[data-remove-batch-file]").forEach(d=>{d.onclick=()=>{Ln||(Ea=Ea.filter(v=>v.id!==d.dataset.removeBatchFile),te())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(Ln||!i.scope.canEditDeployment||!t.upsertFloor)return;const d=Sa(gt);if(!Pr(Ea,d).ready){Bt="请逐张选择不同的目标楼层，或移除不需要的文件。",te();return}const v=[...Ea];Ln=!0,Bt="",te();for(const C of v){const R=d.find(Ce=>Ce.id===C.matchedFloorId);try{if(!ma(N,i.scope,R.id))throw new Error("当前账号无法更换该楼层图纸");const Ce=await Fs(C.file,1800,.84);if(Ct||!i.scope.canEditDeployment||gt!==R.buildingId||!ma(N,i.scope,R.id))throw new Error("楼层范围已变更，请重新选择。");await t.upsertFloor({id:R.id,buildingId:R.buildingId,kind:R.kind,level:R.level,name:R.name,areaSqm:R.areaSqm,expectedPlanVersion:R.plan?.planVersion??0,planImageUrl:Ce}),Ea=Ea.filter(Pe=>Pe.id!==C.id),Io.push(`${C.file.name} → ${R.name}`),ba?.floorId===R.id&&(ba=null)}catch(Ce){C.error=ia(Ce)}}Ln=!1,Ea.length?Bt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(Lt=`已导入 ${Io.length} 张底图：${Io.join("、")}。`,yt()),await Yt(),En||gl()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(d=>{d.addEventListener("click",async()=>{const v=Nr.find(R=>R.key===d.dataset.applyZoneTpl),C=N.floors.find(R=>R.id===d.dataset.tplFloor);if(!(!v||!C))try{for(const R of v.items)await t.upsertZone?.({floorId:C.id,name:`${C.name} ${R.suffix}`,category:R.category});Lt=`已按「${v.label}」模板为 ${C.name} 创建 ${v.items.length} 个功能区。`,await Yt()}catch(R){At(R),te()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async d=>{const v=d.currentTarget,C=v.dataset.attachDoc,R=v.files?.[0],Ce=N.floors.find(Je=>Je.id===C);if(!C||!R||!Ce||!t.attachFloorDoc)return;const Pe=R.size>=1024*1024?`${(R.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(R.size/1024))} KB`;try{if(!R.size||R.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");Sc(R.name,R.type);const Je=await il(R);if(Ct||tt!==C)return;await t.attachFloorDoc({floorId:C,name:R.name,category:Wd(R.name),boundScope:`${Ce.name} ｜ 工程资料`,planVersion:Ce.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Pe,fileUrl:Je,mimeType:R.type||void 0}),Lt=`已为 ${Ce.name} 关联文档「${R.name}」。`,await Ft(),te()}catch(Je){At(Je),te()}}),e.querySelectorAll("[data-doc-category]").forEach(d=>{d.addEventListener("change",async()=>{const v=d.dataset.docCategory;if(!(!v||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(v,d.value),Lt=`已更新资料分类为「${d.value}」。`,await Ft(),te()}catch(C){At(C),te()}})}),e.querySelectorAll("[data-del-doc]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delDoc,C=T.find(R=>R.id===v);!v||!C||(yt(),ea={title:`移除工程资料「${C.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:v}},te())})}),e.querySelectorAll("[data-preview-doc]").forEach(d=>{d.addEventListener("click",async()=>{const v=T.find(R=>R.id===d.dataset.previewDoc);if(!v)return;const C=He;try{const R=await xc(t,v);if(Ct||C!==He||tt!==v.floorId||!T.some(Ce=>Ce.id===v.id))return;R.type.startsWith("image/")&&!v.name.toLowerCase().endsWith(".dwg")?Ya={title:v.name,imageUrl:R.url}:(kc(v.name,R.blob),Lt="已下载工程附件「"+v.name+"」。")}catch(R){if(Ct||C!==He)return;At(R)}te()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget.dataset.addZone,C=new FormData(d.currentTarget),R=String(C.get("zoneName")??"").trim(),Ce=String(C.get("zoneCat")??"office");if(R)try{await t.upsertZone?.({floorId:v,name:R,category:Ce}),Lt=`已添加功能区「${R}」。`,await Yt()}catch(Pe){At(Pe),te()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(d=>{d.addEventListener("click",()=>{const v=N.floors.find(R=>R.id===tt),C=N.zones.find(R=>R.id===d.dataset.zoneListDraw&&R.floorId===tt);!v||!C||!hi(v).canWrite(C.id)||(p.open(v,C),te(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(d=>{d.addEventListener("click",()=>{Y=d.dataset.editZone??null,te()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Y=null,te()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const v=d.currentTarget,C=new FormData(v),R=String(C.get("zName")??"").trim(),Ce=String(C.get("zCat")??"office");if(R)try{await t.upsertZone?.({id:v.dataset.saveEditZone,floorId:v.dataset.zoneFloor,name:R,category:Ce,expectedRevision:N.zones.find(Pe=>Pe.id===v.dataset.saveEditZone)?.revision??0}),Y=null,Lt=`已更新功能区「${R}」。`,await Yt()}catch(Pe){At(Pe),te()}}),e.querySelectorAll("[data-del-zone]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delZone,C=N.zones.find(R=>R.id===v);C&&Sl(C)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.openCopyZones??null;yt(),Eo=v,Ka=new Set,te()})}),e.querySelectorAll("[data-copy-preset]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.copyPreset,C=Sa(gt).filter(R=>R.id!==Eo);v==="empty"?Ka=new Set(C.filter(R=>R.kind==="above"&&N.zones.filter(Ce=>Ce.floorId===R.id).length===0).map(R=>R.id)):v==="above"?Ka=new Set(C.filter(R=>R.kind==="above").map(R=>R.id)):Ka.clear(),te()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(d=>{d.addEventListener("change",()=>{const v=d.dataset.copyTargetFloor;v&&(d.checked?Ka.add(v):Ka.delete(v),te())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async d=>{const v=d.currentTarget.dataset.confirmCopyZones,C=Array.from(Ka);if(!(!v||C.length===0))try{const R=await t.copyZonesToFloors?.(v,C)??0;yt(),Ka.clear(),Lt=`已将当前层功能区复用至 ${C.length} 个目标楼层（共新增 ${R} 个功能区）。`,await Yt()}catch(R){At(R),te()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.scrubberFloor;v&&(Ma(v),await Ft(),te(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{dt=!0,te(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Ut=e.querySelector("[data-dep-canvas-search]");Ut?.addEventListener("focus",()=>{dt||(dt=!0,te(),e.querySelector("[data-dep-canvas-search]")?.focus())}),nn(Ut,d=>{ke=d.currentTarget.value,dt=!0,te();const v=e.querySelector("[data-dep-canvas-search]");v&&(v.focus(),v.setSelectionRange(ke.length,ke.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{dt=!dt,te()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{dt=!1,te();const d=e.querySelector("[data-compact-search]");(d?.getClientRects().length?d:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(d=>{d.addEventListener("click",()=>{ot=d.dataset.devFilter??"all",te()})}),e.querySelectorAll("[data-brush]").forEach(d=>{d.addEventListener("click",()=>{he=d.dataset.brush??"device",te()})}),e.querySelectorAll("[data-dep-zoom]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.depZoom;v==="in"?_t=Math.min(2.6,Number((_t+.2).toFixed(2))):v==="out"?_t=Math.max(.6,Number((_t-.2).toFixed(2))):(_t=1,ga=0,Za=0),fs()})});const Qt=e.querySelector('[data-role="dep-stage"]');if(Qt&&!$t){let d=!1,v=0,C=0,R=0,Ce=0;Qt.addEventListener("pointerdown",Je=>{Je.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(d=!0,v=Je.clientX,C=Je.clientY,R=ga,Ce=Za,Qt.classList.add("is-panning"),Qt.setPointerCapture?.(Je.pointerId))}),Qt.addEventListener("pointermove",Je=>{d&&(ga=R+(Je.clientX-v),Za=Ce+(Je.clientY-C),fs())});const Pe=()=>{d&&(d=!1,Qt.classList.remove("is-panning"))};Qt.addEventListener("pointerup",Pe),Qt.addEventListener("pointercancel",Pe),Qt.addEventListener("wheel",Je=>{Je.preventDefault();const kt=Je.deltaY<0?.12:-.12;_t=Math.max(.6,Math.min(2.6,Number((_t+kt).toFixed(2)))),fs()},{passive:!1}),Qt.addEventListener("dblclick",Je=>{Je.target?.closest("button")||(_t=1,ga=0,Za=0,fs())})}e.querySelectorAll("[data-drag-pin]").forEach(d=>{d.addEventListener("pointerdown",v=>{if(v.button!==0||$t||he!=="device"||!i.scope.canEditDeployment)return;const C=e.querySelector('[data-role="deploy-plan"]');if(!C)return;const R=d.dataset.dragPin,Ce=d.style.left,Pe=d.style.top,Je=v.clientX,kt=v.clientY;let qt=!1,Nt=.5,Mt=.5;const ua=La=>{const Dn=Math.hypot(La.clientX-Je,La.clientY-kt);if(!qt&&Dn<5)return;qt=!0,d.classList.add("is-dragging");const to=C.getBoundingClientRect();Nt=Math.max(.02,Math.min(.98,(La.clientX-to.left)/to.width)),Mt=Math.max(.02,Math.min(.98,(La.clientY-to.top)/to.height)),d.style.left=`${(Nt*100).toFixed(2)}%`,d.style.top=`${(Mt*100).toFixed(2)}%`},eo=()=>{os=void 0,window.removeEventListener("pointermove",ua),window.removeEventListener("pointerup",Ml),window.removeEventListener("pointercancel",aa),d.classList.remove("is-dragging")},aa=()=>{eo(),d.style.left=Ce,d.style.top=Pe};os=aa;const Ml=async()=>{if(eo(),Ct||!qt)return;zt=!0,window.setTimeout(()=>{zt=!1},120);const La=Z.find(Dn=>Dn.id===R);if(La){if(La.planPoint&&Math.abs(La.planPoint.x-Nt)<.001&&Math.abs(La.planPoint.y-Mt)<.001){d.style.left=Ce,d.style.top=Pe;return}try{const Dn=N.floors.find(to=>to.id===tt)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:La.id,floorId:tt,planVersion:Dn,x:Nt,y:Mt,expectedVersion:La.version}),Jt(`已拖拽微调「${La.name}」坐标（硬件绑定与物理复核保持不变）。`),await Ft(),te()}catch(Dn){d.style.left=Ce,d.style.top=Pe,At(Dn),te()}}};window.addEventListener("pointermove",ua),window.addEventListener("pointerup",Ml),window.addEventListener("pointercancel",aa)})}),nn(e.querySelector("[data-list-search]"),d=>{So=d.currentTarget.value,te();const v=e.querySelector("[data-list-search]");v&&(v.focus(),v.setSelectionRange(So.length,So.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",d=>{Qo=d.currentTarget.value??"all",te()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",d=>{si=d.currentTarget.value??"all",te()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{So="",Qo="all",si="all",te()}),e.querySelectorAll("[data-refresh-dep]").forEach(d=>{d.addEventListener("click",async()=>{await Yt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.createDeploymentDevice)return;const v=new FormData(d.currentTarget),C=String(v.get("devName")??"").trim(),R=String(v.get("devPreset")??"sensor"),Ce=String(v.get("devZone")??"")||null,Pe=Zi.find(Je=>Je.key===R)??Zi[0];if(!(!C||!tt))try{const Je=await t.createDeploymentDevice({projectId:Ze,buildingId:gt,floorId:tt,logicalZoneId:Ce,name:C,category:Pe.category,defaultProxy:Pe.defaultProxy,defaultRelay:Pe.defaultRelay});yt(),me=Je.id,ut=!0,lt="binding",St=!1;const kt=!!N.floors.find(qt=>qt.id===tt)?.plan;$t=B==="device_marking"&&kt,!kt&&B==="device_marking"&&(dt=!0),Jt($t?`已新增「${C}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${C}」（待入网 ｜ 未标记，${Pe.hint}）。`),await Ft(),ha(Z.find(qt=>qt.id===Je.id)),te()}catch(Je){Bt=ia(Je),te()}}),e.querySelectorAll("[data-pick-dev]").forEach(d=>{d.addEventListener("click",v=>{if(v.stopPropagation(),zt)return;me=d.dataset.pickDev??null,ut=!0,lt="binding",St=!1;const C=Z.find(R=>R.id===me);ha(C),te()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(d=>{d.addEventListener("click",v=>{if(v.target?.closest("button"))return;me=d.dataset.openDevDrawer??null,ut=!0,lt="binding",St=!1;const C=Z.find(R=>R.id===me);ha(C),te()})}),e.querySelectorAll("[data-open-dev-params]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation(),$i="more",me=d.dataset.openDevParams??null,ut=!0,lt="params",St=!1;const C=Z.find(R=>R.id===me);ha(C),te()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(d=>{d.addEventListener("click",async v=>{v.stopPropagation();const C=Z.find(R=>R.id===d.dataset.quickVerifyDev);if(!(!C||!C.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:C.id,gatewayId:C.hardwareBinding.gatewayId,protocol:C.hardwareBinding.protocol,networkAddress:C.hardwareBinding.networkAddress,portOrChannel:C.hardwareBinding.portOrChannel,modbusUnitId:C.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:C.version}),Lt=`已完成「${C.name}」现场物理安装一键复核。`,await Ft(),me===C.id&&ha(Z.find(R=>R.id===C.id)),te()}catch(R){At(R),te()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(d=>{d.addEventListener("click",()=>{St=!St,te()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.updateDeploymentDevice)return;const v=d.currentTarget,C=v.dataset.saveDevMeta,R=new FormData(v),Ce=String(R.get("editDevName")??"").trim(),Pe=String(R.get("editDevZone")??"")||null;if(Ce)try{await t.updateDeploymentDevice(C,{name:Ce,logicalZoneId:Pe}),St=!1,Lt=`已更新设备基础信息「${Ce}」。`,await Ft(),te()}catch(Je){At(Je),te()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.delDev,C=Z.find(R=>R.id===v);!v||!C||(yt(),ea={title:`删除设备「${C.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:v}},te())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",d=>{const v=d.currentTarget.dataset.openPlanSwapReview??tt;yt(),is=v,te()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async d=>{const v=d.currentTarget.dataset.clearPlanAlert;if(!(!v||!t.clearPlanChangeAlert))try{const C=Ge[v];if(!C||v!==tt)return;await t.clearPlanChangeAlert(v,{expectedPlanVersion:C.currentVersion,devices:Z.filter(R=>R.floorId===v&&R.planPoint).map(R=>({deviceId:R.id,version:R.version})),lightMarkers:z.filter(R=>R.floorId===v).map(({id:R,x:Ce,y:Pe})=>({id:R,x:Ce,y:Pe}))}),await Ft(),delete Ge[v],yt(),Jt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),te()}catch(C){At(C),te()}}),e.querySelectorAll("[data-drawer-tab]").forEach(d=>{d.addEventListener("click",()=>{lt=d.dataset.drawerTab??"binding",te()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",jl),e.querySelectorAll("[data-toggle-place]").forEach(d=>{d.addEventListener("click",()=>{B!=="device_marking"?(B="device_marking",$t=!0):$t=!$t,te()})}),e.querySelectorAll("[data-binding-field]").forEach(d=>{const v=()=>{const C=Z.find(Ce=>Ce.id===me);if(!C||((!nt||nt.deviceId!==C.id)&&ha(C),!nt))return;const R=d.dataset.bindingField;if(R==="protocol"?nt.protocol=d.value:R==="gatewayId"?nt.gatewayId=d.value:R==="networkAddress"?nt.networkAddress=d.value:R==="portOrChannel"?nt.portOrChannel=d.value:R==="modbusUnitId"&&(nt.modbusUnitId=d.value),R==="protocol"){const Ce=e.querySelector("[data-modbus-unit]");Ce&&(Ce.hidden=!d.value.startsWith("modbus_"))}at.set(C.id,{draft:{...nt},version:at.get(C.id)?.version??C.version})};d.addEventListener("input",v),d.addEventListener("change",v)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const d=Z.find(v=>v.id===me);d&&((!nt||nt.deviceId!==d.id)&&ha(d),nt&&(nt.physicalInstalled=!nt.physicalInstalled,at.set(d.id,{draft:{...nt},version:at.get(d.id)?.version??d.version})),te())}),e.querySelectorAll("[data-ping-dev]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=Z.find(R=>R.id===d.dataset.pingDev);C&&Jn("identify",C.id,[C.id],C.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async d=>{if(!t.addLightMarker)return;const v=d.currentTarget.dataset.addLightMarker,C=z.filter(R=>R.deviceId===v).length+1;try{await t.addLightMarker({deviceId:v,floorId:tt,channel:`回路 ${C}`,label:`照明点位 ${C}`,x:Math.min(.86,.35+C*.1),y:.42}),he="light_marker",Jt(`已新增「回路 ${C}」可视化灯点。`),await Ft(),te()}catch(R){At(R),te()}}),e.querySelectorAll("[data-del-light-marker]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const v=d.dataset.delLightMarker;if(v)try{await t.deleteLightMarker(v),await Ft(),te()}catch(C){At(C),te()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const v=d.dataset.meshDev,C=d.dataset.toggleMeshRole,R=q[v]??{proxy:!1,relay:!1,meshUuid:Hr(tt)};try{await t.updateMeshRole(v,tt,{[C]:!R[C]}),ba?.floorId===tt&&(ba=null),Jt(`已更新节点 ${C.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Ft(),te()}catch(Ce){At(Ce),te()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async d=>{if(zt)return;const v=Z.find(Pe=>Pe.id===me),C=d.currentTarget.getBoundingClientRect(),R=Math.max(.02,Math.min(.98,(d.clientX-C.left)/C.width)),Ce=Math.max(.02,Math.min(.98,(d.clientY-C.top)/C.height));if($t&&v){try{const Pe=N.floors.find(Je=>Je.id===tt)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:v.id,floorId:tt,planVersion:Pe,x:R,y:Ce,expectedVersion:v.version}),$t=!1,Jt(`已更新「${v.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Ft(),te()}catch(Pe){At(Pe),te()}return}if(he==="light_marker"&&v?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Pe=z.filter(Je=>Je.deviceId===v.id).length+1;try{await t.addLightMarker({deviceId:v.id,floorId:tt,channel:`回路 ${Pe}`,label:`灯点 ${Pe}`,x:Number(R.toFixed(4)),y:Number(Ce.toFixed(4))}),Jt(`已为「${v.name}」布置「回路 ${Pe}」可视化灯点。`),await Ft(),te()}catch(Je){At(Je),te()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const d=me;d&&(at.delete(d),await Ft(),ha(Z.find(v=>v.id===d)),te(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async d=>{d.preventDefault();const v=Z.find(Je=>Je.id===me);if(!v)return;const C=new FormData(d.currentTarget),R=String(C.get("gatewayId")??"").trim(),Ce=String(C.get("networkAddress")??"").trim(),Pe=String(C.get("portOrChannel")??"").trim();if(v.category!=="gateway"&&!R){oa="请先为本层登记并选择所属上游网关，再保存硬件绑定。",te();return}if(!Ce){oa="请填写设备网络地址或通信主题后再保存硬件绑定。",te();return}try{await t.updateDeviceHardwareBinding({deviceId:v.id,gatewayId:v.category==="gateway"?v.id:R,protocol:String(C.get("protocol")),networkAddress:Ce,portOrChannel:Pe,modbusUnitId:String(C.get("protocol")).startsWith("modbus_")&&C.get("modbusUnitId")?Number(C.get("modbusUnitId")):void 0,physicalInstalled:nt?.deviceId===v.id?nt.physicalInstalled:v.physicalInstalled,expectedVersion:at.get(v.id)?.version??v.version}),at.delete(v.id),oa="",ba?.floorId===tt&&(ba=null),Jt(`已保存「${v.name}」硬件绑定与物理复核状态。`),await Ft(),me===v.id&&ha(Z.find(Je=>Je.id===v.id)),te()}catch(Je){At(Je),te()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Ft(),te()});const Rt=e.querySelector("[data-save-dev-params]");if(Rt){const d=Rt.dataset.saveDevParams,v=Z.find(Ce=>Ce.id===d),C=Fe.get(d),R=Rt.querySelector("[type=submit]");if(v&&C?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const Ce=t.saveDeviceParams.bind(t);Rt.addEventListener("input",()=>{R.disabled=et.has(d)||!dr(Rt,v,C.values)}),Rt.addEventListener("submit",async Pe=>{Pe.preventDefault();const Je=dr(Rt,v,C.values);if(!(!Je||et.has(d)||!i.scope.canEditDeployment||tt!==v.floorId||Fe.get(d)!==C)){R.disabled=!0,et.add(d);try{if(await Ce(d,v.floorId,Je,C.signature),Ct||tt!==v.floorId)return;ba?.floorId===v.floorId&&(ba=null),Jt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Ft()}catch(kt){!Ct&&tt===v.floorId&&(Fe.set(d,{state:"error",message:"参数未确认保存，请重新读取。"+ia(kt)}),At(kt))}finally{et.delete(d),!Ct&&tt===v.floorId&&te()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const d=Z.find(v=>v.id===me);d&&hl(d)}),e.querySelectorAll("[data-ftt-dev]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=Z.find(R=>R.id===d.dataset.fttDev);C&&hl(C)})}),e.querySelectorAll("[data-batch-ftt]").forEach(d=>{d.addEventListener("click",()=>void yl(tt))}),e.querySelectorAll("[data-floor-ftt]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.floorFtt;v&&yl(v)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ba=null,te()}),e.querySelectorAll("[data-export-inv]").forEach(d=>{d.addEventListener("click",()=>_c())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Kt)return;const d=Z.filter(C=>Sn(C)&&(C.category==="lighting"||C.category==="sensor")).map(C=>C.id),v=new Set([...Kt.draftMemberIds,...d]);Kt.draftMemberIds=Array.from(v),Bt="",te()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertDeviceGroup)return;const v=d.currentTarget,C=v.dataset.saveGroup||void 0,R=new FormData(v),Ce=String(R.get("gName")??"").trim(),Pe=R.get("gTrack")??"mesh_auto",Je=String(R.get("gType")??"灯光联动组"),kt=Array.from(new Set(R.getAll("gMemberIds").map(Nt=>String(Nt)).filter(Boolean)));if(!Ce)return;const qt=kt.map(Nt=>Z.find(Mt=>Mt.id===Nt)).filter(Nt=>!!(Nt&&Nt.category!=="gateway"));if(Pe==="mesh_auto"&&Je.includes("灯")&&!qt.some(Nt=>Nt.category==="lighting")){Bt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",te();return}if(qt.length===0){Bt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",te();return}try{await t.upsertDeviceGroup({id:C,track:Pe,groupType:Je,name:Ce,floorId:tt,includesAdapter:Pe==="mesh_auto",deviceIds:kt}),yt(),Jt(`${C?"已更新":"已新建"}${Pe==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${Ce}」（${kt.length} 台成员）。`),await Ft(),te()}catch(Nt){Bt=ia(Nt),te()}}),e.querySelectorAll("[data-del-group]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delGroup,C=I.find(R=>R.id===v);!v||!C||(yt(),ea={title:`删除设备分组「${C.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:v}},te())})}),e.querySelectorAll("[data-test-group]").forEach(d=>{d.addEventListener("click",()=>{const v=I.find(R=>R.id===d.dataset.testGroup);if(!v)return;const C=Z.filter(R=>v.deviceIds.includes(R.id)&&R.category!=="gateway");C.length&&Jn("group_test",v.id,C.map(R=>R.id),tt)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Mc()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{ii=[],te()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!tt){At("当前未选中可同步的楼层或后端同步接口未就绪。"),te();return}const d=tt;if(!i.scope.canEditDeployment||!ma(N,i.scope,d)||mt.has(d))return;const v=re[d]??D;mt.add(d),te();try{const C=await t.syncEdgeGateway(d);if(Ct)return;re[d]=C;const R=v.dirty||C.version!==v.version;R&&(delete ft[d],ba?.floorId===d&&(ba=null)),tt===d&&(D=C,B==="device_network"&&Jt(R?`已同步边缘基线 v${C.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${C.version}。`))}catch(C){!Ct&&tt===d&&At(C,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{mt.delete(d),!Ct&&tt===d&&te()}}),e.querySelectorAll("[data-topo-mode]").forEach(d=>{d.addEventListener("click",()=>{ml=d.dataset.topoMode??"mesh",te()})}),e.querySelectorAll("[data-inventory-view]").forEach(d=>{d.onclick=()=>{wo=d.dataset.inventoryView==="topology"?"topology":"list",te(),e.querySelector(`[data-inventory-view="${wo}"]`)?.focus()}});const pa=e.querySelector("[data-group-search]");nn(pa,d=>{ul=d.currentTarget.value,te(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(d=>{d.onclick=()=>{oi=d.dataset.selectGroup??null,te(),e.querySelector(`[data-select-group="${CSS.escape(oi??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(d=>{d.onclick=()=>{$i="binding",me=d.dataset.viewBinding??null,ut=!0,lt="binding",ha(Z.find(v=>v.id===me)),te()}});async function Ja(d,v){const C=[...ne.values()].flat().find(Pe=>Pe.id===d);if(!C||!i.scope.allowedFloorIds.includes(C.floorId))return;const R=G,Ce=B;B=v,Ma(C.floorId),await Ft(),!(tt!==C.floorId||!Z.some(Pe=>Pe.id===d))&&(me=d,ut=!0,lt="binding",Gt={nav:Ce,label:ao[Ce].title,scope:R,deviceId:d},ha(C),te(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(d=>{d.onclick=()=>{Ja(d.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(d=>{d.addEventListener("click",()=>{if(G.level!=="floor"){Ja(d.dataset.topoJump,"device_marking");return}me=d.dataset.topoJump??null,ut=!0,lt="binding",St=!1,Gt={nav:B,label:ao[B].title},B="device_marking";const v=Z.find(C=>C.id===me);ha(v),te()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async d=>{d.currentTarget.disabled=!0,await An(),te(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",d=>{ja=d.currentTarget.dataset.inspectConnection??null,kn="attention",dn="",te(),ja&&e.querySelector(`[data-select-topo-conn="${CSS.escape(ja)}"],[data-expand-conn="${CSS.escape(ja)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",d=>{d.stopPropagation(),wa=!wa,va=null,te()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation();const C=d.dataset.toggleConnRowMenu??null;va=va===C?null:C,wa=!1,te()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(d=>{d.addEventListener("click",()=>{ja=d.dataset.selectTopoConn??null,te()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.connJumpDev??null,C=d.dataset.connJumpFloor??"",R=G;C&&Ma(C),me=v,ut=!0,lt="binding",Gt={nav:"connections",label:"系统接入",scope:R},B="device_list",await Ft(),ha(Z.find(Ce=>Ce.id===v)),te()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{wa=!1,yt(),ea={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:Ze}},te()}),e.querySelectorAll("[data-conn-view]").forEach(d=>{d.addEventListener("click",()=>{es=d.dataset.connView??"list",te()})}),nn(e.querySelector("[data-conn-search]"),d=>{dn=d.currentTarget.value,te();const v=e.querySelector("[data-conn-search]");v&&(v.focus(),v.setSelectionRange(dn.length,dn.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",d=>{kn=d.currentTarget.value??"all",te()}),e.querySelector("[data-conn-project]")?.addEventListener("change",d=>{const v=d.currentTarget.value,C=e.querySelector("[data-save-conn]"),R=new FormData(C);Kn={projectId:v,buildingId:"",floorId:"",name:String(R.get("cName")??""),protocol:String(R.get("cProto")??"bacnet_ip"),endpoint:String(R.get("cEndpoint")??"")},te(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",d=>{const v=d.currentTarget.value,C=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!C)return;if(!v){C.disabled=!0,C.innerHTML='<option value="">全项目不限楼层</option>';return}C.disabled=!1;const R=Sa(v);C.innerHTML=`<option value="">整栋 / 不限楼层</option>${R.map(Ce=>`<option value="${o(Ce.id)}">${o(Ce.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertConnection)return;const v=d.currentTarget,C=v.dataset.saveConn||void 0,R=new FormData(v),Ce=String(R.get("cName")??"").trim(),Pe=String(R.get("cProto")??"bacnet_ip"),Je=String(R.get("cEndpoint")??"").trim(),kt=String(R.get("cBuilding")??"").trim(),qt=String(R.get("cFloor")??"").trim(),Nt=H.find(Mt=>Mt.id===C)?.projectId??String(R.get("cProject")??Kn?.projectId??"");if(Kn={projectId:Nt,name:Ce,buildingId:kt,floorId:qt,protocol:Pe,endpoint:Je},!Ce||!Je||!N.projects.some(Mt=>Mt.id===Nt)||kt&&!N.buildings.some(Mt=>Mt.id===kt&&Mt.projectId===Nt)||qt&&!N.floors.some(Mt=>Mt.id===qt&&Mt.buildingId===kt)){Bt="请选择有效的项目和服务范围。",te();return}try{const Mt=await t.upsertConnection({id:C,projectId:Nt,buildingId:kt,floorId:qt,name:Ce,protocol:Pe,endpoint:Je});yt(),oa="";const ua=ro([Mt],G,i.scope).length>0;if(Lt=`已保存通道「${Ce}」。${_s[Mt.status]?.label??""}`,ua)dn="",kn="all",ja=Mt.id;else{const eo=[N.projects.find(aa=>aa.id===Mt.projectId)?.name,N.buildings.find(aa=>aa.id===Mt.buildingId)?.name,N.floors.find(aa=>aa.id===Mt.floorId)?.name].filter(Boolean).join(" / ");Lt+=` · 归属 ${eo}，超出当前查看范围。`}await An(),te(),ua&&e.querySelector(`[data-expand-conn="${CSS.escape(Mt.id)}"],[data-select-topo-conn="${CSS.escape(Mt.id)}"]`)?.focus()}catch(Mt){Bt=ia(Mt),te(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.delConn,C=H.find(R=>R.id===v);!v||!C||(yt(),va=null,ea={title:`删除接入通道「${C.name}」`,body:`删除后将停止对端点 ${C.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:v}},te())})}),e.querySelectorAll("[data-expand-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=d.dataset.expandConn??null;ja=ja===v?null:v,te()})}),e.querySelectorAll("[data-ping-conn]").forEach(d=>{d.addEventListener("click",()=>{const v=H.find(C=>C.id===d.dataset.pingConn);v&&Jn("connection_probe",v.id,[],v.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.endpointVal??"",C=d.dataset.copyEndpoint??null;va=null;try{await navigator.clipboard.writeText(v),li=C,Lt=`已复制接入端点：${v}`,te(),window.setTimeout(()=>{li=null,te()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(d=>{d.addEventListener("click",()=>{fl=d.dataset.accFilter??"all",te()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.toggleDeferFloor,C=d.dataset.deferNext==="1";if(!(!v||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!ma(N,i.scope,v)||ct.has(v))){ct.add(v);try{const R=await t.toggleFloorDeferred(v,C);if(Ct)return;if(R.includes(v)!==C)throw new Error("本期范围未确认，请重新读取。");if(C?ht.add(v):ht.delete(v),delete Re[v],await Xa(),Ct)return;const Ce=N.floors.find(Pe=>Pe.id===v)?.name??v;Lt=C?`已将「${Ce}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${Ce}」恢复纳入本期交付范围。`,te()}catch(R){At(R),te()}finally{ct.delete(v)}}})});async function Ra(d){const v={batch:d,meta:null};Dt=v,te();try{if(!ma(N,i.scope,d.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const C=await t.getDeliverySnapshotMeta(d.id);if(C&&(C.batchId!==d.id||C.floorId!==d.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");v.meta=C??{batchId:d.id,floorId:d.floorId,floorName:N.floors.find(R=>R.id===d.floorId)?.name??d.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(C){v.error="交付证据读取失败。"+ia(C)}!Ct&&Dt===v&&te()}e.querySelectorAll("[data-open-snapshot]").forEach(d=>{d.onclick=()=>{const v=ve.find(C=>C.id===d.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(C.floorId));v&&(yt(),Ra(v))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Dt&&Ra(Dt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const v=d.currentTarget,C=v.dataset.signOffDelivery,R=new FormData(v),Ce=String(R.get("signRecipient")??"").trim(),Pe=String(R.get("signNote")??"").trim();if(!Ce){Bt="请填写接收方签收人姓名与部门后再确认签收。",te();return}if(Yn.has(C))return;const Je=Dt;Yn.add(C);try{const kt=Dt?.meta;if(!kt||kt.batchId!==C||!kt.configSignature||!Dt||!yn(sa(),Dt.batch,kt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const qt=await t.signOffDeliveryBatch(C,Ce,Pe,kt.configSignature);if(qt.id!==C||qt.floorId!==kt.floorId||qt.versionTag!==Je?.batch.versionTag||qt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Xa(),Ct||Dt!==Je)return;Bt="",Jt(`交付基线 ${qt.versionTag} 已由「${Ce}」正式签收交付（状态：已交付）。`),await Ra(qt)}catch(kt){!Ct&&Dt===Je&&(Bt=ia(kt),te())}finally{Yn.delete(C)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Xn=!Xn,Bt="",te(),Xn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Xn=!1,qo="",Bt="",te()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",d=>{qo=d.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const v=d.currentTarget,C=v.dataset.confirmRejectDelivery,R=String(new FormData(v).get("rejectReason")??"").trim();if(qo=R,!R){Bt="请填写具体退回整改原因后再确认退回。",te(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Yn.has(C))return;const Ce=Dt;Yn.add(C);try{if(!Dt?.meta||!yn(sa(),Dt.batch,Dt.meta).canSignOff||Dt.batch.id!==C||Dt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(v.inert)return;v.inert=!0;const Pe=Dt.batch,Je=Dt.meta?.configSignature;if(!Je)throw new Error("缺少冻结版本，请刷新交付记录。");const kt=await t.rejectDeliveryBatch(C,R,Je);if(kt.id!==Pe.id||kt.floorId!==Pe.floorId||kt.projectId!==Pe.projectId||kt.versionTag!==Pe.versionTag||kt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Xa(),Ct||Dt!==Ce)return;yt(),Jt(`基线 ${kt.versionTag} 已退回整改（原因：${R}）。`),te()}catch(Pe){!Ct&&Dt===Ce&&(Bt=ia(Pe),te())}finally{Yn.delete(C)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Dt?.meta&&Dc(Dt.batch,Dt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(d=>d.onclick=()=>{xo=d.dataset.progressView==="history"?"history":"checks",te(),e.querySelector(`[data-progress-view="${xo}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(d=>{d.addEventListener("click",async()=>{const v=d.dataset.matrixFloor,C=d.dataset.matrixNav??"device_marking",R=d.dataset.matrixOffline==="1",Ce=G;yt(),B=C,v&&Ma(v),Gt={nav:"acceptance",label:"配置进度",scope:Ce,deviceId:d.dataset.matrixDevice,floorId:v},me=d.dataset.matrixDevice||null,ut=!!me,me&&(lt="binding"),C==="project_config"&&(ie=v?"floor":"overview"),C==="device_list"&&R&&(Qo="offline"),await Ft(),te()})});const Qa=e.querySelector("[data-confirm-freeze]");Qa?.querySelector("[name=freezeNote]")?.addEventListener("input",d=>{di=d.currentTarget.value});async function Al(d){const v=Qa?.dataset.confirmFreeze;if(!Qa||!v||!i.scope.canEditDeployment||!ma(N,i.scope,v)||ss.has(v))return;const C=ci,R=()=>!Ct&&C===ci&&Cn&&v===Co,Ce=String(new FormData(Qa).get("freezeNote")??"").trim();ss.add(v),Qa.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Pe=>{Pe.disabled=!0});try{let Pe;if(d){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Pe=await t.saveDeliveryStageSnapshot(v,Ce||"阶段性施工留档")}else{const Je=Re[v];if(!Je||!go(sa(),v).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Pe=await t.freezeDeliveryBatch(v,Ce||"全层自检通过，正式交付冻结",Je)}if(Ct)return;R()&&(yt(),Jt(d?`已保存阶段留档 ${Pe.versionTag}（已核验 ${Pe.verifiedCount}/${Pe.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Pe.versionTag}（核验 ${Pe.verifiedCount}/${Pe.deviceCount}），可在下方记录中执行「去签收」。`)),B==="acceptance"&&!Cn&&await Xa()}catch(Pe){R()&&(Bt=ia(Pe))}finally{ss.delete(v),!Ct&&(!Cn||Co===v)&&te()}}Qa?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Al(!0)}),Qa?.addEventListener("submit",d=>{d.preventDefault(),Al(!1)})}return F?await us(F):await Yt(),document.addEventListener("keydown",gi),document.addEventListener("click",ms),$a&&(oa="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",te()),()=>{Ct=!0,e.removeEventListener("click",ql),Me?.(),De?.(),O?.remove(),J?.(),J=void 0,Ye?.(),He+=1,ps+=1,ui+=1,document.removeEventListener("keydown",gi),document.removeEventListener("click",ms),jt=Fi(),Vn?.abort(),os?.(),gs?.(),u.destroy()}}const fr="pacom.web.home.list-width",gr=400,io=320,gu=12;function vu(){let e=gr;try{const a=ta.persistent.getItem(fr),n=Number(a);Number.isFinite(n)&&n>=io&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=gr,c=e;const u=r=>{c=Math.max(io,Math.min(i,Math.round(r))),n.style.setProperty("--home-list-width",c+"px"),s.setAttribute("aria-valuenow",String(c)),s.setAttribute("aria-valuetext",c+" 像素")},y=()=>{const r=n.clientWidth;i=Math.max(io,Math.floor(Math.min(r*.7,r-io-gu))),s.setAttribute("aria-valuemin",String(io)),s.setAttribute("aria-valuemax",String(i)),u(l?c:e)};function p(){e=c;try{ta.persistent.setItem(fr,String(e))}catch{}}y(),t=new ResizeObserver(y),t.observe(n),s.addEventListener("pointerdown",r=>{r.button!==0||!r.isPrimary||(l={id:r.pointerId,initial:c,offset:r.clientX-n.getBoundingClientRect().left-c},s.setPointerCapture(r.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",r=>{r.pointerId===l?.id&&u(r.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",r=>{r.pointerId===l?.id&&(u(r.clientX-n.getBoundingClientRect().left-l.offset),c!==l.initial&&p(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),u(e)}),s.addEventListener("keydown",r=>{if(r.altKey||r.ctrlKey||r.metaKey)return;const m=r.shiftKey?32:16,h={ArrowLeft:c-m,ArrowRight:c+m,Home:io,End:i};if(!Object.hasOwn(h,r.key))return;r.preventDefault();const S=c;u(h[r.key]),c!==S&&p()})}}}function vr(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function bu(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function Bs(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function _a(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function br(e){const t=bu(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=Bs(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const hr={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},hu={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},yu=je("chevron-down",12);function ze(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function yr(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function $u(e,t,a){const n=Na(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,c=de=>a.scope.allowedFloorIds.includes(de),u=n.floors.filter(de=>c(de.id)),y=i||n.projects.length<=1&&n.buildings.length<=1&&u.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",p=y!=="floors-only",r=y==="floors-only"&&u.length<=1;let m=ln(),h="devices";const S=vu(),$=$o();let L=!1,g="",b="all",x="all";const f=new URLSearchParams(window.location.hash.split("?")[1]??"");f.get("scope")==="all"&&(m={level:"all-projects"});const W=u.find(de=>de.id===f.get("floor")),O=n.buildings.find(de=>de.id===(W?.buildingId??f.get("building"))),ae=n.projects.find(de=>de.id===f.get("project"));ae&&(m={level:"project",projectId:ae.id}),O&&(m={level:"building",projectId:O.projectId,buildingId:O.id}),W&&O&&(m={level:"floor",projectId:O.projectId,buildingId:O.id,floorId:W.id});const ce=f.get("device"),E=f.get("zone");let V=ce,ee=!!ce,Ie,B=ce||W&&!E?"canvas":"list",$e="control",ie="",G=!1,Be="today",qe="devices";const _=t.mode==="demo",U=new Set,X=new Set;let J=[],Me=[],De=[],Ye=[],oe=null,pe=null,Oe=null,Le=null,F=[],P=0,le="",xe=!1,N="",Ve="",M=!1,Z=0;const ne=new Map,ye=new Map;let se=[],Se=[];function z(de){const Ae=D(de,J,se,Se);Me=Ae.alarms,De=Ae.orders}const q={devices:new Set,alarms:new Set,orders:new Set};function be(de,Ae){const ge=q[de].size;if(!ge)return String(Ae);const we=Re(m).length;return ge>=we?"暂无数据":`${Ae}（已读 ${we-ge}/${we} 层）`}function D(de,Ae,ge,we){return tl(de,a.scope,Ae,ge,we)}let re=1,Fe=0,mt=0,et=!1,ct=null,I=!1;function T(de,Ae){const ge=qa(de);return ge.status==="forbidden"?`当前账号无权查看${Ae}（403）`:`${Ae}加载失败：${ge.detail}`}function H(de,Ae){if(Ae<=1)return{left:50,top:48};if(Ae===2)return de===0?{left:56,top:44}:{left:34,top:60};const ge=Math.min(3,Math.ceil(Math.sqrt(Ae))),we=Math.ceil(Ae/ge),ue=de%ge,w=Math.floor(de/ge),A=ge===1?50:20+60/(ge-1)*ue,Y=we===1?48:24+52/(we-1)*w;return{left:Math.round(A),top:Math.round(Y)}}function K(){return n.zones.filter(de=>!(m.level==="floor"&&de.floorId!==m.floorId||i&&!i.includes(de.id)))}function ve(de){return[...n.floors.filter(ge=>ge.buildingId!==de?!1:y==="floors-only"?a.scope.allowedFloorIds.includes(ge.id):!0)].sort((ge,we)=>yr(we.name)-yr(ge.name))}function _e(de){const Ae=ve(de),ge=Ae.filter(w=>w.kind==="above").sort((w,A)=>w.level-A.level),we=ge.find(w=>!!w.plan),ue=ge.find(w=>w.level===1)??ge[0];return we??ue??Ae.find(w=>!!w.plan)??Ae[0]??null}function Re(de){if(de.level==="floor")return u.filter(Ae=>Ae.id===de.floorId);if(de.level==="building")return ve(de.buildingId).filter(Ae=>c(Ae.id));if(de.level==="project"){const Ae=new Set(n.buildings.filter(ge=>ge.projectId===de.projectId).map(ge=>ge.id));return u.filter(ge=>Ae.has(ge.buildingId))}return u}function Ge(de){if(de.level==="all-projects")return"全部项目";const Ae=n.projects.find(ue=>ue.id===de.projectId);if(de.level==="project")return Ae?.name??"当前项目";const ge=n.buildings.find(ue=>ue.id===de.buildingId);if(de.level==="building")return[Ae?.name,ge?.name].filter(Boolean).join(" ")||"当前楼宇";const we=n.floors.find(ue=>ue.id===de.floorId);return[Ae?.name,ge?.name,we?.name].filter(Boolean).join(" ")||"当前楼层"}function ft(de){const Ae=new Set(ve(de).map(ge=>ge.id));return Me.some(ge=>Ae.has(ge.floorId)&&ge.status==="active")}function ht(de){return Me.some(Ae=>Ae.floorId===de&&Ae.status==="active")}function pt(de){const Ae=n.projects[0];if(!Ae)return{level:"all-projects"};let ge=de;if(ge.level==="floor"){const we=ge.floorId,ue=n.floors.find(A=>A.id===we&&c(A.id)),w=ue?n.buildings.find(A=>A.id===ue.buildingId):null;ue&&w?ge={level:"floor",projectId:w.projectId,buildingId:w.id,floorId:ue.id}:ge={level:"all-projects"}}else if(ge.level==="building"){const we=ge.buildingId,ue=n.buildings.find(w=>w.id===we);ue?ge={level:"building",projectId:ue.projectId,buildingId:ue.id}:ge={level:"all-projects"}}else if(ge.level==="project"){const we=ge.projectId;n.projects.find(w=>w.id===we)||(ge={level:"all-projects"})}if(de.level!=="all-projects"&&ge.level==="all-projects"&&n.projects.length===1){const we=y==="floors-only"?u[0]:void 0;return we?{level:"floor",projectId:Ae.id,buildingId:we.buildingId,floorId:we.id}:{level:"project",projectId:Ae.id}}return ge}async function He(de,Ae="navigation"){const ge=Ae==="initial";Ae!=="picker"&&(L=!1);const we=++P;if(n.projects.length===0){m={level:"all-projects"},ka(m),J=[],Me=[],De=[],Ye=[],pe=null,Oe=null,Le=null,F=[],Ze();return}const ue=pt(de),[w,A=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ge&&typeof history<"u"&&w==="home"){const Y=vr(m),he=vr(ue);if(Y!==he){const ke=new URLSearchParams(A);if(!["scope","project","building","floor"].some(Ne=>ke.has(Ne))){for(const[Ne,ot]of new URLSearchParams(Y.slice(Y.indexOf("?")+1)))ke.set(Ne,ot);history.replaceState(history.state,"","#home?"+ke)}history.pushState(history.state,"",he)}}if(g="",b="all",Ie=void 0,le="",M=!1,et=!1,oe=null,ne.clear(),se=[],Se=[],N="",Ve="",Object.values(q).forEach(Y=>Y.clear()),J=[],Me=[],De=[],V=ge?ce:null,ee=!1,xe=!0,m=ue,ka(ue),pe=null,Oe=null,Le=null,F=[],Ye=[],ie="",x=ge&&E?E:"all",G=!1,X.clear(),re=1,Fe=0,mt=0,ct&&(ct(),ct=null),Ze(),m.level==="floor"){const Y=m.floorId,[he,ke,Ne,ot]=await Promise.allSettled([t.getFloorDevices(Y),t.listAlarms(Y),t.listWorkOrders(Y),t.listFloorDocs?t.listFloorDocs(Y):Promise.resolve([])]);if(I||we!==P||m.level!=="floor"||m.floorId!==Y)return;he.status==="fulfilled"?(J=Da(he.value,Y,a.scope),le=Y):(J=[],V=null,ee=!1,q.devices.add(Y),pe=T(he.reason,"该楼层设备")),ke.status==="fulfilled"?se=ke.value:(Me=[],q.alarms.add(Y),Oe=T(ke.reason,"该楼层告警")),Ne.status==="fulfilled"?Se=Ne.value:(De=[],q.orders.add(Y),Le=T(Ne.reason,"该楼层工单")),z(Y),i&&he.status==="rejected"&&(q.alarms.add(Y),q.orders.add(Y)),Ye=ot.status==="fulfilled"?ot.value:[],Ve=ot.status==="rejected"?T(ot.reason,"楼层文档"):"",pe||(J.some(me=>me.id===V)?ge&&ce&&(ee=!0,B="canvas"):(V=J[1]?.id??J[0]?.id??null,ee=!1));const dt=()=>!I&&we===P,ut={device:0,alarm:0,receipt:0,order:0},lt=async me=>{if(!dt())return;const nt=me.type==="control.receipt.updated"?"receipt":me.type==="alarm.changed"?"alarm":me.type==="telemetry.updated"||me.type==="device.connectivity"?"device":null;if(!nt)return;const at=me.type==="control.receipt.updated"?ne.get(me.batchId):void 0;if(nt==="receipt"&&(!at||at.complete))return;const St=at?++at.revision:++ut[nt],$t=()=>dt()&&(at?at.revision:ut[nt])===St;try{if(me.type==="control.receipt.updated"){const _t=await t.getControlBatch(me.batchId);$t()&&at&&_t.batchId===me.batchId&&Et(_t,at)}else if(nt==="device"){const _t=await t.getFloorDevices(Y);if(!$t())return;J=Da(_t,Y,a.scope),le=Y,q.devices.delete(Y),pe=null,i&&(Oe||q.alarms.delete(Y),Le||q.orders.delete(Y)),z(Y)}else{const _t=await t.listAlarms(Y);if(!$t())return;se=_t,z(Y),Oe=null,(!i||!pe)&&q.alarms.delete(Y)}}catch(_t){if(!$t())return;nt==="device"?(J=[],le="",ee=!1,i&&(Me=[],De=[],q.alarms.add(Y),q.orders.add(Y)),q.devices.add(Y),pe=T(_t,"该楼层设备")):nt==="alarm"?(se=[],z(Y),q.alarms.add(Y),Oe=T(_t,"该楼层告警")):N=T(_t,"控制回执")}$t()&&Zt()};ct=t.subscribeFloorEvents(Y,lt,async()=>{if(!dt())return;et=!1;const[me,nt,at]=[++ut.device,++ut.alarm,++ut.order],St=[...ne.keys()].map(Za=>wt(Za,we)),[$t,_t,ga]=await Promise.allSettled([t.getFloorDevices(Y),t.listAlarms(Y),t.listWorkOrders(Y)]);dt()&&(me===ut.device&&(J=$t.status==="fulfilled"?Da($t.value,Y,a.scope):[],le=$t.status==="fulfilled"?Y:"",pe=$t.status==="rejected"?T($t.reason,"该楼层设备"):null,pe?q.devices.add(Y):q.devices.delete(Y)),nt===ut.alarm&&(se=_t.status==="fulfilled"?_t.value:[],Oe=_t.status==="rejected"?T(_t.reason,"该楼层告警"):null),at===ut.order&&(Se=ga.status==="fulfilled"?ga.value:[],Le=ga.status==="rejected"?T(ga.reason,"该楼层工单"):null),Oe||i&&pe?q.alarms.add(Y):q.alarms.delete(Y),Le||i&&pe?q.orders.add(Y):q.orders.delete(Y),z(Y),Zt(),await Promise.all(St))},()=>{dt()&&(et=!0,Zt())})}else{ee=!1;const Y=Re(m);if(Y.length===0)J=[],Me=[],De=[];else{const he=[],ke=[],Ne=[],ot=[];for(let dt=0;dt<Y.length;dt+=4){const ut=await Promise.all(Y.slice(dt,dt+4).map(async lt=>{const[me,nt,at]=await Promise.allSettled([t.getFloorDevices(lt.id),t.listAlarms(lt.id),t.listWorkOrders(lt.id)]);return{fl:lt,dRes:me,aRes:nt,wRes:at}}));if(we!==P)return;for(const{fl:lt,dRes:me,aRes:nt,wRes:at}of ut){const $t=[n.buildings.find(ga=>ga.id===lt.buildingId)?.name??"",lt.name].filter(Boolean).join(" ")||lt.id,_t=D(lt.id,me.status==="fulfilled"?me.value:[],nt.status==="fulfilled"?nt.value:[],at.status==="fulfilled"?at.value:[]);i&&me.status==="rejected"&&(q.alarms.add(lt.id),q.orders.add(lt.id)),me.status==="fulfilled"?he.push(...Da(me.value,lt.id,a.scope)):(q.devices.add(lt.id),ot.push(`${$t} 设备：${T(me.reason,"设备")}`)),nt.status==="fulfilled"?ke.push(..._t.alarms):(q.alarms.add(lt.id),ot.push(`${$t} 告警：${T(nt.reason,"告警")}`)),at.status==="fulfilled"?Ne.push(..._t.orders):(q.orders.add(lt.id),ot.push(`${$t} 工单：${T(at.reason,"工单")}`))}}if(we!==P)return;J=he,Me=ke,De=Ne,F=ot}}xe=!1,Ze()}function zt(de){return de?n.zones.find(Ae=>Ae.id===de)?.name??de:"未分配逻辑区"}function Ht(){const de=g.trim().toLowerCase();return J.filter(Ae=>x!=="all"&&Ae.logicalZoneId!==x||b!=="all"&&Ae.category!==b?!1:de?Ae.name.toLowerCase().includes(de)||Ae.id.toLowerCase().includes(de)||zt(Ae.logicalZoneId).toLowerCase().includes(de):!0)}async function wt(de,Ae){const ge=ne.get(de);if(!ge||ge.complete)return;const we=++ge.revision,ue=()=>!I&&Ae===P&&ge.revision===we;try{const w=await t.getControlBatch(de);if(!ue())return;if(w.batchId!==de)throw new Error("回执批次不匹配。");Et(w,ge)}catch(w){ue()&&(N=T(w,"控制回执"))}ue()&&Zt()}function Et(de,Ae){if(m.level!=="floor"||de.floorId!==m.floorId)throw new Error("回执范围不一致，请重新核对。");const ge=new Set(de.receipts.map(we=>we.deviceId));if(ge.size!==de.receipts.length||de.receipts.some(we=>!Ae.ids.has(we.deviceId)||we.command!==Ae.command||we.targetValue!==Ae.value))throw new Error("控制回执与下发对象不一致。");Ae.complete=ge.size===Ae.ids.size&&de.receipts.every(we=>["verified_success","rejected","timeout","failed"].includes(we.status)),(!oe||(ne.get(oe.batchId)?.sequence??0)<=Ae.sequence)&&(oe=de,Ae.sequence===Z&&(N=Ae.complete?"":"已提交，等待逐设备回执。"));for(const we of de.receipts)we.status!=="verified_success"||!J.some(ue=>ue.id===we.deviceId)||(ye.get(we.deviceId)??0)>Ae.sequence||(ye.set(we.deviceId,Ae.sequence),we.command==="device.restore_auto"?U.delete(we.deviceId):U.add(we.deviceId))}async function Wt(de,Ae,ge){if(I||M||m.level!=="floor"||le!==m.floorId||!s||!de.length)return;const we=[...new Set(de)];if(we.map(Y=>J.find(he=>he.floorId===le&&he.id===Y)).some(Y=>!Y||!_a(Y,Ae))){N="所选设备未全部开放此控制项。",Zt();return}const w=P,A={sequence:++Z,ids:new Set(we),command:Ae,value:ge,revision:0,complete:!1};M=!0,N="正在提交设备控制…",Zt();try{const Y=await t.dispatchControlBatch({floorId:le,idempotencyKey:crypto.randomUUID(),targets:we.map(he=>({deviceId:he,command:Ae,targetValue:ge}))});if(I||w!==P)return;if(!Y.batchId)throw new Error("缺少控制批次号。");Et(Y,A),ne.set(Y.batchId,A),A.complete||wt(Y.batchId,w)}catch(Y){if(I||w!==P)return;N=Y instanceof Error?`控制未确认：${Y.message}`:"控制未确认，请核对设备状态。"}finally{!I&&w===P&&(M=!1,Zt())}}function Zt(){if(Os(e,Zt))return;const de=document.activeElement,Ae=de?.dataset?.role,ge=de&&"selectionStart"in de?de.selectionStart:null,we=de&&"selectionEnd"in de?de.selectionEnd:null,ue=e.querySelector(".pacom-list")?.scrollTop??0;Ze();const w=e.querySelector(".pacom-list");if(w&&(w.scrollTop=ue),Ae==="search"||Ae==="space-search"){const A=e.querySelector(`[data-role="${Ae}"]`);A&&(A.focus(),ge!==null&&we!==null&&A.setSelectionRange(ge,we))}}function ra(){const de=e.querySelector('[data-role="canvas-viewport"]');de&&(de.style.transform=`translate(${Fe}px, ${mt}px) scale(${re})`);const Ae=e.querySelector('[data-role="zoom-label"]');Ae&&(Ae.textContent=`${Math.round(re*100)}%`)}function ca(de,Ae){return`<div class="pacom-directory-empty"><span>${Ae?"没有匹配的":"暂无"}${de}</span>${Ae?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function rn(){const de=m;if(de.level==="all-projects"){const we=g.trim().toLowerCase(),ue=n.projects.filter(w=>!we||w.name.toLowerCase().includes(we));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${ue.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${ue.map(w=>{const A=n.buildings.filter(Y=>Y.projectId===w.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${ze(w.id)}">
                  <div>
                    <div class="pacom-row-title">${ze(w.name)}</div>
                    <div class="pacom-row-sub">${ze(w.city??"")} ｜ 楼宇数量 ${A}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${ue.length?"":ca("项目",!!we)}
        </div>
      `}if(de.level==="project"){const we=g.trim().toLowerCase(),ue=n.buildings.filter(w=>w.projectId===de.projectId&&(!we||w.name.toLowerCase().includes(we)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${ue.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${ue.map(w=>{const A=new Set(ve(w.id).map(ot=>ot.id)),Y=J.filter(ot=>A.has(ot.floorId)),he=Y.filter(ot=>ot.connectivity==="online").length,ke=ft(w.id),Ne=Y.length?Math.round(he/Y.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${ze(w.projectId)}:${ze(w.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ke?"pacom-dot--warning":he>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ze(w.name)}</div>
                      <div class="pacom-row-sub">地上 ${w.aboveFloors} 层 ｜ ${w.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Ne!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Ne!==null?`在线 ${Ne}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${ue.length?"":ca("楼宇",!!we)}
        </div>
      `}if(de.level==="building"){const we=g.trim().toLowerCase(),ue=ve(de.buildingId).filter(A=>!we||A.name.toLowerCase().includes(we)),w=n.buildings.find(A=>A.id===de.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${ze(w?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${ue.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${ue.map(A=>{const Y=c(A.id),he=Me.filter(ke=>ke.floorId===A.id&&ke.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${Y?"":"opacity:0.6;"}" data-nav-scope="floor:${ze(de.projectId)}:${ze(de.buildingId)}:${ze(A.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${he>0?"pacom-dot--warning":A.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ze(w?.name??"")} ${ze(A.name)}</div>
                      <div class="pacom-row-sub">${A.plan?"2D 平面控图就绪":"暂未上传平面图"}${he>0?` ｜ ${he} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Y&&A.plan?"pacom-badge--online":"pacom-badge--neutral"}">${Y?A.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${ue.length?"":ca("楼层",!!we)}
        </div>
      `}if(h==="devices"){const we=Ht(),ue=K(),w=J.filter(A=>X.has(A.id)&&_a(A,"lighting.power")).map(A=>A.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${b==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${b==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${b==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${b==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${b==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${we.length} 台${s&&w.length?` ｜ 已选 ${w.length}`:""}</span>
          </div>
          ${ue.length>0&&!pe?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${x==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${ue.map(A=>`<button type="button" class="pacom-zone-pill ${x===A.id?"is-active":""}" data-filter-zone="${ze(A.id)}">${ze(A.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${pe?`<div class="pacom-alert-banner">${ze(pe)}</div>`:we.length===0?ca("设备",!!g.trim()):we.map(A=>{const Y=A.id===V&&ee,he=X.has(A.id),ke=Aa(A.connectivity,!!A.hardwareBinding),Ne=A.connectivity!=="online"?ke.label:A.category==="lighting"?`${A.telemetry.dimming?.value??"--"}%`:A.category==="hvac"?`${A.telemetry.setpoint?.value??"--"}°C`:A.category==="sensor"?`${A.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${Y?"is-selected":""}">
                          ${s&&_a(A,"lighting.power")?`<input type="checkbox" name="devCheck-${ze(A.id)}" data-check-device="${ze(A.id)}" ${he?"checked":""} aria-label="勾选 ${ze(A.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${ze(A.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${ze(A.name)}</span>
                              <span class="pacom-row-sub">${ze(zt(A.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${ze(hr[A.category])}</span>
                            </span>
                            <span class="pacom-badge ${ke.cls}">
                              <span class="pacom-dot ${ke.dot}"></span>${ze(Ne)}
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
      `}const Ae=g.trim().toLowerCase();if(h==="zones"){const we=K().filter(w=>w.name.toLowerCase().includes(Ae)),ue={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${we.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${we.map(w=>{const A=J.filter(ot=>ot.logicalZoneId===w.id),Y=A.filter(ot=>ot.connectivity==="online").length,he=A.filter(ot=>ot.category==="lighting"||ot.category==="hvac").length,ke=x===w.id,Ne=ue[w.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${ke?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${ze(ke?"all":w.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${ze(w.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${Y}/${A.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Ne.temp} ｜ ${Ne.occ}</div>
                  ${he>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${ze(w.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${ze(w.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${we.length?"":ca("功能区",!!Ae)}
        </div>
      `}const ge=Me.filter(we=>(we.title+" "+we.message).toLowerCase().includes(Ae));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ge.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Oe?`<div class="pacom-alert-banner">${ze(Oe)}</div>`:ge.length===0?ca("告警",!!Ae):ge.map(we=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${ze(we.title)}</strong>
                      <span class="pacom-badge ${we.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${we.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${ze(we.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${ze(we.deviceId)}">定位设备</button>
                      ${we.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${ze(we.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Vt(de){const Ae=m,ge=K().length,we=Ae.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[h]:Ae.level==="building"?"搜索楼层…":Ae.level==="project"?"搜索楼宇…":"搜索项目…",ue=Ae.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",be("devices",J.length)],["zones","区域",ge],["alarms","告警",be("alarms",de)]].map(([w,A,Y])=>`<button type="button" class="pacom-tab" aria-pressed="${h===w}" data-hud-tab="${w}">${A} ${Y}</button>`).join("")}
        </div>`:(Ae.level==="project"||Ae.level==="building")&&de>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${be("alarms",de)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${je("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${we}" value="${ze(g)}" aria-label="${we}" />
          </label>
          ${ue}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${rn()}</div>
      </aside>
    `}function cn(de){if(r||m.level!=="building"&&m.level!=="floor")return"";const Ae=m.buildingId,ge=m.projectId,we=ve(Ae);return!p&&we.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${p?`<button type="button" class="pacom-elev-item ${m.level==="building"?"is-active":""}" data-nav-scope="building:${ze(ge)}:${ze(Ae)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${we.map(ue=>{const w=c(ue.id),A=m.level==="floor"&&m.floorId===ue.id,Y=Me.filter(ke=>ke.floorId===ue.id&&ke.status==="active").length,he=Y>0;return`
              <button type="button" class="pacom-elev-item ${A?"is-active":""} ${w?"":"is-locked"}"
                data-nav-scope="floor:${ze(ge)}:${ze(Ae)}:${ze(ue.id)}"
                title="${ze(ue.name)}${w?he?` ｜ ${Y} 条告警`:"":"（无权限）"}">
                ${he?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${ze(ue.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Ta(de,Ae){const ge=m;if(ge.level==="floor")return pe?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${je("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(re*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${je("plus",14)}</button>
        </div>
      `;const we=J.length>0?Math.round(de/J.length*100):null,ue=_?ge.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",w=_?"96.2%":"暂无数据",A=_?String(Math.round(96.2*.45+93.6*.35+(we??100)*.2)):we!==null?`${we}%`:"暂无数据",Y=_?"健康":"在线率",he=ge.level==="building"?_e(ge.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${we!==null&&we>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${Y} <strong>${A}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${w}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${ue}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Ae>0||q.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${be("alarms",Ae)}</strong></span>
        </button>
        ${ge.level==="building"&&he?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${ze(ge.projectId)}:${ze(ge.buildingId)}:${ze(he.id)}">进入 ${ze(he.name)} 平面图 →</button>`:""}
      </div>
    `}function Pt(de,Ae){const ge=m;if(ge.level==="all-projects")return`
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
            ${n.projects.map((A,Y)=>{const he=new Set(n.buildings.filter(me=>me.projectId===A.id).map(me=>me.id)),ke=new Set(n.floors.filter(me=>he.has(me.buildingId)).map(me=>me.id)),Ne=J.filter(me=>ke.has(me.floorId)),ot=Ne.filter(me=>me.connectivity==="online").length,dt=Me.filter(me=>ke.has(me.floorId)&&me.status==="active").length,ut=[...ke].some(me=>q.devices.has(me))?"设备数据不完整":Ne.length>0?`在线 ${Math.round(ot/Ne.length*100)}%${dt>0?` ｜ 告警 ${dt}`:""}`:"暂无设备",lt=H(Y,n.projects.length);return`
                <button type="button" class="pacom-pin ${Y===0?"is-selected":""}" style="left:${lt.left}%; top:${lt.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${ze(A.id)}">
                  <span class="pacom-dot ${dt>0||[...ke].some(me=>q.alarms.has(me)||q.devices.has(me))?"pacom-dot--warning":ot>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${ze(A.name)} ｜ ${ut}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ge.level==="project"){const A=n.projects.find(ke=>ke.id===ge.projectId)??n.projects[0],Y=n.buildings.filter(ke=>!A||ke.projectId===A.id),he=Y.map((ke,Ne)=>{const ot=new Set(ve(ke.id).map(at=>at.id)),dt=J.filter(at=>ot.has(at.floorId)),ut=dt.filter(at=>at.connectivity==="online").length,lt=Me.filter(at=>ot.has(at.floorId)&&at.status==="active").length,me=[...ot].some(at=>q.devices.has(at))?"设备数据不完整":dt.length>0?`在线 ${Math.round(ut/dt.length*100)}%${lt>0?` ｜ 告警 ${lt}`:""}`:"暂无设备",nt=H(Ne,Y.length);return`
            <button type="button" class="pacom-pin ${Ne===0?"is-selected":""}" style="left:${nt.left}%; top:${nt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${ze(ke.projectId)}:${ze(ke.id)}">
              <span class="pacom-dot ${lt>0||[...ot].some(at=>q.alarms.has(at)||q.devices.has(at))?"pacom-dot--warning":ut>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${ze(ke.name)} ｜ ${me}</span>
            </button>`}).join("");return A?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${ze(A.imageUrl)}" alt="${ze(A.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${he}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${je("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${ze(A?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传项目俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Y.map(ke=>`<button type="button" class="pacom-btn" data-nav-scope="building:${ze(ke.projectId)}:${ze(ke.id)}">${ze(ke.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ge.level==="building"){const A=n.buildings.find(dt=>dt.id===ge.buildingId),Y=_e(ge.buildingId),he=ve(ge.buildingId);if(!A?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${je("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${ze(A?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${he.slice(0,6).map(dt=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${ze(ge.projectId)}:${ze(ge.buildingId)}:${ze(dt.id)}">${ze(dt.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const ke=Y?J.filter(dt=>dt.floorId===Y.id):[],Ne=ke.filter(dt=>dt.connectivity==="online").length,ot=Y&&q.devices.has(Y.id)?"设备数据不完整":ke.length>0?`在线 ${Ne}/${ke.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${ze(A.imageUrl)}" alt="${ze(A.name)} 整栋实景图" style="max-height:74vh;" />
            ${Y?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${ze(ge.projectId)}:${ze(ge.buildingId)}:${ze(Y.id)}">
                    <span class="pacom-dot ${ht(Y.id)||q.devices.has(Y.id)||q.alarms.has(Y.id)?"pacom-dot--warning":Ne>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${ze(A.name)} ${ze(Y.name)} ｜ ${ot}</span>
                  </button>`:""}
          </div>
        </div>
      `}const we=n.floors.find(A=>A.id===ge.floorId),ue=n.buildings.find(A=>A.id===ge.buildingId),w=K();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${pe?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${ze(pe)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:we?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Fe}px, ${mt}px) scale(${re});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${ze(we.plan.imageUrl)}" alt="${ze(ue?.name??"楼宇")} ${ze(we.name)} 平面图" />
                  ${Qs(we,w,{selectedId:x,action:"filter-zone",detail:A=>{if(qe==="devices")return"";const Y=J.filter(ke=>ke.floorId===we.id&&ke.logicalZoneId===A.id).map(ke=>ke.telemetry[qe]).filter(ke=>ke&&!ke.stale);if(qe==="temp"){const ke=Y.flatMap(Ne=>typeof Ne.value=="number"&&Ne.unit==="°C"?[Ne.value]:[]);return ke.length?`${(ke.reduce((Ne,ot)=>Ne+ot,0)/ke.length).toFixed(1)} °C`:"暂无温度数据"}const he=Y.flatMap(ke=>typeof ke.value=="boolean"?[ke.value]:[]);return he.length?he.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${J.filter(A=>A.planPoint).map(A=>{const Y=Me.some(dt=>dt.deviceId===A.id&&dt.status==="active"),he=h==="alarms",ke=x!=="all"&&A.logicalZoneId!==x||he&&!Y,Ne=he&&Y?"background:var(--pacom-status-critical);":"",ot=A.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${A.id===V&&ee?"is-selected":""} ${A.connectivity==="offline"?"pacom-pin--offline":""} ${ke?"pacom-pin--dimmed":""}"
                          style="left:${(A.planPoint.x*100).toFixed(2)}%; top:${ot.toFixed(2)}%; ${Ne}"
                          data-pin-device="${ze(A.id)}" title="${ze(A.name)}">
                          <span class="pacom-dot ${Y?"pacom-dot--critical":Aa(A.connectivity,!!A.hardwareBinding).dot}"></span>
                          <span>${ze(br(A))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${je("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${ze(ue?.name??"")} ${ze(we?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(we?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function da(){if(m.level!=="floor"||!ee)return"";const de=J.find(me=>me.id===V);if(!de)return"";const Ae=de.category==="lighting",ge=de.category==="hvac",we=Bs(de,"dimming"),ue=typeof we=="number"?we:50,w=Bs(de,"setpoint"),A=typeof w=="number"?w:24,Y=U.has(de.id),he=Me.filter(me=>me.deviceId===de.id&&me.status==="active"),ke=De.filter(me=>me.deviceId===de.id&&me.status!=="closed"),Ne=de.hardwareBinding?.gatewayId,ot=Ne?J.find(me=>me.id===Ne)?.name??`已绑定网关（${Ne}，详情不可见）`:"未绑定上游网关",dt=Ye,ut=Aa(de.connectivity,!!de.hardwareBinding),lt=_?Ae?[{label:"当前开关",value:ue>0?"开启":"关闭"},{label:"当前亮度",value:`${ue}%`},{label:"实时功率",value:ue>0?`${Math.round(ue*1.4)} W`:"0 W"},{label:"运行模式",value:Y?"人工覆盖":"自动策略"}]:ge?[{label:"室内温度",value:`${de.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${A.toFixed(1)}°C`},{label:"运行工况",value:de.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:Y?"人工覆盖":"自动策略"}]:de.category==="sensor"?[{label:"实时温度",value:`${de.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${de.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${de.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:de.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:de.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:de.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:de.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:de.connectivity==="online"?"18 ms":"--"}]:Object.values(de.telemetry).map(me=>({label:me.label||me.key,value:Bs(de,me.key)===null?"暂无数据":`${me.value}${me.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${ze(de.name)}</h2>
            <div class="pacom-row-sub">${ze(zt(de.logicalZoneId))} ｜ ${ze(hr[de.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${ut.cls}">
              ${ut.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${je("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${$e==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${$e==="trend"}" data-drawer-tab="trend">趋势与告警${he.length>0?` (${he.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${$e==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${$e==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${lt.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${lt.map(me=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${ze(me.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${ze(me.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ge&&_?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${de.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${ze(de.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${de.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${de.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${de.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${de.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${A.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Ae||ge?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${Y&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${ze(de.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${de.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Ae?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&_a(de,"lighting.power")&&!M?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&_a(de,"lighting.power")&&!M?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${we===null&&!_?"待选择":`${ue}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${ue}" data-ctrl-slider="lighting.dimming" ${s&&_a(de,"lighting.dimming")&&!M?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&_a(de,"hvac.power")&&!M?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&_a(de,"hvac.power")&&!M?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${A-.5}" ${s&&_a(de,"hvac.setpoint")&&typeof w=="number"&&!M?"":"disabled"}>-0.5°C</button>
                        <strong>${A.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${A+.5}" ${s&&_a(de,"hvac.setpoint")&&typeof w=="number"&&!M?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${oe?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${ze(oe.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${oe.receipts.map(me=>{const nt=hu[me.status]??{text:me.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${ze(me.deviceId)}</strong> ｜ ${ze(me.command)} → ${ze(me.targetValue)}</div>
                              ${me.errorMessage?`<div style="color:var(--pacom-status-critical);">${ze(me.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${nt.badge}">${nt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:$e==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Ae?"亮度 %":ge?"温度 °C":de.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${ze(de.id)}">查看完整时序 →</button>
                </div>
                ${_?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${de.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Ae?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ge?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${he.length===0&&ke.length===0?`<div class="pacom-row-sub">${Oe||Le?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${he.map(me=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ze(me.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(me.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${ke.map(me=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${ze(me.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(me.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${ze(ot)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${ze(br(de))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${ze(zt(de.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${ie?`<div class="pacom-info-banner">${ze(ie)}</div>`:""}
                ${dt.length===0?`<div class="pacom-row-sub">${Ve?ze(Ve):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:dt.map(me=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${ze(me.name)}">${ze(me.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${ze(me.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${je("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${ze(de.id)}</code> ｜ v${de.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${de.planPoint?`x=${de.planPoint.x.toFixed(2)}, y=${de.planPoint.y.toFixed(2)} (图 v${de.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${de.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${de.hardwareBinding?`${de.hardwareBinding.protocol.toUpperCase()} ｜ ${de.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function ya(de,Ae){const ge=Be==="week",we=J.flatMap(w=>{const A=w.telemetry.temp;return w.connectivity==="online"&&A&&!A.stale&&(!A.unit||["°C","℃","C"].includes(A.unit))&&typeof A.value=="number"&&Number.isFinite(A.value)?[A.value]:[]}),ue=we.length?`${Number((we.reduce((w,A)=>w+A,0)/we.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ge,periodTitle:ge?"本周运行汇总简报":"今日值班晨报",filename:ge?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:_?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ge?"本周累计节能":"昨日能耗偏差",energyValue:_?ge?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:ue,onlineDisplay:be("devices",`${de}/${J.length}`),alarmDisplay:be("alarms",Ae),offlineCount:be("devices",J.filter(w=>w.connectivity==="offline").length),overrideCount:J.filter(w=>U.has(w.id)).length,openWorkOrderCount:be("orders",De.filter(w=>w.status!=="closed").length)}}function $a(de,Ae){if(!G)return"";const ge=ya(de,Ae),we=Me.filter(ue=>ue.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${ze(Ge(m))} ${ge.periodTitle}</strong>
            <div class="pacom-row-sub">${ze(ge.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!ge.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${ge.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${je("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ge.energyLabel}</span><strong style="color:${_?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${ze(ge.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${ze(ge.tempDisplay)} ｜ ${ge.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ge.alarmDisplay} 告警 ｜ ${ge.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ge.overrideCount} 覆盖 ｜ ${ge.openWorkOrderCount} 工单</strong></div>
        </div>
        ${we.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${we.map(ue=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ze(ue.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(ue.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function Ze(){if(Os(e,Ze)||L&&$.deferWhileComposing(Ze))return;if(S.disconnect(),xe){Ha(e,"home",{scrollContext:[m],body:`<div class="pacom-workspace-tools">${$.render({placement:"content",tree:n,session:a,scope:m,isOpen:L})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),gt();return}if(n.projects.length===0){const w=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Ha(e,"home",{scrollContext:[m],body:xn(w,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const de=Me.filter(w=>w.status==="active").length,Ae=J.filter(w=>w.connectivity==="online").length,ge=ya(Ae,de),we=[];Oe&&we.push(Oe),Le&&we.push(Le),F.length>0&&we.push(...F);const ue=ge.tempDisplay!=="暂无数据"?`${ge.onlineDisplay} 在线 ｜ ${ge.tempDisplay} ｜ 简报`:`${ge.onlineDisplay} 在线 ｜ 简报`;Ha(e,"home",{scrollContext:[m],body:`
          <div class="pacom-workspace-tools">
            ${$.render({placement:"content",tree:n,session:a,scope:m,alarmFloorIds:Array.from(new Set(Me.filter(w=>w.status==="active").map(w=>w.floorId))),isOpen:L})}
            <div class="pacom-workspace-actions">
              ${pe?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${G}" title="点击查看运行简报">
                      <span class="pacom-dot ${we.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${ze(ue)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${yu}</span>
                    </button>`}
            </div>
            ${$a(Ae,de)}
          </div>

        ${et?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${N?`<p class="pacom-info-banner" role="status">${ze(N)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${B==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${B==="canvas"}">${m.level==="floor"?"楼层图":m.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${B}">
          ${Vt(de)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${we.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${ze(we.slice(0,3).join("；"))}${we.length>3?` 等 ${we.length} 项`:""}
                </div>`:""}
          ${Pt()}
          ${cn()}
          ${Ta(Ae,de)}
          ${da()}
          </section>
        </div>
    `}),Va()}function gt(){$.bind(e,{onToggle:()=>{L=!L,L&&(G=!1),Ze(),L&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{L=!1},onPick:de=>{He(de,"picker")}})}function tt(){ee=!1,Ie&&(B=Ie.pane),Ze();const de=e.querySelector(".pacom-list");de&&Ie&&(de.scrollTop=Ie.scrollTop);const Ae=Ie?.attribute??"data-pin-device",ge=Ie?.value??V,we=[...e.querySelectorAll("["+Ae+"]")].find(w=>w.getAttribute(Ae)===ge),ue=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(we?.getClientRects().length?we:ue)?.focus({preventScroll:!0}),Ie=void 0}function Va(){gt(),e.querySelectorAll("[data-nav-scope]").forEach(ue=>{ue.addEventListener("click",w=>{if(w.stopPropagation(),ue.dataset.navScope){const A=al(ue.dataset.navScope);A.level==="floor"&&(B="canvas"),He(A)}})}),S.bind(e),e.querySelectorAll("[data-home-pane]").forEach(ue=>{ue.addEventListener("click",()=>{B=ue.dataset.homePane==="canvas"?"canvas":"list",Ze(),e.querySelector(`[data-home-pane="${B}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(ue=>{ue.addEventListener("click",()=>{h=ue.dataset.hudTab,g="",Ze(),e.querySelector(`[data-hud-tab="${h}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{g="",Ze(),e.querySelector('[data-role="search"]')?.focus()});const de=e.querySelector('[data-role="search"]');nn(de,ue=>{g=ue.currentTarget.value,Zt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",ue=>{b=ue.currentTarget.value,Ze()}),e.querySelectorAll("[data-filter-zone]").forEach(ue=>{ue.addEventListener("click",w=>{w.stopPropagation(),x=ue.dataset.filterZone??"all",Ze()})});for(const ue of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+ue+"]").forEach(w=>{w.addEventListener("click",A=>{const Y=w.getAttribute(ue);!Y||!J.some(he=>he.id===Y)||(A.stopPropagation(),Ie={attribute:ue,value:Y,pane:ue==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},V=Y,ee=!0,B="canvas",L=!1,G=!1,Ze(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(ue=>{ue.addEventListener("change",()=>{const w=ue.dataset.checkDevice;w&&(ue.checked&&J.some(A=>A.id===w&&_a(A,"lighting.power"))?X.add(w):X.delete(w),Ze(),[...e.querySelectorAll("[data-check-device]")].find(A=>A.dataset.checkDevice===w)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",tt),e.querySelectorAll("[data-drawer-tab]").forEach(ue=>{ue.addEventListener("click",()=>{$e=ue.dataset.drawerTab??"control",ie="",Ze()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(ue=>{ue.addEventListener("click",async()=>{const w=ue.dataset.drawerDocId??"",A=Ye.find(Ne=>Ne.id===w);if(!A)return;const Y=P,he=V,ke=()=>!I&&Y===P&&ee&&$e==="profile"&&V===he;try{const Ne=await xc(t,A);if(!ke())return;kc(A.name,Ne.blob),ie="已下载「"+A.name+"」。"}catch(Ne){if(!ke())return;ie="附件读取失败。"+(Ne instanceof Error?Ne.message:String(Ne))}Ze()})}),e.querySelectorAll("[data-briefing-period]").forEach(ue=>{ue.addEventListener("click",()=>{Be=ue.dataset.briefingPeriod??"today",Ze()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(ue=>{ue.addEventListener("click",()=>{const w=ue.dataset.goAlarmId??"",A=Me.find(Y=>Y.id===w)?.floorId;window.location.hash=w&&A?"#alarms?"+new URLSearchParams({alarm:w,floor:A}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(ue=>{ue.addEventListener("click",()=>{const w=ue.dataset.goWoId??"",A=De.find(Y=>Y.id===w)?.floorId;window.location.hash=w&&A?"#alarms?"+new URLSearchParams({wo:w,floor:A}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",ue=>{const w=ue.currentTarget.dataset.releaseOverride;w&&Wt([w],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(ue=>{ue.addEventListener("click",w=>{w.stopPropagation();const A=ue.dataset.zonePower,Y=ue.dataset.zoneVal==="true";if(!A)return;const he=J.filter(Ne=>Ne.logicalZoneId===A&&Ne.category==="lighting").map(Ne=>Ne.id),ke=J.filter(Ne=>Ne.logicalZoneId===A&&Ne.category==="hvac").map(Ne=>Ne.id);he.length?Wt(he,"lighting.power",Y):ke.length&&Wt(ke,"hvac.power",Y)})}),e.querySelectorAll("[data-go-alarms]").forEach(ue=>{ue.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(ue=>{ue.addEventListener("click",()=>{const w=ue.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(w)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(ue=>{ue.addEventListener("click",()=>{const w=ue.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(w)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(ue=>{ue.addEventListener("click",w=>{w.stopPropagation(),G=!G,G&&(L=!1),Ze()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const ue=J.filter(ot=>ot.connectivity==="online").length,w=Me.filter(ot=>ot.status==="active").length,A=ya(ue,w),Y=[`PACOM Station ${A.periodTitle}（${Ge(m)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,A.weatherLine,`${A.energyLabel}：${A.energyValue}`,`当前有效测点均温：${A.tempDisplay}`,`设备在线：${A.onlineDisplay}（离线 ${A.offlineCount} 台）`,`待处理告警：${A.alarmDisplay}`,`本次确认人工覆盖：${A.overrideCount} 台 ｜ 未结工单：${A.openWorkOrderCount} 项`].join(`
`),he=new Blob([Y],{type:"text/plain;charset=utf-8;"}),ke=URL.createObjectURL(he),Ne=document.createElement("a");Ne.href=ke,Ne.download=A.filename,Ne.click(),URL.revokeObjectURL(ke)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(ue=>{ue.addEventListener("click",()=>{if(!V||!ue.dataset.ctrlCmd)return;const w=ue.dataset.ctrlVal??"",A=w==="true"?!0:w==="false"?!1:Number(w);Wt([V],ue.dataset.ctrlCmd,A)})});const Ae=e.querySelector("[data-ctrl-slider]");md(Ae),Ae?.addEventListener("change",ue=>{const w=ue.currentTarget;!V||!w.dataset.ctrlSlider||Wt([V],w.dataset.ctrlSlider,Number(w.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(ue=>{ue.addEventListener("click",()=>{const w=Array.from(X),A=ue.dataset.batchVal??"",Y=A==="true"?!0:A==="false"?!1:A;Wt(w,ue.dataset.batchCmd,Y)})}),e.querySelectorAll("[data-ack-alarm]").forEach(ue=>{ue.addEventListener("click",async()=>{if(!ue.dataset.ackAlarm||m.level!=="floor"||!l||!Me.some(he=>he.id===ue.dataset.ackAlarm)||ue.disabled)return;ue.disabled=!0;const w=m.floorId,A=P;let Y=!1;try{await t.acknowledgeAlarm(ue.dataset.ackAlarm,"首页快速确认"),Y=!0;const he=await t.listAlarms(w);if(I||A!==P||m.level!=="floor"||m.floorId!==w)return;se=he,z(w),N="",q.alarms.delete(w),Oe=null,Ze()}catch(he){if(I||A!==P)return;Y&&(Oe=T(he,"告警列表"),q.alarms.add(w)),N=Y?"已确认，告警列表刷新失败。":T(he,"告警确认"),Ze()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(ue=>{ue.addEventListener("click",()=>{const w=ue.dataset.canvasLayer;w&&(qe=w,Ze())})}),e.querySelectorAll("[data-zoom]").forEach(ue=>{ue.addEventListener("click",()=>{const w=ue.dataset.zoom;w==="in"?re=Math.min(2.6,Number((re+.2).toFixed(2))):w==="out"?re=Math.max(.6,Number((re-.2).toFixed(2))):(re=1,Fe=0,mt=0),ra()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",ue=>{ue.preventDefault();const w=m;if(w.level!=="building"&&w.level!=="floor")return;const A=ve(w.buildingId),Y=[...p?[{level:"building",projectId:w.projectId,buildingId:w.buildingId}]:[],...A.map(Ne=>({level:"floor",projectId:w.projectId,buildingId:w.buildingId,floorId:Ne.id}))],he=Y.findIndex(Ne=>Ne.level==="building"?w.level==="building":Ne.level==="floor"&&w.level==="floor"&&Ne.floorId===w.floorId);if(he<0)return;const ke=Math.max(0,Math.min(Y.length-1,he+(ue.deltaY>0?1:-1)));ke!==he&&Y[ke]&&He(Y[ke])},{passive:!1});const we=e.querySelector('[data-role="canvas-stage"]');if(we&&!pe){let ue=!1,w=!1,A=0,Y=0,he=0,ke=0;we.addEventListener("pointerdown",ot=>{ot.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(ue=!0,w=!1,A=ot.clientX,Y=ot.clientY,he=Fe,ke=mt,we.classList.add("is-panning"),we.setPointerCapture?.(ot.pointerId))}),we.addEventListener("pointermove",ot=>{if(!ue)return;const dt=ot.clientX-A,ut=ot.clientY-Y;(Math.abs(dt)>3||Math.abs(ut)>3)&&(w=!0),Fe=he+dt,mt=ke+ut,ra()});const Ne=()=>{ue&&(ue=!1,we.classList.remove("is-panning"),!w&&(L||G)&&(L=!1,G=!1,Ze()))};we.addEventListener("pointerup",Ne),we.addEventListener("pointercancel",Ne),we.addEventListener("wheel",ot=>{ot.preventDefault();const dt=ot.deltaY<0?.12:-.12;re=Math.max(.6,Math.min(2.6,Number((re+dt).toFixed(2)))),ra()},{passive:!1}),we.addEventListener("dblclick",ot=>{ot.target?.closest("button")||(re=1,Fe=0,mt=0,ra())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",ue=>{ue.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(L||G)&&(L=!1,G=!1,Ze())})}const Ia=de=>{if(de.key==="Escape")if(L||G){const Ae=L?"button.pacom-path-trigger":"[data-toggle-briefing]";L=!1,G=!1,Ze(),e.querySelector(Ae)?.focus({preventScroll:!0})}else ee&&tt()};return e.addEventListener("keydown",Ia),await He(m,"initial"),()=>{I=!0,S.disconnect(),P+=1,ct&&(ct(),ct=null),e.removeEventListener("keydown",Ia)}}const wu=new Set(["lighting","hvac","alarm_rules"]),$r={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},Ls=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Su(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function xu(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function wr(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function Ac(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function Cs(e){const a=Ac(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function ku(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Sr(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":ku(e)}function Iu(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function ju(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function Eu(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function xr(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const qs={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Lu(e,t,a){let n=ln();const s=$o();let l=!1;const i=await t.getSpatialTree(),c=Na(i,a.scope);let u=xr(c,n),y=u.projectId,p=u.scopeFloorIds,r=u.defaultCreateFloorId,m=u.scopeLabel,h=[],S=qs,$=[];const L=new Map,g=new Set,b=new Map;function x(){g.clear(),b.forEach(ne=>ne()),b.clear()}let f=0,W=!1,O=!1,ae="",ce="manual",E="balanced",V="all",ee=null,Ie="",B=!1,$e="",ie="",G=!1,Be=!1,qe="all",_=null,U="",X="";const J=t.mode==="demo",Me=new Set,De=new Map;let Ye=0,oe="",pe=J?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Oe=J?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],Le=J?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let F=[];function P(){return r?L.get(r)??[]:[]}function le(){return J?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${S.calendar.workdayStart} – ${S.calendar.workdayEnd}（节假日跳过）`,scope:`${m} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${m} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${S.calendar.nightGuardStart} – 次日 ${S.calendar.nightGuardEnd}`,scope:`${m} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let xe=[];async function N(){const ne=++f,ye=[...p],se=y;O=!0,x();let Se=!1;const[z,q,be]=await Promise.all([Promise.allSettled(ye.map(et=>t.listScenes(et))),se?t.getRuntimeSettings(se).catch(()=>(Se=!0,qs)):Promise.resolve(qs),Promise.allSettled(ye.map(et=>t.getFloorDevices(et)))]);if(W||ne!==f)return;Me.clear();const D=[];se&&(q.projectId!==se||q.rules.some(et=>et.projectId!==se))&&(Se=!0),Ye=z.filter(et=>et.status==="rejected").length,Se&&D.push("项目策略读取失败");const re=new Map;z.forEach((et,ct)=>{const I=ye[ct];et.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&be[ct]?.status==="rejected"&&Ye++,et.status==="rejected"&&D.push(`${c.floors.find(K=>K.id===I)?.name??I} 场景读取失败`);const T=be[ct],H=new Set(Da(T?.status==="fulfilled"?T.value:[],I,a.scope).map(K=>K.id));if(et.status==="fulfilled")for(const K of et.value)K.floorId!==I||a.scope.allowedZoneIds?.length&&!K.actions.every(ve=>H.has(ve.deviceId))||re.has(K.id)||re.set(K.id,K)}),h=Array.from(re.values()),S=Se?qs:q,ae=Se?"":se,L.clear();const Fe=[];ye.forEach((et,ct)=>{const I=be[ct];I?.status!=="fulfilled"&&(Me.add(et),D.push(`${c.floors.find(H=>H.id===et)?.name??et} 设备读取失败`));const T=I?.status==="fulfilled"?Da(I.value,et,a.scope):[];L.set(et,T),Fe.push(...T)}),$=Fe,oe=D.join("；"),(!r||!ye.includes(r))&&(r=u.defaultCreateFloorId);const mt=P();F=[Cs(mt[0])],xe=le(),O=!1;for(const[et,ct]of De)ye.includes(ct.scene.floorId)?Ve(et,ct.scene.floorId,ne):De.delete(et)}function Ve(ne,ye,se){const Se=async z=>{const q=De.get(z);if(W||se!==f||!q||q.scene.floorId!==ye)return;const be=++q.revision,D=()=>!W&&se===f&&De.get(z)===q&&q.revision===be;try{const re=await t.getControlBatch(z);if(!D())return;if(re.batchId!==z)throw new Error("返回的回执批次不一致。");const Fe=Sr(re,q.scene),mt=Oe.find(et=>et.batchId===z);mt&&(mt.status=Fe),ee?.batchId===z&&(ee=re),Fe!=="pending"&&(De.delete(z),[...De.values()].some(et=>et.scene.floorId===ye)||(b.get(ye)?.(),b.delete(ye),g.delete(ye)))}catch(re){if(!D())return;X=re instanceof Error?re.message:"回执读取失败。"}M()};if(!b.has(ye)){const z=t.subscribeFloorEvents(ye,q=>{q.type==="control.receipt.updated"&&Se(q.batchId)},()=>{g.delete(ye);for(const[q,be]of De)be.scene.floorId===ye&&Se(q)},()=>{!W&&se===f&&(g.add(ye),M())});b.set(ye,z)}Se(ne)}await N();function M(){if(Os(e,M)||l&&s.deferWhileComposing(M))return;const ne=Ie.trim().toLowerCase(),ye=ne?h.filter(I=>`${I.name} ${I.description}`.toLowerCase().includes(ne)):h,se=S.rules.filter(I=>wu.has(I.category)),Se=V==="all"?se:V==="cbm"?[]:se.filter(I=>I.category===V),z=V==="all"||V==="cbm",q=qe==="issues"?Oe.filter(I=>I.status!=="verified"):Oe,be=Ls.find(I=>I.id===E)??Ls[1],D=a.scope.canControlDevices,re=a.scope.canEditScenes,Fe=a.scope.canEditSettings,mt=a.scope.activeOverrides.find(I=>I.module==="settings"&&I.status==="active");Ha(e,"scenes",{scrollContext:[ce,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:c,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${ce==="rules"?Fe?mt?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${J?`<button type="button" class="pacom-badge ${pe.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${pe.length>0?`人工覆盖中：${pe.length} 台 ${je("chevron-down",12)}`:`全部自动托管 ${je("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Be?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Oe.length}）</button>
              ${ce==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${re?"":"disabled"}>${B?"收起表单":"+ 新建场景"}</button>`:ce==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${G?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${pe.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${je("x",16)}</button>
              </div>
              ${pe.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':pe.map(I=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(I.name)}</div>
                            <div class="pacom-row-sub">${o(I.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(I.id)}" ${D?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${pe.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${D?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ce==="manual"}" data-scene-tab="manual">快捷场景${Ye===0?`（${h.length}）`:Ye<p.length?`（已读 ${h.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ce==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ce==="rules"}" data-scene-tab="rules">条件联动（${se.length+Le.length}）</button>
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
                  <button class="pacom-tab" aria-pressed="${qe==="all"}" data-log-filter="all">全部（${Oe.length}）</button>
                  <button class="pacom-tab" aria-pressed="${qe==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${q.length} 条</span>
              </div>
              ${!J&&!q.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${q.map(I=>`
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
          ${U?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(U)}</span></div>`:""}
          ${g.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${oe?`<div class="pacom-alert-banner" role="status">${o(oe)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${X?`<div class="pacom-alert-banner">${o(X)}</div>`:""}

          ${ce==="manual"?`
              ${ee?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o(ee.batchId)}</span>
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
                            ${ee.receipts.map(I=>`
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

              ${B?(()=>{const I=P();return`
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
                                ${p.map(T=>`<option value="${o(T)}" ${T===r?"selected":""}>${o(ju(c,T))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o($e)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(ie)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${F.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${O||I.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${I.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':F.map((T,H)=>{const K=I.find(_e=>_e.id===T.deviceId)??I[0],ve=Ac(K);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${H}" data-draft-dev="${H}" aria-label="目标设备" ${O?"disabled":""}>
                                ${I.map(_e=>`<option value="${o(_e.id)}" ${_e.id===T.deviceId?"selected":""}>${o(_e.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${H}" data-draft-cmd="${H}" aria-label="执行指令" ${O?"disabled":""}>
                                ${ve.map(_e=>`<option value="${_e.value}" ${T.command===_e.value?"selected":""}>${o(_e.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${H}" data-draft-val="${H}" value="${o(T.targetValue)}" placeholder="目标值" aria-label="目标值" ${O?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${H}" ${F.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!re||O||!r||I.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(Ie)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Ye?"已读取的场景":`共 ${ye.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ye.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Ye?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ye.map(I=>{const T=Su(I),H=I.actions.slice(0,3).map(K=>{const ve=$.find(Re=>Re.id===K.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??K.deviceId,_e=K.command==="lighting.dimming"?`亮度 ${K.targetValue}%`:K.command==="hvac.setpoint"?`设温 ${K.targetValue}°C`:K.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(ve)} → ${o(_e)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(I.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${T.map(K=>`<span class="pacom-badge pacom-badge--accent">${o(K)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${I.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(I.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${H}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(I.lastExecutedAt?I.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(I.id)}" ${D?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ce==="schedule_oss"?J?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${be.title}</div>
                    <span class="pacom-kpi-delta">${be.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${be.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${be.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${pe.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${Ls.map(I=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${E===I.id}" data-oss-mode="${I.id}" ${D?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${I.title}</strong>
                          <span class="pacom-badge ${E===I.id?"pacom-badge--online":"pacom-badge--neutral"}">${E===I.id?"当前生效":I.badge}</span>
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
                          ${xe.map(I=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(I.name)}</span>
                                    ${I.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(I.windowLabel)}</div>
                                </td>
                                <td>${xu(I.startHour,I.endHour,I.enabled)}</td>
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
                                      ${D?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(I=>{const T=I==="all"?"全部":$r[I]??I,H=I==="all"?se.length+Le.length:I==="cbm"?Le.length:se.filter(K=>K.category===I).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${V===I}" data-rule-cat="${I}">
                              <span>${T}</span><span class="pacom-count-num">${H}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${Se.map(I=>{const T=_===I.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o($r[I.category]??I.category)}</span>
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
                    ${z?Le.map(I=>{const T=Math.min(100,Math.round(I.runtimeHours/I.thresholdHours*100));return`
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
    `}),s.bind(e,{onToggle:()=>{l=!l,M(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:I=>{n=I,u=xr(c,I),y=u.projectId,p=u.scopeFloorIds,r=u.defaultCreateFloorId,m=u.scopeLabel,ee=null,J||(Oe.length=0),De.clear(),oe="",U="",X="",O=!0,M(),N().then(()=>M())}}),e.querySelectorAll("[data-scene-tab]").forEach(I=>{I.addEventListener("click",()=>{ce=I.dataset.sceneTab??"manual",U="",M()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(I=>{I.addEventListener("click",()=>{G=!G,M()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{D&&(pe=[],U="已释放全部人工覆盖设备，自动节能策略已恢复托管。",M())}),e.querySelectorAll("[data-release-one]").forEach(I=>{I.addEventListener("click",()=>{if(!D)return;const T=I.dataset.releaseOne;pe=pe.filter(H=>H.id!==T),U="已恢复该设备的自动策略托管。",M()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(I=>{I.addEventListener("click",()=>{Be=!Be,M()})}),e.querySelectorAll("[data-log-filter]").forEach(I=>{I.addEventListener("click",()=>{qe=I.dataset.logFilter??"all",M()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{ee=null,M()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(I=>{I.addEventListener("click",()=>{if(!D)return;const T=I.dataset.ossMode;if(!T)return;E=T;const H=Ls.find(K=>K.id===T);U=`已切换至「${H?.title??T}」模式（明日预测启动 ${H?.predictedStart??""}）。`,M()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(I=>{I.addEventListener("click",()=>{if(!D)return;const T=I.dataset.toggleSchedule,H=xe.find(K=>K.id===T);H&&(H.enabled=!H.enabled,U=`排程「${H.name}」已${H.enabled?"恢复启用":"临时暂停"}。`,M())})}),e.querySelectorAll("[data-rule-cat]").forEach(I=>{I.addEventListener("click",()=>{V=I.dataset.ruleCat??"all",M()})}),e.querySelectorAll("[data-expand-rule]").forEach(I=>{I.addEventListener("click",()=>{const T=I.dataset.expandRule??null;_=_===T?null:T,M()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(I=>{I.addEventListener("click",()=>{if(!Fe)return;const T=Le.find(H=>H.id===I.dataset.toggleCbm);T&&(T.enabled=!T.enabled,U=`工时维保规则「${T.name}」已${T.enabled?"启用":"停用"}。`,M())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(I=>{I.addEventListener("click",async()=>{const T=y,H=f,K=I.dataset.toggleStrategyRule,ve=S.rules.find(_e=>_e.id===K&&_e.projectId===T);if(!(!Fe||!ve||O||ae!==T||n.level==="all-projects")){X="";try{if(await t.toggleRuntimeRule(ve.id,I.dataset.ruleNext==="true",ve.version),W||H!==f)return;const _e=await t.getRuntimeSettings(T);if(W||H!==f)return;if(_e.projectId!==T||_e.rules.some(Re=>Re.projectId!==T))throw new Error("返回的规则范围与当前项目不一致。");S=_e,U="条件联动规则已更新。"}catch(_e){if(W||H!==f)return;X=_e instanceof Error?_e.message:String(_e)}M()}})}),e.querySelectorAll("[data-toggle-create]").forEach(I=>{I.addEventListener("click",()=>{!re&&!B||(B=!B,M())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",I=>{const T=I.currentTarget.value;if(p.includes(T)){r=T;const H=P();F=[Cs(H[0])],X="",M()}});const et=e.querySelector('[data-role="new-scene-form"]');et?.querySelector('input[name="name"]')?.addEventListener("input",I=>{$e=I.currentTarget.value}),et?.querySelector('input[name="description"]')?.addEventListener("input",I=>{ie=I.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!re||O)return;const I=P();F.push(Cs(I[0])),M()}),e.querySelectorAll("[data-del-draft-action]").forEach(I=>{I.addEventListener("click",()=>{if(!re)return;const T=Number(I.dataset.delDraftAction);F.length>1&&(F.splice(T,1),M())})}),e.querySelectorAll("[data-draft-dev]").forEach(I=>{I.addEventListener("change",()=>{if(!re)return;const T=F[Number(I.dataset.draftDev)];if(!T)return;T.deviceId=I.value;const H=P().find(K=>K.id===I.value);if(H&&!wr(H,T.command).ok){const K=Cs(H);T.command=K.command,T.targetValue=K.targetValue}M()})}),e.querySelectorAll("[data-draft-cmd]").forEach(I=>{I.addEventListener("change",()=>{if(!re)return;const T=F[Number(I.dataset.draftCmd)];T&&(T.command=I.value)})}),e.querySelectorAll("[data-draft-val]").forEach(I=>{I.addEventListener("change",()=>{if(!re)return;const T=F[Number(I.dataset.draftVal)];T&&(T.targetValue=I.value)})});const ct=e.querySelector("[data-scene-search]");nn(ct,I=>{const T=I.currentTarget,H=T.selectionStart??T.value.length;Ie=T.value,M();const K=e.querySelector("[data-scene-search]");K&&(K.focus(),K.setSelectionRange(H,H))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void N().then(M)),e.querySelectorAll("[data-exec-scene]").forEach(I=>{I.addEventListener("click",async()=>{if(!D)return;X="";const T=h.find(K=>K.id===I.dataset.execScene),H=f;try{if(!T||O||Me.has(T.floorId)||I.disabled)return;I.disabled=!0;const K=await t.executeScene(T.id);if(W||H!==f)return;const ve=Sr(K,T);ve==="pending"&&(De.set(K.batchId,{scene:T,revision:0}),Ve(K.batchId,T.floorId,H)),ee=K,T.lastExecutedAt=K.createdAt,Oe.unshift({id:`cmd-${Date.now()}`,batchId:ee.batchId,at:"刚刚",source:"快捷场景",device:T?.name??"快捷场景",action:`${ee.receipts.length} 台设备联动下发`,status:ve}),M()}catch(K){if(W||H!==f)return;X=K instanceof Error?K.message:String(K),M()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async I=>{if(I.preventDefault(),!re||O)return;const T=new FormData(I.currentTarget);$e=String(T.get("name")??$e),ie=String(T.get("description")??ie),X="";const H=r,K=H?Eu(c,H):"";if(!K||!H||!p.includes(H)){X="当前无可用的已授权项目或楼层，无法创建场景。",M();return}const ve=P(),_e=[];for(let Re=0;Re<F.length;Re++){const Ge=F[Re];if(!Ge.deviceId){X=`第 ${Re+1} 条动作未选择有效目标设备。`,M();return}const ft=ve.find(He=>He.id===Ge.deviceId);if(!ft||ft.floorId&&ft.floorId!==H){X=`第 ${Re+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,M();return}const ht=wr(ft,Ge.command);if(!ht.ok){X=`第 ${Re+1} 条动作指令与设备能力不匹配：${ht.error}`,M();return}const pt=Iu(Ge.command,Ge.targetValue);if(!pt.ok){X=`第 ${Re+1} 条动作参数无效：${pt.error}`,M();return}_e.push({deviceId:Ge.deviceId,command:Ge.command,targetValue:pt.value})}try{await t.createScene({projectId:K,floorId:H,name:$e,description:ie,actions:_e}),$e="",ie="",await N(),B=!1,U=`快捷场景已保存（共绑定 ${_e.length} 条联动动作）。`,M()}catch(Re){X=Re instanceof Error?Re.message:String(Re),M()}})}M();const Z=()=>{W||(W=!0,window.removeEventListener("hashchange",Z),f+=1,x())};return window.addEventListener("hashchange",Z,{once:!0}),Z}function Cu(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${je("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const kr={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function _o(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function qu(e,t,a){let n="calendar",s=ln();const l=$o();let i=!1;const c=Na(await t.getSpatialTree(),a.scope);function u(qe){return qe.level!=="all-projects"&&c.projects.some(_=>_.id===qe.projectId)?qe.projectId:""}function y(qe=""){return{projectId:qe,calendar:{projectId:qe,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function p(qe){const _=c.projects.find(Ye=>Ye.id===qe)?.name??"当前项目",X=c.buildings.filter(Ye=>Ye.projectId===qe)[0],J=X?c.floors.find(Ye=>Ye.buildingId===X.id):void 0,Me=X?`${_} / ${X.name}`:_,De=X&&J?`${X.name} ${J.name}`:Me;return[{id:"nr-1",groupName:"暖通运维组",scope:Me,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:De,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${_}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let r=u(s),m="",h=0,S=!1,$="",L=y(""),g=L.calendar.workdayStart,b=L.calendar.workdayEnd,x=!0,f=[];const W=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let O="flat";const ae=t.mode!=="demo",ce={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},E={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},V={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ee={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Ie=p(r),B="",$e="";async function ie(qe,_=!0){const U=++h;if(r=qe,m="",S=!!qe,$="",f=[],B="",$e="",Ie=p(qe),!qe){L=y(""),g=L.calendar.workdayStart,b=L.calendar.workdayEnd,S=!1,Be();return}_&&Be();try{const X=await t.getRuntimeSettings(qe);if(U!==h||r!==qe)return;L={...X,projectId:qe,calendar:{...X.calendar,projectId:qe}},m=qe,g=L.calendar.workdayStart,b=L.calendar.workdayEnd,S=!1,Be()}catch(X){if(U!==h||r!==qe)return;const J=qa(X);m="",L=y(""),S=!1,$=J.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${J.detail}`,Be()}}function G(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(_=>{const U=kr[_];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===_}" data-stab="${_}">
                  ${je(U.icon,16)}
                  <span>${U.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Be(){if(i&&l.deferWhileComposing(Be))return;const qe=!!r&&!S&&!$&&m===r&&L.projectId===r,_=a.scope.canEditSettings&&qe,U=a.scope.activeOverrides.find(oe=>oe.module==="settings"&&oe.status==="active"),X=c.projects.find(oe=>oe.id===r)?.name??"当前项目",J=qe?L.rules.filter(oe=>oe.category==="weather_area"):[],Me=qe?L.rules.filter(oe=>oe.category==="metering_carbon"):[],De=qe?L.rules.filter(oe=>oe.category==="templates"):[],Ye=kr[n];Ha(e,"settings",{scrollContext:[n,r,s],menu:G(),status:S?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?U?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Ye.label}</h2>
                <p class="pacom-unified-subtitle">${Ye.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:c,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${U?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${U.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(U.approvedBy)} ｜ 到期自动收回：${o(U.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(U.reason)}</span>
                      </div>
                    </div>`:""}
              ${B?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(B)}</span></div>`:""}
              ${$?`<div class="pacom-alert-banner">${o($)}</div>`:""}
              ${$e?`<div class="pacom-alert-banner">${o($e)}</div>`:""}

              ${r?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${qe?`版本 v${L.calendar.version}`:S?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(g)}" aria-label="工作日上班时间" ${_?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(b)}" aria-label="工作日下班时间" ${_?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o(L.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(L.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${ae?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${x?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${x}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${_?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${qe?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${_?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ae?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${W.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${W.map(oe=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(oe.date)}</span><span class="pacom-badge pacom-badge--accent">${o(oe.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(oe.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(oe.id)}" ${_?"":"disabled"}>移除</button>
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
                                ${f.map(oe=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(oe.ruleName)}</div>
                                        ${oe.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(oe.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(oe.beforeWindow)}</td>
                                      <td><strong>${o(oe.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${oe.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${oe.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:ae?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?_o([...J,...Me],_):n==="guardrails"?_o(De,_):""}</section>`:n==="energy_weather"?`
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
                              <option value="regional_station" ${ce.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ce.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(X)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(ce.billingArea)}" aria-label="计费面积" ${_?"":"disabled"} />
                          </div>
                        </div>
                        ${_o(J,_)}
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(ce.tariffYuan)}" aria-label="综合电价" ${_?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(ce.tariffPeak)}" aria-label="峰段电价" ${_?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(ce.tariffFlat)}" aria-label="平段电价" ${_?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(ce.tariffValley)}" aria-label="谷段电价" ${_?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${_?"":"disabled"}>
                              <option value="0.5271" ${ce.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ce.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${_o(Me,_)}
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(E.minTemp)}" aria-label="最低设定温度" ${_?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(E.maxTemp)}" aria-label="最高设定温度" ${_?"":"disabled"} />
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
                                <option value="2h" ${E.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${E.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${E.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${E.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(E.readbackTimeoutSec)}" aria-label="回读超时阈值" ${_?"":"disabled"} />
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
                          ${_o(De,_)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(ee.dailyDigestTime)}" aria-label="每日简报发送时间" ${_?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ee.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${_?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ee.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${_?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(V.delayMin)}" aria-label="自动派单延迟分钟数" ${_?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${V.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${_?"":"disabled"}>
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
                                <option value="暖通运维组" ${V.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${V.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${V.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${V.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${_?"":"disabled"}>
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
                                ${Ie.map(oe=>`
                                    <tr>
                                      <td><strong>${o(oe.groupName)}</strong></td>
                                      <td>${o(oe.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(oe.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(oe.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.enabled}" data-toggle-nr="${o(oe.id)}" aria-label="切换 ${o(oe.groupName)} 通知规则" ${_?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:c.projects.length?Cu(c):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Be(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:oe=>{s=oe;const pe=u(oe);if(pe!==r||!qe){ie(pe,!0);return}Be()}}),e.querySelectorAll("[data-stab]").forEach(oe=>{oe.addEventListener("click",()=>{n=oe.dataset.stab??"calendar",B="",$e="",Be()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!_||ae||(x=!x,B=`法定节假日自动跳过已${x?"开启":"关闭"}。`,Be())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",oe=>{if(oe.preventDefault(),!_||ae)return;const pe=new FormData(oe.currentTarget);W.push({id:`sd-${Date.now()}`,date:String(pe.get("date")??""),label:String(pe.get("label")??""),mode:String(pe.get("mode")??"保持工作日工况")}),B="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Be()}),e.querySelectorAll("[data-del-sd]").forEach(oe=>{oe.addEventListener("click",()=>{if(!_||ae)return;const pe=W.findIndex(Oe=>Oe.id===oe.dataset.delSd);pe>=0&&W.splice(pe,1),Be()})}),e.querySelectorAll("[data-tariff-mode]").forEach(oe=>{oe.addEventListener("click",()=>{O=oe.dataset.tariffMode??"flat",Be()})}),e.querySelectorAll("[data-energy-field]").forEach(oe=>{oe.addEventListener("change",()=>{if(!_||ae)return;const pe=oe.dataset.energyField;pe&&(ce[pe]=oe.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!_||ae||(B=O==="flat"?`能耗计费与气象口径已保存（面积 ${ce.billingArea} m² ｜ 综合电价 ¥${ce.tariffYuan}/kWh ｜ 因子 ${ce.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ce.tariffPeak} / 平 ¥${ce.tariffFlat} / 谷 ¥${ce.tariffValley}）。`,Be())}),e.querySelectorAll("[data-guard-field]").forEach(oe=>{oe.addEventListener("change",()=>{if(!_||ae)return;const pe=oe.dataset.guardField;pe&&(E[pe]=oe.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!_||ae||(B=`控制保护参数已保存（温区 ${E.minTemp}–${E.maxTemp}°C ｜ 超时 ${E.readbackTimeoutSec}s）。`,Be())}),e.querySelectorAll("[data-auto-wo]").forEach(oe=>{oe.addEventListener("change",()=>{if(!_)return;const pe=oe.dataset.autoWo;pe&&(V[pe]=oe.value),B="超时自动派单配置已更新。",Be()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(oe=>{oe.addEventListener("click",()=>{if(!_)return;const pe=oe.dataset.toggleAutowo;pe&&(V[pe]=!V[pe],B="自动派单保护策略已更新。",Be())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",oe=>{_&&(ee.dailyDigestTime=oe.currentTarget.value,B=`每日晨间简报发送时刻已更新为 ${ee.dailyDigestTime}。`,Be())}),e.querySelectorAll("[data-notify-key]").forEach(oe=>{oe.addEventListener("click",()=>{if(!_)return;const pe=oe.dataset.notifyKey;pe&&(ee[pe]=!ee[pe],B="消息通知偏好已更新。",Be())})}),e.querySelectorAll("[data-toggle-nr]").forEach(oe=>{oe.addEventListener("click",()=>{if(!_)return;const pe=Ie.find(Oe=>Oe.id===oe.dataset.toggleNr);pe&&(pe.enabled=!pe.enabled,B=`工作组「${pe.groupName}」的分流推送规则已${pe.enabled?"启用":"停用"}。`,Be())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",oe=>{_&&(g=oe.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",oe=>{_&&(b=oe.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!qe||!r)return;const oe=h,pe=r;$e="";try{const Oe=await t.previewCalendarImpact(pe,g,b);if(oe!==h||r!==pe)return;f=Oe,Be()}catch(Oe){if(oe!==h||r!==pe)return;$e=Oe instanceof Error?Oe.message:String(Oe),Be()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!_||!r||m!==r||L.projectId!==r)return;const oe=h,pe=r,Oe=L.calendar.version;$e="";try{const Le=await t.saveWorkCalendar(pe,g,b,Oe);if(oe!==h||r!==pe)return;L={...L,calendar:{...Le,projectId:pe}},g=Le.workdayStart,b=Le.workdayEnd,B=`工作时间配置已保存至 v${Le.version}（工作日 ${Le.workdayStart}–${Le.workdayEnd}）`,f=[],Be()}catch(Le){if(oe!==h||r!==pe)return;$e=Le instanceof Error?Le.message:String(Le),Be()}}),e.querySelectorAll("[data-toggle-rule]").forEach(oe=>{oe.addEventListener("click",async()=>{if(!_||!r||m!==r||L.projectId!==r)return;const pe=oe.dataset.toggleRule,Oe=L.rules.find(P=>P.id===pe);if(!Oe)return;const Le=h,F=r;$e="";try{if(await t.toggleRuntimeRule(pe,oe.dataset.ruleNext==="true",Oe.version),Le!==h||r!==F)return;const P=await t.getRuntimeSettings(F);if(Le!==h||r!==F)return;L={...P,projectId:F,calendar:{...P.calendar,projectId:F}},m=F,B="策略状态与版本回执已更新。",Be()}catch(P){if(Le!==h||r!==F)return;$e=P instanceof Error?P.message:String(P),Be()}})})}await ie(r,!1)}const Ir="pacom.web.sidebar.collapsed",Au=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Di=[{id:"home",label:Fa.home,icon:"building-2"},{id:"analysis",label:Fa.analysis,icon:"chart-column"},{id:"alarms",label:Fa.alarms,icon:"triangle-alert"},{id:"scenes",label:Fa.scenes,icon:"sparkles"},{id:"settings",label:Fa.settings,icon:"settings-2"},{id:"deployment",label:Fa.deployment,icon:"network"}];function Pi(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Fa,e)?e:"home"}function Ot(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Rn=new WeakMap;function Pu(e){Rn.get(e)?.()}async function Tu(e,t,a,n,s,l){Rn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:c}=ud(t);let u=a;const y=new Map;let p=Pi(),r=ta.persistent.getItem(Ir)==="1";const m=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",h=window.matchMedia("(max-width: 850px)");let S=!1,$=!1,L=!1,g="",b=!1,x=!1,f=!1;Rn.set(e,()=>{f=!0,c(),Rn.delete(e)});function W(T){return u.orgId||u.orgName?[{id:u.orgId??"org-current",name:u.orgName??"当前机构",projectCount:T}]:u.scope.deploymentAccess==="project-directory"||T===0&&u.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:T}]}const O=()=>u.scope.deploymentAccess==="project-directory";let ae=!O()&&i.listOrganizations?await i.listOrganizations().catch(()=>W(u.scope.allowedProjectIds.length)):W(u.scope.allowedProjectIds.length);if(f)return;let ce=i.getActiveOrganizationId?.()||ae[0]?.id||"",E="",V=!1,ee=null,Ie=0,B={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function $e(T){return u.scope.visibleModules.includes(T)}function ie(){if($e(p))return;const T=Di.find(H=>$e(H.id));if(!T&&!$e("account"))throw new Error("当前账号没有可访问的工作区。");p=T?.id??"account",history.replaceState(null,"","#"+p)}ie();function G(){return ae.find(T=>T.id===ce)??ae[0]??{id:u.orgId??"",name:u.orgName??"暂无机构信息",projectCount:0}}function Be(T){if(i.mode==="demo"&&T.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const H=T.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ot(H)}</span>`}async function qe(T,H=_){if(!O()&&i.listOrganizations){const K=await i.listOrganizations().catch(()=>W(T??u.scope.allowedProjectIds.length));if(H!==_||x||f)return;ae=K,ce=i.getActiveOrganizationId?.()||ae[0]?.id||""}else ae=W(T??u.scope.allowedProjectIds.length),ce=ae[0]?.id??""}let _=0,U="loading",X=[],J=[],Me=new Map;async function De(){if(x||f)return;const T=++_;U="loading";let H=!1;const K=ve=>ve.catch(()=>(H=!0,[]));X=[],J=[],Me=new Map,B={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const ve=Na(await i.getSpatialTree(),u.scope);if(T!==_)return;const _e=new Map(ve.projects.map(wt=>[wt.id,wt.name])),Re=new Map(ve.buildings.map(wt=>[wt.id,[_e.get(wt.projectId),wt.name].join(" / ")])),Ge=$e("deployment")?(ve.projectSpaces??[]).map(wt=>({id:wt.id,title:[_e.get(wt.projectId),wt.name].join(" / "),category:"共用区域",hash:"#deployment?"+new URLSearchParams({sec:"projects",scope:"project:"+wt.projectId,space:wt.id})})):[];if(O()){const wt=(Et,Wt,Zt,ra,ca)=>({id:Et,title:Wt,category:Zt,hash:"#deployment?sec="+ra+"&scope="+encodeURIComponent(ca)});J=[...Ge,...ve.projects.map(Et=>wt(Et.id,Et.name,"项目","projects","project:"+Et.id)),...ve.buildings.map(Et=>wt(Et.id,Re.get(Et.id),"楼宇","buildings","building:"+Et.projectId+":"+Et.id)),...ve.floors.map(Et=>{const Wt=ve.buildings.find(Zt=>Zt.id===Et.buildingId);return wt(Et.id,Re.get(Wt.id)+" / "+Et.name,"楼层","floors","floor:"+Wt.projectId+":"+Wt.id+":"+Et.id)})];return}J=[...Ge,...ve.projects.map(wt=>({id:wt.id,title:wt.name,category:"项目",hash:"#home?project="+encodeURIComponent(wt.id)})),...ve.buildings.map(wt=>({id:wt.id,title:Re.get(wt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(wt.id)})),...ve.floors.map(wt=>({id:wt.id,title:[Re.get(wt.buildingId),wt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(wt.id)}))],pe(),await qe(ve.projects.length,T);const ft=[],ht=[],pt=[],He=[],zt=new Map,Ht=[];for(let wt=0;wt<ve.floors.length;wt+=6){if(T!==_)return;await Promise.all(ve.floors.slice(wt,wt+6).map(async Et=>{const[Wt,Zt,ra,ca]=await Promise.all([K(i.getFloorDevices(Et.id)),$e("alarms")?K(i.listAlarms(Et.id)):[],$e("alarms")?K(i.listWorkOrders(Et.id)):[],$e("scenes")?K(i.listScenes(Et.id)):[]]),rn=ve.buildings.find(Pt=>Pt.id===Et.buildingId),Vt=[ve.projects.find(Pt=>Pt.id===rn?.projectId)?.name,rn?.name,Et.name].filter(Boolean).join(" / ");if($e("deployment")){const Pt="#deployment?sec=floors&floor="+encodeURIComponent(Et.id);Et.plan&&Ht.push({id:Et.id,title:Vt+" · 楼层图",category:"图纸",hash:Pt});for(const da of i.listFloorDocs?await K(i.listFloorDocs(Et.id)):[])Ht.push({id:da.id,title:Vt+" · "+da.name,category:da.category,hash:Pt+"&tab=docs"})}for(const Pt of Wt)Pt.floorId===Et.id&&(!u.scope.allowedZoneIds?.length||u.scope.allowedZoneIds.includes(Pt.logicalZoneId??""))&&(ft.push(Pt),zt.set(Pt.id,Vt));const cn=tl(Et.id,u.scope,Wt,Zt,ra);ht.push(...cn.alarms),pt.push(...cn.orders);const Ta=new Set(ft.map(Pt=>Pt.id));He.push(...ca.filter(Pt=>Pt.floorId===Et.id&&(!u.scope.allowedZoneIds?.length||Pt.actions.every(da=>Ta.has(da.deviceId)))))}))}if(T!==_)return;X=Ht.sort((wt,Et)=>wt.title.localeCompare(Et.title,"zh-CN",{numeric:!0})),Me=zt,B={devices:ft,zones:ve.zones,alarms:ht,workOrders:pt,scenes:He},Ie=ht.filter(wt=>wt.status==="active").length,z()}catch{H=!0}finally{T===_&&(U=H?"partial":"ready",pe())}}function Ye(){const T=Di.filter(K=>$e(K.id));let H=!1;return T.map(K=>`
        ${(K.id==="settings"||K.id==="deployment")&&!H?(H=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${K.id}" data-route="${K.id}" aria-current="${p===K.id?"page":"false"}" aria-label="${K.label}" title="${K.label}">
          ${je(K.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${K.label}</span>
          ${K.id==="alarms"&&Ie>0?`<span class="pacom-nav-count" title="待处理告警 ${Ie} 条">${Ie}</span>`:""}
        </a>`).join("")}function oe(){const T=E.trim().toLowerCase(),H=Di.filter(He=>$e(He.id)),K=T?H.filter(He=>He.label.toLowerCase().includes(T)).slice(0,4):H,ve=T?B.devices.filter(He=>`${He.name} ${He.id} ${He.category} ${Me.get(He.id)??""}`.toLowerCase().includes(T)).slice(0,5):B.devices.slice(0,3),_e=T?B.zones.filter(He=>He.name.toLowerCase().includes(T)).slice(0,3):[],Re=$e("alarms")?T?B.alarms.filter(He=>`${He.title} ${He.message} ${He.id}`.toLowerCase().includes(T)).slice(0,4):B.alarms.filter(He=>He.status==="active").slice(0,2):[],Ge=$e("alarms")?T?B.workOrders.filter(He=>`${He.title} ${He.id}`.toLowerCase().includes(T)).slice(0,3):[]:[],ft=$e("scenes")?T?B.scenes.filter(He=>`${He.name} ${He.description}`.toLowerCase().includes(T)).slice(0,3):[]:[],ht=$e("deployment")?T?X.filter(He=>`${He.title} ${He.category}`.toLowerCase().includes(T)).slice(0,4):X.slice(0,2):[],pt=[];if(T){const He=T.split(/\s+/),zt=J.filter(Ht=>He.every(wt=>Ht.title.toLowerCase().includes(wt))).slice(0,6);zt.length&&pt.push('<div class="pacom-search-group">空间目录</div>'+zt.map(Ht=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ot(Ht.hash)}"><span>${Ot(Ht.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ht.category}</span></button>`).join(""))}return ve.length&&pt.push(`<div class="pacom-search-group">${T?"设备（首页）":"常用设备直达"}</div>`+ve.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(He.floorId)}&amp;device=${encodeURIComponent(He.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(He.name)}<small class="pacom-row-sub" style="display:block">${Ot(Me.get(He.id)??"")}</small></span><span class="pacom-badge ${He.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${He.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),_e.length&&pt.push('<div class="pacom-search-group">功能区</div>'+_e.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(He.floorId)}&amp;zone=${encodeURIComponent(He.id)}"><span>${Ot(He.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Re.length&&pt.push(`<div class="pacom-search-group">${T?"告警":"待处理告警"}</div>`+Re.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(He.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(He.title)}</span><span class="pacom-badge pacom-badge--warning">${He.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ge.length&&pt.push('<div class="pacom-search-group">运维工单</div>'+Ge.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(He.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(He.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ft.length&&pt.push('<div class="pacom-search-group">场景</div>'+ft.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ot(He.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ht.length&&pt.push('<div class="pacom-search-group">图纸与工程文档</div>'+ht.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="${He.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ot(He.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ot(He.category)}</span></button>`).join("")),K.length&&pt.push('<div class="pacom-search-group">工作区</div>'+K.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#${He.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${je(He.icon,14)}${Ot(He.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),U!=="ready"&&pt.push(`<div class="pacom-nav-empty" role="status">${U==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),pt.length?pt.join(""):`<div class="pacom-nav-empty">未找到与「${Ot(E)}」匹配的设备、区域、告警、工单或图纸</div>`}function pe(){const T=e.querySelector('[data-role="cmd-body"]');if(!V||!T)return;const H=document.activeElement,K=H&&T.contains(H)?H.dataset.searchHash:void 0;T.innerHTML=oe(),Oe(T),K&&(T.querySelector(`[data-search-hash="${CSS.escape(K)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Oe(T){T.querySelectorAll("[data-search-hash]").forEach(H=>{H.addEventListener("click",()=>{const K=H.dataset.searchHash||"#home";V=!1,E="",P(),S=!1,window.location.hash===K?(p=Pi(),re(!0)):window.location.hash=K})})}function Le(){V=!1,P();const T=h.matches&&!S?"mobile-menu-btn":"open-cmd";(ee?.isConnected?ee:e.querySelector(`[data-role="${T}"]`))?.focus(),ee=null}function F(){const T=document.activeElement;ee=T instanceof HTMLElement&&T!==document.body?T:null,$=!1,q(),V=!0,P()}function P(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!V)return;const T=document.createElement("div");T.className="pacom-cmd-scrim",T.dataset.role="cmd-scrim",T.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${je("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ot(E)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${oe()}
        </div>
      </div>
    `,e.appendChild(T),T.addEventListener("click",ve=>{ve.target===T&&Le()});const H=T.querySelector('[data-role="cmd-input"]'),K=T.querySelector('[data-role="cmd-body"]');K&&Oe(K),T.addEventListener("keydown",ve=>{if(ve.isComposing||ve.keyCode===229)return;const _e=Array.from(T.querySelectorAll("[data-search-hash]")),Re=_e.indexOf(document.activeElement);if(_e.length&&(ve.key==="ArrowDown"||ve.key==="ArrowUp"))ve.preventDefault(),_e[ve.key==="ArrowDown"?(Re+1)%_e.length:Re<=0?_e.length-1:Re-1]?.focus();else if(ve.key==="Tab"){const Ge=_e.at(-1)??H;ve.shiftKey&&document.activeElement===H?(ve.preventDefault(),Ge?.focus()):!ve.shiftKey&&document.activeElement===Ge&&(ve.preventDefault(),H?.focus())}}),H?.focus(),H?.addEventListener("input",ve=>{E=ve.currentTarget.value,pe()})}function le(){return!O()&&u.role==="org_admin"&&!!i.createOrganization}function xe(){if(!$)return"";const T=u.displayName.slice(0,1)||"U",H=le();return`
      <div class="pacom-org-popover ${r?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${g?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ot(g)}</div>`:""}
        ${ae.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':ae.map(K=>{const ve=K.id===ce;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${ve}" data-pop-org="${Ot(K.id)}" ${b?"disabled":""}>
                    ${Be(K)}
                    <span class="pacom-pop-text">
                      <b>${Ot(K.name)}</b>
                      <small>${K.projectCount>0?`${K.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${ve?je("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${H?L?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${b?"disabled":""}>创建</button>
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
          <span class="pacom-pop-avatar" aria-hidden="true">${Ot(T)}</span>
          <span class="pacom-pop-text">
            <b>${Ot(u.displayName)}</b>
            <small>${Ot(u.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${je("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let N=null,Ve=0,M=null;function Z(){const T=e.querySelector(".pacom-skip-to-content");T&&(T.hidden=!M);const H=h.matches&&M?e.querySelector(".pacom-mobile-bar"):M;l?.(H)}function ne(T){T.target instanceof HTMLElement&&(M=T.target,Z())}function ye(){Ve++,M=null,Z(),N?.(),N=null}async function se(T){ye(),p!=="deployment"&&y.clear();const H=Ve,K=new Proxy(i,{get(_e,Re){const Ge=Reflect.get(_e,Re);if(typeof Ge!="function")return Ge;const ft=()=>{if(H!==Ve)throw new DOMException("工作区已关闭","AbortError")};return(...ht)=>{ft();const pt=Ge.apply(_e,ht);return pt instanceof Promise?pt.then(He=>(ft(),He)):pt}}}),ve=_e=>{H===Ve?N=_e??null:_e?.()};ie(),document.title=`${Fa[p]} ｜ PACOM Station`;try{switch(p){case"home":ve(await $u(T,K,u));return;case"analysis":await Td(T,K,u);return;case"alarms":await Id(T,K,u);return;case"scenes":ve(await Lu(T,K,u));return;case"settings":await qu(T,K,u);return;case"deployment":ve(await fu(T,K,u,G().name,_e=>{H!==Ve||f||x||(u=_e,s?.(_e),z(),De())},y));return;case"account":await yd(T,K,u,_e=>{H===Ve&&(u=_e,s?.(_e),z(),q())},Se);return}}catch(_e){if(H===Ve)throw _e}}async function Se(){$=!1,S=!1,V=!1,Fl(),I();try{await i.logout()}finally{window.location.hash="#login",n()}}function z(){const T=e.querySelector('[data-role="nav-list"]');if(!T)return;const H=document.activeElement,K=H instanceof HTMLElement&&T.contains(H)?H.dataset.route:void 0;T.innerHTML=Ye(),K&&T.querySelector(`[data-route="${CSS.escape(K)}"]`)?.focus({preventScroll:!0})}function q(){e.querySelector('[data-role="org-popover"]')?.remove();const T=e.querySelector('[data-role="org-menu-btn"]');if(T&&T.setAttribute("aria-expanded",String($)),!$)return;const H=document.createElement("div");H.innerHTML=xe().trim();const K=H.firstElementChild;K&&(e.appendChild(K),D())}async function be(T){if(!i.switchOrganization||b)return;b=!0,g="";const H=ln();let K=!1;x=!0,y.clear(),s?.(null),_++,ye(),c(),$=!1,V=!1,Ie=0,X=[],J=[],Me.clear(),B={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Fl();const ve=(Re,Ge=!1)=>{f||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ot(Re)}</p>${Ge?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void _e()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Se()))},_e=async()=>{ve("正在确认机构和访问范围…");try{const Re=await i.getSession();if(f)return;if(!Re){I(),window.location.hash="#login",n();return}if(K&&(Re.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==T)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ge,ft]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(f)return;u=Re,s?.(Re),ae=ft??W(Ge.projects.length),ce=Re.orgId??i.getActiveOrganizationId?.()??"",ka({level:"all-projects"}),x=!1,b=!1,S=!1,L=!1,p="home",history.replaceState(null,"","#home"),await re(!0),De()}catch(Re){ve(Re instanceof Error?Re.message:"机构权限加载失败。",!0)}};ve("正在切换机构…");try{await i.switchOrganization(T),K=!0,f||await _e()}catch(Re){if(f)return;typeof Re=="object"&&Re!==null&&"status"in Re&&Re.status===403?(x=!1,b=!1,$=!0,g=Re instanceof Error?Re.message:"无权切换机构",s?.(u),ka(H),await re(!0),De()):ve(Re instanceof Error?Re.message:"未能确认机构切换结果。",!0)}}function D(){e.querySelectorAll("[data-pop-org]").forEach(T=>{T.addEventListener("click",()=>{const H=T.dataset.popOrg;if(H){if(H===ce){$=!1,g="",q();return}be(H)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",T=>{T.stopPropagation(),g="",L=!L,q(),L&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async T=>{if(T.preventDefault(),!le()||!i.createOrganization||b)return;const H=new FormData(T.currentTarget),K=String(H.get("orgName")??"").trim();if(!K)return;b=!0,g="",q();let ve;try{ve=await i.createOrganization(K)}catch(_e){b=!1,g=_e instanceof Error&&_e.message.trim()?_e.message.trim():"新建机构失败，请稍后重试。",q();return}b=!1,await be(ve.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(T=>{T.addEventListener("click",()=>{$=!1,L=!1,S=!1,p="account",window.location.hash==="#account"?re(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Se()})}async function re(T){if(x||f)return;const H=e.querySelector('[data-role="main-stage"]');if(!T&&H){const ve=e.querySelector(".pacom-nav-rail");ve&&(ve.classList.toggle("is-collapsed",r&&!h.matches),ve.classList.toggle("is-mobile-open",S),ve.inert=h.matches&&!S);const _e=e.querySelector('[data-role="mobile-scrim"]');_e&&_e.classList.toggle("is-open",S),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(S)),q();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${p}-content" hidden>跳至${p==="deployment"?"部署":Fa[p]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${S}" aria-label="打开导航菜单">
            ${je("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Fa[p]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ot(u.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${S?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${r&&!h.matches?"is-collapsed":""} ${S?"is-mobile-open":""}" aria-label="主导航" ${h.matches&&!S?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${Au}</div>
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
            ${Ye()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${p==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${$}" aria-label="${Ot(G().name)}，机构与账户" title="${Ot(G().name)} ｜ ${Ot(u.displayName)}">
              ${Be(G())}
              <span class="pacom-org-name">${Ot(G().name)}</span>
              ${je("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{r=!r,$=!1,ta.persistent.setItem(Ir,r?"1":"0");const ve=e.querySelector(".pacom-nav-rail"),_e=e.querySelector('[data-role="toggle-sidebar"]');ve&&ve.classList.toggle("is-collapsed",r),_e&&(_e.title=r?"展开侧栏":"收起侧栏",_e.setAttribute("aria-label",_e.title),_e.innerHTML=je("panel-left",16)),q()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",F),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{S=!S,re(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{S=!1,$=!1,re(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",ve=>{ve.stopPropagation(),$=!$,$||(g=""),q()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",ve=>{if(ve.button!==0||ve.ctrlKey||ve.metaKey||ve.shiftKey||ve.altKey)return;const _e=ve.target instanceof Element?ve.target.closest("a[data-route]"):null;_e?.dataset.route===p&&(S&&_e.hash!==window.location.hash||(ve.preventDefault(),S&&(S=!1,re(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",ve=>{ve.preventDefault(),S&&(S=!1,re(!1));const _e=e.querySelector(".pacom-workspace-content");_e&&(_e.scrollTop=0,_e.focus())}),q(),P();const K=e.querySelector('[data-role="main-stage"]');K&&await se(K)}const Fe=T=>{const H=T.target;$&&!H?.closest('[data-role="org-popover"]')&&!H?.closest('[data-role="org-menu-btn"]')&&($=!1,g="",q())},mt=T=>{if(T.isComposing||T.keyCode===229||x||f)return;const H=(T.metaKey||T.ctrlKey)&&T.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){H&&T.preventDefault();return}if(H){T.preventDefault(),V?Le():F();return}T.key==="Escape"&&(V?(T.preventDefault(),T.stopImmediatePropagation(),Le()):$?(T.preventDefault(),T.stopImmediatePropagation(),$=!1,g="",q(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):S&&(T.preventDefault(),T.stopImmediatePropagation(),S=!1,re(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},et=()=>{if(x||f)return;c(),p=Pi(),$=!1,S=!1,V=!1,re(!0),De()},ct=()=>{S=!1,Z(),re(!1)};function I(){f=!0,y.clear(),_++,ye(),c(),e.removeEventListener("pacom-workspace-header",ne),document.removeEventListener("click",Fe),document.removeEventListener("keydown",mt,!0),h.removeEventListener("change",ct),window.removeEventListener("hashchange",et),Rn.get(e)===I&&Rn.delete(e)}Rn.set(e,I),e.addEventListener("pacom-workspace-header",ne),document.addEventListener("click",Fe),document.addEventListener("keydown",mt,!0),h.addEventListener("change",ct),window.addEventListener("hashchange",et),await re(!0),De()}const en=["password","sms"];function Ti(e){return/^[^\s@]+@[^\s@]+$/.test(Tt(e))}function Bi(e){const t=ai(e);return t==="cn"||t==="phone"}const Bo=new WeakMap;function Bu(e){Bo.get(e)?.()}function Ru(e,t,a,n){Bo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),c=s.has("password-email"),u=c&&!l&&!i,y=l&&!c&&!i,p=td(s),r=p??"登录账号",m=typeof a=="function"?void 0:a.reconnect;let h=!1,S=!1;const $=(n?.prefillAccount??"").trim();let L=u&&!Ti($)?"":$,g="",b=Bi($)?$:"",x="",f=!1,W=(n?.notice??"").trim(),O={},ae="",ce=!1,E="",V=0,ee=null,Ie=0,B=null,$e=1,ie="",G="",Be="",qe="",_=!1,U=!1,X={},J="",Me=0,De=null,Ye=0,oe=null,pe=null,Oe=null,Le=null,F=!1;const P=pl(e);function le(H){H.key==="Escape"&&B&&(H.preventDefault(),re())}function xe(){V=0,ee!==null&&(window.clearInterval(ee),ee=null)}function N(){Me=0,De!==null&&(window.clearInterval(De),De=null)}function Ve(){pe?.(),pe=null,Oe?.(),Oe=null}function M(){F=!0,Le?.(),Le=null,Ve(),P.destroy(),xe(),N(),document.removeEventListener("keydown",le),e.classList.remove("bare-login"),Bo.get(e)===M&&Bo.delete(e)}document.addEventListener("keydown",le),Bo.set(e,M);function Z(H=60){xe(),V=H,ee=window.setInterval(()=>{V-=1,V<=0&&xe();const K=e.querySelector('[data-act="send-sms"]');K&&(K.disabled=V>0,K.textContent=V>0?`${V} 秒后重发`:E?"重新获取":"获取验证码")},1e3)}function ne(H=60){N(),Me=H,De=window.setInterval(()=>{Me-=1,Me<=0&&N();const K=e.querySelector('[data-act="reset-resend"]');K&&(K.disabled=Me>0||U,K.textContent=Me>0?`${Me} 秒后重发`:"重新获取")},1e3)}function ye(H){W=H.trim();const K=e.querySelector('[data-role="login-notice"]');if(!W){K?.remove();return}if(K){const _e=K.querySelector("span");_e&&(_e.textContent=W);return}const ve=e.querySelector(".au-h1");ve&&ve.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${o(W)}</span></div>`)}function se(){const H=e.querySelector("#au-login-ferr");if(H)if(ae){H.hidden=!1;const K=H.querySelector('[data-role="ferr-text"]');K&&(K.textContent=ae)}else H.hidden=!0}function Se(H){const K=e.querySelector(`.au-field[data-f="${H}"]`),ve=e.querySelector(`#au-${H}`),_e=e.querySelector(`#au-${H}-err`),Re=O[H]??"";K?.classList.toggle("bad",!!Re),ve?.setAttribute("aria-invalid",Re?"true":"false"),_e&&(_e.textContent=Re)}function z(H,K){const ve=H.querySelector(`.au-field[data-f="${K}"]`),_e=H.querySelector(`#au-${K}`),Re=H.querySelector(`#au-${K}-err`),Ge=X[K]??"";ve?.classList.toggle("bad",!!Ge),_e?.setAttribute("aria-invalid",Ge?"true":"false"),Re&&(Re.textContent=Ge)}function q(H){const K=H.querySelector("#au-rs-ferr");if(K)if(J){K.hidden=!1;const ve=K.querySelector('[data-role="rs-ferr-text"]');ve&&(ve.textContent=J)}else K.hidden=!0}function be(){const H=e.querySelector('form[data-form="login"] fieldset'),K=e.querySelector('form[data-form="login"] button[type="submit"]');H&&(H.disabled=ce),K&&(K.disabled=ce,K.innerHTML=ce?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function D(H,K){P.close(),oe=K??(document.activeElement instanceof HTMLElement?document.activeElement:null),B=H,et(),H==="reset"?e.querySelector($e===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function re(H=!0){if(!B)return;P.close(),B=null,Ye+=1,U=!1,N(),Ve(),et();const K=oe;oe=null,H&&K&&document.contains(K)&&K.focus({preventScroll:!0})}function Fe(H){const K=H?"au-account-scrim is-no-anim":"au-account-scrim";if($e===1){const _e=ie.trim().length>0&&!U;return`
        <div class="${K}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Yo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":Rs["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${U?"disabled":""}>
                  <div class="au-field ${X.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ie)}" aria-invalid="${X.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(X.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${J?"":"hidden"}>
                    ${bn}
                    <span data-role="rs-ferr-text">${o(J)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${_e?"":"disabled"}>
                ${U?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${K}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Yo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${uo}<span>如该账户已注册，验证码已发送至 ${o(G)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${U?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${U?"disabled":""}>
                <div class="au-field ${X.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Be)}" aria-invalid="${X.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${Me>0||U?"disabled":""}>
                      ${Me>0?`${Me} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(X.rs_code??"")}</p>
                </div>

                <div class="au-field ${X.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${po("au-rs-pwd-info","设置新密码说明",Qi)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${_?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(qe)}" aria-invalid="${X.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${_?"隐藏密码":"显示密码"}">
                      ${_?wn:$n}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(X.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${J?"":"hidden"}>
                  ${bn}
                  <span data-role="rs-ferr-text">${o(J)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${U?"disabled":""}>
              ${U?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function mt(H){return B?B==="reset"?Fe(H):B==="contact"?mc():"":""}function et(){const H=e.querySelector('[data-role="modal-host"]');if(!H)return;const K=H.childElementCount>0;if(Ve(),P.close(),H.innerHTML=mt(K),!B)return;pe=bc(H.querySelector(".au-account-dlg")),Oe=vc(H),H.querySelectorAll('[data-act="close-modal"]').forEach(ft=>{ft.addEventListener("click",()=>re())}),H.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ft=>{ft.target===ft.currentTarget&&re()});const ve=H.querySelector("#au-rs_id"),_e=H.querySelector('[data-role="reset-submit"]');ve?.addEventListener("input",()=>{ie=ve.value,_e&&(_e.disabled=ie.trim().length===0||U),(X.rs_id||J)&&(delete X.rs_id,J="",z(H,"rs_id"),q(H))}),H.querySelector("#au-reset-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),U)return;X={},J="";const ht=Tt(ve?.value??ie);ie=ht;const pt=Ps(ht);if(pt){X.rs_id=pt,z(H,"rs_id"),ve?.focus({preventScroll:!0});return}const He=++Ye;U=!0,et();try{const zt=await t.sendVerificationCode({target:ht,purpose:"reset"});if(F||B!=="reset"||He!==Ye)return;U=!1,G=zt.maskedTarget||hn(ht),Be="",qe="",X={},J="",$e=2,ne(zt.cooldownSeconds||60),et(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(zt){if(F||B!=="reset"||He!==Ye)return;U=!1,J=zt instanceof Error?zt.message:"暂时无法发送验证码，请稍后再试。",et(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),H.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{U||(Ye+=1,N(),$e=1,Be="",qe="",X={},J="",et(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Re=H.querySelector("#au-rs_code"),Ge=H.querySelector("#au-rs_pwd");Re?.addEventListener("input",()=>{Be=Re.value.replace(/\D/g,"").slice(0,6),Re.value=Be,(X.rs_code||J)&&(delete X.rs_code,J="",z(H,"rs_code"),q(H))}),Ge?.addEventListener("input",()=>{qe=Ge.value,(X.rs_pwd||J)&&(delete X.rs_pwd,J="",z(H,"rs_pwd"),q(H))}),H.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ft=>{_=!_;const ht=ft.currentTarget;if(Ge){const pt=Ge.selectionStart,He=Ge.selectionEnd;Ge.type=_?"text":"password",Ge.focus({preventScroll:!0}),pt!==null&&He!==null&&Ge.setSelectionRange(pt,He)}ht.setAttribute("aria-label",_?"隐藏密码":"显示密码"),ht.innerHTML=_?wn:$n}),H.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(Me>0||U)return;const ft=Tt(ie),ht=++Ye,pt=H.querySelector('[data-act="reset-resend"]');pt&&(pt.disabled=!0,pt.textContent="发送中…"),J="",q(H);try{const He=await t.sendVerificationCode({target:ft,purpose:"reset"});if(F||B!=="reset"||$e!==2||ht!==Ye)return;G=He.maskedTarget||hn(ft),ne(He.cooldownSeconds||60),pt&&(pt.disabled=!0,pt.textContent=`${Me} 秒后重发`),Re?.focus({preventScroll:!0})}catch(He){if(F||B!=="reset"||$e!==2||ht!==Ye)return;pt&&(pt.disabled=!1,pt.textContent="重新获取"),J=He instanceof Error?He.message:"暂时无法发送验证码，请稍后再试。",q(H)}}),H.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),U)return;X={},J="",/^\d{6}$/.test(Be.trim())||(X.rs_code="请输入 6 位验证码");const ht=el(qe);if(ht&&(X.rs_pwd=ht),z(H,"rs_code"),z(H,"rs_pwd"),q(H),Object.keys(X).length>0){const He=Object.keys(X)[0];H.querySelector(`#au-${He}`)?.focus({preventScroll:!0});return}const pt=Tt(ie);U=!0,et();try{if(await t.confirmPasswordReset({account:pt,verificationCode:Be.trim(),newPassword:qe}),F)return;re(!1),L=u&&!Ti(pt)?"":pt,g="",Bi(pt)&&(b=pt),ae="",O={},h?I("password",!1):(ct(),se()),ye("密码已重置，请使用新密码登录"),e.querySelector(L?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(He){if(F||B!=="reset")return;U=!1,J=He instanceof Error?He.message:"验证码不正确或已过期，请检查后重试。",et(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function ct(){P.close();const H=`
      <span data-role="login-novcode-wrap" ${E?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,K=h?`
        <div class="au-field ${O.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(b)}" aria-invalid="${O.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${V>0?"disabled":""}>
              ${V>0?`${V} 秒后重发`:E?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(O.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!m?Rs["sms-login"]:E?`验证码已发送至 ${o(E)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${O.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${r}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${u?"email":y?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(L)}" aria-invalid="${O.id?"true":"false"}" />
          </div>
          ${p?"":`<p class="au-hint" role="status">${Qc}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(O.id??"")}</p>
        </div>
      `,ve=h?`
        <div class="au-field ${O.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${H}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(x)}" aria-invalid="${O.scode?"true":"false"}" />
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
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${S?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(g)}" aria-invalid="${O.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${S?"隐藏密码":"显示密码"}">
              ${S?wn:$n}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(O.pwd??"")}</p>
        </div>
      `,_e=e.querySelector('[data-role="fields-host"]');if(_e){if(_e.setAttribute("aria-labelledby",h?"au-tab-sms":"au-tab-password"),_e.innerHTML=`${K}${ve}`,m){_e.querySelectorAll("input").forEach(Re=>{Re.readOnly=!0}),_e.querySelectorAll("button").forEach(Re=>{Re.disabled=!0});return}T(_e)}}function I(H,K=!1){const ve=H==="sms";h===ve||ce||(ve&&!b.trim()&&Bi(L)?b=L.trim():!ve&&l&&!L.trim()&&b.trim()&&(L=b.trim()),h=ve,O={},ae="",e.querySelectorAll('[data-act="switch-mode"]').forEach(_e=>{const Re=_e.dataset.mode===H;_e.setAttribute("aria-selected",String(Re)),_e.tabIndex=Re?0:-1,Re&&K&&_e.focus({preventScroll:!0})}),ho(e),ct(),se(),K||(h?E?e.querySelector("#au-scode")?.focus({preventScroll:!0}):b.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(L.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function T(H){const K=H.querySelector("#au-id"),ve=H.querySelector("#au-pwd"),_e=H.querySelector("#au-sphone"),Re=H.querySelector("#au-scode");K?.addEventListener("input",()=>{L=K.value,(O.id||ae)&&(delete O.id,ae="",Se("id"),se())}),ve?.addEventListener("input",()=>{g=ve.value,(O.pwd||ae)&&(delete O.pwd,ae="",Se("pwd"),se())}),_e?.addEventListener("input",()=>{if(b=_e.value,Ie+=1,E||V>0){E="",xe();const Ge=H.querySelector("#au-sphone-hint");Ge&&(Ge.textContent="");const ft=H.querySelector('[data-role="login-novcode-wrap"]');ft&&(ft.hidden=!0),P.close();const ht=H.querySelector('[data-act="send-sms"]');ht&&(ht.disabled=!1,ht.textContent="获取验证码")}(O.sphone||ae)&&(delete O.sphone,ae="",Se("sphone"),se())}),Re?.addEventListener("input",()=>{x=Re.value.replace(/\D/g,"").slice(0,6),Re.value=x,(O.scode||ae)&&(delete O.scode,ae="",Se("scode"),se())}),H.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ge=>{S=!S;const ft=Ge.currentTarget,ht=H.querySelector("#au-pwd");if(ht){const pt=ht.selectionStart,He=ht.selectionEnd;ht.type=S?"text":"password",ht.focus({preventScroll:!0}),pt!==null&&He!==null&&ht.setSelectionRange(pt,He)}ft.setAttribute("aria-label",S?"隐藏密码":"显示密码"),ft.innerHTML=S?wn:$n}),H.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ge=an(b);if(Ge){O={...O,sphone:Ge},Se("sphone"),H.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete O.sphone,Se("sphone");const ft=Tt(b),ht=++Ie,pt=H.querySelector('[data-act="send-sms"]');pt&&(pt.disabled=!0,pt.textContent="发送中…");try{const He=await t.sendVerificationCode({target:ft,purpose:"login"});if(F||ht!==Ie||Tt(b)!==ft)return;E=He.maskedTarget||hn(ft);const zt=H.querySelector("#au-sphone-hint");zt&&(zt.textContent=`验证码已发送至 ${E}`);const Ht=H.querySelector('[data-role="login-novcode-wrap"]');Ht&&(Ht.hidden=!1),Z(He.cooldownSeconds||60),pt&&(pt.disabled=!0,pt.textContent=`${V} 秒后重发`),H.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(He){if(F||ht!==Ie||Tt(b)!==ft)return;pt&&(pt.disabled=!1,pt.textContent=E?"重新获取":"获取验证码"),ae=He instanceof Error?He.message:"暂时无法发送验证码，请稍后再试。",se()}}),H.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ge=>{$e=1,ie=(h?b:L).trim(),G="",Be="",qe="",_=!1,U=!1,X={},J="",N(),D("reset",Ge.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${rc}</div>
            <h1 class="au-h1">登录</h1>
            ${m?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${uo}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${W?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${uo}<span>${o(W)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${bn}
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
        ${uc()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,m&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",m,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",H=>{f=H.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async H=>{if(H.preventDefault(),!(ce||typeof a!="function")){if(O={},ae="",h){const K=an(b);K&&(O.sphone=K),/^\d{6}$/.test(x.trim())||(O.scode="请输入 6 位验证码"),Se("sphone"),Se("scode")}else{if(!L.trim())O.id="请输入"+r;else if(u&&!Ti(L))O.id="请输入有效的电子邮箱";else if(y){const K=an(L);K&&(O.id=K)}g||(O.pwd="请输入密码"),Se("id"),Se("pwd")}if(se(),Object.keys(O).length>0){const K=Object.keys(O)[0];e.querySelector(`#au-${K}`)?.focus({preventScroll:!0});return}ce=!0,be();try{const K=await t.login({method:h?"sms":"password",account:Tt(h?b:L),...h?{smsCode:x.trim()}:{password:g},rememberMe:f});if(F)return;M(),a(K)}catch(K){if(F)return;ce=!1,ae=K instanceof Error?K.message:h?"验证码不正确或已过期":"账户或密码不正确",be(),se()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{m||(n?.onOpenRegister?(M(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(H=>{H.addEventListener("click",()=>{const K=H.dataset.mode;K&&I(K,!1)}),H.addEventListener("keydown",K=>{const ve=h?"sms":"password",_e=en.indexOf(ve);K.key==="ArrowRight"?(K.preventDefault(),I(en[(_e+1)%en.length],!0)):K.key==="ArrowLeft"?(K.preventDefault(),I(en[(_e-1+en.length)%en.length],!0)):K.key==="Home"?(K.preventDefault(),I(en[0],!0)):K.key==="End"&&(K.preventDefault(),I(en[en.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",H=>{D("contact",H.currentTarget)}),ct(),ho(e),Le=gc(e),L.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Ri="请阅读并同意《隐私保护声明》和《使用条款》。",tn=["join","apply"],Tn=1e3,lo=50,As=60,jr=110,Ro=new WeakMap;function Mu(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(Fo,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function zu(e){Ro.get(e)?.()}function Ou(e,t,a){Ro.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,c=null,u=null,y=null,p=a.initialJoinReceipt??null,r=a.initialApplyReceipt??null,m="",h=!1,S=null;const $=(a.inviteToken??"").trim(),L=!!(a.isInviteRoute||$),g=a.currentSession??null;let b=!1,x=null,f=null,W="",O="",ae="",ce="",E=0,V=null,ee=0,Ie="",B=!1,$e=!1,ie=Kl(a.prefillCode??""),G="",Be=!1,qe=0,_="",U="",X="",J="",Me="",De=!1,Ye=!1,oe="",pe=0,Oe=null,Le=0,F="",P="",le="",xe="",N="",Ve="",M="",Z="",ne="",ye=!1,se="",Se=0,z=null,q=0,be=null,D={},re="",Fe=!1;const mt=pl(e);function et(w){w.key==="Escape"&&l&&(w.preventDefault(),pt())}function ct(){pe=0,Oe!==null&&(window.clearInterval(Oe),Oe=null)}function I(){Se=0,z!==null&&(window.clearInterval(z),z=null)}function T(){E=0,V!==null&&(window.clearInterval(V),V=null)}function H(){u?.(),u=null,y?.(),y=null}function K(){n=!0,S?.(),S=null,H(),mt.destroy(),ct(),I(),T(),be!==null&&(window.clearTimeout(be),be=null),document.removeEventListener("keydown",et),e.classList.remove("bare-login"),Ro.get(e)===K&&Ro.delete(e)}document.addEventListener("keydown",et),Ro.set(e,K);function ve(w){ct(),pe=w,Oe=window.setInterval(()=>{pe-=1,pe<=0&&ct();const A=e.querySelector('[data-act="jn-send-code"]');A&&(A.disabled=pe>0,A.textContent=pe>0?`${pe} 秒后重发`:oe?"重新获取":"获取验证码")},1e3)}function _e(w){I(),Se=w,z=window.setInterval(()=>{Se-=1,Se<=0&&I();const A=e.querySelector('[data-act="ap-send-code"]');A&&(A.disabled=Se>0,A.textContent=Se>0?`${Se} 秒后重发`:se?"重新获取":"获取验证码")},1e3)}function Re(){const w=e.querySelector("#au-reg-ferr");if(w)if(re){w.hidden=!1;const A=w.querySelector('[data-role="ferr-text"]');A&&(A.textContent=re)}else w.hidden=!0}function Ge(w){const A=e.querySelector(`.au-field[data-f="${w}"]`),Y=e.querySelector(`#au-${w}`),he=e.querySelector(`#au-${w}-err`),ke=D[w]??"";A?.classList.toggle("bad",!!ke),Y?.setAttribute("aria-invalid",ke?"true":"false"),he&&(he.textContent=ke)}function ft(w,A){const Y=e.querySelector("form[data-reg-form] fieldset"),he=e.querySelector('form[data-reg-form] button[type="submit"]');Y&&(Y.disabled=Fe),he&&(he.disabled=Fe,he.innerHTML=Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${o(w)}</span>`:`<span>${o(A)}</span>`)}function ht(w,A){mt.close(),i=A??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=w,Ht(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function pt(){if(!l)return;l=null,c=null,H(),Ht();const w=i;i=null,w&&document.contains(w)&&w.focus({preventScroll:!0})}function He(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Yo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Xl()}。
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
    `}function Ht(){const w=e.querySelector('[data-role="modal-host"]');if(w){if(H(),!l){w.innerHTML="";return}w.innerHTML=l==="contact"?mc():l==="withdraw_confirm"?zt():He(),u=bc(w.querySelector(".au-account-dlg")),y=vc(w),w.querySelectorAll('[data-act="close-modal"]').forEach(A=>{A.addEventListener("click",()=>pt())}),w.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",A=>{A.target===A.currentTarget&&pt()}),w.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const A=c;c=null,l=null,H(),Ht(),A?.()}),w.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!p||!t.withdrawJoinApplication||h)){l=null,H(),Ht(),h=!0,re="",ge();try{if(await t.withdrawJoinApplication(p.requestId,p.withdrawToken),n)return;h=!1,p=null,J="",oe="",Le+=1,ct(),m="申请已撤回，修改信息并重新验证后即可再次提交。",ge()}catch(A){if(n)return;h=!1,re=A instanceof Error?A.message:"暂时无法撤回申请，请稍后再试。",ge()}}})}}function wt(w,A,Y,he){return`
      <div class="au-field au-consent-field ${D[he]?"bad":""}" data-f="${he}">
        <div class="au-check au-consent-row">
          <input id="${w}" type="checkbox" name="${A}" aria-labelledby="${w}-text" aria-describedby="au-${he}-err" ${Y?"checked":""} aria-invalid="${D[he]?"true":"false"}" />
          <span class="au-consent-text" id="${w}-text">
            <label class="au-consent-label" for="${w}">我已阅读并同意 PACOM </label>${Xl()}
          </span>
        </div>
        <p class="au-err" id="au-${he}-err" aria-live="polite">${o(D[he]??"")}</p>
      </div>
    `}async function Et(w){const A=w.replace(/\D/g,"");if(A.length!==9){G="",Be=!1,Wt();return}const Y=++qe;Be=!0,G="",Wt();try{const he=await t.resolveInviteCode(A);if(n||Y!==qe)return;Be=!1,he.valid&&he.organizationName?(G=he.organizationName,delete D.jn_code):(G="",D.jn_code=he.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ge("jn_code"),Wt()}catch(he){if(n||Y!==qe)return;Be=!1,G="",D.jn_code=he instanceof Error?he.message:"暂时无法核验邀请码，请稍后再试。",Ge("jn_code"),Wt()}}function Wt(){const w=e.querySelector('[data-role="jn-code-match"]'),A=e.querySelector('[data-role="jn-nocode-wrap"]');w&&(G?(w.hidden=!1,w.innerHTML=`${Wl}<span>目标机构：${o(G)}</span>`):(w.hidden=!0,w.innerHTML="")),A&&(A.hidden=!!G)}function Zt(){const w=`
      <span data-role="jn-nocode-wrap" ${G?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,A=`
      <span data-role="jn-novcode-wrap" ${oe?"":"hidden"}>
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
          <div class="au-field ${D.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${w}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ie)}" aria-invalid="${D.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${G?"":"hidden"}>
              ${G?`${Wl}<span>目标机构：${o(G)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(D.jn_code??"")}</p>
          </div>

          <div class="au-field ${D.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(_)}" aria-invalid="${D.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(D.jn_name??"")}</p>
          </div>

          <div class="au-field ${D.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(U)}" aria-invalid="${D.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(D.jn_dept??"")}</p>
          </div>

          <div class="au-field ${D.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(X)}" aria-invalid="${D.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${pe>0?"disabled":""}>
                ${pe>0?`${pe} 秒后重发`:oe?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(D.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${oe?`验证码已发送至 ${o(oe)}`:""}</p>
          </div>

          <div class="au-field ${D.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${A}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(J)}" aria-invalid="${D.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(D.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${D.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${po("au-jn-pwd-info","设置密码说明",Qi)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${De?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Me)}" aria-invalid="${D.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${De?"隐藏密码":"显示密码"}">
                ${De?wn:$n}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(D.jn_pwd??"")}</p>
          </div>

          ${wt("au-jn_consent","jn_consent",Ye,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${re?"":"hidden"}>
            ${bn}
            <span data-role="ferr-text">${o(re)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function ra(){const w=Gl(P),A=za(ne),Y=A>=Tn*.8?`${A} / ${Tn}`:"",he=`
      <span data-role="ap-novcode-wrap" ${se?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${Fe?"disabled":""}>
          <div class="au-field ${D.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${po("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(F)}" aria-invalid="${D.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(D.ap_org??"")}</p>
          </div>

          <div class="au-field ${D.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${P?"":"is-placeholder"}" aria-label="省份" aria-invalid="${D.ap_region?"true":"false"}">
                  <option value="" ${P?"":"selected"}>省份</option>
                  ${dc.map(([ke])=>`<option value="${o(ke)}" ${P===ke?"selected":""}>${o(ke)}</option>`).join("")}
                </select>
                ${Vl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${le?"":"is-placeholder"}" aria-label="城市" ${P?"":"disabled"} aria-invalid="${D.ap_region?"true":"false"}">
                  <option value="" ${le?"":"selected"}>城市</option>
                  ${w.map(ke=>`<option value="${o(ke)}" ${le===ke?"selected":""}>${o(ke)}</option>`).join("")}
                </select>
                ${Vl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(D.ap_region??"")}</p>
          </div>

          <div class="au-field ${D.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(xe)}" aria-invalid="${D.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(D.ap_name??"")}</p>
          </div>

          <div class="au-field ${D.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(N)}" aria-invalid="${D.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(D.ap_dept??"")}</p>
          </div>

          <div class="au-field ${D.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${po("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ve)}" aria-invalid="${D.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(D.ap_email??"")}</p>
          </div>

          <div class="au-field ${D.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(M)}" aria-invalid="${D.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${Se>0?"disabled":""}>
                ${Se>0?`${Se} 秒后重发`:se?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(D.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${se?`验证码已发送至 ${o(se)}`:""}</p>
          </div>

          <div class="au-field ${D.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${he}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Z)}" aria-invalid="${D.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(D.ap_sms??"")}</p>
          </div>

          <div class="au-field ${D.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${D.ap_overview?"true":"false"}">${o(ne)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(D.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${Y?"":"hidden"}>${o(Y)}</p>
          </div>

          ${wt("au-ap_consent","ap_consent",ye,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${re?"":"hidden"}>
            ${bn}
            <span data-role="ferr-text">${o(re)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function ca(){const w=Ps(X);if(w){D.jn_account=w,Ge("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete D.jn_account,Ge("jn_account");const A=Tt(X),Y=++Le,he=e.querySelector('[data-act="jn-send-code"]');he&&(he.disabled=!0,he.textContent="发送中…");try{const ke=await t.sendVerificationCode({target:A,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||Y!==Le||Tt(X)!==A)return;oe=ke.maskedTarget||hn(A);const Ne=e.querySelector("#au-jn_account-hint");Ne&&(Ne.textContent=`验证码已发送至 ${oe}`);const ot=e.querySelector('[data-role="jn-novcode-wrap"]');ot&&(ot.hidden=!1),ve(ke.cooldownSeconds||60),he&&(he.disabled=!0,he.textContent=`${pe} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(ke){if(n||Y!==Le||Tt(X)!==A)return;he&&(he.disabled=!1,he.textContent=oe?"重新获取":"获取验证码"),re=ke instanceof Error?ke.message:"暂时无法发送验证码，请稍后再试。",Re()}}async function rn(){const w=an(M);if(w){D.ap_phone=w,Ge("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete D.ap_phone,Ge("ap_phone");const A=Tt(M),Y=++q,he=e.querySelector('[data-act="ap-send-code"]');he&&(he.disabled=!0,he.textContent="发送中…");try{const ke=await t.sendVerificationCode({target:A,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||Y!==q||Tt(M)!==A)return;se=ke.maskedTarget||hn(A);const Ne=e.querySelector("#au-ap_phone-hint");Ne&&(Ne.textContent=`验证码已发送至 ${se}`);const ot=e.querySelector('[data-role="ap-novcode-wrap"]');ot&&(ot.hidden=!1),_e(ke.cooldownSeconds||60),he&&(he.disabled=!0,he.textContent=`${Se} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(ke){if(n||Y!==q||Tt(M)!==A)return;he&&(he.disabled=!1,he.textContent=se?"重新获取":"获取验证码"),re=ke instanceof Error?ke.message:"暂时无法发送验证码，请稍后再试。",Re()}}function Vt(w){const A=w.querySelector("#au-jn_code"),Y=w.querySelector("#au-jn_name"),he=w.querySelector("#au-jn_dept"),ke=w.querySelector("#au-jn_account"),Ne=w.querySelector("#au-jn_vcode"),ot=w.querySelector("#au-jn_pwd"),dt=w.querySelector("#au-jn_consent");A?.addEventListener("input",()=>{ie=Kl(A.value),A.value=ie,(D.jn_code||re)&&(delete D.jn_code,re="",Ge("jn_code"),Re()),Et(ie)}),Y?.addEventListener("input",()=>{_=Y.value,(D.jn_name||re)&&(delete D.jn_name,re="",Ge("jn_name"),Re())}),he?.addEventListener("input",()=>{U=he.value,D.jn_dept&&(delete D.jn_dept,Ge("jn_dept"))}),ke?.addEventListener("input",()=>{if(X=ke.value,Le+=1,oe||pe>0){oe="",ct();const ut=w.querySelector("#au-jn_account-hint");ut&&(ut.textContent="");const lt=w.querySelector('[data-role="jn-novcode-wrap"]');lt&&(lt.hidden=!0),mt.close();const me=w.querySelector('[data-act="jn-send-code"]');me&&(me.disabled=!1,me.textContent="获取验证码")}(D.jn_account||re)&&(delete D.jn_account,re="",Ge("jn_account"),Re())}),Ne?.addEventListener("input",()=>{J=Ne.value.replace(/\D/g,"").slice(0,6),Ne.value=J,(D.jn_vcode||re)&&(delete D.jn_vcode,re="",Ge("jn_vcode"),Re())}),ot?.addEventListener("input",()=>{Me=ot.value,(D.jn_pwd||re)&&(delete D.jn_pwd,re="",Ge("jn_pwd"),Re())}),dt?.addEventListener("change",()=>{Ye=dt.checked,Ye&&D.jn_consent&&(delete D.jn_consent,Ge("jn_consent"))}),w.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",ut=>{De=!De;const lt=ut.currentTarget;if(ot){const me=ot.selectionStart,nt=ot.selectionEnd;ot.type=De?"text":"password",ot.focus({preventScroll:!0}),me!==null&&nt!==null&&ot.setSelectionRange(me,nt)}lt.setAttribute("aria-label",De?"隐藏密码":"显示密码"),lt.innerHTML=De?wn:$n}),w.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",ut=>{const lt=Ps(X);if(lt){D.jn_account=lt,Ge("jn_account"),ke?.focus({preventScroll:!0});return}if(!Ye){c=()=>{Ye=!0,dt&&(dt.checked=!0),delete D.jn_consent,Ge("jn_consent"),ca()},ht("consent_ask",ut.currentTarget);return}ca()}),w.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async ut=>{if(ut.preventDefault(),Fe)return;D={},re="",m&&(m="",w.querySelector('[data-role="jn-form-notice"]')?.remove());const lt=ie.replace(/\D/g,"");if(lt.length!==9)D.jn_code="请输入 9 位机构邀请码";else if(!G){const at=++qe;Be=!0;try{const St=await t.resolveInviteCode(lt);if(n||at!==qe)return;Be=!1,St.valid&&St.organizationName?(G=St.organizationName,Wt()):D.jn_code=St.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(St){if(n||at!==qe)return;Be=!1,D.jn_code=St instanceof Error?St.message:"暂时无法核验邀请码，请稍后再试。"}}_.trim()?za(_.trim())>lo&&(D.jn_name=`姓名不超过 ${lo} 个字`):D.jn_name="请输入姓名",za(U.trim())>As&&(D.jn_dept=`部门 / 职务不超过 ${As} 个字`);const me=Ps(X);me&&(D.jn_account=me),/^\d{6}$/.test(J.trim())||(D.jn_vcode="请输入 6 位验证码");const nt=el(Me);nt&&(D.jn_pwd=nt),Ye||(D.jn_consent=Ri);for(const at of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ge(at);if(Re(),Object.keys(D).length>0){const at=Object.keys(D)[0];w.querySelector(`#au-${at}`)?.focus({preventScroll:!0});return}Fe=!0,ft("正在提交…","注册并申请加入");try{if(p=await t.registerAndJoin({inviteCode:lt,displayName:_.trim(),departmentTitle:U.trim()||void 0,account:Tt(X),verificationCode:J.trim(),password:Me,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,ge()}catch(at){if(n)return;Fe=!1,re=at instanceof Error?at.message:"暂时无法提交申请，请稍后再试。",ft("正在提交…","注册并申请加入"),Re()}})}function cn(w){fc(w);const A=w.querySelector("#au-ap_org"),Y=w.querySelector("#au-ap_prov"),he=w.querySelector("#au-ap_city"),ke=w.querySelector("#au-ap_name"),Ne=w.querySelector("#au-ap_dept"),ot=w.querySelector("#au-ap_email"),dt=w.querySelector("#au-ap_phone"),ut=w.querySelector("#au-ap_sms"),lt=w.querySelector("#au-ap_overview"),me=w.querySelector("#au-ap_overview-count"),nt=w.querySelector("#au-ap_consent");A?.addEventListener("input",()=>{F=A.value,(D.ap_org||re)&&(delete D.ap_org,re="",Ge("ap_org"),Re())}),Y?.addEventListener("change",()=>{P=Y.value,Y.classList.toggle("is-placeholder",!P);const at=Gl(P);le=at.length===1?at[0]:"",he&&(he.disabled=!P,he.innerHTML=`<option value="" ${le?"":"selected"}>城市</option>`+at.map(St=>`<option value="${o(St)}" ${le===St?"selected":""}>${o(St)}</option>`).join(""),he.classList.toggle("is-placeholder",!le)),P&&le&&D.ap_region&&(delete D.ap_region,Ge("ap_region"))}),he?.addEventListener("change",()=>{le=he.value,he.classList.toggle("is-placeholder",!le),P&&le&&D.ap_region&&(delete D.ap_region,Ge("ap_region"))}),ke?.addEventListener("input",()=>{xe=ke.value,(D.ap_name||re)&&(delete D.ap_name,re="",Ge("ap_name"),Re())}),Ne?.addEventListener("input",()=>{N=Ne.value,D.ap_dept&&(delete D.ap_dept,Ge("ap_dept"))}),ot?.addEventListener("input",()=>{Ve=ot.value,(D.ap_email||re)&&(delete D.ap_email,re="",Ge("ap_email"),Re())}),dt?.addEventListener("input",()=>{if(M=dt.value,q+=1,se||Se>0){se="",I();const at=w.querySelector("#au-ap_phone-hint");at&&(at.textContent="");const St=w.querySelector('[data-role="ap-novcode-wrap"]');St&&(St.hidden=!0),mt.close();const $t=w.querySelector('[data-act="ap-send-code"]');$t&&($t.disabled=!1,$t.textContent="获取验证码")}(D.ap_phone||re)&&(delete D.ap_phone,re="",Ge("ap_phone"),Re())}),ut?.addEventListener("input",()=>{Z=ut.value.replace(/\D/g,"").slice(0,6),ut.value=Z,(D.ap_sms||re)&&(delete D.ap_sms,re="",Ge("ap_sms"),Re())}),lt?.addEventListener("input",()=>{ne=lt.value;const at=za(ne);me&&(at>=Tn*.8?(me.textContent=`${at} / ${Tn}`,me.hidden=!1):me.hidden=!0),D.ap_overview&&at<=Tn&&(delete D.ap_overview,Ge("ap_overview"))}),nt?.addEventListener("change",()=>{ye=nt.checked,ye&&D.ap_consent&&(delete D.ap_consent,Ge("ap_consent"))}),w.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",at=>{const St=an(M);if(St){D.ap_phone=St,Ge("ap_phone"),dt?.focus({preventScroll:!0});return}if(!ye){c=()=>{ye=!0,nt&&(nt.checked=!0),delete D.ap_consent,Ge("ap_consent"),rn()},ht("consent_ask",at.currentTarget);return}rn()}),w.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async at=>{if(at.preventDefault(),Fe)return;D={},re="",F.trim()?za(F.trim())>jr&&(D.ap_org=`机构名称不超过 ${jr} 个字`):D.ap_org="请输入机构名称",(!P||!le)&&(D.ap_region="请选择所在地区"),xe.trim()?za(xe.trim())>lo&&(D.ap_name=`姓名不超过 ${lo} 个字`):D.ap_name="请输入姓名",za(N.trim())>As&&(D.ap_dept=`部门 / 职务不超过 ${As} 个字`),mo(Ve)||(D.ap_email="请输入有效的电子邮箱");const St=an(M);St&&(D.ap_phone=St),/^\d{6}$/.test(Z.trim())||(D.ap_sms="请输入 6 位短信验证码"),za(ne)>Tn&&(D.ap_overview=`项目概况不超过 ${Tn} 个字`),ye||(D.ap_consent=Ri);for(const $t of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ge($t);if(Re(),Object.keys(D).length>0){const $t=Object.keys(D)[0],_t=$t==="ap_region"?P?"au-ap_city":"au-ap_prov":`au-${$t}`;w.querySelector(`#${_t}`)?.focus({preventScroll:!0});return}Fe=!0,ft("正在提交…","提交开通申请");try{if(r=await t.submitOrgApplication({organizationName:F.trim(),province:P,city:le,contactName:xe.trim(),departmentTitle:N.trim()||void 0,email:Tt(Ve),phone:Tt(M),smsCode:Z.trim(),projectOverview:ne.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,ge()}catch($t){if(n)return;Fe=!1,re=$t instanceof Error?$t.message:"暂时无法提交开通申请，请稍后再试。",ft("正在提交…","提交开通申请"),Re()}})}function Ta(){mt.close();const w=e.querySelector('[data-role="reg-body-host"]');if(!w)return;w.setAttribute("aria-labelledby","au-tab-"+s);const A=s==="join"?"register-join":"org-application",Y=t.authCapabilities.has(A)?"":`<div class="au-notice-soft au-form-notice" role="status">${uo}<span>${Rs[A]}</span></div>`;s==="join"?(w.innerHTML=Y+Zt(),Vt(w)):(w.innerHTML=Y+ra(),cn(w))}function Pt(w,A=!1){s===w||Fe||(s=w,D={},re="",m="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(Y=>{const he=Y.dataset.tab===w;Y.setAttribute("aria-selected",String(he)),Y.tabIndex=he?0:-1,he&&A&&Y.focus({preventScroll:!0})}),ho(e),Ta(),e.querySelector(".au-left")?.scrollTo({top:0}))}function da(){if(r)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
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
        `};const w=p;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(w.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(w.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(w.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Wo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(w.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(w.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${re?"":"hidden"}>
          ${bn}
          <span data-role="ferr-text">${o(re)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${h?"disabled":""}>${h?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function ya(w){T(),E=w,V=window.setInterval(()=>{E-=1,E<=0&&T();const A=e.querySelector('[data-act="iv-send-sec"]');A&&(A.disabled=E>0,A.textContent=E>0?`${E} 秒后重发`:ce?"重新获取":"获取验证码")},1e3)}function $a(w){return w.requiredSecondaryChannel!==void 0?w.requiredSecondaryChannel:Xc(w.kind,w.role,w.targetChannel)}function Ze(w){return Tt(w).toLowerCase().replace(/[\s\-()]/g,"")}function gt(w,A){if(!w)return!1;const Y=Ze(A.targetValue);if(!Y)return!1;const he=A.targetChannel==="email"?w.email:w.phone;return!!he&&Ze(he)===Y}async function tt(w){const A=w==="phone"?an(O):mo(O)?"":"请输入有效的电子邮箱";if(A){D.iv_sec=A,Ge("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete D.iv_sec,Ge("iv_sec");const Y=Tt(O),he=++ee,ke=e.querySelector('[data-act="iv-send-sec"]');ke&&(ke.disabled=!0,ke.textContent="发送中…");try{const Ne=await t.sendVerificationCode({target:Y,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||he!==ee||Tt(O)!==Y)return;ce=Ne.maskedTarget||hn(Y);const ot=e.querySelector("#au-iv_sec-hint");ot&&(ot.textContent=`验证码已发送至 ${ce}`);const dt=e.querySelector('[data-role="iv-novcode-wrap"]');dt&&(dt.hidden=!1),ya(Ne.cooldownSeconds||60),ke&&(ke.disabled=!0,ke.textContent=`${E} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Ne){if(n||he!==ee||Tt(O)!==Y)return;ke&&(ke.disabled=!1,ke.textContent=ce?"重新获取":"获取验证码"),re=Ne instanceof Error?Ne.message:"暂时无法发送验证码，请稍后再试。",Re()}}function Va(){if(b)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(x&&x.status==="accepted"){const me=x.kind==="owner",nt=me?"机构已完成开通":"邀请已被接受",at=g?`该${me?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(x.organizationName)}</b>。`:`该${me?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(x.organizationName)}</b>。`;return{title:`${nt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${nt}</h1>
          <p class="au-lead">${at}</p>
          <button type="button" class="au-secondary" data-act="${g?"iv-back-ws":"back-login"}"><span>${g?"进入工作区":"前往登录"}</span></button>
        `}}if(f||!x||x.status!=="pending"){const me=x?.kind==="owner",nt=x?.organizationName?o(x.organizationName):"",at=x?.inviterName?o(x.inviterName):"机构管理员";let St="邀请链接已失效",$t="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return f==="unavailable"?(St="暂时无法核验邀请",$t=o(Rs.invitation)):f==="temporary"?(St="暂时无法核验链接",$t="暂时无法读取邀请信息，请稍后重试。"):x?.status==="expired"?(St=me?"开通链接已过期":"邀请链接已过期",$t=me?`开通${nt?`<b>${nt}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${nt?`<b>${nt}</b>的`:""}邀请链接已过期，请联系${at}重新发送。`):x?.status==="revoked"&&(St=me?"开通链接已撤销":"邀请已撤销",$t=me?`开通${nt?`<b>${nt}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${nt?`<b>${nt}</b>的`:""}邀请已被撤销，如需加入请联系${at}重新发送。`),{title:`${St} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${St}</h1>
          <p class="au-lead">${$t}</p>
          ${f==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${g?"iv-back-ws":"back-login"}"><span>${g?"返回工作区":"返回登录"}</span></button>
        `}}const w=x,A=w.kind==="owner",Y=A?"开通机构":"加入机构",he=w.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",ke=w.targetChannel==="phone"?Yl(w.targetValue):w.targetValue;if(g){if(gt(g,w)){const St=A?`<b>${o(w.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`:`${o(w.inviterName||"机构管理员")}邀请你以${o(w.roleLabel||"成员")}身份加入<b>${o(w.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`;return{title:`${Y} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${Y}</h1>
            <p class="au-lead">${St}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(w.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(w.roleLabel||(A?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(g.displayName)} ｜ ${o(ke)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${re?"":"hidden"}>
              ${bn}
              <span data-role="ferr-text">${o(re)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Fe?"disabled":""}>
              ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${A?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const me=hn(w.targetValue),nt=g.email||(g.phone?Yl(g.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${A?`该开通链接面向 <b>${o(me)}</b> 开通${o(w.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(me)}</b> 加入${o(w.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(g.displayName)}${nt?` ｜ ${o(nt)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(me)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(w.accountExists){const me=A?`<b>${o(w.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`:`${o(w.inviterName||"机构管理员")}邀请你以${o(w.roleLabel||"成员")}身份加入<b>${o(w.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`;return{title:`${Y} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Y}</h1>
          <p class="au-lead">${me}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(w.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(w.roleLabel||(A?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(ke)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${A?"登录并开通":"登录并加入"}</span></button>
        `}}const Ne=A?`<b>${o(w.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`:`${o(w.inviterName||"机构管理员")}邀请你以${o(w.roleLabel||"成员")}身份加入<b>${o(w.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(w.expiresAt)}</span>`,ot=A?"完成开通":"注册并加入",dt=$a(w),ut=A?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Zl}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${w.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(ke)}</span>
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
            <span class="au-lab-t">${he}</span>
            <span class="au-lab-status">${Zl}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(ke)}</span>
          </div>
        </div>`,lt=dt?(()=>{const me=dt==="phone",nt=me?"手机号码":"电子邮箱",at=me?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",St=me?"短信验证码":"邮件验证码",$t=me?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${D.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${nt}</label>
                  ${po("au-iv-sec-info",`${nt}说明`,[at])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${me?"tel":"email"}" inputmode="${me?"tel":"email"}" autocomplete="${me?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(O)}" aria-invalid="${D.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${E>0?"disabled":""}>
                  ${E>0?`${E} 秒后重发`:ce?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(D.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ce?`验证码已发送至 ${o(ce)}`:""}</p>
            </div>

            <div class="au-field ${D.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${St}</label>
                <span data-role="iv-novcode-wrap" ${ce?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${$t}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ae)}" aria-invalid="${D.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(D.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${Y} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${Y}</h1>
        <p class="au-lead">${Ne}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Fe?"disabled":""}>
            ${ut}

            <div class="au-field ${D.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(W)}" aria-invalid="${D.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(D.iv_name??"")}</p>
            </div>

            ${lt}

            <div class="au-field ${D.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${po("au-iv-pwd-info","设置密码说明",Qi)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${B?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ie)}" aria-invalid="${D.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${B?"隐藏密码":"显示密码"}">
                  ${B?wn:$n}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(D.iv_pwd??"")}</p>
            </div>

            ${wt("au-iv_consent","iv_consent",$e,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${re?"":"hidden"}>
              ${bn}
              <span data-role="ferr-text">${o(re)}</span>
            </div>

            <button type="submit" class="au-primary" ${Fe?"disabled":""}>
              ${Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${A?"正在开通…":"正在提交…"}</span>`:`<span>${ot}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Ia(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{ue(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{K(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!x)return;const lt=`#invite?token=${encodeURIComponent(x.token)}`,me=x.kind==="owner"?`登录后即可开通${x.organizationName}`:`登录后即可加入${x.organizationName}`;K(),a.onGoLoginForInvite?a.onGoLoginForInvite(x.targetValue,me,lt):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!x)return;const lt=`#invite?token=${encodeURIComponent(x.token)}`,nt=`请使用 ${hn(x.targetValue)} 登录以${x.kind==="owner"?"开通机构":"接受邀请"}`;K(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(lt,nt):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Fe||!x)){Fe=!0,re="",ge();try{const lt=await t.acceptInvitation({token:x.token});if(n)return;K(),a.onAuthenticated(lt)}catch(lt){if(n)return;Fe=!1,re=lt instanceof Error?lt.message:"暂时无法确认加入，请稍后再试。",ge()}}});const w=e.querySelector('form[data-reg-form="invite"]');if(!w||!x)return;const A=e.querySelector("#au-iv_name"),Y=e.querySelector("#au-iv_sec"),he=e.querySelector("#au-iv_seccode"),ke=e.querySelector("#au-iv_pwd"),Ne=e.querySelector("#au-iv_consent"),ot=x.kind==="owner",dt=ot?"完成开通":"注册并加入",ut=$a(x);A?.addEventListener("input",()=>{W=A.value,(D.iv_name||re)&&(delete D.iv_name,re="",Ge("iv_name"),Re())}),Y?.addEventListener("input",()=>{if(O=Y.value,ee+=1,ce||E>0){ce="",T();const lt=e.querySelector("#au-iv_sec-hint");lt&&(lt.textContent="");const me=e.querySelector('[data-role="iv-novcode-wrap"]');me&&(me.hidden=!0),mt.close();const nt=e.querySelector('[data-act="iv-send-sec"]');nt&&(nt.disabled=!1,nt.textContent="获取验证码")}(D.iv_sec||re)&&(delete D.iv_sec,re="",Ge("iv_sec"),Re())}),he?.addEventListener("input",()=>{ae=he.value.replace(/\D/g,"").slice(0,6),he.value=ae,(D.iv_seccode||re)&&(delete D.iv_seccode,re="",Ge("iv_seccode"),Re())}),ke?.addEventListener("input",()=>{Ie=ke.value,(D.iv_pwd||re)&&(delete D.iv_pwd,re="",Ge("iv_pwd"),Re())}),Ne?.addEventListener("change",()=>{$e=Ne.checked,$e&&D.iv_consent&&(delete D.iv_consent,Ge("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",lt=>{if(!ut)return;const me=ut==="phone"?an(O):mo(O)?"":"请输入有效的电子邮箱";if(me){D.iv_sec=me,Ge("iv_sec"),Y?.focus({preventScroll:!0});return}if(!$e){c=()=>{$e=!0,Ne&&(Ne.checked=!0),delete D.iv_consent,Ge("iv_consent"),tt(ut)},ht("consent_ask",lt.currentTarget);return}tt(ut)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",lt=>{B=!B;const me=lt.currentTarget;if(ke){const nt=ke.selectionStart,at=ke.selectionEnd;ke.type=B?"text":"password",ke.focus({preventScroll:!0}),nt!==null&&at!==null&&ke.setSelectionRange(nt,at)}me.setAttribute("aria-label",B?"隐藏密码":"显示密码"),me.innerHTML=B?wn:$n}),w.addEventListener("submit",async lt=>{if(lt.preventDefault(),Fe||!x)return;if(D={},re="",W.trim()?za(W.trim())>lo&&(D.iv_name=`姓名不超过 ${lo} 个字`):D.iv_name="请输入姓名",ut){const at=ut==="phone"?an(O):mo(O)?"":"请输入有效的电子邮箱";at&&(D.iv_sec=at),/^\d{6}$/.test(ae.trim())||(D.iv_seccode=ut==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const me=el(Ie);me&&(D.iv_pwd=me),$e||(D.iv_consent=Ri);const nt=ut?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const at of nt)Ge(at);if(Re(),Object.keys(D).length>0){const at=Object.keys(D)[0];e.querySelector(`#au-${at}`)?.focus({preventScroll:!0});return}Fe=!0,ft(ot?"正在开通…":"正在提交…",dt);try{const at=await t.acceptInvitation({token:x.token,displayName:W.trim(),password:Ie,consentAcceptedAt:new Date().toISOString(),...ut?{secondaryContact:Tt(O),secondaryVerificationCode:ae.trim()}:{}});if(n)return;K(),a.onAuthenticated(at)}catch(at){if(n)return;Fe=!1,re=at instanceof Error?at.message:"暂时无法完成激活，请稍后再试。",ft(ot?"正在开通…":"正在提交…",dt),Re()}})}function de(w){w.querySelectorAll('[data-act="back-login"]').forEach(A=>{A.addEventListener("click",()=>{K(),a.onBackToLogin()})})}function Ae(w){return`<div class="au-logo">${rc}</div>${w}`}function ge(){S?.(),S=null,mt.close();let w="";if(p||r){const A=da();document.title=A.title,w=A.bodyHtml}else if(L){const A=Va();document.title=A.title,w=A.bodyHtml}else document.title="注册 ｜ PACOM Station",w=`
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
          ${uc()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,de(e),e.querySelectorAll('[data-act="open-contact"]').forEach(A=>{A.addEventListener("click",Y=>{ht("contact",Y.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",A=>{!p||!t.withdrawJoinApplication||h||ht("withdraw_confirm",A.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(A=>{A.addEventListener("click",()=>{const Y=A.dataset.copyVal??"";Y&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(Y).catch(()=>{}),A.classList.add("is-copied"),A.setAttribute("aria-label","已复制申请单号"),A.innerHTML=cc,be!==null&&window.clearTimeout(be),be=window.setTimeout(()=>{be=null,A.classList.remove("is-copied"),A.setAttribute("aria-label","复制申请单号"),A.innerHTML=Wo},1800))})}),!p&&!r&&!L?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(A=>{A.addEventListener("click",()=>{const Y=A.dataset.tab;Y&&Pt(Y,!1)}),A.addEventListener("keydown",Y=>{const he=tn.indexOf(s);Y.key==="ArrowRight"?(Y.preventDefault(),Pt(tn[(he+1)%tn.length],!0)):Y.key==="ArrowLeft"?(Y.preventDefault(),Pt(tn[(he-1+tn.length)%tn.length],!0)):Y.key==="Home"?(Y.preventDefault(),Pt(tn[0],!0)):Y.key==="End"&&(Y.preventDefault(),Pt(tn[tn.length-1],!0))})}),Ta(),ho(e)):L&&!b&&Ia(),S=gc(e)}function we(){const w=e.querySelector("main.au-group");if(!w)return;const A=Va();document.title=A.title,w.innerHTML=Ae(A.bodyHtml),de(w),b||Ia()}async function ue(w=!1){if(!(n||b)){b=!0,x=null,f=null,w?we():ge();try{const A=await t.getInvitationPreview($);if(n)return;Mu(A,$)?(x=A,W=A.prefillName??""):f="temporary"}catch(A){if(n)return;if(!t.authCapabilities.has("invitation"))f="unavailable";else{const Y=A&&typeof A=="object"&&"status"in A?A.status:void 0,he=A&&typeof A=="object"&&"code"in A?A.code:void 0;f=Y===410||Y===404&&he==="NOT_FOUND"?"invalid":"temporary"}}if(b=!1,we(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!g&&x?.status==="pending"&&!x.accountExists){const A=$a(x),Y=W.trim()?A?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(Y)?.focus({preventScroll:!0})}else if(w){const A=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");A?.tagName==="H1"&&(A.tabIndex=-1),A?.focus({preventScroll:!0})}}}}L&&$&&!p&&!r?ue():(ge(),!L&&!p&&!r&&ie.replace(/\D/g,"").length===9&&(Et(ie),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Nu(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Hu(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Rs as A,ad as F,Qc as P,Jc as a,Na as b,Pu as c,Bu as d,zu as e,Ru as f,Tu as g,ma as h,Nu as i,je as j,Fu as k,td as l,Ou as m,Fl as n,Hu as p,Lr as r,ka as s,Du as u,ta as w};
