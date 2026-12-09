import{P as $c,o as Sr,R as ps,n as Ln,l as jn,p as Fd,m as _d,h as Ei,a as In,v as Tl,r as Pd,q as xr,s as Dd,t as Bd,w as Td,x as Rd,B as va,M as hs,z as zd,j as Sl,c as Od,g as Nd}from"./contracts-5UiacwEE.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const gi={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Ud="密码登录尚未接通。",Hd=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Wd(e){const t=Hd.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Vd=new Set($c.filter(e=>e!=="password-username"));function Lm(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Vd;const a=new Set(t.split(",").map(n=>n.trim()));return new Set($c.filter(n=>a.has(n)))}let xl;function Cm(e){xl=e}const ba={get persistent(){return xl?.persistent??globalThis.localStorage},get tab(){return xl?.tab??globalThis.sessionStorage}};function _t(e,t){return e.restrictedFloorIds!==void 0?t?e.restrictedFloorIds.includes(t):e.restrictedFloorIds.length>0:!!e.allowedZoneIds?.length}function ga(e,t,a){const n=e.floors.find(i=>i.id===a),s=n&&e.buildings.find(i=>i.id===n.buildingId);if(s)return!_t(t,a)&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId);const l=e.projectSpaces?.find(i=>i.floors.some(c=>c.id===a));return!!l&&e.projects.some(i=>i.id===l.projectId)&&!_t(t,a)&&t.allowedFloorIds.includes(a)&&!!t.allowedProjectSpaceIds?.includes(l.id)&&t.allowedProjectIds.includes(l.projectId)}function wc(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Ka(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|412|413|422|429|500|501|502|503)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function Ra(e,t,a){const n=_t(a,t)?new Set(a.allowedZoneIds??[]):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function Rl(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=_t(t,e),i=new Set(Ra(a,e,t).map(w=>w.id)),c=n.filter(w=>w.floorId===e&&(!l||i.has(w.deviceId))),d=new Set(c.map(w=>w.id));return{alarms:c,orders:s.filter(w=>w.floorId===e&&(!l||(w.deviceId?i.has(w.deviceId):!!(w.alarmId&&d.has(w.alarmId)))))}}function Gd(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function rn(e,t){const a=e.projects.filter(u=>t.allowedProjectIds.includes(u.id)),n=new Set(a.map(u=>u.id)),s=e.buildings.filter(u=>n.has(u.projectId)&&t.allowedBuildingIds.includes(u.id)),l=new Set(s.map(u=>u.id)),i=e.floors.filter(u=>l.has(u.buildingId)&&t.allowedFloorIds.includes(u.id)),c=e.projectSpaces?Gd(e,t):void 0,d=new Set([...i.map(u=>u.id),...c?.flatMap(u=>u.floors.map(r=>r.id))??[]]),w=e.zones.filter(u=>d.has(u.floorId)&&(!_t(t,u.floorId)||(t.allowedZoneIds??[]).includes(u.id)));return{projects:a,buildings:s,floors:i,zones:w,...c?{projectSpaces:c}:{}}}function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function sl(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const ys=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function xs(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function kl(e,t){const a=ys(e.names.at(-1));if(a===t)return!0;const n=xs(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===xs(a))}function Zd(e,t){const a=e.names.slice(0,-1).map(ys);function n(l){let i=t;for(const c of l){if(!i.startsWith(c))return!1;i=i.slice(c.length).replace(/^\//,"")}return kl(e,i)}function s(l){let i=t;for(const c of[...l].reverse()){if(!i.endsWith(c))return!1;i=i.slice(0,-c.length).replace(/\/$/,"")}return kl(e,i)}return a.some((l,i)=>{const c=a.slice(i);return n(c)||s(c)})}function Kd(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:xs(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function Yd(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(w=>kl(w,n));if(s.length)return s;const l=e.filter(w=>Zd(w,n));if(l.length)return l;const i=a.join(""),c=w=>ys(w.names.at(-1)),d=e.some(w=>w.level==="floor")?Kd(a):[];return e.filter(w=>{const u=c(w),r=w.names.slice(0,-1).map(ys),m=r.join("");function v(x){const C=x.indexOf(r[0]??""),f=r[1];return C>=0&&f?x.every((L,E)=>E===C||(/^\d+$/.test(L)?f===L:f.includes(L))):x.every(L=>/^\d+$/.test(L)?r.includes(L):m.includes(L))}if(a.includes(u)&&v(a.filter(x=>x!==u)))return!0;if(d.length){if(w.level==="floor")return d.some(x=>(w.floorNumber===x.number||xs(u)===x.number)&&v(x.parents));if(xs(i)!==void 0)return!1}const j=ys(w.place??"");return u.includes(i)||j&&j.includes(i)?!0:a.length>1&&a.some(x=>u.includes(x)||j.includes(x))&&a.every(x=>u.includes(x)||m.includes(x)||j.includes(x))})}const Xd={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Jd(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Ce(e,t=16,a=""){const n=Jd(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Xd[e]}</svg>`}const Li="pacom.web.spaceScope.v1";function Qd(){try{if(ba.tab){const e=ba.tab.getItem(Li);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let vi;function Cn(){return vi??=Qd()}function Da(e){vi=e;try{ba.tab&&ba.tab.setItem(Li,JSON.stringify(e))}catch{}return vi}function ep(){try{return!!ba.tab.getItem(Li)}catch{return!1}}function kr(){vi={level:"all-projects"};try{ba.tab&&ba.tab.removeItem(Li)}catch{}}function zl(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function $a(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function tp(e){const t=rn(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(f=>({key:"project:"+f.id,names:[f.name],level:"project",place:[f.province,f.city,f.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(f=>[f.id,f.name])),l=new Map(t.buildings.map(f=>[f.id,{key:["building",f.projectId,f.id].join(":"),names:[s.get(f.projectId),f.name],parent:"project:"+f.projectId,level:"building",group:"building"}])),i=new Map(t.buildings.map(f=>[f.id,f.name])),c=new Set(e.alarmFloorIds),d=a==="floor"?[...t.floors].sort((f,L)=>+(L.kind==="roof")-+(f.kind==="roof")||Number(sl(L))-Number(sl(f))).map(f=>{const L=l.get(f.buildingId);return{key:"floor:"+L.key.slice(9)+":"+f.id,names:[...L.names,f.name],parent:L.key,level:"floor",floorNumber:sl(f),alarm:c.has(f.id)}}):[],w={key:"all",level:"all",names:["全部项目"]},u=[],r=new Map;if(e.includeProjectSpaces&&a!=="project")for(const f of t.projectSpaces??[]){if(f.kind!=="shared-underground")continue;const L=f.relatedBuildingIds.map(B=>i.get(B)).filter(B=>!!B);if(f.relatedBuildingIds.length===1&&f.floors.length>0){const B=l.get(f.relatedBuildingIds[0]);if(B&&a==="floor")for(const Z of f.floors){const X="space-floor:"+Z.id;u.push({key:X,names:[...B.names,Z.name],parent:B.key,level:"floor",floorNumber:String(Z.level)}),r.set(X,{projectId:f.projectId,id:f.id,floorId:Z.id})}continue}const E="space:"+f.id,h=[s.get(f.projectId),f.name],_=L.length>=2?L.join("、"):void 0;if(u.push({key:E,names:h,parent:"project:"+f.projectId,level:"building",group:"underground",meta:_}),r.set(E,{projectId:f.projectId,id:f.id}),a==="floor")for(const B of f.floors){const Z="space-floor:"+B.id;u.push({key:Z,names:[...h,B.name],parent:E,level:"floor",floorNumber:String(B.level)}),r.set(Z,{projectId:f.projectId,id:f.id,floorId:B.id})}}const m=[w,...n,...a==="project"?[]:l.values(),...d,...u],v=new Map(m.map(f=>[f.key,f])),j=new Map;for(const f of m){if(!f.parent)continue;const L=j.get(f.parent);L?L.push(f):j.set(f.parent,[f])}const x=e.scope??Cn();let C=e.selectedSpaceKey&&v.has(e.selectedSpaceKey)?e.selectedSpaceKey:$a(x);return e.selectedSpaceKey||(a==="project"&&x.level!=="all-projects"&&(C="project:"+x.projectId),a==="building"&&x.level==="floor"&&(C=["building",x.projectId,x.buildingId].join(":"))),{choices:m,byKey:v,children:j,spaceTargets:r,roots:[w,...n],selected:v.get(C)??w,granularity:a,projectCount:n.length}}function il({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Sc(e,t){const a=r=>r.names.at(-1);function n(r,m=""){const v=r.key===e.selected.key,j=e.children.has(r.key),x=r.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",C=!m&&r.meta?`<span class="pacom-space-meta" aria-hidden="true">${o(r.meta)}</span>`:"",f=j?`<span class="pacom-space-chevron" aria-hidden="true">${Ce("chevron-right",16)}</span>`:"",L=r.meta?` title="连通 ${o(r.meta)}"`:"";return`<div class="pacom-space-choice${v?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(r.key)}" aria-current="${v}" tabindex="-1"${j?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}${L}>
      <span class="pacom-space-choice-copy"><span>${o(a(r))}${x}</span>${m?"<small>"+o(m)+"</small>":""}</span>${C}${f}
    </button></div>`}function s(r,m,v){const j=v?o(a(v)):"项目",x=r==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回上一级">${Ce("chevron-left",14)}</button>`:"";let C;if(r==="building"){const f=m.filter(E=>E.group!=="underground"),L=m.filter(E=>E.group==="underground");f.length&&L.length?C=`<div class="pacom-space-group-label" role="presentation">楼宇</div>${f.map(E=>n(E)).join("")}<div class="pacom-space-group-label" role="presentation">地下空间</div>${L.map(E=>n(E)).join("")}`:C=m.map(E=>n(E)).join("")}else C=m.map(f=>n(f)).join("");return`<div class="pacom-space-pop-col" data-space-column="${r}" data-pane-path="${o(v?.key??"root")}" ${t.column===r?"data-shown":""}>
      <div class="pacom-space-pop-label">${x}<span role="heading" aria-level="2">${j}</span></div>${C}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let c,d=!0;if(t.query.trim()){const r=Yd(e.choices,t.query),m={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},v=new Set(r.map(f=>f.level==="building"&&e.spaceTargets.has(f.key)?"地下空间":m[f.level])),j=v.size===1?[...v][0]:"搜索结果",x=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";c=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${r.length?j+" "+r.length:x}</div>
      ${r.map(f=>n(f,f.names.slice(0,-1).join(" / ")||(f.place&&!a(f).includes(t.query.trim())?f.place:""))).join("")}</div>`;const C=e.byKey.get(t.searchRoot??"");if(!C)return c;d=C.level==="project"}else c=s("project",e.roots);if(!l||!e.children.has(l.key))return c;const w=d?s("building",e.children.get(l.key),l):"",u=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return c+w+u}function ap(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((c,d)=>d<n.length-1?`<span class="pacom-path-muted">${o(c)}</span>`:o(c)).join(" ｜ "),i=t.spaceTargets.size?"搜索项目或空间":t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${Ce("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Ce("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Ce("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Sc(t,a)}</div></div>`:""}
    </div>`}function Ko(){let e,t,a=!1,n=!1,s=!1,l=!1,i,c,d=null,w="",u;const r=new Map;let m,v=!1,j;function x(C){C?.querySelectorAll("[data-pane-path]").forEach(f=>{f.getClientRects().length&&r.set(f.dataset.panePath,f.scrollTop)})}return{deferWhileComposing(C){return!v||!c?.isConnected?!1:(j=C,!0)},render(C){m?.abort(),i=void 0,v=!1,j=void 0;const f=typeof document>"u"?null:document.activeElement,L=a&&C.isOpen?c:void 0;d&&f===d&&!C.isOpen&&(n=!0),L?x(L):r.clear();const E=L?.querySelector("[data-search-results]")?.scrollTop??0;if(r.set("results",E),w="",f&&L?.contains(f)){const h=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(_=>f.hasAttribute(_));w=h?"["+h+'="'+CSS.escape(f.getAttribute(h)??"")+'"]':"[data-global-space-search]"}return c=void 0,u=a&&C.isOpen&&typeof HTMLInputElement<"u"&&f instanceof HTMLInputElement&&f.hasAttribute("data-global-space-search")?[f.selectionStart??0,f.selectionEnd??0]:void 0,e=tp(C),!a||!C.isOpen?t=il(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...il(e),query:t.query}),a=C.isOpen,ap(C,e,t)},bind(C,f){const L=C.querySelector("button.pacom-path-trigger");d=L,n&&L&&(L.focus({preventScroll:!0}),n=!1),L?.addEventListener("pointerdown",W=>{l=W.pointerType==="mouse"}),L?.addEventListener("click",W=>{W.stopPropagation(),s=W.detail===0,f.onToggle()});function E(W){f.onPick(Da(zl(W.key)))}const h=C.querySelector('[data-role="global-space-pop"]');if(C.querySelectorAll("[data-global-space-pick]").forEach(W=>{h?.contains(W)||W.addEventListener("click",U=>{U.stopPropagation();const ne=e.byKey.get(W.dataset.globalSpacePick);ne&&(i?.(!1),E(ne))})}),!a||!L)return;const _=h?.querySelector("[data-global-space-search]"),B=h?.querySelector(".pacom-space-pop-cols");if(!h||!_||!B)return;c=h,h.toggleAttribute("data-keyboard-focus",s),m=new AbortController;const{signal:Z}=m;function X(){v=!1;const W=j;j=void 0,W&&queueMicrotask(()=>{C.isConnected&&W()})}function H(W=!1){Z.aborted||(m?.abort(),i=void 0,a=!1,c=void 0,f.onDismiss(),X(),h.remove(),L.setAttribute("aria-expanded","false"),W&&L.focus({preventScroll:!0}))}i=H,h.addEventListener("pointerdown",()=>{s=!1,h.removeAttribute("data-keyboard-focus")});const T=h.querySelector("[data-clear-space-search]"),ee=e.children.size?e.granularity==="floor"&&e.choices.some(W=>W.level==="floor")?3:2:1,fe=window.matchMedia("(any-hover: hover)");function te(){const W=L.getBoundingClientRect(),U=window.visualViewport,ne=U?.width??innerWidth,Le=U?.height??innerHeight,Pe=U?.offsetLeft??0,Ye=U?.offsetTop??0;if(W.bottom<=Ye||W.top>=Ye+Le||W.right<=Pe||W.left>=Pe+ne){H();return}const oe=Math.max(0,ne-16),Re=B.children.length,le=oe<520,De=Math.min(oe,!le&&ee>1?520:400),qe=Math.max(Pe+8,Math.min(W.left,Pe+ne-8-De)),Oe=Math.min(Pe+ne-8-qe,400+(ee-1)*240),$=ee>1?Math.min(240,Math.max(140,(Oe-400)/(ee-1))):0,z=Math.min(400,Oe-$*(ee-1)),he=le?De:z+$*(Re-1),R=Ye+Le-W.bottom-14,de=W.top-Ye-14,Fe=R<220&&de>R;h.toggleAttribute("data-narrow",le),h.toggleAttribute("data-stacked",le&&(fe.matches||l)),h.toggleAttribute("data-up",Fe),B.dataset.columns=String(Re),B.style.setProperty("--pacom-picker-first",z+"px"),B.style.setProperty("--pacom-picker-child",$+"px"),B.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((Fe?de:R)-_.parentElement.offsetHeight)/ee))+"px"),h.style.width=he+"px",h.style.maxHeight=Math.max(0,Fe?de:R)+"px";const tt=(!U||U.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");h.style.left=tt?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${De+8}px))`:qe+"px",h.style.top=(Fe?W.top-6-h.offsetHeight:W.bottom+6)+"px";const at=new Set(Array.from(B.children).filter(pt=>pt.getClientRects().length).map(pt=>pt.dataset.panePath));B.querySelectorAll("[aria-expanded]").forEach(pt=>{pt.setAttribute("aria-expanded",String(at.has(pt.dataset.globalSpacePick)))})}function ie(W=B){return[...W.querySelectorAll(".pacom-space-pop-item")].filter(U=>U.getClientRects().length)}function re(W,U=!1,ne=!0){if(!W||(B.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(oe=>{oe.tabIndex=-1}),W.tabIndex=0,U&&W.focus({preventScroll:!0}),!ne))return;const Le=W.closest(".pacom-space-pop-col"),Pe=W.getBoundingClientRect(),Ye=Le.getBoundingClientRect();Pe.top<Ye.top?Le.scrollTop+=Pe.top-Ye.top:Pe.bottom>Ye.bottom&&(Le.scrollTop+=Pe.bottom-Ye.bottom)}function ge(){for(const W of B.querySelectorAll(".pacom-space-pop-col")){const U=r.get(W.dataset.panePath??"results");U!==void 0&&(W.scrollTop=U)}}function $e(W=!1,U){x(h);const ne=document.activeElement,Le=ne?.closest("[data-global-space-pick]"),Pe=B.contains(ne),Ye=document.createElement("template");Ye.innerHTML=Sc(e,t);const oe=Array.from(Ye.content.children);for(const[qe,Oe]of oe.entries()){const $=B.children[qe];$?$.dataset.panePath!==Oe.dataset.panePath||$.dataset.query!==Oe.dataset.query?$.replaceWith(Oe):$.toggleAttribute("data-shown",Oe.hasAttribute("data-shown")):B.append(Oe)}for(;B.children.length>oe.length;)B.lastElementChild.remove();for(const qe of B.querySelectorAll("[data-global-space-pick]")){const Oe=qe.dataset.globalSpacePick===e.selected.key;qe.setAttribute("aria-current",String(Oe)),qe.closest(".pacom-space-choice").classList.toggle("is-active",Oe)}T.hidden=!t.query,te(),ge();const Re=ie(),le=U&&Re.find(qe=>qe.dataset.globalSpacePick===U)||W&&Re.find(qe=>qe.closest("[data-shown]"))||Re.find(qe=>qe===Le)||Re.find(qe=>qe.getAttribute("aria-current")==="true")||Re[0],De=W||Pe&&!B.contains(document.activeElement);re(le,De,De)}function K(W,U,ne){const Le=e.children.has(W.key);if(!Le&&ne!=="hover")return;const Pe=!!U.closest("[data-search-results]"),Ye=ne==="confirm"?void 0:Pe?Le?W.key:void 0:t.searchRoot;let oe=t.project,Re=t.building,le=t.column;if(W.level==="project"||W.level==="all")oe=Le?W.key:"",(ne!=="hover"||oe!==t.project||Ye!==t.searchRoot)&&(Re="",le=Le?"building":"project");else if(W.level==="building")oe=W.parent,Re=Le?W.key:"",le=Le?"floor":"building";else if(Pe&&ne==="hover")oe="",Re="",le="project";else return;ne==="hover"&&oe===t.project&&Re===t.building&&le===t.column&&Ye===t.searchRoot||(ne==="confirm"&&(_.value=t.query=""),Object.assign(t,{project:oe,building:Re,column:le,searchRoot:Ye}),$e(ne!=="hover",ne==="confirm"?W.key:void 0))}function J(W){const U=e.byKey.get(W.dataset.globalSpacePick);if(!U)return;const ne=e.spaceTargets.get(U.key);if(ne){!ne.floorId&&e.children.has(U.key)?(e.selected=U,K(U,W,"confirm"),f.onProjectSpace?.(ne.id,void 0,!0)):(n=!0,H(!0),f.onProjectSpace?.(ne.id,ne.floorId,!1));return}if(e.children.has(U.key)){const Le=e.selected.key!==U.key||$a(Cn())!==U.key;e.selected=U,K(U,W,"confirm"),Le&&E(U)}else n=!0,H(!0),E(U)}function M(W){const U=W==="project"?t.project:t.building;U===t.searchRoot&&(t.searchRoot=void 0),t.column=W,t.building="",W==="project"&&(t.project=""),$e(!0,U)}let P,D;function me(){clearTimeout(D),P=void 0}if(h.addEventListener("pointermove",W=>{if(W.pointerType!=="mouse"||W.buttons||v)return;l||(l=!0,!fe.matches&&h.hasAttribute("data-narrow")&&te());const U=W.target.closest("[data-global-space-pick]")??void 0;U!==P&&(me(),U&&(P=U,D=setTimeout(()=>{const ne=e.byKey.get(U.dataset.globalSpacePick);!Z.aborted&&U.isConnected&&U.matches(":hover")&&ne&&K(ne,U,"hover")},120)))}),h.addEventListener("pointerleave",me),h.addEventListener("pointerdown",me),Z.addEventListener("abort",me,{once:!0}),h.showPopover?.(),te(),Z.aborted)return;const ze=ie();if(re(ze.find(W=>W.getAttribute("aria-current")==="true")??ze[0]),ge(),w){const W=h.querySelector(w);W?.matches(".pacom-space-pop-item")&&W.getClientRects().length?re(W,!0):(W?.getClientRects().length?W:_).focus({preventScroll:!0})}u&&_.setSelectionRange(...u);function Ke(){!v&&t.query!==_.value&&(me(),t={...il(e),query:_.value},$e())}_.addEventListener("compositionstart",()=>{v=!0}),_.addEventListener("compositionend",()=>{X(),Ke()}),_.addEventListener("input",Ke),h.addEventListener("click",W=>{W.stopPropagation();const U=W.target.closest("button");if(!U)return;if(U.hasAttribute("data-close-space"))return H(!0);if(U.hasAttribute("data-clear-space-search")){_.value="",Ke(),_.focus();return}const ne=U.dataset.spaceBack;if(ne==="project"||ne==="building")return M(ne);U.hasAttribute("data-global-space-pick")&&J(U)}),h.addEventListener("keydown",W=>{if(me(),W.isComposing||v||W.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(W.key)&&(s=!0,h.setAttribute("data-keyboard-focus","")),W.key==="Escape"||W.key==="Tab"&&W.shiftKey&&W.target===_){W.preventDefault(),W.stopPropagation(),H(!0);return}const U=W.target;if(U===_){if(W.key==="Enter"&&t.query.trim()){const le=ie(B.querySelector("[data-search-results]")??B);le.length===1&&(W.preventDefault(),J(le[0]));return}if(W.key!=="ArrowDown"&&W.key!=="ArrowUp")return}const ne=U.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),Le=U.closest(".pacom-space-pop-col");if(W.key==="ArrowRight"&&ne){const le=e.byKey.get(ne.dataset.globalSpacePick);le&&e.children.has(le.key)&&(W.preventDefault(),K(le,ne,"right"));return}if(W.key==="ArrowLeft"&&Le&&!Le.hasAttribute("data-search-results")){const le=Le.dataset.spaceColumn==="floor"?"building":Le.dataset.spaceColumn==="building"?"project":void 0;le&&(W.preventDefault(),M(le));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(W.key))return;const Pe=ie(Le??B);if(!Pe.length)return;W.preventDefault();const Ye=ne?Pe.indexOf(ne):-1,oe=Pe.length-1,Re=W.key==="Home"?0:W.key==="End"?oe:W.key==="ArrowDown"?Math.min(oe,Ye+1):Ye<0?oe:Math.max(0,Ye-1);re(Pe[Re],!0)});const be=W=>{W.target instanceof Node&&!h.contains(W.target)&&!L.contains(W.target)&&H()};document.addEventListener("focusin",be,{signal:Z}),document.addEventListener("pointerdown",be,{capture:!0,signal:Z});const ve=()=>{if(te(),!Z.aborted&&!ie().some(W=>W.tabIndex===0)){const W=ie();re(W.find(U=>U.getAttribute("aria-current")==="true")??W[0],!!B.contains(document.activeElement))}};window.addEventListener("resize",ve,{signal:Z}),document.addEventListener("transitionend",W=>{!h.contains(W.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(W.propertyName)&&ve()},{capture:!0,signal:Z}),window.visualViewport?.addEventListener("resize",ve,{signal:Z}),window.visualViewport?.addEventListener("scroll",te,{signal:Z}),document.addEventListener("scroll",W=>{h.contains(W.target)||te()},{capture:!0,signal:Z});const Ge=new IntersectionObserver(W=>{W.some(U=>!U.isIntersecting)&&H()});Ge.observe(L);const Te=new MutationObserver(()=>{h.isConnected||m?.abort()});Te.observe(C.ownerDocument.body,{childList:!0,subtree:!0}),Z.addEventListener("abort",()=>{Te.disconnect(),Ge.disconnect()},{once:!0})}}}function np(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,c)=>{const d=t.get(i);if(d&&d.expiresAt>Date.now())return d.promise;const w={promise:c(),expiresAt:1/0};return t.set(i,w),w.promise.then(()=>{w.expiresAt=Date.now()+a},()=>{t.get(i)===w&&t.delete(i)}),w.promise};return{adapter:new Proxy(e,{get(i,c,d){if(c==="subscribeFloorEvents")return(u,r,m,v)=>i.subscribeFloorEvents(u,j=>((j.type==="telemetry.updated"||j.type==="device.connectivity")&&t.delete(`getFloorDevices:${u}`),j.type==="alarm.changed"&&(t.delete(`listAlarms:${u}`),t.delete(`listWorkOrders:${u}`)),r(j)),()=>{t.delete(`getFloorDevices:${u}`),t.delete(`listAlarms:${u}`),t.delete(`listWorkOrders:${u}`),m?.()},v);if(c==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(c==="getFloorDevices")return u=>s(`getFloorDevices:${u}`,()=>i.getFloorDevices(u));if(c==="listAlarms")return u=>s(`listAlarms:${u}`,()=>i.listAlarms(u));if(c==="listWorkOrders")return u=>s(`listWorkOrders:${u}`,()=>i.listWorkOrders(u));const w=Reflect.get(i,c,d);if(typeof w=="function"){const u=String(c),r=u.startsWith("get")||u.startsWith("list")||u.startsWith("subscribe")||u.startsWith("preview");return(...m)=>{r||n();const v=w.apply(i,m);return!r&&v instanceof Promise?v.finally(n):v}}return w}}),clear:n}}const ks=new WeakMap;function bi(e,t){const a=document.activeElement,n=a&&ks.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function xc(e){const t=ks.get(e);ks.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function op(e){if(e){e.addEventListener("pointerdown",()=>{ks.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>xc(e),0)})}}function Sn(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,ks.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,xc(e),s(l)}),e.addEventListener("input",s)}const kc=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",sp=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],jr=365,ip=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function jc(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function hi(e){return e.id||JSON.stringify(e.dataset)}function Yo(e){const t=new Map;for(const a of e.querySelectorAll(kc)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:hi(s.parentElement),bounds:jc(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?hi(l):void 0,scrollLeft:a.scrollLeft})}return t}function En(e,t=Yo(e)){for(const a of e.querySelectorAll(kc)){const n=a.querySelector(ip);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(v=>hi(v)===s.focused)?.focus({preventScroll:!0})),!s||s.button===hi(n))continue;l.getAnimations?.().forEach(m=>m.cancel());const i=s.bounds,c=jc(l,a);if(!i.width||!c.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const d=i.x-c.x,w=i.y-c.y,u=c.width-i.width-d,r=c.height-i.height-w;l.animate(sp.map(([m,v])=>({offset:m/jr,left:d*(1-v)+"px",right:u*(1-v)+"px",top:w*(1-v)+"px",bottom:r*(1-v)+"px"})),{duration:jr,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),c=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:c})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Ir=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Er(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function lp(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(Ir))(s.scrollLeft||s.scrollTop)&&n.set(Er(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Ir)){const i=n.get(Er(l));i&&l.scrollTo(i)}s.scrollTop=a}}const en={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function cn(e,t,a){const n=en[t],s=JSON.stringify(a.scrollContext??[]),l=lp(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Yo(e):new Map,c=document.activeElement,d=c?.closest('[role="tablist"]'),w=d&&e.contains(d)?{label:d.getAttribute("aria-label"),index:[...d.querySelectorAll(Ic)].indexOf(c)}:void 0,u=c?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(c),r=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const m=e.querySelector(`#${t}-content`);m&&(m.dataset.scrollKey=s,l?.(m)),rp(e,w),En(e,i);const v=e.querySelector(".pacom-unified-rail"),j=v?.querySelector('[aria-current="true"]');v?.addEventListener("focusin",x=>{x.target instanceof HTMLElement&&yi(v,x.target,!0)}),v&&j&&(u&&j.focus({preventScroll:!0}),yi(v,j,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function yi(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),c=a?parseFloat(getComputedStyle(e).paddingLeft):0,d=(w,u,r,m)=>w<r?w-r:Math.max(0,u-m);if(n){const w=l.left+e.clientLeft;e.scrollLeft+=d(i.left,i.right,w+c,w+e.clientWidth-c)}if(s){const w=l.top+e.clientTop;e.scrollTop+=d(i.top,i.bottom,w+c,w+e.clientHeight-c)}}const Ic='button[role="tab"]:not(:disabled)';function rp(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(Ic)],s=d=>n.forEach(w=>{w.tabIndex=w===d?0:-1}),l=n.find(d=>d.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),c=i&&n[t.index]||l;s(c),c&&(i&&c.focus({preventScroll:!0}),yi(a,c)),a.addEventListener("focusout",d=>{(!(d.relatedTarget instanceof Node)||!a.contains(d.relatedTarget))&&s(n.find(w=>w.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",d=>{const w=n.indexOf(d.target);if(w<0||d.altKey||d.ctrlKey||d.metaKey)return;let u;switch(d.key){case"ArrowLeft":u=(w+n.length-1)%n.length;break;case"ArrowRight":u=(w+1)%n.length;break;case"Home":u=0;break;case"End":u=n.length-1;break;default:return}d.preventDefault(),s(n[u]);const r=n[u];r&&(r.focus({preventScroll:!0}),yi(a,r))})}}const ll=["org_admin","project_admin","operator","space_user"],cp=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function kt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function rl(e){return e?e.slice(0,16).replace("T"," "):"—"}function Qs(e){return e==="deployment"?"系统部署":"运行设置"}async function dp(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,c=a.scope.canViewAuditLogs,d=i||a.role==="operator",w=a.scope.deploymentAccess==="project-directory",u=!w&&a.role!=="space_user";let r="profile";const m=t.mode==="live";let v=[],j=[],x=[],C={state:"loaded"},f={state:"loaded"},L={state:"loaded"};function E(Te,W){const{status:U,detail:ne}=Ka(Te);return U==="forbidden"?{state:"forbidden",message:`无权查看${W}（403）`}:{state:"error",message:`${W}加载失败：${ne}`}}let h="",_="all",B="all",Z="all",X=!1,H=!1,T="",ee=a.displayName,fe=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"空间用户",te=m?"":"138-0013-8072",ie="",re="";const ge={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function $e(Te){const[W,U,ne,Le]=await Promise.allSettled([Te?t.getSession():Promise.resolve(null),u?t.listOrgMembers():Promise.resolve([]),d?t.listOverrides():Promise.resolve([]),c?t.listAuditLogs():Promise.resolve([])]);U.status==="fulfilled"?(v=U.value,C={state:"loaded"}):(v=[],C=E(U.reason,"成员列表")),ne.status==="fulfilled"?(j=ne.value,f={state:"loaded"}):(j=[],f=E(ne.reason,"限时提权记录")),Le.status==="fulfilled"?(x=Le.value,L={state:"loaded"}):(x=[],L=E(Le.reason,"审计日志")),Te&&W.status==="fulfilled"&&W.value&&(a=W.value,n(W.value))}async function K(){await $e(!0),ve()}await $e(!1);function J(){const Te=["profile"];return u&&Te.push("members","roles"),d&&Te.push("overrides"),c&&Te.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Te.map(W=>{const U=ge[W],ne=W==="overrides"?j.filter(Le=>Le.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${r===W}" data-anav="${W}">
                  ${Ce(U.icon,16)}
                  <span>${U.label}</span>
                  ${ne>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ne}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function M(){return r==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':r==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':r==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function P(){const Te=a.scope.activeOverrides.filter(U=>U.status==="active"),W=_t(a.scope)?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${(a.scope.allowedZoneIds??[]).length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${kt(a.roleLabel)}</span>
        </div>
        ${m?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${kt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${kt(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${kt(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${kt(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${kt(ee)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${kt(fe)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${kt(te)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${kt(W)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${kt(w?"按云平台授权查看项目和空间目录。":Sr[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${kt(a.roleLabel)}</span>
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
          ${Te.length>0?Te.map(U=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${kt(Qs(U.module))}（${U.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${kt(U.approvedBy)} ｜ 到期时间：${kt(rl(U.expiresAt))} ｜ 事由：${kt(U.reason)}</span>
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
    `}function D(){if(C.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${kt(C.message??"成员列表加载失败")}</div>`;const Te=h.trim().toLowerCase(),W=v.filter(U=>_!=="all"&&U.role!==_?!1:Te?`${U.displayName} ${U.email} ${U.roleLabel} ${U.scopeSummary}`.toLowerCase().includes(Te):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${kt(h)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${_==="all"?"selected":""}>全部角色（${v.length}）</option>
            ${ll.map(U=>`<option value="${U}" ${_===U?"selected":""}>${kt(ps[U])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${W.length} / ${v.length} 人</span>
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
              ${W.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':W.map(U=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${kt(U.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${kt(U.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${kt(U.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${U.role==="org_admin"||U.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${kt(U.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${kt(U.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${U.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${U.status==="active"?"正常":U.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function me(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${ll.map(Te=>{const W=C.state==="loaded"?v.filter(U=>U.role===Te).length+" 人":C.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${kt(ps[Te])}</span>
                  <span class="pacom-setting-desc">${kt(Sr[Te])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${W}</span>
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
                ${cp.map(Te=>`
                  <tr>
                    <td><strong style="font-weight:450;">${kt(Te.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Te.org_admin.tone}">${kt(Te.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Te.project_admin.tone}">${kt(Te.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Te.operator.tone}">${kt(Te.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Te.space_user.tone}">${kt(Te.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function ze(){return f.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${kt(f.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${j.filter(W=>W.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${j.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:j.map(W=>`
                          <tr>
                            <td><strong style="font-weight:450;">${kt(W.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${kt(Qs(W.module))}</span></td>
                            <td>
                              <div>${W.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${kt(rl(W.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${kt(W.approvedBy)}</div>
                              <div class="pacom-row-sub">${kt(W.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${W.status==="active"?"pacom-badge--online":W.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${W.status==="active"?"生效中":W.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${W.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${kt(W.id)}">提前收回</button>`:`<span class="pacom-row-sub">${W.revokedBy?`${kt(W.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Ke(){if(L.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${kt(L.message??"审计日志加载失败")}</div>`;const Te=x.filter(W=>{if(B==="success"&&W.result!=="success"||B==="denied"&&W.result==="success")return!1;if(Z!=="all"){const U=`${W.action} ${W.target}`.toLowerCase();if(Z==="control"&&!U.includes("control")&&!U.includes("scene")||Z==="alarm"&&!U.includes("alarm")&&!U.includes("work")||Z==="deploy"&&!U.includes("deploy")&&!U.includes("plan")&&!U.includes("hardware")&&!U.includes("project")&&!U.includes("building")&&!U.includes("floor")&&!U.includes("zone")||Z==="settings"&&!U.includes("settings")||Z==="override"&&!U.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${Z==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${Z==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${Z==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${Z==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${Z==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${Z==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${B==="all"}" data-audit-filter="all">全部（${x.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${B==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${B==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${Te.length} 条只读记录</span>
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
              ${Te.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Te.map(W=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${kt(W.action)}</div>
                            ${W.detail?`<div class="pacom-row-sub">${kt(W.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${kt(W.target)}</code></td>
                          <td>
                            <div>${kt(W.actor)}</div>
                            <div class="pacom-row-sub">${kt(ps[W.role]??W.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${kt(rl(W.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${W.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${W.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function be(){const Te=[];if(X&&l){const W=a.role==="org_admin"?ll:["project_admin","operator","space_user"];Te.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${T?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${kt(T)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${W.map(U=>`<option value="${U}" ${U==="space_user"?"selected":""}>${kt(ps[U])}</option>`).join("")}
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
        </div>`)}if(H&&i){const W=v.filter(U=>U.role==="operator");Te.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${T?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${kt(T)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${W.length===0?'<option value="">暂无运营人员</option>':W.map(U=>`<option value="${kt(U.userId)}">${kt(U.displayName)}（${kt(U.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${kt(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${W.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return Te.join("")}function ve(){const Te=ge[r],W=M();cn(e,"account",{scrollContext:[r],menu:J(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${kt(a.roleLabel)}</span>`,dialogs:be(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${W?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Te.label}</h2>
                  <p class="pacom-unified-subtitle">${Te.subtitle}</p>
                </div>
                ${W?`<div class="pacom-unified-head-actions">${W}</div>`:""}
              </div>
              ${ie?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${kt(ie)}</span></div>`:""}
              ${re?`<div class="pacom-alert-banner">${kt(re)}</div>`:""}
              ${r==="profile"?P():r==="members"?D():r==="roles"?me():r==="overrides"?ze():Ke()}
            </div>
          </div>`}),Ge()}function Ge(){e.querySelectorAll("[data-anav]").forEach(W=>{W.addEventListener("click",()=>{r=W.dataset.anav??"profile",ie="",re="",ve()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",W=>{W.preventDefault();const U=new FormData(W.currentTarget);ee=String(U.get("displayName")??"").trim()||a.displayName,fe=String(U.get("jobTitle")??"").trim()||fe,te=String(U.get("phone")??"").trim()||te,ie=`已保存个人资料：${ee}（${fe}）｜ ${te}`,ve()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{X=!0,H=!1,T="",ve()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{H=!0,X=!1,T="",ve()}),e.querySelectorAll("[data-close-modals]").forEach(W=>{W.addEventListener("click",()=>{X=!1,H=!1,T="",ve()})}),e.querySelectorAll("[data-modal-scrim]").forEach(W=>{W.addEventListener("click",U=>{U.target===W&&(X=!1,H=!1,T="",ve())})});const Te=e.querySelector("[data-member-search]");Sn(Te,W=>{const U=W.currentTarget,ne=U.selectionStart??U.value.length;h=U.value,ve();const Le=e.querySelector("[data-member-search]");Le&&(Le.focus(),Le.setSelectionRange(ne,ne))}),e.querySelector("[data-role-filter]")?.addEventListener("change",W=>{_=W.currentTarget.value,ve()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async W=>{W.preventDefault(),T="",re="";const U=W.currentTarget;if(U.inert)return;const ne=new FormData(U);U.inert=!0;try{const Le=await t.inviteOrgMember(String(ne.get("email")??""),String(ne.get("role")));X=!1,T="",ie=`已向 ${Le.email} 发送「${Le.roleLabel}」邀请。`,await K()}catch(Le){if(T=Le instanceof Error?Le.message:String(Le),U.isConnected){const Pe=U.querySelector('[data-role="account-modal-error"]'),Ye=Pe??document.createElement("div");Ye.className="pacom-alert-banner",Ye.setAttribute("role","alert"),Ye.setAttribute("data-role","account-modal-error"),Ye.textContent=T,Pe||U.querySelector(".dep-modal-body")?.prepend(Ye)}}finally{U.inert=!1,T&&U.isConnected&&U.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async W=>{W.preventDefault(),T="",re="";const U=W.currentTarget;if(U.inert)return;const ne=new FormData(U);U.inert=!0;try{const Le=await t.grantOverride({targetUserId:String(ne.get("targetUserId")??""),module:String(ne.get("module")??"deployment"),durationHours:Number(ne.get("durationHours")??8),reason:String(ne.get("reason")??"")});H=!1,T="",ie=`已为「${Le.targetUserName}」开启「${Qs(Le.module)}」${Le.durationHours} 小时限时修改权，到期自动收回。`,await K()}catch(Le){if(T=Le instanceof Error?Le.message:String(Le),U.isConnected){const Pe=U.querySelector('[data-role="account-modal-error"]'),Ye=Pe??document.createElement("div");Ye.className="pacom-alert-banner",Ye.setAttribute("role","alert"),Ye.setAttribute("data-role","account-modal-error"),Ye.textContent=T,Pe||U.querySelector(".dep-modal-body")?.prepend(Ye)}}finally{U.inert=!1,T&&U.isConnected&&U.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(W=>{W.addEventListener("click",async()=>{const U=W.dataset.revokeOverride;if(U){re="";try{const ne=await t.revokeOverride(U);ie=`已提前收回「${ne.targetUserName}」的「${Qs(ne.module)}」限时修改权。`,await K()}catch(ne){re=ne instanceof Error?ne.message:String(ne),ve()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(W=>{W.addEventListener("click",()=>{B=W.dataset.auditFilter??"all",ve()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",W=>{Z=W.currentTarget.value??"all",ve()})}ve()}function Ol(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Ec(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!Ol(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Lc(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(c=>[c.targetId,c])).size!==t.results.length||t.results.some(c=>!n.includes(c.targetId)||!Number.isFinite(Date.parse(c.recordedAt))||!["queued","confirmed","failed"].includes(c.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(c=>c.status==="confirmed").length,i=t.results.filter(c=>c.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function Cc(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function Bo(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function $i(e){return e.status==="degraded"||e.status==="disconnected"}function pp(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function bn(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function Ci(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function xn(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const po={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},up={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}};function mp(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function fp(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function cl(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function gp(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let c=rn(await t.getSpatialTree(),a.scope);function d(ne){return ne.level==="floor"?c.floors.some(Le=>Le.id===ne.floorId)?ne:{level:"all-projects"}:ne.level==="building"?c.buildings.some(Le=>Le.id===ne.buildingId)?ne:{level:"all-projects"}:ne.level==="project"?c.projects.some(Le=>Le.id===ne.projectId)?ne:{level:"all-projects"}:{level:"all-projects"}}let w=d(Cn());const u=c.floors.find(ne=>ne.id===n.get("floor")),r=c.buildings.find(ne=>ne.id===u?.buildingId);(s||l)&&u&&r&&(w={level:"floor",projectId:r.projectId,buildingId:r.id,floorId:u.id});const m=Ko();let v=!1,j=[],x=[],C=[],f=l?"workorders":"alarms",L="all",E="all",h="all",_=t.mode==="demo"?"impact":"time",B=!1,Z="",X=s,H=l,T=null,ee=null,fe="resolved";const te=new Set,ie=new Map,re=new Map,ge=new Set,$e=new Map,K=new Map;let J=0,M=!1,P="loaded",D="loaded",me=[],ze="",Ke="";function be(ne){if(ne.level==="floor")return c.floors.some(Le=>Le.id===ne.floorId)?[ne.floorId]:[];if(ne.level==="building")return c.buildings.some(Le=>Le.id===ne.buildingId)?c.floors.filter(Le=>Le.buildingId===ne.buildingId).map(Le=>Le.id):[];if(ne.level==="project"){if(!c.projects.some(Pe=>Pe.id===ne.projectId))return[];const Le=new Set(c.buildings.filter(Pe=>Pe.projectId===ne.projectId).map(Pe=>Pe.id));return c.floors.filter(Pe=>Le.has(Pe.buildingId)).map(Pe=>Pe.id)}return c.floors.map(Le=>Le.id)}function ve(ne){const Le=K.get(ne.id);if(Le)return Le;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:ne.assigneeId??"",tasks:[],history:[]};const Pe=ne.id.match(/(\d+)$/),Ye=`WO-2026-${Pe?Pe[1]:ne.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,oe={estCost:"¥ 450",actualCost:ne.status==="closed"?"¥ 380":"--",cmmsNo:Ye,assigneeGroup:"暖通运维组",tasks:[{id:`${ne.id}-t1`,label:"核查设备供电与现场指示灯状态",done:ne.status!=="open"},{id:`${ne.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:ne.status==="resolved"||ne.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:ne.createdAt?ne.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${Ye}）`}]};return K.set(ne.id,oe),oe}async function Ge(){const ne=++J,Le=be(w);if(P="loaded",D="loaded",me=[],Le.length===0){M=!1,j=[],x=[],C=[],te.clear(),U();return}const Pe=[],Ye=[],oe=[],Re=[];let le=0,De=0,qe=0,Oe=0,$=0,z=0;for(let R=0;R<Le.length;R+=4){const de=await Promise.all(Le.slice(R,R+4).map(async Fe=>{const[tt,at,pt]=await Promise.allSettled([t.listAlarms(Fe),t.listWorkOrders(Fe),t.getFloorDevices(Fe)]);return{fid:Fe,aRes:tt,wRes:at,dRes:pt}}));if(ne!==J)return;for(const{fid:Fe,aRes:tt,wRes:at,dRes:pt}of de){const g=c.floors.find(se=>se.id===Fe),k=[(g?c.buildings.find(se=>se.id===g.buildingId):void 0)?.name,g?.name].filter(Boolean).join(" ")||Fe,G=Rl(Fe,a.scope,pt.status==="fulfilled"?pt.value:[],tt.status==="fulfilled"?tt.value:[],at.status==="fulfilled"?at.value:[]);if(_t(a.scope,Fe)&&pt.status==="rejected"){const se=Ka(pt.reason);se.status==="forbidden"?(De++,$++):(qe++,z++),Re.push(`${k} 无法核实功能区的设备范围：${se.detail}`);continue}if(tt.status==="fulfilled")le+=1,Pe.push(...G.alarms);else{const se=Ka(tt.reason);se.status==="forbidden"?De+=1:qe+=1,Re.push(`${k} 告警：${se.status==="forbidden"?"无权查看（403）":se.detail}`)}if(at.status==="fulfilled")Oe+=1,Ye.push(...G.orders);else{const se=Ka(at.reason);se.status==="forbidden"?$+=1:z+=1,Re.push(`${k} 工单：${se.status==="forbidden"?"无权查看（403）":se.detail}`)}if(pt.status==="fulfilled")oe.push(...Ra(pt.value,Fe,a.scope));else{const se=Ka(pt.reason);Re.push(`${k} 设备资料：${se.status==="forbidden"?"无权查看（403）":se.detail}`)}}}if(ne!==J)return;M=!1,j=Pe,x=Ye,C=oe,me=Re,P=De+qe===0?"loaded":le>0?"partial":qe===0?"forbidden":"error",D=$+z===0?"loaded":Oe>0?"partial":z===0?"forbidden":"error";const he=new Set(j.filter(R=>R.status==="active"&&!ie.has(R.id)).map(R=>R.id));for(const R of Array.from(te))he.has(R)||te.delete(R);x.forEach(R=>ve(R)),U()}function Te(ne){if(!ne)return{name:"楼层通用",zone:"当前范围",dev:null};const Le=C.find(oe=>oe.id===ne)??null;if(!Le)return{name:ne,zone:"当前范围",dev:null};const Pe=Le.logicalZoneId?c.zones.find(oe=>oe.id===Le.logicalZoneId)?.name:void 0,Ye=c.floors.find(oe=>oe.id===Le.floorId)?.name??"当前楼层";return{name:Le.name,zone:Pe??Ye,dev:Le}}async function W(ne){const Le=Te(ne.deviceId).dev;if(!Le){$e.set(ne.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${ne.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),X=ne.id,U();return}if(Le.connectivity==="offline"){$e.set(ne.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${Le.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),X=ne.id,U();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){$e.set(ne.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),X=ne.id,U();return}try{if(ge.has(ne.id))return;ge.add(ne.id);const Pe=re.get(ne.id),Ye=Pe??{requestId:`ftt-alm-${ne.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:Le.projectId,floorId:Le.floorId,objectId:Le.id,deviceIds:[Le.id]},oe=Pe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Pe.requestId,Pe):await t.runDeploymentDiagnostic(Ye);if(Lc(Ye,oe,t.mode).waiting){re.set(ne.id,Ye),$e.set(ne.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+Ye.requestId]}),j.some(qe=>qe.id===ne.id)&&U();return}re.delete(ne.id);const le=oe.results.find(qe=>qe.targetId===Le.id),De=le?.status==="confirmed";$e.set(ne.id,{verdict:De?"pass":"fail",summary:De?`自检通过（PASS）：「${Le.name}」已收到网关诊断确认回执（${oe.requestId}）。`:`自检未通过（FAIL）：「${Le.name}」诊断状态 ${le?.status??"failed"}（${le?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${oe.requestId}（模式：${oe.mode}）`,`2. 设备回执状态：${le?.status??"failed"}${le?.message?` ｜ ${le.message}`:""}`]})}catch(Pe){$e.set(ne.id,{verdict:"fail",summary:`单机自检请求失败：${Pe instanceof Error?Pe.message:String(Pe)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{ge.delete(ne.id)}j.some(Pe=>Pe.id===ne.id)&&(X=ne.id,U())}function U(){if(v&&m.deferWhileComposing(U))return;const ne=j.filter($=>$.status==="active"&&!ie.has($.id)),Le=x.filter($=>!ve($).cancelled&&($.status==="open"||$.status==="assigned"||$.status==="in_progress")),Pe=new Set(j.filter($=>$.status==="acknowledged").map($=>$.id)).size,Ye=j.filter($=>ie.has($.id)).length,oe=Z.trim().toLowerCase(),Re=j.filter($=>{const z=ie.has($.id);if(L==="snoozed"){if(!z)return!1}else if(L==="active"){if($.status!=="active"||z)return!1}else if(L==="acknowledged"){if($.status!=="acknowledged")return!1}else if(z)return!1;if(h!=="all"&&$.severity!==h)return!1;if(!oe)return!0;const he=Te($.deviceId);return`${$.title} ${$.message} ${he.name} ${he.zone} ${$.deviceId}`.toLowerCase().includes(oe)}),le=new Map;for(const $ of Re){const z=Te($.deviceId),he=z.dev?.hardwareBinding?.gatewayId,R=he?C.find(at=>at.id===he&&at.floorId===$.floorId):void 0,de=B?he?`gw:${$.projectId}:${$.floorId}:${he}`:`dev:${$.projectId}:${$.floorId}:${$.deviceId}`:$.id,Fe=he?`根因网关：${R?.name??he}`:`根因设备：${z.name}`,tt=le.get(de)??{rootLabel:Fe,items:[]};tt.items.push($),le.set(de,tt)}const De=Array.from(le.values());_==="impact"&&De.sort(($,z)=>cl(z.items[0]).costYuan-cl($.items[0]).costYuan);const qe=x.filter($=>{const z=ve($);if(E==="cancelled"){if(!z.cancelled)return!1}else if(z.cancelled||E==="open"&&($.status==="resolved"||$.status==="closed")||E==="resolved"&&$.status!=="resolved"||E==="closed"&&$.status!=="closed")return!1;if(!oe)return!0;const he=Te($.deviceId);return`${$.title} ${$.description} ${$.id} ${z.cmmsNo} ${he.name}`.toLowerCase().includes(oe)});cn(e,"alarms",{scrollContext:[f,w],body:`
          <div class="pacom-workspace-tools">
            ${m.render({placement:"content",tree:c,session:a,scope:w,alarmFloorIds:ne.map($=>$.floorId),isOpen:v})}
            <div class="pacom-workspace-actions">
              ${f==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${B}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Ce("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="alarms"}" data-main-tab="alarms">实时告警${M?"":P==="loaded"?`（${j.length-Ye}）`:P==="partial"?`（${j.length-Ye}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="workorders"}" data-main-tab="workorders">运维工单${M?"":D==="loaded"?`（${x.length}）`:D==="partial"?`（${x.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${M?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="alarms"&&L==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${P==="forbidden"?"无权查看":P==="error"?"加载失败":`${ne.length}<span class="pacom-kpi-unit">条${P==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="workorders"&&E==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${D==="forbidden"?"无权查看":D==="error"?"加载失败":`${Le.length}<span class="pacom-kpi-unit">单${D==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="alarms"&&L==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${P==="loaded"||P==="partial"?`${Pe}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${ze?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(ze)}</span></div>`:""}
          ${me.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${P==="partial"||D==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(me.slice(0,3).join("；"))}${me.length>3?` 等 ${me.length} 项`:""}</div>`:""}
          ${Ke?`<div class="pacom-alert-banner">${o(Ke)}</div>`:""}

          ${f==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(Z)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${h==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${h==="critical"?"selected":""}>严重</option>
                      <option value="major" ${h==="major"?"selected":""}>重要</option>
                      <option value="minor" ${h==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${_==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${_==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${L==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${L==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${L==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${L==="snoozed"}" data-status-pill="snoozed">已忽略（${Ye}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${te.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${te.size}）</button>`:""}
                    <span class="pacom-row-sub">${P==="forbidden"?"无权查看":P==="error"?"加载失败":`共 ${De.length} 项${P==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${P==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':P==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':be(w).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':De.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${De.map($=>{const z=$.items[0],he=up[z.severity]??{label:z.severity,cls:"pacom-badge--neutral"},R=Te(z.deviceId),de=t.mode==="demo"?fp(z):null,Fe=(Date.now()-Date.parse(z.triggeredAt))/6e4,tt=cl(z),at=X===z.id,pt=ie.get(z.id),g=!!pt,V=te.has(z.id),k=$e.get(z.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(z.id)}" data-check-alarm="${o(z.id)}" ${V?"checked":""} ${!i||z.status!=="active"||g?"disabled":""} aria-label="选择 ${o(z.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${he.cls}">${o(he.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(z.title)}</span>
                                      ${B?`<span class="pacom-badge pacom-badge--accent">${o($.rootLabel)}${$.items.length>1?` ｜ 影响 ${$.items.length} 项`:""}</span>`:""}
                                      ${k?`<span class="pacom-badge ${k.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(k.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(z.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(R.name)}</div>
                                    <div class="pacom-row-sub">${o(R.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(tt.costLabel)}</div><div class="pacom-row-sub">${o(tt.comfortLabel)}</div>`:o(z.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${de?o(de.duration):z.status!=="resolved"&&Number.isFinite(Fe)&&Fe>=0?`${Math.floor(Fe)} 分钟`:"暂无数据"}</div>
                                    ${de?`<div class="pacom-row-sub" style="color:${de.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(de.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${g?"pacom-badge--neutral":z.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${g?`忽略 ${o(pt?.duration)}`:z.status==="active"?"待处理":z.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${g?`<button class="pacom-btn" data-unsnooze="${o(z.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${z.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(z.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${z.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(z.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(z.id)}">${at?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${at?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(mp(z))}
                                            </div>
                                            ${pt?`<div class="pacom-info-banner">忽略周期：${o(pt.duration)} ｜ 原因备注：${o(pt.reason)}</div>`:""}
                                            ${k?`
                                                <div class="pacom-banner ${k.verdict==="pass"?"pacom-banner--ok":k.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(k.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${k.steps.map(G=>`<span>${o(G)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(z.id)}</code> ｜ 设备编号 <code>${o(z.deviceId)}</code> ｜ 关联工单 ${o(z.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(z.id)}">${re.has(z.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!g&&z.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(z.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(z.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(z.deviceId)}" data-device-floor="${o(z.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&T===z.id?`
                                                <form data-snooze-form="${o(z.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const $=H?x.find(z=>z.id===H)??null:null;if($){const z=Te($.deviceId),he=ve($),R=!!(!i||he.cancelled||$.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o($.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o($.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?he.cmmsNo:$.id)}</span>
                        ${he.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o($.id)}" data-wo-status="${o($.id)}" aria-label="更新工单状态" ${R?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(de=>`<option value="${de}" ${$.status===de?"selected":""}>${po[de]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${he.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${ee===$.id?`
                        <form data-close-wo-form="${o($.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${po[fe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(he.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(he.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(he.actualCost==="--"?"":he.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o($.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(z.name)}</span><span>负责人</span><span>${o($.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o($.createdAt)}</span><span>更新时间</span><span>${o($.updatedAt)}</span></div>
                      ${$.deviceId?`<button class="pacom-btn" data-locate-home="${o($.deviceId)}" data-device-floor="${o($.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o($.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${he.tasks.map(de=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(de.id)}" data-wo-task="${o($.id)}" data-task-id="${o(de.id)}" ${de.done?"checked":""} ${R?"disabled":""} />
                                    <span>${o(de.label)}</span>
                                  </span>
                                  ${de.unit?`<span class="pacom-row-sub">实测：${o(de.reading??"--")} ${o(de.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${he.history.map(de=>`<span>• <span class="pacom-row-sub">${o(de.at)}</span> — ${o(de.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o($.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(he.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(z.name)}（${o(z.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(he.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(he.estCost)} / 实际 ${o(he.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(he.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(he.solution??"待完单填写")}</span>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
                          <button class="pacom-btn" data-go-ts="${o($.deviceId??"")}">查看时序 →</button>
                          <button class="pacom-btn" data-locate-home="${o($.deviceId??"")}" data-device-floor="${o($.floorId)}">定位设备 →</button>
                        </div>
                      </div>
                    </div>`}
                  </section>`}return`
                <section class="pacom-table-card">
                  <div class="pacom-table-toolbar">
                    <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(220px,100%);">
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(Z)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${E==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${E==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${E==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${E==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${E==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${qe.length} 条工单</span>
                  </div>
                  ${qe.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${qe.map(z=>{const he=Te(z.deviceId),R=ve(z),de=!!(!i||R.cancelled||z.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(z.title)}</span>
                                        ${R.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(z.description)} ｜ <code>${o(z.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(he.name)}</div>
                                      <div class="pacom-row-sub">${o(he.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(z.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(R.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(R.assigneeGroup)} ｜ 预估 ${o(R.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(z.id)}" data-wo-status="${o(z.id)}" aria-label="更新工单状态" ${de?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Fe=>`<option value="${Fe}" ${z.status===Fe?"selected":""}>${po[Fe]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${R.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(z.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${ee===z.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(z.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${po[fe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(R.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(R.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(R.actualCost==="--"?"":R.actualCost)}" />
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
    `}),m.bind(e,{onToggle:()=>{v=!v,U(),v&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{v=!1},onPick:$=>{w=$,j=[],x=[],C=[],M=!0,te.clear(),X=null,H=null,T=null,ee=null,ze="",Ke="",U(),Ge()}}),e.querySelectorAll("[data-main-tab]").forEach($=>{$.addEventListener("click",()=>{f=$.dataset.mainTab??"alarms",ze="",U()})}),e.querySelectorAll("[data-kpi-filter]").forEach($=>{$.addEventListener("click",()=>{const z=$.dataset.kpiFilter;ze="",z==="workorders"?(f="workorders",E=E==="open"?"all":"open"):(z==="active"||z==="acknowledged")&&(f="alarms",L=L===z?"all":z),U()})}),e.querySelectorAll("[data-status-pill]").forEach($=>{$.addEventListener("click",()=>{L=$.dataset.statusPill??"all",U()})}),e.querySelectorAll("[data-wo-pill]").forEach($=>{$.addEventListener("click",()=>{E=$.dataset.woPill??"all",U()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{ze="",Ge()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{B=!B,U()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",$=>{h=$.currentTarget.value,U()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",$=>{_=$.currentTarget.value??"impact",U()});const Oe=e.querySelector("[data-alarm-search]");Sn(Oe,$=>{const z=$.currentTarget,he=z.selectionStart??z.value.length;Z=z.value,U();const R=e.querySelector("[data-alarm-search]");R&&(R.focus(),R.setSelectionRange(he,he))}),e.querySelectorAll("[data-check-alarm]").forEach($=>{$.addEventListener("change",()=>{if(!i)return;const z=$.dataset.checkAlarm;z&&($.checked?te.add(z):te.delete(z),U())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Ke="";const $=new Set(j.filter(he=>he.status==="active"&&!ie.has(he.id)).map(he=>he.id)),z=Array.from(te).filter(he=>$.has(he));if(z.length===0){te.clear(),U();return}try{for(const he of z)await t.acknowledgeAlarm(he,"告警中心批量确认");te.clear(),ze=`已批量确认 ${z.length} 条告警。`,await Ge()}catch(he){Ke=he instanceof Error?he.message:String(he),U()}}),e.querySelectorAll("[data-expand-alarm]").forEach($=>{$.addEventListener("click",()=>{const z=$.dataset.expandAlarm??null;X=X===z?null:z,T=null,U(),z&&e.querySelector(`[data-expand-alarm="${CSS.escape(z)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach($=>{$.addEventListener("click",()=>{const z=$.dataset.expandWo??null;H=H===z?null:z,U(),z&&e.querySelector(`[data-expand-wo="${CSS.escape(z)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach($=>{$.addEventListener("click",()=>{const z=j.find(he=>he.id===$.dataset.runFtt);z&&W(z)})}),e.querySelectorAll("[data-open-snooze]").forEach($=>{$.addEventListener("click",()=>{i&&(T=$.dataset.openSnooze??null,U())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{T=null,U()}),e.querySelectorAll("[data-snooze-form]").forEach($=>{$.addEventListener("submit",z=>{if(z.preventDefault(),!i)return;const he=$.dataset.snoozeForm;if(!he)return;const R=new FormData($),de=String(R.get("duration")??"24h"),Fe=String(R.get("reason")??"").trim()||"现场核查中";ie.set(he,{duration:de,reason:Fe}),te.delete(he),T=null,ze=`已限时忽略该告警（${de} ｜ ${Fe}），可在「已忽略」页签中随时恢复。`,U()})}),e.querySelectorAll("[data-unsnooze]").forEach($=>{$.addEventListener("click",()=>{if(!i)return;const z=$.dataset.unsnooze;z&&(ie.delete(z),ze="已恢复该告警的实时监控。",U())})}),e.querySelectorAll("[data-go-ts]").forEach($=>{$.addEventListener("click",()=>{const z=$.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(z)}`})}),e.querySelectorAll("[data-locate-home]").forEach($=>{$.addEventListener("click",()=>{const z=$.dataset.locateHome??"",he=$.dataset.deviceFloor;window.location.hash=z&&he?`#home?${new URLSearchParams({floor:he,device:z})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach($=>{$.addEventListener("click",async()=>{if(!i)return;Ke="";const z=$.dataset.markActioned;try{await t.acknowledgeAlarm(z,"现场自处理完成（Mark Actioned）"),te.delete(z),ze="已确认该告警并记录现场处理说明。",await Ge()}catch(he){Ke=he instanceof Error?he.message:String(he),U()}})}),e.querySelectorAll("[data-to-wo]").forEach($=>{$.addEventListener("click",async()=>{if(!i)return;Ke="";const z=j.find(he=>he.id===$.dataset.toWo);if(z)try{await t.createWorkOrder({floorId:z.floorId,deviceId:z.deviceId,alarmId:z.id,title:`处置告警：${z.title}`,description:z.message}),ze=`已将「${z.title}」转为运维工单。`,await Ge()}catch(he){Ke=he instanceof Error?he.message:String(he),U()}})}),e.querySelectorAll("[data-wo-status]").forEach($=>{$.addEventListener("change",async()=>{if(!i)return;const z=$.dataset.woStatus,he=$.value;if(Ke="",he==="cancelled"){if(t.mode!=="demo")return;const R=x.find(de=>de.id===z);if(R){const de=ve(R);de.cancelled=!0,de.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),ze="工单已移入「已取消」分类并锁定编辑。",U()}return}if(t.mode==="demo"&&(he==="resolved"||he==="closed")){ee=z,fe=he,U();return}try{$.disabled=!0;const R=await t.updateWorkOrderStatus(z,he);if(R?.id!==z||R.status!==he)throw new Error("尚未收到该工单的状态确认。");const de=x.find(Fe=>Fe.id===z);de&&ve(de).history.unshift({at:"刚刚",text:`状态变更为「${po[he]}」`}),ze="工单状态已更新。",await Ge()}catch(R){Ke=R instanceof Error?R.message:String(R),await Ge()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{ee=null,U()}),e.querySelectorAll("[data-close-wo-form]").forEach($=>{$.addEventListener("submit",async z=>{if(z.preventDefault(),!i||t.mode!=="demo")return;const he=$.dataset.closeWoForm,R=new FormData($),de=String(R.get("cause")??"").trim(),Fe=String(R.get("solution")??"").trim(),tt=String(R.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(he,fe);const at=x.find(pt=>pt.id===he);if(at){const pt=ve(at);pt.cause=de,pt.solution=Fe,tt&&(pt.actualCost=tt),pt.history.unshift({at:"刚刚",text:`流转至「${po[fe]}」｜ 根因：${de}`})}ee=null,H=he,ze=`工单已更新为「${po[fe]}」，根因与方案已沉淀归档。`,await Ge()}catch(at){Ke=at instanceof Error?at.message:String(at),U()}})}),e.querySelectorAll("[data-wo-task]").forEach($=>{$.addEventListener("change",()=>{if(!i)return;const z=x.find(de=>de.id===$.dataset.woTask);if(!z)return;const R=ve(z).tasks.find(de=>de.id===$.dataset.taskId);R&&(R.done=$.checked),U()})})}await Ge()}function Za(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const vp=Ce("chevron-down",12),ei=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],dn=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function qc(e){return e<dn.length?"none":`${4+Math.floor(e/dn.length)*2} 3`}function jl(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${dn[e%dn.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${qc(e)}"/></svg>`}function Il(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%dn.length}function bp(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=Il(l);let c=0,d=i;for(;s.has(d);)c++,d=Math.floor(c/dn.length)*dn.length+(i+c)%dn.length;n.set(l,d),s.add(d)}return n}function hp(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function yp(e,t){const a=Math.max(...e.series.map(m=>Math.max(m.value,m.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),c=228,d=184,w=132,u=[0,.25,.5,.75,1].map(m=>{const v=Math.round(d-m*w);return`<line x1="${l-8}" y1="${v}" x2="${i-18}" y2="${v}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${m===0?"0":"3 3"}" />`}).join(""),r=e.series.map((m,v)=>{const j=l+v*(n+s),x=Math.max(0,Math.round(m.value/a*w)),C=d-x,f=typeof m.baseline=="number"&&m.value>m.baseline*1.08,L=f?`<rect x="${j-8}" y="34" width="${n+16}" height="${d-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",E=typeof m.baseline=="number"?`<line x1="${j-5}" y1="${Math.round(d-m.baseline/a*w)}" x2="${j+n+5}" y2="${Math.round(d-m.baseline/a*w)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",h=t&&(f||v===1)?`<g><title>${f?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${j+n/2}" cy="18" r="7" fill="${f?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${j+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${f?"!":"S"}</text></g>`:"",_=m.value>=1e4?`${(m.value/1e3).toFixed(1)}k`:m.value.toLocaleString("en-US");return`
        ${L}
        ${E}
        ${h}
        <g>
          <title>${o(m.label)}：实测 ${m.value.toLocaleString("en-US")} ${o(e.unit)}${m.baseline!==void 0?` / 基线 ${m.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${j}" y="${C}" width="${n}" height="${x}" rx="7" fill="${f?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${j+n/2}" y="${C-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${_}</text>
        <text x="${j+n/2}" y="${d+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(m.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${c}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${u}
      ${r}
    </svg>
  `}function $p(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function wp(e){const t=e.points.filter(c=>typeof c=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((c,d)=>c+d,0)/t.length,l=e.points[e.points.length-1],i=c=>Math.abs(c)<100&&!Number.isInteger(c)?c.toFixed(1):Math.round(c).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function Sp(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,c)=>{const C=[];for(const H of i)for(const T of H.points)typeof T=="number"&&C.push(T);const f=C.length?Math.min(...C)*.92:0,L=C.length?Math.max(...C)*1.08:100,E=Math.max(L-f,1),h=[0,.5,1].map(H=>{const T=Math.round(26+106*(1-H)),ee=(f+E*H).toFixed(E<15?1:0);return`
          <line x1="44" y1="${T}" x2="662" y2="${T}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${H===0?"0":"3 3"}" />
          <text x="38" y="${T+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ee}</text>
        `}).join(""),_=n.map((H,T)=>`<text x="${44+T/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${H}</text>`).join(""),B=i.map((H,T)=>{const ee=dn[H.colorIdx%dn.length],fe=H.points,te=[];let ie=44,re=26+106/2,ge=!1;fe.forEach((K,J)=>{const M=44+J/(fe.length-1)*618;if(typeof K=="number"){const P=26+106*(1-(K-f)/E);te.push(`${M.toFixed(1)},${P.toFixed(1)}`),ie=M,re=P}else ge=!0});const $e=a?fe.map((K,J)=>{if(typeof K!="number")return null;const M=44+J/(fe.length-1)*618,D=26+106*(1-(K*.96-f)/E);return`${M.toFixed(1)},${D.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${$e?`<polyline fill="none" stroke="${ee}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${$e}" />`:""}
          ${te.length?`<polyline fill="none" stroke="${ee}" stroke-width="2" stroke-dasharray="${qc(H.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${te.join(" ")}" />`:""}
          ${ge?`<line x1="${ie.toFixed(1)}" y1="${re.toFixed(1)}" x2="662" y2="${re.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${re-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),Z=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,X=i.map((H,T)=>{const ee=wp(H);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${jl(H.colorIdx)}${o(H.deviceName)} ｜ ${o(H.label)}</span></td>
            <td><strong>${o(ee.curr)}</strong> <span class="pacom-row-sub">${o(H.unit)}</span></td>
            <td>${o(ee.min)} <span class="pacom-row-sub">${o(H.unit)}</span></td>
            <td>${o(ee.avg)} <span class="pacom-row-sub">${o(H.unit)}</span></td>
            <td>${o(ee.max)} <span class="pacom-row-sub">${o(H.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(c)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((H,T)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${jl(H.colorIdx)}${o(H.deviceName)}｜${o(H.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${h}
          ${_}
          ${Z}
          ${B}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(c)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${X}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const c=l.get(i.unit)??[];c.push(i),l.set(i.unit,c)}return Array.from(l.entries()).map(([i,c])=>s(c,`按单位分组泳道（${i}）`)).join("")}function xp(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(Za).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(Za).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function kp(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(c=>`${c.deviceName}｜${c.label}(${c.unit})`)].map(Za).join(","),n=t.map((c,d)=>[c,...e.map(w=>w.points[d]??"No Data")].map(Za).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function jp(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),c=n.get("points"),d=n.get("mode"),w=n.get("interval");let u=s==="timeseries"?"timeseries":l&&ei.some(le=>le.id===l)?l:"energy",r="7d",m="2026-11-16",v="2026-11-23";const j=await t.getSpatialTree(),x=rn(j,a.scope),C=_t(a.scope)||a.role==="operator"||a.role==="space_user",f=t.mode!=="demo";function L(le){if(x.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(le.level==="all-projects")return{scope:le,scopeId:"",scopeLabel:"全部项目",floorIds:x.floors.map(z=>z.id)};const De=x.floors[0],qe=De?x.buildings.find(z=>z.id===De.buildingId):x.buildings[0],Oe=qe?x.projects.find(z=>z.id===qe.projectId):x.projects[0],$=()=>De&&qe&&Oe?{scope:{level:"floor",projectId:Oe.id,buildingId:qe.id,floorId:De.id},scopeId:De.id,scopeLabel:`${Oe.name} / ${qe.name} / ${De.name}`,floorIds:[De.id]}:qe&&Oe?{scope:{level:"building",projectId:Oe.id,buildingId:qe.id},scopeId:C?"":qe.id,scopeLabel:`${Oe.name} / ${qe.name}`,floorIds:[]}:{scope:{level:"project",projectId:Oe.id},scopeId:C?"":Oe.id,scopeLabel:Oe.name,floorIds:[]};if(le.level==="floor"){const z=x.floors.find(he=>he.id===le.floorId);if(z){const he=x.buildings.find(de=>de.id===z.buildingId),R=he?x.projects.find(de=>de.id===he.projectId):void 0;return{scope:{level:"floor",projectId:R?.id??le.projectId,buildingId:he?.id??le.buildingId,floorId:z.id},scopeId:z.id,scopeLabel:[R?.name,he?.name,z.name].filter(Boolean).join(" / "),floorIds:[z.id]}}return $()}if(le.level==="building"){const z=x.buildings.find(he=>he.id===le.buildingId);if(z){const he=x.projects.find(R=>R.id===z.projectId);return{scope:{level:"building",projectId:he?.id??le.projectId,buildingId:z.id},scopeId:C?"":z.id,scopeLabel:[he?.name,z.name].filter(Boolean).join(" / "),floorIds:x.floors.filter(R=>R.buildingId===z.id).map(R=>R.id)}}return $()}if(le.level==="project"){const z=x.projects.find(he=>he.id===le.projectId);if(z){const he=new Set(x.buildings.filter(R=>R.projectId===z.id).map(R=>R.id));return{scope:{level:"project",projectId:z.id},scopeId:C?"":z.id,scopeLabel:z.name,floorIds:x.floors.filter(R=>he.has(R.buildingId)).map(R=>R.id)}}return $()}return $()}const E=L(Cn());let h=E.scope;const _=Ko();let B=!1,Z=E.scopeId,X=E.scopeLabel,H=E.floorIds,T="chart",ee=!f,fe="breakdown",te=!1,ie=[],re=null,ge=null,$e=0,K=0,J=[],M=!1,P="",D=[];const me=new Map;let ze=[],Ke=new Map;const be=new Set,ve=new Set;let Ge=[];function Te(le){if(me.clear(),ze=[],f){be.clear(),ve.clear(),Ge=[];return}D.forEach(qe=>{const Oe=$p(qe).map($=>({...$,colorIdx:Il($.id)}));me.set(qe.id,Oe),ze.push(...Oe)}),be.clear(),ve.clear();const De=[];if(le&&c?c.split(",").forEach(qe=>{ze.some(Oe=>Oe.id===qe)&&De.push(qe)}):le&&i&&me.has(i)&&(me.get(i)??[]).slice(0,2).forEach(qe=>De.push(qe.id)),!De.length){const qe=D.find(z=>z.category==="hvac"),Oe=D.find(z=>z.category==="sensor"),$=D.find(z=>z.category==="lighting");qe&&(me.get(qe.id)??[]).slice(0,2).forEach(z=>De.push(z.id)),Oe&&(me.get(Oe.id)??[]).slice(0,1).forEach(z=>De.push(z.id)),$&&(me.get($.id)??[]).slice(0,1).forEach(z=>De.push(z.id)),De.length||ze.slice(0,3).forEach(z=>De.push(z.id))}De.forEach(qe=>be.add(qe)),D.filter((qe,Oe)=>Oe<2||(me.get(qe.id)??[]).some($=>be.has($.id))).forEach(qe=>ve.add(qe.id)),Ge=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:ze.filter(qe=>qe.pointKey==="temp"||qe.pointKey==="setpoint"||qe.pointKey==="co2").slice(0,4).map(qe=>qe.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:ze.filter(qe=>qe.pointKey==="dimming"||qe.pointKey==="power").slice(0,4).map(qe=>qe.id),mode:"grouped",interval:"15m"}]}async function W(le){if(f)return;const De=++K,qe=[...H];le||(D=[],Te(!1));const Oe=await Promise.allSettled(qe.map(async $=>Ra(await t.getFloorDevices($),$,a.scope)));De===K&&(J=qe.filter(($,z)=>Oe[z]?.status==="rejected"),D=Oe.flatMap($=>$.status==="fulfilled"?$.value:[]),Te(le),!le&&u==="timeseries"&&Re())}await W(!0);let U=d==="shared"||d==="grouped"?d:"grouped",ne=w==="15m"||w==="1h"||w==="1d"?w:"1h",Le=!1,Pe="";function Ye(){return r==="custom"&&!f?"30d":r==="custom"?"7d":r}async function oe(){const le=++$e,De=Z,qe=X,Oe=u==="timeseries"?"energy":u,$=Ye();if(!De){re=null,ge=null,ie=[],P="";const z=new Set(H),he=C?x.floors.filter(de=>z.has(de.id)).map(de=>{const Fe=x.buildings.find(at=>at.id===de.buildingId),tt=x.projects.find(at=>at.id===Fe.projectId);return{id:de.id,label:[tt.name,Fe.name,de.name].join(" / "),key:$a({level:"floor",projectId:tt.id,buildingId:Fe.id,floorId:de.id})}}):x.projects.map(de=>({id:de.id,label:de.name,key:$a({level:"project",projectId:de.id})}));if(M=he.length>0&&u!=="timeseries",Re(),!M)return;const R=await Promise.all(he.map(async de=>{try{const Fe=await t.getAnalysisReport(Oe,$,de.id);if(Fe.scopeId!==de.id||Fe.category!==Oe||Fe.range!==$)throw Error("返回的报表范围不符");const tt=Fe.kpis[0];return{...de,value:tt?[tt.label,tt.value,tt.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Fe){return{...de,value:Ka(Fe).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(le!==$e)return;ie=R,M=!1,Re();return}M=!0,P="",Re();try{const z=await t.getAnalysisReport(Oe,$,De);if(le!==$e)return;if(z?.scopeId!==De||z.category!==Oe||z.range!==$)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");re=z,ge={scopeId:De,scopeLabel:qe,category:Oe,range:$},M=!1,Re()}catch(z){if(le!==$e)return;re=null,ge=null,M=!1,P=z instanceof Error?z.message:String(z),Re()}}function Re(){if(B&&_.deferWhileComposing(Re))return;if(!x.projects.length){cn(e,"analysis",{scrollContext:[u,$a(h)],body:`
          <div class="pacom-workspace-tools">
            ${_.render({placement:"content",tree:x,session:a,scope:h,isOpen:B})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const le=u==="timeseries",De=u==="timeseries"?"energy":u,qe=Ye(),Oe=!!(!M&&!P&&re&&ge&&ge.scopeId===Z&&ge.category===De&&ge.range===qe),$=ei.find(g=>g.id===De)??ei[0],z=Oe?re:null,he=h.level==="floor"?h.floorId:null,R=he?x.floors.find(g=>g.id===he):x.floors.find(g=>H.includes(g.id)&&!!g.plan?.imageUrl),de=z?z.zoneBreakdown.filter(g=>g.status==="warning"):[],Fe=f?void 0:t.getDemoAnalysisBreakdown?.(De),tt=z?Math.max(...z.zoneBreakdown.map(g=>g.value),1):1,at=ze.filter(g=>be.has(g.id));Ke=bp(at.map(g=>g.id),Ke);for(const g of ze)g.colorIdx=Ke.get(g.id)??Il(g.id);const pt=le?!J.length&&!f&&!M&&at.length>0:Oe;cn(e,"analysis",{scrollContext:[u,$a(h)],body:`
          <div class="pacom-workspace-tools">
            ${_.render({placement:"content",tree:x,session:a,scope:h,isOpen:B})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${r==="today"?"selected":""}>今日</option>
                <option value="7d" ${r==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${r==="30d"?"selected":""}>近 30 天</option>
                ${f?"":`<option value="custom" ${r==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${pt?"":"disabled"}>导出 CSV</button>
              ${!le&&Z?`<button class="pacom-btn ${te?"pacom-btn--primary":""}" data-toggle-canvas="1">${te?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${ei.map(g=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u===g.id}" data-cat="${g.id}">${g.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${u==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${r==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(m)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(v)}" data-custom-end />
                </div>
              </div>`:""}


        ${!Z&&!le?`<section class="pacom-settings-card pacom-project-directory" aria-label="${C?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${C?"授权楼层":"项目"} · ${$?.label??De}</h3>
                ${M?'<p role="status">正在读取各范围的报表…</p>':ie.map(g=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(g.key)}">
                <strong>${o(g.label)}</strong><span>${o(g.value)} ${Ce("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:le?f?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${J.length?`<p role="status">${J.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${at.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ge.map(g=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(g.id)}">${Ce("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(g.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${D.map(g=>{const V=me.get(g.id)??[],k=ve.has(g.id),G=V.filter(se=>be.has(se.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(g.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(g.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${k?"0deg":"-90deg"}); opacity:0.65;">${vp}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(g.name)}</div>
                                <div class="pacom-row-sub">${V.length} 个测点 ｜ ${g.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${G>0?`<span class="pacom-badge pacom-badge--accent">${G}</span>`:""}
                          </button>
                          ${k?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${V.map(se=>{const ce=be.has(se.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${ce?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(se.id)}" data-ts-point="${o(se.id)}" ${ce?"checked":""} />
                                            ${jl(se.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(se.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(se.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Pe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Pe)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Ce("clock",12)} 排程(S) ｜ ${Ce("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${Le}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ne==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ne==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ne==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${U==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${U==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Sp(at,U,Le)}
              </div>
            </div>`:P?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(P)}</div>
              </div>`:z?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${z.kpis.map(g=>{const V=hp(g.value,g.unit);return`
                      <div class="pacom-kpi-cell" title="${o(V.title)}">
                        <span class="pacom-kpi-label">${o(g.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(V.value)}</span>
                          ${V.unit?`<span class="pacom-kpi-unit">${o(V.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o(g.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o($?.label??"趋势")}趋势（${o(z.unit)}）</h2>
                    ${f?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(X)} ｜ 更新于 ${o(z.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${f?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ee}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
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
                      ${de.length>0?`关注：${de.map(g=>o(g.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:f||!Fe?"":`${o($?.desc??"空间运行洞察")} ｜ ${o(Fe.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${T==="chart"?z.series.length?yp(z,ee&&!f):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${o(z.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${z.series.map(g=>{const V=typeof g.baseline=="number"&&g.value>g.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o(g.label)}</strong></td>
                                    <td>${g.value.toLocaleString("en-US")}</td>
                                    <td>${g.baseline!==void 0?g.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${g.baseline===void 0?"pacom-badge--neutral":V?"pacom-badge--warning":"pacom-badge--online"}">${g.baseline===void 0?"无基线":V?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${z.zoneBreakdown.length} 个功能区</span>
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
                          ${z.zoneBreakdown.map(g=>{const V=Math.max(0,Math.round(g.value/tt*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o(g.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${V}%; height:100%; border-radius:999px; background:${g.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${g.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${o(g.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${g.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${g.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${te?`${o(R?.name??"当前范围")} 空间对照预览`:f||!Fe?"报表范围":De==="energy"&&fe==="load"?"峰谷负荷分布（Load Profile）":o(Fe.title)}</h2>
                    ${!f&&!te&&De==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${fe==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${fe==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${te?"与首页状态独立":f?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${te?R?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(R.plan.imageUrl)}" alt="${o(R.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':f||!Fe?`<strong>${o(X)}</strong><span class="pacom-row-sub">已返回 ${z.series.length} 个统计时段、${z.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${De==="environment"?`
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
                        ${(De==="energy"&&fe==="load"&&Fe.peakLoad?Fe.peakLoad:Fe.items).map(g=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${g.name}</span>
                                <span class="pacom-row-sub">${g.detail} ｜ <strong style="color:var(--pacom-text-primary);">${g.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,g.pct)}%; height:100%; border-radius:999px; background:${g.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${o(X)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),_.bind(e,{onToggle:()=>{B=!B,Re(),B&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{B=!1},onPick:g=>{const V=L(g);h=V.scope,Z=V.scopeId,X=V.scopeLabel,H=V.floorIds,ge=null,W(!1),oe()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{W(!1)}),e.querySelectorAll("[data-cat]").forEach(g=>{g.addEventListener("click",()=>{u=g.dataset.cat??"energy",Pe="",u==="timeseries"?Re():oe()})}),e.querySelector("[data-range-select]")?.addEventListener("change",g=>{r=g.currentTarget.value??"7d",oe()}),e.querySelector("[data-custom-start]")?.addEventListener("change",g=>{m=g.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",g=>{v=g.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(g=>{g.addEventListener("click",()=>{T=g.dataset.chartMode??"chart",Re()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ee=!ee,Re()}),e.querySelectorAll("[data-energy-right]").forEach(g=>{g.addEventListener("click",()=>{fe=g.dataset.energyRight??"breakdown",Re()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{le?pt&&kp(at):Oe&&z&&xp(z)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{te=!te,Re()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(g=>{g.addEventListener("click",()=>{const V=g.dataset.tsExpand;V&&(ve.has(V)?ve.delete(V):ve.add(V),Re())})}),e.querySelectorAll("[data-ts-point]").forEach(g=>{g.addEventListener("change",()=>{const V=g.dataset.tsPoint;V&&(g.checked?be.add(V):be.delete(V),Pe="",Re())})}),e.querySelectorAll("[data-ts-mode]").forEach(g=>{g.addEventListener("click",()=>{U=g.dataset.tsMode??"grouped",Re()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",g=>{ne=g.currentTarget.value??"1h",Re()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{Le=!Le,Re()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const V=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(be).join(","))}&mode=${U}&interval=${ne}`,k=`${window.location.origin}${window.location.pathname}${V}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(k).catch(()=>{}),window.history.replaceState(null,"",V),Pe=`已复制分享链接（含 ${be.size} 个测点、${U==="grouped"?"按单位分组":"单图叠合"}、${ne} 粒度）。`,Re()}),e.querySelectorAll("[data-load-fav]").forEach(g=>{g.addEventListener("click",()=>{const V=Ge.find(k=>k.id===g.dataset.loadFav);V&&(be.clear(),V.pointIds.forEach(k=>{be.add(k);const G=k.split(":")[0];G&&ve.add(G)}),U=V.mode,ne=V.interval,Pe=`已加载收藏视图「${V.name}」。`,Re())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(be.size===0)return;const g=`自定义对比 #${Ge.length+1}（${be.size} 测点）`;Ge.push({id:`fav-${Date.now()}`,name:g,pointIds:Array.from(be),mode:U,interval:ne}),Pe=`已保存当前时序配置为「${g}」。`,Re()})}await oe()}function El(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Ls(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Ln(e)?" needs-review":""}" points="${El(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const c=a.selectedId===i.id,d=jn(i,e),w=a.action==="filter-zone"&&c?"all":i.id,u=a.action?` data-${a.action}="${o(w)}"`:"",r=a.detail?.(i),m=o(i.name+(d?" · 待复核":"")+(r?` · ${r}`:""));if(s.push(`<polygon class="plan-zone-shape${c?" is-selected":""}${d?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${El(i.outline.vertices)}"${u}><title>${m}</title></polygon>`),a.labels===!1)continue;const v=Fd(i.outline.vertices);if(!v)continue;const j=`left:${v.x*100}%;top:${v.y*100}%`;l.push(u?`<button type="button" class="plan-zone-label" style="${j}"${u} aria-pressed="${c}">${m}</button>`:`<span class="plan-zone-label" style="${j}">${m}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Ya(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Ip(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ka(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|412|413|422|429|500|501|502|503)\s+[A-Z_]+:\s*/i,"").trim()}const Ao={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},di={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},$s={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Ep={outdoor:"室外场地","shared-underground":"地下空间"},To={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Ll=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Ac=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Cl=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Lp=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function Un(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Lp.has(e.hardwareBinding.protocol))}function Mc(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function ti(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const Lr={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},ql={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Cp=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function qp(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function Mo(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const w=/^\d+$/.test(l[1])?Number(l[1]):Lr[l[1]];if(w)return`B${w}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const c=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(c)return`${Number(c[1])}F`;const d=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(d){const w=/^\d+$/.test(d[1])?Number(d[1]):Lr[d[1]];if(w)return`${w}F`}return null}function js(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function pi(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await js(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const c=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),d=Math.max(1,Math.round(i.naturalWidth*c)),w=Math.max(1,Math.round(i.naturalHeight*c)),u=document.createElement("canvas");u.width=d,u.height=w;const r=u.getContext("2d");if(!r){s(n);return}r.drawImage(i,0,0,d,w);const m=u.toDataURL("image/webp",a);s(m.length>0&&m.length<n.length?m:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function Cr(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Fc(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!_d(t.devices,e.deviceCount,a)}function Ap(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function Nl(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!Fc(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function Rn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Ap(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&Fc(t,n,e.isDemoMode?"demo":"live"),c=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),d=Nl(e,t.floorId),w=d?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:d?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:w};if(t.status==="draft")return{actionLabel:c?"已退回整改":"阶段留档",badgeLabel:c?"已退回":"阶段留档",badgeCls:c?"pacom-badge--critical":"pacom-badge--warning",validityLabel:c?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:c,canSignOff:!1,latestEffectiveVersion:w};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:w};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:w};const u=e.tree.floors.find(x=>x.id===t.floorId),r=e.tree.buildings.find(x=>x.id===u?.buildingId),m=e.session.scope,v=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),j=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:v?j?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:v?j?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(v&&!j&&m.canReceiveDelivery&&!_t(m,t.floorId)&&r?.projectId===t.projectId&&m.allowedProjectIds.includes(t.projectId)&&m.allowedBuildingIds.includes(r.id)&&m.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:w}}function _c(e,t,a){const n=a??Wo(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:Nl(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",c=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:c,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function Wo(e,t){const a=e.tree.floors.find(h=>h.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],c=e.deferredFloorIds.has(t),d=!!a?.plan,w=i.filter(h=>!!h.planPoint).length,u=i.filter(h=>h.physicalInstalled&&!!h.hardwareBinding).length,r=i.filter(h=>h.connectivity==="online").length,m=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),v=!m||m.dirty||!m.lastSyncedAt,j=e.planChangeAlerts[t]??null,x=Ln(a),C=e.floorFttRecords[t],f=C?.edgeSyncVersion!=null?C.edgeSyncVersion===m?.version:!!(C?.configSignature&&C.configSignature===e.floorCurrentSignatures?.[t]),L=!v&&!j&&!x&&f&&C?.floorId===t&&C.deviceCount===i.length&&Number.isFinite(Date.parse(C.passedAt))?C:null,E=[];return e.floorCurrentSignatures?.[t]||E.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&E.push(e.floorGateReadErrors[t]),_t(e.session.scope,t)&&E.push("全层验收需要完整楼层权限"),c||(s==="forbidden"?E.push(l||"无权查看本层设备（403）"):s==="error"?E.push(l||"设备列表加载失败"):(d||E.push("待上传平面底图"),i.length===0&&E.push("本层尚无登记设备"),i.length>0&&w<i.length&&E.push(`未标记 ${i.length-w} 台`),i.length>0&&u<i.length&&E.push(`待绑定或复核 ${i.length-u} 台`),i.length>0&&r<i.length&&E.push(`待入网或离线 ${i.length-r} 台`),v&&E.push("待同步边缘配置"),j&&E.push("换图后待核对点位"),x&&E.push("局部部署边界待复核"),a&&e.tree.zones.some(h=>h.floorId===t&&jn(h,a))&&E.push("功能区轮廓待复核"),i.length>0&&!L&&E.push("尚未通过全层自检（FTT）"))),{hasPlan:d,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:w,boundVerifiedCount:u,onlineCount:r,syncDirty:v,planAlert:j,fttRecord:L,deferred:c,blockers:E,readyForFormalFreeze:!c&&s==="loaded"&&i.length>0&&E.length===0}}function Mp(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function Pc(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function ha(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${Ce("info",14)}</button>`}function Ul(e){const t={left:0,top:0,right:1,bottom:1};if(!e.naturalWidth||!e.naturalHeight)return t;const a=e.naturalWidth,n=e.naturalHeight,s=Math.min(1,512/Math.max(a,n)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(a*s)),l.height=Math.max(1,Math.round(n*s));const i=l.getContext("2d",{willReadFrequently:!0});if(!i)return t;let c;try{i.drawImage(e,0,0,l.width,l.height),c=i.getImageData(0,0,l.width,l.height).data}catch{return t}let d=l.width,w=l.height,u=0,r=0;for(let v=0;v<l.height;v++)for(let j=0;j<l.width;j++)c[(v*l.width+j)*4+3]<8||(d=Math.min(d,j),u=Math.max(u,j+1),w=Math.min(w,v),r=Math.max(r,v+1));if(d>=u||w>=r)return t;const m=2;return d=Math.max(0,d-m),u=Math.min(l.width,u+m),w=Math.max(0,w-m),r=Math.min(l.height,r+m),{left:d/l.width,top:w/l.height,right:u/l.width,bottom:r/l.height}}const Dc={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function an(e){return!!e&&Object.hasOwn(Dc,e)}function Go(e){return an(e)?Dc[e]:e?"待核对":"未记录"}function ln(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Hl(e){return ln(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Cs(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function us(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Al(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!an(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Cs(a,t),valid:ln(a),point:a}}function qi(e,t,a,n){const s=(c,d)=>`<button type="button" data-rail-scroll="${c}" aria-label="${d}">${Ce("chevron-down",12)}</button>`,l=(c,d="")=>`<button type="button" data-${a}="${o(c.id)}" data-rail-pick${d} aria-label="${o(c.name)}" aria-pressed="${c.id===t}" tabindex="${c.id===t?0:-1}">${o(c.name.replace(/^(\d+)F$/i,"$1"))}</button>`,i=n?.length?`${e.length?'<i class="dep-rail-divider" aria-hidden="true"></i>':""}${n.map(({floor:c,spaceId:d})=>l(c,` data-shared-space="${o(d)}"`)).join("")}`:"";return`<nav class="dep-floor-rail" aria-label="楼层选择器">${s("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(c=>l(c)).join("")}${i}</div></div>${s("down","向下滚动楼层")}</nav>`}function Fp(e,t){const a=e.location;if(!a?.confirmed||!ln(a)||!an(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function qr(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function _p(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),c=i.find(h=>h.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};const d=e.querySelector(".bfp-scroll"),w=d?.querySelector(".bfp-sheet"),u=w?.querySelector("img"),r=w?.parentElement;let m;const v=()=>!!s&&getComputedStyle(s).flexDirection==="row";function j(){if(r&&w&&u?.naturalWidth&&d?.clientWidth&&d.clientHeight){m??=Ul(u);for(const X of w.querySelectorAll("polygon"))for(const H of Array.from(X.points))m.left=Math.min(m.left,H.x/1e3),m.right=Math.max(m.right,H.x/1e3),m.top=Math.min(m.top,H.y/1e3),m.bottom=Math.max(m.bottom,H.y/1e3);const _=u.naturalWidth*(m.right-m.left),B=u.naturalHeight*(m.bottom-m.top),Z=.94*t.floorZoom*Math.min(d.clientWidth/_,d.clientHeight/B);r.style.width=_*Z+"px",r.style.height=B*Z+"px",w.style.left=-m.left*u.naturalWidth*Z+"px",w.style.top=-m.top*u.naturalHeight*Z+"px",w.style.width=u.naturalWidth*Z+"px",w.style.height=u.naturalHeight*Z+"px",w.dataset.fit="true"}if(a){a.classList.toggle("is-detail-closed",!t.detail);const _=a.querySelector(".dep-fit-area");_&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(B=>qr(B,_,t.floorZoom))}const h=n?.querySelector(".pacom-plan-img");h&&n&&qr(h,n)}function x(h){if(!l)return;const _=l.getBoundingClientRect(),B=h.getBoundingClientRect();if(v()){B.left<_.left?l.scrollLeft+=B.left-_.left:B.right>_.right&&(l.scrollLeft+=B.right-_.right);return}B.top<_.top?l.scrollTop+=B.top-_.top:B.bottom>_.bottom&&(l.scrollTop+=B.bottom-_.bottom)}s?.addEventListener("keydown",h=>{if(!(h.target instanceof HTMLButtonElement))return;const _=i.indexOf(h.target);if(_<0)return;const B=v()?{ArrowLeft:_-1,ArrowRight:_+1}:{ArrowUp:_-1,ArrowDown:_+1},Z=h.key==="Home"?0:h.key==="End"?i.length-1:B[h.key];if(Z===void 0)return;h.preventDefault();const X=i[Math.max(0,Math.min(Z,i.length-1))];i.forEach(H=>{H.tabIndex=H===X?0:-1}),X.focus({preventScroll:!0}),x(X)}),s?.querySelectorAll("[data-rail-scroll]").forEach(h=>h.onclick=()=>{if(!l)return;const _=h.dataset.railScroll==="up"?-1:1;l.scrollBy({[v()?"left":"top"]:_*Math.max(44,(v()?l.clientWidth:l.clientHeight)-44),behavior:"smooth"})}),e.querySelectorAll("[data-spatial-zoom]").forEach(h=>h.onclick=()=>{t.floorZoom=h.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(h.dataset.spatialZoom))*10)/10)),j()});const C=a?.querySelector("[data-floor-inspector]"),f=()=>{C&&(C.textContent=t.detail?"收起详情":"展开详情",C.setAttribute("aria-expanded",String(t.detail)))};if(C&&(C.onclick=()=>{t.detail=!t.detail,f(),j()},f()),u&&d){const h=()=>{d.textContent="图纸加载失败，请重新打开楼层图。",d.setAttribute("role","status")};u.addEventListener("error",h,{once:!0}),u.complete&&!u.naturalWidth&&h()}const L=new ResizeObserver(()=>{j(),c&&x(c);for(const h of s?.querySelectorAll("[data-rail-scroll]")??[]){const _=h.dataset.railScroll==="up";h.setAttribute("aria-label",v()?_?"向左滚动楼层":"向右滚动楼层":_?"向上滚动楼层":"向下滚动楼层")}});[a,a?.querySelector(".dep-fit-area"),n,l,d].forEach(h=>{h&&L.observe(h)});const E=new MutationObserver(()=>j());return a&&E.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",j,!0),j(),c&&x(c),()=>{L.disconnect(),E.disconnect(),e.removeEventListener("load",j,!0)}}function Wl(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Ce("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Ce("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Ce("minus",16)}</button></div>`}function Ro(e,t){return e.plan?.imageUrl?"available":t&&e.plan!==null?"unreported":"missing"}function Zo(e,t){return{...t,buildingId:e.id,plan:Ei(t)}}function wi(e,t){return(e.tree.projectSpaces??[]).filter(a=>a.kind==="shared-underground"&&a.projectId===t.projectId&&a.relatedBuildingIds.includes(t.id)).flatMap(a=>[...a.floors].sort((n,s)=>s.level-n.level).map(n=>({floor:Zo(a,n),spaceId:a.id,spaceName:a.name})))}function Ar(e,t,a,n=[]){const s=[...e,...n.map(r=>r.floor)],l=e.filter(r=>r.plan?.imageUrl),i=r=>r.kind==="above"?0:r.kind==="below"?1:2,c=[...l.length?l:e].sort((r,m)=>i(r)-i(m)||Math.abs(r.level)-Math.abs(m.level)||r.id.localeCompare(m.id))[0]??n[0]?.floor,d=s.find(r=>r.id===t)??c,w=d?n.find(r=>r.floor.id===d.id):void 0,u=s.some(r=>r.plan?.imageUrl);return{floor:d,shared:w,mode:a??(u?"plan":"list")}}function Ml(e,t,a){const n=[...e.floors].sort((i,c)=>c.level-i.level).map(i=>Zo(e,i)),s=n.filter(i=>i.plan?.imageUrl),l=s[0]??n[0];return{floors:n,floor:n.find(i=>i.id===t)??l,mode:a??(s.length?"plan":"list")}}function dl(e,t="楼宇视图"){return'<div class="pacom-tabs building-view-switch" role="group" aria-label="'+o(t)+'">'+["plan","list"].map(a=>'<button type="button" class="pacom-tab" data-building-view="'+a+'" aria-pressed="'+(a===e)+'">'+(a==="plan"?"楼层图":"楼层清单")+"</button>").join("")+"</div>"}function Vl(e,t){const a=t.relatedBuildingIds.map(n=>e.tree.buildings.find(s=>s.id===n)?.name).filter(n=>!!n);if(a.length>=2){const n=a.join("、"),s=`跨栋共用地下层：由 ${n} 共用，归属「${t.name}」。底图、功能区与设备全站共享一份数据，独立核算，不计入各楼宇层数与能耗。`;return`<span class="pacom-badge pacom-badge--neutral">${o(n)}共用</span>`+ha("跨栋共用地下层说明",s)}return a.length===0?'<span class="pacom-badge pacom-badge--neutral">独立地下层</span>':""}function Pp(e,t,a,n,s=[]){const l=o(a.name),i=o(a.id),c=n?e.tree.projectSpaces?.find(C=>C.id===n.spaceId):void 0,d=c?e.canEditSpace(c.id,a.id):e.canEdit&&e.caps.spatial&&ga(e.tree,e.session.scope,a.id),w=!c&&d,u=a.plan,r=u?.imageUrl?'<div class="bfp-scroll" role="region" aria-label="楼层图纸浏览区" tabindex="0"><div class="bfp-frame"><div class="bfp-sheet"><img src="'+o(u.imageUrl)+'" alt="'+o(c?c.name:t.name)+" "+l+' 平面图">'+Ls(a,e.tree.zones)+"</div></div></div>":"",v=Ro(a,e.session.scope.deploymentAccess==="project-directory")==="unreported"?'<div class="bfp-empty"><strong>空间目录尚未提供 '+l+" 的图纸信息</strong></div>":'<div class="bfp-empty"><strong>'+l+" 尚未上传楼层图</strong>"+(w?'<label class="pacom-btn dep-project-upload">上传图纸<input type="file" class="dep-project-file-input" aria-label="上传 '+l+' 图纸" accept="image/*" data-upload-floor="'+i+'"></label>':c&&d?"<span>可点击右上角「配置本层」上传共用楼层底图。</span>":"<span>可由具有编辑权限的成员上传图纸。</span>")+"</div>",j=d?"配置本层":"查看本层",x=c?`<button type="button" class="pacom-btn pacom-btn--sm" data-drill-space="${o(c.id)}" data-drill-space-floor="${i}" data-origin-building="${o(t.id)}">${j}</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${i}">${j}</button>`;return'<section class="bfp" data-building-plan="'+i+'" aria-label="'+l+' 楼层图"><div class="bfp-header"><h3>'+l+"</h3>"+(c?Vl(e,c):"")+(e.planChangeAlerts[a.id]?'<span class="pacom-badge pacom-badge--warning">待复核</span>':"")+x+'</div><div class="bfp-workbench"><div class="bfp-canvas">'+(r||v)+(r?Wl():"")+"</div>"+qi(e.sortedBuildingFloors(t.id),a.id,"preview-floor",s)+"</div></section>"}function Dp(e,t,a,n){const s=o(n.name),l=o(n.id),i=n.plan,c=i?.imageUrl?'<div class="bfp-scroll" role="region" aria-label="楼层图纸浏览区" tabindex="0"><div class="bfp-frame"><div class="bfp-sheet"><img src="'+o(i.imageUrl)+'" alt="'+o(t.name)+" "+s+' 平面图">'+Ls(n,e.tree.zones)+"</div></div></div>":"",d=e.canEditSpace(t.id,n.id),w='<div class="bfp-empty"><strong>'+s+" 尚未上传楼层图</strong><span>"+(d?"可点击右上角「配置本层」上传图纸并划定功能区。":"可由具有编辑权限的成员上传图纸。")+"</span></div>";return'<section class="bfp" data-building-plan="'+l+'" aria-label="'+s+' 楼层图"><div class="bfp-header"><h3>'+s+"</h3>"+Vl(e,t)+(e.planChangeAlerts[n.id]?'<span class="pacom-badge pacom-badge--warning">待复核</span>':"")+`<button type="button" class="pacom-btn pacom-btn--sm" data-drill-space="${o(t.id)}" data-drill-space-floor="${l}">${d?"配置本层":"查看本层"}</button></div><div class="bfp-workbench"><div class="bfp-canvas">`+(c||w)+(c?Wl():"")+"</div>"+qi([...a],n.id,"preview-floor")+"</div></section>"}function Si(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function pl(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const ca=e=>"building"in e?e.building:e.project,qs=e=>"building"in e?"楼宇":"项目";function Mr(e,t){const a=e.session.scope.deploymentAccess==="project-directory";return e.tree.buildings.filter(n=>n.projectId===t.id).map(n=>{const s=e.tree.floors.filter(r=>r.buildingId===n.id),l=!e.hasFullSpatialInventory,i=s.filter(r=>r.kind==="above").length,c=s.filter(r=>r.kind==="below").length,d=a?s.filter(r=>r.plan===null).length:s.filter(r=>!r.plan?.imageUrl).length,w=s.filter(r=>!!e.planChangeAlerts[r.id]||Ln(r)||e.tree.zones.some(m=>m.floorId===r.id&&jn(m,r))).length,u=!n.location?.confirmed;return{building:n,project:t,buildingIds:[n.id],partial:l,floorCount:i+c,missingPlanCount:d,pendingReviewCount:w,unlocated:u,floors:!s.length&&n.managedFloorMode==="deferred"?l?"暂无可见楼层":"尚未建档":c?`${i}，地下 ${c}`:String(i),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(n.id)}}).sort((n,s)=>n.building.name.localeCompare(s.building.name,"zh-CN",{numeric:!0}))}const Bp=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function Tp(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+Bp.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${Ce(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function Rp(e,t=!1){const a=ca(e),n=qs(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${Ce("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,c=a.imageUrl?.trim();return`<span class="${s}${c?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${c?"封面":l}">
    ${c?`<img alt="" src="${o(c)}"><template>${i}</template>`:i}</span>`}function Gl(e,t){const a=ca(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function xi(e,t){const a=ca(e),n=qs(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=c=>`<button type="button" role="menuitem" tabindex="-1" ${c?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-view-catalog-project"}="${o(a.id)}">${Ce(c?"pencil-line":"eye")}<span>${c?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${Ce("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function Fo(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Is(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function Bc(e){const t=[];return e.pendingReviewCount>0&&t.push(`${e.pendingReviewCount} 层待复核`),!e.partial&&e.missingPlanCount>0&&t.push(`缺 ${e.missingPlanCount} 层底图`),e.unlocated&&t.push("未定位"),t}function Zl(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?Fo(e.partial?"可见楼层":"楼层",e.floors)+Fo("建筑面积",Is(e.building)):Fo("项目类型",n.projectType)+Fo(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+Fo("项目地址",Si(n))+Fo("项目说明",n.description,"is-description"),l=t==="card"&&"building"in e?Bc(e):[],i=l.length&&"building"in e?`<p class="pd-card-hints"><span class="pacom-dot ${e.pendingReviewCount>0?"pacom-dot--warning":"pacom-dot--offline"}" aria-hidden="true"></span><span>${o(l.join(" · "))}</span></p>`:"";return ki(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${Gl(e,"pd-title-link")}</${a}>${xi(e,t)}</header>${"building"in e?'<p class="space-kind-caption">'+o(e.building.usage?"楼宇 · "+e.building.usage:"楼宇")+"</p>":""}<dl class="pd-project-facts">${s}</dl>${i}</div>`}function ki(e,t=!1){const a=ca(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${Rp(e,t)}</button>`}function Tc(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function zp(e,t,a){const n=e[0]?qs(e[0]):"项目",s=n==="楼宇",l=u=>"building"in u?u.floorCount:u.buildingIds.length,i=[...e].sort((u,r)=>{const m=ca(u).name.localeCompare(ca(r).name,"zh-CN",{numeric:!0});return t==="name"?m*(a?1:-1):(l(u)-l(r))*(a?1:-1)||m}),c=(u,r)=>`<th scope="col"${u===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${u}" aria-label="按${r}${u===t&&a?"降序":"升序"}排列">${r}${Ce(u===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,d=(e.some(u=>u.partial)?"可见":"")+(s?"楼层":"楼宇数量");function w(u){return"building"in u?[u.floors,Is(u.building)]:[u.project.projectType||"未填写",String(u.buildingIds.length),Si(u.project)||"未填写"]}return Tc(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${c("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${c("count",d)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(u=>`<tr><td>${ki(u,!0)}</td><td>${Gl(u,"pd-row-name")}</td>${w(u).map(r=>"<td>"+o(r)+"</td>").join("")}<td>${xi(u,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(u=>`<li>${ki(u,!0)}<button type="button" class="pd-compact-open" ${"building"in u?"data-drill-building":"data-open-project"}="${o(ca(u).id)}" aria-label="打开${o(ca(u).name)}"><span class="pd-compact-name">${o(ca(u).name)}</span><span>${"building"in u?d+" "+o(u.floors)+"　"+Is(u.building):o(u.project.projectType||"类型未填写")+"　"+d+" "+u.buildingIds.length}</span>${"building"in u?"":"<span>"+o(Si(u.project)||"地址未填写")+"</span>"}</button>${xi(u,"compact")}</li>`).join("")}</ul></div>`}function Op(e){return Tc(e.length,e[0]?qs(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(ca(t).name)}">${Zl(t,"card")}</article>`).join("")+"</div>"}function ai(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const ji={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Rc=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],zc={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},Np=[...new Set([...Object.keys(zc),...Intl.supportedValuesOf?.("timeZone")??[]])],Oc=e=>zc[e]??e;function Up(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function La(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function Fr(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"暂无历史记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function Nc(e,t,a){const n=e.location,s=Hl(n);return'<details class="pd-section" data-system-info><summary>系统信息'+Ce("chevron-down",14)+"</summary><dl><dt>"+t+' ID</dt><dd class="pd-id"><code title="'+o(e.id)+'">'+o(e.id)+'</code><button type="button" data-copy-id aria-label="复制完整'+t+' ID">复制</button></dd>'+La("创建时间",Fr(e.createdAt,a))+La("最近修改",Fr(e.updatedAt,a))+(s&&an(n?.crs)?La(t+"位置",s+"（"+Go(n?.crs)+"）"):"")+'</dl><span role="status" class="pd-copy-status"></span></details>'}function Uc(e,t,a){const n=t==="项目"?"data-open-edit-proj":"data-profile-edit-building";return'<header class="pd-profile-header"><h2>'+o(e)+"</h2>"+(a?'<button type="button" class="pacom-btn pd-edit" '+n+' aria-label="编辑'+t+'">'+Ce("pencil-line",16)+"编辑</button>":"")+'<button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+Ce("x",16)+"</button></header>"}function Hc(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+Ce("image",20)+"<span>暂无图片</span></div>"}function Hp(e,t,a,n,s){const l=e.location,i=Fp(e),c=i?'<a href="'+o(i)+'" target="_blank" rel="noopener noreferrer">在地图中查看</a>':"",d=l?.confirmed&&ln(l)&&an(l.crs)&&t?'<details class="pd-section" data-recorded-map><summary><span>'+Ce("map-pin",16)+"项目位置</span>"+Ce("chevron-down",14)+'</summary><div class="pd-map-slot"><figure hidden><div class="pd-map-plane"><img alt="项目位置" draggable="false"><span aria-hidden="true" class="pd-position-pin">'+Ce("map-pin",20)+'</span></div><figcaption class="reg-map-attribution"></figcaption></figure><span role="status"></span></div>'+(c||'<button type="button" class="pd-map-link" data-expand-recorded-map disabled>在地图中查看</button>')+"</details>":c?'<div class="pd-section pd-location-external">'+Ce("map-pin",16)+"项目位置 "+c+"</div>":"",w=s?.space?.sheets,u=w?.current??w?.draft,r=w?.current?.calibration?`已叠入地图 · v${w.current.planVersion}`:u?"已上传 2D 底图（未叠入地图）":"未配置（选配）",m=s&&(s.writable||u)?`<div class="pd-section pd-siteplan-row"><div><strong>项目总平面图</strong><span class="pacom-row-sub">${o(r)}</span></div>`+(s.writable?'<button type="button" class="pacom-btn pacom-btn--sm" data-open-site-plan="1">配置总平面图</button>':u?'<button type="button" class="pacom-btn pacom-btn--sm" data-open-site-plan="1">查看总平面图</button>':"")+"</div>":"";return Uc(e.name,"项目",a)+(n?'<p class="pacom-row-sub pd-owner">'+o(n)+"</p>":"")+Hc(e.imageUrl,e.name+"项目封面")+"<dl>"+La("项目类型",e.projectType)+La("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+La("详细地址",e.address)+La("时区",e.timezone?Oc(e.timezone):void 0)+La("项目说明",e.description)+"</dl>"+m+d+Nc(e,"项目",e.timezone)}function Wp(e,t,a,n,s){return Uc(e.name,"楼宇",s)+'<p class="pacom-row-sub pd-owner">'+o(t.name)+"</p>"+Hc(e.imageUrl,e.name+"楼宇图片")+"<dl>"+La("楼宇类型",e.usage)+La(n?"可见楼层":"楼层",a)+La("建筑面积",Is(e))+La("楼宇地址",e.address)+La("楼宇说明",e.description)+"</dl>"+Nc(e,"楼宇",t.timezone)}function Vp(e){const t=[...e.querySelectorAll("details.pd-section")],a=new Set;for(const i of t)i.onclick=c=>{c.target.closest("summary,[data-expand-recorded-map]")&&a.add(i)};function n(){if(!(!e.open||!e.isConnected)){for(const i of t)a.has(i)||(i.open=!0);for(const i of t){if(e.scrollHeight<=e.clientHeight+1)break;a.has(i)||(i.open=!1)}}}n();const s=new ResizeObserver(n);s.observe(e),document.fonts?.ready.then(n);const l=e.querySelector("[data-copy-id]");return l&&(l.onclick=async()=>{const i=e.querySelector(".pd-id code"),c=e.querySelector(".pd-copy-status");try{await navigator.clipboard.writeText(i.textContent??""),c.textContent="已复制完整 ID。"}catch{const d=window.getSelection(),w=document.createRange();w.selectNodeContents(i),d?.removeAllRanges(),d?.addRange(w),c.textContent="请复制选中的完整 ID。"}}),()=>s.disconnect()}function Gp(e,t,a,n,s=!1,l=!1){const i=e.floors.find(v=>v.id===a),c=n.filter(v=>e.relatedBuildingIds.includes(v.id)).map(v=>v.name).join("、"),d=i?.name??e.name,w=i?t.name+" / "+e.name:t.name,u='<header class="pd-profile-header"><h2>'+o(d)+'</h2><button type="button" class="pd-icon-button pd-close" aria-label="关闭资料">'+Ce("x",16)+'</button></header><p class="space-parent">'+o(w)+"</p>",r=Ep[e.kind],m="<dl>"+(!i&&e.name!==r?La("空间类型",r):"")+La("用途",e.usage)+'<dt>连通楼宇</dt><dd class="space-related-value"><span>'+o(c||(l?"暂无可见楼宇":"独立地下空间（不关联楼宇）"))+"</span>"+(!i&&s&&n.length?'<button type="button" class="space-section-action" data-sp="relations">管理连通楼宇</button>':"")+"</dd></dl>";return i?u+m:e.kind==="outdoor"?u+m+'<section class="space-profile-section"><header class="space-section-head" data-space-boundary><h3>园区边界</h3>'+(s?'<button type="button" class="space-section-action" data-sp="boundary">'+(e.boundary?.length?"编辑边界":"绘制边界")+"</button>":"")+"</header><p>"+(e.boundary?.length?"已登记园区边界":"尚未登记园区边界")+"</p></section>":u+m+'<section class="space-profile-section"><header class="space-section-head" data-space-levels><h3>地下楼层</h3>'+(s?'<button type="button" class="space-section-action" data-sp="levels">'+Ce("plus",16)+" 添加地下楼层</button>":"")+"</header>"+e.floors.map(v=>'<button class="space-floor-row" type="button" data-show-space="'+o(e.id)+'" data-space-floor="'+o(v.id)+'" aria-label="'+o(v.name)+'">'+o(v.name)+"<small>"+(v.sheets?.draft||v.sheets?.current||v.plan?"查看图纸":"暂无图纸")+"</small>"+Ce("chevron-right",16)+"</button>").join("")+(e.floors.length?"":"<p>暂无可访问的地下楼层。</p>")+"</section>"}function Zp(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${Ce("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${Ce("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${Ce("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${Ce("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        ${e?'<button type="button" data-map-keep-address hidden>仅保留地址</button>':""}
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const vo=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),Kp=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Bn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):Kp(vo(a.north)+t.y*(vo(a.south)-vo(a.north))),crs:e.crs}}function tn(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(vo(t.lat)-vo(a.north))/(vo(a.south)-vo(a.north))}}function kn(e,t){if(!ho(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Cs(n.source,t))?.display;return ho(a)&&a.crs===e.crs?a:void 0}function Ta(e,t){if(!e||!ho(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function ho(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&an(e.crs)}function Ai(e){const t=e.bounds;if(!ho({lng:t.west,lat:t.north,crs:e.crs})||!ho({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Mi(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function Yp(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=s.parentElement,c=e.querySelector("[role=status]"),d=l.querySelector(".pd-position-pin"),w=e.querySelector("[data-expand-recorded-map]"),u=l.parentElement;let r,m,v;function j(){if(!m||!s.naturalWidth||!l.clientWidth||!l.clientHeight)return;const L=l.clientWidth,E=l.clientHeight,h=Math.max(L/s.naturalWidth,E/s.naturalHeight),_=r?Math.min((L-28)/s.naturalWidth,(E-48)/s.naturalHeight):Math.max(h,Math.min(1,2*h)),B=s.naturalWidth*_,Z=s.naturalHeight*_,X=(H,T,ee,fe,te)=>{const ie=ee*T,re=T<=H?(H-T)/2:Math.max(H-T,Math.min(0,H/2-ie));return Math.max(fe-ie,Math.min(H-te-ie,re))};i.style.width=B+"px",i.style.height=Z+"px",i.style.left=X(L,B,m.x,14,14)+"px",i.style.top=X(E,Z,m.y,24,4)+"px"}const x=new ResizeObserver(j);x.observe(l);function C(){r&&(u.prepend(l),r.close(),r.remove(),r=void 0,j(),w?.focus({preventScroll:!0}))}w&&(w.onclick=()=>{if(!m||r)return;r=document.createElement("dialog"),r.className="pd-map-viewer";const L=t.name+" · 项目位置";r.setAttribute("aria-label",L),r.innerHTML='<header><h2></h2><button type="button" class="pd-icon-button" aria-label="关闭地图">'+Ce("x",16)+"</button></header>",r.querySelector("h2").textContent=L,r.querySelector("button").onclick=C,r.oncancel=E=>{E.preventDefault(),C()},e.closest("dialog").append(r),r.append(l),r.showModal(),j()});const f=async()=>{if(!e.open){v?.abort(),v=void 0;return}if(m||v||!n?.confirmed)return;const L=v=new AbortController;c.textContent="正在读取地图…";try{const E=await a.frame({city:t.city,province:t.province,center:n},L.signal);if(L.signal.aborted)return;const h=Ai(E),_=kn(E,n);if(!_||!Ta(E,_)){c.textContent=n.crs!==E.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=h,await s.decode(),L.signal.aborted)return;m=tn(E,_),d.style.left=m.x*100+"%",d.style.top=m.y*100+"%",Mi(l.querySelector("figcaption"),E),l.hidden=!1,w&&(w.disabled=!1),j(),c.textContent=""}catch{L.signal.aborted||(c.textContent="地图暂时无法加载，重新展开可重试。")}finally{v===L&&(v=void 0)}};return e.addEventListener("toggle",f),e.open&&f(),()=>{v?.abort(),e.removeEventListener("toggle",f),x.disconnect(),r&&(r.close(),r.remove()),w&&(w.onclick=null)}}function Xp(e,t,a,n,s,l,i,c){const d=oe=>e.querySelector(oe),w=d("[name=pAddr]"),u=d("#reg-places"),r=d("#reg-map"),m=d("[data-map-canvas]"),v=d("[data-map-image]"),j=d(".reg-map-pin"),x=d("[data-map-attribution]"),C=d("[data-map-toggle]"),f=d("[data-map-status]"),L=d("[data-search-status]"),E=e.querySelector("[data-map-keep-address]");let h=!1;const _=()=>c?c.preview():t.location;let B,Z=!1,X=[],H=-1,T,ee,fe,te,ie={x:.5,y:.5},re=1,ge=0,$e=0,K=1,J=1;const M=(oe,Re,le)=>Math.max(Re,Math.min(le,oe)),P=oe=>{L.textContent=oe,L.hidden=!oe};function D(){clearTimeout(T),ee?.abort(),X=[],H=-1,u.hidden=!0,w.setAttribute("aria-expanded","false"),w.removeAttribute("aria-activedescendant"),P("")}function me(){if(!Z||!B||!t.open||!m.clientWidth||!v.naturalWidth)return;const oe=m.clientWidth,Re=m.clientHeight,le=Math.max(oe/v.naturalWidth,Re/v.naturalHeight)*re;K=v.naturalWidth*le,J=v.naturalHeight*le,ge=M(oe/2-ie.x*K,oe-K,0),$e=M(Re/2-ie.y*J,Re-J,0),ie={x:(oe/2-ge)/K,y:(Re/2-$e)/J},Object.assign(v.style,{width:K+"px",height:J+"px",left:ge+"px",top:$e+"px"});const De=kn(B,t.pending??_());if(j.hidden=!Ta(B,De),De&&!j.hidden){const qe=tn(B,De);j.style.left=ge+qe.x*K+"px",j.style.top=$e+qe.y*J+"px"}}function ze(){r.hidden=!t.open,C.setAttribute("aria-expanded",String(t.open)),d("[data-map-confirm]").disabled=!Z||!Ta(B,t.pending),d("[data-map-use-address]").hidden=!t.nearby||!Ta(B,t.pending),E&&(E.hidden=!t.pending&&!t.needsReview),t.open&&Z&&t.pending&&!Ta(B,t.pending)&&(f.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Ke(oe){fe?.abort(),te?.abort();const Re=fe=new AbortController;B=void 0,Z=!1,v.hidden=!0,j.hidden=!0,x.hidden=!0,f.textContent="正在读取底图…",ze();try{if(!a)throw Error();const le=await a.frame({...n(),center:oe,zoom:t.zoom},Re.signal);if(Re.signal.aborted||i.aborted)return;const De=Ai(le);B=le,re=1;const qe=kn(le,oe);if(ie=qe&&Ta(le,qe)?tn(le,qe):{x:.5,y:.5},v.src=De,await v.decode(),Re.signal.aborted||i.aborted)return;Z=!0,v.hidden=!1,Mi(x,le);const Oe=_();f.textContent=t.nearby||(t.pending?"请核对落点":Oe&&Oe.crs!==le.crs&&kn(le,Oe)?"原位置已按底图配准显示，可重新选点。":Oe&&Oe.crs!==le.crs?`当前坐标为 ${Go(Oe.crs)}，此底图为 ${Go(le.crs)}。可重新选点。`:"点击地图选择位置"),me(),ze()}catch{if(Re.signal.aborted||i.aborted)return;f.textContent="此范围的底图暂不可用，可保留手填地址。",ze()}}function be(oe){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},D(),t.open=!0,ze(),Ke(oe??t.pending??_())}function ve(oe){fe?.abort(),te?.abort(),t.open=!1,oe&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,ze(),C.focus({preventScroll:!0})}async function Ge(oe,Re){t.pending=oe,t.source=Re,t.nearby=void 0,f.textContent="落点待确认",me(),ze(),te?.abort();const le=te=new AbortController;try{const De=await a?.reverse(oe,le.signal);if(le.signal.aborted||i.aborted)return;t.nearby=De?.address??De?.label,Z&&Ta(B,t.pending)&&(f.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),ze()}catch{!le.signal.aborted&&!i.aborted&&(f.textContent=Z&&Ta(B,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Te(oe){const Re=X[oe];Re&&(D(),ho(Re.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(Re),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,ho(Re.point)?(be(Re.point),Ge(Re.point,"search"),m.focus({preventScroll:!0})):(c?.invalidate(),t.open&&ve(!1),ze(),w.focus()))}function W(){t.beforeMap=void 0,c?.invalidate(),D(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,te?.abort(),t.open&&(fe?.abort(),t.open=!1),ze()}w.addEventListener("compositionstart",()=>{h=!0,D()}),w.addEventListener("compositionend",()=>{h=!1,U()}),w.addEventListener("input",U);function U(){W();const oe=w.value.trim();if(h||oe.length<2||!a)return;const Re=ee=new AbortController;T=setTimeout(async()=>{try{const le=await a.search(oe,n(),Re.signal);if(Re.signal.aborted||i.aborted)return;X=le.slice(0,8),u.replaceChildren(),H=-1,X.forEach((De,qe)=>{const Oe=document.createElement("div");Oe.id="reg-place-"+qe,Oe.dataset.place=String(qe),Oe.setAttribute("role","option"),Oe.setAttribute("aria-selected","false"),Oe.textContent=De.label,u.append(Oe)}),u.hidden=!X.length,w.setAttribute("aria-expanded",String(!!X.length)),P(X.length?"":"未找到候选，可保留手填地址。")}catch{!Re.signal.aborted&&!i.aborted&&P("地址检索暂不可用，可保留手填地址。")}},250)}u.addEventListener("pointerdown",oe=>oe.preventDefault()),u.addEventListener("click",oe=>{const Re=oe.target.closest("[data-place]");Re&&Te(Number(Re.dataset.place))}),w.addEventListener("blur",()=>D()),w.addEventListener("keydown",oe=>{if(h||oe.isComposing||oe.keyCode===229||!X.length)return;if(oe.key==="Enter"&&H>=0){oe.preventDefault(),Te(H);return}if(!["ArrowDown","ArrowUp"].includes(oe.key))return;oe.preventDefault(),H=M(H+(oe.key==="ArrowDown"?1:-1),0,X.length-1),Array.from(u.children).forEach((le,De)=>le.setAttribute("aria-selected",String(De===H)));const Re=u.children[H];w.setAttribute("aria-activedescendant",Re.id),Re.scrollIntoView({block:"nearest"})}),C.onclick=()=>{t.open?ve(!0):(be(),m.focus({preventScroll:!0}))},d("[data-map-confirm]").onclick=()=>{if(!Z||!t.pending||!Ta(B,t.pending))return;const oe=t.pending,Re=t.location;(!Re?.confirmed||!Cs(Re,oe))&&(t.location={...oe,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),c?.reset(),t.needsReview=!1,ve(!1)},d("[data-map-cancel]").onclick=()=>ve(!0);function ne(){t.location=void 0,c?.reset(),t.needsReview=!1,ve(!1),(e.querySelector("[data-manual-position] > summary")??w).focus()}d("[data-map-address-only]").onclick=ne,E&&(E.onclick=ne),d("[data-map-use-address]").onclick=()=>{t.nearby&&(w.value=t.nearby,l())};function Le(oe){!B||!Z||(B.extentLabel?(re=M(re*2**oe,1,8),me()):(t.zoom=M(t.zoom+oe,3,18),Ke(Bn(B,ie))))}e.querySelectorAll("[data-map-zoom]").forEach(oe=>oe.onclick=()=>Le(Number(oe.dataset.mapZoom)));let Pe;m.addEventListener("pointerdown",oe=>{!Z||oe.button!==0||oe.target.closest("button,a")||(m.setPointerCapture(oe.pointerId),Pe={id:oe.pointerId,x:oe.clientX,y:oe.clientY,start:{...ie},moved:!1})}),m.addEventListener("pointermove",oe=>{if(!Pe||oe.pointerId!==Pe.id)return;const Re=oe.clientX-Pe.x,le=oe.clientY-Pe.y;Math.abs(Re)+Math.abs(le)>4&&(Pe.moved=!0),Pe.moved&&(ie={x:Pe.start.x-Re/K,y:Pe.start.y-le/J},me())}),m.addEventListener("pointercancel",()=>{Pe=void 0}),m.addEventListener("pointerup",oe=>{if(!Pe||oe.pointerId!==Pe.id||!B||!Z)return;const Re=Pe;if(Pe=void 0,Re.moved){if(!B.extentLabel){const De={x:Re.start.x-(oe.clientX-Re.x)/K,y:Re.start.y-(oe.clientY-Re.y)/J};Ke(Bn(B,De))}return}const le=m.getBoundingClientRect();Ge(Bn(B,{x:M((oe.clientX-le.left-ge)/K,0,1),y:M((oe.clientY-le.top-$e)/J,0,1)}),"map")}),m.addEventListener("keydown",oe=>{if(oe.target!==m||!B||!Z)return;if(oe.key==="Enter"||oe.key===" "){oe.preventDefault(),t.pending?d("[data-map-confirm]").focus():Ge(Bn(B,ie),"map");return}const Re=+(oe.key==="ArrowRight")-+(oe.key==="ArrowLeft"),le=+(oe.key==="ArrowDown")-+(oe.key==="ArrowUp");if(Re||le){oe.preventDefault();const De=kn(B,t.pending??_()),qe=De&&Ta(B,De)?tn(B,De):ie,Oe={x:M(qe.x+Re*12/K,0,1),y:M(qe.y+le*12/J,0,1)};ie=Oe,Ge(Bn(B,Oe),"map")}else(oe.key==="+"||oe.key==="-")&&(oe.preventDefault(),Le(oe.key==="+"?1:-1))}),e.addEventListener("keydown",oe=>{h||oe.isComposing||oe.keyCode===229||oe.key!=="Escape"||u.hidden&&!t.open||(oe.preventDefault(),oe.stopPropagation(),u.hidden?ve(!0):D())});const Ye=new ResizeObserver(me);return Ye.observe(m),i.addEventListener("abort",()=>{D(),fe?.abort(),te?.abort(),Ye.disconnect()},{once:!0}),t.open?be():ze(),{regionChanged:W}}const zn=(e,t,a=!1)=>'<button type="button" class="pacom-btn'+(a?" pacom-btn--primary":"")+'" data-sp="'+e+'">'+t+"</button>",Xa=e=>e instanceof Error?e.message:"操作失败，请重试。";function Kl(e){const t=e.trim().split(/[\s,，、]+/).filter(Boolean);if(t.some(n=>!/^B([1-9]|10)$/i.test(n)))throw Error("请按 B1、B2 的格式填写楼层号。");const a=t.map(n=>-Number(n.slice(1)));if(new Set(a).size!==a.length)throw Error("地下楼层号不能重复。");return a}function Jp(e){const t=e.trim();if(!t)throw Error("请填写地下层数（1 至 10 层）。");const a=Number(t);if(!Number.isInteger(a)||a<1||a>10)throw Error("地下层数须为 1 至 10 的整数。");return Array.from({length:a},(n,s)=>-(s+1))}function Yl(e,t=[]){return'<fieldset class="spatial-form-set"><legend class="sp-legend-inline"><span>连通楼宇（可选）</span>'+ha("连通楼宇说明","不勾选即为独立地下空间；勾选后可在所选楼宇的楼层轨道中直达。")+'</legend><div class="spatial-form-options">'+e.map(a=>'<label><input type="checkbox" name="building" value="'+o(a.id)+'"'+(t.includes(a.id)?" checked":"")+">"+o(a.name)+"</label>").join("")+"</div></fieldset>"}function Qp(e,t,a,n,s,l,i){const c=document.createElement("dialog");c.className="dep-modal-scrim reg-dialog spatial-form-dialog sp-dialog",c.setAttribute("aria-label","创建地下空间"),c.innerHTML='<form class="dep-modal-card reg-form"><header class="dep-modal-head"><div><h3 class="dep-modal-title">创建地下空间</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">'+o(t.name)+'</span></p></div><button type="button" class="pacom-drawer-close" data-close-space aria-label="关闭">'+Ce("x",16)+'</button></header><div class="dep-modal-body"><div class="reg-fields"><p class="dep-modal-error" role="alert"></p><div class="spatial-form-two"><label class="spatial-form-field"><span>空间名称</span><input class="pacom-input" required maxlength="100" name="spaceName" placeholder="如：地下车库"></label><label class="spatial-form-field"><span>用途（选填）</span><input class="pacom-input" name="usage" maxlength="120" placeholder="如：停车场、设备夹层"></label></div><fieldset class="spatial-form-set"><legend>地下楼层建档</legend><div class="spatial-form-options"><label><input type="radio" name="ugLevelMode" value="continuous" checked>连续地下层</label><label><input type="radio" name="ugLevelMode" value="selected">指定层号</label><label><input type="radio" name="ugLevelMode" value="deferred">稍后添加</label></div></fieldset><div class="spatial-form-conditional" data-ug-panel="continuous"><label class="spatial-form-field"><span>地下层数</span><input class="pacom-input" name="levelCount" type="number" min="1" max="10" step="1" value="2" placeholder="1–10"></label></div><div class="spatial-form-conditional" data-ug-panel="selected" hidden><label class="spatial-form-field"><span>指定地下层号</span><input class="pacom-input" disabled name="levels" placeholder="如 B1、B2、B4"></label></div><div class="pacom-row-sub" data-ug-preview role="status" aria-live="polite">将创建 2 层：B1、B2</div>'+(a.length?Yl(a):"")+'</div></div><footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-sp="cancel">取消</button><button class="pacom-btn reg-primary" type="submit" disabled>创建地下空间</button></footer></form>',e.append(c),c.showModal();const d=c.querySelector("form"),w=d.querySelector("[name=spaceName]"),u=d.querySelector("[name=levelCount]"),r=d.querySelector("[name=levels]"),m=d.querySelector("[data-ug-preview]"),v=d.querySelector("[role=alert]"),j=d.querySelector("[type=submit]");w.focus();const x=()=>d.querySelector("[name=ugLevelMode]:checked")?.value??"continuous";function C(){const Z=x();return Z==="deferred"?[]:Z==="continuous"?Jp(u.value):Kl(r.value)}function f(){const Z=x();d.querySelector('[data-ug-panel="continuous"]').hidden=Z!=="continuous",d.querySelector('[data-ug-panel="selected"]').hidden=Z!=="selected",u.disabled=Z!=="continuous",r.disabled=Z!=="selected";let X="",H=[];try{H=C()}catch(T){X=Xa(T)}Z==="deferred"?m.hidden=!0:(m.hidden=!1,m.textContent=X?"":H.length?`将创建 ${H.length} 层：${H.map(T=>`B${-T}`).join("、")}`:"请填写需要建档的地下层。"),Z==="selected"&&!H.length&&!X&&(X="请填写至少一个地下层号，如 B1、B2。"),v.textContent=X,j.disabled=!w.value.trim()||!!X}d.addEventListener("input",f),d.addEventListener("change",f),f();let L=!1,E="",h="",_="";const B=(Z=!0)=>{c.open&&c.close(),c.remove(),Z&&l.isConnected&&l.focus({preventScroll:!0})};return c.oncancel=Z=>{Z.preventDefault(),L||B()},c.querySelector("[data-sp=cancel]").onclick=()=>{L||B()},c.querySelector("[data-close-space]").onclick=()=>{L||B()},d.onsubmit=async Z=>{if(Z.preventDefault(),!L){v.textContent="";try{if(!_){const X=new FormData(d),H=w.value.trim();if(!H)throw w.focus(),Error("请填写空间名称。");const T=C();if(x()==="selected"&&!T.length)throw Error("请填写至少一个地下层号。");const ee={kind:"shared-underground",name:H,usage:String(X.get("usage")??"").trim()||void 0,relatedBuildingIds:X.getAll("building").map(String),levels:T},fe=JSON.stringify(ee);if(fe!==E&&(h=crypto.randomUUID(),E=fe),L=!0,d.inert=!0,_=await n({...ee,requestId:h}),!c.isConnected)return;for(const te of d.querySelectorAll("input,select"))te.disabled=!0;j.disabled=!1,j.textContent="重新读取",d.querySelector("[data-sp=cancel]").textContent="关闭"}L=!0,d.inert=!0,await s(_),c.isConnected&&(B(!i),i?.(_))}catch(X){v.textContent=(_?"地下空间已创建。":"")+Xa(X)}finally{d.inert=!1,L=!1}}},()=>B(!1)}function eu(e,t,a,n,s,l,i){const c=document.createElement("dialog");c.className="dep-modal-scrim reg-dialog spatial-form-dialog sp-dialog",c.setAttribute("aria-label",`编辑${a.name}`),c.innerHTML='<form class="dep-modal-card reg-form"><header class="dep-modal-head"><div><h3 class="dep-modal-title">编辑地下空间</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">'+o(t.name)+'</span></p></div><button type="button" class="pacom-drawer-close" data-close-space aria-label="关闭">'+Ce("x",16)+'</button></header><div class="dep-modal-body"><div class="reg-fields"><p class="dep-modal-error" role="alert"></p><div class="spatial-form-two"><label class="spatial-form-field"><span>空间名称</span><input class="pacom-input" required maxlength="100" name="spaceName" value="'+o(a.name)+'"></label><label class="spatial-form-field"><span>用途（选填）</span><input class="pacom-input" name="usage" maxlength="120" value="'+o(a.usage??"")+'"></label></div>'+(n.length?Yl(n,a.relatedBuildingIds):"")+'</div></div><footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-sp="cancel">取消</button><button class="pacom-btn reg-primary" type="submit" disabled>保存更改</button></footer></form>',e.append(c),c.showModal();const d=c.querySelector("form"),w=d.querySelector("[name=spaceName]"),u=d.querySelector("[name=usage]"),r=[...d.querySelectorAll("[name=building]")],m=d.querySelector("[role=alert]"),v=d.querySelector("[type=submit]");w.focus();const j=()=>w.value.trim()!==a.name||(u.value.trim()||void 0)!==(a.usage||void 0),x=()=>r.some(E=>E.checked!==a.relatedBuildingIds.includes(E.value)),C=()=>{v.disabled=!w.value.trim()||!j()&&!x()};d.addEventListener("input",C),d.addEventListener("change",C),C();let f=!1;const L=(E=!0)=>{c.open&&c.close(),c.remove(),E&&l?.isConnected&&l.focus({preventScroll:!0})};return c.oncancel=E=>{E.preventDefault(),f||L()},c.querySelector("[data-sp=cancel]").onclick=()=>{f||L()},c.querySelector("[data-close-space]").onclick=()=>{f||L()},d.onsubmit=async E=>{if(E.preventDefault(),f||v.disabled)return;m.textContent="";const h=[];if(j()&&h.push({op:"rename",name:w.value.trim(),usage:u.value.trim()}),x()&&h.push({op:"related-buildings",relatedBuildingIds:r.filter(_=>_.checked).map(_=>_.value)}),!h.length){L();return}f=!0,d.inert=!0;try{await s(h),c.isConnected&&(L(!i),i?.())}catch(_){m.textContent=Xa(_)}finally{d.inert=!1,f=!1}},()=>L(!1)}function tu(e,t,a,n,s){const l=document.createElement("dialog");l.className="dep-modal-scrim sp-dialog",l.setAttribute("aria-label","新增地下楼层"),l.innerHTML='<form class="dep-modal-card dep-modal-card--sm"><div class="dep-modal-head"><h3 class="dep-modal-title">新增地下楼层（'+o(t.name)+'）</h3><button type="button" class="pacom-drawer-close" data-close-space aria-label="关闭">'+Ce("x",16)+'</button></div><div class="dep-modal-body"><p class="dep-modal-error" role="alert"></p><label class="dep-field"><span class="dep-field-label">地下层号</span><input class="pacom-input" name="levels" required placeholder="如 B3 或 B3、B4" autofocus></label><span class="pacom-row-sub">支持 B1 至 B10，已有楼层：'+o(t.floors.map(r=>r.name).join("、")||"暂无")+'</span></div><div class="dep-modal-foot"><span></span><div style="display:flex;gap:8px;"><button type="button" class="pacom-btn dep-modal-cancel" data-sp="cancel">取消</button><button type="submit" class="pacom-btn pacom-btn--primary">确认新增</button></div></div></form>',e.append(l),l.showModal();const i=l.querySelector("form"),c=i.querySelector("[name=levels]"),d=i.querySelector("[role=alert]");let w=!1;const u=(r=!0)=>{l.open&&l.close(),l.remove(),r&&n?.isConnected&&n.focus({preventScroll:!0})};return l.oncancel=r=>{r.preventDefault(),w||u()},l.querySelector("[data-sp=cancel]").onclick=()=>{w||u()},l.querySelector("[data-close-space]").onclick=()=>{w||u()},i.onsubmit=async r=>{if(r.preventDefault(),!w){d.textContent="";try{const m=Kl(c.value);if(!m.length)throw Error("请填写地下层号，如 B3。");w=!0,i.inert=!0,await a(m),l.isConnected&&(u(!s),s?.())}catch(m){d.textContent=Xa(m)}finally{i.inert=!1,w=!1}}},()=>u(!1)}function Xl(e,t){let a=t.allowBoundary?t.initialTab:"calibrate",n,s=!1,l;t.signal.addEventListener("abort",()=>l?.abort(),{once:!0});const i=t.drawing?.calibration?.pairs?structuredClone(t.drawing.calibration.pairs):[],c=(t.space?.boundary??[]).map(w=>({ground:{...w},image:{x:0,y:0},check:!1}));function d(){l?.abort(),t.onCloseInfo?.(),l=new AbortController;const w=l.signal,u=a==="boundary",r=u?c:i,m=t.drawing,v=Yo(e),j=t.allowBoundary?`<div class="pacom-tabs sp-cal-tabs" role="group" aria-label="地图叠图配置方式"><button type="button" class="pacom-tab" data-cal-tab="calibrate" aria-pressed="${a==="calibrate"}"${m?"":" disabled"}>图纸配准</button><button type="button" class="pacom-tab" data-cal-tab="boundary" aria-pressed="${a==="boundary"}">园区边界</button></div>`:"",x=u?"按顺时针或逆时针依次在地图上点选园区边界顶点（至少 3 个顶点），或直接填写测绘坐标。":"<span>依次在左右图点选对应参考点（至少 3 个控制点 + 1 个检查点）</span>"+ha("配准参考点说明","控制点须不共线，用于计算平面到地理坐标的变换矩阵；独立检查点用于校验配准残差是否满足允许误差。");e.innerHTML=`<form class="sp-cal-form"><div class="sp-cal-topbar">${j}<p class="sp-sub sp-cal-sub">${x}</p></div><div class="sp-panels sp-panels--wide">`+(!u&&m?`<figure><figcaption>平面图纸</figcaption><div class="sp-image sp-image--tall"><img alt="待配准图纸" src="${o(m.imageUrl)}"></div></figure>`:"")+`<figure><figcaption>项目地图</figcaption><div class="sp-image sp-image--tall sp-reference"><span>${n?"":"正在读取项目底图…"}</span></div><small class="sp-credit"></small></figure></div><div class="sp-fields">`+(u?"":'<label>图上 X（%）<input class="pacom-input" name="x" type="number" min="0" max="100" step="any"></label><label>图上 Y（%）<input class="pacom-input" name="y" type="number" min="0" max="100" step="any"></label>')+'<label>经度<input class="pacom-input" name="lng" type="number" step="any"></label><label>纬度<input class="pacom-input" name="lat" type="number" step="any"></label><label>坐标系<select class="pacom-select" name="crs"><option>CGCS2000</option><option>WGS84</option></select></label>'+(u?"":'<label>点类型<select class="pacom-select" name="role"><option value="control">控制点</option><option value="check">检查点</option></select></label>')+`<button type="button" class="pacom-btn" data-sp="add"${t.editable?"":" disabled"}>添加点</button></div><ol class="sp-pair-list"></ol><p class="sp-cal-status" role="status"></p><p class="dep-modal-error" role="alert"></p><footer class="dep-modal-foot sp-cal-foot"><div class="sp-cal-foot-left">`+(u?"<span></span>":'<label class="sp-tolerance-inline"><span>允许误差（m）</span>'+ha("允许误差说明","各控制点与独立检查点最大残差不超过该阈值时，校验通过。")+`<input class="pacom-input" name="tolerance" type="number" step="any" min="0" value="${o(String(t.drawing?.calibration?.toleranceM??1))}" style="width:92px;"></label>`)+'</div><div style="display:flex;gap:8px;align-items:center;">'+(t.onBack?'<button type="button" class="pacom-btn" data-cal-back>返回上一步</button>':"")+'<button type="button" class="pacom-btn dep-modal-cancel" data-cal-close>取消</button>'+(u?"":'<button type="button" class="pacom-btn" data-sp="verify">检查偏差</button>')+`<button type="submit" class="pacom-btn pacom-btn--primary"${t.editable?"":" disabled"}>${u?"保存园区边界":"保存并叠入地图"}</button></div></footer></form>`,En(e,v);const C=e.querySelector(".sp-cal-form"),f=te=>C.elements.namedItem(te),L=C.querySelector("[role=alert]"),E=C.querySelector("[role=status]"),h=C.querySelector("ol"),_=C.querySelector(".sp-reference");r[0]&&(f("crs").value=r[0].ground.crs),!u&&r.filter(te=>!te.check).length>=3&&(f("role").value="check");function B(){if(!n||w.aborted)return;const te=new Image;te.alt="项目定位底图",te.src=Ai(n),_.replaceChildren(te),Mi(C.querySelector(".sp-credit"),n),te.decode().then(()=>{w.aborted||Z()}).catch(()=>{})}function Z(){h.innerHTML=r.map((re,ge)=>`<li>${u?"顶点":re.check?"检查点":"控制点"} ${ge+1}<span>${re.ground.lng.toFixed(6)}°, ${re.ground.lat.toFixed(6)}°</span><button type="button" data-remove="${ge}" aria-label="移除第 ${ge+1} 个点">${Ce("x",14)}</button></li>`).join("");for(const re of C.querySelectorAll(".sp-dot"))re.remove();const te=C.querySelector(".sp-panels figure:first-child .sp-image"),ie=(re,ge,$e)=>{const K=re.querySelector("img");if(!K?.naturalWidth)return;const J=Math.min(re.clientWidth/K.naturalWidth,re.clientHeight/K.naturalHeight),M=K.naturalWidth*J,P=K.naturalHeight*J,D=document.createElement("span");D.className="sp-dot",D.textContent=String($e+1),D.style.left=(re.clientWidth-M)/2+M*ge.x+"px",D.style.top=(re.clientHeight-P)/2+P*ge.y+"px",re.append(D)};r.forEach((re,ge)=>{!u&&te&&ie(te,re.image,ge),n&&re.ground.crs===n.crs&&ie(_,tn(n,re.ground),ge)})}n?B():t.service?t.service.frame({purpose:"directory",center:t.project.location,province:t.project.province,city:t.project.city},w).then(async te=>{w.aborted||t.signal.aborted||(n=te,B())}).catch(()=>{!w.aborted&&!t.signal.aborted&&(_.textContent="底图暂不可用，请输入测绘坐标。")}):_.textContent="底图暂不可用，请输入测绘坐标。";const X=new ResizeObserver(Z);X.observe(_),w.addEventListener("abort",()=>X.disconnect(),{once:!0}),C.querySelectorAll("[data-cal-tab]").forEach(te=>{te.onclick=()=>{const ie=te.dataset.calTab==="boundary"?"boundary":"calibrate";ie!==a&&(a=ie,d())}}),C.querySelector("[data-cal-back]")?.addEventListener("click",()=>{s||t.onBack?.()}),C.querySelector("[data-cal-close]")?.addEventListener("click",()=>{s||t.onClose()}),C.addEventListener("click",te=>{const ie=te.target,re=ie.closest(".sp-image"),ge=re?.querySelector("img");if(re&&ge?.naturalWidth){const K=re.getBoundingClientRect(),J=Math.min(K.width/ge.naturalWidth,K.height/ge.naturalHeight),M=ge.naturalWidth*J,P=ge.naturalHeight*J,D={x:(te.clientX-K.left-(K.width-M)/2)/M,y:(te.clientY-K.top-(K.height-P)/2)/P};if(D.x<0||D.x>1||D.y<0||D.y>1)return;if(re===_&&n){const me=Bn(n,D);if(!xr(me)){L.textContent="当前底图坐标系非测绘基准（CGCS2000/WGS84），请直接输入测绘坐标。";return}L.textContent="",f("lng").value=me.lng.toFixed(8),f("lat").value=me.lat.toFixed(8),f("crs").value=me.crs}else u||(f("x").value=(D.x*100).toFixed(4),f("y").value=(D.y*100).toFixed(4))}const $e=ie.closest("[data-remove]");$e&&(r.splice(Number($e.dataset.remove),1),Z(),E.textContent="")});const H=te=>{if(!f(te).value.trim())throw Error("请补齐本组点位。");return Number(f(te).value)};C.querySelector("[data-sp=add]").onclick=()=>{try{const te={lng:H("lng"),lat:H("lat"),crs:f("crs").value};if(!xr(te)||r.some(re=>re.ground.crs!==te.crs))throw Error("请核对经纬度并使用同一坐标系。");const ie=u?{x:0,y:0}:{x:H("x")/100,y:H("y")/100};if(ie.x<0||ie.x>1||ie.y<0||ie.y>1)throw Error("图上坐标应在 0 至 100% 之间。");r.push({ground:te,image:ie,check:!u&&f("role").value==="check"});for(const re of u?["lng","lat"]:["x","y","lng","lat"])f(re).value="";!u&&r.filter(re=>!re.check).length>=3&&(f("role").value="check"),Z(),L.textContent="",E.textContent=""}catch(te){L.textContent=Xa(te)}};const T=()=>{const te=C.querySelector(".sp-panels figure:first-child img");return{widthPx:t.drawing.widthPx||te?.naturalWidth||0,heightPx:t.drawing.heightPx||te?.naturalHeight||0}},ee=()=>{const{widthPx:te,heightPx:ie}=T(),re=Dd(te,ie,r,H("tolerance"));E.textContent=`最大偏差 ${re.maxErrorM.toFixed(2)} m，符合本次允许误差。`,L.textContent=""},fe=C.querySelector("[data-sp=verify]");fe&&(fe.onclick=()=>{try{ee()}catch(te){E.textContent="",L.textContent=Xa(te)}}),C.onsubmit=async te=>{if(te.preventDefault(),!s){L.textContent="";try{u||ee(),s=!0,C.inert=!0;const ie=u?{op:"boundary",vertices:r.map(re=>re.ground)}:{op:"calibrate",floorId:t.floorId,planVersion:t.drawing.planVersion,...T(),pairs:r,toleranceM:H("tolerance")};await t.onSave(ie),t.signal.aborted||t.onClose()}catch(ie){L.textContent=Xa(ie)}finally{C.inert=!1,s=!1}}},Z()}d()}function au(e,t){const a=document.createElement("dialog");a.className="dep-modal-scrim sp-siteplan-dialog",a.setAttribute("aria-label","项目总平面图"),e.append(a);const n=new AbortController;let s,l=t.initialStep??"overview",i=!1,c=!1,d="";const w=(r=!1)=>{s?.abort(),s=void 0,n.abort(),t.onCloseInfo?.(),a.open&&a.close(),a.remove(),r||(t.onAfterClose?.(c),!c&&t.trigger?.isConnected&&"focus"in t.trigger&&typeof t.trigger.focus=="function"&&t.trigger.focus({preventScroll:!0}))};a.oncancel=r=>{r.preventDefault(),i||w()};function u(){s?.abort(),s=void 0,t.onCloseInfo?.();const r=t.getSitePlanSpace(),m=r?In(r):{},v=m.draft??m.current,j=!!m.current?.calibration,x=l!=="overview";a.classList.toggle("is-expanded",x);const C=x?l==="boundary"?"项目总平面图 · 园区边界":"项目总平面图 · 地图叠图配准":"项目总平面图";a.innerHTML=`<div class="dep-modal-card ${x?"sp-siteplan-card--wide":"sp-siteplan-card"}"><header class="dep-modal-head"><div><div class="sp-title-with-info"><h3 class="dep-modal-title">${C}</h3>`+ha("项目总平面图说明","项目总平面图（选配）：有在线地图时可直接标记室外设备；新建园区可叠入总平面图，纯内网环境可直接作为室外 2D 底图。")+`</div><p class="reg-org reg-current-org">所属项目：${o(t.project.name)}</p></div><button type="button" class="pacom-drawer-close" data-sp-close aria-label="关闭">${Ce("x",16)}</button></header><div class="dep-modal-body sp-siteplan-body"></div></div>`,a.querySelector("[data-sp-close]").onclick=()=>{i||w()};const f=a.querySelector(".sp-siteplan-body");if(x){const Z=m.draft??m.current;s=new AbortController,Xl(f,{space:r,drawing:Z,project:t.project,service:t.service,allowBoundary:!0,initialTab:l==="boundary"?"boundary":"calibrate",editable:t.editable,onSave:async X=>{await t.onEnsureSpaceAndChange(X),c=!0},onBack:()=>{l="overview",u()},onClose:()=>w(),onCloseInfo:t.onCloseInfo,signal:s.signal});return}const L=v?`${v.widthPx&&v.heightPx?`${v.widthPx} × ${v.heightPx} px`:v.fileName}${j?` · 已叠入地图 v${m.current.planVersion}`:" · 2D 室外底图"}`:"",E=r?.boundary?.length?`已登记 ${r.boundary.length} 顶点`:"尚未绘制";f.innerHTML=(d?`<p class="dep-modal-error" role="alert">${o(d)}</p>`:'<p class="dep-modal-error" role="alert"></p>')+'<input type="file" accept="image/png,image/jpeg,image/webp" data-siteplan-file hidden>'+(v?`<div class="sp-siteplan-preview-card"><div class="sp-siteplan-thumb"><img src="${o(v.imageUrl)}" alt="项目总平面图预览"></div><div class="sp-siteplan-meta"><strong>${o(v.fileName)}</strong><span class="pacom-row-sub">${o(L)}</span><div class="sp-siteplan-inline-actions"><button type="button" class="pacom-btn pacom-btn--sm" data-sp-view-orig>查看原图</button>`+(t.editable?'<button type="button" class="pacom-btn pacom-btn--sm" data-sp-pick-file>替换图纸</button>':"")+(t.editable?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-sp-remove-plan>移除</button>':"")+"</div></div></div>":`<div class="sp-siteplan-dropzone" data-siteplan-drop><div class="dep-empty-icon">${Ce("upload",20)}</div><strong>上传项目总平面图</strong><span class="pacom-row-sub">支持 PNG / JPG / WebP，最大 5 MB。上传后可作为纯内网 2D 室外底图，或进一步叠入在线地图。</span>`+(t.editable?'<button type="button" class="pacom-btn pacom-btn--primary" data-sp-pick-file>选择图纸文件</button>':"")+"</div>")+`<div class="sp-siteplan-modes"><div class="sp-mode-option${v&&!j?" is-current":""}"><div><strong>仅作为 2D 室外底图</strong><span class="pacom-row-sub">无需在线地图服务，纯内网环境立即可用。</span></div>`+(v&&!j?'<span class="pacom-badge pacom-badge--online">当前使用</span>':"")+`</div><div class="sp-mode-option${j?" is-current":""}"><div><strong>叠入在线地图</strong><span class="pacom-row-sub">通过参考点配准叠入地图，或绘制园区边界（${o(E)}）。</span></div><div style="display:flex;gap:6px;flex:none;">`+(t.editable&&v?`<button type="button" class="pacom-btn pacom-btn--sm pacom-btn--primary" data-sp-go-cal>${j?"重新配准":"进入地图配准 ›"}</button>`:"")+(t.editable?'<button type="button" class="pacom-btn pacom-btn--sm" data-sp-go-boundary>园区边界</button>':"")+'</div></div></div><footer class="dep-modal-foot"><span></span><button type="button" class="pacom-btn" data-sp-done>完成</button></footer>';const h=f.querySelector("[data-siteplan-file]");f.querySelector("[data-sp-done]").onclick=()=>{i||w()},f.querySelector("[data-sp-pick-file]")?.addEventListener("click",()=>{i||h.click()}),f.querySelector("[data-sp-view-orig]")?.addEventListener("click",Z=>{v&&Vc(a,v,Z.currentTarget,n.signal)}),f.querySelector("[data-sp-go-cal]")?.addEventListener("click",()=>{l="calibrate",u()}),f.querySelector("[data-sp-go-boundary]")?.addEventListener("click",()=>{l="boundary",u()});async function _(Z){if(!i){d="",i=!0,f.inert=!0;try{if(Z.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const X=await js(Z);Tl(X);const H=new Image;H.src=X;try{await H.decode()}catch{throw Error("图纸无法解码，请更换有效的 PNG、JPEG 或 WebP 文件。")}await t.onEnsureSpaceAndChange({op:"upload",fileName:Z.name,imageUrl:X,widthPx:H.naturalWidth,heightPx:H.naturalHeight}),c=!0}catch(X){d=Xa(X)}finally{i=!1,f.inert=!1,h.value="",a.isConnected&&u()}}}h.onchange=()=>{const Z=h.files?.[0];Z&&_(Z)};const B=f.querySelector("[data-siteplan-drop]");B&&t.editable&&(B.ondragover=Z=>{Z.preventDefault(),B.classList.add("is-drop-active")},B.ondragleave=()=>B.classList.remove("is-drop-active"),B.ondrop=Z=>{Z.preventDefault(),B.classList.remove("is-drop-active");const X=Array.from(Z.dataTransfer?.files??[]).find(H=>H.type.startsWith("image/"));X&&_(X)}),f.querySelector("[data-sp-remove-plan]")?.addEventListener("click",async()=>{if(!i){d="",i=!0,f.inert=!0;try{await t.onEnsureSpaceAndChange({op:"discard",all:!0}),c=!0}catch(Z){d=Xa(Z)}finally{i=!1,f.inert=!1,a.isConnected&&u()}}})}return a.showModal(),u(),()=>w(!0)}function nu(e,t){const a=document.createElement("dialog");a.className="dep-modal-scrim sp-siteplan-dialog is-expanded",a.setAttribute("aria-label",`${t.floorName} 地图叠图配准`),e.append(a);const n=new AbortController;let s=!1;const l=(i=!1)=>{n.abort(),t.onCloseInfo?.(),a.open&&a.close(),a.remove(),i||(s?t.onAfterSave?.():t.trigger?.isConnected&&t.trigger.focus({preventScroll:!0}))};return a.oncancel=i=>{i.preventDefault(),l()},a.innerHTML=`<div class="dep-modal-card sp-siteplan-card--wide"><header class="dep-modal-head"><div><h3 class="dep-modal-title">${o(t.space.name)} · ${o(t.floorName)} 地图叠图配准</h3><p class="reg-org reg-current-org">所属项目：${o(t.project.name)}</p></div><button type="button" class="pacom-drawer-close" data-sp-close aria-label="关闭">${Ce("x",16)}</button></header><div class="dep-modal-body sp-siteplan-body"></div></div>`,a.querySelector("[data-sp-close]").onclick=()=>l(),a.showModal(),Xl(a.querySelector(".sp-siteplan-body"),{space:t.space,floorId:t.floorId,drawing:t.drawing,project:t.project,service:t.service,allowBoundary:!1,initialTab:"calibrate",editable:t.editable,onSave:async i=>{await t.onSave(i),s=!0},onClose:()=>l(),onCloseInfo:t.onCloseInfo,signal:n.signal}),()=>l(!0)}function ou(e,t,a){if(e.kind==="shared-underground"&&!t)return"";const n=In(e,t||void 0),s=n.draft??n.current,l=zn("upload",Ce("upload",16)+(s?" 更换图纸":" 上传图纸"),!s),i=n.draft?zn("calibrate","在项目地图上定位"):"",c=a&&s?'<details class="space-sheet-more"><summary aria-label="更多图纸操作">'+Ce("more-horizontal",16)+"</summary><div>"+i+l+(n.draft?zn("discard",n.current?"放弃新图":"移除独立图纸"):"")+"</div></details>":"";return'<section class="sp-sheet" data-sheet-version="'+(s?.planVersion??0)+'"><div class="sp-sheet-heading"><h3>空间图纸</h3><span>'+(n.draft?"独立图纸":s?.calibration?"已校准 · V"+s.planVersion:"")+"</span></div>"+(s?'<div class="sp-preview"><img alt="图纸独立预览" src="'+o(s.imageUrl)+'"><span class="sp-preview-status" role="status" hidden>图纸暂时无法读取，可打开原图重试。</span><div class="sp-points"></div></div><p class="space-file-name">'+o(s.fileName)+"</p>"+(n.current&&n.draft?'<p class="sp-sub">项目地图继续使用已校准的 V'+n.current.planVersion+"。</p>":""):'<p class="sp-sub">尚无图纸。</p>')+'<div class="sp-buttons">'+(s?zn("original","查看图纸",!0):"")+(a&&!s?l:"")+c+'</div><input type="file" aria-label="选择空间图纸" accept="image/png,image/jpeg,image/webp" hidden><p role="alert"></p></section>'}function su(e,t){const{left:a,top:n,right:s,bottom:l}=Ul(t);if(a===0&&n===0&&s===1&&l===1)return;const i=t.naturalWidth/t.naturalHeight;e.style.setProperty("--drawing-fit-width","min("+100/(s-a)+"cqw,"+100*i/(l-n)+"cqh)"),e.style.setProperty("--drawing-center-x",-50*(a+s)+"%"),e.style.setProperty("--drawing-center-y",-50*(n+l)+"%"),e.setAttribute("data-fit-ink","")}function Wc(e,t,a,n){e.className="sp-original",e.removeAttribute("aria-labelledby"),e.setAttribute("aria-label","图纸原图"),e.innerHTML='<header><h2></h2><button type="button" class="pacom-btn" data-size disabled>原始尺寸</button>'+(n?'<button type="button" class="pacom-btn" data-original-details>空间资料</button>':"")+'<button type="button" class="pacom-btn" data-close>关闭</button></header><div class="sp-original-viewport" role="region" aria-label="图纸浏览区" tabindex="0"><img hidden><div class="sp-original-state"><span role="status"></span><button type="button" class="pacom-btn" data-retry hidden>重试</button></div></div>',e.querySelector("h2").textContent=t.fileName;const s=e.querySelector(".sp-original-viewport"),l=s.querySelector("img");l.alt=t.fileName;const i=e.querySelector("[data-size]"),c=s.querySelector(".sp-original-state"),d=c.querySelector("[role=status]"),w=c.querySelector("[data-retry]");l.onload=()=>{if(!e.open)return;su(s,l),c.hidden=!0,l.hidden=!1,i.disabled=!1;const r=e.parentElement?.closest(".pd-profile")?.querySelector(".sp-preview img");r?.complete&&!r.naturalWidth&&(r.src=t.imageUrl)},l.onerror=()=>{d.textContent="图纸暂时无法读取，请重试或重新打开资料。",w.hidden=!1};const u=()=>{d.textContent="正在读取图纸…",w.hidden=!0,c.hidden=!1,l.hidden=!0,i.disabled=!0,l.src=t.imageUrl};w.onclick=()=>{s.focus({preventScroll:!0}),u()},i.onclick=()=>{const r=s.toggleAttribute("data-native");i.textContent=r?"适应窗口":"原始尺寸",r&&s.scrollTo((s.scrollWidth-s.clientWidth)/2,(s.scrollHeight-s.clientHeight)/2),s.focus({preventScroll:!0})},n&&(e.querySelector("[data-original-details]").onclick=n),e.querySelector("[data-close]").onclick=a,e.oncancel=r=>{r.preventDefault(),r.stopPropagation(),a()},e.onclick=r=>{if(r.target!==e)return;const m=e.getBoundingClientRect();(r.clientX<m.left||r.clientX>m.right||r.clientY<m.top||r.clientY>m.bottom)&&a()},e.showModal(),u()}function Vc(e,t,a,n){const s=document.createElement("dialog"),l=()=>{n.removeEventListener("abort",l),s.open&&s.close(),s.remove(),a?.isConnected&&a.focus({preventScroll:!0})};n.addEventListener("abort",l,{once:!0}),e.append(s),Wc(s,t,l)}function iu(e,t,a,n,s,l,i,c){const d=new AbortController,w=a||void 0,u=T=>e.querySelector(T),r=(T,ee)=>{const fe=u('[data-sp="'+T+'"]');fe&&(fe.onclick=ee)},m=e.querySelector(".sp-sheet");let v=!1,j=!1;async function x(T){if(v||!e.isConnected)return;v=!0,e.setAttribute("aria-busy","true");const ee=e.querySelector(".sp-relations [role=alert],.sp-edit [role=alert]")??e.querySelector(".sp-sheet>[role=alert],.sp-levels [role=alert]");try{await l(T)}catch(fe){ee&&(ee.textContent=Xa(fe))}finally{v=!1,e.removeAttribute("aria-busy")}}if(r("relations",()=>{if(u(".sp-relations"))return;const T=u("[data-sp=relations]"),ee=document.createElement("form");ee.className="sp-relations",ee.innerHTML=Yl(i,t.relatedBuildingIds)+'<p role="alert"></p><footer>'+zn("cancel-relations","取消")+'<button type="submit" class="pacom-btn pacom-btn--primary" disabled>保存</button></footer>',T.closest("dl").after(ee),T.hidden=!0;const te=[...ee.querySelectorAll("[name=building]")],ie=ee.querySelector("[type=submit]"),re=()=>te.some($e=>$e.checked!==t.relatedBuildingIds.includes($e.value)),ge=()=>{v||(ee.remove(),T.hidden=!1,T.focus({preventScroll:!0}))};ee.oninput=()=>{ie.disabled=!re()},ee.querySelector("[data-sp=cancel-relations]").onclick=ge,ee.onkeydown=$e=>{$e.key==="Escape"&&($e.preventDefault(),$e.stopPropagation(),ge())},ee.onsubmit=async $e=>{if($e.preventDefault(),v||!re())return;const K=te.filter(J=>J.checked).map(J=>J.value);ee.inert=!0;try{await x({op:"related-buildings",relatedBuildingIds:K})}finally{ee.inert=!1}},te[0]?.focus()}),r("levels",()=>{if(u(".sp-levels"))return;const T=u("[data-sp=levels]"),ee=document.createElement("form");ee.className="sp-levels",ee.innerHTML='<label>地下楼层<input name="levels" required placeholder="例如 B3、B4"></label><p role="alert"></p><div class="sp-buttons">'+zn("cancel-levels","取消")+'<button class="pacom-btn pacom-btn--primary" type="submit">添加</button></div>',e.append(ee),ee.querySelector("input").focus();const fe=()=>{v||(ee.remove(),T?.focus({preventScroll:!0}))};ee.querySelector("[data-sp=cancel-levels]").onclick=fe,ee.onkeydown=te=>{te.key==="Escape"&&(te.preventDefault(),te.stopPropagation(),fe())},ee.onsubmit=async te=>{if(te.preventDefault(),v)return;const ie=ee.querySelector("[role=alert]");ie.textContent="";try{const re=Kl(ee.querySelector("input").value);ee.inert=!0;try{await x({op:"levels",levels:re})}finally{ee.inert=!1}}catch(re){ie.textContent=Xa(re)}}}),!m)return()=>d.abort();const C=In(t,w),f=C.draft??C.current,L=u("[data-sp=original]");f&&L&&(L.onclick=()=>Vc(e,f,L,d.signal));const E=m.querySelector(".sp-preview img"),h=m.querySelector(".sp-preview-status");if(E&&h){const T=()=>{const ee=E.complete&&!E.naturalWidth;E.hidden=ee,h.hidden=!ee,m.querySelector(".sp-points").hidden=ee};E.addEventListener("load",T,{signal:d.signal}),E.addEventListener("error",T,{signal:d.signal}),T()}const _=C.draft,B=m.querySelector("input");r("upload",()=>{!v&&!j&&B.click()});const Z=m.querySelector("details"),X=Z?.querySelector("summary");if(Z&&X&&(Z.addEventListener("keydown",T=>{T.key==="Escape"&&Z.open&&(T.preventDefault(),T.stopPropagation(),Z.open=!1,X.focus())}),Z.addEventListener("click",T=>{if(!T.target.closest("button"))return;const ee=Z.contains(document.activeElement);Z.open=!1,ee&&X.focus()}),e.addEventListener("pointerdown",T=>{Z.contains(T.target)||(Z.open=!1)},{signal:d.signal})),B.oncancel=()=>(X??u("[data-sp=upload]"))?.focus(),B.onchange=async()=>{const T=B.files?.[0];if(!T||v||j)return;const ee=m.querySelector("[role=alert]");ee.textContent="",j=!0;let fe;try{if(T.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const te=await js(T);Tl(te);const ie=new Image;ie.src=te;try{await ie.decode()}catch{throw Error("图纸无法解码，请更换有效的 PNG、JPEG 或 WebP 文件。")}d.signal.aborted||(fe={op:"upload",floorId:w,fileName:T.name,imageUrl:te,widthPx:ie.naturalWidth,heightPx:ie.naturalHeight})}catch(te){ee.textContent=Xa(te)}finally{j=!1,B.value=""}fe&&!d.signal.aborted&&await x(fe)},r("discard",()=>{if(C.current){x({op:"discard",floorId:w});return}if(m.querySelector("[data-confirm-removal]"))return;const T=document.createElement("div");T.setAttribute("data-confirm-removal",""),T.innerHTML='<p>移除后，此空间将没有可查看的图纸。</p><div class="sp-buttons">'+zn("keep","保留图纸")+zn("remove","确认移除")+"</div>",m.append(T);const ee=T.querySelector("[data-sp=keep]"),fe=()=>{T.remove(),X?.focus()};ee.onclick=fe,ee.focus(),T.onkeydown=te=>{te.key==="Escape"&&(te.preventDefault(),te.stopPropagation(),fe())},T.querySelector("[data-sp=remove]").onclick=()=>void x({op:"discard",floorId:w})}),w&&C.current&&!_&&c){const T=m.querySelector(".sp-preview img");c(w).then(ee=>{if(d.signal.aborted)return;const fe=m.querySelector(".sp-points"),te=ee.flatMap(ge=>{const $e=ge.planPoint&&Pd(C,ge.planPoint.planVersion,ge.planPoint);return $e?[{pt:$e,name:ge.name}]:[]});function ie(){const ge=Math.min(T.clientWidth/(T.naturalWidth||1),T.clientHeight/(T.naturalHeight||1)),$e=T.naturalWidth*ge,K=T.naturalHeight*ge;fe.style.inset="auto",fe.style.left=(T.clientWidth-$e)/2+"px",fe.style.top=(T.clientHeight-K)/2+"px",fe.style.width=$e+"px",fe.style.height=K+"px"}fe.innerHTML=te.map(({pt:ge,name:$e})=>'<span class="sp-device" role="img" aria-label="'+o($e)+'" title="'+o($e)+'" style="left:'+100*ge.x+"%;top:"+100*ge.y+'%"></span>').join("");const re=new ResizeObserver(ie);re.observe(T),T.addEventListener("load",ie,{signal:d.signal}),ie(),d.signal.addEventListener("abort",()=>re.disconnect(),{once:!0})}).catch(()=>{d.signal.aborted||(m.querySelector("[role=alert]").textContent="本层设备点位暂不可读取。")})}function H(T){if(e.querySelector(".sp-cal-form")||!T&&!_)return;e.classList.add("sp-editing"),m.hidden=!0;const ee=document.createElement("div");ee.className="sp-edit",e.append(ee);const fe=new AbortController;d.signal.addEventListener("abort",()=>fe.abort(),{once:!0});const te=()=>{fe.abort(),ee.remove(),m.hidden=!1,e.classList.remove("sp-editing"),(T?u("[data-sp=boundary]"):X)?.focus()};Xl(ee,{space:t,floorId:w,drawing:_,project:n,service:s,allowBoundary:t.kind==="outdoor",initialTab:T?"boundary":"calibrate",editable:!0,onSave:x,onClose:te,signal:fe.signal})}return r("calibrate",()=>H(!1)),r("boundary",()=>H(!0)),()=>d.abort()}function Fl(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(u=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),u&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const u=s.getBoundingClientRect(),{width:r,height:m}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-r-8,u.right-r))+"px",n.style.top=Math.max(8,Math.min(innerHeight-m-8,u.bottom+m+14<innerHeight?u.bottom+6:u.top-m-6))+"px"}function c(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function d(u,r){l();const m=document.getElementById(u.getAttribute("aria-controls")??"");if(!m||!e.contains(m))return;n=m,s=u,u.setAttribute("aria-expanded","true"),n.showPopover(),i();const v=c();(r==="first"?v[0]:r==="last"?v.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",u=>{const r=u.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");r?r===s?l(!0):d(r,u.detail===0?"first":void 0):u.target.closest("[role=menuitem]")&&l()},a);const w=u=>{const r=u.target;n&&!n.contains(r)&&!s?.contains(r)&&l()};return document.addEventListener("pointerdown",w,{...a,capture:!0}),document.addEventListener("focusin",w,a),e.addEventListener("keydown",u=>{const r=u.target.closest("[data-project-more],[data-space-create-menu],[data-object-menu]");if(r&&(u.key==="ArrowDown"||u.key==="ArrowUp")){u.preventDefault(),u.stopPropagation(),d(r,u.key==="ArrowUp"?"last":"first");return}if(!n)return;if(u.key==="Escape"){u.preventDefault(),u.stopPropagation(),l(!0);return}if(u.key==="Tab"){l(!0);return}const m=c(),v=m.indexOf(document.activeElement),j={ArrowDown:(v+1)%m.length,ArrowUp:v<=0?m.length-1:v-1,Home:0,End:m.length-1}[u.key];j!==void 0&&(u.preventDefault(),u.stopPropagation(),m[j]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}const _l=38*Math.PI/180,ul=(e,t,a)=>Math.min(Math.max(e,t),a);function Pl(e,t,a){return{x:t,y:e.tilted?a/Math.cos(_l):a}}function Oo(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(_l)-n*t.scale*Math.sin(_l):l;return{x:e.width/2+s,y:e.height/2+i}}function Vo(e,t){const a=Pl(e,e.width/2,-e.height/2),n=Pl(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=ul(t.scale,l,Math.max(l*6,3));return{scale:i,x:ul(t.x,s/i,e.imageWidth-s/i),y:ul(t.y,-a.y/i,e.imageHeight-n.y/i)}}function lu(e,t,a=0){if(!t.length)return Vo(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(j=>j.x),s=t.map(j=>j.y),l=Math.min(...n),i=Math.max(...n),c=Math.min(...s),d=Math.max(...s),w=Math.min(.65*e.width,Math.max(1,e.width-a-24)),u=Math.min(w/Math.max(1,i-l),.53*e.height/Math.max(1,d-c),2),r=Vo(e,{x:(l+i)/2,y:(c+d)/2,scale:u}),v=e.width/2+(i-r.x)*r.scale-(e.width-a);return v<=0?r:Vo(e,{...r,x:r.x+v/r.scale})}function ru(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(c=>[c,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const c=i.footprint;if(!c.length||!c.every(L=>L&&Ta(e,{lng:L.lng,lat:L.lat,crs:L.crs??e.crs})))continue;const d=c.map(L=>tn(e,{...L,crs:e.crs})),w=d[d.length-1];w.x===d[0].x&&w.y===d[0].y&&d.pop();let u=1/0,r=-1/0,m=1/0,v=-1/0;for(const L of d)u=Math.min(u,L.x),r=Math.max(r,L.x),m=Math.min(m,L.y),v=Math.max(v,L.y);if(!(r>u&&v>m)||!Bd(d.map(L=>({x:(L.x-u)/(r-u),y:(L.y-m)/(v-m)}))))continue;const j=c.reduce((L,E)=>L+E.lat,0)/c.length,x=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(j*Math.PI/180);if(!(x>0))continue;const C=d.map(L=>({x:L.x*t,y:L.y*a})),f=i.heightMeters*t/x;Number.isFinite(f)&&l.push({base:C,height:f,depth:v*a})}return l.sort((i,c)=>i.depth-c.depth)}function cu(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,c){const d=document.createElementNS("http://www.w3.org/2000/svg","polygon");d.setAttribute("class",c),d.setAttribute("points",i.map(w=>w.x+","+w.y).join(" ")),s.append(d)}for(const i of t){const c=i.base.map(u=>Oo(a,n,u)),d=i.base.map(u=>Oo(a,n,u,i.height)),w=i.base.map((u,r)=>{const m=(r+1)%i.base.length;return{depth:u.y+i.base[m].y,points:[c[r],c[m],d[m],d[r]]}});for(const u of w.sort((r,m)=>r.depth-m.depth))l(u.points,"wall");l(d,"roof")}e.replaceChildren(s)}const du=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}];function pu(e,t,a,n,s){const l=e.querySelector(".map-plan-layer"),i=t.flatMap(C=>C.kind==="shared-underground"?C.floors.map(f=>({id:f.id,name:f.name,space:C})):[]),c=[];let d,w=!1;for(const C of t){if(C.kind==="outdoor"){const f=In(C);f.current?.calibration&&(w=!0,c.push({space:C,drawing:f.current})),d||(d=f.current??f.draft);continue}for(const f of C.floors){const L=In(C,f.id).current;L?.calibration&&c.push({space:C,floor:f.id,drawing:L})}}c.some(C=>C.floor===a.plane)||delete a.plane;const u=C=>du.map(f=>Td(Rd(C.drawing),f)),r=c.flatMap(u),m=e.querySelector(".sp-map-plane");m.addEventListener("click",C=>{const f=C.target.closest("[data-map-plane]");if(!f)return;const L=f.dataset.mapPlane||void 0;L!==a.plane&&(a.plane=L,n())},{signal:s});let v="";function j(C){const f=C?c.filter(_=>u(_).every(B=>C(B))):c,L=i.filter(_=>f.some(B=>B.floor===_.id));if(C&&a.plane&&!L.some(_=>_.id===a.plane)&&delete a.plane,!L.length){m.hidden=!0,v&&(v="",m.innerHTML="");return}m.hidden=!1;const h='<div class="pacom-tabs map-elevation-tabs" role="group" aria-label="地图高程切层">'+[{id:"",name:"地表"},...L.map(_=>({id:_.id,name:L.some(B=>B.id!==_.id&&B.name===_.name)?`${_.space.name} · ${_.name}`:_.name}))].map(_=>{const B=_.id===(a.plane??"");return`<button type="button" class="pacom-tab" data-map-plane="${o(_.id)}" aria-pressed="${B}">${o(_.name)}</button>`}).join("")+"</div>";if(h!==v){const _=Yo(m);v=h,m.innerHTML=h,En(m,_)}}j();function x(C){j(C),e.toggleAttribute("data-underground",!!a.plane);const f=a.showSitePlan!==!1,L=new Map([...l.querySelectorAll(":scope > g")].map(_=>[_.dataset.space,_])),E="http://www.w3.org/2000/svg",h=c.filter(_=>a.plane?_.floor===a.plane:!_.floor&&f);for(const _ of h){const B=_.floor??_.space.id,Z=u(_).map(C);if(!Z.every(ie=>!!ie))continue;const[X,H,T]=Z;let ee=L.get(B);if(!ee){ee=document.createElementNS(E,"g"),ee.dataset.space=B;const ie=document.createElementNS(E,"image");if(ie.dataset.space=B,ie.setAttribute("width","1"),ie.setAttribute("height","1"),ie.setAttribute("preserveAspectRatio","none"),ie.setAttribute("aria-label",_.drawing.fileName),ie.setAttribute("href",_.drawing.imageUrl),ee.append(ie),l.append(ee),!_.floor&&_.space.boundary?.length){const re=document.createElementNS(E,"clipPath");re.id="clip-"+crypto.randomUUID(),re.append(document.createElementNS(E,"polygon")),ee.prepend(re),ee.setAttribute("clip-path","url(#"+re.id+")")}}const fe=ee.querySelector("image"),te=ee.querySelector("polygon");if(te){const ie=_.space.boundary.map(C);te.setAttribute("points",ie.every(re=>!!re)?ie.map(re=>re.x+","+re.y).join(" "):"")}L.delete(B),fe.setAttribute("transform","matrix("+[H.x-X.x,H.y-X.y,T.x-X.x,T.y-X.y,X.x,X.y].join(" ")+")"),fe.setAttribute("opacity",_.floor?"0.94":"0.68")}for(const _ of L.values())_.remove()}return{reference:r,paint:x,hasCalibratedSitePlan:w,sitePlanDrawing:d,fitPoints(C){return r.flatMap(f=>{const L=kn(C,f);return L?[tn(C,L)]:[]})}}}function uu(e){const t=e[0];if(!t)return;const a=e.filter(r=>r.crs===t.crs),n=a.map(r=>r.lng),s=a.map(r=>r.lat),l=(Math.max(...n)+Math.min(...n))/2,i=(Math.max(...s)+Math.min(...s))/2,c=Math.cos(i*Math.PI/180),d=Math.max(25e-5,(Math.max(...n)-Math.min(...n))*c/2,(Math.max(...s)-Math.min(...s))/2)*1.5,w=document.createElement("canvas");w.width=w.height=1024;const u=w.getContext("2d");u.fillStyle="#fafafa",u.fillRect(0,0,1024,1024),u.strokeStyle="#d9ddde";for(let r=0;r<=1024;r+=64)u.beginPath(),u.moveTo(r,0),u.lineTo(r,1024),u.moveTo(0,r),u.lineTo(1024,r),u.stroke();return{crs:t.crs,projection:"web-mercator",bounds:{west:l-d/c,east:l+d/c,north:i+d,south:i-d},imageUrl:w.toDataURL(),attribution:"项目坐标网",attributionUrl:""}}function mu(e,t,a,n,s,l,i=[],c){const d=t.length?qs(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",w=!!(c?.projectMode||d==="楼宇"),u=i.filter(g=>g.boundary&&g.boundary.length>=3&&g.boundary.every(V=>ln(V)&&an(V.crs))),r=t.filter(g=>{const V=ca(g);return V.location?.confirmed&&ln(V.location)&&an(V.location.crs)}),m=w?t.filter(g=>"building"in g&&g.editable&&!(g.building.location?.confirmed&&ln(g.building.location)&&an(g.building.location.crs))):[],v=(g,V,k)=>`<button type="button" data-map-tool="${g}" aria-label="${V}">${k}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${d}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <svg class="map-plan-layer" aria-label="已校准空间图纸"></svg><div class="map-gesture" tabindex="0" role="group" aria-label="${d}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="园区边界"></svg><div class="map-markers"></div><div class="sp-map-plane"></div>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${v("layer",w?"地图图层":"切换底图",Ce(w?"layers":"map"))}</div>
        <div role="group" aria-label="地图视角">${v("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${v("fit","显示全部"+d,Ce("scan"))}${v("in","放大",Ce("plus"))}${v("out","缩小",Ce("minus"))}</div>
    </div>
    <div class="map-layers-popover" role="dialog" aria-modal="false" aria-label="地图图层设置" hidden></div>
    <div class="map-unlocated-host" hidden></div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn pacom-btn--sm" data-map-retry hidden>重试</button><button type="button" class="pacom-btn pacom-btn--sm pacom-btn--primary" data-map-upload-siteplan hidden>上传总平面图</button></div><figcaption hidden></figcaption></figure>`;const j=e.querySelector("figure"),x=j.querySelector(".map-ground"),C=j.querySelector(".map-buildings"),f=j.querySelector(".map-gesture"),L=j.querySelector(".map-spaces"),E=u.map(g=>{const V=document.createElementNS("http://www.w3.org/2000/svg","polygon");return V.setAttribute("role","button"),V.setAttribute("aria-label",g.kind==="outdoor"?"园区边界":g.name),V.dataset.showSpace=g.id,g.kind==="outdoor"&&(V.dataset.openSitePlanBoundary="1"),V.style.display="none",V.addEventListener("keydown",k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),V.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),L.append(V),{space:g,shape:V,points:[]}}),h=j.querySelector(".map-markers"),_=j.querySelector(".catalog-map-tools"),B=j.querySelector(".map-layers-popover"),Z=j.querySelector(".map-unlocated-host"),X=j.querySelector("[role=status]"),H=j.querySelector("[data-map-retry]"),T=j.querySelector("[data-map-upload-siteplan]"),ee=j.querySelector("figcaption"),fe=new AbortController,te={signal:fe.signal};let ie,re,ge,$e,K=!0,J=!1,M=[],P=n.layer??"street",D=[],me,ze,Ke=0,be=l,ve=!1,Ge="",Te,W=!1;const U=pu(j,i,n,()=>{Ye(),s(),he(),$()},fe.signal),ne=[...u.flatMap(g=>g.boundary),...U.reference],Le=g=>j.querySelector(`[data-map-tool="${g}"]`);function Pe(){return{width:j.clientWidth,height:j.clientHeight,imageWidth:re?.naturalWidth??1,imageHeight:re?.naturalHeight??1,tilted:!J&&!n.plane&&!!n.view3d&&M.length>0}}function Ye(g=!1){clearTimeout(Ke);const V=ze;me?.remove(),me=void 0,ze=void 0,V?.setAttribute("aria-expanded","false"),g&&V?.isConnected&&V.focus({preventScroll:!0})}function oe(g=!1){ve&&(ve=!1,B.hidden=!0,Le("layer").setAttribute("aria-expanded","false"),g&&Le("layer").isConnected&&Le("layer").focus({preventScroll:!0}))}function Re(){if(!w)return;const g=ge?ge.layer??"street":P,V=n.showSitePlan!==!1,k=n.showBoundary!==!1,G=Yo(B);B.innerHTML=`<div class="map-layers-section"><span class="map-layers-heading">底图</span><div class="pacom-tabs map-layers-base" role="group" aria-label="底图类型"><button type="button" class="pacom-tab" data-layer-base="street" aria-pressed="${g==="street"}"${!a||ie?" disabled":""}>街道地图</button><button type="button" class="pacom-tab" data-layer-base="satellite" aria-pressed="${g==="satellite"}"${!a||ie?" disabled":""}>卫星影像</button></div></div><div class="map-layers-section"><span class="map-layers-heading">图层叠加</span><label class="map-layer-check${U.hasCalibratedSitePlan?"":" is-disabled"}"><input type="checkbox" data-toggle-site-plan ${V&&U.hasCalibratedSitePlan?"checked":""} ${U.hasCalibratedSitePlan?"":"disabled"}><span>项目总平面图</span>${U.hasCalibratedSitePlan?"":"<small>未配准</small>"}</label><label class="map-layer-check${u.length?"":" is-disabled"}"><input type="checkbox" data-toggle-boundary ${k&&u.length?"checked":""} ${u.length?"":"disabled"}><span>园区边界</span>${u.length?"":"<small>未绘制</small>"}</label></div>`+(c?.canEditSitePlan&&c.onOpenSitePlan?`<div class="map-layers-foot"><button type="button" class="map-layers-config-link" data-open-site-plan="1">配置总平面图 ${Ce("chevron-right",14)}</button></div>`:""),En(B,G)}function le(){if(!w||!c?.canEditBuildings||!c.onPinBuilding||!m.length||J||!ge){Z.hidden=!0,Z.innerHTML="",j.removeAttribute("data-pinning");return}if(Z.hidden=!1,!Ge){j.removeAttribute("data-pinning");const k=m.slice(0,2).map(G=>G.building.name).join("、")+(m.length>2?" 等":"");Z.innerHTML=`<div class="map-unlocated-pill" role="region" aria-label="未定位楼宇提示"><span class="pacom-dot pacom-dot--warning" aria-hidden="true"></span><span>${m.length} 栋楼宇未定位（${o(k)}）</span><button type="button" class="pacom-btn pacom-btn--sm pacom-btn--primary" data-start-pin-building>地图标注</button></div>`;return}j.setAttribute("data-pinning","1");const g=m.find(k=>k.building.id===Ge)??m[0];Ge=g.building.id;const V=m.length>1?`<select class="pacom-select map-pin-select" data-pin-building-select aria-label="选择待定位楼宇">${m.map(k=>`<option value="${o(k.building.id)}"${k.building.id===Ge?" selected":""}>${o(k.building.name)}</option>`).join("")}</select>`:`<strong>${o(g.building.name)}</strong>`;Z.innerHTML=`<div class="map-unlocated-pill is-pinning" role="region" aria-label="楼宇地图标注"><span>点击地图标注 ${V} 位置</span><button type="button" class="pacom-btn pacom-btn--sm pacom-btn--primary" data-save-pin-building${!Te||W?" disabled":""}>${W?"保存中…":"保存位置"}</button><button type="button" class="pacom-btn pacom-btn--sm" data-cancel-pin-building${W?" disabled":""}>取消</button></div>`}function De(){if(!me||!ze)return;const g=j.getBoundingClientRect(),V=ze.getBoundingClientRect(),k=Math.min(g.width-me.offsetWidth-8,Math.max(8,V.left-g.left+V.width/2-me.offsetWidth/2)),G=V.top-g.top-me.offsetHeight-5;me.style.left=Math.max(8,k)+"px",me.style.top=Math.max(8,Math.min(g.height-me.offsetHeight-26,G>=8?G:V.bottom-g.top+5))+"px"}function qe(g,V,k=!1){if(!Ge){ze!==g&&Ye(),clearTimeout(Ke),ze=g,g.setAttribute("aria-expanded","true"),me||(me=document.createElement("aside"),me.className="catalog-popup",me.setAttribute("aria-label",d+"摘要"),j.append(me),me.onpointerenter=()=>clearTimeout(Ke),me.onpointerleave=G=>{G.pointerType==="mouse"&&Oe()}),me.innerHTML=(V.length===1?Zl(V[0],"map"):"<h4>同一位置的"+d+"</h4>"+V.map(ca).map(G=>`<button type="button" data-map-choice="${o(G.id)}">${o(G.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${d}摘要">${Ce("x",14)}</button>`,me.querySelector(".map-close").onclick=()=>Ye(!0);for(const G of me.querySelectorAll("[data-map-choice]"))G.onclick=()=>{const se=V.find(ce=>ca(ce).id===G.dataset.mapChoice);se&&qe(g,[se],!0)};De(),k&&me.querySelector("button")?.focus({preventScroll:!0})}}function Oe(){clearTimeout(Ke),Ke=window.setTimeout(()=>{!me?.matches(":hover,:focus-within")&&!ze?.matches(":hover,:focus-visible")&&!me?.querySelector(":popover-open")&&Ye()},220)}function $(){if(!re)return;const g=Pe();if(!g.width||!g.height)return;const V=j.getBoundingClientRect();if(K||!$e){const ce=D.find(nt=>!nt.pin.hidden)?.pin.offsetWidth||44,we=V.right-_.getBoundingClientRect().left+ce/2+4,_e=J?[{x:0,y:0},{x:g.imageWidth,y:g.imageHeight}]:[...D.map(nt=>nt.point),...E.flatMap(nt=>nt.points),...ge?U.fitPoints(ge).map(nt=>({x:nt.x*g.imageWidth,y:nt.y*g.imageHeight})):[]];$e=lu(g,_e,we)}else $e=Vo(g,$e);const k=$e;if(ge&&!J){cu(C,M,g,k),U.paint(we=>{const _e=kn(ge,we);if(!_e)return;const nt=tn(ge,_e);return Oo(g,k,{x:nt.x*g.imageWidth,y:nt.y*g.imageHeight})});const ce=n.showBoundary!==!1;L.style.display=ce?"":"none";for(const{shape:we,points:_e}of E)_e.length&&we.setAttribute("points",_e.map(nt=>{const dt=Oo(g,k,nt);return dt.x+","+dt.y}).join(" "))}x.style.transform=g.tilted?"rotateX(38deg)":"none",re.style.width=g.imageWidth*k.scale+"px",re.style.height=g.imageHeight*k.scale+"px",re.style.left=g.width/2-k.x*k.scale+"px",re.style.top=g.height/2-k.y*k.scale+"px";const G=[...j.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption,.sp-map-plane,.map-unlocated-pill")].filter(ce=>!ce.hasAttribute("hidden")).map(ce=>ce.getBoundingClientRect());for(const ce of D){const{x:we,y:_e}=Oo(g,k,ce.point),nt=ce.pin;nt.style.left=we+"px",nt.style.top=_e+"px",nt.hidden=we<0||_e<0||we>g.width||_e>g.height,nt.hidden||G.push(nt.getBoundingClientRect())}const se=h.querySelector(".map-marker.is-draft");if(se&&Te){const{x:ce,y:we}=Oo(g,k,Te.imagePt);se.style.left=ce+"px",se.style.top=we+"px",se.hidden=ce<0||we<0||ce>g.width||we>g.height}for(const{pin:ce}of D){const we=ce.querySelector(".map-marker-name");if(we.hidden=ce.hidden,we.hidden)continue;let _e=!1;for(const nt of["right","left","above","below"]){we.dataset.side=nt;const dt=we.getBoundingClientRect();if(dt.left>=V.left+3&&dt.right<=V.right-3&&dt.top>=V.top+3&&dt.bottom<=V.bottom-3&&!G.some(mt=>dt.left<mt.right&&dt.right>mt.left&&dt.top<mt.bottom&&dt.bottom>mt.top)){G.push(dt),_e=!0;break}}we.hidden=!_e}ze?.hidden?Ye():De(),Le("in").disabled=Vo(g,{...k,scale:k.scale*1.4}).scale-k.scale<1e-5,Le("out").disabled=k.scale-Vo(g,{...k,scale:k.scale/1.4}).scale<1e-5}function z(){if(D=[],h.replaceChildren(),!ge||!re||J)return;for(const V of E){const k=V.space.boundary.map(G=>kn(ge,G));V.points=k.every(G=>G&&Ta(ge,G))?k.map(G=>{const se=tn(ge,G);return{x:se.x*re.naturalWidth,y:se.y*re.naturalHeight}}):[],V.shape.style.display=V.points.length?"":"none",V.shape.setAttribute("tabindex",V.points.length?"0":"-1")}const g=new Map;for(const V of r){const k=kn(ge,ca(V).location);if(!k||!Ta(ge,k))continue;const G=k.lng+","+k.lat,se=g.get(G);se?se.items.push(V):g.set(G,{items:[V],point:tn(ge,k)})}for(const{items:V,point:k}of g.values()){const G=ca(V[0]),se=document.createElement("button");se.type="button",se.className="map-marker",se.dataset.pin=G.id,se.setAttribute("aria-expanded","false"),se.setAttribute("aria-label","查看"+V.map(ce=>ca(ce).name).join("、")+"的"+d+"摘要"),se.innerHTML=Ce("map-pin",20)+`<span class="map-marker-name">${o(V.length===1?G.name:V.length+" 个"+d)}</span>`,se.onpointerenter=ce=>{ce.pointerType==="mouse"&&se!==ze&&!me?.matches(":focus-within")&&qe(se,V)},se.onpointerleave=ce=>{ce.pointerType==="mouse"&&Oe()},se.onclick=ce=>qe(se,V,ce.detail===0),D.push({items:V,pin:se,point:{x:k.x*re.naturalWidth,y:k.y*re.naturalHeight}}),h.append(se)}if(Te&&Ge){const V=m.find(G=>G.building.id===Ge),k=document.createElement("span");k.className="map-marker is-draft",k.setAttribute("aria-hidden","true"),k.innerHTML=Ce("map-pin",20)+`<span class="map-marker-name" data-side="right">${o(V?.building.name??"待保存位置")}</span>`,h.append(k)}}function he(){const g=Le("layer"),V=ge?ge.layer??"street":P,k=V==="satellite";if(w)g.setAttribute("aria-label","地图图层"),g.setAttribute("aria-haspopup","dialog"),g.setAttribute("aria-expanded",String(ve)),g.setAttribute("aria-disabled","false"),ve&&Re();else{const ce=k?"卫星影像":"标准地图",we=k?"标准地图":"卫星影像",_e=ge?`当前${ce}，切换到${we}`:`${ce}${ie?"加载中":"未加载"}，切换到${we}`;g.dataset.layer!==V&&(g.innerHTML=Ce(k?"satellite":"map"),g.dataset.layer=V),g.setAttribute("aria-label",_e),g.setAttribute("aria-disabled",String(!!ie||!a||!r.length&&!u.length&&!U.reference.length))}const G=Le("camera"),se=!J&&!n.plane&&!!n.view3d&&M.length>0;G.textContent=se?"3D":"2D",G.setAttribute("aria-label",se?"当前 3D，切换到 2D":M.length?"当前 2D，切换到 3D":"地图视角 2D"),G.setAttribute("aria-disabled",String(J||!!n.plane||!M.length)),G.disabled=!re}async function R(g){const V=U.sitePlanDrawing;if(!V||fe.signal.aborted||g?.aborted)return!1;const k=new Image;return k.alt="项目总平面图",k.draggable=!1,k.src=V.imageUrl,await k.decode(),fe.signal.aborted||g?.aborted?!1:(re=k,ge=void 0,J=!0,M=[],x.replaceChildren(k),ee.hidden=!1,ee.textContent="项目总平面图 · 2D 底图模式",K=!0,D=[],h.replaceChildren(),he(),le(),$(),Le("fit").disabled=!1,X.textContent="",!0)}async function de(g=P){ie?.abort();const V=ie=new AbortController;P=g,J=!1;const k=r.find(we=>ca(we).id===n.selectedId)??r[0],G=c?.project??(t[0]&&"project"in t[0]?t[0].project:void 0),se=w?G?.location:void 0;Ye(),H.hidden=!0,T.hidden=!0,re||(Le("in").disabled=Le("out").disabled=Le("fit").disabled=!0),he();const ce=!!(k||ne.length||se?.confirmed&&ln(se));if(!a&&!ne.length||!ce){if(ie=void 0,w&&U.sitePlanDrawing){try{if(await R(V.signal))return}catch{}if(fe.signal.aborted||V.signal.aborted)return}he(),X.textContent=r.length||u.length?"地图服务暂不可用，可在卡片或列表中查看。":w?"当前项目尚无地图坐标。可在项目资料设置坐标或上传总平面图。":"当前"+d+"没有已确认的可用位置。",w&&c?.canEditSitePlan&&c.onOpenSitePlan&&(T.hidden=!1);return}X.textContent="正在读取地图…";try{const we=k?ca(k).location:u[0]?.boundary?.[0]??U.reference[0]??se,_e=[...r.map(zt=>ca(zt).location),...ne,...se?.confirmed?[se]:[]],nt=_e.filter(zt=>zt.crs===we.crs),dt=nt.map(zt=>zt.lng),mt=nt.map(zt=>zt.lat),ht={west:Math.min(...dt),east:Math.max(...dt),south:Math.min(...mt),north:Math.max(...mt)};let et,Gt=!1;try{if(!a)throw Error("缺少底图服务");et=await a.frame({province:k?.project.province??G?.province,city:k?.project.city??G?.city,center:we,bounds:ht,referencePoints:_e,purpose:"directory",layer:g},V.signal)}catch(zt){if(V.signal.aborted||re||a&&g==="satellite")throw zt;const Ca=uu(ne);if(!Ca){if(w&&U.sitePlanDrawing&&await R(V.signal))return;throw zt}et=Ca,Gt=!0}if(V.signal.aborted)return;if(!Gt&&(et.layer??"street")!==g)throw Error("服务返回的图层与所选图层不符。");const Dt=new Image;if(Dt.alt=g==="satellite"?"项目卫星影像":"项目标准地图",Dt.draggable=!1,Dt.src=Gt?et.imageUrl:Ai(et),Gt&&(Dt.alt="项目坐标网"),await Dt.decode(),V.signal.aborted)return;const Xt=ge,gt=re,St=$e,da=ru(et,Dt.naturalWidth,Dt.naturalHeight,t);if(re=Dt,ge=et,M=da,x.replaceChildren(Dt),Gt?(ee.hidden=!1,ee.textContent="项目坐标网 · 地理底图未加载"):Mi(ee,et),n.view3d&&!M.length&&(n.view3d=!1),n.layer=g,s(),Ye(),D=[],h.replaceChildren(),!K&&Xt&&gt&&St&&Xt.crs===et.crs){const zt=tn(et,Bn(Xt,{x:St.x/gt.naturalWidth,y:St.y/gt.naturalHeight}));$e={x:zt.x*Dt.naturalWidth,y:zt.y*Dt.naturalHeight,scale:St.scale*gt.naturalWidth/Dt.naturalWidth*(et.bounds.east-et.bounds.west)/(Xt.bounds.east-Xt.bounds.west)}}else K=!0;z(),he(),le(),$(),Le("fit").disabled=!1;const Ot=D.reduce((zt,Ca)=>zt+Ca.items.length,0),ja=Ot===t.length?"显示全部"+d:"复位当前地图";if(Le("fit").setAttribute("aria-label",ja),X.textContent=w&&m.length&&c?.canEditBuildings||Ot===t.length?"":`此图显示 ${Ot} / ${t.length} 个${d}。其余${d}可在卡片或列表中查看。`,be){const{selector:zt,markerId:Ca}=be,Ia=j.querySelector(zt),wa=Ia?.getClientRects().length?Ia:D.find(Ea=>Ea.items.some(ma=>ca(ma).id===Ca))?.pin;wa?.getClientRects().length&&wa.focus({preventScroll:!0}),be=void 0}}catch{if(V.signal.aborted)return;const we=g==="satellite"?"卫星影像":"标准地图";X.textContent=we+"暂不可用。"+(re?"已保留当前底图。":"可重试、切换底图或上传总平面图。"),H.hidden=!1,!re&&w&&c?.canEditSitePlan&&c.onOpenSitePlan&&(T.hidden=!1)}finally{ie===V&&!V.signal.aborted&&(ie=void 0,he())}}function Fe(g){$e&&($e.scale*=g,K=!1,$())}j.addEventListener("click",g=>{const V=g.target,k=V.closest("[data-open-site-plan],[data-map-upload-siteplan],[data-open-site-plan-boundary]");if(k){g.stopPropagation();const ce=k.hasAttribute("data-open-site-plan")?Le("layer"):k;oe(),c?.onOpenSitePlan?.(ce);return}const G=V.closest("[data-layer-base]");if(G&&!ie&&a){const ce=G.dataset.layerBase==="satellite"?"satellite":"street",we=ge?ge.layer??"street":P;ce!==we&&de(ce);return}if(V.closest("[data-start-pin-building]")){Ge=m[0]?.building.id??"",Te=void 0,Ye(),oe(),le();return}if(V.closest("[data-cancel-pin-building]")){Ge="",Te=void 0,z(),le(),$();return}if(V.closest("[data-save-pin-building]")){if(!Ge||!Te||W||!c?.onPinBuilding)return;W=!0,le();const ce={...Te.geo,source:"map",confirmed:!0,confirmedAt:new Date().toISOString()};c.onPinBuilding(Ge,ce).catch(we=>{fe.signal.aborted||(W=!1,X.textContent=we instanceof Error&&we.message?we.message:"保存楼宇位置失败，请重试。",le())});return}const se=V.closest("[data-map-tool]")?.dataset.mapTool;if(se==="layer"){if(w){ve=!ve,B.hidden=!ve,Le("layer").setAttribute("aria-expanded",String(ve)),ve&&(Re(),g.detail===0&&B.querySelector("button:not(:disabled), input:not(:disabled)")?.focus({preventScroll:!0}));return}if(!ie&&a&&(r.length||u.length||U.reference.length)){const ce=ge?ge.layer??"street":P;de(ce==="street"?"satellite":"street")}return}se==="camera"&&re&&M.length&&!n.plane&&!J&&(n.view3d=!n.view3d,s(),he(),$()),(se==="in"||se==="out")&&Fe(se==="in"?1.35:1/1.35),se==="fit"&&(K=!0,$())},te),B.addEventListener("change",g=>{const V=g.target;V.matches("[data-toggle-site-plan]")?(n.showSitePlan=V.checked,s(),$()):V.matches("[data-toggle-boundary]")&&(n.showBoundary=V.checked,s(),$())},te),Z.addEventListener("change",g=>{const V=g.target;V.matches("[data-pin-building-select]")&&(Ge=V.value,z(),le(),$())},te),j.ownerDocument.addEventListener("pointerdown",g=>{ve&&!B.contains(g.target)&&!Le("layer").contains(g.target)&&oe()},te),H.onclick=()=>void de();for(const g of j.querySelectorAll("[data-map-tool]"))g.onpointerenter=g.onfocus=()=>{delete g.dataset.tipDismissed};j.addEventListener("keydown",g=>{if(g.key==="Escape"){const V=j.querySelector("[data-map-tool]:hover"),k=j.querySelector("[data-map-tool]:focus-visible");if(V&&(V.dataset.tipDismissed=""),k&&(k.dataset.tipDismissed=""),ve){g.stopPropagation(),g.preventDefault(),oe(!0);return}if(Ge&&!W){g.stopPropagation(),g.preventDefault(),Ge="",Te=void 0,z(),le(),$();return}}g.key==="Escape"&&me&&(g.stopPropagation(),g.preventDefault(),Ye(!0))},te),f.onkeydown=g=>{if(!$e)return;if(g.key==="+"||g.key==="="||g.key==="-"){g.preventDefault(),Fe(g.key==="-"?1/1.35:1.35);return}const V=70/$e.scale,k={ArrowUp:[0,-V],ArrowDown:[0,V],ArrowLeft:[-V,0],ArrowRight:[V,0]}[g.key];k&&(g.preventDefault(),$e.x+=k[0],$e.y+=k[1],K=!1,$())};let tt;const at=g=>{const V=f.getBoundingClientRect();return Pl(Pe(),g.clientX-V.left-V.width/2,g.clientY-V.top-V.height/2)};f.onpointerdown=g=>{g.button!==0||!$e||(Ye(),tt={id:g.pointerId,at:at(g),startX:g.clientX,startY:g.clientY,camera:{...$e}},f.setPointerCapture(g.pointerId))},f.onpointermove=g=>{if(!tt||g.pointerId!==tt.id)return;const V=at(g),k=tt.camera;Math.hypot(g.clientX-tt.startX,g.clientY-tt.startY)>3&&(K=!1,$e={...k,x:k.x+(tt.at.x-V.x)/k.scale,y:k.y+(tt.at.y-V.y)/k.scale},$())},f.onpointerup=g=>{if(!tt||g.pointerId!==tt.id)return;const V=Math.hypot(g.clientX-tt.startX,g.clientY-tt.startY)>4;if(tt=void 0,!V&&Ge&&ge&&re&&$e){const k=at(g),G=$e.x+k.x/$e.scale,se=$e.y+k.y/$e.scale,ce={x:G/re.naturalWidth,y:se/re.naturalHeight};if(ce.x>=0&&ce.x<=1&&ce.y>=0&&ce.y<=1){const we=Bn(ge,ce);ln(we)&&(Te={geo:we,imagePt:{x:G,y:se}},z(),le(),$())}}},f.onlostpointercapture=()=>{tt=void 0};const pt=new ResizeObserver($);return pt.observe(j),de(),()=>{ie?.abort(),fe.abort(),pt.disconnect(),Ye()}}function fu(e){return e.filter(t=>t.kind==="shared-underground"&&(t.relatedBuildingIds.length!==1||t.floors.length===0)).sort((t,a)=>t.name.localeCompare(a.name,"zh-CN",{numeric:!0}))}function Gc(e){return e.floors.map(t=>`<button type="button" class="space-level-link" data-drill-space="${o(e.id)}" data-drill-space-floor="${o(t.id)}">${o(t.name)}</button>`).join("")}function Zc(e,t,a){const n=o(`space-menu-${t}-${e.id}`);return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(e.id)}" aria-label="${o(e.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${n}"><span class="pd-more-face">${Ce("more-horizontal")}</span></button><div class="pd-menu" id="${n}" tabindex="-1" popover="manual" role="menu" aria-label="${o(e.name)}的操作"><button type="button" role="menuitem" tabindex="-1" data-inspect-space="${o(e.id)}">${Ce("eye")}<span>查看空间资料</span></button>`+(a?`<button type="button" role="menuitem" tabindex="-1" data-edit-space="${o(e.id)}">${Ce("pencil-line")}<span>编辑名称与连通</span></button>`:"")+"</div></div>"}function Kc(e,t){const a=e.floors.filter(n=>!Ei(n)?.imageUrl).length;return e.floors.length?a>0?{label:`缺 ${a} 层底图`,badge:"pacom-badge--warning",missingCount:a}:{label:"已就绪",badge:"pacom-badge--online",missingCount:0}:{label:t?"暂无可见楼层":"暂无楼层",badge:"pacom-badge--neutral",missingCount:0}}function gu(e){if(e.pendingReviewCount>0)return'<span class="pacom-badge pacom-badge--warning">待复核</span>';const t=Bc(e);return t.length?`<span class="pacom-badge pacom-badge--warning">${o(t.join(" · "))}</span>`:'<span class="pacom-badge pacom-badge--online">已就绪</span>'}function vu(e,t,a,n){const s=e.floors.map(r=>Ei(r)).find(r=>r?.imageUrl),l=e.relatedBuildingIds.map(r=>t.get(r)).filter(r=>!!r),i=e.floors.map(r=>r.name),c=i.length?`${i.length}（${i.join("、")}）`:a?"暂无可见楼层":"暂无楼层",d=l.length?l.join("、"):a?"暂无可见楼宇":"独立地下空间（不关联楼宇）",w=Kc(e,a),u=s?.imageUrl?`<img src="${o(s.imageUrl)}" alt="" data-crop-blueprint>`:`<span class="pd-placeholder-mark" aria-hidden="true">${Ce("layers",20)}<span class="pd-missing-caption">暂无底图</span></span>`;return`<article class="pd-card pd-ug-card" aria-label="${o(e.name)}"><button type="button" class="pd-ug-thumb${s?.imageUrl?"":" is-placeholder"}" tabindex="-1" data-drill-space="${o(e.id)}" aria-label="打开${o(e.name)}">${u}</button><div class="pd-summary-body"><header class="pd-title-row"><h3 class="pd-project-title"><button type="button" class="pd-title-link" data-drill-space="${o(e.id)}">${o(e.name)}</button></h3>${Zc(e,"card",n)}</header><p class="space-kind-caption">地下空间${e.usage?" · "+o(e.usage):""}</p><dl class="pd-project-facts"><div class="pd-fact"><dt>${a?"可见楼层":"楼层"}</dt><dd class="${i.length?"":"is-missing"}">${o(c)}</dd></div><div class="pd-fact"><dt>连通</dt><dd class="${l.length?"":"is-missing"}">${o(d)}</dd></div></dl>`+(e.floors.length?`<div class="pd-space-links pd-ug-chips">${Gc(e)}</div>`:"")+(w.missingCount>0?`<p class="pd-card-hints"><span class="pacom-dot pacom-dot--offline" aria-hidden="true"></span><span>${o(w.label)}</span></p>`:"")+"</div></article>"}function bu(e,t,a,n,s){const l=e.filter(v=>"building"in v),i=fu(t),c=n?"可见楼宇":"楼宇",d=new Map(l.map(v=>[v.building.id,v.building.name]));if(!a){const v=l.map(x=>`<article class="pd-card" aria-label="${o(x.building.name)}">${Zl(x,"card")}</article>`).join(""),j=i.map(x=>vu(x,d,n,!!s?.canEditSpace?.(x.id))).join("");return'<div class="space-directory">'+(v?`<section class="space-buildings" aria-label="${c}"><h3 class="catalog-section">${c}<span class="catalog-badge">${l.length}</span></h3><div class="space-card-grid">${v}</div></section>`:"")+(j?`<section class="pd-spaces" aria-label="地下空间"><h3 class="catalog-section">地下空间<span class="catalog-badge">${i.length}</span></h3><div class="ug-card-grid">${j}</div></section>`:"")+"</div>"}const w=l.map(v=>{const j=v.building;return`<tr><td><span class="space-list-name">${`${ki(v,!0)}<span>${Gl(v,"pd-row-name")}</span>`}</span></td><td>${o(j.usage||"未填写")}</td><td>${o(v.floors)}</td><td>${o(Is(j))}</td><td>${gu(v)}</td><td>${xi(v,"list")}</td></tr>`}).join(""),u=i.map(v=>{const j=v.floors.map(B=>Ei(B)).find(B=>B?.imageUrl),C=`${j?.imageUrl?`<span class="pd-thumb pd-ug-list-thumb"><img alt="" src="${o(j.imageUrl)}" data-crop-blueprint></span>`:`<span class="space-list-symbol">${Ce("layers",16)}</span>`}<span><button type="button" class="pd-row-name" data-drill-space="${o(v.id)}">${o(v.name)}</button></span>`,f=Gc(v)||(n?"暂无可见楼层":"暂无楼层"),L=v.relatedBuildingIds.map(B=>d.get(B)).filter(B=>!!B),E=L.length?L.join("、"):n?"暂无可见楼宇":"独立",h=Kc(v,n),_=!!s?.canEditSpace?.(v.id);return`<tr><td><span class="space-list-name">${C}</span></td><td>${o(v.usage||"未填写")}</td><td><span class="pd-space-links">${f}</span></td><td>${o(E)}</td><td><span class="pacom-badge ${h.badge}">${o(h.label)}</span></td><td>${Zc(v,"list",_)}</td></tr>`}).join(""),r=l.length?`<section class="space-list-section" aria-label="${c}"><h3 class="catalog-section">${c}<span class="catalog-badge">${l.length}</span></h3><div class="pd-tablebox"><table class="pd-table space-list space-list--buildings" aria-label="${c}列表"><colgroup><col class="col-space-name"><col class="col-space-usage"><col class="col-space-floors"><col class="col-space-meta"><col class="col-space-status"><col class="col-space-more"></colgroup><thead><tr><th scope="col">名称</th><th scope="col">用途</th><th scope="col">${n?"可见楼层":"楼层"}</th><th scope="col">建筑面积</th><th scope="col">状态</th><th scope="col" aria-label="操作"></th></tr></thead><tbody>${w}</tbody></table></div></section>`:"",m=i.length?`<section class="space-list-section" aria-label="地下空间"><h3 class="catalog-section">地下空间<span class="catalog-badge">${i.length}</span></h3><div class="pd-tablebox"><table class="pd-table space-list space-list--underground" aria-label="地下空间列表"><colgroup><col class="col-space-name"><col class="col-space-usage"><col class="col-space-floors"><col class="col-space-meta"><col class="col-space-status"><col class="col-space-more"></colgroup><thead><tr><th scope="col">名称</th><th scope="col">用途</th><th scope="col">${n?"可见楼层":"楼层"}</th><th scope="col">连通楼宇</th><th scope="col">状态</th><th scope="col" aria-label="操作"></th></tr></thead><tbody>${u}</tbody></table></div></section>`:"";return`<div class="space-directory space-directory--list">${r}${m}</div>`}function _r(e){if(!e.naturalWidth||!e.naturalHeight)return;const t=e.parentElement;if(!t)return;const a=Ul(e);if(a.left===0&&a.top===0&&a.right===1&&a.bottom===1)return;const n=e.naturalWidth/e.naturalHeight,s=Math.max(.05,a.right-a.left),l=Math.max(.05,a.bottom-a.top);t.style.setProperty("--ug-crop-w",`min(${(92/s).toFixed(2)}cqw, ${(92*n/l).toFixed(2)}cqh)`),t.style.setProperty("--ug-crop-x",`${(-50*(a.left+a.right)).toFixed(2)}%`),t.style.setProperty("--ug-crop-y",`${(-50*(a.top+a.bottom)).toFixed(2)}%`),t.setAttribute("data-cropped","1")}function hu(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),c=[...i.querySelectorAll("[data-directory-mode]")],d=new AbortController,w={signal:d.signal},u=Fl(t);let r;const m=new Map(a.map(x=>[ca(x).id,x]));function v(){t.querySelectorAll("img[data-crop-blueprint]").forEach(x=>{x.complete&&x.naturalWidth?_r(x):x.addEventListener("load",()=>_r(x),{once:!0,signal:d.signal})})}function j(){r?.(),r=void 0,u.close();const x=c.find(L=>L.dataset.directoryMode===n.mode)??c[0],C=Yo(i.parentElement);for(const L of c)L.setAttribute("aria-selected",String(L===x)),L.tabIndex=L===x?0:-1;En(i.parentElement,C),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",x.id);const f=(l.spaces??[]).filter(L=>L.kind==="shared-underground"&&(L.relatedBuildingIds.length!==1||L.floors.length===0)).length;if(!a.length&&l.empty&&!f)t.innerHTML=l.empty;else if(n.mode==="map")r=mu(t,a,s,n,l.remember,l.focusTarget,l.spaces,{project:l.project,projectMode:l.spaces!==void 0,canEditSitePlan:l.canEditSitePlan,canEditBuildings:l.canEditBuildings,onOpenSitePlan:l.onOpenSitePlan,onPinBuilding:l.onPinBuilding}),l.focusTarget=void 0;else if(l.spaces!==void 0)t.innerHTML=bu(a,l.spaces,n.mode==="list",!!l.partial,{canEditSpace:l.canEditSpace}),v();else if(n.mode==="list"){const[L,E]=n.sort.split("-");t.innerHTML=zp(a,L==="count"?"count":"name",E!=="desc")}else t.innerHTML=Op(a)}for(const x of c){const C=()=>{delete x.dataset.tipDismissed,x.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};x.addEventListener("pointerenter",C,w),x.addEventListener("focus",C,w),x.addEventListener("click",()=>{const f=x.dataset.directoryMode;n.mode!==f&&(n.mode=f,l.remember(),j())},w)}return i.ownerDocument.addEventListener("keydown",x=>{if(x.key==="Escape")for(const C of c)C.matches(":hover,:focus-visible")&&(C.dataset.tipDismissed="")},w),t.addEventListener("click",x=>{const C=x.target.closest("button");if(!C)return;const f=C.dataset.sort;if(f){const E=n.sort===f+"-asc"||f==="name"&&n.sort==="default";n.sort=f+(E?"-desc":"-asc"),l.remember(),j(),t.querySelector('[data-sort="'+f+'"]')?.focus({preventScroll:!0});return}if(C.dataset.drillSpace){l.openSpace?.(C.dataset.drillSpace,C.dataset.drillSpaceFloor||void 0);return}if(C.dataset.inspectSpace){const E=C.dataset.inspectSpace;l.inspectSpace?.(E,`#catalog-panel [data-project-more="${CSS.escape(E)}"]`);return}if(C.dataset.editSpace){const E=C.dataset.editSpace;l.editSpace?.(E,`#catalog-panel [data-project-more="${CSS.escape(E)}"]`);return}const L=C.dataset.openProject??C.dataset.drillBuilding??C.dataset.catalogImage??C.dataset.viewCatalogProject??C.dataset.viewCatalogBuilding??C.dataset.editCatalogProject??C.dataset.editCatalogBuilding;if(!(!L||!m.has(L)))if(n.selectedId=L,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),C.hasAttribute("data-edit-catalog-project")||C.hasAttribute("data-edit-catalog-building")){if(!m.get(L).editable)return;const E=CSS.escape(L),h=n.mode==="map"?`[data-pin="${E}"]`:`#catalog-panel [data-project-more="${E}"]`;l.edit(L,h)}else if(C.hasAttribute("data-view-catalog-project")||C.hasAttribute("data-view-catalog-building")){const E=CSS.escape(L),h=n.mode==="map"?'[data-pin="'+E+'"]':'#catalog-panel [data-project-more="'+E+'"]';l.inspect(L,h)}else l.open(L)},w),t.addEventListener("error",x=>{if(!(x.target instanceof HTMLImageElement))return;const C=x.target.closest(".pd-cover,.pd-thumb"),f=C?.querySelector("template");C&&f&&(C.classList.add("is-placeholder"),C.replaceChildren(f.content.cloneNode(!0)))},{...w,capture:!0}),j(),()=>{d.abort(),u.dispose(),r?.()}}function Yc(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",c=a?"更换图片":"选择图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop reg-project-image${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Ce("upload",16)}<span data-upload-caption>${c}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${c}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>移除图片</button></div></div>`}function Xc(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const d=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(d)},s.onclick=d=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!d.target.closest("label,button,input")&&n.click()};let i=0;const c=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=d=>{!d.dataTransfer?.types.includes("Files")||t()||(d.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=d=>{d.dataTransfer?.types.includes("Files")&&(d.preventDefault(),d.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&c()},s.ondrop=d=>{d.preventDefault(),c(),t()||a(d.dataTransfer?.files[0])}}function Jc(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Qc=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,On='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',Nn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',yu='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',$n='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',No='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',ws='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',$u='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',wu='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Pr='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Dr='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',Br='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Es=Ce("x",16),ed=Ce("check",14),Su="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",td=Su.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Tr(e){return td.find(([t])=>t===e)?.[1]??[]}const xu=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function sn(e){return Array.from(String(e??"")).length}function Ut(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Uo(e){const t=Ut(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(c=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(c));return l&&i}function Fi(e){const t=Ut(e);if(!t)return"";if(t.includes("@"))return Uo(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=xu.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function wn(e){const t=Ut(e);if(!t)return"请输入有效的手机号码";const a=Fi(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function ui(e){const t=Ut(e);if(!t)return"请输入电子邮箱或手机号码";const a=Fi(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function Tn(e){const t=Ut(e);if(!t)return"";if(t.includes("@"))return Uo(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:Fi(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Rr(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function zr(e){const t=Ut(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Dl=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],ku="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Bl(e){if(!e)return"请设置密码";const t=sn(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>ku.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function ad(){return"https://docs.pacom.cn".trim()}function Or(){const e=ad(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function nd(){const e=ad();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function od(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Es}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${$u}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${ws}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${wu}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function zo(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${yu}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function sd(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,c=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const d=u=>{s.style.height=`${Math.max(c,Math.round(i+u.clientY-l))}px`},w=()=>{t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",w),t.removeEventListener("pointercancel",w)};t.addEventListener("pointermove",d),t.addEventListener("pointerup",w),t.addEventListener("pointercancel",w)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function id(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function ld(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${ed}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${ws}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function rd(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(d=>!d.closest("[hidden]")&&d.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],c=document.activeElement;n.shiftKey?(!c||c===l||!e.contains(c))&&(n.preventDefault(),i.focus()):(!c||c===i||!e.contains(c))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function ju(e){const t=e.manual??us(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,c)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(c)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary><span data-position-text></span><span>坐标详情 ${Ce("chevron-down",14)}</span></summary>
    <div class="reg-region">
      ${n("经度","pLng",180,t.lng)}
      ${n("纬度","pLat",90,t.lat)}
    </div>
    <div class="reg-coordinate-source">
      <span data-crs-record>坐标系 <span data-crs-name></span> <button type="button" class="reg-text-action" data-change-crs aria-label="更改坐标系">更改</button></span>
      <label data-crs-field>坐标系 <select name="pCrs" class="pacom-select"><option value="">选择坐标系</option>
        ${a.map(s=>`<option value="${s}" ${t.crs===s?"selected":""}>${Go(s)}</option>`).join("")}</select></label>
      <button type="button" class="reg-text-action" data-map-address-only>移除地图位置</button>
    </div>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function Iu(e,t,a){const n=e.querySelector("[data-manual-position]"),s=E=>n.querySelector(`[name="${E}"]`),l=s("pLng"),i=s("pLat"),c=s("pConfirmLocation"),d=n.querySelector("[name=pCrs]"),w=n.querySelector("[data-manual-confirm]"),u=n.querySelector("[data-coordinate-error]"),r=n.querySelector("[data-reset-coordinates]"),m=n.querySelector("[data-crs-record]"),v=n.querySelector("[data-crs-name]"),j=n.querySelector("[data-crs-field]"),x=n.querySelector("[data-map-address-only]");function C(){const E=us(t.position.location);t.manual={...E,open:n.open},l.value=E.lng,i.value=E.lat,d.value=E.crs,c.checked=!1}function f(){n.hidden=t.position.open;const E=t.manual,h=E&&Al(E,t.position.location),_=!!E?.editCrs||!!h?.changed||!an(t.position.location?.crs);m.hidden=_,j.hidden=!_,v.textContent=Go(t.position.location?.crs),x.hidden=!t.position.location&&!E?.lng&&!E?.lat,r.hidden=!h?.changed,w.hidden=!(h?.changed&&h.valid),w.parentElement.hidden=w.hidden&&r.hidden,c.checked=!w.hidden&&!!E?.confirmed,w.querySelector("span").textContent=h?.point?"确认使用这组坐标":"确认清除项目坐标",u.hidden=!h?.changed||h.valid,u.textContent=!E?.crs&&E?.lng&&E.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const L=E=>{t.manual||(t.manual=us(t.position.location));const h=t.manual;(h.lng!==l.value||h.lat!==i.value||h.crs!==d.value)&&(h.confirmed=!1),Object.assign(h,{lng:l.value,lat:i.value,crs:d.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),E.target===c&&(h.confirmed=c.checked),f()};return n.addEventListener("input",L),n.addEventListener("change",L),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=us(t.position.location)).editCrs=!0,f(),d.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=us(t.position.location)).open=n.open)}),r.onclick=()=>{C(),f(),a(),l.focus()},f(),{sync:f,reset:C,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const E=t.manual&&Al(t.manual,t.position.location);return E?.changed&&E.valid&&t.manual?.confirmed?E.point??void 0:t.position.location}}}function ml(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function Eu(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function cd(e,t){return!Cs(e,t)||!!(e?.confirmed&&!t?.confirmed)}function Nr(e,t,a=!1){return e?a||!e.confirmed||!ln(e)||!an(e.crs)?"地图位置待核对":cd(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function dd(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,c=e.manual&&Al(e.manual,n),d=(u,r)=>({status:u,reason:r,next:void 0});if(s)return d("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(c?.changed){if(i)return d("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!c.valid||!e.manual?.confirmed)return d("手动坐标待确认","请核对手动坐标");const u=c.point?{...c.point,confirmed:!0,confirmedAt:a}:null;return{status:Nr(u,t?.location),reason:"",next:u}}if(l&&!(t?.location&&Cs(t.location,n)))return d("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const u=l&&["province","city","address"].some(r=>e[r].trim()!==(t[r]??"").trim());return{status:Nr(n,t.location,u),reason:"",next:n}}let w="";if(l)w="地址已更改，原落点将保留";else if(n){const u=Hl(n);w=u?`${n.confirmed?"已确认":"待核对"} · ${u} · 坐标系 ${Go(n.crs)}`:"坐标无效，请核对"}return{status:w,reason:"",next:n}}function Ur(e,t,a){const{reason:n,next:s}=dd(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const c=e[i].trim();c!==(t[i]??"").trim()&&(l[i]=c)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),cd(s,t.location)&&(l.location=s??null),l}function ms(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function Hr(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${ms(Rc,e.projectType,"请选择")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${ms(Object.keys(ji),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${ms(ji[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Zp(!!a)}${a?ju(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${ms(Np,e.timezone,a&&!e.timezone?"尚未设置":void 0,Oc)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Yc("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Lu(e,t,a,n,s){const l=J=>e.querySelector(J),i=l("[name=pName]"),c=l("[name=pType]"),d=l("[name=pProvince]"),w=l("[name=pCity]"),u=l("[name=pAddr]"),r=l("[name=pTimezone]"),m=l("[name=pDescription]"),v=l("[type=submit]"),j=l("[data-object-error]"),x=l("[data-reg-drop]"),C=l("[data-object-image]"),f=l("[data-object-preview] img");let L=!1,E=!1;const h=n.kind==="edit"?n.project:void 0,_=h?Iu(e,t,H):void 0,B=e.querySelector(".reg-position"),Z=l("[data-position-text]"),X=e.querySelector("[data-map-edit-note]");u.value=t.address;function H(){Object.assign(t,{name:i.value,projectType:c.value,province:d.value,city:w.value,address:u.value,timezone:r.value,description:m.value}),_?.sync();const{status:J,reason:M}=dd(t,h);B&&(B.hidden=!J),Z.textContent=J,X&&(X.hidden=!(t.position.open&&M),X.textContent=X.hidden?"":J);const P=h&&Ur(t,h);let D="";L?D=h?"正在保存项目":"正在创建项目":t.imageRead?D="正在读取图片":t.name.trim()?M?D=M:P&&!Object.keys(P).length&&(D="尚无更改"):D="请先填写项目名称",v.setAttribute("aria-disabled",String(!!D)),v.disabled=h?!!D:L,l("#reg-submit-reason").textContent=D,v.textContent=h?L?"正在保存…":"保存更改":L?"正在创建…":"创建项目";const me=E&&!t.name.trim();l("#reg-name-error").hidden=!me,i.setAttribute("aria-invalid",String(me))}function T(J,M,P=!1){P&&J&&!Array.from(d.options).some(me=>me.value===J)&&d.add(new Option(J,J)),d.value=J;const D=ji[J]??[];w.innerHTML=ms(D,P||D.includes(M)?M:D.length===1?D[0]:"","城市"),w.disabled=!J,t.manualTimezone||(r.value=Up(J))}function ee(J){J.province&&Object.hasOwn(ji,J.province)&&T(J.province,J.city??""),J.point?u.value=J.address??J.label:u.value="",H()}const fe=Xp(e,t.position,a,()=>({province:d.value,city:w.value}),{apply:ee,snapshot:()=>({province:d.value,city:w.value,address:u.value,timezone:r.value}),restore:J=>{T(J.province,J.city,!0),u.value=J.address,t.manualTimezone||(r.value=J.timezone)}},H,s,_);d.onchange=()=>{T(d.value,""),fe.regionChanged(),H()},w.onchange=()=>{fe.regionChanged(),H()},r.onchange=()=>{t.manualTimezone=!0,H()},e.addEventListener("input",H),e.addEventListener("change",H),sd(e),Jc(e,s);const te=l("[data-image-caption]");function ie(){t.imageUrl?t.filename?te.textContent=t.filename:f.naturalWidth?te.textContent=`${f.naturalWidth} × ${f.naturalHeight} px`:te.textContent=f.complete?"图片预览暂不可用":"":te.textContent="支持 JPG、PNG、WebP"}f.addEventListener("load",ie,{signal:s}),f.addEventListener("error",ie,{signal:s});function re(){t.imageUrl?f.getAttribute("src")!==t.imageUrl&&(f.src=t.imageUrl):f.removeAttribute("src"),f.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,x.classList.toggle("reg-has-image",!!t.imageUrl);const J=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=J,C.setAttribute("aria-label",J),ie()}const ge=l("[data-image-status]");function $e(){const J=t.imageRead;ge.textContent=J?"正在读取图片…":t.imageError||"",J&&J.then(()=>{s.aborted||t.imageRead||(re(),ge.textContent=t.imageError||"",H())})}function K(J){if(!(!J||L)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(J.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const M=pi(J,1400,.82).then(P=>{t.imageRead===M&&(t.imageUrl=P,t.filename=J.name)},P=>{t.imageRead===M&&(t.imageError=P instanceof Error?P.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===M&&(t.imageRead=void 0)});t.imageRead=M}$e(),H()}}Xc(e,()=>L,K),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,re(),ge.textContent="",H(),C.focus({preventScroll:!0})},e.onsubmit=async J=>{if(J.preventDefault(),L||t.imageRead)return;if(E=!0,H(),v.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const M=e.ownerDocument.activeElement;L=!0,t.saveError=j.textContent="",H(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const P=Ur(t,n.project,new Date().toISOString());P&&Object.keys(P).length&&await n.save(P)}else{const P=Eu(t);P&&await n.save(P)}}catch(P){s.aborted||(t.saveError=j.textContent=P instanceof Error?P.message:"提交失败，请重试。",j.scrollIntoView({block:"nearest"}))}finally{s.aborted||(L=!1,e.removeAttribute("aria-busy"),e.inert=!1,H(),M instanceof HTMLElement&&e.contains(M)&&M.focus({preventScroll:!0}))}},re(),$e(),H()}function pd(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Cu(e,t){const a=t==="device"?"新增设备":"新建分组",n=Ci(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(pd(e,s))}">
      ${l.map(i=>`<option value="${o(i.id)}">${o(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button>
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
  </dialog>`}function qu(e,t){const a=Ci(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const c=t.get(l.id);return c===void 0?"分组信息未提供":`${c} 个分组`}if(e.activeNav==="device_network"){const c=i.filter(d=>d.category==="gateway").length;return i.length?`${c} 网关 · ${i.length-c} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(c=>c.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(pd(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(c=>{const d=s(c);return`<button type="button" data-deploy-floor="${o(c.id)}" aria-label="${o(xn(e.tree,c.id,!0))}，${o(d)}">
            <strong>${o(c.name)}</strong><small>${o(d)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function Hn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Ce(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${Ce("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function ud(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=Ya(l.connectivity,!!l.hardwareBinding),c=l.hardwareBinding,d=[e.tree.projects.find(w=>w.id===l.projectId)?.name,e.tree.buildings.find(w=>w.id===l.buildingId)?.name,e.tree.floors.find(w=>w.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(d)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(c?[c.protocol.toUpperCase(),c.networkAddress,c.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),c=t.filter(d=>d.category!=="gateway"&&(d.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${c.map(d=>`<li data-binding-to="${o(d.id)}" class="${d.connectivity==="offline"?"is-offline":""}">${s(d)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function _i(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function Wr(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Au(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return Hn(a,n.spatial,"plug");const l=Bo(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,c=i-e.unreadConnectionProjects,d=e.unreadConnectionProjects>0,w=d?`<div class="pacom-alert-banner" role="status">已读取 ${c} / ${i} 个项目的通道。${c?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",u=H=>[t.projects.find(T=>T.id===H.projectId)?.name,t.buildings.find(T=>T.id===H.buildingId)?.name,t.floors.find(T=>T.id===H.floorId)?.name].filter(Boolean).join(" / "),r=H=>o(pp(H,s.level==="floor"?t.floors.find(T=>T.id===H.floorId)?.name:void 0)),m=e.connSearch.trim().toLowerCase(),v=l.filter(H=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?$i(H):e.connStatusFilter===H.status))&&[H.name,H.protocol,H.endpoint,u(H)].some(T=>T.toLowerCase().includes(m))),j=l.filter($i),x=v.find(H=>H.id===e.expandedConnId),C=[...e.buildingDevicesByFloor.values()].flat(),f=Wr(a,n.manageConnections,"接入服务尚未提供编辑能力"),L=Wr(a,e.canDiagnose,"诊断服务尚未接通"),E=H=>{const T=Mp(H,C);return T.length?T.map(ee=>`<div class="pacom-setting-row"><div><strong>${o(ee.pointName)}</strong><div>${o(ee.deviceName)} · ${o(ee.value)} · ${o(ee.lastSeen||"暂无采样时间")}${ee.quality==="delayed"?" · 过期":""}</div></div>${ee.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(ee.deviceId)}" data-conn-jump-floor="${o(C.find(fe=>fe.id===ee.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},h=H=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(H.id)}" ${L}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(H.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===H.id}">更多</button>${e.connMenuOpenId===H.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(H.id)}" data-endpoint-val="${o(H.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(H.id)}" ${f}>编辑</button><button class="pacom-btn" data-del-conn="${o(H.id)}" ${f}>删除</button></div>`:""}</div>`,_=H=>`<span class="pacom-badge ${di[H.status]?.cls}">${di[H.status]?.label??"未知"}</span>`,B=H=>l.reduce((T,ee)=>T+ee[H],0),Z=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${v.map(H=>`<tr><td><strong>${r(H)}</strong>${s.level!=="floor"?`<small>${o(u(H))}</small>`:""}</td><td>${o(H.protocol.toUpperCase())}</td><td>${o(H.endpoint)}</td><td>${H.collectedPoints} 采集 / ${H.calculatedPoints} 计算</td><td>${_(H)}</td><td><button class="pacom-btn" data-expand-conn="${o(H.id)}" aria-expanded="${x?.id===H.id}">点位</button>${h(H)}</td></tr>${x?.id===H.id?`<tr class="pacom-table-detail-row"><td colspan="6">${E(H)}</td></tr>`:""}`).join("")}</tbody></table></div>`,X=`<div class="dep-review-split"><div class="dep-connection-graph">${v.map(H=>{const T=C.find(ee=>ee.id===H.gatewayId);return`<div class="dep-channel-path" data-channel="${o(H.id)}" data-state="${o(H.status)}"><span class="dep-graph-node ${T?"":"is-unknown"}">${o(T?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(H.id)}" aria-pressed="${x?.id===H.id}"><strong>${r(H)}</strong><small>${o(H.protocol.toUpperCase())} · ${o(H.endpoint)}</small>${_(H)}</button><i></i><span class="dep-graph-node ${H.pointMappings?.length?"":"is-unknown"}">${H.pointMappings?.length?`已映射 ${H.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${x?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(x.id)}" aria-label="关闭通道详情">×</button><h3>${r(x)}</h3><p>${o(u(x))}</p><p>端点　${o(x.endpoint)}</p><p>最近心跳　${o(x.lastHeartbeatAt||"暂无记录")}</p>${E(x)}${h(x)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${w}<div class="dep-summary-strip"><span>通道连通 <b>${c?`${l.filter(H=>H.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${c?B("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${c?B("calculatedPoints"):"未知"}</b></span></div>
    ${j.length?`<div class="dep-issue-line">${j.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(j[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${_i("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(H=>`<option value="${H}" ${e.connStatusFilter===H?"selected":""}>${H==="attention"?"异常（降级或断开）":di[H]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${v.length?e.connViewMode==="list"?Z:X:`<div class="pacom-empty-state">${c?d?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function fo(e){const t=e.viewScope;return Ci(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function Vr(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Mu(e){const{tree:t,caps:a}=e,n=fo(e),s=n.length?n.some(M=>_t(e.session.scope,M.id)):_t(e.session.scope),l=e.canEdit&&!s;if(t.projects.length===0)return Hn(l,a.spatial,"clipboard-check");const i=M=>xn(t,M,e.viewScope.level==="all-projects"),c=e.buildingDeliveries.filter(M=>n.some(P=>P.id===M.floorId)),d=new Map(n.map(M=>[M.id,Wo(e,M.id)])),w=n.filter(M=>!d.get(M.id)?.deferred),u=n.length-w.length,r=w.filter(M=>!!M.plan).length,m=w.filter(M=>d.get(M.id)?.deviceLoadState==="loaded"),v=w.length-m.length,j=m.flatMap(M=>e.buildingDevicesByFloor.get(M.id)??[]),x=j.filter(M=>!!M.planPoint).length,C=j.filter(M=>M.connectivity==="online").length,f=j.filter(M=>M.physicalInstalled&&!!M.hardwareBinding).length,L=m.filter(M=>d.get(M.id)?.deviceCount),E=L.filter(M=>e.edgeSyncByFloor[M.id]?.lastSyncedAt&&!e.edgeSyncByFloor[M.id]?.dirty).length,h=L.filter(M=>!!d.get(M.id)?.fttRecord).length,_=m.filter(M=>!d.get(M.id)?.deviceCount),B=`${L.length} 层已有登记设备 · ${_.length} 层待登记`,Z=v?[m.length?`已读 ${m.length} 层中，${B}`:"设备登记状态待核实",`${v} 层读取失败/无权`].join(" · "):B,X=new Map(n.map(M=>[M.id,_c(e,M.id,d.get(M.id))])),H=w.filter(M=>X.get(M.id)?.curDelivery?.status==="delivered").length,T=w.filter(M=>X.get(M.id)?.curDelivery?.status==="frozen").length,ee=w.filter(M=>d.get(M.id)?.readyForFormalFreeze&&!X.get(M.id)?.curDelivery).length,fe=[];ee>0&&fe.push(`待冻结 ${ee} 层`),T>0&&fe.push(`待签收 ${T} 层`),H>0&&fe.push(`已交付 ${H} 层`);const te=e.acceptanceFilter,ie=te==="active"?L:te==="pending"?_:n,re=[["底图",r,w.length,"层"],["设备标记",x,j.length,"台"],["现场核验",f,j.length,"台"],["设备在线",C,j.length,"台"],["边缘同步",E,L.length,"层"],["全层自检",h,L.length,"层"],["签收交付",H,w.length,"层"]],ge=L.flatMap(M=>(e.buildingDevicesByFloor.get(M.id)??[]).flatMap(P=>{const D=P.planPoint?!P.hardwareBinding||!P.physicalInstalled?"待绑定或复核":P.connectivity!=="online"?"待恢复连接":"":"待标记";return D?[{floor:M,device:P,problem:D}]:[]})),$e=L.find(M=>!X.get(M.id)?.curDelivery)??L.find(M=>X.get(M.id)?.curDelivery?.status==="frozen")??w[0],K=()=>{if(!$e)return"";const M=o($e.id),P=(Ke,be)=>`<div class="dep-issue-line"><span>下一步 · ${o(i($e.id))}</span><button class="pacom-btn pacom-btn--primary" ${be}>${o(Ke)}</button></div>`,D=d.get($e.id),me=X.get($e.id)?.curDelivery;if(D.deviceLoadState!=="loaded")return D.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':P("重新读取设备",'data-refresh-dep="1"');if(me?.status==="delivered")return"";if(me)return P("查看交付快照",`data-open-snapshot="${o(me.batch.id)}"`);if(!l)return"";if(!D.hasPlan||D.blockers.some(Ke=>Ke.includes("边界")||Ke.includes("轮廓")))return P("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${M}"`);if(D.planAlert)return P("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${M}"`);const ze=ge.find(Ke=>Ke.floor.id===$e.id);return ze?P(`处理 ${ze.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${M}" data-matrix-device="${o(ze.device.id)}"`):D.deviceCount?D.syncDirty?P("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${M}"`):!D.fttRecord&&e.canDiagnose?P("执行全层自检",`data-floor-ftt="${M}"`):D.readyForFormalFreeze?P("冻结本层基线",`data-open-freeze-floor="${M}"`):"":P("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${M}"`)},J=e.batchFttResult&&n.some(M=>M.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(n.map(M=>M.buildingId)).size} · ${n.length} 个楼层</span>${_i("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${w.length} 层 · 暂缓 ${u} 层 · ${Z}</p>
    <div class="dep-progress-steps">${re.map(([M,P,D,me])=>{const ze=v>0&&M!=="底图",Ke=ze?m.length&&D&&M!=="签收交付"?`已读 ${P} / ${D} ${me} · 部分楼层未读取`:"数据未读全":D?`${P} / ${D} ${me}`:"不适用";return`<div><span>${M}</span><strong>${Ke}</strong>${D&&!ze?`<progress aria-label="${M}" value="${P}" max="${D}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?K():""}
    ${ge.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${ge.length} 台</span></h3>${ge.map(({floor:M,device:P,problem:D})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(M.id)}" data-matrix-device="${o(P.id)}"><strong>${o(P.name)}</strong><span>${o(i(M.id))} · ${D}</span>${Ce("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${J?`<div class="pacom-banner ${J.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(J.floorName)} ｜ ${J.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${J.passed}/${J.total} 台${J.failedNames.length?` ｜ 异常：${o(J.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Ce("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${fe.length>0?`当前验收进展：${fe.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",n.length],["active","已登记设备",L.length],["pending","待登记设备",_.length]].map(([M,P,D])=>{const me=M==="all"||!v?D:m.length?`已读 ${D}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${te===M}" id="dep-accept-tab-${M}" aria-controls="dep-accept-floor-panel" data-acc-filter="${M}">${P} ${me}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${te}">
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
                  ${ie.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${v&&te!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:ie.map(M=>{const P=e.buildingDevicesByFloor.get(M.id)??[],D=t.zones.filter(ne=>ne.floorId===M.id),me=d.get(M.id),ze=P.some(ne=>ne.connectivity!=="online"&&!Un(ne)),Ke=ze?"device_list":"device_network",be=X.get(M.id),ve=be.curDelivery,Ge=e.buildingDeliveries.find(ne=>ne.floorId===M.id&&ne.status!=="draft"),Te=be.label,W=be.cls,U=a.deferredFloors&&!ve;return`
                              <tr style="${me.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(i(M.id))}</strong>
                                    <span class="pacom-row-sub">${M.areaSqm?`${M.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${be.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(be.currentVersionTag)}</div>`:Ge?`<div class="pacom-row-sub dep-nowrap">历史 ${o(Ge.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(M.id)}">
                                    <span class="pacom-dot ${me.planAlert?"pacom-dot--warning":me.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${me.planAlert?"换图待核对":me.hasPlan?`已传图 ｜ ${D.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${me.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${me.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(M.id)}">
                                        <span class="pacom-dot ${P.length>0&&me.placedCount===P.length&&!me.planAlert?"pacom-dot--online":P.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${P.length>0?`${me.placedCount}/${P.length}`:l?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${me.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${P.length?"":"disabled"} data-matrix-nav="${Ke}" data-matrix-floor="${o(M.id)}" ${ze?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${P.length>0&&me.onlineCount===P.length?"pacom-dot--online":P.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${P.length>0?`${me.onlineCount}/${P.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${me.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${P.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(M.id)}">
                                        <span class="pacom-dot ${P.length>0&&me.boundVerifiedCount===P.length?"pacom-dot--online":P.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${P.length>0?`${me.boundVerifiedCount}/${P.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${W}" title="${o(me.blockers.join("；"))}">${Te}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${U?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(M.id)}" data-defer-next="${me.deferred?"0":"1"}" ${l?"":'disabled title="当前角色为只读权限"'}>${me.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!me.deferred&&P.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(M.id)}" ${!l||!e.canDiagnose||me.blockers.some(ne=>!ne.includes("FTT"))?`disabled title="${o(me.blockers.filter(ne=>!ne.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${ve?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ve.batch.id)}">查看交付</button>`:ve?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ve.batch.id)}">${Rn(e,ve.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(M.id)}" ${l?"":'disabled title="当前角色为只读权限"'}>${me.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${ha("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${c.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':c.map(M=>{const P=i(M.floorId),D=Rn(e,M),me=e.deliverySnapshotMetaMap[M.id];return`
                          <tr style="${D.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(M.versionTag)}</div>

                            </td>
                            <td>${o(P)}</td>
                            <td><strong>${M.verifiedCount}</strong> / ${M.deviceCount} 台</td>
                            <td>
                              <div>${o(M.frozenBy)}${D.isRejected&&me?.rejectedBy?` → ${o(me.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(M.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${D.badgeCls}">${D.badgeLabel}</span><div class="pacom-row-sub">${D.actionLabel} · ${o(D.validityLabel)}</div>${M.status==="frozen"&&(D.missingEvidence||D.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${D.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(M.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(M.id)}">${M.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Gr(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function fl(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Fu(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(v=>v.open),i=l.at(-1),c=document.activeElement,d=Gr(i??e,c),w=c?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),u=c?.closest("[popover]")?.id,r=u?e.querySelector(`[popovertarget="${CSS.escape(u)}"]`):c?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),m=Gr(e,r??null);return function(){if(!e.isConnected)return;const j=a(),x=j.at(-1),C=i&&!j.some(L=>n(L)===n(i)),f=C?t.get(n(i)):void 0;for(const L of l)j.some(E=>n(E)===n(L))||t.delete(n(L));x&&!l.some(L=>n(L)===n(x))&&t.set(n(x),m??d);for(const L of j)l.some(E=>n(E)===n(L))&&L.setAttribute("data-redrawn",""),L.showModal();if(x){if(C&&fl(x,f)||n(x)===n(i)&&fl(x,d))return;(x.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??x.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else C?fl(e,f)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):w&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(w)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function _u(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function Ho(e,t){return e==="roof"?{kind:e,level:va.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Zr(e){if(e==="RF")return Ho("roof",va.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>va[l]?null:Ho(l,s)}function Ii(e){if(e.floorMode==="deferred")return{ok:!0,floors:[],aboveFloors:0,belowFloors:0,hasRoof:!1};if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim()||(e.below.trim()||e.hasRoof?"0":""),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>va.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${va.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>va.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${va.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(Ho("above",s));for(let s=1;s<=Number(n);s+=1)t.push(Ho("below",s));if(e.hasRoof&&t.push(Ho("roof",va.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上层、地下层或屋面层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>va.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${va.total} 个楼层。`};const l=new Set;for(const i of s){const c=i.split("-"),d=Zr(c[0]??""),w=c.length===2?Zr(c[1]??""):null;if(!d||c.length>2||c.length===2&&(!w||d.kind!==w.kind||d.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${va.above}F、B1–B${va.below}、RF；范围请使用同类楼层，如 7F-9F。`};const u=[];if(w){const r=Math.min(Math.abs(d.level),Math.abs(w.level)),m=Math.max(Math.abs(d.level),Math.abs(w.level));for(let v=r;v<=m;v+=1)u.push(Ho(d.kind,v))}else u.push(d);for(const r of u){if(l.has(r.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${r.name} 重复，请删除重复项或重叠范围。`};l.add(r.name),t.push(r)}if(t.length>va.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${va.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Kr(e,t,a,n,s,l=[],i=[]){const c=s?.building,d=s?"编辑楼宇":"创建楼宇",w=t?.floorMode||"deferred",u=a?"":"disabled",r=t?.usage??c?.usage??"",m=[...new Set([...Rc,...r?[r]:[]])].map(T=>`<option ${T===r?"selected":""}>${o(T)}</option>`).join(""),v=(T,ee)=>`<label><input type="radio" name="bFloorMode" value="${T}" data-project-floor-input ${w===T?"checked":""} ${u}>${ee}</label>`,j=!s&&l.length>0,x=t?.undergroundMode??(j?"shared":"own"),C=t?.linkUndergroundSpaceIds??(j?[l[0].id]:[]),f=new Map(i.map(T=>[T.id,T.name])),L=j?`<fieldset class="spatial-form-set" data-ug-adaptive="1">
        <legend class="sp-legend-inline"><span>地下楼层</span>${ha("共用地下层说明","共用同一份地下楼层与底图，独立核算，不重复计入各楼宇层数与能耗。")}</legend>
        <div class="spatial-form-options">
          <label><input type="radio" name="bUgMode" value="shared" data-project-floor-input ${x==="shared"?"checked":""} ${u}>共用已有地下层</label>
          <label><input type="radio" name="bUgMode" value="own" data-project-floor-input ${x==="own"?"checked":""} ${u}>新建专属</label>
          <label><input type="radio" name="bUgMode" value="none" data-project-floor-input ${x==="none"?"checked":""} ${u}>无</label>
        </div>
        <div class="spatial-form-conditional" data-ug-shared-panel ${x==="shared"?"":"hidden"}>
          <div class="spatial-form-options">
            ${l.map(T=>{const ee=T.floors.map(ie=>ie.name).join("、")||"暂无楼层",fe=T.relatedBuildingIds.map(ie=>f.get(ie)).filter(ie=>!!ie),te=fe.length?`${ee} · 已连通 ${fe.join("、")}`:ee;return`<label><input type="checkbox" name="bLinkUg" value="${o(T.id)}" data-project-floor-input ${C.includes(T.id)?"checked":""} ${u}>${o(T.name)}（${o(te)}）</label>`}).join("")}
          </div>
        </div>
        <div class="spatial-form-conditional" data-ug-own-panel ${x==="own"?"":"hidden"}>
          <label class="spatial-form-field"><span>地下层数</span><input class="pacom-input" name="bBelow" type="number" step="1" min="0" max="${va.below}" value="${o(t?.below??"")}" data-project-floor-input ${x==="own"?"":"disabled"}></label>
        </div>
      </fieldset>`:"",E=j?`<label class="spatial-form-field"><span>地上层数</span><input class="pacom-input" name="bAbove" type="number" step="1" min="0" max="${va.above}" value="${o(t?.above??"")}" data-project-floor-input></label>
       <label class="spatial-form-check"><input type="checkbox" name="bRoof" data-project-floor-input ${t?.hasRoof?"checked":""}>包含屋面层（RF）</label>
       ${L}`:`<div class="spatial-form-equal">
         <label class="spatial-form-field"><span>地上层数</span><input class="pacom-input" name="bAbove" type="number" step="1" min="0" max="${va.above}" value="${o(t?.above??"")}" data-project-floor-input></label>
         <label class="spatial-form-field"><span>地下层数</span><input class="pacom-input" name="bBelow" type="number" step="1" min="0" max="${va.below}" value="${o(t?.below??"")}" data-project-floor-input></label>
       </div>
       <label class="spatial-form-check"><input type="checkbox" name="bRoof" data-project-floor-input ${t?.hasRoof?"checked":""}>包含屋面层（RF）</label>`,h=t?.location===void 0?c?.location:t.location??void 0,_=h?.confirmed?Hl(h):"",B=s?`<div class="spatial-form-existing"><span>地图位置</span><div>${_?o(_):"未定位（可在项目地图页一键标注）"}</div>${_&&a?'<button type="button" class="spatial-form-text" data-clear-building-location="1">移除地图位置</button>':""}</div>`:"",Z=s?`<div class="spatial-form-existing"><span>本栋楼层</span><div>${s.partial?"可见":"已建"} ${s.visibleFloors} 个楼层</div><small>在本栋楼层清单中维护。</small></div>${B}`:`<fieldset class="spatial-form-set"><legend>楼层建档</legend><div class="spatial-form-options">${v("whole","整栋楼层")}${v("selected","指定楼层")}${v("deferred","稍后添加")}</div></fieldset>
    <div class="spatial-form-conditional" data-project-floor-panel="whole" ${w==="whole"?"":"hidden"}>
      ${E}
    </div>
    <div class="spatial-form-conditional" data-project-floor-panel="selected" ${w==="selected"?"":"hidden"}>
      <label class="spatial-form-field"><span>指定楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(t?.selectedFloors??"")}" maxlength="4096" placeholder="如 7F、9F 或 7F–9F" data-project-floor-input aria-describedby="new-building-floor-preview"></label>
    </div>
    <div id="new-building-floor-preview" role="status" aria-live="polite" data-project-floor-preview hidden></div>`,X=Si(e),H=t?.imageUrl??c?.imageUrl;return`<dialog class="dep-modal-scrim reg-dialog spatial-form-dialog" data-modal-scrim="1" aria-label="${d}">
    <form class="dep-modal-card dep-object-form reg-form dep-building-form" ${c?'data-save-building="'+o(c.id)+'"':'data-create-bld="'+o(e.id)+'"'} data-floor-plan-readonly="${!a}">
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${d}</h3><p class="reg-org reg-current-org">所属项目<span class="spatial-form-parent">${o(e.name)}</span></p></div>
        <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields"><div class="dep-modal-error" data-object-error role="alert">${o(n)}</div>
        <div class="spatial-form-two"><label class="spatial-form-field"><span>楼宇名称</span><input class="pacom-input" name="bName" value="${o(t?.name??c?.name??"")}" maxlength="100" required autofocus ${u}></label>
          <label class="spatial-form-field"><span>楼宇类型</span><select class="pacom-select" name="bUsage" ${u}><option value="">请选择</option>${m}</select></label></div>
        <div><div class="spatial-form-label-action"><label for="building-address">楼宇地址</label>${X&&a?'<button type="button" class="spatial-form-text" data-copy-building-address="'+o(X)+'">使用项目地址</button>':""}</div>
          <input class="pacom-input" id="building-address" name="bAddress" value="${o(t?.address??c?.address??"")}" ${u}></div>
        ${Z}
        <label class="spatial-form-field"><span>建筑面积</span><span class="spatial-form-unit"><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(t?.area??c?.areaSqm??"")}" ${u}><span>m²</span></span></label>
        <label class="spatial-form-field"><span>楼宇说明</span><textarea class="pacom-input" name="bDescription" rows="3" ${u}>${o(t?.description??c?.description??"")}</textarea></label>
        ${Yc("building",s?"bldImgUpload":"newBldImg",H,void 0,a,!!H)}
        ${s?.deletion??""}</div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
        <button type="submit" class="pacom-btn reg-primary" ${s?"":"data-project-floor-submit"} disabled>${s?"保存更改":"创建楼宇"}</button></footer>
    </form></dialog>`}function Pn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function Yr(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Pu(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择建档方式后，可预览将创建的楼层。</span>';const t=Ii(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const Xr=new WeakSet;function Du(e){if(!e.matches("[data-create-bld]")||Xr.has(e))return;Xr.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="deferred"||s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",c=e.querySelector('[name="bUgMode"]:checked')?.value,d=e.querySelector("[data-ug-shared-panel]"),w=e.querySelector("[data-ug-own-panel]");d&&(d.hidden=c!=="shared",d.querySelectorAll("input").forEach(j=>{j.disabled=i||l!=="whole"||c!=="shared"})),w&&(w.hidden=c!=="own",w.querySelectorAll("input").forEach(j=>{j.disabled=i||l!=="whole"||c!=="own"}));const u={floorMode:l,above:t("bAbove"),below:c&&c!=="own"?"":t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(j=>{const x=j.dataset.projectFloorPanel===l;j.hidden=!x,j.querySelectorAll("input").forEach(C=>{const f=d?.contains(C)&&c!=="shared"||w?.contains(C)&&c!=="own";C.disabled=i||!x||!!f,C.required=x&&C.name==="bSelectedFloors",C.removeAttribute("aria-invalid")})});const r=Ii(u);if(!r.ok&&l){const j={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[r.field];e.querySelector(`[name="${j}"]`)?.setAttribute("aria-invalid","true")}const m=e.querySelector("[data-project-floor-preview]");m&&(m.hidden=l==="deferred");const v=l==="deferred"?"":Pu(u);m&&m.innerHTML!==v&&(m.innerHTML=v)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function Bu(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,c=t.buildings.find(r=>r.id===e.activeBuildingId)??(i?t.buildings.find(r=>r.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(Hr(e.registration,e.organizationName??e.session.orgName??""));const d=e.editingProject;if(e.showEditProjectModal&&e.registration&&d&&s.push(Hr(e.registration,e.organizationName??e.session.orgName??"",{project:d,profileOnly:!a&&e.session.scope.projectProfileWriteIds?.includes(d.id),deleteSection:a?Yr("proj",d.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const r=(t.projectSpaces??[]).filter(v=>v.projectId===i.id&&v.kind==="shared-underground"&&e.canEditSpace(v.id)),m=t.buildings.filter(v=>v.projectId===i.id);s.push(Kr(i,e.bldFormDraft,a&&n.createBuilding,e.modalError,void 0,r,m))}const w=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId):void 0,u=w&&t.projects.find(r=>r.id===w.projectId);if(w&&u&&s.push(Kr(u,e.bldFormDraft,a&&n.updateBuilding,e.modalError,{building:w,visibleFloors:e.sortedBuildingFloors(w.id).length,partial:!e.hasFullSpatialInventory,deletion:Yr("building",w.id)})),e.showNewFloorModal&&c){const r=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${o(c.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${o(c.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Pn(e.modalError)}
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
      </dialog>`)}if(e.showBatchModal&&c){const r=e.sortedBuildingFloors(c.id),{counts:m,duplicates:v,missing:j,ready:x}=Cc(e.pendingBatchUploads,r),C=m.size,f=v.size>0,L=Array.from(m.keys()).filter(E=>!!r.find(h=>h.id===E)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(E=>E.id===c.projectId)?.name??"")} / ${o(c.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Pn(e.modalError)}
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
                       <span class="pacom-banner-title">检测到 ${v.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:L>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${L} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${C} 层 · 待选 ${j} 张 · 重复 ${v.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(E=>{const h=!!(E.matchedFloorId&&v.has(E.matchedFloorId)),_=E.matchedFloorId?!!r.find(B=>B.id===E.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${h?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(E.file.name)}">${o(E.file.name)}</div>
                              ${h?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':_?'<span class="pacom-row-sub">将覆盖已有底图</span>':E.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(E.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(E.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(B=>`<option value="${o(B.id)}" ${E.matchedFloorId===B.id?"selected":""}>${o(B.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${o(E.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${E.error?`<span role="alert">${o(E.error)}</span>`:""}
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
      </dialog>`)}if(e.copyZoneSourceFloorId&&c){const r=t.floors.find(v=>v.id===e.copyZoneSourceFloorId),m=e.sortedBuildingFloors(c.id).filter(v=>v.id!==e.copyZoneSourceFloorId);r&&m.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(r.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${Pn(e.modalError)}
              <div class="dep-copy-outline-row">
                <label class="dep-copy-outline-opt">
                  <input type="checkbox" name="copyIncludeOutlines" data-copy-include-outlines ${e.copyIncludeOutlines?"checked":""} />
                  <span>同时复用轮廓坐标（标准层适用）</span>
                </label>
                ${ha("轮廓复用说明",`目标层底图比例与 ${r.name} 一致时同步复制轮廓并标为待确认；同名功能区自动跳过。`)}
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-copy-target-head">
                  <span>选择目标楼层（已选 ${e.copyTargetFloorIds.size} 层）</span>
                  ${ha("可选范围说明",`仅列出 ${c.name} 本栋地上楼层，不含户型独立的跨栋共用地下层。`)}
                </span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${m.map(v=>{const j=e.copyTargetFloorIds.has(v.id),x=t.zones.filter(C=>C.floorId===v.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${j?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(v.id)}" data-copy-target-floor="${o(v.id)}" ${j?"checked":""} style="margin:0;" />
                        <span>${o(v.name)}${x>0?` (${x}区)`:""}</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Pn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Ll.map(m=>`<option value="${m.key}">${m.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(h=>h.id===e.groupModal.groupId)??null:null,m=e.groupModal.track,v=ql[m],j=v.includes(e.groupModal.draftType)?e.groupModal.draftType:v[0],x=new Set(e.groupModal.draftMemberIds),C=m==="mesh_auto"?e.floorDevices.filter(h=>h.category==="gateway"):[],f=new Set(C.map(h=>h.id));m==="mesh_auto"&&f.forEach(h=>x.add(h));const L=m==="mesh_auto"?e.floorDevices.filter(h=>Un(h)&&h.category!=="gateway"):e.floorDevices,E=m==="mesh_auto"&&j.includes("灯")&&!L.some(h=>h.category==="lighting"&&x.has(h.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Pn(e.modalError)}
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
                  ${v.map(h=>`<option value="${h}" ${j===h?"selected":""}>${h}</option>`).join("")}
                </select>
              </label>
            </div>
            ${m==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${C.length>0?o(C.map(h=>h.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${C.map(h=>`<input type="hidden" name="gMemberIds" value="${o(h.id)}" />`).join("")}
                   </div>`:""}
            ${E?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${L.length} 台）</span>
                  ${ha("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${m==="mesh_auto"&&L.some(h=>h.category==="lighting"||h.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${L.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':L.map(h=>{const _=x.has(h.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(h.id)}" ${_?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(h.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${$s[h.category]}</span>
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
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(E=>E.id===e.connModal.connectionId)??null:null,m=e.connFormDraft,v=r?.projectId??m?.projectId??"",j=t.buildings.filter(E=>E.projectId===v),x=m?.buildingId??r?.buildingId??"",C=x?e.sortedBuildingFloors(x):[],f=m?.floorId??r?.floorId??"",L=m?.protocol??r?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Pn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${r||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(E=>E.id===v)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(E=>`<option value="${o(E.id)}" ${E.id===v?"selected":""}>${o(E.name)}</option>`).join("")}</select>`}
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
                  ${j.map(E=>`<option value="${o(E.id)}" ${x===E.id?"selected":""}>${o(E.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${x?"":"disabled"}>
                  <option value="">${x?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${C.map(E=>`<option value="${o(E.id)}" ${f===E.id?"selected":""}>${o(E.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([E,h])=>`<option value="${E}" ${L===E?"selected":""}>${h}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const m=t.floors.find(h=>h.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(h.id))?.id??"",v=t.floors.find(h=>h.id===m),j=m?Wo(e,m):null,x=m&&!j?.deferred?Nl(e,m):null,C=!j||j.deviceCount===0,f=!!j?.deferred,L=!!x,E=!!j?.readyForFormalFreeze&&!L;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(m)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${E?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${ha("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Pn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(xn(t,m,!0))}</strong></div>
            ${f?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(v?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:C?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:L&&x?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${x.status==="delivered"?`当前基线已完成签收交付（${o(x.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(x.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${x.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:E?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(v?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${j.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(j.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${C||f||L?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(E?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${L&&x?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(x.batch.id)}">${x.status==="delivered"?"查看交付":Rn(e,x.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!C&&!f&&!E&&!_t(e.session.scope,m)&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(m)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${E?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!E?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:r,error:m}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(r.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Ce("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(m||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${m?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:r,meta:m}=e.snapshotDetailModal,v=Rn(e,r,m),j=m.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(r.versionTag)}</span>
              <span class="pacom-badge ${v.badgeCls}">${v.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Pn(e.modalError)}
            <p class="pacom-row-sub">${o(v.actionLabel)} · ${o(v.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(m.signedOffAccountName??"尚无授权账号回执")}</p>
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
                          ${m.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':m.devices.map(x=>{const C=Ya(x.connectivity,x.bound),f=x.placed&&x.planX!==void 0&&x.planY!==void 0?`${Math.round(x.planX*100)}% / ${Math.round(x.planY*100)}%`:x.placed?"已标记":"未标记";return`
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
                   </div>`:v.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:v.missingEvidence?j?`<div class="pacom-row-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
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
                               <span class="pacom-banner-title">已退回整改${m.rejectedBy?`（退回人：${o(m.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${m.rejectedAt?`时间：${o(m.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(m.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${r.status==="frozen"?o(v.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const r=t.floors.find(C=>C.id===e.planSwapReviewFloorId),m=e.planChangeAlerts[e.planSwapReviewFloorId],j=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(C=>!!C.planPoint),x=e.lightMarkers.filter(C=>C.floorId===e.planSwapReviewFloorId);if(r&&m){const C=Ln(r),f=a&&e.session.scope.allowedFloorIds.includes(r.id)&&!_t(e.session.scope,r.id),L=C?"先回到该层配置，复核局部部署边界后再确认点位。":f?"":"确认全层点位需要该楼层的完整部署权限。",E=[...j.map(h=>({name:h.name,point:h.planPoint})),...x.map(h=>({name:h.label,point:h}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(r.name)} ｜ v${m.previousVersion} → v${m.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
                ${E.length?E.map(({name:h,point:_})=>`<div class="dep-check-item">
                  <span>${o(h)}</span>
                  <span class="pacom-row-sub">${Math.round(_.x*100)}%, ${Math.round(_.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${L?`<p class="pacom-row-sub">${o(L)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(r.id)}" ${L?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const r=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${o(r.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${o(r.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Ce("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Ce("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${o(e.lightboxPlan.imageUrl)}" alt="${o(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const Jr={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},Qr=4*1024*1024;function md(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(Jr,a)?Jr[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function fd(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(Qr/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=md(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>Qr)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,c=>c.charCodeAt(0))],{type:l})}}function gd(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function mi(e,t,a,n,s,l){return!n||!a.canEditDeployment||!ga(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":wc(s)}function ec(e,t,a,n,s,l,i){const c=a.buildings.filter(h=>e==="project"?h.projectId===t:h.id===t),d=new Set(c.map(h=>h.id)),w=e==="project"?t:c[0]?.projectId,u=e==="project"?(a.projectSpaces??[]).filter(h=>h.projectId===t):[],r=[...a.floors.filter(h=>d.has(h.buildingId)),...u.flatMap(h=>h.floors)],m=[e==="project"&&c.length?"楼宇":"",u.length?"共用区域":"",r.length?"楼层":""].filter(Boolean),v=m.length?"将一并删除所属"+m.join("、")+"及其配置。删除后无法恢复。":"删除后无法恢复。",j=s&&n.canEditDeployment&&w!==void 0&&a.projects.some(h=>h.id===w)&&n.allowedProjectIds.includes(w)&&c.every(h=>n.allowedBuildingIds.includes(h.id))&&u.every(h=>n.allowedProjectSpaceIds?.includes(h.id))&&r.every(h=>n.allowedFloorIds.includes(h.id)&&!_t(n,h.id))&&(r.length>0||!_t(n)),x=new Map;for(const h of r){const _=l.get(h.id);j&&_&&i[h.id]?.state==="loaded"&&_.every(B=>B.floorId===h.id)&&x.set(h.id,_)}const C=new Map;let f=!1;function L(){if(!j)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!f&&C.size)return{state:"retry",reason:[...C.values()].some(B=>B==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(x.size!==r.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const h=wc([...x.values()].flat());return{state:h?"blocked":"ready",reason:h}}async function E(h,_){if(f||!j)return;const B=r.filter(Z=>!x.has(Z.id));f=!0;try{for(let Z=0;Z<B.length&&_();Z+=4)await Promise.all(B.slice(Z,Z+4).map(async X=>{try{const H=await h(X.id);if(H.some(T=>T.floorId!==X.id))throw new Error("设备清单与楼层不符");x.set(X.id,H),C.delete(X.id)}catch(H){C.set(X.id,Ka(H).status)}}))}finally{f=!1}}return{kind:e,id:t,impact:v,status:L,readMissing:E}}const Tu="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Ru=600,zu=300,Ou=200;let Nu=0;function Jl(e){const t=new AbortController;let a,n,s,l,i;function c(){clearTimeout(s),n=void 0}function d(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function w(){if(d(),!a)return;const{trigger:h,panel:_,placeholder:B}=a;a=void 0,h.hasAttribute("data-info-hint")||h.setAttribute("aria-expanded","false");const Z=(h.getAttribute("aria-describedby")??"").split(/\s+/).filter(X=>X&&X!==_.id);Z.length?h.setAttribute("aria-describedby",Z.join(" ")):h.removeAttribute("aria-describedby"),B||h.removeAttribute("aria-controls"),_.popover==="manual"&&(_.hidePopover(),_.removeAttribute("popover")),_.hidden=!0,B?.isConnected?B.replaceWith(_):_.remove()}function u(){c(),w()}function r(){if(!a)return;const{trigger:h,panel:_}=a;if(!h.isConnected||!h.getClientRects().length)return u();const B=h.getBoundingClientRect(),Z=12,X=_.offsetWidth,H=_.offsetHeight,T=(ie,re)=>Math.max(Z,Math.min(ie,re-Z));let ee=T(B.left+(B.width-X)/2,window.innerWidth-X),fe=B.top-H-4,te="top";fe<Z&&(te="bottom",fe=B.bottom+4),h.hasAttribute("data-info-hint")&&window.innerWidth>=961&&B.right+8+X<=window.innerWidth-Z&&(te="right",ee=B.right+8,fe=B.top+(B.height-H)/2),_.dataset.side=te,_.style.left=Math.round(ee)+"px",_.style.top=Math.round(T(fe,window.innerHeight-H))+"px"}function m(h,_){if(!h.isConnected||!h.getClientRects().length)return;if(a?.trigger!==h){u();const Z=h.dataset.infoTrigger?document.getElementById(h.dataset.infoTrigger):null;if(h.dataset.infoTrigger&&!Z)return;const X=Z??document.createElement("div"),H=Z?document.createComment("info"):void 0;if(H&&X.replaceWith(H),!Z)if(X.id="pacom-info-"+ ++Nu,X.className="pacom-info-popover",X.textContent=h.dataset.infoHint??h.dataset.infoNote??"",h.hasAttribute("data-info-hint"))X.dataset.menuHint="";else{const fe=document.createElement("span");fe.className="pacom-info-title",fe.textContent=h.getAttribute("aria-label"),X.prepend(fe),h.setAttribute("aria-controls",X.id)}const T=h.closest('dialog:modal,[aria-modal="true"]');(T??document.body).appendChild(X),X.tabIndex=-1,X.hidden=!1,T&&typeof X.showPopover=="function"&&(X.popover="manual",X.showPopover());const ee=[h.getAttribute("aria-describedby"),X.id].filter(Boolean).join(" ");h.setAttribute("aria-describedby",ee),a={trigger:h,panel:X,placeholder:H,display:_}}const{panel:B}=a;d(),a.display=_,B.dataset.display=_,B.setAttribute("role",_==="pinned"?"dialog":"tooltip"),_==="pinned"?(B.setAttribute("aria-modal","false"),B.setAttribute("aria-label",h.getAttribute("aria-label")??h.textContent?.trim()??"")):(B.removeAttribute("aria-modal"),B.removeAttribute("aria-label")),h.hasAttribute("data-info-hint")||h.setAttribute("aria-expanded",String(_==="pinned")),r()}function v(h){const _=h instanceof Element?h.closest(Tu):null;return _&&e.contains(_)&&!_.matches(":disabled")?_:null}function j(h){return h instanceof Node&&a&&(a.trigger.contains(h)||a.panel.contains(h))}function x(h){return h.hasAttribute("data-info-preview")||h.hasAttribute("data-info-note")||h.hasAttribute("data-info-hint")}function C(){d(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return w();a.panel.dataset.exiting="",l=window.setTimeout(w,Ou)}},zu)}function f(h){if(h.pointerType!=="mouse")return;const _=i;if(_&&(h.clientX<_.left||h.clientX>=_.right||h.clientY<_.top||h.clientY>=_.bottom)&&(i=void 0),j(h.target))return d();const B=v(h.target);B?.hasAttribute("data-info-hint")&&i||!B||h.relatedTarget instanceof Node&&B.contains(h.relatedTarget)||!x(B)||a?.display==="pinned"||(c(),n=B,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&m(B,"preview")},B.hasAttribute("data-info-hint")?0:Ru))}function L(h){if(h.pointerType!=="mouse")return;const _=h.relatedTarget instanceof Node?h.relatedTarget:null;n&&!n.contains(_)&&c(),a?.display==="preview"&&j(h.target)&&!j(_)&&!a.trigger.matches(":focus-visible")&&C()}const E={signal:t.signal};return document.addEventListener("pointerover",f,E),document.addEventListener("pointerout",L,E),document.addEventListener("click",h=>{const _=v(h.target);_?.hasAttribute("data-info-hint")&&(i=_.matches(":hover")?_.getBoundingClientRect():void 0,u())},{...E,capture:!0}),document.addEventListener("focusin",h=>{const _=v(h.target);_&&x(_)&&_.matches(":focus-visible")&&a?.display!=="pinned"&&(c(),m(_,"preview"))},E),document.addEventListener("focusout",h=>{j(h.target)&&!j(h.relatedTarget)&&u()},E),document.addEventListener("pointerdown",h=>{a&&!j(h.target)?u():c()},{...E,capture:!0}),document.addEventListener("click",h=>{const _=v(h.target);!_||_.hasAttribute("data-info-hint")||(h.preventDefault(),a?.trigger===_&&a.display==="pinned"?u():m(_,"pinned"))},E),document.addEventListener("keydown",h=>{if(i=void 0,h.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),u();return}if(h.key!=="Escape"||(c(),!a))return;h.preventDefault(),h.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),u()},{...E,capture:!0}),window.addEventListener("resize",r,E),window.addEventListener("scroll",r,{...E,capture:!0}),{close:u,destroy(){t.abort(),u()}}}const vd={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Uu=new Set(Object.values(vd).flatMap(e=>e.fields.map(([t])=>t)));function Hu(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>Uu.has(a)&&Number.isFinite(n))}function bd(e){return vd[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Wu(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=bd(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([c,d,w,u,r],m)=>{const v=a.values?.[c];return`<label class="dep-field"${l.length===3&&m===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${d}</span>
        <input class="pacom-input" name="${c}" type="number" min="${w}" max="${u}" step="${r??1}" value="${Number.isFinite(v)?v:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function tc(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of bd(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Ss(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function hd(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${Ce("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function yd(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(j=>j.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Mc(e.activeFloorId)},i=e.lightMarkers.filter(j=>j.deviceId===a.id),c=Ya(a.connectivity,!!a.hardwareBinding),d=Ss(n,s.lightMarkers,"待后端回路灯点接口对接"),w=Ss(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),u=Ss(n,s.manageDevice,"待后端设备管理接口对接"),r=e.tree.zones.filter(j=>j.floorId===e.activeFloorId),m=e.floorDevices.filter(j=>j.category==="gateway"),v=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:m[0]?.id??""),protocol:a.hardwareBinding?.protocol??Cl[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${c.cls}">${c.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(e.getZoneLabel(a.logicalZoneId))} ｜ ${o($s[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${u}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Ce("x",16)}</button>
        </div>
      </div>

      ${e.editingDeviceMeta?`
          <form data-save-dev-meta="${o(a.id)}" class="dep-drawer-section" style="padding:10px 12px; border-radius:10px; background:var(--pacom-surface-primary); box-shadow:inset 0 0 0 var(--hw) var(--pacom-border-subtle);">
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="editDevName" value="${o(a.name)}" required ${u} />
            </label>
            <label class="dep-field">
              <span class="dep-field-label">所属功能区</span>
              <select class="pacom-select" name="editDevZone" ${u}>
                <option value="">暂不分配</option>
                ${r.map(j=>`<option value="${o(j.id)}" ${a.logicalZoneId===j.id?"selected":""}>${o(j.name)}</option>`).join("")}
              </select>
            </label>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-del-dev="${o(a.id)}" ${u}>删除设备</button>
              <div style="display:inline-flex; gap:6px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-toggle-edit-dev-meta="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${u}>保存</button>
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${o(a.id)}" ${d}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(j=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(j.channel)}</strong> ｜ ${o(j.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(j.id)}" ${d}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${Un(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${ha("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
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
                    ${m.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${m.map(j=>`<option value="${o(j.id)}" ${v.gatewayId===j.id?"selected":""}>${o(j.name)}${j.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Cl.map(j=>`<option value="${j}" ${v.protocol===j?"selected":""}>${j.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(v.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(v.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${v.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${o(v.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${v.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:Wu(e,a)}
      </div>
    </aside>
  `}function Vu(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${Hn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(f=>f.id===e.activeFloorId)??s[0],i=e.floorDevices,c=t.zones.filter(f=>f.floorId===e.activeFloorId),d=e.drawerOpen?i.find(f=>f.id===e.selectedId)??null:null,w=e.canvasSearch.trim().toLowerCase(),u=i.filter(f=>!(e.deviceFilter==="unverified"&&f.physicalInstalled||e.deviceFilter==="unplaced"&&f.planPoint||w&&!`${f.name} ${e.getZoneLabel(f.logicalZoneId)}`.toLowerCase().includes(w))),r=i.filter(f=>!f.planPoint).length,m=e.planChangeAlerts[e.activeFloorId]??null,v=i.find(f=>f.category==="lighting")??null,j=e.canvasBrush==="light_marker"&&d?.category==="lighting"&&a&&n.lightMarkers,x=!!l?.plan,C=Ss(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${x?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Ce("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Ce("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${r>0?` ｜ 未标记 ${r}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${o(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${u.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Ce("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(f=>!f.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(f=>!f.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${u.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':u.map(f=>`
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Ce("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&d?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(d.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:j?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(d.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${v?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(v.id)}">选中 ${o(Cr(v))}</button>`:""}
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
                  ${Ls(l,c,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(f=>f.planPoint).map(f=>{const L=a&&e.canvasBrush==="device"&&!e.placingMode,E=f.connectivity==="online"&&!f.physicalInstalled?"pacom-dot--warning":Ya(f.connectivity,!!f.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${f.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${f.connectivity==="offline"?"pacom-pin--offline":""} ${L?"is-draggable":""}"
                          style="left:${(f.planPoint.x*100).toFixed(2)}%; top:${(f.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(f.id)}" ${L?`data-drag-pin="${o(f.id)}"`:""}
                          title="${o(f.name)}${f.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${L?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${E}"></span>
                          <span>${o(Cr(f))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(f=>i.some(L=>L.id===f.deviceId)).map(f=>`
                            <span class="dep-light-dot" style="left:${(f.x*100).toFixed(1)}%; top:${(f.y*100).toFixed(1)}%;" title="${o(f.label)}（${o(f.channel)}）">
                              ${Ce("sparkles",12)}<span>${o(f.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${o(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Ce("upload",20)}</div>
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

        ${qi(s,e.activeFloorId,"scrubber-floor")}

        ${x?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Ce("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Ce("plus",16)}</button>
            </div>`:""}
      </main>
      ${yd(e,!1)}
    </div>
  `}function Gu(e){if(e.tree.projects.length===0)return Hn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=Ec(e),s=a.filter(x=>x.connectivity==="online").length,l=a.filter(x=>x.connectivity==="offline").length,i=a.filter(Ol).length,c=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),d=e.floorDeviceLoadState??{},w=t?Object.entries(d).filter(([,x])=>x.state!=="loaded"):e.activeFloorId&&d[e.activeFloorId]&&d[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,d[e.activeFloorId]]]:[],u=w.length>0,r=x=>u?"":`（${x}）`,m=t?Object.values(d).filter(x=>x.state==="loaded").length:u?0:1,v=u&&w.every(([,x])=>x.state==="forbidden"),j=u?m===0?v?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${m} 层，另有 ${w.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${_i("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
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
              ${Object.keys($s).map(x=>`<option value="${x}" ${e.listCategoryFilter===x?"selected":""}>${$s[x]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Ce("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(j)}</span>
        </div>

        ${e.inventoryView==="topology"?ud(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?u?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${v?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(w.map(([,x])=>x.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${c?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(x=>`
                          <tr style="${t?"":"cursor:pointer;"} ${x.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(x.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(x.name)}</div>
                              <div class="pacom-row-sub">${t?o(xn(e.tree,x.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(x.logicalZoneId))} ｜ ${o($s[x.category])} ｜ v${x.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${x.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${x.hardwareBinding?o(x.hardwareBinding.protocol.toUpperCase()):"未绑定"}</span>
                                <span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span>
                                ${x.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${x.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${x.planPoint?`${Math.round(x.planPoint.x*100)}%, ${Math.round(x.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${x.hardwareBinding?`<strong>${o(x.hardwareBinding.protocol.toUpperCase())} · ${o(x.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(x.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${x.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${x.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const C=Ya(x.connectivity,!!x.hardwareBinding);return`<span class="pacom-badge ${C.cls}">${C.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(x.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(x.id)}">查看绑定</button>
                                ${hd("dep-device-"+x.id,x.name,`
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
      ${yd(e,!0)}
    </div>
  `}function Zu(e){if(e.tree.projects.length===0)return Hn(e.canEdit,e.caps.spatial,"folder-kanban");const t=Ss(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(u=>[u.id,u])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(u=>[u.name,...u.deviceIds.map(r=>a.get(r)?.name??"")].some(r=>r.toLowerCase().includes(n))),l=s.filter(u=>u.track==="mesh_auto"),i=s.filter(u=>u.track==="cloud_biz"),c=s.find(u=>u.id===e.selectedGroupId)??s[0],d=u=>{const r=u.map(m=>a.get(m)?.name??m).slice(0,3);return r.length===0?"暂未编排成员设备":`${r.join("、")}${u.length>3?` 等 ${u.length} 台`:""}`},w=u=>{const r=u.deviceIds.map(v=>a.get(v)),m=u.track==="mesh_auto"&&u.groupType.includes("灯")&&!r.some(v=>v?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${u.id===c?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(u.id)}" aria-expanded="${u.id===c?.id}">${o(u.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(u.groupType)}</span>
          ${m?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${u.deviceIds.length} 台成员 · ${r.filter(v=>!v||v.connectivity!=="online").length} 台待检查 ｜ ${o(d(u.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(u.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${hd("dep-group-"+u.id,u.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(u.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(u.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${o(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${ha("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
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
            ${ha("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(w).join("")}
        </div>
      </section>
    </div>
    ${c?`<section class="dep-section-card"><h3>${o(c.name)} · 成员</h3>${c.deviceIds.map(u=>{const r=a.get(u);return r?`<div class="pacom-setting-row"><span>${o(r.name)} <small>${o(Ya(r.connectivity,!!r.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(u)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Ku(e){if(e.tree.projects.length===0)return Hn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&Un(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!Un(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${_i("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?ud(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(c=>c.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function fs(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function bo(e,t){return!!(e.planChangeAlerts[t.id]||Ln(t)||e.tree.zones.some(a=>a.floorId===t.id&&jn(a,t)))}function Yu(e,t,a,n="cards",s,l){const{tree:i,canEdit:c,caps:d}=e;if(i.projects.length===0)return Hn(c,d.spatial,"layers","deployment",e.hasFullSpatialInventory);const w=i.projects.find(m=>m.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!w)return ai(n);const u=i.buildings.filter(m=>m.projectId===w.id),r=(i.projectSpaces??[]).filter(m=>m.projectId===w.id&&m.kind==="shared-underground");if(e.projectDrill==="space"){const m=r.find(f=>f.id===e.activeSpaceId);if(!m)return ai(n,"楼宇");const v=l??Ml(m),j=m.relatedBuildingIds.map(f=>u.find(L=>L.id===f)?.name).filter(f=>!!f),x=(e.hasFullSpatialInventory?"已建档 ":"可见 ")+`${v.floors.length} 层`+(v.floors.length?`（${v.floors.map(f=>f.name).join("、")}）`:"")+" · "+(j.length?`连通 ${j.join("、")}`:"独立地下空间（不关联楼宇）");return`<div class="dep-building-summary">${ac(w.name)}<span class="pacom-row-sub dep-project-managed-description">${o(x)}</span></div>`+(v.mode==="plan"&&v.floor?Dp(e,m,v.floors,v.floor):em(e,m,v.floors))}if(e.projectDrill==="floor"&&e.activeSpaceId){const m=r.find(j=>j.id===e.activeSpaceId),v=m?.floors.find(j=>j.id===e.activeFloorId)??m?.floors[0];if(m&&v){const j=Zo(m,v),x=e.originBuildingId?u.find(L=>L.id===e.originBuildingId):void 0,C=x?e.sortedBuildingFloors(x.id):[...m.floors].sort((L,E)=>E.level-L.level).map(L=>Zo(m,L)),f=x?wi(e,x):[];return nc(e,{project:w,building:x,space:m,spaceFloor:v,railFloors:C,railSharedFloors:f,curFloor:j,renderBoundary:t,renderZones:a})}}if(e.projectDrill==="building"||e.projectDrill==="floor"){const m=u.find(C=>C.id===e.activeBuildingId)??u[0]??null;if(!m)return ai(n,"楼宇");const v=e.sortedBuildingFloors(m.id),j=wi(e,m);if(e.projectDrill==="floor"){const C=v.find(f=>f.id===e.activeFloorId)??v[0];if(C){if(e.session.scope.deploymentAccess==="project-directory"){const f=i.zones.filter(L=>L.floorId===C.id);return $d(w.name,m.name,C.name)+'<h3 class="dep-project-root-name">功能区</h3>'+(f.length?'<ul class="pacom-list">'+f.map(L=>"<li>"+o(L.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return nc(e,{project:w,building:m,railFloors:v,railSharedFloors:j,curFloor:C,renderBoundary:t,renderZones:a})}}return`<div class="dep-building-summary">${ac(w.name)}<span class="pacom-row-sub dep-project-managed-description">${o(Xu(v,e.hasFullSpatialInventory,j.length))}</span></div>`+(s?.mode==="plan"&&s.floor?Pp(e,m,s.floor,s.shared,j):Qu(e,m,j))}return ai(n,"楼宇")}function Xu(e,t,a=0){const n=e.filter(c=>c.kind!=="roof").length,s=e.filter(c=>c.kind==="below").length,i=(t?"本栋 ":"可见 ")+n+" 层"+(s?"（其中地下 "+s+" 层）":"");return a>0?`${i} · 连通地下 ${a} 层`:i}function ac(e){return`<nav class="dep-project-location" aria-label="返回上级"><button type="button" class="dep-project-location-link" data-proj-drill="overview" aria-label="返回项目 ${o(e)}">${Ce("arrow-left",14)} 返回项目</button></nav>`}function $d(e,t,a,n=!1){const s=n?'data-proj-drill="space"':'data-proj-drill="building"';return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" ${s}>${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function Ju(e,t,a){const n=e.hasFullSpatialInventory&&t.managedFloorMode==="whole"?Pc(t,a,e.tree.projectSpaces).length:0,s=a.some(i=>!i.areaSqm),l=[];return s&&l.push(`<button type="button" role="menuitem" tabindex="-1" data-batch-fill-area="${o(t.id)}">批量填面积</button>`),a.length&&n>0&&l.push(`<button type="button" role="menuitem" tabindex="-1" data-fill-missing-floors="${o(t.id)}">补齐缺失 ${n} 层</button>`),l.length?`<span class="pd-actions"><button type="button" class="pacom-btn pacom-btn--sm" data-object-menu aria-haspopup="menu" aria-expanded="false" aria-controls="dep-floor-batch-menu">批量维护 ${Ce("chevron-down",12)}</button><span class="pd-menu" id="dep-floor-batch-menu" popover="manual" role="menu" tabindex="-1" aria-label="批量维护操作">${l.join("")}</span></span>`:""}function Qu(e,t,a){const{caps:n}=e,s=e.sortedBuildingFloors(t.id),l=s.length?s.some(T=>_t(e.session.scope,T.id)):_t(e.session.scope),i=e.canEdit&&!l,c=e.session.scope.deploymentAccess==="project-directory",d=fs(i,n.spatial,"待后端空间建档接口对接"),w=[...s,...a.map(T=>T.floor)],u=s.filter(T=>Ro(T,c)==="missing"),r=s.filter(T=>T.plan?.imageUrl).length,m=r+u.length<s.length,v=w.filter(T=>Ro(T,c)==="missing").length,j=w.filter(T=>e.tree.zones.filter(ee=>ee.floorId===T.id).length===0).length,x=w.filter(T=>bo(e,T)).length,f=s.filter(T=>!T.areaSqm).filter(T=>T.kind==="above"?!0:T.kind==="below"?e.batchAreaIncludeBelow:T.kind==="roof"?e.batchAreaIncludeRoof:!1),L=e.floorListSearch.trim().toLowerCase(),E=L&&w.some(T=>T.name.toLowerCase()===L),h=T=>{if(E&&T.name.toLowerCase()!==L||e.floorListFilter==="missing_plan"&&Ro(T,c)!=="missing"||!c&&e.floorListFilter==="missing_zone"&&e.tree.zones.some(ee=>ee.floorId===T.id)||e.floorListFilter==="pending_review"&&!bo(e,T))return!1;if(L){const ee=e.tree.zones.filter(fe=>fe.floorId===T.id).map(fe=>fe.name).join(" ");if(!`${T.name} ${ee}`.toLowerCase().includes(L))return!1}return!0},_=s.filter(h),B=a.filter(T=>h(T.floor)),Z=new Map;for(const T of B){const ee=e.tree.projectSpaces?.find(te=>te.id===T.spaceId);if(!ee)continue;const fe=Z.get(ee.id);fe?fe.rows.push(T):Z.set(ee.id,{space:ee,rows:[T]})}const X=i&&n.spatial?Ju(e,t,s):"",H=u.length>0?"批量上传底图":"批量更新底图";return`
    <div class="dep-project-config dep-project-config--building">
    ${s.length===0&&a.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Ce("layers",20)}</div>
          <strong class="dep-empty-title">${e.hasFullSpatialInventory?"暂无楼层":"暂无可访问的楼层"}</strong>
          <span class="pacom-row-sub">${i&&n.spatial?"添加楼层后即可上传图纸。":"请联系项目管理员核对楼层资料和访问权限。"}</span>
          ${i&&n.spatial?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1">新增楼层</button>':""}
        </div>`:`
        <div class="pacom-log-toolbar dep-floor-list-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${w.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">${m?"已知缺图":"缺底图"} ${v}</button>
              ${c?"":`<button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${j}</button>`}
              ${x>0?`<button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="pending_review"}" data-floor-list-filter="pending_review">待复核 ${x}</button>`:""}
            </div>
            <input class="pacom-input" name="floorListSearch" style="width:200px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${o(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
          </div>
          ${i&&n.spatial?`<div class="dep-floor-batch-actions">
                   <button type="button" class="pacom-btn pacom-btn--sm" data-open-new-floor="1" ${d}>+ 新增楼层</button>
                   ${s.length?`<button type="button" class="pacom-btn pacom-btn--sm${u.length>0?" pacom-btn--primary":""}" data-open-batch-modal="1" ${d}>${H}</button>`:""}
                   ${X}
                 </div>`:""}
        </div>

        ${e.batchAreaOpen?`<form data-apply-batch-area="${o(t.id)}" class="pacom-card" style="padding:14px 16px; gap:10px;">
                 <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                   <div style="display:flex; align-items:flex-end; gap:14px; flex-wrap:wrap;">
                     <label class="dep-field" style="width:190px;">
                       <span class="dep-field-label">标准层面积 (m²)</span>
                       <input class="pacom-input" name="batchStdArea" type="number" step="0.1" min="1" placeholder="填写实际标准层面积" required ${d} />
                     </label>
                     <div style="display:flex; align-items:center; gap:14px; padding-bottom:6px; font-size:13px; color:var(--pacom-text-secondary); flex-wrap:wrap;">
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incBelow" data-batch-area-opt="below" ${e.batchAreaIncludeBelow?"checked":""} />包含地下层</label>
                       <label style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;"><input type="checkbox" name="incRoof" data-batch-area-opt="roof" ${e.batchAreaIncludeRoof?"checked":""} />包含屋面层（RF）</label>
                     </div>
                   </div>
                   <div style="display:inline-flex; gap:8px;">
                     <button type="button" class="pacom-btn pacom-btn--sm" data-close-batch-area="1">取消</button>
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${f.length===0||!i||!n.spatial?"disabled":""}>应用至 ${f.length} 个空缺层</button>
                   </div>
                 </div>
                 <span class="pacom-row-sub">默认回填尚未填写面积的本栋地上标准层，不改动跨栋共用地下层。</span>
               </form>`:""}

        <div class="pacom-table-card">
          <div class="dep-floor-section-bar">
            <h3 class="dep-floor-section-title">本栋楼层 · ${s.length}</h3>
            ${ha("本栋楼层范围","本栋楼层范围：含屋面层 RF。批量上传底图、批量填面积与删除楼宇均仅作用于本栋楼层。")}
          </div>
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
                ${_.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:24px 16px;"><strong>当前筛选无匹配本栋楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':_.map(T=>{const ee=e.tree.zones.filter(ie=>ie.floorId===T.id),fe=Ro(T,c),te=bo(e,T);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(T.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px; flex-wrap:wrap;">
                                  <span class="pacom-dot ${te?"pacom-dot--warning":fe==="available"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(T.name)}</strong>
                                  ${T.managementBoundary?.mode==="partial"?`<small class="pacom-row-sub">${o(T.managementBoundary.areaName)}</small>${Ln(T)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:""}
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${T.areaSqm?`${T.areaSqm} m²`:"—"}</span></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${T.plan?.imageUrl?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(t.name)} ${o(T.name)} 平面底图" data-lb-src="${o(T.plan.imageUrl)}" title="查看大图"><img src="${o(T.plan.imageUrl)}" alt="${o(T.name)}" /></button>
                                         <span class="pacom-badge ${te?"pacom-badge--warning":"pacom-badge--online"}">${te?"待复核":"已就绪"}</span>`:fe==="unreported"?'<span class="pacom-row-sub">未提供图纸信息</span>':'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  ${i&&n.spatial?`<label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1">
                                           <span>${T.plan?"替换":"上传"}</span>
                                           <input type="file" class="dep-project-file-input" name="floorPlan_${o(T.id)}" accept="image/*" data-upload-floor="${o(T.id)}" ${d} />
                                         </label>`:""}
                                </div>
                              </td>
                              <td>
                                ${ee.length>0?`<span>${ee.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(ee.slice(0,2).map(ie=>e.getZoneLabel(ie.id)).join("、"))}${ee.length>2?"…":""}</span>`:`<span class="pacom-row-sub">${c?"暂无可见功能区":"未划分"}</span>`}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${o(T.id)}">${i?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>本栋 ${_.length} / ${s.length} 层 · ${c?"可查看图纸":"已传底图"} ${r}</span>
          </div>
        </div>

        ${Array.from(Z.values()).map(({space:T,rows:ee})=>{const fe=T.relatedBuildingIds.filter(re=>re!==t.id).map(re=>e.tree.buildings.find(ge=>ge.id===re)?.name).filter(re=>!!re),ie=`连通共用地下层：${fe.length?`与 ${fe.join("、")} 共用`:"跨栋共用"}，独立核算，不随本栋批量修改或删除；请点「配置楼层」维护共用底图与功能区。`;return`
            <div class="pacom-table-card dep-shared-floor-section" aria-label="连通地下空间 ${o(T.name)}">
              <div class="dep-floor-section-bar">
                <h3 class="dep-floor-section-title">连通地下 · ${ee.length}（归属「${o(T.name)}」）</h3>
                ${ha("连通共用地下层说明",ie)}
              </div>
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
                    ${ee.map(({floor:re})=>{const ge=e.tree.zones.filter(J=>J.floorId===re.id),$e=bo(e,re),K=Ro(re,c);return`
                          <tr style="cursor:pointer;" data-drill-space="${o(T.id)}" data-drill-space-floor="${o(re.id)}" data-origin-building="${o(t.id)}">
                            <td>
                              <div style="display:inline-flex; align-items:center; gap:8px;">
                                <span class="pacom-dot ${$e?"pacom-dot--warning":K==="available"?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                <strong>${o(re.name)}</strong>
                                <span class="pacom-badge pacom-badge--neutral">共用</span>
                              </div>
                            </td>
                            <td><span class="pacom-row-sub">${re.areaSqm?`${re.areaSqm} m²`:"—"}</span></td>
                            <td>
                              <div style="display:inline-flex; align-items:center; gap:8px;">
                                ${re.plan?.imageUrl?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(T.name)} ${o(re.name)} 平面底图" data-lb-src="${o(re.plan.imageUrl)}" title="查看大图"><img src="${o(re.plan.imageUrl)}" alt="${o(re.name)}" /></button>
                                       <span class="pacom-badge ${$e?"pacom-badge--warning":"pacom-badge--online"}">${$e?"待复核":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                              </div>
                            </td>
                            <td>
                              ${ge.length>0?`<span>${ge.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(ge.slice(0,2).map(J=>e.getZoneLabel(J.id)).join("、"))}${ge.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                            </td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px;">
                                <button type="button" class="pacom-btn pacom-btn--sm" data-drill-space="${o(T.id)}" data-drill-space-floor="${o(re.id)}" data-origin-building="${o(t.id)}">${e.canEditSpace(T.id,re.id)?"配置楼层":"查看楼层"}</button>
                              </div>
                            </td>
                          </tr>`}).join("")}
                  </tbody>
                </table>
              </div>
            </div>`}).join("")}`}
    </div>
  `}function em(e,t,a){const n=e.canEditSpace(t.id),s=e.session.scope.deploymentAccess==="project-directory",l=a.filter(u=>!u.plan?.imageUrl).length,i=a.filter(u=>e.tree.zones.filter(r=>r.floorId===u.id).length===0).length,c=a.filter(u=>bo(e,u)).length,d=e.floorListSearch.trim().toLowerCase(),w=a.filter(u=>{if(e.floorListFilter==="missing_plan"&&u.plan?.imageUrl||!s&&e.floorListFilter==="missing_zone"&&e.tree.zones.some(r=>r.floorId===u.id)||e.floorListFilter==="pending_review"&&!bo(e,u))return!1;if(d){const r=e.tree.zones.filter(m=>m.floorId===u.id).map(m=>m.name).join(" ");if(!`${u.name} ${r}`.toLowerCase().includes(d))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    ${a.length===0?`<div class="dep-empty-card">
             <div class="dep-empty-icon">${Ce("layers",20)}</div>
             <strong class="dep-empty-title">暂无地下楼层</strong>
             <span class="pacom-row-sub">${n?"添加地下楼层（如 B1、B2）后即可上传图纸并划定功能区。":"请联系项目管理员核对地下空间楼层。"}</span>
             ${n?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-add-ug-levels="${o(t.id)}">+ 新增地下楼层</button>`:""}
           </div>`:`<div class="pacom-log-toolbar dep-floor-list-toolbar">
             <div class="pacom-log-filters">
               <div class="pacom-tabs" role="tablist" aria-label="地下楼层筛选">
                 <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${a.length}</button>
                 <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${l}</button>
                 ${s?"":`<button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_zone"}" data-floor-list-filter="missing_zone">缺功能区 ${i}</button>`}
                 ${c>0?`<button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="pending_review"}" data-floor-list-filter="pending_review">待复核 ${c}</button>`:""}
               </div>
               <input class="pacom-input" name="floorListSearch" style="width:200px;" data-floor-list-search placeholder="搜索楼层或功能区…" value="${o(e.floorListSearch)}" aria-label="搜索楼层或功能区" />
             </div>
             ${n?`<div class="dep-floor-batch-actions"><button type="button" class="pacom-btn pacom-btn--sm" data-open-add-ug-levels="${o(t.id)}">+ 新增地下楼层</button></div>`:""}
           </div>
           <div class="pacom-table-card">
             <div class="pacom-table-wrap">
               <table class="pacom-table">
                 <thead><tr><th>楼层</th><th>建筑面积</th><th>楼层图</th><th>功能区</th><th style="text-align:right;">操作</th></tr></thead>
                 <tbody>
                   ${w.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:24px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':w.map(u=>{const r=e.tree.zones.filter(x=>x.floorId===u.id),m=bo(e,u),v=t.floors.find(x=>x.id===u.id),j=!!(v&&In(t,v.id).current?.calibration);return`<tr style="cursor:pointer;" data-drill-space="${o(t.id)}" data-drill-space-floor="${o(u.id)}">
                               <td><div style="display:inline-flex;align-items:center;gap:8px;"><span class="pacom-dot ${m?"pacom-dot--warning":u.plan?.imageUrl?"pacom-dot--online":"pacom-dot--offline"}"></span><strong>${o(u.name)}</strong>${j?'<span class="pacom-badge pacom-badge--accent">已叠图</span>':""}</div></td>
                               <td><span class="pacom-row-sub">${u.areaSqm?`${u.areaSqm} m²`:"—"}</span></td>
                               <td><div style="display:inline-flex;align-items:center;gap:8px;">${u.plan?.imageUrl?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(t.name)} ${o(u.name)} 平面底图" data-lb-src="${o(u.plan.imageUrl)}" title="查看大图"><img src="${o(u.plan.imageUrl)}" alt="${o(u.name)}" /></button><span class="pacom-badge ${m?"pacom-badge--warning":"pacom-badge--online"}">${m?"待复核":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}</div></td>
                               <td>${r.length>0?`<span>${r.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(r.slice(0,2).map(x=>e.getZoneLabel(x.id)).join("、"))}${r.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}</td>
                               <td><div style="display:flex;justify-content:flex-end;gap:6px;"><button type="button" class="pacom-btn pacom-btn--sm" data-drill-space="${o(t.id)}" data-drill-space-floor="${o(u.id)}">${e.canEditSpace(t.id,u.id)?"配置楼层":"查看楼层"}</button></div></td>
                             </tr>`}).join("")}
                 </tbody>
               </table>
             </div>
             <div class="pacom-table-footer"><span>${w.length} / ${a.length} 层 · 已传底图 ${a.length-l}</span></div>
           </div>`}
    </div>`}function nc(e,t){const{project:a,building:n,space:s,spaceFloor:l,railFloors:i,railSharedFloors:c,curFloor:d,renderBoundary:w,renderZones:u}=t,{canEdit:r,caps:m}=e,v=!!(s&&l),j=e.session.scope.deploymentAccess==="project-directory",x=v&&j?"plan":e.floorDetailTab,C=v?e.canEditSpace(s.id,d.id):r&&m.spatial&&ga(e.tree,e.session.scope,d.id),f=v?e.canEditSpace(s.id):!1,L=v?C&&r&&m.spatial:C,E=v?C&&r&&m.spatial:C,h=v?C&&r&&m.floorDocs:r&&m.floorDocs&&ga(e.tree,e.session.scope,d.id),_=v?C&&r&&m.manageDocs:r&&m.manageDocs&&ga(e.tree,e.session.scope,d.id),B=fs(L,m.spatial,"待后端空间建档接口对接"),Z=fs(C,v?!0:m.spatial,"待后端空间建档接口对接"),X=fs(h,m.floorDocs,"待后端工程资料接口对接"),H=fs(_,m.manageDocs,"待后端工程资料删除接口对接"),T=e.tree.zones.filter(le=>le.floorId===d.id),ee=e.floorDocs.filter(le=>le.floorId===d.id),fe=e.floorDevices.filter(le=>le.floorId===d.id),te=e.floorDeviceLoadState?.[d.id],ie=v&&s?In(s,d.id):void 0,re=v?C?j?ie?.current||l?.plan?"已校准或已启用底图的地下楼层暂不可删除":"":te?.state==="loaded"?fe.length>0?`需先解绑 ${fe.length} 台设备`:"":"设备清单待核实":"当前账号无权删除该地下楼层":mi(d.id,e.tree,e.session.scope,m.spatial,e.buildingDevicesByFloor.get(d.id),te),ge=!v&&n?e.sortedBuildingFloors(n.id).filter(le=>le.id!==d.id):[],$e=C,K=ie?.draft??ie?.current,J=ie?.current?.calibration?ie.current:void 0,M=K?.widthPx&&K?.heightPx?`${K.widthPx} × ${K.heightPx} px`:d.plan?.widthPx&&d.plan?.heightPx?`${d.plan.widthPx} × ${d.plan.heightPx} px`:d.plan?`底图 v${d.plan.planVersion}`:"未上传",P=n?n.name:s.name,D=n?"返回整栋楼宇":`返回 ${s.name}`,me=Ln(d),ze=T.filter(le=>jn(le,d)),Ke=e.planChangeAlerts[d.id],ve=!!(Ke||me||ze.length>0)?`<div class="dep-replan-strip" role="region" aria-label="换图待复核提示">
         <span class="pacom-dot pacom-dot--warning" aria-hidden="true"></span>
         <span class="dep-replan-text">
           底图 v${d.plan?.planVersion??1} 待复核：
           ${me?"<strong>局部边界</strong>":"✓ 局部边界"} →
           ${ze.length>0?`<strong>功能区轮廓（${ze.length}）</strong>`:"✓ 功能区轮廓"} →
           ${Ke?"<strong>设备点位</strong>":"✓ 设备点位"}
         </span>
         <div class="dep-replan-actions">
           ${me?'<button type="button" class="pacom-btn pacom-btn--sm" data-replan-step="boundary">复核边界</button>':ze.length>0?`<button type="button" class="pacom-btn pacom-btn--sm" data-zone-list-draw="${o(ze[0].id)}">逐一复核</button>`:""}
           ${Ke?`<button type="button" class="pacom-btn pacom-btn--sm pacom-btn--primary" data-open-plan-swap-review="${o(d.id)}">确认无误</button>`:""}
         </div>
       </div>`:"",Ge=v&&s?s.relatedBuildingIds.map(le=>e.tree.buildings.find(De=>De.id===le)?.name).filter(le=>!!le):[],Te=`
    <div class="dep-l3-tab-pane" data-l3-pane="zones">
      ${T.length>0&&ge.length>0&&L?`<div class="dep-l3-action-row">
               <button type="button" class="pacom-btn pacom-btn--sm" data-open-copy-zones="${o(d.id)}" ${B}>复用至其他层…</button>
             </div>`:""}
      ${T.length===0?`<div class="dep-l3-empty-zones">
               <span class="pacom-row-sub">尚无功能区。可用模板快速生成，再在左侧图纸绘制轮廓。</span>
               <div class="dep-l3-tpl-chips">
                 ${Ac.map(le=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(le.key)}" data-tpl-floor="${o(d.id)}" ${B}>+ ${o(le.label)}</button>`).join("")}
               </div>
             </div>`:`<div class="dep-l3-zone-list">
               ${T.map(le=>e.editingZoneId===le.id?`<form class="dep-l3-zone-edit" data-save-edit-zone="${o(le.id)}" data-zone-floor="${o(d.id)}">
                          <label class="dep-field"><span class="dep-field-label">功能区名称</span><input class="pacom-input" name="zName" maxlength="80" value="${o(le.name)}" required ${B} /></label>
                          <label class="dep-field"><span class="dep-field-label">用途</span><select class="pacom-select" name="zCat" ${B}>${Object.keys(To).map(De=>`<option value="${De}" ${le.category===De?"selected":""}>${To[De]}</option>`).join("")}</select></label>
                          <div class="dep-l3-inline-btns"><button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${B}>保存</button><button type="button" class="pacom-btn pacom-btn--sm" data-cancel-edit-zone="1">取消</button></div>
                        </form>`:`<div class="dep-l3-zone-card" data-zone-card="${o(le.id)}">
                          <div class="dep-l3-zone-top">
                            <span class="dep-l3-zone-name">${o(le.name)}</span>
                            <span class="pacom-badge pacom-badge--neutral">${o(To[le.category]??le.category)}</span>
                          </div>
                          <div class="dep-l3-zone-foot">
                            <span class="pacom-row-sub">${le.outline?jn(le,d)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                            <div class="dep-l3-zone-ops">
                              ${d.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(le.id)}" ${me?'disabled title="请先复核局部部署边界"':B}>${le.outline?jn(le,d)?"复核":"轮廓":"绘制"}</button>`:""}
                              <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(le.id)}" ${B}>编辑</button>
                              <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(le.id)}" ${B}>删除</button>
                            </div>
                          </div>
                        </div>`).join("")}
             </div>`}
      <form class="dep-l3-quick-add" data-add-zone="${o(d.id)}">
        <div class="dep-l3-block-head">
          <span class="dep-field-label">快速添加功能区</span>
          ${ha("快速添加功能区说明","快速添加功能区：可先登记名称与用途，稍后再在图纸上绘制轮廓。")}
        </div>
        <div class="dep-l3-quick-row">
          <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(d.name)} 东侧区" required aria-label="新增功能区名称" ${B} />
          <select class="pacom-select" name="zoneCat" aria-label="功能区用途" ${B}>
            ${Object.keys(To).map(le=>`<option value="${le}">${To[le]}</option>`).join("")}
          </select>
        </div>
        <button type="submit" class="pacom-btn pacom-btn--sm" ${B}>+ 添加功能区</button>
      </form>
    </div>`,W=v?`data-upload-space-floor="${o(d.id)}" data-upload-space-id="${o(s.id)}"`:`data-upload-floor="${o(d.id)}"`,U=v?`data-clear-space-floor-plan="${o(d.id)}" data-clear-space-id="${o(s.id)}"`:`data-clear-floor-plan="${o(d.id)}"`,ne=$e&&d.plan&&d.managementBoundary?.mode!=="partial"&&!T.some(le=>le.outline)&&(!v||!j||!ie?.current&&!l?.plan),Le=d.managementBoundary?.mode==="partial"?`${d.managementBoundary.areaName}${me?" · 待复核":""}`:"整层托管",Pe=me?"复核边界":d.managementBoundary?.mode==="partial"?"编辑边界":"限定边界",Ye=v&&s?`<div class="dep-l3-kv-row">
         <div>
           <span class="dep-l3-kv-label">地图叠图</span>
           <span class="pacom-row-sub">${J?.calibration?`已叠入地图 · 最大残差 ${J.calibration.maxErrorM.toFixed(2)} m`:"未配准（选配）"}</span>
         </div>
         <button type="button" class="pacom-btn pacom-btn--sm" data-open-floor-cal="${o(d.id)}" data-cal-space="${o(s.id)}" ${!d.plan||!C?"disabled":""}>${J?"调整配准":"叠入地图"}</button>
       </div>`:"",oe=`
    <div class="dep-l3-tab-pane" data-l3-pane="plan">
      <div class="dep-l3-block">
        <div class="dep-l3-block-head"><span class="dep-field-label">平面底图</span><span class="pacom-row-sub">${o(M)}</span></div>
        ${d.plan?`<div class="dep-l3-plan-card">
                 <button type="button" class="dep-l3-plan-thumb" data-open-lightbox="1" data-lb-title="${o(P)} ${o(d.name)} 平面底图" data-lb-src="${o(d.plan.imageUrl)}" title="查看大图"><img src="${o(d.plan.imageUrl)}" alt="${o(d.name)}" /></button>
                 <div class="dep-l3-plan-actions">
                   <button type="button" class="pacom-btn pacom-btn--sm" data-open-lightbox="1" data-lb-title="${o(P)} ${o(d.name)} 平面底图" data-lb-src="${o(d.plan.imageUrl)}">查看大图</button>
                   ${$e?`<label class="pacom-btn pacom-btn--sm dep-project-upload"><span>替换</span><input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(d.id)}" accept="image/*" ${W} ${Z} /></label>`:""}
                   ${ne?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" ${U} ${Z}>移除</button>`:""}
                 </div>
               </div>`:`<div class="dep-l3-plan-empty">
                 <span class="pacom-row-sub">尚未上传楼层平面底图</span>
                 ${$e?`<label class="pacom-btn pacom-btn--primary pacom-btn--sm dep-project-upload"><span>上传底图</span><input type="file" class="dep-project-file-input" name="floorPlanEmptySide_${o(d.id)}" accept="image/*" ${W} ${Z} /></label>`:""}
               </div>`}
      </div>

      ${!j||Ye?`<div class="dep-l3-block">
               <div class="dep-l3-block-head">
                 <span class="dep-field-label">${j?"地图叠图":"范围与地图叠图"}</span>
                 ${ha("范围与地图叠图说明","范围与地图叠图（选配）：部署范围用于限定仅托管本层局部区域；地图叠图用于在项目地图中透视本层平面，未配准不影响划区、标设备与交付。")}
               </div>
               ${j?"":`<div class="dep-l3-kv-row">
                        <div><span class="dep-l3-kv-label">部署范围</span><span class="pacom-row-sub">${o(Le)}</span></div>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-boundary-tool ${!d.plan||!E?"disabled":""}>${Pe}</button>
                      </div>`}
               ${Ye}
             </div>`:""}

      <form class="dep-l3-block" ${v?`data-save-space-floor="${o(d.id)}" data-save-space-id="${o(s.id)}"`:`data-save-floor="${o(d.id)}"`}>
        <div class="dep-l3-block-head"><span class="dep-field-label">楼层属性</span>${j?"":`<span class="pacom-row-sub">${te?.state==="loaded"?`关联 ${fe.length} 台设备`:"设备清单待核实"}</span>`}</div>
        <div class="dep-l3-prop-grid">
          <label class="dep-field"><span class="dep-field-label">楼层名称</span><input class="pacom-input" name="fName" value="${o(d.name)}" required ${Z} /></label>
          <label class="dep-field"><span class="dep-field-label">建筑面积 (m²)</span><input class="pacom-input" name="fArea" type="number" step="0.1" value="${o(d.areaSqm??"")}" placeholder="选填" ${Z} /></label>
        </div>
        ${v&&s?`<div class="dep-l3-kv-row">
                 <div><span class="dep-l3-kv-label">归属与连通</span><span class="pacom-row-sub">${o(s.name)} · ${o(Ge.length?"连通 "+Ge.join("、"):"独立地下空间")}</span></div>
                 ${f?`<button type="button" class="pacom-btn pacom-btn--sm" data-edit-space-inline="${o(s.id)}">管理连通</button>`:""}
               </div>`:""}
        <button type="submit" class="pacom-btn pacom-btn--sm" ${Z}>保存属性</button>
      </form>

      <div class="dep-l3-block dep-l3-danger-block">
        <div class="dep-l3-kv-row">
          <div>
            <span class="dep-l3-kv-label">删除楼层</span>
            ${re?`<span class="pacom-row-sub">${o(re)}</span>`:'<span class="pacom-row-sub">移除本层底图与功能区，不可撤销</span>'}
          </div>
          <button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" ${v?`data-delete-space-floor="${o(d.id)}" data-delete-space-id="${o(s.id)}"`:`data-delete-floor="${o(d.id)}"`} ${re?`disabled title="${o(re)}"`:""}>删除</button>
        </div>
      </div>
    </div>`,Re=`
    <div class="dep-l3-tab-pane" data-l3-pane="docs">
      <div class="dep-l3-action-row">
        <span class="pacom-row-sub">共 ${ee.length} 份关联资料</span>
        <label class="pacom-btn pacom-btn--sm" style="cursor:${h?"pointer":"not-allowed"}; opacity:${h?"1":"0.45"};">
          <span>+ 关联文件</span>
          <input type="file" name="attachDoc_${o(d.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(d.id)}" style="display:none;" ${X} />
        </label>
      </div>
      ${ee.length===0?'<p class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击「+ 关联文件」挂载。</p>':`<div class="dep-l3-doc-list">${ee.map(le=>`
                <div class="dep-l3-doc-card">
                  <div class="dep-l3-doc-title">${o(le.name)}</div>
                  <div class="pacom-row-sub">${le.planVersion?`底图 v${le.planVersion}`:"通用"} · ${o(le.size)} · ${o(le.updatedAt)}</div>
                  <div class="dep-l3-doc-ops">
                    <select class="pacom-select" name="docCat_${o(le.id)}" data-doc-category="${o(le.id)}" aria-label="资料分类" ${H}>
                      ${Cp.map(De=>`<option value="${De}" ${le.category===De?"selected":""}>${De}</option>`).join("")}
                    </select>
                    <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(le.id)}">${le.fileUrl?"打开":"查阅"}</button>
                    <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(le.id)}" ${H}>删除</button>
                  </div>
                </div>`).join("")}</div>`}
    </div>`;return`
    <div class="dep-project-config dep-project-config--floor">
      <div class="dep-drill-bar">
        <div class="dep-project-heading-copy">
          <div class="dep-l3-head-row">
            ${$d(a.name,P,d.name,!n)}
            ${v&&s?Vl(e,s):""}
          </div>
          <div class="dep-project-heading-meta">
            <span class="pacom-row-sub">${d.plan?`底图 v${d.plan.planVersion}`:"待上传底图"}${j?"":` · ${T.length} 个功能区`}</span>
          </div>
        </div>
        <div class="pacom-unified-head-actions">
          ${d.plan&&!v?`<button type="button" class="pacom-btn" data-jump-floor-marking="${o(d.id)}">前往设备标记 →</button>`:""}
        </div>
      </div>

      ${ve}

      <div class="dep-floor-workbench">
        <div class="dep-fit-area">
          <button type="button" class="dep-whole-building" data-return-whole aria-label="${o(D)}" title="${o(D)}">${Ce(n?"building-2":"layers",16)}</button>
          ${qi(i,d.id,"drill-floor-btn",c)}
          ${d.plan?Wl():""}
        </div>
        <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>

        <div class="dep-l3-inspector">
          ${v&&j?'<div class="dep-l3-block-head" style="padding:2px 4px;"><span class="dep-field-label">底图与属性</span></div>':`<div class="pacom-tabs dep-l3-tabs" role="tablist" aria-label="单层配置页签">
                   <button type="button" class="pacom-tab" role="tab" aria-selected="${x==="zones"}" data-floor-detail-tab="zones">功能区 (${T.length})</button>
                   <button type="button" class="pacom-tab" role="tab" aria-selected="${x==="plan"}" data-floor-detail-tab="plan">底图与属性</button>
                   <button type="button" class="pacom-tab" role="tab" aria-selected="${x==="docs"}" data-floor-detail-tab="docs">工程资料 (${ee.length})</button>
                 </div>`}
          ${d.plan&&!j?w(d):""}
          <div class="dep-plan-preview-box" ${$e?`data-single-floor-drop="${o(d.id)}"${v?` data-single-space-id="${o(s.id)}"`:""}`:""}>
            ${d.plan?u(d,x!=="zones"):`<div class="dep-plan-empty-drop">
                     <div class="dep-empty-icon">${Ce("upload",20)}</div>
                     <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(d.name)} 尚未上传平面底图</strong>
                     <span class="pacom-row-sub">${$e?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":C?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
                     ${$e?`<label class="pacom-btn pacom-btn--primary dep-project-upload"><span>选择平面图文件</span><input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(d.id)}" accept="image/*" ${W} ${Z} /></label>`:""}
                     ${$e&&!v&&i.length>=2?'<button type="button" class="dep-l3-batch-shortcut" data-open-batch-modal="1">批量导入整栋底图 ›</button>':""}
                   </div>`}
          </div>
          <div class="dep-l3-inspector-body">
            ${x==="zones"?Te:x==="plan"?oe:Re}
          </div>
        </div>
      </div>
    </div>
  `}function ni(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(c=>c.id===a)??e.projects[0])?.id??""};if(t?.spaceId){const i=(e.projectSpaces??[]).find(w=>w.id===t.spaceId&&w.projectId===n.id&&w.kind==="shared-underground");if(!i)return{level:"overview",projectId:n.id};const c=t.originBuildingId&&e.buildings.some(w=>w.id===t.originBuildingId&&w.projectId===n.id)&&i.relatedBuildingIds.includes(t.originBuildingId)?t.originBuildingId:void 0,d=t.floorId?i.floors.find(w=>w.id===t.floorId):void 0;return d&&t.level==="floor"?{level:"floor",projectId:n.id,spaceId:i.id,originBuildingId:c,buildingId:c,floorId:d.id}:{level:"space",projectId:n.id,spaceId:i.id}}const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function Dn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function oc(e,t,a){const n=e.querySelector('[name="bFloorMode"]:checked')?.value,s=e.querySelector('[name="bUgMode"]:checked')?.value,l=s==="shared"||s==="own"||s==="none"?s:void 0,i=l==="shared"?[...e.querySelectorAll('[name="bLinkUg"]:checked')].map(d=>d.value):[],c=l&&l!=="own"?"":Dn(e,"bBelow");return{name:Dn(e,"bName"),area:Dn(e,"bArea"),usage:Dn(e,"bUsage"),address:Dn(e,"bAddress"),description:Dn(e,"bDescription"),above:Dn(e,"bAbove"),below:c,hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:n==="deferred"||n==="whole"||n==="selected"?n:"",selectedFloors:Dn(e,"bSelectedFloors"),imageUrl:t,undergroundMode:l,linkUndergroundSpaceIds:i,location:a}}function sc(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl!==void 0&&e.imageUrl!==(t.imageUrl??"")&&(s.imageUrl=e.imageUrl),e.location===null&&t.location?s.location=null:e.location&&JSON.stringify(e.location)!==JSON.stringify(t.location)&&(s.location=e.location);for(const l of["usage","address","description"]){const i=e[l].trim();i!==(t[l]??"").trim()&&(s[l]=i)}return s}function cs(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function tm(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const _o=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,am={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},oi=e=>`left:${e.x*100}%;top:${e.y*100}%`;function nm(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const c=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:c,history:[],selected:-1,cursor:c.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l,i){const{floor:c,zones:d,devices:w,canWrite:u}=l;if(!c.plan)return"";const r=e.get(c.id),m=r&&u(r.id)?r:void 0,v=d.find(E=>E.id===t.get(c.id)),j=Ln(c),x=!!(m&&(m.conflict||!tm(m,l))),C=!!m&&!x,f=m?.saving?" disabled":"",L=`<div class="dep-zone-paper"><div class="dep-zone-image">
      <img src="${o(c.plan.imageUrl)}" alt="${o(c.name)} 平面底图" draggable="false">
      ${Ls(c,d,{selectedId:v?.id,omitId:C?m.id:void 0,action:m?void 0:"pick-zone",labels:!m})}
      ${w.filter(E=>E.floorId===c.id&&E.planPoint).map(E=>`<span class="dep-zone-device" data-zone-device="${o(E.id)}" style="${oi(E.planPoint)}" title="${o(E.name)}"></span>`).join("")}
      ${C?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
        <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
      </div>`:""}
    </div></div>`;return i?.canvasOnly&&!m?`<section class="dep-zone-studio is-canvas-only" data-zone-workspace="${o(c.id)}" aria-label="楼层功能区图纸">${L}</section>`:`<section class="dep-zone-studio" data-zone-workspace="${o(c.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${m?`<strong role="heading" aria-level="3">${m.id?"编辑功能区":"绘制功能区"}</strong>`:`<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(E=>`<option value="${o(E.id)}"${E.id===v?.id?" selected":""}>${o(E.name)}${E.outline?jn(E,c)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${v&&u(v.id)?`<button type="button" class="pacom-btn pacom-btn--sm" data-zone-edit${j?" disabled":""}>${v.outline?jn(v,c)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-remove>删除</button>`:""}
          ${u()?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-zone-new${j?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${C?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(m.name)}"${f}></label>
        <label class="dep-boundary-field"><span>功能区用途</span><select class="pacom-select" data-zone-type${f}>${Object.entries(To).map(([E,h])=>`<option value="${E}"${m.category===E?" selected":""}>${h}</option>`).join("")}</select></label>
      </div>`:""}
      ${L}
      ${x?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${C?`<p class="pacom-row-sub">沿边线依次点选顶点，可拖动调整；键盘方向键移动、回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${f}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-insert${f}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-drop-vertex${f}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-undo${f}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${f}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${m.saving?"保存中…":"保存功能区"}</button></div>`:!x&&j?'<p class="pacom-row-sub">请先复核局部部署边界，再编辑功能区。</p>':""}
    </section>`}function s(l,i,c){const{floor:d,zones:w}=i,u=l.querySelector("[data-zone-workspace]");if(!u||u.dataset.zoneWorkspace!==d.id)return;const r=M=>u.querySelector(M),m=M=>{u.isConnected&&(u.outerHTML=n(i),s(l,i,c),l.querySelector(M)?.focus())},v=M=>{t.set(d.id,M),m("[data-zone-choice]")};r("[data-zone-search]")?.addEventListener("input",M=>{const P=M.currentTarget.value.trim().toLowerCase();u.querySelectorAll("[data-zone-choice] option").forEach(D=>{D.hidden=!!D.value&&!D.text.toLowerCase().includes(P)})}),r("[data-zone-choice]")?.addEventListener("change",M=>v(M.currentTarget.value)),u.querySelectorAll("[data-pick-zone]").forEach(M=>M.addEventListener("click",()=>v(M.dataset.pickZone)));const j=w.find(M=>M.id===t.get(d.id));r("[data-zone-new]")?.addEventListener("click",()=>{a(d),m("[data-zone-name]")}),r("[data-zone-edit]")?.addEventListener("click",()=>{a(d,j),m("[data-zone-name]")}),r("[data-zone-remove]")?.addEventListener("click",()=>{j&&c.remove(j)}),r("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(d.id),m("[data-zone-choice]")}),r("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(d.id),await c.reload()});const x=e.get(d.id),C=r("[data-zone-canvas]");if(!x||!C)return;const f=x,L=r("[data-zone-vertex]"),E=r("[data-zone-save]"),h=r("[data-zone-name]"),_=r("[data-zone-type]"),B=r("[data-zone-drop-vertex]"),Z=r("[data-zone-insert]"),X=r("[data-zone-undo]"),H=r("[data-zone-handles]"),T=r("[data-zone-line]"),ee=r("[data-zone-cursor]"),fe=r("[data-zone-error]"),te=r("[data-zone-count]");function ie(M){T.setAttribute("points",El(M)),H.innerHTML=M.map((P,D)=>`<i class="dep-zone-handle${D===f.selected?" is-selected":""}" style="${oi(P)}"></i>`).join(""),ee.style.cssText=oi(f.cursor)}function re(){ie(f.vertices);const M=f.insertAfter===void 0?"新增顶点":`在顶点 ${f.insertAfter+1} 后新增`;L.innerHTML=`<option value="-1">${M}</option>`+f.vertices.map((D,me)=>`<option value="${me}">顶点 ${me+1}</option>`).join(""),L.value=String(f.selected),B.disabled=f.saving||f.selected<0,Z.disabled=B.disabled||f.vertices.length>=hs,X.disabled=f.saving||!f.history.length,te.textContent=`${f.vertices.length} 个顶点`;const P=zd(d,w,f.vertices,f.id);fe.textContent=f.error||(f.vertices.length>=3?P:""),fe.hidden=!fe.textContent,E.disabled=f.saving||!f.name.trim()||!!P}function ge(M,P){f.history.push(f.vertices),f.vertices=M,cs(f,P),f.error="",re()}function $e(M){if(!f.saving)if(f.cursor=M,f.selected>=0){const P=f.vertices[f.selected];(P.x!==M.x||P.y!==M.y)&&ge(f.vertices.map((D,me)=>me===f.selected?M:D),f.selected)}else if(f.vertices.length<hs){const P=[...f.vertices];P.splice(f.insertAfter===void 0?P.length:f.insertAfter+1,0,M),ge(P,-1)}else f.error=`最多可绘制 ${hs} 个顶点。`,re()}const K=M=>{const P=C.getBoundingClientRect();return{x:_o((M.clientX-P.left)/P.width),y:_o((M.clientY-P.top)/P.height)}};let J;C.addEventListener("pointerdown",M=>{if(M.button!==0||f.saving||J)return;M.preventDefault(),C.focus({preventScroll:!0});const P=K(M),D=C.getBoundingClientRect();let me=-1,ze=M.pointerType==="touch"?13:8;f.vertices.forEach((Ke,be)=>{const ve=Math.hypot((P.x-Ke.x)*D.width,(P.y-Ke.y)*D.height);ve<ze&&(me=be,ze=ve)}),me>=0&&cs(f,me),J={id:M.pointerId,vertex:me,x:M.clientX,y:M.clientY},C.setPointerCapture(M.pointerId),re()}),C.addEventListener("pointermove",M=>{if(J?.id!==M.pointerId||J.vertex<0)return;const P=K(M);ie(f.vertices.map((D,me)=>me===J.vertex?P:D))}),C.addEventListener("pointerup",M=>{if(J?.id!==M.pointerId)return;const P=Math.hypot(M.clientX-J.x,M.clientY-J.y)>2;J.vertex<0||P?$e(K(M)):re(),J=void 0}),C.addEventListener("pointercancel",()=>{J=void 0,re()}),C.addEventListener("keydown",M=>{if(f.saving)return;const P=am[M.key];if(P){M.preventDefault();const D=M.shiftKey?.05:.01;f.cursor={x:_o(f.cursor.x+P[0]*D),y:_o(f.cursor.y+P[1]*D)},ee.style.cssText=oi(f.cursor)}else(M.key==="Enter"||M.key===" ")&&(M.preventDefault(),$e({...f.cursor}))}),L.addEventListener("change",()=>{cs(f,Number(L.value)),re(),C.focus()}),h.addEventListener("input",()=>{f.name=h.value,re()}),_.addEventListener("change",()=>{f.category=_.value}),Z.addEventListener("click",()=>{const M=f.selected,P=f.vertices[M],D=f.vertices[(M+1)%f.vertices.length];cs(f,-1),f.insertAfter=M,f.cursor={x:_o((P.x+D.x)/2),y:_o((P.y+D.y)/2)},re(),C.focus()}),B.addEventListener("click",()=>{ge(f.vertices.filter((M,P)=>P!==f.selected),-1),C.focus()}),X.addEventListener("click",()=>{f.vertices=f.history.pop(),cs(f,-1),f.error="",re(),C.focus()}),E.addEventListener("click",async()=>{if(!(E.disabled||f.saving)){f.saving=!0;for(const M of u.querySelectorAll("input,select,button"))M.disabled=!0;E.textContent="保存中…";try{const M=await c.save({id:f.id,name:f.name.trim(),category:f.category,floorId:d.id,expectedRevision:f.revision,drawing:{vertices:structuredClone(f.vertices),expectedPlanVersion:f.planVersion,expectedBoundaryRevision:f.boundaryRevision}});e.get(d.id)===f&&e.delete(d.id),t.set(d.id,M.id),c.saved(M)}catch(M){f.saving=!1,f.conflict=[404,409,412].includes(Number(M?.status))||/^(404|409|412) /.test(String(M instanceof Error?M.message:M)),f.error=(M instanceof Error?M.message:String(M)).replace(/^\d{3} [A-Z_]+: /,""),u.isConnected?m(f.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===d.id&&await c.reload()}}}),re()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},hasDraft(l){return e.has(l)},selectedId(l){return t.get(l)},select(l,i){t.set(l,i)},clear(l){e.delete(l)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const si=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function wd(e,t){const a=e.map(({x:i,y:c})=>`${i*1e3},${c*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:c})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${c*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function fi(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&Sl(e.vertices))}function gl(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Sd(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function om(e,t){if(!Sd(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="局部部署边界图纸。方向键移动，回车添加顶点。">${wd(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${fi(t)?"":" disabled"}>${t.saving?"保存中…":"保存边界"}</button>
    </div>
  </div>`}function sm(){const e=new Map;function t(n,s,l=!1){const i=n.managementBoundary,c=s?e.get(n.id):void 0,d=Ln(n),w=i?.mode==="partial";if(l){if(!s||!n.plan)return"";const r=d?"复核局部部署边界":w?"编辑局部部署边界":"设置局部部署边界";return`<button type="button" class="pacom-square-icon-btn" popovertarget="dep-floor-tools" aria-label="楼层图更多操作">${Ce("more-horizontal",16)}</button>
        <div popover="auto" id="dep-floor-tools" class="dep-action-popover" role="group" aria-label="楼层图操作"><button type="button" class="pacom-btn" data-boundary-tool>${r}</button></div>`}const u=`data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${i?.revision??0}"`;return!c&&!w?s&&n.plan?`<div hidden ${u}></div>`:"":`<section class="pacom-settings-card dep-boundary-panel" ${u} aria-label="局部部署边界">
      <div class="dep-boundary-heading">
        <div><h3>局部部署边界</h3>${w?`<p class="pacom-row-sub">${o(i.areaName)}</p>`:""}</div>
        ${d&&!c&&s?'<button type="button" class="pacom-btn" data-boundary-open>复核边界</button>':""}
      </div>
      ${d&&!c?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${c?om(n,c):""}
    </section>`}function a(n,s,l,i){const c=n.querySelector("[data-floor-management-boundary]");if(!c||c.dataset.floorManagementBoundary!==s.id||!l)return;function d(Z){c?.isConnected&&(c.outerHTML=t(s,l),a(n,s,l,i),Z&&n.querySelector(Z)?.focus())}const w=n.querySelector("[data-boundary-tool]"),u="[data-boundary-tool]",r=()=>{w?.closest("[popover]")?.hidePopover();const Z=e.get(s.id);if(Z){Z.saving||c?.querySelector("[data-boundary-mode], [data-boundary-reset]")?.focus();return}e.set(s.id,gl(s)),d("[data-boundary-mode]")};n.querySelectorAll("[data-boundary-tool]").forEach(Z=>{Z.onclick=r}),c.querySelector("[data-boundary-open]")?.addEventListener("click",r),c.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,gl(s)),d("[data-boundary-mode]")}),c.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),d(u)});const m=e.get(s.id);if(!m||!Sd(s,m))return;const v=m,j=c.querySelector("[data-boundary-canvas]"),x=c.querySelector("[data-boundary-save]"),C=c.querySelector("[data-boundary-undo]"),f=c.querySelector("[data-boundary-count]"),L=c.querySelector("[data-boundary-error]");let E=v.vertices.at(-1)??{x:.5,y:.5},h=!1;function _(){j&&(j.innerHTML=wd(v.vertices,h?E:void 0)),x&&(x.disabled=!fi(v)),C&&(C.disabled=!v.vertices.length||v.saving),f&&(f.textContent=`${v.vertices.length} 个顶点`),L&&(L.textContent=v.error,L.hidden=!v.error)}function B(Z){v.saving||(v.vertices.length>=hs?v.error=`边界最多可添加 ${hs} 个顶点。`:(v.vertices.push(Z),v.error=v.vertices.length>=3&&!Sl(v.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),_())}c.querySelector("[data-boundary-mode]")?.addEventListener("change",Z=>{v.mode=Z.currentTarget.value==="whole"?"whole":"partial",v.error="",d("[data-boundary-mode]")}),c.querySelector("[data-boundary-name]")?.addEventListener("input",Z=>{v.areaName=Z.currentTarget.value,x&&(x.disabled=!fi(v))}),c.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{v.vertices=[],v.error="",_(),j?.focus()}),C?.addEventListener("click",()=>{v.vertices.pop(),v.error=v.vertices.length>=3&&!Sl(v.vertices)?"请继续调整边界顶点。":"",_(),C.disabled&&j?.focus()}),j?.addEventListener("click",Z=>{const X=j.getBoundingClientRect();!X.width||!X.height||(E={x:si((Z.clientX-X.left)/X.width),y:si((Z.clientY-X.top)/X.height)},B(E))}),j?.addEventListener("focus",()=>{h=!0,_()}),j?.addEventListener("blur",()=>{h=!1,_()}),j?.addEventListener("keydown",Z=>{if(v.saving)return;if(Z.key==="Enter"||Z.key===" "){Z.preventDefault(),B({...E});return}const H={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[Z.key];if(!H)return;Z.preventDefault();const T=Z.shiftKey?.05:.01;E={x:si(E.x+H[0]*T),y:si(E.y+H[1]*T)},_()}),x?.addEventListener("click",async()=>{if(!fi(v))return;v.saving=!0,d();let Z;try{Z=await i({floorId:s.id,expectedPlanVersion:v.expectedPlanVersion,expectedBoundaryRevision:v.expectedBoundaryRevision,boundary:v.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:v.areaName.trim(),vertices:structuredClone(v.vertices)}}),e.get(s.id)===v&&e.delete(s.id)}catch(fe){v.error=(fe instanceof Error?fe.message:String(fe)).replace(/^\d{3} [A-Z_]+: /,""),v.saving=!1}const X=n.querySelector("[data-floor-management-boundary]");if(!X||X.dataset.floorManagementBoundary!==s.id)return;const H=Number(X.dataset.boundaryPlanVersion),T=Number(X.dataset.boundaryRevision);if(H!==v.expectedPlanVersion||T!==v.expectedBoundaryRevision&&T!==Z?.managementBoundary?.revision)return;const ee=Z??s;X.outerHTML=t(ee,l),a(n,ee,l,i),n.querySelector(Z?u:"[data-boundary-save]")?.focus()})}return{render:t,bind:a,hasDraft(n){return e.has(n)},open(n){e.has(n.id)||e.set(n.id,gl(n))},clear(n){e.delete(n)}}}function ic(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=Ka(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function uo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function vl(){return{imageSequence:0,readingImage:!1,saving:!1}}const im="pacom.web.deployState.v2";function lm(e){try{if(ba.tab){const t=ba.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function rm(e,t,a,n,s,l=new Map){let i=a;const c=Ip(t),d=sm(),w=nm(),u=[im,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),r=lm(u),m=new URLSearchParams(window.location.hash.split("?")[1]??""),v=m.get("inspect")??"",j=m.get("inspectFloor")??"",x=m.get("space")??"",C=m.get("spaceFloor")??"";let f=m.get("drawing")==="1",L=v||(f||x.startsWith("project:")||x.startsWith("building:")?x:""),E=v?j:L?C:"",h="",_=m.get("origin")??"",B=".pacom-path-trigger",Z="",X,H,T,ee,fe=m.get("view")==="list"?"list":m.get("view")==="plan"?"plan":void 0,te=!1;const ie=new Map(Object.entries(r.previewFloors??{})),re=()=>JSON.stringify([O,h||S]),ge=m.get("sec"),$e=m.get("floor");let K=ge?ge==="floorplan"||ge==="devices"?"device_marking":ge==="inventory"?"device_list":ge==="groups"?"device_groups":ge==="network"||ge==="network_topo"?"device_network":ge==="connections"?"connections":ge==="overview"||ge==="acceptance"?"acceptance":"project_config":r.activeNav??"project_config";const J=i.scope.deploymentAccess==="project-directory",M=()=>i.scope.deploymentAccess!=="project-directory"&&i.scope.canEditDeployment;J&&(K="project_config");let P=ge==="floors"?"floor":ge==="buildings"?"building":!ge&&r.projectDrill?r.projectDrill:"overview",D=Cn();const me=Ko();let ze;const Ke=new Map;for(const[y,I]of Object.entries(r.directories??{})){if(!I||!["cards","list","map"].includes(I.mode))continue;const ae=["default","name-asc","name-desc","count-asc","count-desc"],Y=I.sort==="reverse"?"name-desc":I.sort==="name"?"name-asc":I.sort;Ke.set(y,{mode:I.mode,sort:ae.includes(Y)?Y:"default",layer:I.layer==="satellite"?"satellite":"street",view3d:I.view3d===!0,selectedId:typeof I.selectedId=="string"?I.selectedId:void 0,scrollTop:Number.isFinite(I.scrollTop)?I.scrollTop:0})}const be=history.state?.catalogReturn;let ve=!0,Ge,Te,W,U,ne,Le,Pe=!1,Ye=!0,oe=K;const Re=[u,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let le,De=!1,qe="";try{const y=JSON.parse(ba.tab.getItem(Re)??"null");typeof y?.id=="string"&&typeof y.name=="string"&&(le=y)}catch{}let Oe=le?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),$=rn(Oe,i.scope);function z(y,I){const{scope:ae}=i;if(J||i.role!=="org_admin"||!y&&!I&&_t(ae)||ae.restrictedFloorIds===void 0&&_t(ae))return!1;const Y=new Set(ae.allowedProjectIds),ye=new Set(ae.allowedBuildingIds),Ae=new Set(ae.allowedFloorIds);if(!y&&!I&&Oe.projects.some(Ne=>!Y.has(Ne.id)))return!1;const it=Oe.buildings.filter(Ne=>(!y||Ne.id===y)&&(!I||Ne.projectId===I));if(it.some(Ne=>!Y.has(Ne.projectId)||!ye.has(Ne.id)))return!1;const Ue=new Set(it.map(Ne=>Ne.id));return Oe.floors.every(Ne=>!Ue.has(Ne.buildingId)||Ae.has(Ne.id)&&!_t(ae,Ne.id))}function he(){const y=new Set($.floors.map(ae=>ae.id)),I=new Set(($.projectSpaces??[]).flatMap(ae=>ae.floors.filter(Y=>ea(ae.projectId,ae.id,Y.id)).map(Y=>Y.id)));for(const ae of l.keys())!(M()&&y.has(ae))&&!I.has(ae)&&l.delete(ae)}he();let R=[];const de=new Map;let Fe={},tt={};const at=new Map;let pt=[],g={};const V=()=>({version:0,dirty:!0,lastSyncedAt:null});let k=V(),G={};const se=new Map,ce=new Set,we=new Set,_e=new Set;let nt=[],dt=[],mt=[],ht=new Set,et=[],Gt={},Dt={},Xt={},gt={},St=new Set;const da=new Map;let Ot=0,ja=!1;const zt=m.get("scope"),Ca=ep()?D.level==="all-projects"?D:{level:"project",projectId:D.projectId}:void 0,Ia=zt?zl(zt):Ca??r.workScope,wa=Ia&&Ia.level!=="all-projects"&&!$.projects.some(y=>y.id===Ia.projectId)?{level:"all-projects"}:Ia;D=bn($,wa,r.activeProjectId);const Ea=$e?$.projectSpaces?.find(y=>y.floors.some(I=>I.id===$e)):void 0,ma=!f&&x&&!x.startsWith("project:")&&!x.startsWith("building:")?$.projectSpaces?.find(y=>y.id===x&&y.kind==="shared-underground"):void 0;!v&&x&&!ma&&$.projectSpaces?.some(y=>y.id===x&&y.kind==="outdoor")&&(L=x,E=C),Ea&&(ge==="floors"||ge==="projects"||!ge)?(K="project_config",P="floor",D={level:"project",projectId:Ea.projectId},h=Ea.id):ma&&K==="project_config"&&(D={level:"project",projectId:ma.projectId},h=ma.id,P=C&&ma.floors.some(y=>y.id===C)?"floor":"space");const za=r.reviewScope,Rt=D.level!=="all-projects"&&za&&za.level!=="all-projects"&&za.projectId===D.projectId;let Ht=!(zt&&(K==="acceptance"||K==="connections"))&&Rt?bn($,za):D;(K==="connections"||K==="acceptance")&&(D=Ht),!zt&&!$e&&K==="project_config"&&!ge&&r.projectLocation?.projectId!==(D.level==="all-projects"?"":D.projectId)&&(P="overview");const yo=D.level!=="all-projects"?D.projectId:"",pn=D.level==="building"||D.level==="floor"?D.buildingId:"",pe=D.level==="floor"?D.floorId:"",Be=$e?$.floors.find(y=>y.id===$e):null,je=Be?$.buildings.find(y=>y.id===Be.buildingId):null,Ie=!!($e&&!Ea&&(!je||!$.projects.some(y=>y.id===je.projectId)));Ie&&(K="project_config",P="overview");let O=Ie?"":Ea?.projectId??ma?.projectId??je?.projectId??yo;!h&&!zt&&!$e&&!ge&&r.activeSpaceId&&$.projectSpaces?.some(y=>y.id===r.activeSpaceId&&y.projectId===O&&y.kind==="shared-underground")&&(h=r.activeSpaceId,_=r.originBuildingId??"");let S=(Ie?void 0:je?.id)??(_&&$.buildings.some(y=>y.id===_&&y.projectId===O)?_:void 0)??(pn&&$.buildings.some(y=>y.id===pn&&y.projectId===O)?pn:r.activeBuildingId&&$.buildings.some(y=>y.id===r.activeBuildingId&&y.projectId===O)?r.activeBuildingId:$.buildings.find(y=>y.projectId===O)?.id??"");const N=h?$.projectSpaces?.find(y=>y.id===h&&y.projectId===O):void 0;let A=(Ea&&$e?$e:void 0)??(ma&&C&&ma.floors.some(y=>y.id===C)?C:void 0)??(Ie?void 0:Be?.id)??(N&&r.activeFloorId&&N.floors.some(y=>y.id===r.activeFloorId)&&P==="floor"&&K==="project_config"?r.activeFloorId:void 0)??(pe&&$.floors.some(y=>y.id===pe&&y.buildingId===S)?pe:r.activeFloorId&&$.floors.some(y=>y.id===r.activeFloorId&&y.buildingId===S)&&P==="floor"&&K==="project_config"?r.activeFloorId:"");Be&&je&&!Ie&&(D={level:"floor",projectId:je.projectId,buildingId:je.id,floorId:Be.id},(K==="connections"||K==="acceptance")&&(Ht=D)),!Ie&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&Da(D);let xe="all",ke="",Ve=r.projectLocation;const Ze=new Map;let Xe=!L&&be?.path===window.location.hash&&typeof be.origin=="string"?{selector:be.origin,scrollTop:be.scrollTop}:void 0,xt=!1,rt=!1,Je=!1,We=m.get("tab")==="docs"?"docs":m.get("tab")==="plan"?"plan":"zones",Qe=null,jt="device",Pt="",Jt="",pa="all",qa=!1,ta=!1,Ba="binding",Ct=null,Yt=null;const un=new Map;let Oa=!1,Sa=!1,Na=1,Wn=0,Vn=0,Xo=m.get("tab")==="topology"?"topology":"list",Ql="",Pi=null,Jo="",As="all",Di="all",er="mesh",Bi=[],Ms=m.get("tab")==="topology"?"topology":"list",qn="",Gn="all",Ua=null,Aa=null,Ti=null,Ma=!1,Qo=m.get("tab")==="history"?"history":"checks",tr="all",Fa=null,Wt="",la=null,Zn=!le&&m.get("new")==="project"&&M()&&c.spatial;if(m.has("new")){const y=new URL(window.location.href);m.delete("new");const I=m.toString();y.hash="deployment"+(I?"?"+I:""),history.replaceState(history.state,"",y)}let Kn=Zn?ml():void 0,$o;Zn&&(O=S=A="",D=Da({level:"all-projects"}),K="project_config",P="overview");let qt=vl(),wo=!1,Fs=!1,Ha=null,nn=null,_s=!1,Ri=null,Yn=!1,es=!1,Wa=[],Xn=!1,ts=[];const as=r.markingOrigin;if(K==="device_marking"&&(!ge||$e===r.activeFloorId)&&as?.userId===i.userId&&as.orgId===t.getActiveOrganizationId?.()&&as.level==="floor"&&as.projectId===O){const y=ni($,as,O),I=$.floors.find(ae=>ae.id===y.floorId&&i.scope.allowedFloorIds.includes(ae.id));I&&(la={nav:"project_config",label:`${I.name} 配置`,projectOrigin:y})}let ns=null,mn=new Set,Ps=!0,So=null,Ds=!1,ra=null,os=null,xo=null,Jn=!1,ss="",zi=0,Oi,Bs;const Ts=new Set,ko=new Set;let Nt=null,jo=!1,is="",Rs=null,Qt=null,fn=null,Et="",fa="",Qn,An=null;function ua(y){fa="",An=null,K==="device_marking"?(Jt=y,Et=""):(Et=y,Jt="")}function Mt(y,I=null){Et="",Jt="",fa=ka(y),An=I}let yt=!1,Io;function Mn(){if(!A)return;if(h){const I=$.projectSpaces?.find(Y=>Y.id===h&&Y.projectId===O),ae=I?.floors.find(Y=>Y.id===A);if(I&&ae)return Zo(I,ae)}const y=$.floors.find(I=>I.id===A);if(y)return y;for(const I of $.projectSpaces??[]){const ae=I.floors.find(Y=>Y.id===A);if(ae)return Zo(I,ae)}}function zs(y=!1){if(K==="project_config"&&(Ve=O?ni($,{level:P,projectId:O,buildingId:S,spaceId:h||void 0,originBuildingId:_||void 0,floorId:A},O):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const I={project_config:P==="building"?"buildings":P==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},ae=new URLSearchParams({sec:I[K]});K==="project_config"&&h?(ae.set("scope","project:"+O),ae.set("space",h),P==="floor"&&A&&ae.set("spaceFloor",A),_&&ae.set("origin",_)):D.level==="floor"?ae.set("floor",D.floorId):ae.set("scope",$a(D)),K==="project_config"&&P!=="overview"&&fe&&ae.set("view",fe),L&&K==="project_config"&&(ae.set("inspect",L),E&&ae.set("inspectFloor",E),f&&ae.set("drawing","1")),P==="floor"&&K==="project_config"&&(We==="docs"||We==="plan")&&ae.set("tab",We),(K==="device_list"&&Xo==="topology"||K==="connections"&&Ms==="topology")&&ae.set("tab","topology"),K==="acceptance"&&Qo==="history"&&ae.set("tab","history");const Y="#deployment?"+ae;if(Y!==Io&&Y!==window.location.hash){const ye=(()=>{if(!Io)return!1;const Ae=new URLSearchParams(Io.split("?")[1]??""),it=new URLSearchParams(ae);return Ae.delete("tab"),it.delete("tab"),Ae.toString()===it.toString()})();Io&&!y&&!ye?history.pushState({...history.state,deploymentScopeRoute:Y},"",Y):history.replaceState(history.state,"",Y)}Io=Y}try{ba.tab&&ba.tab.setItem(u,JSON.stringify({previewFloors:Object.fromEntries(ie),directories:Object.fromEntries(Ke),activeNav:K,projectDrill:P,activeProjectId:O,activeBuildingId:S,activeSpaceId:h,originBuildingId:_,activeFloorId:A,projectLocation:Ve,workScope:D,reviewScope:Ht,markingOrigin:K==="device_marking"&&la?.projectOrigin?{...la.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function _a(y){if(!y){Yt=null;return}const I=un.get(y.id);if(I){Yt={...I.draft};return}const ae=R.filter(Y=>Y.category==="gateway");Yt={deviceId:y.id,gatewayId:y.hardwareBinding?.gatewayId??(y.category==="gateway"?y.id:ae[0]?.id??""),protocol:y.hardwareBinding?.protocol??Cl[0],networkAddress:y.hardwareBinding?.networkAddress??"",portOrChannel:y.hardwareBinding?.portOrChannel??"",modbusUnitId:String(y.hardwareBinding?.modbusUnitId??""),physicalInstalled:y.physicalInstalled}}function Pa(y){return[...$.floors.filter(I=>I.buildingId===y)].sort((I,ae)=>ti(ae.name)-ti(I.name))}function Ni(y){if(!y)return"未分配功能区";const I=$.zones.find(Y=>Y.id===y);if(!I)return y;const ae=$.floors.find(Y=>Y.id===I.floorId)??($.projectSpaces??[]).flatMap(Y=>Y.floors).find(Y=>Y.id===I.floorId);return!ae?.name||!I.name.toLowerCase().startsWith(ae.name.toLowerCase())?I.name:I.name.slice(ae.name.length).trimStart()||I.name}function ar(){([...e.querySelectorAll("[data-open-batch-modal]")].find(y=>y.getClientRects().length)??e.querySelector("[data-current-actions], [data-project-building-more], [data-bld-more]"))?.focus()}function Os(){Qt&&(wo||nn)?Qt=null:$t()}function $t(){if(!(Xn||qt.saving)){if(Nt){const y=Nt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(y)}"]`)?.focus({preventScroll:!0}))}(wo||nn)&&qt.catalogOrigin&&(Xe={selector:qt.catalogOrigin}),Yn&&(Wa=[],ts=[],queueMicrotask(ar)),Wt="",Zn&&(Xe={selector:"[data-open-new-proj]"}),Zn=!1,Kn=void 0,qt=vl(),wo=!1,Fs=!1,Ha=null,nn=null,_s=!1,Ri=null,Yn=!1,ns=null,So=null,Ds=!1,ra=null,os=null,xo=null,Jn=!1,zi++,Oi=void 0,Nt=null,jo=!1,is="",Rs=null,Qt=null}}function nr(){return!!(Zn||wo||Fs||nn||_s||Yn||ns||So||Ds||ra||os||Jn||Nt||Rs||Qt)}function eo(){if(K==="connections"||K==="acceptance"){D=Ht=bn($,Ht,O);return}if(K==="project_config"){if(!O){D={level:"all-projects"},P="overview",h=_="";return}const y=ni($,{level:P,projectId:O,buildingId:S,spaceId:h||void 0,originBuildingId:_||void 0,floorId:A},O);y.spaceId?D=bn($,{level:"project",projectId:y.projectId},y.projectId):y.level==="floor"?D={level:"floor",projectId:y.projectId,buildingId:y.buildingId,floorId:y.floorId}:y.level==="building"?D={level:"building",projectId:y.projectId,buildingId:y.buildingId}:D=bn($,void 0,y.projectId)}else D=bn($,D,O)}function Ja(y){const I=$.floors.find(ye=>ye.id===y);if(!I)return;A&&A!==I.id&&(Ct?da.set(A,{selectedId:Ct,drawerOpen:ta,drawerTab:Ba}):da.delete(A)),A=I.id,S=I.buildingId;const ae=$.buildings.find(ye=>ye.id===I.buildingId);ae&&(O=ae.projectId,D={level:"floor",projectId:ae.projectId,buildingId:ae.id,floorId:I.id});const Y=da.get(I.id);Y?(Ct=Y.selectedId,ta=Y.drawerOpen,Ba=Y.drawerTab):(Ct=null,ta=!1),Sa=!1,Qe=null,Na=1,Wn=0,Vn=0}function Fn(){if(K!=="project_config")return;const y=P==="space"?h:P==="building"?S:P==="overview"?O||"all":"",I=e.querySelector("#deployment-content");if(y&&I){Ze.set(y,I.scrollTop);const ae=Ke.get($a(D));ae&&(ae.scrollTop=I.scrollTop)}}function or(y){if(!y&&D.level==="all-projects"){O=S=h=_=A="",P="overview";return}const I=ni($,y,O);O=I.projectId,S=I.buildingId??"",h=I.spaceId??"",_=I.originBuildingId??"",A=I.floorId??"",P=I.level,Xe=I.level==="floor"?{selector:"[data-jump-floor-marking], [data-project-location-current]"}:I.level==="building"||I.level==="space"?{selector:"[data-project-location-current]",scrollTop:Ze.get(h||S)}:{selector:"[data-project-config-heading]",scrollTop:Ze.get(O)}}async function Tt(){if(J)return;const y=++Ot,I=A;if(!I){R=[],pt=[],g={},k=V(),nt=[],dt=[];return}let ae=null;const Y=[],ye=(ot,bt)=>{const{status:ct,detail:na}=Ka(bt);Y.push(ct==="forbidden"?`无权查看${ot}（403）`:`${ot}加载失败：${na}`)},[Ae,it,Ue,Ne,vt,lt,ft,wt]=await Promise.all([t.getFloorDevices(I).catch(ot=>(ae=ot,null)),t.listLightMarkers?t.listLightMarkers(I).catch(ot=>(ye("照明灯点",ot),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(I).catch(ot=>(ye("Mesh 角色",ot),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(I).catch(ot=>(ye("边缘同步",ot),V())):Promise.resolve(V()),t.listDeviceGroups?t.listDeviceGroups(I).catch(ot=>(ye("设备分组",ot),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(I).catch(ot=>(ye("工程资料",ot),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(I).catch(ot=>(ye("全层自检",ot),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(I).catch(ot=>(ye("配置版本",ot),"")):Promise.resolve("")]);if(y!==Ot||I!==A)return;if(ae!==null){const ot=ic(ae,xn($,I,!0));R=[],de.delete(I),tt[I]=ot,Mt(ot.message??"设备列表加载失败")}else R=Ra(Ae??[],I,i.scope),de.set(I,R),tt[I]={state:"loaded"},Y.length>0&&Mt(Y.join("；"));const Ee=new Set(R.map(ot=>ot.id));if(pt=it.filter(ot=>Ee.has(ot.deviceId)&&ot.floorId===I),g=Object.fromEntries(Object.entries(Ue).filter(([ot])=>Ee.has(ot))),k=Ne,G[I]=Ne,nt=vt.filter(ot=>ot.floorId===I).map(ot=>({...ot,deviceIds:ot.deviceIds.filter(bt=>Ee.has(bt))})).filter(ot=>!_t(i.scope,I)||ot.deviceIds.length>0),dt=lt,wt?Dt[I]=wt:delete Dt[I],ft?gt[I]=ft:delete gt[I],se.clear(),t.getDeviceParams){const ot=t.getDeviceParams.bind(t);await Promise.all(R.map(async bt=>{try{if(!wt)throw new Error("尚未读到楼层配置版本，请重新读取。");const ct=await ot(bt.id);if(!Hu(ct))throw new Error("参数响应格式无效");y===Ot&&se.set(bt.id,{state:"loaded",values:ct,signature:wt})}catch(ct){y===Ot&&se.set(bt.id,{state:"error",message:"设备参数读取失败。"+ka(ct)})}}))}if(y!==Ot||I!==A)return;Ct&&!R.some(ot=>ot.id===Ct)&&(Ct=null,ta=!1,Oa=!1,Yt=null);const st=R.find(ot=>ot.id===Ct);(!Yt||Yt.deviceId!==st?.id)&&_a(st)}let Ns=0,Ui=0;async function to(){if(J)return;const y=++Ui,I=D.level==="all-projects"?$.projects.map(Y=>Y.id):[D.projectId].filter(Boolean),ae=await Promise.allSettled(I.map(Y=>t.listConnections(Y)));y===Ui&&(mt=[],ht=new Set,ae.forEach((Y,ye)=>{const Ae=I[ye];Y.status==="fulfilled"?mt.push(...Y.value.filter(it=>it.projectId===Ae)):ht.add(Ae)}))}async function gn(){if(J)return;const y=++Ns,I=D,ae=Ci($,I),Y=ae.flatMap(Ee=>Pa(Ee.id)).filter(Ee=>I.level!=="floor"||Ee.id===I.floorId),ye=K==="acceptance"||I.level==="floor",Ae=K==="device_groups"&&I.level!=="floor",it=new Map;async function Ue(Ee,st,ot){try{return await ot}catch(bt){const ct=it.get(Ee)??[];ct.push(st+"读取失败。"+ka(bt)),it.set(Ee,ct);return}}const Ne=await Promise.all(ae.map(async Ee=>{const st=Y.filter(Bt=>Bt.buildingId===Ee.id),ot=st.length?st.some(Bt=>_t(i.scope,Bt.id)):_t(i.scope),[bt,ct,na]=await Promise.all([Ue(Ee.id,"图纸变更",t.listPlanChangeAlerts?.(Ee.id)),ye?Ue(Ee.id,"本期范围",t.listDeferredFloorIds?.(Ee.id)):void 0,ye&&!ot?Ue(Ee.id,"交付证据",t.listDeliverySnapshotMeta?.(Ee.id)):void 0]);return{alerts:bt,deferred:ct??[],evidence:na}})),vt=async Ee=>{let st=null;const[ot,bt,ct,na,Bt,on]=await Promise.all([t.getFloorDevices(Ee.id).catch(Va=>(st=Va,null)),ye?Ue(Ee.id,"边缘同步",t.getEdgeSyncState?.(Ee.id)):void 0,ye?Ue(Ee.id,"全层自检",t.getFloorFttRecord?.(Ee.id)):void 0,ye&&ga($,i.scope,Ee.id)?Ue(Ee.id,"交付批次",t.listDeliveryBatches(Ee.id)):void 0,ye?Ue(Ee.id,"配置版本",t.getFloorCurrentSignature?.(Ee.id)):void 0,Ae?Ue(Ee.id,"设备分组",t.listDeviceGroups?.(Ee.id)):void 0]);return{id:Ee.id,devices:ot,deviceError:st,sync:bt,ftt:ct,deliveries:na??[],signature:Bt,floorGroups:on}},lt=[];for(let Ee=0;Ee<Y.length;Ee+=4){if(y!==Ns)return;lt.push(...await Promise.all(Y.slice(Ee,Ee+4).map(vt)))}if(y!==Ns)return;at.clear(),de.clear(),tt={},G={},gt={},Xt={},St=new Set,Gt={},Dt={};const ft=new Map;for(const Ee of Ne){Object.assign(Xt,Ee.alerts),Object.assign(Gt,Ee.evidence);for(const st of Ee.deferred)St.add(st)}Fe={};const wt=[];for(const Ee of Y){const st=[...it.get(Ee.buildingId)??[],...it.get(Ee.id)??[]];st.length&&(Fe[Ee.id]=st.join("；"),wt.push(xn($,Ee.id,!0)+"："+Fe[Ee.id]))}for(const Ee of lt){if(Ee.deviceError!==null||Ee.devices===null){const st=ic(Ee.deviceError,xn($,Ee.id,!0));tt[Ee.id]=st,wt.push(st.message??"设备列表加载失败")}else de.set(Ee.id,Ra(Ee.devices,Ee.id,i.scope)),tt[Ee.id]={state:"loaded"};Ee.floorGroups&&at.set(Ee.id,Ee.floorGroups.length),Ee.sync&&(G[Ee.id]=Ee.sync),Ee.ftt&&(gt[Ee.id]=Ee.ftt),Ee.signature&&(Dt[Ee.id]=Ee.signature);for(const st of Ee.deliveries)st.floorId===Ee.id&&ft.set(st.id,st)}wt.length>0&&Mt(wt.join("；")),et=[...ft.values()].sort((Ee,st)=>st.frozenAt.localeCompare(Ee.frozenAt))}async function aa(y,I,ae=!1,Y=!1){fa="",An=null;const ye=!!(I||Y||X),Ae=ye?await t.getSession():await t.getSession().catch(()=>null);if(ye&&!Ae)throw Error("当前机构授权尚未同步");if(Ae&&(Ae.userId!==i.userId||Ae.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const it=await t.getSpatialTree();if(yt)return;const Ue=rn(it,(Ae??i).scope);if(I&&!Ue.projects.some(Ne=>Ne.id===I.id))throw Error("当前授权空间尚未返回新项目");if(ae&&T){const{record:Ne,floors:vt,changed:lt}=T,ft=Ue.buildings.find(Ee=>Ee.id===Ne.id&&Ee.projectId===Ne.projectId),wt=ft?.updatedAt&&Ne.updatedAt&&Date.parse(ft.updatedAt)>Date.parse(Ne.updatedAt);if(!ft||vt.some(Ee=>!Ue.floors.some(st=>st.id===Ee&&st.buildingId===Ne.id))||!wt&&lt.some(Ee=>JSON.stringify(ft[Ee]??null)!==JSON.stringify(Ne[Ee]??null)))throw Error("当前授权空间尚未返回已保存的楼宇资料")}if(Ae&&(i=Ae,(I||y||ae||Y)&&s?.(Ae)),Oe=it,$=Ue,he(),I?(K="project_config",P="overview",O=I.id,S=A="",D=Ht=Da({level:"project",projectId:I.id}),Et=`已创建项目「${I.name}」。`,Xe={selector:"[data-space-create-menu]"}):Y&&(O=S=A="",D=Da({level:"all-projects"}),K="project_config",P="overview",Et="",Xe={selector:$.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),y?.kind==="project"&&y.fromCatalog){O=S=A="",D=Da({level:"all-projects"});const Ne=pl(xa()),vt=Ne[Math.min(y.index,Ne.length-1)],lt=Ke.get("all");lt&&(lt.selectedId=vt?.project.id),Xe={selector:vt?Ks(vt.project.id):"[data-open-new-proj]"}}else if(y?.kind==="project")O=$.projects[Math.min(y.index,$.projects.length-1)]?.id??"",Xe={selector:O?".pacom-path-trigger":"[data-open-new-proj]"};else if(y?.kind==="building"){const Ne=$.buildings.filter(lt=>lt.projectId===O),vt=Ne[Math.min(y.index,Ne.length-1)];Xe={selector:vt?`[data-drill-building="${CSS.escape(vt.id)}"]`:"[data-space-create-menu]"}}if($.projects.length===0)O="",S="",h="",_="",A="",P="overview";else if(O&&!$.projects.some(Ne=>Ne.id===O)&&(O="",h="",_="",P="overview"),h){const Ne=$.projectSpaces?.find(vt=>vt.id===h&&vt.projectId===O&&vt.kind==="shared-underground");Ne?P==="floor"&&!Ne.floors.some(vt=>vt.id===A)&&(A="",P=_?"building":"space",_&&(h="")):(h="",_="",A="",P="overview")}else{const Ne=$.buildings.filter(lt=>lt.projectId===O);Ne.some(lt=>lt.id===S)||(S=Ne[0]?.id??"",P!=="overview"&&(P="overview"),A=""),(S?Pa(S):[]).some(lt=>lt.id===A)||(A="",P==="floor"&&(P=S?"building":"overview"))}if(eo(),await Promise.all([to(),gn()]),await Tt(),y&&(Qn=void 0),ae&&(X=void 0,T=void 0),I||Y){le=void 0;try{ba.tab.removeItem(Re)}catch{}}Q()}async function Hi(){if(!(X==="reading"||yt)){X="reading",Q();try{H?await lo(H.projectId):await aa(void 0,void 0,!0)}catch{if(yt)return;X="retry",Q(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}}async function Us(y,I=!1){if(!De){De=!0,le={id:y.id,name:y.name},qe="正在读取当前机构的授权项目…";try{ba.tab.setItem(Re,JSON.stringify(le))}catch{}Q();try{await aa(void 0,I?void 0:y,!1,I)}catch{if(!e.isConnected)return;qe=I?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{De=!1,e.isConnected&&le&&(Et="",Xe={selector:"[data-reload-created]"},Q())}}}async function Wi(y){try{await aa(y)}catch{if(!e.isConnected)return;Qn=y,Xe={selector:"[data-reload-after-deletion]"},Q()}}const sr=y=>{if(!document.body.contains(e)){Js();return}if(!(y.isComposing||y.keyCode===229)&&!((ee?.open||e.querySelector(".sp-dialog:modal, .sp-siteplan-dialog:modal"))&&y.key==="Escape")){if(y.key==="Escape"){const I=e.querySelector(".dep-action-popover:popover-open");if(I){y.preventDefault(),I.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(I.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&y.preventDefault(),qt.saving)return;fn?(fn=null,Q()):nr()?(Os(),Q()):Ma||Aa?(Ma=!1,Aa=null,Q()):Pe?(Pe=!1,Q(),e.querySelector(".pacom-path-trigger")?.focus()):Sa?(Sa=!1,Q()):ta&&fr();return}_u(y,e)}},ir=y=>{if(!document.body.contains(e)){Js();return}const I=y.target;Ma&&!I?.closest(".dep-more-wrap")&&(Ma=!1,Q()),Aa&&!I?.closest(".dep-conn-ops")&&(Aa=null,Q()),Pe&&!I?.closest('[data-role="global-space-wrap"]')&&(Pe=!1,Q())};function Hs(){const y=e.querySelector('[data-role="dep-viewport"]');y&&(y.style.transform=`translate(${Wn}px, ${Vn}px) scale(${Na})`);const I=e.querySelector('[data-role="dep-zoom-label"]');I&&(I.textContent=`${Math.round(Na*100)}%`)}let ao,Vi=!1;function no(y){return y.kind==="connection_probe"?K==="connections"&&Bo(mt,D,i.scope).some(I=>I.id===y.objectId&&I.projectId===y.projectId):y.kind==="floor_test"&&K==="acceptance"?fo(xa()).some(I=>I.id===y.floorId):O===y.projectId&&A===y.floorId}async function Eo(y,I,ae,Y,ye=!1){if(Vi||!M()||!t.runDeploymentDiagnostic)return;const Ae=y==="connection_probe"?Bo(mt,D,i.scope).find(Ne=>Ne.id===I):void 0;if(y==="connection_probe"&&!Ae)return;const it=Ae?.projectId??$.buildings.find(Ne=>Ne.id===$.floors.find(vt=>vt.id===Y)?.buildingId)?.projectId;if(!it||!i.scope.allowedProjectIds.includes(it)||Y&&!i.scope.allowedFloorIds.includes(Y))return;const Ue=ye?ao?.request:{requestId:crypto.randomUUID(),kind:y,objectId:I,projectId:it,floorId:Y,deviceIds:ae};if(!(!Ue||!no(Ue))){Vi=!0,ye||(ao=void 0),fa="",Et="",Q();try{if(y==="floor_test"&&(!Y||!ga($,i.scope,Y)))throw new Error("全层自检需要完整楼层权限。");if(y==="floor_test"&&Y&&!ye&&(Ue.configSignature=await t.getFloorCurrentSignature?.(Y),!Ue.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(yt||!no(Ue))return;const Ne=ye&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Ue.requestId,Ue):await t.runDeploymentDiagnostic(Ue),vt=Lc(Ue,Ne,t.mode);if(no(Ue)){ao={request:Ue,receipt:Ne};const ft=`${t.mode==="demo"?"演示回执":"设备回执"}：${vt.confirmed} 已确认、${vt.waiting} 待回读、${vt.failed} 失败。`;vt.failed?Mt(ft):ua(ft)}if(y==="floor_test"&&Y&&vt.total&&vt.confirmed===vt.total&&t.recordFloorFttPass){if(yt||!no(Ue))return;const lt=Ue.configSignature,ft=await t.getFloorCurrentSignature?.(Y);if(!ft||!lt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(yt||!no(Ue))return;if(lt!==ft)throw new Error("楼层配置已变化，请重新发起全层自检");const wt=await t.recordFloorFttPass(Y,vt.total,{requestId:Ue.requestId,configSignature:lt});(fo(xa()).some(Ee=>Ee.id===Y)||A===Y)&&(gt[Y]=wt)}}catch(Ne){no(Ue)&&Mt(`未取得有效设备回执。${ka(Ne)}`)}finally{Vi=!1,Q()}}}function lr(y){Eo("device_test",y.id,[y.id],y.floorId)}async function rr(y){const I=de.get(y)??[],ae=Wo(xa(),y);if(ae.deferred||ae.blockers.some(Y=>!Y.includes("FTT"))||!I.length||G[y]?.dirty||I.some(Y=>!Y.planPoint||!Y.physicalInstalled||!Y.hardwareBinding||Y.connectivity!=="online")){Mt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),Q();return}await Eo("floor_test",y,I.map(Y=>Y.id),y)}function kd(){const y=R.filter(Un),I=[],ae=y.filter(lt=>lt.connectivity==="offline"),Y=y.filter(Ol),ye=y.filter(lt=>lt.connectivity==="online"),Ae=y.filter(lt=>!lt.planPoint),it=y.filter(lt=>g[lt.id]?.proxy).length,Ue=y.filter(lt=>g[lt.id]?.relay).length,Ne=y.length?Ue/y.length:0;y.length===0?I.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ae.length>0&&ae.forEach(lt=>I.push({level:"fail",title:`无线节点不可达：${lt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:lt.id})),Y.length>0&&I.push({level:"warn",title:`尚有 ${Y.length} 台无线节点待绑定入网`,detail:`${Y.map(lt=>lt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:Y[0]?.id}),ae.length===0&&Y.length===0&&ye.length>0&&I.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${ye.length} 台已绑定无线节点均正常响应心跳。`})),y.length>0&&it<1?I.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):it>0&&I.push({level:"ok",title:`代理节点配置合理（${it} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ne>.25&&y.length>=4&&I.push({level:"warn",title:`中继比例偏高（${Math.round(Ne*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),Ae.length>0&&I.push({level:"warn",title:`尚有 ${Ae.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Bi=I;const vt=I.filter(lt=>lt.level!=="ok").length;ua(`已完成无线蓝牙 Mesh 网络体检（检测 ${y.length} 台节点，在线 ${ye.length} 台，待处理 ${vt} 项）。`),Q()}function jd(){const y=xa(),I=Ne=>xn($,Ne,!0);if(K==="acceptance"){const Ne=fo(y),vt=Ne.length?Ne.some(bt=>_t(i.scope,bt.id)):_t(i.scope);if(Ne.some(bt=>Fe[bt.id])||vt){Mt("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),Q();return}const lt=fo(y).filter(bt=>!y.deferredFloorIds.has(bt.id)),ft=lt.filter(bt=>tt[bt.id]&&tt[bt.id].state!=="loaded");if(ft.length>0){const bt=ft.map(ct=>tt[ct.id]?.message??`${I(ct.id)}：设备读取失败`).join("；");Mt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${bt}）。`),Q();return}const wt=[`[楼层部署汇总 - ${Vr(y)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...lt.map(bt=>{const ct=Wo(y,bt.id),na=_c(y,bt.id,ct);return[I(bt.id),ct.deferred?"本期不纳入（暂缓）":"纳入本期",ct.planAlert?"换图待核对":ct.hasPlan?`已就绪(v${bt.plan?.planVersion??1})`:"待传底图",`${ct.placedCount}/${ct.deviceCount}`,`${ct.boundVerifiedCount}/${ct.deviceCount}`,`${ct.onlineCount}/${ct.deviceCount}`,ct.deferred?"本期不纳入":ct.deviceCount===0?"未部署":ct.syncDirty?"待同步":"已同步",ct.deferred?"不适用":ct.deviceCount===0?"未部署":ct.fttRecord?"已通过":"未自检",na.label,na.currentVersionTag||"—",ct.blockers.join(" / ")||"无"].map(Za).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...lt.flatMap(bt=>(de.get(bt.id)??[]).map(ct=>[I(bt.id),ct.name,ct.category,Ni(ct.logicalZoneId),ct.planPoint?`${Math.round(ct.planPoint.x*100)}%/${Math.round(ct.planPoint.y*100)}%`:"未标记",ct.hardwareBinding?`${ct.hardwareBinding.protocol} ${ct.hardwareBinding.networkAddress}`:"未绑定",ct.physicalInstalled?"已复核":"待复核",Ya(ct.connectivity,!!ct.hardwareBinding).label].map(Za).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...et.filter(bt=>lt.some(ct=>ct.id===bt.floorId)).map(bt=>{const ct=Rn(y,bt),na=Gt[bt.id],Bt=na?.signedOffBy?`签收:${na.signedOffBy}`:na?.rejectedBy?`退回:${na.rejectedBy}`:"—";return[bt.versionTag,I(bt.floorId),`${bt.verifiedCount}/${bt.deviceCount}`,ct.actionLabel,ct.validityLabel,ct.latestEffectiveVersion,bt.frozenBy,Bt,bt.frozenAt,bt.note??""].map(Za).join(",")})],Ee=new Blob([`\uFEFF${wt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),st=URL.createObjectURL(Ee),ot=document.createElement("a");ot.href=st,ot.download=`pacom-deployment-checklist-${Vr(y).replaceAll(" / ","-")}.csv`,ot.click(),URL.revokeObjectURL(st);return}const ae=K==="device_list"?Ec(y):R,Y=(K==="device_list"&&D.level!=="floor"?Object.entries(tt):A&&tt[A]?[[A,tt[A]]]:[]).filter(([,Ne])=>Ne.state!=="loaded");if(Y.length>0&&ae.length===0){Mt(`当前范围设备列表读取失败或无权查看，无法导出：${Y.map(([,Ne])=>Ne.message).filter(Boolean).join("；")}`),Q();return}const ye=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...ae.map(Ne=>[xn($,Ne.floorId,!0),Ne.name,Ne.category,Ni(Ne.logicalZoneId),Ne.planPoint?`${Math.round(Ne.planPoint.x*100)}%/${Math.round(Ne.planPoint.y*100)}%`:"未标记",Ne.hardwareBinding?`${Ne.hardwareBinding.protocol} ${Ne.hardwareBinding.networkAddress}`:"未绑定",Ne.physicalInstalled?"已复核":"待复核",Ya(Ne.connectivity,!!Ne.hardwareBinding).label].map(Za).join(",")),...Y.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...Y.map(([Ne,vt])=>[I(Ne),vt.state==="forbidden"?"无权查看（403）":"读取失败",vt.message??""].map(Za).join(","))]:[]],Ae=new Blob([`\uFEFF${ye.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),it=URL.createObjectURL(Ae),Ue=document.createElement("a");Ue.href=it,Ue.download="pacom-device-list.csv",Ue.click(),URL.revokeObjectURL(it),Y.length>0&&(Mt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${Y.map(([Ne])=>I(Ne)).join("、")}`),Q())}async function Id(y){const I=$.buildings.find(Y=>Y.id===y);if(!I||!t.upsertFloor)return 0;if(!M()||!z(I.id)||I.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const ae=Pc(I,Pa(I.id),$.projectSpaces);for(const Y of ae)await t.upsertFloor({buildingId:I.id,kind:Y.kind,level:Y.level,name:Y.name,expectedBuildingPlan:{aboveFloors:I.aboveFloors,belowFloors:I.belowFloors,hasRoof:I.hasRoof}});return ae.length}function Ed(y,I){const ae=Rn(xa(),y,I),Y=[`[PACOM Station 单批交付快照 - ${y.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[y.versionTag,ae.actionLabel,ae.validityLabel,ae.latestEffectiveVersion,I.floorName,I.planVersion>0?`v${I.planVersion}`:"无底图",`v${I.edgeSyncVersion}`,`${y.verifiedCount}/${y.deviceCount}`,y.frozenBy,y.frozenAt,I.signedOffBy??"—",I.signedOffAt??"—",I.rejectedBy??"—",I.rejectReason??"—",I.signOffNote??y.note??""].map(Za).join(","),"","[逐设备核验快照]",...I.snapshotSource==="legacy_missing"?[Za("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...I.devices.map(Ue=>[Ue.name,Ue.category,Ue.zoneLabel,Ue.placed&&Ue.planX!==void 0&&Ue.planY!==void 0?`${Math.round(Ue.planX*100)}%/${Math.round(Ue.planY*100)}%`:Ue.placed?"已标记":"未标记",Ue.gatewayName??"—",Ue.bound?`${(Ue.protocol??"").toUpperCase()} ${Ue.address??""}`:"未绑定",Ue.portOrChannel??"—",Ue.paramsSummary??"默认参数",Ue.physicalInstalled?"已复核":"待复核",Ya(Ue.connectivity,Ue.bound).label].map(Za).join(","))]],ye=new Blob([`\uFEFF${Y.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),Ae=URL.createObjectURL(ye),it=document.createElement("a");it.href=Ae,it.download=`pacom-snapshot-${y.versionTag}.csv`,it.click(),URL.revokeObjectURL(Ae)}function cr(){return D.level==="all-projects"?ht.size:Number(ht.has(D.projectId))}function Ld(){const y=Bo(mt,D,i.scope).filter($i).length,I=cr(),Y=(y?`当前范围有 ${y} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(I?`${I} 个项目的通道未能读取。`:""),ye=(Ae,it,Ue,Ne)=>`
      <button type="button" class="pacom-unified-item" aria-current="${K===Ae}" data-dep-nav="${Ae}" ${Ne&&Ue?`data-info-hint="${o(Ne)}"`:""}>
        ${it?Ce(it,16):""}
        <span>${Ao[Ae].title}</span>
        ${Ue?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Ue}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${Qn||le||X?'inert aria-disabled="true"':""}>
        ${ye("project_config","layers")}
        ${J?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${K.startsWith("device_")&&!Ye}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${Ye}" aria-controls="dep-device-children" aria-label="${Ye?"收起":"展开"}设备部署子菜单">${Ce("network",16)}${Ce("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${Ye?"":"hidden"}>
            ${ye("device_marking")}
            ${ye("device_list")}
            ${ye("device_groups")}
            ${ye("device_network",void 0,A&&D.level==="floor"&&k.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${ye("connections","plug",y?"crit":I?"warn":void 0,Y)}
        ${ye("acceptance","clipboard-check")}`}
      </nav>
    `}function Lo(y=O){return $.projectSpaces?.find(I=>I.projectId===y&&I.kind==="outdoor")}function Gi(y,I){const ae=y==="building"?"楼宇":y==="space"?"空间":"项目",Y=y==="building"?$.buildings.find(ft=>ft.id===S)?.name:y==="space"?$.projectSpaces?.find(ft=>ft.id===h)?.name:$.projects.find(ft=>ft.id===O)?.name;if(!Y)return"";const ye=y==="project"&&(vn(O)||!!(Lo()?.sheets?.current||Lo()?.sheets?.draft));if(!I&&!ye)return'<button type="button" class="catalog-view-record" '+(y==="space"?"data-current-space-read":"data-current-read")+" data-current-direct>查看"+ae+"资料</button>";const Ae="current-object-actions",it=o(Y)+"的操作",Ue=y==="space"?"data-current-space-read":"data-current-read",Ne=y==="space"?"data-current-space-edit":"data-current-edit",vt=y==="space"?"编辑名称与连通":"编辑"+ae,lt=ye?'<hr role="separator"><button type="button" role="menuitem" tabindex="-1" data-open-site-plan="1">'+Ce("map",16)+"<span>项目总平面图</span></button>":"";return'<span class="pd-actions catalog-current-actions"><button type="button" class="pd-more" data-object-menu data-current-actions aria-haspopup="menu" aria-expanded="false" aria-controls="'+Ae+'" aria-label="'+it+'" title="'+ae+'操作"><span class="pd-more-face">'+Ce("more-horizontal",16)+'</span></button><span role="menu" popover="manual" tabindex="-1" class="pd-menu" id="'+Ae+'" aria-label="'+it+'"><button type="button" role="menuitem" tabindex="-1" '+Ue+">"+Ce("eye",16)+"<span>查看"+ae+"资料</span></button>"+(I?'<button type="button" role="menuitem" tabindex="-1" '+Ne+">"+Ce("pencil-line",16)+"<span>"+vt+"</span></button>":"")+lt+"</span></span>"}let Ws=!1;function Zi(y){return D.level==="all-projects"||!y.trim()?"请先选择一个项目":y!==D.projectId||y!==O?"当前项目已切换，请重新确认。":K!=="connections"||!M()||!i.scope.allowedProjectIds.includes(y)?"当前账户无权重启此项目的边缘服务":t.restartEdgeService?Ws?"正在提交重启请求":"":"待后端边缘维护接口对接"}function Ki(y){if($.projects.length===0)return"";if(K==="project_config"){if(P==="space"||P==="floor"&&h&&!_)return'<div class="catalog-actions">'+Gi("space",ea(O,h))+"</div>";if(P!=="overview")return'<div class="catalog-actions">'+Gi("building",y&&c.updateBuilding&&i.scope.allowedBuildingIds.includes(S))+"</div>";if(D.level!=="all-projects"){const ae=vn(O),Y=(y&&c.createBuilding?'<button type="button" role="menuitem" tabindex="-1" class="pd-menu-item-rich" data-open-new-bld>'+Ce("building-2",16)+'<span class="pd-menu-item-copy"><span>楼宇</span><small>新建楼宇及本栋楼层</small></span></button>':"")+(ae?'<button type="button" role="menuitem" tabindex="-1" class="pd-menu-item-rich" data-new-space>'+Ce("layers",16)+'<span class="pd-menu-item-copy"><span>地下空间</span><small>跨栋共用或独立地下层</small></span></button>':"");return'<div class="catalog-actions">'+Gi("project",c.updateProject&&(y||!!i.scope.projectProfileWriteIds?.includes(O)))+(Y?'<button type="button" class="pacom-btn pacom-btn--primary" data-space-create-menu aria-haspopup="menu" aria-expanded="false" aria-controls="sp-create-menu">'+Ce("plus",14)+"<span>创建</span>"+Ce("chevron-down",14)+'</button><div class="pd-menu" tabindex="-1" role="menu" aria-label="创建" id="sp-create-menu" popover="manual">'+Y+"</div>":"")+"</div>"}const I=uo(y,c.spatial,"待后端空间建档接口对接");return y?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${I}>${Ce("plus",16)}<span>创建项目</span></button>`:""}if(K.startsWith("device_")&&D.level!=="floor"){const I=K==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(K==="device_network")return"";const ae=K==="device_groups",Y=fo(xa()).length?uo(y,ae?c.deviceGroups:c.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return I+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ae?"group":"device")+'" '+Y+">"+(ae?"+ 新建分组":"+ 新增设备")+"</button>"}if(K==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${uo(y,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(K==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!y||R.length===0?`disabled title="${y?tt[A]?.state!=="loaded"?o(tt[A]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${uo(y,c.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(K==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${uo(y,c.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(K==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${ce.has(A)?"disabled":uo(y&&ga($,i.scope,A),c.edgeSync,"待后端边缘同步接口对接")}>${k.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(K==="connections"){const I=Zi(O),ae=I?`disabled title="${o(I)}"`:"";return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Ma}" aria-label="更多操作" title="更多操作">${Ce("more-horizontal",16)}</button>
          ${Ma?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${ae}>
                     ${Ce("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${uo(y,c.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Yi(y){return $.projectSpaces?.find(I=>I.floors.some(ae=>ae.id===y))}function oo(y){const I=Yi(y.id);return{floor:y,zones:$.zones.filter(ae=>ae.floorId===y.id),devices:R.filter(ae=>ae.floorId===y.id),canWrite:ae=>!t.upsertZone||!M()?!1:I?ea(I.projectId,I.id,y.id):i.scope.allowedFloorIds.includes(y.id)&&(!_t(i.scope,y.id)||!!(ae&&i.scope.allowedZoneIds?.includes(ae)))}}function dr(y){const I=$.floors.find(ae=>ae.id===y.floorId)??(y.floorId===A?Mn():void 0);!I||!oo(I).canWrite(y.id)||($t(),Qt={title:`删除功能区「${y.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:y.id,revision:y.revision??0}},Q())}function pr(y){if(!t.saveFloorManagementBoundary||!M())return!1;const I=Yi(y);return I?ea(I.projectId,I.id,y):!_t(i.scope,y)&&i.scope.allowedFloorIds.includes(y)}function Xi(y){if(!M())return!1;const I=Yi(y);return I?ea(I.projectId,I.id,y):ga($,i.scope,y)}function xa(){return{session:i,hasFullSpatialInventory:z(P==="building"||P==="floor"?S:void 0,D.level==="all-projects"?void 0:O),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:M(),isDemoMode:t.mode==="demo",caps:c,tree:$,activeNav:K,projectDrill:P,activeProjectId:O,activeBuildingId:S,activeSpaceId:h,originBuildingId:_,activeFloorId:A,floorDevices:K==="device_list"&&D.level!=="floor"?[...de.values()].flat():R,buildingDevicesByFloor:de,floorDeviceLoadState:tt,floorGateReadErrors:Fe,lightMarkers:pt,meshRoles:g,edgeSync:k,edgeSyncByFloor:G,deviceParams:se,groups:nt,floorDocs:dt,connections:mt,unreadConnectionProjects:cr(),buildingDeliveries:et,deliverySnapshotMetaMap:Gt,floorCurrentSignatures:Dt,planChangeAlerts:Xt,floorFttRecords:gt,deferredFloorIds:St,floorListFilter:xe,floorListSearch:ke,batchAreaOpen:xt,batchAreaIncludeBelow:rt,batchAreaIncludeRoof:Je,floorDetailTab:We,editingZoneId:Qe,canvasBrush:jt,canvasSearch:Pt,canvasNotice:Jt,deviceFilter:pa,hudPoolOpen:qa,drawerOpen:ta,drawerTab:Ba,selectedId:Ct,bindingDraft:Yt,bindingDraftVersion:Ct?un.get(Ct)?.version:void 0,editingDeviceMeta:Oa,placingMode:Sa,zoom:Na,panX:Wn,panY:Vn,listSearch:Jo,inventoryView:Xo,groupSearch:Ql,selectedGroupId:Pi,listStatusFilter:As,listCategoryFilter:Di,topoMode:er,meshFindings:Bi,connViewMode:Ms,connSearch:qn,connStatusFilter:Gn,expandedConnId:Ua,selectedTopoConnId:Ua,viewScope:D,connMenuOpenId:Aa,copiedEndpointId:Ti,connMoreOpen:Ma,acceptanceFilter:tr,progressView:Qo,batchFttResult:Fa,modalError:Wt,returnTrail:la,showNewProjectModal:Zn,registration:Kn,organizationName:n,showEditProjectModal:wo,editingProject:qt.project,showNewBuildingModal:Fs,bldFormDraft:Ha,editingBuildingId:nn,showNewFloorModal:_s,floorFormDraft:Ri,showBatchModal:Yn,batchDropActive:es,pendingBatchUploads:Wa,batchBusy:Xn,batchCompleted:ts,copyZoneSourceFloorId:ns,copyTargetFloorIds:mn,copyIncludeOutlines:Ps,showNewDevModal:Ds,groupModal:ra,connModal:os,connFormDraft:xo,showFreezeModal:Jn,freezeNoteDraft:Oi,writingSnapshot:Ts.has(ss),freezeTargetFloorId:ss,snapshotDetailModal:Nt,snapshotRejectOpen:jo,snapshotRejectReason:is,planSwapReviewFloorId:Rs,confirmDialog:Qt,lightboxPlan:fn,sortedBuildingFloors:Pa,canEditSpace:(y,I)=>ea(O,y,I),getZoneLabel:Ni}}const ur=new Map;let Ji;const Cd=Fu(e);function qd(y){const I=qt;if(I.deletion&&(Co(),y.querySelector("[data-retry-object-inventory]").onclick=()=>{Vs()}),Kn&&y.matches("[data-create-project],[data-save-project]")){$o=new AbortController;const lt=()=>I===qt&&!yt&&e.isConnected,ft=()=>lt()&&!I.saving&&(M()||!!I.project&&!!i.scope.projectProfileWriteIds?.includes(I.project.id)),wt=I.project;if(y.matches("[data-save-project]")&&(!wt||y.dataset.saveProject!==wt.id))return;Lu(y,Kn,!M()&&wt&&i.scope.projectProfileWriteIds?.includes(wt.id)?void 0:t.projectMap,wt?{kind:"edit",project:wt,save:async Ee=>{if(!ft()||!t.updateProject||!i.scope.allowedProjectIds.includes(wt.id))throw Error("当前账号无法修改此项目。");I.saving=!0;try{await t.updateProject(wt.id,Ee)}finally{I.saving=!1,lt()&&Co()}lt()&&($t(),Et=`已保存项目「${Ee.name??wt.name}」信息。`,await Hi())}}:{kind:"create",save:async Ee=>{if(!ft()||!t.createProject)throw Error("当前账号无法创建项目。");I.saving=!0;let st;try{st=await t.createProject(Ee)}finally{I.saving=!1}lt()&&($t(),await Us(st))}},$o.signal);return}const ae=y.matches("[data-create-bld]"),Y=I.building,ye=()=>M()&&(ae?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(y.dataset.createBld??""):!!t.updateBuilding&&!!Y&&i.scope.allowedBuildingIds.includes(Y.id));$o=new AbortController,Jc(y,$o.signal),ae&&Du(y);const Ae=y.querySelector("[data-copy-building-address]");Ae&&(Ae.onclick=()=>{!ye()||I.saving||(y.querySelector("[name=bAddress]").value=Ae.dataset.copyBuildingAddress??"",Ue())});const it=y.querySelector("[data-clear-building-location]");it&&(it.onclick=()=>{!ye()||I.saving||(Ha=oc(y,Ha?.imageUrl,null),Q())});const Ue=()=>{const lt=y.querySelector('button[type="submit"]'),ft=oc(y,Ha?.imageUrl,Ha?.location);Ha=ft;const wt=!ae&&Y?sc(ft,Y):null,Ee=ae?!!ft.name.trim()&&Ii(ft).ok:!!wt&&Object.keys(wt).length>0,st=y.querySelector("[data-plan-impact]"),ot=wt&&Y?Od(Y,wt,$.floors,z(Y.id)):"";st&&(st.textContent=ot,st.hidden=!ot),lt.disabled=!ye()||I.saving||I.readingImage||!Ee||!!ot||y.matches(":invalid")};y.addEventListener("input",Ue),y.addEventListener("change",Ue),Ue(),I.saving&&Ne();function Ne(){y.setAttribute("aria-busy","true"),y.querySelectorAll("input,button,select,textarea").forEach(lt=>{lt.disabled=!0})}const vt=y.querySelector("[data-object-image]");y.querySelector("[data-remove-photo]").onclick=()=>{!ye()||I.saving||(I.imageSequence++,I.readingImage=!1,Ha&&(Ha.imageUrl=""),Q(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},Xc(y,()=>!ye()||I.saving,async lt=>{if(!lt||!ye()||I.saving)return;const ft=++I.imageSequence;I.readingImage=!0,vt.value="",vt.focus({preventScroll:!0}),Wt="",y.querySelector("[data-object-error]").textContent="",Ue();try{if(!["image/jpeg","image/png","image/webp"].includes(lt.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const wt=await pi(lt,1200,.84);if(I!==qt||ft!==I.imageSequence||!e.isConnected)return;Ha&&(Ha.imageUrl=wt)}catch(wt){if(I!==qt||ft!==I.imageSequence)return;Wt=ka(wt)}finally{I===qt&&ft===I.imageSequence&&e.isConnected&&(I.readingImage=!1,Q())}}),y.addEventListener("submit",async lt=>{if(lt.preventDefault(),I!==qt||I.saving||I.readingImage||!ye()||(Ue(),y.querySelector('button[type="submit"]').disabled||!y.reportValidity()))return;const ft=Ha;I.saving=!0,Ne();let wt,Ee;try{if(ft&&ae){const st=Ii(ft);if(!st.ok||!ft.floorMode)throw new Error("请检查楼层范围。");const ot=y.dataset.createBld,bt=ft.floorMode==="whole"&&ft.undergroundMode==="shared"?(ft.linkUndergroundSpaceIds??[]).filter(oa=>{const Zt=$.projectSpaces?.find(sa=>sa.id===oa&&sa.projectId===ot&&sa.kind==="shared-underground");return!!(Zt&&ea(ot,Zt.id))}):[],ct={projectId:ot,name:ft.name.trim(),managedFloorMode:ft.floorMode,aboveFloors:st.aboveFloors,belowFloors:st.belowFloors,hasRoof:st.hasRoof,areaSqm:ft.area?Number(ft.area):null,imageUrl:ft.imageUrl,usage:ft.usage.trim()||void 0,address:ft.address.trim()||void 0,description:ft.description.trim()||void 0,floors:st.floors,location:ft.location??void 0,linkUndergroundSpaceIds:bt.length?bt:void 0},na=JSON.stringify(ct);I.createRequest?.key!==na&&(I.createRequest={key:na,id:crypto.randomUUID()});const Bt=await t.createBuildingWithFloors({...ct,requestId:I.createRequest.id});if(I!==qt||!e.isConnected)return;const on=[];if(t.mode!=="demo"&&bt.length&&t.changeProjectSpace)for(const oa of bt){const Zt=$.projectSpaces?.find(sa=>sa.id===oa&&sa.projectId===ct.projectId&&sa.kind==="shared-underground");if(Zt&&ea(ct.projectId,Zt.id)&&!Zt.relatedBuildingIds.includes(Bt.building.id))try{await t.changeProjectSpace(ct.projectId,Zt.id,Zt.revision??0,{op:"related-buildings",relatedBuildingIds:[...Zt.relatedBuildingIds,Bt.building.id]})}catch{on.push(Zt.name)}}T={record:Bt.building,floors:Bt.floors.map(oa=>oa.id),changed:[]},Fn(),fe=void 0,h=_="",S=Bt.building.id;const Va=Bt.floors.length===1?Bt.floors[0]:void 0;A=Va?.id??"",P=Va?"floor":"building",We="zones",xe="all",ke="",wt={selector:"[data-project-location-current]"};const Ft=on.length?`（以下地下空间连通失败，请在地下空间设置中手动关联：${on.join("、")}）`:"";Ee=(Va?`已创建「${Bt.building.name}」，请上传 ${Va.name} 底图。`:Bt.floors.length?`已创建「${Bt.building.name}」及 ${Bt.floors.length} 个楼层。`:`已创建「${Bt.building.name}」。`)+Ft}else{const st=sc(ft,Y),ot=await t.updateBuilding(Y.id,st);if(I!==qt||!e.isConnected)return;if(ot.projectId!==Y.projectId)throw Error("楼宇保存回执与当前项目不符。");T={record:ot,floors:[],changed:Object.keys(st)},Ee=`已保存楼宇「${ft.name.trim()}」参数。`}}catch(st){I===qt&&e.isConnected&&(I.saving=!1,Wt=ka(st),Q());return}I!==qt||!e.isConnected||(I.saving=!1,$t(),Et=Ee,wt&&(Xe=wt),await Hi())})}function Q(){if(bi(e,Q)||Pe&&me.deferWhileComposing(Q)||yt||qt.saving&&Kn&&e.querySelector("form.reg-form"))return;Ge?.(),Ge=void 0,Te?.(),Te=void 0,W?.(),W=void 0,Le?.(),Le=void 0,U?.(),U=void 0,ee?.open&&ee.close(),ee?.remove(),ee=void 0,Bs?.(),$o?.abort();const y=Cd();Ji?.(),K!==oe&&K.startsWith("device_")&&(Ye=!0),oe=K,K!=="project_config"&&(L=E=""),X||zs(),Xs.close();const I=xa(),{canEdit:ae}=I,Y=i.scope.activeOverrides.find(Ft=>Ft.module==="deployment"&&Ft.status==="active"),ye=Y?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${Y.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(Y.approvedBy)} ｜ 到期自动收回：${o(Y.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(Y.reason)}</span>
          </div>
        </div>`:"",Ae=Ao[K],it=!!$.projects.length&&D.level!=="floor"&&["device_marking","device_groups","device_network"].includes(K),Ue=K==="device_marking"&&!it,Ne=$.projects.length?gr():"";!X&&K==="project_config"&&P!=="overview"&&(h?$.projectSpaces?.some(Ft=>Ft.id===h&&Ft.projectId===O&&Ft.kind==="shared-underground")||(h=_="",P="overview"):$.buildings.some(Ft=>Ft.id===S&&Ft.projectId===O)||(P="overview"));const vt=S?$.buildings.find(Ft=>Ft.id===S&&Ft.projectId===O):void 0,lt=h?$.projectSpaces?.find(Ft=>Ft.id===h&&Ft.projectId===O&&Ft.kind==="shared-underground"):void 0,ft=K==="project_config"&&P!=="overview"&&!lt&&vt?Ar(Pa(S),ie.get(re()),fe,wi(I,vt)):void 0,wt=K==="project_config"&&P==="space"&&lt?Ml(lt,ie.get(re()),fe):void 0,Ee=K==="project_config"&&!!Ne,st=Ee?`<div class="catalog-toolbar">${Ne}${P==="overview"?Tp(Ke.get($a(D))?.mode??"cards"):P==="space"&&wt?.floor?dl(wt.mode,"地下空间视图"):P==="floor"&&lt&&!_?dl("plan","地下空间视图"):ft?.floor||P==="floor"&&vt?dl(P==="floor"?"plan":ft?.mode??"plan"):""}${Ki(ae)}</div>`:Ne,ot=ze?.nav===K&&ze.key===$a(D),bt=ao?.request,ct=bt&&no(bt)?ao:void 0,na=ct?.request.kind==="connection_probe"?[ct.request.objectId]:ct?.request.deviceIds??[],Bt=ct?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${ct.receipt.results.length} / ${na.length}）</summary>
      ${na.map(Ft=>{const oa=ct.receipt.results.find(sa=>sa.targetId===Ft),Zt=R.find(sa=>sa.id===Ft)?.name??mt.find(sa=>sa.id===Ft)?.name??Ft;return`<p>${o(Zt)} · ${oa?{queued:"已排队",confirmed:"已确认",failed:"失败"}[oa.status]:"待回读"} ${oa?`<time>${o(oa.recordedAt)}</time> ${o(oa.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",on=(fa?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(fa)}</span>
           ${An?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${An.nav}">${o(An.label)}</button>`:""}
         </div>`:"")+Bt,Va=So?{dialogs:Cu(I,So),evidenceDock:""}:Bu(I);if(cn(e,"deployment",{scrollContext:[K,D,P,O,S,A,Xo,Ms,Qo],menu:Ld(),status:!ae&&!i.scope.projectProfileWriteIds?.includes(O)&&!i.scope.projectSpaceWriteIds?.includes(O)?'<span class="pacom-badge pacom-badge--warning">只读</span>':Y?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Va.evidenceDock,dialogs:Va.dialogs,body:`
          ${K==="project_config"&&X?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">${X==="reading"?"已保存，正在读取最新资料…":"已保存，未能读取最新资料。"}</p>
                ${X==="retry"?'<button type="button" class="pacom-btn" data-reload-saved-profile>重新读取</button>':""}</div></section>`:le?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(le.name)}」，${o(qe)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${De?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${De?"disabled":""}>返回可访问项目</button></div></section>`:Qn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${Qn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:ot?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${K==="project_config"?" dep-project-title":""}">${Ae.title}</h2>
                  ${Ne}<p role="status">正在读取所选范围…</p></div></section>`:Ue?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${Ae.title}</h2>
                        ${la?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ce("arrow-left",14)}<span>返回${o(la.label)}</span></button>`:""}
                      </div>
                      ${K==="project_config"&&!$.projects.length?"":`<p class="pacom-unified-subtitle">${Ae.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Ki(ae)}
                    </div>
                  </div>
                  ${Ne}
                  ${ye}
                  ${on}
                  ${Vu(I)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${K==="project_config"?" dep-project-title":""}" ${K==="project_config"?'tabindex="-1" data-project-config-heading':""}>${Ae.title}</h2>
                              ${la?`<button type="button" class="dep-return-pill" data-return-trail="1">${Ce("arrow-left",14)}<span>返回${o(la.label)}</span></button>`:""}
                            </div>
                            ${K==="project_config"&&!$.projects.length?"":`<p class="pacom-unified-subtitle">${Ae.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${Ee?"":Ki(ae)}
                          </div>
                        </div>
                  ${st}
                  ${ye}
                  ${Et?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Et)}</span></div>`:""}
                  ${on}
                  ${it?qu(I,at):K==="project_config"?Yu(I,(Ft,oa)=>d.render(Ft,pr(Ft.id),oa),(Ft,oa)=>w.render(oo(Ft),{canvasOnly:oa}),Ke.get($a(D))?.mode,ft,wt):K==="device_list"?Gu(I):K==="device_groups"?Zu(I):K==="device_network"?Ku(I):K==="connections"?Au(I):Mu(I)}
                </div>
              </div>`}
      `}),(P==="building"||P==="space")&&e.querySelector(".catalog-toolbar .pacom-path-trigger")?.setAttribute("data-project-location-current",""),Md(),y(),Xe&&!X&&!ot&&!L){const{selector:Ft,scrollTop:oa}=Xe;Xe=void 0;const Zt=e.querySelector("#deployment-content");Zt&&oa!==void 0&&(Zt.scrollTop=oa),([...e.querySelectorAll(Ft)].find(nl=>nl.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:oa!==void 0})}L&&!X&&!nr()&&br()}function Qi(y,I){const ae=y==="project"?!!t.deleteProject:!!t.deleteBuilding;qt.deletion=ec(y,I,Oe,i.scope,ae,de,tt)}function Co(){const y=e.querySelector(".dep-object-danger"),I=qt.deleteIssue??qt.deletion?.status();if(!y||!I)return;const ae=y.querySelector("[data-delete-reason]"),Y=y.querySelector("[data-retry-object-inventory]"),ye=y.querySelector("[data-delete-proj], [data-delete-building]");Y===document.activeElement&&I.state!=="retry"&&ae.focus({preventScroll:!0}),Y.hidden=I.state!=="retry",Y.disabled=qt.saving,ye.disabled=qt.saving||I.state!=="ready",ae.textContent=I.reason||qt.deletion.impact}async function Vs(){const y=qt;if(!y.deletion||y.saving||y.deleteIssue&&y.deleteIssue.state!=="retry")return;const I=()=>qt===y&&e.isConnected;if(y.deleteIssue){const{kind:Y,id:ye}=y.deletion;y.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Co();try{const[Ae,it]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!I())return;if(!Ae)throw new Error("无权继续删除，请重新登录。");y.deletion=ec(Y,ye,it,Ae.scope,!0,new Map,{}),y.deleteIssue=void 0}catch(Ae){I()&&mr(y,Ae);return}}const ae=y.deletion.readMissing(Y=>t.getFloorDevices(Y),I);Co(),await ae,I()&&Co()}function mr(y,I){const{status:ae,detail:Y}=Ka(I);y.deleteIssue={state:ae==="forbidden"?"blocked":"retry",reason:Y||"删除未获确认，请重新核查。"},Co()}function Gs(y,I){const ae=qt.deletion;if(!M()||!ae||ae.id!==I||ae.kind!==y)return"无法核实该对象的删除权限。";const Y=qt.deleteIssue??ae.status();return Y.state==="ready"?"":Y.reason}async function Ad(y){if(qt.saving)return;const I=qt,ae=y.kind==="delete_project"||y.kind==="delete_building";if(ae){I.saving=!0;const Y=e.querySelector("[data-confirm-dialog-ok]");Y&&(Y.disabled=!0)}try{if(y.kind==="delete_project"){const Y=$.projects.find(Ue=>Ue.id===y.projectId);if(!Y||!t.deleteProject)throw new Error("当前对象不可删除。");const ye=Gs("project",Y.id);if(ye)throw new Error(ye);const Ae=!!I.catalogOrigin,it=Ae?pl(xa()).findIndex(Ue=>Ue.project.id===Y.id):$.projects.indexOf(Y);if(await t.deleteProject(Y.id),I!==qt||!e.isConnected)return;I.saving=!1,L=E=Z="",$t(),P="overview",Et=`已删除项目「${Y?.name??y.projectId}」。`,await Wi({kind:"project",index:it,fromCatalog:Ae})}else if(y.kind==="delete_building"){const Y=$.buildings.find(it=>it.id===y.buildingId);if(!Y||!t.deleteBuilding)throw new Error("当前对象不可删除。");const ye=Gs("building",Y.id);if(ye)throw new Error(ye);const Ae=$.buildings.filter(it=>it.projectId===Y.projectId).indexOf(Y);if(await t.deleteBuilding(Y.id),I!==qt||!e.isConnected)return;I.saving=!1,L=E=Z="",$t(),P="overview",Et=`已删除楼宇「${Y?.name??y.buildingId}」。`,await Wi({kind:"building",index:Ae})}else if(y.kind==="delete_floor"){const Y=$.floors.find(Ne=>Ne.id===y.floorId),ye=t.deleteFloor?.bind(t),Ae=mi(y.floorId,$,i.scope,!!ye,de.get(y.floorId),tt[y.floorId]);if(Ae||!ye)throw new Error(Ae||"无法删除楼层。");const it=await t.getFloorDevices(y.floorId),Ue=mi(y.floorId,$,i.scope,!0,it,{state:"loaded"});if(Ue)throw new Error(Ue);if(yt||A!==y.floorId)return;await ye(y.floorId),$t(),P="building",Et=`已删除楼层「${Y?.name??y.floorId}」。`,await aa()}else if(y.kind==="clear_floor_plan"){if(!M()||!t.upsertFloor||!ga($,i.scope,y.floorId))throw new Error("当前没有整层图纸的修改权限。");const Y=$.floors.find(ye=>ye.id===y.floorId);Y&&await t.upsertFloor?.({id:Y.id,buildingId:Y.buildingId,kind:Y.kind,level:Y.level,name:Y.name,areaSqm:Y.areaSqm,expectedPlanVersion:Y.plan?.planVersion??0,planImageUrl:null}),$t(),Et=`已清空「${Y?.name??""}」平面底图。`,await aa()}else if(y.kind==="delete_space_floor"){const Y=$.projectSpaces?.find(it=>it.id===y.spaceId&&it.projectId===O),ye=Y?.floors.find(it=>it.id===y.floorId);if(!Y||!ye||!ea(Y.projectId,Y.id,ye.id))throw new Error("当前地下楼层不可删除。");if(!J){const it=await t.getFloorDevices(ye.id);if(it.length>0)throw new Error(`该层仍有 ${it.length} 台设备，请先解绑后再删除。`)}if(yt||A!==ye.id||($t(),!await so(Y.id,[{op:"remove-level",floorId:ye.id}],`已删除地下楼层「${ye.name}」。`,{skipRender:!0})||yt))return;A="",_?(S=_,h=_="",P="building"):P="space",eo(),Q()}else if(y.kind==="clear_space_floor_plan"){const Y=$.projectSpaces?.find(Ae=>Ae.id===y.spaceId&&Ae.projectId===O),ye=Y?.floors.find(Ae=>Ae.id===y.floorId);if(!Y||!ye||!ea(Y.projectId,Y.id,ye.id))throw new Error("当前没有整层图纸的修改权限。");$t(),await so(Y.id,[{op:"discard",floorId:ye.id,all:!0}],`已清空「${ye.name}」平面底图。`)}else if(y.kind==="delete_zone"){const Y=$.zones.find(ye=>ye.id===y.zoneId);await t.deleteZone?.(y.zoneId,y.revision),Y&&w.removed(Y.floorId,Y.id),Qe===y.zoneId&&(Qe=null),Xe={selector:"[data-zone-choice]"},$t(),Et=`已删除功能区「${Y?.name??""}」。`,await aa()}else if(y.kind==="delete_doc"){const Y=dt.find(ye=>ye.id===y.docId);await t.deleteFloorDoc?.(y.docId),$t(),Et=`已移除工程资料「${Y?.name??""}」。`,await Tt(),Q()}else if(y.kind==="delete_device"){const Y=R.find(ye=>ye.id===y.deviceId);await t.deleteDeploymentDevice?.(y.deviceId),Ct===y.deviceId&&(Ct=null,ta=!1,Oa=!1,Yt=null),$t(),Et=`已删除设备「${Y?.name??""}」（关联分组与灯点已同步清理）。`,await gn(),await Tt(),Q()}else if(y.kind==="delete_group"){const Y=nt.find(ye=>ye.id===y.groupId);await t.deleteDeviceGroup?.(y.groupId),$t(),Et=`已删除设备分组「${Y?.name??""}」。`,await Tt(),Q()}else if(y.kind==="delete_connection"){const Y=mt.find(ye=>ye.id===y.connectionId);await t.deleteConnection?.(y.connectionId),$t(),Et=`已删除接入通道「${Y?.name??""}」。`,await to(),Q()}else if(y.kind==="restart_edge"){if(Ws)return;const Y=Zi(y.projectId);if(Y||!t.restartEdgeService)throw new Error(Y||"待后端边缘维护接口对接");Ws=!0;const ye=e.querySelector("[data-confirm-dialog-ok]");ye&&(ye.disabled=!0);try{await t.restartEdgeService(y.projectId)}catch(Ae){if(yt||Qt?.action!==y)return;throw Ae}finally{Ws=!1,!yt&&K==="connections"&&Ma&&Qt?.action!==y&&Q()}if(yt||Qt?.action!==y)return;$t(),Et="已提交边缘服务重启请求。",Q()}}catch(Y){if(ae&&I===qt&&e.isConnected){I.saving=!1,Qt=null,mr(I,Y),Q(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(ae)return;$t(),Mt(Y),Q()}}let el="binding";function fr(){if(ta=!1,Sa=!1,Oa=!1,Q(),!Ct)return;const y=CSS.escape(Ct);(K==="device_list"?e.querySelector(el==="binding"?`[data-view-binding="${y}"]`:`[data-object-actions="dep-device-${y}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${y}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ls(y){ne?.(),ne=y}async function so(y,I,ae,Y){const ye=O,Ae=$.projectSpaces?.find(vt=>vt.id===y&&vt.projectId===ye),it=I.length===1&&"floorId"in I[0]?I[0].floorId:void 0;if(!Ae||!t.changeProjectSpace||!ea(ye,Ae.id,it))throw new Error("当前空间不可编辑。");let Ue=Ae.revision??0,Ne=0;try{for(const vt of I)if(Ue=await t.changeProjectSpace(ye,Ae.id,Ue,vt),Ne+=1,yt||O!==ye)return!1}catch(vt){throw Ne>0&&!yt&&O===ye&&(H={id:Ae.id,revision:Ue,projectId:ye},await lo(ye,void 0,!0).catch(()=>{})),vt}H={id:Ae.id,revision:Ue,projectId:ye},ae&&(Et=ae),Y?.focusSelector&&(Xe={selector:Y.focusSelector});try{return await lo(ye,void 0,!!Y?.skipRender),!0}catch{return yt||(ne?.(),ne=void 0,X="retry",Q(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})),!1}}function rs(y="overview",I,ae=O,Y){if(e.querySelector(".sp-siteplan-dialog:modal"))return;const ye=$.projects.find(lt=>lt.id===ae);if(!ye)return;const Ae=vn(ye.id);let it="",Ue=0;const Ne=I??document.activeElement,vt=Y??(Ne?.matches('[data-map-tool="layer"]')?'[data-map-tool="layer"]':Ne?.matches("[data-current-actions]")?"[data-current-actions]":Ne?.matches("[data-open-site-plan-boundary]")?"[data-open-site-plan-boundary]":void 0);ls(au(e,{project:ye,getSitePlanSpace:()=>Lo(ye.id),editable:Ae,service:t.projectMap,initialStep:y,trigger:Ne,onCloseInfo:()=>Xs.close(),onAfterClose:lt=>{ne=void 0,lt&&!yt&&!X&&(vt&&(Xe={selector:vt}),Q())},onEnsureSpaceAndChange:async lt=>{if(yt||O&&O!==ye.id||!vn(ye.id)||!t.changeProjectSpace)throw new Error("当前项目不可配置总平面图。");const ft=Lo(ye.id);let wt=ft?.id||it,Ee=ft?ft.revision??0:Ue;if(!wt){if(lt.op==="discard")return;if(!t.createProjectSpace)throw new Error("当前服务暂不支持创建总平面图。");wt=await t.createProjectSpace(ye.id,{requestId:crypto.randomUUID(),kind:"outdoor",name:"项目总平面图",relatedBuildingIds:[],levels:[]}),it=wt,Ue=1,Ee=1,await lo(ye.id,wt,!0).catch(()=>{});const ot=Lo(ye.id);ot&&(wt=ot.id,Ee=ot.revision??1,Ue=Ee)}const st=await t.changeProjectSpace(ye.id,wt,Ee,lt);if(it=wt,Ue=st,!(yt||O&&O!==ye.id)){H={id:wt,revision:st,projectId:ye.id};try{await lo(ye.id,void 0,!0)}catch{if(yt)return;ne?.(),ne=void 0,X="retry",Q(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}}}))}function tl(y,I,ae){const Y=$.projects.find(Ae=>Ae.id===O),ye=$.projectSpaces?.find(Ae=>Ae.id===y&&Ae.projectId===O);!Y||!ye||!ea(Y.id,ye.id)||ls(eu(e,Y,ye,$.buildings.filter(Ae=>Ae.projectId===Y.id),async Ae=>{await so(ye.id,Ae,`已更新「${ye.name}」参数与连通设置。`,{skipRender:!0})},I??document.activeElement,()=>{ne=void 0,!yt&&!X&&(ae&&(Xe={selector:ae}),Q())}))}function gr(){return me.render({tree:$,session:i,scope:D,maxGranularity:Ao[K].granularity,isOpen:Pe,placement:"content",includeProjectSpaces:K==="project_config",selectedSpaceKey:K==="project_config"&&h?P==="floor"&&A?"space-floor:"+A:"space:"+h:void 0})}function vr(y){me.bind(y,{onToggle:()=>{const I=e.querySelector('[data-role="global-space-wrap"]');if(!I)return;Pe=!Pe;const ae=document.createRange().createContextualFragment(gr()),Y=ae.firstElementChild;I.replaceWith(ae),vr(Y),Y.querySelector(Pe?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{Pe=!1},onPick:Zs,onProjectSpace:async(I,ae,Y)=>{const ye=$.projectSpaces?.find(Ae=>Ae.id===I);if(ye){if(ye.kind==="outdoor"){O!==ye.projectId&&await Zs(Da({level:"project",projectId:ye.projectId})),!yt&&K==="project_config"&&rs("overview");return}L=E="",Fn(),O=ye.projectId,h=ye.id,_="",S="",A=ae??"",P=ae?"floor":"space",We=J?"plan":"zones",fe=void 0,te=!1,Qe=null,xe="all",ke="",Et="",fa="",D=Da({level:"project",projectId:ye.projectId}),Y||(Pe=!1),await Tt(),!yt&&Q()}}})}async function Zs(y){Nt&&$t(),L=E="";const I=bn($,y,O);if(K==="project_config"&&!h&&$a(D)===$a(I))return;h=_="",fe=void 0,te=!1,Et="",fa="",K==="project_config"&&(Fn(),(I.level!=="floor"||I.floorId!==A)&&(Qe=null),(I.level!=="building"&&I.level!=="floor"||I.buildingId!==S)&&(xe="all",ke="")),(K==="connections"||K==="acceptance"||I.level==="project"||I.level==="all-projects")&&(Ht=I),K==="connections"&&(Qt?.action.kind==="restart_edge"&&$t(),Gn="all",qn="",Ua=null,Aa=null),K==="project_config"&&I.level==="all-projects"&&O&&(Xe={selector:Ks(O),scrollTop:Ze.get("all")}),D=I,O=I.level==="all-projects"?"":I.projectId,I.level==="floor"?(Ja(I.floorId),K==="project_config"&&ie.set(re(),I.floorId)):(S=I.level==="building"?I.buildingId:"",A="",Ct=null,ta=!1,Sa=!1),K==="project_config"&&(P=I.level==="floor"||I.level==="building"?I.level:"overview",We="zones"),la=null;const ae=ze={nav:K,key:$a(I)};Q();try{await Promise.all([gn(),to(),Tt()])}catch(ye){!yt&&ze===ae&&K===ae.nav&&$a(D)===ae.key&&Mt(ye)}if(ze!==ae||(ze=void 0,yt||K!==ae.nav||$a(D)!==ae.key))return;const Y=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);Q(),Y&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function Ks(y){const I=CSS.escape(y);return`#catalog-panel [data-drill-building="${I}"], #catalog-panel [data-open-project="${I}"]:not([role]), #catalog-panel [data-pin="${I}"]`}function Ys(y,I){const ae=$.projects.find(Y=>Y.id===y);!ae||!t.updateProject||!c.updateProject||!i.scope.allowedProjectIds.includes(y)||!M()&&!i.scope.projectProfileWriteIds?.includes(y)||($t(),qt.project=ae,qt.catalogOrigin=I,Kn=ml(ae),wo=!0,M()&&Qi("project",y),Q(),qt.deletion&&Vs())}function al(y,I){const ae=$.buildings.find(Y=>Y.id===y&&(!O||Y.projectId===O));!ae||!M()||!i.scope.allowedBuildingIds.includes(y)||!c.updateBuilding||($t(),nn=y,qt.building=ae,qt.catalogOrigin=I,Qi("building",y),Q(),Vs())}function io(y,I,ae,Y=!1){const ye=location.hash,Ae=!!L;if(!Ae){Fn();const it=e.querySelector("#deployment-content")?.scrollTop;history.replaceState({...history.state,catalogReturn:{path:ye,origin:ae,scrollTop:it}},"")}f=Y,L=y,E=I,B=ae,br(),zs(Ae),L&&!Ae&&location.hash!==ye&&history.replaceState({...history.state,catalogProfileParent:ye},"")}function br(){U?.(),U=void 0;const y=L.startsWith("building:")?$.buildings.find(Ee=>Ee.id===L.slice(9)):void 0,I=L.startsWith("project:")?L.slice(8):y?.projectId??O,ae=$.projects.find(Ee=>Ee.id===I);let Y,ye="";if(ae&&(D.level==="all-projects"||ae.id===O)&&K==="project_config")if(L==="project:"+ae.id)ye=Hp(ae,!!t.projectMap,c.updateProject&&(M()||!!i.scope.projectProfileWriteIds?.includes(ae.id)),i.orgName,{space:Lo(ae.id),writable:vn(ae.id)});else if(L.startsWith("building:")){const Ee=Mr(xa(),ae).find(st=>L==="building:"+st.building.id);Ee&&(ye=Wp(Ee.building,ae,Ee.floors,Ee.partial,Ee.editable))}else{const Ee=$.projectSpaces?.find(st=>st.id===L&&st.projectId===ae.id&&(!S||P==="overview"||st.relatedBuildingIds.includes(S)));Ee&&(!E||Ee.floors.some(st=>st.id===E))&&(Y=Ee,ye=Gp(Ee,ae,E,$.buildings.filter(st=>st.projectId===ae.id),ea(ae.id,Ee.id,E),!z(void 0,ae.id))+ou(Ee,E,ea(ae.id,Ee.id,E)))}if(Le?.(),Le=void 0,ee?.remove(),ee=void 0,!ye){L=E="";return}const Ae=document.createElement("dialog");ee=Ae,Ae.className="pd-profile",Y&&Ae.classList.add("sp-has-sheet"),Ae.innerHTML=ye;const it=Ae.querySelector("h2");it.id="catalog-profile-title",Ae.setAttribute("aria-labelledby",it.id);let Ue=!1;const Ne=(Ee=!0)=>{if(Ue)return;const st=history.state?.catalogProfileParent;if(Ee&&typeof st=="string"&&st!==location.hash){Ue=!0,history.back();return}Le?.(),Le=void 0,U?.(),U=void 0,L=E="",Ae.close(),Ae.remove(),ee=void 0;const ot=new URL(window.location.href),bt=new URLSearchParams(ot.hash.split("?")[1]);bt.delete("inspect"),bt.delete("inspectFloor"),bt.delete("drawing"),h||(bt.delete("space"),bt.delete("spaceFloor")),ot.hash="deployment?"+bt,history.replaceState(history.state,"",ot),Io=ot.hash,([...e.querySelectorAll(B)].find(ct=>ct.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};if(f&&Y&&(E||Y.kind==="outdoor")){const Ee=In(Y,E||void 0),st=Ee.draft??Ee.current;if(st){e.append(Ae),Wc(Ae,st,()=>Ne(),()=>io(L,E,B));return}f=!1}Ae.addEventListener("cancel",Ee=>{Ee.preventDefault(),Ne()}),Ae.querySelector(".pd-close").onclick=()=>Ne();const vt=Ae.querySelector("[data-open-edit-proj]");vt&&ae&&(vt.onclick=()=>{Z=L,Ys(ae.id)});const lt=Ae.querySelector("[data-open-site-plan]");lt&&ae&&(lt.onclick=()=>{const Ee=B||"[data-current-actions]";Ne(!1),rs("overview",e.querySelector(Ee),ae.id,Ee)});const ft=Ae.querySelector("[data-profile-edit-building]");if(ft&&(ft.onclick=()=>{Z=L,al(L.slice(9),B||"[data-current-actions]")}),Ae.addEventListener("click",Ee=>{const st=Ee.target.closest("[data-show-space]");if(st&&io(st.dataset.showSpace,st.dataset.spaceFloor??"",B,st.hasAttribute("data-open-drawing")),Ee.target===Ae){const ot=Ae.getBoundingClientRect();(Ee.clientX<ot.left||Ee.clientX>ot.right||Ee.clientY<ot.top||Ee.clientY>ot.bottom)&&Ne()}}),e.append(Ae),Ae.showModal(),Y||(Z===L?(vt??ft??Ae.querySelector(".pd-close"))?.focus({preventScroll:!0}):Ae.querySelector(".pd-close")?.focus({preventScroll:!0}),Z=""),Y&&ae){const Ee=Y;U=iu(Ae,Ee,E,ae,t.projectMap,async st=>{if(!ea(ae.id,Ee.id,E)||!t.changeProjectSpace)throw Error("当前空间不可编辑。");const ot=await t.changeProjectSpace(ae.id,Ee.id,Ee.revision??0,st);if(!(yt||O!==ae.id||!Ae.isConnected)){H={id:Ee.id,revision:ot,projectId:ae.id};try{await lo(ae.id)}catch{if(yt||!Ae.isConnected)return;X="retry",Q(),e.querySelector("[data-reload-saved-profile]")?.focus({preventScroll:!0})}}},$.buildings.filter(st=>st.projectId===ae.id),J?void 0:async st=>Ra(await t.getFloorDevices(st),st,i.scope))}const wt=Ae.querySelector("[data-recorded-map]");if(!Y){const Ee=Vp(Ae),st=wt&&ae&&t.projectMap?Yp(wt,ae,t.projectMap):void 0;Le=()=>{st?.(),Ee()}}}function hr(y){const I=y.target?.closest("[data-show-space]");if(!I||I.closest("dialog")||K!=="project_config")return;const ae=I.dataset.showSpace,Y=I.dataset.spaceFloor??"";if($.projectSpaces?.find(Ue=>Ue.id===ae)?.kind==="outdoor"){rs("overview",I);return}const Ae='[data-show-space="'+CSS.escape(ae)+'"]';let it=Ae+(Y?'[data-space-floor="'+CSS.escape(Y)+'"]':"");if(I.closest(".map-spaces"))it=".map-spaces "+Ae;else if(I.closest(".sp-map-plane"))it=".map-drawing-trigger";else if(I.closest(".pd-card,.pd-table")){const Ue=["space-details-button","pd-title-link","pd-row-name","pd-image-link","space-thumb-button"].find(Ne=>I.classList.contains(Ne));Ue&&(it=Ae+"."+Ue)}io(ae,Y,it,I.hasAttribute("data-open-drawing"))}function vn(y){return!!(t.createProjectSpace&&t.changeProjectSpace&&i.scope.allowedProjectIds.includes(y)&&(i.scope.projectSpaceWriteIds?.includes(y)??M()))}function ea(y,I,ae){const Y=i.scope,ye=Y.editableProjectSpaceIds?.includes(I)??(M()&&!!Y.allowedProjectSpaceIds?.includes(I)),Ae=!ae||(Y.editableProjectSpaceFloorIds?.includes(ae)??(Y.allowedFloorIds.includes(ae)&&!_t(Y,ae)));return vn(y)&&ye&&Ae}async function lo(y,I,ae=!1){const Y=await t.getSession();if(!Y||Y.userId!==i.userId||Y.orgId!==i.orgId)throw Error("当前身份已变更，请重新登录。");const ye=await t.getSpatialTree();if(yt)return;if(O&&O!==y){H=void 0,X=void 0;return}const Ae=rn(ye,Y.scope);if(H?.projectId===y){const Ue=Ae.projectSpaces?.find(Ne=>Ne.id===H.id);if(Ue&&(Ue.revision??0)<H.revision)throw Error("空间目录尚未返回已保存的版本。");H=void 0,X=void 0}if(I&&!Ae.projectSpaces?.some(Ue=>Ue.id===I&&Ue.projectId===y))throw Error("授权清单尚未返回该空间，请重新读取。");const it=L&&$.projectSpaces?.some(Ue=>Ue.id===L)&&!Ae.projectSpaces?.some(Ue=>Ue.id===L&&(!E||Ue.floors.some(Ne=>Ne.id===E))&&(P==="overview"||Ue.relatedBuildingIds.includes(S)));if(i=Y,Oe=ye,$=Ae,s?.(Y),it){if(history.state?.catalogProfileParent){history.back();return}L=E="",Xe={selector:".pacom-path-trigger"},zs(!0)}ae||Q()}function Md(){const y=e.querySelector("[data-reload-saved-profile]");y&&(y.onclick=()=>void Hi());const I=e.querySelector(".catalog-actions");if(I){const p=Fl(I);Te=p.dispose;const b=I.querySelector("[data-current-read]"),q=I.querySelector("[data-current-edit]"),F=I.querySelector("[data-current-space-read]"),ue=I.querySelector("[data-current-space-edit]"),Se=I.querySelector("[data-open-site-plan]"),Me=P!=="overview",ut=I.querySelector("[data-current-actions]")?"[data-current-actions]":"[data-current-direct]";b&&(b.onclick=()=>{p.close(),io(Me?"building:"+S:"project:"+O,"",ut)}),q&&(q.onclick=()=>{p.close(),Me?al(S,ut):Ys(O,ut)}),F&&(F.onclick=()=>{p.close(),h&&io(h,"",ut)}),ue&&(ue.onclick=()=>{p.close();const It=I.querySelector(ut);h&&tl(h,It,ut)}),Se&&(Se.onclick=()=>{p.close();const It=I.querySelector(ut);rs("overview",It,O,ut)});const Lt=I.querySelector("[data-new-space]");Lt&&(Lt.onclick=()=>{const It=$.projects.find(Kt=>Kt.id===O);if(!It||!vn(It.id))return;p.close();const At=I.querySelector("[data-space-create-menu]");ls(Qp(e,It,$.buildings.filter(Kt=>Kt.projectId===It.id),Kt=>{if(yt||O!==It.id||!vn(It.id))throw Error("当前项目不可创建空间。");return t.createProjectSpace(It.id,Kt)},async Kt=>{await lo(It.id,Kt,!0)},At,Kt=>{ne=void 0,!yt&&O===It.id&&$.projectSpaces?.some(_n=>_n.id===Kt)&&(h=Kt,_="",S="",A="",P="space",fe=void 0,xe="all",ke="",Xe={selector:"[data-project-location-current]"},Q())}))})}const ae=e.querySelector(".dep-floor-list-toolbar");ae?.querySelector("[data-object-menu]")&&(W=Fl(ae).dispose);const Y=e.querySelector("[data-object-directory]");if(Y){const p=$a(D),b=Ke.get(p)??{mode:"cards",sort:"default"};Ke.set(p,b);const q=xa(),F=D.level==="all-projects"?void 0:$.projects.find(Me=>Me.id===O),ue=F?Mr(q,F):pl(q);ve&&be?.path===window.location.hash&&typeof be.origin=="string"&&!L&&(Xe={selector:be.origin,scrollTop:be.scrollTop??b.scrollTop}),ve&&b.selectedId&&!Xe&&(Xe={selector:Ks(b.selectedId),scrollTop:b.scrollTop});const Se=b.mode==="map"?Xe?.selector:void 0;Ge=hu(e,Y,ue,b,t.projectMap,{remember:zs,open:Me=>{F&&$.buildings.some(ut=>ut.id===Me&&ut.projectId===F.id)?(Xe={selector:"[data-project-location-current]"},Zs(Da({level:"building",projectId:F.id,buildingId:Me}))):!F&&$.projects.some(ut=>ut.id===Me)&&Zs(Da({level:"project",projectId:Me}))},inspect:(Me,ut)=>io((F?"building:":"project:")+Me,"",ut),edit:F?al:Ys,openSpace:(Me,ut)=>{F&&(ut?ft(Me,ut):lt(Me))},inspectSpace:(Me,ut)=>io(Me,"",ut),editSpace:(Me,ut)=>{const Lt=e.querySelector(ut);tl(Me,Lt,ut)},project:F,canEditSpace:Me=>!!(F&&ea(F.id,Me)),canEditSitePlan:!!(F&&vn(F.id)),canEditBuildings:!!(F&&M()&&c.updateBuilding),onOpenSitePlan:Me=>rs("overview",Me),onPinBuilding:F&&M()&&c.updateBuilding&&t.updateBuilding?async(Me,ut)=>{await t.updateBuilding(Me,{location:ut}),Et="已更新楼宇地图位置。",await aa()}:void 0,spaces:F?($.projectSpaces??[]).filter(Me=>Me.projectId===F.id):void 0,partial:!q.hasFullSpatialInventory,empty:F?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${Ce("building-2",20)}</span><h3>${q.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${I?.querySelector("[data-space-create-menu]")?"在上方「创建」菜单中选择要添加的对象。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusTarget:Se&&(Se.startsWith(".map-spaces ")||Se.includes("[data-pin="))?{selector:Se,markerId:Se.includes("[data-pin=")?b.selectedId:void 0}:void 0}),ve=!1}for(const p of e.querySelectorAll("[data-building-view]"))p.onclick=()=>{if(fe=p.dataset.buildingView==="list"?"list":"plan",P==="floor"){if(h&&!_)ie.set(re(),A),P="space";else{const b=A;_&&(S=_,h=_=""),ie.set(re(),b),P="building"}eo()}Xe={selector:'[data-building-view="'+fe+'"]',scrollTop:0},Q()};for(const p of e.querySelectorAll("[data-preview-floor]"))p.onclick=()=>{const b=p.dataset.previewFloor;if(b){if(P==="space"&&h){if(!$.projectSpaces?.find(F=>F.id===h&&F.projectId===O)?.floors.some(F=>F.id===b))return}else{const q=p.dataset.sharedSpace,F=$.floors.some(Se=>Se.id===b&&Se.buildingId===S),ue=!!(q&&$.projectSpaces?.some(Se=>Se.id===q&&Se.projectId===O&&Se.relatedBuildingIds.includes(S)&&Se.floors.some(Me=>Me.id===b)));if(!F&&!ue)return}ie.set(re(),b),Xe={selector:'[data-preview-floor][aria-pressed="true"]'},Q()}};const ye=e.querySelector("[data-return-whole]");ye&&(ye.onclick=()=>vt(h&&!_?"space":"building")),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{le&&Us(le)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{le&&Us(le,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",p=>{Qn&&(p.currentTarget.disabled=!0,Wi(Qn))}),e.querySelectorAll(".dep-action-popover").forEach(p=>{p.addEventListener("toggle",()=>{if(!p.matches(":popover-open"))return;const b=e.querySelector(`[popovertarget="${CSS.escape(p.id)}"]`);if(b){if(!CSS.supports("position-area","bottom span-left")){const q=b.getBoundingClientRect();p.style.left=Math.max(8,Math.min(q.right-p.offsetWidth,innerWidth-p.offsetWidth-8))+"px",p.style.top=(q.bottom+p.offsetHeight+8<innerHeight?q.bottom+4:Math.max(8,q.top-p.offsetHeight-4))+"px"}p.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const Ae=h||S,it=ur.get(Ae)??{floorZoom:1,detail:!0};if(ur.set(Ae,it),Ji=_p(e,it),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(ao){const p=ao.request;Eo(p.kind,p.objectId,p.deviceIds,p.floorId,!0)}}),K==="project_config"&&P==="floor"){const p=Mn();p&&d.bind(e,p,pr(p.id),async b=>{if(!t.saveFloorManagementBoundary||b.floorId!==A||K!=="project_config")throw new Error("请返回原楼层后再保存局部部署边界。");const q=await t.saveFloorManagementBoundary(b);return $.floors.some(F=>F.id===q.id)?$={...$,floors:$.floors.map(F=>F.id===q.id?q:F)}:$.projectSpaces&&($={...$,projectSpaces:$.projectSpaces.map(F=>({...F,floors:F.floors.map(ue=>ue.id===q.id?{...ue,managementBoundary:q.managementBoundary}:ue)}))}),K==="project_config"&&P==="floor"&&A===q.id&&Q(),q}),p&&w.bind(e,oo(p),{save:b=>{if(!t.upsertZone||K!=="project_config"||P!=="floor"||A!==b.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(b)},saved:b=>{$={...$,zones:$.zones.some(q=>q.id===b.id)?$.zones.map(q=>q.id===b.id?b:q):[...$.zones,b]},K==="project_config"&&P==="floor"&&A===b.floorId&&(ua(`已保存「${b.name}」的功能区轮廓。`),Q(),e.querySelector("[data-zone-choice]")?.focus())},remove:dr,reload:aa})}vr(e);const Ue=e.querySelector("[data-device-disclosure]");function Ne(p){Ye=p,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(K.startsWith("device_")&&!p));const b=e.querySelector("#dep-device-children");b&&(b.hidden=!p),Ue?.setAttribute("aria-expanded",String(p)),Ue?.setAttribute("aria-label",p?"收起设备部署子菜单":"展开设备部署子菜单")}Ue?.addEventListener("click",()=>Ne(!Ye)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ne(!0);const p=K.startsWith("device_")?K:"device_marking",b=e.querySelector(`.pacom-unified-rail [data-dep-nav="${p}"]`);p===K?b?.focus():b?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",p=>{$t(),So=p.currentTarget.dataset.pickTarget==="group"?"group":"device",Q()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async p=>{p.preventDefault();const b=So,q=String(new FormData(p.currentTarget).get("target")??"");if(!b||!M()||!fo(xa()).some(ue=>ue.id===q))return;const F=D;$t(),Ja(q),la={nav:K,label:Ao[K].title,scope:F,floorId:q},await Tt(),Q(),e.querySelector(b==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(p=>{p.onclick=async()=>{const b=p.dataset.deployFloor,q=D;$.floors.some(F=>F.id===b)&&(Ja(b),la={nav:K,label:"楼层列表",scope:q,floorId:b},await Tt(),Q(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(p=>{p.addEventListener("click",async()=>{const b=p.dataset.depNav??"project_config",q=!!p.closest(".pacom-unified-rail"),F=b==="connections"&&q;if(!(K===b&&q&&!F)){if(F&&(Ht=D,Gn=Bo(mt,D,i.scope).some($i)?"attention":"all",qn="",Ua=null),b.startsWith("device_")&&(Ye=!0),Fn(),Nt&&$t(),K=b,ta=!1,Sa=!1,Ma=!1,Aa=null,la=null,Et="",Jt="",fa="",An=null,b==="project_config"){or(Ve),await aa();return}if((b==="acceptance"||b==="connections")&&(D.level==="all-projects"?Ht=D:(Ht.level==="all-projects"||Ht.projectId!==O)&&(Ht=bn($,void 0,O)),D=Ht),D.level==="floor"?Ja(D.floorId):(A="",S=D.level==="building"?D.buildingId:"",Ct=null),eo(),await Promise.all([gn(),to()]),await Tt(),Q(),q){const ue=F&&Gn==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${b}"]`;e.querySelector(ue)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!la)return;const{nav:p,projectOrigin:b,scope:q,deviceId:F,floorId:ue}=la;if(q&&(D=bn($,q,O),(p==="connections"||p==="acceptance")&&(Ht=D),A=D.level==="floor"?D.floorId:"",S=D.level==="floor"||D.level==="building"?D.buildingId:"",D.level!=="all-projects"&&(O=D.projectId),ta=!1,Ct=null),la=null,K=p,Et="",Jt="",fa="",p==="project_config"){or(b),await aa();return}await gn(),p==="connections"&&await to(),await Tt(),Q(),ue&&e.querySelector(`[data-deploy-floor="${CSS.escape(ue)}"], [data-matrix-floor="${CSS.escape(ue)}"]`)?.focus(),F&&e.querySelector(`[data-open-scoped-device="${CSS.escape(F)}"], [data-topo-jump="${CSS.escape(F)}"], [data-matrix-device="${CSS.escape(F)}"]`)?.focus(),Ct&&e.querySelector(`[data-topo-jump="${CSS.escape(Ct)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{Jt="",Q()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{fe="list",xt=!xt,Q()}),e.querySelectorAll("[data-batch-area-opt]").forEach(p=>{p.addEventListener("change",()=>{p.dataset.batchAreaOpt==="below"&&(rt=p.checked),p.dataset.batchAreaOpt==="roof"&&(Je=p.checked),Q()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{xt=!1,Q()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async p=>{p.preventDefault();const b=p.currentTarget,q=b.dataset.applyBatchArea,F=Number(new FormData(b).get("batchStdArea")??0);if(!Number.isFinite(F)||F<=0)return;const ue=Pa(q).filter(Se=>Se.areaSqm?!1:Se.kind==="above"?!0:Se.kind==="below"?rt:Se.kind==="roof"?Je:!1);if(ue.length===0){Mt("当前勾选范围内没有空缺面积的楼层。"),Q();return}try{for(const Se of ue)await t.upsertFloor?.({id:Se.id,buildingId:Se.buildingId,kind:Se.kind,level:Se.level,name:Se.name,areaSqm:F});xt=!1,ua(`已为 ${ue.length} 个楼层（${ue.map(Se=>Se.name).slice(0,4).join("、")}${ue.length>4?" 等":""}）批量填入面积 ${F} m²。`),await aa()}catch(Se){Mt(Se),Q()}});function vt(p){if(p==="overview"){const b=h||S;h="",_="",fe=void 0,Xe={selector:b?`${Ks(b)}, [data-drill-space="${CSS.escape(b)}"]`:"[data-project-config-heading]",scrollTop:Ze.get(O)}}else if(p==="space"&&h){P==="floor"&&A&&ie.set(re(),A),_="";const b=$.projectSpaces?.find(F=>F.id===h&&F.projectId===O);Xe={selector:(b?Ml(b,A,fe):void 0)?.mode==="list"?`[data-drill-space-floor="${CSS.escape(A)}"]`:'[data-preview-floor][aria-pressed="true"], [data-project-location-current]',scrollTop:Ze.get(h)}}else if(p==="building"){const b=A;_&&(S=_,h="",_=""),P==="floor"&&b&&ie.set(re(),b);const q=$.buildings.find(ue=>ue.id===S);Xe={selector:Ar(Pa(S),b,fe,q?wi(xa(),q):[]).mode==="list"?`[data-drill-floor-btn="${CSS.escape(b)}"], [data-drill-space-floor="${CSS.escape(b)}"]`:te?".bfp-header [data-drill-floor-btn], .bfp-header [data-drill-space-floor]":'[data-preview-floor][aria-pressed="true"]',scrollTop:Ze.get(S)}}P=p,eo(),Qe=null,Et="",fa="",An=null,Q()}e.querySelectorAll("[data-proj-drill]").forEach(p=>{p.onclick=()=>vt(p.dataset.projDrill??"overview")});const lt=p=>{const b=$.projectSpaces?.find(q=>q.id===p&&q.projectId===O&&q.kind==="shared-underground");b&&(Fn(),L=E="",h=b.id,_="",S="",A="",fe=void 0,P="space",xe="all",ke="",Qe=null,Et="",fa="",Xe={selector:"[data-project-location-current]"},eo(),Q())},ft=async(p,b,q="",F=!1)=>{const ue=$.projectSpaces?.find(Se=>Se.id===p&&Se.projectId===O&&Se.kind==="shared-underground");!ue||!ue.floors.some(Se=>Se.id===b)||((P==="building"||P==="space")&&(te=F),Fn(),L=E="",q?(S=q,_=q):P==="building"&&S?_=S:_="",h=ue.id,A=b,ie.set(re(),b),P="floor",We=J?"plan":"zones",Qe=null,Et="",fa="",eo(),Xe={selector:J?"[data-project-location-current]":"[data-rail-pick][aria-pressed=true]"},await Tt(),!yt&&Q())},wt=async(p,b=!1)=>{const q=_||S;$.floors.some(F=>F.id===p&&F.buildingId===q)&&(P==="building"&&(te=b),Fn(),h="",_="",S=q,ie.set(re(),p),Ja(p),P="floor",Xe={selector:J?"[data-project-location-current]":"[data-rail-pick][aria-pressed=true]"},await Tt(),Q())};e.querySelectorAll("[data-drill-space]").forEach(p=>{p.addEventListener("click",b=>{if(p.tagName==="TR"&&b.target?.closest("button, label, input, [data-stop-row]"))return;b.stopPropagation();const q=p.dataset.drillSpace,F=p.dataset.drillSpaceFloor,ue=p.dataset.originBuilding??"";q&&(F?ft(q,F,ue,!!p.closest(".bfp-header")):lt(q))})}),e.querySelectorAll("[data-drill-floor]").forEach(p=>{p.addEventListener("click",b=>{if(b.target?.closest("button, label, input, [data-stop-row]"))return;const q=p.dataset.drillFloor;q&&wt(q)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(p=>{p.addEventListener("click",b=>{b.stopPropagation();const q=p.dataset.drillFloorBtn,F=p.dataset.sharedSpace;if(q){if(F){ft(F,q,_||S,!!p.closest(".bfp-header")).then(()=>{p.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})});return}if(h&&!_){ft(h,q,"",!!p.closest(".bfp-header")).then(()=>{p.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})});return}wt(q,!!p.closest(".bfp-header")).then(()=>{p.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})}})}),e.querySelectorAll("[data-floor-list-filter]").forEach(p=>{p.addEventListener("click",()=>{xe=p.dataset.floorListFilter??"all",Q()})}),Sn(e.querySelector("[data-floor-list-search]"),p=>{ke=p.currentTarget.value,Q();const b=e.querySelector("[data-floor-list-search]");b&&(b.focus(),b.setSelectionRange(ke.length,ke.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.floorDetailTab;We=b==="plan"?"plan":b==="docs"?"docs":"zones",Q()})}),e.querySelector('[data-replan-step="boundary"]')?.addEventListener("click",()=>{const p=Mn();p&&(We="plan",d.open(p),Q())}),e.querySelector("[data-open-floor-cal]")?.addEventListener("click",p=>{const b=p.currentTarget,q=b.dataset.openFloorCal,F=b.dataset.calSpace,ue=$.projects.find(It=>It.id===O),Se=$.projectSpaces?.find(It=>It.id===F&&It.projectId===O),Me=Se?.floors.find(It=>It.id===q);if(!ue||!Se||!Me)return;const ut=In(Se,Me.id),Lt=ut.draft??ut.current;Lt&&ls(nu(e,{project:ue,space:Se,floorId:Me.id,floorName:Me.name,drawing:Lt,editable:ea(ue.id,Se.id,Me.id),service:t.projectMap,trigger:b,onCloseInfo:()=>Xs.close(),onSave:async It=>{await so(Se.id,[It],`已保存「${Me.name}」地图叠图配准。`,{skipRender:!0})},onAfterSave:()=>{ne=void 0,!yt&&!X&&(Xe={selector:`[data-open-floor-cal="${CSS.escape(Me.id)}"]`},Q())}}))}),e.querySelector("[data-edit-space-inline]")?.addEventListener("click",p=>{const b=p.currentTarget,q=b.dataset.editSpaceInline;q&&tl(q,b,`[data-edit-space-inline="${CSS.escape(q)}"]`)}),e.querySelector("[data-open-add-ug-levels]")?.addEventListener("click",p=>{const b=p.currentTarget,q=b.dataset.openAddUgLevels,F=$.projectSpaces?.find(ue=>ue.id===q&&ue.projectId===O);!F||!ea(F.projectId,F.id)||ls(tu(e,F,async ue=>{await so(F.id,[{op:"levels",levels:ue}],`已为「${F.name}」新增 ${ue.length} 个地下楼层。`,{skipRender:!0})},b,()=>{ne=void 0,!yt&&!X&&(Xe={selector:`[data-open-add-ug-levels="${CSS.escape(F.id)}"]`},Q())}))}),e.querySelectorAll("[data-jump-floor-marking]").forEach(p=>{p.addEventListener("click",async b=>{b.stopPropagation();const q=p.dataset.jumpFloorMarking,F=$.floors.find(ue=>ue.id===q&&ue.buildingId===S);F&&(la={nav:"project_config",label:`${F.name} 配置`,projectOrigin:{level:"floor",projectId:O,buildingId:S,floorId:F.id}},Ja(F.id),K="device_marking",await Tt(),Q())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async p=>{const b=p.currentTarget.dataset.jumpFloorConfig;b&&Ja(b),K="project_config",P=b?"floor":"overview",la=null,await Tt(),Q()}),e.querySelectorAll("dialog").forEach(p=>{p.addEventListener("cancel",b=>{b.target===p&&(b.preventDefault(),!qt.saving&&(fn?fn=null:Os(),Q()))})}),e.querySelectorAll("[data-close-modals]").forEach(p=>{p.addEventListener("click",()=>{qt.saving||(Os(),Q())})}),e.querySelectorAll("[data-modal-scrim]").forEach(p=>{p.addEventListener("click",b=>{b.target===p&&!qt.saving&&(Os(),Q())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{Qt&&Ad(Qt.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(p=>{p.addEventListener("click",()=>{$t(),Zn=!0,Kn=ml(),p.focus({preventScroll:!0}),Q()})});const Ee=O;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{O===Ee&&Ys(Ee)}),e.querySelectorAll("[data-open-new-bld]").forEach(p=>{p.addEventListener("click",()=>{O!==Ee||!M()||!c.createBuilding||!$.projects.some(b=>b.id===Ee)||($t(),Fs=!0,Q())})}),e.querySelectorAll("[data-edit-building]").forEach(p=>{p.addEventListener("click",b=>{b.stopPropagation(),$t(),nn=p.dataset.editBuilding??null,qt.building=$.buildings.find(q=>q.id===nn),nn&&Qi("building",nn),p.focus({preventScroll:!0}),Q(),Vs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{$t(),_s=!0,Q()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{const p=Pa(S),b=p.length?p.some(q=>_t(i.scope,q.id)):_t(i.scope);!c.spatial||!M()||b||($t(),Yn=!0,Q())}),e.querySelectorAll("[data-open-new-dev]").forEach(p=>{p.addEventListener("click",()=>{$t(),Ds=!0,Q()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{$t(),ra={mode:"create",track:"mesh_auto",draftName:"",draftType:ql.mesh_auto[0],draftMemberIds:[]},Q()}),e.querySelectorAll("[data-edit-group]").forEach(p=>{p.addEventListener("click",()=>{const b=nt.find(q=>q.id===p.dataset.editGroup);b&&($t(),ra={mode:"edit",groupId:b.id,track:b.track,draftName:b.name,draftType:b.groupType,draftMemberIds:[...b.deviceIds]},Q())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",p=>{ra&&(ra.draftName=p.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",p=>{ra&&(ra.draftType=p.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(p=>{p.addEventListener("change",()=>{if(!ra)return;const b=new Set(ra.draftMemberIds);p.checked?b.add(p.value):b.delete(p.value),ra.draftMemberIds=Array.from(b),Wt="",Q()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",p=>{if(!ra)return;const b=p.currentTarget.value??"mesh_auto",q=ql[b],F=q.includes(ra.draftType)?ra.draftType:q[0],ue=new Set((b==="mesh_auto"?R.filter(Un):R).map(Se=>Se.id));ra={...ra,track:b,draftType:F,draftMemberIds:ra.draftMemberIds.filter(Se=>ue.has(Se))},Q()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{$t(),Ma=!1,Aa=null,os={mode:"create"};const p=D;xo={projectId:p.level==="all-projects"?"":p.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:p.level==="building"||p.level==="floor"?p.buildingId:"",floorId:p.level==="floor"?p.floorId:""},Q()}),e.querySelectorAll("[data-edit-conn]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.editConn;b&&($t(),Aa=null,os={mode:"edit",connectionId:b},Q())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.openFreezeFloor??"";$t(),ss=b||A,Jn=!0,Q()})});const st=e.querySelector("form.dep-object-form");st&&qd(st),e.querySelector("[data-delete-proj]")?.addEventListener("click",p=>{const b=p.currentTarget.dataset.deleteProj,q=$.projects.find(F=>F.id===b);!b||!q||Gs("project",b)||(Qt={title:`删除项目「${q.name}」`,body:qt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:b}},Q())}),e.querySelector("[data-delete-building]")?.addEventListener("click",p=>{const b=p.currentTarget.dataset.deleteBuilding,q=$.buildings.find(F=>F.id===b);!b||!q||Gs("building",b)||(Qt={title:`删除楼宇「${q.name}」`,body:qt.deletion.impact,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:b}},Q())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(p=>{p.addEventListener("click",async b=>{b.stopPropagation();const q=p.dataset.fillMissingFloors;if(q)try{const F=await Id(q);ua(F>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await aa()}catch(F){Mt(F),Q()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async p=>{p.preventDefault();const b=p.currentTarget,q=b.dataset.createFloor,F=new FormData(b),ue=String(F.get("fName")??"").trim().toUpperCase(),Se=String(F.get("fArea")??"").trim();if(Ri={name:ue,area:Se},!ue)return;const Me=Mo(ue)??ue;if(Pa(q).some(Kt=>(Mo(Kt.name)??Kt.name.toUpperCase())===Me)){Wt=`楼层「${ue}」已存在，请使用其他名称。`,Q(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Lt=ti(ue),It=Lt>=999?"roof":Lt<0?"below":"above",At=Lt>=999?99:Lt||1;try{const Kt=await t.upsertFloor?.({buildingId:q,kind:It,level:At,name:ue,areaSqm:Se?Number(Se):null});$t(),Kt&&(A=Kt.id),Et=`已新增楼层「${ue}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await aa()}catch(Kt){Wt=ka(Kt),Q()}});const ot=e.querySelector("[data-save-floor]");if(ot&&c.spatial&&M()){const p=ot.dataset.saveFloor,b=ot.elements.namedItem("fName"),q=ot.elements.namedItem("fArea"),F=l.get(p);F&&(b.value=F.name,q.value=F.area),ot.addEventListener("input",()=>{l.set(p,{name:b.value,area:q.value})})}ot?.addEventListener("submit",async p=>{p.preventDefault();const b=p.currentTarget,q=b.dataset.saveFloor,F=$.floors.find(ya=>ya.id===q);if(!F||!M()||!t.upsertFloor||!i.scope.allowedFloorIds.includes(q))return;const ue=l.get(q),Se=new FormData(b),Me=String(Se.get("fName")??"").trim()||F.name,ut=String(Se.get("fArea")??"").trim(),Lt=Mo(Me)??Me.toUpperCase();if(Pa(F.buildingId).some(ya=>ya.id!==F.id&&(Mo(ya.name)??ya.name.toUpperCase())===Lt)){fa=`楼层「${Me}」已存在，请避免重复命名。`,Q();return}const At=ti(Me),Kt=At>=999?"roof":At<0?"below":"above",_n=At>=999?99:At||F.level;try{await t.upsertFloor({id:F.id,buildingId:F.buildingId,kind:Kt,level:_n,name:Me,areaSqm:ut?Number(ut):null}),l.get(q)===ue&&l.delete(q),Et=`已保存楼层「${Me}」属性。`,await aa()}catch(ya){Mt(ya),Q()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",p=>{const b=p.currentTarget.dataset.deleteFloor,q=$.floors.find(ue=>ue.id===b);if(!b||!q)return;const F=mi(b,$,i.scope,!!t.deleteFloor,de.get(b),tt[b]);if(F){Mt(F),Q();return}$t(),Qt={title:`删除楼层「${q.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:b}},Q()});async function bt(p,b){const q=$.floors.find(ue=>ue.id===p),F=()=>!yt&&t.upsertFloor&&M()&&S===q?.buildingId&&ga($,i.scope,p);if(!(!q||!F()))try{const ue=await pi(b,1800,.84);if(!F())return;await t.upsertFloor({id:q.id,buildingId:q.buildingId,kind:q.kind,level:q.level,name:q.name,areaSqm:q.areaSqm,expectedPlanVersion:q.plan?.planVersion??0,planImageUrl:ue}),Fa?.floorId===q.id&&(Fa=null),ua(`已更新「${q.name}」平面底图（${b.name}）。`),await aa()}catch(ue){Mt(ue),Q()}}const ct=e.querySelector("[data-save-space-floor]");if(ct&&ea(O,ct.dataset.saveSpaceId??"",ct.dataset.saveSpaceFloor??"")){const p=ct.dataset.saveSpaceFloor,b=ct.elements.namedItem("fName"),q=ct.elements.namedItem("fArea"),F=l.get(p);F&&(b.value=F.name,q.value=F.area),ct.addEventListener("input",()=>{l.set(p,{name:b.value,area:q.value})})}ct?.addEventListener("submit",async p=>{p.preventDefault();const b=p.currentTarget,q=b.dataset.saveSpaceFloor,F=b.dataset.saveSpaceId,ue=$.projectSpaces?.find(At=>At.id===F&&At.projectId===O),Se=ue?.floors.find(At=>At.id===q);if(!ue||!Se||!ea(ue.projectId,ue.id,Se.id))return;const Me=l.get(q),ut=new FormData(b),Lt=String(ut.get("fName")??"").trim()||Se.name,It=String(ut.get("fArea")??"").trim();try{await so(ue.id,[{op:"floor-meta",floorId:Se.id,name:Lt,areaSqm:It?Number(It):null}],`已保存地下楼层「${Lt}」属性。`),l.get(q)===Me&&l.delete(q)}catch(At){Mt(At),Q()}}),e.querySelector("[data-delete-space-floor]")?.addEventListener("click",p=>{const b=p.currentTarget,q=b.dataset.deleteSpaceFloor,F=b.dataset.deleteSpaceId,ue=$.projectSpaces?.find(Me=>Me.id===F&&Me.projectId===O),Se=ue?.floors.find(Me=>Me.id===q);!ue||!Se||!ea(ue.projectId,ue.id,Se.id)||($t(),Qt={title:`删除地下楼层「${Se.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_space_floor",spaceId:ue.id,floorId:Se.id}},Q())});async function na(p,b,q){const F=$.projectSpaces?.find(Se=>Se.id===p&&Se.projectId===O),ue=F?.floors.find(Se=>Se.id===b);if(!(!F||!ue||!ea(F.projectId,F.id,ue.id)))try{if(q.size>5*1024*1024)throw new Error("请选择 5 MB 以内的图纸。");const Se=await js(q);Tl(Se);const Me=new Image;Me.src=Se;try{await Me.decode()}catch{throw new Error("图纸无法解码，请更换有效的 PNG、JPEG 或 WebP 文件。")}if(yt||O!==F.projectId)return;await so(F.id,[{op:"upload",floorId:ue.id,fileName:q.name,imageUrl:Se,widthPx:Me.naturalWidth,heightPx:Me.naturalHeight}],`已更新「${ue.name}」平面底图（${q.name}）。`)}catch(Se){Mt(Se),Q()}}e.querySelectorAll("[data-upload-space-floor]").forEach(p=>{p.addEventListener("change",()=>{const b=p.dataset.uploadSpaceFloor,q=p.dataset.uploadSpaceId,F=p.files?.[0];q&&b&&F&&na(q,b,F)})}),e.querySelector("[data-clear-space-floor-plan]")?.addEventListener("click",p=>{const b=p.currentTarget,q=b.dataset.clearSpaceFloorPlan,F=b.dataset.clearSpaceId,ue=$.projectSpaces?.find(Me=>Me.id===F&&Me.projectId===O),Se=ue?.floors.find(Me=>Me.id===q);!ue||!Se||!ea(ue.projectId,ue.id,Se.id)||($t(),Qt={title:`清空「${Se.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_space_floor_plan",spaceId:ue.id,floorId:Se.id}},Q())}),e.querySelectorAll("[data-upload-floor]").forEach(p=>{p.addEventListener("change",()=>{const b=p.dataset.uploadFloor,q=p.files?.[0];b&&q&&bt(b,q)})});const Bt=e.querySelector("[data-single-floor-drop]"),on=!!(Bt&&(Bt.dataset.singleSpaceId?ea(O,Bt.dataset.singleSpaceId,Bt.dataset.singleFloorDrop):M()));Bt&&on&&(Bt.addEventListener("dragover",p=>{p.preventDefault(),Bt.classList.add("is-drop-active")}),Bt.addEventListener("dragleave",()=>{Bt.classList.remove("is-drop-active")}),Bt.addEventListener("drop",p=>{p.preventDefault(),Bt.classList.remove("is-drop-active");const b=Bt.dataset.singleFloorDrop,q=Bt.dataset.singleSpaceId,F=Array.from(p.dataTransfer?.files??[]).find(ue=>ue.type.startsWith("image/"));!b||!F||(q?na(q,b,F):c.spatial&&bt(b,F))})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",p=>{const b=p.currentTarget.dataset.clearFloorPlan,q=$.floors.find(F=>F.id===b);!b||!q||!M()||!ga($,i.scope,b)||($t(),Qt={title:`清空「${q.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:b}},Q())}),e.querySelectorAll("[data-open-lightbox]").forEach(p=>{p.addEventListener("click",b=>{b.stopPropagation();const q=p.dataset.lbTitle??"平面底图预览",F=p.dataset.lbSrc??"";F&&(fn={title:q,imageUrl:F},Q())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{fn=null,Q()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",p=>{p.target===p.currentTarget&&(fn=null,Q())});function Va(p,b){if(!p||b.length===0)return;const q=Pa(p),F=new Map;q.forEach(ue=>{const Se=Mo(ue.name)??ue.name.toUpperCase();F.set(Se,F.has(Se)?null:ue)}),!Xn&&(Wa.push(...b.map(ue=>{const Se=Mo(ue.name),Me=Se?F.get(Se):void 0;return{id:crypto.randomUUID(),file:ue,matchedFloorId:Me?.id??null,error:ue.type&&!ue.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Wt="",Yn=!0,Q())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",p=>{const b=p.currentTarget;Va(b.dataset.batchUploadFloors??"",Array.from(b.files??[]))});const Ft=e.querySelector("[data-batch-dropzone]");Ft&&M()&&c.spatial&&(Ft.addEventListener("dragover",p=>{p.preventDefault(),es||(es=!0,Ft.style.borderColor="var(--pacom-accent-solid)",Ft.style.background="var(--pacom-accent-soft)")}),Ft.addEventListener("dragleave",()=>{es=!1,Ft.style.borderColor="",Ft.style.background=""}),Ft.addEventListener("drop",p=>{p.preventDefault(),es=!1;const b=Array.from(p.dataTransfer?.files??[]);Va(Ft.dataset.batchDropzone??"",b)})),e.querySelectorAll("[data-batch-override-floor]").forEach(p=>{p.addEventListener("change",()=>{const b=Wa.find(q=>q.id===p.dataset.batchOverrideFloor);b&&(b.matchedFloorId=p.value||null,Q())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Wa=[],Q()}),e.querySelectorAll("[data-remove-batch-file]").forEach(p=>{p.onclick=()=>{Xn||(Wa=Wa.filter(b=>b.id!==p.dataset.removeBatchFile),Q())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(Xn||!M()||!t.upsertFloor)return;const p=Pa(S);if(!Cc(Wa,p).ready){Wt="请逐张选择不同的目标楼层，或移除不需要的文件。",Q();return}const b=[...Wa];Xn=!0,Wt="",Q();for(const q of b){const F=p.find(ue=>ue.id===q.matchedFloorId);try{if(!ga($,i.scope,F.id))throw new Error("当前账号无法更换该楼层图纸");const ue=await pi(q.file,1800,.84);if(yt||!M()||S!==F.buildingId||!ga($,i.scope,F.id))throw new Error("楼层范围已变更，请重新选择。");await t.upsertFloor({id:F.id,buildingId:F.buildingId,kind:F.kind,level:F.level,name:F.name,areaSqm:F.areaSqm,expectedPlanVersion:F.plan?.planVersion??0,planImageUrl:ue}),Wa=Wa.filter(Se=>Se.id!==q.id),ts.push(`${q.file.name} → ${F.name}`),Fa?.floorId===F.id&&(Fa=null)}catch(ue){q.error=ka(ue)}}Xn=!1,Wa.length?Wt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(Et=`已导入 ${ts.length} 张底图：${ts.join("、")}。`,$t()),await aa(),Yn||ar()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(p=>{p.addEventListener("click",async()=>{const b=Ac.find(F=>F.key===p.dataset.applyZoneTpl),q=$.floors.find(F=>F.id===p.dataset.tplFloor)??(p.dataset.tplFloor===A?Mn():void 0);if(!(!b||!q||!oo(q).canWrite()))try{for(const F of b.items)await t.upsertZone?.({floorId:q.id,name:`${q.name} ${F.suffix}`,category:F.category});Et=`已按「${b.label}」模板为 ${q.name} 创建 ${b.items.length} 个功能区。`,await aa()}catch(F){Mt(F),Q()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async p=>{const b=p.currentTarget,q=b.dataset.attachDoc,F=b.files?.[0],ue=$.floors.find(Me=>Me.id===q)??(q===A?Mn():void 0);if(!q||!F||!ue||!t.attachFloorDoc||!Xi(q))return;const Se=F.size>=1024*1024?`${(F.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(F.size/1024))} KB`;try{if(!F.size||F.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");md(F.name,F.type);const Me=await js(F);if(yt||A!==q)return;await t.attachFloorDoc({floorId:q,name:F.name,category:qp(F.name),boundScope:`${ue.name} ｜ 工程资料`,planVersion:ue.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Se,fileUrl:Me,mimeType:F.type||void 0}),Et=`已为 ${ue.name} 关联文档「${F.name}」。`,await Tt(),Q()}catch(Me){Mt(Me),Q()}}),e.querySelectorAll("[data-doc-category]").forEach(p=>{p.addEventListener("change",async()=>{const b=p.dataset.docCategory,q=dt.find(F=>F.id===b);if(!(!b||!q||!t.updateFloorDocCategory||!Xi(q.floorId)))try{await t.updateFloorDocCategory(b,p.value),Et=`已更新资料分类为「${p.value}」。`,await Tt(),Q()}catch(F){Mt(F),Q()}})}),e.querySelectorAll("[data-del-doc]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.delDoc,q=dt.find(F=>F.id===b);!b||!q||!Xi(q.floorId)||($t(),Qt={title:`移除工程资料「${q.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:b}},Q())})}),e.querySelectorAll("[data-preview-doc]").forEach(p=>{p.addEventListener("click",async()=>{const b=dt.find(F=>F.id===p.dataset.previewDoc);if(!b)return;const q=Ot;try{const F=await fd(t,b);if(yt||q!==Ot||A!==b.floorId||!dt.some(ue=>ue.id===b.id))return;F.type.startsWith("image/")&&!b.name.toLowerCase().endsWith(".dwg")?fn={title:b.name,imageUrl:F.url}:(gd(b.name,F.blob),Et="已下载工程附件「"+b.name+"」。")}catch(F){if(yt||q!==Ot)return;Mt(F)}Q()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async p=>{p.preventDefault();const b=p.currentTarget.dataset.addZone,q=$.floors.find(Me=>Me.id===b)??(b===A?Mn():void 0);if(!q||!oo(q).canWrite())return;const F=new FormData(p.currentTarget),ue=String(F.get("zoneName")??"").trim(),Se=String(F.get("zoneCat")??"office");if(ue)try{await t.upsertZone?.({floorId:b,name:ue,category:Se}),Et=`已添加功能区「${ue}」。`,await aa()}catch(Me){Mt(Me),Q()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(p=>{p.addEventListener("click",()=>{const b=Mn(),q=$.zones.find(F=>F.id===p.dataset.zoneListDraw&&F.floorId===A);!b||!q||!oo(b).canWrite(q.id)||(We="zones",w.open(b,q),Q(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(p=>{p.addEventListener("click",()=>{Qe=p.dataset.editZone??null,Q()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Qe=null,Q()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async p=>{p.preventDefault();const b=p.currentTarget,q=b.dataset.saveEditZone,F=b.dataset.zoneFloor,ue=$.floors.find(Lt=>Lt.id===F)??(F===A?Mn():void 0);if(!ue||!oo(ue).canWrite(q))return;const Se=new FormData(b),Me=String(Se.get("zName")??"").trim(),ut=String(Se.get("zCat")??"office");if(Me)try{await t.upsertZone?.({id:b.dataset.saveEditZone,floorId:b.dataset.zoneFloor,name:Me,category:ut,expectedRevision:$.zones.find(Lt=>Lt.id===b.dataset.saveEditZone)?.revision??0}),Qe=null,Et=`已更新功能区「${Me}」。`,await aa()}catch(Lt){Mt(Lt),Q()}}),e.querySelectorAll("[data-del-zone]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.delZone,q=$.zones.find(F=>F.id===b);q&&dr(q)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.openCopyZones??null;$t(),ns=b,mn=new Set,Q()})}),e.querySelectorAll("[data-copy-preset]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.copyPreset,q=Pa(S).filter(F=>F.id!==ns);b==="empty"?mn=new Set(q.filter(F=>F.kind==="above"&&$.zones.filter(ue=>ue.floorId===F.id).length===0).map(F=>F.id)):b==="above"?mn=new Set(q.filter(F=>F.kind==="above").map(F=>F.id)):mn.clear(),Q()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(p=>{p.addEventListener("change",()=>{const b=p.dataset.copyTargetFloor;b&&(p.checked?mn.add(b):mn.delete(b),Q())})}),e.querySelector("[data-copy-include-outlines]")?.addEventListener("change",p=>{Ps=p.currentTarget.checked,Q()}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async p=>{const b=p.currentTarget.dataset.confirmCopyZones,q=Array.from(mn);if(!(!b||q.length===0))try{const F=await t.copyZonesToFloors?.(b,q,{includeOutlines:Ps})??0;$t(),mn.clear(),Et=Ps?`已将当前层功能区及标准层轮廓复用至 ${q.length} 个目标楼层（共新增 ${F} 个功能区，轮廓已标为待复核）。`:`已将当前层功能区名称与用途复用至 ${q.length} 个目标楼层（共新增 ${F} 个功能区）。`,await aa()}catch(F){Mt(F),Q()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(p=>{p.addEventListener("click",async()=>{const b=p.dataset.scrubberFloor;b&&(Ja(b),await Tt(),Q(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{qa=!0,Q(),e.querySelector("[data-dep-canvas-search]")?.focus()});const oa=e.querySelector("[data-dep-canvas-search]");oa?.addEventListener("focus",()=>{qa||(qa=!0,Q(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Sn(oa,p=>{Pt=p.currentTarget.value,qa=!0,Q();const b=e.querySelector("[data-dep-canvas-search]");b&&(b.focus(),b.setSelectionRange(Pt.length,Pt.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{qa=!qa,Q()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{qa=!1,Q();const p=e.querySelector("[data-compact-search]");(p?.getClientRects().length?p:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(p=>{p.addEventListener("click",()=>{pa=p.dataset.devFilter??"all",Q()})}),e.querySelectorAll("[data-brush]").forEach(p=>{p.addEventListener("click",()=>{jt=p.dataset.brush??"device",Q()})}),e.querySelectorAll("[data-dep-zoom]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.depZoom;b==="in"?Na=Math.min(2.6,Number((Na+.2).toFixed(2))):b==="out"?Na=Math.max(.6,Number((Na-.2).toFixed(2))):(Na=1,Wn=0,Vn=0),Hs()})});const Zt=e.querySelector('[data-role="dep-stage"]');if(Zt&&!Sa){let p=!1,b=0,q=0,F=0,ue=0;Zt.addEventListener("pointerdown",Me=>{Me.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(p=!0,b=Me.clientX,q=Me.clientY,F=Wn,ue=Vn,Zt.classList.add("is-panning"),Zt.setPointerCapture?.(Me.pointerId))}),Zt.addEventListener("pointermove",Me=>{p&&(Wn=F+(Me.clientX-b),Vn=ue+(Me.clientY-q),Hs())});const Se=()=>{p&&(p=!1,Zt.classList.remove("is-panning"))};Zt.addEventListener("pointerup",Se),Zt.addEventListener("pointercancel",Se),Zt.addEventListener("wheel",Me=>{Me.preventDefault();const ut=Me.deltaY<0?.12:-.12;Na=Math.max(.6,Math.min(2.6,Number((Na+ut).toFixed(2)))),Hs()},{passive:!1}),Zt.addEventListener("dblclick",Me=>{Me.target?.closest("button")||(Na=1,Wn=0,Vn=0,Hs())})}e.querySelectorAll("[data-drag-pin]").forEach(p=>{p.addEventListener("pointerdown",b=>{if(b.button!==0||Sa||jt!=="device"||!M())return;const q=e.querySelector('[data-role="deploy-plan"]');if(!q)return;const F=p.dataset.dragPin,ue=p.style.left,Se=p.style.top,Me=b.clientX,ut=b.clientY;let Lt=!1,It=.5,At=.5;const Kt=Ga=>{const co=Math.hypot(Ga.clientX-Me,Ga.clientY-ut);if(!Lt&&co<5)return;Lt=!0,p.classList.add("is-dragging");const qo=q.getBoundingClientRect();It=Math.max(.02,Math.min(.98,(Ga.clientX-qo.left)/qo.width)),At=Math.max(.02,Math.min(.98,(Ga.clientY-qo.top)/qo.height)),p.style.left=`${(It*100).toFixed(2)}%`,p.style.top=`${(At*100).toFixed(2)}%`},_n=()=>{Bs=void 0,window.removeEventListener("pointermove",Kt),window.removeEventListener("pointerup",wr),window.removeEventListener("pointercancel",ya),p.classList.remove("is-dragging")},ya=()=>{_n(),p.style.left=ue,p.style.top=Se};Bs=ya;const wr=async()=>{if(_n(),yt||!Lt)return;ja=!0,window.setTimeout(()=>{ja=!1},120);const Ga=R.find(co=>co.id===F);if(Ga){if(Ga.planPoint&&Math.abs(Ga.planPoint.x-It)<.001&&Math.abs(Ga.planPoint.y-At)<.001){p.style.left=ue,p.style.top=Se;return}try{const co=$.floors.find(qo=>qo.id===A)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:Ga.id,floorId:A,planVersion:co,x:It,y:At,expectedVersion:Ga.version}),ua(`已拖拽微调「${Ga.name}」坐标（硬件绑定与物理复核保持不变）。`),await Tt(),Q()}catch(co){p.style.left=ue,p.style.top=Se,Mt(co),Q()}}};window.addEventListener("pointermove",Kt),window.addEventListener("pointerup",wr),window.addEventListener("pointercancel",ya)})}),Sn(e.querySelector("[data-list-search]"),p=>{Jo=p.currentTarget.value,Q();const b=e.querySelector("[data-list-search]");b&&(b.focus(),b.setSelectionRange(Jo.length,Jo.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",p=>{As=p.currentTarget.value??"all",Q()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",p=>{Di=p.currentTarget.value??"all",Q()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Jo="",As="all",Di="all",Q()}),e.querySelectorAll("[data-refresh-dep]").forEach(p=>{p.addEventListener("click",async()=>{await aa(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.createDeploymentDevice)return;const b=new FormData(p.currentTarget),q=String(b.get("devName")??"").trim(),F=String(b.get("devPreset")??"sensor"),ue=String(b.get("devZone")??"")||null,Se=Ll.find(Me=>Me.key===F)??Ll[0];if(!(!q||!A))try{const Me=await t.createDeploymentDevice({projectId:O,buildingId:S,floorId:A,logicalZoneId:ue,name:q,category:Se.category,defaultProxy:Se.defaultProxy,defaultRelay:Se.defaultRelay});$t(),Ct=Me.id,ta=!0,Ba="binding",Oa=!1;const ut=!!$.floors.find(Lt=>Lt.id===A)?.plan;Sa=K==="device_marking"&&ut,!ut&&K==="device_marking"&&(qa=!0),ua(Sa?`已新增「${q}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${q}」（待入网 ｜ 未标记，${Se.hint}）。`),await Tt(),_a(R.find(Lt=>Lt.id===Me.id)),Q()}catch(Me){Wt=ka(Me),Q()}}),e.querySelectorAll("[data-pick-dev]").forEach(p=>{p.addEventListener("click",b=>{if(b.stopPropagation(),ja)return;Ct=p.dataset.pickDev??null,ta=!0,Ba="binding",Oa=!1;const q=R.find(F=>F.id===Ct);_a(q),Q()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(p=>{p.addEventListener("click",b=>{if(b.target?.closest("button"))return;Ct=p.dataset.openDevDrawer??null,ta=!0,Ba="binding",Oa=!1;const q=R.find(F=>F.id===Ct);_a(q),Q()})}),e.querySelectorAll("[data-open-dev-params]").forEach(p=>{p.addEventListener("click",b=>{b.stopPropagation(),el="more",Ct=p.dataset.openDevParams??null,ta=!0,Ba="params",Oa=!1;const q=R.find(F=>F.id===Ct);_a(q),Q()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(p=>{p.addEventListener("click",async b=>{b.stopPropagation();const q=R.find(F=>F.id===p.dataset.quickVerifyDev);if(!(!q||!q.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:q.id,gatewayId:q.hardwareBinding.gatewayId,protocol:q.hardwareBinding.protocol,networkAddress:q.hardwareBinding.networkAddress,portOrChannel:q.hardwareBinding.portOrChannel,modbusUnitId:q.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:q.version}),Et=`已完成「${q.name}」现场物理安装一键复核。`,await Tt(),Ct===q.id&&_a(R.find(F=>F.id===q.id)),Q()}catch(F){Mt(F),Q()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(p=>{p.addEventListener("click",()=>{Oa=!Oa,Q()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.updateDeploymentDevice)return;const b=p.currentTarget,q=b.dataset.saveDevMeta,F=new FormData(b),ue=String(F.get("editDevName")??"").trim(),Se=String(F.get("editDevZone")??"")||null;if(ue)try{await t.updateDeploymentDevice(q,{name:ue,logicalZoneId:Se}),Oa=!1,Et=`已更新设备基础信息「${ue}」。`,await Tt(),Q()}catch(Me){Mt(Me),Q()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",p=>{const b=p.currentTarget.dataset.delDev,q=R.find(F=>F.id===b);!b||!q||($t(),Qt={title:`删除设备「${q.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:b}},Q())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",p=>{const b=p.currentTarget.dataset.openPlanSwapReview??A;$t(),Rs=b,Q()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async p=>{const b=p.currentTarget.dataset.clearPlanAlert;if(!(!b||!t.clearPlanChangeAlert))try{const q=Xt[b];if(!q||b!==A)return;await t.clearPlanChangeAlert(b,{expectedPlanVersion:q.currentVersion,devices:R.filter(F=>F.floorId===b&&F.planPoint).map(F=>({deviceId:F.id,version:F.version})),lightMarkers:pt.filter(F=>F.floorId===b).map(({id:F,x:ue,y:Se})=>({id:F,x:ue,y:Se}))}),await Tt(),delete Xt[b],$t(),ua("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),Q()}catch(q){Mt(q),Q()}}),e.querySelectorAll("[data-drawer-tab]").forEach(p=>{p.addEventListener("click",()=>{Ba=p.dataset.drawerTab??"binding",Q()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",fr),e.querySelectorAll("[data-toggle-place]").forEach(p=>{p.addEventListener("click",()=>{K!=="device_marking"?(K="device_marking",Sa=!0):Sa=!Sa,Q()})}),e.querySelectorAll("[data-binding-field]").forEach(p=>{const b=()=>{const q=R.find(ue=>ue.id===Ct);if(!q||((!Yt||Yt.deviceId!==q.id)&&_a(q),!Yt))return;const F=p.dataset.bindingField;if(F==="protocol"?Yt.protocol=p.value:F==="gatewayId"?Yt.gatewayId=p.value:F==="networkAddress"?Yt.networkAddress=p.value:F==="portOrChannel"?Yt.portOrChannel=p.value:F==="modbusUnitId"&&(Yt.modbusUnitId=p.value),F==="protocol"){const ue=e.querySelector("[data-modbus-unit]");ue&&(ue.hidden=!p.value.startsWith("modbus_"))}un.set(q.id,{draft:{...Yt},version:un.get(q.id)?.version??q.version})};p.addEventListener("input",b),p.addEventListener("change",b)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const p=R.find(b=>b.id===Ct);p&&((!Yt||Yt.deviceId!==p.id)&&_a(p),Yt&&(Yt.physicalInstalled=!Yt.physicalInstalled,un.set(p.id,{draft:{...Yt},version:un.get(p.id)?.version??p.version})),Q())}),e.querySelectorAll("[data-ping-dev]").forEach(p=>{p.addEventListener("click",b=>{b.stopPropagation();const q=R.find(F=>F.id===p.dataset.pingDev);q&&Eo("identify",q.id,[q.id],q.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async p=>{if(!t.addLightMarker)return;const b=p.currentTarget.dataset.addLightMarker,q=pt.filter(F=>F.deviceId===b).length+1;try{await t.addLightMarker({deviceId:b,floorId:A,channel:`回路 ${q}`,label:`照明点位 ${q}`,x:Math.min(.86,.35+q*.1),y:.42}),jt="light_marker",ua(`已新增「回路 ${q}」可视化灯点。`),await Tt(),Q()}catch(F){Mt(F),Q()}}),e.querySelectorAll("[data-del-light-marker]").forEach(p=>{p.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const b=p.dataset.delLightMarker;if(b)try{await t.deleteLightMarker(b),await Tt(),Q()}catch(q){Mt(q),Q()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(p=>{p.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const b=p.dataset.meshDev,q=p.dataset.toggleMeshRole,F=g[b]??{proxy:!1,relay:!1,meshUuid:Mc(A)};try{await t.updateMeshRole(b,A,{[q]:!F[q]}),Fa?.floorId===A&&(Fa=null),ua(`已更新节点 ${q.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Tt(),Q()}catch(ue){Mt(ue),Q()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async p=>{if(ja)return;const b=R.find(Se=>Se.id===Ct),q=p.currentTarget.getBoundingClientRect(),F=Math.max(.02,Math.min(.98,(p.clientX-q.left)/q.width)),ue=Math.max(.02,Math.min(.98,(p.clientY-q.top)/q.height));if(Sa&&b){try{const Se=$.floors.find(Me=>Me.id===A)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:b.id,floorId:A,planVersion:Se,x:F,y:ue,expectedVersion:b.version}),Sa=!1,ua(`已更新「${b.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Tt(),Q()}catch(Se){Mt(Se),Q()}return}if(jt==="light_marker"&&b?.category==="lighting"&&M()&&t.addLightMarker){const Se=pt.filter(Me=>Me.deviceId===b.id).length+1;try{await t.addLightMarker({deviceId:b.id,floorId:A,channel:`回路 ${Se}`,label:`灯点 ${Se}`,x:Number(F.toFixed(4)),y:Number(ue.toFixed(4))}),ua(`已为「${b.name}」布置「回路 ${Se}」可视化灯点。`),await Tt(),Q()}catch(Me){Mt(Me),Q()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const p=Ct;p&&(un.delete(p),await Tt(),_a(R.find(b=>b.id===p)),Q(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async p=>{p.preventDefault();const b=R.find(Me=>Me.id===Ct);if(!b)return;const q=new FormData(p.currentTarget),F=String(q.get("gatewayId")??"").trim(),ue=String(q.get("networkAddress")??"").trim(),Se=String(q.get("portOrChannel")??"").trim();if(b.category!=="gateway"&&!F){fa="请先为本层登记并选择所属上游网关，再保存硬件绑定。",Q();return}if(!ue){fa="请填写设备网络地址或通信主题后再保存硬件绑定。",Q();return}try{await t.updateDeviceHardwareBinding({deviceId:b.id,gatewayId:b.category==="gateway"?b.id:F,protocol:String(q.get("protocol")),networkAddress:ue,portOrChannel:Se,modbusUnitId:String(q.get("protocol")).startsWith("modbus_")&&q.get("modbusUnitId")?Number(q.get("modbusUnitId")):void 0,physicalInstalled:Yt?.deviceId===b.id?Yt.physicalInstalled:b.physicalInstalled,expectedVersion:un.get(b.id)?.version??b.version}),un.delete(b.id),fa="",Fa?.floorId===A&&(Fa=null),ua(`已保存「${b.name}」硬件绑定与物理复核状态。`),await Tt(),Ct===b.id&&_a(R.find(Me=>Me.id===b.id)),Q()}catch(Me){Mt(Me),Q()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Tt(),Q()});const sa=e.querySelector("[data-save-dev-params]");if(sa){const p=sa.dataset.saveDevParams,b=R.find(ue=>ue.id===p),q=se.get(p),F=sa.querySelector("[type=submit]");if(b&&q?.state==="loaded"&&M()&&t.saveDeviceParams){const ue=t.saveDeviceParams.bind(t);sa.addEventListener("input",()=>{F.disabled=we.has(p)||!tc(sa,b,q.values)}),sa.addEventListener("submit",async Se=>{Se.preventDefault();const Me=tc(sa,b,q.values);if(!(!Me||we.has(p)||!M()||A!==b.floorId||se.get(p)!==q)){F.disabled=!0,we.add(p);try{if(await ue(p,b.floorId,Me,q.signature),yt||A!==b.floorId)return;Fa?.floorId===b.floorId&&(Fa=null),ua("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Tt()}catch(ut){!yt&&A===b.floorId&&(se.set(p,{state:"error",message:"参数未确认保存，请重新读取。"+ka(ut)}),Mt(ut))}finally{we.delete(p),!yt&&A===b.floorId&&Q()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const p=R.find(b=>b.id===Ct);p&&lr(p)}),e.querySelectorAll("[data-ftt-dev]").forEach(p=>{p.addEventListener("click",b=>{b.stopPropagation();const q=R.find(F=>F.id===p.dataset.fttDev);q&&lr(q)})}),e.querySelectorAll("[data-batch-ftt]").forEach(p=>{p.addEventListener("click",()=>void rr(A))}),e.querySelectorAll("[data-floor-ftt]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.floorFtt;b&&rr(b)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{Fa=null,Q()}),e.querySelectorAll("[data-export-inv]").forEach(p=>{p.addEventListener("click",()=>jd())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!ra)return;const p=R.filter(q=>Un(q)&&(q.category==="lighting"||q.category==="sensor")).map(q=>q.id),b=new Set([...ra.draftMemberIds,...p]);ra.draftMemberIds=Array.from(b),Wt="",Q()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.upsertDeviceGroup)return;const b=p.currentTarget,q=b.dataset.saveGroup||void 0,F=new FormData(b),ue=String(F.get("gName")??"").trim(),Se=F.get("gTrack")??"mesh_auto",Me=String(F.get("gType")??"灯光联动组"),ut=Array.from(new Set(F.getAll("gMemberIds").map(It=>String(It)).filter(Boolean)));if(!ue)return;const Lt=ut.map(It=>R.find(At=>At.id===It)).filter(It=>!!(It&&It.category!=="gateway"));if(Se==="mesh_auto"&&Me.includes("灯")&&!Lt.some(It=>It.category==="lighting")){Wt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",Q();return}if(Lt.length===0){Wt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",Q();return}try{await t.upsertDeviceGroup({id:q,track:Se,groupType:Me,name:ue,floorId:A,includesAdapter:Se==="mesh_auto",deviceIds:ut}),$t(),ua(`${q?"已更新":"已新建"}${Se==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${ue}」（${ut.length} 台成员）。`),await Tt(),Q()}catch(It){Wt=ka(It),Q()}}),e.querySelectorAll("[data-del-group]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.delGroup,q=nt.find(F=>F.id===b);!b||!q||($t(),Qt={title:`删除设备分组「${q.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:b}},Q())})}),e.querySelectorAll("[data-test-group]").forEach(p=>{p.addEventListener("click",()=>{const b=nt.find(F=>F.id===p.dataset.testGroup);if(!b)return;const q=R.filter(F=>b.deviceIds.includes(F.id)&&F.category!=="gateway");q.length&&Eo("group_test",b.id,q.map(F=>F.id),A)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>kd()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Bi=[],Q()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!A){Mt("当前未选中可同步的楼层或后端同步接口未就绪。"),Q();return}const p=A;if(!M()||!ga($,i.scope,p)||ce.has(p))return;const b=G[p]??k;ce.add(p),Q();try{const q=await t.syncEdgeGateway(p);if(yt)return;G[p]=q;const F=b.dirty||q.version!==b.version;F&&(delete gt[p],Fa?.floorId===p&&(Fa=null)),A===p&&(k=q,K==="device_network"&&ua(F?`已同步边缘基线 v${q.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${q.version}。`))}catch(q){!yt&&A===p&&Mt(q,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{ce.delete(p),!yt&&A===p&&Q()}}),e.querySelectorAll("[data-topo-mode]").forEach(p=>{p.addEventListener("click",()=>{er=p.dataset.topoMode??"mesh",Q()})}),e.querySelectorAll("[data-inventory-view]").forEach(p=>{p.onclick=()=>{Xo=p.dataset.inventoryView==="topology"?"topology":"list",Q(),e.querySelector(`[data-inventory-view="${Xo}"]`)?.focus()}});const nl=e.querySelector("[data-group-search]");Sn(nl,p=>{Ql=p.currentTarget.value,Q(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(p=>{p.onclick=()=>{Pi=p.dataset.selectGroup??null,Q(),e.querySelector(`[data-select-group="${CSS.escape(Pi??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(p=>{p.onclick=()=>{el="binding",Ct=p.dataset.viewBinding??null,ta=!0,Ba="binding",_a(R.find(b=>b.id===Ct)),Q()}});async function yr(p,b){const q=[...de.values()].flat().find(Se=>Se.id===p);if(!q||!i.scope.allowedFloorIds.includes(q.floorId))return;const F=D,ue=K;K=b,Ja(q.floorId),await Tt(),!(A!==q.floorId||!R.some(Se=>Se.id===p))&&(Ct=p,ta=!0,Ba="binding",la={nav:ue,label:Ao[ue].title,scope:F,deviceId:p},_a(q),Q(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(p=>{p.onclick=()=>{yr(p.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(p=>{p.addEventListener("click",()=>{if(D.level!=="floor"){yr(p.dataset.topoJump,"device_marking");return}Ct=p.dataset.topoJump??null,ta=!0,Ba="binding",Oa=!1,la={nav:K,label:Ao[K].title},K="device_marking";const b=R.find(q=>q.id===Ct);_a(b),Q()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async p=>{p.currentTarget.disabled=!0,await to(),Q(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",p=>{Ua=p.currentTarget.dataset.inspectConnection??null,Gn="attention",qn="",Q(),Ua&&e.querySelector(`[data-select-topo-conn="${CSS.escape(Ua)}"],[data-expand-conn="${CSS.escape(Ua)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",p=>{p.stopPropagation(),Ma=!Ma,Aa=null,Q()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(p=>{p.addEventListener("click",b=>{b.stopPropagation();const q=p.dataset.toggleConnRowMenu??null;Aa=Aa===q?null:q,Ma=!1,Q()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(p=>{p.addEventListener("click",()=>{Ua=p.dataset.selectTopoConn??null,Q()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(p=>{p.addEventListener("click",async()=>{const b=p.dataset.connJumpDev??null,q=p.dataset.connJumpFloor??"",F=D;q&&Ja(q),Ct=b,ta=!0,Ba="binding",la={nav:"connections",label:"系统接入",scope:F},K="device_list",await Tt(),_a(R.find(ue=>ue.id===b)),Q()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Zi(O)||(Ma=!1,$t(),Qt={title:"确认重启边缘服务",body:`重启期间边缘网关通信可能短暂中断。确认重启「${$.projects.find(p=>p.id===O)?.name??O}」的边缘服务吗？`,confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:O}},Q())}),e.querySelectorAll("[data-conn-view]").forEach(p=>{p.addEventListener("click",()=>{Ms=p.dataset.connView??"list",Q()})}),Sn(e.querySelector("[data-conn-search]"),p=>{qn=p.currentTarget.value,Q();const b=e.querySelector("[data-conn-search]");b&&(b.focus(),b.setSelectionRange(qn.length,qn.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",p=>{Gn=p.currentTarget.value??"all",Q()}),e.querySelector("[data-conn-project]")?.addEventListener("change",p=>{const b=p.currentTarget.value,q=e.querySelector("[data-save-conn]"),F=new FormData(q);xo={projectId:b,buildingId:"",floorId:"",name:String(F.get("cName")??""),protocol:String(F.get("cProto")??"bacnet_ip"),endpoint:String(F.get("cEndpoint")??"")},Q(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",p=>{const b=p.currentTarget.value,q=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!q)return;if(!b){q.disabled=!0,q.innerHTML='<option value="">全项目不限楼层</option>';return}q.disabled=!1;const F=Pa(b);q.innerHTML=`<option value="">整栋 / 不限楼层</option>${F.map(ue=>`<option value="${o(ue.id)}">${o(ue.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.upsertConnection)return;const b=p.currentTarget,q=b.dataset.saveConn||void 0,F=new FormData(b),ue=String(F.get("cName")??"").trim(),Se=String(F.get("cProto")??"bacnet_ip"),Me=String(F.get("cEndpoint")??"").trim(),ut=String(F.get("cBuilding")??"").trim(),Lt=String(F.get("cFloor")??"").trim(),It=mt.find(At=>At.id===q)?.projectId??String(F.get("cProject")??xo?.projectId??"");if(xo={projectId:It,name:ue,buildingId:ut,floorId:Lt,protocol:Se,endpoint:Me},!ue||!Me||!$.projects.some(At=>At.id===It)||ut&&!$.buildings.some(At=>At.id===ut&&At.projectId===It)||Lt&&!$.floors.some(At=>At.id===Lt&&At.buildingId===ut)){Wt="请选择有效的项目和服务范围。",Q();return}try{const At=await t.upsertConnection({id:q,projectId:It,buildingId:ut,floorId:Lt,name:ue,protocol:Se,endpoint:Me});$t(),fa="";const Kt=Bo([At],D,i.scope).length>0;if(Et=`已保存通道「${ue}」。${di[At.status]?.label??""}`,Kt)qn="",Gn="all",Ua=At.id;else{const _n=[$.projects.find(ya=>ya.id===At.projectId)?.name,$.buildings.find(ya=>ya.id===At.buildingId)?.name,$.floors.find(ya=>ya.id===At.floorId)?.name].filter(Boolean).join(" / ");Et+=` · 归属 ${_n}，超出当前查看范围。`}await to(),Q(),Kt&&e.querySelector(`[data-expand-conn="${CSS.escape(At.id)}"],[data-select-topo-conn="${CSS.escape(At.id)}"]`)?.focus()}catch(At){Wt=ka(At),Q(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.delConn,q=mt.find(F=>F.id===b);!b||!q||($t(),Aa=null,Qt={title:`删除接入通道「${q.name}」`,body:`删除后将停止对端点 ${q.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:b}},Q())})}),e.querySelectorAll("[data-expand-conn]").forEach(p=>{p.addEventListener("click",()=>{const b=p.dataset.expandConn??null;Ua=Ua===b?null:b,Q()})}),e.querySelectorAll("[data-ping-conn]").forEach(p=>{p.addEventListener("click",()=>{const b=mt.find(q=>q.id===p.dataset.pingConn);b&&Eo("connection_probe",b.id,[],b.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(p=>{p.addEventListener("click",async()=>{const b=p.dataset.endpointVal??"",q=p.dataset.copyEndpoint??null;Aa=null;try{await navigator.clipboard.writeText(b),Ti=q,Et=`已复制接入端点：${b}`,Q(),window.setTimeout(()=>{Ti=null,Q()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(p=>{p.addEventListener("click",()=>{tr=p.dataset.accFilter??"all",Q()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(p=>{p.addEventListener("click",async()=>{const b=p.dataset.toggleDeferFloor,q=p.dataset.deferNext==="1";if(!(!b||!t.toggleFloorDeferred||!M()||!ga($,i.scope,b)||_e.has(b))){_e.add(b);try{const F=await t.toggleFloorDeferred(b,q);if(yt)return;if(F.includes(b)!==q)throw new Error("本期范围未确认，请重新读取。");if(q?St.add(b):St.delete(b),delete Dt[b],await gn(),yt)return;const ue=$.floors.find(Se=>Se.id===b)?.name??b;Et=q?`已将「${ue}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${ue}」恢复纳入本期交付范围。`,Q()}catch(F){Mt(F),Q()}finally{_e.delete(b)}}})});async function ol(p){const b={batch:p,meta:null};Nt=b,Q();try{if(!ga($,i.scope,p.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const q=await t.getDeliverySnapshotMeta(p.id);if(q&&(q.batchId!==p.id||q.floorId!==p.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");b.meta=q??{batchId:p.id,floorId:p.floorId,floorName:$.floors.find(F=>F.id===p.floorId)?.name??p.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(q){b.error="交付证据读取失败。"+ka(q)}!yt&&Nt===b&&Q()}e.querySelectorAll("[data-open-snapshot]").forEach(p=>{p.onclick=()=>{const b=et.find(q=>q.id===p.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(q.floorId));b&&($t(),ol(b))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Nt&&ol(Nt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const b=p.currentTarget,q=b.dataset.signOffDelivery,F=new FormData(b),ue=String(F.get("signRecipient")??"").trim(),Se=String(F.get("signNote")??"").trim();if(!ue){Wt="请填写接收方签收人姓名与部门后再确认签收。",Q();return}if(ko.has(q))return;const Me=Nt;ko.add(q);try{const ut=Nt?.meta;if(!ut||ut.batchId!==q||!ut.configSignature||!Nt||!Rn(xa(),Nt.batch,ut).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Lt=await t.signOffDeliveryBatch(q,ue,Se,ut.configSignature);if(Lt.id!==q||Lt.floorId!==ut.floorId||Lt.versionTag!==Me?.batch.versionTag||Lt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await gn(),yt||Nt!==Me)return;Wt="",ua(`交付基线 ${Lt.versionTag} 已由「${ue}」正式签收交付（状态：已交付）。`),await ol(Lt)}catch(ut){!yt&&Nt===Me&&(Wt=ka(ut),Q())}finally{ko.delete(q)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{jo=!jo,Wt="",Q(),jo&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{jo=!1,is="",Wt="",Q()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",p=>{is=p.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const b=p.currentTarget,q=b.dataset.confirmRejectDelivery,F=String(new FormData(b).get("rejectReason")??"").trim();if(is=F,!F){Wt="请填写具体退回整改原因后再确认退回。",Q(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(ko.has(q))return;const ue=Nt;ko.add(q);try{if(!Nt?.meta||!Rn(xa(),Nt.batch,Nt.meta).canSignOff||Nt.batch.id!==q||Nt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(b.inert)return;b.inert=!0;const Se=Nt.batch,Me=Nt.meta?.configSignature;if(!Me)throw new Error("缺少冻结版本，请刷新交付记录。");const ut=await t.rejectDeliveryBatch(q,F,Me);if(ut.id!==Se.id||ut.floorId!==Se.floorId||ut.projectId!==Se.projectId||ut.versionTag!==Se.versionTag||ut.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await gn(),yt||Nt!==ue)return;$t(),ua(`基线 ${ut.versionTag} 已退回整改（原因：${F}）。`),Q()}catch(Se){!yt&&Nt===ue&&(Wt=ka(Se),Q())}finally{ko.delete(q)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Nt?.meta&&Ed(Nt.batch,Nt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(p=>p.onclick=()=>{Qo=p.dataset.progressView==="history"?"history":"checks",Q(),e.querySelector(`[data-progress-view="${Qo}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(p=>{p.addEventListener("click",async()=>{const b=p.dataset.matrixFloor,q=p.dataset.matrixNav??"device_marking",F=p.dataset.matrixOffline==="1",ue=D;$t(),K=q,b&&Ja(b),la={nav:"acceptance",label:"配置进度",scope:ue,deviceId:p.dataset.matrixDevice,floorId:b},Ct=p.dataset.matrixDevice||null,ta=!!Ct,Ct&&(Ba="binding"),q==="project_config"&&(P=b?"floor":"overview"),q==="device_list"&&F&&(As="offline"),await Tt(),Q()})});const ro=e.querySelector("[data-confirm-freeze]");ro?.querySelector("[name=freezeNote]")?.addEventListener("input",p=>{Oi=p.currentTarget.value});async function $r(p){const b=ro?.dataset.confirmFreeze;if(!ro||!b||!M()||!ga($,i.scope,b)||Ts.has(b))return;const q=zi,F=()=>!yt&&q===zi&&Jn&&b===ss,ue=String(new FormData(ro).get("freezeNote")??"").trim();Ts.add(b),ro.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Se=>{Se.disabled=!0});try{let Se;if(p){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Se=await t.saveDeliveryStageSnapshot(b,ue||"阶段性施工留档")}else{const Me=Dt[b];if(!Me||!Wo(xa(),b).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Se=await t.freezeDeliveryBatch(b,ue||"全层自检通过，正式交付冻结",Me)}if(yt)return;F()&&($t(),ua(p?`已保存阶段留档 ${Se.versionTag}（已核验 ${Se.verifiedCount}/${Se.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Se.versionTag}（核验 ${Se.verifiedCount}/${Se.deviceCount}），可在下方记录中执行「去签收」。`)),K==="acceptance"&&!Jn&&await gn()}catch(Se){F()&&(Wt=ka(Se))}finally{Ts.delete(b),!yt&&(!Jn||ss===b)&&Q()}}ro?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{$r(!0)}),ro?.addEventListener("submit",p=>{p.preventDefault(),$r(!1)})}const Xs=Jl(e);function Js(){yt||(yt=!0,e.removeEventListener("click",hr),Te?.(),W?.(),U?.(),ne?.(),ne=void 0,ee?.remove(),Ge?.(),Ge=void 0,Le?.(),Ot+=1,Ns+=1,Ui+=1,document.removeEventListener("keydown",sr),document.removeEventListener("click",ir),qt=vl(),$o?.abort(),Bs?.(),Ji?.(),Xs.destroy())}try{return e.addEventListener("click",hr),le?await Us(le):await aa(),document.addEventListener("keydown",sr),document.addEventListener("click",ir),Ie&&(fa="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",Q()),Js}catch(y){throw Js(),y}}const lc="pacom.web.home.list-width",rc=400,Po=320,cm=12;function dm(){let e=rc;try{const a=ba.persistent.getItem(lc),n=Number(a);Number.isFinite(n)&&n>=Po&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=rc,c=e;const d=r=>{c=Math.max(Po,Math.min(i,Math.round(r))),n.style.setProperty("--home-list-width",c+"px"),s.setAttribute("aria-valuenow",String(c)),s.setAttribute("aria-valuetext",c+" 像素")},w=()=>{const r=n.clientWidth;i=Math.max(Po,Math.floor(Math.min(r*.7,r-Po-cm))),s.setAttribute("aria-valuemin",String(Po)),s.setAttribute("aria-valuemax",String(i)),d(l?c:e)};function u(){e=c;try{ba.persistent.setItem(lc,String(e))}catch{}}w(),t=new ResizeObserver(w),t.observe(n),s.addEventListener("pointerdown",r=>{r.button!==0||!r.isPrimary||(l={id:r.pointerId,initial:c,offset:r.clientX-n.getBoundingClientRect().left-c},s.setPointerCapture(r.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",r=>{r.pointerId===l?.id&&d(r.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",r=>{r.pointerId===l?.id&&(d(r.clientX-n.getBoundingClientRect().left-l.offset),c!==l.initial&&u(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),d(e)}),s.addEventListener("keydown",r=>{if(r.altKey||r.ctrlKey||r.metaKey)return;const m=r.shiftKey?32:16,v={ArrowLeft:c-m,ArrowRight:c+m,Home:Po,End:i};if(!Object.hasOwn(v,r.key))return;r.preventDefault();const j=c;d(v[r.key]),c!==j&&u()})}}}function cc(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function pm(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function gs(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Qa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function dc(e){const t=pm(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=gs(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const pc={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},um={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},mm=Ce("chevron-down",12);function He(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function uc(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function fm(e,t,a){const n=rn(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=_t(a.scope)?a.scope.allowedZoneIds??[]:null,c=pe=>a.scope.allowedFloorIds.includes(pe),d=n.floors.filter(pe=>c(pe.id)),w=i||n.projects.length<=1&&n.buildings.length<=1&&d.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",u=w!=="floors-only",r=w==="floors-only"&&d.length<=1;let m=Cn(),v="devices";const j=dm(),x=Ko();let C=!1,f="",L="all",E="all";const h=new URLSearchParams(window.location.hash.split("?")[1]??"");h.get("scope")==="all"&&(m={level:"all-projects"});const _=d.find(pe=>pe.id===h.get("floor")),B=n.buildings.find(pe=>pe.id===(_?.buildingId??h.get("building"))),Z=n.projects.find(pe=>pe.id===h.get("project"));Z&&(m={level:"project",projectId:Z.id}),B&&(m={level:"building",projectId:B.projectId,buildingId:B.id}),_&&B&&(m={level:"floor",projectId:B.projectId,buildingId:B.id,floorId:_.id});const X=h.get("device"),H=h.get("zone");let T=X,ee=!!X,fe,te=X||_&&!H?"canvas":"list",ie="control",re="",ge=!1,$e="today",K="devices";const J=t.mode==="demo",M=new Set,P=new Set;let D=[],me=[],ze=[],Ke=[],be=null,ve=null,Ge=null,Te=null,W=[],U=0,ne="",Le=!1,Pe="",Ye="",oe=!1,Re=0;const le=new Map,De=new Map;let qe=[],Oe=[];function $(pe){const Be=R(pe,D,qe,Oe);me=Be.alarms,ze=Be.orders}const z={devices:new Set,alarms:new Set,orders:new Set};function he(pe,Be){const je=z[pe].size;if(!je)return String(Be);const Ie=we(m).length;return je>=Ie?"暂无数据":`${Be}（已读 ${Ie-je}/${Ie} 层）`}function R(pe,Be,je,Ie){return Rl(pe,a.scope,Be,je,Ie)}let de=1,Fe=0,tt=0,at=!1,pt=null,g=!1;function V(pe,Be){const je=Ka(pe);return je.status==="forbidden"?`当前账号无权查看${Be}（403）`:`${Be}加载失败：${je.detail}`}function k(pe,Be){if(Be<=1)return{left:50,top:48};if(Be===2)return pe===0?{left:56,top:44}:{left:34,top:60};const je=Math.min(3,Math.ceil(Math.sqrt(Be))),Ie=Math.ceil(Be/je),O=pe%je,S=Math.floor(pe/je),N=je===1?50:20+60/(je-1)*O,A=Ie===1?48:24+52/(Ie-1)*S;return{left:Math.round(N),top:Math.round(A)}}function G(){return n.zones.filter(pe=>!(m.level==="floor"&&pe.floorId!==m.floorId||_t(a.scope,pe.floorId)&&!(a.scope.allowedZoneIds??[]).includes(pe.id)))}function se(pe){return[...n.floors.filter(je=>je.buildingId!==pe?!1:w==="floors-only"?a.scope.allowedFloorIds.includes(je.id):!0)].sort((je,Ie)=>uc(Ie.name)-uc(je.name))}function ce(pe){const Be=se(pe),je=Be.filter(S=>S.kind==="above").sort((S,N)=>S.level-N.level),Ie=je.find(S=>!!S.plan),O=je.find(S=>S.level===1)??je[0];return Ie??O??Be.find(S=>!!S.plan)??Be[0]??null}function we(pe){if(pe.level==="floor")return d.filter(Be=>Be.id===pe.floorId);if(pe.level==="building")return se(pe.buildingId).filter(Be=>c(Be.id));if(pe.level==="project"){const Be=new Set(n.buildings.filter(je=>je.projectId===pe.projectId).map(je=>je.id));return d.filter(je=>Be.has(je.buildingId))}return d}function _e(pe){if(pe.level==="all-projects")return"全部项目";const Be=n.projects.find(O=>O.id===pe.projectId);if(pe.level==="project")return Be?.name??"当前项目";const je=n.buildings.find(O=>O.id===pe.buildingId);if(pe.level==="building")return[Be?.name,je?.name].filter(Boolean).join(" ")||"当前楼宇";const Ie=n.floors.find(O=>O.id===pe.floorId);return[Be?.name,je?.name,Ie?.name].filter(Boolean).join(" ")||"当前楼层"}function nt(pe){const Be=new Set(se(pe).map(je=>je.id));return me.some(je=>Be.has(je.floorId)&&je.status==="active")}function dt(pe){return me.some(Be=>Be.floorId===pe&&Be.status==="active")}function mt(pe){const Be=n.projects[0];if(!Be)return{level:"all-projects"};let je=pe;if(je.level==="floor"){const Ie=je.floorId,O=n.floors.find(N=>N.id===Ie&&c(N.id)),S=O?n.buildings.find(N=>N.id===O.buildingId):null;O&&S?je={level:"floor",projectId:S.projectId,buildingId:S.id,floorId:O.id}:je={level:"all-projects"}}else if(je.level==="building"){const Ie=je.buildingId,O=n.buildings.find(S=>S.id===Ie);O?je={level:"building",projectId:O.projectId,buildingId:O.id}:je={level:"all-projects"}}else if(je.level==="project"){const Ie=je.projectId;n.projects.find(S=>S.id===Ie)||(je={level:"all-projects"})}if(pe.level!=="all-projects"&&je.level==="all-projects"&&n.projects.length===1){const Ie=w==="floors-only"?d[0]:void 0;return Ie?{level:"floor",projectId:Be.id,buildingId:Ie.buildingId,floorId:Ie.id}:{level:"project",projectId:Be.id}}return je}async function ht(pe,Be="navigation"){const je=Be==="initial";Be!=="picker"&&(C=!1);const Ie=++U;if(n.projects.length===0){m={level:"all-projects"},Da(m),D=[],me=[],ze=[],Ke=[],ve=null,Ge=null,Te=null,W=[],Rt();return}const O=mt(pe),[S,N=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!je&&typeof history<"u"&&S==="home"){const A=cc(m),xe=cc(O);if(A!==xe){const ke=new URLSearchParams(N);if(!["scope","project","building","floor"].some(Ve=>ke.has(Ve))){for(const[Ve,Ze]of new URLSearchParams(A.slice(A.indexOf("?")+1)))ke.set(Ve,Ze);history.replaceState(history.state,"","#home?"+ke)}history.pushState(history.state,"",xe)}}if(f="",L="all",fe=void 0,ne="",oe=!1,at=!1,be=null,le.clear(),qe=[],Oe=[],Pe="",Ye="",Object.values(z).forEach(A=>A.clear()),D=[],me=[],ze=[],T=je?X:null,ee=!1,Le=!0,m=O,Da(O),ve=null,Ge=null,Te=null,W=[],Ke=[],re="",E=je&&H?H:"all",ge=!1,P.clear(),de=1,Fe=0,tt=0,pt&&(pt(),pt=null),Rt(),m.level==="floor"){const A=m.floorId,[xe,ke,Ve,Ze]=await Promise.allSettled([t.getFloorDevices(A),t.listAlarms(A),t.listWorkOrders(A),t.listFloorDocs?t.listFloorDocs(A):Promise.resolve([])]);if(g||Ie!==U||m.level!=="floor"||m.floorId!==A)return;xe.status==="fulfilled"?(D=Ra(xe.value,A,a.scope),ne=A):(D=[],T=null,ee=!1,z.devices.add(A),ve=V(xe.reason,"该楼层设备")),ke.status==="fulfilled"?qe=ke.value:(me=[],z.alarms.add(A),Ge=V(ke.reason,"该楼层告警")),Ve.status==="fulfilled"?Oe=Ve.value:(ze=[],z.orders.add(A),Te=V(Ve.reason,"该楼层工单"));const Xe=_t(a.scope,A);$(A),Xe&&xe.status==="rejected"&&(z.alarms.add(A),z.orders.add(A)),Ke=Ze.status==="fulfilled"?Ze.value:[],Ye=Ze.status==="rejected"?V(Ze.reason,"楼层文档"):"",ve||(D.some(We=>We.id===T)?je&&X&&(ee=!0,te="canvas"):(T=D[1]?.id??D[0]?.id??null,ee=!1));const xt=()=>!g&&Ie===U,rt={device:0,alarm:0,receipt:0,order:0},Je=async We=>{if(!xt())return;const Qe=We.type==="control.receipt.updated"?"receipt":We.type==="alarm.changed"?"alarm":We.type==="telemetry.updated"||We.type==="device.connectivity"?"device":null;if(!Qe)return;const jt=We.type==="control.receipt.updated"?le.get(We.batchId):void 0;if(Qe==="receipt"&&(!jt||jt.complete))return;const Pt=jt?++jt.revision:++rt[Qe],Jt=()=>xt()&&(jt?jt.revision:rt[Qe])===Pt;try{if(We.type==="control.receipt.updated"){const pa=await t.getControlBatch(We.batchId);Jt()&&jt&&pa.batchId===We.batchId&&Xt(pa,jt)}else if(Qe==="device"){const pa=await t.getFloorDevices(A);if(!Jt())return;D=Ra(pa,A,a.scope),ne=A,z.devices.delete(A),ve=null,Xe&&(Ge||z.alarms.delete(A),Te||z.orders.delete(A)),$(A)}else{const pa=await t.listAlarms(A);if(!Jt())return;qe=pa,$(A),Ge=null,(!Xe||!ve)&&z.alarms.delete(A)}}catch(pa){if(!Jt())return;Qe==="device"?(D=[],ne="",ee=!1,Xe&&(me=[],ze=[],z.alarms.add(A),z.orders.add(A)),z.devices.add(A),ve=V(pa,"该楼层设备")):Qe==="alarm"?(qe=[],$(A),z.alarms.add(A),Ge=V(pa,"该楼层告警")):Pe=V(pa,"控制回执")}Jt()&&St()};pt=t.subscribeFloorEvents(A,Je,async()=>{if(!xt())return;at=!1;const[We,Qe,jt]=[++rt.device,++rt.alarm,++rt.order],Pt=[...le.keys()].map(ta=>Dt(ta,Ie)),[Jt,pa,qa]=await Promise.allSettled([t.getFloorDevices(A),t.listAlarms(A),t.listWorkOrders(A)]);xt()&&(We===rt.device&&(D=Jt.status==="fulfilled"?Ra(Jt.value,A,a.scope):[],ne=Jt.status==="fulfilled"?A:"",ve=Jt.status==="rejected"?V(Jt.reason,"该楼层设备"):null,ve?z.devices.add(A):z.devices.delete(A)),Qe===rt.alarm&&(qe=pa.status==="fulfilled"?pa.value:[],Ge=pa.status==="rejected"?V(pa.reason,"该楼层告警"):null),jt===rt.order&&(Oe=qa.status==="fulfilled"?qa.value:[],Te=qa.status==="rejected"?V(qa.reason,"该楼层工单"):null),Ge||Xe&&ve?z.alarms.add(A):z.alarms.delete(A),Te||Xe&&ve?z.orders.add(A):z.orders.delete(A),$(A),St(),await Promise.all(Pt))},()=>{xt()&&(at=!0,St())})}else{ee=!1;const A=we(m);if(A.length===0)D=[],me=[],ze=[];else{const xe=[],ke=[],Ve=[],Ze=[];for(let Xe=0;Xe<A.length;Xe+=4){const xt=await Promise.all(A.slice(Xe,Xe+4).map(async rt=>{const[Je,We,Qe]=await Promise.allSettled([t.getFloorDevices(rt.id),t.listAlarms(rt.id),t.listWorkOrders(rt.id)]);return{fl:rt,dRes:Je,aRes:We,wRes:Qe}}));if(Ie!==U)return;for(const{fl:rt,dRes:Je,aRes:We,wRes:Qe}of xt){const Pt=[n.buildings.find(pa=>pa.id===rt.buildingId)?.name??"",rt.name].filter(Boolean).join(" ")||rt.id,Jt=R(rt.id,Je.status==="fulfilled"?Je.value:[],We.status==="fulfilled"?We.value:[],Qe.status==="fulfilled"?Qe.value:[]);_t(a.scope,rt.id)&&Je.status==="rejected"&&(z.alarms.add(rt.id),z.orders.add(rt.id)),Je.status==="fulfilled"?xe.push(...Ra(Je.value,rt.id,a.scope)):(z.devices.add(rt.id),Ze.push(`${Pt} 设备：${V(Je.reason,"设备")}`)),We.status==="fulfilled"?ke.push(...Jt.alarms):(z.alarms.add(rt.id),Ze.push(`${Pt} 告警：${V(We.reason,"告警")}`)),Qe.status==="fulfilled"?Ve.push(...Jt.orders):(z.orders.add(rt.id),Ze.push(`${Pt} 工单：${V(Qe.reason,"工单")}`))}}if(Ie!==U)return;D=xe,me=ke,ze=Ve,W=Ze}}Le=!1,Rt()}function et(pe){return pe?n.zones.find(Be=>Be.id===pe)?.name??pe:"未分配逻辑区"}function Gt(){const pe=f.trim().toLowerCase();return D.filter(Be=>E!=="all"&&Be.logicalZoneId!==E||L!=="all"&&Be.category!==L?!1:pe?Be.name.toLowerCase().includes(pe)||Be.id.toLowerCase().includes(pe)||et(Be.logicalZoneId).toLowerCase().includes(pe):!0)}async function Dt(pe,Be){const je=le.get(pe);if(!je||je.complete)return;const Ie=++je.revision,O=()=>!g&&Be===U&&je.revision===Ie;try{const S=await t.getControlBatch(pe);if(!O())return;if(S.batchId!==pe)throw new Error("回执批次不匹配。");Xt(S,je)}catch(S){O()&&(Pe=V(S,"控制回执"))}O()&&St()}function Xt(pe,Be){if(m.level!=="floor"||pe.floorId!==m.floorId)throw new Error("回执范围不一致，请重新核对。");const je=new Set(pe.receipts.map(Ie=>Ie.deviceId));if(je.size!==pe.receipts.length||pe.receipts.some(Ie=>!Be.ids.has(Ie.deviceId)||Ie.command!==Be.command||Ie.targetValue!==Be.value))throw new Error("控制回执与下发对象不一致。");Be.complete=je.size===Be.ids.size&&pe.receipts.every(Ie=>["verified_success","rejected","timeout","failed"].includes(Ie.status)),(!be||(le.get(be.batchId)?.sequence??0)<=Be.sequence)&&(be=pe,Be.sequence===Re&&(Pe=Be.complete?"":"已提交，等待逐设备回执。"));for(const Ie of pe.receipts)Ie.status!=="verified_success"||!D.some(O=>O.id===Ie.deviceId)||(De.get(Ie.deviceId)??0)>Be.sequence||(De.set(Ie.deviceId,Be.sequence),Ie.command==="device.restore_auto"?M.delete(Ie.deviceId):M.add(Ie.deviceId))}async function gt(pe,Be,je){if(g||oe||m.level!=="floor"||ne!==m.floorId||!s||!pe.length)return;const Ie=[...new Set(pe)];if(Ie.map(A=>D.find(xe=>xe.floorId===ne&&xe.id===A)).some(A=>!A||!Qa(A,Be))){Pe="所选设备未全部开放此控制项。",St();return}const S=U,N={sequence:++Re,ids:new Set(Ie),command:Be,value:je,revision:0,complete:!1};oe=!0,Pe="正在提交设备控制…",St();try{const A=await t.dispatchControlBatch({floorId:ne,idempotencyKey:crypto.randomUUID(),targets:Ie.map(xe=>({deviceId:xe,command:Be,targetValue:je}))});if(g||S!==U)return;if(!A.batchId)throw new Error("缺少控制批次号。");Xt(A,N),le.set(A.batchId,N),N.complete||Dt(A.batchId,S)}catch(A){if(g||S!==U)return;Pe=A instanceof Error?`控制未确认：${A.message}`:"控制未确认，请核对设备状态。"}finally{!g&&S===U&&(oe=!1,St())}}function St(){if(bi(e,St))return;const pe=document.activeElement,Be=pe?.dataset?.role,je=pe&&"selectionStart"in pe?pe.selectionStart:null,Ie=pe&&"selectionEnd"in pe?pe.selectionEnd:null,O=e.querySelector(".pacom-list")?.scrollTop??0;Rt();const S=e.querySelector(".pacom-list");if(S&&(S.scrollTop=O),Be==="search"||Be==="space-search"){const N=e.querySelector(`[data-role="${Be}"]`);N&&(N.focus(),je!==null&&Ie!==null&&N.setSelectionRange(je,Ie))}}function da(){const pe=e.querySelector('[data-role="canvas-viewport"]');pe&&(pe.style.transform=`translate(${Fe}px, ${tt}px) scale(${de})`);const Be=e.querySelector('[data-role="zoom-label"]');Be&&(Be.textContent=`${Math.round(de*100)}%`)}function Ot(pe,Be){return`<div class="pacom-directory-empty"><span>${Be?"没有匹配的":"暂无"}${pe}</span>${Be?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function ja(){const pe=m;if(pe.level==="all-projects"){const Ie=f.trim().toLowerCase(),O=n.projects.filter(S=>!Ie||S.name.toLowerCase().includes(Ie));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${O.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${O.map(S=>{const N=n.buildings.filter(A=>A.projectId===S.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${He(S.id)}">
                  <div>
                    <div class="pacom-row-title">${He(S.name)}</div>
                    <div class="pacom-row-sub">${He(S.city??"")} ｜ 楼宇数量 ${N}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${O.length?"":Ot("项目",!!Ie)}
        </div>
      `}if(pe.level==="project"){const Ie=f.trim().toLowerCase(),O=n.buildings.filter(S=>S.projectId===pe.projectId&&(!Ie||S.name.toLowerCase().includes(Ie)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${O.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${O.map(S=>{const N=new Set(se(S.id).map(Ze=>Ze.id)),A=D.filter(Ze=>N.has(Ze.floorId)),xe=A.filter(Ze=>Ze.connectivity==="online").length,ke=nt(S.id),Ve=A.length?Math.round(xe/A.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${He(S.projectId)}:${He(S.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ke?"pacom-dot--warning":xe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${He(S.name)}</div>
                      <div class="pacom-row-sub">地上 ${S.aboveFloors} 层 ｜ ${S.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Ve!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Ve!==null?`在线 ${Ve}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${O.length?"":Ot("楼宇",!!Ie)}
        </div>
      `}if(pe.level==="building"){const Ie=f.trim().toLowerCase(),O=se(pe.buildingId).filter(N=>!Ie||N.name.toLowerCase().includes(Ie)),S=n.buildings.find(N=>N.id===pe.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${He(S?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${O.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${O.map(N=>{const A=c(N.id),xe=me.filter(ke=>ke.floorId===N.id&&ke.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${A?"":"opacity:0.6;"}" data-nav-scope="floor:${He(pe.projectId)}:${He(pe.buildingId)}:${He(N.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${xe>0?"pacom-dot--warning":N.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${He(S?.name??"")} ${He(N.name)}</div>
                      <div class="pacom-row-sub">${N.plan?"2D 平面控图就绪":"暂未上传平面图"}${xe>0?` ｜ ${xe} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${A&&N.plan?"pacom-badge--online":"pacom-badge--neutral"}">${A?N.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${O.length?"":Ot("楼层",!!Ie)}
        </div>
      `}if(v==="devices"){const Ie=Gt(),O=G(),S=D.filter(A=>P.has(A.id)&&Qa(A,"lighting.power")).map(A=>A.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${(m.level==="floor"?_t(a.scope,m.floorId):!!i)?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${O.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${L==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${L==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${L==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${L==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${L==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${Ie.length} 台${s&&S.length?` ｜ 已选 ${S.length}`:""}</span>
          </div>
          ${O.length>0&&!ve?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${E==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${O.map(A=>`<button type="button" class="pacom-zone-pill ${E===A.id?"is-active":""}" data-filter-zone="${He(A.id)}">${He(A.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ve?`<div class="pacom-alert-banner">${He(ve)}</div>`:Ie.length===0?Ot("设备",!!f.trim()):Ie.map(A=>{const xe=A.id===T&&ee,ke=P.has(A.id),Ve=Ya(A.connectivity,!!A.hardwareBinding),Ze=A.connectivity!=="online"?Ve.label:A.category==="lighting"?`${A.telemetry.dimming?.value??"--"}%`:A.category==="hvac"?`${A.telemetry.setpoint?.value??"--"}°C`:A.category==="sensor"?`${A.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${xe?"is-selected":""}">
                          ${s&&Qa(A,"lighting.power")?`<input type="checkbox" name="devCheck-${He(A.id)}" data-check-device="${He(A.id)}" ${ke?"checked":""} aria-label="勾选 ${He(A.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${He(A.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${He(A.name)}</span>
                              <span class="pacom-row-sub">${He(et(A.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${He(pc[A.category])}</span>
                            </span>
                            <span class="pacom-badge ${Ve.cls}">
                              <span class="pacom-dot ${Ve.dot}"></span>${He(Ze)}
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
      `}const Be=f.trim().toLowerCase();if(v==="zones"){const Ie=G().filter(S=>S.name.toLowerCase().includes(Be)),O=S=>{const N=[],A=Ve=>{for(const Ze of S)for(const Xe of Ve){const xt=Ze.telemetry[Xe];if(xt&&!xt.stale&&xt.value!==null&&xt.value!==void 0)return xt}},xe=A(["temperature","temp","roomTemp"]);xe&&N.push(`${xe.value}${xe.unit??"°C"}`);const ke=A(["occupancy","occupied","presence"]);if(ke)N.push(typeof ke.value=="boolean"?ke.value?"有人":"无人":`${ke.value}${ke.unit??""}`);else{const Ve=A(["humidity","rh"]);Ve&&N.push(`湿度 ${Ve.value}${Ve.unit??"%"}`);const Ze=A(["co2"]);Ze&&N.push(`CO₂ ${Ze.value}${Ze.unit??" ppm"}`)}return N.length?`实时 ${N.join(" ｜ ")}`:"暂无实时遥测"};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${Ie.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${Ie.map(S=>{const N=D.filter(Ze=>Ze.logicalZoneId===S.id),A=N.filter(Ze=>Ze.connectivity==="online").length,xe=N.filter(Ze=>Ze.category==="lighting"||Ze.category==="hvac").length,ke=E===S.id,Ve=O(N);return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${ke?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${He(ke?"all":S.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${He(S.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${A}/${N.length}</span>
                  </div>
                  <div class="pacom-row-sub">${He(Ve)}</div>
                  ${xe>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${He(S.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${He(S.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${Ie.length?"":Ot("功能区",!!Be)}
        </div>
      `}const je=me.filter(Ie=>(Ie.title+" "+Ie.message).toLowerCase().includes(Be));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${je.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Ge?`<div class="pacom-alert-banner">${He(Ge)}</div>`:je.length===0?Ot("告警",!!Be):je.map(Ie=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${He(Ie.title)}</strong>
                      <span class="pacom-badge ${Ie.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${Ie.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${He(Ie.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${He(Ie.deviceId)}">定位设备</button>
                      ${Ie.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${He(Ie.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function zt(pe){const Be=m,je=G().length,Ie=Be.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[v]:Be.level==="building"?"搜索楼层…":Be.level==="project"?"搜索楼宇…":"搜索项目…",O=Be.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",he("devices",D.length)],["zones","区域",je],["alarms","告警",he("alarms",pe)]].map(([S,N,A])=>`<button type="button" class="pacom-tab" aria-pressed="${v===S}" data-hud-tab="${S}">${N} ${A}</button>`).join("")}
        </div>`:(Be.level==="project"||Be.level==="building")&&pe>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${he("alarms",pe)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Ce("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${Ie}" value="${He(f)}" aria-label="${Ie}" />
          </label>
          ${O}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${ja()}</div>
      </aside>
    `}function Ca(pe){if(r||m.level!=="building"&&m.level!=="floor")return"";const Be=m.buildingId,je=m.projectId,Ie=se(Be);return!u&&Ie.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${u?`<button type="button" class="pacom-elev-item ${m.level==="building"?"is-active":""}" data-nav-scope="building:${He(je)}:${He(Be)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${Ie.map(O=>{const S=c(O.id),N=m.level==="floor"&&m.floorId===O.id,A=me.filter(ke=>ke.floorId===O.id&&ke.status==="active").length,xe=A>0;return`
              <button type="button" class="pacom-elev-item ${N?"is-active":""} ${S?"":"is-locked"}"
                data-nav-scope="floor:${He(je)}:${He(Be)}:${He(O.id)}"
                title="${He(O.name)}${S?xe?` ｜ ${A} 条告警`:"":"（无权限）"}">
                ${xe?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${He(O.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Ia(pe,Be){const je=m;if(je.level==="floor")return ve?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${K==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${K==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${K==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Ce("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(de*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Ce("plus",14)}</button>
        </div>
      `;const Ie=D.length>0?Math.round(pe/D.length*100):null,O=J?je.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",S=J?"96.2%":"暂无数据",N=J?String(Math.round(96.2*.45+93.6*.35+(Ie??100)*.2)):Ie!==null?`${Ie}%`:"暂无数据",A=J?"健康":"在线率",xe=je.level==="building"?ce(je.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${Ie!==null&&Ie>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${A} <strong>${N}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${S}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${O}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Be>0||z.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${he("alarms",Be)}</strong></span>
        </button>
        ${je.level==="building"&&xe?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${He(je.projectId)}:${He(je.buildingId)}:${He(xe.id)}">进入 ${He(xe.name)} 平面图 →</button>`:""}
      </div>
    `}function wa(pe,Be){const je=m;if(je.level==="all-projects")return`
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
            ${n.projects.map((N,A)=>{const xe=new Set(n.buildings.filter(Je=>Je.projectId===N.id).map(Je=>Je.id)),ke=new Set(n.floors.filter(Je=>xe.has(Je.buildingId)).map(Je=>Je.id)),Ve=D.filter(Je=>ke.has(Je.floorId)),Ze=Ve.filter(Je=>Je.connectivity==="online").length,Xe=me.filter(Je=>ke.has(Je.floorId)&&Je.status==="active").length,xt=[...ke].some(Je=>z.devices.has(Je))?"设备数据不完整":Ve.length>0?`在线 ${Math.round(Ze/Ve.length*100)}%${Xe>0?` ｜ 告警 ${Xe}`:""}`:"暂无设备",rt=k(A,n.projects.length);return`
                <button type="button" class="pacom-pin ${A===0?"is-selected":""}" style="left:${rt.left}%; top:${rt.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${He(N.id)}">
                  <span class="pacom-dot ${Xe>0||[...ke].some(Je=>z.alarms.has(Je)||z.devices.has(Je))?"pacom-dot--warning":Ze>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${He(N.name)} ｜ ${xt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(je.level==="project"){const N=n.projects.find(ke=>ke.id===je.projectId)??n.projects[0],A=n.buildings.filter(ke=>!N||ke.projectId===N.id),xe=A.map((ke,Ve)=>{const Ze=new Set(se(ke.id).map(Qe=>Qe.id)),Xe=D.filter(Qe=>Ze.has(Qe.floorId)),xt=Xe.filter(Qe=>Qe.connectivity==="online").length,rt=me.filter(Qe=>Ze.has(Qe.floorId)&&Qe.status==="active").length,Je=[...Ze].some(Qe=>z.devices.has(Qe))?"设备数据不完整":Xe.length>0?`在线 ${Math.round(xt/Xe.length*100)}%${rt>0?` ｜ 告警 ${rt}`:""}`:"暂无设备",We=k(Ve,A.length);return`
            <button type="button" class="pacom-pin ${Ve===0?"is-selected":""}" style="left:${We.left}%; top:${We.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${He(ke.projectId)}:${He(ke.id)}">
              <span class="pacom-dot ${rt>0||[...Ze].some(Qe=>z.alarms.has(Qe)||z.devices.has(Qe))?"pacom-dot--warning":xt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${He(ke.name)} ｜ ${Je}</span>
            </button>`}).join("");return N?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${He(N.imageUrl)}" alt="${He(N.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${xe}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ce("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${He(N?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传项目俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${A.map(ke=>`<button type="button" class="pacom-btn" data-nav-scope="building:${He(ke.projectId)}:${He(ke.id)}">${He(ke.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(je.level==="building"){const N=n.buildings.find(Xe=>Xe.id===je.buildingId),A=ce(je.buildingId),xe=se(je.buildingId);if(!N?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Ce("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${He(N?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${xe.slice(0,6).map(Xe=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${He(je.projectId)}:${He(je.buildingId)}:${He(Xe.id)}">${He(Xe.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const ke=A?D.filter(Xe=>Xe.floorId===A.id):[],Ve=ke.filter(Xe=>Xe.connectivity==="online").length,Ze=A&&z.devices.has(A.id)?"设备数据不完整":ke.length>0?`在线 ${Ve}/${ke.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${He(N.imageUrl)}" alt="${He(N.name)} 整栋实景图" style="max-height:74vh;" />
            ${A?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${He(je.projectId)}:${He(je.buildingId)}:${He(A.id)}">
                    <span class="pacom-dot ${dt(A.id)||z.devices.has(A.id)||z.alarms.has(A.id)?"pacom-dot--warning":Ve>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${He(N.name)} ${He(A.name)} ｜ ${Ze}</span>
                  </button>`:""}
          </div>
        </div>
      `}const Ie=n.floors.find(N=>N.id===je.floorId),O=n.buildings.find(N=>N.id===je.buildingId),S=G();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ve?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${He(ve)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:Ie?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Fe}px, ${tt}px) scale(${de});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${He(Ie.plan.imageUrl)}" alt="${He(O?.name??"楼宇")} ${He(Ie.name)} 平面图" />
                  ${Ls(Ie,S,{selectedId:E,action:"filter-zone",detail:N=>{if(K==="devices")return"";const A=D.filter(ke=>ke.floorId===Ie.id&&ke.logicalZoneId===N.id).map(ke=>ke.telemetry[K]).filter(ke=>ke&&!ke.stale);if(K==="temp"){const ke=A.flatMap(Ve=>typeof Ve.value=="number"&&Ve.unit==="°C"?[Ve.value]:[]);return ke.length?`${(ke.reduce((Ve,Ze)=>Ve+Ze,0)/ke.length).toFixed(1)} °C`:"暂无温度数据"}const xe=A.flatMap(ke=>typeof ke.value=="boolean"?[ke.value]:[]);return xe.length?xe.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${D.filter(N=>N.planPoint).map(N=>{const A=me.some(Xe=>Xe.deviceId===N.id&&Xe.status==="active"),xe=v==="alarms",ke=E!=="all"&&N.logicalZoneId!==E||xe&&!A,Ve=xe&&A?"background:var(--pacom-status-critical);":"",Ze=N.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${N.id===T&&ee?"is-selected":""} ${N.connectivity==="offline"?"pacom-pin--offline":""} ${ke?"pacom-pin--dimmed":""}"
                          style="left:${(N.planPoint.x*100).toFixed(2)}%; top:${Ze.toFixed(2)}%; ${Ve}"
                          data-pin-device="${He(N.id)}" title="${He(N.name)}">
                          <span class="pacom-dot ${A?"pacom-dot--critical":Ya(N.connectivity,!!N.hardwareBinding).dot}"></span>
                          <span>${He(dc(N))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Ce("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${He(O?.name??"")} ${He(Ie?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(Ie?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Ea(){if(m.level!=="floor"||!ee)return"";const pe=D.find(We=>We.id===T);if(!pe)return"";const Be=pe.category==="lighting",je=pe.category==="hvac",Ie=gs(pe,"power"),O=gs(pe,"dimming"),S=typeof O=="number"?O:50,N=gs(pe,"setpoint"),A=typeof N=="number"?N:24,xe=M.has(pe.id),ke=me.filter(We=>We.deviceId===pe.id&&We.status==="active"),Ve=ze.filter(We=>We.deviceId===pe.id&&We.status!=="closed"),Ze=pe.hardwareBinding?.gatewayId,Xe=Ze?D.find(We=>We.id===Ze)?.name??`已绑定网关（${Ze}，详情不可见）`:"未绑定上游网关",xt=Ke,rt=Ya(pe.connectivity,!!pe.hardwareBinding),Je=J?Be?[{label:"当前开关",value:typeof Ie=="boolean"?Ie?"开启":"关闭":"暂无数据"},{label:"当前亮度",value:typeof O=="number"?`${O}%`:"暂无数据"},{label:"实时功率",value:Ie===!1?"0 W":Ie===!0&&typeof O=="number"?`${Math.round(O*1.4)} W`:"暂无数据"},{label:"运行模式",value:xe?"人工覆盖":"自动策略"}]:je?[{label:"室内温度",value:`${pe.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${A.toFixed(1)}°C`},{label:"运行工况",value:pe.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:xe?"人工覆盖":"自动策略"}]:pe.category==="sensor"?[{label:"实时温度",value:`${pe.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${pe.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${pe.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:pe.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:pe.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:pe.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:pe.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:pe.connectivity==="online"?"18 ms":"--"}]:Object.values(pe.telemetry).map(We=>({label:We.label||We.key,value:gs(pe,We.key)===null?"暂无数据":`${We.value}${We.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${He(pe.name)}</h2>
            <div class="pacom-row-sub">${He(et(pe.logicalZoneId))} ｜ ${He(pc[pe.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${rt.cls}">
              ${rt.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Ce("x",16)}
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
              ${Je.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${Je.map(We=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${He(We.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${He(We.value)}</strong>
                  </div>`).join("")}
            </div>

            ${je&&J?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${pe.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${He(pe.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${pe.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${pe.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${pe.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${pe.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${A.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Be||je?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${xe&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${He(pe.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${pe.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Be?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Qa(pe,"lighting.power")&&!oe?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Qa(pe,"lighting.power")&&!oe?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${O===null&&!J?"待选择":`${S}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${S}" data-ctrl-slider="lighting.dimming" ${s&&Qa(pe,"lighting.dimming")&&!oe?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Qa(pe,"hvac.power")&&!oe?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Qa(pe,"hvac.power")&&!oe?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${A-.5}" ${s&&Qa(pe,"hvac.setpoint")&&typeof N=="number"&&!oe?"":"disabled"}>-0.5°C</button>
                        <strong>${A.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${A+.5}" ${s&&Qa(pe,"hvac.setpoint")&&typeof N=="number"&&!oe?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${be?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${He(be.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${be.receipts.map(We=>{const Qe=um[We.status]??{text:We.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${He(We.deviceId)}</strong> ｜ ${He(We.command)} → ${He(We.targetValue)}</div>
                              ${We.errorMessage?`<div style="color:var(--pacom-status-critical);">${He(We.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${Qe.badge}">${Qe.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:ie==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Be?"亮度 %":je?"温度 °C":pe.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${He(pe.id)}">查看完整时序 →</button>
                </div>
                ${J?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${pe.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Be?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":je?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${ke.length===0&&Ve.length===0?`<div class="pacom-row-sub">${Ge||Te?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${ke.map(We=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${He(We.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${He(We.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${Ve.map(We=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${He(We.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${He(We.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${He(Xe)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${He(dc(pe))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${He(et(pe.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${re?`<div class="pacom-info-banner">${He(re)}</div>`:""}
                ${xt.length===0?`<div class="pacom-row-sub">${Ye?He(Ye):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:xt.map(We=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${He(We.name)}">${He(We.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${He(We.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Ce("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${He(pe.id)}</code> ｜ v${pe.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${pe.planPoint?`x=${pe.planPoint.x.toFixed(2)}, y=${pe.planPoint.y.toFixed(2)} (图 v${pe.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${pe.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${pe.hardwareBinding?`${pe.hardwareBinding.protocol.toUpperCase()} ｜ ${pe.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function ma(pe,Be){const je=$e==="week",Ie=D.flatMap(S=>{const N=S.telemetry.temp;return S.connectivity==="online"&&N&&!N.stale&&(!N.unit||["°C","℃","C"].includes(N.unit))&&typeof N.value=="number"&&Number.isFinite(N.value)?[N.value]:[]}),O=Ie.length?`${Number((Ie.reduce((S,N)=>S+N,0)/Ie.length).toFixed(1))}°C`:"暂无数据";return{isWeek:je,periodTitle:je?"本周运行汇总简报":"今日值班晨报",filename:je?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:J?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:je?"本周累计节能":"昨日能耗偏差",energyValue:J?je?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:O,onlineDisplay:he("devices",`${pe}/${D.length}`),alarmDisplay:he("alarms",Be),offlineCount:he("devices",D.filter(S=>S.connectivity==="offline").length),overrideCount:D.filter(S=>M.has(S.id)).length,openWorkOrderCount:he("orders",ze.filter(S=>S.status!=="closed").length)}}function za(pe,Be){if(!ge)return"";const je=ma(pe,Be),Ie=me.filter(O=>O.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${He(_e(m))} ${je.periodTitle}</strong>
            <div class="pacom-row-sub">${He(je.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!je.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${je.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Ce("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${je.energyLabel}</span><strong style="color:${J?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${He(je.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${He(je.tempDisplay)} ｜ ${je.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${je.alarmDisplay} 告警 ｜ ${je.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${je.overrideCount} 覆盖 ｜ ${je.openWorkOrderCount} 工单</strong></div>
        </div>
        ${Ie.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${Ie.map(O=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${He(O.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${He(O.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function Rt(){if(bi(e,Rt)||C&&x.deferWhileComposing(Rt))return;if(j.disconnect(),Le){cn(e,"home",{scrollContext:[m],body:`<div class="pacom-workspace-tools">${x.render({placement:"content",tree:n,session:a,scope:m,isOpen:C})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),ia();return}if(n.projects.length===0){const S=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");cn(e,"home",{scrollContext:[m],body:Hn(S,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const pe=me.filter(S=>S.status==="active").length,Be=D.filter(S=>S.connectivity==="online").length,je=ma(Be,pe),Ie=[];Ge&&Ie.push(Ge),Te&&Ie.push(Te),W.length>0&&Ie.push(...W);const O=je.tempDisplay!=="暂无数据"?`${je.onlineDisplay} 在线 ｜ ${je.tempDisplay} ｜ 简报`:`${je.onlineDisplay} 在线 ｜ 简报`;cn(e,"home",{scrollContext:[m],body:`
          <div class="pacom-workspace-tools">
            ${x.render({placement:"content",tree:n,session:a,scope:m,alarmFloorIds:Array.from(new Set(me.filter(S=>S.status==="active").map(S=>S.floorId))),isOpen:C})}
            <div class="pacom-workspace-actions">
              ${ve?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${ge}" title="点击查看运行简报">
                      <span class="pacom-dot ${Ie.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${He(O)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${mm}</span>
                    </button>`}
            </div>
            ${za(Be,pe)}
          </div>

        ${at?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${Pe?`<p class="pacom-info-banner" role="status">${He(Pe)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${te==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${te==="canvas"}">${m.level==="floor"?"楼层图":m.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${te}">
          ${zt(pe)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${Ie.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${He(Ie.slice(0,3).join("；"))}${Ie.length>3?` 等 ${Ie.length} 项`:""}
                </div>`:""}
          ${wa()}
          ${Ca()}
          ${Ia(Be,pe)}
          ${Ea()}
          </section>
        </div>
    `}),yo()}function ia(){x.bind(e,{onToggle:()=>{C=!C,C&&(ge=!1),Rt(),C&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{C=!1},onPick:pe=>{ht(pe,"picker")}})}function Ht(){ee=!1,fe&&(te=fe.pane),Rt();const pe=e.querySelector(".pacom-list");pe&&fe&&(pe.scrollTop=fe.scrollTop);const Be=fe?.attribute??"data-pin-device",je=fe?.value??T,Ie=[...e.querySelectorAll("["+Be+"]")].find(S=>S.getAttribute(Be)===je),O=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(Ie?.getClientRects().length?Ie:O)?.focus({preventScroll:!0}),fe=void 0}function yo(){ia(),e.querySelectorAll("[data-nav-scope]").forEach(O=>{O.addEventListener("click",S=>{if(S.stopPropagation(),O.dataset.navScope){const N=zl(O.dataset.navScope);N.level==="floor"&&(te="canvas"),ht(N)}})}),j.bind(e),e.querySelectorAll("[data-home-pane]").forEach(O=>{O.addEventListener("click",()=>{te=O.dataset.homePane==="canvas"?"canvas":"list",Rt(),e.querySelector(`[data-home-pane="${te}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(O=>{O.addEventListener("click",()=>{v=O.dataset.hudTab,f="",Rt(),e.querySelector(`[data-hud-tab="${v}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{f="",Rt(),e.querySelector('[data-role="search"]')?.focus()});const pe=e.querySelector('[data-role="search"]');Sn(pe,O=>{f=O.currentTarget.value,St()}),e.querySelector('[data-role="category"]')?.addEventListener("change",O=>{L=O.currentTarget.value,Rt()}),e.querySelectorAll("[data-filter-zone]").forEach(O=>{O.addEventListener("click",S=>{S.stopPropagation(),E=O.dataset.filterZone??"all",Rt()})});for(const O of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+O+"]").forEach(S=>{S.addEventListener("click",N=>{const A=S.getAttribute(O);!A||!D.some(xe=>xe.id===A)||(N.stopPropagation(),fe={attribute:O,value:A,pane:O==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},T=A,ee=!0,te="canvas",C=!1,ge=!1,Rt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(O=>{O.addEventListener("change",()=>{const S=O.dataset.checkDevice;S&&(O.checked&&D.some(N=>N.id===S&&Qa(N,"lighting.power"))?P.add(S):P.delete(S),Rt(),[...e.querySelectorAll("[data-check-device]")].find(N=>N.dataset.checkDevice===S)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Ht),e.querySelectorAll("[data-drawer-tab]").forEach(O=>{O.addEventListener("click",()=>{ie=O.dataset.drawerTab??"control",re="",Rt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(O=>{O.addEventListener("click",async()=>{const S=O.dataset.drawerDocId??"",N=Ke.find(Ve=>Ve.id===S);if(!N)return;const A=U,xe=T,ke=()=>!g&&A===U&&ee&&ie==="profile"&&T===xe;try{const Ve=await fd(t,N);if(!ke())return;gd(N.name,Ve.blob),re="已下载「"+N.name+"」。"}catch(Ve){if(!ke())return;re="附件读取失败。"+(Ve instanceof Error?Ve.message:String(Ve))}Rt()})}),e.querySelectorAll("[data-briefing-period]").forEach(O=>{O.addEventListener("click",()=>{$e=O.dataset.briefingPeriod??"today",Rt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(O=>{O.addEventListener("click",()=>{const S=O.dataset.goAlarmId??"",N=me.find(A=>A.id===S)?.floorId;window.location.hash=S&&N?"#alarms?"+new URLSearchParams({alarm:S,floor:N}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(O=>{O.addEventListener("click",()=>{const S=O.dataset.goWoId??"",N=ze.find(A=>A.id===S)?.floorId;window.location.hash=S&&N?"#alarms?"+new URLSearchParams({wo:S,floor:N}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",O=>{const S=O.currentTarget.dataset.releaseOverride;S&&gt([S],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(O=>{O.addEventListener("click",S=>{S.stopPropagation();const N=O.dataset.zonePower,A=O.dataset.zoneVal==="true";if(!N)return;const xe=D.filter(Ve=>Ve.logicalZoneId===N&&Ve.category==="lighting").map(Ve=>Ve.id),ke=D.filter(Ve=>Ve.logicalZoneId===N&&Ve.category==="hvac").map(Ve=>Ve.id);xe.length?gt(xe,"lighting.power",A):ke.length&&gt(ke,"hvac.power",A)})}),e.querySelectorAll("[data-go-alarms]").forEach(O=>{O.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(O=>{O.addEventListener("click",()=>{const S=O.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(S)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(O=>{O.addEventListener("click",()=>{const S=O.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(S)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(O=>{O.addEventListener("click",S=>{S.stopPropagation(),ge=!ge,ge&&(C=!1),Rt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const O=D.filter(Ze=>Ze.connectivity==="online").length,S=me.filter(Ze=>Ze.status==="active").length,N=ma(O,S),A=[`PACOM Station ${N.periodTitle}（${_e(m)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,N.weatherLine,`${N.energyLabel}：${N.energyValue}`,`当前有效测点均温：${N.tempDisplay}`,`设备在线：${N.onlineDisplay}（离线 ${N.offlineCount} 台）`,`待处理告警：${N.alarmDisplay}`,`本次确认人工覆盖：${N.overrideCount} 台 ｜ 未结工单：${N.openWorkOrderCount} 项`].join(`
`),xe=new Blob([A],{type:"text/plain;charset=utf-8;"}),ke=URL.createObjectURL(xe),Ve=document.createElement("a");Ve.href=ke,Ve.download=N.filename,Ve.click(),URL.revokeObjectURL(ke)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(O=>{O.addEventListener("click",()=>{if(!T||!O.dataset.ctrlCmd)return;const S=O.dataset.ctrlVal??"",N=S==="true"?!0:S==="false"?!1:Number(S);gt([T],O.dataset.ctrlCmd,N)})});const Be=e.querySelector("[data-ctrl-slider]");op(Be),Be?.addEventListener("change",O=>{const S=O.currentTarget;!T||!S.dataset.ctrlSlider||gt([T],S.dataset.ctrlSlider,Number(S.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(O=>{O.addEventListener("click",()=>{const S=Array.from(P),N=O.dataset.batchVal??"",A=N==="true"?!0:N==="false"?!1:N;gt(S,O.dataset.batchCmd,A)})}),e.querySelectorAll("[data-ack-alarm]").forEach(O=>{O.addEventListener("click",async()=>{if(!O.dataset.ackAlarm||m.level!=="floor"||!l||!me.some(xe=>xe.id===O.dataset.ackAlarm)||O.disabled)return;O.disabled=!0;const S=m.floorId,N=U;let A=!1;try{await t.acknowledgeAlarm(O.dataset.ackAlarm,"首页快速确认"),A=!0;const xe=await t.listAlarms(S);if(g||N!==U||m.level!=="floor"||m.floorId!==S)return;qe=xe,$(S),Pe="",z.alarms.delete(S),Ge=null,Rt()}catch(xe){if(g||N!==U)return;A&&(Ge=V(xe,"告警列表"),z.alarms.add(S)),Pe=A?"已确认，告警列表刷新失败。":V(xe,"告警确认"),Rt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(O=>{O.addEventListener("click",()=>{const S=O.dataset.canvasLayer;S&&(K=S,Rt())})}),e.querySelectorAll("[data-zoom]").forEach(O=>{O.addEventListener("click",()=>{const S=O.dataset.zoom;S==="in"?de=Math.min(2.6,Number((de+.2).toFixed(2))):S==="out"?de=Math.max(.6,Number((de-.2).toFixed(2))):(de=1,Fe=0,tt=0),da()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",O=>{O.preventDefault();const S=m;if(S.level!=="building"&&S.level!=="floor")return;const N=se(S.buildingId),A=[...u?[{level:"building",projectId:S.projectId,buildingId:S.buildingId}]:[],...N.map(Ve=>({level:"floor",projectId:S.projectId,buildingId:S.buildingId,floorId:Ve.id}))],xe=A.findIndex(Ve=>Ve.level==="building"?S.level==="building":Ve.level==="floor"&&S.level==="floor"&&Ve.floorId===S.floorId);if(xe<0)return;const ke=Math.max(0,Math.min(A.length-1,xe+(O.deltaY>0?1:-1)));ke!==xe&&A[ke]&&ht(A[ke])},{passive:!1});const Ie=e.querySelector('[data-role="canvas-stage"]');if(Ie&&!ve){let O=!1,S=!1,N=0,A=0,xe=0,ke=0;Ie.addEventListener("pointerdown",Ze=>{Ze.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(O=!0,S=!1,N=Ze.clientX,A=Ze.clientY,xe=Fe,ke=tt,Ie.classList.add("is-panning"),Ie.setPointerCapture?.(Ze.pointerId))}),Ie.addEventListener("pointermove",Ze=>{if(!O)return;const Xe=Ze.clientX-N,xt=Ze.clientY-A;(Math.abs(Xe)>3||Math.abs(xt)>3)&&(S=!0),Fe=xe+Xe,tt=ke+xt,da()});const Ve=()=>{O&&(O=!1,Ie.classList.remove("is-panning"),!S&&(C||ge)&&(C=!1,ge=!1,Rt()))};Ie.addEventListener("pointerup",Ve),Ie.addEventListener("pointercancel",Ve),Ie.addEventListener("wheel",Ze=>{Ze.preventDefault();const Xe=Ze.deltaY<0?.12:-.12;de=Math.max(.6,Math.min(2.6,Number((de+Xe).toFixed(2)))),da()},{passive:!1}),Ie.addEventListener("dblclick",Ze=>{Ze.target?.closest("button")||(de=1,Fe=0,tt=0,da())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",O=>{O.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(C||ge)&&(C=!1,ge=!1,Rt())})}const pn=pe=>{if(pe.key==="Escape")if(C||ge){const Be=C?"button.pacom-path-trigger":"[data-toggle-briefing]";C=!1,ge=!1,Rt(),e.querySelector(Be)?.focus({preventScroll:!0})}else ee&&Ht()};return e.addEventListener("keydown",pn),await ht(m,"initial"),()=>{g=!0,j.disconnect(),U+=1,pt&&(pt(),pt=null),e.removeEventListener("keydown",pn)}}const gm=new Set(["lighting","hvac","alarm_rules"]),mc={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},ii=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function vm(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function bm(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function fc(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function xd(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function li(e){const a=xd(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function hm(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function gc(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":hm(e)}function ym(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function $m(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function wm(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function vc(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const ri={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Sm(e,t,a){let n=Cn();const s=Ko();let l=!1;const i=await t.getSpatialTree(),c=rn(i,a.scope);let d=vc(c,n),w=d.projectId,u=d.scopeFloorIds,r=d.defaultCreateFloorId,m=d.scopeLabel,v=[],j=ri,x=[];const C=new Map,f=new Set,L=new Map;function E(){f.clear(),L.forEach(le=>le()),L.clear()}let h=0,_=!1,B=!1,Z="",X="manual",H="balanced",T="all",ee=null,fe="",te=!1,ie="",re="",ge=!1,$e=!1,K="all",J=null,M="",P="";const D=t.mode==="demo",me=new Set,ze=new Map;let Ke=0,be="",ve=D?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Ge=D?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],Te=D?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let W=[];function U(){return r?C.get(r)??[]:[]}function ne(){return D?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${j.calendar.workdayStart} – ${j.calendar.workdayEnd}（节假日跳过）`,scope:`${m} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${m} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${j.calendar.nightGuardStart} – 次日 ${j.calendar.nightGuardEnd}`,scope:`${m} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Le=[];async function Pe(){const le=++h,De=[...u],qe=w;B=!0,E();let Oe=!1;const[$,z,he]=await Promise.all([Promise.allSettled(De.map(at=>t.listScenes(at))),qe?t.getRuntimeSettings(qe).catch(()=>(Oe=!0,ri)):Promise.resolve(ri),Promise.allSettled(De.map(at=>t.getFloorDevices(at)))]);if(_||le!==h)return;me.clear();const R=[];qe&&(z.projectId!==qe||z.rules.some(at=>at.projectId!==qe))&&(Oe=!0),Ke=$.filter(at=>at.status==="rejected").length,Oe&&R.push("项目策略读取失败");const de=new Map;$.forEach((at,pt)=>{const g=De[pt],V=_t(a.scope,g);at.status==="fulfilled"&&V&&he[pt]?.status==="rejected"&&Ke++,at.status==="rejected"&&R.push(`${c.floors.find(se=>se.id===g)?.name??g} 场景读取失败`);const k=he[pt],G=new Set(Ra(k?.status==="fulfilled"?k.value:[],g,a.scope).map(se=>se.id));if(at.status==="fulfilled")for(const se of at.value)se.floorId!==g||V&&(!se.actions.length||!se.actions.every(ce=>G.has(ce.deviceId)))||de.has(se.id)||de.set(se.id,se)}),v=Array.from(de.values()),j=Oe?ri:z,Z=Oe?"":qe,C.clear();const Fe=[];De.forEach((at,pt)=>{const g=he[pt];g?.status!=="fulfilled"&&(me.add(at),R.push(`${c.floors.find(k=>k.id===at)?.name??at} 设备读取失败`));const V=g?.status==="fulfilled"?Ra(g.value,at,a.scope):[];C.set(at,V),Fe.push(...V)}),x=Fe,be=R.join("；"),(!r||!De.includes(r))&&(r=d.defaultCreateFloorId);const tt=U();W=[li(tt[0])],Le=ne(),B=!1;for(const[at,pt]of ze)De.includes(pt.scene.floorId)?Ye(at,pt.scene.floorId,le):ze.delete(at)}function Ye(le,De,qe){const Oe=async $=>{const z=ze.get($);if(_||qe!==h||!z||z.scene.floorId!==De)return;const he=++z.revision,R=()=>!_&&qe===h&&ze.get($)===z&&z.revision===he;try{const de=await t.getControlBatch($);if(!R())return;if(de.batchId!==$)throw new Error("返回的回执批次不一致。");const Fe=gc(de,z.scene),tt=Ge.find(at=>at.batchId===$);tt&&(tt.status=Fe),ee?.batchId===$&&(ee=de),Fe!=="pending"&&(ze.delete($),[...ze.values()].some(at=>at.scene.floorId===De)||(L.get(De)?.(),L.delete(De),f.delete(De)))}catch(de){if(!R())return;P=de instanceof Error?de.message:"回执读取失败。"}oe()};if(!L.has(De)){const $=t.subscribeFloorEvents(De,z=>{z.type==="control.receipt.updated"&&Oe(z.batchId)},()=>{f.delete(De);for(const[z,he]of ze)he.scene.floorId===De&&Oe(z)},()=>{!_&&qe===h&&(f.add(De),oe())});L.set(De,$)}Oe(le)}await Pe();function oe(){if(bi(e,oe)||l&&s.deferWhileComposing(oe))return;const le=fe.trim().toLowerCase(),De=le?v.filter(g=>`${g.name} ${g.description}`.toLowerCase().includes(le)):v,qe=j.rules.filter(g=>gm.has(g.category)),Oe=T==="all"?qe:T==="cbm"?[]:qe.filter(g=>g.category===T),$=T==="all"||T==="cbm",z=K==="issues"?Ge.filter(g=>g.status!=="verified"):Ge,he=ii.find(g=>g.id===H)??ii[1],R=a.scope.canControlDevices,de=a.scope.canEditScenes,Fe=a.scope.canEditSettings,tt=a.scope.activeOverrides.find(g=>g.module==="settings"&&g.status==="active");cn(e,"scenes",{scrollContext:[X,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:c,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${X==="rules"?Fe?tt?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${D?`<button type="button" class="pacom-badge ${ve.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ve.length>0?`人工覆盖中：${ve.length} 台 ${Ce("chevron-down",12)}`:`全部自动托管 ${Ce("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${$e?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Ge.length}）</button>
              ${X==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${de?"":"disabled"}>${te?"收起表单":"+ 新建场景"}</button>`:X==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${ge?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${ve.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Ce("x",16)}</button>
              </div>
              ${ve.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':ve.map(g=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(g.name)}</div>
                            <div class="pacom-row-sub">${o(g.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(g.id)}" ${R?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${ve.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${R?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${X==="manual"}" data-scene-tab="manual">快捷场景${Ke===0?`（${v.length}）`:Ke<u.length?`（已读 ${v.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${X==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${X==="rules"}" data-scene-tab="rules">条件联动（${qe.length+Te.length}）</button>
          </nav>

        ${$e?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Ce("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${K==="all"}" data-log-filter="all">全部（${Ge.length}）</button>
                  <button class="pacom-tab" aria-pressed="${K==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${z.length} 条</span>
              </div>
              ${!D&&!z.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${z.map(g=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${o(g.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${o(g.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${o(g.action)} ｜ ${o(g.at)}</span>
                      </div>
                      <span class="pacom-badge ${g.status==="verified"?"pacom-badge--online":g.status==="pending"?"pacom-badge--accent":g.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${g.status==="verified"?"回读确认":g.status==="pending"?"等待回读":g.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${M?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(M)}</span></div>`:""}
          ${f.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${be?`<div class="pacom-alert-banner" role="status">${o(be)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${P?`<div class="pacom-alert-banner">${o(P)}</div>`:""}

          ${X==="manual"?`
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
                            ${ee.receipts.map(g=>`
                                <tr>
                                  <td><code style="font-size:12px;">${o(g.deviceId)}</code></td>
                                  <td>${o(g.command)}</td>
                                  <td>${o(String(g.targetValue))}${g.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(g.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${g.status==="verified_success"?"pacom-badge--online":g.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${o(g.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${te?(()=>{const g=U();return`
                  <section class="pacom-section">
                    <h2 class="pacom-section-title">新建快捷场景（多设备动作编排）</h2>
                    <form class="pacom-settings-card" data-role="new-scene-form">
                      ${u.length>1||n.level==="all-projects"&&u.length>0?`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">目标楼层</span>
                              <span class="pacom-setting-desc">当前为多楼层范围，请明确新场景归属的具体楼层</span>
                            </div>
                            <div class="pacom-setting-control" style="width:min(320px,100%);">
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${B?"disabled":""}>
                                <option value="" disabled ${r?"":"selected"}>选择目标楼层</option>
                                ${u.map(V=>`<option value="${o(V)}" ${V===r?"selected":""}>${o($m(c,V))}</option>`).join("")}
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
                          <input class="pacom-input" name="description" value="${o(re)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${W.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${B||g.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${g.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':W.map((V,k)=>{const G=g.find(ce=>ce.id===V.deviceId)??g[0],se=xd(G);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${k}" data-draft-dev="${k}" aria-label="目标设备" ${B?"disabled":""}>
                                ${g.map(ce=>`<option value="${o(ce.id)}" ${ce.id===V.deviceId?"selected":""}>${o(ce.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${k}" data-draft-cmd="${k}" aria-label="执行指令" ${B?"disabled":""}>
                                ${se.map(ce=>`<option value="${ce.value}" ${V.command===ce.value?"selected":""}>${o(ce.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${k}" data-draft-val="${k}" value="${o(V.targetValue)}" placeholder="目标值" aria-label="目标值" ${B?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${k}" ${W.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!de||B||!r||g.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(fe)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Ke?"已读取的场景":`共 ${De.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${De.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Ke?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:De.map(g=>{const V=vm(g),k=g.actions.slice(0,3).map(G=>{const se=x.find(we=>we.id===G.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??G.deviceId,ce=G.command==="lighting.dimming"?`亮度 ${G.targetValue}%`:G.command==="hvac.setpoint"?`设温 ${G.targetValue}°C`:G.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(se)} → ${o(ce)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(g.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${V.map(G=>`<span class="pacom-badge pacom-badge--accent">${o(G)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${g.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(g.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${k}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(g.lastExecutedAt?g.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(g.id)}" ${R?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:X==="schedule_oss"?D?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${he.title}</div>
                    <span class="pacom-kpi-delta">${he.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${he.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${he.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${ve.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${ii.map(g=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${H===g.id}" data-oss-mode="${g.id}" ${R?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${g.title}</strong>
                          <span class="pacom-badge ${H===g.id?"pacom-badge--online":"pacom-badge--neutral"}">${H===g.id?"当前生效":g.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${g.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${g.estSaving}</span>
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
                          ${Le.map(g=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(g.name)}</span>
                                    ${g.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(g.windowLabel)}</div>
                                </td>
                                <td>${bm(g.startHour,g.endHour,g.enabled)}</td>
                                <td><span class="pacom-row-sub">${o(g.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${g.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${g.enabled}"
                                      aria-label="切换排程 ${o(g.name)}"
                                      data-toggle-schedule="${o(g.id)}"
                                      ${R?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(g=>{const V=g==="all"?"全部":mc[g]??g,k=g==="all"?qe.length+Te.length:g==="cbm"?Te.length:qe.filter(G=>G.category===g).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${T===g}" data-rule-cat="${g}">
                              <span>${V}</span><span class="pacom-count-num">${k}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${Oe.map(g=>{const V=J===g.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(mc[g.category]??g.category)}</span>
                                  <span>${o(g.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${g.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o(g.summary)} ｜ 范围：${o(g.scopeLabel)} ｜ 回执：${o(g.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o(g.id)}">${V?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${g.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${g.enabled?"true":"false"}"
                                  aria-label="切换 ${o(g.name)}"
                                  data-toggle-strategy-rule="${o(g.id)}"
                                  data-rule-ver="${g.version}"
                                  data-rule-next="${!g.enabled}"
                                  ${Fe?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${V?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${D?`<div><strong>IF 触发条件：</strong>${g.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":g.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o(g.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o(g.scopeLabel)} ｜ 当前版本：v${g.version} ｜ 最近同步：${o(g.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${$?Te.map(g=>{const V=Math.min(100,Math.round(g.runtimeHours/g.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o(g.name)}</span>
                                      <span class="pacom-badge ${V>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${g.runtimeHours} / ${g.thresholdHours} h（${V}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${V}%; background:${V>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o(g.equipment)} ｜ 上次重置：${o(g.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${g.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${g.enabled}" data-toggle-cbm="${o(g.id)}" aria-label="切换 ${o(g.name)}" ${Fe?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,oe(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:g=>{n=g,d=vc(c,g),w=d.projectId,u=d.scopeFloorIds,r=d.defaultCreateFloorId,m=d.scopeLabel,ee=null,D||(Ge.length=0),ze.clear(),be="",M="",P="",B=!0,oe(),Pe().then(()=>oe())}}),e.querySelectorAll("[data-scene-tab]").forEach(g=>{g.addEventListener("click",()=>{X=g.dataset.sceneTab??"manual",M="",oe()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(g=>{g.addEventListener("click",()=>{ge=!ge,oe()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{R&&(ve=[],M="已释放全部人工覆盖设备，自动节能策略已恢复托管。",oe())}),e.querySelectorAll("[data-release-one]").forEach(g=>{g.addEventListener("click",()=>{if(!R)return;const V=g.dataset.releaseOne;ve=ve.filter(k=>k.id!==V),M="已恢复该设备的自动策略托管。",oe()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(g=>{g.addEventListener("click",()=>{$e=!$e,oe()})}),e.querySelectorAll("[data-log-filter]").forEach(g=>{g.addEventListener("click",()=>{K=g.dataset.logFilter??"all",oe()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{ee=null,oe()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(g=>{g.addEventListener("click",()=>{if(!R)return;const V=g.dataset.ossMode;if(!V)return;H=V;const k=ii.find(G=>G.id===V);M=`已切换至「${k?.title??V}」模式（明日预测启动 ${k?.predictedStart??""}）。`,oe()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(g=>{g.addEventListener("click",()=>{if(!R)return;const V=g.dataset.toggleSchedule,k=Le.find(G=>G.id===V);k&&(k.enabled=!k.enabled,M=`排程「${k.name}」已${k.enabled?"恢复启用":"临时暂停"}。`,oe())})}),e.querySelectorAll("[data-rule-cat]").forEach(g=>{g.addEventListener("click",()=>{T=g.dataset.ruleCat??"all",oe()})}),e.querySelectorAll("[data-expand-rule]").forEach(g=>{g.addEventListener("click",()=>{const V=g.dataset.expandRule??null;J=J===V?null:V,oe()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(g=>{g.addEventListener("click",()=>{if(!Fe)return;const V=Te.find(k=>k.id===g.dataset.toggleCbm);V&&(V.enabled=!V.enabled,M=`工时维保规则「${V.name}」已${V.enabled?"启用":"停用"}。`,oe())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(g=>{g.addEventListener("click",async()=>{const V=w,k=h,G=g.dataset.toggleStrategyRule,se=j.rules.find(ce=>ce.id===G&&ce.projectId===V);if(!(!Fe||!se||B||Z!==V||n.level==="all-projects")){P="";try{if(await t.toggleRuntimeRule(se.id,g.dataset.ruleNext==="true",se.version),_||k!==h)return;const ce=await t.getRuntimeSettings(V);if(_||k!==h)return;if(ce.projectId!==V||ce.rules.some(we=>we.projectId!==V))throw new Error("返回的规则范围与当前项目不一致。");j=ce,M="条件联动规则已更新。"}catch(ce){if(_||k!==h)return;P=ce instanceof Error?ce.message:String(ce)}oe()}})}),e.querySelectorAll("[data-toggle-create]").forEach(g=>{g.addEventListener("click",()=>{!de&&!te||(te=!te,oe())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",g=>{const V=g.currentTarget.value;if(u.includes(V)){r=V;const k=U();W=[li(k[0])],P="",oe()}});const at=e.querySelector('[data-role="new-scene-form"]');at?.querySelector('input[name="name"]')?.addEventListener("input",g=>{ie=g.currentTarget.value}),at?.querySelector('input[name="description"]')?.addEventListener("input",g=>{re=g.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!de||B)return;const g=U();W.push(li(g[0])),oe()}),e.querySelectorAll("[data-del-draft-action]").forEach(g=>{g.addEventListener("click",()=>{if(!de)return;const V=Number(g.dataset.delDraftAction);W.length>1&&(W.splice(V,1),oe())})}),e.querySelectorAll("[data-draft-dev]").forEach(g=>{g.addEventListener("change",()=>{if(!de)return;const V=W[Number(g.dataset.draftDev)];if(!V)return;V.deviceId=g.value;const k=U().find(G=>G.id===g.value);if(k&&!fc(k,V.command).ok){const G=li(k);V.command=G.command,V.targetValue=G.targetValue}oe()})}),e.querySelectorAll("[data-draft-cmd]").forEach(g=>{g.addEventListener("change",()=>{if(!de)return;const V=W[Number(g.dataset.draftCmd)];V&&(V.command=g.value)})}),e.querySelectorAll("[data-draft-val]").forEach(g=>{g.addEventListener("change",()=>{if(!de)return;const V=W[Number(g.dataset.draftVal)];V&&(V.targetValue=g.value)})});const pt=e.querySelector("[data-scene-search]");Sn(pt,g=>{const V=g.currentTarget,k=V.selectionStart??V.value.length;fe=V.value,oe();const G=e.querySelector("[data-scene-search]");G&&(G.focus(),G.setSelectionRange(k,k))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Pe().then(oe)),e.querySelectorAll("[data-exec-scene]").forEach(g=>{g.addEventListener("click",async()=>{if(!R)return;P="";const V=v.find(G=>G.id===g.dataset.execScene),k=h;try{if(!V||B||me.has(V.floorId)||g.disabled)return;g.disabled=!0;const G=await t.executeScene(V.id);if(_||k!==h)return;const se=gc(G,V);se==="pending"&&(ze.set(G.batchId,{scene:V,revision:0}),Ye(G.batchId,V.floorId,k)),ee=G,V.lastExecutedAt=G.createdAt,Ge.unshift({id:`cmd-${Date.now()}`,batchId:ee.batchId,at:"刚刚",source:"快捷场景",device:V?.name??"快捷场景",action:`${ee.receipts.length} 台设备联动下发`,status:se}),oe()}catch(G){if(_||k!==h)return;P=G instanceof Error?G.message:String(G),oe()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async g=>{if(g.preventDefault(),!de||B)return;const V=new FormData(g.currentTarget);ie=String(V.get("name")??ie),re=String(V.get("description")??re),P="";const k=r,G=k?wm(c,k):"";if(!G||!k||!u.includes(k)){P="当前无可用的已授权项目或楼层，无法创建场景。",oe();return}const se=U(),ce=[];for(let we=0;we<W.length;we++){const _e=W[we];if(!_e.deviceId){P=`第 ${we+1} 条动作未选择有效目标设备。`,oe();return}const nt=se.find(ht=>ht.id===_e.deviceId);if(!nt||nt.floorId&&nt.floorId!==k){P=`第 ${we+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,oe();return}const dt=fc(nt,_e.command);if(!dt.ok){P=`第 ${we+1} 条动作指令与设备能力不匹配：${dt.error}`,oe();return}const mt=ym(_e.command,_e.targetValue);if(!mt.ok){P=`第 ${we+1} 条动作参数无效：${mt.error}`,oe();return}ce.push({deviceId:_e.deviceId,command:_e.command,targetValue:mt.value})}try{await t.createScene({projectId:G,floorId:k,name:ie,description:re,actions:ce}),ie="",re="",await Pe(),te=!1,M=`快捷场景已保存（共绑定 ${ce.length} 条联动动作）。`,oe()}catch(we){P=we instanceof Error?we.message:String(we),oe()}})}oe();const Re=()=>{_||(_=!0,window.removeEventListener("hashchange",Re),h+=1,E())};return window.addEventListener("hashchange",Re,{once:!0}),Re}function xm(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${Ce("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const bc={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function ds(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function km(e,t,a){let n="calendar",s=Cn();const l=Ko();let i=!1;const c=rn(await t.getSpatialTree(),a.scope);function d(K){return K.level!=="all-projects"&&c.projects.some(J=>J.id===K.projectId)?K.projectId:""}function w(K=""){return{projectId:K,calendar:{projectId:K,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function u(K){const J=c.projects.find(Ke=>Ke.id===K)?.name??"当前项目",P=c.buildings.filter(Ke=>Ke.projectId===K)[0],D=P?c.floors.find(Ke=>Ke.buildingId===P.id):void 0,me=P?`${J} / ${P.name}`:J,ze=P&&D?`${P.name} ${D.name}`:me;return[{id:"nr-1",groupName:"暖通运维组",scope:me,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:ze,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${J}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let r=d(s),m="",v=0,j=!1,x="",C=w(""),f=C.calendar.workdayStart,L=C.calendar.workdayEnd,E=!0,h=[];const _=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let B="flat";const Z=t.mode!=="demo",X={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},H={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},T={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ee={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let fe=u(r),te="",ie="";async function re(K,J=!0){const M=++v;if(r=K,m="",j=!!K,x="",h=[],te="",ie="",fe=u(K),!K){C=w(""),f=C.calendar.workdayStart,L=C.calendar.workdayEnd,j=!1,$e();return}J&&$e();try{const P=await t.getRuntimeSettings(K);if(M!==v||r!==K)return;C={...P,projectId:K,calendar:{...P.calendar,projectId:K}},m=K,f=C.calendar.workdayStart,L=C.calendar.workdayEnd,j=!1,$e()}catch(P){if(M!==v||r!==K)return;const D=Ka(P);m="",C=w(""),j=!1,x=D.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${D.detail}`,$e()}}function ge(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(J=>{const M=bc[J];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===J}" data-stab="${J}">
                  ${Ce(M.icon,16)}
                  <span>${M.label}</span>
                </button>`}).join("")}
      </nav>
    `}function $e(){if(i&&l.deferWhileComposing($e))return;const K=!!r&&!j&&!x&&m===r&&C.projectId===r,J=a.scope.canEditSettings&&K,M=a.scope.activeOverrides.find(be=>be.module==="settings"&&be.status==="active"),P=c.projects.find(be=>be.id===r)?.name??"当前项目",D=K?C.rules.filter(be=>be.category==="weather_area"):[],me=K?C.rules.filter(be=>be.category==="metering_carbon"):[],ze=K?C.rules.filter(be=>be.category==="templates"):[],Ke=bc[n];cn(e,"settings",{scrollContext:[n,r,s],menu:ge(),status:j?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?M?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Ke.label}</h2>
                <p class="pacom-unified-subtitle">${Ke.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:c,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${M?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${M.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(M.approvedBy)} ｜ 到期自动收回：${o(M.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(M.reason)}</span>
                      </div>
                    </div>`:""}
              ${te?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(te)}</span></div>`:""}
              ${x?`<div class="pacom-alert-banner">${o(x)}</div>`:""}
              ${ie?`<div class="pacom-alert-banner">${o(ie)}</div>`:""}

              ${r?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${K?`版本 v${C.calendar.version}`:j?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(f)}" aria-label="工作日上班时间" ${J?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(L)}" aria-label="工作日下班时间" ${J?"":"disabled"} />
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
${Z?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${E?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${E}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${J?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${K?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${J?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${Z?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${_.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${_.map(be=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(be.date)}</span><span class="pacom-badge pacom-badge--accent">${o(be.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(be.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(be.id)}" ${J?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${J?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${J?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${J?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${J?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${h.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${h.length} 条</span>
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
                                ${h.map(be=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(be.ruleName)}</div>
                                        ${be.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(be.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(be.beforeWindow)}</td>
                                      <td><strong>${o(be.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${be.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${be.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:Z?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?ds([...D,...me],J):n==="guardrails"?ds(ze,J):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!J||Z?"disabled":""}>
                              <option value="regional_station" ${X.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${X.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(P)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(X.billingArea)}" aria-label="计费面积" ${J?"":"disabled"} />
                          </div>
                        </div>
                        ${ds(D,J)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${B==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${B==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${B==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(X.tariffYuan)}" aria-label="综合电价" ${J?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(X.tariffPeak)}" aria-label="峰段电价" ${J?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(X.tariffFlat)}" aria-label="平段电价" ${J?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(X.tariffValley)}" aria-label="谷段电价" ${J?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${J?"":"disabled"}>
                              <option value="0.5271" ${X.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${X.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${ds(me,J)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${Z?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!J||Z?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(H.minTemp)}" aria-label="最低设定温度" ${J?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(H.maxTemp)}" aria-label="最高设定温度" ${J?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${J?"":"disabled"}>
                                <option value="2h" ${H.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${H.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${H.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${H.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(H.readbackTimeoutSec)}" aria-label="回读超时阈值" ${J?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${Z?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!J||Z?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${ds(ze,J)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(ee.dailyDigestTime)}" aria-label="每日简报发送时间" ${J?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ee.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${J?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ee.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${J?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(T.delayMin)}" aria-label="自动派单延迟分钟数" ${J?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${T.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${J?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${J?"":"disabled"}>
                                <option value="暖通运维组" ${T.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${T.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${T.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${T.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${J?"":"disabled"}>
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
                                ${fe.map(be=>`
                                    <tr>
                                      <td><strong>${o(be.groupName)}</strong></td>
                                      <td>${o(be.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(be.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(be.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${be.enabled}" data-toggle-nr="${o(be.id)}" aria-label="切换 ${o(be.groupName)} 通知规则" ${J?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:c.projects.length?xm(c):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,$e(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:be=>{s=be;const ve=d(be);if(ve!==r||!K){re(ve,!0);return}$e()}}),e.querySelectorAll("[data-stab]").forEach(be=>{be.addEventListener("click",()=>{n=be.dataset.stab??"calendar",te="",ie="",$e()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!J||Z||(E=!E,te=`法定节假日自动跳过已${E?"开启":"关闭"}。`,$e())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",be=>{if(be.preventDefault(),!J||Z)return;const ve=new FormData(be.currentTarget);_.push({id:`sd-${Date.now()}`,date:String(ve.get("date")??""),label:String(ve.get("label")??""),mode:String(ve.get("mode")??"保持工作日工况")}),te="已添加特殊例外日期，当日自动覆盖默认节假日排程。",$e()}),e.querySelectorAll("[data-del-sd]").forEach(be=>{be.addEventListener("click",()=>{if(!J||Z)return;const ve=_.findIndex(Ge=>Ge.id===be.dataset.delSd);ve>=0&&_.splice(ve,1),$e()})}),e.querySelectorAll("[data-tariff-mode]").forEach(be=>{be.addEventListener("click",()=>{B=be.dataset.tariffMode??"flat",$e()})}),e.querySelectorAll("[data-energy-field]").forEach(be=>{be.addEventListener("change",()=>{if(!J||Z)return;const ve=be.dataset.energyField;ve&&(X[ve]=be.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!J||Z||(te=B==="flat"?`能耗计费与气象口径已保存（面积 ${X.billingArea} m² ｜ 综合电价 ¥${X.tariffYuan}/kWh ｜ 因子 ${X.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${X.tariffPeak} / 平 ¥${X.tariffFlat} / 谷 ¥${X.tariffValley}）。`,$e())}),e.querySelectorAll("[data-guard-field]").forEach(be=>{be.addEventListener("change",()=>{if(!J||Z)return;const ve=be.dataset.guardField;ve&&(H[ve]=be.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!J||Z||(te=`控制保护参数已保存（温区 ${H.minTemp}–${H.maxTemp}°C ｜ 超时 ${H.readbackTimeoutSec}s）。`,$e())}),e.querySelectorAll("[data-auto-wo]").forEach(be=>{be.addEventListener("change",()=>{if(!J)return;const ve=be.dataset.autoWo;ve&&(T[ve]=be.value),te="超时自动派单配置已更新。",$e()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(be=>{be.addEventListener("click",()=>{if(!J)return;const ve=be.dataset.toggleAutowo;ve&&(T[ve]=!T[ve],te="自动派单保护策略已更新。",$e())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",be=>{J&&(ee.dailyDigestTime=be.currentTarget.value,te=`每日晨间简报发送时刻已更新为 ${ee.dailyDigestTime}。`,$e())}),e.querySelectorAll("[data-notify-key]").forEach(be=>{be.addEventListener("click",()=>{if(!J)return;const ve=be.dataset.notifyKey;ve&&(ee[ve]=!ee[ve],te="消息通知偏好已更新。",$e())})}),e.querySelectorAll("[data-toggle-nr]").forEach(be=>{be.addEventListener("click",()=>{if(!J)return;const ve=fe.find(Ge=>Ge.id===be.dataset.toggleNr);ve&&(ve.enabled=!ve.enabled,te=`工作组「${ve.groupName}」的分流推送规则已${ve.enabled?"启用":"停用"}。`,$e())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",be=>{J&&(f=be.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",be=>{J&&(L=be.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!K||!r)return;const be=v,ve=r;ie="";try{const Ge=await t.previewCalendarImpact(ve,f,L);if(be!==v||r!==ve)return;h=Ge,$e()}catch(Ge){if(be!==v||r!==ve)return;ie=Ge instanceof Error?Ge.message:String(Ge),$e()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!J||!r||m!==r||C.projectId!==r)return;const be=v,ve=r,Ge=C.calendar.version;ie="";try{const Te=await t.saveWorkCalendar(ve,f,L,Ge);if(be!==v||r!==ve)return;C={...C,calendar:{...Te,projectId:ve}},f=Te.workdayStart,L=Te.workdayEnd,te=`工作时间配置已保存至 v${Te.version}（工作日 ${Te.workdayStart}–${Te.workdayEnd}）`,h=[],$e()}catch(Te){if(be!==v||r!==ve)return;ie=Te instanceof Error?Te.message:String(Te),$e()}}),e.querySelectorAll("[data-toggle-rule]").forEach(be=>{be.addEventListener("click",async()=>{if(!J||!r||m!==r||C.projectId!==r)return;const ve=be.dataset.toggleRule,Ge=C.rules.find(U=>U.id===ve);if(!Ge)return;const Te=v,W=r;ie="";try{if(await t.toggleRuntimeRule(ve,be.dataset.ruleNext==="true",Ge.version),Te!==v||r!==W)return;const U=await t.getRuntimeSettings(W);if(Te!==v||r!==W)return;C={...U,projectId:W,calendar:{...U.calendar,projectId:W}},m=W,te="策略状态与版本回执已更新。",$e()}catch(U){if(Te!==v||r!==W)return;ie=U instanceof Error?U.message:String(U),$e()}})})}await re(r,!1)}const hc="pacom.web.sidebar.collapsed",jm=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,bl=[{id:"home",label:en.home,icon:"building-2"},{id:"analysis",label:en.analysis,icon:"chart-column"},{id:"alarms",label:en.alarms,icon:"triangle-alert"},{id:"scenes",label:en.scenes,icon:"sparkles"},{id:"settings",label:en.settings,icon:"settings-2"},{id:"deployment",label:en.deployment,icon:"network"}];function hl(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(en,e)?e:"home"}function Vt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const go=new WeakMap;function qm(e){go.get(e)?.()}async function Am(e,t,a,n,s,l){go.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:c}=np(t);let d=a;const w=new Map;let u=hl(),r=ba.persistent.getItem(hc)==="1";const m=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",v=window.matchMedia("(max-width: 850px)");let j=!1,x=!1,C=!1,f="",L=!1,E=!1,h=!1;go.set(e,()=>{h=!0,c(),go.delete(e)});function _(k){return d.orgId||d.orgName?[{id:d.orgId??"org-current",name:d.orgName??"当前机构",projectCount:k}]:d.scope.deploymentAccess==="project-directory"||k===0&&d.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:k}]}const B=()=>d.scope.deploymentAccess==="project-directory";let Z=!B()&&i.listOrganizations?await i.listOrganizations().catch(()=>_(d.scope.allowedProjectIds.length)):_(d.scope.allowedProjectIds.length);if(h)return;let X=i.getActiveOrganizationId?.()||Z[0]?.id||"",H="",T=!1,ee=null,fe=0,te={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function ie(k){return d.scope.visibleModules.includes(k)}function re(){if(ie(u))return;const k=bl.find(G=>ie(G.id));if(!k&&!ie("account"))throw new Error("当前账号没有可访问的工作区。");u=k?.id??"account",history.replaceState(null,"","#"+u)}re();function ge(){return Z.find(k=>k.id===X)??Z[0]??{id:d.orgId??"",name:d.orgName??"暂无机构信息",projectCount:0}}function $e(k){if(k.logoUrl&&/^(?:https?:|blob:|\.{1,2}\/|\/(?!\/)|data:image\/(?:webp|jpeg|png);base64,)/i.test(k.logoUrl))return`<span class="pacom-org-mark" aria-hidden="true"><img src="${Vt(k.logoUrl)}" alt="" /></span>`;const G=k.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Vt(G)}</span>`}async function K(k,G=J){if(!B()&&i.listOrganizations){const se=await i.listOrganizations().catch(()=>_(k??d.scope.allowedProjectIds.length));if(G!==J||E||h)return;Z=se,X=i.getActiveOrganizationId?.()||Z[0]?.id||""}else Z=_(k??d.scope.allowedProjectIds.length),X=Z[0]?.id??""}let J=0,M="loading",P=[],D=[],me=new Map;async function ze(){if(E||h)return;const k=++J;M="loading";let G=!1;const se=ce=>ce.catch(()=>(G=!0,[]));P=[],D=[],me=new Map,te={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const ce=rn(await i.getSpatialTree(),d.scope);if(k!==J)return;const we=new Map(ce.projects.map(gt=>[gt.id,gt.name])),_e=new Map(ce.buildings.map(gt=>[gt.id,[we.get(gt.projectId),gt.name].join(" / ")])),nt=ie("deployment")?(ce.projectSpaces??[]).filter(gt=>gt.kind==="shared-underground"&&(gt.relatedBuildingIds.length!==1||gt.floors.length===0)).map(gt=>({id:gt.id,title:[we.get(gt.projectId),gt.name].join(" / "),category:"地下空间",hash:"#deployment?"+new URLSearchParams({sec:"projects",scope:"project:"+gt.projectId,space:gt.id})})):[];if(B()){const gt=(St,da,Ot,ja,zt)=>({id:St,title:da,category:Ot,hash:"#deployment?sec="+ja+"&scope="+encodeURIComponent(zt)});D=[...nt,...ce.projects.map(St=>gt(St.id,St.name,"项目","projects","project:"+St.id)),...ce.buildings.map(St=>gt(St.id,_e.get(St.id),"楼宇","buildings","building:"+St.projectId+":"+St.id)),...ce.floors.map(St=>{const da=ce.buildings.find(Ot=>Ot.id===St.buildingId);return gt(St.id,_e.get(da.id)+" / "+St.name,"楼层","floors","floor:"+da.projectId+":"+da.id+":"+St.id)})];return}const dt=ie("home");D=[...nt,...dt?[...ce.projects.map(gt=>({id:gt.id,title:gt.name,category:"项目",hash:"#home?project="+encodeURIComponent(gt.id)})),...ce.buildings.map(gt=>({id:gt.id,title:_e.get(gt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(gt.id)})),...ce.floors.map(gt=>({id:gt.id,title:[_e.get(gt.buildingId),gt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(gt.id)}))]:[]],ve(),await K(ce.projects.length,k);const mt=[],ht=[],et=[],Gt=[],Dt=new Map,Xt=[];for(let gt=0;gt<ce.floors.length;gt+=6){if(k!==J)return;await Promise.all(ce.floors.slice(gt,gt+6).map(async St=>{const da=dt||(ie("alarms")||ie("scenes"))&&_t(d.scope,St.id),[Ot,ja,zt,Ca]=await Promise.all([da?se(i.getFloorDevices(St.id)):[],ie("alarms")?se(i.listAlarms(St.id)):[],ie("alarms")?se(i.listWorkOrders(St.id)):[],ie("scenes")?se(i.listScenes(St.id)):[]]),Ia=ce.buildings.find(ia=>ia.id===St.buildingId),wa=[ce.projects.find(ia=>ia.id===Ia?.projectId)?.name,Ia?.name,St.name].filter(Boolean).join(" / ");if(ie("deployment")){const ia="#deployment?sec=floors&floor="+encodeURIComponent(St.id);St.plan&&Xt.push({id:St.id,title:wa+" · 楼层图",category:"图纸",hash:ia});for(const Ht of i.listFloorDocs?await se(i.listFloorDocs(St.id)):[])Xt.push({id:Ht.id,title:wa+" · "+Ht.name,category:Ht.category,hash:ia+"&tab=docs"})}const Ea=Ra(Ot,St.id,d.scope);if(dt)for(const ia of Ea)mt.push(ia),Dt.set(ia.id,wa);const ma=Rl(St.id,d.scope,Ot,ja,zt);ht.push(...ma.alarms),et.push(...ma.orders);const za=new Set(Ea.map(ia=>ia.id)),Rt=_t(d.scope,St.id);Gt.push(...Ca.filter(ia=>ia.floorId===St.id&&(!Rt||ia.actions.length>0&&ia.actions.every(Ht=>za.has(Ht.deviceId)))))}))}if(k!==J)return;P=Xt.sort((gt,St)=>gt.title.localeCompare(St.title,"zh-CN",{numeric:!0})),me=Dt,te={devices:mt,zones:dt?ce.zones:[],alarms:ht,workOrders:et,scenes:Gt},fe=ht.filter(gt=>gt.status==="active").length,z()}catch{G=!0}finally{k===J&&(M=G?"partial":"ready",ve())}}function Ke(){const k=bl.filter(se=>ie(se.id));let G=!1;return k.map(se=>`
        ${(se.id==="settings"||se.id==="deployment")&&!G?(G=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${se.id}" data-route="${se.id}" aria-current="${u===se.id?"page":"false"}" aria-label="${se.label}" title="${se.label}">
          ${Ce(se.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${se.label}</span>
          ${se.id==="alarms"&&fe>0?`<span class="pacom-nav-count" title="待处理告警 ${fe} 条">${fe}</span>`:""}
        </a>`).join("")}function be(){const k=H.trim().toLowerCase(),G=bl.filter(et=>ie(et.id)),se=k?G.filter(et=>et.label.toLowerCase().includes(k)).slice(0,4):G,ce=ie("home")?k?te.devices.filter(et=>`${et.name} ${et.id} ${et.category} ${me.get(et.id)??""}`.toLowerCase().includes(k)).slice(0,5):te.devices.slice(0,3):[],we=ie("home")?k?te.zones.filter(et=>et.name.toLowerCase().includes(k)).slice(0,3):[]:[],_e=ie("alarms")?k?te.alarms.filter(et=>`${et.title} ${et.message} ${et.id}`.toLowerCase().includes(k)).slice(0,4):te.alarms.filter(et=>et.status==="active").slice(0,2):[],nt=ie("alarms")?k?te.workOrders.filter(et=>`${et.title} ${et.id}`.toLowerCase().includes(k)).slice(0,3):[]:[],dt=ie("scenes")?k?te.scenes.filter(et=>`${et.name} ${et.description}`.toLowerCase().includes(k)).slice(0,3):[]:[],mt=ie("deployment")?k?P.filter(et=>`${et.title} ${et.category}`.toLowerCase().includes(k)).slice(0,4):P.slice(0,2):[],ht=[];if(k){const et=k.split(/\s+/),Gt=D.filter(Dt=>et.every(Xt=>Dt.title.toLowerCase().includes(Xt))).slice(0,6);Gt.length&&ht.push('<div class="pacom-search-group">空间目录</div>'+Gt.map(Dt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Vt(Dt.hash)}"><span>${Vt(Dt.title)}</span><span class="pacom-badge pacom-badge--neutral">${Dt.category}</span></button>`).join(""))}return ce.length&&ht.push(`<div class="pacom-search-group">${k?"设备（首页）":"常用设备直达"}</div>`+ce.map(et=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(et.floorId)}&amp;device=${encodeURIComponent(et.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Vt(et.name)}<small class="pacom-row-sub" style="display:block">${Vt(me.get(et.id)??"")}</small></span><span class="pacom-badge ${et.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${et.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),we.length&&ht.push('<div class="pacom-search-group">功能区</div>'+we.map(et=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(et.floorId)}&amp;zone=${encodeURIComponent(et.id)}"><span>${Vt(et.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),_e.length&&ht.push(`<div class="pacom-search-group">${k?"告警":"待处理告警"}</div>`+_e.map(et=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(et.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Vt(et.title)}</span><span class="pacom-badge pacom-badge--warning">${et.status==="active"?"待处理":"已确认"}</span></button>`).join("")),nt.length&&ht.push('<div class="pacom-search-group">运维工单</div>'+nt.map(et=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(et.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Vt(et.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),dt.length&&ht.push('<div class="pacom-search-group">场景</div>'+dt.map(et=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Vt(et.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),mt.length&&ht.push('<div class="pacom-search-group">图纸与工程文档</div>'+mt.map(et=>`<button type="button" class="pacom-search-hit" data-search-hash="${et.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Vt(et.title)}</span><span class="pacom-badge pacom-badge--neutral">${Vt(et.category)}</span></button>`).join("")),se.length&&ht.push('<div class="pacom-search-group">工作区</div>'+se.map(et=>`<button type="button" class="pacom-search-hit" data-search-hash="#${et.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Ce(et.icon,14)}${Vt(et.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),M!=="ready"&&ht.push(`<div class="pacom-nav-empty" role="status">${M==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),ht.length?ht.join(""):`<div class="pacom-nav-empty">未找到与「${Vt(H)}」匹配的设备、区域、告警、工单或图纸</div>`}function ve(){const k=e.querySelector('[data-role="cmd-body"]');if(!T||!k)return;const G=document.activeElement,se=G&&k.contains(G)?G.dataset.searchHash:void 0;k.innerHTML=be(),Ge(k),se&&(k.querySelector(`[data-search-hash="${CSS.escape(se)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Ge(k){k.querySelectorAll("[data-search-hash]").forEach(G=>{G.addEventListener("click",()=>{const se=G.dataset.searchHash||"#home";T=!1,H="",U(),j=!1,window.location.hash===se?(u=hl(),Fe(!0)):window.location.hash=se})})}function Te(){T=!1,U();const k=v.matches&&!j?"mobile-menu-btn":"open-cmd";(ee?.isConnected?ee:e.querySelector(`[data-role="${k}"]`))?.focus(),ee=null}function W(){const k=document.activeElement;ee=k instanceof HTMLElement&&k!==document.body?k:null,x=!1,he(),T=!0,U()}function U(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!T)return;const k=document.createElement("div");k.className="pacom-cmd-scrim",k.dataset.role="cmd-scrim",k.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Ce("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Vt(H)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${be()}
        </div>
      </div>
    `,e.appendChild(k),k.addEventListener("click",ce=>{ce.target===k&&Te()});const G=k.querySelector('[data-role="cmd-input"]'),se=k.querySelector('[data-role="cmd-body"]');se&&Ge(se),k.addEventListener("keydown",ce=>{if(ce.isComposing||ce.keyCode===229)return;const we=Array.from(k.querySelectorAll("[data-search-hash]")),_e=we.indexOf(document.activeElement);if(we.length&&(ce.key==="ArrowDown"||ce.key==="ArrowUp"))ce.preventDefault(),we[ce.key==="ArrowDown"?(_e+1)%we.length:_e<=0?we.length-1:_e-1]?.focus();else if(ce.key==="Tab"){const nt=we.at(-1)??G;ce.shiftKey&&document.activeElement===G?(ce.preventDefault(),nt?.focus()):!ce.shiftKey&&document.activeElement===nt&&(ce.preventDefault(),G?.focus())}}),G?.focus(),G?.addEventListener("input",ce=>{H=ce.currentTarget.value,ve()})}let ne=!1;function Le(){return!B()&&d.role==="org_admin"&&!!i.createOrganization}function Pe(){if(!x)return"";const k=d.displayName.slice(0,1)||"U",G=Le();return`
      <div class="pacom-org-popover ${r?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${f?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Vt(f)}</div>`:""}
        ${Z.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':Z.map(se=>{const ce=se.id===X;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${ce}" data-pop-org="${Vt(se.id)}" ${L?"disabled":""}>
                    ${$e(se)}
                    <span class="pacom-pop-text">
                      <b>${Vt(se.name)}</b>
                      <small>${se.projectCount>0?`${se.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${ce?Ce("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${G?C?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${L?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${Ce("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${Ce("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${Vt(k)}</span>
          <span class="pacom-pop-text">
            <b>${Vt(d.displayName)}</b>
            <small>${Vt(d.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout" ${ne?"disabled":""}>
          <span class="pacom-pop-icon" aria-hidden="true">${Ce("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let Ye=null,oe=0,Re=null;function le(){const k=e.querySelector(".pacom-skip-to-content");k&&(k.hidden=!Re);const G=v.matches&&Re?e.querySelector(".pacom-mobile-bar"):Re;l?.(G)}function De(k){k.target instanceof HTMLElement&&(Re=k.target,le())}function qe(){oe++,Re=null,le(),Ye?.(),Ye=null}async function Oe(k){qe(),u!=="deployment"&&w.clear();const G=oe,se=new Proxy(i,{get(we,_e){const nt=Reflect.get(we,_e);if(typeof nt!="function")return nt;const dt=()=>{if(G!==oe)throw new DOMException("工作区已关闭","AbortError")};return(...mt)=>{dt();const ht=nt.apply(we,mt);return ht instanceof Promise?ht.then(et=>(dt(),et)):ht}}}),ce=we=>{G===oe?Ye=we??null:we?.()};re(),document.title=`${en[u]} ｜ PACOM Station`;try{switch(u){case"home":ce(await fm(k,se,d));return;case"analysis":await jp(k,se,d);return;case"alarms":await gp(k,se,d);return;case"scenes":ce(await Sm(k,se,d));return;case"settings":await km(k,se,d);return;case"deployment":ce(await rm(k,se,d,ge().name,we=>{G!==oe||h||E||(d=we,s?.(we),z(),ze())},w));return;case"account":await dp(k,se,d,we=>{G===oe&&(d=we,s?.(we),z(),he())},$);return}}catch(we){if(G===oe)throw we}}async function $(){if(ne||h)return;ne=!0,f="",x&&he();let k=!1;try{await i.logout(),k=!0}catch(G){(typeof G=="object"&&G!==null&&"status"in G?G.status:void 0)===401&&(await i.getSession().catch(()=>d)||(k=!0))}finally{ne=!1}if(!h){if(!k){const G="未能确认退出登录，请重试。";if(E){const se=e.querySelector('[role="status"]');se&&(se.textContent=G)}else f=G,x=!0,he();return}x=!1,j=!1,T=!1,kr(),V(),window.location.hash="#login",n()}}function z(){const k=e.querySelector('[data-role="nav-list"]');if(!k)return;const G=document.activeElement,se=G instanceof HTMLElement&&k.contains(G)?G.dataset.route:void 0;k.innerHTML=Ke(),se&&k.querySelector(`[data-route="${CSS.escape(se)}"]`)?.focus({preventScroll:!0})}function he(){e.querySelector('[data-role="org-popover"]')?.remove();const k=e.querySelector('[data-role="org-menu-btn"]');if(k&&k.setAttribute("aria-expanded",String(x)),!x)return;const G=document.createElement("div");G.innerHTML=Pe().trim();const se=G.firstElementChild;se&&(e.appendChild(se),de())}async function R(k){if(!i.switchOrganization||L)return;L=!0,f="";const G=Cn();let se=!1;E=!0,w.clear(),s?.(null),J++,qe(),c(),x=!1,T=!1,fe=0,P=[],D=[],me.clear(),te={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},kr();const ce=(_e,nt=!1)=>{h||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Vt(_e)}</p>${nt?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void we()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void $()))},we=async()=>{ce("正在确认机构和访问范围…");try{const _e=await i.getSession();if(h)return;if(!_e){V(),window.location.hash="#login",n();return}if(se&&(_e.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==k)throw new Error("会话尚未确认目标机构，请重新读取。");const[nt,dt]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(h)return;d=_e,s?.(_e),Z=dt??_(nt.projects.length),X=_e.orgId??i.getActiveOrganizationId?.()??"",Da({level:"all-projects"}),E=!1,L=!1,j=!1,C=!1,u="home",history.replaceState(null,"","#home"),await Fe(!0),ze()}catch(_e){ce(_e instanceof Error?_e.message:"机构权限加载失败。",!0)}};ce("正在切换机构…");try{await i.switchOrganization(k),se=!0,h||await we()}catch(_e){if(h)return;typeof _e=="object"&&_e!==null&&"status"in _e&&_e.status===403?(E=!1,L=!1,x=!0,f=_e instanceof Error?_e.message:"无权切换机构",s?.(d),Da(G),await Fe(!0),ze()):ce(_e instanceof Error?_e.message:"未能确认机构切换结果。",!0)}}function de(){e.querySelectorAll("[data-pop-org]").forEach(k=>{k.addEventListener("click",()=>{const G=k.dataset.popOrg;if(G){if(G===X){x=!1,f="",he();return}R(G)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",k=>{k.stopPropagation(),f="",C=!C,he(),C&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async k=>{if(k.preventDefault(),!Le()||!i.createOrganization||L)return;const G=new FormData(k.currentTarget),se=String(G.get("orgName")??"").trim();if(!se)return;L=!0,f="",he();let ce;try{ce=await i.createOrganization(se)}catch(we){L=!1,f=we instanceof Error&&we.message.trim()?we.message.trim():"新建机构失败，请稍后重试。",he();return}L=!1,await R(ce.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(k=>{k.addEventListener("click",()=>{x=!1,C=!1,j=!1,u="account",window.location.hash==="#account"?Fe(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{$()})}async function Fe(k){if(E||h)return;const G=e.querySelector('[data-role="main-stage"]');if(!k&&G){const ce=e.querySelector(".pacom-nav-rail");ce&&(ce.classList.toggle("is-collapsed",r&&!v.matches),ce.classList.toggle("is-mobile-open",j),ce.inert=v.matches&&!j);const we=e.querySelector('[data-role="mobile-scrim"]');we&&we.classList.toggle("is-open",j),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(j)),he();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${u}-content" hidden>跳至${u==="deployment"?"部署":en[u]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${j}" aria-label="打开导航菜单">
            ${Ce("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${en[u]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Vt(d.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${j?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${r&&!v.matches?"is-collapsed":""} ${j?"is-mobile-open":""}" aria-label="主导航" ${v.matches&&!j?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${jm}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${r?"展开侧栏":"收起侧栏"}" aria-label="${r?"展开侧栏":"收起侧栏"}">
              ${Ce("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${m}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Ce("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${m}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Ke()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${u==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${x}" aria-label="${Vt(ge().name)}，机构与账户" title="${Vt(ge().name)} ｜ ${Vt(d.displayName)}">
              ${$e(ge())}
              <span class="pacom-org-name">${Vt(ge().name)}</span>
              ${Ce("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{r=!r,x=!1,ba.persistent.setItem(hc,r?"1":"0");const ce=e.querySelector(".pacom-nav-rail"),we=e.querySelector('[data-role="toggle-sidebar"]');ce&&ce.classList.toggle("is-collapsed",r),we&&(we.title=r?"展开侧栏":"收起侧栏",we.setAttribute("aria-label",we.title),we.innerHTML=Ce("panel-left",16)),he()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",W),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{j=!j,Fe(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{j=!1,x=!1,Fe(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",ce=>{ce.stopPropagation(),x=!x,x||(f=""),he()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",ce=>{if(ce.button!==0||ce.ctrlKey||ce.metaKey||ce.shiftKey||ce.altKey)return;const we=ce.target instanceof Element?ce.target.closest("a[data-route]"):null;we?.dataset.route===u&&(j&&we.hash!==window.location.hash||(ce.preventDefault(),j&&(j=!1,Fe(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",ce=>{ce.preventDefault(),j&&(j=!1,Fe(!1));const we=e.querySelector(".pacom-workspace-content");we&&(we.scrollTop=0,we.focus())}),he(),U();const se=e.querySelector('[data-role="main-stage"]');se&&await Oe(se)}const tt=k=>{const G=k.target;x&&!G?.closest('[data-role="org-popover"]')&&!G?.closest('[data-role="org-menu-btn"]')&&(x=!1,f="",he())},at=k=>{if(k.isComposing||k.keyCode===229||E||h)return;const G=(k.metaKey||k.ctrlKey)&&k.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){G&&k.preventDefault();return}if(G){k.preventDefault(),T?Te():W();return}k.key==="Escape"&&(T?(k.preventDefault(),k.stopImmediatePropagation(),Te()):x?(k.preventDefault(),k.stopImmediatePropagation(),x=!1,f="",he(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):j&&(k.preventDefault(),k.stopImmediatePropagation(),j=!1,Fe(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},pt=()=>{if(E||h)return;c(),u=hl(),x=!1,j=!1,T=!1,Fe(!0),ze()},g=()=>{j=!1,le(),Fe(!1)};function V(){h=!0,w.clear(),J++,qe(),c(),e.removeEventListener("pacom-workspace-header",De),document.removeEventListener("click",tt),document.removeEventListener("keydown",at,!0),v.removeEventListener("change",g),window.removeEventListener("hashchange",pt),go.get(e)===V&&go.delete(e)}go.set(e,V),e.addEventListener("pacom-workspace-header",De),document.addEventListener("click",tt),document.addEventListener("keydown",at,!0),v.addEventListener("change",g),window.addEventListener("hashchange",pt),await Fe(!0),ze()}const hn=["password","sms"];function yl(e){return/^[^\s@]+@[^\s@]+$/.test(Ut(e))}function $l(e){const t=Fi(e);return t==="cn"||t==="phone"}const vs=new WeakMap;function Mm(e){vs.get(e)?.()}function Fm(e,t,a,n){vs.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),c=s.has("password-email"),d=c&&!l&&!i,w=l&&!c&&!i,u=Wd(s),r=u??"登录账号",m=typeof a=="function"?void 0:a.reconnect;let v=!1,j=!1;const x=(n?.prefillAccount??"").trim();let C=d&&!yl(x)?"":x,f="",L=$l(x)?x:"",E="",h=!1,_=(n?.notice??"").trim(),B={},Z="",X=!1,H="",T=0,ee=null,fe=0,te=null,ie=1,re="",ge="",$e="",K="",J=!1,M=!1,P={},D="",me=0,ze=null,Ke=0,be=null,ve=null,Ge=null,Te=null,W=!1;const U=Jl(e);function ne(k){k.key==="Escape"&&te&&(k.preventDefault(),de())}function Le(){T=0,ee!==null&&(window.clearInterval(ee),ee=null)}function Pe(){me=0,ze!==null&&(window.clearInterval(ze),ze=null)}function Ye(){ve?.(),ve=null,Ge?.(),Ge=null}function oe(){W=!0,Te?.(),Te=null,Ye(),U.destroy(),Le(),Pe(),document.removeEventListener("keydown",ne),e.classList.remove("bare-login"),vs.get(e)===oe&&vs.delete(e)}document.addEventListener("keydown",ne),vs.set(e,oe);function Re(k=60){Le(),T=k,ee=window.setInterval(()=>{T-=1,T<=0&&Le();const G=e.querySelector('[data-act="send-sms"]');G&&(G.disabled=T>0,G.textContent=T>0?`${T} 秒后重发`:H?"重新获取":"获取验证码")},1e3)}function le(k=60){Pe(),me=k,ze=window.setInterval(()=>{me-=1,me<=0&&Pe();const G=e.querySelector('[data-act="reset-resend"]');G&&(G.disabled=me>0||M,G.textContent=me>0?`${me} 秒后重发`:"重新获取")},1e3)}function De(k){_=k.trim();const G=e.querySelector('[data-role="login-notice"]');if(!_){G?.remove();return}if(G){const ce=G.querySelector("span");ce&&(ce.textContent=_);return}const se=e.querySelector(".au-h1");se&&se.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${No}<span>${o(_)}</span></div>`)}function qe(){const k=e.querySelector("#au-login-ferr");if(k)if(Z){k.hidden=!1;const G=k.querySelector('[data-role="ferr-text"]');G&&(G.textContent=Z)}else k.hidden=!0}function Oe(k){const G=e.querySelector(`.au-field[data-f="${k}"]`),se=e.querySelector(`#au-${k}`),ce=e.querySelector(`#au-${k}-err`),we=B[k]??"";G?.classList.toggle("bad",!!we),se?.setAttribute("aria-invalid",we?"true":"false"),ce&&(ce.textContent=we)}function $(k,G){const se=k.querySelector(`.au-field[data-f="${G}"]`),ce=k.querySelector(`#au-${G}`),we=k.querySelector(`#au-${G}-err`),_e=P[G]??"";se?.classList.toggle("bad",!!_e),ce?.setAttribute("aria-invalid",_e?"true":"false"),we&&(we.textContent=_e)}function z(k){const G=k.querySelector("#au-rs-ferr");if(G)if(D){G.hidden=!1;const se=G.querySelector('[data-role="rs-ferr-text"]');se&&(se.textContent=D)}else G.hidden=!0}function he(){const k=e.querySelector('form[data-form="login"] fieldset'),G=e.querySelector('form[data-form="login"] button[type="submit"]');k&&(k.disabled=X),G&&(G.disabled=X,G.innerHTML=X?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function R(k,G){U.close(),be=G??(document.activeElement instanceof HTMLElement?document.activeElement:null),te=k,at(),k==="reset"?e.querySelector(ie===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function de(k=!0){if(!te)return;U.close(),te=null,Ke+=1,M=!1,Pe(),Ye(),at();const G=be;be=null,k&&G&&document.contains(G)&&G.focus({preventScroll:!0})}function Fe(k){const G=k?"au-account-scrim is-no-anim":"au-account-scrim";if(ie===1){const ce=re.trim().length>0&&!M;return`
        <div class="${G}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Es}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":gi["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${M?"disabled":""}>
                  <div class="au-field ${P.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(re)}" aria-invalid="${P.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(P.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${D?"":"hidden"}>
                    ${$n}
                    <span data-role="rs-ferr-text">${o(D)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${ce?"":"disabled"}>
                ${M?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${G}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Es}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${No}<span>如该账户已注册，验证码已发送至 ${o(ge)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${M?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${M?"disabled":""}>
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o($e)}" aria-invalid="${P.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${me>0||M?"disabled":""}>
                      ${me>0?`${me} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(P.rs_code??"")}</p>
                </div>

                <div class="au-field ${P.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${zo("au-rs-pwd-info","设置新密码说明",Dl)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${J?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(K)}" aria-invalid="${P.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${J?"隐藏密码":"显示密码"}">
                      ${J?Nn:On}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(P.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${D?"":"hidden"}>
                  ${$n}
                  <span data-role="rs-ferr-text">${o(D)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${M?"disabled":""}>
              ${M?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function tt(k){return te?te==="reset"?Fe(k):te==="contact"?od():"":""}function at(){const k=e.querySelector('[data-role="modal-host"]');if(!k)return;const G=k.childElementCount>0;if(Ye(),U.close(),k.innerHTML=tt(G),!te)return;ve=rd(k.querySelector(".au-account-dlg")),Ge=ld(k),k.querySelectorAll('[data-act="close-modal"]').forEach(nt=>{nt.addEventListener("click",()=>de())}),k.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",nt=>{nt.target===nt.currentTarget&&de()});const se=k.querySelector("#au-rs_id"),ce=k.querySelector('[data-role="reset-submit"]');se?.addEventListener("input",()=>{re=se.value,ce&&(ce.disabled=re.trim().length===0||M),(P.rs_id||D)&&(delete P.rs_id,D="",$(k,"rs_id"),z(k))}),k.querySelector("#au-reset-form")?.addEventListener("submit",async nt=>{if(nt.preventDefault(),M)return;P={},D="";const dt=Ut(se?.value??re);re=dt;const mt=ui(dt);if(mt){P.rs_id=mt,$(k,"rs_id"),se?.focus({preventScroll:!0});return}const ht=++Ke;M=!0,at();try{const et=await t.sendVerificationCode({target:dt,purpose:"reset"});if(W||te!=="reset"||ht!==Ke)return;M=!1,ge=et.maskedTarget||Tn(dt),$e="",K="",P={},D="",ie=2,le(et.cooldownSeconds||60),at(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(et){if(W||te!=="reset"||ht!==Ke)return;M=!1,D=et instanceof Error?et.message:"暂时无法发送验证码，请稍后再试。",at(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),k.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{M||(Ke+=1,Pe(),ie=1,$e="",K="",P={},D="",at(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const we=k.querySelector("#au-rs_code"),_e=k.querySelector("#au-rs_pwd");we?.addEventListener("input",()=>{$e=we.value.replace(/\D/g,"").slice(0,6),we.value=$e,(P.rs_code||D)&&(delete P.rs_code,D="",$(k,"rs_code"),z(k))}),_e?.addEventListener("input",()=>{K=_e.value,(P.rs_pwd||D)&&(delete P.rs_pwd,D="",$(k,"rs_pwd"),z(k))}),k.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",nt=>{J=!J;const dt=nt.currentTarget;if(_e){const mt=_e.selectionStart,ht=_e.selectionEnd;_e.type=J?"text":"password",_e.focus({preventScroll:!0}),mt!==null&&ht!==null&&_e.setSelectionRange(mt,ht)}dt.setAttribute("aria-label",J?"隐藏密码":"显示密码"),dt.innerHTML=J?Nn:On}),k.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(me>0||M)return;const nt=Ut(re),dt=++Ke,mt=k.querySelector('[data-act="reset-resend"]');mt&&(mt.disabled=!0,mt.textContent="发送中…"),D="",z(k);try{const ht=await t.sendVerificationCode({target:nt,purpose:"reset"});if(W||te!=="reset"||ie!==2||dt!==Ke)return;ge=ht.maskedTarget||Tn(nt),le(ht.cooldownSeconds||60),mt&&(mt.disabled=!0,mt.textContent=`${me} 秒后重发`),we?.focus({preventScroll:!0})}catch(ht){if(W||te!=="reset"||ie!==2||dt!==Ke)return;mt&&(mt.disabled=!1,mt.textContent="重新获取"),D=ht instanceof Error?ht.message:"暂时无法发送验证码，请稍后再试。",z(k)}}),k.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async nt=>{if(nt.preventDefault(),M)return;P={},D="",/^\d{6}$/.test($e.trim())||(P.rs_code="请输入 6 位验证码");const dt=Bl(K);if(dt&&(P.rs_pwd=dt),$(k,"rs_code"),$(k,"rs_pwd"),z(k),Object.keys(P).length>0){const ht=Object.keys(P)[0];k.querySelector(`#au-${ht}`)?.focus({preventScroll:!0});return}const mt=Ut(re);M=!0,at();try{if(await t.confirmPasswordReset({account:mt,verificationCode:$e.trim(),newPassword:K}),W)return;de(!1),C=d&&!yl(mt)?"":mt,f="",$l(mt)&&(L=mt),Z="",B={},v?g("password",!1):(pt(),qe()),De("密码已重置，请使用新密码登录"),e.querySelector(C?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(ht){if(W||te!=="reset")return;M=!1,D=ht instanceof Error?ht.message:"验证码不正确或已过期，请检查后重试。",at(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function pt(){U.close();const k=`
      <span data-role="login-novcode-wrap" ${H?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,G=v?`
        <div class="au-field ${B.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(L)}" aria-invalid="${B.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${T>0?"disabled":""}>
              ${T>0?`${T} 秒后重发`:H?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(B.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!m?gi["sms-login"]:H?`验证码已发送至 ${o(H)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${B.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${r}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${d?"email":w?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(C)}" aria-invalid="${B.id?"true":"false"}" />
          </div>
          ${u?"":`<p class="au-hint" role="status">${Ud}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(B.id??"")}</p>
        </div>
      `,se=v?`
        <div class="au-field ${B.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${k}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(E)}" aria-invalid="${B.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${o(B.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${B.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${j?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(f)}" aria-invalid="${B.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${j?"隐藏密码":"显示密码"}">
              ${j?Nn:On}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(B.pwd??"")}</p>
        </div>
      `,ce=e.querySelector('[data-role="fields-host"]');if(ce){if(ce.setAttribute("aria-labelledby",v?"au-tab-sms":"au-tab-password"),ce.innerHTML=`${G}${se}`,m){ce.querySelectorAll("input").forEach(we=>{we.readOnly=!0}),ce.querySelectorAll("button").forEach(we=>{we.disabled=!0});return}V(ce)}}function g(k,G=!1){const se=k==="sms";v===se||X||(se&&!L.trim()&&$l(C)?L=C.trim():!se&&l&&!C.trim()&&L.trim()&&(C=L.trim()),v=se,B={},Z="",e.querySelectorAll('[data-act="switch-mode"]').forEach(ce=>{const we=ce.dataset.mode===k;ce.setAttribute("aria-selected",String(we)),ce.tabIndex=we?0:-1,we&&G&&ce.focus({preventScroll:!0})}),En(e),pt(),qe(),G||(v?H?e.querySelector("#au-scode")?.focus({preventScroll:!0}):L.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(C.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function V(k){const G=k.querySelector("#au-id"),se=k.querySelector("#au-pwd"),ce=k.querySelector("#au-sphone"),we=k.querySelector("#au-scode");G?.addEventListener("input",()=>{C=G.value,(B.id||Z)&&(delete B.id,Z="",Oe("id"),qe())}),se?.addEventListener("input",()=>{f=se.value,(B.pwd||Z)&&(delete B.pwd,Z="",Oe("pwd"),qe())}),ce?.addEventListener("input",()=>{if(L=ce.value,fe+=1,H||T>0){H="",Le();const _e=k.querySelector("#au-sphone-hint");_e&&(_e.textContent="");const nt=k.querySelector('[data-role="login-novcode-wrap"]');nt&&(nt.hidden=!0),U.close();const dt=k.querySelector('[data-act="send-sms"]');dt&&(dt.disabled=!1,dt.textContent="获取验证码")}(B.sphone||Z)&&(delete B.sphone,Z="",Oe("sphone"),qe())}),we?.addEventListener("input",()=>{E=we.value.replace(/\D/g,"").slice(0,6),we.value=E,(B.scode||Z)&&(delete B.scode,Z="",Oe("scode"),qe())}),k.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",_e=>{j=!j;const nt=_e.currentTarget,dt=k.querySelector("#au-pwd");if(dt){const mt=dt.selectionStart,ht=dt.selectionEnd;dt.type=j?"text":"password",dt.focus({preventScroll:!0}),mt!==null&&ht!==null&&dt.setSelectionRange(mt,ht)}nt.setAttribute("aria-label",j?"隐藏密码":"显示密码"),nt.innerHTML=j?Nn:On}),k.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const _e=wn(L);if(_e){B={...B,sphone:_e},Oe("sphone"),k.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete B.sphone,Oe("sphone");const nt=Ut(L),dt=++fe,mt=k.querySelector('[data-act="send-sms"]');mt&&(mt.disabled=!0,mt.textContent="发送中…");try{const ht=await t.sendVerificationCode({target:nt,purpose:"login"});if(W||dt!==fe||Ut(L)!==nt)return;H=ht.maskedTarget||Tn(nt);const et=k.querySelector("#au-sphone-hint");et&&(et.textContent=`验证码已发送至 ${H}`);const Gt=k.querySelector('[data-role="login-novcode-wrap"]');Gt&&(Gt.hidden=!1),Re(ht.cooldownSeconds||60),mt&&(mt.disabled=!0,mt.textContent=`${T} 秒后重发`),k.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(ht){if(W||dt!==fe||Ut(L)!==nt)return;mt&&(mt.disabled=!1,mt.textContent=H?"重新获取":"获取验证码"),Z=ht instanceof Error?ht.message:"暂时无法发送验证码，请稍后再试。",qe()}}),k.querySelector('[data-act="open-reset"]')?.addEventListener("click",_e=>{ie=1,re=(v?L:C).trim(),ge="",$e="",K="",J=!1,M=!1,P={},D="",Pe(),R("reset",_e.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Qc}</div>
            <h1 class="au-h1">登录</h1>
            ${m?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${No}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${_?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${No}<span>${o(_)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${$n}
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
        ${nd()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,m&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",m,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",k=>{h=k.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async k=>{if(k.preventDefault(),!(X||typeof a!="function")){if(B={},Z="",v){const G=wn(L);G&&(B.sphone=G),/^\d{6}$/.test(E.trim())||(B.scode="请输入 6 位验证码"),Oe("sphone"),Oe("scode")}else{if(!C.trim())B.id="请输入"+r;else if(d&&!yl(C))B.id="请输入有效的电子邮箱";else if(w){const G=wn(C);G&&(B.id=G)}f||(B.pwd="请输入密码"),Oe("id"),Oe("pwd")}if(qe(),Object.keys(B).length>0){const G=Object.keys(B)[0];e.querySelector(`#au-${G}`)?.focus({preventScroll:!0});return}X=!0,he();try{const G=await t.login({method:v?"sms":"password",account:Ut(v?L:C),...v?{smsCode:E.trim()}:{password:f},rememberMe:h});if(W)return;oe(),a(G)}catch(G){if(W)return;X=!1,Z=G instanceof Error?G.message:v?"验证码不正确或已过期":"账户或密码不正确",he(),qe()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{m||(n?.onOpenRegister?(oe(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(k=>{k.addEventListener("click",()=>{const G=k.dataset.mode;G&&g(G,!1)}),k.addEventListener("keydown",G=>{const se=v?"sms":"password",ce=hn.indexOf(se);G.key==="ArrowRight"?(G.preventDefault(),g(hn[(ce+1)%hn.length],!0)):G.key==="ArrowLeft"?(G.preventDefault(),g(hn[(ce-1+hn.length)%hn.length],!0)):G.key==="Home"?(G.preventDefault(),g(hn[0],!0)):G.key==="End"&&(G.preventDefault(),g(hn[hn.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",k=>{R("contact",k.currentTarget)}),pt(),En(e),Te=id(e),C.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const wl="请阅读并同意《隐私保护声明》和《使用条款》。",yn=["join","apply"],mo=1e3,Do=50,ci=60,yc=110,bs=new WeakMap;function Im(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(ps,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function _m(e){bs.get(e)?.()}function Pm(e,t,a){bs.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,c=null,d=null,w=null,u=a.initialJoinReceipt??null,r=a.initialApplyReceipt??null,m="",v=!1,j=null;const x=(a.inviteToken??"").trim(),C=!!(a.isInviteRoute||x),f=a.currentSession??null;let L=!1,E=null,h=null,_="",B="",Z="",X="",H=0,T=null,ee=0,fe="",te=!1,ie=!1,re=Rr(a.prefillCode??""),ge="",$e=!1,K=0,J="",M="",P="",D="",me="",ze=!1,Ke=!1,be="",ve=0,Ge=null,Te=0,W="",U="",ne="",Le="",Pe="",Ye="",oe="",Re="",le="",De=!1,qe="",Oe=0,$=null,z=0,he=null,R={},de="",Fe=!1;const tt=Jl(e);function at(S){S.key==="Escape"&&l&&(S.preventDefault(),mt())}function pt(){ve=0,Ge!==null&&(window.clearInterval(Ge),Ge=null)}function g(){Oe=0,$!==null&&(window.clearInterval($),$=null)}function V(){H=0,T!==null&&(window.clearInterval(T),T=null)}function k(){d?.(),d=null,w?.(),w=null}function G(){n=!0,j?.(),j=null,k(),tt.destroy(),pt(),g(),V(),he!==null&&(window.clearTimeout(he),he=null),document.removeEventListener("keydown",at),e.classList.remove("bare-login"),bs.get(e)===G&&bs.delete(e)}document.addEventListener("keydown",at),bs.set(e,G);function se(S){pt(),ve=S,Ge=window.setInterval(()=>{ve-=1,ve<=0&&pt();const N=e.querySelector('[data-act="jn-send-code"]');N&&(N.disabled=ve>0,N.textContent=ve>0?`${ve} 秒后重发`:be?"重新获取":"获取验证码")},1e3)}function ce(S){g(),Oe=S,$=window.setInterval(()=>{Oe-=1,Oe<=0&&g();const N=e.querySelector('[data-act="ap-send-code"]');N&&(N.disabled=Oe>0,N.textContent=Oe>0?`${Oe} 秒后重发`:qe?"重新获取":"获取验证码")},1e3)}function we(){const S=e.querySelector("#au-reg-ferr");if(S)if(de){S.hidden=!1;const N=S.querySelector('[data-role="ferr-text"]');N&&(N.textContent=de)}else S.hidden=!0}function _e(S){const N=e.querySelector(`.au-field[data-f="${S}"]`),A=e.querySelector(`#au-${S}`),xe=e.querySelector(`#au-${S}-err`),ke=R[S]??"";N?.classList.toggle("bad",!!ke),A?.setAttribute("aria-invalid",ke?"true":"false"),xe&&(xe.textContent=ke)}function nt(S,N){const A=e.querySelector("form[data-reg-form] fieldset"),xe=e.querySelector('form[data-reg-form] button[type="submit"]');A&&(A.disabled=Fe),xe&&(xe.disabled=Fe,xe.innerHTML=Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${o(S)}</span>`:`<span>${o(N)}</span>`)}function dt(S,N){tt.close(),i=N??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=S,Gt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function mt(){if(!l)return;l=null,c=null,k(),Gt();const S=i;i=null,S&&document.contains(S)&&S.focus({preventScroll:!0})}function ht(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Es}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Or()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function et(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Es}</button>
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
    `}function Gt(){const S=e.querySelector('[data-role="modal-host"]');if(S){if(k(),!l){S.innerHTML="";return}S.innerHTML=l==="contact"?od():l==="withdraw_confirm"?et():ht(),d=rd(S.querySelector(".au-account-dlg")),w=ld(S),S.querySelectorAll('[data-act="close-modal"]').forEach(N=>{N.addEventListener("click",()=>mt())}),S.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",N=>{N.target===N.currentTarget&&mt()}),S.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const N=c;c=null,l=null,k(),Gt(),N?.()}),S.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!u||!t.withdrawJoinApplication||v)){l=null,k(),Gt(),v=!0,de="",je();try{if(await t.withdrawJoinApplication(u.requestId,u.withdrawToken),n)return;v=!1,u=null,D="",be="",Te+=1,pt(),m="申请已撤回，修改信息并重新验证后即可再次提交。",je()}catch(N){if(n)return;v=!1,de=N instanceof Error?N.message:"暂时无法撤回申请，请稍后再试。",je()}}})}}function Dt(S,N,A,xe){return`
      <div class="au-field au-consent-field ${R[xe]?"bad":""}" data-f="${xe}">
        <div class="au-check au-consent-row">
          <input id="${S}" type="checkbox" name="${N}" aria-labelledby="${S}-text" aria-describedby="au-${xe}-err" ${A?"checked":""} aria-invalid="${R[xe]?"true":"false"}" />
          <span class="au-consent-text" id="${S}-text">
            <label class="au-consent-label" for="${S}">我已阅读并同意 PACOM </label>${Or()}
          </span>
        </div>
        <p class="au-err" id="au-${xe}-err" aria-live="polite">${o(R[xe]??"")}</p>
      </div>
    `}async function Xt(S){const N=S.replace(/\D/g,"");if(N.length!==9){ge="",$e=!1,gt();return}const A=++K;$e=!0,ge="",gt();try{const xe=await t.resolveInviteCode(N);if(n||A!==K)return;$e=!1,xe.valid&&xe.organizationName?(ge=xe.organizationName,delete R.jn_code):(ge="",R.jn_code=xe.message??"邀请码不正确或已失效，请向机构管理员确认。"),_e("jn_code"),gt()}catch(xe){if(n||A!==K)return;$e=!1,ge="",R.jn_code=xe instanceof Error?xe.message:"暂时无法核验邀请码，请稍后再试。",_e("jn_code"),gt()}}function gt(){const S=e.querySelector('[data-role="jn-code-match"]'),N=e.querySelector('[data-role="jn-nocode-wrap"]');S&&(ge?(S.hidden=!1,S.innerHTML=`${Pr}<span>目标机构：${o(ge)}</span>`):(S.hidden=!0,S.innerHTML="")),N&&(N.hidden=!!ge)}function St(){const S=`
      <span data-role="jn-nocode-wrap" ${ge?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,N=`
      <span data-role="jn-novcode-wrap" ${be?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${m?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${No}<span>${o(m)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${Fe?"disabled":""}>
          <div class="au-field ${R.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${S}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(re)}" aria-invalid="${R.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${ge?"":"hidden"}>
              ${ge?`${Pr}<span>目标机构：${o(ge)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(R.jn_code??"")}</p>
          </div>

          <div class="au-field ${R.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(J)}" aria-invalid="${R.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(R.jn_name??"")}</p>
          </div>

          <div class="au-field ${R.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(M)}" aria-invalid="${R.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(R.jn_dept??"")}</p>
          </div>

          <div class="au-field ${R.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(P)}" aria-invalid="${R.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ve>0?"disabled":""}>
                ${ve>0?`${ve} 秒后重发`:be?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(R.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${be?`验证码已发送至 ${o(be)}`:""}</p>
          </div>

          <div class="au-field ${R.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${N}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(D)}" aria-invalid="${R.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(R.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${R.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${zo("au-jn-pwd-info","设置密码说明",Dl)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${ze?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(me)}" aria-invalid="${R.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${ze?"隐藏密码":"显示密码"}">
                ${ze?Nn:On}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(R.jn_pwd??"")}</p>
          </div>

          ${Dt("au-jn_consent","jn_consent",Ke,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
            ${$n}
            <span data-role="ferr-text">${o(de)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function da(){const S=Tr(U),N=sn(le),A=N>=mo*.8?`${N} / ${mo}`:"",xe=`
      <span data-role="ap-novcode-wrap" ${qe?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${Fe?"disabled":""}>
          <div class="au-field ${R.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${zo("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(W)}" aria-invalid="${R.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(R.ap_org??"")}</p>
          </div>

          <div class="au-field ${R.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${U?"":"is-placeholder"}" aria-label="省份" aria-invalid="${R.ap_region?"true":"false"}">
                  <option value="" ${U?"":"selected"}>省份</option>
                  ${td.map(([ke])=>`<option value="${o(ke)}" ${U===ke?"selected":""}>${o(ke)}</option>`).join("")}
                </select>
                ${Dr}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ne?"":"is-placeholder"}" aria-label="城市" ${U?"":"disabled"} aria-invalid="${R.ap_region?"true":"false"}">
                  <option value="" ${ne?"":"selected"}>城市</option>
                  ${S.map(ke=>`<option value="${o(ke)}" ${ne===ke?"selected":""}>${o(ke)}</option>`).join("")}
                </select>
                ${Dr}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(R.ap_region??"")}</p>
          </div>

          <div class="au-field ${R.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(Le)}" aria-invalid="${R.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(R.ap_name??"")}</p>
          </div>

          <div class="au-field ${R.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(Pe)}" aria-invalid="${R.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(R.ap_dept??"")}</p>
          </div>

          <div class="au-field ${R.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${zo("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ye)}" aria-invalid="${R.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(R.ap_email??"")}</p>
          </div>

          <div class="au-field ${R.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(oe)}" aria-invalid="${R.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${Oe>0?"disabled":""}>
                ${Oe>0?`${Oe} 秒后重发`:qe?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(R.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${qe?`验证码已发送至 ${o(qe)}`:""}</p>
          </div>

          <div class="au-field ${R.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${xe}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Re)}" aria-invalid="${R.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(R.ap_sms??"")}</p>
          </div>

          <div class="au-field ${R.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${R.ap_overview?"true":"false"}">${o(le)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(R.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${A?"":"hidden"}>${o(A)}</p>
          </div>

          ${Dt("au-ap_consent","ap_consent",De,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
            ${$n}
            <span data-role="ferr-text">${o(de)}</span>
          </div>

          <button type="submit" class="au-primary" ${Fe?"disabled":""}>
            ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Ot(){const S=ui(P);if(S){R.jn_account=S,_e("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete R.jn_account,_e("jn_account");const N=Ut(P),A=++Te,xe=e.querySelector('[data-act="jn-send-code"]');xe&&(xe.disabled=!0,xe.textContent="发送中…");try{const ke=await t.sendVerificationCode({target:N,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||A!==Te||Ut(P)!==N)return;be=ke.maskedTarget||Tn(N);const Ve=e.querySelector("#au-jn_account-hint");Ve&&(Ve.textContent=`验证码已发送至 ${be}`);const Ze=e.querySelector('[data-role="jn-novcode-wrap"]');Ze&&(Ze.hidden=!1),se(ke.cooldownSeconds||60),xe&&(xe.disabled=!0,xe.textContent=`${ve} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(ke){if(n||A!==Te||Ut(P)!==N)return;xe&&(xe.disabled=!1,xe.textContent=be?"重新获取":"获取验证码"),de=ke instanceof Error?ke.message:"暂时无法发送验证码，请稍后再试。",we()}}async function ja(){const S=wn(oe);if(S){R.ap_phone=S,_e("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete R.ap_phone,_e("ap_phone");const N=Ut(oe),A=++z,xe=e.querySelector('[data-act="ap-send-code"]');xe&&(xe.disabled=!0,xe.textContent="发送中…");try{const ke=await t.sendVerificationCode({target:N,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||A!==z||Ut(oe)!==N)return;qe=ke.maskedTarget||Tn(N);const Ve=e.querySelector("#au-ap_phone-hint");Ve&&(Ve.textContent=`验证码已发送至 ${qe}`);const Ze=e.querySelector('[data-role="ap-novcode-wrap"]');Ze&&(Ze.hidden=!1),ce(ke.cooldownSeconds||60),xe&&(xe.disabled=!0,xe.textContent=`${Oe} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(ke){if(n||A!==z||Ut(oe)!==N)return;xe&&(xe.disabled=!1,xe.textContent=qe?"重新获取":"获取验证码"),de=ke instanceof Error?ke.message:"暂时无法发送验证码，请稍后再试。",we()}}function zt(S){const N=S.querySelector("#au-jn_code"),A=S.querySelector("#au-jn_name"),xe=S.querySelector("#au-jn_dept"),ke=S.querySelector("#au-jn_account"),Ve=S.querySelector("#au-jn_vcode"),Ze=S.querySelector("#au-jn_pwd"),Xe=S.querySelector("#au-jn_consent");N?.addEventListener("input",()=>{re=Rr(N.value),N.value=re,(R.jn_code||de)&&(delete R.jn_code,de="",_e("jn_code"),we()),Xt(re)}),A?.addEventListener("input",()=>{J=A.value,(R.jn_name||de)&&(delete R.jn_name,de="",_e("jn_name"),we())}),xe?.addEventListener("input",()=>{M=xe.value,R.jn_dept&&(delete R.jn_dept,_e("jn_dept"))}),ke?.addEventListener("input",()=>{if(P=ke.value,Te+=1,be||ve>0){be="",pt();const xt=S.querySelector("#au-jn_account-hint");xt&&(xt.textContent="");const rt=S.querySelector('[data-role="jn-novcode-wrap"]');rt&&(rt.hidden=!0),tt.close();const Je=S.querySelector('[data-act="jn-send-code"]');Je&&(Je.disabled=!1,Je.textContent="获取验证码")}(R.jn_account||de)&&(delete R.jn_account,de="",_e("jn_account"),we())}),Ve?.addEventListener("input",()=>{D=Ve.value.replace(/\D/g,"").slice(0,6),Ve.value=D,(R.jn_vcode||de)&&(delete R.jn_vcode,de="",_e("jn_vcode"),we())}),Ze?.addEventListener("input",()=>{me=Ze.value,(R.jn_pwd||de)&&(delete R.jn_pwd,de="",_e("jn_pwd"),we())}),Xe?.addEventListener("change",()=>{Ke=Xe.checked,Ke&&R.jn_consent&&(delete R.jn_consent,_e("jn_consent"))}),S.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",xt=>{ze=!ze;const rt=xt.currentTarget;if(Ze){const Je=Ze.selectionStart,We=Ze.selectionEnd;Ze.type=ze?"text":"password",Ze.focus({preventScroll:!0}),Je!==null&&We!==null&&Ze.setSelectionRange(Je,We)}rt.setAttribute("aria-label",ze?"隐藏密码":"显示密码"),rt.innerHTML=ze?Nn:On}),S.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",xt=>{const rt=ui(P);if(rt){R.jn_account=rt,_e("jn_account"),ke?.focus({preventScroll:!0});return}if(!Ke){c=()=>{Ke=!0,Xe&&(Xe.checked=!0),delete R.jn_consent,_e("jn_consent"),Ot()},dt("consent_ask",xt.currentTarget);return}Ot()}),S.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async xt=>{if(xt.preventDefault(),Fe)return;R={},de="",m&&(m="",S.querySelector('[data-role="jn-form-notice"]')?.remove());const rt=re.replace(/\D/g,"");if(rt.length!==9)R.jn_code="请输入 9 位机构邀请码";else if(!ge){const Qe=++K;$e=!0;try{const jt=await t.resolveInviteCode(rt);if(n||Qe!==K)return;$e=!1,jt.valid&&jt.organizationName?(ge=jt.organizationName,gt()):R.jn_code=jt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(jt){if(n||Qe!==K)return;$e=!1,R.jn_code=jt instanceof Error?jt.message:"暂时无法核验邀请码，请稍后再试。"}}J.trim()?sn(J.trim())>Do&&(R.jn_name=`姓名不超过 ${Do} 个字`):R.jn_name="请输入姓名",sn(M.trim())>ci&&(R.jn_dept=`部门 / 职务不超过 ${ci} 个字`);const Je=ui(P);Je&&(R.jn_account=Je),/^\d{6}$/.test(D.trim())||(R.jn_vcode="请输入 6 位验证码");const We=Bl(me);We&&(R.jn_pwd=We),Ke||(R.jn_consent=wl);for(const Qe of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])_e(Qe);if(we(),Object.keys(R).length>0){const Qe=Object.keys(R)[0];S.querySelector(`#au-${Qe}`)?.focus({preventScroll:!0});return}Fe=!0,nt("正在提交…","注册并申请加入");try{if(u=await t.registerAndJoin({inviteCode:rt,displayName:J.trim(),departmentTitle:M.trim()||void 0,account:Ut(P),verificationCode:D.trim(),password:me,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,je()}catch(Qe){if(n)return;Fe=!1,de=Qe instanceof Error?Qe.message:"暂时无法提交申请，请稍后再试。",nt("正在提交…","注册并申请加入"),we()}})}function Ca(S){sd(S);const N=S.querySelector("#au-ap_org"),A=S.querySelector("#au-ap_prov"),xe=S.querySelector("#au-ap_city"),ke=S.querySelector("#au-ap_name"),Ve=S.querySelector("#au-ap_dept"),Ze=S.querySelector("#au-ap_email"),Xe=S.querySelector("#au-ap_phone"),xt=S.querySelector("#au-ap_sms"),rt=S.querySelector("#au-ap_overview"),Je=S.querySelector("#au-ap_overview-count"),We=S.querySelector("#au-ap_consent");N?.addEventListener("input",()=>{W=N.value,(R.ap_org||de)&&(delete R.ap_org,de="",_e("ap_org"),we())}),A?.addEventListener("change",()=>{U=A.value,A.classList.toggle("is-placeholder",!U);const Qe=Tr(U);ne=Qe.length===1?Qe[0]:"",xe&&(xe.disabled=!U,xe.innerHTML=`<option value="" ${ne?"":"selected"}>城市</option>`+Qe.map(jt=>`<option value="${o(jt)}" ${ne===jt?"selected":""}>${o(jt)}</option>`).join(""),xe.classList.toggle("is-placeholder",!ne)),U&&ne&&R.ap_region&&(delete R.ap_region,_e("ap_region"))}),xe?.addEventListener("change",()=>{ne=xe.value,xe.classList.toggle("is-placeholder",!ne),U&&ne&&R.ap_region&&(delete R.ap_region,_e("ap_region"))}),ke?.addEventListener("input",()=>{Le=ke.value,(R.ap_name||de)&&(delete R.ap_name,de="",_e("ap_name"),we())}),Ve?.addEventListener("input",()=>{Pe=Ve.value,R.ap_dept&&(delete R.ap_dept,_e("ap_dept"))}),Ze?.addEventListener("input",()=>{Ye=Ze.value,(R.ap_email||de)&&(delete R.ap_email,de="",_e("ap_email"),we())}),Xe?.addEventListener("input",()=>{if(oe=Xe.value,z+=1,qe||Oe>0){qe="",g();const Qe=S.querySelector("#au-ap_phone-hint");Qe&&(Qe.textContent="");const jt=S.querySelector('[data-role="ap-novcode-wrap"]');jt&&(jt.hidden=!0),tt.close();const Pt=S.querySelector('[data-act="ap-send-code"]');Pt&&(Pt.disabled=!1,Pt.textContent="获取验证码")}(R.ap_phone||de)&&(delete R.ap_phone,de="",_e("ap_phone"),we())}),xt?.addEventListener("input",()=>{Re=xt.value.replace(/\D/g,"").slice(0,6),xt.value=Re,(R.ap_sms||de)&&(delete R.ap_sms,de="",_e("ap_sms"),we())}),rt?.addEventListener("input",()=>{le=rt.value;const Qe=sn(le);Je&&(Qe>=mo*.8?(Je.textContent=`${Qe} / ${mo}`,Je.hidden=!1):Je.hidden=!0),R.ap_overview&&Qe<=mo&&(delete R.ap_overview,_e("ap_overview"))}),We?.addEventListener("change",()=>{De=We.checked,De&&R.ap_consent&&(delete R.ap_consent,_e("ap_consent"))}),S.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Qe=>{const jt=wn(oe);if(jt){R.ap_phone=jt,_e("ap_phone"),Xe?.focus({preventScroll:!0});return}if(!De){c=()=>{De=!0,We&&(We.checked=!0),delete R.ap_consent,_e("ap_consent"),ja()},dt("consent_ask",Qe.currentTarget);return}ja()}),S.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Qe=>{if(Qe.preventDefault(),Fe)return;R={},de="",W.trim()?sn(W.trim())>yc&&(R.ap_org=`机构名称不超过 ${yc} 个字`):R.ap_org="请输入机构名称",(!U||!ne)&&(R.ap_region="请选择所在地区"),Le.trim()?sn(Le.trim())>Do&&(R.ap_name=`姓名不超过 ${Do} 个字`):R.ap_name="请输入姓名",sn(Pe.trim())>ci&&(R.ap_dept=`部门 / 职务不超过 ${ci} 个字`),Uo(Ye)||(R.ap_email="请输入有效的电子邮箱");const jt=wn(oe);jt&&(R.ap_phone=jt),/^\d{6}$/.test(Re.trim())||(R.ap_sms="请输入 6 位短信验证码"),sn(le)>mo&&(R.ap_overview=`项目概况不超过 ${mo} 个字`),De||(R.ap_consent=wl);for(const Pt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])_e(Pt);if(we(),Object.keys(R).length>0){const Pt=Object.keys(R)[0],Jt=Pt==="ap_region"?U?"au-ap_city":"au-ap_prov":`au-${Pt}`;S.querySelector(`#${Jt}`)?.focus({preventScroll:!0});return}Fe=!0,nt("正在提交…","提交开通申请");try{if(r=await t.submitOrgApplication({organizationName:W.trim(),province:U,city:ne,contactName:Le.trim(),departmentTitle:Pe.trim()||void 0,email:Ut(Ye),phone:Ut(oe),smsCode:Re.trim(),projectOverview:le.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;Fe=!1,je()}catch(Pt){if(n)return;Fe=!1,de=Pt instanceof Error?Pt.message:"暂时无法提交开通申请，请稍后再试。",nt("正在提交…","提交开通申请"),we()}})}function Ia(){tt.close();const S=e.querySelector('[data-role="reg-body-host"]');if(!S)return;S.setAttribute("aria-labelledby","au-tab-"+s);const N=s==="join"?"register-join":"org-application",A=t.authCapabilities.has(N)?"":`<div class="au-notice-soft au-form-notice" role="status">${No}<span>${gi[N]}</span></div>`;s==="join"?(S.innerHTML=A+St(),zt(S)):(S.innerHTML=A+da(),Ca(S))}function wa(S,N=!1){s===S||Fe||(s=S,R={},de="",m="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(A=>{const xe=A.dataset.tab===S;A.setAttribute("aria-selected",String(xe)),A.tabIndex=xe?0:-1,xe&&N&&A.focus({preventScroll:!0})}),En(e),Ia(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Ea(){if(r)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(r.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(r.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${ws}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(r.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(r.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const S=u;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(S.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(S.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(S.requestId)}" aria-label="复制申请单号" title="复制申请单号">${ws}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(S.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(S.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
          ${$n}
          <span data-role="ferr-text">${o(de)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${v?"disabled":""}>${v?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function ma(S){V(),H=S,T=window.setInterval(()=>{H-=1,H<=0&&V();const N=e.querySelector('[data-act="iv-send-sec"]');N&&(N.disabled=H>0,N.textContent=H>0?`${H} 秒后重发`:X?"重新获取":"获取验证码")},1e3)}function za(S){return S.requiredSecondaryChannel!==void 0?S.requiredSecondaryChannel:Nd(S.kind,S.role,S.targetChannel)}function Rt(S){return Ut(S).toLowerCase().replace(/[\s\-()]/g,"")}function ia(S,N){if(!S)return!1;const A=Rt(N.targetValue);if(!A)return!1;const xe=N.targetChannel==="email"?S.email:S.phone;return!!xe&&Rt(xe)===A}async function Ht(S){const N=S==="phone"?wn(B):Uo(B)?"":"请输入有效的电子邮箱";if(N){R.iv_sec=N,_e("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete R.iv_sec,_e("iv_sec");const A=Ut(B),xe=++ee,ke=e.querySelector('[data-act="iv-send-sec"]');ke&&(ke.disabled=!0,ke.textContent="发送中…");try{const Ve=await t.sendVerificationCode({target:A,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||xe!==ee||Ut(B)!==A)return;X=Ve.maskedTarget||Tn(A);const Ze=e.querySelector("#au-iv_sec-hint");Ze&&(Ze.textContent=`验证码已发送至 ${X}`);const Xe=e.querySelector('[data-role="iv-novcode-wrap"]');Xe&&(Xe.hidden=!1),ma(Ve.cooldownSeconds||60),ke&&(ke.disabled=!0,ke.textContent=`${H} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Ve){if(n||xe!==ee||Ut(B)!==A)return;ke&&(ke.disabled=!1,ke.textContent=X?"重新获取":"获取验证码"),de=Ve instanceof Error?Ve.message:"暂时无法发送验证码，请稍后再试。",we()}}function yo(){if(L)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(E&&E.status==="accepted"){const Je=E.kind==="owner",We=Je?"机构已完成开通":"邀请已被接受",Qe=f?`该${Je?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(E.organizationName)}</b>。`:`该${Je?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(E.organizationName)}</b>。`;return{title:`${We} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${We}</h1>
          <p class="au-lead">${Qe}</p>
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"进入工作区":"前往登录"}</span></button>
        `}}if(h||!E||E.status!=="pending"){const Je=E?.kind==="owner",We=E?.organizationName?o(E.organizationName):"",Qe=E?.inviterName?o(E.inviterName):"机构管理员";let jt="邀请链接已失效",Pt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return h==="unavailable"?(jt="暂时无法核验邀请",Pt=o(gi.invitation)):h==="temporary"?(jt="暂时无法核验链接",Pt="暂时无法读取邀请信息，请稍后重试。"):E?.status==="expired"?(jt=Je?"开通链接已过期":"邀请链接已过期",Pt=Je?`开通${We?`<b>${We}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${We?`<b>${We}</b>的`:""}邀请链接已过期，请联系${Qe}重新发送。`):E?.status==="revoked"&&(jt=Je?"开通链接已撤销":"邀请已撤销",Pt=Je?`开通${We?`<b>${We}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${We?`<b>${We}</b>的`:""}邀请已被撤销，如需加入请联系${Qe}重新发送。`),{title:`${jt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${jt}</h1>
          <p class="au-lead">${Pt}</p>
          ${h==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"返回工作区":"返回登录"}</span></button>
        `}}const S=E,N=S.kind==="owner",A=N?"开通机构":"加入机构",xe=S.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",ke=S.targetChannel==="phone"?zr(S.targetValue):S.targetValue;if(f){if(ia(f,S)){const jt=N?`<b>${o(S.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`:`${o(S.inviterName||"机构管理员")}邀请你以${o(S.roleLabel||"成员")}身份加入<b>${o(S.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`;return{title:`${A} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${A}</h1>
            <p class="au-lead">${jt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(S.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(S.roleLabel||(N?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(f.displayName)} ｜ ${o(ke)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
              ${$n}
              <span data-role="ferr-text">${o(de)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Fe?"disabled":""}>
              ${Fe?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${N?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Je=Tn(S.targetValue),We=f.email||(f.phone?zr(f.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${N?`该开通链接面向 <b>${o(Je)}</b> 开通${o(S.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(Je)}</b> 加入${o(S.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(f.displayName)}${We?` ｜ ${o(We)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(Je)}</span></div>
          </div>
          <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
            ${$n}<span data-role="ferr-text">${o(de)}</span>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account" ${Fe?"disabled":""}><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(S.accountExists){const Je=N?`<b>${o(S.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`:`${o(S.inviterName||"机构管理员")}邀请你以${o(S.roleLabel||"成员")}身份加入<b>${o(S.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`;return{title:`${A} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${A}</h1>
          <p class="au-lead">${Je}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(S.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(S.roleLabel||(N?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(ke)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${N?"登录并开通":"登录并加入"}</span></button>
        `}}const Ve=N?`<b>${o(S.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`:`${o(S.inviterName||"机构管理员")}邀请你以${o(S.roleLabel||"成员")}身份加入<b>${o(S.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(S.expiresAt)}</span>`,Ze=N?"完成开通":"注册并加入",Xe=za(S),xt=N?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${Br}<span>已核验</span></span>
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
            <span class="au-lab-t">${xe}</span>
            <span class="au-lab-status">${Br}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(ke)}</span>
          </div>
        </div>`,rt=Xe?(()=>{const Je=Xe==="phone",We=Je?"手机号码":"电子邮箱",Qe=Je?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",jt=Je?"短信验证码":"邮件验证码",Pt=Je?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${R.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${We}</label>
                  ${zo("au-iv-sec-info",`${We}说明`,[Qe])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Je?"tel":"email"}" inputmode="${Je?"tel":"email"}" autocomplete="${Je?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(B)}" aria-invalid="${R.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${H>0?"disabled":""}>
                  ${H>0?`${H} 秒后重发`:X?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(R.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${X?`验证码已发送至 ${o(X)}`:""}</p>
            </div>

            <div class="au-field ${R.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${jt}</label>
                <span data-role="iv-novcode-wrap" ${X?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${Pt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Z)}" aria-invalid="${R.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(R.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${A} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${A}</h1>
        <p class="au-lead">${Ve}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Fe?"disabled":""}>
            ${xt}

            <div class="au-field ${R.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(_)}" aria-invalid="${R.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(R.iv_name??"")}</p>
            </div>

            ${rt}

            <div class="au-field ${R.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${zo("au-iv-pwd-info","设置密码说明",Dl)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${te?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(fe)}" aria-invalid="${R.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${te?"隐藏密码":"显示密码"}">
                  ${te?Nn:On}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(R.iv_pwd??"")}</p>
            </div>

            ${Dt("au-iv_consent","iv_consent",ie,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${de?"":"hidden"}>
              ${$n}
              <span data-role="ferr-text">${o(de)}</span>
            </div>

            <button type="submit" class="au-primary" ${Fe?"disabled":""}>
              ${Fe?`<span class="au-spinner" aria-hidden="true"></span><span>${N?"正在开通…":"正在提交…"}</span>`:`<span>${Ze}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function pn(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{O(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",rt=>{if(Fe||n)return;Fe=!0,rt.currentTarget.disabled=!0;const Je=e.querySelector('[data-act="iv-switch-account"]');Je&&(Je.disabled=!0),G(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!E)return;const rt=`#invite?token=${encodeURIComponent(E.token)}`,Je=E.kind==="owner"?`登录后即可开通${E.organizationName}`:`登录后即可加入${E.organizationName}`;G(),a.onGoLoginForInvite?a.onGoLoginForInvite(E.targetValue,Je,rt):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",async rt=>{if(Fe||n||!E)return;const Je=`#invite?token=${encodeURIComponent(E.token)}`,Qe=`请使用 ${Tn(E.targetValue)} 登录以${E.kind==="owner"?"开通机构":"接受邀请"}`;if(!a.onSwitchAccountForInvite){G(),a.onBackToLogin();return}const jt=rt.currentTarget,Pt=e.querySelector('[data-act="iv-back-ws"]');Fe=jt.disabled=!0,Pt&&(Pt.disabled=!0),de="",we();try{await a.onSwitchAccountForInvite(Je,Qe)}catch{n||(de="未能确认当前账户已退出，请重试。",we())}finally{Fe=!1,n||(jt.disabled=!1,Pt&&(Pt.disabled=!1),jt.focus({preventScroll:!0}))}}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Fe||!E)){Fe=!0,de="",je();try{const rt=await t.acceptInvitation({token:E.token});if(n)return;G(),a.onAuthenticated(rt)}catch(rt){if(n)return;Fe=!1,de=rt instanceof Error?rt.message:"暂时无法确认加入，请稍后再试。",je()}}});const S=e.querySelector('form[data-reg-form="invite"]');if(!S||!E)return;const N=e.querySelector("#au-iv_name"),A=e.querySelector("#au-iv_sec"),xe=e.querySelector("#au-iv_seccode"),ke=e.querySelector("#au-iv_pwd"),Ve=e.querySelector("#au-iv_consent"),Ze=E.kind==="owner",Xe=Ze?"完成开通":"注册并加入",xt=za(E);N?.addEventListener("input",()=>{_=N.value,(R.iv_name||de)&&(delete R.iv_name,de="",_e("iv_name"),we())}),A?.addEventListener("input",()=>{if(B=A.value,ee+=1,X||H>0){X="",V();const rt=e.querySelector("#au-iv_sec-hint");rt&&(rt.textContent="");const Je=e.querySelector('[data-role="iv-novcode-wrap"]');Je&&(Je.hidden=!0),tt.close();const We=e.querySelector('[data-act="iv-send-sec"]');We&&(We.disabled=!1,We.textContent="获取验证码")}(R.iv_sec||de)&&(delete R.iv_sec,de="",_e("iv_sec"),we())}),xe?.addEventListener("input",()=>{Z=xe.value.replace(/\D/g,"").slice(0,6),xe.value=Z,(R.iv_seccode||de)&&(delete R.iv_seccode,de="",_e("iv_seccode"),we())}),ke?.addEventListener("input",()=>{fe=ke.value,(R.iv_pwd||de)&&(delete R.iv_pwd,de="",_e("iv_pwd"),we())}),Ve?.addEventListener("change",()=>{ie=Ve.checked,ie&&R.iv_consent&&(delete R.iv_consent,_e("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",rt=>{if(!xt)return;const Je=xt==="phone"?wn(B):Uo(B)?"":"请输入有效的电子邮箱";if(Je){R.iv_sec=Je,_e("iv_sec"),A?.focus({preventScroll:!0});return}if(!ie){c=()=>{ie=!0,Ve&&(Ve.checked=!0),delete R.iv_consent,_e("iv_consent"),Ht(xt)},dt("consent_ask",rt.currentTarget);return}Ht(xt)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",rt=>{te=!te;const Je=rt.currentTarget;if(ke){const We=ke.selectionStart,Qe=ke.selectionEnd;ke.type=te?"text":"password",ke.focus({preventScroll:!0}),We!==null&&Qe!==null&&ke.setSelectionRange(We,Qe)}Je.setAttribute("aria-label",te?"隐藏密码":"显示密码"),Je.innerHTML=te?Nn:On}),S.addEventListener("submit",async rt=>{if(rt.preventDefault(),Fe||!E)return;if(R={},de="",_.trim()?sn(_.trim())>Do&&(R.iv_name=`姓名不超过 ${Do} 个字`):R.iv_name="请输入姓名",xt){const Qe=xt==="phone"?wn(B):Uo(B)?"":"请输入有效的电子邮箱";Qe&&(R.iv_sec=Qe),/^\d{6}$/.test(Z.trim())||(R.iv_seccode=xt==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Je=Bl(fe);Je&&(R.iv_pwd=Je),ie||(R.iv_consent=wl);const We=xt?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Qe of We)_e(Qe);if(we(),Object.keys(R).length>0){const Qe=Object.keys(R)[0];e.querySelector(`#au-${Qe}`)?.focus({preventScroll:!0});return}Fe=!0,nt(Ze?"正在开通…":"正在提交…",Xe);try{const Qe=await t.acceptInvitation({token:E.token,displayName:_.trim(),password:fe,consentAcceptedAt:new Date().toISOString(),...xt?{secondaryContact:Ut(B),secondaryVerificationCode:Z.trim()}:{}});if(n)return;G(),a.onAuthenticated(Qe)}catch(Qe){if(n)return;Fe=!1,de=Qe instanceof Error?Qe.message:"暂时无法完成激活，请稍后再试。",nt(Ze?"正在开通…":"正在提交…",Xe),we()}})}function pe(S){S.querySelectorAll('[data-act="back-login"]').forEach(N=>{N.addEventListener("click",()=>{G(),a.onBackToLogin()})})}function Be(S){return`<div class="au-logo">${Qc}</div>${S}`}function je(){j?.(),j=null,tt.close();let S="";if(u||r){const N=Ea();document.title=N.title,S=N.bodyHtml}else if(C){const N=yo();document.title=N.title,S=N.bodyHtml}else document.title="注册 ｜ PACOM Station",S=`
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
            <main class="au-group">${Be(S)}</main>
          </div>
          ${nd()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,pe(e),e.querySelectorAll('[data-act="open-contact"]').forEach(N=>{N.addEventListener("click",A=>{dt("contact",A.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",N=>{!u||!t.withdrawJoinApplication||v||dt("withdraw_confirm",N.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(N=>{N.addEventListener("click",()=>{const A=N.dataset.copyVal??"";A&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(A).catch(()=>{}),N.classList.add("is-copied"),N.setAttribute("aria-label","已复制申请单号"),N.innerHTML=ed,he!==null&&window.clearTimeout(he),he=window.setTimeout(()=>{he=null,N.classList.remove("is-copied"),N.setAttribute("aria-label","复制申请单号"),N.innerHTML=ws},1800))})}),!u&&!r&&!C?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(N=>{N.addEventListener("click",()=>{const A=N.dataset.tab;A&&wa(A,!1)}),N.addEventListener("keydown",A=>{const xe=yn.indexOf(s);A.key==="ArrowRight"?(A.preventDefault(),wa(yn[(xe+1)%yn.length],!0)):A.key==="ArrowLeft"?(A.preventDefault(),wa(yn[(xe-1+yn.length)%yn.length],!0)):A.key==="Home"?(A.preventDefault(),wa(yn[0],!0)):A.key==="End"&&(A.preventDefault(),wa(yn[yn.length-1],!0))})}),Ia(),En(e)):C&&!L&&pn(),j=id(e)}function Ie(){const S=e.querySelector("main.au-group");if(!S)return;const N=yo();document.title=N.title,S.innerHTML=Be(N.bodyHtml),pe(S),L||pn()}async function O(S=!1){if(!(n||L)){L=!0,E=null,h=null,S?Ie():je();try{const N=await t.getInvitationPreview(x);if(n)return;Im(N,x)?(E=N,_=N.prefillName??""):h="temporary"}catch(N){if(n)return;if(!t.authCapabilities.has("invitation"))h="unavailable";else{const A=N&&typeof N=="object"&&"status"in N?N.status:void 0,xe=N&&typeof N=="object"&&"code"in N?N.code:void 0;h=A===410||A===404&&xe==="NOT_FOUND"?"invalid":"temporary"}}if(L=!1,Ie(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!f&&E?.status==="pending"&&!E.accountExists){const N=za(E),A=_.trim()?N?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(A)?.focus({preventScroll:!0})}else if(S){const N=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");N?.tagName==="H1"&&(N.tabIndex=-1),N?.focus({preventScroll:!0})}}}}C&&x&&!u&&!r?O():(je(),!C&&!u&&!r&&re.replace(/\D/g,"").length===9&&(Xt(re),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Dm(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Bm(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{gi as A,Vd as F,Ud as P,Gd as a,Rl as b,rn as c,Dm as d,qm as e,Ra as f,Mm as g,ga as h,_t as i,_m as j,Fm as k,Am as l,Pm as m,kr as n,Ce as o,Bm as p,Lm as q,wc as r,Da as s,Wd as t,Cm as u,ba as w};
