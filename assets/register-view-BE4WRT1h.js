import{P as Bl,j as Ki,R as yo,k as Zr,n as An,e as so,h as Gr,B as ta,l as Kr,M as ko,z as Yr,a as ni,b as Xr,g as Jr}from"./contracts-noidinfs.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const ms={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Qr="密码登录尚未接通。",ec=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function tc(e){const t=ec.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const ac=new Set(Bl.filter(e=>e!=="password-username"));function xp(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):ac;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(Bl.filter(n=>a.has(n)))}let oi;function kp(e){oi=e}const ia={get persistent(){return oi?.persistent??globalThis.localStorage},get tab(){return oi?.tab??globalThis.sessionStorage}};function en(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function Ol(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Sa(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function La(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function wi(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(La(a,e,t).map(S=>S.id)),d=n.filter(S=>S.floorId===e&&(!l||i.has(S.deviceId))),f=new Set(d.map(S=>S.id));return{alarms:d,orders:s.filter(S=>S.floorId===e&&(!l||(S.deviceId?i.has(S.deviceId):!!(S.alarmId&&f.has(S.alarmId)))))}}function Za(e,t){const a=e.projects.filter(S=>t.allowedProjectIds.includes(S.id)),n=new Set(a.map(S=>S.id)),s=e.buildings.filter(S=>n.has(S.projectId)&&t.allowedBuildingIds.includes(S.id)),l=new Set(s.map(S=>S.id)),i=e.floors.filter(S=>l.has(S.buildingId)&&t.allowedFloorIds.includes(S.id)),d=new Set(i.map(S=>S.id)),f=e.zones.filter(S=>d.has(S.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(S.id)));return{projects:a,buildings:s,floors:i,zones:f}}function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Ns(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const Io=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Co(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function si(e,t){const a=Io(e.names.at(-1));if(a===t)return!0;const n=Co(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Co(a))}function nc(e,t){const a=e.names.slice(0,-1).map(Io);function n(l){let i=t;for(const d of l){if(!i.startsWith(d))return!1;i=i.slice(d.length).replace(/^\//,"")}return si(e,i)}function s(l){let i=t;for(const d of[...l].reverse()){if(!i.endsWith(d))return!1;i=i.slice(0,-d.length).replace(/\/$/,"")}return si(e,i)}return a.some((l,i)=>{const d=a.slice(i);return n(d)||s(d)})}function oc(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Co(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function sc(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(S=>si(S,n));if(s.length)return s;const l=e.filter(S=>nc(S,n));if(l.length)return l;const i=a.join(""),d=S=>Io(S.names.at(-1)),f=e.some(S=>S.level==="floor")?oc(a):[];return e.filter(S=>{const c=d(S),p=S.names.slice(0,-1).map(Io),h=p.join("");function w(j){const v=j.indexOf(p[0]??""),u=p[1];return v>=0&&u?j.every((b,$)=>$===v||(/^\d+$/.test(b)?u===b:u.includes(b))):j.every(b=>/^\d+$/.test(b)?p.includes(b):h.includes(b))}if(a.includes(c)&&w(a.filter(j=>j!==c)))return!0;if(f.length){if(S.level==="floor")return f.some(j=>(S.floorNumber===j.number||Co(c)===j.number)&&w(j.parents));if(Co(i)!==void 0)return!1}const g=Io(S.place??"");return c.includes(i)||g&&g.includes(i)?!0:a.length>1&&a.some(j=>c.includes(j)||g.includes(j))&&a.every(j=>c.includes(j)||h.includes(j)||g.includes(j))})}const ic={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<path d="M13 21h8"/><path d="m15 5 4 4"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function lc(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function qe(e,t=16,a=""){const n=lc(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${ic[e]}</svg>`}const ws="pacom.web.spaceScope.v1";function rc(){try{if(ia.tab){const e=ia.tab.getItem(ws);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let fs;function Ga(){return fs??=rc()}function _a(e){fs=e;try{ia.tab&&ia.tab.setItem(ws,JSON.stringify(e))}catch{}return fs}function cc(){try{return!!ia.tab.getItem(ws)}catch{return!1}}function Yi(){fs={level:"all-projects"};try{ia.tab&&ia.tab.removeItem(ws)}catch{}}function Si(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ra(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function dc(e){const t=Za(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(g=>({key:"project:"+g.id,names:[g.name],level:"project",place:[g.province,g.city,g.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(g=>[g.id,g.name])),l=new Map(t.buildings.map(g=>[g.id,{key:["building",g.projectId,g.id].join(":"),names:[s.get(g.projectId),g.name],parent:"project:"+g.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),d=a==="floor"?[...t.floors].sort((g,j)=>+(j.kind==="roof")-+(g.kind==="roof")||Number(Ns(j))-Number(Ns(g))).map(g=>{const j=l.get(g.buildingId);return{key:"floor:"+j.key.slice(9)+":"+g.id,names:[...j.names,g.name],parent:j.key,level:"floor",floorNumber:Ns(g),alarm:i.has(g.id)}}):[],f={key:"all",level:"all",names:["全部项目"]},S=[f,...n,...a==="project"?[]:l.values(),...d],c=new Map(S.map(g=>[g.key,g])),p=new Map;for(const g of S){if(!g.parent)continue;const j=p.get(g.parent);j?j.push(g):p.set(g.parent,[g])}const h=e.scope??Ga();let w=ra(h);return a==="project"&&h.level!=="all-projects"&&(w="project:"+h.projectId),a==="building"&&h.level==="floor"&&(w=["building",h.projectId,h.buildingId].join(":")),{choices:S,byKey:c,children:p,roots:[f,...n],selected:c.get(w)??f,granularity:a,projectCount:n.length}}function Us({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Nl(e,t){const a=p=>p.names.at(-1);function n(p,h=""){const w=p.key===e.selected.key,g=e.children.has(p.key),j=p.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",v=g?`<span class="pacom-space-chevron" aria-hidden="true">${qe("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${w?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(p.key)}" aria-current="${w}" tabindex="-1"${g?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(p))}${j}</span>${h?"<small>"+o(h)+"</small>":""}</span>${v}
    </button></div>`}function s(p,h,w){const g=w?o(a(w)):"项目",j=p==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回楼宇列表">${qe("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${p}" data-pane-path="${o(w?.key??"root")}" ${t.column===p?"data-shown":""}>
      <div class="pacom-space-pop-label">${j}<span role="heading" aria-level="2">${g}</span></div>${h.map(v=>n(v)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let d,f=!0;if(t.query.trim()){const p=sc(e.choices,t.query),h={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},w=p[0]?.level,g=w&&p.every(u=>u.level===w)?h[w]:"搜索结果",j=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";d=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${p.length?g+" "+p.length:j}</div>
      ${p.map(u=>n(u,u.names.slice(0,-1).join(" / ")||(u.place&&!a(u).includes(t.query.trim())?u.place:""))).join("")}</div>`;const v=e.byKey.get(t.searchRoot??"");if(!v)return d;f=v.level==="project"}else d=s("project",e.roots);if(!l||!e.children.has(l.key))return d;const S=f?s("building",e.children.get(l.key),l):"",c=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return d+S+c}function pc(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((d,f)=>f<n.length-1?`<span class="pacom-path-muted">${o(d)}</span>`:o(d)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${qe("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${qe("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${qe("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Nl(t,a)}</div></div>`:""}
    </div>`}function io(){let e,t,a=!1,n=!1,s=!1,l=!1,i,d,f=null,S="",c;const p=new Map;let h,w=!1,g;function j(v){v?.querySelectorAll("[data-pane-path]").forEach(u=>{u.getClientRects().length&&p.set(u.dataset.panePath,u.scrollTop)})}return{deferWhileComposing(v){return!w||!d?.isConnected?!1:(g=v,!0)},render(v){h?.abort(),i=void 0,w=!1,g=void 0;const u=typeof document>"u"?null:document.activeElement,b=a&&v.isOpen?d:void 0;f&&u===f&&!v.isOpen&&(n=!0),b?j(b):p.clear();const $=b?.querySelector("[data-search-results]")?.scrollTop??0;if(p.set("results",$),S="",u&&b?.contains(u)){const M=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(Q=>u.hasAttribute(Q));S=M?"["+M+'="'+CSS.escape(u.getAttribute(M)??"")+'"]':"[data-global-space-search]"}return d=void 0,c=a&&v.isOpen&&typeof HTMLInputElement<"u"&&u instanceof HTMLInputElement&&u.hasAttribute("data-global-space-search")?[u.selectionStart??0,u.selectionEnd??0]:void 0,e=dc(v),!a||!v.isOpen?t=Us(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...Us(e),query:t.query}),a=v.isOpen,pc(v,e,t)},bind(v,u){const b=v.querySelector("button.pacom-path-trigger");f=b,n&&b&&(b.focus({preventScroll:!0}),n=!1),b?.addEventListener("pointerdown",x=>{l=x.pointerType==="mouse"}),b?.addEventListener("click",x=>{x.stopPropagation(),s=x.detail===0,u.onToggle()});function $(x){u.onPick(_a(Si(x.key)))}const M=v.querySelector('[data-role="global-space-pop"]');if(v.querySelectorAll("[data-global-space-pick]").forEach(x=>{M?.contains(x)||x.addEventListener("click",I=>{I.stopPropagation();const Z=e.byKey.get(x.dataset.globalSpacePick);Z&&(i?.(!1),$(Z))})}),!a||!b)return;const Q=M?.querySelector("[data-global-space-search]"),N=M?.querySelector(".pacom-space-pop-cols");if(!M||!Q||!N)return;d=M,M.toggleAttribute("data-keyboard-focus",s),h=new AbortController;const{signal:ce}=h;function ue(){w=!1;const x=g;g=void 0,x&&queueMicrotask(()=>{v.isConnected&&x()})}function W(x=!1){ce.aborted||(h?.abort(),i=void 0,a=!1,d=void 0,u.onDismiss(),ue(),M.remove(),b.setAttribute("aria-expanded","false"),x&&b.focus({preventScroll:!0}))}i=W,M.addEventListener("pointerdown",()=>{s=!1,M.removeAttribute("data-keyboard-focus")});const oe=M.querySelector("[data-clear-space-search]"),fe=e.children.size?e.granularity==="floor"&&e.choices.some(x=>x.level==="floor")?3:2:1,Ue=window.matchMedia("(any-hover: hover)");function ye(){const x=b.getBoundingClientRect(),I=window.visualViewport,Z=I?.width??innerWidth,ne=I?.height??innerHeight,ve=I?.offsetLeft??0,Pe=I?.offsetTop??0;if(x.bottom<=Pe||x.top>=Pe+ne||x.right<=ve||x.left>=ve+Z){W();return}const V=Math.max(0,Z-16),$e=N.children.length,me=V<520,Ie=Math.min(V,!me&&fe>1?520:400),ge=Math.max(ve+8,Math.min(x.left,ve+Z-8-Ie)),Ee=Math.min(ve+Z-8-ge,400+(fe-1)*240),B=fe>1?Math.min(240,Math.max(140,(Ee-400)/(fe-1))):0,A=Math.min(400,Ee-B*(fe-1)),de=me?Ie:A+B*($e-1),D=Pe+ne-x.bottom-14,X=x.top-Pe-14,De=D<220&&X>D;M.toggleAttribute("data-narrow",me),M.toggleAttribute("data-stacked",me&&(Ue.matches||l)),M.toggleAttribute("data-up",De),N.dataset.columns=String($e),N.style.setProperty("--pacom-picker-first",A+"px"),N.style.setProperty("--pacom-picker-child",B+"px"),N.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((De?X:D)-Q.parentElement.offsetHeight)/fe))+"px"),M.style.width=de+"px",M.style.maxHeight=Math.max(0,De?X:D)+"px";const it=(!I||I.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");M.style.left=it?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${Ie+8}px))`:ge+"px",M.style.top=(De?x.top-6-M.offsetHeight:x.bottom+6)+"px";const et=new Set(Array.from(N.children).filter(nt=>nt.getClientRects().length).map(nt=>nt.dataset.panePath));N.querySelectorAll("[aria-expanded]").forEach(nt=>{nt.setAttribute("aria-expanded",String(et.has(nt.dataset.globalSpacePick)))})}function xe(x=N){return[...x.querySelectorAll(".pacom-space-pop-item")].filter(I=>I.getClientRects().length)}function _e(x,I=!1,Z=!0){if(!x||(N.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(V=>{V.tabIndex=-1}),x.tabIndex=0,I&&x.focus({preventScroll:!0}),!Z))return;const ne=x.closest(".pacom-space-pop-col"),ve=x.getBoundingClientRect(),Pe=ne.getBoundingClientRect();ve.top<Pe.top?ne.scrollTop+=ve.top-Pe.top:ve.bottom>Pe.bottom&&(ne.scrollTop+=ve.bottom-Pe.bottom)}function We(){for(const x of N.querySelectorAll(".pacom-space-pop-col")){const I=p.get(x.dataset.panePath??"results");I!==void 0&&(x.scrollTop=I)}}function Te(x=!1,I){j(M);const Z=document.activeElement,ne=Z?.closest("[data-global-space-pick]"),ve=N.contains(Z),Pe=document.createElement("template");Pe.innerHTML=Nl(e,t);const V=Array.from(Pe.content.children);for(const[ge,Ee]of V.entries()){const B=N.children[ge];B?B.dataset.panePath!==Ee.dataset.panePath||B.dataset.query!==Ee.dataset.query?B.replaceWith(Ee):B.toggleAttribute("data-shown",Ee.hasAttribute("data-shown")):N.append(Ee)}for(;N.children.length>V.length;)N.lastElementChild.remove();for(const ge of N.querySelectorAll("[data-global-space-pick]")){const Ee=ge.dataset.globalSpacePick===e.selected.key;ge.setAttribute("aria-current",String(Ee)),ge.closest(".pacom-space-choice").classList.toggle("is-active",Ee)}oe.hidden=!t.query,ye(),We();const $e=xe(),me=I&&$e.find(ge=>ge.dataset.globalSpacePick===I)||x&&$e.find(ge=>ge.closest("[data-shown]"))||$e.find(ge=>ge===ne)||$e.find(ge=>ge.getAttribute("aria-current")==="true")||$e[0],Ie=x||ve&&!N.contains(document.activeElement);_e(me,Ie,Ie)}function H(x,I,Z){const ne=e.children.has(x.key);if(!ne&&Z!=="hover")return;const ve=!!I.closest("[data-search-results]"),Pe=Z==="confirm"?void 0:ve?ne?x.key:void 0:t.searchRoot;let V=t.project,$e=t.building,me=t.column;if(x.level==="project"||x.level==="all")V=ne?x.key:"",(Z!=="hover"||V!==t.project||Pe!==t.searchRoot)&&($e="",me=ne?"building":"project");else if(x.level==="building")V=x.parent,$e=ne?x.key:"",me=ne?"floor":"building";else if(ve&&Z==="hover")V="",$e="",me="project";else return;Z==="hover"&&V===t.project&&$e===t.building&&me===t.column&&Pe===t.searchRoot||(Z==="confirm"&&(Q.value=t.query=""),Object.assign(t,{project:V,building:$e,column:me,searchRoot:Pe}),Te(Z!=="hover",Z==="confirm"?x.key:void 0))}function F(x){const I=e.byKey.get(x.dataset.globalSpacePick);if(I)if(e.children.has(I.key)){const Z=e.selected.key!==I.key||ra(Ga())!==I.key;e.selected=I,H(I,x,"confirm"),Z&&$(I)}else n=!0,W(!0),$(I)}function z(x){const I=x==="project"?t.project:t.building;I===t.searchRoot&&(t.searchRoot=void 0),t.column=x,t.building="",x==="project"&&(t.project=""),Te(!0,I)}let P,K;function ke(){clearTimeout(K),P=void 0}M.addEventListener("pointermove",x=>{if(x.pointerType!=="mouse"||x.buttons||w)return;l||(l=!0,!Ue.matches&&M.hasAttribute("data-narrow")&&ye());const I=x.target.closest("[data-global-space-pick]")??void 0;I!==P&&(ke(),I&&(P=I,K=setTimeout(()=>{const Z=e.byKey.get(I.dataset.globalSpacePick);!ce.aborted&&I.isConnected&&I.matches(":hover")&&Z&&H(Z,I,"hover")},120)))}),M.addEventListener("pointerleave",ke),M.addEventListener("pointerdown",ke),ce.addEventListener("abort",ke,{once:!0}),M.showPopover?.(),ye();const Le=xe();if(_e(Le.find(x=>x.getAttribute("aria-current")==="true")??Le[0]),We(),S){const x=M.querySelector(S);x?.matches(".pacom-space-pop-item")&&x.getClientRects().length?_e(x,!0):(x?.getClientRects().length?x:Q).focus({preventScroll:!0})}c&&Q.setSelectionRange(...c);function Je(){!w&&t.query!==Q.value&&(ke(),t={...Us(e),query:Q.value},Te())}Q.addEventListener("compositionstart",()=>{w=!0}),Q.addEventListener("compositionend",()=>{ue(),Je()}),Q.addEventListener("input",Je),M.addEventListener("click",x=>{x.stopPropagation();const I=x.target.closest("button");if(!I)return;if(I.hasAttribute("data-close-space"))return W(!0);if(I.hasAttribute("data-clear-space-search")){Q.value="",Je(),Q.focus();return}const Z=I.dataset.spaceBack;if(Z==="project"||Z==="building")return z(Z);I.hasAttribute("data-global-space-pick")&&F(I)}),M.addEventListener("keydown",x=>{if(ke(),x.isComposing||w||x.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(x.key)&&(s=!0,M.setAttribute("data-keyboard-focus","")),x.key==="Escape"||x.key==="Tab"&&x.shiftKey&&x.target===Q){x.preventDefault(),x.stopPropagation(),W(!0);return}const I=x.target;if(I===Q){if(x.key==="Enter"&&t.query.trim()){const me=xe(N.querySelector("[data-search-results]")??N);me.length===1&&(x.preventDefault(),F(me[0]));return}if(x.key!=="ArrowDown"&&x.key!=="ArrowUp")return}const Z=I.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),ne=I.closest(".pacom-space-pop-col");if(x.key==="ArrowRight"&&Z){const me=e.byKey.get(Z.dataset.globalSpacePick);me&&e.children.has(me.key)&&(x.preventDefault(),H(me,Z,"right"));return}if(x.key==="ArrowLeft"&&ne&&!ne.hasAttribute("data-search-results")){const me=ne.dataset.spaceColumn==="floor"?"building":ne.dataset.spaceColumn==="building"?"project":void 0;me&&(x.preventDefault(),z(me));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(x.key))return;const ve=xe(ne??N);if(!ve.length)return;x.preventDefault();const Pe=Z?ve.indexOf(Z):-1,V=ve.length-1,$e=x.key==="Home"?0:x.key==="End"?V:x.key==="ArrowDown"?Math.min(V,Pe+1):Pe<0?V:Math.max(0,Pe-1);_e(ve[$e],!0)});const ae=x=>{x.target instanceof Node&&!M.contains(x.target)&&!b.contains(x.target)&&W()};document.addEventListener("focusin",ae,{signal:ce}),document.addEventListener("pointerdown",ae,{capture:!0,signal:ce});const le=()=>{if(ye(),!ce.aborted&&!xe().some(x=>x.tabIndex===0)){const x=xe();_e(x.find(I=>I.getAttribute("aria-current")==="true")??x[0],!!N.contains(document.activeElement))}};window.addEventListener("resize",le,{signal:ce}),document.addEventListener("transitionend",x=>{!M.contains(x.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(x.propertyName)&&le()},{capture:!0,signal:ce}),window.visualViewport?.addEventListener("resize",le,{signal:ce}),window.visualViewport?.addEventListener("scroll",ye,{signal:ce}),document.addEventListener("scroll",x=>{M.contains(x.target)||ye()},{capture:!0,signal:ce});const Ye=new IntersectionObserver(x=>{x.some(I=>!I.isIntersecting)&&W()});Ye.observe(b);const J=new MutationObserver(()=>{M.isConnected||h?.abort()});J.observe(v.ownerDocument.body,{childList:!0,subtree:!0}),ce.addEventListener("abort",()=>{J.disconnect(),Ye.disconnect()},{once:!0})}}}function uc(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,d)=>{const f=t.get(i);if(f&&f.expiresAt>Date.now())return f.promise;const S={promise:d(),expiresAt:1/0};return t.set(i,S),S.promise.then(()=>{S.expiresAt=Date.now()+a},()=>{t.get(i)===S&&t.delete(i)}),S.promise};return{adapter:new Proxy(e,{get(i,d,f){if(d==="subscribeFloorEvents")return(c,p,h,w)=>i.subscribeFloorEvents(c,g=>((g.type==="telemetry.updated"||g.type==="device.connectivity")&&t.delete(`getFloorDevices:${c}`),g.type==="alarm.changed"&&(t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`)),p(g)),()=>{t.delete(`getFloorDevices:${c}`),t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`),h?.()},w);if(d==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(d==="getFloorDevices")return c=>s(`getFloorDevices:${c}`,()=>i.getFloorDevices(c));if(d==="listAlarms")return c=>s(`listAlarms:${c}`,()=>i.listAlarms(c));if(d==="listWorkOrders")return c=>s(`listWorkOrders:${c}`,()=>i.listWorkOrders(c));const S=Reflect.get(i,d,f);if(typeof S=="function"){const c=String(d),p=c.startsWith("get")||c.startsWith("list")||c.startsWith("subscribe")||c.startsWith("preview");return(...h)=>{p||n();const w=S.apply(i,h);return!p&&w instanceof Promise?w.finally(n):w}}return S}}),clear:n}}const qo=new WeakMap;function gs(e,t){const a=document.activeElement,n=a&&qo.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function Ul(e){const t=qo.get(e);qo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function mc(e){if(e){e.addEventListener("pointerdown",()=>{qo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>Ul(e),0)})}}function Va(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,qo.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,Ul(e),s(l)}),e.addEventListener("input",s)}const Hl=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",fc=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Xi=365,gc=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function Vl(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function vs(e){return e.id||JSON.stringify(e.dataset)}function xi(e){const t=new Map;for(const a of e.querySelectorAll(Hl)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:vs(s.parentElement),bounds:Vl(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?vs(l):void 0,scrollLeft:a.scrollLeft})}return t}function Ln(e,t=xi(e)){for(const a of e.querySelectorAll(Hl)){const n=a.querySelector(gc);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(w=>vs(w)===s.focused)?.focus({preventScroll:!0})),!s||s.button===vs(n))continue;l.getAnimations?.().forEach(h=>h.cancel());const i=s.bounds,d=Vl(l,a);if(!i.width||!d.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const f=i.x-d.x,S=i.y-d.y,c=d.width-i.width-f,p=d.height-i.height-S;l.animate(fc.map(([h,w])=>({offset:h/Xi,left:f*(1-w)+"px",right:c*(1-w)+"px",top:S*(1-w)+"px",bottom:p*(1-w)+"px"})),{duration:Xi,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),d=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:d})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Ji=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Qi(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function vc(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(Ji))(s.scrollLeft||s.scrollTop)&&n.set(Qi(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Ji)){const i=n.get(Qi(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Ea={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Da(e,t,a){const n=Ea[t],s=JSON.stringify(a.scrollContext??[]),l=vc(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?xi(e):new Map,d=document.activeElement,f=d?.closest('[role="tablist"]'),S=f&&e.contains(f)?{label:f.getAttribute("aria-label"),index:[...f.querySelectorAll(Wl)].indexOf(d)}:void 0,c=d?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(d),p=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${p}">
            ${a.menu?a.body:`<div class="pacom-page-layout">${a.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${a.dock??""}
      </div>
    </div>
    ${a.dialogs??""}`;const h=e.querySelector(`#${t}-content`);h&&(h.dataset.scrollKey=s,l?.(h)),bc(e,S),Ln(e,i);const w=e.querySelector(".pacom-unified-rail"),g=w?.querySelector('[aria-current="true"]');w?.addEventListener("focusin",j=>{j.target instanceof HTMLElement&&bs(w,j.target,!0)}),w&&g&&(c&&g.focus({preventScroll:!0}),bs(w,g,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function bs(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),d=a?parseFloat(getComputedStyle(e).paddingLeft):0,f=(S,c,p,h)=>S<p?S-p:Math.max(0,c-h);if(n){const S=l.left+e.clientLeft;e.scrollLeft+=f(i.left,i.right,S+d,S+e.clientWidth-d)}if(s){const S=l.top+e.clientTop;e.scrollTop+=f(i.top,i.bottom,S+d,S+e.clientHeight-d)}}const Wl='button[role="tab"]:not(:disabled)';function bc(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(Wl)],s=f=>n.forEach(S=>{S.tabIndex=S===f?0:-1}),l=n.find(f=>f.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),d=i&&n[t.index]||l;s(d),d&&(i&&d.focus({preventScroll:!0}),bs(a,d)),a.addEventListener("focusout",f=>{(!(f.relatedTarget instanceof Node)||!a.contains(f.relatedTarget))&&s(n.find(S=>S.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",f=>{const S=n.indexOf(f.target);if(S<0||f.altKey||f.ctrlKey||f.metaKey)return;let c;switch(f.key){case"ArrowLeft":c=(S+n.length-1)%n.length;break;case"ArrowRight":c=(S+1)%n.length;break;case"Home":c=0;break;case"End":c=n.length-1;break;default:return}f.preventDefault(),s(n[c]);const p=n[c];p&&(p.focus({preventScroll:!0}),bs(a,p))})}}const Hs=["org_admin","project_admin","operator","space_user"],hc=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function pt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Vs(e){return e?e.slice(0,16).replace("T"," "):"—"}function Yo(e){return e==="deployment"?"系统部署":"运行设置"}async function yc(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,d=a.scope.canViewAuditLogs,f=i||a.role==="operator",S=a.scope.deploymentAccess==="project-directory",c=!S&&a.role!=="space_user";let p="profile";const h=t.mode==="live";let w=[],g=[],j=[],v={state:"loaded"},u={state:"loaded"},b={state:"loaded"};function $(J,x){const{status:I,detail:Z}=Sa(J);return I==="forbidden"?{state:"forbidden",message:`无权查看${x}（403）`}:{state:"error",message:`${x}加载失败：${Z}`}}let M="",Q="all",N="all",ce="all",ue=!1,W=!1,oe="",fe=a.displayName,Ue=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",ye=h?"":"138-0013-8072",xe="",_e="";const We={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Te(J){const[x,I,Z,ne]=await Promise.allSettled([J?t.getSession():Promise.resolve(null),c?t.listOrgMembers():Promise.resolve([]),f?t.listOverrides():Promise.resolve([]),d?t.listAuditLogs():Promise.resolve([])]);I.status==="fulfilled"?(w=I.value,v={state:"loaded"}):(w=[],v=$(I.reason,"成员列表")),Z.status==="fulfilled"?(g=Z.value,u={state:"loaded"}):(g=[],u=$(Z.reason,"限时提权记录")),ne.status==="fulfilled"?(j=ne.value,b={state:"loaded"}):(j=[],b=$(ne.reason,"审计日志")),J&&x.status==="fulfilled"&&x.value&&(a=x.value,n(x.value))}async function H(){await Te(!0),le()}await Te(!1);function F(){const J=["profile"];return c&&J.push("members","roles"),f&&J.push("overrides"),d&&J.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${J.map(x=>{const I=We[x],Z=x==="overrides"?g.filter(ne=>ne.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${p===x}" data-anav="${x}">
                  ${qe(I.icon,16)}
                  <span>${I.label}</span>
                  ${Z>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${Z}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function z(){return p==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':p==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':p==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function P(){const J=a.scope.activeOverrides.filter(I=>I.status==="active"),x=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${pt(a.roleLabel)}</span>
        </div>
        ${h?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${pt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${pt(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${pt(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${pt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${pt(fe)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${pt(Ue)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${pt(ye)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${pt(x)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${pt(S?"按云平台授权查看项目和空间目录。":Ki[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${pt(a.roleLabel)}</span>
          </div>
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">当前写权限状态</span>
              <span class="pacom-setting-desc">写权限独立授予，绝不隐含在只读访问中</span>
            </div>
            <div class="pacom-setting-control" style="flex-wrap:wrap;">
              <span class="pacom-badge ${a.scope.canControlDevices?"pacom-badge--online":"pacom-badge--neutral"}">设备控制：${a.scope.canControlDevices?"允许":"无"}</span>
              ${S?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${J.length>0?J.map(I=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${pt(Yo(I.module))}（${I.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${pt(I.approvedBy)} ｜ 到期时间：${pt(Vs(I.expiresAt))} ｜ 事由：${pt(I.reason)}</span>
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
    `}function K(){if(v.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${pt(v.message??"成员列表加载失败")}</div>`;const J=M.trim().toLowerCase(),x=w.filter(I=>Q!=="all"&&I.role!==Q?!1:J?`${I.displayName} ${I.email} ${I.roleLabel} ${I.scopeSummary}`.toLowerCase().includes(J):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${pt(M)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${Q==="all"?"selected":""}>全部角色（${w.length}）</option>
            ${Hs.map(I=>`<option value="${I}" ${Q===I?"selected":""}>${pt(yo[I])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${x.length} / ${w.length} 人</span>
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
              ${x.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':x.map(I=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${pt(I.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${pt(I.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${pt(I.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${I.role==="org_admin"||I.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${pt(I.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${pt(I.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${I.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${I.status==="active"?"正常":I.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function ke(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Hs.map(J=>{const x=v.state==="loaded"?w.filter(I=>I.role===J).length+" 人":v.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${pt(yo[J])}</span>
                  <span class="pacom-setting-desc">${pt(Ki[J])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${x}</span>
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
                ${hc.map(J=>`
                  <tr>
                    <td><strong style="font-weight:450;">${pt(J.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${J.org_admin.tone}">${pt(J.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${J.project_admin.tone}">${pt(J.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${J.operator.tone}">${pt(J.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${J.space_user.tone}">${pt(J.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Le(){return u.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${pt(u.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${g.filter(x=>x.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${g.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${g.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:g.map(x=>`
                          <tr>
                            <td><strong style="font-weight:450;">${pt(x.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${pt(Yo(x.module))}</span></td>
                            <td>
                              <div>${x.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${pt(Vs(x.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${pt(x.approvedBy)}</div>
                              <div class="pacom-row-sub">${pt(x.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${x.status==="active"?"pacom-badge--online":x.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${x.status==="active"?"生效中":x.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${x.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${pt(x.id)}">提前收回</button>`:`<span class="pacom-row-sub">${x.revokedBy?`${pt(x.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Je(){if(b.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${pt(b.message??"审计日志加载失败")}</div>`;const J=j.filter(x=>{if(N==="success"&&x.result!=="success"||N==="denied"&&x.result==="success")return!1;if(ce!=="all"){const I=`${x.action} ${x.target}`.toLowerCase();if(ce==="control"&&!I.includes("control")&&!I.includes("scene")||ce==="alarm"&&!I.includes("alarm")&&!I.includes("work")||ce==="deploy"&&!I.includes("deploy")&&!I.includes("plan")&&!I.includes("hardware")&&!I.includes("project")&&!I.includes("building")&&!I.includes("floor")&&!I.includes("zone")||ce==="settings"&&!I.includes("settings")||ce==="override"&&!I.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${ce==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${ce==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${ce==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${ce==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${ce==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${ce==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${N==="all"}" data-audit-filter="all">全部（${j.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${N==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${N==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${J.length} 条只读记录</span>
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
              ${J.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':J.map(x=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${pt(x.action)}</div>
                            ${x.detail?`<div class="pacom-row-sub">${pt(x.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${pt(x.target)}</code></td>
                          <td>
                            <div>${pt(x.actor)}</div>
                            <div class="pacom-row-sub">${pt(yo[x.role]??x.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${pt(Vs(x.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${x.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${x.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function ae(){const J=[];if(ue&&l){const x=a.role==="org_admin"?Hs:["project_admin","operator","space_user"];J.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${oe?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${pt(oe)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${x.map(I=>`<option value="${I}" ${I==="space_user"?"selected":""}>${pt(yo[I])}</option>`).join("")}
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
        </div>`)}if(W&&i){const x=w.filter(I=>I.role==="operator");J.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${oe?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${pt(oe)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${x.length===0?'<option value="">暂无运营人员</option>':x.map(I=>`<option value="${pt(I.userId)}">${pt(I.displayName)}（${pt(I.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${pt(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${x.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return J.join("")}function le(){const J=We[p],x=z();Da(e,"account",{scrollContext:[p],menu:F(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${pt(a.roleLabel)}</span>`,dialogs:ae(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${x?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${J.label}</h2>
                  <p class="pacom-unified-subtitle">${J.subtitle}</p>
                </div>
                ${x?`<div class="pacom-unified-head-actions">${x}</div>`:""}
              </div>
              ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${pt(xe)}</span></div>`:""}
              ${_e?`<div class="pacom-alert-banner">${pt(_e)}</div>`:""}
              ${p==="profile"?P():p==="members"?K():p==="roles"?ke():p==="overrides"?Le():Je()}
            </div>
          </div>`}),Ye()}function Ye(){e.querySelectorAll("[data-anav]").forEach(x=>{x.addEventListener("click",()=>{p=x.dataset.anav??"profile",xe="",_e="",le()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",x=>{x.preventDefault();const I=new FormData(x.currentTarget);fe=String(I.get("displayName")??"").trim()||a.displayName,Ue=String(I.get("jobTitle")??"").trim()||Ue,ye=String(I.get("phone")??"").trim()||ye,xe=`已保存个人资料：${fe}（${Ue}）｜ ${ye}`,le()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ue=!0,W=!1,oe="",le()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{W=!0,ue=!1,oe="",le()}),e.querySelectorAll("[data-close-modals]").forEach(x=>{x.addEventListener("click",()=>{ue=!1,W=!1,oe="",le()})}),e.querySelectorAll("[data-modal-scrim]").forEach(x=>{x.addEventListener("click",I=>{I.target===x&&(ue=!1,W=!1,oe="",le())})});const J=e.querySelector("[data-member-search]");Va(J,x=>{const I=x.currentTarget,Z=I.selectionStart??I.value.length;M=I.value,le();const ne=e.querySelector("[data-member-search]");ne&&(ne.focus(),ne.setSelectionRange(Z,Z))}),e.querySelector("[data-role-filter]")?.addEventListener("change",x=>{Q=x.currentTarget.value,le()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async x=>{x.preventDefault(),oe="",_e="";const I=x.currentTarget;if(I.inert)return;const Z=new FormData(I);I.inert=!0;try{const ne=await t.inviteOrgMember(String(Z.get("email")??""),String(Z.get("role")));ue=!1,oe="",xe=`已向 ${ne.email} 发送「${ne.roleLabel}」邀请。`,await H()}catch(ne){if(oe=ne instanceof Error?ne.message:String(ne),I.isConnected){const ve=I.querySelector('[data-role="account-modal-error"]'),Pe=ve??document.createElement("div");Pe.className="pacom-alert-banner",Pe.setAttribute("role","alert"),Pe.setAttribute("data-role","account-modal-error"),Pe.textContent=oe,ve||I.querySelector(".dep-modal-body")?.prepend(Pe)}}finally{I.inert=!1,oe&&I.isConnected&&I.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async x=>{x.preventDefault(),oe="",_e="";const I=x.currentTarget;if(I.inert)return;const Z=new FormData(I);I.inert=!0;try{const ne=await t.grantOverride({targetUserId:String(Z.get("targetUserId")??""),module:String(Z.get("module")??"deployment"),durationHours:Number(Z.get("durationHours")??8),reason:String(Z.get("reason")??"")});W=!1,oe="",xe=`已为「${ne.targetUserName}」开启「${Yo(ne.module)}」${ne.durationHours} 小时限时修改权，到期自动收回。`,await H()}catch(ne){if(oe=ne instanceof Error?ne.message:String(ne),I.isConnected){const ve=I.querySelector('[data-role="account-modal-error"]'),Pe=ve??document.createElement("div");Pe.className="pacom-alert-banner",Pe.setAttribute("role","alert"),Pe.setAttribute("data-role","account-modal-error"),Pe.textContent=oe,ve||I.querySelector(".dep-modal-body")?.prepend(Pe)}}finally{I.inert=!1,oe&&I.isConnected&&I.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(x=>{x.addEventListener("click",async()=>{const I=x.dataset.revokeOverride;if(I){_e="";try{const Z=await t.revokeOverride(I);xe=`已提前收回「${Z.targetUserName}」的「${Yo(Z.module)}」限时修改权。`,await H()}catch(Z){_e=Z instanceof Error?Z.message:String(Z),le()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(x=>{x.addEventListener("click",()=>{N=x.dataset.auditFilter??"all",le()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",x=>{ce=x.currentTarget.value??"all",le()})}le()}function ki(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Zl(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!ki(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Gl(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(d=>[d.targetId,d])).size!==t.results.length||t.results.some(d=>!n.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(d=>d.status==="confirmed").length,i=t.results.filter(d=>d.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function Kl(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function Kn(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function hs(e){return e.status==="degraded"||e.status==="disconnected"}function $c(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function Xa(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function Ss(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function Wa(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const Sn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},wc={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Sc={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function xc(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function kc(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Ws(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Ic(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let d=Za(await t.getSpatialTree(),a.scope);function f(Z){return Z.level==="floor"?d.floors.some(ne=>ne.id===Z.floorId)?Z:{level:"all-projects"}:Z.level==="building"?d.buildings.some(ne=>ne.id===Z.buildingId)?Z:{level:"all-projects"}:Z.level==="project"?d.projects.some(ne=>ne.id===Z.projectId)?Z:{level:"all-projects"}:{level:"all-projects"}}let S=f(Ga());const c=d.floors.find(Z=>Z.id===n.get("floor")),p=d.buildings.find(Z=>Z.id===c?.buildingId);(s||l)&&c&&p&&(S={level:"floor",projectId:p.projectId,buildingId:p.id,floorId:c.id});const h=io();let w=!1,g=[],j=[],v=[],u=l?"workorders":"alarms",b="all",$="all",M="all",Q=t.mode==="demo"?"impact":"time",N=!1,ce="",ue=s,W=l,oe=null,fe=null,Ue="resolved";const ye=new Set,xe=new Map,_e=new Map,We=new Set,Te=new Map,H=new Map;let F=0,z=!1,P="loaded",K="loaded",ke=[],Le="",Je="";function ae(Z){if(Z.level==="floor")return d.floors.some(ne=>ne.id===Z.floorId)?[Z.floorId]:[];if(Z.level==="building")return d.buildings.some(ne=>ne.id===Z.buildingId)?d.floors.filter(ne=>ne.buildingId===Z.buildingId).map(ne=>ne.id):[];if(Z.level==="project"){if(!d.projects.some(ve=>ve.id===Z.projectId))return[];const ne=new Set(d.buildings.filter(ve=>ve.projectId===Z.projectId).map(ve=>ve.id));return d.floors.filter(ve=>ne.has(ve.buildingId)).map(ve=>ve.id)}return d.floors.map(ne=>ne.id)}function le(Z){const ne=H.get(Z.id);if(ne)return ne;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:Z.assigneeId??"",tasks:[],history:[]};const ve=Z.id.match(/(\d+)$/),Pe=`WO-2026-${ve?ve[1]:Z.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,V={estCost:"¥ 450",actualCost:Z.status==="closed"?"¥ 380":"--",cmmsNo:Pe,assigneeGroup:"暖通运维组",tasks:[{id:`${Z.id}-t1`,label:"核查设备供电与现场指示灯状态",done:Z.status!=="open"},{id:`${Z.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:Z.status==="resolved"||Z.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:Z.createdAt?Z.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${Pe}）`}]};return H.set(Z.id,V),V}async function Ye(){const Z=++F,ne=ae(S);if(P="loaded",K="loaded",ke=[],ne.length===0){z=!1,g=[],j=[],v=[],ye.clear(),I();return}const ve=[],Pe=[],V=[],$e=[];let me=0,Ie=0,ge=0,Ee=0,B=0,A=0;for(let D=0;D<ne.length;D+=4){const X=await Promise.all(ne.slice(D,D+4).map(async De=>{const[it,et,nt]=await Promise.allSettled([t.listAlarms(De),t.listWorkOrders(De),t.getFloorDevices(De)]);return{fid:De,aRes:it,wRes:et,dRes:nt}}));if(Z!==F)return;for(const{fid:De,aRes:it,wRes:et,dRes:nt}of X){const k=d.floors.find(re=>re.id===De),R=[(k?d.buildings.find(re=>re.id===k.buildingId):void 0)?.name,k?.name].filter(Boolean).join(" ")||De,O=wi(De,a.scope,nt.status==="fulfilled"?nt.value:[],it.status==="fulfilled"?it.value:[],et.status==="fulfilled"?et.value:[]);if(a.scope.allowedZoneIds?.length&&nt.status==="rejected"){const re=Sa(nt.reason);re.status==="forbidden"?(Ie++,B++):(ge++,A++),$e.push(`${R} 无法核实功能区的设备范围：${re.detail}`);continue}if(it.status==="fulfilled")me+=1,ve.push(...O.alarms);else{const re=Sa(it.reason);re.status==="forbidden"?Ie+=1:ge+=1,$e.push(`${R} 告警：${re.status==="forbidden"?"无权查看（403）":re.detail}`)}if(et.status==="fulfilled")Ee+=1,Pe.push(...O.orders);else{const re=Sa(et.reason);re.status==="forbidden"?B+=1:A+=1,$e.push(`${R} 工单：${re.status==="forbidden"?"无权查看（403）":re.detail}`)}if(nt.status==="fulfilled")V.push(...La(nt.value,De,a.scope));else{const re=Sa(nt.reason);$e.push(`${R} 设备资料：${re.status==="forbidden"?"无权查看（403）":re.detail}`)}}}if(Z!==F)return;z=!1,g=ve,j=Pe,v=V,ke=$e,P=Ie+ge===0?"loaded":me>0?"partial":ge===0?"forbidden":"error",K=B+A===0?"loaded":Ee>0?"partial":A===0?"forbidden":"error";const de=new Set(g.filter(D=>D.status==="active"&&!xe.has(D.id)).map(D=>D.id));for(const D of Array.from(ye))de.has(D)||ye.delete(D);j.forEach(D=>le(D)),I()}function J(Z){if(!Z)return{name:"楼层通用",zone:"当前范围",dev:null};const ne=v.find(V=>V.id===Z)??null;if(!ne)return{name:Z,zone:"当前范围",dev:null};const ve=ne.logicalZoneId?d.zones.find(V=>V.id===ne.logicalZoneId)?.name??Sc[ne.logicalZoneId]:void 0,Pe=d.floors.find(V=>V.id===ne.floorId)?.name??"当前楼层";return{name:ne.name,zone:ve??Pe,dev:ne}}async function x(Z){const ne=J(Z.deviceId).dev;if(!ne){Te.set(Z.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${Z.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ue=Z.id,I();return}if(ne.connectivity==="offline"){Te.set(Z.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${ne.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ue=Z.id,I();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Te.set(Z.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ue=Z.id,I();return}try{if(We.has(Z.id))return;We.add(Z.id);const ve=_e.get(Z.id),Pe=ve??{requestId:`ftt-alm-${Z.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:ne.projectId,floorId:ne.floorId,objectId:ne.id,deviceIds:[ne.id]},V=ve&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(ve.requestId,ve):await t.runDeploymentDiagnostic(Pe);if(Gl(Pe,V,t.mode).waiting){_e.set(Z.id,Pe),Te.set(Z.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+Pe.requestId]}),g.some(ge=>ge.id===Z.id)&&I();return}_e.delete(Z.id);const me=V.results.find(ge=>ge.targetId===ne.id),Ie=me?.status==="confirmed";Te.set(Z.id,{verdict:Ie?"pass":"fail",summary:Ie?`自检通过（PASS）：「${ne.name}」已收到网关诊断确认回执（${V.requestId}）。`:`自检未通过（FAIL）：「${ne.name}」诊断状态 ${me?.status??"failed"}（${me?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${V.requestId}（模式：${V.mode}）`,`2. 设备回执状态：${me?.status??"failed"}${me?.message?` ｜ ${me.message}`:""}`]})}catch(ve){Te.set(Z.id,{verdict:"fail",summary:`单机自检请求失败：${ve instanceof Error?ve.message:String(ve)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{We.delete(Z.id)}g.some(ve=>ve.id===Z.id)&&(ue=Z.id,I())}function I(){if(w&&h.deferWhileComposing(I))return;const Z=g.filter(B=>B.status==="active"&&!xe.has(B.id)),ne=j.filter(B=>!le(B).cancelled&&(B.status==="open"||B.status==="assigned"||B.status==="in_progress")),ve=new Set(g.filter(B=>B.status==="acknowledged").map(B=>B.id)).size,Pe=g.filter(B=>xe.has(B.id)).length,V=ce.trim().toLowerCase(),$e=g.filter(B=>{const A=xe.has(B.id);if(b==="snoozed"){if(!A)return!1}else if(b==="active"){if(B.status!=="active"||A)return!1}else if(b==="acknowledged"){if(B.status!=="acknowledged")return!1}else if(A)return!1;if(M!=="all"&&B.severity!==M)return!1;if(!V)return!0;const de=J(B.deviceId);return`${B.title} ${B.message} ${de.name} ${de.zone} ${B.deviceId}`.toLowerCase().includes(V)}),me=new Map;for(const B of $e){const A=J(B.deviceId),de=A.dev?.hardwareBinding?.gatewayId,D=de?v.find(et=>et.id===de&&et.floorId===B.floorId):void 0,X=N?de?`gw:${B.projectId}:${B.floorId}:${de}`:`dev:${B.projectId}:${B.floorId}:${B.deviceId}`:B.id,De=de?`根因网关：${D?.name??de}`:`根因设备：${A.name}`,it=me.get(X)??{rootLabel:De,items:[]};it.items.push(B),me.set(X,it)}const Ie=Array.from(me.values());Q==="impact"&&Ie.sort((B,A)=>Ws(A.items[0]).costYuan-Ws(B.items[0]).costYuan);const ge=j.filter(B=>{const A=le(B);if($==="cancelled"){if(!A.cancelled)return!1}else if(A.cancelled||$==="open"&&(B.status==="resolved"||B.status==="closed")||$==="resolved"&&B.status!=="resolved"||$==="closed"&&B.status!=="closed")return!1;if(!V)return!0;const de=J(B.deviceId);return`${B.title} ${B.description} ${B.id} ${A.cmmsNo} ${de.name}`.toLowerCase().includes(V)});Da(e,"alarms",{scrollContext:[u,S],body:`
          <div class="pacom-workspace-tools">
            ${h.render({placement:"content",tree:d,session:a,scope:S,alarmFloorIds:Z.map(B=>B.floorId),isOpen:w})}
            <div class="pacom-workspace-actions">
              ${u==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${N}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${qe("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u==="alarms"}" data-main-tab="alarms">实时告警${z?"":P==="loaded"?`（${g.length-Pe}）`:P==="partial"?`（${g.length-Pe}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u==="workorders"}" data-main-tab="workorders">运维工单${z?"":K==="loaded"?`（${j.length}）`:K==="partial"?`（${j.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${z?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${u==="alarms"&&b==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${P==="forbidden"?"无权查看":P==="error"?"加载失败":`${Z.length}<span class="pacom-kpi-unit">条${P==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${u==="workorders"&&$==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${K==="forbidden"?"无权查看":K==="error"?"加载失败":`${ne.length}<span class="pacom-kpi-unit">单${K==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${u==="alarms"&&b==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${P==="loaded"||P==="partial"?`${ve}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${Le?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Le)}</span></div>`:""}
          ${ke.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${P==="partial"||K==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(ke.slice(0,3).join("；"))}${ke.length>3?` 等 ${ke.length} 项`:""}</div>`:""}
          ${Je?`<div class="pacom-alert-banner">${o(Je)}</div>`:""}

          ${u==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(ce)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${M==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${M==="critical"?"selected":""}>严重</option>
                      <option value="major" ${M==="major"?"selected":""}>重要</option>
                      <option value="minor" ${M==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${Q==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${Q==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${b==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${b==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${b==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${b==="snoozed"}" data-status-pill="snoozed">已忽略（${Pe}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ye.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ye.size}）</button>`:""}
                    <span class="pacom-row-sub">${P==="forbidden"?"无权查看":P==="error"?"加载失败":`共 ${Ie.length} 项${P==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${P==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':P==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ae(S).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Ie.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Ie.map(B=>{const A=B.items[0],de=wc[A.severity]??{label:A.severity,cls:"pacom-badge--neutral"},D=J(A.deviceId),X=t.mode==="demo"?kc(A):null,De=(Date.now()-Date.parse(A.triggeredAt))/6e4,it=Ws(A),et=ue===A.id,nt=xe.get(A.id),k=!!nt,_=ye.has(A.id),R=Te.get(A.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(A.id)}" data-check-alarm="${o(A.id)}" ${_?"checked":""} ${!i||A.status!=="active"||k?"disabled":""} aria-label="选择 ${o(A.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${de.cls}">${o(de.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(A.title)}</span>
                                      ${N?`<span class="pacom-badge pacom-badge--accent">${o(B.rootLabel)}${B.items.length>1?` ｜ 影响 ${B.items.length} 项`:""}</span>`:""}
                                      ${R?`<span class="pacom-badge ${R.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(R.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(A.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(D.name)}</div>
                                    <div class="pacom-row-sub">${o(D.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(it.costLabel)}</div><div class="pacom-row-sub">${o(it.comfortLabel)}</div>`:o(A.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${X?o(X.duration):A.status!=="resolved"&&Number.isFinite(De)&&De>=0?`${Math.floor(De)} 分钟`:"暂无数据"}</div>
                                    ${X?`<div class="pacom-row-sub" style="color:${X.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(X.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${k?"pacom-badge--neutral":A.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${k?`忽略 ${o(nt?.duration)}`:A.status==="active"?"待处理":A.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${k?`<button class="pacom-btn" data-unsnooze="${o(A.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${A.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(A.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${A.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(A.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(A.id)}">${et?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${et?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(xc(A))}
                                            </div>
                                            ${nt?`<div class="pacom-info-banner">忽略周期：${o(nt.duration)} ｜ 原因备注：${o(nt.reason)}</div>`:""}
                                            ${R?`
                                                <div class="pacom-banner ${R.verdict==="pass"?"pacom-banner--ok":R.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(R.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${R.steps.map(O=>`<span>${o(O)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(A.id)}</code> ｜ 设备编号 <code>${o(A.deviceId)}</code> ｜ 关联工单 ${o(A.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(A.id)}">${_e.has(A.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!k&&A.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(A.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(A.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(A.deviceId)}" data-device-floor="${o(A.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&oe===A.id?`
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
              ${(()=>{const B=W?j.find(A=>A.id===W)??null:null;if(B){const A=J(B.deviceId),de=le(B),D=!!(!i||de.cancelled||B.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(B.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(B.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?de.cmmsNo:B.id)}</span>
                        ${de.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(B.id)}" data-wo-status="${o(B.id)}" aria-label="更新工单状态" ${D?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(X=>`<option value="${X}" ${B.status===X?"selected":""}>${Sn[X]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${de.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${fe===B.id?`
                        <form data-close-wo-form="${o(B.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Sn[Ue]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(de.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(de.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(de.actualCost==="--"?"":de.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(B.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(A.name)}</span><span>负责人</span><span>${o(B.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(B.createdAt)}</span><span>更新时间</span><span>${o(B.updatedAt)}</span></div>
                      ${B.deviceId?`<button class="pacom-btn" data-locate-home="${o(B.deviceId)}" data-device-floor="${o(B.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(B.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${de.tasks.map(X=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(X.id)}" data-wo-task="${o(B.id)}" data-task-id="${o(X.id)}" ${X.done?"checked":""} ${D?"disabled":""} />
                                    <span>${o(X.label)}</span>
                                  </span>
                                  ${X.unit?`<span class="pacom-row-sub">实测：${o(X.reading??"--")} ${o(X.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${de.history.map(X=>`<span>• <span class="pacom-row-sub">${o(X.at)}</span> — ${o(X.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(B.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(de.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(A.name)}（${o(A.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(de.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(de.estCost)} / 实际 ${o(de.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(de.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(de.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${o(B.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${o(B.deviceId??"")}" data-device-floor="${o(B.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(ce)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${$==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${$==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${$==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${$==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${$==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${ge.length} 条工单</span>
                  </div>
                  ${ge.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${ge.map(A=>{const de=J(A.deviceId),D=le(A),X=!!(!i||D.cancelled||A.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(A.title)}</span>
                                        ${D.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(A.description)} ｜ <code>${o(A.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(de.name)}</div>
                                      <div class="pacom-row-sub">${o(de.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(A.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(D.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(D.assigneeGroup)} ｜ 预估 ${o(D.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(A.id)}" data-wo-status="${o(A.id)}" aria-label="更新工单状态" ${X?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(De=>`<option value="${De}" ${A.status===De?"selected":""}>${Sn[De]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${D.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(A.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${fe===A.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(A.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Sn[Ue]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
    `}),h.bind(e,{onToggle:()=>{w=!w,I(),w&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{w=!1},onPick:B=>{S=B,g=[],j=[],v=[],z=!0,ye.clear(),ue=null,W=null,oe=null,fe=null,Le="",Je="",I(),Ye()}}),e.querySelectorAll("[data-main-tab]").forEach(B=>{B.addEventListener("click",()=>{u=B.dataset.mainTab??"alarms",Le="",I()})}),e.querySelectorAll("[data-kpi-filter]").forEach(B=>{B.addEventListener("click",()=>{const A=B.dataset.kpiFilter;Le="",A==="workorders"?(u="workorders",$=$==="open"?"all":"open"):(A==="active"||A==="acknowledged")&&(u="alarms",b=b===A?"all":A),I()})}),e.querySelectorAll("[data-status-pill]").forEach(B=>{B.addEventListener("click",()=>{b=B.dataset.statusPill??"all",I()})}),e.querySelectorAll("[data-wo-pill]").forEach(B=>{B.addEventListener("click",()=>{$=B.dataset.woPill??"all",I()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{Le="",Ye()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{N=!N,I()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",B=>{M=B.currentTarget.value,I()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",B=>{Q=B.currentTarget.value??"impact",I()});const Ee=e.querySelector("[data-alarm-search]");Va(Ee,B=>{const A=B.currentTarget,de=A.selectionStart??A.value.length;ce=A.value,I();const D=e.querySelector("[data-alarm-search]");D&&(D.focus(),D.setSelectionRange(de,de))}),e.querySelectorAll("[data-check-alarm]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const A=B.dataset.checkAlarm;A&&(B.checked?ye.add(A):ye.delete(A),I())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Je="";const B=new Set(g.filter(de=>de.status==="active"&&!xe.has(de.id)).map(de=>de.id)),A=Array.from(ye).filter(de=>B.has(de));if(A.length===0){ye.clear(),I();return}try{for(const de of A)await t.acknowledgeAlarm(de,"告警中心批量确认");ye.clear(),Le=`已批量确认 ${A.length} 条告警。`,await Ye()}catch(de){Je=de instanceof Error?de.message:String(de),I()}}),e.querySelectorAll("[data-expand-alarm]").forEach(B=>{B.addEventListener("click",()=>{const A=B.dataset.expandAlarm??null;ue=ue===A?null:A,oe=null,I(),A&&e.querySelector(`[data-expand-alarm="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(B=>{B.addEventListener("click",()=>{const A=B.dataset.expandWo??null;W=W===A?null:A,I(),A&&e.querySelector(`[data-expand-wo="${CSS.escape(A)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(B=>{B.addEventListener("click",()=>{const A=g.find(de=>de.id===B.dataset.runFtt);A&&x(A)})}),e.querySelectorAll("[data-open-snooze]").forEach(B=>{B.addEventListener("click",()=>{i&&(oe=B.dataset.openSnooze??null,I())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{oe=null,I()}),e.querySelectorAll("[data-snooze-form]").forEach(B=>{B.addEventListener("submit",A=>{if(A.preventDefault(),!i)return;const de=B.dataset.snoozeForm;if(!de)return;const D=new FormData(B),X=String(D.get("duration")??"24h"),De=String(D.get("reason")??"").trim()||"现场核查中";xe.set(de,{duration:X,reason:De}),ye.delete(de),oe=null,Le=`已限时忽略该告警（${X} ｜ ${De}），可在「已忽略」页签中随时恢复。`,I()})}),e.querySelectorAll("[data-unsnooze]").forEach(B=>{B.addEventListener("click",()=>{if(!i)return;const A=B.dataset.unsnooze;A&&(xe.delete(A),Le="已恢复该告警的实时监控。",I())})}),e.querySelectorAll("[data-go-ts]").forEach(B=>{B.addEventListener("click",()=>{const A=B.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(A)}`})}),e.querySelectorAll("[data-locate-home]").forEach(B=>{B.addEventListener("click",()=>{const A=B.dataset.locateHome??"",de=B.dataset.deviceFloor;window.location.hash=A&&de?`#home?${new URLSearchParams({floor:de,device:A})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Je="";const A=B.dataset.markActioned;try{await t.acknowledgeAlarm(A,"现场自处理完成（Mark Actioned）"),ye.delete(A),Le="已确认该告警并记录现场处理说明。",await Ye()}catch(de){Je=de instanceof Error?de.message:String(de),I()}})}),e.querySelectorAll("[data-to-wo]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Je="";const A=g.find(de=>de.id===B.dataset.toWo);if(A)try{await t.createWorkOrder({floorId:A.floorId,deviceId:A.deviceId,alarmId:A.id,title:`处置告警：${A.title}`,description:A.message}),Le=`已将「${A.title}」转为运维工单。`,await Ye()}catch(de){Je=de instanceof Error?de.message:String(de),I()}})}),e.querySelectorAll("[data-wo-status]").forEach(B=>{B.addEventListener("change",async()=>{if(!i)return;const A=B.dataset.woStatus,de=B.value;if(Je="",de==="cancelled"){if(t.mode!=="demo")return;const D=j.find(X=>X.id===A);if(D){const X=le(D);X.cancelled=!0,X.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),Le="工单已移入「已取消」分类并锁定编辑。",I()}return}if(t.mode==="demo"&&(de==="resolved"||de==="closed")){fe=A,Ue=de,I();return}try{B.disabled=!0;const D=await t.updateWorkOrderStatus(A,de);if(D?.id!==A||D.status!==de)throw new Error("尚未收到该工单的状态确认。");const X=j.find(De=>De.id===A);X&&le(X).history.unshift({at:"刚刚",text:`状态变更为「${Sn[de]}」`}),Le="工单状态已更新。",await Ye()}catch(D){Je=D instanceof Error?D.message:String(D),await Ye()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{fe=null,I()}),e.querySelectorAll("[data-close-wo-form]").forEach(B=>{B.addEventListener("submit",async A=>{if(A.preventDefault(),!i||t.mode!=="demo")return;const de=B.dataset.closeWoForm,D=new FormData(B),X=String(D.get("cause")??"").trim(),De=String(D.get("solution")??"").trim(),it=String(D.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(de,Ue);const et=j.find(nt=>nt.id===de);if(et){const nt=le(et);nt.cause=X,nt.solution=De,it&&(nt.actualCost=it),nt.history.unshift({at:"刚刚",text:`流转至「${Sn[Ue]}」｜ 根因：${X}`})}fe=null,W=de,Le=`工单已更新为「${Sn[Ue]}」，根因与方案已沉淀归档。`,await Ye()}catch(et){Je=et instanceof Error?et.message:String(et),I()}})}),e.querySelectorAll("[data-wo-task]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const A=j.find(X=>X.id===B.dataset.woTask);if(!A)return;const D=le(A).tasks.find(X=>X.id===B.dataset.taskId);D&&(D.done=B.checked),I()})})}await Ye()}function wa(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const jc=qe("chevron-down",12),Xo=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Ec={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},Lc=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ta=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function Yl(e){return e<Ta.length?"none":`${4+Math.floor(e/Ta.length)*2} 3`}function ii(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ta[e%Ta.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${Yl(e)}"/></svg>`}function li(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ta.length}function Cc(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=li(l);let d=0,f=i;for(;s.has(f);)d++,f=Math.floor(d/Ta.length)*Ta.length+(i+d)%Ta.length;n.set(l,f),s.add(f)}return n}function qc(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function Ac(e,t){const a=Math.max(...e.series.map(h=>Math.max(h.value,h.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),d=228,f=184,S=132,c=[0,.25,.5,.75,1].map(h=>{const w=Math.round(f-h*S);return`<line x1="${l-8}" y1="${w}" x2="${i-18}" y2="${w}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${h===0?"0":"3 3"}" />`}).join(""),p=e.series.map((h,w)=>{const g=l+w*(n+s),j=Math.max(0,Math.round(h.value/a*S)),v=f-j,u=typeof h.baseline=="number"&&h.value>h.baseline*1.08,b=u?`<rect x="${g-8}" y="34" width="${n+16}" height="${f-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",$=typeof h.baseline=="number"?`<line x1="${g-5}" y1="${Math.round(f-h.baseline/a*S)}" x2="${g+n+5}" y2="${Math.round(f-h.baseline/a*S)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",M=t&&(u||w===1)?`<g><title>${u?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${g+n/2}" cy="18" r="7" fill="${u?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${g+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${u?"!":"S"}</text></g>`:"",Q=h.value>=1e4?`${(h.value/1e3).toFixed(1)}k`:h.value.toLocaleString("en-US");return`
        ${b}
        ${$}
        ${M}
        <g>
          <title>${o(h.label)}：实测 ${h.value.toLocaleString("en-US")} ${o(e.unit)}${h.baseline!==void 0?` / 基线 ${h.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${g}" y="${v}" width="${n}" height="${j}" rx="7" fill="${u?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${g+n/2}" y="${v-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${Q}</text>
        <text x="${g+n/2}" y="${f+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(h.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${d}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${c}
      ${p}
    </svg>
  `}function Mc(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function Fc(e){const t=e.points.filter(d=>typeof d=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((d,f)=>d+f,0)/t.length,l=e.points[e.points.length-1],i=d=>Math.abs(d)<100&&!Number.isInteger(d)?d.toFixed(1):Math.round(d).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function _c(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,d)=>{const v=[];for(const W of i)for(const oe of W.points)typeof oe=="number"&&v.push(oe);const u=v.length?Math.min(...v)*.92:0,b=v.length?Math.max(...v)*1.08:100,$=Math.max(b-u,1),M=[0,.5,1].map(W=>{const oe=Math.round(26+106*(1-W)),fe=(u+$*W).toFixed($<15?1:0);return`
          <line x1="44" y1="${oe}" x2="662" y2="${oe}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${W===0?"0":"3 3"}" />
          <text x="38" y="${oe+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${fe}</text>
        `}).join(""),Q=n.map((W,oe)=>`<text x="${44+oe/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${W}</text>`).join(""),N=i.map((W,oe)=>{const fe=Ta[W.colorIdx%Ta.length],Ue=W.points,ye=[];let xe=44,_e=26+106/2,We=!1;Ue.forEach((H,F)=>{const z=44+F/(Ue.length-1)*618;if(typeof H=="number"){const P=26+106*(1-(H-u)/$);ye.push(`${z.toFixed(1)},${P.toFixed(1)}`),xe=z,_e=P}else We=!0});const Te=a?Ue.map((H,F)=>{if(typeof H!="number")return null;const z=44+F/(Ue.length-1)*618,K=26+106*(1-(H*.96-u)/$);return`${z.toFixed(1)},${K.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Te?`<polyline fill="none" stroke="${fe}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Te}" />`:""}
          ${ye.length?`<polyline fill="none" stroke="${fe}" stroke-width="2" stroke-dasharray="${Yl(W.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${ye.join(" ")}" />`:""}
          ${We?`<line x1="${xe.toFixed(1)}" y1="${_e.toFixed(1)}" x2="662" y2="${_e.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${_e-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ce=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,ue=i.map((W,oe)=>{const fe=Fc(W);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${ii(W.colorIdx)}${o(W.deviceName)} ｜ ${o(W.label)}</span></td>
            <td><strong>${o(fe.curr)}</strong> <span class="pacom-row-sub">${o(W.unit)}</span></td>
            <td>${o(fe.min)} <span class="pacom-row-sub">${o(W.unit)}</span></td>
            <td>${o(fe.avg)} <span class="pacom-row-sub">${o(W.unit)}</span></td>
            <td>${o(fe.max)} <span class="pacom-row-sub">${o(W.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(d)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((W,oe)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${ii(W.colorIdx)}${o(W.deviceName)}｜${o(W.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${M}
          ${Q}
          ${ce}
          ${N}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(d)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ue}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const d=l.get(i.unit)??[];d.push(i),l.set(i.unit,d)}return Array.from(l.entries()).map(([i,d])=>s(d,`按单位分组泳道（${i}）`)).join("")}function Dc(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(wa).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(wa).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function Tc(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(d=>`${d.deviceName}｜${d.label}(${d.unit})`)].map(wa).join(","),n=t.map((d,f)=>[d,...e.map(S=>S.points[f]??"No Data")].map(wa).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function Pc(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),d=n.get("points"),f=n.get("mode"),S=n.get("interval");let c=s==="timeseries"?"timeseries":l&&Xo.some(me=>me.id===l)?l:"energy",p="7d",h="2026-11-16",w="2026-11-23";const g=await t.getSpatialTree(),j=Za(g,a.scope),v=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",u=t.mode!=="demo";function b(me){if(j.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(me.level==="all-projects")return{scope:me,scopeId:"",scopeLabel:"全部项目",floorIds:j.floors.map(A=>A.id)};const Ie=j.floors[0],ge=Ie?j.buildings.find(A=>A.id===Ie.buildingId):j.buildings[0],Ee=ge?j.projects.find(A=>A.id===ge.projectId):j.projects[0],B=()=>Ie&&ge&&Ee?{scope:{level:"floor",projectId:Ee.id,buildingId:ge.id,floorId:Ie.id},scopeId:Ie.id,scopeLabel:`${Ee.name} / ${ge.name} / ${Ie.name}`,floorIds:[Ie.id]}:ge&&Ee?{scope:{level:"building",projectId:Ee.id,buildingId:ge.id},scopeId:v?"":ge.id,scopeLabel:`${Ee.name} / ${ge.name}`,floorIds:[]}:{scope:{level:"project",projectId:Ee.id},scopeId:v?"":Ee.id,scopeLabel:Ee.name,floorIds:[]};if(me.level==="floor"){const A=j.floors.find(de=>de.id===me.floorId);if(A){const de=j.buildings.find(X=>X.id===A.buildingId),D=de?j.projects.find(X=>X.id===de.projectId):void 0;return{scope:{level:"floor",projectId:D?.id??me.projectId,buildingId:de?.id??me.buildingId,floorId:A.id},scopeId:A.id,scopeLabel:[D?.name,de?.name,A.name].filter(Boolean).join(" / "),floorIds:[A.id]}}return B()}if(me.level==="building"){const A=j.buildings.find(de=>de.id===me.buildingId);if(A){const de=j.projects.find(D=>D.id===A.projectId);return{scope:{level:"building",projectId:de?.id??me.projectId,buildingId:A.id},scopeId:v?"":A.id,scopeLabel:[de?.name,A.name].filter(Boolean).join(" / "),floorIds:j.floors.filter(D=>D.buildingId===A.id).map(D=>D.id)}}return B()}if(me.level==="project"){const A=j.projects.find(de=>de.id===me.projectId);if(A){const de=new Set(j.buildings.filter(D=>D.projectId===A.id).map(D=>D.id));return{scope:{level:"project",projectId:A.id},scopeId:v?"":A.id,scopeLabel:A.name,floorIds:j.floors.filter(D=>de.has(D.buildingId)).map(D=>D.id)}}return B()}return B()}const $=b(Ga());let M=$.scope;const Q=io();let N=!1,ce=$.scopeId,ue=$.scopeLabel,W=$.floorIds,oe="chart",fe=!u,Ue="breakdown",ye=!1,xe=[],_e=null,We=null,Te=0,H=0,F=[],z=!1,P="",K=[];const ke=new Map;let Le=[],Je=new Map;const ae=new Set,le=new Set;let Ye=[];function J(me){if(ke.clear(),Le=[],u){ae.clear(),le.clear(),Ye=[];return}K.forEach(ge=>{const Ee=Mc(ge).map(B=>({...B,colorIdx:li(B.id)}));ke.set(ge.id,Ee),Le.push(...Ee)}),ae.clear(),le.clear();const Ie=[];if(me&&d?d.split(",").forEach(ge=>{Le.some(Ee=>Ee.id===ge)&&Ie.push(ge)}):me&&i&&ke.has(i)&&(ke.get(i)??[]).slice(0,2).forEach(ge=>Ie.push(ge.id)),!Ie.length){const ge=K.find(A=>A.category==="hvac"),Ee=K.find(A=>A.category==="sensor"),B=K.find(A=>A.category==="lighting");ge&&(ke.get(ge.id)??[]).slice(0,2).forEach(A=>Ie.push(A.id)),Ee&&(ke.get(Ee.id)??[]).slice(0,1).forEach(A=>Ie.push(A.id)),B&&(ke.get(B.id)??[]).slice(0,1).forEach(A=>Ie.push(A.id)),Ie.length||Le.slice(0,3).forEach(A=>Ie.push(A.id))}Ie.forEach(ge=>ae.add(ge)),K.filter((ge,Ee)=>Ee<2||(ke.get(ge.id)??[]).some(B=>ae.has(B.id))).forEach(ge=>le.add(ge.id)),Ye=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Le.filter(ge=>ge.pointKey==="temp"||ge.pointKey==="setpoint"||ge.pointKey==="co2").slice(0,4).map(ge=>ge.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Le.filter(ge=>ge.pointKey==="dimming"||ge.pointKey==="power").slice(0,4).map(ge=>ge.id),mode:"grouped",interval:"15m"}]}async function x(me){if(u)return;const Ie=++H,ge=[...W];me||(K=[],J(!1));const Ee=await Promise.allSettled(ge.map(async B=>La(await t.getFloorDevices(B),B,a.scope)));Ie===H&&(F=ge.filter((B,A)=>Ee[A]?.status==="rejected"),K=Ee.flatMap(B=>B.status==="fulfilled"?B.value:[]),J(me),!me&&c==="timeseries"&&$e())}await x(!0);let I=f==="shared"||f==="grouped"?f:"grouped",Z=S==="15m"||S==="1h"||S==="1d"?S:"1h",ne=!1,ve="";function Pe(){return p==="custom"&&!u?"30d":p==="custom"?"7d":p}async function V(){const me=++Te,Ie=ce,ge=ue,Ee=c==="timeseries"?"energy":c,B=Pe();if(!Ie){_e=null,We=null,xe=[],P="";const A=new Set(W),de=v?j.floors.filter(X=>A.has(X.id)).map(X=>{const De=j.buildings.find(et=>et.id===X.buildingId),it=j.projects.find(et=>et.id===De.projectId);return{id:X.id,label:[it.name,De.name,X.name].join(" / "),key:ra({level:"floor",projectId:it.id,buildingId:De.id,floorId:X.id})}}):j.projects.map(X=>({id:X.id,label:X.name,key:ra({level:"project",projectId:X.id})}));if(z=de.length>0&&c!=="timeseries",$e(),!z)return;const D=await Promise.all(de.map(async X=>{try{const De=await t.getAnalysisReport(Ee,B,X.id);if(De.scopeId!==X.id||De.category!==Ee||De.range!==B)throw Error("返回的报表范围不符");const it=De.kpis[0];return{...X,value:it?[it.label,it.value,it.unit].filter(Boolean).join(" "):"暂无指标"}}catch(De){return{...X,value:Sa(De).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(me!==Te)return;xe=D,z=!1,$e();return}z=!0,P="",$e();try{const A=await t.getAnalysisReport(Ee,B,Ie);if(me!==Te)return;if(A?.scopeId!==Ie||A.category!==Ee||A.range!==B)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");_e=A,We={scopeId:Ie,scopeLabel:ge,category:Ee,range:B},z=!1,$e()}catch(A){if(me!==Te)return;_e=null,We=null,z=!1,P=A instanceof Error?A.message:String(A),$e()}}function $e(){if(N&&Q.deferWhileComposing($e))return;if(!j.projects.length){Da(e,"analysis",{scrollContext:[c,ra(M)],body:`
          <div class="pacom-workspace-tools">
            ${Q.render({placement:"content",tree:j,session:a,scope:M,isOpen:N})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const me=c==="timeseries",Ie=c==="timeseries"?"energy":c,ge=Pe(),Ee=!!(!z&&!P&&_e&&We&&We.scopeId===ce&&We.category===Ie&&We.range===ge),B=Xo.find(k=>k.id===Ie)??Xo[0],A=Ee?_e:null,de=M.level==="floor"?M.floorId:null,D=de?j.floors.find(k=>k.id===de):j.floors.find(k=>W.includes(k.id)&&!!k.plan?.imageUrl),X=A?A.zoneBreakdown.filter(k=>k.status==="warning"):[],De=Ec[Ie],it=A?Math.max(...A.zoneBreakdown.map(k=>k.value),1):1,et=Le.filter(k=>ae.has(k.id));Je=Cc(et.map(k=>k.id),Je);for(const k of Le)k.colorIdx=Je.get(k.id)??li(k.id);const nt=me?!F.length&&!u&&!z&&et.length>0:Ee;Da(e,"analysis",{scrollContext:[c,ra(M)],body:`
          <div class="pacom-workspace-tools">
            ${Q.render({placement:"content",tree:j,session:a,scope:M,isOpen:N})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${p==="today"?"selected":""}>今日</option>
                <option value="7d" ${p==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${p==="30d"?"selected":""}>近 30 天</option>
                ${u?"":`<option value="custom" ${p==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${nt?"":"disabled"}>导出 CSV</button>
              ${!me&&ce?`<button class="pacom-btn ${ye?"pacom-btn--primary":""}" data-toggle-canvas="1">${ye?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Xo.map(k=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c===k.id}" data-cat="${k.id}">${k.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${p==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(h)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(w)}" data-custom-end />
                </div>
              </div>`:""}


        ${!ce&&!me?`<section class="pacom-settings-card pacom-project-directory" aria-label="${v?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${v?"授权楼层":"项目"} · ${B?.label??Ie}</h3>
                ${z?'<p role="status">正在读取各范围的报表…</p>':xe.map(k=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(k.key)}">
                <strong>${o(k.label)}</strong><span>${o(k.value)} ${qe("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:me?u?`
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
                    <span class="pacom-row-sub">已选 ${et.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ye.map(k=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(k.id)}">${qe("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(k.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${K.map(k=>{const _=ke.get(k.id)??[],R=le.has(k.id),O=_.filter(re=>ae.has(re.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(k.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(k.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${R?"0deg":"-90deg"}); opacity:0.65;">${jc}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(k.name)}</div>
                                <div class="pacom-row-sub">${_.length} 个测点 ｜ ${k.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${O>0?`<span class="pacom-badge pacom-badge--accent">${O}</span>`:""}
                          </button>
                          ${R?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${_.map(re=>{const Ce=ae.has(re.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Ce?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(re.id)}" data-ts-point="${o(re.id)}" ${Ce?"checked":""} />
                                            ${ii(re.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(re.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(re.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${ve?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(ve)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${qe("clock",12)} 排程(S) ｜ ${qe("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ne}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${Z==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${Z==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${Z==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${I==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${I==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${_c(et,I,ne)}
              </div>
            </div>`:P?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(P)}</div>
              </div>`:A?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${A.kpis.map(k=>{const _=qc(k.value,k.unit);return`
                      <div class="pacom-kpi-cell" title="${o(_.title)}">
                        <span class="pacom-kpi-label">${o(k.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(_.value)}</span>
                          ${_.unit?`<span class="pacom-kpi-unit">${o(_.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o(k.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o(B?.label??"趋势")}趋势（${o(A.unit)}）</h2>
                    ${u?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(ue)} ｜ 更新于 ${o(A.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${u?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${fe}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${oe==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${oe==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${X.length>0?`关注：${X.map(k=>o(k.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:u?"":`${o(B?.desc??"空间运行洞察")} ｜ ${o(De.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${oe==="chart"?A.series.length?Ac(A,fe&&!u):"<p>当前期间暂无趋势记录</p>":`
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
                            ${A.series.map(k=>{const _=typeof k.baseline=="number"&&k.value>k.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o(k.label)}</strong></td>
                                    <td>${k.value.toLocaleString("en-US")}</td>
                                    <td>${k.baseline!==void 0?k.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${k.baseline===void 0?"pacom-badge--neutral":_?"pacom-badge--warning":"pacom-badge--online"}">${k.baseline===void 0?"无基线":_?"超基线":"正常"}</span></td>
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
                          ${A.zoneBreakdown.map(k=>{const _=Math.max(0,Math.round(k.value/it*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o(k.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${_}%; height:100%; border-radius:999px; background:${k.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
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
                    <h2 class="pacom-section-title">${ye?`${o(D?.name??"当前范围")} 空间对照预览`:u?"报表范围":Ie==="energy"&&Ue==="load"?"峰谷负荷分布（Load Profile）":De.title}</h2>
                    ${!u&&!ye&&Ie==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Ue==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Ue==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${ye?"与首页状态独立":u?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${ye?D?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(D.plan.imageUrl)}" alt="${o(D.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':u?`<strong>${o(ue)}</strong><span class="pacom-row-sub">已返回 ${A.series.length} 个统计时段、${A.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${Ie==="environment"?`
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
                        ${(Ie==="energy"&&Ue==="load"?Lc:De.items).map(k=>`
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
                      <strong>正在加载 ${o(ue)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),Q.bind(e,{onToggle:()=>{N=!N,$e(),N&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{N=!1},onPick:k=>{const _=b(k);M=_.scope,ce=_.scopeId,ue=_.scopeLabel,W=_.floorIds,We=null,x(!1),V()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{x(!1)}),e.querySelectorAll("[data-cat]").forEach(k=>{k.addEventListener("click",()=>{c=k.dataset.cat??"energy",ve="",c==="timeseries"?$e():V()})}),e.querySelector("[data-range-select]")?.addEventListener("change",k=>{p=k.currentTarget.value??"7d",V()}),e.querySelector("[data-custom-start]")?.addEventListener("change",k=>{h=k.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",k=>{w=k.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(k=>{k.addEventListener("click",()=>{oe=k.dataset.chartMode??"chart",$e()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{fe=!fe,$e()}),e.querySelectorAll("[data-energy-right]").forEach(k=>{k.addEventListener("click",()=>{Ue=k.dataset.energyRight??"breakdown",$e()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{me?nt&&Tc(et):Ee&&A&&Dc(A)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{ye=!ye,$e()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(k=>{k.addEventListener("click",()=>{const _=k.dataset.tsExpand;_&&(le.has(_)?le.delete(_):le.add(_),$e())})}),e.querySelectorAll("[data-ts-point]").forEach(k=>{k.addEventListener("change",()=>{const _=k.dataset.tsPoint;_&&(k.checked?ae.add(_):ae.delete(_),ve="",$e())})}),e.querySelectorAll("[data-ts-mode]").forEach(k=>{k.addEventListener("click",()=>{I=k.dataset.tsMode??"grouped",$e()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",k=>{Z=k.currentTarget.value??"1h",$e()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{ne=!ne,$e()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const _=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ae).join(","))}&mode=${I}&interval=${Z}`,R=`${window.location.origin}${window.location.pathname}${_}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(R).catch(()=>{}),window.history.replaceState(null,"",_),ve=`已复制分享链接（含 ${ae.size} 个测点、${I==="grouped"?"按单位分组":"单图叠合"}、${Z} 粒度）。`,$e()}),e.querySelectorAll("[data-load-fav]").forEach(k=>{k.addEventListener("click",()=>{const _=Ye.find(R=>R.id===k.dataset.loadFav);_&&(ae.clear(),_.pointIds.forEach(R=>{ae.add(R);const O=R.split(":")[0];O&&le.add(O)}),I=_.mode,Z=_.interval,ve=`已加载收藏视图「${_.name}」。`,$e())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ae.size===0)return;const k=`自定义对比 #${Ye.length+1}（${ae.size} 测点）`;Ye.push({id:`fav-${Date.now()}`,name:k,pointIds:Array.from(ae),mode:I,interval:Z}),ve=`已保存当前时序配置为「${k}」。`,$e()})}await V()}function Ao(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function Zs(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Rc=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function zc(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+Rc.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${qe(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function ri(e,t=!1){const a=t?"pd-thumb":"pd-cover";return e.imageUrl?.trim()?`<span class="${a}"><img alt="${o(e.name)}项目封面" src="${o(e.imageUrl)}"></span>`:`<span class="${a} is-placeholder" role="img" aria-label="${o(e.name)}未上传项目图片"><span class="pd-placeholder-mark" aria-hidden="true">${qe("image",t?16:20)}${t?"":'<span class="pd-missing-caption">暂无项目图片</span>'}</span></span>`}function Xl(e,t){return`<button type="button" class="${t}" data-open-project="${o(e.id)}" aria-label="打开${o(e.name)}">${o(e.name)}</button>`}function ci(e,t){const{project:a,editable:n}=e,s=o("catalog-menu-"+t+"-"+a.id),l=i=>`<button type="button" role="menuitem" tabindex="-1" ${i?"data-edit-catalog-project":"data-open-project"}="${o(a.id)}">${qe(i?"pencil-line":"eye")}<span>${i?"编辑项目":"查看项目"}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${s}"><span class="pd-more-face">${qe("more-horizontal")}</span></button>
    <div class="pd-menu" id="${s}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${l(!1)}${n?l(!0):""}</div></div>`}function Jo(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Jl(e,t){const{project:a,buildingIds:n,partial:s}=e,l=t==="card"?"h3":"h4";return ri(a)+`<div class="pd-summary-body"><header class="pd-title-row"><${l} class="pd-project-title">${Xl(a,"pd-title-link")}</${l}>${ci(e,t)}</header><dl class="pd-project-facts">
    ${Jo("项目类型",a.projectType)}${Jo(s?"可见楼宇数量":"楼宇数量",String(n.length))}
    ${Jo("项目地址",Ao(a))}${Jo("项目说明",a.description,"is-description")}</dl></div>`}function Ql(e){return`<h3 class="catalog-section">项目<span class="catalog-badge">${e}</span></h3>`}function Bc(e,t,a){const n=[...e].sort((i,d)=>{const f=i.project.name.localeCompare(d.project.name,"zh-CN",{numeric:!0});return t==="name"?f*(a?1:-1):(i.buildingIds.length-d.buildingIds.length)*(a?1:-1)||f}),s=(i,d)=>`<th scope="col"${i===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${i}" aria-label="按${d}${i===t&&a?"降序":"升序"}排列">${d}${qe(i===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,l=e.some(i=>i.partial)?"可见楼宇数量":"楼宇数量";return Ql(e.length)+`<div class="pd-tablebox"><table class="pd-table" aria-label="项目列表"><colgroup><col class="col-image"><col class="col-name"><col class="col-type"><col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="项目图片"></th>${s("name","项目名称")}<th scope="col">项目类型</th>${s("count",l)}<th scope="col">项目地址</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${n.map(i=>{const d=i.project;return`<tr><td>${ri(d,!0)}</td><td>${Xl(d,"pd-row-name")}</td><td>${o(d.projectType||"未填写")}</td><td>${i.buildingIds.length}</td><td>${o(Ao(d)||"未填写")}</td><td>${ci(i,"row")}</td></tr>`}).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="项目列表">${n.map(i=>{const d=i.project;return`<li>${ri(d,!0)}<button type="button" class="pd-compact-open" data-open-project="${o(d.id)}"><span class="pd-compact-name">${o(d.name)}</span><span>${o(d.projectType||"类型未填写")}　${l} ${i.buildingIds.length}</span><span>${o(Ao(d)||"地址未填写")}</span></button>${ci(i,"compact")}</li>`}).join("")}</ul></div>`}function Oc(e){return Ql(e.length)+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(t.project.name)}">${Jl(t,"card")}</article>`).join("")+"</div>"}function Nc(e){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="项目" data-mode="${e}"></section>`}function Uc(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(c=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),c&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const c=s.getBoundingClientRect(),{width:p,height:h}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-p-8,c.right-p))+"px",n.style.top=Math.max(8,Math.min(innerHeight-h-8,c.bottom+h+14<innerHeight?c.bottom+6:c.top-h-6))+"px"}function d(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function f(c,p){l();const h=document.getElementById(c.getAttribute("aria-controls")??"");if(!h||!e.contains(h))return;n=h,s=c,c.setAttribute("aria-expanded","true"),n.showPopover(),i();const w=d();(p==="first"?w[0]:p==="last"?w.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",c=>{const p=c.target.closest("[data-project-more]");p?p===s?l(!0):f(p,c.detail===0?"first":void 0):c.target.closest("[role=menuitem]")&&l()},a);const S=c=>{const p=c.target;n&&!n.contains(p)&&!s?.contains(p)&&l()};return document.addEventListener("pointerdown",S,{...a,capture:!0}),document.addEventListener("focusin",S,a),e.addEventListener("keydown",c=>{const p=c.target.closest("[data-project-more]");if(p&&(c.key==="ArrowDown"||c.key==="ArrowUp")){c.preventDefault(),c.stopPropagation(),f(p,c.key==="ArrowUp"?"last":"first");return}if(!n)return;if(c.key==="Escape"){c.preventDefault(),c.stopPropagation(),l(!0);return}if(c.key==="Tab"){l(!0);return}const h=d(),w=h.indexOf(document.activeElement),g={ArrowDown:(w+1)%h.length,ArrowUp:w<=0?h.length-1:w-1,Home:0,End:h.length-1}[c.key];g!==void 0&&(c.preventDefault(),c.stopPropagation(),h[g]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}const di=38*Math.PI/180,Gs=(e,t,a)=>Math.min(Math.max(e,t),a);function pi(e,t,a){return{x:t,y:e.tilted?a/Math.cos(di):a}}function ui(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(di)-n*t.scale*Math.sin(di):l;return{x:e.width/2+s,y:e.height/2+i}}function no(e,t){const a=pi(e,e.width/2,-e.height/2),n=pi(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=Gs(t.scale,l,Math.max(l*6,3));return{scale:i,x:Gs(t.x,s/i,e.imageWidth-s/i),y:Gs(t.y,-a.y/i,e.imageHeight-n.y/i)}}function Hc(e,t,a=0){if(!t.length)return no(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(g=>g.x),s=t.map(g=>g.y),l=Math.min(...n),i=Math.max(...n),d=Math.min(...s),f=Math.max(...s),S=Math.min(.65*e.width,Math.max(1,e.width-a-24)),c=Math.min(S/Math.max(1,i-l),.53*e.height/Math.max(1,f-d),2),p=no(e,{x:(l+i)/2,y:(d+f)/2,scale:c}),w=e.width/2+(i-p.x)*p.scale-(e.width-a);return w<=0?p:no(e,{...p,x:p.x+w/p.scale})}const er={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function cn(e){return!!e&&Object.hasOwn(er,e)}function Mo(e){return cn(e)?er[e]:e?"待核对":"未记录"}function lo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Vc(e){return lo(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function _o(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function $o(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function mi(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!cn(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!_o(a,t),valid:lo(a),point:a}}function Wc(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${qe("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${qe("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${qe("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${qe("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        ${e?'<button type="button" data-map-keep-address hidden>仅保留地址</button>':""}
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const jn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),Zc=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Yn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):Zc(jn(a.north)+t.y*(jn(a.south)-jn(a.north))),crs:e.crs}}function En(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(jn(t.lat)-jn(a.north))/(jn(a.south)-jn(a.north))}}function Qn(e,t){if(!Cn(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>_o(n.source,t))?.display;return Cn(a)&&a.crs===e.crs?a:void 0}function $a(e,t){if(!e||!Cn(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function Cn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&cn(e.crs)}function Ii(e){const t=e.bounds;if(!Cn({lng:t.west,lat:t.north,crs:e.crs})||!Cn({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function ji(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function Gc(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=e.querySelector("[role=status]"),d=l.querySelector(".reg-map-pin");let f;const S=async()=>{if(f?.abort(),!e.open||!l.hidden||!n?.confirmed)return;const c=f=new AbortController;i.textContent="正在读取地图…";try{const p=await a.frame({city:t.city,province:t.province,center:n},c.signal);if(c.signal.aborted)return;const h=Ii(p),w=Qn(p,n);if(!w||!$a(p,w)){i.textContent=n.crs!==p.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=h,await s.decode(),c.signal.aborted)return;const g=En(p,w);d.style.left=g.x*100+"%",d.style.top=g.y*100+"%",ji(l.querySelector("figcaption"),p),l.hidden=!1,i.textContent=""}catch{c.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",S),()=>{f?.abort(),e.removeEventListener("toggle",S)}}function Kc(e,t,a,n,s,l,i,d){const f=V=>e.querySelector(V),S=f("[name=pAddr]"),c=f("#reg-places"),p=f("#reg-map"),h=f("[data-map-canvas]"),w=f("[data-map-image]"),g=f(".reg-map-pin"),j=f("[data-map-attribution]"),v=f("[data-map-toggle]"),u=f("[data-map-status]"),b=f("[data-search-status]"),$=e.querySelector("[data-map-keep-address]");let M=!1;const Q=()=>d?d.preview():t.location;let N,ce=!1,ue=[],W=-1,oe,fe,Ue,ye,xe={x:.5,y:.5},_e=1,We=0,Te=0,H=1,F=1;const z=(V,$e,me)=>Math.max($e,Math.min(me,V)),P=V=>{b.textContent=V,b.hidden=!V};function K(){clearTimeout(oe),fe?.abort(),ue=[],W=-1,c.hidden=!0,S.setAttribute("aria-expanded","false"),S.removeAttribute("aria-activedescendant"),P("")}function ke(){if(!ce||!N||!t.open||!h.clientWidth||!w.naturalWidth)return;const V=h.clientWidth,$e=h.clientHeight,me=Math.max(V/w.naturalWidth,$e/w.naturalHeight)*_e;H=w.naturalWidth*me,F=w.naturalHeight*me,We=z(V/2-xe.x*H,V-H,0),Te=z($e/2-xe.y*F,$e-F,0),xe={x:(V/2-We)/H,y:($e/2-Te)/F},Object.assign(w.style,{width:H+"px",height:F+"px",left:We+"px",top:Te+"px"});const Ie=Qn(N,t.pending??Q());if(g.hidden=!$a(N,Ie),Ie&&!g.hidden){const ge=En(N,Ie);g.style.left=We+ge.x*H+"px",g.style.top=Te+ge.y*F+"px"}}function Le(){p.hidden=!t.open,v.setAttribute("aria-expanded",String(t.open)),f("[data-map-confirm]").disabled=!ce||!$a(N,t.pending),f("[data-map-use-address]").hidden=!t.nearby||!$a(N,t.pending),$&&($.hidden=!t.pending&&!t.needsReview),t.open&&ce&&t.pending&&!$a(N,t.pending)&&(u.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Je(V){Ue?.abort(),ye?.abort();const $e=Ue=new AbortController;N=void 0,ce=!1,w.hidden=!0,g.hidden=!0,j.hidden=!0,u.textContent="正在读取底图…",Le();try{if(!a)throw Error();const me=await a.frame({...n(),center:V,zoom:t.zoom},$e.signal);if($e.signal.aborted||i.aborted)return;const Ie=Ii(me);N=me,_e=1;const ge=Qn(me,V);if(xe=ge&&$a(me,ge)?En(me,ge):{x:.5,y:.5},w.src=Ie,await w.decode(),$e.signal.aborted||i.aborted)return;ce=!0,w.hidden=!1,ji(j,me);const Ee=Q();u.textContent=t.nearby||(t.pending?"请核对落点":Ee&&Ee.crs!==me.crs&&Qn(me,Ee)?"原位置已按底图配准显示，可重新选点。":Ee&&Ee.crs!==me.crs?`当前坐标为 ${Mo(Ee.crs)}，此底图为 ${Mo(me.crs)}。可重新选点。`:"点击地图选择位置"),ke(),Le()}catch{if($e.signal.aborted||i.aborted)return;u.textContent="此范围的底图暂不可用，可保留手填地址。",Le()}}function ae(V){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},K(),t.open=!0,Le(),Je(V??t.pending??Q())}function le(V){Ue?.abort(),ye?.abort(),t.open=!1,V&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,Le(),v.focus({preventScroll:!0})}async function Ye(V,$e){t.pending=V,t.source=$e,t.nearby=void 0,u.textContent="落点待确认",ke(),Le(),ye?.abort();const me=ye=new AbortController;try{const Ie=await a?.reverse(V,me.signal);if(me.signal.aborted||i.aborted)return;t.nearby=Ie?.address??Ie?.label,ce&&$a(N,t.pending)&&(u.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),Le()}catch{!me.signal.aborted&&!i.aborted&&(u.textContent=ce&&$a(N,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function J(V){const $e=ue[V];$e&&(K(),Cn($e.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply($e),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,Cn($e.point)?(ae($e.point),Ye($e.point,"search"),h.focus({preventScroll:!0})):(d?.invalidate(),t.open&&le(!1),Le(),S.focus()))}function x(){t.beforeMap=void 0,d?.invalidate(),K(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,ye?.abort(),t.open&&(Ue?.abort(),t.open=!1),Le()}S.addEventListener("compositionstart",()=>{M=!0,K()}),S.addEventListener("compositionend",()=>{M=!1,I()}),S.addEventListener("input",I);function I(){x();const V=S.value.trim();if(M||V.length<2||!a)return;const $e=fe=new AbortController;oe=setTimeout(async()=>{try{const me=await a.search(V,n(),$e.signal);if($e.signal.aborted||i.aborted)return;ue=me.slice(0,8),c.replaceChildren(),W=-1,ue.forEach((Ie,ge)=>{const Ee=document.createElement("div");Ee.id="reg-place-"+ge,Ee.dataset.place=String(ge),Ee.setAttribute("role","option"),Ee.setAttribute("aria-selected","false"),Ee.textContent=Ie.label,c.append(Ee)}),c.hidden=!ue.length,S.setAttribute("aria-expanded",String(!!ue.length)),P(ue.length?"":"未找到候选，可保留手填地址。")}catch{!$e.signal.aborted&&!i.aborted&&P("地址检索暂不可用，可保留手填地址。")}},250)}c.addEventListener("pointerdown",V=>V.preventDefault()),c.addEventListener("click",V=>{const $e=V.target.closest("[data-place]");$e&&J(Number($e.dataset.place))}),S.addEventListener("blur",()=>K()),S.addEventListener("keydown",V=>{if(M||V.isComposing||V.keyCode===229||!ue.length)return;if(V.key==="Enter"&&W>=0){V.preventDefault(),J(W);return}if(!["ArrowDown","ArrowUp"].includes(V.key))return;V.preventDefault(),W=z(W+(V.key==="ArrowDown"?1:-1),0,ue.length-1),Array.from(c.children).forEach((me,Ie)=>me.setAttribute("aria-selected",String(Ie===W)));const $e=c.children[W];S.setAttribute("aria-activedescendant",$e.id),$e.scrollIntoView({block:"nearest"})}),v.onclick=()=>{t.open?le(!0):(ae(),h.focus({preventScroll:!0}))},f("[data-map-confirm]").onclick=()=>{if(!ce||!t.pending||!$a(N,t.pending))return;const V=t.pending,$e=t.location;(!$e?.confirmed||!_o($e,V))&&(t.location={...V,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),d?.reset(),t.needsReview=!1,le(!1)},f("[data-map-cancel]").onclick=()=>le(!0);function Z(){t.location=void 0,d?.reset(),t.needsReview=!1,le(!1),(e.querySelector("[data-manual-position] > summary")??S).focus()}f("[data-map-address-only]").onclick=Z,$&&($.onclick=Z),f("[data-map-use-address]").onclick=()=>{t.nearby&&(S.value=t.nearby,l())};function ne(V){!N||!ce||(N.extentLabel?(_e=z(_e*2**V,1,8),ke()):(t.zoom=z(t.zoom+V,3,18),Je(Yn(N,xe))))}e.querySelectorAll("[data-map-zoom]").forEach(V=>V.onclick=()=>ne(Number(V.dataset.mapZoom)));let ve;h.addEventListener("pointerdown",V=>{!ce||V.button!==0||V.target.closest("button,a")||(h.setPointerCapture(V.pointerId),ve={id:V.pointerId,x:V.clientX,y:V.clientY,start:{...xe},moved:!1})}),h.addEventListener("pointermove",V=>{if(!ve||V.pointerId!==ve.id)return;const $e=V.clientX-ve.x,me=V.clientY-ve.y;Math.abs($e)+Math.abs(me)>4&&(ve.moved=!0),ve.moved&&(xe={x:ve.start.x-$e/H,y:ve.start.y-me/F},ke())}),h.addEventListener("pointercancel",()=>{ve=void 0}),h.addEventListener("pointerup",V=>{if(!ve||V.pointerId!==ve.id||!N||!ce)return;const $e=ve;if(ve=void 0,$e.moved){if(!N.extentLabel){const Ie={x:$e.start.x-(V.clientX-$e.x)/H,y:$e.start.y-(V.clientY-$e.y)/F};Je(Yn(N,Ie))}return}const me=h.getBoundingClientRect();Ye(Yn(N,{x:z((V.clientX-me.left-We)/H,0,1),y:z((V.clientY-me.top-Te)/F,0,1)}),"map")}),h.addEventListener("keydown",V=>{if(V.target!==h||!N||!ce)return;if(V.key==="Enter"||V.key===" "){V.preventDefault(),t.pending?f("[data-map-confirm]").focus():Ye(Yn(N,xe),"map");return}const $e=+(V.key==="ArrowRight")-+(V.key==="ArrowLeft"),me=+(V.key==="ArrowDown")-+(V.key==="ArrowUp");if($e||me){V.preventDefault();const Ie=Qn(N,t.pending??Q()),ge=Ie&&$a(N,Ie)?En(N,Ie):xe,Ee={x:z(ge.x+$e*12/H,0,1),y:z(ge.y+me*12/F,0,1)};xe=Ee,Ye(Yn(N,Ee),"map")}else(V.key==="+"||V.key==="-")&&(V.preventDefault(),ne(V.key==="+"?1:-1))}),e.addEventListener("keydown",V=>{M||V.isComposing||V.keyCode===229||V.key!=="Escape"||c.hidden&&!t.open||(V.preventDefault(),V.stopPropagation(),c.hidden?le(!0):K())});const Pe=new ResizeObserver(ke);return Pe.observe(h),i.addEventListener("abort",()=>{K(),Ue?.abort(),ye?.abort(),Pe.disconnect()},{once:!0}),t.open?ae():Le(),{regionChanged:x}}function Yc(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(d=>[d,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const d=i.footprint;if(!d.length||!d.every(b=>b&&$a(e,{lng:b.lng,lat:b.lat,crs:b.crs??e.crs})))continue;const f=d.map(b=>En(e,{...b,crs:e.crs})),S=f[f.length-1];S.x===f[0].x&&S.y===f[0].y&&f.pop();let c=1/0,p=-1/0,h=1/0,w=-1/0;for(const b of f)c=Math.min(c,b.x),p=Math.max(p,b.x),h=Math.min(h,b.y),w=Math.max(w,b.y);if(!(p>c&&w>h)||!Zr(f.map(b=>({x:(b.x-c)/(p-c),y:(b.y-h)/(w-h)}))))continue;const g=d.reduce((b,$)=>b+$.lat,0)/d.length,j=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(g*Math.PI/180);if(!(j>0))continue;const v=f.map(b=>({x:b.x*t,y:b.y*a})),u=i.heightMeters*t/j;Number.isFinite(u)&&l.push({base:v,height:u,depth:w*a})}return l.sort((i,d)=>i.depth-d.depth)}function Xc(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,d){const f=document.createElementNS("http://www.w3.org/2000/svg","polygon");f.setAttribute("class",d),f.setAttribute("points",i.map(S=>S.x+","+S.y).join(" ")),s.append(f)}for(const i of t){const d=i.base.map(c=>ui(a,n,c)),f=i.base.map(c=>ui(a,n,c,i.height)),S=i.base.map((c,p)=>{const h=(p+1)%i.base.length;return{depth:c.y+i.base[h].y,points:[d[p],d[h],f[h],f[p]]}});for(const c of S.sort((p,h)=>p.depth-h.depth))l(c.points,"wall");l(f,"roof")}e.replaceChildren(s)}function Jc(e,t,a,n,s,l){const i=t.filter(({project:J})=>J.location?.confirmed&&lo(J.location)&&cn(J.location.crs)),d=(J,x,I)=>`<button type="button" data-map-tool="${J}" aria-label="${x}">${I}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="项目位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <div class="map-gesture" tabindex="0" role="group" aria-label="项目地图，方向键平移，加减键缩放"></div><div class="map-markers"></div>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${d("layer","切换底图",qe("map"))}</div>
        <div role="group" aria-label="地图视角">${d("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${d("fit","显示全部项目",qe("scan"))}${d("in","放大",qe("plus"))}${d("out","缩小",qe("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const f=e.querySelector("figure"),S=f.querySelector(".map-ground"),c=f.querySelector(".map-buildings"),p=f.querySelector(".map-gesture"),h=f.querySelector(".map-markers"),w=f.querySelector(".catalog-map-tools"),g=f.querySelector("[role=status]"),j=f.querySelector("[data-map-retry]"),v=f.querySelector("figcaption"),u=new AbortController,b={signal:u.signal};let $,M,Q,N,ce=!0,ue=[],W=n.layer??"street",oe=[],fe,Ue,ye=0,xe=l;const _e=J=>f.querySelector(`[data-map-tool="${J}"]`);function We(){return{width:f.clientWidth,height:f.clientHeight,imageWidth:M?.naturalWidth??1,imageHeight:M?.naturalHeight??1,tilted:!!n.view3d&&ue.length>0}}function Te(J=!1){clearTimeout(ye);const x=Ue;fe?.remove(),fe=void 0,Ue=void 0,x?.setAttribute("aria-expanded","false"),J&&x?.isConnected&&x.focus({preventScroll:!0})}function H(){if(!fe||!Ue)return;const J=f.getBoundingClientRect(),x=Ue.getBoundingClientRect(),I=Math.min(J.width-fe.offsetWidth-8,Math.max(8,x.left-J.left+x.width/2-fe.offsetWidth/2)),Z=x.top-J.top-fe.offsetHeight-5;fe.style.left=Math.max(8,I)+"px",fe.style.top=Math.max(8,Math.min(J.height-fe.offsetHeight-26,Z>=8?Z:x.bottom-J.top+5))+"px"}function F(J,x,I=!1){Ue!==J&&Te(),clearTimeout(ye),Ue=J,J.setAttribute("aria-expanded","true"),fe||(fe=document.createElement("aside"),fe.className="catalog-popup",fe.setAttribute("aria-label","项目摘要"),f.append(fe),fe.onpointerenter=()=>clearTimeout(ye),fe.onpointerleave=Z=>{Z.pointerType==="mouse"&&z()}),fe.innerHTML=(x.length===1?Jl(x[0],"map"):"<h4>同一位置的项目</h4>"+x.map(({project:Z})=>`<button type="button" data-map-choice="${o(Z.id)}">${o(Z.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭项目摘要">${qe("x",14)}</button>`,fe.querySelector(".map-close").onclick=()=>Te(!0);for(const Z of fe.querySelectorAll("[data-map-choice]"))Z.onclick=()=>{const ne=x.find(ve=>ve.project.id===Z.dataset.mapChoice);ne&&F(J,[ne],!0)};H(),I&&fe.querySelector("button")?.focus({preventScroll:!0})}function z(){clearTimeout(ye),ye=window.setTimeout(()=>{!fe?.matches(":hover,:focus-within")&&!Ue?.matches(":hover,:focus-visible")&&!fe?.querySelector(":popover-open")&&Te()},220)}function P(){if(!M||!Q)return;const J=We();if(!J.width||!J.height)return;const x=f.getBoundingClientRect();if(ce||!N){const ne=oe.find(Pe=>!Pe.pin.hidden)?.pin.offsetWidth||44,ve=x.right-w.getBoundingClientRect().left+ne/2+4;N=Hc(J,oe.map(Pe=>Pe.point),ve)}else N=no(J,N);const I=N;Xc(c,ue,J,I),S.style.transform=J.tilted?"rotateX(38deg)":"none",M.style.width=J.imageWidth*I.scale+"px",M.style.height=J.imageHeight*I.scale+"px",M.style.left=J.width/2-I.x*I.scale+"px",M.style.top=J.height/2-I.y*I.scale+"px";const Z=[...f.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(ne=>!ne.hasAttribute("hidden")).map(ne=>ne.getBoundingClientRect());for(const ne of oe){const{x:ve,y:Pe}=ui(J,I,ne.point),V=ne.pin;V.style.left=ve+"px",V.style.top=Pe+"px",V.hidden=ve<0||Pe<0||ve>J.width||Pe>J.height,V.hidden||Z.push(V.getBoundingClientRect())}for(const{pin:ne}of oe){const ve=ne.querySelector(".map-marker-name");if(ve.hidden=ne.hidden,ve.hidden)continue;let Pe=!1;for(const V of["right","left","above","below"]){ve.dataset.side=V;const $e=ve.getBoundingClientRect();if($e.left>=x.left+3&&$e.right<=x.right-3&&$e.top>=x.top+3&&$e.bottom<=x.bottom-3&&!Z.some(me=>$e.left<me.right&&$e.right>me.left&&$e.top<me.bottom&&$e.bottom>me.top)){Z.push($e),Pe=!0;break}}ve.hidden=!Pe}Ue?.hidden?Te():H(),_e("in").disabled=no(J,{...I,scale:I.scale*1.4}).scale-I.scale<1e-5,_e("out").disabled=I.scale-no(J,{...I,scale:I.scale/1.4}).scale<1e-5}function K(){if(oe=[],h.replaceChildren(),!Q||!M)return;const J=new Map;for(const x of i){const I=Qn(Q,x.project.location);if(!I||!$a(Q,I))continue;const Z=I.lng+","+I.lat,ne=J.get(Z);ne?ne.items.push(x):J.set(Z,{items:[x],point:En(Q,I)})}for(const{items:x,point:I}of J.values()){const Z=x[0].project,ne=document.createElement("button");ne.type="button",ne.className="map-marker",ne.dataset.pin=Z.id,ne.setAttribute("aria-expanded","false"),ne.setAttribute("aria-label","查看"+x.map(ve=>ve.project.name).join("、")+"的项目摘要"),ne.innerHTML=qe("map-pin",20)+`<span class="map-marker-name">${o(x.length===1?Z.name:x.length+" 个项目")}</span>`,ne.onpointerenter=ve=>{ve.pointerType==="mouse"&&ne!==Ue&&!fe?.matches(":focus-within")&&F(ne,x)},ne.onpointerleave=ve=>{ve.pointerType==="mouse"&&z()},ne.onclick=ve=>F(ne,x,ve.detail===0),oe.push({items:x,pin:ne,point:{x:I.x*M.naturalWidth,y:I.y*M.naturalHeight}}),h.append(ne)}}function ke(){const J=_e("layer"),x=Q?Q.layer??"street":W,I=x==="satellite",Z=I?"卫星影像":"标准地图",ne=I?"标准地图":"卫星影像",ve=Q?`当前${Z}，切换到${ne}`:`${Z}${$?"加载中":"未加载"}，切换到${ne}`;J.dataset.layer!==x&&(J.innerHTML=qe(I?"satellite":"map"),J.dataset.layer=x),J.setAttribute("aria-label",ve),J.setAttribute("aria-disabled",String(!!$||!a||!i.length));const Pe=_e("camera"),V=!!n.view3d&&ue.length>0;Pe.textContent=V?"3D":"2D",Pe.setAttribute("aria-label",V?"当前 3D，切换到 2D":ue.length?"当前 2D，切换到 3D":"地图视角 2D"),Pe.setAttribute("aria-disabled",String(!ue.length)),Pe.disabled=!M}async function Le(J=W){$?.abort();const x=$=new AbortController;W=J;const I=i.find(Z=>Z.project.id===n.selectedId)??i[0];if(Te(),j.hidden=!0,M||(_e("in").disabled=_e("out").disabled=_e("fit").disabled=!0),ke(),!a||!I){$=void 0,ke(),g.textContent=i.length?"地图服务暂不可用，可在卡片或列表中查看项目。":"当前项目没有已确认的可用位置。";return}g.textContent="正在读取地图…";try{const Z=I.project,ne=i.map(X=>X.project.location),ve=ne.filter(X=>X.crs===Z.location.crs),Pe=ve.map(X=>X.lng),V=ve.map(X=>X.lat),$e={west:Math.min(...Pe),east:Math.max(...Pe),south:Math.min(...V),north:Math.max(...V)},me=await a.frame({province:Z.province,city:Z.city,center:Z.location,bounds:$e,referencePoints:ne,purpose:"directory",layer:J},x.signal);if(x.signal.aborted)return;if((me.layer??"street")!==J)throw Error("服务返回的图层与所选图层不符。");const Ie=new Image;if(Ie.alt=J==="satellite"?"项目卫星影像":"项目标准地图",Ie.draggable=!1,Ie.src=Ii(me),await Ie.decode(),x.signal.aborted)return;const ge=Q,Ee=M,B=N,A=Yc(me,Ie.naturalWidth,Ie.naturalHeight,t);if(M=Ie,Q=me,ue=A,S.replaceChildren(Ie),ji(v,me),n.view3d&&!ue.length&&(n.view3d=!1),n.layer=J,s(),Te(),oe=[],h.replaceChildren(),!ce&&ge&&Ee&&B&&ge.crs===me.crs){const X=En(me,Yn(ge,{x:B.x/Ee.naturalWidth,y:B.y/Ee.naturalHeight}));N={x:X.x*Ie.naturalWidth,y:X.y*Ie.naturalHeight,scale:B.scale*Ee.naturalWidth/Ie.naturalWidth*(me.bounds.east-me.bounds.west)/(ge.bounds.east-ge.bounds.west)}}else ce=!0;K(),ke(),P(),_e("fit").disabled=!1;const de=oe.reduce((X,De)=>X+De.items.length,0),D=de===t.length?"显示全部项目":"复位当前地图";if(_e("fit").setAttribute("aria-label",D),g.textContent=de===t.length?"":`此图显示 ${de} / ${t.length} 个项目。其余项目可在卡片或列表中查看。`,xe){const X=oe.find(De=>De.items.some(it=>it.project.id===xe));X&&X.pin.focus({preventScroll:!0}),xe=void 0}}catch{if(x.signal.aborted)return;const Z=J==="satellite"?"卫星影像":"标准地图";g.textContent=Z+"暂不可用。"+(M?"已保留当前底图。":"可重试或切换底图。"),j.hidden=!1}finally{$===x&&!x.signal.aborted&&($=void 0,ke())}}function Je(J){N&&(N.scale*=J,ce=!1,P())}f.addEventListener("click",J=>{const x=J.target.closest("[data-map-tool]")?.dataset.mapTool;if(x==="layer"&&!$&&a&&i.length){const I=Q?Q.layer??"street":W;Le(I==="street"?"satellite":"street")}x==="camera"&&M&&ue.length&&(n.view3d=!n.view3d,s(),ke(),P()),(x==="in"||x==="out")&&Je(x==="in"?1.35:1/1.35),x==="fit"&&(ce=!0,P())},b),j.onclick=()=>void Le();for(const J of f.querySelectorAll("[data-map-tool]"))J.onpointerenter=J.onfocus=()=>{delete J.dataset.tipDismissed};f.addEventListener("keydown",J=>{if(J.key==="Escape"){const x=f.querySelector("[data-map-tool]:hover"),I=f.querySelector("[data-map-tool]:focus-visible");x&&(x.dataset.tipDismissed=""),I&&(I.dataset.tipDismissed="")}J.key==="Escape"&&fe&&(J.stopPropagation(),J.preventDefault(),Te(!0))},b),p.onkeydown=J=>{if(!N)return;if(J.key==="+"||J.key==="="||J.key==="-"){J.preventDefault(),Je(J.key==="-"?1/1.35:1.35);return}const x=70/N.scale,I={ArrowUp:[0,-x],ArrowDown:[0,x],ArrowLeft:[-x,0],ArrowRight:[x,0]}[J.key];I&&(J.preventDefault(),N.x+=I[0],N.y+=I[1],ce=!1,P())};let ae;const le=J=>{const x=p.getBoundingClientRect();return pi(We(),J.clientX-x.left-x.width/2,J.clientY-x.top-x.height/2)};p.onpointerdown=J=>{J.button!==0||!N||(Te(),ae={id:J.pointerId,at:le(J),camera:{...N}},p.setPointerCapture(J.pointerId))},p.onpointermove=J=>{if(!ae||J.pointerId!==ae.id)return;const x=le(J),I=ae.camera;ce=!1,N={...I,x:I.x+(ae.at.x-x.x)/I.scale,y:I.y+(ae.at.y-x.y)/I.scale},P()},p.onlostpointercapture=()=>{ae=void 0};const Ye=new ResizeObserver(P);return Ye.observe(f),Le(),()=>{$?.abort(),u.abort(),Ye.disconnect(),Te()}}function Qc(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),d=[...i.querySelectorAll("[data-directory-mode]")],f=new AbortController,S={signal:f.signal},c=Uc(t);let p;const h=new Map(a.map(g=>[g.project.id,g]));function w(){p?.(),p=void 0,c.close();const g=d.find(v=>v.dataset.directoryMode===n.mode)??d[0],j=xi(i.parentElement);for(const v of d)v.setAttribute("aria-selected",String(v===g)),v.tabIndex=v===g?0:-1;if(Ln(i.parentElement,j),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",g.id),n.mode==="map")p=Jc(t,a,s,n,l.remember,l.focusMarker),l.focusMarker=void 0;else if(n.mode==="list"){const[v,u]=n.sort.split("-");t.innerHTML=Bc(a,v==="count"?"count":"name",u!=="desc")}else t.innerHTML=Oc(a)}for(const g of d){const j=()=>{delete g.dataset.tipDismissed};g.addEventListener("pointerenter",j,S),g.addEventListener("focus",j,S),g.addEventListener("click",()=>{const v=g.dataset.directoryMode;n.mode!==v&&(n.mode=v,l.remember(),w())},S)}return i.ownerDocument.addEventListener("keydown",g=>{if(g.key==="Escape")for(const j of d)j.matches(":hover,:focus-visible")&&(j.dataset.tipDismissed="")},S),t.addEventListener("click",g=>{const j=g.target.closest("button");if(!j)return;const v=j.dataset.sort;if(v){const b=n.sort===v+"-asc"||v==="name"&&n.sort==="default";n.sort=v+(b?"-desc":"-asc"),l.remember(),w(),t.querySelector('[data-sort="'+v+'"]')?.focus({preventScroll:!0});return}const u=j.dataset.openProject??j.dataset.editCatalogProject;if(!(!u||!h.has(u)))if(n.selectedId=u,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),j.hasAttribute("data-edit-catalog-project")){if(!h.get(u).editable)return;const b=CSS.escape(u),$=n.mode==="map"?`[data-pin="${b}"]`:`#catalog-panel [data-project-more="${b}"]`;l.edit(u,$)}else l.open(u)},S),w(),()=>{f.abort(),c.dispose(),p?.()}}function fi(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",d=a?"更换图片":e==="project"?"选择图片":"上传图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop${e==="project"?" reg-project-image":""}${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(e==="project"&&a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${qe("upload",16)}<span data-upload-caption>${d}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${d}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function tr(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const f=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(f)},s.onclick=f=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!f.target.closest("label,button,input")&&n.click()};let i=0;const d=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=f=>{!f.dataTransfer?.types.includes("Files")||t()||(f.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=f=>{f.dataTransfer?.types.includes("Files")&&(f.preventDefault(),f.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&d()},s.ondrop=f=>{f.preventDefault(),d(),t()||a(f.dataTransfer?.files[0])}}function ar(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const ed={cards:"卡片",list:"列表"};function td(e,t,a,n=""){const s=a==="list"?"list":"cards";return`<section class="pacom-project-directory dep-project-directory" data-object-directory="${e}" aria-label="可访问${e}">
    <header><h3 class="pacom-section-title">${e} <span data-dir-count>${t.length}</span></h3>${n}</header>
    <div class="dep-directory-tools"><label class="dep-directory-search">${qe("search",16)}
      <input class="pacom-input" name="directorySearch" type="search" aria-label="搜索${e}" placeholder="搜索${e}"></label>
      <select class="pacom-select" name="directorySort" aria-label="${e}排序"><option value="default">默认排序</option><option value="name">名称升序</option><option value="reverse">名称降序</option></select>
      <div class="pacom-tabs" role="tablist" aria-label="${e}显示方式">${["cards","list"].map(l=>`<button type="button" class="pacom-tab" role="tab" id="dir-${l}" aria-controls="dir-results" aria-selected="${l===s}" tabindex="${l===s?0:-1}" data-directory-mode="${l}">${ed[l]}</button>`).join("")}</div>
    </div><div id="dir-results" role="tabpanel" aria-labelledby="dir-${s}">
      <div class="dep-project-grid">${t.map(l=>`<article data-directory-entry="${o(l.id)}" data-name="${o(l.name)}" data-search="${o(l.search)}">${l.html}</article>`).join("")}</div>
      <p class="pacom-row-sub" data-dir-empty hidden>没有匹配的${e}。</p></div></section>`}function ad(e,t,a){const n=[...e.querySelectorAll("[data-directory-mode]")],s=e.querySelector(".dep-project-grid"),l=e.querySelector("[role=tabpanel]"),i=e.querySelector("[name=directorySearch]"),d=e.querySelector("[name=directorySort]"),f=[...s.querySelectorAll("[data-directory-entry]")],S=new Intl.Collator("zh-CN",{numeric:!0}),c=w=>w.dataset.directoryEntry,p=w=>w.querySelector("[data-global-space-pick],[data-drill-building]");function h(){const w=n.find(b=>b.dataset.directoryMode===t.mode)??n[0];t.mode=w.dataset.directoryMode;for(const b of n)b.setAttribute("aria-selected",String(b===w)),b.tabIndex=b===w?0:-1;Ln(e),l.setAttribute("aria-labelledby",w.id),e.dataset.mode=t.mode;const g=t.query.trim().toLocaleLowerCase(),j=[...f];t.sort!=="default"&&j.sort((b,$)=>S.compare(b.dataset.name,$.dataset.name)*(t.sort==="reverse"?-1:1));const v=j.filter(b=>b.dataset.search.toLocaleLowerCase().includes(g)),u=new Set(v);for(const b of j)b.hidden=!u.has(b),b.toggleAttribute("data-directory-current",c(b)===t.selectedId),s.append(b);e.querySelector("[data-dir-count]").textContent=g?`${v.length} / ${f.length}`:String(f.length),e.querySelector("[data-dir-empty]").hidden=!!v.length}i.value=t.query,d.value=t.sort,i.oninput=()=>{t.query=i.value,a(),h()},d.onchange=()=>{t.sort=d.value,a(),h()};for(const w of n)w.onclick=()=>{t.mode=w.dataset.directoryMode,a(),h()};for(const w of f){const g=c(w);p(w).addEventListener("click",()=>{t.selectedId=g,t.scrollTop=e.closest("#deployment-content")?.scrollTop,a()},{capture:!0})}h()}const nr=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,nn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',on='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',nd='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',tn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',eo='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',jo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',od='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',sd='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',el='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',tl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',al='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Fo=qe("x",16),or=qe("check",14),id="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",sr=id.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function nl(e){return sr.find(([t])=>t===e)?.[1]??[]}const ld=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Fa(e){return Array.from(String(e??"")).length}function Rt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function to(e){const t=Rt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(d=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(d));return l&&i}function xs(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return to(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=ld.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function Ha(e){const t=Rt(e);if(!t)return"请输入有效的手机号码";const a=xs(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function ls(e){const t=Rt(e);if(!t)return"请输入电子邮箱或手机号码";const a=xs(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function an(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return to(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:xs(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function ol(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function sl(e){const t=Rt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const gi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],rd="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function vi(e){if(!e)return"请设置密码";const t=Fa(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>rd.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function ir(){return"https://docs.pacom.cn".trim()}function il(){const e=ir(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function lr(){const e=ir();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function rr(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Fo}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${od}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${jo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${sd}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Xn(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${nd}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function cr(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,d=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const f=c=>{s.style.height=`${Math.max(d,Math.round(i+c.clientY-l))}px`},S=()=>{t.removeEventListener("pointermove",f),t.removeEventListener("pointerup",S),t.removeEventListener("pointercancel",S)};t.addEventListener("pointermove",f),t.addEventListener("pointerup",S),t.addEventListener("pointercancel",S)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function dr(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function pr(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${or}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${jo}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function ur(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(f=>!f.closest("[hidden]")&&f.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],d=document.activeElement;n.shiftKey?(!d||d===l||!e.contains(d))&&(n.preventDefault(),i.focus()):(!d||d===i||!e.contains(d))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}const ys={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},cd=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],mr={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},dd=[...new Set([...Object.keys(mr),...Intl.supportedValuesOf?.("timeZone")??[]])],fr=e=>mr[e]??e;function pd(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function xa(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function ud(e){return{updateProject:!!e.updateProject,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ca(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Un={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},rs={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},Eo={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Jn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},bi=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],gr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],hi=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],md=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function rn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&md.has(e.hardwareBinding.protocol))}function vr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Qo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const ll={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},yi={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},fd=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function gd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function Hn(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const S=/^\d+$/.test(l[1])?Number(l[1]):ll[l[1]];if(S)return`B${S}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const d=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const f=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(f){const S=/^\d+$/.test(f[1])?Number(f[1]):ll[f[1]];if(S)return`${S}F`}return null}function br(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function cs(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await br(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const d=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),f=Math.max(1,Math.round(i.naturalWidth*d)),S=Math.max(1,Math.round(i.naturalHeight*d)),c=document.createElement("canvas");c.width=f,c.height=S;const p=c.getContext("2d");if(!p){s(n);return}p.drawImage(i,0,0,f,S);const h=c.toDataURL("image/webp",a);s(h.length>0&&h.length<n.length?h:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function rl(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function hr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Gr(t.devices,e.deviceCount,a)}function vd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function Ei(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!hr(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function sn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=vd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&hr(t,n,e.isDemoMode?"demo":"live"),d=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),f=Ei(e,t.floorId),S=f?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:f?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:S};if(t.status==="draft")return{actionLabel:d?"已退回整改":"阶段留档",badgeLabel:d?"已退回":"阶段留档",badgeCls:d?"pacom-badge--critical":"pacom-badge--warning",validityLabel:d?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:d,canSignOff:!1,latestEffectiveVersion:S};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:S};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:S};const c=e.tree.floors.find(j=>j.id===t.floorId),p=e.tree.buildings.find(j=>j.id===c?.buildingId),h=e.session.scope,w=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),g=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:w?g?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:w?g?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(w&&!g&&h.canReceiveDelivery&&!h.allowedZoneIds?.length&&p?.projectId===t.projectId&&h.allowedProjectIds.includes(t.projectId)&&h.allowedBuildingIds.includes(p.id)&&h.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:S}}function yr(e,t,a){const n=a??oo(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:Ei(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",d=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:d,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function oo(e,t){const a=e.tree.floors.find(M=>M.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],d=e.deferredFloorIds.has(t),f=!!a?.plan,S=i.filter(M=>!!M.planPoint).length,c=i.filter(M=>M.physicalInstalled&&!!M.hardwareBinding).length,p=i.filter(M=>M.connectivity==="online").length,h=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),w=!h||h.dirty||!h.lastSyncedAt,g=e.planChangeAlerts[t]??null,j=An(a),v=e.floorFttRecords[t],u=v?.edgeSyncVersion!=null?v.edgeSyncVersion===h?.version:!!(v?.configSignature&&v.configSignature===e.floorCurrentSignatures?.[t]),b=!w&&!g&&!j&&u&&v?.floorId===t&&v.deviceCount===i.length&&Number.isFinite(Date.parse(v.passedAt))?v:null,$=[];return e.floorCurrentSignatures?.[t]||$.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&$.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&$.push("全层验收需要完整楼层权限"),d||(s==="forbidden"?$.push(l||"无权查看本层设备（403）"):s==="error"?$.push(l||"设备列表加载失败"):(f||$.push("待上传平面底图"),i.length===0&&$.push("本层尚无登记设备"),i.length>0&&S<i.length&&$.push(`未标记 ${i.length-S} 台`),i.length>0&&c<i.length&&$.push(`待绑定或复核 ${i.length-c} 台`),i.length>0&&p<i.length&&$.push(`待入网或离线 ${i.length-p} 台`),w&&$.push("待同步边缘配置"),g&&$.push("换图后待核对点位"),j&&$.push("管理边界待复核"),a&&e.tree.zones.some(M=>M.floorId===t&&so(M,a))&&$.push("功能区轮廓待复核"),i.length>0&&!b&&$.push("尚未通过全层自检（FTT）"))),{hasPlan:f,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:S,boundVerifiedCount:c,onlineCount:p,syncDirty:w,planAlert:g,fttRecord:b,deferred:d,blockers:$,readyForFormalFreeze:!d&&s==="loaded"&&i.length>0&&$.length===0}}function bd(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function ks(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(s=>s.kind==="roof"?"RF":s.kind==="below"?`B${Math.abs(s.level)}`:`${s.level}F`)),n=[];for(let s=1;s<=e.aboveFloors;s+=1){const l=`${s}F`;a.has(l)||n.push({kind:"above",level:s,name:l})}for(let s=1;s<=e.belowFloors;s+=1){const l=`B${s}`;a.has(l)||n.push({kind:"below",level:-s,name:l})}return e.hasRoof&&!a.has("RF")&&n.push({kind:"roof",level:99,name:"RF"}),n}function qn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${qe("info",14)}</button>`}function hd(e){const t=e.manual??$o(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,d)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(d)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary><span data-position-text></span><span>坐标详情 ${qe("chevron-down",14)}</span></summary>
    <div class="reg-region">
      ${n("经度","pLng",180,t.lng)}
      ${n("纬度","pLat",90,t.lat)}
    </div>
    <div class="reg-coordinate-source">
      <span data-crs-record>坐标系 <span data-crs-name></span> <button type="button" class="reg-text-action" data-change-crs aria-label="更改坐标系">更改</button></span>
      <label data-crs-field>坐标系 <select name="pCrs" class="pacom-select"><option value="">选择坐标系</option>
        ${a.map(s=>`<option value="${s}" ${t.crs===s?"selected":""}>${Mo(s)}</option>`).join("")}</select></label>
      <button type="button" class="reg-text-action" data-map-address-only>移除地图位置</button>
    </div>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function yd(e,t,a){const n=e.querySelector("[data-manual-position]"),s=$=>n.querySelector(`[name="${$}"]`),l=s("pLng"),i=s("pLat"),d=s("pConfirmLocation"),f=n.querySelector("[name=pCrs]"),S=n.querySelector("[data-manual-confirm]"),c=n.querySelector("[data-coordinate-error]"),p=n.querySelector("[data-reset-coordinates]"),h=n.querySelector("[data-crs-record]"),w=n.querySelector("[data-crs-name]"),g=n.querySelector("[data-crs-field]"),j=n.querySelector("[data-map-address-only]");function v(){const $=$o(t.position.location);t.manual={...$,open:n.open},l.value=$.lng,i.value=$.lat,f.value=$.crs,d.checked=!1}function u(){n.hidden=t.position.open;const $=t.manual,M=$&&mi($,t.position.location),Q=!!$?.editCrs||!!M?.changed||!cn(t.position.location?.crs);h.hidden=Q,g.hidden=!Q,w.textContent=Mo(t.position.location?.crs),j.hidden=!t.position.location&&!$?.lng&&!$?.lat,p.hidden=!M?.changed,S.hidden=!(M?.changed&&M.valid),S.parentElement.hidden=S.hidden&&p.hidden,d.checked=!S.hidden&&!!$?.confirmed,S.querySelector("span").textContent=M?.point?"确认使用这组坐标":"确认清除项目坐标",c.hidden=!M?.changed||M.valid,c.textContent=!$?.crs&&$?.lng&&$.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const b=$=>{t.manual||(t.manual=$o(t.position.location));const M=t.manual;(M.lng!==l.value||M.lat!==i.value||M.crs!==f.value)&&(M.confirmed=!1),Object.assign(M,{lng:l.value,lat:i.value,crs:f.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),$.target===d&&(M.confirmed=d.checked),u()};return n.addEventListener("input",b),n.addEventListener("change",b),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=$o(t.position.location)).editCrs=!0,u(),f.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=$o(t.position.location)).open=n.open)}),p.onclick=()=>{v(),u(),a(),l.focus()},u(),{sync:u,reset:v,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const $=t.manual&&mi(t.manual,t.position.location);return $?.changed&&$.valid&&t.manual?.confirmed?$.point??void 0:t.position.location}}}function Ks(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function $d(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function $r(e,t){return!_o(e,t)||!!(e?.confirmed&&!t?.confirmed)}function cl(e,t,a=!1){return e?a||!e.confirmed||!lo(e)||!cn(e.crs)?"地图位置待核对":$r(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function wr(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,d=e.manual&&mi(e.manual,n),f=(c,p)=>({status:c,reason:p,next:void 0});if(s)return f("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(d?.changed){if(i)return f("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!d.valid||!e.manual?.confirmed)return f("手动坐标待确认","请核对手动坐标");const c=d.point?{...d.point,confirmed:!0,confirmedAt:a}:null;return{status:cl(c,t?.location),reason:"",next:c}}if(l&&!(t?.location&&_o(t.location,n)))return f("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const c=l&&["province","city","address"].some(p=>e[p].trim()!==(t[p]??"").trim());return{status:cl(n,t.location,c),reason:"",next:n}}let S="";if(l)S="地址已更改，原落点将保留";else if(n){const c=Vc(n);S=c?`${n.confirmed?"已确认":"待核对"} · ${c} · 坐标系 ${Mo(n.crs)}`:"坐标无效，请核对"}return{status:S,reason:"",next:n}}function dl(e,t,a){const{reason:n,next:s}=wr(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const d=e[i].trim();d!==(t[i]??"").trim()&&(l[i]=d)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),$r(s,t.location)&&(l.location=s??null),l}function wo(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function pl(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${qe("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${wo(cd,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${wo(Object.keys(ys),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${wo(ys[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Wc(!!a)}${a?hd(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${wo(dd,e.timezone,a&&!e.timezone?"尚未设置":void 0,fr)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${fi("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function wd(e,t,a,n,s){const l=F=>e.querySelector(F),i=l("[name=pName]"),d=l("[name=pType]"),f=l("[name=pProvince]"),S=l("[name=pCity]"),c=l("[name=pAddr]"),p=l("[name=pTimezone]"),h=l("[name=pDescription]"),w=l("[type=submit]"),g=l("[data-object-error]"),j=l("[data-reg-drop]"),v=l("[data-object-image]"),u=l("[data-object-preview] img");let b=!1,$=!1;const M=n.kind==="edit"?n.project:void 0,Q=M?yd(e,t,W):void 0,N=e.querySelector(".reg-position"),ce=l("[data-position-text]"),ue=e.querySelector("[data-map-edit-note]");c.value=t.address;function W(){Object.assign(t,{name:i.value,projectType:d.value,province:f.value,city:S.value,address:c.value,timezone:p.value,description:h.value}),Q?.sync();const{status:F,reason:z}=wr(t,M);N&&(N.hidden=!F),ce.textContent=F,ue&&(ue.hidden=!(t.position.open&&z),ue.textContent=ue.hidden?"":F);const P=M&&dl(t,M);let K="";b?K=M?"正在保存项目":"正在创建项目":t.imageRead?K="正在读取图片":t.name.trim()?z?K=z:P&&!Object.keys(P).length&&(K="尚无更改"):K="请先填写项目名称",w.setAttribute("aria-disabled",String(!!K)),w.disabled=M?!!K:b,l("#reg-submit-reason").textContent=K,w.textContent=M?b?"正在保存…":"保存更改":b?"正在创建…":"创建项目";const ke=$&&!t.name.trim();l("#reg-name-error").hidden=!ke,i.setAttribute("aria-invalid",String(ke))}function oe(F,z,P=!1){P&&F&&!Array.from(f.options).some(ke=>ke.value===F)&&f.add(new Option(F,F)),f.value=F;const K=ys[F]??[];S.innerHTML=wo(K,P||K.includes(z)?z:K.length===1?K[0]:"","城市"),S.disabled=!F,t.manualTimezone||(p.value=pd(F))}function fe(F){F.province&&Object.hasOwn(ys,F.province)&&oe(F.province,F.city??""),F.point?c.value=F.address??F.label:c.value="",W()}const Ue=Kc(e,t.position,a,()=>({province:f.value,city:S.value}),{apply:fe,snapshot:()=>({province:f.value,city:S.value,address:c.value,timezone:p.value}),restore:F=>{oe(F.province,F.city,!0),c.value=F.address,t.manualTimezone||(p.value=F.timezone)}},W,s,Q);f.onchange=()=>{oe(f.value,""),Ue.regionChanged(),W()},S.onchange=()=>{Ue.regionChanged(),W()},p.onchange=()=>{t.manualTimezone=!0,W()},e.addEventListener("input",W),e.addEventListener("change",W),cr(e),ar(e,s);const ye=l("[data-image-caption]");function xe(){t.imageUrl?t.filename?ye.textContent=t.filename:u.naturalWidth?ye.textContent=`${u.naturalWidth} × ${u.naturalHeight} px`:ye.textContent=u.complete?"图片预览暂不可用":"":ye.textContent="支持 JPG、PNG、WebP"}u.addEventListener("load",xe,{signal:s}),u.addEventListener("error",xe,{signal:s});function _e(){t.imageUrl?u.getAttribute("src")!==t.imageUrl&&(u.src=t.imageUrl):u.removeAttribute("src"),u.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,j.classList.toggle("reg-has-image",!!t.imageUrl);const F=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=F,v.setAttribute("aria-label",F),xe()}const We=l("[data-image-status]");function Te(){const F=t.imageRead;We.textContent=F?"正在读取图片…":t.imageError||"",F&&F.then(()=>{s.aborted||t.imageRead||(_e(),We.textContent=t.imageError||"",W())})}function H(F){if(!(!F||b)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(F.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const z=cs(F,1400,.82).then(P=>{t.imageRead===z&&(t.imageUrl=P,t.filename=F.name)},P=>{t.imageRead===z&&(t.imageError=P instanceof Error?P.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===z&&(t.imageRead=void 0)});t.imageRead=z}Te(),W()}}tr(e,()=>b,H),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,_e(),We.textContent="",W(),v.focus({preventScroll:!0})},e.onsubmit=async F=>{if(F.preventDefault(),b||t.imageRead)return;if($=!0,W(),w.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const z=e.ownerDocument.activeElement;b=!0,t.saveError=g.textContent="",W(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const P=dl(t,n.project,new Date().toISOString());P&&Object.keys(P).length&&await n.save(P)}else{const P=$d(t);P&&await n.save(P)}}catch(P){s.aborted||(t.saveError=g.textContent=P instanceof Error?P.message:"提交失败，请重试。",g.scrollIntoView({block:"nearest"}))}finally{s.aborted||(b=!1,e.removeAttribute("aria-busy"),e.inert=!1,W(),z instanceof HTMLElement&&e.contains(z)&&z.focus({preventScroll:!0}))}},_e(),Te(),W()}function Sr(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Sd(e,t){const a=t==="device"?"新增设备":"新建分组",n=Ss(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(Sr(e,s))}">
      ${l.map(i=>`<option value="${o(i.id)}">${o(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${qe("x",16)}</button>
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
  </dialog>`}function xd(e,t){const a=Ss(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const d=t.get(l.id);return d===void 0?"分组信息未提供":`${d} 个分组`}if(e.activeNav==="device_network"){const d=i.filter(f=>f.category==="gateway").length;return i.length?`${d} 网关 · ${i.length-d} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(d=>d.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(Sr(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(d=>{const f=s(d);return`<button type="button" data-deploy-floor="${o(d.id)}" aria-label="${o(Wa(e.tree,d.id,!0))}，${o(f)}">
            <strong>${o(d.name)}</strong><small>${o(f)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function xr(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${qe("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function kd(e,t){const a=e.location;if(!a?.confirmed||!lo(a)||!cn(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function ul(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function Id(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),d=i.find(g=>g.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};function f(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const j=a.querySelector(".dep-fit-area");j&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(v=>ul(v,j,t.floorZoom))}const g=n?.querySelector(".pacom-plan-img");g&&n&&ul(g,n)}function S(g){if(!l)return;const j=l.getBoundingClientRect(),v=g.getBoundingClientRect();v.top<j.top?l.scrollTop+=v.top-j.top:v.bottom>j.bottom&&(l.scrollTop+=v.bottom-j.bottom)}s?.addEventListener("keydown",g=>{if(!(g.target instanceof HTMLButtonElement))return;const j=i.indexOf(g.target);if(j<0)return;const v={ArrowUp:j-1,ArrowDown:j+1,Home:0,End:i.length-1}[g.key];if(v===void 0)return;g.preventDefault();const u=i[Math.max(0,Math.min(v,i.length-1))];i.forEach(b=>{b.tabIndex=b===u?0:-1}),u.focus({preventScroll:!0}),S(u)}),s?.querySelectorAll("[data-rail-scroll]").forEach(g=>g.onclick=()=>l?.scrollBy({top:(g.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(g=>g.onclick=()=>{t.floorZoom=g.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(g.dataset.spatialZoom))*10)/10)),f()});const c=a?.querySelector("[data-floor-inspector]"),p=()=>{c&&(c.textContent=t.detail?"收起详情":"展开详情",c.setAttribute("aria-expanded",String(t.detail)))};c&&(c.onclick=()=>{t.detail=!t.detail,p(),f()},p());const h=new ResizeObserver(f);[a,a?.querySelector(".dep-fit-area"),n,l].forEach(g=>{g&&h.observe(g)});const w=new MutationObserver(()=>f());return a&&w.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",f,!0),f(),d&&S(d),()=>{h.disconnect(),w.disconnect(),e.removeEventListener("load",f,!0)}}function jd(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${qe("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${qe("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${qe("minus",16)}</button></div>`}function dn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${qe(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${qe("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function kr(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=xa(l.connectivity,!!l.hardwareBinding),d=l.hardwareBinding,f=[e.tree.projects.find(S=>S.id===l.projectId)?.name,e.tree.buildings.find(S=>S.id===l.buildingId)?.name,e.tree.floors.find(S=>S.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(f)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),d=t.filter(f=>f.category!=="gateway"&&(f.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(f=>`<li data-binding-to="${o(f.id)}" class="${f.connectivity==="offline"?"is-offline":""}">${s(f)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Is(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function ml(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Ed(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return dn(a,n.spatial,"plug");const l=Kn(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,d=i-e.unreadConnectionProjects,f=e.unreadConnectionProjects>0,S=f?`<div class="pacom-alert-banner" role="status">已读取 ${d} / ${i} 个项目的通道。${d?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",c=W=>[t.projects.find(oe=>oe.id===W.projectId)?.name,t.buildings.find(oe=>oe.id===W.buildingId)?.name,t.floors.find(oe=>oe.id===W.floorId)?.name].filter(Boolean).join(" / "),p=W=>o($c(W,s.level==="floor"?t.floors.find(oe=>oe.id===W.floorId)?.name:void 0)),h=e.connSearch.trim().toLowerCase(),w=l.filter(W=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?hs(W):e.connStatusFilter===W.status))&&[W.name,W.protocol,W.endpoint,c(W)].some(oe=>oe.toLowerCase().includes(h))),g=l.filter(hs),j=w.find(W=>W.id===e.expandedConnId),v=[...e.buildingDevicesByFloor.values()].flat(),u=ml(a,n.manageConnections,"接入服务尚未提供编辑能力"),b=ml(a,e.canDiagnose,"诊断服务尚未接通"),$=W=>{const oe=bd(W,v);return oe.length?oe.map(fe=>`<div class="pacom-setting-row"><div><strong>${o(fe.pointName)}</strong><div>${o(fe.deviceName)} · ${o(fe.value)} · ${o(fe.lastSeen||"暂无采样时间")}${fe.quality==="delayed"?" · 过期":""}</div></div>${fe.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(fe.deviceId)}" data-conn-jump-floor="${o(v.find(Ue=>Ue.id===fe.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},M=W=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(W.id)}" ${b}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(W.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===W.id}">更多</button>${e.connMenuOpenId===W.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(W.id)}" data-endpoint-val="${o(W.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(W.id)}" ${u}>编辑</button><button class="pacom-btn" data-del-conn="${o(W.id)}" ${u}>删除</button></div>`:""}</div>`,Q=W=>`<span class="pacom-badge ${rs[W.status]?.cls}">${rs[W.status]?.label??"未知"}</span>`,N=W=>l.reduce((oe,fe)=>oe+fe[W],0),ce=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${w.map(W=>`<tr><td><strong>${p(W)}</strong>${s.level!=="floor"?`<small>${o(c(W))}</small>`:""}</td><td>${o(W.protocol.toUpperCase())}</td><td>${o(W.endpoint)}</td><td>${W.collectedPoints} 采集 / ${W.calculatedPoints} 计算</td><td>${Q(W)}</td><td><button class="pacom-btn" data-expand-conn="${o(W.id)}" aria-expanded="${j?.id===W.id}">点位</button>${M(W)}</td></tr>${j?.id===W.id?`<tr class="pacom-table-detail-row"><td colspan="6">${$(W)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ue=`<div class="dep-review-split"><div class="dep-connection-graph">${w.map(W=>{const oe=v.find(fe=>fe.id===W.gatewayId);return`<div class="dep-channel-path" data-channel="${o(W.id)}" data-state="${o(W.status)}"><span class="dep-graph-node ${oe?"":"is-unknown"}">${o(oe?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(W.id)}" aria-pressed="${j?.id===W.id}"><strong>${p(W)}</strong><small>${o(W.protocol.toUpperCase())} · ${o(W.endpoint)}</small>${Q(W)}</button><i></i><span class="dep-graph-node ${W.pointMappings?.length?"":"is-unknown"}">${W.pointMappings?.length?`已映射 ${W.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${j?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(j.id)}" aria-label="关闭通道详情">×</button><h3>${p(j)}</h3><p>${o(c(j))}</p><p>端点　${o(j.endpoint)}</p><p>最近心跳　${o(j.lastHeartbeatAt||"暂无记录")}</p>${$(j)}${M(j)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${S}<div class="dep-summary-strip"><span>通道连通 <b>${d?`${l.filter(W=>W.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${d?N("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${d?N("calculatedPoints"):"未知"}</b></span></div>
    ${g.length?`<div class="dep-issue-line">${g.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(g[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Is("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(W=>`<option value="${W}" ${e.connStatusFilter===W?"selected":""}>${W==="attention"?"异常（降级或断开）":rs[W]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${w.length?e.connViewMode==="list"?ce:ue:`<div class="pacom-empty-state">${d?f?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function kn(e){const t=e.viewScope;return Ss(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function fl(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Ld(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return dn(n,a.spatial,"clipboard-check");const s=kn(e),l=F=>Wa(t,F,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(F=>s.some(z=>z.id===F.floorId)),d=new Map(s.map(F=>[F.id,oo(e,F.id)])),f=s.filter(F=>!d.get(F.id)?.deferred),S=s.length-f.length,c=f.filter(F=>!!F.plan).length,p=f.filter(F=>d.get(F.id)?.deviceLoadState==="loaded"),h=f.length-p.length,w=p.flatMap(F=>e.buildingDevicesByFloor.get(F.id)??[]),g=w.filter(F=>!!F.planPoint).length,j=w.filter(F=>F.connectivity==="online").length,v=w.filter(F=>F.physicalInstalled&&!!F.hardwareBinding).length,u=p.filter(F=>d.get(F.id)?.deviceCount),b=u.filter(F=>e.edgeSyncByFloor[F.id]?.lastSyncedAt&&!e.edgeSyncByFloor[F.id]?.dirty).length,$=u.filter(F=>!!d.get(F.id)?.fttRecord).length,M=p.filter(F=>!d.get(F.id)?.deviceCount),Q=`${u.length} 层已有登记设备 · ${M.length} 层待登记`,N=h?[p.length?`已读 ${p.length} 层中，${Q}`:"设备登记状态待核实",`${h} 层读取失败/无权`].join(" · "):Q,ce=new Map(s.map(F=>[F.id,yr(e,F.id,d.get(F.id))])),ue=f.filter(F=>ce.get(F.id)?.curDelivery?.status==="delivered").length,W=f.filter(F=>ce.get(F.id)?.curDelivery?.status==="frozen").length,oe=f.filter(F=>d.get(F.id)?.readyForFormalFreeze&&!ce.get(F.id)?.curDelivery).length,fe=[];oe>0&&fe.push(`待冻结 ${oe} 层`),W>0&&fe.push(`待签收 ${W} 层`),ue>0&&fe.push(`已交付 ${ue} 层`);const Ue=e.acceptanceFilter,ye=Ue==="active"?u:Ue==="pending"?M:s,xe=[["底图",c,f.length,"层"],["设备标记",g,w.length,"台"],["现场核验",v,w.length,"台"],["设备在线",j,w.length,"台"],["边缘同步",b,u.length,"层"],["全层自检",$,u.length,"层"],["签收交付",ue,f.length,"层"]],_e=u.flatMap(F=>(e.buildingDevicesByFloor.get(F.id)??[]).flatMap(z=>{const P=z.planPoint?!z.hardwareBinding||!z.physicalInstalled?"待绑定或复核":z.connectivity!=="online"?"待恢复连接":"":"待标记";return P?[{floor:F,device:z,problem:P}]:[]})),We=u.find(F=>!ce.get(F.id)?.curDelivery)??u.find(F=>ce.get(F.id)?.curDelivery?.status==="frozen")??f[0],Te=()=>{if(!We)return"";const F=o(We.id),z=(Le,Je)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(We.id))}</span><button class="pacom-btn pacom-btn--primary" ${Je}>${o(Le)}</button></div>`,P=d.get(We.id),K=ce.get(We.id)?.curDelivery;if(P.deviceLoadState!=="loaded")return P.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':z("重新读取设备",'data-refresh-dep="1"');if(K?.status==="delivered")return"";if(K)return z("查看交付快照",`data-open-snapshot="${o(K.batch.id)}"`);if(!n)return"";if(!P.hasPlan||P.blockers.some(Le=>Le.includes("边界")||Le.includes("轮廓")))return z("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${F}"`);if(P.planAlert)return z("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${F}"`);const ke=_e.find(Le=>Le.floor.id===We.id);return ke?z(`处理 ${ke.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${F}" data-matrix-device="${o(ke.device.id)}"`):P.deviceCount?P.syncDirty?z("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${F}"`):!P.fttRecord&&e.canDiagnose?z("执行全层自检",`data-floor-ftt="${F}"`):P.readyForFormalFreeze?z("冻结本层基线",`data-open-freeze-floor="${F}"`):"":z("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${F}"`)},H=e.batchFttResult&&s.some(F=>F.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(F=>F.buildingId)).size} · ${s.length} 个楼层</span>${Is("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${f.length} 层 · 暂缓 ${S} 层 · ${N}</p>
    <div class="dep-progress-steps">${xe.map(([F,z,P,K])=>{const ke=h>0&&F!=="底图",Le=ke?p.length&&P&&F!=="签收交付"?`已读 ${z} / ${P} ${K} · 部分楼层未读取`:"数据未读全":P?`${z} / ${P} ${K}`:"不适用";return`<div><span>${F}</span><strong>${Le}</strong>${P&&!ke?`<progress aria-label="${F}" value="${z}" max="${P}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Te():""}
    ${_e.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${_e.length} 台</span></h3>${_e.map(({floor:F,device:z,problem:P})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(F.id)}" data-matrix-device="${o(z.id)}"><strong>${o(z.name)}</strong><span>${o(l(F.id))} · ${P}</span>${qe("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${H?`<div class="pacom-banner ${H.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(H.floorName)} ｜ ${H.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${H.passed}/${H.total} 台${H.failedNames.length?` ｜ 异常：${o(H.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${qe("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${fe.length>0?`当前验收进展：${fe.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",u.length],["pending","待登记设备",M.length]].map(([F,z,P])=>{const K=F==="all"||!h?P:p.length?`已读 ${P}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Ue===F}" id="dep-accept-tab-${F}" aria-controls="dep-accept-floor-panel" data-acc-filter="${F}">${z} ${K}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${Ue}">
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
                  ${ye.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${h&&Ue!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:ye.map(F=>{const z=e.buildingDevicesByFloor.get(F.id)??[],P=t.zones.filter(I=>I.floorId===F.id),K=d.get(F.id),ke=z.some(I=>I.connectivity!=="online"&&!rn(I)),Le=ke?"device_list":"device_network",Je=ce.get(F.id),ae=Je.curDelivery,le=e.buildingDeliveries.find(I=>I.floorId===F.id&&I.status!=="draft"),Ye=Je.label,J=Je.cls,x=a.deferredFloors&&!ae;return`
                              <tr style="${K.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(F.id))}</strong>
                                    <span class="pacom-row-sub">${F.areaSqm?`${F.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Je.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(Je.currentVersionTag)}</div>`:le?`<div class="pacom-row-sub dep-nowrap">历史 ${o(le.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(F.id)}">
                                    <span class="pacom-dot ${K.planAlert?"pacom-dot--warning":K.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${K.planAlert?"换图待核对":K.hasPlan?`已传图 ｜ ${P.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${K.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(F.id)}">
                                        <span class="pacom-dot ${z.length>0&&K.placedCount===z.length&&!K.planAlert?"pacom-dot--online":z.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${z.length>0?`${K.placedCount}/${z.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${z.length?"":"disabled"} data-matrix-nav="${Le}" data-matrix-floor="${o(F.id)}" ${ke?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${z.length>0&&K.onlineCount===z.length?"pacom-dot--online":z.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${z.length>0?`${K.onlineCount}/${z.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${z.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(F.id)}">
                                        <span class="pacom-dot ${z.length>0&&K.boundVerifiedCount===z.length?"pacom-dot--online":z.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${z.length>0?`${K.boundVerifiedCount}/${z.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${J}" title="${o(K.blockers.join("；"))}">${Ye}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${x?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(F.id)}" data-defer-next="${K.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${K.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!K.deferred&&z.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(F.id)}" ${!n||!e.canDiagnose||K.blockers.some(I=>!I.includes("FTT"))?`disabled title="${o(K.blockers.filter(I=>!I.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${ae?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ae.batch.id)}">查看交付</button>`:ae?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ae.batch.id)}">${sn(e,ae.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(F.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${K.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${qn("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(F=>{const z=l(F.floorId),P=sn(e,F),K=e.deliverySnapshotMetaMap[F.id];return`
                          <tr style="${P.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(F.versionTag)}</div>

                            </td>
                            <td>${o(z)}</td>
                            <td><strong>${F.verifiedCount}</strong> / ${F.deviceCount} 台</td>
                            <td>
                              <div>${o(F.frozenBy)}${P.isRejected&&K?.rejectedBy?` → ${o(K.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(F.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${P.badgeCls}">${P.badgeLabel}</span><div class="pacom-row-sub">${P.actionLabel} · ${o(P.validityLabel)}</div>${F.status==="frozen"&&(P.missingEvidence||P.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${P.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(F.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(F.id)}">${F.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function gl(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function Ys(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Cd(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(w=>w.open),i=l.at(-1),d=document.activeElement,f=gl(i??e,d),S=d?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),c=d?.closest("[popover]")?.id,p=c?e.querySelector(`[popovertarget="${CSS.escape(c)}"]`):d?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),h=gl(e,p??null);return function(){if(!e.isConnected)return;const g=a(),j=g.at(-1),v=i&&!g.some(b=>n(b)===n(i)),u=v?t.get(n(i)):void 0;for(const b of l)g.some($=>n($)===n(b))||t.delete(n(b));j&&!l.some(b=>n(b)===n(j))&&t.set(n(j),h??f);for(const b of g)l.some($=>n($)===n(b))&&b.setAttribute("data-redrawn",""),b.showModal();if(j){if(v&&Ys(j,u)||n(j)===n(i)&&Ys(j,f))return;(j.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??j.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else v?Ys(e,u)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):S&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(S)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function qd(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function ao(e,t){return e==="roof"?{kind:e,level:ta.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function vl(e){if(e==="RF")return ao("roof",ta.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>ta[l]?null:ao(l,s)}function $s(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>ta.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${ta.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>ta.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${ta.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(ao("above",s));for(let s=1;s<=Number(n);s+=1)t.push(ao("below",s));if(e.hasRoof&&t.push(ao("roof",ta.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>ta.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ta.total} 个楼层。`};const l=new Set;for(const i of s){const d=i.split("-"),f=vl(d[0]??""),S=d.length===2?vl(d[1]??""):null;if(!f||d.length>2||d.length===2&&(!S||f.kind!==S.kind||f.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${ta.above}F、B1–B${ta.below}、RF；范围请使用同类楼层，如 7F-9F。`};const c=[];if(S){const p=Math.min(Math.abs(f.level),Math.abs(S.level)),h=Math.max(Math.abs(f.level),Math.abs(S.level));for(let w=p;w<=h;w+=1)c.push(ao(f.kind,w))}else c.push(f);for(const p of c){if(l.has(p.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${p.name} 重复，请删除重复项或重叠范围。`};l.add(p.name),t.push(p)}if(t.length>ta.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ta.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Ja(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function bl(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Ir(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=$s(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const hl=new WeakSet;function Ad(e){if(!e.matches("[data-create-bld]")||hl.has(e))return;hl.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",d={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(p=>{const h=p.dataset.projectFloorPanel===l;p.hidden=!h,p.querySelectorAll("input").forEach(w=>{w.disabled=i||!h,w.required=h&&(w.name==="bAbove"||w.name==="bSelectedFloors"),w.removeAttribute("aria-invalid")})});const f=$s(d);if(!f.ok&&l){const p={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[f.field];e.querySelector(`[name="${p}"]`)?.setAttribute("aria-invalid","true")}const S=e.querySelector("[data-project-floor-preview]"),c=Ir(d);S&&S.innerHTML!==c&&(S.innerHTML=c)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function Md(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(c=>c.id===e.activeProjectId)??t.projects[0]??null,d=t.buildings.find(c=>c.id===e.activeBuildingId)??(i?t.buildings.find(c=>c.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(pl(e.registration,e.organizationName??e.session.orgName??""));const f=e.editingProject;if(e.showEditProjectModal&&e.registration&&f&&s.push(pl(e.registration,e.organizationName??e.session.orgName??"",{project:f,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(f.id),deleteSection:e.session.scope.canEditDeployment?bl("proj",f.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const c=e.bldFormDraft,p={floorMode:c?.floorMode??"",above:c?.above??"",below:c?.below??"",hasRoof:c?.hasRoof??!1,selectedFloors:c?.selectedFloors??""},h=a&&n.createBuilding,w=h?"":"disabled",g=h&&p.floorMode==="whole"?"":"disabled",j=h&&p.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${o(i.id)}" data-floor-plan-readonly="${!h}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${o(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(c?.name??"")}" required ${w} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${p.floorMode==="whole"?"checked":""} required ${w} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${p.floorMode==="selected"?"checked":""} required ${w} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${p.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${ta.above}" step="1" placeholder="填写实际层数" value="${o(p.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${p.floorMode==="whole"?"required":""} ${g} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${ta.below}" step="1" placeholder="留空表示无地下楼层" value="${o(p.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${g} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${p.hasRoof?"checked":""} ${g} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${p.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(p.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${p.floorMode==="selected"?"required":""} ${j} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Ir(p)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${o(c?.area??"")}" ${w} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${o(c?.stdFloorArea??"")}" ${w} /></label>
            ${fi("building","newBldImg",c?.imageUrl,void 0,h,!!c?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const S=e.editingBuildingId?t.buildings.find(c=>c.id===e.editingBuildingId)??null:null;if(S){const c=e.bldFormDraft,p=e.sortedBuildingFloors(S.id),h=S.managedFloorMode==="selected",w=e.hasFullSpatialInventory&&S.managedFloorMode==="whole"?ks(S,p):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${o(S.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${o(t.projects.find(g=>g.id===S.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(c?.name??S.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${h?"指定楼层":S.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${h?o(p.map(g=>g.name).join("、")||"尚无已建楼层"):`地上 ${S.aboveFloors} 层 · 地下 ${S.belowFloors} 层${S.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${h?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${ta.above}" value="${o(c?.above??S.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${ta.below}" value="${o(c?.below??S.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${h?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${c?.hasRoof??S.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${w.length>0?`<span class="pacom-row-sub">已建 ${p.length} 个楼层，待补齐 ${w.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${p.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(c?.area??S.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${fi("building","bldImgUpload",c?.imageUrl??S.imageUrl,void 0,a&&n.spatial,!!c?.imageUrl&&c.imageUrl!==S.imageUrl)}
            ${bl("building",S.id)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&d){const c=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${o(d.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${o(d.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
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
      </dialog>`)}if(e.showBatchModal&&d){const c=e.sortedBuildingFloors(d.id),{counts:p,duplicates:h,missing:w,ready:g}=Kl(e.pendingBatchUploads,c),j=p.size,v=h.size>0,u=Array.from(p.keys()).filter(b=>!!c.find($=>$.id===b)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(b=>b.id===d.projectId)?.name??"")} / ${o(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(d.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(d.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${v?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${h.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:u>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${u} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${j} 层 · 待选 ${w} 张 · 重复 ${h.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(b=>{const $=!!(b.matchedFloorId&&h.has(b.matchedFloorId)),M=b.matchedFloorId?!!c.find(Q=>Q.id===b.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${$?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(b.file.name)}">${o(b.file.name)}</div>
                              ${$?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':M?'<span class="pacom-row-sub">将覆盖已有底图</span>':b.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(b.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(b.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${c.map(Q=>`<option value="${o(Q.id)}" ${b.matchedFloorId===Q.id?"selected":""}>${o(Q.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${o(b.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${b.error?`<span role="alert">${o(b.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(o).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!g||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${j} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&d){const c=t.floors.find(h=>h.id===e.copyZoneSourceFloorId),p=e.sortedBuildingFloors(d.id).filter(h=>h.id!==e.copyZoneSourceFloorId);c&&p.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(c.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Ja(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${p.map(h=>{const w=e.copyTargetFloorIds.has(h.id),g=t.zones.filter(j=>j.floorId===h.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${w?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(h.id)}" data-copy-target-floor="${o(h.id)}" ${w?"checked":""} style="margin:0;" />
                        <span>${o(h.name)}${g>0?` (${g}区)`:""}</span>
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
        </dialog>`)}if(e.showNewDevModal){const c=t.zones.filter(p=>p.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${bi.map(p=>`<option value="${p.key}">${p.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${c.map(p=>`<option value="${o(p.id)}">${o(p.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const c=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find($=>$.id===e.groupModal.groupId)??null:null,p=e.groupModal.track,h=yi[p],w=h.includes(e.groupModal.draftType)?e.groupModal.draftType:h[0],g=new Set(e.groupModal.draftMemberIds),j=p==="mesh_auto"?e.floorDevices.filter($=>$.category==="gateway"):[],v=new Set(j.map($=>$.id));p==="mesh_auto"&&v.forEach($=>g.add($));const u=p==="mesh_auto"?e.floorDevices.filter($=>rn($)&&$.category!=="gateway"):e.floorDevices,b=p==="mesh_auto"&&w.includes("灯")&&!u.some($=>$.category==="lighting"&&g.has($.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${c?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(c?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${c?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${o(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${p==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${p==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${h.map($=>`<option value="${$}" ${w===$?"selected":""}>${$}</option>`).join("")}
                </select>
              </label>
            </div>
            ${p==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${j.length>0?o(j.map($=>$.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${j.map($=>`<input type="hidden" name="gMemberIds" value="${o($.id)}" />`).join("")}
                   </div>`:""}
            ${b?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${u.length} 台）</span>
                  ${qn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${p==="mesh_auto"&&u.some($=>$.category==="lighting"||$.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${u.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':u.map($=>{const M=g.has($.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o($.id)}" ${M?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o($.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${Eo[$.category]}</span>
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
      </dialog>`)}if(e.connModal){const c=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(b=>b.id===e.connModal.connectionId)??null:null,p=e.connFormDraft,h=c?.projectId??p?.projectId??"",w=t.buildings.filter(b=>b.projectId===h),g=p?.buildingId??c?.buildingId??"",j=g?e.sortedBuildingFloors(g):[],v=p?.floorId??c?.floorId??"",u=p?.protocol??c?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${c?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(c?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${c?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${c||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(b=>b.id===h)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(b=>`<option value="${o(b.id)}" ${b.id===h?"selected":""}>${o(b.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${o(p?.name??c?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${w.map(b=>`<option value="${o(b.id)}" ${g===b.id?"selected":""}>${o(b.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${j.map(b=>`<option value="${o(b.id)}" ${v===b.id?"selected":""}>${o(b.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([b,$])=>`<option value="${b}" ${u===b?"selected":""}>${$}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${o(p?.endpoint??c?.endpoint??"")}" required />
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
      </dialog>`)}if(e.showFreezeModal){const p=t.floors.find($=>$.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes($.id))?.id??"",h=t.floors.find($=>$.id===p),w=p?oo(e,p):null,g=p&&!w?.deferred?Ei(e,p):null,j=!w||w.deviceCount===0,v=!!w?.deferred,u=!!g,b=!!w?.readyForFormalFreeze&&!u;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(p)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${b?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${qn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(Wa(t,p,!0))}</strong></div>
            ${v?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(h?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:j?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:u&&g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${g.status==="delivered"?`当前基线已完成签收交付（${o(g.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(g.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${g.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:b?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(h?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${w.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(w.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${j||v||u?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(b?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${u&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(g.batch.id)}">${g.status==="delivered"?"查看交付":sn(e,g.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!j&&!v&&!b&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(p)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${b?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!b?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:c,error:p}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(c.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${qe("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(p||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${p?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:c,meta:p}=e.snapshotDetailModal,h=sn(e,c,p),w=p.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(c.versionTag)}</span>
              <span class="pacom-badge ${h.badgeCls}">${h.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
            <p class="pacom-row-sub">${o(h.actionLabel)} · ${o(h.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(p.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(p.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${p.planVersion>0?`v${p.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${p.edgeSyncVersion?`v${p.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${c.verifiedCount} / ${c.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(c.frozenBy)} ｜ 时间：${o(c.frozenAt.replace("T"," ").slice(0,19))}${p.fttPassedAt?` ｜ 自检凭证：${o(p.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${w?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${p.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':p.devices.map(g=>{const j=xa(g.connectivity,g.bound),v=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(g.name)}</strong>
                                          <div class="pacom-row-sub">${o(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${v}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${g.bound?`${o((g.protocol??"").toUpperCase())} ${o(g.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o(g.gatewayName??"—")}${g.portOrChannel?` ｜ ${o(g.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o(g.paramsSummary??"未记录参数")}</span><div>${g.diagnostic?`${g.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o(g.diagnostic.recordedAt)} · ${o(g.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${g.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${g.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${j.cls}" style="margin-left:4px;">${j.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${c.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${o(p.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${p.signedOffAt?`签收时间：${o(p.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${o(p.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:h.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:h.missingEvidence?w?`<div class="pacom-row-sub">当前记录核验进度 ${c.verifiedCount}/${c.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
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
                               <span class="pacom-banner-title">已退回整改${p.rejectedBy?`（退回人：${o(p.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${p.rejectedAt?`时间：${o(p.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(p.rejectReason??c.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${c.status==="frozen"?o(h.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(c.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const c=t.floors.find(j=>j.id===e.planSwapReviewFloorId),p=e.planChangeAlerts[e.planSwapReviewFloorId],w=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(j=>!!j.planPoint),g=e.lightMarkers.filter(j=>j.floorId===e.planSwapReviewFloorId);if(c&&p){const j=An(c),v=a&&e.session.scope.allowedFloorIds.includes(c.id)&&!e.session.scope.allowedZoneIds?.length,u=j?"先回到该层配置，复核管理边界后再确认点位。":v?"":"确认全层点位需要该楼层的完整部署权限。",b=[...w.map($=>({name:$.name,point:$.planPoint})),...g.map($=>({name:$.label,point:$}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(c.name)} ｜ v${p.previousVersion} → v${p.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${w.length} 台 ｜ 关联回路灯点 ${g.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${b.length?b.map(({name:$,point:M})=>`<div class="dep-check-item">
                  <span>${o($)}</span>
                  <span class="pacom-row-sub">${Math.round(M.x*100)}%, ${Math.round(M.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${u?`<p class="pacom-row-sub">${o(u)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(c.id)}" ${u?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const c=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${o(c.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${o(c.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${qe("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${qe("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${o(e.lightboxPlan.imageUrl)}" alt="${o(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const yl={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},$l=4*1024*1024;function jr(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(yl,a)?yl[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function Er(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil($l/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=jr(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>$l)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,d=>d.charCodeAt(0))],{type:l})}}function Lr(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function ds(e,t,a,n,s,l){return!n||!a.canEditDeployment||!en(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":Ol(s)}function wl(e,t,a,n,s,l,i){const d=a.buildings.filter(u=>e==="project"?u.projectId===t:u.id===t),f=new Set(d.map(u=>u.id)),S=e==="project"?t:d[0]?.projectId,c=a.floors.filter(u=>f.has(u.buildingId)),p=s&&n.canEditDeployment&&S!==void 0&&a.projects.some(u=>u.id===S)&&n.allowedProjectIds.includes(S)&&d.every(u=>n.allowedBuildingIds.includes(u.id))&&c.every(u=>n.allowedFloorIds.includes(u.id))&&!n.allowedZoneIds?.length,h=new Map;for(const u of c){const b=l.get(u.id);p&&b&&i[u.id]?.state==="loaded"&&b.every($=>$.floorId===u.id)&&h.set(u.id,b)}const w=new Map;let g=!1;function j(){if(!p)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!g&&w.size)return{state:"retry",reason:[...w.values()].some($=>$==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(h.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const u=Ol([...h.values()].flat());return{state:u?"blocked":"ready",reason:u}}async function v(u,b){if(g||!p)return;const $=c.filter(M=>!h.has(M.id));g=!0;try{for(let M=0;M<$.length&&b();M+=4)await Promise.all($.slice(M,M+4).map(async Q=>{try{const N=await u(Q.id);if(N.some(ce=>ce.floorId!==Q.id))throw new Error("设备清单与楼层不符");h.set(Q.id,N),w.delete(Q.id)}catch(N){w.set(Q.id,Sa(N).status)}}))}finally{g=!1}}return{kind:e,id:t,status:j,readMissing:v}}const Fd="button[data-info-trigger],button[data-info-note],button[data-info-hint]",_d=600,Dd=300,Td=200;let Pd=0;function Li(e){const t=new AbortController;let a,n,s,l,i;function d(){clearTimeout(s),n=void 0}function f(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function S(){if(f(),!a)return;const{trigger:M,panel:Q,placeholder:N}=a;a=void 0,M.hasAttribute("data-info-hint")||M.setAttribute("aria-expanded","false");const ce=(M.getAttribute("aria-describedby")??"").split(/\s+/).filter(ue=>ue&&ue!==Q.id);ce.length?M.setAttribute("aria-describedby",ce.join(" ")):M.removeAttribute("aria-describedby"),N||M.removeAttribute("aria-controls"),Q.popover==="manual"&&(Q.hidePopover(),Q.removeAttribute("popover")),Q.hidden=!0,N?.isConnected?N.replaceWith(Q):Q.remove()}function c(){d(),S()}function p(){if(!a)return;const{trigger:M,panel:Q}=a;if(!M.isConnected||!M.getClientRects().length)return c();const N=M.getBoundingClientRect(),ce=12,ue=Q.offsetWidth,W=Q.offsetHeight,oe=(xe,_e)=>Math.max(ce,Math.min(xe,_e-ce));let fe=oe(N.left+(N.width-ue)/2,window.innerWidth-ue),Ue=N.top-W-4,ye="top";Ue<ce&&(ye="bottom",Ue=N.bottom+4),M.hasAttribute("data-info-hint")&&window.innerWidth>=961&&N.right+8+ue<=window.innerWidth-ce&&(ye="right",fe=N.right+8,Ue=N.top+(N.height-W)/2),Q.dataset.side=ye,Q.style.left=Math.round(fe)+"px",Q.style.top=Math.round(oe(Ue,window.innerHeight-W))+"px"}function h(M,Q){if(!M.isConnected||!M.getClientRects().length)return;if(a?.trigger!==M){c();const ce=M.dataset.infoTrigger?document.getElementById(M.dataset.infoTrigger):null;if(M.dataset.infoTrigger&&!ce)return;const ue=ce??document.createElement("div"),W=ce?document.createComment("info"):void 0;if(W&&ue.replaceWith(W),!ce)if(ue.id="pacom-info-"+ ++Pd,ue.className="pacom-info-popover",ue.textContent=M.dataset.infoHint??M.dataset.infoNote??"",M.hasAttribute("data-info-hint"))ue.dataset.menuHint="";else{const Ue=document.createElement("span");Ue.className="pacom-info-title",Ue.textContent=M.getAttribute("aria-label"),ue.prepend(Ue),M.setAttribute("aria-controls",ue.id)}const oe=M.closest('dialog:modal,[aria-modal="true"]');(oe??document.body).appendChild(ue),ue.tabIndex=-1,ue.hidden=!1,oe&&typeof ue.showPopover=="function"&&(ue.popover="manual",ue.showPopover());const fe=[M.getAttribute("aria-describedby"),ue.id].filter(Boolean).join(" ");M.setAttribute("aria-describedby",fe),a={trigger:M,panel:ue,placeholder:W,display:Q}}const{panel:N}=a;f(),a.display=Q,N.dataset.display=Q,N.setAttribute("role",Q==="pinned"?"dialog":"tooltip"),Q==="pinned"?(N.setAttribute("aria-modal","false"),N.setAttribute("aria-label",M.getAttribute("aria-label")??M.textContent?.trim()??"")):(N.removeAttribute("aria-modal"),N.removeAttribute("aria-label")),M.hasAttribute("data-info-hint")||M.setAttribute("aria-expanded",String(Q==="pinned")),p()}function w(M){const Q=M instanceof Element?M.closest(Fd):null;return Q&&e.contains(Q)&&!Q.matches(":disabled")?Q:null}function g(M){return M instanceof Node&&a&&(a.trigger.contains(M)||a.panel.contains(M))}function j(M){return M.hasAttribute("data-info-preview")||M.hasAttribute("data-info-note")||M.hasAttribute("data-info-hint")}function v(){f(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return S();a.panel.dataset.exiting="",l=window.setTimeout(S,Td)}},Dd)}function u(M){if(M.pointerType!=="mouse")return;const Q=i;if(Q&&(M.clientX<Q.left||M.clientX>=Q.right||M.clientY<Q.top||M.clientY>=Q.bottom)&&(i=void 0),g(M.target))return f();const N=w(M.target);N?.hasAttribute("data-info-hint")&&i||!N||M.relatedTarget instanceof Node&&N.contains(M.relatedTarget)||!j(N)||a?.display==="pinned"||(d(),n=N,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&h(N,"preview")},N.hasAttribute("data-info-hint")?0:_d))}function b(M){if(M.pointerType!=="mouse")return;const Q=M.relatedTarget instanceof Node?M.relatedTarget:null;n&&!n.contains(Q)&&d(),a?.display==="preview"&&g(M.target)&&!g(Q)&&!a.trigger.matches(":focus-visible")&&v()}const $={signal:t.signal};return document.addEventListener("pointerover",u,$),document.addEventListener("pointerout",b,$),document.addEventListener("click",M=>{const Q=w(M.target);Q?.hasAttribute("data-info-hint")&&(i=Q.matches(":hover")?Q.getBoundingClientRect():void 0,c())},{...$,capture:!0}),document.addEventListener("focusin",M=>{const Q=w(M.target);Q&&j(Q)&&Q.matches(":focus-visible")&&a?.display!=="pinned"&&(d(),h(Q,"preview"))},$),document.addEventListener("focusout",M=>{g(M.target)&&!g(M.relatedTarget)&&c()},$),document.addEventListener("pointerdown",M=>{a&&!g(M.target)?c():d()},{...$,capture:!0}),document.addEventListener("click",M=>{const Q=w(M.target);!Q||Q.hasAttribute("data-info-hint")||(M.preventDefault(),a?.trigger===Q&&a.display==="pinned"?c():h(Q,"pinned"))},$),document.addEventListener("keydown",M=>{if(i=void 0,M.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),c();return}if(M.key!=="Escape"||(d(),!a))return;M.preventDefault(),M.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),c()},{...$,capture:!0}),window.addEventListener("resize",p,$),window.addEventListener("scroll",p,{...$,capture:!0}),{close:c,destroy(){t.abort(),c()}}}const Cr={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Rd=new Set(Object.values(Cr).flatMap(e=>e.fields.map(([t])=>t)));function zd(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>Rd.has(a)&&Number.isFinite(n))}function qr(e){return Cr[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Bd(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=qr(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([d,f,S,c,p],h)=>{const w=a.values?.[d];return`<label class="dep-field"${l.length===3&&h===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${f}</span>
        <input class="pacom-input" name="${d}" type="number" min="${S}" max="${c}" step="${p??1}" value="${Number.isFinite(w)?w:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function Sl(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of qr(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function $i(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Ci(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${An(e)?" needs-review":""}" points="${$i(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const d=a.selectedId===i.id,f=so(i,e),S=a.action==="filter-zone"&&d?"all":i.id,c=a.action?` data-${a.action}="${o(S)}"`:"",p=a.detail?.(i),h=o(i.name+(f?" · 待复核":"")+(p?` · ${p}`:""));if(s.push(`<polygon class="plan-zone-shape${d?" is-selected":""}${f?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${$i(i.outline.vertices)}"${c}><title>${h}</title></polygon>`),a.labels===!1)continue;const w=Kr(i.outline.vertices);if(!w)continue;const g=`left:${w.x*100}%;top:${w.y*100}%`;l.push(c?`<button type="button" class="plan-zone-label" style="${g}"${c} aria-pressed="${d}">${h}</button>`:`<span class="plan-zone-label" style="${g}">${h}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Lo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Ar(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${qe("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function Mr(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(g=>g.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:vr(e.activeFloorId)},i=e.lightMarkers.filter(g=>g.deviceId===a.id),d=xa(a.connectivity,!!a.hardwareBinding),f=Lo(n,s.lightMarkers,"待后端回路灯点接口对接"),S=Lo(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),c=Lo(n,s.manageDevice,"待后端设备管理接口对接"),p=e.tree.zones.filter(g=>g.floorId===e.activeFloorId),h=e.floorDevices.filter(g=>g.category==="gateway"),w=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:h[0]?.id??""),protocol:a.hardwareBinding?.protocol??hi[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${d.cls}">${d.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(e.getZoneLabel(a.logicalZoneId))} ｜ ${o(Eo[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${c}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${qe("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${o(a.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${o(a.name)}" required ${c} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${c}>
                <option value="">暂不分配</option>
                ${p.map(g=>`<option value="${o(g.id)}" ${a.logicalZoneId===g.id?"selected":""}>${o(g.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${o(a.id)}" ${c}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${c}>保存</button>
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${o(a.id)}" ${f}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(g=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(g.channel)}</strong> ｜ ${o(g.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(g.id)}" ${f}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${rn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${qn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${o(l.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${o(a.id)}" ${S}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${o(a.id)}" ${S}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${n?"":"disabled"}>
                    ${h.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${h.map(g=>`<option value="${o(g.id)}" ${w.gatewayId===g.id?"selected":""}>${o(g.name)}${g.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${hi.map(g=>`<option value="${g}" ${w.protocol===g?"selected":""}>${g.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(w.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(w.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${w.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${o(w.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${w.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:Bd(e,a)}
      </div>
    </aside>
  `}function Od(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${dn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(u=>u.id===e.activeFloorId)??s[0],i=e.floorDevices,d=t.zones.filter(u=>u.floorId===e.activeFloorId),f=e.drawerOpen?i.find(u=>u.id===e.selectedId)??null:null,S=e.canvasSearch.trim().toLowerCase(),c=i.filter(u=>!(e.deviceFilter==="unverified"&&u.physicalInstalled||e.deviceFilter==="unplaced"&&u.planPoint||S&&!`${u.name} ${e.getZoneLabel(u.logicalZoneId)}`.toLowerCase().includes(S))),p=i.filter(u=>!u.planPoint).length,h=e.planChangeAlerts[e.activeFloorId]??null,w=i.find(u=>u.category==="lighting")??null,g=e.canvasBrush==="light_marker"&&f?.category==="lighting"&&a&&n.lightMarkers,j=!!l?.plan,v=Lo(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${j?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${qe("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${qe("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${p>0?` ｜ 未标记 ${p}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${o(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${c.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${qe("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(u=>!u.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(u=>!u.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${c.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':c.map(u=>`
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${qe("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&f?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(f.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:g?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(f.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${w?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(w.id)}">选中 ${o(rl(w))}</button>`:""}
                   </div>`:h?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${h.currentVersion}，请核对本层 ${i.filter(u=>u.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!d.some(u=>u.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||g?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${Ci(l,d,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(u=>u.planPoint).map(u=>{const b=a&&e.canvasBrush==="device"&&!e.placingMode,$=u.connectivity==="online"&&!u.physicalInstalled?"pacom-dot--warning":xa(u.connectivity,!!u.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${u.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${u.connectivity==="offline"?"pacom-pin--offline":""} ${b?"is-draggable":""}"
                          style="left:${(u.planPoint.x*100).toFixed(2)}%; top:${(u.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(u.id)}" ${b?`data-drag-pin="${o(u.id)}"`:""}
                          title="${o(u.name)}${u.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${b?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${$}"></span>
                          <span>${o(rl(u))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(u=>i.some(b=>b.id===u.deviceId)).map(u=>`
                            <span class="dep-light-dot" style="left:${(u.x*100).toFixed(1)}%; top:${(u.y*100).toFixed(1)}%;" title="${o(u.label)}（${o(u.channel)}）">
                              ${qe("sparkles",12)}<span>${o(u.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${o(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${qe("upload",20)}</div>
                    <strong class="dep-empty-title">${o(l?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&n.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&n.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${o(l?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${o(e.activeFloorId)}" accept="image/*" data-upload-floor="${o(e.activeFloorId)}" style="display:none;" ${v} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${xr(s,e.activeFloorId,"scrubber-floor")}

        ${j?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${qe("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${qe("plus",16)}</button>
            </div>`:""}
      </main>
      ${Mr(e,!1)}
    </div>
  `}function Nd(e){if(e.tree.projects.length===0)return dn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=Zl(e),s=a.filter(j=>j.connectivity==="online").length,l=a.filter(j=>j.connectivity==="offline").length,i=a.filter(ki).length,d=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),f=e.floorDeviceLoadState??{},S=t?Object.entries(f).filter(([,j])=>j.state!=="loaded"):e.activeFloorId&&f[e.activeFloorId]&&f[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,f[e.activeFloorId]]]:[],c=S.length>0,p=j=>c?"":`（${j}）`,h=t?Object.values(f).filter(j=>j.state==="loaded").length:c?0:1,w=c&&S.every(([,j])=>j.state==="forbidden"),g=c?h===0?w?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${h} 层，另有 ${S.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Is("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${o(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${p(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${p(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${p(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${p(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${p(a.filter(j=>!j.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(Eo).map(j=>`<option value="${j}" ${e.listCategoryFilter===j?"selected":""}>${Eo[j]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${qe("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(g)}</span>
        </div>

        ${e.inventoryView==="topology"?kr(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?c?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${w?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(S.map(([,j])=>j.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${d?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(j=>`
                          <tr style="${t?"":"cursor:pointer;"} ${j.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(j.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(j.name)}</div>
                              <div class="pacom-row-sub">${t?o(Wa(e.tree,j.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(j.logicalZoneId))} ｜ ${o(Eo[j.category])} ｜ v${j.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${j.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${j.hardwareBinding?j.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${j.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${j.physicalInstalled?"已复核":"待复核"}</span>
                                ${j.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${j.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${j.planPoint?`${Math.round(j.planPoint.x*100)}%, ${Math.round(j.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${j.hardwareBinding?`<strong>${o(j.hardwareBinding.protocol.toUpperCase())} · ${o(j.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(j.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${j.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${j.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const v=xa(j.connectivity,!!j.hardwareBinding);return`<span class="pacom-badge ${v.cls}">${v.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(j.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(j.id)}">查看绑定</button>
                                ${Ar("dep-device-"+j.id,j.name,`
                                ${j.hardwareBinding&&!j.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${o(j.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o(j.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${o(j.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${o(j.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${Mr(e,!0)}
    </div>
  `}function Ud(e){if(e.tree.projects.length===0)return dn(e.canEdit,e.caps.spatial,"folder-kanban");const t=Lo(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(c=>[c.id,c])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(c=>[c.name,...c.deviceIds.map(p=>a.get(p)?.name??"")].some(p=>p.toLowerCase().includes(n))),l=s.filter(c=>c.track==="mesh_auto"),i=s.filter(c=>c.track==="cloud_biz"),d=s.find(c=>c.id===e.selectedGroupId)??s[0],f=c=>{const p=c.map(h=>a.get(h)?.name??h).slice(0,3);return p.length===0?"暂未编排成员设备":`${p.join("、")}${c.length>3?` 等 ${c.length} 台`:""}`},S=c=>{const p=c.deviceIds.map(w=>a.get(w)),h=c.track==="mesh_auto"&&c.groupType.includes("灯")&&!p.some(w=>w?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${c.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(c.id)}" aria-expanded="${c.id===d?.id}">${o(c.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(c.groupType)}</span>
          ${h?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${c.deviceIds.length} 台成员 · ${p.filter(w=>!w||w.connectivity!=="online").length} 台待检查 ｜ ${o(f(c.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(c.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Ar("dep-group-"+c.id,c.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(c.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(c.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${o(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${qn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:l.map(S).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${i.length}）</span>
            ${qn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(S).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${o(d.name)} · 成员</h3>${d.deviceIds.map(c=>{const p=a.get(c);return p?`<div class="pacom-setting-row"><span>${o(p.name)} <small>${o(xa(p.connectivity,!!p.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(c)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Hd(e){if(e.tree.projects.length===0)return dn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&rn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!rn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Is("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?kr(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(d=>d.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function ln(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Vd(e,t,a){const n=[e.projectType?.trim(),Ao(e)].filter(Boolean).join("　");return`<span class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${o(e.imageUrl)}" alt="">`:qe("building-2",20)}</span>
    <span class="dep-project-root-copy"><strong class="dep-project-root-name">${o(e.name)}</strong>
      ${n?`<span class="pacom-row-sub dep-project-address">${o(n)}</span>`:""}
      <span class="pacom-row-sub dep-project-count">${a?"楼宇数量":"可见楼宇数量"} ${t}</span></span>`}function Wd(e,t,a,n="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return dn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const d=s.projects.find(S=>S.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!d)return Nc(n);const f=s.buildings.filter(S=>S.projectId===d.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const S=f.find(c=>c.id===e.activeBuildingId)??f[0]??null;if(!S)return xl(e,d,f,n);if(e.session.scope.deploymentAccess==="project-directory"){const c=e.sortedBuildingFloors(S.id),p=e.projectDrill==="floor"&&c.find(w=>w.id===e.activeFloorId),h=qi(d.name,S.name,p?p.name:void 0);if(p){const w=s.zones.filter(g=>g.floorId===p.id);return h+'<h3 class="dep-project-root-name">功能区</h3>'+(w.length?'<ul class="pacom-list">'+w.map(g=>"<li>"+o(g.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return h+'<h3 class="dep-project-root-name">楼层</h3>'+(c.length?c.map(w=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+o(w.id)+'">'+o(w.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const c=e.sortedBuildingFloors(S.id),p=c.find(h=>h.id===e.activeFloorId)??c[0]??null;if(p)return Gd(e,d,S,c,p,t,a)}return Zd(e,d,S)}return xl(e,d,f,n)}function Fr(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""}`}function qi(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function xl(e,t,a,n){const{canEdit:s,caps:l}=e,i=s||!!e.session.scope.projectProfileWriteIds?.includes(t.id),d=ln(i,l.updateProject,"待项目编辑接口对接"),f=ln(s,l.spatial,"待后端空间建档接口对接"),S=ln(s,l.createBuilding,"暂不支持创建楼宇与楼层"),c=kd(t),p=e.hasProjectMap&&t.location?.confirmed&&lo(t.location)&&cn(t.location.crs),h=Ao(t),w=e.hasFullSpatialInventory,g=!s||!l.createBuilding,j=t.description?.trim(),v=c?`<a href="${o(c)}" target="_blank" rel="noopener noreferrer">查看地图</a>`:p?`<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden>
        <img alt="${o(t.name)}项目位置"><span aria-hidden="true" class="reg-map-pin">${qe("map-pin",20)}</span>
        <figcaption class="reg-map-attribution"></figcaption></figure></details>`:"";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目资料与楼宇">

      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          ${Vd(t,a.length,w)}
        </div>
        <button type="button" class="dep-project-location-link dep-directory-back" data-global-space-pick="all">${qe("chevron-left",14)} 全部项目</button>
        ${i?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${d}>${qe("pencil-line",16)} 编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${qe("chevron-down",16)}</summary>
          <dl>${h||v||t.location?`<dt>项目地址</dt><dd>${o(h)}${v}${t.location&&!t.location.confirmed?'<span class="pacom-row-sub">项目位置待核对</span>':""}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?o(fr(t.timezone)):"尚未设置"}</dd>
            ${j?`<dt>项目说明</dt><dd class="dep-project-description">${o(j)}</dd>`:""}
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${qe("building-2",20)}</span>
            <h3>${w?"尚无楼宇":"暂无可访问的楼宇"}</h3>
            <p>${g?"请联系机构管理员核对楼宇访问范围。":w?"创建项目中的第一栋楼宇。":"可创建楼宇，或联系机构管理员核对现有楼宇的访问范围。"}</p>
            ${g?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${qe("plus",16)} 创建楼宇</button>`}
          </section>`:td("楼宇",a.map(u=>{const b=e.sortedBuildingFloors(u.id),$=u.managedFloorMode==="whole"&&w?ks(u,b):[],M=Fr(u,b,w);return{id:u.id,name:u.name,search:[u.name,M].join(" "),html:`<button type="button" class="dep-project-card" data-drill-building="${o(u.id)}" aria-label="进入 ${o(u.name)} 楼层配置">
                <span class="dep-project-cover" aria-hidden="true">${u.imageUrl?`<img src="${o(u.imageUrl)}" alt="">`:qe("building-2",20)}</span>
                <span class="dep-project-root-copy"><strong class="dep-project-root-name">${o(u.name)}</strong>
                <span class="pacom-row-sub dep-project-address">${o(M)}</span></span></button>
                ${s?`<div class="dep-directory-actions">${$.length?`<button type="button" class="pacom-btn pacom-btn--ghost" data-fill-missing-floors="${o(u.id)}" ${f}>补齐 ${$.length} 个规划楼层</button>`:""}
                <button type="button" class="pacom-btn pacom-btn--ghost" data-edit-building="${o(u.id)}" ${f}>编辑</button></div>`:""}`}}),n,s?`<button type="button" class="pacom-btn" data-open-new-bld ${S}>${qe("plus",16)} 创建楼宇</button>`:"")}
    </section>
  `}function Zd(e,t,a){const{canEdit:n,caps:s}=e,l=ln(n,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),d=i.filter(v=>!v.plan),f=d.length,S=f===1?d[0]:null,c=i.filter(v=>e.tree.zones.filter(u=>u.floorId===v.id).length===0).length,p=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?ks(a,i):[],h=i.filter(v=>!v.areaSqm),w=h.filter(v=>v.kind==="above"?!0:v.kind==="below"?e.batchAreaIncludeBelow:v.kind==="roof"?e.batchAreaIncludeRoof:!1),g=e.floorListSearch.trim().toLowerCase(),j=i.filter(v=>{if(e.floorListFilter==="missing_plan"&&v.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(u=>u.floorId===v.id).length>0)return!1;if(g){const u=e.tree.zones.filter(b=>b.floorId===v.id).map(b=>b.name).join(" ");if(!`${v.name} ${u}`.toLowerCase().includes(g))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${qi(t.name,a.name)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${o(a.imageUrl)}" alt="${o(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${n&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${o(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${o(Fr(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${qe("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${o(a.id)}" ${l}>楼宇参数</button>
                   ${h.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${o(a.id)}" ${l}>批量填面积</button>`:""}
                   ${i.length>0&&p.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${o(a.id)}" ${l}>补齐缺失 ${p.length} 层</button>`:""}
                   ${i.length>0&&f===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${S?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${o(S.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o(S.id)}" accept="image/*" data-upload-floor="${o(S.id)}" ${l} />
               </label>`:f>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${qe("layers",20)}</div>
          <strong class="dep-empty-title">${o(a.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${i.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${f}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${c}</button>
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${w.length===0||!n||!s.spatial?"disabled":""}>应用至 ${w.length} 个空缺层</button>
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
                ${j.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':j.map(v=>{const u=e.tree.zones.filter(b=>b.floorId===v.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(v.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${v.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(v.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${v.areaSqm?`${v.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${v.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${o(v.managementBoundary.areaName)}</span>${An(v)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${v.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(v.name)} 平面底图" data-lb-src="${o(v.plan.imageUrl)}" title="查看大图"><img src="${o(v.plan.imageUrl)}" alt="${o(v.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[v.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[v.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                                    <span>${v.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${o(v.id)}" accept="image/*" data-upload-floor="${o(v.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${u.length>0?`<span>${u.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(u.slice(0,2).map(b=>b.name.replace(new RegExp(`^${v.name}\\s*`,"i"),"")).join("、"))}${u.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${j.length} / ${i.length} 层 ｜ 已传底图 ${i.length-f} 层</span>
          </div>
        </div>`}
    </div>
  `}function Gd(e,t,a,n,s,l,i){const{canEdit:d,caps:f}=e,S=ln(d,f.spatial,"待后端空间建档接口对接"),c=ln(d,f.floorDocs,"待后端工程资料接口对接"),p=e.tree.zones.filter(b=>b.floorId===s.id),h=e.floorDocs.filter(b=>b.floorId===s.id),w=e.floorDevices.filter(b=>b.floorId===s.id),g=e.floorDeviceLoadState?.[s.id],j=ds(s.id,e.tree,e.session.scope,f.spatial,e.buildingDevicesByFloor.get(s.id),g),v=n.filter(b=>b.id!==s.id),u=d&&f.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${qi(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${p.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${qe("building-2",16)}</button>${xr(n,s.id,"drill-floor-btn")}${s.plan?jd():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${u?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${u?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${S} />
        </label>
        ${s.managementBoundary?.mode==="partial"||p.some(b=>b.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${S}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${qe("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${u?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${u?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${S} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":l(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${g?.state==="loaded"?`已关联 ${w.length} 台设备`:"设备清单待核实"} ｜ ${p.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${o(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${o(s.name)}" required ${S} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${o(s.areaSqm??"")}" placeholder="选填" ${S} />
            </label>
            <button type="submit" class="pacom-btn" ${S}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${j?`disabled title="${o(j)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${p.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${h.length}）</button>
            </div>
            ${qn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?p.length>0&&v.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${S}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!f.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!f.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${c} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${p.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${gr.map(b=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(b.key)}" data-tpl-floor="${o(s.id)}" ${S}>+ ${o(b.label)}</button>`).join("")}
                    </div>
                  </div>`:p.map(b=>e.editingZoneId===b.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(b.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(b.name)}" required ${S} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${S}>
                                  ${Object.keys(Jn).map($=>`<option value="${$}" ${b.category===$?"selected":""}>${Jn[$]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${S}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(b.name)} <span class="pacom-badge pacom-badge--neutral">${o(Jn[b.category]??b.category)}</span></span><span class="pacom-row-sub">${b.outline?so(b,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(b.id)}" ${An(s)?'disabled title="请先复核管理边界"':S}>${b.outline?so(b,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(b.id)}" ${S}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(b.id)}" ${S}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(s.name)} 东侧实验区" required ${S} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${S}>
                    ${Object.keys(Jn).map(b=>`<option value="${b}">${Jn[b]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${S}>+ 添加功能区</button>
              </form>`:h.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':h.map(b=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(b.name)}</span>
                        <span class="pacom-row-sub">${o(b.boundScope)} · ${b.planVersion?`关联底图 v${b.planVersion}`:"未记录底图版本"} ｜ ${o(b.size)} ｜ ${o(b.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(b.id)}" data-doc-category="${o(b.id)}" aria-label="资料分类" style="width:108px;" ${ln(d,f.manageDocs,"待后端资料分类接口对接")}>
                          ${fd.map($=>`<option value="${$}" ${b.category===$?"selected":""}>${$}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(b.id)}">${b.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(b.id)}" ${ln(d,f.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function es(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(d=>d.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function Vn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function Kd(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Vn(e,"bName"),area:Vn(e,"bArea"),stdFloorArea:Vn(e,"bStdFloorArea"),above:Vn(e,"bAbove"),below:Vn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Vn(e,"bSelectedFloors"),imageUrl:t}}function kl(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const l=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(l)||l<0||l>ta.above||!Number.isInteger(i)||i<0||i>ta.below||!(l||i||e.hasRoof))return null;l!==t.aboveFloors&&(s.aboveFloors=l),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function bo(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function Yd(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Wn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Xd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},ts=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Jd(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const d=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:d,devices:f,canWrite:S}=l;if(!i.plan)return"";const c=e.get(i.id),p=c&&S(c.id)?c:void 0,h=d.find(b=>b.id===t.get(i.id)),w=An(i),g=!!(p&&(p.conflict||!Yd(p,l))),j=!!p&&!g,v=d.filter(b=>b.outline).length,u=p?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${p?`<strong role="heading" aria-level="3">${p.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(b=>`<option value="${o(b.id)}"${b.id===h?.id?" selected":""}>${o(b.name)}${b.outline?so(b,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${h&&S(h.id)?`<button type="button" class="pacom-btn" data-zone-edit${w?" disabled":""}>${h.outline?so(h,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${S()?`<button type="button" class="pacom-btn" data-zone-new${w?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${j?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(p.name)}"${u}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${u}>${Object.entries(Jn).map(([b,$])=>`<option value="${b}"${p.category===b?" selected":""}>${$}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${Ci(i,d,{selectedId:h?.id,omitId:j?p.id:void 0,action:p?void 0:"pick-zone",labels:!p})}
        ${f.filter(b=>b.floorId===i.id&&b.planPoint).map(b=>`<span class="dep-zone-device" data-zone-device="${o(b.id)}" style="${ts(b.planPoint)}" title="${o(b.name)}"></span>`).join("")}
        ${j?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${g?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${j?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${u}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${u}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${u}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${u}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${u}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${p.saving?"保存中…":"保存功能区"}</button></div>`:!g&&(w||v<d.length)?`<p class="pacom-row-sub">${w?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-v} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,d){const{floor:f,zones:S}=i,c=l.querySelector("[data-zone-workspace]");if(!c||c.dataset.zoneWorkspace!==f.id)return;const p=z=>c.querySelector(z),h=z=>{c.isConnected&&(c.outerHTML=n(i),s(l,i,d),l.querySelector(z)?.focus())},w=z=>{t.set(f.id,z),h("[data-zone-choice]")};p("[data-zone-search]")?.addEventListener("input",z=>{const P=z.currentTarget.value.trim().toLowerCase();c.querySelectorAll("[data-zone-choice] option").forEach(K=>{K.hidden=!!K.value&&!K.text.toLowerCase().includes(P)})}),p("[data-zone-choice]")?.addEventListener("change",z=>w(z.currentTarget.value)),c.querySelectorAll("[data-pick-zone]").forEach(z=>z.addEventListener("click",()=>w(z.dataset.pickZone)));const g=S.find(z=>z.id===t.get(f.id));p("[data-zone-new]")?.addEventListener("click",()=>{a(f),h("[data-zone-name]")}),p("[data-zone-edit]")?.addEventListener("click",()=>{a(f,g),h("[data-zone-name]")}),p("[data-zone-remove]")?.addEventListener("click",()=>{g&&d.remove(g)}),p("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(f.id),h("[data-zone-choice]")}),p("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(f.id),await d.reload()});const j=e.get(f.id),v=p("[data-zone-canvas]");if(!j||!v)return;const u=j,b=p("[data-zone-vertex]"),$=p("[data-zone-save]"),M=p("[data-zone-name]"),Q=p("[data-zone-type]"),N=p("[data-zone-drop-vertex]"),ce=p("[data-zone-insert]"),ue=p("[data-zone-undo]"),W=p("[data-zone-handles]"),oe=p("[data-zone-line]"),fe=p("[data-zone-cursor]"),Ue=p("[data-zone-error]"),ye=p("[data-zone-count]");function xe(z){oe.setAttribute("points",$i(z)),W.innerHTML=z.map((P,K)=>`<i class="dep-zone-handle${K===u.selected?" is-selected":""}" style="${ts(P)}"></i>`).join(""),fe.style.cssText=ts(u.cursor)}function _e(){xe(u.vertices);const z=u.insertAfter===void 0?"新增顶点":`在顶点 ${u.insertAfter+1} 后新增`;b.innerHTML=`<option value="-1">${z}</option>`+u.vertices.map((K,ke)=>`<option value="${ke}">顶点 ${ke+1}</option>`).join(""),b.value=String(u.selected),N.disabled=u.saving||u.selected<0,ce.disabled=N.disabled||u.vertices.length>=ko,ue.disabled=u.saving||!u.history.length,ye.textContent=`${u.vertices.length} 个顶点`;const P=Yr(f,S,u.vertices,u.id);Ue.textContent=u.error||(u.vertices.length>=3?P:""),Ue.hidden=!Ue.textContent,$.disabled=u.saving||!u.name.trim()||!!P}function We(z,P){u.history.push(u.vertices),u.vertices=z,bo(u,P),u.error="",_e()}function Te(z){if(!u.saving)if(u.cursor=z,u.selected>=0){const P=u.vertices[u.selected];(P.x!==z.x||P.y!==z.y)&&We(u.vertices.map((K,ke)=>ke===u.selected?z:K),u.selected)}else if(u.vertices.length<ko){const P=[...u.vertices];P.splice(u.insertAfter===void 0?P.length:u.insertAfter+1,0,z),We(P,-1)}else u.error=`最多可绘制 ${ko} 个顶点。`,_e()}const H=z=>{const P=v.getBoundingClientRect();return{x:Wn((z.clientX-P.left)/P.width),y:Wn((z.clientY-P.top)/P.height)}};let F;v.addEventListener("pointerdown",z=>{if(z.button!==0||u.saving||F)return;z.preventDefault(),v.focus({preventScroll:!0});const P=H(z),K=v.getBoundingClientRect();let ke=-1,Le=z.pointerType==="touch"?13:8;u.vertices.forEach((Je,ae)=>{const le=Math.hypot((P.x-Je.x)*K.width,(P.y-Je.y)*K.height);le<Le&&(ke=ae,Le=le)}),ke>=0&&bo(u,ke),F={id:z.pointerId,vertex:ke,x:z.clientX,y:z.clientY},v.setPointerCapture(z.pointerId),_e()}),v.addEventListener("pointermove",z=>{if(F?.id!==z.pointerId||F.vertex<0)return;const P=H(z);xe(u.vertices.map((K,ke)=>ke===F.vertex?P:K))}),v.addEventListener("pointerup",z=>{if(F?.id!==z.pointerId)return;const P=Math.hypot(z.clientX-F.x,z.clientY-F.y)>2;F.vertex<0||P?Te(H(z)):_e(),F=void 0}),v.addEventListener("pointercancel",()=>{F=void 0,_e()}),v.addEventListener("keydown",z=>{if(u.saving)return;const P=Xd[z.key];if(P){z.preventDefault();const K=z.shiftKey?.05:.01;u.cursor={x:Wn(u.cursor.x+P[0]*K),y:Wn(u.cursor.y+P[1]*K)},fe.style.cssText=ts(u.cursor)}else(z.key==="Enter"||z.key===" ")&&(z.preventDefault(),Te({...u.cursor}))}),b.addEventListener("change",()=>{bo(u,Number(b.value)),_e(),v.focus()}),M.addEventListener("input",()=>{u.name=M.value,_e()}),Q.addEventListener("change",()=>{u.category=Q.value}),ce.addEventListener("click",()=>{const z=u.selected,P=u.vertices[z],K=u.vertices[(z+1)%u.vertices.length];bo(u,-1),u.insertAfter=z,u.cursor={x:Wn((P.x+K.x)/2),y:Wn((P.y+K.y)/2)},_e(),v.focus()}),N.addEventListener("click",()=>{We(u.vertices.filter((z,P)=>P!==u.selected),-1),v.focus()}),ue.addEventListener("click",()=>{u.vertices=u.history.pop(),bo(u,-1),u.error="",_e(),v.focus()}),$.addEventListener("click",async()=>{if(!($.disabled||u.saving)){u.saving=!0;for(const z of c.querySelectorAll("input,select,button"))z.disabled=!0;$.textContent="保存中…";try{const z=await d.save({id:u.id,name:u.name.trim(),category:u.category,floorId:f.id,expectedRevision:u.revision,drawing:{vertices:structuredClone(u.vertices),expectedPlanVersion:u.planVersion,expectedBoundaryRevision:u.boundaryRevision}});e.get(f.id)===u&&e.delete(f.id),t.set(f.id,z.id),d.saved(z)}catch(z){u.saving=!1,u.conflict=[404,409,412].includes(Number(z?.status))||/^(404|409|412) /.test(String(z instanceof Error?z.message:z)),u.error=(z instanceof Error?z.message:String(z)).replace(/^\d{3} [A-Z_]+: /,""),c.isConnected?h(u.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===f.id&&await d.reload()}}}),_e()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const as=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function _r(e,t){const a=e.map(({x:i,y:d})=>`${i*1e3},${d*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:d})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${d*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function ps(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&ni(e.vertices))}function Il(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Dr(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Qd(e,t){if(!Dr(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${_r(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${ps(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function ep(){const e=new Map;function t(n,s){const l=n.managementBoundary,i=s?e.get(n.id):void 0,d=An(n),f=l?.mode==="partial"?`${l.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${o(f)}</p>
        </div>
        ${!i&&s&&n.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${n.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?Qd(n,i):""}
    </section>`}function a(n,s,l,i){const d=n.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==s.id||!l)return;function f(M){d?.isConnected&&(d.outerHTML=t(s,l),a(n,s,l,i),M&&n.querySelector(M)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,Il(s)),f("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,Il(s)),f("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),f("[data-boundary-open]")});const S=e.get(s.id);if(!S||!Dr(s,S))return;const c=S,p=d.querySelector("[data-boundary-canvas]"),h=d.querySelector("[data-boundary-save]"),w=d.querySelector("[data-boundary-undo]"),g=d.querySelector("[data-boundary-count]"),j=d.querySelector("[data-boundary-error]");let v=c.vertices.at(-1)??{x:.5,y:.5},u=!1;function b(){p&&(p.innerHTML=_r(c.vertices,u?v:void 0)),h&&(h.disabled=!ps(c)),w&&(w.disabled=!c.vertices.length||c.saving),g&&(g.textContent=`${c.vertices.length} 个顶点`),j&&(j.textContent=c.error,j.hidden=!c.error)}function $(M){c.saving||(c.vertices.length>=ko?c.error=`边界最多可添加 ${ko} 个顶点。`:(c.vertices.push(M),c.error=c.vertices.length>=3&&!ni(c.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),b())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",M=>{c.mode=M.currentTarget.value==="whole"?"whole":"partial",c.error="",f("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",M=>{c.areaName=M.currentTarget.value,h&&(h.disabled=!ps(c))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{c.vertices=[],c.error="",b(),p?.focus()}),w?.addEventListener("click",()=>{c.vertices.pop(),c.error=c.vertices.length>=3&&!ni(c.vertices)?"请继续调整边界顶点。":"",b(),w.disabled&&p?.focus()}),p?.addEventListener("click",M=>{const Q=p.getBoundingClientRect();!Q.width||!Q.height||(v={x:as((M.clientX-Q.left)/Q.width),y:as((M.clientY-Q.top)/Q.height)},$(v))}),p?.addEventListener("focus",()=>{u=!0,b()}),p?.addEventListener("blur",()=>{u=!1,b()}),p?.addEventListener("keydown",M=>{if(c.saving)return;if(M.key==="Enter"||M.key===" "){M.preventDefault(),$({...v});return}const N={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[M.key];if(!N)return;M.preventDefault();const ce=M.shiftKey?.05:.01;v={x:as(v.x+N[0]*ce),y:as(v.y+N[1]*ce)},b()}),h?.addEventListener("click",async()=>{if(!ps(c))return;c.saving=!0,f();let M;try{M=await i({floorId:s.id,expectedPlanVersion:c.expectedPlanVersion,expectedBoundaryRevision:c.expectedBoundaryRevision,boundary:c.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:c.areaName.trim(),vertices:structuredClone(c.vertices)}}),e.get(s.id)===c&&e.delete(s.id)}catch(W){c.error=(W instanceof Error?W.message:String(W)).replace(/^\d{3} [A-Z_]+: /,""),c.saving=!1}const Q=n.querySelector("[data-floor-management-boundary]");if(!Q||Q.dataset.floorManagementBoundary!==s.id)return;const N=Number(Q.dataset.boundaryPlanVersion),ce=Number(Q.dataset.boundaryRevision);if(N!==c.expectedPlanVersion||ce!==c.expectedBoundaryRevision&&ce!==M?.managementBoundary?.revision)return;const ue=M??s;Q.outerHTML=t(ue,l),a(n,ue,l,i),n.querySelector(M?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function jl(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=Sa(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Qa(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Xs(){return{imageSequence:0,readingImage:!1,saving:!1}}const tp="pacom.web.deployState.v2";function ap(e){try{if(ia.tab){const t=ia.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function np(e,t,a,n,s,l=new Map){let i=a;const d=ud(t),f=Li(e),S=ep(),c=Jd(),p=[tp,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),h=ap(p),w=new URLSearchParams(window.location.hash.split("?")[1]??""),g=w.get("sec"),j=w.get("floor");let v=g?g==="floorplan"||g==="devices"?"device_marking":g==="inventory"?"device_list":g==="groups"?"device_groups":g==="network"||g==="network_topo"?"device_network":g==="connections"?"connections":g==="overview"||g==="acceptance"?"acceptance":"project_config":h.activeNav??"project_config";const u=i.scope.deploymentAccess==="project-directory";u&&(v="project_config");let b=g==="floors"?"floor":g==="buildings"?"building":!g&&h.projectDrill?h.projectDrill:"overview",$=Ga();const M=io();let Q;const N=new Map;for(const[L,q]of Object.entries(h.directories??{})){if(!q||!["cards","list","map"].includes(q.mode))continue;const Me=L==="all",te=Me?["default","name-asc","name-desc","count-asc","count-desc"]:["default","name","reverse"],Ze=Me&&q.sort==="reverse"?"name-desc":q.sort;N.set(L,{mode:q.mode,query:!Me&&typeof q.query=="string"?q.query:"",sort:te.includes(Ze)?Ze:"default",layer:q.layer==="satellite"?"satellite":"street",view3d:q.view3d===!0,selectedId:typeof q.selectedId=="string"?q.selectedId:void 0,scrollTop:Number.isFinite(q.scrollTop)?q.scrollTop:0})}let ce=!0,ue,W,oe=!1,fe=!0,Ue=v;const ye=[p,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let xe,_e=!1,We="";try{const L=JSON.parse(ia.tab.getItem(ye)??"null");typeof L?.id=="string"&&typeof L.name=="string"&&(xe=L)}catch{}let Te=xe?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),H=Za(Te,i.scope);function F(L,q){const{scope:Me}=i;if(u||i.role!=="org_admin"||Me.allowedZoneIds?.length)return!1;const te=new Set(Me.allowedProjectIds),Ze=new Set(Me.allowedBuildingIds),ft=new Set(Me.allowedFloorIds);if(!L&&!q&&Te.projects.some(Ge=>!te.has(Ge.id)))return!1;const bt=Te.buildings.filter(Ge=>(!L||Ge.id===L)&&(!q||Ge.projectId===q));if(bt.some(Ge=>!te.has(Ge.projectId)||!Ze.has(Ge.id)))return!1;const Qe=new Set(bt.map(Ge=>Ge.id));return Te.floors.every(Ge=>!Qe.has(Ge.buildingId)||ft.has(Ge.id))}function z(){const L=new Set(H.floors.map(q=>q.id));for(const q of l.keys())(!i.scope.canEditDeployment||!L.has(q))&&l.delete(q)}z();let P=[];const K=new Map;let ke={},Le={};const Je=new Map;let ae=[],le={};const Ye=()=>({version:0,dirty:!0,lastSyncedAt:null});let J=Ye(),x={};const I=new Map,Z=new Set,ne=new Set,ve=new Set;let Pe=[],V=[],$e=[],me=new Set,Ie=[],ge={},Ee={},B={},A={},de=new Set;const D=new Map;let X=0,De=!1;const it=w.get("scope"),et=cc()?$.level==="all-projects"?$:{level:"project",projectId:$.projectId}:void 0,nt=it?Si(it):et??h.workScope,k=nt&&nt.level!=="all-projects"&&!H.projects.some(L=>L.id===nt.projectId)?{level:"all-projects"}:nt;$=Xa(H,k,h.activeProjectId);const _=h.reviewScope,R=$.level!=="all-projects"&&_&&_.level!=="all-projects"&&_.projectId===$.projectId;let O=!it&&R?Xa(H,_):$;(v==="connections"||v==="acceptance")&&($=O),!it&&!j&&v==="project_config"&&!g&&h.projectLocation?.projectId!==($.level==="all-projects"?"":$.projectId)&&(b="overview");const re=$.level!=="all-projects"?$.projectId:"",Ce=$.level==="building"||$.level==="floor"?$.buildingId:"",Be=$.level==="floor"?$.floorId:"",Ve=j?H.floors.find(L=>L.id===j):null,ct=Ve?H.buildings.find(L=>L.id===Ve.buildingId):null,ut=!!(j&&(!ct||!H.projects.some(L=>L.id===ct.projectId)));ut&&(v="project_config",b="overview");let Ae=ut?"":ct?.projectId??re,we=(ut?void 0:ct?.id)??(Ce&&H.buildings.some(L=>L.id===Ce&&L.projectId===Ae)?Ce:h.activeBuildingId&&H.buildings.some(L=>L.id===h.activeBuildingId&&L.projectId===Ae)?h.activeBuildingId:H.buildings.find(L=>L.projectId===Ae)?.id??""),Ne=(ut?void 0:Ve?.id)??(Be&&H.floors.some(L=>L.id===Be&&L.buildingId===we)?Be:h.activeFloorId&&H.floors.some(L=>L.id===h.activeFloorId&&L.buildingId===we)&&b==="floor"&&v==="project_config"?h.activeFloorId:"");Ve&&ct&&!ut&&($={level:"floor",projectId:ct.projectId,buildingId:ct.id,floorId:Ve.id},(v==="connections"||v==="acceptance")&&(O=$)),!ut&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&_a($);let mt="all",wt="",aa=h.projectLocation;const Nt=new Map;let Jt,Ct,Pt=!1,pa=!1,Ca=!1,Pa=!1,zt=w.get("tab")==="docs"?"docs":"zones",Vt=null,Ra="device",qa="",ba="",At="all",ua=!1,Bt=!1,na="binding",vt=null,Y=null;const Se=new Map;let ie=!1,se=!1,ee=1,y=0,C=0,U=w.get("tab")==="topology"?"topology":"list",pe="",be=null,Oe="",Ke="all",lt="all",yt="mesh",ot=[],he=w.get("tab")==="topology"?"topology":"list",at="",Xe="all",$t=null,ht=null,Ht=null,Qt=!1,pn=w.get("tab")==="history"?"history":"checks",Ai="all",ma=null,Ot="",Kt=null,Mn=!xe&&w.get("new")==="project"&&i.scope.canEditDeployment&&d.spatial;if(w.has("new")){const L=new URL(window.location.href);w.delete("new");const q=w.toString();L.hash="deployment"+(q?"?"+q:""),history.replaceState(history.state,"",L)}let un=Mn?Ks():void 0,Fn;Mn&&(v="project_config",b="overview");let It=Xs(),_n=!1,Do=!1,za=null,Ka=null,To=!1,js=null,mn=!1,ro=!1,ha=[],fn=!1,co=[];const po=h.markingOrigin;if(v==="device_marking"&&(!g||j===h.activeFloorId)&&po?.userId===i.userId&&po.orgId===t.getActiveOrganizationId?.()&&po.level==="floor"&&po.projectId===Ae){const L=es(H,po,Ae),q=H.floors.find(Me=>Me.id===L.floorId&&i.scope.allowedFloorIds.includes(Me.id));q&&(Kt={nav:"project_config",label:`${q.name} 配置`,projectOrigin:L})}let uo=null,Ba=new Set,Dn=null,Po=!1,Yt=null,mo=null,Tn=null,gn=!1,fo="",Es=0,Ls,Ro;const zo=new Set,Pn=new Set;let Ft=null,Rn=!1,go="",Bo=null,oa=null,Oa=null,St="",sa="",vn,Ya=null;function ea(L){sa="",Ya=null,v==="device_marking"?(ba=L,St=""):(St=L,ba="")}function kt(L,q=null){St="",ba="",sa=ca(L),Ya=q}let _t=!1,Cs;function qs(){if(v==="project_config"&&(aa=Ae?es(H,{level:b,projectId:Ae,buildingId:we,floorId:Ne},Ae):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const L={project_config:b==="building"?"buildings":b==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},q=new URLSearchParams({sec:L[v]});$.level==="floor"?q.set("floor",$.floorId):q.set("scope",ra($)),b==="floor"&&v==="project_config"&&zt==="docs"&&q.set("tab","docs"),(v==="device_list"&&U==="topology"||v==="connections"&&he==="topology")&&q.set("tab","topology"),v==="acceptance"&&pn==="history"&&q.set("tab","history");const Me="#deployment?"+q;Me!==Cs&&Me!==window.location.hash&&(Cs?history.pushState({...history.state,deploymentScopeRoute:Me},"",Me):history.replaceState(history.state,"",Me)),Cs=Me}try{ia.tab&&ia.tab.setItem(p,JSON.stringify({directories:Object.fromEntries(N),activeNav:v,projectDrill:b,activeProjectId:Ae,activeBuildingId:we,activeFloorId:Ne,projectLocation:aa,workScope:$,reviewScope:O,markingOrigin:v==="device_marking"&&Kt?.projectOrigin?{...Kt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function fa(L){if(!L){Y=null;return}const q=Se.get(L.id);if(q){Y={...q.draft};return}const Me=P.filter(te=>te.category==="gateway");Y={deviceId:L.id,gatewayId:L.hardwareBinding?.gatewayId??(L.category==="gateway"?L.id:Me[0]?.id??""),protocol:L.hardwareBinding?.protocol??hi[0],networkAddress:L.hardwareBinding?.networkAddress??"",portOrChannel:L.hardwareBinding?.portOrChannel??"",modbusUnitId:String(L.hardwareBinding?.modbusUnitId??""),physicalInstalled:L.physicalInstalled}}function ka(L){return[...H.floors.filter(q=>q.buildingId===L)].sort((q,Me)=>Qo(Me.name)-Qo(q.name))}function As(L){if(!L)return"未分配功能区";const q=H.zones.find(te=>te.id===L);if(!q)return L;const Me=H.floors.find(te=>te.id===q.floorId);return Me?q.name.replace(new RegExp(`^${Me.name}\\s*`,"i"),""):q.name}function Mi(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Oo(){oa&&(_n||Ka)?oa=null:gt()}function gt(){if(!(fn||It.saving)){if(Ft){const L=Ft.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(L)}"]`)?.focus({preventScroll:!0}))}_n&&It.catalogOrigin&&(Ct={selector:It.catalogOrigin}),mn&&(ha=[],co=[],queueMicrotask(Mi)),Ot="",Mn=!1,un=void 0,It=Xs(),_n=!1,Do=!1,za=null,Ka=null,To=!1,js=null,mn=!1,uo=null,Dn=null,Po=!1,Yt=null,mo=null,Tn=null,gn=!1,Es++,Ls=void 0,Ft=null,Rn=!1,go="",Bo=null,oa=null}}function Pr(){return!!(Mn||_n||Do||Ka||To||mn||uo||Dn||Po||Yt||mo||gn||Ft||Bo||oa)}function No(){if(v==="connections"||v==="acceptance"){$=O=Xa(H,O,Ae);return}if(v==="project_config"){if(!Ae){$={level:"all-projects"},b="overview";return}const L=es(H,{level:b,projectId:Ae,buildingId:we,floorId:Ne},Ae);L.level==="floor"?$={level:"floor",projectId:L.projectId,buildingId:L.buildingId,floorId:L.floorId}:L.level==="building"?$={level:"building",projectId:L.projectId,buildingId:L.buildingId}:$=Xa(H,void 0,L.projectId)}else $=Xa(H,$,Ae)}function Ia(L){const q=H.floors.find(Ze=>Ze.id===L);if(!q)return;Ne&&Ne!==q.id&&(vt?D.set(Ne,{selectedId:vt,drawerOpen:Bt,drawerTab:na}):D.delete(Ne)),Ne=q.id,we=q.buildingId;const Me=H.buildings.find(Ze=>Ze.id===q.buildingId);Me&&(Ae=Me.projectId,$={level:"floor",projectId:Me.projectId,buildingId:Me.id,floorId:q.id});const te=D.get(q.id);te?(vt=te.selectedId,Bt=te.drawerOpen,na=te.drawerTab):(vt=null,Bt=!1),se=!1,Vt=null,ee=1,y=0,C=0}function vo(){if(v!=="project_config")return;const L=b==="building"?we:b==="overview"?Ae||"all":"",q=e.querySelector("#deployment-content");if(L&&q){Nt.set(L,q.scrollTop);const Me=N.get(ra($));Me&&(Me.scrollTop=q.scrollTop)}}function Fi(L){if(!L&&$.level==="all-projects"){Ae=we=Ne="",b="overview";return}const q=es(H,L,Ae);Ae=q.projectId,we=q.buildingId??"",Ne=q.floorId??"",b=q.level,Ct=q.level==="floor"?{selector:"[data-jump-floor-marking]"}:q.level==="building"?{selector:"[data-project-location-current]",scrollTop:Nt.get(we)}:{selector:"[data-project-config-heading]",scrollTop:Nt.get(Ae)}}async function Et(){if(u)return;const L=++X,q=Ne;if(!q){P=[],ae=[],le={},J=Ye(),Pe=[],V=[];return}let Me=null;const te=[],Ze=(ze,qt)=>{const{status:Dt,detail:Xt}=Sa(qt);te.push(Dt==="forbidden"?`无权查看${ze}（403）`:`${ze}加载失败：${Xt}`)},[ft,bt,Qe,Ge,st,dt,Mt,jt]=await Promise.all([t.getFloorDevices(q).catch(ze=>(Me=ze,null)),t.listLightMarkers?t.listLightMarkers(q).catch(ze=>(Ze("照明灯点",ze),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(q).catch(ze=>(Ze("Mesh 角色",ze),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(q).catch(ze=>(Ze("边缘同步",ze),Ye())):Promise.resolve(Ye()),t.listDeviceGroups?t.listDeviceGroups(q).catch(ze=>(Ze("设备分组",ze),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(q).catch(ze=>(Ze("工程资料",ze),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(q).catch(ze=>(Ze("全层自检",ze),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(q).catch(ze=>(Ze("配置版本",ze),"")):Promise.resolve("")]);if(L!==X||q!==Ne)return;if(Me!==null){const ze=jl(Me,Wa(H,q,!0));P=[],K.delete(q),Le[q]=ze,kt(ze.message??"设备列表加载失败")}else P=La(ft??[],q,i.scope),K.set(q,P),Le[q]={state:"loaded"},te.length>0&&kt(te.join("；"));const He=new Set(P.map(ze=>ze.id));if(ae=bt.filter(ze=>He.has(ze.deviceId)&&ze.floorId===q),le=Object.fromEntries(Object.entries(Qe).filter(([ze])=>He.has(ze))),J=Ge,x[q]=Ge,Pe=st.filter(ze=>ze.floorId===q).map(ze=>({...ze,deviceIds:ze.deviceIds.filter(qt=>He.has(qt))})).filter(ze=>!i.scope.allowedZoneIds?.length||ze.deviceIds.length>0),V=dt,jt?Ee[q]=jt:delete Ee[q],Mt?A[q]=Mt:delete A[q],I.clear(),t.getDeviceParams){const ze=t.getDeviceParams.bind(t);await Promise.all(P.map(async qt=>{try{if(!jt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Dt=await ze(qt.id);if(!zd(Dt))throw new Error("参数响应格式无效");L===X&&I.set(qt.id,{state:"loaded",values:Dt,signature:jt})}catch(Dt){L===X&&I.set(qt.id,{state:"error",message:"设备参数读取失败。"+ca(Dt)})}}))}if(L!==X||q!==Ne)return;vt&&!P.some(ze=>ze.id===vt)&&(vt=null,Bt=!1,ie=!1,Y=null);const rt=P.find(ze=>ze.id===vt);(!Y||Y.deviceId!==rt?.id)&&fa(rt)}let Uo=0,Ms=0;async function bn(){if(u)return;const L=++Ms,q=$.level==="all-projects"?H.projects.map(te=>te.id):[$.projectId].filter(Boolean),Me=await Promise.allSettled(q.map(te=>t.listConnections(te)));L===Ms&&($e=[],me=new Set,Me.forEach((te,Ze)=>{const ft=q[Ze];te.status==="fulfilled"?$e.push(...te.value.filter(bt=>bt.projectId===ft)):me.add(ft)}))}async function Aa(){if(u)return;const L=++Uo,q=$,Me=Ss(H,q),te=Me.flatMap(He=>ka(He.id)).filter(He=>q.level!=="floor"||He.id===q.floorId),Ze=v==="acceptance"||q.level==="floor",ft=v==="device_groups"&&q.level!=="floor",bt=new Map;async function Qe(He,rt,ze){try{return await ze}catch(qt){const Dt=bt.get(He)??[];Dt.push(rt+"读取失败。"+ca(qt)),bt.set(He,Dt);return}}const Ge=await Promise.all(Me.map(async He=>{const[rt,ze,qt]=await Promise.all([Qe(He.id,"图纸变更",t.listPlanChangeAlerts?.(He.id)),Ze?Qe(He.id,"本期范围",t.listDeferredFloorIds?.(He.id)):void 0,Ze&&!i.scope.allowedZoneIds?.length?Qe(He.id,"交付证据",t.listDeliverySnapshotMeta?.(He.id)):void 0]);return{alerts:rt,deferred:ze??[],evidence:qt}})),st=async He=>{let rt=null;const[ze,qt,Dt,Xt,Gt,va]=await Promise.all([t.getFloorDevices(He.id).catch(Ma=>(rt=Ma,null)),Ze?Qe(He.id,"边缘同步",t.getEdgeSyncState?.(He.id)):void 0,Ze?Qe(He.id,"全层自检",t.getFloorFttRecord?.(He.id)):void 0,Ze&&en(H,i.scope,He.id)?Qe(He.id,"交付批次",t.listDeliveryBatches(He.id)):void 0,Ze?Qe(He.id,"配置版本",t.getFloorCurrentSignature?.(He.id)):void 0,ft?Qe(He.id,"设备分组",t.listDeviceGroups?.(He.id)):void 0]);return{id:He.id,devices:ze,deviceError:rt,sync:qt,ftt:Dt,deliveries:Xt??[],signature:Gt,floorGroups:va}},dt=[];for(let He=0;He<te.length;He+=4){if(L!==Uo)return;dt.push(...await Promise.all(te.slice(He,He+4).map(st)))}if(L!==Uo)return;Je.clear(),K.clear(),Le={},x={},A={},B={},de=new Set,ge={},Ee={};const Mt=new Map;for(const He of Ge){Object.assign(B,He.alerts),Object.assign(ge,He.evidence);for(const rt of He.deferred)de.add(rt)}ke={};const jt=[];for(const He of te){const rt=[...bt.get(He.buildingId)??[],...bt.get(He.id)??[]];rt.length&&(ke[He.id]=rt.join("；"),jt.push(Wa(H,He.id,!0)+"："+ke[He.id]))}for(const He of dt){if(He.deviceError!==null||He.devices===null){const rt=jl(He.deviceError,Wa(H,He.id,!0));Le[He.id]=rt,jt.push(rt.message??"设备列表加载失败")}else K.set(He.id,La(He.devices,He.id,i.scope)),Le[He.id]={state:"loaded"};He.floorGroups&&Je.set(He.id,He.floorGroups.length),He.sync&&(x[He.id]=He.sync),He.ftt&&(A[He.id]=He.ftt),He.signature&&(Ee[He.id]=He.signature);for(const rt of He.deliveries)rt.floorId===He.id&&Mt.set(rt.id,rt)}jt.length>0&&kt(jt.join("；")),Ie=[...Mt.values()].sort((He,rt)=>rt.frozenAt.localeCompare(He.frozenAt))}async function Zt(L,q,Me=!1,te=!1){sa="",Ya=null;const Ze=q||te?await t.getSession():await t.getSession().catch(()=>null);if((q||te)&&!Ze)throw Error("当前机构授权尚未同步");if(Ze&&(Ze.userId!==i.userId||Ze.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const ft=await t.getSpatialTree(),bt=Za(ft,(Ze??i).scope);if(q&&!bt.projects.some(Qe=>Qe.id===q.id))throw Error("当前授权空间尚未返回新项目");if(Ze&&(i=Ze,(q||L||Me||te)&&s?.(Ze)),Te=ft,H=bt,z(),q?(v="project_config",b="overview",Ae=q.id,we=Ne="",$=O=_a({level:"project",projectId:q.id}),St=`已创建项目「${q.name}」。`,Ct={selector:"[data-open-new-bld]"}):te&&(Ae=we=Ne="",$=_a({level:"all-projects"}),v="project_config",b="overview",St="",Ct={selector:H.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),L?.kind==="project"&&L.fromCatalog){Ae=we=Ne="",$=_a({level:"all-projects"});const Qe=Zs(ga()),Ge=Qe[Math.min(L.index,Qe.length-1)],st=N.get("all");st&&(st.selectedId=Ge?.project.id),Ct={selector:Ge?Bs(Ge.project.id):"[data-open-new-proj]"}}else if(L?.kind==="project")Ae=H.projects[Math.min(L.index,H.projects.length-1)]?.id??"",Ct={selector:Ae?".pacom-path-trigger":"[data-open-new-proj]"};else if(L?.kind==="building"){const Qe=H.buildings.filter(st=>st.projectId===Ae),Ge=Qe[Math.min(L.index,Qe.length-1)];Ct={selector:Ge?`[data-drill-building="${CSS.escape(Ge.id)}"]`:"[data-open-new-bld]"}}if(H.projects.length===0)Ae="",we="",Ne="",b="overview";else{Ae&&!H.projects.some(st=>st.id===Ae)&&(Ae="",b="overview");const Qe=H.buildings.filter(st=>st.projectId===Ae);Qe.some(st=>st.id===we)||(we=Qe[0]?.id??"",b!=="overview"&&(b="overview"),Ne=""),(we?ka(we):[]).some(st=>st.id===Ne)||(Ne="",b==="floor"&&(b=we?"building":"overview"))}if(No(),await Promise.all([bn(),Aa()]),await Et(),L&&(vn=void 0),q||te){xe=void 0;try{ia.tab.removeItem(ye)}catch{}}G()}async function Ho(L,q=!1){if(!_e){_e=!0,xe={id:L.id,name:L.name},We="正在读取当前机构的授权项目…";try{ia.tab.setItem(ye,JSON.stringify(xe))}catch{}G();try{await Zt(void 0,q?void 0:L,!1,q)}catch{if(!e.isConnected)return;We=q?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{_e=!1,e.isConnected&&xe&&(St="",Ct={selector:"[data-reload-created]"},G())}}}async function Fs(L){try{await Zt(L)}catch{if(!e.isConnected)return;vn=L,Ct={selector:"[data-reload-after-deletion]"},G()}}const _s=L=>{if(!document.body.contains(e)){document.removeEventListener("keydown",_s),document.removeEventListener("click",Vo),Zo?.(),f.destroy();return}if(!(L.isComposing||L.keyCode===229)){if(L.key==="Escape"){const q=e.querySelector(".dep-action-popover:popover-open");if(q){L.preventDefault(),q.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(q.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&L.preventDefault(),It.saving)return;Oa?(Oa=null,G()):Pr()?(Oo(),G()):Qt||ht||Pt?(Qt=!1,ht=null,Pt=!1,G()):oe?(oe=!1,G(),e.querySelector(".pacom-path-trigger")?.focus()):se?(se=!1,G()):Bt&&Ni();return}qd(L,e)}},Vo=L=>{if(!document.body.contains(e)){document.removeEventListener("click",Vo);return}const q=L.target;Qt&&!q?.closest(".dep-more-wrap")&&(Qt=!1,G()),ht&&!q?.closest(".dep-conn-ops")&&(ht=null,G()),Pt&&!q?.closest(".dep-l2-more-wrap")&&(Pt=!1,G()),oe&&!q?.closest('[data-role="global-space-wrap"]')&&(oe=!1,G())};function Wo(){const L=e.querySelector('[data-role="dep-viewport"]');L&&(L.style.transform=`translate(${y}px, ${C}px) scale(${ee})`);const q=e.querySelector('[data-role="dep-zoom-label"]');q&&(q.textContent=`${Math.round(ee*100)}%`)}let hn,Ds=!1;function yn(L){return L.kind==="connection_probe"?v==="connections"&&Kn($e,$,i.scope).some(q=>q.id===L.objectId&&q.projectId===L.projectId):L.kind==="floor_test"&&v==="acceptance"?kn(ga()).some(q=>q.id===L.floorId):Ae===L.projectId&&Ne===L.floorId}async function zn(L,q,Me,te,Ze=!1){if(Ds||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const ft=L==="connection_probe"?Kn($e,$,i.scope).find(Ge=>Ge.id===q):void 0;if(L==="connection_probe"&&!ft)return;const bt=ft?.projectId??H.buildings.find(Ge=>Ge.id===H.floors.find(st=>st.id===te)?.buildingId)?.projectId;if(!bt||!i.scope.allowedProjectIds.includes(bt)||te&&!i.scope.allowedFloorIds.includes(te))return;const Qe=Ze?hn?.request:{requestId:crypto.randomUUID(),kind:L,objectId:q,projectId:bt,floorId:te,deviceIds:Me};if(!(!Qe||!yn(Qe))){Ds=!0,Ze||(hn=void 0),sa="",St="",G();try{if(L==="floor_test"&&(!te||!en(H,i.scope,te)))throw new Error("全层自检需要完整楼层权限。");if(L==="floor_test"&&te&&!Ze&&(Qe.configSignature=await t.getFloorCurrentSignature?.(te),!Qe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(_t||!yn(Qe))return;const Ge=Ze&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Qe.requestId,Qe):await t.runDeploymentDiagnostic(Qe),st=Gl(Qe,Ge,t.mode);if(yn(Qe)){hn={request:Qe,receipt:Ge};const Mt=`${t.mode==="demo"?"演示回执":"设备回执"}：${st.confirmed} 已确认、${st.waiting} 待回读、${st.failed} 失败。`;st.failed?kt(Mt):ea(Mt)}if(L==="floor_test"&&te&&st.total&&st.confirmed===st.total&&t.recordFloorFttPass){if(_t||!yn(Qe))return;const dt=Qe.configSignature,Mt=await t.getFloorCurrentSignature?.(te);if(!Mt||!dt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(_t||!yn(Qe))return;if(dt!==Mt)throw new Error("楼层配置已变化，请重新发起全层自检");const jt=await t.recordFloorFttPass(te,st.total,{requestId:Qe.requestId,configSignature:dt});(kn(ga()).some(He=>He.id===te)||Ne===te)&&(A[te]=jt)}}catch(Ge){yn(Qe)&&kt(`未取得有效设备回执。${ca(Ge)}`)}finally{Ds=!1,G()}}}function _i(L){zn("device_test",L.id,[L.id],L.floorId)}async function Di(L){const q=K.get(L)??[],Me=oo(ga(),L);if(Me.deferred||Me.blockers.some(te=>!te.includes("FTT"))||!q.length||x[L]?.dirty||q.some(te=>!te.planPoint||!te.physicalInstalled||!te.hardwareBinding||te.connectivity!=="online")){kt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),G();return}await zn("floor_test",L,q.map(te=>te.id),L)}function Rr(){const L=P.filter(rn),q=[],Me=L.filter(dt=>dt.connectivity==="offline"),te=L.filter(ki),Ze=L.filter(dt=>dt.connectivity==="online"),ft=L.filter(dt=>!dt.planPoint),bt=L.filter(dt=>le[dt.id]?.proxy).length,Qe=L.filter(dt=>le[dt.id]?.relay).length,Ge=L.length?Qe/L.length:0;L.length===0?q.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Me.length>0&&Me.forEach(dt=>q.push({level:"fail",title:`无线节点不可达：${dt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:dt.id})),te.length>0&&q.push({level:"warn",title:`尚有 ${te.length} 台无线节点待绑定入网`,detail:`${te.map(dt=>dt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:te[0]?.id}),Me.length===0&&te.length===0&&Ze.length>0&&q.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Ze.length} 台已绑定无线节点均正常响应心跳。`})),L.length>0&&bt<1?q.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):bt>0&&q.push({level:"ok",title:`代理节点配置合理（${bt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ge>.25&&L.length>=4&&q.push({level:"warn",title:`中继比例偏高（${Math.round(Ge*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),ft.length>0&&q.push({level:"warn",title:`尚有 ${ft.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),ot=q;const st=q.filter(dt=>dt.level!=="ok").length;ea(`已完成无线蓝牙 Mesh 网络体检（检测 ${L.length} 台节点，在线 ${Ze.length} 台，待处理 ${st} 项）。`),G()}function zr(){const L=ga(),q=Ge=>Wa(H,Ge,!0);if(v==="acceptance"){if(kn(L).some(rt=>ke[rt.id])||i.scope.allowedZoneIds?.length){kt("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),G();return}const Ge=kn(L).filter(rt=>!L.deferredFloorIds.has(rt.id)),st=Ge.filter(rt=>Le[rt.id]&&Le[rt.id].state!=="loaded");if(st.length>0){const rt=st.map(ze=>Le[ze.id]?.message??`${q(ze.id)}：设备读取失败`).join("；");kt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${rt}）。`),G();return}const dt=[`[楼层部署汇总 - ${fl(L)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ge.map(rt=>{const ze=oo(L,rt.id),qt=yr(L,rt.id,ze);return[q(rt.id),ze.deferred?"本期不纳入（暂缓）":"纳入本期",ze.planAlert?"换图待核对":ze.hasPlan?`已就绪(v${rt.plan?.planVersion??1})`:"待传底图",`${ze.placedCount}/${ze.deviceCount}`,`${ze.boundVerifiedCount}/${ze.deviceCount}`,`${ze.onlineCount}/${ze.deviceCount}`,ze.deferred?"本期不纳入":ze.deviceCount===0?"未部署":ze.syncDirty?"待同步":"已同步",ze.deferred?"不适用":ze.deviceCount===0?"未部署":ze.fttRecord?"已通过":"未自检",qt.label,qt.currentVersionTag||"—",ze.blockers.join(" / ")||"无"].map(wa).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ge.flatMap(rt=>(K.get(rt.id)??[]).map(ze=>[q(rt.id),ze.name,ze.category,As(ze.logicalZoneId),ze.planPoint?`${Math.round(ze.planPoint.x*100)}%/${Math.round(ze.planPoint.y*100)}%`:"未标记",ze.hardwareBinding?`${ze.hardwareBinding.protocol} ${ze.hardwareBinding.networkAddress}`:"未绑定",ze.physicalInstalled?"已复核":"待复核",xa(ze.connectivity,!!ze.hardwareBinding).label].map(wa).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Ie.filter(rt=>Ge.some(ze=>ze.id===rt.floorId)).map(rt=>{const ze=sn(L,rt),qt=ge[rt.id],Dt=qt?.signedOffBy?`签收:${qt.signedOffBy}`:qt?.rejectedBy?`退回:${qt.rejectedBy}`:"—";return[rt.versionTag,q(rt.floorId),`${rt.verifiedCount}/${rt.deviceCount}`,ze.actionLabel,ze.validityLabel,ze.latestEffectiveVersion,rt.frozenBy,Dt,rt.frozenAt,rt.note??""].map(wa).join(",")})],Mt=new Blob([`\uFEFF${dt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),jt=URL.createObjectURL(Mt),He=document.createElement("a");He.href=jt,He.download=`pacom-deployment-checklist-${fl(L).replaceAll(" / ","-")}.csv`,He.click(),URL.revokeObjectURL(jt);return}const Me=v==="device_list"?Zl(L):P,te=(v==="device_list"&&$.level!=="floor"?Object.entries(Le):Ne&&Le[Ne]?[[Ne,Le[Ne]]]:[]).filter(([,Ge])=>Ge.state!=="loaded");if(te.length>0&&Me.length===0){kt(`当前范围设备列表读取失败或无权查看，无法导出：${te.map(([,Ge])=>Ge.message).filter(Boolean).join("；")}`),G();return}const Ze=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Me.map(Ge=>[Wa(H,Ge.floorId,!0),Ge.name,Ge.category,As(Ge.logicalZoneId),Ge.planPoint?`${Math.round(Ge.planPoint.x*100)}%/${Math.round(Ge.planPoint.y*100)}%`:"未标记",Ge.hardwareBinding?`${Ge.hardwareBinding.protocol} ${Ge.hardwareBinding.networkAddress}`:"未绑定",Ge.physicalInstalled?"已复核":"待复核",xa(Ge.connectivity,!!Ge.hardwareBinding).label].map(wa).join(",")),...te.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...te.map(([Ge,st])=>[q(Ge),st.state==="forbidden"?"无权查看（403）":"读取失败",st.message??""].map(wa).join(","))]:[]],ft=new Blob([`\uFEFF${Ze.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),bt=URL.createObjectURL(ft),Qe=document.createElement("a");Qe.href=bt,Qe.download="pacom-device-list.csv",Qe.click(),URL.revokeObjectURL(bt),te.length>0&&(kt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${te.map(([Ge])=>q(Ge)).join("、")}`),G())}async function Br(L){const q=H.buildings.find(te=>te.id===L);if(!q||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!F(q.id)||q.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const Me=ks(q,ka(q.id));for(const te of Me)await t.upsertFloor({buildingId:q.id,kind:te.kind,level:te.level,name:te.name,expectedBuildingPlan:{aboveFloors:q.aboveFloors,belowFloors:q.belowFloors,hasRoof:q.hasRoof}});return Me.length}function Or(L,q){const Me=sn(ga(),L,q),te=[`[PACOM Station 单批交付快照 - ${L.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[L.versionTag,Me.actionLabel,Me.validityLabel,Me.latestEffectiveVersion,q.floorName,q.planVersion>0?`v${q.planVersion}`:"无底图",`v${q.edgeSyncVersion}`,`${L.verifiedCount}/${L.deviceCount}`,L.frozenBy,L.frozenAt,q.signedOffBy??"—",q.signedOffAt??"—",q.rejectedBy??"—",q.rejectReason??"—",q.signOffNote??L.note??""].map(wa).join(","),"","[逐设备核验快照]",...q.snapshotSource==="legacy_missing"?[wa("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...q.devices.map(Qe=>[Qe.name,Qe.category,Qe.zoneLabel,Qe.placed&&Qe.planX!==void 0&&Qe.planY!==void 0?`${Math.round(Qe.planX*100)}%/${Math.round(Qe.planY*100)}%`:Qe.placed?"已标记":"未标记",Qe.gatewayName??"—",Qe.bound?`${(Qe.protocol??"").toUpperCase()} ${Qe.address??""}`:"未绑定",Qe.portOrChannel??"—",Qe.paramsSummary??"默认参数",Qe.physicalInstalled?"已复核":"待复核",xa(Qe.connectivity,Qe.bound).label].map(wa).join(","))]],Ze=new Blob([`\uFEFF${te.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ft=URL.createObjectURL(Ze),bt=document.createElement("a");bt.href=ft,bt.download=`pacom-snapshot-${L.versionTag}.csv`,bt.click(),URL.revokeObjectURL(ft)}function Ti(){return $.level==="all-projects"?me.size:Number(me.has($.projectId))}function Nr(){const L=Kn($e,$,i.scope).filter(hs).length,q=Ti(),te=(L?`当前范围有 ${L} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(q?`${q} 个项目的通道未能读取。`:""),Ze=(ft,bt,Qe,Ge)=>`
      <button type="button" class="pacom-unified-item" aria-current="${v===ft}" data-dep-nav="${ft}" ${Ge&&Qe?`data-info-hint="${o(Ge)}"`:""}>
        ${bt?qe(bt,16):""}
        <span>${Un[ft].title}</span>
        ${Qe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Qe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${vn||xe?'inert aria-disabled="true"':""}>
        ${Ze("project_config","layers")}
        ${u?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${v.startsWith("device_")&&!fe}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${fe}" aria-controls="dep-device-children" aria-label="${fe?"收起":"展开"}设备部署子菜单">${qe("network",16)}${qe("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${fe?"":"hidden"}>
            ${Ze("device_marking")}
            ${Ze("device_list")}
            ${Ze("device_groups")}
            ${Ze("device_network",void 0,Ne&&$.level==="floor"&&J.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Ze("connections","plug",L?"crit":q?"warn":void 0,te)}
        ${Ze("acceptance","clipboard-check")}`}
      </nav>
    `}function Ts(L){if(H.projects.length===0)return"";if(v==="project_config"){if(b!=="overview")return"";const q=Qa(L,d.spatial,"待后端空间建档接口对接");return L?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${q}>${qe("plus",16)}<span>创建项目</span></button>`:""}if(v.startsWith("device_")&&$.level!=="floor"){const q=v==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(v==="device_network")return"";const Me=v==="device_groups",te=kn(ga()).length?Qa(L,Me?d.deviceGroups:d.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return q+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Me?"group":"device")+'" '+te+">"+(Me?"+ 新建分组":"+ 新增设备")+"</button>"}if(v==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Qa(L,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(v==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!L||P.length===0?`disabled title="${L?Le[Ne]?.state!=="loaded"?o(Le[Ne]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Qa(L,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(v==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Qa(L,d.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(v==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${Z.has(Ne)?"disabled":Qa(L&&en(H,i.scope,Ne),d.edgeSync,"待后端边缘同步接口对接")}>${J.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(v==="connections"){const q=Qa(L,d.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Qt}" aria-label="更多操作" title="更多操作">${qe("more-horizontal",16)}</button>
          ${Qt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${q}>
                     ${qe("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Qa(L,d.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Ps(L){return{floor:L,zones:H.zones.filter(q=>q.floorId===L.id),devices:P.filter(q=>q.floorId===L.id),canWrite:q=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(L.id)&&(!i.scope.allowedZoneIds?.length||!!(q&&i.scope.allowedZoneIds.includes(q)))}}function Pi(L){gt(),oa={title:`删除功能区「${L.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:L.id,revision:L.revision??0}},G()}function Ri(L){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(L)}function ga(){return{session:i,hasFullSpatialInventory:F(b==="building"||b==="floor"?we:void 0,$.level==="all-projects"?void 0:Ae),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:d,tree:H,activeNav:v,projectDrill:b,activeProjectId:Ae,activeBuildingId:we,activeFloorId:Ne,floorDevices:v==="device_list"&&$.level!=="floor"?[...K.values()].flat():P,buildingDevicesByFloor:K,floorDeviceLoadState:Le,floorGateReadErrors:ke,lightMarkers:ae,meshRoles:le,edgeSync:J,edgeSyncByFloor:x,deviceParams:I,groups:Pe,floorDocs:V,connections:$e,unreadConnectionProjects:Ti(),buildingDeliveries:Ie,deliverySnapshotMetaMap:ge,floorCurrentSignatures:Ee,planChangeAlerts:B,floorFttRecords:A,deferredFloorIds:de,floorListFilter:mt,floorListSearch:wt,l2MoreOpen:Pt,batchAreaOpen:pa,batchAreaIncludeBelow:Ca,batchAreaIncludeRoof:Pa,floorDetailTab:zt,editingZoneId:Vt,canvasBrush:Ra,canvasSearch:qa,canvasNotice:ba,deviceFilter:At,hudPoolOpen:ua,drawerOpen:Bt,drawerTab:na,selectedId:vt,bindingDraft:Y,bindingDraftVersion:vt?Se.get(vt)?.version:void 0,editingDeviceMeta:ie,placingMode:se,zoom:ee,panX:y,panY:C,listSearch:Oe,inventoryView:U,groupSearch:pe,selectedGroupId:be,listStatusFilter:Ke,listCategoryFilter:lt,topoMode:yt,meshFindings:ot,connViewMode:he,connSearch:at,connStatusFilter:Xe,expandedConnId:$t,selectedTopoConnId:$t,viewScope:$,connMenuOpenId:ht,copiedEndpointId:Ht,connMoreOpen:Qt,acceptanceFilter:Ai,progressView:pn,batchFttResult:ma,modalError:Ot,returnTrail:Kt,showNewProjectModal:Mn,registration:un,organizationName:n,showEditProjectModal:_n,editingProject:It.project,showNewBuildingModal:Do,bldFormDraft:za,editingBuildingId:Ka,showNewFloorModal:To,floorFormDraft:js,showBatchModal:mn,batchDropActive:ro,pendingBatchUploads:ha,batchBusy:fn,batchCompleted:co,copyZoneSourceFloorId:uo,copyTargetFloorIds:Ba,showNewDevModal:Po,groupModal:Yt,connModal:mo,connFormDraft:Tn,showFreezeModal:gn,freezeNoteDraft:Ls,writingSnapshot:zo.has(fo),freezeTargetFloorId:fo,snapshotDetailModal:Ft,snapshotRejectOpen:Rn,snapshotRejectReason:go,planSwapReviewFloorId:Bo,confirmDialog:oa,lightboxPlan:Oa,sortedBuildingFloors:ka,getZoneLabel:As}}const zi=new Map;let Zo;const Ur=Cd(e);function Hr(L){const q=It;if(q.deletion&&(Bn(),L.querySelector("[data-retry-object-inventory]").onclick=()=>{Rs()}),un&&L.matches("[data-create-project],[data-save-project]")){Fn=new AbortController;const Ge=()=>q===It&&!_t&&e.isConnected,st=()=>Ge()&&!q.saving&&(i.scope.canEditDeployment||!!q.project&&!!i.scope.projectProfileWriteIds?.includes(q.project.id)),dt=q.project;if(L.matches("[data-save-project]")&&(!dt||L.dataset.saveProject!==dt.id))return;wd(L,un,!i.scope.canEditDeployment&&dt&&i.scope.projectProfileWriteIds?.includes(dt.id)?void 0:t.projectMap,dt?{kind:"edit",project:dt,save:async Mt=>{if(!st()||!t.updateProject||!i.scope.allowedProjectIds.includes(dt.id))throw Error("当前账号无法修改此项目。");q.saving=!0;try{await t.updateProject(dt.id,Mt)}finally{q.saving=!1,Ge()&&Bn()}if(Ge()){gt(),St=`已保存项目「${Mt.name??dt.name}」信息。`;try{await Zt(void 0,void 0,!0)}catch{sa="已保存。页面加载失败，请刷新后继续。",G()}}}}:{kind:"create",save:async Mt=>{if(!st()||!t.createProject)throw Error("当前账号无法创建项目。");q.saving=!0;let jt;try{jt=await t.createProject(Mt)}finally{q.saving=!1}Ge()&&(gt(),await Ho(jt))}},Fn.signal);return}const Me=L.matches("[data-create-bld]"),te=q.building,Ze=()=>i.scope.canEditDeployment&&(Me?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(L.dataset.createBld??""):!!t.updateBuilding&&!!te&&i.scope.allowedBuildingIds.includes(te.id));Fn=new AbortController,ar(L,Fn.signal),Me&&Ad(L);const ft=()=>{const Ge=L.querySelector('button[type="submit"]'),st=Kd(L,za?.imageUrl);za=st;const dt=!Me&&te?kl(st,te):null,Mt=Me?!!st.name.trim()&&$s(st).ok:!!dt&&Object.keys(dt).length>0,jt=L.querySelector("[data-plan-impact]"),He=dt&&te?Xr(te,dt,H.floors,F(te.id)):"";jt&&(jt.textContent=He,jt.hidden=!He),Ge.disabled=!Ze()||q.saving||q.readingImage||!Mt||!!He||L.matches(":invalid")};L.addEventListener("input",ft),L.addEventListener("change",ft),ft(),q.saving&&bt();function bt(){L.setAttribute("aria-busy","true"),L.querySelectorAll("input,button,select,textarea").forEach(Ge=>{Ge.disabled=!0})}const Qe=L.querySelector("[data-object-image]");L.querySelector("[data-remove-photo]").onclick=()=>{!Ze()||q.saving||(q.imageSequence++,q.readingImage=!1,za&&(za.imageUrl=void 0),G(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},tr(L,()=>!Ze()||q.saving,async Ge=>{if(!Ge||!Ze()||q.saving)return;const st=++q.imageSequence;q.readingImage=!0,Qe.value="",Qe.focus({preventScroll:!0}),Ot="",L.querySelector("[data-object-error]").textContent="",ft();try{if(!["image/jpeg","image/png","image/webp"].includes(Ge.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const dt=await cs(Ge,1200,.84);if(q!==It||st!==q.imageSequence||!e.isConnected)return;za&&(za.imageUrl=dt)}catch(dt){if(q!==It||st!==q.imageSequence)return;Ot=ca(dt)}finally{q===It&&st===q.imageSequence&&e.isConnected&&(q.readingImage=!1,G())}}),L.addEventListener("submit",async Ge=>{if(Ge.preventDefault(),q!==It||q.saving||q.readingImage||!Ze()||(ft(),L.querySelector('button[type="submit"]').disabled||!L.reportValidity()))return;const st=za;q.saving=!0,bt();let dt,Mt;try{if(st&&Me){const jt=$s(st);if(!jt.ok||!st.floorMode)throw new Error("请检查楼层范围。");const He={projectId:L.dataset.createBld,name:st.name.trim(),managedFloorMode:st.floorMode,aboveFloors:jt.aboveFloors,belowFloors:jt.belowFloors,hasRoof:jt.hasRoof,areaSqm:st.area?Number(st.area):null,imageUrl:st.imageUrl,floors:jt.floors.map(Dt=>({...Dt,areaSqm:Dt.kind==="above"&&st.stdFloorArea?Number(st.stdFloorArea):null}))},rt=JSON.stringify(He);q.createRequest?.key!==rt&&(q.createRequest={key:rt,id:crypto.randomUUID()});const ze=await t.createBuildingWithFloors({...He,requestId:q.createRequest.id});if(q!==It||!e.isConnected)return;vo(),we=ze.building.id;const qt=ze.floors.length===1?ze.floors[0]:void 0;Ne=qt?.id??"",b=qt?"floor":"building",zt="zones",mt="all",wt="",dt={selector:"[data-project-location-current]"},Mt=qt?`已创建「${ze.building.name}」，请上传 ${qt.name} 底图。`:`已创建「${ze.building.name}」及 ${ze.floors.length} 个楼层。`}else{const jt=kl(st,te);await t.updateBuilding(te.id,jt),Mt=`已保存楼宇「${st.name.trim()}」参数。`}}catch(jt){q===It&&e.isConnected&&(q.saving=!1,Ot=ca(jt),G());return}if(!(q!==It||!e.isConnected)){q.saving=!1,gt(),St=Mt,dt&&(Ct=dt);try{await Zt(void 0,void 0,!0)}catch{sa="已保存。页面加载失败，请刷新后继续。",G()}}})}function G(){if(gs(e,G)||oe&&M.deferWhileComposing(G)||_t||It.saving&&un&&e.querySelector("form.reg-form"))return;ue?.(),ue=void 0,W?.(),W=void 0,Ro?.(),Fn?.abort();const L=Ur();Zo?.(),v!==Ue&&v.startsWith("device_")&&(fe=!0),Ue=v,qs(),f.close();const q=ga(),{canEdit:Me}=q,te=i.scope.activeOverrides.find(Xt=>Xt.module==="deployment"&&Xt.status==="active"),Ze=te?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${te.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(te.approvedBy)} ｜ 到期自动收回：${o(te.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(te.reason)}</span>
          </div>
        </div>`:"",ft=Un[v],bt=!!H.projects.length&&$.level!=="floor"&&["device_marking","device_groups","device_network"].includes(v),Qe=v==="device_marking"&&!bt,Ge=H.projects.length?Ui():"",st=v==="project_config"&&Ge&&b==="overview",dt=st?`<div class="catalog-toolbar">${Ge}${$.level==="all-projects"?zc(N.get(ra($))?.mode??"cards"):""}${Ts(Me)}</div>`:Ge,Mt=Q?.nav===v&&Q.key===ra($),jt=hn?.request,He=jt&&yn(jt)?hn:void 0,rt=He?.request.kind==="connection_probe"?[He.request.objectId]:He?.request.deviceIds??[],ze=He?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${He.receipt.results.length} / ${rt.length}）</summary>
      ${rt.map(Xt=>{const Gt=He.receipt.results.find(Ma=>Ma.targetId===Xt),va=P.find(Ma=>Ma.id===Xt)?.name??$e.find(Ma=>Ma.id===Xt)?.name??Xt;return`<p>${o(va)} · ${Gt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Gt.status]:"待回读"} ${Gt?`<time>${o(Gt.recordedAt)}</time> ${o(Gt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",qt=(sa?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(sa)}</span>
           ${Ya?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Ya.nav}">${o(Ya.label)}</button>`:""}
         </div>`:"")+ze,Dt=Dn?{dialogs:Sd(q,Dn),evidenceDock:""}:Md(q);if(Da(e,"deployment",{scrollContext:[v,$,b,Ae,we,Ne,U,he,pn],menu:Nr(),status:!Me&&!i.scope.projectProfileWriteIds?.includes(Ae)?'<span class="pacom-badge pacom-badge--warning">只读</span>':te?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Dt.evidenceDock,dialogs:Dt.dialogs,body:`
          ${xe?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(xe.name)}」，${o(We)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${_e?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${_e?"disabled":""}>返回可访问项目</button></div></section>`:vn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${vn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:Mt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${v==="project_config"?" dep-project-title":""}">${ft.title}</h2>
                  ${Ge}<p role="status">正在读取所选范围…</p></div></section>`:Qe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${ft.title}</h2>
                        ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${qe("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                      </div>
                      ${v==="project_config"&&!H.projects.length?"":`<p class="pacom-unified-subtitle">${ft.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Ts(Me)}
                    </div>
                  </div>
                  ${Ge}
                  ${Ze}
                  ${qt}
                  ${Od(q)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${v==="project_config"?" dep-project-title":""}" ${v==="project_config"?'tabindex="-1" data-project-config-heading':""}>${ft.title}</h2>
                              ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${qe("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                            </div>
                            ${v==="project_config"&&!H.projects.length?"":`<p class="pacom-unified-subtitle">${ft.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${st?"":Ts(Me)}
                          </div>
                        </div>
                  ${dt}
                  ${Ze}
                  ${St?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(St)}</span></div>`:""}
                  ${qt}
                  ${bt?xd(q,Je):v==="project_config"?Wd(q,Xt=>S.render(Xt,Ri(Xt.id)),Xt=>c.render(Ps(Xt)),N.get(ra($))?.mode):v==="device_list"?Nd(q):v==="device_groups"?Ud(q):v==="device_network"?Hd(q):v==="connections"?Ed(q):Ld(q)}
                </div>
              </div>`}
      `}),Wr(),L(),Ct){const{selector:Xt,scrollTop:Gt}=Ct;Ct=void 0;const va=e.querySelector("#deployment-content");va&&Gt!==void 0&&(va.scrollTop=Gt),([...e.querySelectorAll(Xt)].find(Ko=>Ko.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Gt!==void 0})}}function Bi(L,q){const Me=L==="project"?!!t.deleteProject:!!t.deleteBuilding;It.deletion=wl(L,q,Te,i.scope,Me,K,Le)}function Bn(){const L=e.querySelector(".dep-object-danger"),q=It.deleteIssue??It.deletion?.status();if(!L||!q)return;const Me=L.querySelector("[data-delete-reason]"),te=L.querySelector("[data-retry-object-inventory]"),Ze=L.querySelector("[data-delete-proj], [data-delete-building]");te===document.activeElement&&q.state!=="retry"&&Me.focus({preventScroll:!0}),te.hidden=q.state!=="retry",te.disabled=It.saving,Ze.disabled=It.saving||q.state!=="ready",Me.textContent=q.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function Rs(){const L=It;if(!L.deletion||L.saving||L.deleteIssue&&L.deleteIssue.state!=="retry")return;const q=()=>It===L&&e.isConnected;if(L.deleteIssue){const{kind:te,id:Ze}=L.deletion;L.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Bn();try{const[ft,bt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!q())return;if(!ft)throw new Error("无权继续删除，请重新登录。");L.deletion=wl(te,Ze,bt,ft.scope,!0,new Map,{}),L.deleteIssue=void 0}catch(ft){q()&&Oi(L,ft);return}}const Me=L.deletion.readMissing(te=>t.getFloorDevices(te),q);Bn(),await Me,q()&&Bn()}function Oi(L,q){const{status:Me,detail:te}=Sa(q);L.deleteIssue={state:Me==="forbidden"?"blocked":"retry",reason:te||"删除未获确认，请重新核查。"},Bn()}function Go(L,q){const Me=It.deletion;if(!i.scope.canEditDeployment||!Me||Me.id!==q||Me.kind!==L)return"无法核实该对象的删除权限。";const te=It.deleteIssue??Me.status();return te.state==="ready"?"":te.reason}async function Vr(L){if(It.saving)return;const q=It,Me=L.kind==="delete_project"||L.kind==="delete_building";if(Me){q.saving=!0;const te=e.querySelector("[data-confirm-dialog-ok]");te&&(te.disabled=!0)}try{if(L.kind==="delete_project"){const te=H.projects.find(Qe=>Qe.id===L.projectId);if(!te||!t.deleteProject)throw new Error("当前对象不可删除。");const Ze=Go("project",te.id);if(Ze)throw new Error(Ze);const ft=!!q.catalogOrigin,bt=ft?Zs(ga()).findIndex(Qe=>Qe.project.id===te.id):H.projects.indexOf(te);if(await t.deleteProject(te.id),q!==It||!e.isConnected)return;q.saving=!1,gt(),b="overview",St=`已删除项目「${te?.name??L.projectId}」。`,await Fs({kind:"project",index:bt,fromCatalog:ft})}else if(L.kind==="delete_building"){const te=H.buildings.find(bt=>bt.id===L.buildingId);if(!te||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Ze=Go("building",te.id);if(Ze)throw new Error(Ze);const ft=H.buildings.filter(bt=>bt.projectId===te.projectId).indexOf(te);if(await t.deleteBuilding(te.id),q!==It||!e.isConnected)return;q.saving=!1,gt(),b="overview",St=`已删除楼宇「${te?.name??L.buildingId}」。`,await Fs({kind:"building",index:ft})}else if(L.kind==="delete_floor"){const te=H.floors.find(Ge=>Ge.id===L.floorId),Ze=t.deleteFloor?.bind(t),ft=ds(L.floorId,H,i.scope,!!Ze,K.get(L.floorId),Le[L.floorId]);if(ft||!Ze)throw new Error(ft||"无法删除楼层。");const bt=await t.getFloorDevices(L.floorId),Qe=ds(L.floorId,H,i.scope,!0,bt,{state:"loaded"});if(Qe)throw new Error(Qe);if(_t||Ne!==L.floorId)return;await Ze(L.floorId),gt(),b="building",St=`已删除楼层「${te?.name??L.floorId}」。`,await Zt()}else if(L.kind==="clear_floor_plan"){const te=H.floors.find(Ze=>Ze.id===L.floorId);te&&await t.upsertFloor?.({id:te.id,buildingId:te.buildingId,kind:te.kind,level:te.level,name:te.name,areaSqm:te.areaSqm,expectedPlanVersion:te.plan?.planVersion??0,planImageUrl:null}),gt(),St=`已清空「${te?.name??""}」平面底图。`,await Zt()}else if(L.kind==="delete_zone"){const te=H.zones.find(Ze=>Ze.id===L.zoneId);await t.deleteZone?.(L.zoneId,L.revision),te&&c.removed(te.floorId,te.id),Vt===L.zoneId&&(Vt=null),Ct={selector:"[data-zone-choice]"},gt(),St=`已删除功能区「${te?.name??""}」。`,await Zt()}else if(L.kind==="delete_doc"){const te=V.find(Ze=>Ze.id===L.docId);await t.deleteFloorDoc?.(L.docId),gt(),St=`已移除工程资料「${te?.name??""}」。`,await Et(),G()}else if(L.kind==="delete_device"){const te=P.find(Ze=>Ze.id===L.deviceId);await t.deleteDeploymentDevice?.(L.deviceId),vt===L.deviceId&&(vt=null,Bt=!1,ie=!1,Y=null),gt(),St=`已删除设备「${te?.name??""}」（关联分组与灯点已同步清理）。`,await Aa(),await Et(),G()}else if(L.kind==="delete_group"){const te=Pe.find(Ze=>Ze.id===L.groupId);await t.deleteDeviceGroup?.(L.groupId),gt(),St=`已删除设备分组「${te?.name??""}」。`,await Et(),G()}else if(L.kind==="delete_connection"){const te=$e.find(Ze=>Ze.id===L.connectionId);await t.deleteConnection?.(L.connectionId),gt(),St=`已删除接入通道「${te?.name??""}」。`,await bn(),G()}else L.kind==="restart_edge"&&(await t.restartEdgeService?.(L.projectId),gt(),St="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",G())}catch(te){if(Me&&q===It&&e.isConnected){q.saving=!1,oa=null,Oi(q,te),G(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(Me)return;gt(),kt(te),G()}}let zs="binding";function Ni(){if(Bt=!1,se=!1,ie=!1,G(),!vt)return;const L=CSS.escape(vt);(v==="device_list"?e.querySelector(zs==="binding"?`[data-view-binding="${L}"]`:`[data-object-actions="dep-device-${L}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${L}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Ui(){return M.render({tree:H,session:i,scope:$,maxGranularity:Un[v].granularity,isOpen:oe,placement:"content"})}function Hi(L){M.bind(L,{onToggle:()=>{const q=e.querySelector('[data-role="global-space-wrap"]');if(!q)return;oe=!oe;const Me=document.createRange().createContextualFragment(Ui()),te=Me.firstElementChild;q.replaceWith(Me),Hi(te),te.querySelector(oe?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{oe=!1},onPick:Vi})}async function Vi(L){Ft&&gt();const q=Xa(H,L,Ae);if(v==="project_config"&&ra($)===ra(q))return;St="",sa="",v==="project_config"&&(vo(),Pt=!1,(q.level!=="floor"||q.floorId!==Ne)&&(Vt=null),(q.level!=="building"&&q.level!=="floor"||q.buildingId!==we)&&(mt="all",wt="")),(v==="connections"||v==="acceptance"||q.level==="project"||q.level==="all-projects")&&(O=q),v==="connections"&&(Xe="all",at="",$t=null,ht=null),v==="project_config"&&q.level==="all-projects"&&Ae&&(Ct={selector:Bs(Ae),scrollTop:Nt.get("all")}),$=q,Ae=q.level==="all-projects"?"":q.projectId,q.level==="floor"?Ia(q.floorId):(we=q.level==="building"?q.buildingId:"",Ne="",vt=null,Bt=!1,se=!1),v==="project_config"&&(b=q.level==="floor"||q.level==="building"?q.level:"overview",zt="zones"),Kt=null;const Me=Q={nav:v,key:ra(q)};G();try{await Promise.all([Aa(),bn(),Et()])}catch(Ze){!_t&&Q===Me&&v===Me.nav&&ra($)===Me.key&&kt(Ze)}if(Q!==Me||(Q=void 0,_t||v!==Me.nav||ra($)!==Me.key))return;const te=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);G(),te&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function Bs(L){const q=CSS.escape(L);return`#catalog-panel [data-open-project="${q}"]:not([role]), #catalog-panel [data-pin="${q}"]`}function Wi(L,q){const Me=H.projects.find(te=>te.id===L);!Me||!t.updateProject||!d.updateProject||!i.scope.allowedProjectIds.includes(L)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(L)||(gt(),It.project=Me,It.catalogOrigin=q,un=Ks(Me),_n=!0,i.scope.canEditDeployment&&Bi("project",L),G(),It.deletion&&Rs())}function Wr(){const L=e.querySelector("[data-object-directory]");if(L){const r=ra($),m=N.get(r)??{mode:"cards",query:"",sort:"default"};N.set(r,m);const E=L.id==="catalog-panel";E?ue=Qc(e,L,Zs(ga()),m,t.projectMap,{remember:qs,open:T=>{H.projects.some(je=>je.id===T)&&Vi(_a({level:"project",projectId:T}))},edit:Wi,focusMarker:Ct&&m.mode==="map"?m.selectedId:void 0}):ad(L,m,qs),ce&&m.selectedId&&!Ct&&(Ct={selector:E?Bs(m.selectedId):`[data-directory-entry="${CSS.escape(m.selectedId)}"]:not([hidden]) .dep-project-card`,scrollTop:m.scrollTop}),ce=!1}const q=e.querySelector("[data-return-whole]");q&&(q.onclick=()=>st("building",!0));const Me=e.querySelector(".dep-building-photo");Me&&(Me.open=Jt===we,Me.ontoggle=()=>{Me.isConnected&&(Jt=Me.open?we:void 0)});const te=e.querySelector("[data-recorded-map]"),Ze=te&&H.projects.find(r=>r.id===Ae);te&&Ze&&t.projectMap&&(W=Gc(te,Ze,t.projectMap)),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{xe&&Ho(xe)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{xe&&Ho(xe,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",r=>{vn&&(r.currentTarget.disabled=!0,Fs(vn))}),e.querySelectorAll(".dep-action-popover").forEach(r=>{r.addEventListener("toggle",()=>{if(!r.matches(":popover-open"))return;const m=e.querySelector(`[popovertarget="${CSS.escape(r.id)}"]`);if(m){if(!CSS.supports("position-area","bottom span-left")){const E=m.getBoundingClientRect();r.style.left=Math.max(8,Math.min(E.right-r.offsetWidth,innerWidth-r.offsetWidth-8))+"px",r.style.top=(E.bottom+r.offsetHeight+8<innerHeight?E.bottom+4:Math.max(8,E.top-r.offsetHeight-4))+"px"}r.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const ft=we,bt=zi.get(ft)??{floorZoom:1,detail:!0};if(zi.set(ft,bt),Zo=Id(e,bt),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(hn){const r=hn.request;zn(r.kind,r.objectId,r.deviceIds,r.floorId,!0)}}),v==="project_config"&&b==="floor"){const r=H.floors.find(m=>m.id===Ne&&m.buildingId===we);r&&S.bind(e,r,Ri(r.id),async m=>{if(!t.saveFloorManagementBoundary||m.floorId!==Ne||v!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const E=await t.saveFloorManagementBoundary(m);return H={...H,floors:H.floors.map(T=>T.id===E.id?E:T)},v==="project_config"&&b==="floor"&&Ne===E.id&&G(),E}),r&&c.bind(e,Ps(r),{save:m=>{if(!t.upsertZone||v!=="project_config"||b!=="floor"||Ne!==m.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(m)},saved:m=>{H={...H,zones:H.zones.some(E=>E.id===m.id)?H.zones.map(E=>E.id===m.id?m:E):[...H.zones,m]},v==="project_config"&&b==="floor"&&Ne===m.floorId&&(ea(`已保存「${m.name}」的功能区轮廓。`),G(),e.querySelector("[data-zone-choice]")?.focus())},remove:Pi,reload:Zt})}Hi(e);const Qe=e.querySelector("[data-device-disclosure]");function Ge(r){fe=r,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(v.startsWith("device_")&&!r));const m=e.querySelector("#dep-device-children");m&&(m.hidden=!r),Qe?.setAttribute("aria-expanded",String(r)),Qe?.setAttribute("aria-label",r?"收起设备部署子菜单":"展开设备部署子菜单")}Qe?.addEventListener("click",()=>Ge(!fe)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ge(!0);const r=v.startsWith("device_")?v:"device_marking",m=e.querySelector(`.pacom-unified-rail [data-dep-nav="${r}"]`);r===v?m?.focus():m?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",r=>{gt(),Dn=r.currentTarget.dataset.pickTarget==="group"?"group":"device",G()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async r=>{r.preventDefault();const m=Dn,E=String(new FormData(r.currentTarget).get("target")??"");if(!m||!i.scope.canEditDeployment||!kn(ga()).some(je=>je.id===E))return;const T=$;gt(),Ia(E),Kt={nav:v,label:Un[v].title,scope:T,floorId:E},await Et(),G(),e.querySelector(m==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(r=>{r.onclick=async()=>{const m=r.dataset.deployFloor,E=$;H.floors.some(T=>T.id===m)&&(Ia(m),Kt={nav:v,label:"楼层列表",scope:E,floorId:m},await Et(),G(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.depNav??"project_config",E=!!r.closest(".pacom-unified-rail"),T=m==="connections"&&E;if(!(v===m&&E&&!T)){if(T&&(O=$,Xe=Kn($e,$,i.scope).some(hs)?"attention":"all",at="",$t=null),m.startsWith("device_")&&(fe=!0),vo(),Ft&&gt(),v=m,Bt=!1,se=!1,Qt=!1,ht=null,Pt=!1,Kt=null,St="",ba="",sa="",Ya=null,m==="project_config"){Fi(aa),await Zt();return}if((m==="acceptance"||m==="connections")&&($.level==="all-projects"?O=$:(O.level==="all-projects"||O.projectId!==Ae)&&(O=Xa(H,void 0,Ae)),$=O),$.level==="floor"?Ia($.floorId):(Ne="",we=$.level==="building"?$.buildingId:"",vt=null),No(),await Promise.all([Aa(),bn()]),await Et(),G(),E){const je=T&&Xe==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${m}"]`;e.querySelector(je)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Kt)return;const{nav:r,projectOrigin:m,scope:E,deviceId:T,floorId:je}=Kt;if(E&&($=Xa(H,E,Ae),(r==="connections"||r==="acceptance")&&(O=$),Ne=$.level==="floor"?$.floorId:"",we=$.level==="floor"||$.level==="building"?$.buildingId:"",$.level!=="all-projects"&&(Ae=$.projectId),Bt=!1,vt=null),Kt=null,v=r,St="",ba="",sa="",r==="project_config"){Fi(m),await Zt();return}await Aa(),r==="connections"&&await bn(),await Et(),G(),je&&e.querySelector(`[data-deploy-floor="${CSS.escape(je)}"], [data-matrix-floor="${CSS.escape(je)}"]`)?.focus(),T&&e.querySelector(`[data-open-scoped-device="${CSS.escape(T)}"], [data-topo-jump="${CSS.escape(T)}"], [data-matrix-device="${CSS.escape(T)}"]`)?.focus(),vt&&e.querySelector(`[data-topo-jump="${CSS.escape(vt)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{ba="",G()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),Pt=!Pt,G()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Pt=!1,pa=!pa,G()}),e.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(Ca=r.checked),r.dataset.batchAreaOpt==="roof"&&(Pa=r.checked),G()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{pa=!1,G()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget,E=m.dataset.applyBatchArea,T=Number(new FormData(m).get("batchStdArea")??0);if(!Number.isFinite(T)||T<=0)return;const je=ka(E).filter(Re=>Re.areaSqm?!1:Re.kind==="above"?!0:Re.kind==="below"?Ca:Re.kind==="roof"?Pa:!1);if(je.length===0){kt("当前勾选范围内没有空缺面积的楼层。"),G();return}try{for(const Re of je)await t.upsertFloor?.({id:Re.id,buildingId:Re.buildingId,kind:Re.kind,level:Re.level,name:Re.name,areaSqm:T});pa=!1,ea(`已为 ${je.length} 个楼层（${je.map(Re=>Re.name).slice(0,4).join("、")}${je.length>4?" 等":""}）批量填入面积 ${T} m²。`),await Zt()}catch(Re){kt(Re),G()}}),e.querySelectorAll("[data-drill-building]").forEach(r=>{const m=async()=>{const E=r.dataset.drillBuilding;if(!E)return;const T=H.buildings.find(je=>je.id===E);T&&(vo(),Ae=T.projectId,we=T.id,Ne="",vt=null,Bt=!1,se=!1,Pt=!1,mt="all",wt="",b="building",Ct={selector:"[data-project-location-current]",scrollTop:Nt.get(T.id)},No(),await Aa(),await Et(),G())};r.addEventListener("click",E=>{const T=E.target?.closest("button, label, input");T&&T!==r||m()}),r.addEventListener("keydown",E=>{!(r instanceof HTMLButtonElement)&&(E.key==="Enter"||E.key===" ")&&E.target===r&&(E.preventDefault(),m())})});function st(r,m=!1){m?(Jt=we,Ct={selector:".dep-building-photo summary",scrollTop:0}):(Jt=void 0,Ct=r==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Ne)}"]`,scrollTop:Nt.get(we)}:{selector:`[data-drill-building="${CSS.escape(we)}"]`,scrollTop:Nt.get(Ae)}),b=r,No(),Vt=null,Pt=!1,St="",sa="",Ya=null,G()}e.querySelectorAll("[data-proj-drill]").forEach(r=>{r.onclick=()=>st(r.dataset.projDrill??"overview")});const dt=async r=>{H.floors.some(m=>m.id===r&&m.buildingId===we)&&(vo(),Ia(r),b="floor",Ct={selector:"[data-rail-pick][aria-pressed=true]"},await Et(),G())};e.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",m=>{if(m.target?.closest("button, label, input, [data-stop-row]"))return;const E=r.dataset.drillFloor;E&&dt(E)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const E=r.dataset.drillFloorBtn;E&&dt(E).then(()=>{r.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{mt=r.dataset.floorListFilter??"all",G()})}),Va(e.querySelector("[data-floor-list-search]"),r=>{wt=r.currentTarget.value,G();const m=e.querySelector("[data-floor-list-search]");m&&(m.focus(),m.setSelectionRange(wt.length,wt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{zt=r.dataset.floorDetailTab??"zones",G()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async m=>{m.stopPropagation();const E=r.dataset.jumpFloorMarking,T=H.floors.find(je=>je.id===E&&je.buildingId===we);T&&(Kt={nav:"project_config",label:`${T.name} 配置`,projectOrigin:{level:"floor",projectId:Ae,buildingId:we,floorId:T.id}},Ia(T.id),v="device_marking",await Et(),G())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const m=r.currentTarget.dataset.jumpFloorConfig;m&&Ia(m),v="project_config",b=m?"floor":"overview",Kt=null,await Et(),G()}),e.querySelectorAll("dialog").forEach(r=>{r.addEventListener("cancel",m=>{m.target===r&&(m.preventDefault(),!It.saving&&(Oa?Oa=null:Oo(),G()))})}),e.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{It.saving||(Oo(),G())})}),e.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",m=>{m.target===r&&!It.saving&&(Oo(),G())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{oa&&Vr(oa.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{gt(),Mn=!0,un=Ks(),r.focus({preventScroll:!0}),G()})});const Mt=Ae;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Ae===Mt&&Wi(Mt)}),e.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{Ae!==Mt||!i.scope.canEditDeployment||!d.createBuilding||!H.projects.some(m=>m.id===Mt)||(gt(),Do=!0,G())})}),e.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation(),Pt=!1,gt(),Ka=r.dataset.editBuilding??null,It.building=H.buildings.find(E=>E.id===Ka),Ka&&Bi("building",Ka),r.focus({preventScroll:!0}),G(),Rs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{gt(),To=!0,G()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{gt(),Pt=!1,mn=!0,G()}),e.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{gt(),Po=!0,G()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{gt(),Yt={mode:"create",track:"mesh_auto",draftName:"",draftType:yi.mesh_auto[0],draftMemberIds:[]},G()}),e.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const m=Pe.find(E=>E.id===r.dataset.editGroup);m&&(gt(),Yt={mode:"edit",groupId:m.id,track:m.track,draftName:m.name,draftType:m.groupType,draftMemberIds:[...m.deviceIds]},G())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{Yt&&(Yt.draftName=r.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{Yt&&(Yt.draftType=r.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!Yt)return;const m=new Set(Yt.draftMemberIds);r.checked?m.add(r.value):m.delete(r.value),Yt.draftMemberIds=Array.from(m),Ot="",G()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!Yt)return;const m=r.currentTarget.value??"mesh_auto",E=yi[m],T=E.includes(Yt.draftType)?Yt.draftType:E[0],je=new Set((m==="mesh_auto"?P.filter(rn):P).map(Re=>Re.id));Yt={...Yt,track:m,draftType:T,draftMemberIds:Yt.draftMemberIds.filter(Re=>je.has(Re))},G()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{gt(),Qt=!1,ht=null,mo={mode:"create"};const r=$;Tn={projectId:r.level==="all-projects"?"":r.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:r.level==="building"||r.level==="floor"?r.buildingId:"",floorId:r.level==="floor"?r.floorId:""},G()}),e.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.editConn;m&&(gt(),ht=null,mo={mode:"edit",connectionId:m},G())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.openFreezeFloor??"";gt(),fo=m||Ne,gn=!0,G()})});const jt=e.querySelector("form.dep-object-form");jt&&Hr(jt),e.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.deleteProj,E=H.projects.find(T=>T.id===m);!m||!E||Go("project",m)||(oa={title:`删除项目「${E.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:m}},G())}),e.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.deleteBuilding,E=H.buildings.find(T=>T.id===m);!m||!E||Go("building",m)||(oa={title:`删除楼宇「${E.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:m}},G())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async m=>{m.stopPropagation(),Pt=!1;const E=r.dataset.fillMissingFloors;if(E)try{const T=await Br(E);ea(T>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Zt()}catch(T){kt(T),G()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget,E=m.dataset.createFloor,T=new FormData(m),je=String(T.get("fName")??"").trim().toUpperCase(),Re=String(T.get("fArea")??"").trim();if(js={name:je,area:Re},!je)return;const tt=Hn(je)??je;if(ka(E).some(da=>(Hn(da.name)??da.name.toUpperCase())===tt)){Ot=`楼层「${je}」已存在，请使用其他名称。`,G(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Tt=Qo(je),Wt=Tt>=999?"roof":Tt<0?"below":"above",Lt=Tt>=999?99:Tt||1;try{const da=await t.upsertFloor?.({buildingId:E,kind:Wt,level:Lt,name:je,areaSqm:Re?Number(Re):null});gt(),da&&(Ne=da.id),St=`已新增楼层「${je}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Zt()}catch(da){Ot=ca(da),G()}});const He=e.querySelector("[data-save-floor]");if(He&&d.spatial&&i.scope.canEditDeployment){const r=He.dataset.saveFloor,m=He.elements.namedItem("fName"),E=He.elements.namedItem("fArea"),T=l.get(r);T&&(m.value=T.name,E.value=T.area),He.addEventListener("input",()=>{l.set(r,{name:m.value,area:E.value})})}He?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget,E=m.dataset.saveFloor,T=H.floors.find(la=>la.id===E);if(!T||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(E))return;const je=l.get(E),Re=new FormData(m),tt=String(Re.get("fName")??"").trim()||T.name,xt=String(Re.get("fArea")??"").trim(),Tt=Hn(tt)??tt.toUpperCase();if(ka(T.buildingId).some(la=>la.id!==T.id&&(Hn(la.name)??la.name.toUpperCase())===Tt)){sa=`楼层「${tt}」已存在，请避免重复命名。`,G();return}const Lt=Qo(tt),da=Lt>=999?"roof":Lt<0?"below":"above",On=Lt>=999?99:Lt||T.level;try{await t.upsertFloor({id:T.id,buildingId:T.buildingId,kind:da,level:On,name:tt,areaSqm:xt?Number(xt):null}),l.get(E)===je&&l.delete(E),St=`已保存楼层「${tt}」属性。`,await Zt()}catch(la){kt(la),G()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.deleteFloor,E=H.floors.find(je=>je.id===m);if(!m||!E)return;const T=ds(m,H,i.scope,!!t.deleteFloor,K.get(m),Le[m]);if(T){kt(T),G();return}gt(),oa={title:`删除楼层「${E.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:m}},G()});async function rt(r,m){const E=H.floors.find(T=>T.id===r);if(E)try{const T=await cs(m,1800,.84);await t.upsertFloor?.({id:E.id,buildingId:E.buildingId,kind:E.kind,level:E.level,name:E.name,areaSqm:E.areaSqm,expectedPlanVersion:E.plan?.planVersion??0,planImageUrl:T}),ma?.floorId===E.id&&(ma=null),ea(`已更新「${E.name}」平面底图（${m.name}）。`),await Zt()}catch(T){kt(T),G()}}e.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const m=r.dataset.uploadFloor,E=r.files?.[0];m&&E&&rt(m,E)})});const ze=e.querySelector("[data-single-floor-drop]");ze&&i.scope.canEditDeployment&&d.spatial&&(ze.addEventListener("dragover",r=>{r.preventDefault(),ze.classList.add("is-drop-active")}),ze.addEventListener("dragleave",()=>{ze.classList.remove("is-drop-active")}),ze.addEventListener("drop",r=>{r.preventDefault(),ze.classList.remove("is-drop-active");const m=ze.dataset.singleFloorDrop,E=Array.from(r.dataTransfer?.files??[]).find(T=>T.type.startsWith("image/"));m&&E&&rt(m,E)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.clearFloorPlan,E=H.floors.find(T=>T.id===m);!m||!E||(gt(),oa={title:`清空「${E.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:m}},G())}),e.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const E=r.dataset.lbTitle??"平面底图预览",T=r.dataset.lbSrc??"";T&&(Oa={title:E,imageUrl:T},G())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Oa=null,G()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(Oa=null,G())});function qt(r,m){if(!r||m.length===0)return;const E=ka(r),T=new Map;E.forEach(je=>{const Re=Hn(je.name)??je.name.toUpperCase();T.set(Re,T.has(Re)?null:je)}),!fn&&(ha.push(...m.map(je=>{const Re=Hn(je.name),tt=Re?T.get(Re):void 0;return{id:crypto.randomUUID(),file:je,matchedFloorId:tt?.id??null,error:je.type&&!je.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Ot="",mn=!0,G())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const m=r.currentTarget;qt(m.dataset.batchUploadFloors??"",Array.from(m.files??[]))});const Dt=e.querySelector("[data-batch-dropzone]");Dt&&i.scope.canEditDeployment&&d.spatial&&(Dt.addEventListener("dragover",r=>{r.preventDefault(),ro||(ro=!0,Dt.style.borderColor="var(--pacom-accent-solid)",Dt.style.background="var(--pacom-accent-soft)")}),Dt.addEventListener("dragleave",()=>{ro=!1,Dt.style.borderColor="",Dt.style.background=""}),Dt.addEventListener("drop",r=>{r.preventDefault(),ro=!1;const m=Array.from(r.dataTransfer?.files??[]);qt(Dt.dataset.batchDropzone??"",m)})),e.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const m=ha.find(E=>E.id===r.dataset.batchOverrideFloor);m&&(m.matchedFloorId=r.value||null,G())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{ha=[],G()}),e.querySelectorAll("[data-remove-batch-file]").forEach(r=>{r.onclick=()=>{fn||(ha=ha.filter(m=>m.id!==r.dataset.removeBatchFile),G())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(fn||!i.scope.canEditDeployment||!t.upsertFloor)return;const r=ka(we);if(!Kl(ha,r).ready){Ot="请逐张选择不同的目标楼层，或移除不需要的文件。",G();return}const m=[...ha];fn=!0,Ot="",G();for(const E of m){const T=r.find(je=>je.id===E.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(T.id))throw new Error("当前账号无法更换该楼层图纸");const je=await cs(E.file,1800,.84);await t.upsertFloor({id:T.id,buildingId:T.buildingId,kind:T.kind,level:T.level,name:T.name,areaSqm:T.areaSqm,expectedPlanVersion:T.plan?.planVersion??0,planImageUrl:je}),ha=ha.filter(Re=>Re.id!==E.id),co.push(`${E.file.name} → ${T.name}`),ma?.floorId===T.id&&(ma=null)}catch(je){E.error=ca(je)}}fn=!1,ha.length?Ot="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(St=`已导入 ${co.length} 张底图：${co.join("、")}。`,gt()),await Zt(),mn||Mi()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const m=gr.find(T=>T.key===r.dataset.applyZoneTpl),E=H.floors.find(T=>T.id===r.dataset.tplFloor);if(!(!m||!E))try{for(const T of m.items)await t.upsertZone?.({floorId:E.id,name:`${E.name} ${T.suffix}`,category:T.category});St=`已按「${m.label}」模板为 ${E.name} 创建 ${m.items.length} 个功能区。`,await Zt()}catch(T){kt(T),G()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const m=r.currentTarget,E=m.dataset.attachDoc,T=m.files?.[0],je=H.floors.find(tt=>tt.id===E);if(!E||!T||!je||!t.attachFloorDoc)return;const Re=T.size>=1024*1024?`${(T.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(T.size/1024))} KB`;try{if(!T.size||T.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");jr(T.name,T.type);const tt=await br(T);if(_t||Ne!==E)return;await t.attachFloorDoc({floorId:E,name:T.name,category:gd(T.name),boundScope:`${je.name} ｜ 工程资料`,planVersion:je.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Re,fileUrl:tt,mimeType:T.type||void 0}),St=`已为 ${je.name} 关联文档「${T.name}」。`,await Et(),G()}catch(tt){kt(tt),G()}}),e.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const m=r.dataset.docCategory;if(!(!m||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(m,r.value),St=`已更新资料分类为「${r.value}」。`,await Et(),G()}catch(E){kt(E),G()}})}),e.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.delDoc,E=V.find(T=>T.id===m);!m||!E||(gt(),oa={title:`移除工程资料「${E.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:m}},G())})}),e.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",async()=>{const m=V.find(T=>T.id===r.dataset.previewDoc);if(!m)return;const E=X;try{const T=await Er(t,m);if(_t||E!==X||Ne!==m.floorId||!V.some(je=>je.id===m.id))return;T.type.startsWith("image/")&&!m.name.toLowerCase().endsWith(".dwg")?Oa={title:m.name,imageUrl:T.url}:(Lr(m.name,T.blob),St="已下载工程附件「"+m.name+"」。")}catch(T){if(_t||E!==X)return;kt(T)}G()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget.dataset.addZone,E=new FormData(r.currentTarget),T=String(E.get("zoneName")??"").trim(),je=String(E.get("zoneCat")??"office");if(T)try{await t.upsertZone?.({floorId:m,name:T,category:je}),St=`已添加功能区「${T}」。`,await Zt()}catch(Re){kt(Re),G()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const m=H.floors.find(T=>T.id===Ne),E=H.zones.find(T=>T.id===r.dataset.zoneListDraw&&T.floorId===Ne);!m||!E||!Ps(m).canWrite(E.id)||(c.open(m,E),G(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{Vt=r.dataset.editZone??null,G()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Vt=null,G()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const m=r.currentTarget,E=new FormData(m),T=String(E.get("zName")??"").trim(),je=String(E.get("zCat")??"office");if(T)try{await t.upsertZone?.({id:m.dataset.saveEditZone,floorId:m.dataset.zoneFloor,name:T,category:je,expectedRevision:H.zones.find(Re=>Re.id===m.dataset.saveEditZone)?.revision??0}),Vt=null,St=`已更新功能区「${T}」。`,await Zt()}catch(Re){kt(Re),G()}}),e.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.delZone,E=H.zones.find(T=>T.id===m);E&&Pi(E)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.openCopyZones??null;gt(),uo=m,Ba=new Set,G()})}),e.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.copyPreset,E=ka(we).filter(T=>T.id!==uo);m==="empty"?Ba=new Set(E.filter(T=>T.kind==="above"&&H.zones.filter(je=>je.floorId===T.id).length===0).map(T=>T.id)):m==="above"?Ba=new Set(E.filter(T=>T.kind==="above").map(T=>T.id)):Ba.clear(),G()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const m=r.dataset.copyTargetFloor;m&&(r.checked?Ba.add(m):Ba.delete(m),G())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const m=r.currentTarget.dataset.confirmCopyZones,E=Array.from(Ba);if(!(!m||E.length===0))try{const T=await t.copyZonesToFloors?.(m,E)??0;gt(),Ba.clear(),St=`已将当前层功能区复用至 ${E.length} 个目标楼层（共新增 ${T} 个功能区）。`,await Zt()}catch(T){kt(T),G()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.scrubberFloor;m&&(Ia(m),await Et(),G(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{ua=!0,G(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Xt=e.querySelector("[data-dep-canvas-search]");Xt?.addEventListener("focus",()=>{ua||(ua=!0,G(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Va(Xt,r=>{qa=r.currentTarget.value,ua=!0,G();const m=e.querySelector("[data-dep-canvas-search]");m&&(m.focus(),m.setSelectionRange(qa.length,qa.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{ua=!ua,G()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{ua=!1,G();const r=e.querySelector("[data-compact-search]");(r?.getClientRects().length?r:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{At=r.dataset.devFilter??"all",G()})}),e.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{Ra=r.dataset.brush??"device",G()})}),e.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.depZoom;m==="in"?ee=Math.min(2.6,Number((ee+.2).toFixed(2))):m==="out"?ee=Math.max(.6,Number((ee-.2).toFixed(2))):(ee=1,y=0,C=0),Wo()})});const Gt=e.querySelector('[data-role="dep-stage"]');if(Gt&&!se){let r=!1,m=0,E=0,T=0,je=0;Gt.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,m=tt.clientX,E=tt.clientY,T=y,je=C,Gt.classList.add("is-panning"),Gt.setPointerCapture?.(tt.pointerId))}),Gt.addEventListener("pointermove",tt=>{r&&(y=T+(tt.clientX-m),C=je+(tt.clientY-E),Wo())});const Re=()=>{r&&(r=!1,Gt.classList.remove("is-panning"))};Gt.addEventListener("pointerup",Re),Gt.addEventListener("pointercancel",Re),Gt.addEventListener("wheel",tt=>{tt.preventDefault();const xt=tt.deltaY<0?.12:-.12;ee=Math.max(.6,Math.min(2.6,Number((ee+xt).toFixed(2)))),Wo()},{passive:!1}),Gt.addEventListener("dblclick",tt=>{tt.target?.closest("button")||(ee=1,y=0,C=0,Wo())})}e.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",m=>{if(m.button!==0||se||Ra!=="device"||!i.scope.canEditDeployment)return;const E=e.querySelector('[data-role="deploy-plan"]');if(!E)return;const T=r.dataset.dragPin,je=r.style.left,Re=r.style.top,tt=m.clientX,xt=m.clientY;let Tt=!1,Wt=.5,Lt=.5;const da=ya=>{const wn=Math.hypot(ya.clientX-tt,ya.clientY-xt);if(!Tt&&wn<5)return;Tt=!0,r.classList.add("is-dragging");const Nn=E.getBoundingClientRect();Wt=Math.max(.02,Math.min(.98,(ya.clientX-Nn.left)/Nn.width)),Lt=Math.max(.02,Math.min(.98,(ya.clientY-Nn.top)/Nn.height)),r.style.left=`${(Wt*100).toFixed(2)}%`,r.style.top=`${(Lt*100).toFixed(2)}%`},On=()=>{Ro=void 0,window.removeEventListener("pointermove",da),window.removeEventListener("pointerup",Gi),window.removeEventListener("pointercancel",la),r.classList.remove("is-dragging")},la=()=>{On(),r.style.left=je,r.style.top=Re};Ro=la;const Gi=async()=>{if(On(),_t||!Tt)return;De=!0,window.setTimeout(()=>{De=!1},120);const ya=P.find(wn=>wn.id===T);if(ya){if(ya.planPoint&&Math.abs(ya.planPoint.x-Wt)<.001&&Math.abs(ya.planPoint.y-Lt)<.001){r.style.left=je,r.style.top=Re;return}try{const wn=H.floors.find(Nn=>Nn.id===Ne)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:ya.id,floorId:Ne,planVersion:wn,x:Wt,y:Lt,expectedVersion:ya.version}),ea(`已拖拽微调「${ya.name}」坐标（硬件绑定与物理复核保持不变）。`),await Et(),G()}catch(wn){r.style.left=je,r.style.top=Re,kt(wn),G()}}};window.addEventListener("pointermove",da),window.addEventListener("pointerup",Gi),window.addEventListener("pointercancel",la)})}),Va(e.querySelector("[data-list-search]"),r=>{Oe=r.currentTarget.value,G();const m=e.querySelector("[data-list-search]");m&&(m.focus(),m.setSelectionRange(Oe.length,Oe.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",r=>{Ke=r.currentTarget.value??"all",G()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{lt=r.currentTarget.value??"all",G()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Oe="",Ke="all",lt="all",G()}),e.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",async()=>{await Zt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.createDeploymentDevice)return;const m=new FormData(r.currentTarget),E=String(m.get("devName")??"").trim(),T=String(m.get("devPreset")??"sensor"),je=String(m.get("devZone")??"")||null,Re=bi.find(tt=>tt.key===T)??bi[0];if(!(!E||!Ne))try{const tt=await t.createDeploymentDevice({projectId:Ae,buildingId:we,floorId:Ne,logicalZoneId:je,name:E,category:Re.category,defaultProxy:Re.defaultProxy,defaultRelay:Re.defaultRelay});gt(),vt=tt.id,Bt=!0,na="binding",ie=!1;const xt=!!H.floors.find(Tt=>Tt.id===Ne)?.plan;se=v==="device_marking"&&xt,!xt&&v==="device_marking"&&(ua=!0),ea(se?`已新增「${E}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${E}」（待入网 ｜ 未标记，${Re.hint}）。`),await Et(),fa(P.find(Tt=>Tt.id===tt.id)),G()}catch(tt){Ot=ca(tt),G()}}),e.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",m=>{if(m.stopPropagation(),De)return;vt=r.dataset.pickDev??null,Bt=!0,na="binding",ie=!1;const E=P.find(T=>T.id===vt);fa(E),G()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",m=>{if(m.target?.closest("button"))return;vt=r.dataset.openDevDrawer??null,Bt=!0,na="binding",ie=!1;const E=P.find(T=>T.id===vt);fa(E),G()})}),e.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation(),zs="more",vt=r.dataset.openDevParams??null,Bt=!0,na="params",ie=!1;const E=P.find(T=>T.id===vt);fa(E),G()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async m=>{m.stopPropagation();const E=P.find(T=>T.id===r.dataset.quickVerifyDev);if(!(!E||!E.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:E.id,gatewayId:E.hardwareBinding.gatewayId,protocol:E.hardwareBinding.protocol,networkAddress:E.hardwareBinding.networkAddress,portOrChannel:E.hardwareBinding.portOrChannel,modbusUnitId:E.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:E.version}),St=`已完成「${E.name}」现场物理安装一键复核。`,await Et(),vt===E.id&&fa(P.find(T=>T.id===E.id)),G()}catch(T){kt(T),G()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{ie=!ie,G()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.updateDeploymentDevice)return;const m=r.currentTarget,E=m.dataset.saveDevMeta,T=new FormData(m),je=String(T.get("editDevName")??"").trim(),Re=String(T.get("editDevZone")??"")||null;if(je)try{await t.updateDeploymentDevice(E,{name:je,logicalZoneId:Re}),ie=!1,St=`已更新设备基础信息「${je}」。`,await Et(),G()}catch(tt){kt(tt),G()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.delDev,E=P.find(T=>T.id===m);!m||!E||(gt(),oa={title:`删除设备「${E.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:m}},G())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const m=r.currentTarget.dataset.openPlanSwapReview??Ne;gt(),Bo=m,G()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const m=r.currentTarget.dataset.clearPlanAlert;if(!(!m||!t.clearPlanChangeAlert))try{const E=B[m];if(!E||m!==Ne)return;await t.clearPlanChangeAlert(m,{expectedPlanVersion:E.currentVersion,devices:P.filter(T=>T.floorId===m&&T.planPoint).map(T=>({deviceId:T.id,version:T.version})),lightMarkers:ae.filter(T=>T.floorId===m).map(({id:T,x:je,y:Re})=>({id:T,x:je,y:Re}))}),await Et(),delete B[m],gt(),ea("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),G()}catch(E){kt(E),G()}}),e.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{na=r.dataset.drawerTab??"binding",G()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",Ni),e.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{v!=="device_marking"?(v="device_marking",se=!0):se=!se,G()})}),e.querySelectorAll("[data-binding-field]").forEach(r=>{const m=()=>{const E=P.find(je=>je.id===vt);if(!E||((!Y||Y.deviceId!==E.id)&&fa(E),!Y))return;const T=r.dataset.bindingField;if(T==="protocol"?Y.protocol=r.value:T==="gatewayId"?Y.gatewayId=r.value:T==="networkAddress"?Y.networkAddress=r.value:T==="portOrChannel"?Y.portOrChannel=r.value:T==="modbusUnitId"&&(Y.modbusUnitId=r.value),T==="protocol"){const je=e.querySelector("[data-modbus-unit]");je&&(je.hidden=!r.value.startsWith("modbus_"))}Se.set(E.id,{draft:{...Y},version:Se.get(E.id)?.version??E.version})};r.addEventListener("input",m),r.addEventListener("change",m)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=P.find(m=>m.id===vt);r&&((!Y||Y.deviceId!==r.id)&&fa(r),Y&&(Y.physicalInstalled=!Y.physicalInstalled,Se.set(r.id,{draft:{...Y},version:Se.get(r.id)?.version??r.version})),G())}),e.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const E=P.find(T=>T.id===r.dataset.pingDev);E&&zn("identify",E.id,[E.id],E.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!t.addLightMarker)return;const m=r.currentTarget.dataset.addLightMarker,E=ae.filter(T=>T.deviceId===m).length+1;try{await t.addLightMarker({deviceId:m,floorId:Ne,channel:`回路 ${E}`,label:`照明点位 ${E}`,x:Math.min(.86,.35+E*.1),y:.42}),Ra="light_marker",ea(`已新增「回路 ${E}」可视化灯点。`),await Et(),G()}catch(T){kt(T),G()}}),e.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const m=r.dataset.delLightMarker;if(m)try{await t.deleteLightMarker(m),await Et(),G()}catch(E){kt(E),G()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const m=r.dataset.meshDev,E=r.dataset.toggleMeshRole,T=le[m]??{proxy:!1,relay:!1,meshUuid:vr(Ne)};try{await t.updateMeshRole(m,Ne,{[E]:!T[E]}),ma?.floorId===Ne&&(ma=null),ea(`已更新节点 ${E.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Et(),G()}catch(je){kt(je),G()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(De)return;const m=P.find(Re=>Re.id===vt),E=r.currentTarget.getBoundingClientRect(),T=Math.max(.02,Math.min(.98,(r.clientX-E.left)/E.width)),je=Math.max(.02,Math.min(.98,(r.clientY-E.top)/E.height));if(se&&m){try{const Re=H.floors.find(tt=>tt.id===Ne)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:m.id,floorId:Ne,planVersion:Re,x:T,y:je,expectedVersion:m.version}),se=!1,ea(`已更新「${m.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Et(),G()}catch(Re){kt(Re),G()}return}if(Ra==="light_marker"&&m?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Re=ae.filter(tt=>tt.deviceId===m.id).length+1;try{await t.addLightMarker({deviceId:m.id,floorId:Ne,channel:`回路 ${Re}`,label:`灯点 ${Re}`,x:Number(T.toFixed(4)),y:Number(je.toFixed(4))}),ea(`已为「${m.name}」布置「回路 ${Re}」可视化灯点。`),await Et(),G()}catch(tt){kt(tt),G()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const r=vt;r&&(Se.delete(r),await Et(),fa(P.find(m=>m.id===r)),G(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const m=P.find(tt=>tt.id===vt);if(!m)return;const E=new FormData(r.currentTarget),T=String(E.get("gatewayId")??"").trim(),je=String(E.get("networkAddress")??"").trim(),Re=String(E.get("portOrChannel")??"").trim();if(m.category!=="gateway"&&!T){sa="请先为本层登记并选择所属上游网关，再保存硬件绑定。",G();return}if(!je){sa="请填写设备网络地址或通信主题后再保存硬件绑定。",G();return}try{await t.updateDeviceHardwareBinding({deviceId:m.id,gatewayId:m.category==="gateway"?m.id:T,protocol:String(E.get("protocol")),networkAddress:je,portOrChannel:Re,modbusUnitId:String(E.get("protocol")).startsWith("modbus_")&&E.get("modbusUnitId")?Number(E.get("modbusUnitId")):void 0,physicalInstalled:Y?.deviceId===m.id?Y.physicalInstalled:m.physicalInstalled,expectedVersion:Se.get(m.id)?.version??m.version}),Se.delete(m.id),sa="",ma?.floorId===Ne&&(ma=null),ea(`已保存「${m.name}」硬件绑定与物理复核状态。`),await Et(),vt===m.id&&fa(P.find(tt=>tt.id===m.id)),G()}catch(tt){kt(tt),G()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Et(),G()});const va=e.querySelector("[data-save-dev-params]");if(va){const r=va.dataset.saveDevParams,m=P.find(je=>je.id===r),E=I.get(r),T=va.querySelector("[type=submit]");if(m&&E?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const je=t.saveDeviceParams.bind(t);va.addEventListener("input",()=>{T.disabled=ne.has(r)||!Sl(va,m,E.values)}),va.addEventListener("submit",async Re=>{Re.preventDefault();const tt=Sl(va,m,E.values);if(!(!tt||ne.has(r)||!i.scope.canEditDeployment||Ne!==m.floorId||I.get(r)!==E)){T.disabled=!0,ne.add(r);try{if(await je(r,m.floorId,tt,E.signature),_t||Ne!==m.floorId)return;ma?.floorId===m.floorId&&(ma=null),ea("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Et()}catch(xt){!_t&&Ne===m.floorId&&(I.set(r,{state:"error",message:"参数未确认保存，请重新读取。"+ca(xt)}),kt(xt))}finally{ne.delete(r),!_t&&Ne===m.floorId&&G()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=P.find(m=>m.id===vt);r&&_i(r)}),e.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const E=P.find(T=>T.id===r.dataset.fttDev);E&&_i(E)})}),e.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void Di(Ne))}),e.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.floorFtt;m&&Di(m)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ma=null,G()}),e.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>zr())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Yt)return;const r=P.filter(E=>rn(E)&&(E.category==="lighting"||E.category==="sensor")).map(E=>E.id),m=new Set([...Yt.draftMemberIds,...r]);Yt.draftMemberIds=Array.from(m),Ot="",G()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertDeviceGroup)return;const m=r.currentTarget,E=m.dataset.saveGroup||void 0,T=new FormData(m),je=String(T.get("gName")??"").trim(),Re=T.get("gTrack")??"mesh_auto",tt=String(T.get("gType")??"灯光联动组"),xt=Array.from(new Set(T.getAll("gMemberIds").map(Wt=>String(Wt)).filter(Boolean)));if(!je)return;const Tt=xt.map(Wt=>P.find(Lt=>Lt.id===Wt)).filter(Wt=>!!(Wt&&Wt.category!=="gateway"));if(Re==="mesh_auto"&&tt.includes("灯")&&!Tt.some(Wt=>Wt.category==="lighting")){Ot="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",G();return}if(Tt.length===0){Ot="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",G();return}try{await t.upsertDeviceGroup({id:E,track:Re,groupType:tt,name:je,floorId:Ne,includesAdapter:Re==="mesh_auto",deviceIds:xt}),gt(),ea(`${E?"已更新":"已新建"}${Re==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${je}」（${xt.length} 台成员）。`),await Et(),G()}catch(Wt){Ot=ca(Wt),G()}}),e.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.delGroup,E=Pe.find(T=>T.id===m);!m||!E||(gt(),oa={title:`删除设备分组「${E.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:m}},G())})}),e.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const m=Pe.find(T=>T.id===r.dataset.testGroup);if(!m)return;const E=P.filter(T=>m.deviceIds.includes(T.id)&&T.category!=="gateway");E.length&&zn("group_test",m.id,E.map(T=>T.id),Ne)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Rr()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{ot=[],G()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Ne){kt("当前未选中可同步的楼层或后端同步接口未就绪。"),G();return}const r=Ne;if(!i.scope.canEditDeployment||!en(H,i.scope,r)||Z.has(r))return;const m=x[r]??J;Z.add(r),G();try{const E=await t.syncEdgeGateway(r);if(_t)return;x[r]=E;const T=m.dirty||E.version!==m.version;T&&(delete A[r],ma?.floorId===r&&(ma=null)),Ne===r&&(J=E,v==="device_network"&&ea(T?`已同步边缘基线 v${E.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${E.version}。`))}catch(E){!_t&&Ne===r&&kt(E,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{Z.delete(r),!_t&&Ne===r&&G()}}),e.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{yt=r.dataset.topoMode??"mesh",G()})}),e.querySelectorAll("[data-inventory-view]").forEach(r=>{r.onclick=()=>{U=r.dataset.inventoryView==="topology"?"topology":"list",G(),e.querySelector(`[data-inventory-view="${U}"]`)?.focus()}});const Ma=e.querySelector("[data-group-search]");Va(Ma,r=>{pe=r.currentTarget.value,G(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(r=>{r.onclick=()=>{be=r.dataset.selectGroup??null,G(),e.querySelector(`[data-select-group="${CSS.escape(be??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(r=>{r.onclick=()=>{zs="binding",vt=r.dataset.viewBinding??null,Bt=!0,na="binding",fa(P.find(m=>m.id===vt)),G()}});async function Ko(r,m){const E=[...K.values()].flat().find(Re=>Re.id===r);if(!E||!i.scope.allowedFloorIds.includes(E.floorId))return;const T=$,je=v;v=m,Ia(E.floorId),await Et(),!(Ne!==E.floorId||!P.some(Re=>Re.id===r))&&(vt=r,Bt=!0,na="binding",Kt={nav:je,label:Un[je].title,scope:T,deviceId:r},fa(E),G(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(r=>{r.onclick=()=>{Ko(r.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{if($.level!=="floor"){Ko(r.dataset.topoJump,"device_marking");return}vt=r.dataset.topoJump??null,Bt=!0,na="binding",ie=!1,Kt={nav:v,label:Un[v].title},v="device_marking";const m=P.find(E=>E.id===vt);fa(m),G()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async r=>{r.currentTarget.disabled=!0,await bn(),G(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",r=>{$t=r.currentTarget.dataset.inspectConnection??null,Xe="attention",at="",G(),$t&&e.querySelector(`[data-select-topo-conn="${CSS.escape($t)}"],[data-expand-conn="${CSS.escape($t)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),Qt=!Qt,ht=null,G()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",m=>{m.stopPropagation();const E=r.dataset.toggleConnRowMenu??null;ht=ht===E?null:E,Qt=!1,G()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{$t=r.dataset.selectTopoConn??null,G()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.connJumpDev??null,E=r.dataset.connJumpFloor??"",T=$;E&&Ia(E),vt=m,Bt=!0,na="binding",Kt={nav:"connections",label:"系统接入",scope:T},v="device_list",await Et(),fa(P.find(je=>je.id===m)),G()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Qt=!1,gt(),oa={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:Ae}},G()}),e.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{he=r.dataset.connView??"list",G()})}),Va(e.querySelector("[data-conn-search]"),r=>{at=r.currentTarget.value,G();const m=e.querySelector("[data-conn-search]");m&&(m.focus(),m.setSelectionRange(at.length,at.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{Xe=r.currentTarget.value??"all",G()}),e.querySelector("[data-conn-project]")?.addEventListener("change",r=>{const m=r.currentTarget.value,E=e.querySelector("[data-save-conn]"),T=new FormData(E);Tn={projectId:m,buildingId:"",floorId:"",name:String(T.get("cName")??""),protocol:String(T.get("cProto")??"bacnet_ip"),endpoint:String(T.get("cEndpoint")??"")},G(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const m=r.currentTarget.value,E=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!E)return;if(!m){E.disabled=!0,E.innerHTML='<option value="">全项目不限楼层</option>';return}E.disabled=!1;const T=ka(m);E.innerHTML=`<option value="">整栋 / 不限楼层</option>${T.map(je=>`<option value="${o(je.id)}">${o(je.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertConnection)return;const m=r.currentTarget,E=m.dataset.saveConn||void 0,T=new FormData(m),je=String(T.get("cName")??"").trim(),Re=String(T.get("cProto")??"bacnet_ip"),tt=String(T.get("cEndpoint")??"").trim(),xt=String(T.get("cBuilding")??"").trim(),Tt=String(T.get("cFloor")??"").trim(),Wt=$e.find(Lt=>Lt.id===E)?.projectId??String(T.get("cProject")??Tn?.projectId??"");if(Tn={projectId:Wt,name:je,buildingId:xt,floorId:Tt,protocol:Re,endpoint:tt},!je||!tt||!H.projects.some(Lt=>Lt.id===Wt)||xt&&!H.buildings.some(Lt=>Lt.id===xt&&Lt.projectId===Wt)||Tt&&!H.floors.some(Lt=>Lt.id===Tt&&Lt.buildingId===xt)){Ot="请选择有效的项目和服务范围。",G();return}try{const Lt=await t.upsertConnection({id:E,projectId:Wt,buildingId:xt,floorId:Tt,name:je,protocol:Re,endpoint:tt});gt(),sa="";const da=Kn([Lt],$,i.scope).length>0;if(St=`已保存通道「${je}」。${rs[Lt.status]?.label??""}`,da)at="",Xe="all",$t=Lt.id;else{const On=[H.projects.find(la=>la.id===Lt.projectId)?.name,H.buildings.find(la=>la.id===Lt.buildingId)?.name,H.floors.find(la=>la.id===Lt.floorId)?.name].filter(Boolean).join(" / ");St+=` · 归属 ${On}，超出当前查看范围。`}await bn(),G(),da&&e.querySelector(`[data-expand-conn="${CSS.escape(Lt.id)}"],[data-select-topo-conn="${CSS.escape(Lt.id)}"]`)?.focus()}catch(Lt){Ot=ca(Lt),G(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.delConn,E=$e.find(T=>T.id===m);!m||!E||(gt(),ht=null,oa={title:`删除接入通道「${E.name}」`,body:`删除后将停止对端点 ${E.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:m}},G())})}),e.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const m=r.dataset.expandConn??null;$t=$t===m?null:m,G()})}),e.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const m=$e.find(E=>E.id===r.dataset.pingConn);m&&zn("connection_probe",m.id,[],m.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.endpointVal??"",E=r.dataset.copyEndpoint??null;ht=null;try{await navigator.clipboard.writeText(m),Ht=E,St=`已复制接入端点：${m}`,G(),window.setTimeout(()=>{Ht=null,G()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{Ai=r.dataset.accFilter??"all",G()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.toggleDeferFloor,E=r.dataset.deferNext==="1";if(!(!m||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!en(H,i.scope,m)||ve.has(m))){ve.add(m);try{const T=await t.toggleFloorDeferred(m,E);if(_t)return;if(T.includes(m)!==E)throw new Error("本期范围未确认，请重新读取。");if(E?de.add(m):de.delete(m),delete Ee[m],await Aa(),_t)return;const je=H.floors.find(Re=>Re.id===m)?.name??m;St=E?`已将「${je}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${je}」恢复纳入本期交付范围。`,G()}catch(T){kt(T),G()}finally{ve.delete(m)}}})});async function Os(r){const m={batch:r,meta:null};Ft=m,G();try{if(!en(H,i.scope,r.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const E=await t.getDeliverySnapshotMeta(r.id);if(E&&(E.batchId!==r.id||E.floorId!==r.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");m.meta=E??{batchId:r.id,floorId:r.floorId,floorName:H.floors.find(T=>T.id===r.floorId)?.name??r.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(E){m.error="交付证据读取失败。"+ca(E)}!_t&&Ft===m&&G()}e.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.onclick=()=>{const m=Ie.find(E=>E.id===r.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(E.floorId));m&&(gt(),Os(m))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Ft&&Os(Ft.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const m=r.currentTarget,E=m.dataset.signOffDelivery,T=new FormData(m),je=String(T.get("signRecipient")??"").trim(),Re=String(T.get("signNote")??"").trim();if(!je){Ot="请填写接收方签收人姓名与部门后再确认签收。",G();return}if(Pn.has(E))return;const tt=Ft;Pn.add(E);try{const xt=Ft?.meta;if(!xt||xt.batchId!==E||!xt.configSignature||!Ft||!sn(ga(),Ft.batch,xt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Tt=await t.signOffDeliveryBatch(E,je,Re,xt.configSignature);if(Tt.id!==E||Tt.floorId!==xt.floorId||Tt.versionTag!==tt?.batch.versionTag||Tt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Aa(),_t||Ft!==tt)return;Ot="",ea(`交付基线 ${Tt.versionTag} 已由「${je}」正式签收交付（状态：已交付）。`),await Os(Tt)}catch(xt){!_t&&Ft===tt&&(Ot=ca(xt),G())}finally{Pn.delete(E)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Rn=!Rn,Ot="",G(),Rn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Rn=!1,go="",Ot="",G()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{go=r.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const m=r.currentTarget,E=m.dataset.confirmRejectDelivery,T=String(new FormData(m).get("rejectReason")??"").trim();if(go=T,!T){Ot="请填写具体退回整改原因后再确认退回。",G(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Pn.has(E))return;const je=Ft;Pn.add(E);try{if(!Ft?.meta||!sn(ga(),Ft.batch,Ft.meta).canSignOff||Ft.batch.id!==E||Ft.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(m.inert)return;m.inert=!0;const Re=Ft.batch,tt=Ft.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const xt=await t.rejectDeliveryBatch(E,T,tt);if(xt.id!==Re.id||xt.floorId!==Re.floorId||xt.projectId!==Re.projectId||xt.versionTag!==Re.versionTag||xt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Aa(),_t||Ft!==je)return;gt(),ea(`基线 ${xt.versionTag} 已退回整改（原因：${T}）。`),G()}catch(Re){!_t&&Ft===je&&(Ot=ca(Re),G())}finally{Pn.delete(E)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Ft?.meta&&Or(Ft.batch,Ft.meta)}),e.querySelectorAll("[data-progress-view]").forEach(r=>r.onclick=()=>{pn=r.dataset.progressView==="history"?"history":"checks",G(),e.querySelector(`[data-progress-view="${pn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const m=r.dataset.matrixFloor,E=r.dataset.matrixNav??"device_marking",T=r.dataset.matrixOffline==="1",je=$;gt(),v=E,m&&Ia(m),Kt={nav:"acceptance",label:"配置进度",scope:je,deviceId:r.dataset.matrixDevice,floorId:m},vt=r.dataset.matrixDevice||null,Bt=!!vt,vt&&(na="binding"),E==="project_config"&&(b=m?"floor":"overview"),E==="device_list"&&T&&(Ke="offline"),await Et(),G()})});const $n=e.querySelector("[data-confirm-freeze]");$n?.querySelector("[name=freezeNote]")?.addEventListener("input",r=>{Ls=r.currentTarget.value});async function Zi(r){const m=$n?.dataset.confirmFreeze;if(!$n||!m||!i.scope.canEditDeployment||!en(H,i.scope,m)||zo.has(m))return;const E=Es,T=()=>!_t&&E===Es&&gn&&m===fo,je=String(new FormData($n).get("freezeNote")??"").trim();zo.add(m),$n.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Re=>{Re.disabled=!0});try{let Re;if(r){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Re=await t.saveDeliveryStageSnapshot(m,je||"阶段性施工留档")}else{const tt=Ee[m];if(!tt||!oo(ga(),m).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Re=await t.freezeDeliveryBatch(m,je||"全层自检通过，正式交付冻结",tt)}if(_t)return;T()&&(gt(),ea(r?`已保存阶段留档 ${Re.versionTag}（已核验 ${Re.verifiedCount}/${Re.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Re.versionTag}（核验 ${Re.verifiedCount}/${Re.deviceCount}），可在下方记录中执行「去签收」。`)),v==="acceptance"&&!gn&&await Aa()}catch(Re){T()&&(Ot=ca(Re))}finally{zo.delete(m),!_t&&(!gn||fo===m)&&G()}}$n?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Zi(!0)}),$n?.addEventListener("submit",r=>{r.preventDefault(),Zi(!1)})}return xe?await Ho(xe):await Zt(),document.addEventListener("keydown",_s),document.addEventListener("click",Vo),ut&&(sa="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",G()),()=>{_t=!0,ue?.(),ue=void 0,W?.(),X+=1,Uo+=1,Ms+=1,document.removeEventListener("keydown",_s),document.removeEventListener("click",Vo),It=Xs(),Fn?.abort(),Ro?.(),Zo?.(),f.destroy()}}const El="pacom.web.home.list-width",Ll=400,Zn=320,op=12;function sp(){let e=Ll;try{const a=ia.persistent.getItem(El),n=Number(a);Number.isFinite(n)&&n>=Zn&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=Ll,d=e;const f=p=>{d=Math.max(Zn,Math.min(i,Math.round(p))),n.style.setProperty("--home-list-width",d+"px"),s.setAttribute("aria-valuenow",String(d)),s.setAttribute("aria-valuetext",d+" 像素")},S=()=>{const p=n.clientWidth;i=Math.max(Zn,Math.floor(Math.min(p*.7,p-Zn-op))),s.setAttribute("aria-valuemin",String(Zn)),s.setAttribute("aria-valuemax",String(i)),f(l?d:e)};function c(){e=d;try{ia.persistent.setItem(El,String(e))}catch{}}S(),t=new ResizeObserver(S),t.observe(n),s.addEventListener("pointerdown",p=>{p.button!==0||!p.isPrimary||(l={id:p.pointerId,initial:d,offset:p.clientX-n.getBoundingClientRect().left-d},s.setPointerCapture(p.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",p=>{p.pointerId===l?.id&&f(p.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",p=>{p.pointerId===l?.id&&(f(p.clientX-n.getBoundingClientRect().left-l.offset),d!==l.initial&&c(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),f(e)}),s.addEventListener("keydown",p=>{if(p.altKey||p.ctrlKey||p.metaKey)return;const h=p.shiftKey?32:16,w={ArrowLeft:d-h,ArrowRight:d+h,Home:Zn,End:i};if(!Object.hasOwn(w,p.key))return;p.preventDefault();const g=d;f(w[p.key]),d!==g&&c()})}}}function Cl(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function ip(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function us(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function ja(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function ql(e){const t=ip(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=us(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const Al={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},lp={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},rp=qe("chevron-down",12);function Fe(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ml(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function cp(e,t,a){const n=Za(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,d=Y=>a.scope.allowedFloorIds.includes(Y),f=n.floors.filter(Y=>d(Y.id)),S=i||n.projects.length<=1&&n.buildings.length<=1&&f.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",c=S!=="floors-only",p=S==="floors-only"&&f.length<=1;let h=Ga(),w="devices";const g=sp(),j=io();let v=!1,u="",b="all",$="all";const M=new URLSearchParams(window.location.hash.split("?")[1]??"");M.get("scope")==="all"&&(h={level:"all-projects"});const Q=f.find(Y=>Y.id===M.get("floor")),N=n.buildings.find(Y=>Y.id===(Q?.buildingId??M.get("building"))),ce=n.projects.find(Y=>Y.id===M.get("project"));ce&&(h={level:"project",projectId:ce.id}),N&&(h={level:"building",projectId:N.projectId,buildingId:N.id}),Q&&N&&(h={level:"floor",projectId:N.projectId,buildingId:N.id,floorId:Q.id});const ue=M.get("device"),W=M.get("zone");let oe=ue,fe=!!ue,Ue,ye=ue||Q&&!W?"canvas":"list",xe="control",_e="",We=!1,Te="today",H="devices";const F=t.mode==="demo",z=new Set,P=new Set;let K=[],ke=[],Le=[],Je=[],ae=null,le=null,Ye=null,J=null,x=[],I=0,Z="",ne=!1,ve="",Pe="",V=!1,$e=0;const me=new Map,Ie=new Map;let ge=[],Ee=[];function B(Y){const Se=D(Y,K,ge,Ee);ke=Se.alarms,Le=Se.orders}const A={devices:new Set,alarms:new Set,orders:new Set};function de(Y,Se){const ie=A[Y].size;if(!ie)return String(Se);const se=Be(h).length;return ie>=se?"暂无数据":`${Se}（已读 ${se-ie}/${se} 层）`}function D(Y,Se,ie,se){return wi(Y,a.scope,Se,ie,se)}let X=1,De=0,it=0,et=!1,nt=null,k=!1;function _(Y,Se){const ie=Sa(Y);return ie.status==="forbidden"?`当前账号无权查看${Se}（403）`:`${Se}加载失败：${ie.detail}`}function R(Y,Se){if(Se<=1)return{left:50,top:48};if(Se===2)return Y===0?{left:56,top:44}:{left:34,top:60};const ie=Math.min(3,Math.ceil(Math.sqrt(Se))),se=Math.ceil(Se/ie),ee=Y%ie,y=Math.floor(Y/ie),C=ie===1?50:20+60/(ie-1)*ee,U=se===1?48:24+52/(se-1)*y;return{left:Math.round(C),top:Math.round(U)}}function O(){return n.zones.filter(Y=>!(h.level==="floor"&&Y.floorId!==h.floorId||i&&!i.includes(Y.id)))}function re(Y){return[...n.floors.filter(ie=>ie.buildingId!==Y?!1:S==="floors-only"?a.scope.allowedFloorIds.includes(ie.id):!0)].sort((ie,se)=>Ml(se.name)-Ml(ie.name))}function Ce(Y){const Se=re(Y),ie=Se.filter(y=>y.kind==="above").sort((y,C)=>y.level-C.level),se=ie.find(y=>!!y.plan),ee=ie.find(y=>y.level===1)??ie[0];return se??ee??Se.find(y=>!!y.plan)??Se[0]??null}function Be(Y){if(Y.level==="floor")return f.filter(Se=>Se.id===Y.floorId);if(Y.level==="building")return re(Y.buildingId).filter(Se=>d(Se.id));if(Y.level==="project"){const Se=new Set(n.buildings.filter(ie=>ie.projectId===Y.projectId).map(ie=>ie.id));return f.filter(ie=>Se.has(ie.buildingId))}return f}function Ve(Y){if(Y.level==="all-projects")return"全部项目";const Se=n.projects.find(ee=>ee.id===Y.projectId);if(Y.level==="project")return Se?.name??"当前项目";const ie=n.buildings.find(ee=>ee.id===Y.buildingId);if(Y.level==="building")return[Se?.name,ie?.name].filter(Boolean).join(" ")||"当前楼宇";const se=n.floors.find(ee=>ee.id===Y.floorId);return[Se?.name,ie?.name,se?.name].filter(Boolean).join(" ")||"当前楼层"}function ct(Y){const Se=new Set(re(Y).map(ie=>ie.id));return ke.some(ie=>Se.has(ie.floorId)&&ie.status==="active")}function ut(Y){return ke.some(Se=>Se.floorId===Y&&Se.status==="active")}function Ae(Y){const Se=n.projects[0];if(!Se)return{level:"all-projects"};let ie=Y;if(ie.level==="floor"){const se=ie.floorId,ee=n.floors.find(C=>C.id===se&&d(C.id)),y=ee?n.buildings.find(C=>C.id===ee.buildingId):null;ee&&y?ie={level:"floor",projectId:y.projectId,buildingId:y.id,floorId:ee.id}:ie={level:"all-projects"}}else if(ie.level==="building"){const se=ie.buildingId,ee=n.buildings.find(y=>y.id===se);ee?ie={level:"building",projectId:ee.projectId,buildingId:ee.id}:ie={level:"all-projects"}}else if(ie.level==="project"){const se=ie.projectId;n.projects.find(y=>y.id===se)||(ie={level:"all-projects"})}if(Y.level!=="all-projects"&&ie.level==="all-projects"&&n.projects.length===1){const se=S==="floors-only"?f[0]:void 0;return se?{level:"floor",projectId:Se.id,buildingId:se.buildingId,floorId:se.id}:{level:"project",projectId:Se.id}}return ie}async function we(Y,Se="navigation"){const ie=Se==="initial";Se!=="picker"&&(v=!1);const se=++I;if(n.projects.length===0){h={level:"all-projects"},_a(h),K=[],ke=[],Le=[],Je=[],le=null,Ye=null,J=null,x=[],At();return}const ee=Ae(Y),[y,C=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ie&&typeof history<"u"&&y==="home"){const U=Cl(h),pe=Cl(ee);if(U!==pe){const be=new URLSearchParams(C);if(!["scope","project","building","floor"].some(Oe=>be.has(Oe))){for(const[Oe,Ke]of new URLSearchParams(U.slice(U.indexOf("?")+1)))be.set(Oe,Ke);history.replaceState(history.state,"","#home?"+be)}history.pushState(history.state,"",pe)}}if(u="",b="all",Ue=void 0,Z="",V=!1,et=!1,ae=null,me.clear(),ge=[],Ee=[],ve="",Pe="",Object.values(A).forEach(U=>U.clear()),K=[],ke=[],Le=[],oe=ie?ue:null,fe=!1,ne=!0,h=ee,_a(ee),le=null,Ye=null,J=null,x=[],Je=[],_e="",$=ie&&W?W:"all",We=!1,P.clear(),X=1,De=0,it=0,nt&&(nt(),nt=null),At(),h.level==="floor"){const U=h.floorId,[pe,be,Oe,Ke]=await Promise.allSettled([t.getFloorDevices(U),t.listAlarms(U),t.listWorkOrders(U),t.listFloorDocs?t.listFloorDocs(U):Promise.resolve([])]);if(k||se!==I||h.level!=="floor"||h.floorId!==U)return;pe.status==="fulfilled"?(K=La(pe.value,U,a.scope),Z=U):(K=[],oe=null,fe=!1,A.devices.add(U),le=_(pe.reason,"该楼层设备")),be.status==="fulfilled"?ge=be.value:(ke=[],A.alarms.add(U),Ye=_(be.reason,"该楼层告警")),Oe.status==="fulfilled"?Ee=Oe.value:(Le=[],A.orders.add(U),J=_(Oe.reason,"该楼层工单")),B(U),i&&pe.status==="rejected"&&(A.alarms.add(U),A.orders.add(U)),Je=Ke.status==="fulfilled"?Ke.value:[],Pe=Ke.status==="rejected"?_(Ke.reason,"楼层文档"):"",le||(K.some(he=>he.id===oe)?ie&&ue&&(fe=!0,ye="canvas"):(oe=K[1]?.id??K[0]?.id??null,fe=!1));const lt=()=>!k&&se===I,yt={device:0,alarm:0,receipt:0,order:0},ot=async he=>{if(!lt())return;const at=he.type==="control.receipt.updated"?"receipt":he.type==="alarm.changed"?"alarm":he.type==="telemetry.updated"||he.type==="device.connectivity"?"device":null;if(!at)return;const Xe=he.type==="control.receipt.updated"?me.get(he.batchId):void 0;if(at==="receipt"&&(!Xe||Xe.complete))return;const $t=Xe?++Xe.revision:++yt[at],ht=()=>lt()&&(Xe?Xe.revision:yt[at])===$t;try{if(he.type==="control.receipt.updated"){const Ht=await t.getControlBatch(he.batchId);ht()&&Xe&&Ht.batchId===he.batchId&&aa(Ht,Xe)}else if(at==="device"){const Ht=await t.getFloorDevices(U);if(!ht())return;K=La(Ht,U,a.scope),Z=U,A.devices.delete(U),le=null,i&&(Ye||A.alarms.delete(U),J||A.orders.delete(U)),B(U)}else{const Ht=await t.listAlarms(U);if(!ht())return;ge=Ht,B(U),Ye=null,(!i||!le)&&A.alarms.delete(U)}}catch(Ht){if(!ht())return;at==="device"?(K=[],Z="",fe=!1,i&&(ke=[],Le=[],A.alarms.add(U),A.orders.add(U)),A.devices.add(U),le=_(Ht,"该楼层设备")):at==="alarm"?(ge=[],B(U),A.alarms.add(U),Ye=_(Ht,"该楼层告警")):ve=_(Ht,"控制回执")}ht()&&Jt()};nt=t.subscribeFloorEvents(U,ot,async()=>{if(!lt())return;et=!1;const[he,at,Xe]=[++yt.device,++yt.alarm,++yt.order],$t=[...me.keys()].map(pn=>wt(pn,se)),[ht,Ht,Qt]=await Promise.allSettled([t.getFloorDevices(U),t.listAlarms(U),t.listWorkOrders(U)]);lt()&&(he===yt.device&&(K=ht.status==="fulfilled"?La(ht.value,U,a.scope):[],Z=ht.status==="fulfilled"?U:"",le=ht.status==="rejected"?_(ht.reason,"该楼层设备"):null,le?A.devices.add(U):A.devices.delete(U)),at===yt.alarm&&(ge=Ht.status==="fulfilled"?Ht.value:[],Ye=Ht.status==="rejected"?_(Ht.reason,"该楼层告警"):null),Xe===yt.order&&(Ee=Qt.status==="fulfilled"?Qt.value:[],J=Qt.status==="rejected"?_(Qt.reason,"该楼层工单"):null),Ye||i&&le?A.alarms.add(U):A.alarms.delete(U),J||i&&le?A.orders.add(U):A.orders.delete(U),B(U),Jt(),await Promise.all($t))},()=>{lt()&&(et=!0,Jt())})}else{fe=!1;const U=Be(h);if(U.length===0)K=[],ke=[],Le=[];else{const pe=[],be=[],Oe=[],Ke=[];for(let lt=0;lt<U.length;lt+=4){const yt=await Promise.all(U.slice(lt,lt+4).map(async ot=>{const[he,at,Xe]=await Promise.allSettled([t.getFloorDevices(ot.id),t.listAlarms(ot.id),t.listWorkOrders(ot.id)]);return{fl:ot,dRes:he,aRes:at,wRes:Xe}}));if(se!==I)return;for(const{fl:ot,dRes:he,aRes:at,wRes:Xe}of yt){const ht=[n.buildings.find(Qt=>Qt.id===ot.buildingId)?.name??"",ot.name].filter(Boolean).join(" ")||ot.id,Ht=D(ot.id,he.status==="fulfilled"?he.value:[],at.status==="fulfilled"?at.value:[],Xe.status==="fulfilled"?Xe.value:[]);i&&he.status==="rejected"&&(A.alarms.add(ot.id),A.orders.add(ot.id)),he.status==="fulfilled"?pe.push(...La(he.value,ot.id,a.scope)):(A.devices.add(ot.id),Ke.push(`${ht} 设备：${_(he.reason,"设备")}`)),at.status==="fulfilled"?be.push(...Ht.alarms):(A.alarms.add(ot.id),Ke.push(`${ht} 告警：${_(at.reason,"告警")}`)),Xe.status==="fulfilled"?Oe.push(...Ht.orders):(A.orders.add(ot.id),Ke.push(`${ht} 工单：${_(Xe.reason,"工单")}`))}}if(se!==I)return;K=pe,ke=be,Le=Oe,x=Ke}}ne=!1,At()}function Ne(Y){return Y?n.zones.find(Se=>Se.id===Y)?.name??Y:"未分配逻辑区"}function mt(){const Y=u.trim().toLowerCase();return K.filter(Se=>$!=="all"&&Se.logicalZoneId!==$||b!=="all"&&Se.category!==b?!1:Y?Se.name.toLowerCase().includes(Y)||Se.id.toLowerCase().includes(Y)||Ne(Se.logicalZoneId).toLowerCase().includes(Y):!0)}async function wt(Y,Se){const ie=me.get(Y);if(!ie||ie.complete)return;const se=++ie.revision,ee=()=>!k&&Se===I&&ie.revision===se;try{const y=await t.getControlBatch(Y);if(!ee())return;if(y.batchId!==Y)throw new Error("回执批次不匹配。");aa(y,ie)}catch(y){ee()&&(ve=_(y,"控制回执"))}ee()&&Jt()}function aa(Y,Se){if(h.level!=="floor"||Y.floorId!==h.floorId)throw new Error("回执范围不一致，请重新核对。");const ie=new Set(Y.receipts.map(se=>se.deviceId));if(ie.size!==Y.receipts.length||Y.receipts.some(se=>!Se.ids.has(se.deviceId)||se.command!==Se.command||se.targetValue!==Se.value))throw new Error("控制回执与下发对象不一致。");Se.complete=ie.size===Se.ids.size&&Y.receipts.every(se=>["verified_success","rejected","timeout","failed"].includes(se.status)),(!ae||(me.get(ae.batchId)?.sequence??0)<=Se.sequence)&&(ae=Y,Se.sequence===$e&&(ve=Se.complete?"":"已提交，等待逐设备回执。"));for(const se of Y.receipts)se.status!=="verified_success"||!K.some(ee=>ee.id===se.deviceId)||(Ie.get(se.deviceId)??0)>Se.sequence||(Ie.set(se.deviceId,Se.sequence),se.command==="device.restore_auto"?z.delete(se.deviceId):z.add(se.deviceId))}async function Nt(Y,Se,ie){if(k||V||h.level!=="floor"||Z!==h.floorId||!s||!Y.length)return;const se=[...new Set(Y)];if(se.map(U=>K.find(pe=>pe.floorId===Z&&pe.id===U)).some(U=>!U||!ja(U,Se))){ve="所选设备未全部开放此控制项。",Jt();return}const y=I,C={sequence:++$e,ids:new Set(se),command:Se,value:ie,revision:0,complete:!1};V=!0,ve="正在提交设备控制…",Jt();try{const U=await t.dispatchControlBatch({floorId:Z,idempotencyKey:crypto.randomUUID(),targets:se.map(pe=>({deviceId:pe,command:Se,targetValue:ie}))});if(k||y!==I)return;if(!U.batchId)throw new Error("缺少控制批次号。");aa(U,C),me.set(U.batchId,C),C.complete||wt(U.batchId,y)}catch(U){if(k||y!==I)return;ve=U instanceof Error?`控制未确认：${U.message}`:"控制未确认，请核对设备状态。"}finally{!k&&y===I&&(V=!1,Jt())}}function Jt(){if(gs(e,Jt))return;const Y=document.activeElement,Se=Y?.dataset?.role,ie=Y&&"selectionStart"in Y?Y.selectionStart:null,se=Y&&"selectionEnd"in Y?Y.selectionEnd:null,ee=e.querySelector(".pacom-list")?.scrollTop??0;At();const y=e.querySelector(".pacom-list");if(y&&(y.scrollTop=ee),Se==="search"||Se==="space-search"){const C=e.querySelector(`[data-role="${Se}"]`);C&&(C.focus(),ie!==null&&se!==null&&C.setSelectionRange(ie,se))}}function Ct(){const Y=e.querySelector('[data-role="canvas-viewport"]');Y&&(Y.style.transform=`translate(${De}px, ${it}px) scale(${X})`);const Se=e.querySelector('[data-role="zoom-label"]');Se&&(Se.textContent=`${Math.round(X*100)}%`)}function Pt(Y,Se){return`<div class="pacom-directory-empty"><span>${Se?"没有匹配的":"暂无"}${Y}</span>${Se?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function pa(){const Y=h;if(Y.level==="all-projects"){const se=u.trim().toLowerCase(),ee=n.projects.filter(y=>!se||y.name.toLowerCase().includes(se));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${ee.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${ee.map(y=>{const C=n.buildings.filter(U=>U.projectId===y.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Fe(y.id)}">
                  <div>
                    <div class="pacom-row-title">${Fe(y.name)}</div>
                    <div class="pacom-row-sub">${Fe(y.city??"")} ｜ 楼宇数量 ${C}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${ee.length?"":Pt("项目",!!se)}
        </div>
      `}if(Y.level==="project"){const se=u.trim().toLowerCase(),ee=n.buildings.filter(y=>y.projectId===Y.projectId&&(!se||y.name.toLowerCase().includes(se)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${ee.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${ee.map(y=>{const C=new Set(re(y.id).map(Ke=>Ke.id)),U=K.filter(Ke=>C.has(Ke.floorId)),pe=U.filter(Ke=>Ke.connectivity==="online").length,be=ct(y.id),Oe=U.length?Math.round(pe/U.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Fe(y.projectId)}:${Fe(y.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${be?"pacom-dot--warning":pe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Fe(y.name)}</div>
                      <div class="pacom-row-sub">地上 ${y.aboveFloors} 层 ｜ ${y.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Oe!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Oe!==null?`在线 ${Oe}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${ee.length?"":Pt("楼宇",!!se)}
        </div>
      `}if(Y.level==="building"){const se=u.trim().toLowerCase(),ee=re(Y.buildingId).filter(C=>!se||C.name.toLowerCase().includes(se)),y=n.buildings.find(C=>C.id===Y.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Fe(y?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${ee.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${ee.map(C=>{const U=d(C.id),pe=ke.filter(be=>be.floorId===C.id&&be.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${U?"":"opacity:0.6;"}" data-nav-scope="floor:${Fe(Y.projectId)}:${Fe(Y.buildingId)}:${Fe(C.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${pe>0?"pacom-dot--warning":C.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Fe(y?.name??"")} ${Fe(C.name)}</div>
                      <div class="pacom-row-sub">${C.plan?"2D 平面控图就绪":"暂未上传平面图"}${pe>0?` ｜ ${pe} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${U&&C.plan?"pacom-badge--online":"pacom-badge--neutral"}">${U?C.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${ee.length?"":Pt("楼层",!!se)}
        </div>
      `}if(w==="devices"){const se=mt(),ee=O(),y=K.filter(C=>P.has(C.id)&&ja(C,"lighting.power")).map(C=>C.id);return`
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
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${se.length} 台${s&&y.length?` ｜ 已选 ${y.length}`:""}</span>
          </div>
          ${ee.length>0&&!le?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${$==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${ee.map(C=>`<button type="button" class="pacom-zone-pill ${$===C.id?"is-active":""}" data-filter-zone="${Fe(C.id)}">${Fe(C.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${le?`<div class="pacom-alert-banner">${Fe(le)}</div>`:se.length===0?Pt("设备",!!u.trim()):se.map(C=>{const U=C.id===oe&&fe,pe=P.has(C.id),be=xa(C.connectivity,!!C.hardwareBinding),Oe=C.connectivity!=="online"?be.label:C.category==="lighting"?`${C.telemetry.dimming?.value??"--"}%`:C.category==="hvac"?`${C.telemetry.setpoint?.value??"--"}°C`:C.category==="sensor"?`${C.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${U?"is-selected":""}">
                          ${s&&ja(C,"lighting.power")?`<input type="checkbox" name="devCheck-${Fe(C.id)}" data-check-device="${Fe(C.id)}" ${pe?"checked":""} aria-label="勾选 ${Fe(C.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Fe(C.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Fe(C.name)}</span>
                              <span class="pacom-row-sub">${Fe(Ne(C.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Fe(Al[C.category])}</span>
                            </span>
                            <span class="pacom-badge ${be.cls}">
                              <span class="pacom-dot ${be.dot}"></span>${Fe(Oe)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&y.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${y.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const Se=u.trim().toLowerCase();if(w==="zones"){const se=O().filter(y=>y.name.toLowerCase().includes(Se)),ee={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${se.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${se.map(y=>{const C=K.filter(Ke=>Ke.logicalZoneId===y.id),U=C.filter(Ke=>Ke.connectivity==="online").length,pe=C.filter(Ke=>Ke.category==="lighting"||Ke.category==="hvac").length,be=$===y.id,Oe=ee[y.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${be?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Fe(be?"all":y.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Fe(y.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${U}/${C.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Oe.temp} ｜ ${Oe.occ}</div>
                  ${pe>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Fe(y.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Fe(y.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${se.length?"":Pt("功能区",!!Se)}
        </div>
      `}const ie=ke.filter(se=>(se.title+" "+se.message).toLowerCase().includes(Se));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ie.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Ye?`<div class="pacom-alert-banner">${Fe(Ye)}</div>`:ie.length===0?Pt("告警",!!Se):ie.map(se=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Fe(se.title)}</strong>
                      <span class="pacom-badge ${se.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${se.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Fe(se.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Fe(se.deviceId)}">定位设备</button>
                      ${se.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Fe(se.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Ca(Y){const Se=h,ie=O().length,se=Se.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[w]:Se.level==="building"?"搜索楼层…":Se.level==="project"?"搜索楼宇…":"搜索项目…",ee=Se.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",de("devices",K.length)],["zones","区域",ie],["alarms","告警",de("alarms",Y)]].map(([y,C,U])=>`<button type="button" class="pacom-tab" aria-pressed="${w===y}" data-hud-tab="${y}">${C} ${U}</button>`).join("")}
        </div>`:(Se.level==="project"||Se.level==="building")&&Y>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${de("alarms",Y)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${qe("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${se}" value="${Fe(u)}" aria-label="${se}" />
          </label>
          ${ee}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${pa()}</div>
      </aside>
    `}function Pa(Y){if(p||h.level!=="building"&&h.level!=="floor")return"";const Se=h.buildingId,ie=h.projectId,se=re(Se);return!c&&se.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${c?`<button type="button" class="pacom-elev-item ${h.level==="building"?"is-active":""}" data-nav-scope="building:${Fe(ie)}:${Fe(Se)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${se.map(ee=>{const y=d(ee.id),C=h.level==="floor"&&h.floorId===ee.id,U=ke.filter(be=>be.floorId===ee.id&&be.status==="active").length,pe=U>0;return`
              <button type="button" class="pacom-elev-item ${C?"is-active":""} ${y?"":"is-locked"}"
                data-nav-scope="floor:${Fe(ie)}:${Fe(Se)}:${Fe(ee.id)}"
                title="${Fe(ee.name)}${y?pe?` ｜ ${U} 条告警`:"":"（无权限）"}">
                ${pe?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Fe(ee.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function zt(Y,Se){const ie=h;if(ie.level==="floor")return le?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${H==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${H==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${H==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${qe("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(X*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${qe("plus",14)}</button>
        </div>
      `;const se=K.length>0?Math.round(Y/K.length*100):null,ee=F?ie.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",y=F?"96.2%":"暂无数据",C=F?String(Math.round(96.2*.45+93.6*.35+(se??100)*.2)):se!==null?`${se}%`:"暂无数据",U=F?"健康":"在线率",pe=ie.level==="building"?Ce(ie.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${se!==null&&se>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${U} <strong>${C}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${y}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${ee}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Se>0||A.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${de("alarms",Se)}</strong></span>
        </button>
        ${ie.level==="building"&&pe?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Fe(ie.projectId)}:${Fe(ie.buildingId)}:${Fe(pe.id)}">进入 ${Fe(pe.name)} 平面图 →</button>`:""}
      </div>
    `}function Vt(Y,Se){const ie=h;if(ie.level==="all-projects")return`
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
            ${n.projects.map((C,U)=>{const pe=new Set(n.buildings.filter(he=>he.projectId===C.id).map(he=>he.id)),be=new Set(n.floors.filter(he=>pe.has(he.buildingId)).map(he=>he.id)),Oe=K.filter(he=>be.has(he.floorId)),Ke=Oe.filter(he=>he.connectivity==="online").length,lt=ke.filter(he=>be.has(he.floorId)&&he.status==="active").length,yt=[...be].some(he=>A.devices.has(he))?"设备数据不完整":Oe.length>0?`在线 ${Math.round(Ke/Oe.length*100)}%${lt>0?` ｜ 告警 ${lt}`:""}`:"暂无设备",ot=R(U,n.projects.length);return`
                <button type="button" class="pacom-pin ${U===0?"is-selected":""}" style="left:${ot.left}%; top:${ot.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Fe(C.id)}">
                  <span class="pacom-dot ${lt>0||[...be].some(he=>A.alarms.has(he)||A.devices.has(he))?"pacom-dot--warning":Ke>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Fe(C.name)} ｜ ${yt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ie.level==="project"){const C=n.projects.find(be=>be.id===ie.projectId)??n.projects[0],U=n.buildings.filter(be=>!C||be.projectId===C.id),pe=U.map((be,Oe)=>{const Ke=new Set(re(be.id).map(Xe=>Xe.id)),lt=K.filter(Xe=>Ke.has(Xe.floorId)),yt=lt.filter(Xe=>Xe.connectivity==="online").length,ot=ke.filter(Xe=>Ke.has(Xe.floorId)&&Xe.status==="active").length,he=[...Ke].some(Xe=>A.devices.has(Xe))?"设备数据不完整":lt.length>0?`在线 ${Math.round(yt/lt.length*100)}%${ot>0?` ｜ 告警 ${ot}`:""}`:"暂无设备",at=R(Oe,U.length);return`
            <button type="button" class="pacom-pin ${Oe===0?"is-selected":""}" style="left:${at.left}%; top:${at.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Fe(be.projectId)}:${Fe(be.id)}">
              <span class="pacom-dot ${ot>0||[...Ke].some(Xe=>A.alarms.has(Xe)||A.devices.has(Xe))?"pacom-dot--warning":yt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Fe(be.name)} ｜ ${he}</span>
            </button>`}).join("");return C?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Fe(C.imageUrl)}" alt="${Fe(C.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${pe}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${qe("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Fe(C?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${U.map(be=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Fe(be.projectId)}:${Fe(be.id)}">${Fe(be.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ie.level==="building"){const C=n.buildings.find(lt=>lt.id===ie.buildingId),U=Ce(ie.buildingId),pe=re(ie.buildingId);if(!C?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${qe("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Fe(C?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${pe.slice(0,6).map(lt=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Fe(ie.projectId)}:${Fe(ie.buildingId)}:${Fe(lt.id)}">${Fe(lt.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const be=U?K.filter(lt=>lt.floorId===U.id):[],Oe=be.filter(lt=>lt.connectivity==="online").length,Ke=U&&A.devices.has(U.id)?"设备数据不完整":be.length>0?`在线 ${Oe}/${be.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Fe(C.imageUrl)}" alt="${Fe(C.name)} 整栋实景图" style="max-height:74vh;" />
            ${U?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Fe(ie.projectId)}:${Fe(ie.buildingId)}:${Fe(U.id)}">
                    <span class="pacom-dot ${ut(U.id)||A.devices.has(U.id)||A.alarms.has(U.id)?"pacom-dot--warning":Oe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Fe(C.name)} ${Fe(U.name)} ｜ ${Ke}</span>
                  </button>`:""}
          </div>
        </div>
      `}const se=n.floors.find(C=>C.id===ie.floorId),ee=n.buildings.find(C=>C.id===ie.buildingId),y=O();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${le?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Fe(le)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:se?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${De}px, ${it}px) scale(${X});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Fe(se.plan.imageUrl)}" alt="${Fe(ee?.name??"楼宇")} ${Fe(se.name)} 平面图" />
                  ${Ci(se,y,{selectedId:$,action:"filter-zone",detail:C=>{if(H==="devices")return"";const U=K.filter(be=>be.floorId===se.id&&be.logicalZoneId===C.id).map(be=>be.telemetry[H]).filter(be=>be&&!be.stale);if(H==="temp"){const be=U.flatMap(Oe=>typeof Oe.value=="number"&&Oe.unit==="°C"?[Oe.value]:[]);return be.length?`${(be.reduce((Oe,Ke)=>Oe+Ke,0)/be.length).toFixed(1)} °C`:"暂无温度数据"}const pe=U.flatMap(be=>typeof be.value=="boolean"?[be.value]:[]);return pe.length?pe.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${K.filter(C=>C.planPoint).map(C=>{const U=ke.some(lt=>lt.deviceId===C.id&&lt.status==="active"),pe=w==="alarms",be=$!=="all"&&C.logicalZoneId!==$||pe&&!U,Oe=pe&&U?"background:var(--pacom-status-critical);":"",Ke=C.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${C.id===oe&&fe?"is-selected":""} ${C.connectivity==="offline"?"pacom-pin--offline":""} ${be?"pacom-pin--dimmed":""}"
                          style="left:${(C.planPoint.x*100).toFixed(2)}%; top:${Ke.toFixed(2)}%; ${Oe}"
                          data-pin-device="${Fe(C.id)}" title="${Fe(C.name)}">
                          <span class="pacom-dot ${U?"pacom-dot--critical":xa(C.connectivity,!!C.hardwareBinding).dot}"></span>
                          <span>${Fe(ql(C))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${qe("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Fe(ee?.name??"")} ${Fe(se?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(se?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Ra(){if(h.level!=="floor"||!fe)return"";const Y=K.find(he=>he.id===oe);if(!Y)return"";const Se=Y.category==="lighting",ie=Y.category==="hvac",se=us(Y,"dimming"),ee=typeof se=="number"?se:50,y=us(Y,"setpoint"),C=typeof y=="number"?y:24,U=z.has(Y.id),pe=ke.filter(he=>he.deviceId===Y.id&&he.status==="active"),be=Le.filter(he=>he.deviceId===Y.id&&he.status!=="closed"),Oe=Y.hardwareBinding?.gatewayId,Ke=Oe?K.find(he=>he.id===Oe)?.name??`已绑定网关（${Oe}，详情不可见）`:"未绑定上游网关",lt=Je,yt=xa(Y.connectivity,!!Y.hardwareBinding),ot=F?Se?[{label:"当前开关",value:ee>0?"开启":"关闭"},{label:"当前亮度",value:`${ee}%`},{label:"实时功率",value:ee>0?`${Math.round(ee*1.4)} W`:"0 W"},{label:"运行模式",value:U?"人工覆盖":"自动策略"}]:ie?[{label:"室内温度",value:`${Y.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${C.toFixed(1)}°C`},{label:"运行工况",value:Y.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:U?"人工覆盖":"自动策略"}]:Y.category==="sensor"?[{label:"实时温度",value:`${Y.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${Y.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${Y.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:Y.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:Y.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:Y.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:Y.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:Y.connectivity==="online"?"18 ms":"--"}]:Object.values(Y.telemetry).map(he=>({label:he.label||he.key,value:us(Y,he.key)===null?"暂无数据":`${he.value}${he.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Fe(Y.name)}</h2>
            <div class="pacom-row-sub">${Fe(Ne(Y.logicalZoneId))} ｜ ${Fe(Al[Y.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${yt.cls}">
              ${yt.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${qe("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${xe==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${xe==="trend"}" data-drawer-tab="trend">趋势与告警${pe.length>0?` (${pe.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${xe==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${xe==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${ot.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${ot.map(he=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Fe(he.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Fe(he.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ie&&F?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${Y.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Fe(Y.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${Y.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${Y.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${Y.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${Y.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${C.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Se||ie?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${U&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Fe(Y.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${Y.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Se?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&ja(Y,"lighting.power")&&!V?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&ja(Y,"lighting.power")&&!V?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${se===null&&!F?"待选择":`${ee}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${ee}" data-ctrl-slider="lighting.dimming" ${s&&ja(Y,"lighting.dimming")&&!V?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&ja(Y,"hvac.power")&&!V?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&ja(Y,"hvac.power")&&!V?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${C-.5}" ${s&&ja(Y,"hvac.setpoint")&&typeof y=="number"&&!V?"":"disabled"}>-0.5°C</button>
                        <strong>${C.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${C+.5}" ${s&&ja(Y,"hvac.setpoint")&&typeof y=="number"&&!V?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${ae?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Fe(ae.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${ae.receipts.map(he=>{const at=lp[he.status]??{text:he.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Fe(he.deviceId)}</strong> ｜ ${Fe(he.command)} → ${Fe(he.targetValue)}</div>
                              ${he.errorMessage?`<div style="color:var(--pacom-status-critical);">${Fe(he.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${at.badge}">${at.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:xe==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Se?"亮度 %":ie?"温度 °C":Y.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Fe(Y.id)}">查看完整时序 →</button>
                </div>
                ${F?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${Y.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Se?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ie?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${pe.length===0&&be.length===0?`<div class="pacom-row-sub">${Ye||J?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${pe.map(he=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Fe(he.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Fe(he.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${be.map(he=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Fe(he.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Fe(he.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Fe(Ke)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Fe(ql(Y))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Fe(Ne(Y.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${_e?`<div class="pacom-info-banner">${Fe(_e)}</div>`:""}
                ${lt.length===0?`<div class="pacom-row-sub">${Pe?Fe(Pe):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:lt.map(he=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Fe(he.name)}">${Fe(he.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Fe(he.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${qe("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Fe(Y.id)}</code> ｜ v${Y.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${Y.planPoint?`x=${Y.planPoint.x.toFixed(2)}, y=${Y.planPoint.y.toFixed(2)} (图 v${Y.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${Y.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${Y.hardwareBinding?`${Y.hardwareBinding.protocol.toUpperCase()} ｜ ${Y.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function qa(Y,Se){const ie=Te==="week",se=K.flatMap(y=>{const C=y.telemetry.temp;return y.connectivity==="online"&&C&&!C.stale&&(!C.unit||["°C","℃","C"].includes(C.unit))&&typeof C.value=="number"&&Number.isFinite(C.value)?[C.value]:[]}),ee=se.length?`${Number((se.reduce((y,C)=>y+C,0)/se.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ie,periodTitle:ie?"本周运行汇总简报":"今日值班晨报",filename:ie?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:F?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ie?"本周累计节能":"昨日能耗偏差",energyValue:F?ie?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:ee,onlineDisplay:de("devices",`${Y}/${K.length}`),alarmDisplay:de("alarms",Se),offlineCount:de("devices",K.filter(y=>y.connectivity==="offline").length),overrideCount:K.filter(y=>z.has(y.id)).length,openWorkOrderCount:de("orders",Le.filter(y=>y.status!=="closed").length)}}function ba(Y,Se){if(!We)return"";const ie=qa(Y,Se),se=ke.filter(ee=>ee.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Fe(Ve(h))} ${ie.periodTitle}</strong>
            <div class="pacom-row-sub">${Fe(ie.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!ie.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${ie.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${qe("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ie.energyLabel}</span><strong style="color:${F?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Fe(ie.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Fe(ie.tempDisplay)} ｜ ${ie.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ie.alarmDisplay} 告警 ｜ ${ie.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ie.overrideCount} 覆盖 ｜ ${ie.openWorkOrderCount} 工单</strong></div>
        </div>
        ${se.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${se.map(ee=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Fe(ee.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Fe(ee.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function At(){if(gs(e,At)||v&&j.deferWhileComposing(At))return;if(g.disconnect(),ne){Da(e,"home",{scrollContext:[h],body:`<div class="pacom-workspace-tools">${j.render({placement:"content",tree:n,session:a,scope:h,isOpen:v})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),ua();return}if(n.projects.length===0){const y=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Da(e,"home",{scrollContext:[h],body:dn(y,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const Y=ke.filter(y=>y.status==="active").length,Se=K.filter(y=>y.connectivity==="online").length,ie=qa(Se,Y),se=[];Ye&&se.push(Ye),J&&se.push(J),x.length>0&&se.push(...x);const ee=ie.tempDisplay!=="暂无数据"?`${ie.onlineDisplay} 在线 ｜ ${ie.tempDisplay} ｜ 简报`:`${ie.onlineDisplay} 在线 ｜ 简报`;Da(e,"home",{scrollContext:[h],body:`
          <div class="pacom-workspace-tools">
            ${j.render({placement:"content",tree:n,session:a,scope:h,alarmFloorIds:Array.from(new Set(ke.filter(y=>y.status==="active").map(y=>y.floorId))),isOpen:v})}
            <div class="pacom-workspace-actions">
              ${le?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${We}" title="点击查看运行简报">
                      <span class="pacom-dot ${se.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Fe(ee)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${rp}</span>
                    </button>`}
            </div>
            ${ba(Se,Y)}
          </div>

        ${et?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${ve?`<p class="pacom-info-banner" role="status">${Fe(ve)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ye==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ye==="canvas"}">${h.level==="floor"?"楼层图":h.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ye}">
          ${Ca(Y)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${se.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Fe(se.slice(0,3).join("；"))}${se.length>3?` 等 ${se.length} 项`:""}
                </div>`:""}
          ${Vt()}
          ${Pa()}
          ${zt(Se,Y)}
          ${Ra()}
          </section>
        </div>
    `}),na()}function ua(){j.bind(e,{onToggle:()=>{v=!v,v&&(We=!1),At(),v&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{v=!1},onPick:Y=>{we(Y,"picker")}})}function Bt(){fe=!1,Ue&&(ye=Ue.pane),At();const Y=e.querySelector(".pacom-list");Y&&Ue&&(Y.scrollTop=Ue.scrollTop);const Se=Ue?.attribute??"data-pin-device",ie=Ue?.value??oe,se=[...e.querySelectorAll("["+Se+"]")].find(y=>y.getAttribute(Se)===ie),ee=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(se?.getClientRects().length?se:ee)?.focus({preventScroll:!0}),Ue=void 0}function na(){ua(),e.querySelectorAll("[data-nav-scope]").forEach(ee=>{ee.addEventListener("click",y=>{if(y.stopPropagation(),ee.dataset.navScope){const C=Si(ee.dataset.navScope);C.level==="floor"&&(ye="canvas"),we(C)}})}),g.bind(e),e.querySelectorAll("[data-home-pane]").forEach(ee=>{ee.addEventListener("click",()=>{ye=ee.dataset.homePane==="canvas"?"canvas":"list",At(),e.querySelector(`[data-home-pane="${ye}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(ee=>{ee.addEventListener("click",()=>{w=ee.dataset.hudTab,u="",At(),e.querySelector(`[data-hud-tab="${w}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{u="",At(),e.querySelector('[data-role="search"]')?.focus()});const Y=e.querySelector('[data-role="search"]');Va(Y,ee=>{u=ee.currentTarget.value,Jt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",ee=>{b=ee.currentTarget.value,At()}),e.querySelectorAll("[data-filter-zone]").forEach(ee=>{ee.addEventListener("click",y=>{y.stopPropagation(),$=ee.dataset.filterZone??"all",At()})});for(const ee of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+ee+"]").forEach(y=>{y.addEventListener("click",C=>{const U=y.getAttribute(ee);!U||!K.some(pe=>pe.id===U)||(C.stopPropagation(),Ue={attribute:ee,value:U,pane:ee==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},oe=U,fe=!0,ye="canvas",v=!1,We=!1,At(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(ee=>{ee.addEventListener("change",()=>{const y=ee.dataset.checkDevice;y&&(ee.checked&&K.some(C=>C.id===y&&ja(C,"lighting.power"))?P.add(y):P.delete(y),At(),[...e.querySelectorAll("[data-check-device]")].find(C=>C.dataset.checkDevice===y)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Bt),e.querySelectorAll("[data-drawer-tab]").forEach(ee=>{ee.addEventListener("click",()=>{xe=ee.dataset.drawerTab??"control",_e="",At()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(ee=>{ee.addEventListener("click",async()=>{const y=ee.dataset.drawerDocId??"",C=Je.find(Oe=>Oe.id===y);if(!C)return;const U=I,pe=oe,be=()=>!k&&U===I&&fe&&xe==="profile"&&oe===pe;try{const Oe=await Er(t,C);if(!be())return;Lr(C.name,Oe.blob),_e="已下载「"+C.name+"」。"}catch(Oe){if(!be())return;_e="附件读取失败。"+(Oe instanceof Error?Oe.message:String(Oe))}At()})}),e.querySelectorAll("[data-briefing-period]").forEach(ee=>{ee.addEventListener("click",()=>{Te=ee.dataset.briefingPeriod??"today",At()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(ee=>{ee.addEventListener("click",()=>{const y=ee.dataset.goAlarmId??"",C=ke.find(U=>U.id===y)?.floorId;window.location.hash=y&&C?"#alarms?"+new URLSearchParams({alarm:y,floor:C}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(ee=>{ee.addEventListener("click",()=>{const y=ee.dataset.goWoId??"",C=Le.find(U=>U.id===y)?.floorId;window.location.hash=y&&C?"#alarms?"+new URLSearchParams({wo:y,floor:C}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",ee=>{const y=ee.currentTarget.dataset.releaseOverride;y&&Nt([y],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(ee=>{ee.addEventListener("click",y=>{y.stopPropagation();const C=ee.dataset.zonePower,U=ee.dataset.zoneVal==="true";if(!C)return;const pe=K.filter(Oe=>Oe.logicalZoneId===C&&Oe.category==="lighting").map(Oe=>Oe.id),be=K.filter(Oe=>Oe.logicalZoneId===C&&Oe.category==="hvac").map(Oe=>Oe.id);pe.length?Nt(pe,"lighting.power",U):be.length&&Nt(be,"hvac.power",U)})}),e.querySelectorAll("[data-go-alarms]").forEach(ee=>{ee.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(ee=>{ee.addEventListener("click",()=>{const y=ee.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(y)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(ee=>{ee.addEventListener("click",()=>{const y=ee.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(y)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(ee=>{ee.addEventListener("click",y=>{y.stopPropagation(),We=!We,We&&(v=!1),At()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const ee=K.filter(Ke=>Ke.connectivity==="online").length,y=ke.filter(Ke=>Ke.status==="active").length,C=qa(ee,y),U=[`PACOM Station ${C.periodTitle}（${Ve(h)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,C.weatherLine,`${C.energyLabel}：${C.energyValue}`,`当前有效测点均温：${C.tempDisplay}`,`设备在线：${C.onlineDisplay}（离线 ${C.offlineCount} 台）`,`待处理告警：${C.alarmDisplay}`,`本次确认人工覆盖：${C.overrideCount} 台 ｜ 未结工单：${C.openWorkOrderCount} 项`].join(`
`),pe=new Blob([U],{type:"text/plain;charset=utf-8;"}),be=URL.createObjectURL(pe),Oe=document.createElement("a");Oe.href=be,Oe.download=C.filename,Oe.click(),URL.revokeObjectURL(be)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(ee=>{ee.addEventListener("click",()=>{if(!oe||!ee.dataset.ctrlCmd)return;const y=ee.dataset.ctrlVal??"",C=y==="true"?!0:y==="false"?!1:Number(y);Nt([oe],ee.dataset.ctrlCmd,C)})});const Se=e.querySelector("[data-ctrl-slider]");mc(Se),Se?.addEventListener("change",ee=>{const y=ee.currentTarget;!oe||!y.dataset.ctrlSlider||Nt([oe],y.dataset.ctrlSlider,Number(y.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(ee=>{ee.addEventListener("click",()=>{const y=Array.from(P),C=ee.dataset.batchVal??"",U=C==="true"?!0:C==="false"?!1:C;Nt(y,ee.dataset.batchCmd,U)})}),e.querySelectorAll("[data-ack-alarm]").forEach(ee=>{ee.addEventListener("click",async()=>{if(!ee.dataset.ackAlarm||h.level!=="floor"||!l||!ke.some(pe=>pe.id===ee.dataset.ackAlarm)||ee.disabled)return;ee.disabled=!0;const y=h.floorId,C=I;let U=!1;try{await t.acknowledgeAlarm(ee.dataset.ackAlarm,"首页快速确认"),U=!0;const pe=await t.listAlarms(y);if(k||C!==I||h.level!=="floor"||h.floorId!==y)return;ge=pe,B(y),ve="",A.alarms.delete(y),Ye=null,At()}catch(pe){if(k||C!==I)return;U&&(Ye=_(pe,"告警列表"),A.alarms.add(y)),ve=U?"已确认，告警列表刷新失败。":_(pe,"告警确认"),At()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(ee=>{ee.addEventListener("click",()=>{const y=ee.dataset.canvasLayer;y&&(H=y,At())})}),e.querySelectorAll("[data-zoom]").forEach(ee=>{ee.addEventListener("click",()=>{const y=ee.dataset.zoom;y==="in"?X=Math.min(2.6,Number((X+.2).toFixed(2))):y==="out"?X=Math.max(.6,Number((X-.2).toFixed(2))):(X=1,De=0,it=0),Ct()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",ee=>{ee.preventDefault();const y=h;if(y.level!=="building"&&y.level!=="floor")return;const C=re(y.buildingId),U=[...c?[{level:"building",projectId:y.projectId,buildingId:y.buildingId}]:[],...C.map(Oe=>({level:"floor",projectId:y.projectId,buildingId:y.buildingId,floorId:Oe.id}))],pe=U.findIndex(Oe=>Oe.level==="building"?y.level==="building":Oe.level==="floor"&&y.level==="floor"&&Oe.floorId===y.floorId);if(pe<0)return;const be=Math.max(0,Math.min(U.length-1,pe+(ee.deltaY>0?1:-1)));be!==pe&&U[be]&&we(U[be])},{passive:!1});const se=e.querySelector('[data-role="canvas-stage"]');if(se&&!le){let ee=!1,y=!1,C=0,U=0,pe=0,be=0;se.addEventListener("pointerdown",Ke=>{Ke.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(ee=!0,y=!1,C=Ke.clientX,U=Ke.clientY,pe=De,be=it,se.classList.add("is-panning"),se.setPointerCapture?.(Ke.pointerId))}),se.addEventListener("pointermove",Ke=>{if(!ee)return;const lt=Ke.clientX-C,yt=Ke.clientY-U;(Math.abs(lt)>3||Math.abs(yt)>3)&&(y=!0),De=pe+lt,it=be+yt,Ct()});const Oe=()=>{ee&&(ee=!1,se.classList.remove("is-panning"),!y&&(v||We)&&(v=!1,We=!1,At()))};se.addEventListener("pointerup",Oe),se.addEventListener("pointercancel",Oe),se.addEventListener("wheel",Ke=>{Ke.preventDefault();const lt=Ke.deltaY<0?.12:-.12;X=Math.max(.6,Math.min(2.6,Number((X+lt).toFixed(2)))),Ct()},{passive:!1}),se.addEventListener("dblclick",Ke=>{Ke.target?.closest("button")||(X=1,De=0,it=0,Ct())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",ee=>{ee.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(v||We)&&(v=!1,We=!1,At())})}const vt=Y=>{if(Y.key==="Escape")if(v||We){const Se=v?"button.pacom-path-trigger":"[data-toggle-briefing]";v=!1,We=!1,At(),e.querySelector(Se)?.focus({preventScroll:!0})}else fe&&Bt()};return e.addEventListener("keydown",vt),await we(h,"initial"),()=>{k=!0,g.disconnect(),I+=1,nt&&(nt(),nt=null),e.removeEventListener("keydown",vt)}}const dp=new Set(["lighting","hvac","alarm_rules"]),Fl={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},ns=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function pp(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function up(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function _l(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function Tr(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function os(e){const a=Tr(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function mp(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Dl(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":mp(e)}function fp(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function gp(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function vp(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function Tl(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const ss={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function bp(e,t,a){let n=Ga();const s=io();let l=!1;const i=await t.getSpatialTree(),d=Za(i,a.scope);let f=Tl(d,n),S=f.projectId,c=f.scopeFloorIds,p=f.defaultCreateFloorId,h=f.scopeLabel,w=[],g=ss,j=[];const v=new Map,u=new Set,b=new Map;function $(){u.clear(),b.forEach(me=>me()),b.clear()}let M=0,Q=!1,N=!1,ce="",ue="manual",W="balanced",oe="all",fe=null,Ue="",ye=!1,xe="",_e="",We=!1,Te=!1,H="all",F=null,z="",P="";const K=t.mode==="demo",ke=new Set,Le=new Map;let Je=0,ae="",le=K?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Ye=K?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],J=K?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let x=[];function I(){return p?v.get(p)??[]:[]}function Z(){return K?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${g.calendar.workdayStart} – ${g.calendar.workdayEnd}（节假日跳过）`,scope:`${h} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${h} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${g.calendar.nightGuardStart} – 次日 ${g.calendar.nightGuardEnd}`,scope:`${h} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let ne=[];async function ve(){const me=++M,Ie=[...c],ge=S;N=!0,$();let Ee=!1;const[B,A,de]=await Promise.all([Promise.allSettled(Ie.map(et=>t.listScenes(et))),ge?t.getRuntimeSettings(ge).catch(()=>(Ee=!0,ss)):Promise.resolve(ss),Promise.allSettled(Ie.map(et=>t.getFloorDevices(et)))]);if(Q||me!==M)return;ke.clear();const D=[];ge&&(A.projectId!==ge||A.rules.some(et=>et.projectId!==ge))&&(Ee=!0),Je=B.filter(et=>et.status==="rejected").length,Ee&&D.push("项目策略读取失败");const X=new Map;B.forEach((et,nt)=>{const k=Ie[nt];et.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&de[nt]?.status==="rejected"&&Je++,et.status==="rejected"&&D.push(`${d.floors.find(O=>O.id===k)?.name??k} 场景读取失败`);const _=de[nt],R=new Set(La(_?.status==="fulfilled"?_.value:[],k,a.scope).map(O=>O.id));if(et.status==="fulfilled")for(const O of et.value)O.floorId!==k||a.scope.allowedZoneIds?.length&&!O.actions.every(re=>R.has(re.deviceId))||X.has(O.id)||X.set(O.id,O)}),w=Array.from(X.values()),g=Ee?ss:A,ce=Ee?"":ge,v.clear();const De=[];Ie.forEach((et,nt)=>{const k=de[nt];k?.status!=="fulfilled"&&(ke.add(et),D.push(`${d.floors.find(R=>R.id===et)?.name??et} 设备读取失败`));const _=k?.status==="fulfilled"?La(k.value,et,a.scope):[];v.set(et,_),De.push(..._)}),j=De,ae=D.join("；"),(!p||!Ie.includes(p))&&(p=f.defaultCreateFloorId);const it=I();x=[os(it[0])],ne=Z(),N=!1;for(const[et,nt]of Le)Ie.includes(nt.scene.floorId)?Pe(et,nt.scene.floorId,me):Le.delete(et)}function Pe(me,Ie,ge){const Ee=async B=>{const A=Le.get(B);if(Q||ge!==M||!A||A.scene.floorId!==Ie)return;const de=++A.revision,D=()=>!Q&&ge===M&&Le.get(B)===A&&A.revision===de;try{const X=await t.getControlBatch(B);if(!D())return;if(X.batchId!==B)throw new Error("返回的回执批次不一致。");const De=Dl(X,A.scene),it=Ye.find(et=>et.batchId===B);it&&(it.status=De),fe?.batchId===B&&(fe=X),De!=="pending"&&(Le.delete(B),[...Le.values()].some(et=>et.scene.floorId===Ie)||(b.get(Ie)?.(),b.delete(Ie),u.delete(Ie)))}catch(X){if(!D())return;P=X instanceof Error?X.message:"回执读取失败。"}V()};if(!b.has(Ie)){const B=t.subscribeFloorEvents(Ie,A=>{A.type==="control.receipt.updated"&&Ee(A.batchId)},()=>{u.delete(Ie);for(const[A,de]of Le)de.scene.floorId===Ie&&Ee(A)},()=>{!Q&&ge===M&&(u.add(Ie),V())});b.set(Ie,B)}Ee(me)}await ve();function V(){if(gs(e,V)||l&&s.deferWhileComposing(V))return;const me=Ue.trim().toLowerCase(),Ie=me?w.filter(k=>`${k.name} ${k.description}`.toLowerCase().includes(me)):w,ge=g.rules.filter(k=>dp.has(k.category)),Ee=oe==="all"?ge:oe==="cbm"?[]:ge.filter(k=>k.category===oe),B=oe==="all"||oe==="cbm",A=H==="issues"?Ye.filter(k=>k.status!=="verified"):Ye,de=ns.find(k=>k.id===W)??ns[1],D=a.scope.canControlDevices,X=a.scope.canEditScenes,De=a.scope.canEditSettings,it=a.scope.activeOverrides.find(k=>k.module==="settings"&&k.status==="active");Da(e,"scenes",{scrollContext:[ue,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:d,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${ue==="rules"?De?it?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${K?`<button type="button" class="pacom-badge ${le.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${le.length>0?`人工覆盖中：${le.length} 台 ${qe("chevron-down",12)}`:`全部自动托管 ${qe("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Te?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Ye.length}）</button>
              ${ue==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${X?"":"disabled"}>${ye?"收起表单":"+ 新建场景"}</button>`:ue==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${We?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${le.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${qe("x",16)}</button>
              </div>
              ${le.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':le.map(k=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(k.name)}</div>
                            <div class="pacom-row-sub">${o(k.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(k.id)}" ${D?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${le.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${D?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ue==="manual"}" data-scene-tab="manual">快捷场景${Je===0?`（${w.length}）`:Je<c.length?`（已读 ${w.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ue==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ue==="rules"}" data-scene-tab="rules">条件联动（${ge.length+J.length}）</button>
          </nav>

        ${Te?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${qe("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${H==="all"}" data-log-filter="all">全部（${Ye.length}）</button>
                  <button class="pacom-tab" aria-pressed="${H==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${A.length} 条</span>
              </div>
              ${!K&&!A.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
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
          ${z?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(z)}</span></div>`:""}
          ${u.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${ae?`<div class="pacom-alert-banner" role="status">${o(ae)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${P?`<div class="pacom-alert-banner">${o(P)}</div>`:""}

          ${ue==="manual"?`
              ${fe?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o(fe.batchId)}</span>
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
                            ${fe.receipts.map(k=>`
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

              ${ye?(()=>{const k=I();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${c.length>1||n.level==="all-projects"&&c.length>0?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${N?"disabled":""}>
                                <option value="" disabled ${p?"":"selected"}>选择目标楼层</option>
                                ${c.map(_=>`<option value="${o(_)}" ${_===p?"selected":""}>${o(gp(d,_))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o(xe)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(_e)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${x.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${N||k.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${k.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':x.map((_,R)=>{const O=k.find(Ce=>Ce.id===_.deviceId)??k[0],re=Tr(O);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${R}" data-draft-dev="${R}" aria-label="目标设备" ${N?"disabled":""}>
                                ${k.map(Ce=>`<option value="${o(Ce.id)}" ${Ce.id===_.deviceId?"selected":""}>${o(Ce.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${R}" data-draft-cmd="${R}" aria-label="执行指令" ${N?"disabled":""}>
                                ${re.map(Ce=>`<option value="${Ce.value}" ${_.command===Ce.value?"selected":""}>${o(Ce.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${R}" data-draft-val="${R}" value="${o(_.targetValue)}" placeholder="目标值" aria-label="目标值" ${N?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${R}" ${x.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!X||N||!p||k.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(Ue)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Je?"已读取的场景":`共 ${Ie.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${Ie.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Je?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Ie.map(k=>{const _=pp(k),R=k.actions.slice(0,3).map(O=>{const re=j.find(Be=>Be.id===O.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??O.deviceId,Ce=O.command==="lighting.dimming"?`亮度 ${O.targetValue}%`:O.command==="hvac.setpoint"?`设温 ${O.targetValue}°C`:O.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(re)} → ${o(Ce)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(k.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${_.map(O=>`<span class="pacom-badge pacom-badge--accent">${o(O)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${k.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(k.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${R}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(k.lastExecutedAt?k.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(k.id)}" ${D?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ue==="schedule_oss"?K?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${de.title}</div>
                    <span class="pacom-kpi-delta">${de.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${de.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${de.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${le.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${ns.map(k=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${W===k.id}" data-oss-mode="${k.id}" ${D?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${k.title}</strong>
                          <span class="pacom-badge ${W===k.id?"pacom-badge--online":"pacom-badge--neutral"}">${W===k.id?"当前生效":k.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${k.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${k.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${o(h)} 自动排程时间表</h2>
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
                          ${ne.map(k=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(k.name)}</span>
                                    ${k.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(k.windowLabel)}</div>
                                </td>
                                <td>${up(k.startHour,k.endHour,k.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(k=>{const _=k==="all"?"全部":Fl[k]??k,R=k==="all"?ge.length+J.length:k==="cbm"?J.length:ge.filter(O=>O.category===k).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${oe===k}" data-rule-cat="${k}">
                              <span>${_}</span><span class="pacom-count-num">${R}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${Ee.map(k=>{const _=F===k.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(Fl[k.category]??k.category)}</span>
                                  <span>${o(k.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${k.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o(k.summary)} ｜ 范围：${o(k.scopeLabel)} ｜ 回执：${o(k.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o(k.id)}">${_?"收起逻辑":"查看逻辑"}</button>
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
                                  ${De?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${_?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${K?`<div><strong>IF 触发条件：</strong>${k.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":k.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o(k.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o(k.scopeLabel)} ｜ 当前版本：v${k.version} ｜ 最近同步：${o(k.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${B?J.map(k=>{const _=Math.min(100,Math.round(k.runtimeHours/k.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o(k.name)}</span>
                                      <span class="pacom-badge ${_>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${k.runtimeHours} / ${k.thresholdHours} h（${_}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${_}%; background:${_>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o(k.equipment)} ｜ 上次重置：${o(k.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${k.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${k.enabled}" data-toggle-cbm="${o(k.id)}" aria-label="切换 ${o(k.name)}" ${De?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,V(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:k=>{n=k,f=Tl(d,k),S=f.projectId,c=f.scopeFloorIds,p=f.defaultCreateFloorId,h=f.scopeLabel,fe=null,K||(Ye.length=0),Le.clear(),ae="",z="",P="",N=!0,V(),ve().then(()=>V())}}),e.querySelectorAll("[data-scene-tab]").forEach(k=>{k.addEventListener("click",()=>{ue=k.dataset.sceneTab??"manual",z="",V()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(k=>{k.addEventListener("click",()=>{We=!We,V()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{D&&(le=[],z="已释放全部人工覆盖设备，自动节能策略已恢复托管。",V())}),e.querySelectorAll("[data-release-one]").forEach(k=>{k.addEventListener("click",()=>{if(!D)return;const _=k.dataset.releaseOne;le=le.filter(R=>R.id!==_),z="已恢复该设备的自动策略托管。",V()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(k=>{k.addEventListener("click",()=>{Te=!Te,V()})}),e.querySelectorAll("[data-log-filter]").forEach(k=>{k.addEventListener("click",()=>{H=k.dataset.logFilter??"all",V()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{fe=null,V()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(k=>{k.addEventListener("click",()=>{if(!D)return;const _=k.dataset.ossMode;if(!_)return;W=_;const R=ns.find(O=>O.id===_);z=`已切换至「${R?.title??_}」模式（明日预测启动 ${R?.predictedStart??""}）。`,V()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(k=>{k.addEventListener("click",()=>{if(!D)return;const _=k.dataset.toggleSchedule,R=ne.find(O=>O.id===_);R&&(R.enabled=!R.enabled,z=`排程「${R.name}」已${R.enabled?"恢复启用":"临时暂停"}。`,V())})}),e.querySelectorAll("[data-rule-cat]").forEach(k=>{k.addEventListener("click",()=>{oe=k.dataset.ruleCat??"all",V()})}),e.querySelectorAll("[data-expand-rule]").forEach(k=>{k.addEventListener("click",()=>{const _=k.dataset.expandRule??null;F=F===_?null:_,V()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(k=>{k.addEventListener("click",()=>{if(!De)return;const _=J.find(R=>R.id===k.dataset.toggleCbm);_&&(_.enabled=!_.enabled,z=`工时维保规则「${_.name}」已${_.enabled?"启用":"停用"}。`,V())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(k=>{k.addEventListener("click",async()=>{const _=S,R=M,O=k.dataset.toggleStrategyRule,re=g.rules.find(Ce=>Ce.id===O&&Ce.projectId===_);if(!(!De||!re||N||ce!==_||n.level==="all-projects")){P="";try{if(await t.toggleRuntimeRule(re.id,k.dataset.ruleNext==="true",re.version),Q||R!==M)return;const Ce=await t.getRuntimeSettings(_);if(Q||R!==M)return;if(Ce.projectId!==_||Ce.rules.some(Be=>Be.projectId!==_))throw new Error("返回的规则范围与当前项目不一致。");g=Ce,z="条件联动规则已更新。"}catch(Ce){if(Q||R!==M)return;P=Ce instanceof Error?Ce.message:String(Ce)}V()}})}),e.querySelectorAll("[data-toggle-create]").forEach(k=>{k.addEventListener("click",()=>{!X&&!ye||(ye=!ye,V())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",k=>{const _=k.currentTarget.value;if(c.includes(_)){p=_;const R=I();x=[os(R[0])],P="",V()}});const et=e.querySelector('[data-role="new-scene-form"]');et?.querySelector('input[name="name"]')?.addEventListener("input",k=>{xe=k.currentTarget.value}),et?.querySelector('input[name="description"]')?.addEventListener("input",k=>{_e=k.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!X||N)return;const k=I();x.push(os(k[0])),V()}),e.querySelectorAll("[data-del-draft-action]").forEach(k=>{k.addEventListener("click",()=>{if(!X)return;const _=Number(k.dataset.delDraftAction);x.length>1&&(x.splice(_,1),V())})}),e.querySelectorAll("[data-draft-dev]").forEach(k=>{k.addEventListener("change",()=>{if(!X)return;const _=x[Number(k.dataset.draftDev)];if(!_)return;_.deviceId=k.value;const R=I().find(O=>O.id===k.value);if(R&&!_l(R,_.command).ok){const O=os(R);_.command=O.command,_.targetValue=O.targetValue}V()})}),e.querySelectorAll("[data-draft-cmd]").forEach(k=>{k.addEventListener("change",()=>{if(!X)return;const _=x[Number(k.dataset.draftCmd)];_&&(_.command=k.value)})}),e.querySelectorAll("[data-draft-val]").forEach(k=>{k.addEventListener("change",()=>{if(!X)return;const _=x[Number(k.dataset.draftVal)];_&&(_.targetValue=k.value)})});const nt=e.querySelector("[data-scene-search]");Va(nt,k=>{const _=k.currentTarget,R=_.selectionStart??_.value.length;Ue=_.value,V();const O=e.querySelector("[data-scene-search]");O&&(O.focus(),O.setSelectionRange(R,R))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void ve().then(V)),e.querySelectorAll("[data-exec-scene]").forEach(k=>{k.addEventListener("click",async()=>{if(!D)return;P="";const _=w.find(O=>O.id===k.dataset.execScene),R=M;try{if(!_||N||ke.has(_.floorId)||k.disabled)return;k.disabled=!0;const O=await t.executeScene(_.id);if(Q||R!==M)return;const re=Dl(O,_);re==="pending"&&(Le.set(O.batchId,{scene:_,revision:0}),Pe(O.batchId,_.floorId,R)),fe=O,_.lastExecutedAt=O.createdAt,Ye.unshift({id:`cmd-${Date.now()}`,batchId:fe.batchId,at:"刚刚",source:"快捷场景",device:_?.name??"快捷场景",action:`${fe.receipts.length} 台设备联动下发`,status:re}),V()}catch(O){if(Q||R!==M)return;P=O instanceof Error?O.message:String(O),V()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async k=>{if(k.preventDefault(),!X||N)return;const _=new FormData(k.currentTarget);xe=String(_.get("name")??xe),_e=String(_.get("description")??_e),P="";const R=p,O=R?vp(d,R):"";if(!O||!R||!c.includes(R)){P="当前无可用的已授权项目或楼层，无法创建场景。",V();return}const re=I(),Ce=[];for(let Be=0;Be<x.length;Be++){const Ve=x[Be];if(!Ve.deviceId){P=`第 ${Be+1} 条动作未选择有效目标设备。`,V();return}const ct=re.find(we=>we.id===Ve.deviceId);if(!ct||ct.floorId&&ct.floorId!==R){P=`第 ${Be+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,V();return}const ut=_l(ct,Ve.command);if(!ut.ok){P=`第 ${Be+1} 条动作指令与设备能力不匹配：${ut.error}`,V();return}const Ae=fp(Ve.command,Ve.targetValue);if(!Ae.ok){P=`第 ${Be+1} 条动作参数无效：${Ae.error}`,V();return}Ce.push({deviceId:Ve.deviceId,command:Ve.command,targetValue:Ae.value})}try{await t.createScene({projectId:O,floorId:R,name:xe,description:_e,actions:Ce}),xe="",_e="",await ve(),ye=!1,z=`快捷场景已保存（共绑定 ${Ce.length} 条联动动作）。`,V()}catch(Be){P=Be instanceof Error?Be.message:String(Be),V()}})}V();const $e=()=>{Q||(Q=!0,window.removeEventListener("hashchange",$e),M+=1,$())};return window.addEventListener("hashchange",$e,{once:!0}),$e}function hp(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${qe("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const Pl={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function ho(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function yp(e,t,a){let n="calendar",s=Ga();const l=io();let i=!1;const d=Za(await t.getSpatialTree(),a.scope);function f(H){return H.level!=="all-projects"&&d.projects.some(F=>F.id===H.projectId)?H.projectId:""}function S(H=""){return{projectId:H,calendar:{projectId:H,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function c(H){const F=d.projects.find(Je=>Je.id===H)?.name??"当前项目",P=d.buildings.filter(Je=>Je.projectId===H)[0],K=P?d.floors.find(Je=>Je.buildingId===P.id):void 0,ke=P?`${F} / ${P.name}`:F,Le=P&&K?`${P.name} ${K.name}`:ke;return[{id:"nr-1",groupName:"暖通运维组",scope:ke,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Le,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${F}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let p=f(s),h="",w=0,g=!1,j="",v=S(""),u=v.calendar.workdayStart,b=v.calendar.workdayEnd,$=!0,M=[];const Q=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let N="flat";const ce=t.mode!=="demo",ue={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},W={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},oe={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},fe={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Ue=c(p),ye="",xe="";async function _e(H,F=!0){const z=++w;if(p=H,h="",g=!!H,j="",M=[],ye="",xe="",Ue=c(H),!H){v=S(""),u=v.calendar.workdayStart,b=v.calendar.workdayEnd,g=!1,Te();return}F&&Te();try{const P=await t.getRuntimeSettings(H);if(z!==w||p!==H)return;v={...P,projectId:H,calendar:{...P.calendar,projectId:H}},h=H,u=v.calendar.workdayStart,b=v.calendar.workdayEnd,g=!1,Te()}catch(P){if(z!==w||p!==H)return;const K=Sa(P);h="",v=S(""),g=!1,j=K.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${K.detail}`,Te()}}function We(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(F=>{const z=Pl[F];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===F}" data-stab="${F}">
                  ${qe(z.icon,16)}
                  <span>${z.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Te(){if(i&&l.deferWhileComposing(Te))return;const H=!!p&&!g&&!j&&h===p&&v.projectId===p,F=a.scope.canEditSettings&&H,z=a.scope.activeOverrides.find(ae=>ae.module==="settings"&&ae.status==="active"),P=d.projects.find(ae=>ae.id===p)?.name??"当前项目",K=H?v.rules.filter(ae=>ae.category==="weather_area"):[],ke=H?v.rules.filter(ae=>ae.category==="metering_carbon"):[],Le=H?v.rules.filter(ae=>ae.category==="templates"):[],Je=Pl[n];Da(e,"settings",{scrollContext:[n,p,s],menu:We(),status:g?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?z?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Je.label}</h2>
                <p class="pacom-unified-subtitle">${Je.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:d,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${z?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${z.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(z.approvedBy)} ｜ 到期自动收回：${o(z.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(z.reason)}</span>
                      </div>
                    </div>`:""}
              ${ye?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(ye)}</span></div>`:""}
              ${j?`<div class="pacom-alert-banner">${o(j)}</div>`:""}
              ${xe?`<div class="pacom-alert-banner">${o(xe)}</div>`:""}

              ${p?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${H?`版本 v${v.calendar.version}`:g?"加载中…":"未就绪"}</span>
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
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(b)}" aria-label="工作日下班时间" ${F?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o(v.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(v.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${ce?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${$?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${$}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${F?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${H?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${F?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ce?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${Q.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${Q.map(ae=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(ae.date)}</span><span class="pacom-badge pacom-badge--accent">${o(ae.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(ae.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(ae.id)}" ${F?"":"disabled"}>移除</button>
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

                  ${M.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${M.length} 条</span>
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
                                ${M.map(ae=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(ae.ruleName)}</div>
                                        ${ae.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(ae.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(ae.beforeWindow)}</td>
                                      <td><strong>${o(ae.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${ae.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${ae.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:ce?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?ho([...K,...ke],F):n==="guardrails"?ho(Le,F):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!F||ce?"disabled":""}>
                              <option value="regional_station" ${ue.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ue.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(P)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(ue.billingArea)}" aria-label="计费面积" ${F?"":"disabled"} />
                          </div>
                        </div>
                        ${ho(K,F)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${N==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${N==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${N==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(ue.tariffYuan)}" aria-label="综合电价" ${F?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(ue.tariffPeak)}" aria-label="峰段电价" ${F?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(ue.tariffFlat)}" aria-label="平段电价" ${F?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(ue.tariffValley)}" aria-label="谷段电价" ${F?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${F?"":"disabled"}>
                              <option value="0.5271" ${ue.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ue.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${ho(ke,F)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ce?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!F||ce?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(W.minTemp)}" aria-label="最低设定温度" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(W.maxTemp)}" aria-label="最高设定温度" ${F?"":"disabled"} />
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
                                <option value="2h" ${W.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${W.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${W.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${W.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(W.readbackTimeoutSec)}" aria-label="回读超时阈值" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ce?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!F||ce?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${ho(Le,F)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(fe.dailyDigestTime)}" aria-label="每日简报发送时间" ${F?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${fe.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${F?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${fe.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${F?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(oe.delayMin)}" aria-label="自动派单延迟分钟数" ${F?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${F?"":"disabled"}>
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
                                <option value="暖通运维组" ${oe.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${oe.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${oe.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${oe.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${F?"":"disabled"}>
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
                                ${Ue.map(ae=>`
                                    <tr>
                                      <td><strong>${o(ae.groupName)}</strong></td>
                                      <td>${o(ae.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(ae.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(ae.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${ae.enabled}" data-toggle-nr="${o(ae.id)}" aria-label="切换 ${o(ae.groupName)} 通知规则" ${F?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:d.projects.length?hp(d):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Te(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:ae=>{s=ae;const le=f(ae);if(le!==p||!H){_e(le,!0);return}Te()}}),e.querySelectorAll("[data-stab]").forEach(ae=>{ae.addEventListener("click",()=>{n=ae.dataset.stab??"calendar",ye="",xe="",Te()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!F||ce||($=!$,ye=`法定节假日自动跳过已${$?"开启":"关闭"}。`,Te())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",ae=>{if(ae.preventDefault(),!F||ce)return;const le=new FormData(ae.currentTarget);Q.push({id:`sd-${Date.now()}`,date:String(le.get("date")??""),label:String(le.get("label")??""),mode:String(le.get("mode")??"保持工作日工况")}),ye="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Te()}),e.querySelectorAll("[data-del-sd]").forEach(ae=>{ae.addEventListener("click",()=>{if(!F||ce)return;const le=Q.findIndex(Ye=>Ye.id===ae.dataset.delSd);le>=0&&Q.splice(le,1),Te()})}),e.querySelectorAll("[data-tariff-mode]").forEach(ae=>{ae.addEventListener("click",()=>{N=ae.dataset.tariffMode??"flat",Te()})}),e.querySelectorAll("[data-energy-field]").forEach(ae=>{ae.addEventListener("change",()=>{if(!F||ce)return;const le=ae.dataset.energyField;le&&(ue[le]=ae.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!F||ce||(ye=N==="flat"?`能耗计费与气象口径已保存（面积 ${ue.billingArea} m² ｜ 综合电价 ¥${ue.tariffYuan}/kWh ｜ 因子 ${ue.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ue.tariffPeak} / 平 ¥${ue.tariffFlat} / 谷 ¥${ue.tariffValley}）。`,Te())}),e.querySelectorAll("[data-guard-field]").forEach(ae=>{ae.addEventListener("change",()=>{if(!F||ce)return;const le=ae.dataset.guardField;le&&(W[le]=ae.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!F||ce||(ye=`控制保护参数已保存（温区 ${W.minTemp}–${W.maxTemp}°C ｜ 超时 ${W.readbackTimeoutSec}s）。`,Te())}),e.querySelectorAll("[data-auto-wo]").forEach(ae=>{ae.addEventListener("change",()=>{if(!F)return;const le=ae.dataset.autoWo;le&&(oe[le]=ae.value),ye="超时自动派单配置已更新。",Te()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(ae=>{ae.addEventListener("click",()=>{if(!F)return;const le=ae.dataset.toggleAutowo;le&&(oe[le]=!oe[le],ye="自动派单保护策略已更新。",Te())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",ae=>{F&&(fe.dailyDigestTime=ae.currentTarget.value,ye=`每日晨间简报发送时刻已更新为 ${fe.dailyDigestTime}。`,Te())}),e.querySelectorAll("[data-notify-key]").forEach(ae=>{ae.addEventListener("click",()=>{if(!F)return;const le=ae.dataset.notifyKey;le&&(fe[le]=!fe[le],ye="消息通知偏好已更新。",Te())})}),e.querySelectorAll("[data-toggle-nr]").forEach(ae=>{ae.addEventListener("click",()=>{if(!F)return;const le=Ue.find(Ye=>Ye.id===ae.dataset.toggleNr);le&&(le.enabled=!le.enabled,ye=`工作组「${le.groupName}」的分流推送规则已${le.enabled?"启用":"停用"}。`,Te())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",ae=>{F&&(u=ae.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",ae=>{F&&(b=ae.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!H||!p)return;const ae=w,le=p;xe="";try{const Ye=await t.previewCalendarImpact(le,u,b);if(ae!==w||p!==le)return;M=Ye,Te()}catch(Ye){if(ae!==w||p!==le)return;xe=Ye instanceof Error?Ye.message:String(Ye),Te()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!F||!p||h!==p||v.projectId!==p)return;const ae=w,le=p,Ye=v.calendar.version;xe="";try{const J=await t.saveWorkCalendar(le,u,b,Ye);if(ae!==w||p!==le)return;v={...v,calendar:{...J,projectId:le}},u=J.workdayStart,b=J.workdayEnd,ye=`工作时间配置已保存至 v${J.version}（工作日 ${J.workdayStart}–${J.workdayEnd}）`,M=[],Te()}catch(J){if(ae!==w||p!==le)return;xe=J instanceof Error?J.message:String(J),Te()}}),e.querySelectorAll("[data-toggle-rule]").forEach(ae=>{ae.addEventListener("click",async()=>{if(!F||!p||h!==p||v.projectId!==p)return;const le=ae.dataset.toggleRule,Ye=v.rules.find(I=>I.id===le);if(!Ye)return;const J=w,x=p;xe="";try{if(await t.toggleRuntimeRule(le,ae.dataset.ruleNext==="true",Ye.version),J!==w||p!==x)return;const I=await t.getRuntimeSettings(x);if(J!==w||p!==x)return;v={...I,projectId:x,calendar:{...I.calendar,projectId:x}},h=x,ye="策略状态与版本回执已更新。",Te()}catch(I){if(J!==w||p!==x)return;xe=I instanceof Error?I.message:String(I),Te()}})})}await _e(p,!1)}const Rl="pacom.web.sidebar.collapsed",$p=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Js=[{id:"home",label:Ea.home,icon:"building-2"},{id:"analysis",label:Ea.analysis,icon:"chart-column"},{id:"alarms",label:Ea.alarms,icon:"triangle-alert"},{id:"scenes",label:Ea.scenes,icon:"sparkles"},{id:"settings",label:Ea.settings,icon:"settings-2"},{id:"deployment",label:Ea.deployment,icon:"network"}];function Qs(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Ea,e)?e:"home"}function Ut(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const In=new WeakMap;function Ip(e){In.get(e)?.()}async function jp(e,t,a,n,s,l){In.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:d}=uc(t);let f=a;const S=new Map;let c=Qs(),p=ia.persistent.getItem(Rl)==="1";const h=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",w=window.matchMedia("(max-width: 850px)");let g=!1,j=!1,v=!1,u="",b=!1,$=!1,M=!1;In.set(e,()=>{M=!0,d(),In.delete(e)});function Q(_){return f.orgId||f.orgName?[{id:f.orgId??"org-current",name:f.orgName??"当前机构",projectCount:_}]:f.scope.deploymentAccess==="project-directory"||_===0&&f.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:_}]}const N=()=>f.scope.deploymentAccess==="project-directory";let ce=!N()&&i.listOrganizations?await i.listOrganizations().catch(()=>Q(f.scope.allowedProjectIds.length)):Q(f.scope.allowedProjectIds.length);if(M)return;let ue=i.getActiveOrganizationId?.()||ce[0]?.id||"",W="",oe=!1,fe=null,Ue=0,ye={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function xe(_){return f.scope.visibleModules.includes(_)}function _e(){if(xe(c))return;const _=Js.find(R=>xe(R.id));if(!_&&!xe("account"))throw new Error("当前账号没有可访问的工作区。");c=_?.id??"account",history.replaceState(null,"","#"+c)}_e();function We(){return ce.find(_=>_.id===ue)??ce[0]??{id:f.orgId??"",name:f.orgName??"暂无机构信息",projectCount:0}}function Te(_){if(i.mode==="demo"&&_.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const R=_.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ut(R)}</span>`}async function H(_,R=F){if(!N()&&i.listOrganizations){const O=await i.listOrganizations().catch(()=>Q(_??f.scope.allowedProjectIds.length));if(R!==F||$||M)return;ce=O,ue=i.getActiveOrganizationId?.()||ce[0]?.id||""}else ce=Q(_??f.scope.allowedProjectIds.length),ue=ce[0]?.id??""}let F=0,z="loading",P=[],K=[],ke=new Map;async function Le(){if($||M)return;const _=++F;z="loading";let R=!1;const O=re=>re.catch(()=>(R=!0,[]));P=[],K=[],ke=new Map,ye={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const re=Za(await i.getSpatialTree(),f.scope);if(_!==F)return;const Ce=new Map(re.projects.map(mt=>[mt.id,mt.name])),Be=new Map(re.buildings.map(mt=>[mt.id,[Ce.get(mt.projectId),mt.name].join(" / ")]));if(N()){const mt=(wt,aa,Nt,Jt,Ct)=>({id:wt,title:aa,category:Nt,hash:"#deployment?sec="+Jt+"&scope="+encodeURIComponent(Ct)});K=[...re.projects.map(wt=>mt(wt.id,wt.name,"项目","projects","project:"+wt.id)),...re.buildings.map(wt=>mt(wt.id,Be.get(wt.id),"楼宇","buildings","building:"+wt.projectId+":"+wt.id)),...re.floors.map(wt=>{const aa=re.buildings.find(Nt=>Nt.id===wt.buildingId);return mt(wt.id,Be.get(aa.id)+" / "+wt.name,"楼层","floors","floor:"+aa.projectId+":"+aa.id+":"+wt.id)})];return}K=[...re.projects.map(mt=>({id:mt.id,title:mt.name,category:"项目",hash:"#home?project="+encodeURIComponent(mt.id)})),...re.buildings.map(mt=>({id:mt.id,title:Be.get(mt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(mt.id)})),...re.floors.map(mt=>({id:mt.id,title:[Be.get(mt.buildingId),mt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(mt.id)}))],le(),await H(re.projects.length,_);const Ve=[],ct=[],ut=[],Ae=[],we=new Map,Ne=[];for(let mt=0;mt<re.floors.length;mt+=6){if(_!==F)return;await Promise.all(re.floors.slice(mt,mt+6).map(async wt=>{const[aa,Nt,Jt,Ct]=await Promise.all([O(i.getFloorDevices(wt.id)),xe("alarms")?O(i.listAlarms(wt.id)):[],xe("alarms")?O(i.listWorkOrders(wt.id)):[],xe("scenes")?O(i.listScenes(wt.id)):[]]),Pt=re.buildings.find(zt=>zt.id===wt.buildingId),pa=[re.projects.find(zt=>zt.id===Pt?.projectId)?.name,Pt?.name,wt.name].filter(Boolean).join(" / ");if(xe("deployment")){const zt="#deployment?sec=floors&floor="+encodeURIComponent(wt.id);wt.plan&&Ne.push({id:wt.id,title:pa+" · 楼层图",category:"图纸",hash:zt});for(const Vt of i.listFloorDocs?await O(i.listFloorDocs(wt.id)):[])Ne.push({id:Vt.id,title:pa+" · "+Vt.name,category:Vt.category,hash:zt+"&tab=docs"})}for(const zt of aa)zt.floorId===wt.id&&(!f.scope.allowedZoneIds?.length||f.scope.allowedZoneIds.includes(zt.logicalZoneId??""))&&(Ve.push(zt),we.set(zt.id,pa));const Ca=wi(wt.id,f.scope,aa,Nt,Jt);ct.push(...Ca.alarms),ut.push(...Ca.orders);const Pa=new Set(Ve.map(zt=>zt.id));Ae.push(...Ct.filter(zt=>zt.floorId===wt.id&&(!f.scope.allowedZoneIds?.length||zt.actions.every(Vt=>Pa.has(Vt.deviceId)))))}))}if(_!==F)return;P=Ne.sort((mt,wt)=>mt.title.localeCompare(wt.title,"zh-CN",{numeric:!0})),ke=we,ye={devices:Ve,zones:re.zones,alarms:ct,workOrders:ut,scenes:Ae},Ue=ct.filter(mt=>mt.status==="active").length,B()}catch{R=!0}finally{_===F&&(z=R?"partial":"ready",le())}}function Je(){const _=Js.filter(O=>xe(O.id));let R=!1;return _.map(O=>`
        ${(O.id==="settings"||O.id==="deployment")&&!R?(R=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${O.id}" data-route="${O.id}" aria-current="${c===O.id?"page":"false"}" aria-label="${O.label}" title="${O.label}">
          ${qe(O.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${O.label}</span>
          ${O.id==="alarms"&&Ue>0?`<span class="pacom-nav-count" title="待处理告警 ${Ue} 条">${Ue}</span>`:""}
        </a>`).join("")}function ae(){const _=W.trim().toLowerCase(),R=Js.filter(we=>xe(we.id)),O=_?R.filter(we=>we.label.toLowerCase().includes(_)).slice(0,4):R,re=_?ye.devices.filter(we=>`${we.name} ${we.id} ${we.category} ${ke.get(we.id)??""}`.toLowerCase().includes(_)).slice(0,5):ye.devices.slice(0,3),Ce=_?ye.zones.filter(we=>we.name.toLowerCase().includes(_)).slice(0,3):[],Be=xe("alarms")?_?ye.alarms.filter(we=>`${we.title} ${we.message} ${we.id}`.toLowerCase().includes(_)).slice(0,4):ye.alarms.filter(we=>we.status==="active").slice(0,2):[],Ve=xe("alarms")?_?ye.workOrders.filter(we=>`${we.title} ${we.id}`.toLowerCase().includes(_)).slice(0,3):[]:[],ct=xe("scenes")?_?ye.scenes.filter(we=>`${we.name} ${we.description}`.toLowerCase().includes(_)).slice(0,3):[]:[],ut=xe("deployment")?_?P.filter(we=>`${we.title} ${we.category}`.toLowerCase().includes(_)).slice(0,4):P.slice(0,2):[],Ae=[];if(_){const we=_.split(/\s+/),Ne=K.filter(mt=>we.every(wt=>mt.title.toLowerCase().includes(wt))).slice(0,6);Ne.length&&Ae.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Ne.map(mt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ut(mt.hash)}"><span>${Ut(mt.title)}</span><span class="pacom-badge pacom-badge--neutral">${mt.category}</span></button>`).join(""))}return re.length&&Ae.push(`<div class="pacom-search-group">${_?"设备（首页）":"常用设备直达"}</div>`+re.map(we=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(we.floorId)}&amp;device=${encodeURIComponent(we.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(we.name)}<small class="pacom-row-sub" style="display:block">${Ut(ke.get(we.id)??"")}</small></span><span class="pacom-badge ${we.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${we.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Ce.length&&Ae.push('<div class="pacom-search-group">功能区</div>'+Ce.map(we=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(we.floorId)}&amp;zone=${encodeURIComponent(we.id)}"><span>${Ut(we.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Be.length&&Ae.push(`<div class="pacom-search-group">${_?"告警":"待处理告警"}</div>`+Be.map(we=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(we.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(we.title)}</span><span class="pacom-badge pacom-badge--warning">${we.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ve.length&&Ae.push('<div class="pacom-search-group">运维工单</div>'+Ve.map(we=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(we.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(we.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ct.length&&Ae.push('<div class="pacom-search-group">场景</div>'+ct.map(we=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ut(we.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ut.length&&Ae.push('<div class="pacom-search-group">图纸与工程文档</div>'+ut.map(we=>`<button type="button" class="pacom-search-hit" data-search-hash="${we.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(we.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ut(we.category)}</span></button>`).join("")),O.length&&Ae.push('<div class="pacom-search-group">工作区</div>'+O.map(we=>`<button type="button" class="pacom-search-hit" data-search-hash="#${we.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${qe(we.icon,14)}${Ut(we.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),z!=="ready"&&Ae.push(`<div class="pacom-nav-empty" role="status">${z==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),Ae.length?Ae.join(""):`<div class="pacom-nav-empty">未找到与「${Ut(W)}」匹配的设备、区域、告警、工单或图纸</div>`}function le(){const _=e.querySelector('[data-role="cmd-body"]');if(!oe||!_)return;const R=document.activeElement,O=R&&_.contains(R)?R.dataset.searchHash:void 0;_.innerHTML=ae(),Ye(_),O&&(_.querySelector(`[data-search-hash="${CSS.escape(O)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Ye(_){_.querySelectorAll("[data-search-hash]").forEach(R=>{R.addEventListener("click",()=>{const O=R.dataset.searchHash||"#home";oe=!1,W="",I(),g=!1,window.location.hash===O?(c=Qs(),X(!0)):window.location.hash=O})})}function J(){oe=!1,I();const _=w.matches&&!g?"mobile-menu-btn":"open-cmd";(fe?.isConnected?fe:e.querySelector(`[data-role="${_}"]`))?.focus(),fe=null}function x(){const _=document.activeElement;fe=_ instanceof HTMLElement&&_!==document.body?_:null,j=!1,A(),oe=!0,I()}function I(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!oe)return;const _=document.createElement("div");_.className="pacom-cmd-scrim",_.dataset.role="cmd-scrim",_.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${qe("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ut(W)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ae()}
        </div>
      </div>
    `,e.appendChild(_),_.addEventListener("click",re=>{re.target===_&&J()});const R=_.querySelector('[data-role="cmd-input"]'),O=_.querySelector('[data-role="cmd-body"]');O&&Ye(O),_.addEventListener("keydown",re=>{if(re.isComposing||re.keyCode===229)return;const Ce=Array.from(_.querySelectorAll("[data-search-hash]")),Be=Ce.indexOf(document.activeElement);if(Ce.length&&(re.key==="ArrowDown"||re.key==="ArrowUp"))re.preventDefault(),Ce[re.key==="ArrowDown"?(Be+1)%Ce.length:Be<=0?Ce.length-1:Be-1]?.focus();else if(re.key==="Tab"){const Ve=Ce.at(-1)??R;re.shiftKey&&document.activeElement===R?(re.preventDefault(),Ve?.focus()):!re.shiftKey&&document.activeElement===Ve&&(re.preventDefault(),R?.focus())}}),R?.focus(),R?.addEventListener("input",re=>{W=re.currentTarget.value,le()})}function Z(){return!N()&&f.role==="org_admin"&&!!i.createOrganization}function ne(){if(!j)return"";const _=f.displayName.slice(0,1)||"U",R=Z();return`
      <div class="pacom-org-popover ${p?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${u?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ut(u)}</div>`:""}
        ${ce.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':ce.map(O=>{const re=O.id===ue;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${re}" data-pop-org="${Ut(O.id)}" ${b?"disabled":""}>
                    ${Te(O)}
                    <span class="pacom-pop-text">
                      <b>${Ut(O.name)}</b>
                      <small>${O.projectCount>0?`${O.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${re?qe("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${R?v?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${b?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${qe("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${qe("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${Ut(_)}</span>
          <span class="pacom-pop-text">
            <b>${Ut(f.displayName)}</b>
            <small>${Ut(f.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${qe("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let ve=null,Pe=0,V=null;function $e(){const _=e.querySelector(".pacom-skip-to-content");_&&(_.hidden=!V);const R=w.matches&&V?e.querySelector(".pacom-mobile-bar"):V;l?.(R)}function me(_){_.target instanceof HTMLElement&&(V=_.target,$e())}function Ie(){Pe++,V=null,$e(),ve?.(),ve=null}async function ge(_){Ie(),c!=="deployment"&&S.clear();const R=Pe,O=new Proxy(i,{get(Ce,Be){const Ve=Reflect.get(Ce,Be);if(typeof Ve!="function")return Ve;const ct=()=>{if(R!==Pe)throw new DOMException("工作区已关闭","AbortError")};return(...ut)=>{ct();const Ae=Ve.apply(Ce,ut);return Ae instanceof Promise?Ae.then(we=>(ct(),we)):Ae}}}),re=Ce=>{R===Pe?ve=Ce??null:Ce?.()};_e(),document.title=`${Ea[c]} ｜ PACOM Station`;try{switch(c){case"home":re(await cp(_,O,f));return;case"analysis":await Pc(_,O,f);return;case"alarms":await Ic(_,O,f);return;case"scenes":re(await bp(_,O,f));return;case"settings":await yp(_,O,f);return;case"deployment":re(await np(_,O,f,We().name,Ce=>{R!==Pe||M||$||(f=Ce,s?.(Ce),B(),Le())},S));return;case"account":await yc(_,O,f,Ce=>{R===Pe&&(f=Ce,s?.(Ce),B(),A())},Ee);return}}catch(Ce){if(R===Pe)throw Ce}}async function Ee(){j=!1,g=!1,oe=!1,Yi(),k();try{await i.logout()}finally{window.location.hash="#login",n()}}function B(){const _=e.querySelector('[data-role="nav-list"]');if(!_)return;const R=document.activeElement,O=R instanceof HTMLElement&&_.contains(R)?R.dataset.route:void 0;_.innerHTML=Je(),O&&_.querySelector(`[data-route="${CSS.escape(O)}"]`)?.focus({preventScroll:!0})}function A(){e.querySelector('[data-role="org-popover"]')?.remove();const _=e.querySelector('[data-role="org-menu-btn"]');if(_&&_.setAttribute("aria-expanded",String(j)),!j)return;const R=document.createElement("div");R.innerHTML=ne().trim();const O=R.firstElementChild;O&&(e.appendChild(O),D())}async function de(_){if(!i.switchOrganization||b)return;b=!0,u="";const R=Ga();let O=!1;$=!0,S.clear(),s?.(null),F++,Ie(),d(),j=!1,oe=!1,Ue=0,P=[],K=[],ke.clear(),ye={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Yi();const re=(Be,Ve=!1)=>{M||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ut(Be)}</p>${Ve?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Ce()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Ee()))},Ce=async()=>{re("正在确认机构和访问范围…");try{const Be=await i.getSession();if(M)return;if(!Be){k(),window.location.hash="#login",n();return}if(O&&(Be.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==_)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ve,ct]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(M)return;f=Be,s?.(Be),ce=ct??Q(Ve.projects.length),ue=Be.orgId??i.getActiveOrganizationId?.()??"",_a({level:"all-projects"}),$=!1,b=!1,g=!1,v=!1,c="home",history.replaceState(null,"","#home"),await X(!0),Le()}catch(Be){re(Be instanceof Error?Be.message:"机构权限加载失败。",!0)}};re("正在切换机构…");try{await i.switchOrganization(_),O=!0,M||await Ce()}catch(Be){if(M)return;typeof Be=="object"&&Be!==null&&"status"in Be&&Be.status===403?($=!1,b=!1,j=!0,u=Be instanceof Error?Be.message:"无权切换机构",s?.(f),_a(R),await X(!0),Le()):re(Be instanceof Error?Be.message:"未能确认机构切换结果。",!0)}}function D(){e.querySelectorAll("[data-pop-org]").forEach(_=>{_.addEventListener("click",()=>{const R=_.dataset.popOrg;if(R){if(R===ue){j=!1,u="",A();return}de(R)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",_=>{_.stopPropagation(),u="",v=!v,A(),v&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async _=>{if(_.preventDefault(),!Z()||!i.createOrganization||b)return;const R=new FormData(_.currentTarget),O=String(R.get("orgName")??"").trim();if(!O)return;b=!0,u="",A();let re;try{re=await i.createOrganization(O)}catch(Ce){b=!1,u=Ce instanceof Error&&Ce.message.trim()?Ce.message.trim():"新建机构失败，请稍后重试。",A();return}b=!1,await de(re.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(_=>{_.addEventListener("click",()=>{j=!1,v=!1,g=!1,c="account",window.location.hash==="#account"?X(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Ee()})}async function X(_){if($||M)return;const R=e.querySelector('[data-role="main-stage"]');if(!_&&R){const re=e.querySelector(".pacom-nav-rail");re&&(re.classList.toggle("is-collapsed",p&&!w.matches),re.classList.toggle("is-mobile-open",g),re.inert=w.matches&&!g);const Ce=e.querySelector('[data-role="mobile-scrim"]');Ce&&Ce.classList.toggle("is-open",g),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(g)),A();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${c}-content" hidden>跳至${c==="deployment"?"部署":Ea[c]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${g}" aria-label="打开导航菜单">
            ${qe("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Ea[c]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ut(f.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${g?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${p&&!w.matches?"is-collapsed":""} ${g?"is-mobile-open":""}" aria-label="主导航" ${w.matches&&!g?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${$p}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${p?"展开侧栏":"收起侧栏"}" aria-label="${p?"展开侧栏":"收起侧栏"}">
              ${qe("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${h}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${qe("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${h}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Je()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${c==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${j}" aria-label="${Ut(We().name)}，机构与账户" title="${Ut(We().name)} ｜ ${Ut(f.displayName)}">
              ${Te(We())}
              <span class="pacom-org-name">${Ut(We().name)}</span>
              ${qe("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{p=!p,j=!1,ia.persistent.setItem(Rl,p?"1":"0");const re=e.querySelector(".pacom-nav-rail"),Ce=e.querySelector('[data-role="toggle-sidebar"]');re&&re.classList.toggle("is-collapsed",p),Ce&&(Ce.title=p?"展开侧栏":"收起侧栏",Ce.setAttribute("aria-label",Ce.title),Ce.innerHTML=qe("panel-left",16)),A()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",x),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{g=!g,X(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{g=!1,j=!1,X(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",re=>{re.stopPropagation(),j=!j,j||(u=""),A()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",re=>{if(re.button!==0||re.ctrlKey||re.metaKey||re.shiftKey||re.altKey)return;const Ce=re.target instanceof Element?re.target.closest("a[data-route]"):null;Ce?.dataset.route===c&&(g&&Ce.hash!==window.location.hash||(re.preventDefault(),g&&(g=!1,X(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",re=>{re.preventDefault(),g&&(g=!1,X(!1));const Ce=e.querySelector(".pacom-workspace-content");Ce&&(Ce.scrollTop=0,Ce.focus())}),A(),I();const O=e.querySelector('[data-role="main-stage"]');O&&await ge(O)}const De=_=>{const R=_.target;j&&!R?.closest('[data-role="org-popover"]')&&!R?.closest('[data-role="org-menu-btn"]')&&(j=!1,u="",A())},it=_=>{if(_.isComposing||_.keyCode===229||$||M)return;const R=(_.metaKey||_.ctrlKey)&&_.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){R&&_.preventDefault();return}if(R){_.preventDefault(),oe?J():x();return}_.key==="Escape"&&(oe?(_.preventDefault(),_.stopImmediatePropagation(),J()):j?(_.preventDefault(),_.stopImmediatePropagation(),j=!1,u="",A(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):g&&(_.preventDefault(),_.stopImmediatePropagation(),g=!1,X(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},et=()=>{if($||M)return;d(),c=Qs(),j=!1,g=!1,oe=!1,X(!0),Le()},nt=()=>{g=!1,$e(),X(!1)};function k(){M=!0,S.clear(),F++,Ie(),d(),e.removeEventListener("pacom-workspace-header",me),document.removeEventListener("click",De),document.removeEventListener("keydown",it,!0),w.removeEventListener("change",nt),window.removeEventListener("hashchange",et),In.get(e)===k&&In.delete(e)}In.set(e,k),e.addEventListener("pacom-workspace-header",me),document.addEventListener("click",De),document.addEventListener("keydown",it,!0),w.addEventListener("change",nt),window.addEventListener("hashchange",et),await X(!0),Le()}const Na=["password","sms"];function ei(e){return/^[^\s@]+@[^\s@]+$/.test(Rt(e))}function ti(e){const t=xs(e);return t==="cn"||t==="phone"}const So=new WeakMap;function Ep(e){So.get(e)?.()}function Lp(e,t,a,n){So.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),d=s.has("password-email"),f=d&&!l&&!i,S=l&&!d&&!i,c=tc(s),p=c??"登录账号",h=typeof a=="function"?void 0:a.reconnect;let w=!1,g=!1;const j=(n?.prefillAccount??"").trim();let v=f&&!ei(j)?"":j,u="",b=ti(j)?j:"",$="",M=!1,Q=(n?.notice??"").trim(),N={},ce="",ue=!1,W="",oe=0,fe=null,Ue=0,ye=null,xe=1,_e="",We="",Te="",H="",F=!1,z=!1,P={},K="",ke=0,Le=null,Je=0,ae=null,le=null,Ye=null,J=null,x=!1;const I=Li(e);function Z(R){R.key==="Escape"&&ye&&(R.preventDefault(),X())}function ne(){oe=0,fe!==null&&(window.clearInterval(fe),fe=null)}function ve(){ke=0,Le!==null&&(window.clearInterval(Le),Le=null)}function Pe(){le?.(),le=null,Ye?.(),Ye=null}function V(){x=!0,J?.(),J=null,Pe(),I.destroy(),ne(),ve(),document.removeEventListener("keydown",Z),e.classList.remove("bare-login"),So.get(e)===V&&So.delete(e)}document.addEventListener("keydown",Z),So.set(e,V);function $e(R=60){ne(),oe=R,fe=window.setInterval(()=>{oe-=1,oe<=0&&ne();const O=e.querySelector('[data-act="send-sms"]');O&&(O.disabled=oe>0,O.textContent=oe>0?`${oe} 秒后重发`:W?"重新获取":"获取验证码")},1e3)}function me(R=60){ve(),ke=R,Le=window.setInterval(()=>{ke-=1,ke<=0&&ve();const O=e.querySelector('[data-act="reset-resend"]');O&&(O.disabled=ke>0||z,O.textContent=ke>0?`${ke} 秒后重发`:"重新获取")},1e3)}function Ie(R){Q=R.trim();const O=e.querySelector('[data-role="login-notice"]');if(!Q){O?.remove();return}if(O){const Ce=O.querySelector("span");Ce&&(Ce.textContent=Q);return}const re=e.querySelector(".au-h1");re&&re.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${eo}<span>${o(Q)}</span></div>`)}function ge(){const R=e.querySelector("#au-login-ferr");if(R)if(ce){R.hidden=!1;const O=R.querySelector('[data-role="ferr-text"]');O&&(O.textContent=ce)}else R.hidden=!0}function Ee(R){const O=e.querySelector(`.au-field[data-f="${R}"]`),re=e.querySelector(`#au-${R}`),Ce=e.querySelector(`#au-${R}-err`),Be=N[R]??"";O?.classList.toggle("bad",!!Be),re?.setAttribute("aria-invalid",Be?"true":"false"),Ce&&(Ce.textContent=Be)}function B(R,O){const re=R.querySelector(`.au-field[data-f="${O}"]`),Ce=R.querySelector(`#au-${O}`),Be=R.querySelector(`#au-${O}-err`),Ve=P[O]??"";re?.classList.toggle("bad",!!Ve),Ce?.setAttribute("aria-invalid",Ve?"true":"false"),Be&&(Be.textContent=Ve)}function A(R){const O=R.querySelector("#au-rs-ferr");if(O)if(K){O.hidden=!1;const re=O.querySelector('[data-role="rs-ferr-text"]');re&&(re.textContent=K)}else O.hidden=!0}function de(){const R=e.querySelector('form[data-form="login"] fieldset'),O=e.querySelector('form[data-form="login"] button[type="submit"]');R&&(R.disabled=ue),O&&(O.disabled=ue,O.innerHTML=ue?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function D(R,O){I.close(),ae=O??(document.activeElement instanceof HTMLElement?document.activeElement:null),ye=R,et(),R==="reset"?e.querySelector(xe===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function X(R=!0){if(!ye)return;I.close(),ye=null,Je+=1,z=!1,ve(),Pe(),et();const O=ae;ae=null,R&&O&&document.contains(O)&&O.focus({preventScroll:!0})}function De(R){const O=R?"au-account-scrim is-no-anim":"au-account-scrim";if(xe===1){const Ce=_e.trim().length>0&&!z;return`
        <div class="${O}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Fo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":ms["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${z?"disabled":""}>
                  <div class="au-field ${P.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(_e)}" aria-invalid="${P.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(P.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${K?"":"hidden"}>
                    ${tn}
                    <span data-role="rs-ferr-text">${o(K)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Ce?"":"disabled"}>
                ${z?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${O}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Fo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${eo}<span>如该账户已注册，验证码已发送至 ${o(We)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${z?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${z?"disabled":""}>
                <div class="au-field ${P.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Te)}" aria-invalid="${P.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${ke>0||z?"disabled":""}>
                      ${ke>0?`${ke} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(P.rs_code??"")}</p>
                </div>

                <div class="au-field ${P.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Xn("au-rs-pwd-info","设置新密码说明",gi)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${F?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(H)}" aria-invalid="${P.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${F?"隐藏密码":"显示密码"}">
                      ${F?on:nn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(P.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${K?"":"hidden"}>
                  ${tn}
                  <span data-role="rs-ferr-text">${o(K)}</span>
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
    `}function it(R){return ye?ye==="reset"?De(R):ye==="contact"?rr():"":""}function et(){const R=e.querySelector('[data-role="modal-host"]');if(!R)return;const O=R.childElementCount>0;if(Pe(),I.close(),R.innerHTML=it(O),!ye)return;le=ur(R.querySelector(".au-account-dlg")),Ye=pr(R),R.querySelectorAll('[data-act="close-modal"]').forEach(ct=>{ct.addEventListener("click",()=>X())}),R.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ct=>{ct.target===ct.currentTarget&&X()});const re=R.querySelector("#au-rs_id"),Ce=R.querySelector('[data-role="reset-submit"]');re?.addEventListener("input",()=>{_e=re.value,Ce&&(Ce.disabled=_e.trim().length===0||z),(P.rs_id||K)&&(delete P.rs_id,K="",B(R,"rs_id"),A(R))}),R.querySelector("#au-reset-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),z)return;P={},K="";const ut=Rt(re?.value??_e);_e=ut;const Ae=ls(ut);if(Ae){P.rs_id=Ae,B(R,"rs_id"),re?.focus({preventScroll:!0});return}const we=++Je;z=!0,et();try{const Ne=await t.sendVerificationCode({target:ut,purpose:"reset"});if(x||ye!=="reset"||we!==Je)return;z=!1,We=Ne.maskedTarget||an(ut),Te="",H="",P={},K="",xe=2,me(Ne.cooldownSeconds||60),et(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Ne){if(x||ye!=="reset"||we!==Je)return;z=!1,K=Ne instanceof Error?Ne.message:"暂时无法发送验证码，请稍后再试。",et(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),R.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{z||(Je+=1,ve(),xe=1,Te="",H="",P={},K="",et(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Be=R.querySelector("#au-rs_code"),Ve=R.querySelector("#au-rs_pwd");Be?.addEventListener("input",()=>{Te=Be.value.replace(/\D/g,"").slice(0,6),Be.value=Te,(P.rs_code||K)&&(delete P.rs_code,K="",B(R,"rs_code"),A(R))}),Ve?.addEventListener("input",()=>{H=Ve.value,(P.rs_pwd||K)&&(delete P.rs_pwd,K="",B(R,"rs_pwd"),A(R))}),R.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ct=>{F=!F;const ut=ct.currentTarget;if(Ve){const Ae=Ve.selectionStart,we=Ve.selectionEnd;Ve.type=F?"text":"password",Ve.focus({preventScroll:!0}),Ae!==null&&we!==null&&Ve.setSelectionRange(Ae,we)}ut.setAttribute("aria-label",F?"隐藏密码":"显示密码"),ut.innerHTML=F?on:nn}),R.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(ke>0||z)return;const ct=Rt(_e),ut=++Je,Ae=R.querySelector('[data-act="reset-resend"]');Ae&&(Ae.disabled=!0,Ae.textContent="发送中…"),K="",A(R);try{const we=await t.sendVerificationCode({target:ct,purpose:"reset"});if(x||ye!=="reset"||xe!==2||ut!==Je)return;We=we.maskedTarget||an(ct),me(we.cooldownSeconds||60),Ae&&(Ae.disabled=!0,Ae.textContent=`${ke} 秒后重发`),Be?.focus({preventScroll:!0})}catch(we){if(x||ye!=="reset"||xe!==2||ut!==Je)return;Ae&&(Ae.disabled=!1,Ae.textContent="重新获取"),K=we instanceof Error?we.message:"暂时无法发送验证码，请稍后再试。",A(R)}}),R.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),z)return;P={},K="",/^\d{6}$/.test(Te.trim())||(P.rs_code="请输入 6 位验证码");const ut=vi(H);if(ut&&(P.rs_pwd=ut),B(R,"rs_code"),B(R,"rs_pwd"),A(R),Object.keys(P).length>0){const we=Object.keys(P)[0];R.querySelector(`#au-${we}`)?.focus({preventScroll:!0});return}const Ae=Rt(_e);z=!0,et();try{if(await t.confirmPasswordReset({account:Ae,verificationCode:Te.trim(),newPassword:H}),x)return;X(!1),v=f&&!ei(Ae)?"":Ae,u="",ti(Ae)&&(b=Ae),ce="",N={},w?k("password",!1):(nt(),ge()),Ie("密码已重置，请使用新密码登录"),e.querySelector(v?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(we){if(x||ye!=="reset")return;z=!1,K=we instanceof Error?we.message:"验证码不正确或已过期，请检查后重试。",et(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function nt(){I.close();const R=`
      <span data-role="login-novcode-wrap" ${W?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,O=w?`
        <div class="au-field ${N.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(b)}" aria-invalid="${N.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${oe>0?"disabled":""}>
              ${oe>0?`${oe} 秒后重发`:W?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(N.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!h?ms["sms-login"]:W?`验证码已发送至 ${o(W)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${N.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${p}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${f?"email":S?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(v)}" aria-invalid="${N.id?"true":"false"}" />
          </div>
          ${c?"":`<p class="au-hint" role="status">${Qr}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(N.id??"")}</p>
        </div>
      `,re=w?`
        <div class="au-field ${N.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${R}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o($)}" aria-invalid="${N.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${o(N.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${N.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${g?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(u)}" aria-invalid="${N.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${g?"隐藏密码":"显示密码"}">
              ${g?on:nn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(N.pwd??"")}</p>
        </div>
      `,Ce=e.querySelector('[data-role="fields-host"]');if(Ce){if(Ce.setAttribute("aria-labelledby",w?"au-tab-sms":"au-tab-password"),Ce.innerHTML=`${O}${re}`,h){Ce.querySelectorAll("input").forEach(Be=>{Be.readOnly=!0}),Ce.querySelectorAll("button").forEach(Be=>{Be.disabled=!0});return}_(Ce)}}function k(R,O=!1){const re=R==="sms";w===re||ue||(re&&!b.trim()&&ti(v)?b=v.trim():!re&&l&&!v.trim()&&b.trim()&&(v=b.trim()),w=re,N={},ce="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Ce=>{const Be=Ce.dataset.mode===R;Ce.setAttribute("aria-selected",String(Be)),Ce.tabIndex=Be?0:-1,Be&&O&&Ce.focus({preventScroll:!0})}),Ln(e),nt(),ge(),O||(w?W?e.querySelector("#au-scode")?.focus({preventScroll:!0}):b.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(v.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function _(R){const O=R.querySelector("#au-id"),re=R.querySelector("#au-pwd"),Ce=R.querySelector("#au-sphone"),Be=R.querySelector("#au-scode");O?.addEventListener("input",()=>{v=O.value,(N.id||ce)&&(delete N.id,ce="",Ee("id"),ge())}),re?.addEventListener("input",()=>{u=re.value,(N.pwd||ce)&&(delete N.pwd,ce="",Ee("pwd"),ge())}),Ce?.addEventListener("input",()=>{if(b=Ce.value,Ue+=1,W||oe>0){W="",ne();const Ve=R.querySelector("#au-sphone-hint");Ve&&(Ve.textContent="");const ct=R.querySelector('[data-role="login-novcode-wrap"]');ct&&(ct.hidden=!0),I.close();const ut=R.querySelector('[data-act="send-sms"]');ut&&(ut.disabled=!1,ut.textContent="获取验证码")}(N.sphone||ce)&&(delete N.sphone,ce="",Ee("sphone"),ge())}),Be?.addEventListener("input",()=>{$=Be.value.replace(/\D/g,"").slice(0,6),Be.value=$,(N.scode||ce)&&(delete N.scode,ce="",Ee("scode"),ge())}),R.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ve=>{g=!g;const ct=Ve.currentTarget,ut=R.querySelector("#au-pwd");if(ut){const Ae=ut.selectionStart,we=ut.selectionEnd;ut.type=g?"text":"password",ut.focus({preventScroll:!0}),Ae!==null&&we!==null&&ut.setSelectionRange(Ae,we)}ct.setAttribute("aria-label",g?"隐藏密码":"显示密码"),ct.innerHTML=g?on:nn}),R.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ve=Ha(b);if(Ve){N={...N,sphone:Ve},Ee("sphone"),R.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete N.sphone,Ee("sphone");const ct=Rt(b),ut=++Ue,Ae=R.querySelector('[data-act="send-sms"]');Ae&&(Ae.disabled=!0,Ae.textContent="发送中…");try{const we=await t.sendVerificationCode({target:ct,purpose:"login"});if(x||ut!==Ue||Rt(b)!==ct)return;W=we.maskedTarget||an(ct);const Ne=R.querySelector("#au-sphone-hint");Ne&&(Ne.textContent=`验证码已发送至 ${W}`);const mt=R.querySelector('[data-role="login-novcode-wrap"]');mt&&(mt.hidden=!1),$e(we.cooldownSeconds||60),Ae&&(Ae.disabled=!0,Ae.textContent=`${oe} 秒后重发`),R.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(we){if(x||ut!==Ue||Rt(b)!==ct)return;Ae&&(Ae.disabled=!1,Ae.textContent=W?"重新获取":"获取验证码"),ce=we instanceof Error?we.message:"暂时无法发送验证码，请稍后再试。",ge()}}),R.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ve=>{xe=1,_e=(w?b:v).trim(),We="",Te="",H="",F=!1,z=!1,P={},K="",ve(),D("reset",Ve.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${nr}</div>
            <h1 class="au-h1">登录</h1>
            ${h?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${eo}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${Q?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${eo}<span>${o(Q)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${tn}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${h?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${h?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${h?"disabled":""}>注册</button>
              </p>
            </div>
          </main>
        </div>
        ${lr()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,h&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",h,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",R=>{M=R.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async R=>{if(R.preventDefault(),!(ue||typeof a!="function")){if(N={},ce="",w){const O=Ha(b);O&&(N.sphone=O),/^\d{6}$/.test($.trim())||(N.scode="请输入 6 位验证码"),Ee("sphone"),Ee("scode")}else{if(!v.trim())N.id="请输入"+p;else if(f&&!ei(v))N.id="请输入有效的电子邮箱";else if(S){const O=Ha(v);O&&(N.id=O)}u||(N.pwd="请输入密码"),Ee("id"),Ee("pwd")}if(ge(),Object.keys(N).length>0){const O=Object.keys(N)[0];e.querySelector(`#au-${O}`)?.focus({preventScroll:!0});return}ue=!0,de();try{const O=await t.login({method:w?"sms":"password",account:Rt(w?b:v),...w?{smsCode:$.trim()}:{password:u},rememberMe:M});if(x)return;V(),a(O)}catch(O){if(x)return;ue=!1,ce=O instanceof Error?O.message:w?"验证码不正确或已过期":"账户或密码不正确",de(),ge()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{h||(n?.onOpenRegister?(V(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(R=>{R.addEventListener("click",()=>{const O=R.dataset.mode;O&&k(O,!1)}),R.addEventListener("keydown",O=>{const re=w?"sms":"password",Ce=Na.indexOf(re);O.key==="ArrowRight"?(O.preventDefault(),k(Na[(Ce+1)%Na.length],!0)):O.key==="ArrowLeft"?(O.preventDefault(),k(Na[(Ce-1+Na.length)%Na.length],!0)):O.key==="Home"?(O.preventDefault(),k(Na[0],!0)):O.key==="End"&&(O.preventDefault(),k(Na[Na.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",R=>{D("contact",R.currentTarget)}),nt(),Ln(e),J=dr(e),v.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const ai="请阅读并同意《隐私保护声明》和《使用条款》。",Ua=["join","apply"],xn=1e3,Gn=50,is=60,zl=110,xo=new WeakMap;function wp(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(yo,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function Cp(e){xo.get(e)?.()}function qp(e,t,a){xo.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,d=null,f=null,S=null,c=a.initialJoinReceipt??null,p=a.initialApplyReceipt??null,h="",w=!1,g=null;const j=(a.inviteToken??"").trim(),v=!!(a.isInviteRoute||j),u=a.currentSession??null;let b=!1,$=null,M=null,Q="",N="",ce="",ue="",W=0,oe=null,fe=0,Ue="",ye=!1,xe=!1,_e=ol(a.prefillCode??""),We="",Te=!1,H=0,F="",z="",P="",K="",ke="",Le=!1,Je=!1,ae="",le=0,Ye=null,J=0,x="",I="",Z="",ne="",ve="",Pe="",V="",$e="",me="",Ie=!1,ge="",Ee=0,B=null,A=0,de=null,D={},X="",De=!1;const it=Li(e);function et(y){y.key==="Escape"&&l&&(y.preventDefault(),Ae())}function nt(){le=0,Ye!==null&&(window.clearInterval(Ye),Ye=null)}function k(){Ee=0,B!==null&&(window.clearInterval(B),B=null)}function _(){W=0,oe!==null&&(window.clearInterval(oe),oe=null)}function R(){f?.(),f=null,S?.(),S=null}function O(){n=!0,g?.(),g=null,R(),it.destroy(),nt(),k(),_(),de!==null&&(window.clearTimeout(de),de=null),document.removeEventListener("keydown",et),e.classList.remove("bare-login"),xo.get(e)===O&&xo.delete(e)}document.addEventListener("keydown",et),xo.set(e,O);function re(y){nt(),le=y,Ye=window.setInterval(()=>{le-=1,le<=0&&nt();const C=e.querySelector('[data-act="jn-send-code"]');C&&(C.disabled=le>0,C.textContent=le>0?`${le} 秒后重发`:ae?"重新获取":"获取验证码")},1e3)}function Ce(y){k(),Ee=y,B=window.setInterval(()=>{Ee-=1,Ee<=0&&k();const C=e.querySelector('[data-act="ap-send-code"]');C&&(C.disabled=Ee>0,C.textContent=Ee>0?`${Ee} 秒后重发`:ge?"重新获取":"获取验证码")},1e3)}function Be(){const y=e.querySelector("#au-reg-ferr");if(y)if(X){y.hidden=!1;const C=y.querySelector('[data-role="ferr-text"]');C&&(C.textContent=X)}else y.hidden=!0}function Ve(y){const C=e.querySelector(`.au-field[data-f="${y}"]`),U=e.querySelector(`#au-${y}`),pe=e.querySelector(`#au-${y}-err`),be=D[y]??"";C?.classList.toggle("bad",!!be),U?.setAttribute("aria-invalid",be?"true":"false"),pe&&(pe.textContent=be)}function ct(y,C){const U=e.querySelector("form[data-reg-form] fieldset"),pe=e.querySelector('form[data-reg-form] button[type="submit"]');U&&(U.disabled=De),pe&&(pe.disabled=De,pe.innerHTML=De?`<span class="au-spinner" aria-hidden="true"></span><span>${o(y)}</span>`:`<span>${o(C)}</span>`)}function ut(y,C){it.close(),i=C??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=y,mt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ae(){if(!l)return;l=null,d=null,R(),mt();const y=i;i=null,y&&document.contains(y)&&y.focus({preventScroll:!0})}function we(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Fo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${il()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Ne(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Fo}</button>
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
    `}function mt(){const y=e.querySelector('[data-role="modal-host"]');if(y){if(R(),!l){y.innerHTML="";return}y.innerHTML=l==="contact"?rr():l==="withdraw_confirm"?Ne():we(),f=ur(y.querySelector(".au-account-dlg")),S=pr(y),y.querySelectorAll('[data-act="close-modal"]').forEach(C=>{C.addEventListener("click",()=>Ae())}),y.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",C=>{C.target===C.currentTarget&&Ae()}),y.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const C=d;d=null,l=null,R(),mt(),C?.()}),y.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!c||!t.withdrawJoinApplication||w)){l=null,R(),mt(),w=!0,X="",ie();try{if(await t.withdrawJoinApplication(c.requestId,c.withdrawToken),n)return;w=!1,c=null,K="",ae="",J+=1,nt(),h="申请已撤回，修改信息并重新验证后即可再次提交。",ie()}catch(C){if(n)return;w=!1,X=C instanceof Error?C.message:"暂时无法撤回申请，请稍后再试。",ie()}}})}}function wt(y,C,U,pe){return`
      <div class="au-field au-consent-field ${D[pe]?"bad":""}" data-f="${pe}">
        <div class="au-check au-consent-row">
          <input id="${y}" type="checkbox" name="${C}" aria-labelledby="${y}-text" aria-describedby="au-${pe}-err" ${U?"checked":""} aria-invalid="${D[pe]?"true":"false"}" />
          <span class="au-consent-text" id="${y}-text">
            <label class="au-consent-label" for="${y}">我已阅读并同意 PACOM </label>${il()}
          </span>
        </div>
        <p class="au-err" id="au-${pe}-err" aria-live="polite">${o(D[pe]??"")}</p>
      </div>
    `}async function aa(y){const C=y.replace(/\D/g,"");if(C.length!==9){We="",Te=!1,Nt();return}const U=++H;Te=!0,We="",Nt();try{const pe=await t.resolveInviteCode(C);if(n||U!==H)return;Te=!1,pe.valid&&pe.organizationName?(We=pe.organizationName,delete D.jn_code):(We="",D.jn_code=pe.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ve("jn_code"),Nt()}catch(pe){if(n||U!==H)return;Te=!1,We="",D.jn_code=pe instanceof Error?pe.message:"暂时无法核验邀请码，请稍后再试。",Ve("jn_code"),Nt()}}function Nt(){const y=e.querySelector('[data-role="jn-code-match"]'),C=e.querySelector('[data-role="jn-nocode-wrap"]');y&&(We?(y.hidden=!1,y.innerHTML=`${el}<span>目标机构：${o(We)}</span>`):(y.hidden=!0,y.innerHTML="")),C&&(C.hidden=!!We)}function Jt(){const y=`
      <span data-role="jn-nocode-wrap" ${We?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,C=`
      <span data-role="jn-novcode-wrap" ${ae?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${h?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${eo}<span>${o(h)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${De?"disabled":""}>
          <div class="au-field ${D.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${y}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(_e)}" aria-invalid="${D.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${We?"":"hidden"}>
              ${We?`${el}<span>目标机构：${o(We)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(D.jn_code??"")}</p>
          </div>

          <div class="au-field ${D.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(F)}" aria-invalid="${D.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(D.jn_name??"")}</p>
          </div>

          <div class="au-field ${D.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(z)}" aria-invalid="${D.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(D.jn_dept??"")}</p>
          </div>

          <div class="au-field ${D.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(P)}" aria-invalid="${D.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${le>0?"disabled":""}>
                ${le>0?`${le} 秒后重发`:ae?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(D.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${ae?`验证码已发送至 ${o(ae)}`:""}</p>
          </div>

          <div class="au-field ${D.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${C}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(K)}" aria-invalid="${D.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(D.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${D.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Xn("au-jn-pwd-info","设置密码说明",gi)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Le?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ke)}" aria-invalid="${D.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Le?"隐藏密码":"显示密码"}">
                ${Le?on:nn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(D.jn_pwd??"")}</p>
          </div>

          ${wt("au-jn_consent","jn_consent",Je,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
            ${tn}
            <span data-role="ferr-text">${o(X)}</span>
          </div>

          <button type="submit" class="au-primary" ${De?"disabled":""}>
            ${De?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Ct(){const y=nl(I),C=Fa(me),U=C>=xn*.8?`${C} / ${xn}`:"",pe=`
      <span data-role="ap-novcode-wrap" ${ge?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${De?"disabled":""}>
          <div class="au-field ${D.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Xn("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(x)}" aria-invalid="${D.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(D.ap_org??"")}</p>
          </div>

          <div class="au-field ${D.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${I?"":"is-placeholder"}" aria-label="省份" aria-invalid="${D.ap_region?"true":"false"}">
                  <option value="" ${I?"":"selected"}>省份</option>
                  ${sr.map(([be])=>`<option value="${o(be)}" ${I===be?"selected":""}>${o(be)}</option>`).join("")}
                </select>
                ${tl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${Z?"":"is-placeholder"}" aria-label="城市" ${I?"":"disabled"} aria-invalid="${D.ap_region?"true":"false"}">
                  <option value="" ${Z?"":"selected"}>城市</option>
                  ${y.map(be=>`<option value="${o(be)}" ${Z===be?"selected":""}>${o(be)}</option>`).join("")}
                </select>
                ${tl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(D.ap_region??"")}</p>
          </div>

          <div class="au-field ${D.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(ne)}" aria-invalid="${D.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(D.ap_name??"")}</p>
          </div>

          <div class="au-field ${D.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(ve)}" aria-invalid="${D.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(D.ap_dept??"")}</p>
          </div>

          <div class="au-field ${D.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Xn("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Pe)}" aria-invalid="${D.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(D.ap_email??"")}</p>
          </div>

          <div class="au-field ${D.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(V)}" aria-invalid="${D.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${Ee>0?"disabled":""}>
                ${Ee>0?`${Ee} 秒后重发`:ge?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(D.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${ge?`验证码已发送至 ${o(ge)}`:""}</p>
          </div>

          <div class="au-field ${D.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${pe}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o($e)}" aria-invalid="${D.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(D.ap_sms??"")}</p>
          </div>

          <div class="au-field ${D.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${D.ap_overview?"true":"false"}">${o(me)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(D.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${U?"":"hidden"}>${o(U)}</p>
          </div>

          ${wt("au-ap_consent","ap_consent",Ie,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
            ${tn}
            <span data-role="ferr-text">${o(X)}</span>
          </div>

          <button type="submit" class="au-primary" ${De?"disabled":""}>
            ${De?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Pt(){const y=ls(P);if(y){D.jn_account=y,Ve("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete D.jn_account,Ve("jn_account");const C=Rt(P),U=++J,pe=e.querySelector('[data-act="jn-send-code"]');pe&&(pe.disabled=!0,pe.textContent="发送中…");try{const be=await t.sendVerificationCode({target:C,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||U!==J||Rt(P)!==C)return;ae=be.maskedTarget||an(C);const Oe=e.querySelector("#au-jn_account-hint");Oe&&(Oe.textContent=`验证码已发送至 ${ae}`);const Ke=e.querySelector('[data-role="jn-novcode-wrap"]');Ke&&(Ke.hidden=!1),re(be.cooldownSeconds||60),pe&&(pe.disabled=!0,pe.textContent=`${le} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(be){if(n||U!==J||Rt(P)!==C)return;pe&&(pe.disabled=!1,pe.textContent=ae?"重新获取":"获取验证码"),X=be instanceof Error?be.message:"暂时无法发送验证码，请稍后再试。",Be()}}async function pa(){const y=Ha(V);if(y){D.ap_phone=y,Ve("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete D.ap_phone,Ve("ap_phone");const C=Rt(V),U=++A,pe=e.querySelector('[data-act="ap-send-code"]');pe&&(pe.disabled=!0,pe.textContent="发送中…");try{const be=await t.sendVerificationCode({target:C,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||U!==A||Rt(V)!==C)return;ge=be.maskedTarget||an(C);const Oe=e.querySelector("#au-ap_phone-hint");Oe&&(Oe.textContent=`验证码已发送至 ${ge}`);const Ke=e.querySelector('[data-role="ap-novcode-wrap"]');Ke&&(Ke.hidden=!1),Ce(be.cooldownSeconds||60),pe&&(pe.disabled=!0,pe.textContent=`${Ee} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(be){if(n||U!==A||Rt(V)!==C)return;pe&&(pe.disabled=!1,pe.textContent=ge?"重新获取":"获取验证码"),X=be instanceof Error?be.message:"暂时无法发送验证码，请稍后再试。",Be()}}function Ca(y){const C=y.querySelector("#au-jn_code"),U=y.querySelector("#au-jn_name"),pe=y.querySelector("#au-jn_dept"),be=y.querySelector("#au-jn_account"),Oe=y.querySelector("#au-jn_vcode"),Ke=y.querySelector("#au-jn_pwd"),lt=y.querySelector("#au-jn_consent");C?.addEventListener("input",()=>{_e=ol(C.value),C.value=_e,(D.jn_code||X)&&(delete D.jn_code,X="",Ve("jn_code"),Be()),aa(_e)}),U?.addEventListener("input",()=>{F=U.value,(D.jn_name||X)&&(delete D.jn_name,X="",Ve("jn_name"),Be())}),pe?.addEventListener("input",()=>{z=pe.value,D.jn_dept&&(delete D.jn_dept,Ve("jn_dept"))}),be?.addEventListener("input",()=>{if(P=be.value,J+=1,ae||le>0){ae="",nt();const yt=y.querySelector("#au-jn_account-hint");yt&&(yt.textContent="");const ot=y.querySelector('[data-role="jn-novcode-wrap"]');ot&&(ot.hidden=!0),it.close();const he=y.querySelector('[data-act="jn-send-code"]');he&&(he.disabled=!1,he.textContent="获取验证码")}(D.jn_account||X)&&(delete D.jn_account,X="",Ve("jn_account"),Be())}),Oe?.addEventListener("input",()=>{K=Oe.value.replace(/\D/g,"").slice(0,6),Oe.value=K,(D.jn_vcode||X)&&(delete D.jn_vcode,X="",Ve("jn_vcode"),Be())}),Ke?.addEventListener("input",()=>{ke=Ke.value,(D.jn_pwd||X)&&(delete D.jn_pwd,X="",Ve("jn_pwd"),Be())}),lt?.addEventListener("change",()=>{Je=lt.checked,Je&&D.jn_consent&&(delete D.jn_consent,Ve("jn_consent"))}),y.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",yt=>{Le=!Le;const ot=yt.currentTarget;if(Ke){const he=Ke.selectionStart,at=Ke.selectionEnd;Ke.type=Le?"text":"password",Ke.focus({preventScroll:!0}),he!==null&&at!==null&&Ke.setSelectionRange(he,at)}ot.setAttribute("aria-label",Le?"隐藏密码":"显示密码"),ot.innerHTML=Le?on:nn}),y.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",yt=>{const ot=ls(P);if(ot){D.jn_account=ot,Ve("jn_account"),be?.focus({preventScroll:!0});return}if(!Je){d=()=>{Je=!0,lt&&(lt.checked=!0),delete D.jn_consent,Ve("jn_consent"),Pt()},ut("consent_ask",yt.currentTarget);return}Pt()}),y.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async yt=>{if(yt.preventDefault(),De)return;D={},X="",h&&(h="",y.querySelector('[data-role="jn-form-notice"]')?.remove());const ot=_e.replace(/\D/g,"");if(ot.length!==9)D.jn_code="请输入 9 位机构邀请码";else if(!We){const Xe=++H;Te=!0;try{const $t=await t.resolveInviteCode(ot);if(n||Xe!==H)return;Te=!1,$t.valid&&$t.organizationName?(We=$t.organizationName,Nt()):D.jn_code=$t.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch($t){if(n||Xe!==H)return;Te=!1,D.jn_code=$t instanceof Error?$t.message:"暂时无法核验邀请码，请稍后再试。"}}F.trim()?Fa(F.trim())>Gn&&(D.jn_name=`姓名不超过 ${Gn} 个字`):D.jn_name="请输入姓名",Fa(z.trim())>is&&(D.jn_dept=`部门 / 职务不超过 ${is} 个字`);const he=ls(P);he&&(D.jn_account=he),/^\d{6}$/.test(K.trim())||(D.jn_vcode="请输入 6 位验证码");const at=vi(ke);at&&(D.jn_pwd=at),Je||(D.jn_consent=ai);for(const Xe of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ve(Xe);if(Be(),Object.keys(D).length>0){const Xe=Object.keys(D)[0];y.querySelector(`#au-${Xe}`)?.focus({preventScroll:!0});return}De=!0,ct("正在提交…","注册并申请加入");try{if(c=await t.registerAndJoin({inviteCode:ot,displayName:F.trim(),departmentTitle:z.trim()||void 0,account:Rt(P),verificationCode:K.trim(),password:ke,consentAcceptedAt:new Date().toISOString()}),n)return;De=!1,ie()}catch(Xe){if(n)return;De=!1,X=Xe instanceof Error?Xe.message:"暂时无法提交申请，请稍后再试。",ct("正在提交…","注册并申请加入"),Be()}})}function Pa(y){cr(y);const C=y.querySelector("#au-ap_org"),U=y.querySelector("#au-ap_prov"),pe=y.querySelector("#au-ap_city"),be=y.querySelector("#au-ap_name"),Oe=y.querySelector("#au-ap_dept"),Ke=y.querySelector("#au-ap_email"),lt=y.querySelector("#au-ap_phone"),yt=y.querySelector("#au-ap_sms"),ot=y.querySelector("#au-ap_overview"),he=y.querySelector("#au-ap_overview-count"),at=y.querySelector("#au-ap_consent");C?.addEventListener("input",()=>{x=C.value,(D.ap_org||X)&&(delete D.ap_org,X="",Ve("ap_org"),Be())}),U?.addEventListener("change",()=>{I=U.value,U.classList.toggle("is-placeholder",!I);const Xe=nl(I);Z=Xe.length===1?Xe[0]:"",pe&&(pe.disabled=!I,pe.innerHTML=`<option value="" ${Z?"":"selected"}>城市</option>`+Xe.map($t=>`<option value="${o($t)}" ${Z===$t?"selected":""}>${o($t)}</option>`).join(""),pe.classList.toggle("is-placeholder",!Z)),I&&Z&&D.ap_region&&(delete D.ap_region,Ve("ap_region"))}),pe?.addEventListener("change",()=>{Z=pe.value,pe.classList.toggle("is-placeholder",!Z),I&&Z&&D.ap_region&&(delete D.ap_region,Ve("ap_region"))}),be?.addEventListener("input",()=>{ne=be.value,(D.ap_name||X)&&(delete D.ap_name,X="",Ve("ap_name"),Be())}),Oe?.addEventListener("input",()=>{ve=Oe.value,D.ap_dept&&(delete D.ap_dept,Ve("ap_dept"))}),Ke?.addEventListener("input",()=>{Pe=Ke.value,(D.ap_email||X)&&(delete D.ap_email,X="",Ve("ap_email"),Be())}),lt?.addEventListener("input",()=>{if(V=lt.value,A+=1,ge||Ee>0){ge="",k();const Xe=y.querySelector("#au-ap_phone-hint");Xe&&(Xe.textContent="");const $t=y.querySelector('[data-role="ap-novcode-wrap"]');$t&&($t.hidden=!0),it.close();const ht=y.querySelector('[data-act="ap-send-code"]');ht&&(ht.disabled=!1,ht.textContent="获取验证码")}(D.ap_phone||X)&&(delete D.ap_phone,X="",Ve("ap_phone"),Be())}),yt?.addEventListener("input",()=>{$e=yt.value.replace(/\D/g,"").slice(0,6),yt.value=$e,(D.ap_sms||X)&&(delete D.ap_sms,X="",Ve("ap_sms"),Be())}),ot?.addEventListener("input",()=>{me=ot.value;const Xe=Fa(me);he&&(Xe>=xn*.8?(he.textContent=`${Xe} / ${xn}`,he.hidden=!1):he.hidden=!0),D.ap_overview&&Xe<=xn&&(delete D.ap_overview,Ve("ap_overview"))}),at?.addEventListener("change",()=>{Ie=at.checked,Ie&&D.ap_consent&&(delete D.ap_consent,Ve("ap_consent"))}),y.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Xe=>{const $t=Ha(V);if($t){D.ap_phone=$t,Ve("ap_phone"),lt?.focus({preventScroll:!0});return}if(!Ie){d=()=>{Ie=!0,at&&(at.checked=!0),delete D.ap_consent,Ve("ap_consent"),pa()},ut("consent_ask",Xe.currentTarget);return}pa()}),y.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Xe=>{if(Xe.preventDefault(),De)return;D={},X="",x.trim()?Fa(x.trim())>zl&&(D.ap_org=`机构名称不超过 ${zl} 个字`):D.ap_org="请输入机构名称",(!I||!Z)&&(D.ap_region="请选择所在地区"),ne.trim()?Fa(ne.trim())>Gn&&(D.ap_name=`姓名不超过 ${Gn} 个字`):D.ap_name="请输入姓名",Fa(ve.trim())>is&&(D.ap_dept=`部门 / 职务不超过 ${is} 个字`),to(Pe)||(D.ap_email="请输入有效的电子邮箱");const $t=Ha(V);$t&&(D.ap_phone=$t),/^\d{6}$/.test($e.trim())||(D.ap_sms="请输入 6 位短信验证码"),Fa(me)>xn&&(D.ap_overview=`项目概况不超过 ${xn} 个字`),Ie||(D.ap_consent=ai);for(const ht of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ve(ht);if(Be(),Object.keys(D).length>0){const ht=Object.keys(D)[0],Ht=ht==="ap_region"?I?"au-ap_city":"au-ap_prov":`au-${ht}`;y.querySelector(`#${Ht}`)?.focus({preventScroll:!0});return}De=!0,ct("正在提交…","提交开通申请");try{if(p=await t.submitOrgApplication({organizationName:x.trim(),province:I,city:Z,contactName:ne.trim(),departmentTitle:ve.trim()||void 0,email:Rt(Pe),phone:Rt(V),smsCode:$e.trim(),projectOverview:me.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;De=!1,ie()}catch(ht){if(n)return;De=!1,X=ht instanceof Error?ht.message:"暂时无法提交开通申请，请稍后再试。",ct("正在提交…","提交开通申请"),Be()}})}function zt(){it.close();const y=e.querySelector('[data-role="reg-body-host"]');if(!y)return;y.setAttribute("aria-labelledby","au-tab-"+s);const C=s==="join"?"register-join":"org-application",U=t.authCapabilities.has(C)?"":`<div class="au-notice-soft au-form-notice" role="status">${eo}<span>${ms[C]}</span></div>`;s==="join"?(y.innerHTML=U+Jt(),Ca(y)):(y.innerHTML=U+Ct(),Pa(y))}function Vt(y,C=!1){s===y||De||(s=y,D={},X="",h="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(U=>{const pe=U.dataset.tab===y;U.setAttribute("aria-selected",String(pe)),U.tabIndex=pe?0:-1,pe&&C&&U.focus({preventScroll:!0})}),Ln(e),zt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Ra(){if(p)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(p.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(p.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${jo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(p.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(p.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const y=c;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(y.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(y.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(y.requestId)}" aria-label="复制申请单号" title="复制申请单号">${jo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(y.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
          ${tn}
          <span data-role="ferr-text">${o(X)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${w?"disabled":""}>${w?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function qa(y){_(),W=y,oe=window.setInterval(()=>{W-=1,W<=0&&_();const C=e.querySelector('[data-act="iv-send-sec"]');C&&(C.disabled=W>0,C.textContent=W>0?`${W} 秒后重发`:ue?"重新获取":"获取验证码")},1e3)}function ba(y){return y.requiredSecondaryChannel!==void 0?y.requiredSecondaryChannel:Jr(y.kind,y.role,y.targetChannel)}function At(y){return Rt(y).toLowerCase().replace(/[\s\-()]/g,"")}function ua(y,C){if(!y)return!1;const U=At(C.targetValue);if(!U)return!1;const pe=C.targetChannel==="email"?y.email:y.phone;return!!pe&&At(pe)===U}async function Bt(y){const C=y==="phone"?Ha(N):to(N)?"":"请输入有效的电子邮箱";if(C){D.iv_sec=C,Ve("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete D.iv_sec,Ve("iv_sec");const U=Rt(N),pe=++fe,be=e.querySelector('[data-act="iv-send-sec"]');be&&(be.disabled=!0,be.textContent="发送中…");try{const Oe=await t.sendVerificationCode({target:U,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||pe!==fe||Rt(N)!==U)return;ue=Oe.maskedTarget||an(U);const Ke=e.querySelector("#au-iv_sec-hint");Ke&&(Ke.textContent=`验证码已发送至 ${ue}`);const lt=e.querySelector('[data-role="iv-novcode-wrap"]');lt&&(lt.hidden=!1),qa(Oe.cooldownSeconds||60),be&&(be.disabled=!0,be.textContent=`${W} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Oe){if(n||pe!==fe||Rt(N)!==U)return;be&&(be.disabled=!1,be.textContent=ue?"重新获取":"获取验证码"),X=Oe instanceof Error?Oe.message:"暂时无法发送验证码，请稍后再试。",Be()}}function na(){if(b)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if($&&$.status==="accepted"){const he=$.kind==="owner",at=he?"机构已完成开通":"邀请已被接受",Xe=u?`该${he?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o($.organizationName)}</b>。`:`该${he?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o($.organizationName)}</b>。`;return{title:`${at} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${at}</h1>
          <p class="au-lead">${Xe}</p>
          <button type="button" class="au-secondary" data-act="${u?"iv-back-ws":"back-login"}"><span>${u?"进入工作区":"前往登录"}</span></button>
        `}}if(M||!$||$.status!=="pending"){const he=$?.kind==="owner",at=$?.organizationName?o($.organizationName):"",Xe=$?.inviterName?o($.inviterName):"机构管理员";let $t="邀请链接已失效",ht="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return M==="unavailable"?($t="暂时无法核验邀请",ht=o(ms.invitation)):M==="temporary"?($t="暂时无法核验链接",ht="暂时无法读取邀请信息，请稍后重试。"):$?.status==="expired"?($t=he?"开通链接已过期":"邀请链接已过期",ht=he?`开通${at?`<b>${at}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${at?`<b>${at}</b>的`:""}邀请链接已过期，请联系${Xe}重新发送。`):$?.status==="revoked"&&($t=he?"开通链接已撤销":"邀请已撤销",ht=he?`开通${at?`<b>${at}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${at?`<b>${at}</b>的`:""}邀请已被撤销，如需加入请联系${Xe}重新发送。`),{title:`${$t} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${$t}</h1>
          <p class="au-lead">${ht}</p>
          ${M==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${u?"iv-back-ws":"back-login"}"><span>${u?"返回工作区":"返回登录"}</span></button>
        `}}const y=$,C=y.kind==="owner",U=C?"开通机构":"加入机构",pe=y.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",be=y.targetChannel==="phone"?sl(y.targetValue):y.targetValue;if(u){if(ua(u,y)){const $t=C?`<b>${o(y.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`:`${o(y.inviterName||"机构管理员")}邀请你以${o(y.roleLabel||"成员")}身份加入<b>${o(y.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`;return{title:`${U} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${U}</h1>
            <p class="au-lead">${$t}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(y.roleLabel||(C?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(u.displayName)} ｜ ${o(be)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
              ${tn}
              <span data-role="ferr-text">${o(X)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${De?"disabled":""}>
              ${De?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${C?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const he=an(y.targetValue),at=u.email||(u.phone?sl(u.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${C?`该开通链接面向 <b>${o(he)}</b> 开通${o(y.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(he)}</b> 加入${o(y.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(u.displayName)}${at?` ｜ ${o(at)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(he)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(y.accountExists){const he=C?`<b>${o(y.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`:`${o(y.inviterName||"机构管理员")}邀请你以${o(y.roleLabel||"成员")}身份加入<b>${o(y.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`;return{title:`${U} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${U}</h1>
          <p class="au-lead">${he}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(y.roleLabel||(C?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(be)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${C?"登录并开通":"登录并加入"}</span></button>
        `}}const Oe=C?`<b>${o(y.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`:`${o(y.inviterName||"机构管理员")}邀请你以${o(y.roleLabel||"成员")}身份加入<b>${o(y.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`,Ke=C?"完成开通":"注册并加入",lt=ba(y),yt=C?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${al}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${y.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(be)}</span>
            </div>
            ${y.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${y.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${o(y.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${pe}</span>
            <span class="au-lab-status">${al}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(be)}</span>
          </div>
        </div>`,ot=lt?(()=>{const he=lt==="phone",at=he?"手机号码":"电子邮箱",Xe=he?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",$t=he?"短信验证码":"邮件验证码",ht=he?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${D.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${at}</label>
                  ${Xn("au-iv-sec-info",`${at}说明`,[Xe])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${he?"tel":"email"}" inputmode="${he?"tel":"email"}" autocomplete="${he?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(N)}" aria-invalid="${D.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${W>0?"disabled":""}>
                  ${W>0?`${W} 秒后重发`:ue?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(D.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ue?`验证码已发送至 ${o(ue)}`:""}</p>
            </div>

            <div class="au-field ${D.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${$t}</label>
                <span data-role="iv-novcode-wrap" ${ue?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${ht}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ce)}" aria-invalid="${D.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(D.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${U} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${U}</h1>
        <p class="au-lead">${Oe}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${De?"disabled":""}>
            ${yt}

            <div class="au-field ${D.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(Q)}" aria-invalid="${D.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(D.iv_name??"")}</p>
            </div>

            ${ot}

            <div class="au-field ${D.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Xn("au-iv-pwd-info","设置密码说明",gi)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${ye?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ue)}" aria-invalid="${D.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${ye?"隐藏密码":"显示密码"}">
                  ${ye?on:nn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(D.iv_pwd??"")}</p>
            </div>

            ${wt("au-iv_consent","iv_consent",xe,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${X?"":"hidden"}>
              ${tn}
              <span data-role="ferr-text">${o(X)}</span>
            </div>

            <button type="submit" class="au-primary" ${De?"disabled":""}>
              ${De?`<span class="au-spinner" aria-hidden="true"></span><span>${C?"正在开通…":"正在提交…"}</span>`:`<span>${Ke}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function vt(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{ee(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{O(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!$)return;const ot=`#invite?token=${encodeURIComponent($.token)}`,he=$.kind==="owner"?`登录后即可开通${$.organizationName}`:`登录后即可加入${$.organizationName}`;O(),a.onGoLoginForInvite?a.onGoLoginForInvite($.targetValue,he,ot):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!$)return;const ot=`#invite?token=${encodeURIComponent($.token)}`,at=`请使用 ${an($.targetValue)} 登录以${$.kind==="owner"?"开通机构":"接受邀请"}`;O(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(ot,at):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(De||!$)){De=!0,X="",ie();try{const ot=await t.acceptInvitation({token:$.token});if(n)return;O(),a.onAuthenticated(ot)}catch(ot){if(n)return;De=!1,X=ot instanceof Error?ot.message:"暂时无法确认加入，请稍后再试。",ie()}}});const y=e.querySelector('form[data-reg-form="invite"]');if(!y||!$)return;const C=e.querySelector("#au-iv_name"),U=e.querySelector("#au-iv_sec"),pe=e.querySelector("#au-iv_seccode"),be=e.querySelector("#au-iv_pwd"),Oe=e.querySelector("#au-iv_consent"),Ke=$.kind==="owner",lt=Ke?"完成开通":"注册并加入",yt=ba($);C?.addEventListener("input",()=>{Q=C.value,(D.iv_name||X)&&(delete D.iv_name,X="",Ve("iv_name"),Be())}),U?.addEventListener("input",()=>{if(N=U.value,fe+=1,ue||W>0){ue="",_();const ot=e.querySelector("#au-iv_sec-hint");ot&&(ot.textContent="");const he=e.querySelector('[data-role="iv-novcode-wrap"]');he&&(he.hidden=!0),it.close();const at=e.querySelector('[data-act="iv-send-sec"]');at&&(at.disabled=!1,at.textContent="获取验证码")}(D.iv_sec||X)&&(delete D.iv_sec,X="",Ve("iv_sec"),Be())}),pe?.addEventListener("input",()=>{ce=pe.value.replace(/\D/g,"").slice(0,6),pe.value=ce,(D.iv_seccode||X)&&(delete D.iv_seccode,X="",Ve("iv_seccode"),Be())}),be?.addEventListener("input",()=>{Ue=be.value,(D.iv_pwd||X)&&(delete D.iv_pwd,X="",Ve("iv_pwd"),Be())}),Oe?.addEventListener("change",()=>{xe=Oe.checked,xe&&D.iv_consent&&(delete D.iv_consent,Ve("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",ot=>{if(!yt)return;const he=yt==="phone"?Ha(N):to(N)?"":"请输入有效的电子邮箱";if(he){D.iv_sec=he,Ve("iv_sec"),U?.focus({preventScroll:!0});return}if(!xe){d=()=>{xe=!0,Oe&&(Oe.checked=!0),delete D.iv_consent,Ve("iv_consent"),Bt(yt)},ut("consent_ask",ot.currentTarget);return}Bt(yt)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",ot=>{ye=!ye;const he=ot.currentTarget;if(be){const at=be.selectionStart,Xe=be.selectionEnd;be.type=ye?"text":"password",be.focus({preventScroll:!0}),at!==null&&Xe!==null&&be.setSelectionRange(at,Xe)}he.setAttribute("aria-label",ye?"隐藏密码":"显示密码"),he.innerHTML=ye?on:nn}),y.addEventListener("submit",async ot=>{if(ot.preventDefault(),De||!$)return;if(D={},X="",Q.trim()?Fa(Q.trim())>Gn&&(D.iv_name=`姓名不超过 ${Gn} 个字`):D.iv_name="请输入姓名",yt){const Xe=yt==="phone"?Ha(N):to(N)?"":"请输入有效的电子邮箱";Xe&&(D.iv_sec=Xe),/^\d{6}$/.test(ce.trim())||(D.iv_seccode=yt==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const he=vi(Ue);he&&(D.iv_pwd=he),xe||(D.iv_consent=ai);const at=yt?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Xe of at)Ve(Xe);if(Be(),Object.keys(D).length>0){const Xe=Object.keys(D)[0];e.querySelector(`#au-${Xe}`)?.focus({preventScroll:!0});return}De=!0,ct(Ke?"正在开通…":"正在提交…",lt);try{const Xe=await t.acceptInvitation({token:$.token,displayName:Q.trim(),password:Ue,consentAcceptedAt:new Date().toISOString(),...yt?{secondaryContact:Rt(N),secondaryVerificationCode:ce.trim()}:{}});if(n)return;O(),a.onAuthenticated(Xe)}catch(Xe){if(n)return;De=!1,X=Xe instanceof Error?Xe.message:"暂时无法完成激活，请稍后再试。",ct(Ke?"正在开通…":"正在提交…",lt),Be()}})}function Y(y){y.querySelectorAll('[data-act="back-login"]').forEach(C=>{C.addEventListener("click",()=>{O(),a.onBackToLogin()})})}function Se(y){return`<div class="au-logo">${nr}</div>${y}`}function ie(){g?.(),g=null,it.close();let y="";if(c||p){const C=Ra();document.title=C.title,y=C.bodyHtml}else if(v){const C=na();document.title=C.title,y=C.bodyHtml}else document.title="注册 ｜ PACOM Station",y=`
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
            <main class="au-group">${Se(y)}</main>
          </div>
          ${lr()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,Y(e),e.querySelectorAll('[data-act="open-contact"]').forEach(C=>{C.addEventListener("click",U=>{ut("contact",U.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",C=>{!c||!t.withdrawJoinApplication||w||ut("withdraw_confirm",C.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(C=>{C.addEventListener("click",()=>{const U=C.dataset.copyVal??"";U&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(U).catch(()=>{}),C.classList.add("is-copied"),C.setAttribute("aria-label","已复制申请单号"),C.innerHTML=or,de!==null&&window.clearTimeout(de),de=window.setTimeout(()=>{de=null,C.classList.remove("is-copied"),C.setAttribute("aria-label","复制申请单号"),C.innerHTML=jo},1800))})}),!c&&!p&&!v?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(C=>{C.addEventListener("click",()=>{const U=C.dataset.tab;U&&Vt(U,!1)}),C.addEventListener("keydown",U=>{const pe=Ua.indexOf(s);U.key==="ArrowRight"?(U.preventDefault(),Vt(Ua[(pe+1)%Ua.length],!0)):U.key==="ArrowLeft"?(U.preventDefault(),Vt(Ua[(pe-1+Ua.length)%Ua.length],!0)):U.key==="Home"?(U.preventDefault(),Vt(Ua[0],!0)):U.key==="End"&&(U.preventDefault(),Vt(Ua[Ua.length-1],!0))})}),zt(),Ln(e)):v&&!b&&vt(),g=dr(e)}function se(){const y=e.querySelector("main.au-group");if(!y)return;const C=na();document.title=C.title,y.innerHTML=Se(C.bodyHtml),Y(y),b||vt()}async function ee(y=!1){if(!(n||b)){b=!0,$=null,M=null,y?se():ie();try{const C=await t.getInvitationPreview(j);if(n)return;wp(C,j)?($=C,Q=C.prefillName??""):M="temporary"}catch(C){if(n)return;if(!t.authCapabilities.has("invitation"))M="unavailable";else{const U=C&&typeof C=="object"&&"status"in C?C.status:void 0,pe=C&&typeof C=="object"&&"code"in C?C.code:void 0;M=U===410||U===404&&pe==="NOT_FOUND"?"invalid":"temporary"}}if(b=!1,se(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!u&&$?.status==="pending"&&!$.accountExists){const C=ba($),U=Q.trim()?C?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(U)?.focus({preventScroll:!0})}else if(y){const C=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");C?.tagName==="H1"&&(C.tabIndex=-1),C?.focus({preventScroll:!0})}}}}v&&j&&!c&&!p?ee():(ie(),!v&&!c&&!p&&_e.replace(/\D/g,"").length===9&&(aa(_e),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Ap(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Mp(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{ms as A,ac as F,Qr as P,Za as a,Ip as b,Ep as c,Cp as d,Lp as e,jp as f,qe as g,en as h,Ap as i,xp as j,tc as k,Yi as l,qp as m,Mp as p,Ol as r,_a as s,kp as u,ia as w};
