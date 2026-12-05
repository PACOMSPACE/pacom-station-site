import{P as nr,j as pl,R as Eo,k as uc,n as Rn,e as uo,h as mc,B as Qt,l as fc,M as Fo,z as gc,a as hi,b as vc,g as bc}from"./contracts-noidinfs.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();function rn(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function or(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Ia(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function Fa(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function Ti(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(Fa(a,e,t).map(w=>w.id)),p=n.filter(w=>w.floorId===e&&(!l||i.has(w.deviceId))),v=new Set(p.map(w=>w.id));return{alarms:p,orders:s.filter(w=>w.floorId===e&&(!l||(w.deviceId?i.has(w.deviceId):!!(w.alarmId&&v.has(w.alarmId)))))}}function hc(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function tn(e,t){const a=e.projects.filter(w=>t.allowedProjectIds.includes(w.id)),n=new Set(a.map(w=>w.id)),s=e.buildings.filter(w=>n.has(w.projectId)&&t.allowedBuildingIds.includes(w.id)),l=new Set(s.map(w=>w.id)),i=e.floors.filter(w=>l.has(w.buildingId)&&t.allowedFloorIds.includes(w.id)),p=new Set(i.map(w=>w.id)),v=e.zones.filter(w=>p.has(w.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(w.id)));return{projects:a,buildings:s,floors:i,zones:v,...e.projectSpaces?{projectSpaces:hc(e,t)}:{}}}const ks={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},yc="密码登录尚未接通。",$c=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function wc(e){const t=$c.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Sc=new Set(nr.filter(e=>e!=="password-username"));function Np(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Sc;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(nr.filter(n=>a.has(n)))}let yi;function Up(e){yi=e}const na={get persistent(){return yi?.persistent??globalThis.localStorage},get tab(){return yi?.tab??globalThis.sessionStorage}};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ai(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const _o=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Ro(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function $i(e,t){const a=_o(e.names.at(-1));if(a===t)return!0;const n=Ro(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Ro(a))}function xc(e,t){const a=e.names.slice(0,-1).map(_o);function n(l){let i=t;for(const p of l){if(!i.startsWith(p))return!1;i=i.slice(p.length).replace(/^\//,"")}return $i(e,i)}function s(l){let i=t;for(const p of[...l].reverse()){if(!i.endsWith(p))return!1;i=i.slice(0,-p.length).replace(/\/$/,"")}return $i(e,i)}return a.some((l,i)=>{const p=a.slice(i);return n(p)||s(p)})}function kc(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Ro(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function Ic(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(w=>$i(w,n));if(s.length)return s;const l=e.filter(w=>xc(w,n));if(l.length)return l;const i=a.join(""),p=w=>_o(w.names.at(-1)),v=e.some(w=>w.level==="floor")?kc(a):[];return e.filter(w=>{const r=p(w),d=w.names.slice(0,-1).map(_o),y=d.join("");function E(j){const x=j.indexOf(d[0]??""),f=d[1];return x>=0&&f?j.every((h,F)=>F===x||(/^\d+$/.test(h)?f===h:f.includes(h))):j.every(h=>/^\d+$/.test(h)?d.includes(h):y.includes(h))}if(a.includes(r)&&E(a.filter(j=>j!==r)))return!0;if(v.length){if(w.level==="floor")return v.some(j=>(w.floorNumber===j.number||Ro(r)===j.number)&&E(j.parents));if(Ro(i)!==void 0)return!1}const b=_o(w.place??"");return r.includes(i)||b&&b.includes(i)?!0:a.length>1&&a.some(j=>r.includes(j)||b.includes(j))&&a.every(j=>r.includes(j)||y.includes(j)||b.includes(j))})}const jc={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Ec(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Le(e,t=16,a=""){const n=Ec(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${jc[e]}</svg>`}const _s="pacom.web.spaceScope.v1";function Lc(){try{if(na.tab){const e=na.tab.getItem(_s);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let Is;function an(){return Is??=Lc()}function ya(e){Is=e;try{na.tab&&na.tab.setItem(_s,JSON.stringify(e))}catch{}return Is}function Cc(){try{return!!na.tab.getItem(_s)}catch{return!1}}function ul(){Is={level:"all-projects"};try{na.tab&&na.tab.removeItem(_s)}catch{}}function Pi(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ia(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function qc(e){const t=tn(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(x=>({key:"project:"+x.id,names:[x.name],level:"project",place:[x.province,x.city,x.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(x=>[x.id,x.name])),l=new Map(t.buildings.map(x=>[x.id,{key:["building",x.projectId,x.id].join(":"),names:[s.get(x.projectId),x.name],parent:"project:"+x.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),p=a==="floor"?[...t.floors].sort((x,f)=>+(f.kind==="roof")-+(x.kind==="roof")||Number(ai(f))-Number(ai(x))).map(x=>{const f=l.get(x.buildingId);return{key:"floor:"+f.key.slice(9)+":"+x.id,names:[...f.names,x.name],parent:f.key,level:"floor",floorNumber:ai(x),alarm:i.has(x.id)}}):[],v={key:"all",level:"all",names:["全部项目"]},w=[],r=new Map;if(e.includeProjectSpaces&&a!=="project")for(const x of t.projectSpaces??[]){const f="space:"+x.id,h=[s.get(x.projectId),x.name];w.push({key:f,names:h,parent:"project:"+x.projectId,level:"building"}),r.set(f,{projectId:x.projectId,id:x.id});for(const F of x.kind==="shared-underground"?x.floors:[]){const g="space-floor:"+F.id;w.push({key:g,names:[...h,F.name],parent:f,level:"floor",floorNumber:String(F.level)}),r.set(g,{projectId:x.projectId,id:x.id,floorId:F.id})}}const d=[v,...n,...a==="project"?[]:l.values(),...p,...w],y=new Map(d.map(x=>[x.key,x])),E=new Map;for(const x of d){if(!x.parent)continue;const f=E.get(x.parent);f?f.push(x):E.set(x.parent,[x])}const b=e.scope??an();let j=ia(b);return a==="project"&&b.level!=="all-projects"&&(j="project:"+b.projectId),a==="building"&&b.level==="floor"&&(j=["building",b.projectId,b.buildingId].join(":")),{choices:d,byKey:y,children:E,spaceTargets:r,roots:[v,...n],selected:y.get(j)??v,granularity:a,projectCount:n.length}}function ni({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function sr(e,t){const a=d=>d.names.at(-1);function n(d,y=""){const E=d.key===e.selected.key,b=e.children.has(d.key),j=d.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",x=b?`<span class="pacom-space-chevron" aria-hidden="true">${Le("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${E?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(d.key)}" aria-current="${E}" tabindex="-1"${b?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(d))}${j}</span>${y?"<small>"+o(y)+"</small>":""}</span>${x}
    </button></div>`}function s(d,y,E){const b=E?o(a(E)):"项目",j=d==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回楼宇列表">${Le("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${d}" data-pane-path="${o(E?.key??"root")}" ${t.column===d?"data-shown":""}>
      <div class="pacom-space-pop-label">${j}<span role="heading" aria-level="2">${b}</span></div>${y.map(x=>n(x)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let p,v=!0;if(t.query.trim()){const d=Ic(e.choices,t.query),y={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},E=d[0]?.level,b=d.length&&d.every(f=>e.spaceTargets.has(f.key)&&f.level==="building")?"项目直属空间":E&&d.every(f=>f.level===E)?y[E]:"搜索结果",j=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";p=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${d.length?b+" "+d.length:j}</div>
      ${d.map(f=>n(f,f.names.slice(0,-1).join(" / ")||(f.place&&!a(f).includes(t.query.trim())?f.place:""))).join("")}</div>`;const x=e.byKey.get(t.searchRoot??"");if(!x)return p;v=x.level==="project"}else p=s("project",e.roots);if(!l||!e.children.has(l.key))return p;const w=v?s("building",e.children.get(l.key),l):"",r=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return p+w+r}function Ac(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((p,v)=>v<n.length-1?`<span class="pacom-path-muted">${o(p)}</span>`:o(p)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${Le("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Le("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Le("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${sr(t,a)}</div></div>`:""}
    </div>`}function go(){let e,t,a=!1,n=!1,s=!1,l=!1,i,p,v=null,w="",r;const d=new Map;let y,E=!1,b;function j(x){x?.querySelectorAll("[data-pane-path]").forEach(f=>{f.getClientRects().length&&d.set(f.dataset.panePath,f.scrollTop)})}return{deferWhileComposing(x){return!E||!p?.isConnected?!1:(b=x,!0)},render(x){y?.abort(),i=void 0,E=!1,b=void 0;const f=typeof document>"u"?null:document.activeElement,h=a&&x.isOpen?p:void 0;v&&f===v&&!x.isOpen&&(n=!0),h?j(h):d.clear();const F=h?.querySelector("[data-search-results]")?.scrollTop??0;if(d.set("results",F),w="",f&&h?.contains(f)){const g=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(ne=>f.hasAttribute(ne));w=g?"["+g+'="'+CSS.escape(f.getAttribute(g)??"")+'"]':"[data-global-space-search]"}return p=void 0,r=a&&x.isOpen&&typeof HTMLInputElement<"u"&&f instanceof HTMLInputElement&&f.hasAttribute("data-global-space-search")?[f.selectionStart??0,f.selectionEnd??0]:void 0,e=qc(x),!a||!x.isOpen?t=ni(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...ni(e),query:t.query}),a=x.isOpen,Ac(x,e,t)},bind(x,f){const h=x.querySelector("button.pacom-path-trigger");v=h,n&&h&&(h.focus({preventScroll:!0}),n=!1),h?.addEventListener("pointerdown",D=>{l=D.pointerType==="mouse"}),h?.addEventListener("click",D=>{D.stopPropagation(),s=D.detail===0,f.onToggle()});function F(D){f.onPick(ya(Pi(D.key)))}const g=x.querySelector('[data-role="global-space-pop"]');if(x.querySelectorAll("[data-global-space-pick]").forEach(D=>{g?.contains(D)||D.addEventListener("click",A=>{A.stopPropagation();const ae=e.byKey.get(D.dataset.globalSpacePick);ae&&(i?.(!1),F(ae))})}),!a||!h)return;const ne=g?.querySelector("[data-global-space-search]"),z=g?.querySelector(".pacom-space-pop-cols");if(!g||!ne||!z)return;p=g,g.toggleAttribute("data-keyboard-focus",s),y=new AbortController;const{signal:U}=y;function ve(){E=!1;const D=b;b=void 0,D&&queueMicrotask(()=>{x.isConnected&&D()})}function H(D=!1){U.aborted||(y?.abort(),i=void 0,a=!1,p=void 0,f.onDismiss(),ve(),g.remove(),h.setAttribute("aria-expanded","false"),D&&h.focus({preventScroll:!0}))}i=H,g.addEventListener("pointerdown",()=>{s=!1,g.removeAttribute("data-keyboard-focus")});const ie=g.querySelector("[data-clear-space-search]"),we=e.children.size?e.granularity==="floor"&&e.choices.some(D=>D.level==="floor")?3:2:1,Ne=window.matchMedia("(any-hover: hover)");function he(){const D=h.getBoundingClientRect(),A=window.visualViewport,ae=A?.width??innerWidth,xe=A?.height??innerHeight,G=A?.offsetLeft??0,oe=A?.offsetTop??0;if(D.bottom<=oe||D.top>=oe+xe||D.right<=G||D.left>=G+ae){H();return}const T=Math.max(0,ae-16),fe=z.children.length,se=T<520,be=Math.min(T,!se&&we>1?520:400),le=Math.max(G+8,Math.min(D.left,G+ae-8-be)),Se=Math.min(G+ae-8-le,400+(we-1)*240),R=we>1?Math.min(240,Math.max(140,(Se-400)/(we-1))):0,L=Math.min(400,Se-R*(we-1)),pe=se?be:L+R*(fe-1),_=oe+xe-D.bottom-14,J=D.top-oe-14,_e=_<220&&J>_;g.toggleAttribute("data-narrow",se),g.toggleAttribute("data-stacked",se&&(Ne.matches||l)),g.toggleAttribute("data-up",_e),z.dataset.columns=String(fe),z.style.setProperty("--pacom-picker-first",L+"px"),z.style.setProperty("--pacom-picker-child",R+"px"),z.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((_e?J:_)-ne.parentElement.offsetHeight)/we))+"px"),g.style.width=pe+"px",g.style.maxHeight=Math.max(0,_e?J:_)+"px";const rt=(!A||A.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");g.style.left=rt?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${be+8}px))`:le+"px",g.style.top=(_e?D.top-6-g.offsetHeight:D.bottom+6)+"px";const Xe=new Set(Array.from(z.children).filter(ot=>ot.getClientRects().length).map(ot=>ot.dataset.panePath));z.querySelectorAll("[aria-expanded]").forEach(ot=>{ot.setAttribute("aria-expanded",String(Xe.has(ot.dataset.globalSpacePick)))})}function Ce(D=z){return[...D.querySelectorAll(".pacom-space-pop-item")].filter(A=>A.getClientRects().length)}function Fe(D,A=!1,ae=!0){if(!D||(z.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(T=>{T.tabIndex=-1}),D.tabIndex=0,A&&D.focus({preventScroll:!0}),!ae))return;const xe=D.closest(".pacom-space-pop-col"),G=D.getBoundingClientRect(),oe=xe.getBoundingClientRect();G.top<oe.top?xe.scrollTop+=G.top-oe.top:G.bottom>oe.bottom&&(xe.scrollTop+=G.bottom-oe.bottom)}function Ee(){for(const D of z.querySelectorAll(".pacom-space-pop-col")){const A=d.get(D.dataset.panePath??"results");A!==void 0&&(D.scrollTop=A)}}function Oe(D=!1,A){j(g);const ae=document.activeElement,xe=ae?.closest("[data-global-space-pick]"),G=z.contains(ae),oe=document.createElement("template");oe.innerHTML=sr(e,t);const T=Array.from(oe.content.children);for(const[le,Se]of T.entries()){const R=z.children[le];R?R.dataset.panePath!==Se.dataset.panePath||R.dataset.query!==Se.dataset.query?R.replaceWith(Se):R.toggleAttribute("data-shown",Se.hasAttribute("data-shown")):z.append(Se)}for(;z.children.length>T.length;)z.lastElementChild.remove();for(const le of z.querySelectorAll("[data-global-space-pick]")){const Se=le.dataset.globalSpacePick===e.selected.key;le.setAttribute("aria-current",String(Se)),le.closest(".pacom-space-choice").classList.toggle("is-active",Se)}ie.hidden=!t.query,he(),Ee();const fe=Ce(),se=A&&fe.find(le=>le.dataset.globalSpacePick===A)||D&&fe.find(le=>le.closest("[data-shown]"))||fe.find(le=>le===xe)||fe.find(le=>le.getAttribute("aria-current")==="true")||fe[0],be=D||G&&!z.contains(document.activeElement);Fe(se,be,be)}function Me(D,A,ae){const xe=e.children.has(D.key);if(!xe&&ae!=="hover")return;const G=!!A.closest("[data-search-results]"),oe=ae==="confirm"?void 0:G?xe?D.key:void 0:t.searchRoot;let T=t.project,fe=t.building,se=t.column;if(D.level==="project"||D.level==="all")T=xe?D.key:"",(ae!=="hover"||T!==t.project||oe!==t.searchRoot)&&(fe="",se=xe?"building":"project");else if(D.level==="building")T=D.parent,fe=xe?D.key:"",se=xe?"floor":"building";else if(G&&ae==="hover")T="",fe="",se="project";else return;ae==="hover"&&T===t.project&&fe===t.building&&se===t.column&&oe===t.searchRoot||(ae==="confirm"&&(ne.value=t.query=""),Object.assign(t,{project:T,building:fe,column:se,searchRoot:oe}),Oe(ae!=="hover",ae==="confirm"?D.key:void 0))}function q(D){const A=e.byKey.get(D.dataset.globalSpacePick);if(!A)return;const ae=e.spaceTargets.get(A.key);if(ae){!ae.floorId&&e.children.has(A.key)?Me(A,D,"confirm"):(H(!0),f.onProjectSpace?.(ae.id,ae.floorId));return}if(e.children.has(A.key)){const xe=e.selected.key!==A.key||ia(an())!==A.key;e.selected=A,Me(A,D,"confirm"),xe&&F(A)}else n=!0,H(!0),F(A)}function B(D){const A=D==="project"?t.project:t.building;A===t.searchRoot&&(t.searchRoot=void 0),t.column=D,t.building="",D==="project"&&(t.project=""),Oe(!0,A)}let W,Y;function N(){clearTimeout(Y),W=void 0}g.addEventListener("pointermove",D=>{if(D.pointerType!=="mouse"||D.buttons||E)return;l||(l=!0,!Ne.matches&&g.hasAttribute("data-narrow")&&he());const A=D.target.closest("[data-global-space-pick]")??void 0;A!==W&&(N(),A&&(W=A,Y=setTimeout(()=>{const ae=e.byKey.get(A.dataset.globalSpacePick);!U.aborted&&A.isConnected&&A.matches(":hover")&&ae&&Me(ae,A,"hover")},120)))}),g.addEventListener("pointerleave",N),g.addEventListener("pointerdown",N),U.addEventListener("abort",N,{once:!0}),g.showPopover?.(),he();const Pe=Ce();if(Fe(Pe.find(D=>D.getAttribute("aria-current")==="true")??Pe[0]),Ee(),w){const D=g.querySelector(w);D?.matches(".pacom-space-pop-item")&&D.getClientRects().length?Fe(D,!0):(D?.getClientRects().length?D:ne).focus({preventScroll:!0})}r&&ne.setSelectionRange(...r);function Qe(){!E&&t.query!==ne.value&&(N(),t={...ni(e),query:ne.value},Oe())}ne.addEventListener("compositionstart",()=>{E=!0}),ne.addEventListener("compositionend",()=>{ve(),Qe()}),ne.addEventListener("input",Qe),g.addEventListener("click",D=>{D.stopPropagation();const A=D.target.closest("button");if(!A)return;if(A.hasAttribute("data-close-space"))return H(!0);if(A.hasAttribute("data-clear-space-search")){ne.value="",Qe(),ne.focus();return}const ae=A.dataset.spaceBack;if(ae==="project"||ae==="building")return B(ae);A.hasAttribute("data-global-space-pick")&&q(A)}),g.addEventListener("keydown",D=>{if(N(),D.isComposing||E||D.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(D.key)&&(s=!0,g.setAttribute("data-keyboard-focus","")),D.key==="Escape"||D.key==="Tab"&&D.shiftKey&&D.target===ne){D.preventDefault(),D.stopPropagation(),H(!0);return}const A=D.target;if(A===ne){if(D.key==="Enter"&&t.query.trim()){const se=Ce(z.querySelector("[data-search-results]")??z);se.length===1&&(D.preventDefault(),q(se[0]));return}if(D.key!=="ArrowDown"&&D.key!=="ArrowUp")return}const ae=A.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),xe=A.closest(".pacom-space-pop-col");if(D.key==="ArrowRight"&&ae){const se=e.byKey.get(ae.dataset.globalSpacePick);se&&e.children.has(se.key)&&(D.preventDefault(),Me(se,ae,"right"));return}if(D.key==="ArrowLeft"&&xe&&!xe.hasAttribute("data-search-results")){const se=xe.dataset.spaceColumn==="floor"?"building":xe.dataset.spaceColumn==="building"?"project":void 0;se&&(D.preventDefault(),B(se));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(D.key))return;const G=Ce(xe??z);if(!G.length)return;D.preventDefault();const oe=ae?G.indexOf(ae):-1,T=G.length-1,fe=D.key==="Home"?0:D.key==="End"?T:D.key==="ArrowDown"?Math.min(T,oe+1):oe<0?T:Math.max(0,oe-1);Fe(G[fe],!0)});const X=D=>{D.target instanceof Node&&!g.contains(D.target)&&!h.contains(D.target)&&H()};document.addEventListener("focusin",X,{signal:U}),document.addEventListener("pointerdown",X,{capture:!0,signal:U});const ce=()=>{if(he(),!U.aborted&&!Ce().some(D=>D.tabIndex===0)){const D=Ce();Fe(D.find(A=>A.getAttribute("aria-current")==="true")??D[0],!!z.contains(document.activeElement))}};window.addEventListener("resize",ce,{signal:U}),document.addEventListener("transitionend",D=>{!g.contains(D.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(D.propertyName)&&ce()},{capture:!0,signal:U}),window.visualViewport?.addEventListener("resize",ce,{signal:U}),window.visualViewport?.addEventListener("scroll",he,{signal:U}),document.addEventListener("scroll",D=>{g.contains(D.target)||he()},{capture:!0,signal:U});const Ge=new IntersectionObserver(D=>{D.some(A=>!A.isIntersecting)&&H()});Ge.observe(h);const ke=new MutationObserver(()=>{g.isConnected||y?.abort()});ke.observe(x.ownerDocument.body,{childList:!0,subtree:!0}),U.addEventListener("abort",()=>{ke.disconnect(),Ge.disconnect()},{once:!0})}}}function Mc(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,p)=>{const v=t.get(i);if(v&&v.expiresAt>Date.now())return v.promise;const w={promise:p(),expiresAt:1/0};return t.set(i,w),w.promise.then(()=>{w.expiresAt=Date.now()+a},()=>{t.get(i)===w&&t.delete(i)}),w.promise};return{adapter:new Proxy(e,{get(i,p,v){if(p==="subscribeFloorEvents")return(r,d,y,E)=>i.subscribeFloorEvents(r,b=>((b.type==="telemetry.updated"||b.type==="device.connectivity")&&t.delete(`getFloorDevices:${r}`),b.type==="alarm.changed"&&(t.delete(`listAlarms:${r}`),t.delete(`listWorkOrders:${r}`)),d(b)),()=>{t.delete(`getFloorDevices:${r}`),t.delete(`listAlarms:${r}`),t.delete(`listWorkOrders:${r}`),y?.()},E);if(p==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(p==="getFloorDevices")return r=>s(`getFloorDevices:${r}`,()=>i.getFloorDevices(r));if(p==="listAlarms")return r=>s(`listAlarms:${r}`,()=>i.listAlarms(r));if(p==="listWorkOrders")return r=>s(`listWorkOrders:${r}`,()=>i.listWorkOrders(r));const w=Reflect.get(i,p,v);if(typeof w=="function"){const r=String(p),d=r.startsWith("get")||r.startsWith("list")||r.startsWith("subscribe")||r.startsWith("preview");return(...y)=>{d||n();const E=w.apply(i,y);return!d&&E instanceof Promise?E.finally(n):E}}return w}}),clear:n}}const zo=new WeakMap;function js(e,t){const a=document.activeElement,n=a&&zo.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function ir(e){const t=zo.get(e);zo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Fc(e){if(e){e.addEventListener("pointerdown",()=>{zo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>ir(e),0)})}}function Qa(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,zo.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,ir(e),s(l)}),e.addEventListener("input",s)}const lr=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",_c=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],ml=365,Dc=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function rr(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function Es(e){return e.id||JSON.stringify(e.dataset)}function Ri(e){const t=new Map;for(const a of e.querySelectorAll(lr)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:Es(s.parentElement),bounds:rr(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?Es(l):void 0,scrollLeft:a.scrollLeft})}return t}function mo(e,t=Ri(e)){for(const a of e.querySelectorAll(lr)){const n=a.querySelector(Dc);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(E=>Es(E)===s.focused)?.focus({preventScroll:!0})),!s||s.button===Es(n))continue;l.getAnimations?.().forEach(y=>y.cancel());const i=s.bounds,p=rr(l,a);if(!i.width||!p.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const v=i.x-p.x,w=i.y-p.y,r=p.width-i.width-v,d=p.height-i.height-w;l.animate(_c.map(([y,E])=>({offset:y/ml,left:v*(1-E)+"px",right:r*(1-E)+"px",top:w*(1-E)+"px",bottom:d*(1-E)+"px"})),{duration:ml,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),p=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:p})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const fl=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function gl(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Tc(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(fl))(s.scrollLeft||s.scrollTop)&&n.set(gl(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(fl)){const i=n.get(gl(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Ma={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Na(e,t,a){const n=Ma[t],s=JSON.stringify(a.scrollContext??[]),l=Tc(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Ri(e):new Map,p=document.activeElement,v=p?.closest('[role="tablist"]'),w=v&&e.contains(v)?{label:v.getAttribute("aria-label"),index:[...v.querySelectorAll(cr)].indexOf(p)}:void 0,r=p?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(p),d=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
          <main id="${t}-content" class="pacom-workspace-content" tabindex="-1" aria-label="${d}">
            ${a.menu?a.body:`<div class="pacom-page-layout">${a.body}</div>`}
          </main>
        </pacom-workspace-body>
        ${a.dock??""}
      </div>
    </div>
    ${a.dialogs??""}`;const y=e.querySelector(`#${t}-content`);y&&(y.dataset.scrollKey=s,l?.(y)),Pc(e,w),mo(e,i);const E=e.querySelector(".pacom-unified-rail"),b=E?.querySelector('[aria-current="true"]');E?.addEventListener("focusin",j=>{j.target instanceof HTMLElement&&Ls(E,j.target,!0)}),E&&b&&(r&&b.focus({preventScroll:!0}),Ls(E,b,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function Ls(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),p=a?parseFloat(getComputedStyle(e).paddingLeft):0,v=(w,r,d,y)=>w<d?w-d:Math.max(0,r-y);if(n){const w=l.left+e.clientLeft;e.scrollLeft+=v(i.left,i.right,w+p,w+e.clientWidth-p)}if(s){const w=l.top+e.clientTop;e.scrollTop+=v(i.top,i.bottom,w+p,w+e.clientHeight-p)}}const cr='button[role="tab"]:not(:disabled)';function Pc(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(cr)],s=v=>n.forEach(w=>{w.tabIndex=w===v?0:-1}),l=n.find(v=>v.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),p=i&&n[t.index]||l;s(p),p&&(i&&p.focus({preventScroll:!0}),Ls(a,p)),a.addEventListener("focusout",v=>{(!(v.relatedTarget instanceof Node)||!a.contains(v.relatedTarget))&&s(n.find(w=>w.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",v=>{const w=n.indexOf(v.target);if(w<0||v.altKey||v.ctrlKey||v.metaKey)return;let r;switch(v.key){case"ArrowLeft":r=(w+n.length-1)%n.length;break;case"ArrowRight":r=(w+1)%n.length;break;case"Home":r=0;break;case"End":r=n.length-1;break;default:return}v.preventDefault(),s(n[r]);const d=n[r];d&&(d.focus({preventScroll:!0}),Ls(a,d))})}}const oi=["org_admin","project_admin","operator","space_user"],Rc=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function ft(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function si(e){return e?e.slice(0,16).replace("T"," "):"—"}function rs(e){return e==="deployment"?"系统部署":"运行设置"}async function zc(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,p=a.scope.canViewAuditLogs,v=i||a.role==="operator",w=a.scope.deploymentAccess==="project-directory",r=!w&&a.role!=="space_user";let d="profile";const y=t.mode==="live";let E=[],b=[],j=[],x={state:"loaded"},f={state:"loaded"},h={state:"loaded"};function F(ke,D){const{status:A,detail:ae}=Ia(ke);return A==="forbidden"?{state:"forbidden",message:`无权查看${D}（403）`}:{state:"error",message:`${D}加载失败：${ae}`}}let g="",ne="all",z="all",U="all",ve=!1,H=!1,ie="",we=a.displayName,Ne=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",he=y?"":"138-0013-8072",Ce="",Fe="";const Ee={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Oe(ke){const[D,A,ae,xe]=await Promise.allSettled([ke?t.getSession():Promise.resolve(null),r?t.listOrgMembers():Promise.resolve([]),v?t.listOverrides():Promise.resolve([]),p?t.listAuditLogs():Promise.resolve([])]);A.status==="fulfilled"?(E=A.value,x={state:"loaded"}):(E=[],x=F(A.reason,"成员列表")),ae.status==="fulfilled"?(b=ae.value,f={state:"loaded"}):(b=[],f=F(ae.reason,"限时提权记录")),xe.status==="fulfilled"?(j=xe.value,h={state:"loaded"}):(j=[],h=F(xe.reason,"审计日志")),ke&&D.status==="fulfilled"&&D.value&&(a=D.value,n(D.value))}async function Me(){await Oe(!0),ce()}await Oe(!1);function q(){const ke=["profile"];return r&&ke.push("members","roles"),v&&ke.push("overrides"),p&&ke.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${ke.map(D=>{const A=Ee[D],ae=D==="overrides"?b.filter(xe=>xe.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${d===D}" data-anav="${D}">
                  ${Le(A.icon,16)}
                  <span>${A.label}</span>
                  ${ae>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ae}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function B(){return d==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':d==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':d==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function W(){const ke=a.scope.activeOverrides.filter(A=>A.status==="active"),D=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${ft(a.roleLabel)}</span>
        </div>
        ${y?`<div class="pacom-settings-card" data-role="profile-readonly">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与账号编号</span>
                    <span class="pacom-setting-desc">账号编号：${ft(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control">
                    <span style="font-weight:500;">${ft(a.displayName)}</span>
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">所属机构与资料维护</span>
                    <span class="pacom-setting-desc">个人联系信息由所属机构账号中心统一维护，此处仅作只读核对。</span>
                  </div>
                  <span class="pacom-badge pacom-badge--neutral">${ft(a.orgName??"暂无机构信息")}</span>
                </div>
              </div>`:`<form class="pacom-settings-card" data-role="profile-form">
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">唯一身份与职务</span>
                    <span class="pacom-setting-desc">账号编号：${ft(a.userId)}（独立实名账号，禁止共用）</span>
                  </div>
                  <div class="pacom-setting-control" style="flex-wrap:wrap;">
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${ft(we)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${ft(Ne)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${ft(he)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${ft(D)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${ft(w?"按云平台授权查看项目和空间目录。":pl[a.role])}</span>
            </div>
            <span class="pacom-badge pacom-badge--online">${ft(a.roleLabel)}</span>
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
          ${ke.length>0?ke.map(A=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${ft(rs(A.module))}（${A.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${ft(A.approvedBy)} ｜ 到期时间：${ft(si(A.expiresAt))} ｜ 事由：${ft(A.reason)}</span>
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
    `}function Y(){if(x.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${ft(x.message??"成员列表加载失败")}</div>`;const ke=g.trim().toLowerCase(),D=E.filter(A=>ne!=="all"&&A.role!==ne?!1:ke?`${A.displayName} ${A.email} ${A.roleLabel} ${A.scopeSummary}`.toLowerCase().includes(ke):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${ft(g)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${ne==="all"?"selected":""}>全部角色（${E.length}）</option>
            ${oi.map(A=>`<option value="${A}" ${ne===A?"selected":""}>${ft(Eo[A])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${D.length} / ${E.length} 人</span>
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
              ${D.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':D.map(A=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${ft(A.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${ft(A.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${ft(A.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${A.role==="org_admin"||A.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${ft(A.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${ft(A.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${A.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${A.status==="active"?"正常":A.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function N(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${oi.map(ke=>{const D=x.state==="loaded"?E.filter(A=>A.role===ke).length+" 人":x.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${ft(Eo[ke])}</span>
                  <span class="pacom-setting-desc">${ft(pl[ke])}</span>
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
                ${Rc.map(ke=>`
                  <tr>
                    <td><strong style="font-weight:450;">${ft(ke.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${ke.org_admin.tone}">${ft(ke.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${ke.project_admin.tone}">${ft(ke.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${ke.operator.tone}">${ft(ke.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${ke.space_user.tone}">${ft(ke.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Pe(){return f.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${ft(f.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${b.filter(D=>D.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
          <span class="pacom-kpi-delta">到期自动收回，无需人工盯守</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">可选有效期窗口</span>
          <div class="pacom-kpi-value">2 / 8 / 24<span class="pacom-kpi-unit">小时</span></div>
          <span class="pacom-kpi-delta">严格遵循 IEC 62443-3-3 SR 2.1 RE 3</span>
        </div>
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">累计审批记录</span>
          <div class="pacom-kpi-value">${b.length}<span class="pacom-kpi-unit">条</span></div>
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
                ${b.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:b.map(D=>`
                          <tr>
                            <td><strong style="font-weight:450;">${ft(D.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${ft(rs(D.module))}</span></td>
                            <td>
                              <div>${D.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${ft(si(D.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${ft(D.approvedBy)}</div>
                              <div class="pacom-row-sub">${ft(D.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${D.status==="active"?"pacom-badge--online":D.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${D.status==="active"?"生效中":D.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${D.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${ft(D.id)}">提前收回</button>`:`<span class="pacom-row-sub">${D.revokedBy?`${ft(D.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Qe(){if(h.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${ft(h.message??"审计日志加载失败")}</div>`;const ke=j.filter(D=>{if(z==="success"&&D.result!=="success"||z==="denied"&&D.result==="success")return!1;if(U!=="all"){const A=`${D.action} ${D.target}`.toLowerCase();if(U==="control"&&!A.includes("control")&&!A.includes("scene")||U==="alarm"&&!A.includes("alarm")&&!A.includes("work")||U==="deploy"&&!A.includes("deploy")&&!A.includes("plan")&&!A.includes("hardware")&&!A.includes("project")&&!A.includes("building")&&!A.includes("floor")&&!A.includes("zone")||U==="settings"&&!A.includes("settings")||U==="override"&&!A.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${U==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${U==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${U==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${U==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${U==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${U==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${z==="all"}" data-audit-filter="all">全部（${j.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${z==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${z==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${ke.length} 条只读记录</span>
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
              ${ke.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':ke.map(D=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${ft(D.action)}</div>
                            ${D.detail?`<div class="pacom-row-sub">${ft(D.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${ft(D.target)}</code></td>
                          <td>
                            <div>${ft(D.actor)}</div>
                            <div class="pacom-row-sub">${ft(Eo[D.role]??D.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${ft(si(D.at))}</span></td>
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
    `}function X(){const ke=[];if(ve&&l){const D=a.role==="org_admin"?oi:["project_admin","operator","space_user"];ke.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ie?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ft(ie)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${D.map(A=>`<option value="${A}" ${A==="space_user"?"selected":""}>${ft(Eo[A])}</option>`).join("")}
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
        </div>`)}if(H&&i){const D=E.filter(A=>A.role==="operator");ke.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${ie?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${ft(ie)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${D.length===0?'<option value="">暂无运营人员</option>':D.map(A=>`<option value="${ft(A.userId)}">${ft(A.displayName)}（${ft(A.email)}）</option>`).join("")}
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
              <span class="pacom-row-sub">审批人：${ft(a.displayName)}</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="pacom-btn pacom-btn--sm" data-close-modals="1">取消</button>
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${D.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return ke.join("")}function ce(){const ke=Ee[d],D=B();Na(e,"account",{scrollContext:[d],menu:q(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${ft(a.roleLabel)}</span>`,dialogs:X(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${D?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${ke.label}</h2>
                  <p class="pacom-unified-subtitle">${ke.subtitle}</p>
                </div>
                ${D?`<div class="pacom-unified-head-actions">${D}</div>`:""}
              </div>
              ${Ce?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${ft(Ce)}</span></div>`:""}
              ${Fe?`<div class="pacom-alert-banner">${ft(Fe)}</div>`:""}
              ${d==="profile"?W():d==="members"?Y():d==="roles"?N():d==="overrides"?Pe():Qe()}
            </div>
          </div>`}),Ge()}function Ge(){e.querySelectorAll("[data-anav]").forEach(D=>{D.addEventListener("click",()=>{d=D.dataset.anav??"profile",Ce="",Fe="",ce()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",D=>{D.preventDefault();const A=new FormData(D.currentTarget);we=String(A.get("displayName")??"").trim()||a.displayName,Ne=String(A.get("jobTitle")??"").trim()||Ne,he=String(A.get("phone")??"").trim()||he,Ce=`已保存个人资料：${we}（${Ne}）｜ ${he}`,ce()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ve=!0,H=!1,ie="",ce()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{H=!0,ve=!1,ie="",ce()}),e.querySelectorAll("[data-close-modals]").forEach(D=>{D.addEventListener("click",()=>{ve=!1,H=!1,ie="",ce()})}),e.querySelectorAll("[data-modal-scrim]").forEach(D=>{D.addEventListener("click",A=>{A.target===D&&(ve=!1,H=!1,ie="",ce())})});const ke=e.querySelector("[data-member-search]");Qa(ke,D=>{const A=D.currentTarget,ae=A.selectionStart??A.value.length;g=A.value,ce();const xe=e.querySelector("[data-member-search]");xe&&(xe.focus(),xe.setSelectionRange(ae,ae))}),e.querySelector("[data-role-filter]")?.addEventListener("change",D=>{ne=D.currentTarget.value,ce()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async D=>{D.preventDefault(),ie="",Fe="";const A=D.currentTarget;if(A.inert)return;const ae=new FormData(A);A.inert=!0;try{const xe=await t.inviteOrgMember(String(ae.get("email")??""),String(ae.get("role")));ve=!1,ie="",Ce=`已向 ${xe.email} 发送「${xe.roleLabel}」邀请。`,await Me()}catch(xe){if(ie=xe instanceof Error?xe.message:String(xe),A.isConnected){const G=A.querySelector('[data-role="account-modal-error"]'),oe=G??document.createElement("div");oe.className="pacom-alert-banner",oe.setAttribute("role","alert"),oe.setAttribute("data-role","account-modal-error"),oe.textContent=ie,G||A.querySelector(".dep-modal-body")?.prepend(oe)}}finally{A.inert=!1,ie&&A.isConnected&&A.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async D=>{D.preventDefault(),ie="",Fe="";const A=D.currentTarget;if(A.inert)return;const ae=new FormData(A);A.inert=!0;try{const xe=await t.grantOverride({targetUserId:String(ae.get("targetUserId")??""),module:String(ae.get("module")??"deployment"),durationHours:Number(ae.get("durationHours")??8),reason:String(ae.get("reason")??"")});H=!1,ie="",Ce=`已为「${xe.targetUserName}」开启「${rs(xe.module)}」${xe.durationHours} 小时限时修改权，到期自动收回。`,await Me()}catch(xe){if(ie=xe instanceof Error?xe.message:String(xe),A.isConnected){const G=A.querySelector('[data-role="account-modal-error"]'),oe=G??document.createElement("div");oe.className="pacom-alert-banner",oe.setAttribute("role","alert"),oe.setAttribute("data-role","account-modal-error"),oe.textContent=ie,G||A.querySelector(".dep-modal-body")?.prepend(oe)}}finally{A.inert=!1,ie&&A.isConnected&&A.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(D=>{D.addEventListener("click",async()=>{const A=D.dataset.revokeOverride;if(A){Fe="";try{const ae=await t.revokeOverride(A);Ce=`已提前收回「${ae.targetUserName}」的「${rs(ae.module)}」限时修改权。`,await Me()}catch(ae){Fe=ae instanceof Error?ae.message:String(ae),ce()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(D=>{D.addEventListener("click",()=>{z=D.dataset.auditFilter??"all",ce()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",D=>{U=D.currentTarget.value??"all",ce()})}ce()}function zi(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function dr(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!zi(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function pr(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(p=>[p.targetId,p])).size!==t.results.length||t.results.some(p=>!n.includes(p.targetId)||!Number.isFinite(Date.parse(p.recordedAt))||!["queued","confirmed","failed"].includes(p.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(p=>p.status==="confirmed").length,i=t.results.filter(p=>p.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function ur(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function ao(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function Cs(e){return e.status==="degraded"||e.status==="disconnected"}function Bc(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function on(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function Ds(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function en(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const Cn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},Oc={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},Nc={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function Uc(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function Hc(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function ii(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Vc(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let p=tn(await t.getSpatialTree(),a.scope);function v(ae){return ae.level==="floor"?p.floors.some(xe=>xe.id===ae.floorId)?ae:{level:"all-projects"}:ae.level==="building"?p.buildings.some(xe=>xe.id===ae.buildingId)?ae:{level:"all-projects"}:ae.level==="project"?p.projects.some(xe=>xe.id===ae.projectId)?ae:{level:"all-projects"}:{level:"all-projects"}}let w=v(an());const r=p.floors.find(ae=>ae.id===n.get("floor")),d=p.buildings.find(ae=>ae.id===r?.buildingId);(s||l)&&r&&d&&(w={level:"floor",projectId:d.projectId,buildingId:d.id,floorId:r.id});const y=go();let E=!1,b=[],j=[],x=[],f=l?"workorders":"alarms",h="all",F="all",g="all",ne=t.mode==="demo"?"impact":"time",z=!1,U="",ve=s,H=l,ie=null,we=null,Ne="resolved";const he=new Set,Ce=new Map,Fe=new Map,Ee=new Set,Oe=new Map,Me=new Map;let q=0,B=!1,W="loaded",Y="loaded",N=[],Pe="",Qe="";function X(ae){if(ae.level==="floor")return p.floors.some(xe=>xe.id===ae.floorId)?[ae.floorId]:[];if(ae.level==="building")return p.buildings.some(xe=>xe.id===ae.buildingId)?p.floors.filter(xe=>xe.buildingId===ae.buildingId).map(xe=>xe.id):[];if(ae.level==="project"){if(!p.projects.some(G=>G.id===ae.projectId))return[];const xe=new Set(p.buildings.filter(G=>G.projectId===ae.projectId).map(G=>G.id));return p.floors.filter(G=>xe.has(G.buildingId)).map(G=>G.id)}return p.floors.map(xe=>xe.id)}function ce(ae){const xe=Me.get(ae.id);if(xe)return xe;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:ae.assigneeId??"",tasks:[],history:[]};const G=ae.id.match(/(\d+)$/),oe=`WO-2026-${G?G[1]:ae.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,T={estCost:"¥ 450",actualCost:ae.status==="closed"?"¥ 380":"--",cmmsNo:oe,assigneeGroup:"暖通运维组",tasks:[{id:`${ae.id}-t1`,label:"核查设备供电与现场指示灯状态",done:ae.status!=="open"},{id:`${ae.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:ae.status==="resolved"||ae.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:ae.createdAt?ae.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${oe}）`}]};return Me.set(ae.id,T),T}async function Ge(){const ae=++q,xe=X(w);if(W="loaded",Y="loaded",N=[],xe.length===0){B=!1,b=[],j=[],x=[],he.clear(),A();return}const G=[],oe=[],T=[],fe=[];let se=0,be=0,le=0,Se=0,R=0,L=0;for(let _=0;_<xe.length;_+=4){const J=await Promise.all(xe.slice(_,_+4).map(async _e=>{const[rt,Xe,ot]=await Promise.allSettled([t.listAlarms(_e),t.listWorkOrders(_e),t.getFloorDevices(_e)]);return{fid:_e,aRes:rt,wRes:Xe,dRes:ot}}));if(ae!==q)return;for(const{fid:_e,aRes:rt,wRes:Xe,dRes:ot}of J){const $=p.floors.find(ue=>ue.id===_e),O=[($?p.buildings.find(ue=>ue.id===$.buildingId):void 0)?.name,$?.name].filter(Boolean).join(" ")||_e,Z=Ti(_e,a.scope,ot.status==="fulfilled"?ot.value:[],rt.status==="fulfilled"?rt.value:[],Xe.status==="fulfilled"?Xe.value:[]);if(a.scope.allowedZoneIds?.length&&ot.status==="rejected"){const ue=Ia(ot.reason);ue.status==="forbidden"?(be++,R++):(le++,L++),fe.push(`${O} 无法核实功能区的设备范围：${ue.detail}`);continue}if(rt.status==="fulfilled")se+=1,G.push(...Z.alarms);else{const ue=Ia(rt.reason);ue.status==="forbidden"?be+=1:le+=1,fe.push(`${O} 告警：${ue.status==="forbidden"?"无权查看（403）":ue.detail}`)}if(Xe.status==="fulfilled")Se+=1,oe.push(...Z.orders);else{const ue=Ia(Xe.reason);ue.status==="forbidden"?R+=1:L+=1,fe.push(`${O} 工单：${ue.status==="forbidden"?"无权查看（403）":ue.detail}`)}if(ot.status==="fulfilled")T.push(...Fa(ot.value,_e,a.scope));else{const ue=Ia(ot.reason);fe.push(`${O} 设备资料：${ue.status==="forbidden"?"无权查看（403）":ue.detail}`)}}}if(ae!==q)return;B=!1,b=G,j=oe,x=T,N=fe,W=be+le===0?"loaded":se>0?"partial":le===0?"forbidden":"error",Y=R+L===0?"loaded":Se>0?"partial":L===0?"forbidden":"error";const pe=new Set(b.filter(_=>_.status==="active"&&!Ce.has(_.id)).map(_=>_.id));for(const _ of Array.from(he))pe.has(_)||he.delete(_);j.forEach(_=>ce(_)),A()}function ke(ae){if(!ae)return{name:"楼层通用",zone:"当前范围",dev:null};const xe=x.find(T=>T.id===ae)??null;if(!xe)return{name:ae,zone:"当前范围",dev:null};const G=xe.logicalZoneId?p.zones.find(T=>T.id===xe.logicalZoneId)?.name??Nc[xe.logicalZoneId]:void 0,oe=p.floors.find(T=>T.id===xe.floorId)?.name??"当前楼层";return{name:xe.name,zone:G??oe,dev:xe}}async function D(ae){const xe=ke(ae.deviceId).dev;if(!xe){Oe.set(ae.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${ae.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ve=ae.id,A();return}if(xe.connectivity==="offline"){Oe.set(ae.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${xe.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ve=ae.id,A();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Oe.set(ae.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ve=ae.id,A();return}try{if(Ee.has(ae.id))return;Ee.add(ae.id);const G=Fe.get(ae.id),oe=G??{requestId:`ftt-alm-${ae.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:xe.projectId,floorId:xe.floorId,objectId:xe.id,deviceIds:[xe.id]},T=G&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(G.requestId,G):await t.runDeploymentDiagnostic(oe);if(pr(oe,T,t.mode).waiting){Fe.set(ae.id,oe),Oe.set(ae.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+oe.requestId]}),b.some(le=>le.id===ae.id)&&A();return}Fe.delete(ae.id);const se=T.results.find(le=>le.targetId===xe.id),be=se?.status==="confirmed";Oe.set(ae.id,{verdict:be?"pass":"fail",summary:be?`自检通过（PASS）：「${xe.name}」已收到网关诊断确认回执（${T.requestId}）。`:`自检未通过（FAIL）：「${xe.name}」诊断状态 ${se?.status??"failed"}（${se?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${T.requestId}（模式：${T.mode}）`,`2. 设备回执状态：${se?.status??"failed"}${se?.message?` ｜ ${se.message}`:""}`]})}catch(G){Oe.set(ae.id,{verdict:"fail",summary:`单机自检请求失败：${G instanceof Error?G.message:String(G)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{Ee.delete(ae.id)}b.some(G=>G.id===ae.id)&&(ve=ae.id,A())}function A(){if(E&&y.deferWhileComposing(A))return;const ae=b.filter(R=>R.status==="active"&&!Ce.has(R.id)),xe=j.filter(R=>!ce(R).cancelled&&(R.status==="open"||R.status==="assigned"||R.status==="in_progress")),G=new Set(b.filter(R=>R.status==="acknowledged").map(R=>R.id)).size,oe=b.filter(R=>Ce.has(R.id)).length,T=U.trim().toLowerCase(),fe=b.filter(R=>{const L=Ce.has(R.id);if(h==="snoozed"){if(!L)return!1}else if(h==="active"){if(R.status!=="active"||L)return!1}else if(h==="acknowledged"){if(R.status!=="acknowledged")return!1}else if(L)return!1;if(g!=="all"&&R.severity!==g)return!1;if(!T)return!0;const pe=ke(R.deviceId);return`${R.title} ${R.message} ${pe.name} ${pe.zone} ${R.deviceId}`.toLowerCase().includes(T)}),se=new Map;for(const R of fe){const L=ke(R.deviceId),pe=L.dev?.hardwareBinding?.gatewayId,_=pe?x.find(Xe=>Xe.id===pe&&Xe.floorId===R.floorId):void 0,J=z?pe?`gw:${R.projectId}:${R.floorId}:${pe}`:`dev:${R.projectId}:${R.floorId}:${R.deviceId}`:R.id,_e=pe?`根因网关：${_?.name??pe}`:`根因设备：${L.name}`,rt=se.get(J)??{rootLabel:_e,items:[]};rt.items.push(R),se.set(J,rt)}const be=Array.from(se.values());ne==="impact"&&be.sort((R,L)=>ii(L.items[0]).costYuan-ii(R.items[0]).costYuan);const le=j.filter(R=>{const L=ce(R);if(F==="cancelled"){if(!L.cancelled)return!1}else if(L.cancelled||F==="open"&&(R.status==="resolved"||R.status==="closed")||F==="resolved"&&R.status!=="resolved"||F==="closed"&&R.status!=="closed")return!1;if(!T)return!0;const pe=ke(R.deviceId);return`${R.title} ${R.description} ${R.id} ${L.cmmsNo} ${pe.name}`.toLowerCase().includes(T)});Na(e,"alarms",{scrollContext:[f,w],body:`
          <div class="pacom-workspace-tools">
            ${y.render({placement:"content",tree:p,session:a,scope:w,alarmFloorIds:ae.map(R=>R.floorId),isOpen:E})}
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
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Le("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="alarms"}" data-main-tab="alarms">实时告警${B?"":W==="loaded"?`（${b.length-oe}）`:W==="partial"?`（${b.length-oe}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${f==="workorders"}" data-main-tab="workorders">运维工单${B?"":Y==="loaded"?`（${j.length}）`:Y==="partial"?`（${j.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${B?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="alarms"&&h==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${W==="forbidden"?"无权查看":W==="error"?"加载失败":`${ae.length}<span class="pacom-kpi-unit">条${W==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="workorders"&&F==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${Y==="forbidden"?"无权查看":Y==="error"?"加载失败":`${xe.length}<span class="pacom-kpi-unit">单${Y==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${f==="alarms"&&h==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${W==="loaded"||W==="partial"?`${G}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${Pe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Pe)}</span></div>`:""}
          ${N.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${W==="partial"||Y==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(N.slice(0,3).join("；"))}${N.length>3?` 等 ${N.length} 项`:""}</div>`:""}
          ${Qe?`<div class="pacom-alert-banner">${o(Qe)}</div>`:""}

          ${f==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(U)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${g==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${g==="critical"?"selected":""}>严重</option>
                      <option value="major" ${g==="major"?"selected":""}>重要</option>
                      <option value="minor" ${g==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${ne==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${ne==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${h==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${h==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${h==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${h==="snoozed"}" data-status-pill="snoozed">已忽略（${oe}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${he.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${he.size}）</button>`:""}
                    <span class="pacom-row-sub">${W==="forbidden"?"无权查看":W==="error"?"加载失败":`共 ${be.length} 项${W==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${W==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':W==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':X(w).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':be.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${be.map(R=>{const L=R.items[0],pe=Oc[L.severity]??{label:L.severity,cls:"pacom-badge--neutral"},_=ke(L.deviceId),J=t.mode==="demo"?Hc(L):null,_e=(Date.now()-Date.parse(L.triggeredAt))/6e4,rt=ii(L),Xe=ve===L.id,ot=Ce.get(L.id),$=!!ot,M=he.has(L.id),O=Oe.get(L.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(L.id)}" data-check-alarm="${o(L.id)}" ${M?"checked":""} ${!i||L.status!=="active"||$?"disabled":""} aria-label="选择 ${o(L.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${pe.cls}">${o(pe.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(L.title)}</span>
                                      ${z?`<span class="pacom-badge pacom-badge--accent">${o(R.rootLabel)}${R.items.length>1?` ｜ 影响 ${R.items.length} 项`:""}</span>`:""}
                                      ${O?`<span class="pacom-badge ${O.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(O.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(L.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(_.name)}</div>
                                    <div class="pacom-row-sub">${o(_.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(rt.costLabel)}</div><div class="pacom-row-sub">${o(rt.comfortLabel)}</div>`:o(L.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${J?o(J.duration):L.status!=="resolved"&&Number.isFinite(_e)&&_e>=0?`${Math.floor(_e)} 分钟`:"暂无数据"}</div>
                                    ${J?`<div class="pacom-row-sub" style="color:${J.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(J.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${$?"pacom-badge--neutral":L.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${$?`忽略 ${o(ot?.duration)}`:L.status==="active"?"待处理":L.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${$?`<button class="pacom-btn" data-unsnooze="${o(L.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${L.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(L.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${L.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(L.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(L.id)}">${Xe?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Xe?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(Uc(L))}
                                            </div>
                                            ${ot?`<div class="pacom-info-banner">忽略周期：${o(ot.duration)} ｜ 原因备注：${o(ot.reason)}</div>`:""}
                                            ${O?`
                                                <div class="pacom-banner ${O.verdict==="pass"?"pacom-banner--ok":O.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(O.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${O.steps.map(Z=>`<span>${o(Z)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(L.id)}</code> ｜ 设备编号 <code>${o(L.deviceId)}</code> ｜ 关联工单 ${o(L.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(L.id)}">${Fe.has(L.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!$&&L.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(L.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(L.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(L.deviceId)}" data-device-floor="${o(L.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&ie===L.id?`
                                                <form data-snooze-form="${o(L.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const R=H?j.find(L=>L.id===H)??null:null;if(R){const L=ke(R.deviceId),pe=ce(R),_=!!(!i||pe.cancelled||R.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(R.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(R.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?pe.cmmsNo:R.id)}</span>
                        ${pe.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(R.id)}" data-wo-status="${o(R.id)}" aria-label="更新工单状态" ${_?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(J=>`<option value="${J}" ${R.status===J?"selected":""}>${Cn[J]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${pe.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${we===R.id?`
                        <form data-close-wo-form="${o(R.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Cn[Ne]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(pe.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(pe.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(pe.actualCost==="--"?"":pe.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(R.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(L.name)}</span><span>负责人</span><span>${o(R.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(R.createdAt)}</span><span>更新时间</span><span>${o(R.updatedAt)}</span></div>
                      ${R.deviceId?`<button class="pacom-btn" data-locate-home="${o(R.deviceId)}" data-device-floor="${o(R.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(R.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${pe.tasks.map(J=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(J.id)}" data-wo-task="${o(R.id)}" data-task-id="${o(J.id)}" ${J.done?"checked":""} ${_?"disabled":""} />
                                    <span>${o(J.label)}</span>
                                  </span>
                                  ${J.unit?`<span class="pacom-row-sub">实测：${o(J.reading??"--")} ${o(J.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${pe.history.map(J=>`<span>• <span class="pacom-row-sub">${o(J.at)}</span> — ${o(J.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(R.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(pe.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(L.name)}（${o(L.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(pe.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(pe.estCost)} / 实际 ${o(pe.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(pe.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(pe.solution??"待完单填写")}</span>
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
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(U)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${F==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${F==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${F==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${F==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${F==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${le.length} 条工单</span>
                  </div>
                  ${le.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${le.map(L=>{const pe=ke(L.deviceId),_=ce(L),J=!!(!i||_.cancelled||L.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(L.title)}</span>
                                        ${_.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(L.description)} ｜ <code>${o(L.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(pe.name)}</div>
                                      <div class="pacom-row-sub">${o(pe.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(L.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(_.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(_.assigneeGroup)} ｜ 预估 ${o(_.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(L.id)}" data-wo-status="${o(L.id)}" aria-label="更新工单状态" ${J?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(_e=>`<option value="${_e}" ${L.status===_e?"selected":""}>${Cn[_e]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${_.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(L.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${we===L.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(L.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${Cn[Ne]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                                            <div class="pacom-work-order-fields">
                                              <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(_.cause??"")}" required />
                                              <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(_.solution??"")}" required />
                                              <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(_.actualCost==="--"?"":_.actualCost)}" />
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
    `}),y.bind(e,{onToggle:()=>{E=!E,A(),E&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{E=!1},onPick:R=>{w=R,b=[],j=[],x=[],B=!0,he.clear(),ve=null,H=null,ie=null,we=null,Pe="",Qe="",A(),Ge()}}),e.querySelectorAll("[data-main-tab]").forEach(R=>{R.addEventListener("click",()=>{f=R.dataset.mainTab??"alarms",Pe="",A()})}),e.querySelectorAll("[data-kpi-filter]").forEach(R=>{R.addEventListener("click",()=>{const L=R.dataset.kpiFilter;Pe="",L==="workorders"?(f="workorders",F=F==="open"?"all":"open"):(L==="active"||L==="acknowledged")&&(f="alarms",h=h===L?"all":L),A()})}),e.querySelectorAll("[data-status-pill]").forEach(R=>{R.addEventListener("click",()=>{h=R.dataset.statusPill??"all",A()})}),e.querySelectorAll("[data-wo-pill]").forEach(R=>{R.addEventListener("click",()=>{F=R.dataset.woPill??"all",A()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{Pe="",Ge()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{z=!z,A()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",R=>{g=R.currentTarget.value,A()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",R=>{ne=R.currentTarget.value??"impact",A()});const Se=e.querySelector("[data-alarm-search]");Qa(Se,R=>{const L=R.currentTarget,pe=L.selectionStart??L.value.length;U=L.value,A();const _=e.querySelector("[data-alarm-search]");_&&(_.focus(),_.setSelectionRange(pe,pe))}),e.querySelectorAll("[data-check-alarm]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const L=R.dataset.checkAlarm;L&&(R.checked?he.add(L):he.delete(L),A())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Qe="";const R=new Set(b.filter(pe=>pe.status==="active"&&!Ce.has(pe.id)).map(pe=>pe.id)),L=Array.from(he).filter(pe=>R.has(pe));if(L.length===0){he.clear(),A();return}try{for(const pe of L)await t.acknowledgeAlarm(pe,"告警中心批量确认");he.clear(),Pe=`已批量确认 ${L.length} 条告警。`,await Ge()}catch(pe){Qe=pe instanceof Error?pe.message:String(pe),A()}}),e.querySelectorAll("[data-expand-alarm]").forEach(R=>{R.addEventListener("click",()=>{const L=R.dataset.expandAlarm??null;ve=ve===L?null:L,ie=null,A(),L&&e.querySelector(`[data-expand-alarm="${CSS.escape(L)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(R=>{R.addEventListener("click",()=>{const L=R.dataset.expandWo??null;H=H===L?null:L,A(),L&&e.querySelector(`[data-expand-wo="${CSS.escape(L)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(R=>{R.addEventListener("click",()=>{const L=b.find(pe=>pe.id===R.dataset.runFtt);L&&D(L)})}),e.querySelectorAll("[data-open-snooze]").forEach(R=>{R.addEventListener("click",()=>{i&&(ie=R.dataset.openSnooze??null,A())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{ie=null,A()}),e.querySelectorAll("[data-snooze-form]").forEach(R=>{R.addEventListener("submit",L=>{if(L.preventDefault(),!i)return;const pe=R.dataset.snoozeForm;if(!pe)return;const _=new FormData(R),J=String(_.get("duration")??"24h"),_e=String(_.get("reason")??"").trim()||"现场核查中";Ce.set(pe,{duration:J,reason:_e}),he.delete(pe),ie=null,Pe=`已限时忽略该告警（${J} ｜ ${_e}），可在「已忽略」页签中随时恢复。`,A()})}),e.querySelectorAll("[data-unsnooze]").forEach(R=>{R.addEventListener("click",()=>{if(!i)return;const L=R.dataset.unsnooze;L&&(Ce.delete(L),Pe="已恢复该告警的实时监控。",A())})}),e.querySelectorAll("[data-go-ts]").forEach(R=>{R.addEventListener("click",()=>{const L=R.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(L)}`})}),e.querySelectorAll("[data-locate-home]").forEach(R=>{R.addEventListener("click",()=>{const L=R.dataset.locateHome??"",pe=R.dataset.deviceFloor;window.location.hash=L&&pe?`#home?${new URLSearchParams({floor:pe,device:L})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;Qe="";const L=R.dataset.markActioned;try{await t.acknowledgeAlarm(L,"现场自处理完成（Mark Actioned）"),he.delete(L),Pe="已确认该告警并记录现场处理说明。",await Ge()}catch(pe){Qe=pe instanceof Error?pe.message:String(pe),A()}})}),e.querySelectorAll("[data-to-wo]").forEach(R=>{R.addEventListener("click",async()=>{if(!i)return;Qe="";const L=b.find(pe=>pe.id===R.dataset.toWo);if(L)try{await t.createWorkOrder({floorId:L.floorId,deviceId:L.deviceId,alarmId:L.id,title:`处置告警：${L.title}`,description:L.message}),Pe=`已将「${L.title}」转为运维工单。`,await Ge()}catch(pe){Qe=pe instanceof Error?pe.message:String(pe),A()}})}),e.querySelectorAll("[data-wo-status]").forEach(R=>{R.addEventListener("change",async()=>{if(!i)return;const L=R.dataset.woStatus,pe=R.value;if(Qe="",pe==="cancelled"){if(t.mode!=="demo")return;const _=j.find(J=>J.id===L);if(_){const J=ce(_);J.cancelled=!0,J.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),Pe="工单已移入「已取消」分类并锁定编辑。",A()}return}if(t.mode==="demo"&&(pe==="resolved"||pe==="closed")){we=L,Ne=pe,A();return}try{R.disabled=!0;const _=await t.updateWorkOrderStatus(L,pe);if(_?.id!==L||_.status!==pe)throw new Error("尚未收到该工单的状态确认。");const J=j.find(_e=>_e.id===L);J&&ce(J).history.unshift({at:"刚刚",text:`状态变更为「${Cn[pe]}」`}),Pe="工单状态已更新。",await Ge()}catch(_){Qe=_ instanceof Error?_.message:String(_),await Ge()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{we=null,A()}),e.querySelectorAll("[data-close-wo-form]").forEach(R=>{R.addEventListener("submit",async L=>{if(L.preventDefault(),!i||t.mode!=="demo")return;const pe=R.dataset.closeWoForm,_=new FormData(R),J=String(_.get("cause")??"").trim(),_e=String(_.get("solution")??"").trim(),rt=String(_.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(pe,Ne);const Xe=j.find(ot=>ot.id===pe);if(Xe){const ot=ce(Xe);ot.cause=J,ot.solution=_e,rt&&(ot.actualCost=rt),ot.history.unshift({at:"刚刚",text:`流转至「${Cn[Ne]}」｜ 根因：${J}`})}we=null,H=pe,Pe=`工单已更新为「${Cn[Ne]}」，根因与方案已沉淀归档。`,await Ge()}catch(Xe){Qe=Xe instanceof Error?Xe.message:String(Xe),A()}})}),e.querySelectorAll("[data-wo-task]").forEach(R=>{R.addEventListener("change",()=>{if(!i)return;const L=j.find(J=>J.id===R.dataset.woTask);if(!L)return;const _=ce(L).tasks.find(J=>J.id===R.dataset.taskId);_&&(_.done=R.checked),A()})})}await Ge()}function ka(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const Wc=Le("chevron-down",12),cs=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],Zc={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},Gc=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ua=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function mr(e){return e<Ua.length?"none":`${4+Math.floor(e/Ua.length)*2} 3`}function wi(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ua[e%Ua.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${mr(e)}"/></svg>`}function Si(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ua.length}function Kc(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=Si(l);let p=0,v=i;for(;s.has(v);)p++,v=Math.floor(p/Ua.length)*Ua.length+(i+p)%Ua.length;n.set(l,v),s.add(v)}return n}function Yc(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function Xc(e,t){const a=Math.max(...e.series.map(y=>Math.max(y.value,y.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),p=228,v=184,w=132,r=[0,.25,.5,.75,1].map(y=>{const E=Math.round(v-y*w);return`<line x1="${l-8}" y1="${E}" x2="${i-18}" y2="${E}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${y===0?"0":"3 3"}" />`}).join(""),d=e.series.map((y,E)=>{const b=l+E*(n+s),j=Math.max(0,Math.round(y.value/a*w)),x=v-j,f=typeof y.baseline=="number"&&y.value>y.baseline*1.08,h=f?`<rect x="${b-8}" y="34" width="${n+16}" height="${v-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",F=typeof y.baseline=="number"?`<line x1="${b-5}" y1="${Math.round(v-y.baseline/a*w)}" x2="${b+n+5}" y2="${Math.round(v-y.baseline/a*w)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",g=t&&(f||E===1)?`<g><title>${f?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${b+n/2}" cy="18" r="7" fill="${f?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${b+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${f?"!":"S"}</text></g>`:"",ne=y.value>=1e4?`${(y.value/1e3).toFixed(1)}k`:y.value.toLocaleString("en-US");return`
        ${h}
        ${F}
        ${g}
        <g>
          <title>${o(y.label)}：实测 ${y.value.toLocaleString("en-US")} ${o(e.unit)}${y.baseline!==void 0?` / 基线 ${y.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${b}" y="${x}" width="${n}" height="${j}" rx="7" fill="${f?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${b+n/2}" y="${x-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${ne}</text>
        <text x="${b+n/2}" y="${v+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(y.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${p}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${r}
      ${d}
    </svg>
  `}function Jc(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function Qc(e){const t=e.points.filter(p=>typeof p=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((p,v)=>p+v,0)/t.length,l=e.points[e.points.length-1],i=p=>Math.abs(p)<100&&!Number.isInteger(p)?p.toFixed(1):Math.round(p).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function ed(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,p)=>{const x=[];for(const H of i)for(const ie of H.points)typeof ie=="number"&&x.push(ie);const f=x.length?Math.min(...x)*.92:0,h=x.length?Math.max(...x)*1.08:100,F=Math.max(h-f,1),g=[0,.5,1].map(H=>{const ie=Math.round(26+106*(1-H)),we=(f+F*H).toFixed(F<15?1:0);return`
          <line x1="44" y1="${ie}" x2="662" y2="${ie}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${H===0?"0":"3 3"}" />
          <text x="38" y="${ie+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${we}</text>
        `}).join(""),ne=n.map((H,ie)=>`<text x="${44+ie/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${H}</text>`).join(""),z=i.map((H,ie)=>{const we=Ua[H.colorIdx%Ua.length],Ne=H.points,he=[];let Ce=44,Fe=26+106/2,Ee=!1;Ne.forEach((Me,q)=>{const B=44+q/(Ne.length-1)*618;if(typeof Me=="number"){const W=26+106*(1-(Me-f)/F);he.push(`${B.toFixed(1)},${W.toFixed(1)}`),Ce=B,Fe=W}else Ee=!0});const Oe=a?Ne.map((Me,q)=>{if(typeof Me!="number")return null;const B=44+q/(Ne.length-1)*618,Y=26+106*(1-(Me*.96-f)/F);return`${B.toFixed(1)},${Y.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Oe?`<polyline fill="none" stroke="${we}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Oe}" />`:""}
          ${he.length?`<polyline fill="none" stroke="${we}" stroke-width="2" stroke-dasharray="${mr(H.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${he.join(" ")}" />`:""}
          ${Ee?`<line x1="${Ce.toFixed(1)}" y1="${Fe.toFixed(1)}" x2="662" y2="${Fe.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Fe-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),U=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,ve=i.map((H,ie)=>{const we=Qc(H);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${wi(H.colorIdx)}${o(H.deviceName)} ｜ ${o(H.label)}</span></td>
            <td><strong>${o(we.curr)}</strong> <span class="pacom-row-sub">${o(H.unit)}</span></td>
            <td>${o(we.min)} <span class="pacom-row-sub">${o(H.unit)}</span></td>
            <td>${o(we.avg)} <span class="pacom-row-sub">${o(H.unit)}</span></td>
            <td>${o(we.max)} <span class="pacom-row-sub">${o(H.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(p)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((H,ie)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${wi(H.colorIdx)}${o(H.deviceName)}｜${o(H.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${g}
          ${ne}
          ${U}
          ${z}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(p)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ve}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const p=l.get(i.unit)??[];p.push(i),l.set(i.unit,p)}return Array.from(l.entries()).map(([i,p])=>s(p,`按单位分组泳道（${i}）`)).join("")}function td(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(ka).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(ka).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function ad(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(p=>`${p.deviceName}｜${p.label}(${p.unit})`)].map(ka).join(","),n=t.map((p,v)=>[p,...e.map(w=>w.points[v]??"No Data")].map(ka).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function nd(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),p=n.get("points"),v=n.get("mode"),w=n.get("interval");let r=s==="timeseries"?"timeseries":l&&cs.some(se=>se.id===l)?l:"energy",d="7d",y="2026-11-16",E="2026-11-23";const b=await t.getSpatialTree(),j=tn(b,a.scope),x=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",f=t.mode!=="demo";function h(se){if(j.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(se.level==="all-projects")return{scope:se,scopeId:"",scopeLabel:"全部项目",floorIds:j.floors.map(L=>L.id)};const be=j.floors[0],le=be?j.buildings.find(L=>L.id===be.buildingId):j.buildings[0],Se=le?j.projects.find(L=>L.id===le.projectId):j.projects[0],R=()=>be&&le&&Se?{scope:{level:"floor",projectId:Se.id,buildingId:le.id,floorId:be.id},scopeId:be.id,scopeLabel:`${Se.name} / ${le.name} / ${be.name}`,floorIds:[be.id]}:le&&Se?{scope:{level:"building",projectId:Se.id,buildingId:le.id},scopeId:x?"":le.id,scopeLabel:`${Se.name} / ${le.name}`,floorIds:[]}:{scope:{level:"project",projectId:Se.id},scopeId:x?"":Se.id,scopeLabel:Se.name,floorIds:[]};if(se.level==="floor"){const L=j.floors.find(pe=>pe.id===se.floorId);if(L){const pe=j.buildings.find(J=>J.id===L.buildingId),_=pe?j.projects.find(J=>J.id===pe.projectId):void 0;return{scope:{level:"floor",projectId:_?.id??se.projectId,buildingId:pe?.id??se.buildingId,floorId:L.id},scopeId:L.id,scopeLabel:[_?.name,pe?.name,L.name].filter(Boolean).join(" / "),floorIds:[L.id]}}return R()}if(se.level==="building"){const L=j.buildings.find(pe=>pe.id===se.buildingId);if(L){const pe=j.projects.find(_=>_.id===L.projectId);return{scope:{level:"building",projectId:pe?.id??se.projectId,buildingId:L.id},scopeId:x?"":L.id,scopeLabel:[pe?.name,L.name].filter(Boolean).join(" / "),floorIds:j.floors.filter(_=>_.buildingId===L.id).map(_=>_.id)}}return R()}if(se.level==="project"){const L=j.projects.find(pe=>pe.id===se.projectId);if(L){const pe=new Set(j.buildings.filter(_=>_.projectId===L.id).map(_=>_.id));return{scope:{level:"project",projectId:L.id},scopeId:x?"":L.id,scopeLabel:L.name,floorIds:j.floors.filter(_=>pe.has(_.buildingId)).map(_=>_.id)}}return R()}return R()}const F=h(an());let g=F.scope;const ne=go();let z=!1,U=F.scopeId,ve=F.scopeLabel,H=F.floorIds,ie="chart",we=!f,Ne="breakdown",he=!1,Ce=[],Fe=null,Ee=null,Oe=0,Me=0,q=[],B=!1,W="",Y=[];const N=new Map;let Pe=[],Qe=new Map;const X=new Set,ce=new Set;let Ge=[];function ke(se){if(N.clear(),Pe=[],f){X.clear(),ce.clear(),Ge=[];return}Y.forEach(le=>{const Se=Jc(le).map(R=>({...R,colorIdx:Si(R.id)}));N.set(le.id,Se),Pe.push(...Se)}),X.clear(),ce.clear();const be=[];if(se&&p?p.split(",").forEach(le=>{Pe.some(Se=>Se.id===le)&&be.push(le)}):se&&i&&N.has(i)&&(N.get(i)??[]).slice(0,2).forEach(le=>be.push(le.id)),!be.length){const le=Y.find(L=>L.category==="hvac"),Se=Y.find(L=>L.category==="sensor"),R=Y.find(L=>L.category==="lighting");le&&(N.get(le.id)??[]).slice(0,2).forEach(L=>be.push(L.id)),Se&&(N.get(Se.id)??[]).slice(0,1).forEach(L=>be.push(L.id)),R&&(N.get(R.id)??[]).slice(0,1).forEach(L=>be.push(L.id)),be.length||Pe.slice(0,3).forEach(L=>be.push(L.id))}be.forEach(le=>X.add(le)),Y.filter((le,Se)=>Se<2||(N.get(le.id)??[]).some(R=>X.has(R.id))).forEach(le=>ce.add(le.id)),Ge=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Pe.filter(le=>le.pointKey==="temp"||le.pointKey==="setpoint"||le.pointKey==="co2").slice(0,4).map(le=>le.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Pe.filter(le=>le.pointKey==="dimming"||le.pointKey==="power").slice(0,4).map(le=>le.id),mode:"grouped",interval:"15m"}]}async function D(se){if(f)return;const be=++Me,le=[...H];se||(Y=[],ke(!1));const Se=await Promise.allSettled(le.map(async R=>Fa(await t.getFloorDevices(R),R,a.scope)));be===Me&&(q=le.filter((R,L)=>Se[L]?.status==="rejected"),Y=Se.flatMap(R=>R.status==="fulfilled"?R.value:[]),ke(se),!se&&r==="timeseries"&&fe())}await D(!0);let A=v==="shared"||v==="grouped"?v:"grouped",ae=w==="15m"||w==="1h"||w==="1d"?w:"1h",xe=!1,G="";function oe(){return d==="custom"&&!f?"30d":d==="custom"?"7d":d}async function T(){const se=++Oe,be=U,le=ve,Se=r==="timeseries"?"energy":r,R=oe();if(!be){Fe=null,Ee=null,Ce=[],W="";const L=new Set(H),pe=x?j.floors.filter(J=>L.has(J.id)).map(J=>{const _e=j.buildings.find(Xe=>Xe.id===J.buildingId),rt=j.projects.find(Xe=>Xe.id===_e.projectId);return{id:J.id,label:[rt.name,_e.name,J.name].join(" / "),key:ia({level:"floor",projectId:rt.id,buildingId:_e.id,floorId:J.id})}}):j.projects.map(J=>({id:J.id,label:J.name,key:ia({level:"project",projectId:J.id})}));if(B=pe.length>0&&r!=="timeseries",fe(),!B)return;const _=await Promise.all(pe.map(async J=>{try{const _e=await t.getAnalysisReport(Se,R,J.id);if(_e.scopeId!==J.id||_e.category!==Se||_e.range!==R)throw Error("返回的报表范围不符");const rt=_e.kpis[0];return{...J,value:rt?[rt.label,rt.value,rt.unit].filter(Boolean).join(" "):"暂无指标"}}catch(_e){return{...J,value:Ia(_e).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(se!==Oe)return;Ce=_,B=!1,fe();return}B=!0,W="",fe();try{const L=await t.getAnalysisReport(Se,R,be);if(se!==Oe)return;if(L?.scopeId!==be||L.category!==Se||L.range!==R)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Fe=L,Ee={scopeId:be,scopeLabel:le,category:Se,range:R},B=!1,fe()}catch(L){if(se!==Oe)return;Fe=null,Ee=null,B=!1,W=L instanceof Error?L.message:String(L),fe()}}function fe(){if(z&&ne.deferWhileComposing(fe))return;if(!j.projects.length){Na(e,"analysis",{scrollContext:[r,ia(g)],body:`
          <div class="pacom-workspace-tools">
            ${ne.render({placement:"content",tree:j,session:a,scope:g,isOpen:z})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const se=r==="timeseries",be=r==="timeseries"?"energy":r,le=oe(),Se=!!(!B&&!W&&Fe&&Ee&&Ee.scopeId===U&&Ee.category===be&&Ee.range===le),R=cs.find($=>$.id===be)??cs[0],L=Se?Fe:null,pe=g.level==="floor"?g.floorId:null,_=pe?j.floors.find($=>$.id===pe):j.floors.find($=>H.includes($.id)&&!!$.plan?.imageUrl),J=L?L.zoneBreakdown.filter($=>$.status==="warning"):[],_e=Zc[be],rt=L?Math.max(...L.zoneBreakdown.map($=>$.value),1):1,Xe=Pe.filter($=>X.has($.id));Qe=Kc(Xe.map($=>$.id),Qe);for(const $ of Pe)$.colorIdx=Qe.get($.id)??Si($.id);const ot=se?!q.length&&!f&&!B&&Xe.length>0:Se;Na(e,"analysis",{scrollContext:[r,ia(g)],body:`
          <div class="pacom-workspace-tools">
            ${ne.render({placement:"content",tree:j,session:a,scope:g,isOpen:z})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${d==="today"?"selected":""}>今日</option>
                <option value="7d" ${d==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${d==="30d"?"selected":""}>近 30 天</option>
                ${f?"":`<option value="custom" ${d==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${ot?"":"disabled"}>导出 CSV</button>
              ${!se&&U?`<button class="pacom-btn ${he?"pacom-btn--primary":""}" data-toggle-canvas="1">${he?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${cs.map($=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${r===$.id}" data-cat="${$.id}">${$.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${r==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${d==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(y)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(E)}" data-custom-end />
                </div>
              </div>`:""}


        ${!U&&!se?`<section class="pacom-settings-card pacom-project-directory" aria-label="${x?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${x?"授权楼层":"项目"} · ${R?.label??be}</h3>
                ${B?'<p role="status">正在读取各范围的报表…</p>':Ce.map($=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o($.key)}">
                <strong>${o($.label)}</strong><span>${o($.value)} ${Le("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:se?f?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${q.length?`<p role="status">${q.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${Xe.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${Ge.map($=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o($.id)}">${Le("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o($.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${Y.map($=>{const M=N.get($.id)??[],O=ce.has($.id),Z=M.filter(ue=>X.has(ue.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o($.id)}" style="cursor:pointer; justify-content:space-between;" title="${o($.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${O?"0deg":"-90deg"}); opacity:0.65;">${Wc}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o($.name)}</div>
                                <div class="pacom-row-sub">${M.length} 个测点 ｜ ${$.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${Z>0?`<span class="pacom-badge pacom-badge--accent">${Z}</span>`:""}
                          </button>
                          ${O?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${M.map(ue=>{const qe=X.has(ue.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${qe?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(ue.id)}" data-ts-point="${o(ue.id)}" ${qe?"checked":""} />
                                            ${wi(ue.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(ue.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(ue.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${G?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(G)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Le("clock",12)} 排程(S) ｜ ${Le("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${xe}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ae==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ae==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ae==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${A==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${A==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${ed(Xe,A,xe)}
              </div>
            </div>`:W?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(W)}</div>
              </div>`:L?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${L.kpis.map($=>{const M=Yc($.value,$.unit);return`
                      <div class="pacom-kpi-cell" title="${o(M.title)}">
                        <span class="pacom-kpi-label">${o($.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(M.value)}</span>
                          ${M.unit?`<span class="pacom-kpi-unit">${o(M.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o($.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o(R?.label??"趋势")}趋势（${o(L.unit)}）</h2>
                    ${f?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(ve)} ｜ 更新于 ${o(L.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${f?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${we}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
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
                      ${J.length>0?`关注：${J.map($=>o($.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:f?"":`${o(R?.desc??"空间运行洞察")} ｜ ${o(_e.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${ie==="chart"?L.series.length?Xc(L,we&&!f):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${o(L.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${L.series.map($=>{const M=typeof $.baseline=="number"&&$.value>$.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o($.label)}</strong></td>
                                    <td>${$.value.toLocaleString("en-US")}</td>
                                    <td>${$.baseline!==void 0?$.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${$.baseline===void 0?"pacom-badge--neutral":M?"pacom-badge--warning":"pacom-badge--online"}">${$.baseline===void 0?"无基线":M?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${L.zoneBreakdown.length} 个功能区</span>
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
                          ${L.zoneBreakdown.map($=>{const M=Math.max(0,Math.round($.value/rt*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o($.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${M}%; height:100%; border-radius:999px; background:${$.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
                                    </div>
                                  </td>
                                  <td><strong>${$.value.toLocaleString("en-US")}</strong> <span class="pacom-row-sub">${o($.unit)}</span></td>
                                  <td>
                                    <span class="pacom-badge ${$.status==="warning"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${$.status==="warning"?"偏高关注":"正常"}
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
                    <h2 class="pacom-section-title">${he?`${o(_?.name??"当前范围")} 空间对照预览`:f?"报表范围":be==="energy"&&Ne==="load"?"峰谷负荷分布（Load Profile）":_e.title}</h2>
                    ${!f&&!he&&be==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Ne==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Ne==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${he?"与首页状态独立":f?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${he?_?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(_.plan.imageUrl)}" alt="${o(_.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':f?`<strong>${o(ve)}</strong><span class="pacom-row-sub">已返回 ${L.series.length} 个统计时段、${L.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${be==="environment"?`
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
                        ${(be==="energy"&&Ne==="load"?Gc:_e.items).map($=>`
                            <div style="display:flex; flex-direction:column; gap:6px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px;">
                                <span style="font-weight:500; color:var(--pacom-text-primary);">${$.name}</span>
                                <span class="pacom-row-sub">${$.detail} ｜ <strong style="color:var(--pacom-text-primary);">${$.pct}%</strong></span>
                              </div>
                              <div style="height:7px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                <div style="width:${Math.min(100,$.pct)}%; height:100%; border-radius:999px; background:${$.color};"></div>
                              </div>
                            </div>`).join("")}`}
                  </div>
                </section>
              </div>
            </div>`:`
                <div class="pacom-content-page">
                  <div class="pacom-card">
                    <div class="pacom-empty-state">
                      <strong>正在加载 ${o(ve)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),ne.bind(e,{onToggle:()=>{z=!z,fe(),z&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{z=!1},onPick:$=>{const M=h($);g=M.scope,U=M.scopeId,ve=M.scopeLabel,H=M.floorIds,Ee=null,D(!1),T()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{D(!1)}),e.querySelectorAll("[data-cat]").forEach($=>{$.addEventListener("click",()=>{r=$.dataset.cat??"energy",G="",r==="timeseries"?fe():T()})}),e.querySelector("[data-range-select]")?.addEventListener("change",$=>{d=$.currentTarget.value??"7d",T()}),e.querySelector("[data-custom-start]")?.addEventListener("change",$=>{y=$.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",$=>{E=$.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach($=>{$.addEventListener("click",()=>{ie=$.dataset.chartMode??"chart",fe()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{we=!we,fe()}),e.querySelectorAll("[data-energy-right]").forEach($=>{$.addEventListener("click",()=>{Ne=$.dataset.energyRight??"breakdown",fe()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{se?ot&&ad(Xe):Se&&L&&td(L)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{he=!he,fe()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach($=>{$.addEventListener("click",()=>{const M=$.dataset.tsExpand;M&&(ce.has(M)?ce.delete(M):ce.add(M),fe())})}),e.querySelectorAll("[data-ts-point]").forEach($=>{$.addEventListener("change",()=>{const M=$.dataset.tsPoint;M&&($.checked?X.add(M):X.delete(M),G="",fe())})}),e.querySelectorAll("[data-ts-mode]").forEach($=>{$.addEventListener("click",()=>{A=$.dataset.tsMode??"grouped",fe()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",$=>{ae=$.currentTarget.value??"1h",fe()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{xe=!xe,fe()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const M=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(X).join(","))}&mode=${A}&interval=${ae}`,O=`${window.location.origin}${window.location.pathname}${M}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(O).catch(()=>{}),window.history.replaceState(null,"",M),G=`已复制分享链接（含 ${X.size} 个测点、${A==="grouped"?"按单位分组":"单图叠合"}、${ae} 粒度）。`,fe()}),e.querySelectorAll("[data-load-fav]").forEach($=>{$.addEventListener("click",()=>{const M=Ge.find(O=>O.id===$.dataset.loadFav);M&&(X.clear(),M.pointIds.forEach(O=>{X.add(O);const Z=O.split(":")[0];Z&&ce.add(Z)}),A=M.mode,ae=M.interval,G=`已加载收藏视图「${M.name}」。`,fe())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(X.size===0)return;const $=`自定义对比 #${Ge.length+1}（${X.size} 测点）`;Ge.push({id:`fav-${Date.now()}`,name:$,pointIds:Array.from(X),mode:A,interval:ae}),G=`已保存当前时序配置为「${$}」。`,fe()})}await T()}const fr={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Ha(e){return!!e&&Object.hasOwn(fr,e)}function fo(e){return Ha(e)?fr[e]:e?"待核对":"未记录"}function Dn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function gr(e){return Dn(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Oo(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function Lo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function xi(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Ha(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Oo(a,t),valid:Dn(a),point:a}}function vr(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${Le("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function od(e,t){const a=e.location;if(!a?.confirmed||!Dn(a)||!Ha(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function vl(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function sd(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),p=i.find(b=>b.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};function v(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const j=a.querySelector(".dep-fit-area");j&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(x=>vl(x,j,t.floorZoom))}const b=n?.querySelector(".pacom-plan-img");b&&n&&vl(b,n)}function w(b){if(!l)return;const j=l.getBoundingClientRect(),x=b.getBoundingClientRect();x.top<j.top?l.scrollTop+=x.top-j.top:x.bottom>j.bottom&&(l.scrollTop+=x.bottom-j.bottom)}s?.addEventListener("keydown",b=>{if(!(b.target instanceof HTMLButtonElement))return;const j=i.indexOf(b.target);if(j<0)return;const x={ArrowUp:j-1,ArrowDown:j+1,Home:0,End:i.length-1}[b.key];if(x===void 0)return;b.preventDefault();const f=i[Math.max(0,Math.min(x,i.length-1))];i.forEach(h=>{h.tabIndex=h===f?0:-1}),f.focus({preventScroll:!0}),w(f)}),s?.querySelectorAll("[data-rail-scroll]").forEach(b=>b.onclick=()=>l?.scrollBy({top:(b.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(b=>b.onclick=()=>{t.floorZoom=b.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(b.dataset.spatialZoom))*10)/10)),v()});const r=a?.querySelector("[data-floor-inspector]"),d=()=>{r&&(r.textContent=t.detail?"收起详情":"展开详情",r.setAttribute("aria-expanded",String(t.detail)))};r&&(r.onclick=()=>{t.detail=!t.detail,d(),v()},d());const y=new ResizeObserver(v);[a,a?.querySelector(".dep-fit-area"),n,l].forEach(b=>{b&&y.observe(b)});const E=new MutationObserver(()=>v());return a&&E.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",v,!0),v(),p&&w(p),()=>{y.disconnect(),E.disconnect(),e.removeEventListener("load",v,!0)}}function id(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Le("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Le("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Le("minus",16)}</button></div>`}function ki(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function li(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Xt=e=>"building"in e?e.building:e.project,No=e=>"building"in e?"楼宇":"项目";function bl(e,t){return e.tree.buildings.filter(a=>a.projectId===t.id).map(a=>{const n=e.tree.floors.filter(p=>p.buildingId===a.id),s=!e.hasFullSpatialInventory,l=n.filter(p=>p.kind==="above").length,i=n.filter(p=>p.kind==="below").length;return{building:a,project:t,buildingIds:[a.id],partial:s,floorCount:l+i,floors:i?`${l}，地下 ${i}`:String(l),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(a.id)}}).sort((a,n)=>a.building.name.localeCompare(n.building.name,"zh-CN",{numeric:!0}))}const ld=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function rd(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+ld.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${Le(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function cd(e,t=!1){const a=Xt(e),n=No(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${Le("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,p=a.imageUrl?.trim();return`<span class="${s}${p?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${p?"封面":l}">
    ${p?`<img alt="" src="${o(p)}"><template>${i}</template>`:i}</span>`}function br(e,t){const a=Xt(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function Ii(e,t){const a=Xt(e),n=No(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=p=>`<button type="button" role="menuitem" tabindex="-1" ${p?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-open-project"}="${o(a.id)}">${Le(p?"pencil-line":"eye")}<span>${p?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${Le("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function Kn(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function qs(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function hr(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?Kn(e.partial?"可见楼层":"楼层",e.floors)+Kn("建筑面积",qs(e.building)):Kn("项目类型",n.projectType)+Kn(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+Kn("项目地址",ki(n))+Kn("项目说明",n.description,"is-description");return ji(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${br(e,"pd-title-link")}</${a}>${Ii(e,t)}</header><dl class="pd-project-facts">${s}</dl></div>`}function ji(e,t=!1){const a=Xt(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${cd(e,t)}</button>`}function yr(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function dd(e,t,a){const n=e[0]?No(e[0]):"项目",s=n==="楼宇",l=r=>"building"in r?r.floorCount:r.buildingIds.length,i=[...e].sort((r,d)=>{const y=Xt(r).name.localeCompare(Xt(d).name,"zh-CN",{numeric:!0});return t==="name"?y*(a?1:-1):(l(r)-l(d))*(a?1:-1)||y}),p=(r,d)=>`<th scope="col"${r===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${r}" aria-label="按${d}${r===t&&a?"降序":"升序"}排列">${d}${Le(r===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,v=(e.some(r=>r.partial)?"可见":"")+(s?"楼层":"楼宇数量");function w(r){return"building"in r?[r.floors,qs(r.building)]:[r.project.projectType||"未填写",String(r.buildingIds.length),ki(r.project)||"未填写"]}return yr(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${p("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${p("count",v)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(r=>`<tr><td>${ji(r,!0)}</td><td>${br(r,"pd-row-name")}</td>${w(r).map(d=>"<td>"+o(d)+"</td>").join("")}<td>${Ii(r,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(r=>`<li>${ji(r,!0)}<button type="button" class="pd-compact-open" ${"building"in r?"data-drill-building":"data-open-project"}="${o(Xt(r).id)}" aria-label="打开${o(Xt(r).name)}"><span class="pd-compact-name">${o(Xt(r).name)}</span><span>${"building"in r?v+" "+o(r.floors)+"　"+qs(r.building):o(r.project.projectType||"类型未填写")+"　"+v+" "+r.buildingIds.length}</span>${"building"in r?"":"<span>"+o(ki(r.project)||"地址未填写")+"</span>"}</button>${Ii(r,"compact")}</li>`).join("")}</ul></div>`}function pd(e){return yr(e.length,e[0]?No(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(Xt(t).name)}">${hr(t,"card")}</article>`).join("")+"</div>"}function ri(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const As={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},ud=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],$r={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},md=[...new Set([...Object.keys($r),...Intl.supportedValuesOf?.("timeZone")??[]])],wr=e=>$r[e]??e;function fd(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function Ts(e,t,a=[]){return e.length?'<section class="pd-spaces" aria-label="项目直属空间">'+e.map(n=>{const s=(i,p=n.name)=>`<button type="button" class="pacom-btn pacom-btn--ghost" data-show-space="${o(n.id)}"${i?' data-space-floor="'+o(i)+'"':""}>${o(p)}${Le("chevron-right",14)}</button>`;if(n.kind==="outdoor"||!n.floors.length)return'<div class="pd-space-row"><div class="pd-space-label">'+Le(n.kind==="outdoor"?"map":"layers",16)+s()+"</div>"+(t?"<small>"+o(a.filter(i=>n.relatedBuildingIds.includes(i.id)).map(i=>i.name).join("、"))+"</small>":"")+"</div>";const l='<div class="pd-space-label">'+Le("layers",16)+"<strong>"+o(n.name)+"</strong>"+(n.usage?"<span>"+o(n.usage)+"</span>":"")+"</div>";return t?'<section class="pd-space-list">'+l+n.floors.map(i=>'<div class="pd-space-row">'+s(i.id,i.name)+(i.plan===void 0?"":"<small>"+(i.plan?"已上传楼层图":"未上传楼层图")+"</small>")+"</div>").join("")+"</section>":'<div class="pd-space-row">'+l+'<div class="pd-space-links">'+n.floors.map(i=>s(i.id,i.name)).join("")+"</div></div>"}).join("")+"</section>":""}function ra(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function hl(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"未记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function Sr(e,t,a){const n=e.location,s=gr(n);return"<details><summary>系统信息</summary><dl>"+ra(t+" ID",e.id)+ra("创建时间",hl(e.createdAt,a))+ra("最近修改",hl(e.updatedAt,a))+(s&&Ha(n?.crs)?ra(t+"位置",s+"（"+fo(n?.crs)+"）"):"")+"</dl></details>"}function xr(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+Le("image",20)+"<span>暂无图片</span></div>"}function gd(e,t,a,n){const s=e.location,l=od(e);return"<h2>项目资料</h2><h3>"+o(e.name)+"</h3>"+(n?'<p class="pacom-row-sub">'+o(n)+"</p>":"")+xr(e.imageUrl,e.name+"项目封面")+"<dl>"+ra("项目类型",e.projectType)+ra("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+ra("详细地址",e.address)+ra("时区",e.timezone?wr(e.timezone):void 0)+ra("项目说明",e.description)+"</dl>"+(l?'<a class="dep-project-location-link" href="'+o(l)+'" target="_blank" rel="noopener noreferrer">查看地图</a>':s?.confirmed&&Dn(s)&&Ha(s.crs)&&t?'<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden><img alt="项目位置"><span aria-hidden="true" class="reg-map-pin">'+Le("map-pin",20)+'</span><figcaption class="reg-map-attribution"></figcaption></figure></details>':"")+Sr(e,"项目",e.timezone)+(a?'<button type="button" class="pacom-btn" data-open-edit-proj>'+Le("pencil-line",16)+" 编辑项目</button>":"")}function vd(e,t,a,n,s){return"<h2>楼宇资料</h2><h3>"+o(e.name)+'</h3><p class="pacom-row-sub">'+o(t.name)+"</p>"+xr(e.imageUrl,e.name+"楼宇图片")+"<dl>"+ra("主要用途",e.usage)+ra(n?"可见楼层":"楼层",a)+ra("建筑面积",qs(e))+ra("楼宇地址",e.address)+ra("楼宇说明",e.description)+"</dl>"+Sr(e,"楼宇",t.timezone)+(s?'<button type="button" class="pacom-btn" data-profile-edit-building>'+Le("pencil-line",16)+" 编辑楼宇</button>":"")}function bd(e,t,a,n){const s=e.floors.find(p=>p.id===a),l=[t.name,e.name,...s?[s.name]:[]].map(o).join(" › "),i=n.filter(p=>e.relatedBuildingIds.includes(p.id)).map(p=>p.name).join("、");return'<p class="pacom-row-sub">'+l+"</p><h2>"+o(s?.name??e.name)+"</h2><dl>"+ra("用途",e.usage)+ra("关联楼宇",i)+"</dl>"+(s?s.plan?'<img class="pd-space-plan" src="'+o(s.plan.imageUrl)+'" alt="'+o(s.name)+'楼层图">':'<p class="pacom-row-sub">'+(s.plan===null?"尚未上传本层楼层图。":"暂无可读取的楼层图资料。")+"</p>":e.kind==="outdoor"?'<p class="pacom-row-sub">'+(e.boundary?.length?"已登记区域边界。":"尚无可显示的区域边界。")+"</p>":e.floors.length?Ts([e],!0):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}function hd(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(r=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),r&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const r=s.getBoundingClientRect(),{width:d,height:y}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-d-8,r.right-d))+"px",n.style.top=Math.max(8,Math.min(innerHeight-y-8,r.bottom+y+14<innerHeight?r.bottom+6:r.top-y-6))+"px"}function p(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function v(r,d){l();const y=document.getElementById(r.getAttribute("aria-controls")??"");if(!y||!e.contains(y))return;n=y,s=r,r.setAttribute("aria-expanded","true"),n.showPopover(),i();const E=p();(d==="first"?E[0]:d==="last"?E.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",r=>{const d=r.target.closest("[data-project-more]");d?d===s?l(!0):v(d,r.detail===0?"first":void 0):r.target.closest("[role=menuitem]")&&l()},a);const w=r=>{const d=r.target;n&&!n.contains(d)&&!s?.contains(d)&&l()};return document.addEventListener("pointerdown",w,{...a,capture:!0}),document.addEventListener("focusin",w,a),e.addEventListener("keydown",r=>{const d=r.target.closest("[data-project-more]");if(d&&(r.key==="ArrowDown"||r.key==="ArrowUp")){r.preventDefault(),r.stopPropagation(),v(d,r.key==="ArrowUp"?"last":"first");return}if(!n)return;if(r.key==="Escape"){r.preventDefault(),r.stopPropagation(),l(!0);return}if(r.key==="Tab"){l(!0);return}const y=p(),E=y.indexOf(document.activeElement),b={ArrowDown:(E+1)%y.length,ArrowUp:E<=0?y.length-1:E-1,Home:0,End:y.length-1}[r.key];b!==void 0&&(r.preventDefault(),r.stopPropagation(),y[b]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}const Ei=38*Math.PI/180,ci=(e,t,a)=>Math.min(Math.max(e,t),a);function Li(e,t,a){return{x:t,y:e.tilted?a/Math.cos(Ei):a}}function Ms(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(Ei)-n*t.scale*Math.sin(Ei):l;return{x:e.width/2+s,y:e.height/2+i}}function co(e,t){const a=Li(e,e.width/2,-e.height/2),n=Li(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=ci(t.scale,l,Math.max(l*6,3));return{scale:i,x:ci(t.x,s/i,e.imageWidth-s/i),y:ci(t.y,-a.y/i,e.imageHeight-n.y/i)}}function yd(e,t,a=0){if(!t.length)return co(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(b=>b.x),s=t.map(b=>b.y),l=Math.min(...n),i=Math.max(...n),p=Math.min(...s),v=Math.max(...s),w=Math.min(.65*e.width,Math.max(1,e.width-a-24)),r=Math.min(w/Math.max(1,i-l),.53*e.height/Math.max(1,v-p),2),d=co(e,{x:(l+i)/2,y:(p+v)/2,scale:r}),E=e.width/2+(i-d.x)*d.scale-(e.width-a);return E<=0?d:co(e,{...d,x:d.x+E/d.scale})}function $d(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const Fn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),wd=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function no(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):wd(Fn(a.north)+t.y*(Fn(a.south)-Fn(a.north))),crs:e.crs}}function fn(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(Fn(t.lat)-Fn(a.north))/(Fn(a.south)-Fn(a.north))}}function _n(e,t){if(!Tn(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Oo(n.source,t))?.display;return Tn(a)&&a.crs===e.crs?a:void 0}function ha(e,t){if(!e||!Tn(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function Tn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Ha(e.crs)}function Bi(e){const t=e.bounds;if(!Tn({lng:t.west,lat:t.north,crs:e.crs})||!Tn({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Oi(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function Sd(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=e.querySelector("[role=status]"),p=l.querySelector(".reg-map-pin");let v;const w=async()=>{if(v?.abort(),!e.open||!l.hidden||!n?.confirmed)return;const r=v=new AbortController;i.textContent="正在读取地图…";try{const d=await a.frame({city:t.city,province:t.province,center:n},r.signal);if(r.signal.aborted)return;const y=Bi(d),E=_n(d,n);if(!E||!ha(d,E)){i.textContent=n.crs!==d.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=y,await s.decode(),r.signal.aborted)return;const b=fn(d,E);p.style.left=b.x*100+"%",p.style.top=b.y*100+"%",Oi(l.querySelector("figcaption"),d),l.hidden=!1,i.textContent=""}catch{r.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",w),()=>{v?.abort(),e.removeEventListener("toggle",w)}}function xd(e,t,a,n,s,l,i,p){const v=T=>e.querySelector(T),w=v("[name=pAddr]"),r=v("#reg-places"),d=v("#reg-map"),y=v("[data-map-canvas]"),E=v("[data-map-image]"),b=v(".reg-map-pin"),j=v("[data-map-attribution]"),x=v("[data-map-toggle]"),f=v("[data-map-status]"),h=v("[data-search-status]"),F=e.querySelector("[data-map-keep-address]");let g=!1;const ne=()=>p?p.preview():t.location;let z,U=!1,ve=[],H=-1,ie,we,Ne,he,Ce={x:.5,y:.5},Fe=1,Ee=0,Oe=0,Me=1,q=1;const B=(T,fe,se)=>Math.max(fe,Math.min(se,T)),W=T=>{h.textContent=T,h.hidden=!T};function Y(){clearTimeout(ie),we?.abort(),ve=[],H=-1,r.hidden=!0,w.setAttribute("aria-expanded","false"),w.removeAttribute("aria-activedescendant"),W("")}function N(){if(!U||!z||!t.open||!y.clientWidth||!E.naturalWidth)return;const T=y.clientWidth,fe=y.clientHeight,se=Math.max(T/E.naturalWidth,fe/E.naturalHeight)*Fe;Me=E.naturalWidth*se,q=E.naturalHeight*se,Ee=B(T/2-Ce.x*Me,T-Me,0),Oe=B(fe/2-Ce.y*q,fe-q,0),Ce={x:(T/2-Ee)/Me,y:(fe/2-Oe)/q},Object.assign(E.style,{width:Me+"px",height:q+"px",left:Ee+"px",top:Oe+"px"});const be=_n(z,t.pending??ne());if(b.hidden=!ha(z,be),be&&!b.hidden){const le=fn(z,be);b.style.left=Ee+le.x*Me+"px",b.style.top=Oe+le.y*q+"px"}}function Pe(){d.hidden=!t.open,x.setAttribute("aria-expanded",String(t.open)),v("[data-map-confirm]").disabled=!U||!ha(z,t.pending),v("[data-map-use-address]").hidden=!t.nearby||!ha(z,t.pending),F&&(F.hidden=!t.pending&&!t.needsReview),t.open&&U&&t.pending&&!ha(z,t.pending)&&(f.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Qe(T){Ne?.abort(),he?.abort();const fe=Ne=new AbortController;z=void 0,U=!1,E.hidden=!0,b.hidden=!0,j.hidden=!0,f.textContent="正在读取底图…",Pe();try{if(!a)throw Error();const se=await a.frame({...n(),center:T,zoom:t.zoom},fe.signal);if(fe.signal.aborted||i.aborted)return;const be=Bi(se);z=se,Fe=1;const le=_n(se,T);if(Ce=le&&ha(se,le)?fn(se,le):{x:.5,y:.5},E.src=be,await E.decode(),fe.signal.aborted||i.aborted)return;U=!0,E.hidden=!1,Oi(j,se);const Se=ne();f.textContent=t.nearby||(t.pending?"请核对落点":Se&&Se.crs!==se.crs&&_n(se,Se)?"原位置已按底图配准显示，可重新选点。":Se&&Se.crs!==se.crs?`当前坐标为 ${fo(Se.crs)}，此底图为 ${fo(se.crs)}。可重新选点。`:"点击地图选择位置"),N(),Pe()}catch{if(fe.signal.aborted||i.aborted)return;f.textContent="此范围的底图暂不可用，可保留手填地址。",Pe()}}function X(T){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},Y(),t.open=!0,Pe(),Qe(T??t.pending??ne())}function ce(T){Ne?.abort(),he?.abort(),t.open=!1,T&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,Pe(),x.focus({preventScroll:!0})}async function Ge(T,fe){t.pending=T,t.source=fe,t.nearby=void 0,f.textContent="落点待确认",N(),Pe(),he?.abort();const se=he=new AbortController;try{const be=await a?.reverse(T,se.signal);if(se.signal.aborted||i.aborted)return;t.nearby=be?.address??be?.label,U&&ha(z,t.pending)&&(f.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),Pe()}catch{!se.signal.aborted&&!i.aborted&&(f.textContent=U&&ha(z,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function ke(T){const fe=ve[T];fe&&(Y(),Tn(fe.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(fe),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,Tn(fe.point)?(X(fe.point),Ge(fe.point,"search"),y.focus({preventScroll:!0})):(p?.invalidate(),t.open&&ce(!1),Pe(),w.focus()))}function D(){t.beforeMap=void 0,p?.invalidate(),Y(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,he?.abort(),t.open&&(Ne?.abort(),t.open=!1),Pe()}w.addEventListener("compositionstart",()=>{g=!0,Y()}),w.addEventListener("compositionend",()=>{g=!1,A()}),w.addEventListener("input",A);function A(){D();const T=w.value.trim();if(g||T.length<2||!a)return;const fe=we=new AbortController;ie=setTimeout(async()=>{try{const se=await a.search(T,n(),fe.signal);if(fe.signal.aborted||i.aborted)return;ve=se.slice(0,8),r.replaceChildren(),H=-1,ve.forEach((be,le)=>{const Se=document.createElement("div");Se.id="reg-place-"+le,Se.dataset.place=String(le),Se.setAttribute("role","option"),Se.setAttribute("aria-selected","false"),Se.textContent=be.label,r.append(Se)}),r.hidden=!ve.length,w.setAttribute("aria-expanded",String(!!ve.length)),W(ve.length?"":"未找到候选，可保留手填地址。")}catch{!fe.signal.aborted&&!i.aborted&&W("地址检索暂不可用，可保留手填地址。")}},250)}r.addEventListener("pointerdown",T=>T.preventDefault()),r.addEventListener("click",T=>{const fe=T.target.closest("[data-place]");fe&&ke(Number(fe.dataset.place))}),w.addEventListener("blur",()=>Y()),w.addEventListener("keydown",T=>{if(g||T.isComposing||T.keyCode===229||!ve.length)return;if(T.key==="Enter"&&H>=0){T.preventDefault(),ke(H);return}if(!["ArrowDown","ArrowUp"].includes(T.key))return;T.preventDefault(),H=B(H+(T.key==="ArrowDown"?1:-1),0,ve.length-1),Array.from(r.children).forEach((se,be)=>se.setAttribute("aria-selected",String(be===H)));const fe=r.children[H];w.setAttribute("aria-activedescendant",fe.id),fe.scrollIntoView({block:"nearest"})}),x.onclick=()=>{t.open?ce(!0):(X(),y.focus({preventScroll:!0}))},v("[data-map-confirm]").onclick=()=>{if(!U||!t.pending||!ha(z,t.pending))return;const T=t.pending,fe=t.location;(!fe?.confirmed||!Oo(fe,T))&&(t.location={...T,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),p?.reset(),t.needsReview=!1,ce(!1)},v("[data-map-cancel]").onclick=()=>ce(!0);function ae(){t.location=void 0,p?.reset(),t.needsReview=!1,ce(!1),(e.querySelector("[data-manual-position] > summary")??w).focus()}v("[data-map-address-only]").onclick=ae,F&&(F.onclick=ae),v("[data-map-use-address]").onclick=()=>{t.nearby&&(w.value=t.nearby,l())};function xe(T){!z||!U||(z.extentLabel?(Fe=B(Fe*2**T,1,8),N()):(t.zoom=B(t.zoom+T,3,18),Qe(no(z,Ce))))}e.querySelectorAll("[data-map-zoom]").forEach(T=>T.onclick=()=>xe(Number(T.dataset.mapZoom)));let G;y.addEventListener("pointerdown",T=>{!U||T.button!==0||T.target.closest("button,a")||(y.setPointerCapture(T.pointerId),G={id:T.pointerId,x:T.clientX,y:T.clientY,start:{...Ce},moved:!1})}),y.addEventListener("pointermove",T=>{if(!G||T.pointerId!==G.id)return;const fe=T.clientX-G.x,se=T.clientY-G.y;Math.abs(fe)+Math.abs(se)>4&&(G.moved=!0),G.moved&&(Ce={x:G.start.x-fe/Me,y:G.start.y-se/q},N())}),y.addEventListener("pointercancel",()=>{G=void 0}),y.addEventListener("pointerup",T=>{if(!G||T.pointerId!==G.id||!z||!U)return;const fe=G;if(G=void 0,fe.moved){if(!z.extentLabel){const be={x:fe.start.x-(T.clientX-fe.x)/Me,y:fe.start.y-(T.clientY-fe.y)/q};Qe(no(z,be))}return}const se=y.getBoundingClientRect();Ge(no(z,{x:B((T.clientX-se.left-Ee)/Me,0,1),y:B((T.clientY-se.top-Oe)/q,0,1)}),"map")}),y.addEventListener("keydown",T=>{if(T.target!==y||!z||!U)return;if(T.key==="Enter"||T.key===" "){T.preventDefault(),t.pending?v("[data-map-confirm]").focus():Ge(no(z,Ce),"map");return}const fe=+(T.key==="ArrowRight")-+(T.key==="ArrowLeft"),se=+(T.key==="ArrowDown")-+(T.key==="ArrowUp");if(fe||se){T.preventDefault();const be=_n(z,t.pending??ne()),le=be&&ha(z,be)?fn(z,be):Ce,Se={x:B(le.x+fe*12/Me,0,1),y:B(le.y+se*12/q,0,1)};Ce=Se,Ge(no(z,Se),"map")}else(T.key==="+"||T.key==="-")&&(T.preventDefault(),xe(T.key==="+"?1:-1))}),e.addEventListener("keydown",T=>{g||T.isComposing||T.keyCode===229||T.key!=="Escape"||r.hidden&&!t.open||(T.preventDefault(),T.stopPropagation(),r.hidden?ce(!0):Y())});const oe=new ResizeObserver(N);return oe.observe(y),i.addEventListener("abort",()=>{Y(),Ne?.abort(),he?.abort(),oe.disconnect()},{once:!0}),t.open?X():Pe(),{regionChanged:D}}function kd(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(p=>[p,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const p=i.footprint;if(!p.length||!p.every(h=>h&&ha(e,{lng:h.lng,lat:h.lat,crs:h.crs??e.crs})))continue;const v=p.map(h=>fn(e,{...h,crs:e.crs})),w=v[v.length-1];w.x===v[0].x&&w.y===v[0].y&&v.pop();let r=1/0,d=-1/0,y=1/0,E=-1/0;for(const h of v)r=Math.min(r,h.x),d=Math.max(d,h.x),y=Math.min(y,h.y),E=Math.max(E,h.y);if(!(d>r&&E>y)||!uc(v.map(h=>({x:(h.x-r)/(d-r),y:(h.y-y)/(E-y)}))))continue;const b=p.reduce((h,F)=>h+F.lat,0)/p.length,j=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(b*Math.PI/180);if(!(j>0))continue;const x=v.map(h=>({x:h.x*t,y:h.y*a})),f=i.heightMeters*t/j;Number.isFinite(f)&&l.push({base:x,height:f,depth:E*a})}return l.sort((i,p)=>i.depth-p.depth)}function Id(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,p){const v=document.createElementNS("http://www.w3.org/2000/svg","polygon");v.setAttribute("class",p),v.setAttribute("points",i.map(w=>w.x+","+w.y).join(" ")),s.append(v)}for(const i of t){const p=i.base.map(r=>Ms(a,n,r)),v=i.base.map(r=>Ms(a,n,r,i.height)),w=i.base.map((r,d)=>{const y=(d+1)%i.base.length;return{depth:r.y+i.base[y].y,points:[p[d],p[y],v[y],v[d]]}});for(const r of w.sort((d,y)=>d.depth-y.depth))l(r.points,"wall");l(v,"roof")}e.replaceChildren(s)}function jd(e,t,a,n,s,l,i=[]){const p=t.length?No(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",v=i.filter(G=>G.boundary&&G.boundary.length>=3&&G.boundary.every(oe=>Dn(oe)&&Ha(oe.crs))),w=t.filter(G=>{const oe=Xt(G);return oe.location?.confirmed&&Dn(oe.location)&&Ha(oe.location.crs)}),r=(G,oe,T)=>`<button type="button" data-map-tool="${G}" aria-label="${oe}">${T}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${p}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <div class="map-gesture" tabindex="0" role="group" aria-label="${p}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="项目直属空间边界"></svg><div class="map-markers"></div>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${r("layer","切换底图",Le("map"))}</div>
        <div role="group" aria-label="地图视角">${r("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${r("fit","显示全部"+p,Le("scan"))}${r("in","放大",Le("plus"))}${r("out","缩小",Le("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const d=e.querySelector("figure"),y=d.querySelector(".map-ground"),E=d.querySelector(".map-buildings"),b=d.querySelector(".map-gesture"),j=d.querySelector(".map-spaces"),x=v.map(G=>{const oe=document.createElementNS("http://www.w3.org/2000/svg","polygon");return oe.setAttribute("role","button"),oe.setAttribute("aria-label",G.name),oe.dataset.showSpace=G.id,oe.style.display="none",oe.addEventListener("keydown",T=>{(T.key==="Enter"||T.key===" ")&&(T.preventDefault(),oe.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),j.append(oe),{space:G,shape:oe,points:[]}}),f=d.querySelector(".map-markers"),h=d.querySelector(".catalog-map-tools"),F=d.querySelector("[role=status]"),g=d.querySelector("[data-map-retry]"),ne=d.querySelector("figcaption"),z=new AbortController,U={signal:z.signal};let ve,H,ie,we,Ne=!0,he=[],Ce=n.layer??"street",Fe=[],Ee,Oe,Me=0,q=l;const B=G=>d.querySelector(`[data-map-tool="${G}"]`);function W(){return{width:d.clientWidth,height:d.clientHeight,imageWidth:H?.naturalWidth??1,imageHeight:H?.naturalHeight??1,tilted:!!n.view3d&&he.length>0}}function Y(G=!1){clearTimeout(Me);const oe=Oe;Ee?.remove(),Ee=void 0,Oe=void 0,oe?.setAttribute("aria-expanded","false"),G&&oe?.isConnected&&oe.focus({preventScroll:!0})}function N(){if(!Ee||!Oe)return;const G=d.getBoundingClientRect(),oe=Oe.getBoundingClientRect(),T=Math.min(G.width-Ee.offsetWidth-8,Math.max(8,oe.left-G.left+oe.width/2-Ee.offsetWidth/2)),fe=oe.top-G.top-Ee.offsetHeight-5;Ee.style.left=Math.max(8,T)+"px",Ee.style.top=Math.max(8,Math.min(G.height-Ee.offsetHeight-26,fe>=8?fe:oe.bottom-G.top+5))+"px"}function Pe(G,oe,T=!1){Oe!==G&&Y(),clearTimeout(Me),Oe=G,G.setAttribute("aria-expanded","true"),Ee||(Ee=document.createElement("aside"),Ee.className="catalog-popup",Ee.setAttribute("aria-label",p+"摘要"),d.append(Ee),Ee.onpointerenter=()=>clearTimeout(Me),Ee.onpointerleave=fe=>{fe.pointerType==="mouse"&&Qe()}),Ee.innerHTML=(oe.length===1?hr(oe[0],"map"):"<h4>同一位置的"+p+"</h4>"+oe.map(Xt).map(fe=>`<button type="button" data-map-choice="${o(fe.id)}">${o(fe.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${p}摘要">${Le("x",14)}</button>`,Ee.querySelector(".map-close").onclick=()=>Y(!0);for(const fe of Ee.querySelectorAll("[data-map-choice]"))fe.onclick=()=>{const se=oe.find(be=>Xt(be).id===fe.dataset.mapChoice);se&&Pe(G,[se],!0)};N(),T&&Ee.querySelector("button")?.focus({preventScroll:!0})}function Qe(){clearTimeout(Me),Me=window.setTimeout(()=>{!Ee?.matches(":hover,:focus-within")&&!Oe?.matches(":hover,:focus-visible")&&!Ee?.querySelector(":popover-open")&&Y()},220)}function X(){if(!H||!ie)return;const G=W();if(!G.width||!G.height)return;const oe=d.getBoundingClientRect();if(Ne||!we){const se=Fe.find(le=>!le.pin.hidden)?.pin.offsetWidth||44,be=oe.right-h.getBoundingClientRect().left+se/2+4;we=yd(G,[...Fe.map(le=>le.point),...x.flatMap(le=>le.points)],be)}else we=co(G,we);const T=we;Id(E,he,G,T);for(const{shape:se,points:be}of x)be.length&&se.setAttribute("points",be.map(le=>{const Se=Ms(G,T,le);return Se.x+","+Se.y}).join(" "));y.style.transform=G.tilted?"rotateX(38deg)":"none",H.style.width=G.imageWidth*T.scale+"px",H.style.height=G.imageHeight*T.scale+"px",H.style.left=G.width/2-T.x*T.scale+"px",H.style.top=G.height/2-T.y*T.scale+"px";const fe=[...d.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(se=>!se.hasAttribute("hidden")).map(se=>se.getBoundingClientRect());for(const se of Fe){const{x:be,y:le}=Ms(G,T,se.point),Se=se.pin;Se.style.left=be+"px",Se.style.top=le+"px",Se.hidden=be<0||le<0||be>G.width||le>G.height,Se.hidden||fe.push(Se.getBoundingClientRect())}for(const{pin:se}of Fe){const be=se.querySelector(".map-marker-name");if(be.hidden=se.hidden,be.hidden)continue;let le=!1;for(const Se of["right","left","above","below"]){be.dataset.side=Se;const R=be.getBoundingClientRect();if(R.left>=oe.left+3&&R.right<=oe.right-3&&R.top>=oe.top+3&&R.bottom<=oe.bottom-3&&!fe.some(L=>R.left<L.right&&R.right>L.left&&R.top<L.bottom&&R.bottom>L.top)){fe.push(R),le=!0;break}}be.hidden=!le}Oe?.hidden?Y():N(),B("in").disabled=co(G,{...T,scale:T.scale*1.4}).scale-T.scale<1e-5,B("out").disabled=T.scale-co(G,{...T,scale:T.scale/1.4}).scale<1e-5}function ce(){if(Fe=[],f.replaceChildren(),!ie||!H)return;for(const oe of x){const T=oe.space.boundary.map(fe=>_n(ie,fe));oe.points=T.every(fe=>fe&&ha(ie,fe))?T.map(fe=>{const se=fn(ie,fe);return{x:se.x*H.naturalWidth,y:se.y*H.naturalHeight}}):[],oe.shape.style.display=oe.points.length?"":"none",oe.shape.setAttribute("tabindex",oe.points.length?"0":"-1")}const G=new Map;for(const oe of w){const T=_n(ie,Xt(oe).location);if(!T||!ha(ie,T))continue;const fe=T.lng+","+T.lat,se=G.get(fe);se?se.items.push(oe):G.set(fe,{items:[oe],point:fn(ie,T)})}for(const{items:oe,point:T}of G.values()){const fe=Xt(oe[0]),se=document.createElement("button");se.type="button",se.className="map-marker",se.dataset.pin=fe.id,se.setAttribute("aria-expanded","false"),se.setAttribute("aria-label","查看"+oe.map(be=>Xt(be).name).join("、")+"的"+p+"摘要"),se.innerHTML=Le("map-pin",20)+`<span class="map-marker-name">${o(oe.length===1?fe.name:oe.length+" 个"+p)}</span>`,se.onpointerenter=be=>{be.pointerType==="mouse"&&se!==Oe&&!Ee?.matches(":focus-within")&&Pe(se,oe)},se.onpointerleave=be=>{be.pointerType==="mouse"&&Qe()},se.onclick=be=>Pe(se,oe,be.detail===0),Fe.push({items:oe,pin:se,point:{x:T.x*H.naturalWidth,y:T.y*H.naturalHeight}}),f.append(se)}}function Ge(){const G=B("layer"),oe=ie?ie.layer??"street":Ce,T=oe==="satellite",fe=T?"卫星影像":"标准地图",se=T?"标准地图":"卫星影像",be=ie?`当前${fe}，切换到${se}`:`${fe}${ve?"加载中":"未加载"}，切换到${se}`;G.dataset.layer!==oe&&(G.innerHTML=Le(T?"satellite":"map"),G.dataset.layer=oe),G.setAttribute("aria-label",be),G.setAttribute("aria-disabled",String(!!ve||!a||!w.length&&!v.length));const le=B("camera"),Se=!!n.view3d&&he.length>0;le.textContent=Se?"3D":"2D",le.setAttribute("aria-label",Se?"当前 3D，切换到 2D":he.length?"当前 2D，切换到 3D":"地图视角 2D"),le.setAttribute("aria-disabled",String(!he.length)),le.disabled=!H}async function ke(G=Ce){ve?.abort();const oe=ve=new AbortController;Ce=G;const T=w.find(fe=>Xt(fe).id===n.selectedId)??w[0];if(Y(),g.hidden=!0,H||(B("in").disabled=B("out").disabled=B("fit").disabled=!0),Ge(),!a||!T&&!v.length){ve=void 0,Ge(),F.textContent=w.length||v.length?"地图服务暂不可用，可在卡片或列表中查看。":"当前"+p+"没有已确认的可用位置。";return}F.textContent="正在读取地图…";try{const fe=T?Xt(T).location:v[0].boundary[0],se=[...w.map($=>Xt($).location),...v.flatMap($=>$.boundary)],be=se.filter($=>$.crs===fe.crs),le=be.map($=>$.lng),Se=be.map($=>$.lat),R={west:Math.min(...le),east:Math.max(...le),south:Math.min(...Se),north:Math.max(...Se)},L=await a.frame({province:T?.project.province,city:T?.project.city,center:fe,bounds:R,referencePoints:se,purpose:"directory",layer:G},oe.signal);if(oe.signal.aborted)return;if((L.layer??"street")!==G)throw Error("服务返回的图层与所选图层不符。");const pe=new Image;if(pe.alt=G==="satellite"?"项目卫星影像":"项目标准地图",pe.draggable=!1,pe.src=Bi(L),await pe.decode(),oe.signal.aborted)return;const _=ie,J=H,_e=we,rt=kd(L,pe.naturalWidth,pe.naturalHeight,t);if(H=pe,ie=L,he=rt,y.replaceChildren(pe),Oi(ne,L),n.view3d&&!he.length&&(n.view3d=!1),n.layer=G,s(),Y(),Fe=[],f.replaceChildren(),!Ne&&_&&J&&_e&&_.crs===L.crs){const $=fn(L,no(_,{x:_e.x/J.naturalWidth,y:_e.y/J.naturalHeight}));we={x:$.x*pe.naturalWidth,y:$.y*pe.naturalHeight,scale:_e.scale*J.naturalWidth/pe.naturalWidth*(L.bounds.east-L.bounds.west)/(_.bounds.east-_.bounds.west)}}else Ne=!0;ce(),Ge(),X(),B("fit").disabled=!1;const Xe=Fe.reduce(($,M)=>$+M.items.length,0),ot=Xe===t.length?"显示全部"+p:"复位当前地图";if(B("fit").setAttribute("aria-label",ot),F.textContent=Xe===t.length?"":`此图显示 ${Xe} / ${t.length} 个${p}。其余${p}可在卡片或列表中查看。`,q){const $=Fe.find(M=>M.items.some(O=>Xt(O).id===q));$&&$.pin.focus({preventScroll:!0}),q=void 0}}catch{if(oe.signal.aborted)return;const fe=G==="satellite"?"卫星影像":"标准地图";F.textContent=fe+"暂不可用。"+(H?"已保留当前底图。":"可重试或切换底图。"),g.hidden=!1}finally{ve===oe&&!oe.signal.aborted&&(ve=void 0,Ge())}}function D(G){we&&(we.scale*=G,Ne=!1,X())}d.addEventListener("click",G=>{const oe=G.target.closest("[data-map-tool]")?.dataset.mapTool;if(oe==="layer"&&!ve&&a&&(w.length||v.length)){const T=ie?ie.layer??"street":Ce;ke(T==="street"?"satellite":"street")}oe==="camera"&&H&&he.length&&(n.view3d=!n.view3d,s(),Ge(),X()),(oe==="in"||oe==="out")&&D(oe==="in"?1.35:1/1.35),oe==="fit"&&(Ne=!0,X())},U),g.onclick=()=>void ke();for(const G of d.querySelectorAll("[data-map-tool]"))G.onpointerenter=G.onfocus=()=>{delete G.dataset.tipDismissed};d.addEventListener("keydown",G=>{if(G.key==="Escape"){const oe=d.querySelector("[data-map-tool]:hover"),T=d.querySelector("[data-map-tool]:focus-visible");oe&&(oe.dataset.tipDismissed=""),T&&(T.dataset.tipDismissed="")}G.key==="Escape"&&Ee&&(G.stopPropagation(),G.preventDefault(),Y(!0))},U),b.onkeydown=G=>{if(!we)return;if(G.key==="+"||G.key==="="||G.key==="-"){G.preventDefault(),D(G.key==="-"?1/1.35:1.35);return}const oe=70/we.scale,T={ArrowUp:[0,-oe],ArrowDown:[0,oe],ArrowLeft:[-oe,0],ArrowRight:[oe,0]}[G.key];T&&(G.preventDefault(),we.x+=T[0],we.y+=T[1],Ne=!1,X())};let A;const ae=G=>{const oe=b.getBoundingClientRect();return Li(W(),G.clientX-oe.left-oe.width/2,G.clientY-oe.top-oe.height/2)};b.onpointerdown=G=>{G.button!==0||!we||(Y(),A={id:G.pointerId,at:ae(G),camera:{...we}},b.setPointerCapture(G.pointerId))},b.onpointermove=G=>{if(!A||G.pointerId!==A.id)return;const oe=ae(G),T=A.camera;Ne=!1,we={...T,x:T.x+(A.at.x-oe.x)/T.scale,y:T.y+(A.at.y-oe.y)/T.scale},X()},b.onlostpointercapture=()=>{A=void 0};const xe=new ResizeObserver(X);return xe.observe(d),ke(),()=>{ve?.abort(),z.abort(),xe.disconnect(),Y()}}function Ed(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),p=[...i.querySelectorAll("[data-directory-mode]")],v=new AbortController,w={signal:v.signal},r=hd(t);let d;const y=new Map(a.map(b=>[Xt(b).id,b]));function E(){d?.(),d=void 0,r.close();const b=p.find(x=>x.dataset.directoryMode===n.mode)??p[0],j=Ri(i.parentElement);for(const x of p)x.setAttribute("aria-selected",String(x===b)),x.tabIndex=x===b?0:-1;if(mo(i.parentElement,j),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",b.id),!a.length&&l.empty&&!(n.mode==="map"&&l.spaces?.some(x=>x.boundary?.length)))t.innerHTML=l.empty;else if(n.mode==="map")d=jd(t,a,s,n,l.remember,l.focusMarker,l.spaces),l.focusMarker=void 0;else if(n.mode==="list"){const[x,f]=n.sort.split("-");t.innerHTML=dd(a,x==="count"?"count":"name",f!=="desc")}else t.innerHTML=pd(a);n.mode!=="map"&&l.footer&&t.insertAdjacentHTML("beforeend",l.footer(n.mode==="list"))}for(const b of p){const j=()=>{delete b.dataset.tipDismissed,b.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};b.addEventListener("pointerenter",j,w),b.addEventListener("focus",j,w),b.addEventListener("click",()=>{const x=b.dataset.directoryMode;n.mode!==x&&(n.mode=x,l.remember(),E())},w)}return i.ownerDocument.addEventListener("keydown",b=>{if(b.key==="Escape")for(const j of p)j.matches(":hover,:focus-visible")&&(j.dataset.tipDismissed="")},w),t.addEventListener("click",b=>{const j=b.target.closest("button");if(!j)return;const x=j.dataset.sort;if(x){const h=n.sort===x+"-asc"||x==="name"&&n.sort==="default";n.sort=x+(h?"-desc":"-asc"),l.remember(),E(),t.querySelector('[data-sort="'+x+'"]')?.focus({preventScroll:!0});return}const f=j.dataset.openProject??j.dataset.drillBuilding??j.dataset.catalogImage??j.dataset.viewCatalogBuilding??j.dataset.editCatalogProject??j.dataset.editCatalogBuilding;if(!(!f||!y.has(f)))if(n.selectedId=f,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),j.hasAttribute("data-edit-catalog-project")||j.hasAttribute("data-edit-catalog-building")){if(!y.get(f).editable)return;const h=CSS.escape(f),F=n.mode==="map"?`[data-pin="${h}"]`:`#catalog-panel [data-project-more="${h}"]`;l.edit(f,F)}else l.open(f)},w),t.addEventListener("error",b=>{if(!(b.target instanceof HTMLImageElement))return;const j=b.target.closest(".pd-cover,.pd-thumb"),x=j?.querySelector("template");j&&x&&(j.classList.add("is-placeholder"),j.replaceChildren(x.content.cloneNode(!0)))},{...w,capture:!0}),E(),()=>{v.abort(),r.dispose(),d?.()}}function Ci(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",p=a?"更换图片":e==="project"?"选择图片":"上传图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop${e==="project"?" reg-project-image":""}${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(e==="project"&&a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Le("upload",16)}<span data-upload-caption>${p}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${p}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function kr(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const v=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(v)},s.onclick=v=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!v.target.closest("label,button,input")&&n.click()};let i=0;const p=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=v=>{!v.dataTransfer?.types.includes("Files")||t()||(v.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=v=>{v.dataTransfer?.types.includes("Files")&&(v.preventDefault(),v.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&p()},s.ondrop=v=>{v.preventDefault(),p(),t()||a(v.dataTransfer?.files[0])}}function Ir(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const jr=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,pn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',un='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Ld='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',cn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',io='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Do='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Cd='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',qd='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',yl='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',$l='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',wl='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Bo=Le("x",16),Er=Le("check",14),Ad="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Lr=Ad.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Sl(e){return Lr.find(([t])=>t===e)?.[1]??[]}const Md=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Oa(e){return Array.from(String(e??"")).length}function Rt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function lo(e){const t=Rt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(p=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(p));return l&&i}function Ps(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return lo(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=Md.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function Ja(e){const t=Rt(e);if(!t)return"请输入有效的手机号码";const a=Ps(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function hs(e){const t=Rt(e);if(!t)return"请输入电子邮箱或手机号码";const a=Ps(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function dn(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return lo(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:Ps(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function xl(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function kl(e){const t=Rt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const qi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],Fd="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ai(e){if(!e)return"请设置密码";const t=Oa(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>Fd.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function Cr(){return"https://docs.pacom.cn".trim()}function Il(){const e=Cr(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function qr(){const e=Cr();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Ar(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Bo}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${Cd}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${Do}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${qd}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function oo(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${Ld}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function Mr(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,p=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const v=r=>{s.style.height=`${Math.max(p,Math.round(i+r.clientY-l))}px`},w=()=>{t.removeEventListener("pointermove",v),t.removeEventListener("pointerup",w),t.removeEventListener("pointercancel",w)};t.addEventListener("pointermove",v),t.addEventListener("pointerup",w),t.addEventListener("pointercancel",w)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Fr(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function _r(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Er}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${Do}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function Dr(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(v=>!v.closest("[hidden]")&&v.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],p=document.activeElement;n.shiftKey?(!p||p===l||!e.contains(p))&&(n.preventDefault(),i.focus()):(!p||p===i||!e.contains(p))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function ja(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function _d(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function la(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Yn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},ys={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},To={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},so={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Mi=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Tr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Fi=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Dd=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function gn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Dd.has(e.hardwareBinding.protocol))}function Pr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function ds(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const jl={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},_i={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Td=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Pd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function Xn(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const w=/^\d+$/.test(l[1])?Number(l[1]):jl[l[1]];if(w)return`B${w}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const p=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(p)return`${Number(p[1])}F`;const v=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(v){const w=/^\d+$/.test(v[1])?Number(v[1]):jl[v[1]];if(w)return`${w}F`}return null}function Rr(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function $s(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await Rr(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const p=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),v=Math.max(1,Math.round(i.naturalWidth*p)),w=Math.max(1,Math.round(i.naturalHeight*p)),r=document.createElement("canvas");r.width=v,r.height=w;const d=r.getContext("2d");if(!d){s(n);return}d.drawImage(i,0,0,v,w);const y=r.toDataURL("image/webp",a);s(y.length>0&&y.length<n.length?y:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function El(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function zr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!mc(t.devices,e.deviceCount,a)}function Rd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function Ni(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!zr(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function mn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Rd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&zr(t,n,e.isDemoMode?"demo":"live"),p=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),v=Ni(e,t.floorId),w=v?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:v?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:w};if(t.status==="draft")return{actionLabel:p?"已退回整改":"阶段留档",badgeLabel:p?"已退回":"阶段留档",badgeCls:p?"pacom-badge--critical":"pacom-badge--warning",validityLabel:p?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:p,canSignOff:!1,latestEffectiveVersion:w};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:w};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:w};const r=e.tree.floors.find(j=>j.id===t.floorId),d=e.tree.buildings.find(j=>j.id===r?.buildingId),y=e.session.scope,E=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),b=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:E?b?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:E?b?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(E&&!b&&y.canReceiveDelivery&&!y.allowedZoneIds?.length&&d?.projectId===t.projectId&&y.allowedProjectIds.includes(t.projectId)&&y.allowedBuildingIds.includes(d.id)&&y.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:w}}function Br(e,t,a){const n=a??po(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:Ni(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",p=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:p,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function po(e,t){const a=e.tree.floors.find(g=>g.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],p=e.deferredFloorIds.has(t),v=!!a?.plan,w=i.filter(g=>!!g.planPoint).length,r=i.filter(g=>g.physicalInstalled&&!!g.hardwareBinding).length,d=i.filter(g=>g.connectivity==="online").length,y=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),E=!y||y.dirty||!y.lastSyncedAt,b=e.planChangeAlerts[t]??null,j=Rn(a),x=e.floorFttRecords[t],f=x?.edgeSyncVersion!=null?x.edgeSyncVersion===y?.version:!!(x?.configSignature&&x.configSignature===e.floorCurrentSignatures?.[t]),h=!E&&!b&&!j&&f&&x?.floorId===t&&x.deviceCount===i.length&&Number.isFinite(Date.parse(x.passedAt))?x:null,F=[];return e.floorCurrentSignatures?.[t]||F.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&F.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&F.push("全层验收需要完整楼层权限"),p||(s==="forbidden"?F.push(l||"无权查看本层设备（403）"):s==="error"?F.push(l||"设备列表加载失败"):(v||F.push("待上传平面底图"),i.length===0&&F.push("本层尚无登记设备"),i.length>0&&w<i.length&&F.push(`未标记 ${i.length-w} 台`),i.length>0&&r<i.length&&F.push(`待绑定或复核 ${i.length-r} 台`),i.length>0&&d<i.length&&F.push(`待入网或离线 ${i.length-d} 台`),E&&F.push("待同步边缘配置"),b&&F.push("换图后待核对点位"),j&&F.push("管理边界待复核"),a&&e.tree.zones.some(g=>g.floorId===t&&uo(g,a))&&F.push("功能区轮廓待复核"),i.length>0&&!h&&F.push("尚未通过全层自检（FTT）"))),{hasPlan:v,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:w,boundVerifiedCount:r,onlineCount:d,syncDirty:E,planAlert:b,fttRecord:h,deferred:p,blockers:F,readyForFormalFreeze:!p&&s==="loaded"&&i.length>0&&F.length===0}}function zd(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function Ui(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function Pn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${Le("info",14)}</button>`}function Bd(e){const t=e.manual??Lo(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,p)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(p)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary><span data-position-text></span><span>坐标详情 ${Le("chevron-down",14)}</span></summary>
    <div class="reg-region">
      ${n("经度","pLng",180,t.lng)}
      ${n("纬度","pLat",90,t.lat)}
    </div>
    <div class="reg-coordinate-source">
      <span data-crs-record>坐标系 <span data-crs-name></span> <button type="button" class="reg-text-action" data-change-crs aria-label="更改坐标系">更改</button></span>
      <label data-crs-field>坐标系 <select name="pCrs" class="pacom-select"><option value="">选择坐标系</option>
        ${a.map(s=>`<option value="${s}" ${t.crs===s?"selected":""}>${fo(s)}</option>`).join("")}</select></label>
      <button type="button" class="reg-text-action" data-map-address-only>移除地图位置</button>
    </div>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function Od(e,t,a){const n=e.querySelector("[data-manual-position]"),s=F=>n.querySelector(`[name="${F}"]`),l=s("pLng"),i=s("pLat"),p=s("pConfirmLocation"),v=n.querySelector("[name=pCrs]"),w=n.querySelector("[data-manual-confirm]"),r=n.querySelector("[data-coordinate-error]"),d=n.querySelector("[data-reset-coordinates]"),y=n.querySelector("[data-crs-record]"),E=n.querySelector("[data-crs-name]"),b=n.querySelector("[data-crs-field]"),j=n.querySelector("[data-map-address-only]");function x(){const F=Lo(t.position.location);t.manual={...F,open:n.open},l.value=F.lng,i.value=F.lat,v.value=F.crs,p.checked=!1}function f(){n.hidden=t.position.open;const F=t.manual,g=F&&xi(F,t.position.location),ne=!!F?.editCrs||!!g?.changed||!Ha(t.position.location?.crs);y.hidden=ne,b.hidden=!ne,E.textContent=fo(t.position.location?.crs),j.hidden=!t.position.location&&!F?.lng&&!F?.lat,d.hidden=!g?.changed,w.hidden=!(g?.changed&&g.valid),w.parentElement.hidden=w.hidden&&d.hidden,p.checked=!w.hidden&&!!F?.confirmed,w.querySelector("span").textContent=g?.point?"确认使用这组坐标":"确认清除项目坐标",r.hidden=!g?.changed||g.valid,r.textContent=!F?.crs&&F?.lng&&F.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const h=F=>{t.manual||(t.manual=Lo(t.position.location));const g=t.manual;(g.lng!==l.value||g.lat!==i.value||g.crs!==v.value)&&(g.confirmed=!1),Object.assign(g,{lng:l.value,lat:i.value,crs:v.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),F.target===p&&(g.confirmed=p.checked),f()};return n.addEventListener("input",h),n.addEventListener("change",h),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=Lo(t.position.location)).editCrs=!0,f(),v.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=Lo(t.position.location)).open=n.open)}),d.onclick=()=>{x(),f(),a(),l.focus()},f(),{sync:f,reset:x,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const F=t.manual&&xi(t.manual,t.position.location);return F?.changed&&F.valid&&t.manual?.confirmed?F.point??void 0:t.position.location}}}function di(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function Nd(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function Or(e,t){return!Oo(e,t)||!!(e?.confirmed&&!t?.confirmed)}function Ll(e,t,a=!1){return e?a||!e.confirmed||!Dn(e)||!Ha(e.crs)?"地图位置待核对":Or(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function Nr(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,p=e.manual&&xi(e.manual,n),v=(r,d)=>({status:r,reason:d,next:void 0});if(s)return v("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(p?.changed){if(i)return v("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!p.valid||!e.manual?.confirmed)return v("手动坐标待确认","请核对手动坐标");const r=p.point?{...p.point,confirmed:!0,confirmedAt:a}:null;return{status:Ll(r,t?.location),reason:"",next:r}}if(l&&!(t?.location&&Oo(t.location,n)))return v("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const r=l&&["province","city","address"].some(d=>e[d].trim()!==(t[d]??"").trim());return{status:Ll(n,t.location,r),reason:"",next:n}}let w="";if(l)w="地址已更改，原落点将保留";else if(n){const r=gr(n);w=r?`${n.confirmed?"已确认":"待核对"} · ${r} · 坐标系 ${fo(n.crs)}`:"坐标无效，请核对"}return{status:w,reason:"",next:n}}function Cl(e,t,a){const{reason:n,next:s}=Nr(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const p=e[i].trim();p!==(t[i]??"").trim()&&(l[i]=p)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),Or(s,t.location)&&(l.location=s??null),l}function Co(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function ql(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Le("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${Co(ud,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${Co(Object.keys(As),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${Co(As[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${$d(!!a)}${a?Bd(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${Co(md,e.timezone,a&&!e.timezone?"尚未设置":void 0,wr)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Ci("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function Ud(e,t,a,n,s){const l=q=>e.querySelector(q),i=l("[name=pName]"),p=l("[name=pType]"),v=l("[name=pProvince]"),w=l("[name=pCity]"),r=l("[name=pAddr]"),d=l("[name=pTimezone]"),y=l("[name=pDescription]"),E=l("[type=submit]"),b=l("[data-object-error]"),j=l("[data-reg-drop]"),x=l("[data-object-image]"),f=l("[data-object-preview] img");let h=!1,F=!1;const g=n.kind==="edit"?n.project:void 0,ne=g?Od(e,t,H):void 0,z=e.querySelector(".reg-position"),U=l("[data-position-text]"),ve=e.querySelector("[data-map-edit-note]");r.value=t.address;function H(){Object.assign(t,{name:i.value,projectType:p.value,province:v.value,city:w.value,address:r.value,timezone:d.value,description:y.value}),ne?.sync();const{status:q,reason:B}=Nr(t,g);z&&(z.hidden=!q),U.textContent=q,ve&&(ve.hidden=!(t.position.open&&B),ve.textContent=ve.hidden?"":q);const W=g&&Cl(t,g);let Y="";h?Y=g?"正在保存项目":"正在创建项目":t.imageRead?Y="正在读取图片":t.name.trim()?B?Y=B:W&&!Object.keys(W).length&&(Y="尚无更改"):Y="请先填写项目名称",E.setAttribute("aria-disabled",String(!!Y)),E.disabled=g?!!Y:h,l("#reg-submit-reason").textContent=Y,E.textContent=g?h?"正在保存…":"保存更改":h?"正在创建…":"创建项目";const N=F&&!t.name.trim();l("#reg-name-error").hidden=!N,i.setAttribute("aria-invalid",String(N))}function ie(q,B,W=!1){W&&q&&!Array.from(v.options).some(N=>N.value===q)&&v.add(new Option(q,q)),v.value=q;const Y=As[q]??[];w.innerHTML=Co(Y,W||Y.includes(B)?B:Y.length===1?Y[0]:"","城市"),w.disabled=!q,t.manualTimezone||(d.value=fd(q))}function we(q){q.province&&Object.hasOwn(As,q.province)&&ie(q.province,q.city??""),q.point?r.value=q.address??q.label:r.value="",H()}const Ne=xd(e,t.position,a,()=>({province:v.value,city:w.value}),{apply:we,snapshot:()=>({province:v.value,city:w.value,address:r.value,timezone:d.value}),restore:q=>{ie(q.province,q.city,!0),r.value=q.address,t.manualTimezone||(d.value=q.timezone)}},H,s,ne);v.onchange=()=>{ie(v.value,""),Ne.regionChanged(),H()},w.onchange=()=>{Ne.regionChanged(),H()},d.onchange=()=>{t.manualTimezone=!0,H()},e.addEventListener("input",H),e.addEventListener("change",H),Mr(e),Ir(e,s);const he=l("[data-image-caption]");function Ce(){t.imageUrl?t.filename?he.textContent=t.filename:f.naturalWidth?he.textContent=`${f.naturalWidth} × ${f.naturalHeight} px`:he.textContent=f.complete?"图片预览暂不可用":"":he.textContent="支持 JPG、PNG、WebP"}f.addEventListener("load",Ce,{signal:s}),f.addEventListener("error",Ce,{signal:s});function Fe(){t.imageUrl?f.getAttribute("src")!==t.imageUrl&&(f.src=t.imageUrl):f.removeAttribute("src"),f.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,j.classList.toggle("reg-has-image",!!t.imageUrl);const q=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=q,x.setAttribute("aria-label",q),Ce()}const Ee=l("[data-image-status]");function Oe(){const q=t.imageRead;Ee.textContent=q?"正在读取图片…":t.imageError||"",q&&q.then(()=>{s.aborted||t.imageRead||(Fe(),Ee.textContent=t.imageError||"",H())})}function Me(q){if(!(!q||h)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(q.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const B=$s(q,1400,.82).then(W=>{t.imageRead===B&&(t.imageUrl=W,t.filename=q.name)},W=>{t.imageRead===B&&(t.imageError=W instanceof Error?W.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===B&&(t.imageRead=void 0)});t.imageRead=B}Oe(),H()}}kr(e,()=>h,Me),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Fe(),Ee.textContent="",H(),x.focus({preventScroll:!0})},e.onsubmit=async q=>{if(q.preventDefault(),h||t.imageRead)return;if(F=!0,H(),E.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const B=e.ownerDocument.activeElement;h=!0,t.saveError=b.textContent="",H(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const W=Cl(t,n.project,new Date().toISOString());W&&Object.keys(W).length&&await n.save(W)}else{const W=Nd(t);W&&await n.save(W)}}catch(W){s.aborted||(t.saveError=b.textContent=W instanceof Error?W.message:"提交失败，请重试。",b.scrollIntoView({block:"nearest"}))}finally{s.aborted||(h=!1,e.removeAttribute("aria-busy"),e.inert=!1,H(),B instanceof HTMLElement&&e.contains(B)&&B.focus({preventScroll:!0}))}},Fe(),Oe(),H()}function Ur(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function Hd(e,t){const a=t==="device"?"新增设备":"新建分组",n=Ds(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(Ur(e,s))}">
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
  </dialog>`}function Vd(e,t){const a=Ds(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const p=t.get(l.id);return p===void 0?"分组信息未提供":`${p} 个分组`}if(e.activeNav==="device_network"){const p=i.filter(v=>v.category==="gateway").length;return i.length?`${p} 网关 · ${i.length-p} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(p=>p.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(Ur(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(p=>{const v=s(p);return`<button type="button" data-deploy-floor="${o(p.id)}" aria-label="${o(en(e.tree,p.id,!0))}，${o(v)}">
            <strong>${o(p.name)}</strong><small>${o(v)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function vn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Le(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${Le("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function Hr(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=ja(l.connectivity,!!l.hardwareBinding),p=l.hardwareBinding,v=[e.tree.projects.find(w=>w.id===l.projectId)?.name,e.tree.buildings.find(w=>w.id===l.buildingId)?.name,e.tree.floors.find(w=>w.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(v)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(p?[p.protocol.toUpperCase(),p.networkAddress,p.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),p=t.filter(v=>v.category!=="gateway"&&(v.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${p.map(v=>`<li data-binding-to="${o(v.id)}" class="${v.connectivity==="offline"?"is-offline":""}">${s(v)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Rs(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function Al(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Wd(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return vn(a,n.spatial,"plug");const l=ao(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,p=i-e.unreadConnectionProjects,v=e.unreadConnectionProjects>0,w=v?`<div class="pacom-alert-banner" role="status">已读取 ${p} / ${i} 个项目的通道。${p?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",r=H=>[t.projects.find(ie=>ie.id===H.projectId)?.name,t.buildings.find(ie=>ie.id===H.buildingId)?.name,t.floors.find(ie=>ie.id===H.floorId)?.name].filter(Boolean).join(" / "),d=H=>o(Bc(H,s.level==="floor"?t.floors.find(ie=>ie.id===H.floorId)?.name:void 0)),y=e.connSearch.trim().toLowerCase(),E=l.filter(H=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?Cs(H):e.connStatusFilter===H.status))&&[H.name,H.protocol,H.endpoint,r(H)].some(ie=>ie.toLowerCase().includes(y))),b=l.filter(Cs),j=E.find(H=>H.id===e.expandedConnId),x=[...e.buildingDevicesByFloor.values()].flat(),f=Al(a,n.manageConnections,"接入服务尚未提供编辑能力"),h=Al(a,e.canDiagnose,"诊断服务尚未接通"),F=H=>{const ie=zd(H,x);return ie.length?ie.map(we=>`<div class="pacom-setting-row"><div><strong>${o(we.pointName)}</strong><div>${o(we.deviceName)} · ${o(we.value)} · ${o(we.lastSeen||"暂无采样时间")}${we.quality==="delayed"?" · 过期":""}</div></div>${we.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(we.deviceId)}" data-conn-jump-floor="${o(x.find(Ne=>Ne.id===we.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},g=H=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(H.id)}" ${h}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(H.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===H.id}">更多</button>${e.connMenuOpenId===H.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(H.id)}" data-endpoint-val="${o(H.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(H.id)}" ${f}>编辑</button><button class="pacom-btn" data-del-conn="${o(H.id)}" ${f}>删除</button></div>`:""}</div>`,ne=H=>`<span class="pacom-badge ${ys[H.status]?.cls}">${ys[H.status]?.label??"未知"}</span>`,z=H=>l.reduce((ie,we)=>ie+we[H],0),U=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${E.map(H=>`<tr><td><strong>${d(H)}</strong>${s.level!=="floor"?`<small>${o(r(H))}</small>`:""}</td><td>${o(H.protocol.toUpperCase())}</td><td>${o(H.endpoint)}</td><td>${H.collectedPoints} 采集 / ${H.calculatedPoints} 计算</td><td>${ne(H)}</td><td><button class="pacom-btn" data-expand-conn="${o(H.id)}" aria-expanded="${j?.id===H.id}">点位</button>${g(H)}</td></tr>${j?.id===H.id?`<tr class="pacom-table-detail-row"><td colspan="6">${F(H)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ve=`<div class="dep-review-split"><div class="dep-connection-graph">${E.map(H=>{const ie=x.find(we=>we.id===H.gatewayId);return`<div class="dep-channel-path" data-channel="${o(H.id)}" data-state="${o(H.status)}"><span class="dep-graph-node ${ie?"":"is-unknown"}">${o(ie?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(H.id)}" aria-pressed="${j?.id===H.id}"><strong>${d(H)}</strong><small>${o(H.protocol.toUpperCase())} · ${o(H.endpoint)}</small>${ne(H)}</button><i></i><span class="dep-graph-node ${H.pointMappings?.length?"":"is-unknown"}">${H.pointMappings?.length?`已映射 ${H.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${j?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(j.id)}" aria-label="关闭通道详情">×</button><h3>${d(j)}</h3><p>${o(r(j))}</p><p>端点　${o(j.endpoint)}</p><p>最近心跳　${o(j.lastHeartbeatAt||"暂无记录")}</p>${F(j)}${g(j)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${w}<div class="dep-summary-strip"><span>通道连通 <b>${p?`${l.filter(H=>H.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${p?z("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${p?z("calculatedPoints"):"未知"}</b></span></div>
    ${b.length?`<div class="dep-issue-line">${b.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(b[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Rs("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(H=>`<option value="${H}" ${e.connStatusFilter===H?"selected":""}>${H==="attention"?"异常（降级或断开）":ys[H]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${E.length?e.connViewMode==="list"?U:ve:`<div class="pacom-empty-state">${p?v?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function An(e){const t=e.viewScope;return Ds(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function Ml(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function Zd(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return vn(n,a.spatial,"clipboard-check");const s=An(e),l=q=>en(t,q,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(q=>s.some(B=>B.id===q.floorId)),p=new Map(s.map(q=>[q.id,po(e,q.id)])),v=s.filter(q=>!p.get(q.id)?.deferred),w=s.length-v.length,r=v.filter(q=>!!q.plan).length,d=v.filter(q=>p.get(q.id)?.deviceLoadState==="loaded"),y=v.length-d.length,E=d.flatMap(q=>e.buildingDevicesByFloor.get(q.id)??[]),b=E.filter(q=>!!q.planPoint).length,j=E.filter(q=>q.connectivity==="online").length,x=E.filter(q=>q.physicalInstalled&&!!q.hardwareBinding).length,f=d.filter(q=>p.get(q.id)?.deviceCount),h=f.filter(q=>e.edgeSyncByFloor[q.id]?.lastSyncedAt&&!e.edgeSyncByFloor[q.id]?.dirty).length,F=f.filter(q=>!!p.get(q.id)?.fttRecord).length,g=d.filter(q=>!p.get(q.id)?.deviceCount),ne=`${f.length} 层已有登记设备 · ${g.length} 层待登记`,z=y?[d.length?`已读 ${d.length} 层中，${ne}`:"设备登记状态待核实",`${y} 层读取失败/无权`].join(" · "):ne,U=new Map(s.map(q=>[q.id,Br(e,q.id,p.get(q.id))])),ve=v.filter(q=>U.get(q.id)?.curDelivery?.status==="delivered").length,H=v.filter(q=>U.get(q.id)?.curDelivery?.status==="frozen").length,ie=v.filter(q=>p.get(q.id)?.readyForFormalFreeze&&!U.get(q.id)?.curDelivery).length,we=[];ie>0&&we.push(`待冻结 ${ie} 层`),H>0&&we.push(`待签收 ${H} 层`),ve>0&&we.push(`已交付 ${ve} 层`);const Ne=e.acceptanceFilter,he=Ne==="active"?f:Ne==="pending"?g:s,Ce=[["底图",r,v.length,"层"],["设备标记",b,E.length,"台"],["现场核验",x,E.length,"台"],["设备在线",j,E.length,"台"],["边缘同步",h,f.length,"层"],["全层自检",F,f.length,"层"],["签收交付",ve,v.length,"层"]],Fe=f.flatMap(q=>(e.buildingDevicesByFloor.get(q.id)??[]).flatMap(B=>{const W=B.planPoint?!B.hardwareBinding||!B.physicalInstalled?"待绑定或复核":B.connectivity!=="online"?"待恢复连接":"":"待标记";return W?[{floor:q,device:B,problem:W}]:[]})),Ee=f.find(q=>!U.get(q.id)?.curDelivery)??f.find(q=>U.get(q.id)?.curDelivery?.status==="frozen")??v[0],Oe=()=>{if(!Ee)return"";const q=o(Ee.id),B=(Pe,Qe)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(Ee.id))}</span><button class="pacom-btn pacom-btn--primary" ${Qe}>${o(Pe)}</button></div>`,W=p.get(Ee.id),Y=U.get(Ee.id)?.curDelivery;if(W.deviceLoadState!=="loaded")return W.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':B("重新读取设备",'data-refresh-dep="1"');if(Y?.status==="delivered")return"";if(Y)return B("查看交付快照",`data-open-snapshot="${o(Y.batch.id)}"`);if(!n)return"";if(!W.hasPlan||W.blockers.some(Pe=>Pe.includes("边界")||Pe.includes("轮廓")))return B("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${q}"`);if(W.planAlert)return B("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`);const N=Fe.find(Pe=>Pe.floor.id===Ee.id);return N?B(`处理 ${N.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${q}" data-matrix-device="${o(N.device.id)}"`):W.deviceCount?W.syncDirty?B("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${q}"`):!W.fttRecord&&e.canDiagnose?B("执行全层自检",`data-floor-ftt="${q}"`):W.readyForFormalFreeze?B("冻结本层基线",`data-open-freeze-floor="${q}"`):"":B("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${q}"`)},Me=e.batchFttResult&&s.some(q=>q.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(q=>q.buildingId)).size} · ${s.length} 个楼层</span>${Rs("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${v.length} 层 · 暂缓 ${w} 层 · ${z}</p>
    <div class="dep-progress-steps">${Ce.map(([q,B,W,Y])=>{const N=y>0&&q!=="底图",Pe=N?d.length&&W&&q!=="签收交付"?`已读 ${B} / ${W} ${Y} · 部分楼层未读取`:"数据未读全":W?`${B} / ${W} ${Y}`:"不适用";return`<div><span>${q}</span><strong>${Pe}</strong>${W&&!N?`<progress aria-label="${q}" value="${B}" max="${W}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Oe():""}
    ${Fe.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Fe.length} 台</span></h3>${Fe.map(({floor:q,device:B,problem:W})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(q.id)}" data-matrix-device="${o(B.id)}"><strong>${o(B.name)}</strong><span>${o(l(q.id))} · ${W}</span>${Le("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${Me?`<div class="pacom-banner ${Me.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(Me.floorName)} ｜ ${Me.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${Me.passed}/${Me.total} 台${Me.failedNames.length?` ｜ 异常：${o(Me.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Le("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${we.length>0?`当前验收进展：${we.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",f.length],["pending","待登记设备",g.length]].map(([q,B,W])=>{const Y=q==="all"||!y?W:d.length?`已读 ${W}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Ne===q}" id="dep-accept-tab-${q}" aria-controls="dep-accept-floor-panel" data-acc-filter="${q}">${B} ${Y}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${Ne}">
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
                  ${he.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${y&&Ne!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:he.map(q=>{const B=e.buildingDevicesByFloor.get(q.id)??[],W=t.zones.filter(A=>A.floorId===q.id),Y=p.get(q.id),N=B.some(A=>A.connectivity!=="online"&&!gn(A)),Pe=N?"device_list":"device_network",Qe=U.get(q.id),X=Qe.curDelivery,ce=e.buildingDeliveries.find(A=>A.floorId===q.id&&A.status!=="draft"),Ge=Qe.label,ke=Qe.cls,D=a.deferredFloors&&!X;return`
                              <tr style="${Y.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(q.id))}</strong>
                                    <span class="pacom-row-sub">${q.areaSqm?`${q.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Qe.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(Qe.currentVersionTag)}</div>`:ce?`<div class="pacom-row-sub dep-nowrap">历史 ${o(ce.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(q.id)}">
                                    <span class="pacom-dot ${Y.planAlert?"pacom-dot--warning":Y.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${Y.planAlert?"换图待核对":Y.hasPlan?`已传图 ｜ ${W.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${Y.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${Y.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(q.id)}">
                                        <span class="pacom-dot ${B.length>0&&Y.placedCount===B.length&&!Y.planAlert?"pacom-dot--online":B.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${B.length>0?`${Y.placedCount}/${B.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Y.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${B.length?"":"disabled"} data-matrix-nav="${Pe}" data-matrix-floor="${o(q.id)}" ${N?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${B.length>0&&Y.onlineCount===B.length?"pacom-dot--online":B.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${B.length>0?`${Y.onlineCount}/${B.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Y.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${B.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(q.id)}">
                                        <span class="pacom-dot ${B.length>0&&Y.boundVerifiedCount===B.length?"pacom-dot--online":B.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${B.length>0?`${Y.boundVerifiedCount}/${B.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${ke}" title="${o(Y.blockers.join("；"))}">${Ge}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${D?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(q.id)}" data-defer-next="${Y.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${Y.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!Y.deferred&&B.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(q.id)}" ${!n||!e.canDiagnose||Y.blockers.some(A=>!A.includes("FTT"))?`disabled title="${o(Y.blockers.filter(A=>!A.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${X?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(X.batch.id)}">查看交付</button>`:X?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(X.batch.id)}">${mn(e,X.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(q.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${Y.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${Pn("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(q=>{const B=l(q.floorId),W=mn(e,q),Y=e.deliverySnapshotMetaMap[q.id];return`
                          <tr style="${W.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(q.versionTag)}</div>

                            </td>
                            <td>${o(B)}</td>
                            <td><strong>${q.verifiedCount}</strong> / ${q.deviceCount} 台</td>
                            <td>
                              <div>${o(q.frozenBy)}${W.isRejected&&Y?.rejectedBy?` → ${o(Y.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(q.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${W.badgeCls}">${W.badgeLabel}</span><div class="pacom-row-sub">${W.actionLabel} · ${o(W.validityLabel)}</div>${q.status==="frozen"&&(W.missingEvidence||W.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${W.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(q.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(q.id)}">${q.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Fl(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function pi(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function Gd(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(E=>E.open),i=l.at(-1),p=document.activeElement,v=Fl(i??e,p),w=p?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),r=p?.closest("[popover]")?.id,d=r?e.querySelector(`[popovertarget="${CSS.escape(r)}"]`):p?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),y=Fl(e,d??null);return function(){if(!e.isConnected)return;const b=a(),j=b.at(-1),x=i&&!b.some(h=>n(h)===n(i)),f=x?t.get(n(i)):void 0;for(const h of l)b.some(F=>n(F)===n(h))||t.delete(n(h));j&&!l.some(h=>n(h)===n(j))&&t.set(n(j),y??v);for(const h of b)l.some(F=>n(F)===n(h))&&h.setAttribute("data-redrawn",""),h.showModal();if(j){if(x&&pi(j,f)||n(j)===n(i)&&pi(j,v))return;(j.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??j.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else x?pi(e,f)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):w&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(w)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Kd(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function ro(e,t){return e==="roof"?{kind:e,level:Qt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function _l(e){if(e==="RF")return ro("roof",Qt.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Qt[l]?null:ro(l,s)}function Fs(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Qt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Qt.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>Qt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Qt.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(ro("above",s));for(let s=1;s<=Number(n);s+=1)t.push(ro("below",s));if(e.hasRoof&&t.push(ro("roof",Qt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Qt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Qt.total} 个楼层。`};const l=new Set;for(const i of s){const p=i.split("-"),v=_l(p[0]??""),w=p.length===2?_l(p[1]??""):null;if(!v||p.length>2||p.length===2&&(!w||v.kind!==w.kind||v.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Qt.above}F、B1–B${Qt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const r=[];if(w){const d=Math.min(Math.abs(v.level),Math.abs(w.level)),y=Math.max(Math.abs(v.level),Math.abs(w.level));for(let E=d;E<=y;E+=1)r.push(ro(v.kind,E))}else r.push(v);for(const d of r){if(l.has(d.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${d.name} 重复，请删除重复项或重叠范围。`};l.add(d.name),t.push(d)}if(t.length>Qt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Qt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function sn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function Dl(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function Vr(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Fs(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const Tl=new WeakSet;function Yd(e){if(!e.matches("[data-create-bld]")||Tl.has(e))return;Tl.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",p={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(d=>{const y=d.dataset.projectFloorPanel===l;d.hidden=!y,d.querySelectorAll("input").forEach(E=>{E.disabled=i||!y,E.required=y&&(E.name==="bAbove"||E.name==="bSelectedFloors"),E.removeAttribute("aria-invalid")})});const v=Fs(p);if(!v.ok&&l){const d={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[v.field];e.querySelector(`[name="${d}"]`)?.setAttribute("aria-invalid","true")}const w=e.querySelector("[data-project-floor-preview]"),r=Vr(p);w&&w.innerHTML!==r&&(w.innerHTML=r)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function Xd(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,p=t.buildings.find(r=>r.id===e.activeBuildingId)??(i?t.buildings.find(r=>r.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(ql(e.registration,e.organizationName??e.session.orgName??""));const v=e.editingProject;if(e.showEditProjectModal&&e.registration&&v&&s.push(ql(e.registration,e.organizationName??e.session.orgName??"",{project:v,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(v.id),deleteSection:e.session.scope.canEditDeployment?Dl("proj",v.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const r=e.bldFormDraft,d={floorMode:r?.floorMode??"",above:r?.above??"",below:r?.below??"",hasRoof:r?.hasRoof??!1,selectedFloors:r?.selectedFloors??""},y=a&&n.createBuilding,E=y?"":"disabled",b=y&&d.floorMode==="whole"?"":"disabled",j=y&&d.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${o(i.id)}" data-floor-plan-readonly="${!y}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${o(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(r?.name??"")}" required ${E} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${d.floorMode==="whole"?"checked":""} required ${E} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${d.floorMode==="selected"?"checked":""} required ${E} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${d.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Qt.above}" step="1" placeholder="填写实际层数" value="${o(d.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${d.floorMode==="whole"?"required":""} ${b} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Qt.below}" step="1" placeholder="留空表示无地下楼层" value="${o(d.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${b} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${d.hasRoof?"checked":""} ${b} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${d.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(d.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${d.floorMode==="selected"?"required":""} ${j} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${Vr(d)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${o(r?.area??"")}" ${E} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${o(r?.stdFloorArea??"")}" ${E} /></label>
            ${Ci("building","newBldImg",r?.imageUrl,void 0,y,!!r?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const w=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId)??null:null;if(w){const r=e.bldFormDraft,d=e.sortedBuildingFloors(w.id),y=w.managedFloorMode==="selected",E=e.hasFullSpatialInventory&&w.managedFloorMode==="whole"?Ui(w,d,e.tree.projectSpaces):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${o(w.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${o(t.projects.find(b=>b.id===w.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(r?.name??w.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${y?"指定楼层":w.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${y?o(d.map(b=>b.name).join("、")||"尚无已建楼层"):`地上 ${w.aboveFloors} 层 · 地下 ${w.belowFloors} 层${w.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${y?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Qt.above}" value="${o(r?.above??w.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Qt.below}" value="${o(r?.below??w.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${y?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${r?.hasRoof??w.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${E.length>0?`<span class="pacom-row-sub">已建 ${d.length} 个楼层，待补齐 ${E.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${d.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(r?.area??w.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Ci("building","bldImgUpload",r?.imageUrl??w.imageUrl,void 0,a&&n.spatial,!!r?.imageUrl&&r.imageUrl!==w.imageUrl)}
            ${Dl("building",w.id)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" disabled>保存更改</button>
            </div>
          </div>
        </form>
      </dialog>`)}if(e.showNewFloorModal&&p){const r=e.floorFormDraft;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增楼层">
        <form class="dep-modal-card dep-modal-card--sm" data-create-floor="${o(p.id)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增楼层（${o(p.name)}）</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${sn(e.modalError)}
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
      </dialog>`)}if(e.showBatchModal&&p){const r=e.sortedBuildingFloors(p.id),{counts:d,duplicates:y,missing:E,ready:b}=ur(e.pendingBatchUploads,r),j=d.size,x=y.size>0,f=Array.from(d.keys()).filter(h=>!!r.find(F=>F.id===h)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(h=>h.id===p.projectId)?.name??"")} / ${o(p.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${sn(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(p.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(p.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${x?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${y.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:f>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${f} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${j} 层 · 待选 ${E} 张 · 重复 ${y.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(h=>{const F=!!(h.matchedFloorId&&y.has(h.matchedFloorId)),g=h.matchedFloorId?!!r.find(ne=>ne.id===h.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${F?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(h.file.name)}">${o(h.file.name)}</div>
                              ${F?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':g?'<span class="pacom-row-sub">将覆盖已有底图</span>':h.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(h.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(h.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(ne=>`<option value="${o(ne.id)}" ${h.matchedFloorId===ne.id?"selected":""}>${o(ne.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${o(h.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${h.error?`<span role="alert">${o(h.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(o).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!b||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${j} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&p){const r=t.floors.find(y=>y.id===e.copyZoneSourceFloorId),d=e.sortedBuildingFloors(p.id).filter(y=>y.id!==e.copyZoneSourceFloorId);r&&d.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(r.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${sn(e.modalError)}
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="pacom-row-sub">复用名称和类型，目标层需单独绘制轮廓。已选 ${e.copyTargetFloorIds.size} 层。</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="empty">空白地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="above">全部地上层</button>
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-copy-preset="clear">清空</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${d.map(y=>{const E=e.copyTargetFloorIds.has(y.id),b=t.zones.filter(j=>j.floorId===y.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${E?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(y.id)}" data-copy-target-floor="${o(y.id)}" ${E?"checked":""} style="margin:0;" />
                        <span>${o(y.name)}${b>0?` (${b}区)`:""}</span>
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
        </dialog>`)}if(e.showNewDevModal){const r=t.zones.filter(d=>d.floorId===e.activeFloorId);s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="新增设备">
        <form class="dep-modal-card" data-create-dev="1">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">新增设备</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${sn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">设备名称</span>
              <input class="pacom-input" name="devName" placeholder="如：703 会议室三控面板" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">设备类型</span>
                <select class="pacom-select" name="devPreset">${Mi.map(d=>`<option value="${d.key}">${d.label}</option>`).join("")}</select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">所属功能区</span>
                <select class="pacom-select" name="devZone">
                  <option value="">暂不分配</option>
                  ${r.map(d=>`<option value="${o(d.id)}">${o(d.name)}</option>`).join("")}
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
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(F=>F.id===e.groupModal.groupId)??null:null,d=e.groupModal.track,y=_i[d],E=y.includes(e.groupModal.draftType)?e.groupModal.draftType:y[0],b=new Set(e.groupModal.draftMemberIds),j=d==="mesh_auto"?e.floorDevices.filter(F=>F.category==="gateway"):[],x=new Set(j.map(F=>F.id));d==="mesh_auto"&&x.forEach(F=>b.add(F));const f=d==="mesh_auto"?e.floorDevices.filter(F=>gn(F)&&F.category!=="gateway"):e.floorDevices,h=d==="mesh_auto"&&E.includes("灯")&&!f.some(F=>F.category==="lighting"&&b.has(F.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${sn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">分组名称</span>
              <input class="pacom-input" name="gName" data-group-draft-name="1" placeholder="如：7F 西侧办公区联动组" value="${o(e.groupModal.draftName)}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">运行模式</span>
                <select class="pacom-select" name="gTrack" data-group-modal-track="1">
                  <option value="mesh_auto" ${d==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${d==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${y.map(F=>`<option value="${F}" ${E===F?"selected":""}>${F}</option>`).join("")}
                </select>
              </label>
            </div>
            ${d==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${j.length>0?o(j.map(F=>F.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${j.map(F=>`<input type="hidden" name="gMemberIds" value="${o(F.id)}" />`).join("")}
                   </div>`:""}
            ${h?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${f.length} 台）</span>
                  ${Pn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${d==="mesh_auto"&&f.some(F=>F.category==="lighting"||F.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${f.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':f.map(F=>{const g=b.has(F.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(F.id)}" ${g?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(F.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${To[F.category]}</span>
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
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(h=>h.id===e.connModal.connectionId)??null:null,d=e.connFormDraft,y=r?.projectId??d?.projectId??"",E=t.buildings.filter(h=>h.projectId===y),b=d?.buildingId??r?.buildingId??"",j=b?e.sortedBuildingFloors(b):[],x=d?.floorId??r?.floorId??"",f=d?.protocol??r?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${sn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${r||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(h=>h.id===y)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(h=>`<option value="${o(h.id)}" ${h.id===y?"selected":""}>${o(h.name)}</option>`).join("")}</select>`}
            </label>
            <label class="dep-field">
              <span class="dep-field-label">通道名称</span>
              <input class="pacom-input" name="cName" placeholder="如：E栋 8F 中央空调网关" value="${o(d?.name??r?.name??"")}" required />
            </label>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">服务楼宇</span>
                <select class="pacom-select" name="cBuilding" data-conn-bld-select="1">
                  <option value="">全项目通用</option>
                  ${E.map(h=>`<option value="${o(h.id)}" ${b===h.id?"selected":""}>${o(h.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${b?"":"disabled"}>
                  <option value="">${b?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${j.map(h=>`<option value="${o(h.id)}" ${x===h.id?"selected":""}>${o(h.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([h,F])=>`<option value="${h}" ${f===h?"selected":""}>${F}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网关端点</span>
                <input class="pacom-input" name="cEndpoint" placeholder="如：10.7.8.20:47808" value="${o(d?.endpoint??r?.endpoint??"")}" required />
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
      </dialog>`)}if(e.showFreezeModal){const d=t.floors.find(F=>F.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(F.id))?.id??"",y=t.floors.find(F=>F.id===d),E=d?po(e,d):null,b=d&&!E?.deferred?Ni(e,d):null,j=!E||E.deviceCount===0,x=!!E?.deferred,f=!!b,h=!!E?.readyForFormalFreeze&&!f;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(d)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${h?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Pn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${sn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(en(t,d,!0))}</strong></div>
            ${x?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(y?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:j?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:f&&b?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${b.status==="delivered"?`当前基线已完成签收交付（${o(b.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(b.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${b.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:h?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(y?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${E.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(E.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${j||x||f?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(h?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${f&&b?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(b.batch.id)}">${b.status==="delivered"?"查看交付":mn(e,b.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!j&&!x&&!h&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(d)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${h?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!h?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:r,error:d}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(r.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Le("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(d||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${d?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:r,meta:d}=e.snapshotDetailModal,y=mn(e,r,d),E=d.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(r.versionTag)}</span>
              <span class="pacom-badge ${y.badgeCls}">${y.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${sn(e.modalError)}
            <p class="pacom-row-sub">${o(y.actionLabel)} · ${o(y.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(d.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(d.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${d.planVersion>0?`v${d.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${d.edgeSyncVersion?`v${d.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${r.verifiedCount} / ${r.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(r.frozenBy)} ｜ 时间：${o(r.frozenAt.replace("T"," ").slice(0,19))}${d.fttPassedAt?` ｜ 自检凭证：${o(d.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${E?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${d.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':d.devices.map(b=>{const j=ja(b.connectivity,b.bound),x=b.placed&&b.planX!==void 0&&b.planY!==void 0?`${Math.round(b.planX*100)}% / ${Math.round(b.planY*100)}%`:b.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(b.name)}</strong>
                                          <div class="pacom-row-sub">${o(b.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${x}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${b.bound?`${o((b.protocol??"").toUpperCase())} ${o(b.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o(b.gatewayName??"—")}${b.portOrChannel?` ｜ ${o(b.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o(b.paramsSummary??"未记录参数")}</span><div>${b.diagnostic?`${b.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o(b.diagnostic.recordedAt)} · ${o(b.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${b.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${b.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${j.cls}" style="margin-left:4px;">${j.label}</span>
                                        </td>
                                      </tr>`}).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>`}
            ${r.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${o(d.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${d.signedOffAt?`签收时间：${o(d.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${o(d.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:y.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:y.missingEvidence?E?`<div class="pacom-row-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:y.canSignOff&&n.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                         </div>`:y.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${d.rejectedBy?`（退回人：${o(d.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${d.rejectedAt?`时间：${o(d.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(d.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${r.status==="frozen"?o(y.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const r=t.floors.find(j=>j.id===e.planSwapReviewFloorId),d=e.planChangeAlerts[e.planSwapReviewFloorId],E=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(j=>!!j.planPoint),b=e.lightMarkers.filter(j=>j.floorId===e.planSwapReviewFloorId);if(r&&d){const j=Rn(r),x=a&&e.session.scope.allowedFloorIds.includes(r.id)&&!e.session.scope.allowedZoneIds?.length,f=j?"先回到该层配置，复核管理边界后再确认点位。":x?"":"确认全层点位需要该楼层的完整部署权限。",h=[...E.map(F=>({name:F.name,point:F.planPoint})),...b.map(F=>({name:F.label,point:F}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(r.name)} ｜ v${d.previousVersion} → v${d.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${E.length} 台 ｜ 关联回路灯点 ${b.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${h.length?h.map(({name:F,point:g})=>`<div class="dep-check-item">
                  <span>${o(F)}</span>
                  <span class="pacom-row-sub">${Math.round(g.x*100)}%, ${Math.round(g.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${f?`<p class="pacom-row-sub">${o(f)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(r.id)}" ${f?"disabled":""}>确认点位核对无误</button>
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
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const Pl={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},Rl=4*1024*1024;function Wr(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(Pl,a)?Pl[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function Zr(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(Rl/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=Wr(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>Rl)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,p=>p.charCodeAt(0))],{type:l})}}function Gr(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function ws(e,t,a,n,s,l){return!n||!a.canEditDeployment||!rn(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":or(s)}function zl(e,t,a,n,s,l,i){const p=a.buildings.filter(h=>e==="project"?h.projectId===t:h.id===t),v=new Set(p.map(h=>h.id)),w=e==="project"?t:p[0]?.projectId,r=e==="project"?(a.projectSpaces??[]).filter(h=>h.projectId===t):[],d=[...a.floors.filter(h=>v.has(h.buildingId)),...r.flatMap(h=>h.floors)],y=s&&n.canEditDeployment&&w!==void 0&&a.projects.some(h=>h.id===w)&&n.allowedProjectIds.includes(w)&&p.every(h=>n.allowedBuildingIds.includes(h.id))&&r.every(h=>n.allowedProjectSpaceIds?.includes(h.id))&&d.every(h=>n.allowedFloorIds.includes(h.id))&&!n.allowedZoneIds?.length,E=new Map;for(const h of d){const F=l.get(h.id);y&&F&&i[h.id]?.state==="loaded"&&F.every(g=>g.floorId===h.id)&&E.set(h.id,F)}const b=new Map;let j=!1;function x(){if(!y)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!j&&b.size)return{state:"retry",reason:[...b.values()].some(g=>g==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(E.size!==d.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const h=or([...E.values()].flat());return{state:h?"blocked":"ready",reason:h}}async function f(h,F){if(j||!y)return;const g=d.filter(ne=>!E.has(ne.id));j=!0;try{for(let ne=0;ne<g.length&&F();ne+=4)await Promise.all(g.slice(ne,ne+4).map(async z=>{try{const U=await h(z.id);if(U.some(ve=>ve.floorId!==z.id))throw new Error("设备清单与楼层不符");E.set(z.id,U),b.delete(z.id)}catch(U){b.set(z.id,Ia(U).status)}}))}finally{j=!1}}return{kind:e,id:t,status:x,readMissing:f}}const Jd="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Qd=600,ep=300,tp=200;let ap=0;function Hi(e){const t=new AbortController;let a,n,s,l,i;function p(){clearTimeout(s),n=void 0}function v(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function w(){if(v(),!a)return;const{trigger:g,panel:ne,placeholder:z}=a;a=void 0,g.hasAttribute("data-info-hint")||g.setAttribute("aria-expanded","false");const U=(g.getAttribute("aria-describedby")??"").split(/\s+/).filter(ve=>ve&&ve!==ne.id);U.length?g.setAttribute("aria-describedby",U.join(" ")):g.removeAttribute("aria-describedby"),z||g.removeAttribute("aria-controls"),ne.popover==="manual"&&(ne.hidePopover(),ne.removeAttribute("popover")),ne.hidden=!0,z?.isConnected?z.replaceWith(ne):ne.remove()}function r(){p(),w()}function d(){if(!a)return;const{trigger:g,panel:ne}=a;if(!g.isConnected||!g.getClientRects().length)return r();const z=g.getBoundingClientRect(),U=12,ve=ne.offsetWidth,H=ne.offsetHeight,ie=(Ce,Fe)=>Math.max(U,Math.min(Ce,Fe-U));let we=ie(z.left+(z.width-ve)/2,window.innerWidth-ve),Ne=z.top-H-4,he="top";Ne<U&&(he="bottom",Ne=z.bottom+4),g.hasAttribute("data-info-hint")&&window.innerWidth>=961&&z.right+8+ve<=window.innerWidth-U&&(he="right",we=z.right+8,Ne=z.top+(z.height-H)/2),ne.dataset.side=he,ne.style.left=Math.round(we)+"px",ne.style.top=Math.round(ie(Ne,window.innerHeight-H))+"px"}function y(g,ne){if(!g.isConnected||!g.getClientRects().length)return;if(a?.trigger!==g){r();const U=g.dataset.infoTrigger?document.getElementById(g.dataset.infoTrigger):null;if(g.dataset.infoTrigger&&!U)return;const ve=U??document.createElement("div"),H=U?document.createComment("info"):void 0;if(H&&ve.replaceWith(H),!U)if(ve.id="pacom-info-"+ ++ap,ve.className="pacom-info-popover",ve.textContent=g.dataset.infoHint??g.dataset.infoNote??"",g.hasAttribute("data-info-hint"))ve.dataset.menuHint="";else{const Ne=document.createElement("span");Ne.className="pacom-info-title",Ne.textContent=g.getAttribute("aria-label"),ve.prepend(Ne),g.setAttribute("aria-controls",ve.id)}const ie=g.closest('dialog:modal,[aria-modal="true"]');(ie??document.body).appendChild(ve),ve.tabIndex=-1,ve.hidden=!1,ie&&typeof ve.showPopover=="function"&&(ve.popover="manual",ve.showPopover());const we=[g.getAttribute("aria-describedby"),ve.id].filter(Boolean).join(" ");g.setAttribute("aria-describedby",we),a={trigger:g,panel:ve,placeholder:H,display:ne}}const{panel:z}=a;v(),a.display=ne,z.dataset.display=ne,z.setAttribute("role",ne==="pinned"?"dialog":"tooltip"),ne==="pinned"?(z.setAttribute("aria-modal","false"),z.setAttribute("aria-label",g.getAttribute("aria-label")??g.textContent?.trim()??"")):(z.removeAttribute("aria-modal"),z.removeAttribute("aria-label")),g.hasAttribute("data-info-hint")||g.setAttribute("aria-expanded",String(ne==="pinned")),d()}function E(g){const ne=g instanceof Element?g.closest(Jd):null;return ne&&e.contains(ne)&&!ne.matches(":disabled")?ne:null}function b(g){return g instanceof Node&&a&&(a.trigger.contains(g)||a.panel.contains(g))}function j(g){return g.hasAttribute("data-info-preview")||g.hasAttribute("data-info-note")||g.hasAttribute("data-info-hint")}function x(){v(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return w();a.panel.dataset.exiting="",l=window.setTimeout(w,tp)}},ep)}function f(g){if(g.pointerType!=="mouse")return;const ne=i;if(ne&&(g.clientX<ne.left||g.clientX>=ne.right||g.clientY<ne.top||g.clientY>=ne.bottom)&&(i=void 0),b(g.target))return v();const z=E(g.target);z?.hasAttribute("data-info-hint")&&i||!z||g.relatedTarget instanceof Node&&z.contains(g.relatedTarget)||!j(z)||a?.display==="pinned"||(p(),n=z,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&y(z,"preview")},z.hasAttribute("data-info-hint")?0:Qd))}function h(g){if(g.pointerType!=="mouse")return;const ne=g.relatedTarget instanceof Node?g.relatedTarget:null;n&&!n.contains(ne)&&p(),a?.display==="preview"&&b(g.target)&&!b(ne)&&!a.trigger.matches(":focus-visible")&&x()}const F={signal:t.signal};return document.addEventListener("pointerover",f,F),document.addEventListener("pointerout",h,F),document.addEventListener("click",g=>{const ne=E(g.target);ne?.hasAttribute("data-info-hint")&&(i=ne.matches(":hover")?ne.getBoundingClientRect():void 0,r())},{...F,capture:!0}),document.addEventListener("focusin",g=>{const ne=E(g.target);ne&&j(ne)&&ne.matches(":focus-visible")&&a?.display!=="pinned"&&(p(),y(ne,"preview"))},F),document.addEventListener("focusout",g=>{b(g.target)&&!b(g.relatedTarget)&&r()},F),document.addEventListener("pointerdown",g=>{a&&!b(g.target)?r():p()},{...F,capture:!0}),document.addEventListener("click",g=>{const ne=E(g.target);!ne||ne.hasAttribute("data-info-hint")||(g.preventDefault(),a?.trigger===ne&&a.display==="pinned"?r():y(ne,"pinned"))},F),document.addEventListener("keydown",g=>{if(i=void 0,g.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),r();return}if(g.key!=="Escape"||(p(),!a))return;g.preventDefault(),g.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),r()},{...F,capture:!0}),window.addEventListener("resize",d,F),window.addEventListener("scroll",d,{...F,capture:!0}),{close:r,destroy(){t.abort(),r()}}}const Kr={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},np=new Set(Object.values(Kr).flatMap(e=>e.fields.map(([t])=>t)));function op(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>np.has(a)&&Number.isFinite(n))}function Yr(e){return Kr[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function sp(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=Yr(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([p,v,w,r,d],y)=>{const E=a.values?.[p];return`<label class="dep-field"${l.length===3&&y===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${v}</span>
        <input class="pacom-input" name="${p}" type="number" min="${w}" max="${r}" step="${d??1}" value="${Number.isFinite(E)?E:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function Bl(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of Yr(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Di(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Vi(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Rn(e)?" needs-review":""}" points="${Di(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const p=a.selectedId===i.id,v=uo(i,e),w=a.action==="filter-zone"&&p?"all":i.id,r=a.action?` data-${a.action}="${o(w)}"`:"",d=a.detail?.(i),y=o(i.name+(v?" · 待复核":"")+(d?` · ${d}`:""));if(s.push(`<polygon class="plan-zone-shape${p?" is-selected":""}${v?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${Di(i.outline.vertices)}"${r}><title>${y}</title></polygon>`),a.labels===!1)continue;const E=fc(i.outline.vertices);if(!E)continue;const b=`left:${E.x*100}%;top:${E.y*100}%`;l.push(r?`<button type="button" class="plan-zone-label" style="${b}"${r} aria-pressed="${p}">${y}</button>`:`<span class="plan-zone-label" style="${b}">${y}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Po(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Xr(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${Le("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function Jr(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(b=>b.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Pr(e.activeFloorId)},i=e.lightMarkers.filter(b=>b.deviceId===a.id),p=ja(a.connectivity,!!a.hardwareBinding),v=Po(n,s.lightMarkers,"待后端回路灯点接口对接"),w=Po(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),r=Po(n,s.manageDevice,"待后端设备管理接口对接"),d=e.tree.zones.filter(b=>b.floorId===e.activeFloorId),y=e.floorDevices.filter(b=>b.category==="gateway"),E=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:y[0]?.id??""),protocol:a.hardwareBinding?.protocol??Fi[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${p.cls}">${p.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(e.getZoneLabel(a.logicalZoneId))} ｜ ${o(To[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${r}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Le("x",16)}</button>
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
                ${d.map(b=>`<option value="${o(b.id)}" ${a.logicalZoneId===b.id?"selected":""}>${o(b.name)}</option>`).join("")}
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${o(a.id)}" ${v}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(b=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(b.channel)}</strong> ｜ ${o(b.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(b.id)}" ${v}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${gn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Pn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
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
                    ${y.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${y.map(b=>`<option value="${o(b.id)}" ${E.gatewayId===b.id?"selected":""}>${o(b.name)}${b.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Fi.map(b=>`<option value="${b}" ${E.protocol===b?"selected":""}>${b.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(E.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(E.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${E.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${o(E.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${E.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:sp(e,a)}
      </div>
    </aside>
  `}function ip(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${vn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(f=>f.id===e.activeFloorId)??s[0],i=e.floorDevices,p=t.zones.filter(f=>f.floorId===e.activeFloorId),v=e.drawerOpen?i.find(f=>f.id===e.selectedId)??null:null,w=e.canvasSearch.trim().toLowerCase(),r=i.filter(f=>!(e.deviceFilter==="unverified"&&f.physicalInstalled||e.deviceFilter==="unplaced"&&f.planPoint||w&&!`${f.name} ${e.getZoneLabel(f.logicalZoneId)}`.toLowerCase().includes(w))),d=i.filter(f=>!f.planPoint).length,y=e.planChangeAlerts[e.activeFloorId]??null,E=i.find(f=>f.category==="lighting")??null,b=e.canvasBrush==="light_marker"&&v?.category==="lighting"&&a&&n.lightMarkers,j=!!l?.plan,x=Po(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${j?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Le("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Le("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${d>0?` ｜ 未标记 ${d}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${o(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${r.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Le("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(f=>!f.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(f=>!f.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${r.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':r.map(f=>`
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Le("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&v?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(v.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:b?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(v.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${E?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(E.id)}">选中 ${o(El(E))}</button>`:""}
                   </div>`:y?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${y.currentVersion}，请核对本层 ${i.filter(f=>f.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!p.some(f=>f.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||b?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${Vi(l,p,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(f=>f.planPoint).map(f=>{const h=a&&e.canvasBrush==="device"&&!e.placingMode,F=f.connectivity==="online"&&!f.physicalInstalled?"pacom-dot--warning":ja(f.connectivity,!!f.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${f.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${f.connectivity==="offline"?"pacom-pin--offline":""} ${h?"is-draggable":""}"
                          style="left:${(f.planPoint.x*100).toFixed(2)}%; top:${(f.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(f.id)}" ${h?`data-drag-pin="${o(f.id)}"`:""}
                          title="${o(f.name)}${f.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${h?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${F}"></span>
                          <span>${o(El(f))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(f=>i.some(h=>h.id===f.deviceId)).map(f=>`
                            <span class="dep-light-dot" style="left:${(f.x*100).toFixed(1)}%; top:${(f.y*100).toFixed(1)}%;" title="${o(f.label)}（${o(f.channel)}）">
                              ${Le("sparkles",12)}<span>${o(f.label.slice(0,6))}</span>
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
                               <input type="file" name="markingNoPlanUpload_${o(e.activeFloorId)}" accept="image/*" data-upload-floor="${o(e.activeFloorId)}" style="display:none;" ${x} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${vr(s,e.activeFloorId,"scrubber-floor")}

        ${j?`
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
      ${Jr(e,!1)}
    </div>
  `}function lp(e){if(e.tree.projects.length===0)return vn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=dr(e),s=a.filter(j=>j.connectivity==="online").length,l=a.filter(j=>j.connectivity==="offline").length,i=a.filter(zi).length,p=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),v=e.floorDeviceLoadState??{},w=t?Object.entries(v).filter(([,j])=>j.state!=="loaded"):e.activeFloorId&&v[e.activeFloorId]&&v[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,v[e.activeFloorId]]]:[],r=w.length>0,d=j=>r?"":`（${j}）`,y=t?Object.values(v).filter(j=>j.state==="loaded").length:r?0:1,E=r&&w.every(([,j])=>j.state==="forbidden"),b=r?y===0?E?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${y} 层，另有 ${w.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Rs("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${o(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${d(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${d(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${d(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${d(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${d(a.filter(j=>!j.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(To).map(j=>`<option value="${j}" ${e.listCategoryFilter===j?"selected":""}>${To[j]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Le("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(b)}</span>
        </div>

        ${e.inventoryView==="topology"?Hr(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?r?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${E?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(w.map(([,j])=>j.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${p?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(j=>`
                          <tr style="${t?"":"cursor:pointer;"} ${j.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(j.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(j.name)}</div>
                              <div class="pacom-row-sub">${t?o(en(e.tree,j.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(j.logicalZoneId))} ｜ ${o(To[j.category])} ｜ v${j.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${j.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${j.hardwareBinding?j.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${j.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${j.physicalInstalled?"已复核":"待复核"}</span>
                                ${j.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${j.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${j.planPoint?`${Math.round(j.planPoint.x*100)}%, ${Math.round(j.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${j.hardwareBinding?`<strong>${o(j.hardwareBinding.protocol.toUpperCase())} · ${o(j.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(j.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${j.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${j.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const x=ja(j.connectivity,!!j.hardwareBinding);return`<span class="pacom-badge ${x.cls}">${x.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(j.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(j.id)}">查看绑定</button>
                                ${Xr("dep-device-"+j.id,j.name,`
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
      ${Jr(e,!0)}
    </div>
  `}function rp(e){if(e.tree.projects.length===0)return vn(e.canEdit,e.caps.spatial,"folder-kanban");const t=Po(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(r=>[r.id,r])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(r=>[r.name,...r.deviceIds.map(d=>a.get(d)?.name??"")].some(d=>d.toLowerCase().includes(n))),l=s.filter(r=>r.track==="mesh_auto"),i=s.filter(r=>r.track==="cloud_biz"),p=s.find(r=>r.id===e.selectedGroupId)??s[0],v=r=>{const d=r.map(y=>a.get(y)?.name??y).slice(0,3);return d.length===0?"暂未编排成员设备":`${d.join("、")}${r.length>3?` 等 ${r.length} 台`:""}`},w=r=>{const d=r.deviceIds.map(E=>a.get(E)),y=r.track==="mesh_auto"&&r.groupType.includes("灯")&&!d.some(E=>E?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${r.id===p?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(r.id)}" aria-expanded="${r.id===p?.id}">${o(r.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(r.groupType)}</span>
          ${y?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${r.deviceIds.length} 台成员 · ${d.filter(E=>!E||E.connectivity!=="online").length} 台待检查 ｜ ${o(v(r.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(r.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Xr("dep-group-"+r.id,r.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(r.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(r.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${o(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${Pn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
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
            ${Pn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(w).join("")}
        </div>
      </section>
    </div>
    ${p?`<section class="dep-section-card"><h3>${o(p.name)} · 成员</h3>${p.deviceIds.map(r=>{const d=a.get(r);return d?`<div class="pacom-setting-row"><span>${o(d.name)} <small>${o(ja(d.connectivity,!!d.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(r)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function cp(e){if(e.tree.projects.length===0)return vn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&gn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!gn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Rs("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?Hr(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(p=>p.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function qo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function dp(e,t,a,n="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return vn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const p=s.projects.find(w=>w.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!p)return ri(n);const v=s.buildings.filter(w=>w.projectId===p.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const w=v.find(r=>r.id===e.activeBuildingId)??v[0]??null;if(!w)return ri(n,"楼宇");if(e.session.scope.deploymentAccess==="project-directory"){const r=e.sortedBuildingFloors(w.id),d=e.projectDrill==="floor"&&r.find(E=>E.id===e.activeFloorId),y=Wi(p.name,w.name,d?d.name:void 0);if(d){const E=s.zones.filter(b=>b.floorId===d.id);return y+'<h3 class="dep-project-root-name">功能区</h3>'+(E.length?'<ul class="pacom-list">'+E.map(b=>"<li>"+o(b.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return y+Ts((s.projectSpaces??[]).filter(E=>E.relatedBuildingIds.includes(w.id)),!1)+'<h3 class="dep-project-root-name">楼层</h3>'+(r.length?r.map(E=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+o(E.id)+'">'+o(E.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const r=e.sortedBuildingFloors(w.id),d=r.find(y=>y.id===e.activeFloorId)??r[0]??null;if(d)return mp(e,p,w,r,d,t,a)}return up(e,p,w)}return ri(n,"楼宇")}function pp(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""}`}function Wi(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function up(e,t,a){const{canEdit:n,caps:s}=e,l=qo(n,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),p=i.filter(x=>!x.plan),v=p.length,w=v===1?p[0]:null,r=i.filter(x=>e.tree.zones.filter(f=>f.floorId===x.id).length===0).length,d=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?Ui(a,i,e.tree.projectSpaces):[],y=i.filter(x=>!x.areaSqm),E=y.filter(x=>x.kind==="above"?!0:x.kind==="below"?e.batchAreaIncludeBelow:x.kind==="roof"?e.batchAreaIncludeRoof:!1),b=e.floorListSearch.trim().toLowerCase(),j=i.filter(x=>{if(e.floorListFilter==="missing_plan"&&x.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(f=>f.floorId===x.id).length>0)return!1;if(b){const f=e.tree.zones.filter(h=>h.floorId===x.id).map(h=>h.name).join(" ");if(!`${x.name} ${f}`.toLowerCase().includes(b))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Wi(t.name,a.name)}
        ${Ts((e.tree.projectSpaces??[]).filter(x=>x.projectId===t.id&&x.relatedBuildingIds.includes(a.id)),!1)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${o(a.imageUrl)}" alt="${o(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${n&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${o(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${o(pp(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Le("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${o(a.id)}" ${l}>楼宇参数</button>
                   ${y.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${o(a.id)}" ${l}>批量填面积</button>`:""}
                   ${i.length>0&&d.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${o(a.id)}" ${l}>补齐缺失 ${d.length} 层</button>`:""}
                   ${i.length>0&&v===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${w?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${o(w.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o(w.id)}" accept="image/*" data-upload-floor="${o(w.id)}" ${l} />
               </label>`:v>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Le("layers",20)}</div>
          <strong class="dep-empty-title">${o(a.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${i.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${v}</button>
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${E.length===0||!n||!s.spatial?"disabled":""}>应用至 ${E.length} 个空缺层</button>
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
                ${j.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':j.map(x=>{const f=e.tree.zones.filter(h=>h.floorId===x.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(x.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${x.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(x.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${x.areaSqm?`${x.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${x.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${o(x.managementBoundary.areaName)}</span>${Rn(x)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${x.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(x.name)} 平面底图" data-lb-src="${o(x.plan.imageUrl)}" title="查看大图"><img src="${o(x.plan.imageUrl)}" alt="${o(x.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[x.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[x.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                                    <span>${x.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${o(x.id)}" accept="image/*" data-upload-floor="${o(x.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${f.length>0?`<span>${f.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(f.slice(0,2).map(h=>h.name.replace(new RegExp(`^${x.name}\\s*`,"i"),"")).join("、"))}${f.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${o(x.id)}">${n?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${j.length} / ${i.length} 层 ｜ 已传底图 ${i.length-v} 层</span>
          </div>
        </div>`}
    </div>
  `}function mp(e,t,a,n,s,l,i){const{canEdit:p,caps:v}=e,w=qo(p,v.spatial,"待后端空间建档接口对接"),r=qo(p,v.floorDocs,"待后端工程资料接口对接"),d=e.tree.zones.filter(h=>h.floorId===s.id),y=e.floorDocs.filter(h=>h.floorId===s.id),E=e.floorDevices.filter(h=>h.floorId===s.id),b=e.floorDeviceLoadState?.[s.id],j=ws(s.id,e.tree,e.session.scope,v.spatial,e.buildingDevicesByFloor.get(s.id),b),x=n.filter(h=>h.id!==s.id),f=p&&v.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Wi(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${d.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Le("building-2",16)}</button>${vr(n,s.id,"drill-floor-btn")}${s.plan?id():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${f?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${f?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${w} />
        </label>
        ${s.managementBoundary?.mode==="partial"||d.some(h=>h.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${w}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Le("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${f?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":p?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${f?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${w} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":l(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${b?.state==="loaded"?`已关联 ${E.length} 台设备`:"设备清单待核实"} ｜ ${d.length} 个功能区</span>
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
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${j?`disabled title="${o(j)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${d.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${y.length}）</button>
            </div>
            ${Pn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?d.length>0&&x.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${w}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!p||!v.floorDocs?"not-allowed":"pointer"}; opacity:${!p||!v.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${r} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${d.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Tr.map(h=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(h.key)}" data-tpl-floor="${o(s.id)}" ${w}>+ ${o(h.label)}</button>`).join("")}
                    </div>
                  </div>`:d.map(h=>e.editingZoneId===h.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(h.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(h.name)}" required ${w} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${w}>
                                  ${Object.keys(so).map(F=>`<option value="${F}" ${h.category===F?"selected":""}>${so[F]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${w}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(h.name)} <span class="pacom-badge pacom-badge--neutral">${o(so[h.category]??h.category)}</span></span><span class="pacom-row-sub">${h.outline?uo(h,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(h.id)}" ${Rn(s)?'disabled title="请先复核管理边界"':w}>${h.outline?uo(h,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(h.id)}" ${w}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(h.id)}" ${w}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(s.name)} 东侧实验区" required ${w} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${w}>
                    ${Object.keys(so).map(h=>`<option value="${h}">${so[h]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${w}>+ 添加功能区</button>
              </form>`:y.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':y.map(h=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(h.name)}</span>
                        <span class="pacom-row-sub">${o(h.boundScope)} · ${h.planVersion?`关联底图 v${h.planVersion}`:"未记录底图版本"} ｜ ${o(h.size)} ｜ ${o(h.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(h.id)}" data-doc-category="${o(h.id)}" aria-label="资料分类" style="width:108px;" ${qo(p,v.manageDocs,"待后端资料分类接口对接")}>
                          ${Td.map(F=>`<option value="${F}" ${h.category===F?"selected":""}>${F}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(h.id)}">${h.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(h.id)}" ${qo(p,v.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function ps(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(p=>p.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function Jn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function fp(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Jn(e,"bName"),area:Jn(e,"bArea"),stdFloorArea:Jn(e,"bStdFloorArea"),above:Jn(e,"bAbove"),below:Jn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Jn(e,"bSelectedFloors"),imageUrl:t}}function Ol(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const l=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(l)||l<0||l>Qt.above||!Number.isInteger(i)||i<0||i>Qt.below||!(l||i||e.hasRoof))return null;l!==t.aboveFloors&&(s.aboveFloors=l),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function Io(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function gp(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Qn=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,vp={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},us=e=>`left:${e.x*100}%;top:${e.y*100}%`;function bp(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const p=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:p,history:[],selected:-1,cursor:p.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:p,devices:v,canWrite:w}=l;if(!i.plan)return"";const r=e.get(i.id),d=r&&w(r.id)?r:void 0,y=p.find(h=>h.id===t.get(i.id)),E=Rn(i),b=!!(d&&(d.conflict||!gp(d,l))),j=!!d&&!b,x=p.filter(h=>h.outline).length,f=d?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${d?`<strong role="heading" aria-level="3">${d.id?"编辑功能区":"绘制功能区"}</strong>`:`${p.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${p.length}）</option>
            ${p.map(h=>`<option value="${o(h.id)}"${h.id===y?.id?" selected":""}>${o(h.name)}${h.outline?uo(h,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${y&&w(y.id)?`<button type="button" class="pacom-btn" data-zone-edit${E?" disabled":""}>${y.outline?uo(y,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${w()?`<button type="button" class="pacom-btn" data-zone-new${E?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${j?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(d.name)}"${f}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${f}>${Object.entries(so).map(([h,F])=>`<option value="${h}"${d.category===h?" selected":""}>${F}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${Vi(i,p,{selectedId:y?.id,omitId:j?d.id:void 0,action:d?void 0:"pick-zone",labels:!d})}
        ${v.filter(h=>h.floorId===i.id&&h.planPoint).map(h=>`<span class="dep-zone-device" data-zone-device="${o(h.id)}" style="${us(h.planPoint)}" title="${o(h.name)}"></span>`).join("")}
        ${j?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${b?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${j?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${f}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${f}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${f}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${f}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${f}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${d.saving?"保存中…":"保存功能区"}</button></div>`:!b&&(E||x<p.length)?`<p class="pacom-row-sub">${E?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${p.length-x} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,p){const{floor:v,zones:w}=i,r=l.querySelector("[data-zone-workspace]");if(!r||r.dataset.zoneWorkspace!==v.id)return;const d=B=>r.querySelector(B),y=B=>{r.isConnected&&(r.outerHTML=n(i),s(l,i,p),l.querySelector(B)?.focus())},E=B=>{t.set(v.id,B),y("[data-zone-choice]")};d("[data-zone-search]")?.addEventListener("input",B=>{const W=B.currentTarget.value.trim().toLowerCase();r.querySelectorAll("[data-zone-choice] option").forEach(Y=>{Y.hidden=!!Y.value&&!Y.text.toLowerCase().includes(W)})}),d("[data-zone-choice]")?.addEventListener("change",B=>E(B.currentTarget.value)),r.querySelectorAll("[data-pick-zone]").forEach(B=>B.addEventListener("click",()=>E(B.dataset.pickZone)));const b=w.find(B=>B.id===t.get(v.id));d("[data-zone-new]")?.addEventListener("click",()=>{a(v),y("[data-zone-name]")}),d("[data-zone-edit]")?.addEventListener("click",()=>{a(v,b),y("[data-zone-name]")}),d("[data-zone-remove]")?.addEventListener("click",()=>{b&&p.remove(b)}),d("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(v.id),y("[data-zone-choice]")}),d("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(v.id),await p.reload()});const j=e.get(v.id),x=d("[data-zone-canvas]");if(!j||!x)return;const f=j,h=d("[data-zone-vertex]"),F=d("[data-zone-save]"),g=d("[data-zone-name]"),ne=d("[data-zone-type]"),z=d("[data-zone-drop-vertex]"),U=d("[data-zone-insert]"),ve=d("[data-zone-undo]"),H=d("[data-zone-handles]"),ie=d("[data-zone-line]"),we=d("[data-zone-cursor]"),Ne=d("[data-zone-error]"),he=d("[data-zone-count]");function Ce(B){ie.setAttribute("points",Di(B)),H.innerHTML=B.map((W,Y)=>`<i class="dep-zone-handle${Y===f.selected?" is-selected":""}" style="${us(W)}"></i>`).join(""),we.style.cssText=us(f.cursor)}function Fe(){Ce(f.vertices);const B=f.insertAfter===void 0?"新增顶点":`在顶点 ${f.insertAfter+1} 后新增`;h.innerHTML=`<option value="-1">${B}</option>`+f.vertices.map((Y,N)=>`<option value="${N}">顶点 ${N+1}</option>`).join(""),h.value=String(f.selected),z.disabled=f.saving||f.selected<0,U.disabled=z.disabled||f.vertices.length>=Fo,ve.disabled=f.saving||!f.history.length,he.textContent=`${f.vertices.length} 个顶点`;const W=gc(v,w,f.vertices,f.id);Ne.textContent=f.error||(f.vertices.length>=3?W:""),Ne.hidden=!Ne.textContent,F.disabled=f.saving||!f.name.trim()||!!W}function Ee(B,W){f.history.push(f.vertices),f.vertices=B,Io(f,W),f.error="",Fe()}function Oe(B){if(!f.saving)if(f.cursor=B,f.selected>=0){const W=f.vertices[f.selected];(W.x!==B.x||W.y!==B.y)&&Ee(f.vertices.map((Y,N)=>N===f.selected?B:Y),f.selected)}else if(f.vertices.length<Fo){const W=[...f.vertices];W.splice(f.insertAfter===void 0?W.length:f.insertAfter+1,0,B),Ee(W,-1)}else f.error=`最多可绘制 ${Fo} 个顶点。`,Fe()}const Me=B=>{const W=x.getBoundingClientRect();return{x:Qn((B.clientX-W.left)/W.width),y:Qn((B.clientY-W.top)/W.height)}};let q;x.addEventListener("pointerdown",B=>{if(B.button!==0||f.saving||q)return;B.preventDefault(),x.focus({preventScroll:!0});const W=Me(B),Y=x.getBoundingClientRect();let N=-1,Pe=B.pointerType==="touch"?13:8;f.vertices.forEach((Qe,X)=>{const ce=Math.hypot((W.x-Qe.x)*Y.width,(W.y-Qe.y)*Y.height);ce<Pe&&(N=X,Pe=ce)}),N>=0&&Io(f,N),q={id:B.pointerId,vertex:N,x:B.clientX,y:B.clientY},x.setPointerCapture(B.pointerId),Fe()}),x.addEventListener("pointermove",B=>{if(q?.id!==B.pointerId||q.vertex<0)return;const W=Me(B);Ce(f.vertices.map((Y,N)=>N===q.vertex?W:Y))}),x.addEventListener("pointerup",B=>{if(q?.id!==B.pointerId)return;const W=Math.hypot(B.clientX-q.x,B.clientY-q.y)>2;q.vertex<0||W?Oe(Me(B)):Fe(),q=void 0}),x.addEventListener("pointercancel",()=>{q=void 0,Fe()}),x.addEventListener("keydown",B=>{if(f.saving)return;const W=vp[B.key];if(W){B.preventDefault();const Y=B.shiftKey?.05:.01;f.cursor={x:Qn(f.cursor.x+W[0]*Y),y:Qn(f.cursor.y+W[1]*Y)},we.style.cssText=us(f.cursor)}else(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),Oe({...f.cursor}))}),h.addEventListener("change",()=>{Io(f,Number(h.value)),Fe(),x.focus()}),g.addEventListener("input",()=>{f.name=g.value,Fe()}),ne.addEventListener("change",()=>{f.category=ne.value}),U.addEventListener("click",()=>{const B=f.selected,W=f.vertices[B],Y=f.vertices[(B+1)%f.vertices.length];Io(f,-1),f.insertAfter=B,f.cursor={x:Qn((W.x+Y.x)/2),y:Qn((W.y+Y.y)/2)},Fe(),x.focus()}),z.addEventListener("click",()=>{Ee(f.vertices.filter((B,W)=>W!==f.selected),-1),x.focus()}),ve.addEventListener("click",()=>{f.vertices=f.history.pop(),Io(f,-1),f.error="",Fe(),x.focus()}),F.addEventListener("click",async()=>{if(!(F.disabled||f.saving)){f.saving=!0;for(const B of r.querySelectorAll("input,select,button"))B.disabled=!0;F.textContent="保存中…";try{const B=await p.save({id:f.id,name:f.name.trim(),category:f.category,floorId:v.id,expectedRevision:f.revision,drawing:{vertices:structuredClone(f.vertices),expectedPlanVersion:f.planVersion,expectedBoundaryRevision:f.boundaryRevision}});e.get(v.id)===f&&e.delete(v.id),t.set(v.id,B.id),p.saved(B)}catch(B){f.saving=!1,f.conflict=[404,409,412].includes(Number(B?.status))||/^(404|409|412) /.test(String(B instanceof Error?B.message:B)),f.error=(B instanceof Error?B.message:String(B)).replace(/^\d{3} [A-Z_]+: /,""),r.isConnected?y(f.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===v.id&&await p.reload()}}}),Fe()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const ms=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function Qr(e,t){const a=e.map(({x:i,y:p})=>`${i*1e3},${p*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:p})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${p*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function Ss(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&hi(e.vertices))}function Nl(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function ec(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function hp(e,t){if(!ec(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Qr(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Ss(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function yp(){const e=new Map;function t(n,s){const l=n.managementBoundary,i=s?e.get(n.id):void 0,p=Rn(n),v=l?.mode==="partial"?`${l.areaName} · 部分区域${p?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${o(v)}</p>
        </div>
        ${!i&&s&&n.plan?`<button type="button" class="pacom-btn" data-boundary-open>${p?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${n.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${p&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?hp(n,i):""}
    </section>`}function a(n,s,l,i){const p=n.querySelector("[data-floor-management-boundary]");if(!p||p.dataset.floorManagementBoundary!==s.id||!l)return;function v(g){p?.isConnected&&(p.outerHTML=t(s,l),a(n,s,l,i),g&&n.querySelector(g)?.focus())}p.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,Nl(s)),v("[data-boundary-mode]")}),p.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,Nl(s)),v("[data-boundary-mode]")}),p.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),v("[data-boundary-open]")});const w=e.get(s.id);if(!w||!ec(s,w))return;const r=w,d=p.querySelector("[data-boundary-canvas]"),y=p.querySelector("[data-boundary-save]"),E=p.querySelector("[data-boundary-undo]"),b=p.querySelector("[data-boundary-count]"),j=p.querySelector("[data-boundary-error]");let x=r.vertices.at(-1)??{x:.5,y:.5},f=!1;function h(){d&&(d.innerHTML=Qr(r.vertices,f?x:void 0)),y&&(y.disabled=!Ss(r)),E&&(E.disabled=!r.vertices.length||r.saving),b&&(b.textContent=`${r.vertices.length} 个顶点`),j&&(j.textContent=r.error,j.hidden=!r.error)}function F(g){r.saving||(r.vertices.length>=Fo?r.error=`边界最多可添加 ${Fo} 个顶点。`:(r.vertices.push(g),r.error=r.vertices.length>=3&&!hi(r.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),h())}p.querySelector("[data-boundary-mode]")?.addEventListener("change",g=>{r.mode=g.currentTarget.value==="whole"?"whole":"partial",r.error="",v("[data-boundary-mode]")}),p.querySelector("[data-boundary-name]")?.addEventListener("input",g=>{r.areaName=g.currentTarget.value,y&&(y.disabled=!Ss(r))}),p.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{r.vertices=[],r.error="",h(),d?.focus()}),E?.addEventListener("click",()=>{r.vertices.pop(),r.error=r.vertices.length>=3&&!hi(r.vertices)?"请继续调整边界顶点。":"",h(),E.disabled&&d?.focus()}),d?.addEventListener("click",g=>{const ne=d.getBoundingClientRect();!ne.width||!ne.height||(x={x:ms((g.clientX-ne.left)/ne.width),y:ms((g.clientY-ne.top)/ne.height)},F(x))}),d?.addEventListener("focus",()=>{f=!0,h()}),d?.addEventListener("blur",()=>{f=!1,h()}),d?.addEventListener("keydown",g=>{if(r.saving)return;if(g.key==="Enter"||g.key===" "){g.preventDefault(),F({...x});return}const z={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[g.key];if(!z)return;g.preventDefault();const U=g.shiftKey?.05:.01;x={x:ms(x.x+z[0]*U),y:ms(x.y+z[1]*U)},h()}),y?.addEventListener("click",async()=>{if(!Ss(r))return;r.saving=!0,v();let g;try{g=await i({floorId:s.id,expectedPlanVersion:r.expectedPlanVersion,expectedBoundaryRevision:r.expectedBoundaryRevision,boundary:r.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:r.areaName.trim(),vertices:structuredClone(r.vertices)}}),e.get(s.id)===r&&e.delete(s.id)}catch(H){r.error=(H instanceof Error?H.message:String(H)).replace(/^\d{3} [A-Z_]+: /,""),r.saving=!1}const ne=n.querySelector("[data-floor-management-boundary]");if(!ne||ne.dataset.floorManagementBoundary!==s.id)return;const z=Number(ne.dataset.boundaryPlanVersion),U=Number(ne.dataset.boundaryRevision);if(z!==r.expectedPlanVersion||U!==r.expectedBoundaryRevision&&U!==g?.managementBoundary?.revision)return;const ve=g??s;ne.outerHTML=t(ve,l),a(n,ve,l,i),n.querySelector(g?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function Ul(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=Ia(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function ln(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function ui(){return{imageSequence:0,readingImage:!1,saving:!1}}const $p="pacom.web.deployState.v2";function wp(e){try{if(na.tab){const t=na.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Sp(e,t,a,n,s,l=new Map){let i=a;const p=_d(t),v=Hi(e),w=yp(),r=bp(),d=[$p,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),y=wp(d),E=new URLSearchParams(window.location.hash.split("?")[1]??"");let b=E.get("space")??"",j=E.get("spaceFloor")??"",x=".pacom-path-trigger",f;const h=E.get("sec"),F=E.get("floor");let g=h?h==="floorplan"||h==="devices"?"device_marking":h==="inventory"?"device_list":h==="groups"?"device_groups":h==="network"||h==="network_topo"?"device_network":h==="connections"?"connections":h==="overview"||h==="acceptance"?"acceptance":"project_config":y.activeNav??"project_config";const ne=i.scope.deploymentAccess==="project-directory";ne&&(g="project_config");let z=h==="floors"?"floor":h==="buildings"?"building":!h&&y.projectDrill?y.projectDrill:"overview",U=an();const ve=go();let H;const ie=new Map;for(const[S,I]of Object.entries(y.directories??{})){if(!I||!["cards","list","map"].includes(I.mode))continue;const ye=["default","name-asc","name-desc","count-asc","count-desc"],te=I.sort==="reverse"?"name-desc":I.sort==="name"?"name-asc":I.sort;ie.set(S,{mode:I.mode,sort:ye.includes(te)?te:"default",layer:I.layer==="satellite"?"satellite":"street",view3d:I.view3d===!0,selectedId:typeof I.selectedId=="string"?I.selectedId:void 0,scrollTop:Number.isFinite(I.scrollTop)?I.scrollTop:0})}const we=history.state?.catalogReturn;let Ne=!0,he,Ce,Fe=!1,Ee=!0,Oe=g;const Me=[d,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let q,B=!1,W="";try{const S=JSON.parse(na.tab.getItem(Me)??"null");typeof S?.id=="string"&&typeof S.name=="string"&&(q=S)}catch{}let Y=q?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),N=tn(Y,i.scope);function Pe(S,I){const{scope:ye}=i;if(ne||i.role!=="org_admin"||ye.allowedZoneIds?.length)return!1;const te=new Set(ye.allowedProjectIds),Be=new Set(ye.allowedBuildingIds),mt=new Set(ye.allowedFloorIds);if(!S&&!I&&Y.projects.some(Ve=>!te.has(Ve.id)))return!1;const vt=Y.buildings.filter(Ve=>(!S||Ve.id===S)&&(!I||Ve.projectId===I));if(vt.some(Ve=>!te.has(Ve.projectId)||!Be.has(Ve.id)))return!1;const Je=new Set(vt.map(Ve=>Ve.id));return Y.floors.every(Ve=>!Je.has(Ve.buildingId)||mt.has(Ve.id))}function Qe(){const S=new Set(N.floors.map(I=>I.id));for(const I of l.keys())(!i.scope.canEditDeployment||!S.has(I))&&l.delete(I)}Qe();let X=[];const ce=new Map;let Ge={},ke={};const D=new Map;let A=[],ae={};const xe=()=>({version:0,dirty:!0,lastSyncedAt:null});let G=xe(),oe={};const T=new Map,fe=new Set,se=new Set,be=new Set;let le=[],Se=[],R=[],L=new Set,pe=[],_={},J={},_e={},rt={},Xe=new Set;const ot=new Map;let $=0,M=!1;const O=E.get("scope"),Z=Cc()?U.level==="all-projects"?U:{level:"project",projectId:U.projectId}:void 0,ue=O?Pi(O):Z??y.workScope,qe=ue&&ue.level!=="all-projects"&&!N.projects.some(S=>S.id===ue.projectId)?{level:"all-projects"}:ue;U=on(N,qe,y.activeProjectId);const Re=F&&N.projectSpaces?.find(S=>S.floors.some(I=>I.id===F));Re&&(h==="floors"||h==="projects"||!h)&&(g="project_config",z="overview",U={level:"project",projectId:Re.projectId},b=Re.id,j=F);const We=y.reviewScope,ht=U.level!=="all-projects"&&We&&We.level!=="all-projects"&&We.projectId===U.projectId;let dt=!O&&ht?on(N,We):U;(g==="connections"||g==="acceptance")&&(U=dt),!O&&!F&&g==="project_config"&&!h&&y.projectLocation?.projectId!==(U.level==="all-projects"?"":U.projectId)&&(z="overview");const ct=U.level!=="all-projects"?U.projectId:"",He=U.level==="building"||U.level==="floor"?U.buildingId:"",Bt=U.level==="floor"?U.floorId:"",gt=F?N.floors.find(S=>S.id===F):null,$t=gt?N.buildings.find(S=>S.id===gt.buildingId):null,Vt=!!(F&&!Re&&(!$t||!N.projects.some(S=>S.id===$t.projectId)));Vt&&(g="project_config",z="overview");let at=Vt?"":$t?.projectId??ct,pt=(Vt?void 0:$t?.id)??(He&&N.buildings.some(S=>S.id===He&&S.projectId===at)?He:y.activeBuildingId&&N.buildings.some(S=>S.id===y.activeBuildingId&&S.projectId===at)?y.activeBuildingId:N.buildings.find(S=>S.projectId===at)?.id??""),Ke=(Vt?void 0:gt?.id)??(Bt&&N.floors.some(S=>S.id===Bt&&S.buildingId===pt)?Bt:y.activeFloorId&&N.floors.some(S=>S.id===y.activeFloorId&&S.buildingId===pt)&&z==="floor"&&g==="project_config"?y.activeFloorId:"");gt&&$t&&!Vt&&(U={level:"floor",projectId:$t.projectId,buildingId:$t.id,floorId:gt.id},(g==="connections"||g==="acceptance")&&(dt=U)),!Vt&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&ya(U);let oa="all",ca="",_a=y.projectLocation;const $a=new Map;let Ot,Lt=!b&&we?.path===window.location.hash&&typeof we.origin=="string"?{selector:we.origin}:void 0,ea=!1,Ea=!1,Va=!1,Mt=!1,Da=E.get("tab")==="docs"?"docs":"zones",da=null,Ta="device",Pa="",Q="",Ie="all",ge=!1,re=!1,ee="binding",m=null,k=null;const V=new Map;let de=!1,me=!1,De=1,Ze=0,it=0,yt=E.get("tab")==="topology"?"topology":"list",lt="",$e=null,st="",et="all",kt="all",Ct="mesh",Ut=[],La=E.get("tab")==="topology"?"topology":"list",Ra="",bn="all",wa=null,ma=null,zs=null,ba=!1,vo=E.get("tab")==="history"?"history":"checks",Zi="all",fa=null,zt="",Kt=null,hn=!q&&E.get("new")==="project"&&i.scope.canEditDeployment&&p.spatial;if(E.has("new")){const S=new URL(window.location.href);E.delete("new");const I=E.toString();S.hash="deployment"+(I?"?"+I:""),history.replaceState(history.state,"",S)}let yn=hn?di():void 0,zn;hn&&(at=pt=Ke="",U=ya({level:"all-projects"}),g="project_config",z="overview");let It=ui(),Bn=!1,Uo=!1,Wa=null,za=null,Ho=!1,Bs=null,$n=!1,bo=!1,Sa=[],wn=!1,ho=[];const yo=y.markingOrigin;if(g==="device_marking"&&(!h||F===y.activeFloorId)&&yo?.userId===i.userId&&yo.orgId===t.getActiveOrganizationId?.()&&yo.level==="floor"&&yo.projectId===at){const S=ps(N,yo,at),I=N.floors.find(ye=>ye.id===S.floorId&&i.scope.allowedFloorIds.includes(ye.id));I&&(Kt={nav:"project_config",label:`${I.name} 配置`,projectOrigin:S})}let $o=null,Za=new Set,On=null,Vo=!1,Yt=null,wo=null,Nn=null,Sn=!1,So="",Os=0,Ns,Wo;const Zo=new Set,Un=new Set;let _t=null,Hn=!1,xo="",Go=null,ta=null,Ga=null,St="",aa="",xn,nn=null;function Jt(S){aa="",nn=null,g==="device_marking"?(Q=S,St=""):(St=S,Q="")}function Et(S,I=null){St="",Q="",aa=la(S),nn=I}let Dt=!1,Ko;function Us(){if(g==="project_config"&&(_a=at?ps(N,{level:z,projectId:at,buildingId:pt,floorId:Ke},at):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const S={project_config:z==="building"?"buildings":z==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},I=new URLSearchParams({sec:S[g]});U.level==="floor"?I.set("floor",U.floorId):I.set("scope",ia(U)),b&&g==="project_config"&&(I.set("space",b),j&&I.set("spaceFloor",j)),z==="floor"&&g==="project_config"&&Da==="docs"&&I.set("tab","docs"),(g==="device_list"&&yt==="topology"||g==="connections"&&La==="topology")&&I.set("tab","topology"),g==="acceptance"&&vo==="history"&&I.set("tab","history");const ye="#deployment?"+I;ye!==Ko&&ye!==window.location.hash&&(Ko?history.pushState({...history.state,deploymentScopeRoute:ye},"",ye):history.replaceState(history.state,"",ye)),Ko=ye}try{na.tab&&na.tab.setItem(d,JSON.stringify({directories:Object.fromEntries(ie),activeNav:g,projectDrill:z,activeProjectId:at,activeBuildingId:pt,activeFloorId:Ke,projectLocation:_a,workScope:U,reviewScope:dt,markingOrigin:g==="device_marking"&&Kt?.projectOrigin?{...Kt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function ga(S){if(!S){k=null;return}const I=V.get(S.id);if(I){k={...I.draft};return}const ye=X.filter(te=>te.category==="gateway");k={deviceId:S.id,gatewayId:S.hardwareBinding?.gatewayId??(S.category==="gateway"?S.id:ye[0]?.id??""),protocol:S.hardwareBinding?.protocol??Fi[0],networkAddress:S.hardwareBinding?.networkAddress??"",portOrChannel:S.hardwareBinding?.portOrChannel??"",modbusUnitId:String(S.hardwareBinding?.modbusUnitId??""),physicalInstalled:S.physicalInstalled}}function Ca(S){return[...N.floors.filter(I=>I.buildingId===S)].sort((I,ye)=>ds(ye.name)-ds(I.name))}function Hs(S){if(!S)return"未分配功能区";const I=N.zones.find(te=>te.id===S);if(!I)return S;const ye=N.floors.find(te=>te.id===I.floorId);return ye?I.name.replace(new RegExp(`^${ye.name}\\s*`,"i"),""):I.name}function Gi(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function Yo(){ta&&(Bn||za)?ta=null:bt()}function bt(){if(!(wn||It.saving)){if(_t){const S=_t.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(S)}"]`)?.focus({preventScroll:!0}))}(Bn||za)&&It.catalogOrigin&&(Lt={selector:It.catalogOrigin}),$n&&(Sa=[],ho=[],queueMicrotask(Gi)),zt="",hn&&(Lt={selector:"[data-open-new-proj]"}),hn=!1,yn=void 0,It=ui(),Bn=!1,Uo=!1,Wa=null,za=null,Ho=!1,Bs=null,$n=!1,$o=null,On=null,Vo=!1,Yt=null,wo=null,Nn=null,Sn=!1,Os++,Ns=void 0,_t=null,Hn=!1,xo="",Go=null,ta=null}}function ac(){return!!(hn||Bn||Uo||za||Ho||$n||$o||On||Vo||Yt||wo||Sn||_t||Go||ta)}function Vs(){if(g==="connections"||g==="acceptance"){U=dt=on(N,dt,at);return}if(g==="project_config"){if(!at){U={level:"all-projects"},z="overview";return}const S=ps(N,{level:z,projectId:at,buildingId:pt,floorId:Ke},at);S.level==="floor"?U={level:"floor",projectId:S.projectId,buildingId:S.buildingId,floorId:S.floorId}:S.level==="building"?U={level:"building",projectId:S.projectId,buildingId:S.buildingId}:U=on(N,void 0,S.projectId)}else U=on(N,U,at)}function qa(S){const I=N.floors.find(Be=>Be.id===S);if(!I)return;Ke&&Ke!==I.id&&(m?ot.set(Ke,{selectedId:m,drawerOpen:re,drawerTab:ee}):ot.delete(Ke)),Ke=I.id,pt=I.buildingId;const ye=N.buildings.find(Be=>Be.id===I.buildingId);ye&&(at=ye.projectId,U={level:"floor",projectId:ye.projectId,buildingId:ye.id,floorId:I.id});const te=ot.get(I.id);te?(m=te.selectedId,re=te.drawerOpen,ee=te.drawerTab):(m=null,re=!1),me=!1,da=null,De=1,Ze=0,it=0}function Xo(){if(g!=="project_config")return;const S=z==="building"?pt:z==="overview"?at||"all":"",I=e.querySelector("#deployment-content");if(S&&I){$a.set(S,I.scrollTop);const ye=ie.get(ia(U));ye&&(ye.scrollTop=I.scrollTop)}}function Ki(S){if(!S&&U.level==="all-projects"){at=pt=Ke="",z="overview";return}const I=ps(N,S,at);at=I.projectId,pt=I.buildingId??"",Ke=I.floorId??"",z=I.level,Lt=I.level==="floor"?{selector:"[data-jump-floor-marking]"}:I.level==="building"?{selector:"[data-project-location-current]",scrollTop:$a.get(pt)}:{selector:"[data-project-config-heading]",scrollTop:$a.get(at)}}async function At(){if(ne)return;const S=++$,I=Ke;if(!I){X=[],A=[],ae={},G=xe(),le=[],Se=[];return}let ye=null;const te=[],Be=(ze,Ft)=>{const{status:Tt,detail:Ht}=Ia(Ft);te.push(Tt==="forbidden"?`无权查看${ze}（403）`:`${ze}加载失败：${Ht}`)},[mt,vt,Je,Ve,Ye,nt,wt,xt]=await Promise.all([t.getFloorDevices(I).catch(ze=>(ye=ze,null)),t.listLightMarkers?t.listLightMarkers(I).catch(ze=>(Be("照明灯点",ze),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(I).catch(ze=>(Be("Mesh 角色",ze),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(I).catch(ze=>(Be("边缘同步",ze),xe())):Promise.resolve(xe()),t.listDeviceGroups?t.listDeviceGroups(I).catch(ze=>(Be("设备分组",ze),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(I).catch(ze=>(Be("工程资料",ze),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(I).catch(ze=>(Be("全层自检",ze),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(I).catch(ze=>(Be("配置版本",ze),"")):Promise.resolve("")]);if(S!==$||I!==Ke)return;if(ye!==null){const ze=Ul(ye,en(N,I,!0));X=[],ce.delete(I),ke[I]=ze,Et(ze.message??"设备列表加载失败")}else X=Fa(mt??[],I,i.scope),ce.set(I,X),ke[I]={state:"loaded"},te.length>0&&Et(te.join("；"));const Ue=new Set(X.map(ze=>ze.id));if(A=vt.filter(ze=>Ue.has(ze.deviceId)&&ze.floorId===I),ae=Object.fromEntries(Object.entries(Je).filter(([ze])=>Ue.has(ze))),G=Ve,oe[I]=Ve,le=Ye.filter(ze=>ze.floorId===I).map(ze=>({...ze,deviceIds:ze.deviceIds.filter(Ft=>Ue.has(Ft))})).filter(ze=>!i.scope.allowedZoneIds?.length||ze.deviceIds.length>0),Se=nt,xt?J[I]=xt:delete J[I],wt?rt[I]=wt:delete rt[I],T.clear(),t.getDeviceParams){const ze=t.getDeviceParams.bind(t);await Promise.all(X.map(async Ft=>{try{if(!xt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Tt=await ze(Ft.id);if(!op(Tt))throw new Error("参数响应格式无效");S===$&&T.set(Ft.id,{state:"loaded",values:Tt,signature:xt})}catch(Tt){S===$&&T.set(Ft.id,{state:"error",message:"设备参数读取失败。"+la(Tt)})}}))}if(S!==$||I!==Ke)return;m&&!X.some(ze=>ze.id===m)&&(m=null,re=!1,de=!1,k=null);const ut=X.find(ze=>ze.id===m);(!k||k.deviceId!==ut?.id)&&ga(ut)}let Jo=0,Ws=0;async function kn(){if(ne)return;const S=++Ws,I=U.level==="all-projects"?N.projects.map(te=>te.id):[U.projectId].filter(Boolean),ye=await Promise.allSettled(I.map(te=>t.listConnections(te)));S===Ws&&(R=[],L=new Set,ye.forEach((te,Be)=>{const mt=I[Be];te.status==="fulfilled"?R.push(...te.value.filter(vt=>vt.projectId===mt)):L.add(mt)}))}async function Ka(){if(ne)return;const S=++Jo,I=U,ye=Ds(N,I),te=ye.flatMap(Ue=>Ca(Ue.id)).filter(Ue=>I.level!=="floor"||Ue.id===I.floorId),Be=g==="acceptance"||I.level==="floor",mt=g==="device_groups"&&I.level!=="floor",vt=new Map;async function Je(Ue,ut,ze){try{return await ze}catch(Ft){const Tt=vt.get(Ue)??[];Tt.push(ut+"读取失败。"+la(Ft)),vt.set(Ue,Tt);return}}const Ve=await Promise.all(ye.map(async Ue=>{const[ut,ze,Ft]=await Promise.all([Je(Ue.id,"图纸变更",t.listPlanChangeAlerts?.(Ue.id)),Be?Je(Ue.id,"本期范围",t.listDeferredFloorIds?.(Ue.id)):void 0,Be&&!i.scope.allowedZoneIds?.length?Je(Ue.id,"交付证据",t.listDeliverySnapshotMeta?.(Ue.id)):void 0]);return{alerts:ut,deferred:ze??[],evidence:Ft}})),Ye=async Ue=>{let ut=null;const[ze,Ft,Tt,Ht,Gt,va]=await Promise.all([t.getFloorDevices(Ue.id).catch(Ba=>(ut=Ba,null)),Be?Je(Ue.id,"边缘同步",t.getEdgeSyncState?.(Ue.id)):void 0,Be?Je(Ue.id,"全层自检",t.getFloorFttRecord?.(Ue.id)):void 0,Be&&rn(N,i.scope,Ue.id)?Je(Ue.id,"交付批次",t.listDeliveryBatches(Ue.id)):void 0,Be?Je(Ue.id,"配置版本",t.getFloorCurrentSignature?.(Ue.id)):void 0,mt?Je(Ue.id,"设备分组",t.listDeviceGroups?.(Ue.id)):void 0]);return{id:Ue.id,devices:ze,deviceError:ut,sync:Ft,ftt:Tt,deliveries:Ht??[],signature:Gt,floorGroups:va}},nt=[];for(let Ue=0;Ue<te.length;Ue+=4){if(S!==Jo)return;nt.push(...await Promise.all(te.slice(Ue,Ue+4).map(Ye)))}if(S!==Jo)return;D.clear(),ce.clear(),ke={},oe={},rt={},_e={},Xe=new Set,_={},J={};const wt=new Map;for(const Ue of Ve){Object.assign(_e,Ue.alerts),Object.assign(_,Ue.evidence);for(const ut of Ue.deferred)Xe.add(ut)}Ge={};const xt=[];for(const Ue of te){const ut=[...vt.get(Ue.buildingId)??[],...vt.get(Ue.id)??[]];ut.length&&(Ge[Ue.id]=ut.join("；"),xt.push(en(N,Ue.id,!0)+"："+Ge[Ue.id]))}for(const Ue of nt){if(Ue.deviceError!==null||Ue.devices===null){const ut=Ul(Ue.deviceError,en(N,Ue.id,!0));ke[Ue.id]=ut,xt.push(ut.message??"设备列表加载失败")}else ce.set(Ue.id,Fa(Ue.devices,Ue.id,i.scope)),ke[Ue.id]={state:"loaded"};Ue.floorGroups&&D.set(Ue.id,Ue.floorGroups.length),Ue.sync&&(oe[Ue.id]=Ue.sync),Ue.ftt&&(rt[Ue.id]=Ue.ftt),Ue.signature&&(J[Ue.id]=Ue.signature);for(const ut of Ue.deliveries)ut.floorId===Ue.id&&wt.set(ut.id,ut)}xt.length>0&&Et(xt.join("；")),pe=[...wt.values()].sort((Ue,ut)=>ut.frozenAt.localeCompare(Ue.frozenAt))}async function Zt(S,I,ye=!1,te=!1){aa="",nn=null;const Be=I||te?await t.getSession():await t.getSession().catch(()=>null);if((I||te)&&!Be)throw Error("当前机构授权尚未同步");if(Be&&(Be.userId!==i.userId||Be.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const mt=await t.getSpatialTree(),vt=tn(mt,(Be??i).scope);if(I&&!vt.projects.some(Je=>Je.id===I.id))throw Error("当前授权空间尚未返回新项目");if(Be&&(i=Be,(I||S||ye||te)&&s?.(Be)),Y=mt,N=vt,Qe(),I?(g="project_config",z="overview",at=I.id,pt=Ke="",U=dt=ya({level:"project",projectId:I.id}),St=`已创建项目「${I.name}」。`,Lt={selector:"[data-open-new-bld]"}):te&&(at=pt=Ke="",U=ya({level:"all-projects"}),g="project_config",z="overview",St="",Lt={selector:N.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),S?.kind==="project"&&S.fromCatalog){at=pt=Ke="",U=ya({level:"all-projects"});const Je=li(pa()),Ve=Je[Math.min(S.index,Je.length-1)],Ye=ie.get("all");Ye&&(Ye.selectedId=Ve?.project.id),Lt={selector:Ve?is(Ve.project.id):"[data-open-new-proj]"}}else if(S?.kind==="project")at=N.projects[Math.min(S.index,N.projects.length-1)]?.id??"",Lt={selector:at?".pacom-path-trigger":"[data-open-new-proj]"};else if(S?.kind==="building"){const Je=N.buildings.filter(Ye=>Ye.projectId===at),Ve=Je[Math.min(S.index,Je.length-1)];Lt={selector:Ve?`[data-drill-building="${CSS.escape(Ve.id)}"]`:"[data-open-new-bld]"}}if(N.projects.length===0)at="",pt="",Ke="",z="overview";else{at&&!N.projects.some(Ye=>Ye.id===at)&&(at="",z="overview");const Je=N.buildings.filter(Ye=>Ye.projectId===at);Je.some(Ye=>Ye.id===pt)||(pt=Je[0]?.id??"",z!=="overview"&&(z="overview"),Ke=""),(pt?Ca(pt):[]).some(Ye=>Ye.id===Ke)||(Ke="",z==="floor"&&(z=pt?"building":"overview"))}if(Vs(),await Promise.all([kn(),Ka()]),await At(),S&&(xn=void 0),I||te){q=void 0;try{na.tab.removeItem(Me)}catch{}}K()}async function Qo(S,I=!1){if(!B){B=!0,q={id:S.id,name:S.name},W="正在读取当前机构的授权项目…";try{na.tab.setItem(Me,JSON.stringify(q))}catch{}K();try{await Zt(void 0,I?void 0:S,!1,I)}catch{if(!e.isConnected)return;W=I?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{B=!1,e.isConnected&&q&&(St="",Lt={selector:"[data-reload-created]"},K())}}}async function Zs(S){try{await Zt(S)}catch{if(!e.isConnected)return;xn=S,Lt={selector:"[data-reload-after-deletion]"},K()}}const Gs=S=>{if(!document.body.contains(e)){document.removeEventListener("keydown",Gs),document.removeEventListener("click",es),as?.(),v.destroy();return}if(!(S.isComposing||S.keyCode===229)&&!(f?.open&&S.key==="Escape")){if(S.key==="Escape"){const I=e.querySelector(".dep-action-popover:popover-open");if(I){S.preventDefault(),I.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(I.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&S.preventDefault(),It.saving)return;Ga?(Ga=null,K()):ac()?(Yo(),K()):ba||ma||ea?(ba=!1,ma=null,ea=!1,K()):Fe?(Fe=!1,K(),e.querySelector(".pacom-path-trigger")?.focus()):me?(me=!1,K()):re&&nl();return}Kd(S,e)}},es=S=>{if(!document.body.contains(e)){document.removeEventListener("click",es);return}const I=S.target;ba&&!I?.closest(".dep-more-wrap")&&(ba=!1,K()),ma&&!I?.closest(".dep-conn-ops")&&(ma=null,K()),ea&&!I?.closest(".dep-l2-more-wrap")&&(ea=!1,K()),Fe&&!I?.closest('[data-role="global-space-wrap"]')&&(Fe=!1,K())};function ts(){const S=e.querySelector('[data-role="dep-viewport"]');S&&(S.style.transform=`translate(${Ze}px, ${it}px) scale(${De})`);const I=e.querySelector('[data-role="dep-zoom-label"]');I&&(I.textContent=`${Math.round(De*100)}%`)}let In,Ks=!1;function jn(S){return S.kind==="connection_probe"?g==="connections"&&ao(R,U,i.scope).some(I=>I.id===S.objectId&&I.projectId===S.projectId):S.kind==="floor_test"&&g==="acceptance"?An(pa()).some(I=>I.id===S.floorId):at===S.projectId&&Ke===S.floorId}async function Vn(S,I,ye,te,Be=!1){if(Ks||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const mt=S==="connection_probe"?ao(R,U,i.scope).find(Ve=>Ve.id===I):void 0;if(S==="connection_probe"&&!mt)return;const vt=mt?.projectId??N.buildings.find(Ve=>Ve.id===N.floors.find(Ye=>Ye.id===te)?.buildingId)?.projectId;if(!vt||!i.scope.allowedProjectIds.includes(vt)||te&&!i.scope.allowedFloorIds.includes(te))return;const Je=Be?In?.request:{requestId:crypto.randomUUID(),kind:S,objectId:I,projectId:vt,floorId:te,deviceIds:ye};if(!(!Je||!jn(Je))){Ks=!0,Be||(In=void 0),aa="",St="",K();try{if(S==="floor_test"&&(!te||!rn(N,i.scope,te)))throw new Error("全层自检需要完整楼层权限。");if(S==="floor_test"&&te&&!Be&&(Je.configSignature=await t.getFloorCurrentSignature?.(te),!Je.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Dt||!jn(Je))return;const Ve=Be&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Je.requestId,Je):await t.runDeploymentDiagnostic(Je),Ye=pr(Je,Ve,t.mode);if(jn(Je)){In={request:Je,receipt:Ve};const wt=`${t.mode==="demo"?"演示回执":"设备回执"}：${Ye.confirmed} 已确认、${Ye.waiting} 待回读、${Ye.failed} 失败。`;Ye.failed?Et(wt):Jt(wt)}if(S==="floor_test"&&te&&Ye.total&&Ye.confirmed===Ye.total&&t.recordFloorFttPass){if(Dt||!jn(Je))return;const nt=Je.configSignature,wt=await t.getFloorCurrentSignature?.(te);if(!wt||!nt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Dt||!jn(Je))return;if(nt!==wt)throw new Error("楼层配置已变化，请重新发起全层自检");const xt=await t.recordFloorFttPass(te,Ye.total,{requestId:Je.requestId,configSignature:nt});(An(pa()).some(Ue=>Ue.id===te)||Ke===te)&&(rt[te]=xt)}}catch(Ve){jn(Je)&&Et(`未取得有效设备回执。${la(Ve)}`)}finally{Ks=!1,K()}}}function Yi(S){Vn("device_test",S.id,[S.id],S.floorId)}async function Xi(S){const I=ce.get(S)??[],ye=po(pa(),S);if(ye.deferred||ye.blockers.some(te=>!te.includes("FTT"))||!I.length||oe[S]?.dirty||I.some(te=>!te.planPoint||!te.physicalInstalled||!te.hardwareBinding||te.connectivity!=="online")){Et("请先完成本层标记、绑定、现场复核、入网与配置同步。"),K();return}await Vn("floor_test",S,I.map(te=>te.id),S)}function nc(){const S=X.filter(gn),I=[],ye=S.filter(nt=>nt.connectivity==="offline"),te=S.filter(zi),Be=S.filter(nt=>nt.connectivity==="online"),mt=S.filter(nt=>!nt.planPoint),vt=S.filter(nt=>ae[nt.id]?.proxy).length,Je=S.filter(nt=>ae[nt.id]?.relay).length,Ve=S.length?Je/S.length:0;S.length===0?I.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ye.length>0&&ye.forEach(nt=>I.push({level:"fail",title:`无线节点不可达：${nt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:nt.id})),te.length>0&&I.push({level:"warn",title:`尚有 ${te.length} 台无线节点待绑定入网`,detail:`${te.map(nt=>nt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:te[0]?.id}),ye.length===0&&te.length===0&&Be.length>0&&I.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Be.length} 台已绑定无线节点均正常响应心跳。`})),S.length>0&&vt<1?I.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):vt>0&&I.push({level:"ok",title:`代理节点配置合理（${vt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ve>.25&&S.length>=4&&I.push({level:"warn",title:`中继比例偏高（${Math.round(Ve*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),mt.length>0&&I.push({level:"warn",title:`尚有 ${mt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Ut=I;const Ye=I.filter(nt=>nt.level!=="ok").length;Jt(`已完成无线蓝牙 Mesh 网络体检（检测 ${S.length} 台节点，在线 ${Be.length} 台，待处理 ${Ye} 项）。`),K()}function oc(){const S=pa(),I=Ve=>en(N,Ve,!0);if(g==="acceptance"){if(An(S).some(ut=>Ge[ut.id])||i.scope.allowedZoneIds?.length){Et("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),K();return}const Ve=An(S).filter(ut=>!S.deferredFloorIds.has(ut.id)),Ye=Ve.filter(ut=>ke[ut.id]&&ke[ut.id].state!=="loaded");if(Ye.length>0){const ut=Ye.map(ze=>ke[ze.id]?.message??`${I(ze.id)}：设备读取失败`).join("；");Et(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${ut}）。`),K();return}const nt=[`[楼层部署汇总 - ${Ml(S)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ve.map(ut=>{const ze=po(S,ut.id),Ft=Br(S,ut.id,ze);return[I(ut.id),ze.deferred?"本期不纳入（暂缓）":"纳入本期",ze.planAlert?"换图待核对":ze.hasPlan?`已就绪(v${ut.plan?.planVersion??1})`:"待传底图",`${ze.placedCount}/${ze.deviceCount}`,`${ze.boundVerifiedCount}/${ze.deviceCount}`,`${ze.onlineCount}/${ze.deviceCount}`,ze.deferred?"本期不纳入":ze.deviceCount===0?"未部署":ze.syncDirty?"待同步":"已同步",ze.deferred?"不适用":ze.deviceCount===0?"未部署":ze.fttRecord?"已通过":"未自检",Ft.label,Ft.currentVersionTag||"—",ze.blockers.join(" / ")||"无"].map(ka).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ve.flatMap(ut=>(ce.get(ut.id)??[]).map(ze=>[I(ut.id),ze.name,ze.category,Hs(ze.logicalZoneId),ze.planPoint?`${Math.round(ze.planPoint.x*100)}%/${Math.round(ze.planPoint.y*100)}%`:"未标记",ze.hardwareBinding?`${ze.hardwareBinding.protocol} ${ze.hardwareBinding.networkAddress}`:"未绑定",ze.physicalInstalled?"已复核":"待复核",ja(ze.connectivity,!!ze.hardwareBinding).label].map(ka).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...pe.filter(ut=>Ve.some(ze=>ze.id===ut.floorId)).map(ut=>{const ze=mn(S,ut),Ft=_[ut.id],Tt=Ft?.signedOffBy?`签收:${Ft.signedOffBy}`:Ft?.rejectedBy?`退回:${Ft.rejectedBy}`:"—";return[ut.versionTag,I(ut.floorId),`${ut.verifiedCount}/${ut.deviceCount}`,ze.actionLabel,ze.validityLabel,ze.latestEffectiveVersion,ut.frozenBy,Tt,ut.frozenAt,ut.note??""].map(ka).join(",")})],wt=new Blob([`\uFEFF${nt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),xt=URL.createObjectURL(wt),Ue=document.createElement("a");Ue.href=xt,Ue.download=`pacom-deployment-checklist-${Ml(S).replaceAll(" / ","-")}.csv`,Ue.click(),URL.revokeObjectURL(xt);return}const ye=g==="device_list"?dr(S):X,te=(g==="device_list"&&U.level!=="floor"?Object.entries(ke):Ke&&ke[Ke]?[[Ke,ke[Ke]]]:[]).filter(([,Ve])=>Ve.state!=="loaded");if(te.length>0&&ye.length===0){Et(`当前范围设备列表读取失败或无权查看，无法导出：${te.map(([,Ve])=>Ve.message).filter(Boolean).join("；")}`),K();return}const Be=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...ye.map(Ve=>[en(N,Ve.floorId,!0),Ve.name,Ve.category,Hs(Ve.logicalZoneId),Ve.planPoint?`${Math.round(Ve.planPoint.x*100)}%/${Math.round(Ve.planPoint.y*100)}%`:"未标记",Ve.hardwareBinding?`${Ve.hardwareBinding.protocol} ${Ve.hardwareBinding.networkAddress}`:"未绑定",Ve.physicalInstalled?"已复核":"待复核",ja(Ve.connectivity,!!Ve.hardwareBinding).label].map(ka).join(",")),...te.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...te.map(([Ve,Ye])=>[I(Ve),Ye.state==="forbidden"?"无权查看（403）":"读取失败",Ye.message??""].map(ka).join(","))]:[]],mt=new Blob([`\uFEFF${Be.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),vt=URL.createObjectURL(mt),Je=document.createElement("a");Je.href=vt,Je.download="pacom-device-list.csv",Je.click(),URL.revokeObjectURL(vt),te.length>0&&(Et(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${te.map(([Ve])=>I(Ve)).join("、")}`),K())}async function sc(S){const I=N.buildings.find(te=>te.id===S);if(!I||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!Pe(I.id)||I.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const ye=Ui(I,Ca(I.id),N.projectSpaces);for(const te of ye)await t.upsertFloor({buildingId:I.id,kind:te.kind,level:te.level,name:te.name,expectedBuildingPlan:{aboveFloors:I.aboveFloors,belowFloors:I.belowFloors,hasRoof:I.hasRoof}});return ye.length}function ic(S,I){const ye=mn(pa(),S,I),te=[`[PACOM Station 单批交付快照 - ${S.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[S.versionTag,ye.actionLabel,ye.validityLabel,ye.latestEffectiveVersion,I.floorName,I.planVersion>0?`v${I.planVersion}`:"无底图",`v${I.edgeSyncVersion}`,`${S.verifiedCount}/${S.deviceCount}`,S.frozenBy,S.frozenAt,I.signedOffBy??"—",I.signedOffAt??"—",I.rejectedBy??"—",I.rejectReason??"—",I.signOffNote??S.note??""].map(ka).join(","),"","[逐设备核验快照]",...I.snapshotSource==="legacy_missing"?[ka("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...I.devices.map(Je=>[Je.name,Je.category,Je.zoneLabel,Je.placed&&Je.planX!==void 0&&Je.planY!==void 0?`${Math.round(Je.planX*100)}%/${Math.round(Je.planY*100)}%`:Je.placed?"已标记":"未标记",Je.gatewayName??"—",Je.bound?`${(Je.protocol??"").toUpperCase()} ${Je.address??""}`:"未绑定",Je.portOrChannel??"—",Je.paramsSummary??"默认参数",Je.physicalInstalled?"已复核":"待复核",ja(Je.connectivity,Je.bound).label].map(ka).join(","))]],Be=new Blob([`\uFEFF${te.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),mt=URL.createObjectURL(Be),vt=document.createElement("a");vt.href=mt,vt.download=`pacom-snapshot-${S.versionTag}.csv`,vt.click(),URL.revokeObjectURL(mt)}function Ji(){return U.level==="all-projects"?L.size:Number(L.has(U.projectId))}function lc(){const S=ao(R,U,i.scope).filter(Cs).length,I=Ji(),te=(S?`当前范围有 ${S} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(I?`${I} 个项目的通道未能读取。`:""),Be=(mt,vt,Je,Ve)=>`
      <button type="button" class="pacom-unified-item" aria-current="${g===mt}" data-dep-nav="${mt}" ${Ve&&Je?`data-info-hint="${o(Ve)}"`:""}>
        ${vt?Le(vt,16):""}
        <span>${Yn[mt].title}</span>
        ${Je?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Je}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${xn||q?'inert aria-disabled="true"':""}>
        ${Be("project_config","layers")}
        ${ne?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${g.startsWith("device_")&&!Ee}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${Ee}" aria-controls="dep-device-children" aria-label="${Ee?"收起":"展开"}设备部署子菜单">${Le("network",16)}${Le("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${Ee?"":"hidden"}>
            ${Be("device_marking")}
            ${Be("device_list")}
            ${Be("device_groups")}
            ${Be("device_network",void 0,Ke&&U.level==="floor"&&G.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Be("connections","plug",S?"crit":I?"warn":void 0,te)}
        ${Be("acceptance","clipboard-check")}`}
      </nav>
    `}function Ys(S){if(N.projects.length===0)return"";if(g==="project_config"){if(z!=="overview")return'<button type="button" class="pacom-square-icon-btn" data-building-info aria-label="楼宇资料" title="楼宇资料">'+Le("info",16)+"</button>";if(U.level!=="all-projects")return'<div class="catalog-actions"><button type="button" class="pacom-square-icon-btn" data-project-info aria-label="项目资料" title="项目资料">'+Le("info",16)+"</button>"+(S&&p.createBuilding?'<button type="button" class="pacom-btn" data-open-new-bld>'+Le("plus",16)+" 创建楼宇</button>":"")+"</div>";const I=ln(S,p.spatial,"待后端空间建档接口对接");return S?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${I}>${Le("plus",16)}<span>创建项目</span></button>`:""}if(g.startsWith("device_")&&U.level!=="floor"){const I=g==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(g==="device_network")return"";const ye=g==="device_groups",te=An(pa()).length?ln(S,ye?p.deviceGroups:p.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return I+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ye?"group":"device")+'" '+te+">"+(ye?"+ 新建分组":"+ 新增设备")+"</button>"}if(g==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ln(S,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(g==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!S||X.length===0?`disabled title="${S?ke[Ke]?.state!=="loaded"?o(ke[Ke]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${ln(S,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(g==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${ln(S,p.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(g==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${fe.has(Ke)?"disabled":ln(S&&rn(N,i.scope,Ke),p.edgeSync,"待后端边缘同步接口对接")}>${G.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(g==="connections"){const I=ln(S,p.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ba}" aria-label="更多操作" title="更多操作">${Le("more-horizontal",16)}</button>
          ${ba?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${I}>
                     ${Le("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${ln(S,p.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Xs(S){return{floor:S,zones:N.zones.filter(I=>I.floorId===S.id),devices:X.filter(I=>I.floorId===S.id),canWrite:I=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(S.id)&&(!i.scope.allowedZoneIds?.length||!!(I&&i.scope.allowedZoneIds.includes(I)))}}function Qi(S){bt(),ta={title:`删除功能区「${S.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:S.id,revision:S.revision??0}},K()}function el(S){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(S)}function pa(){return{session:i,hasFullSpatialInventory:Pe(z==="building"||z==="floor"?pt:void 0,U.level==="all-projects"?void 0:at),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:p,tree:N,activeNav:g,projectDrill:z,activeProjectId:at,activeBuildingId:pt,activeFloorId:Ke,floorDevices:g==="device_list"&&U.level!=="floor"?[...ce.values()].flat():X,buildingDevicesByFloor:ce,floorDeviceLoadState:ke,floorGateReadErrors:Ge,lightMarkers:A,meshRoles:ae,edgeSync:G,edgeSyncByFloor:oe,deviceParams:T,groups:le,floorDocs:Se,connections:R,unreadConnectionProjects:Ji(),buildingDeliveries:pe,deliverySnapshotMetaMap:_,floorCurrentSignatures:J,planChangeAlerts:_e,floorFttRecords:rt,deferredFloorIds:Xe,floorListFilter:oa,floorListSearch:ca,l2MoreOpen:ea,batchAreaOpen:Ea,batchAreaIncludeBelow:Va,batchAreaIncludeRoof:Mt,floorDetailTab:Da,editingZoneId:da,canvasBrush:Ta,canvasSearch:Pa,canvasNotice:Q,deviceFilter:Ie,hudPoolOpen:ge,drawerOpen:re,drawerTab:ee,selectedId:m,bindingDraft:k,bindingDraftVersion:m?V.get(m)?.version:void 0,editingDeviceMeta:de,placingMode:me,zoom:De,panX:Ze,panY:it,listSearch:st,inventoryView:yt,groupSearch:lt,selectedGroupId:$e,listStatusFilter:et,listCategoryFilter:kt,topoMode:Ct,meshFindings:Ut,connViewMode:La,connSearch:Ra,connStatusFilter:bn,expandedConnId:wa,selectedTopoConnId:wa,viewScope:U,connMenuOpenId:ma,copiedEndpointId:zs,connMoreOpen:ba,acceptanceFilter:Zi,progressView:vo,batchFttResult:fa,modalError:zt,returnTrail:Kt,showNewProjectModal:hn,registration:yn,organizationName:n,showEditProjectModal:Bn,editingProject:It.project,showNewBuildingModal:Uo,bldFormDraft:Wa,editingBuildingId:za,showNewFloorModal:Ho,floorFormDraft:Bs,showBatchModal:$n,batchDropActive:bo,pendingBatchUploads:Sa,batchBusy:wn,batchCompleted:ho,copyZoneSourceFloorId:$o,copyTargetFloorIds:Za,showNewDevModal:Vo,groupModal:Yt,connModal:wo,connFormDraft:Nn,showFreezeModal:Sn,freezeNoteDraft:Ns,writingSnapshot:Zo.has(So),freezeTargetFloorId:So,snapshotDetailModal:_t,snapshotRejectOpen:Hn,snapshotRejectReason:xo,planSwapReviewFloorId:Go,confirmDialog:ta,lightboxPlan:Ga,sortedBuildingFloors:Ca,getZoneLabel:Hs}}const tl=new Map;let as;const rc=Gd(e);function cc(S){const I=It;if(I.deletion&&(Wn(),S.querySelector("[data-retry-object-inventory]").onclick=()=>{ns()}),yn&&S.matches("[data-create-project],[data-save-project]")){zn=new AbortController;const Ve=()=>I===It&&!Dt&&e.isConnected,Ye=()=>Ve()&&!I.saving&&(i.scope.canEditDeployment||!!I.project&&!!i.scope.projectProfileWriteIds?.includes(I.project.id)),nt=I.project;if(S.matches("[data-save-project]")&&(!nt||S.dataset.saveProject!==nt.id))return;Ud(S,yn,!i.scope.canEditDeployment&&nt&&i.scope.projectProfileWriteIds?.includes(nt.id)?void 0:t.projectMap,nt?{kind:"edit",project:nt,save:async wt=>{if(!Ye()||!t.updateProject||!i.scope.allowedProjectIds.includes(nt.id))throw Error("当前账号无法修改此项目。");I.saving=!0;try{await t.updateProject(nt.id,wt)}finally{I.saving=!1,Ve()&&Wn()}if(Ve()){bt(),St=`已保存项目「${wt.name??nt.name}」信息。`;try{await Zt(void 0,void 0,!0)}catch{aa="已保存。页面加载失败，请刷新后继续。",K()}}}}:{kind:"create",save:async wt=>{if(!Ye()||!t.createProject)throw Error("当前账号无法创建项目。");I.saving=!0;let xt;try{xt=await t.createProject(wt)}finally{I.saving=!1}Ve()&&(bt(),await Qo(xt))}},zn.signal);return}const ye=S.matches("[data-create-bld]"),te=I.building,Be=()=>i.scope.canEditDeployment&&(ye?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(S.dataset.createBld??""):!!t.updateBuilding&&!!te&&i.scope.allowedBuildingIds.includes(te.id));zn=new AbortController,Ir(S,zn.signal),ye&&Yd(S);const mt=()=>{const Ve=S.querySelector('button[type="submit"]'),Ye=fp(S,Wa?.imageUrl);Wa=Ye;const nt=!ye&&te?Ol(Ye,te):null,wt=ye?!!Ye.name.trim()&&Fs(Ye).ok:!!nt&&Object.keys(nt).length>0,xt=S.querySelector("[data-plan-impact]"),Ue=nt&&te?vc(te,nt,N.floors,Pe(te.id)):"";xt&&(xt.textContent=Ue,xt.hidden=!Ue),Ve.disabled=!Be()||I.saving||I.readingImage||!wt||!!Ue||S.matches(":invalid")};S.addEventListener("input",mt),S.addEventListener("change",mt),mt(),I.saving&&vt();function vt(){S.setAttribute("aria-busy","true"),S.querySelectorAll("input,button,select,textarea").forEach(Ve=>{Ve.disabled=!0})}const Je=S.querySelector("[data-object-image]");S.querySelector("[data-remove-photo]").onclick=()=>{!Be()||I.saving||(I.imageSequence++,I.readingImage=!1,Wa&&(Wa.imageUrl=void 0),K(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},kr(S,()=>!Be()||I.saving,async Ve=>{if(!Ve||!Be()||I.saving)return;const Ye=++I.imageSequence;I.readingImage=!0,Je.value="",Je.focus({preventScroll:!0}),zt="",S.querySelector("[data-object-error]").textContent="",mt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ve.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const nt=await $s(Ve,1200,.84);if(I!==It||Ye!==I.imageSequence||!e.isConnected)return;Wa&&(Wa.imageUrl=nt)}catch(nt){if(I!==It||Ye!==I.imageSequence)return;zt=la(nt)}finally{I===It&&Ye===I.imageSequence&&e.isConnected&&(I.readingImage=!1,K())}}),S.addEventListener("submit",async Ve=>{if(Ve.preventDefault(),I!==It||I.saving||I.readingImage||!Be()||(mt(),S.querySelector('button[type="submit"]').disabled||!S.reportValidity()))return;const Ye=Wa;I.saving=!0,vt();let nt,wt;try{if(Ye&&ye){const xt=Fs(Ye);if(!xt.ok||!Ye.floorMode)throw new Error("请检查楼层范围。");const Ue={projectId:S.dataset.createBld,name:Ye.name.trim(),managedFloorMode:Ye.floorMode,aboveFloors:xt.aboveFloors,belowFloors:xt.belowFloors,hasRoof:xt.hasRoof,areaSqm:Ye.area?Number(Ye.area):null,imageUrl:Ye.imageUrl,floors:xt.floors.map(Tt=>({...Tt,areaSqm:Tt.kind==="above"&&Ye.stdFloorArea?Number(Ye.stdFloorArea):null}))},ut=JSON.stringify(Ue);I.createRequest?.key!==ut&&(I.createRequest={key:ut,id:crypto.randomUUID()});const ze=await t.createBuildingWithFloors({...Ue,requestId:I.createRequest.id});if(I!==It||!e.isConnected)return;Xo(),pt=ze.building.id;const Ft=ze.floors.length===1?ze.floors[0]:void 0;Ke=Ft?.id??"",z=Ft?"floor":"building",Da="zones",oa="all",ca="",nt={selector:"[data-project-location-current]"},wt=Ft?`已创建「${ze.building.name}」，请上传 ${Ft.name} 底图。`:`已创建「${ze.building.name}」及 ${ze.floors.length} 个楼层。`}else{const xt=Ol(Ye,te);await t.updateBuilding(te.id,xt),wt=`已保存楼宇「${Ye.name.trim()}」参数。`}}catch(xt){I===It&&e.isConnected&&(I.saving=!1,zt=la(xt),K());return}if(!(I!==It||!e.isConnected)){I.saving=!1,bt(),St=wt,nt&&(Lt=nt);try{await Zt(void 0,void 0,!0)}catch{aa="已保存。页面加载失败，请刷新后继续。",K()}}})}function K(){if(js(e,K)||Fe&&ve.deferWhileComposing(K)||Dt||It.saving&&yn&&e.querySelector("form.reg-form"))return;he?.(),he=void 0,Ce?.(),Ce=void 0,Wo?.(),zn?.abort();const S=rc();as?.(),g!==Oe&&g.startsWith("device_")&&(Ee=!0),Oe=g,g!=="project_config"&&(b=j=""),Us(),v.close();const I=pa(),{canEdit:ye}=I,te=i.scope.activeOverrides.find(Ht=>Ht.module==="deployment"&&Ht.status==="active"),Be=te?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${te.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(te.approvedBy)} ｜ 到期自动收回：${o(te.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(te.reason)}</span>
          </div>
        </div>`:"",mt=Yn[g],vt=!!N.projects.length&&U.level!=="floor"&&["device_marking","device_groups","device_network"].includes(g),Je=g==="device_marking"&&!vt,Ve=N.projects.length?ol():"";g==="project_config"&&z!=="overview"&&!N.buildings.some(Ht=>Ht.id===pt&&Ht.projectId===at)&&(z="overview");const Ye=g==="project_config"&&Ve&&z==="overview",nt=Ye?`<div class="catalog-toolbar">${Ve}${rd(ie.get(ia(U))?.mode??"cards")}${Ys(ye)}</div>`:Ve,wt=H?.nav===g&&H.key===ia(U),xt=In?.request,Ue=xt&&jn(xt)?In:void 0,ut=Ue?.request.kind==="connection_probe"?[Ue.request.objectId]:Ue?.request.deviceIds??[],ze=Ue?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${Ue.receipt.results.length} / ${ut.length}）</summary>
      ${ut.map(Ht=>{const Gt=Ue.receipt.results.find(Ba=>Ba.targetId===Ht),va=X.find(Ba=>Ba.id===Ht)?.name??R.find(Ba=>Ba.id===Ht)?.name??Ht;return`<p>${o(va)} · ${Gt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Gt.status]:"待回读"} ${Gt?`<time>${o(Gt.recordedAt)}</time> ${o(Gt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",Ft=(aa?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(aa)}</span>
           ${nn?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${nn.nav}">${o(nn.label)}</button>`:""}
         </div>`:"")+ze,Tt=On?{dialogs:Hd(I,On),evidenceDock:""}:Xd(I);if(Na(e,"deployment",{scrollContext:[g,U,z,at,pt,Ke,yt,La,vo],menu:lc(),status:!ye&&!i.scope.projectProfileWriteIds?.includes(at)?'<span class="pacom-badge pacom-badge--warning">只读</span>':te?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Tt.evidenceDock,dialogs:Tt.dialogs,body:`
          ${q?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(q.name)}」，${o(W)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${B?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${B?"disabled":""}>返回可访问项目</button></div></section>`:xn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${xn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:wt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${g==="project_config"?" dep-project-title":""}">${mt.title}</h2>
                  ${Ve}<p role="status">正在读取所选范围…</p></div></section>`:Je?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${mt.title}</h2>
                        ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Le("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                      </div>
                      ${g==="project_config"&&!N.projects.length?"":`<p class="pacom-unified-subtitle">${mt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Ys(ye)}
                    </div>
                  </div>
                  ${Ve}
                  ${Be}
                  ${Ft}
                  ${ip(I)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${g==="project_config"?" dep-project-title":""}" ${g==="project_config"?'tabindex="-1" data-project-config-heading':""}>${mt.title}</h2>
                              ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Le("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                            </div>
                            ${g==="project_config"&&!N.projects.length?"":`<p class="pacom-unified-subtitle">${mt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${Ye?"":Ys(ye)}
                          </div>
                        </div>
                  ${nt}
                  ${Be}
                  ${St?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(St)}</span></div>`:""}
                  ${Ft}
                  ${vt?Vd(I,D):g==="project_config"?dp(I,Ht=>w.render(Ht,el(Ht.id)),Ht=>r.render(Xs(Ht)),ie.get(ia(U))?.mode):g==="device_list"?lp(I):g==="device_groups"?rp(I):g==="device_network"?cp(I):g==="connections"?Wd(I):Zd(I)}
                </div>
              </div>`}
      `}),pc(),S(),Lt&&!wt&&!b){const{selector:Ht,scrollTop:Gt}=Lt;Lt=void 0;const va=e.querySelector("#deployment-content");va&&Gt!==void 0&&(va.scrollTop=Gt),([...e.querySelectorAll(Ht)].find(ls=>ls.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Gt!==void 0})}b&&ll()}function Js(S,I){const ye=S==="project"?!!t.deleteProject:!!t.deleteBuilding;It.deletion=zl(S,I,Y,i.scope,ye,ce,ke)}function Wn(){const S=e.querySelector(".dep-object-danger"),I=It.deleteIssue??It.deletion?.status();if(!S||!I)return;const ye=S.querySelector("[data-delete-reason]"),te=S.querySelector("[data-retry-object-inventory]"),Be=S.querySelector("[data-delete-proj], [data-delete-building]");te===document.activeElement&&I.state!=="retry"&&ye.focus({preventScroll:!0}),te.hidden=I.state!=="retry",te.disabled=It.saving,Be.disabled=It.saving||I.state!=="ready",ye.textContent=I.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function ns(){const S=It;if(!S.deletion||S.saving||S.deleteIssue&&S.deleteIssue.state!=="retry")return;const I=()=>It===S&&e.isConnected;if(S.deleteIssue){const{kind:te,id:Be}=S.deletion;S.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Wn();try{const[mt,vt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!I())return;if(!mt)throw new Error("无权继续删除，请重新登录。");S.deletion=zl(te,Be,vt,mt.scope,!0,new Map,{}),S.deleteIssue=void 0}catch(mt){I()&&al(S,mt);return}}const ye=S.deletion.readMissing(te=>t.getFloorDevices(te),I);Wn(),await ye,I()&&Wn()}function al(S,I){const{status:ye,detail:te}=Ia(I);S.deleteIssue={state:ye==="forbidden"?"blocked":"retry",reason:te||"删除未获确认，请重新核查。"},Wn()}function os(S,I){const ye=It.deletion;if(!i.scope.canEditDeployment||!ye||ye.id!==I||ye.kind!==S)return"无法核实该对象的删除权限。";const te=It.deleteIssue??ye.status();return te.state==="ready"?"":te.reason}async function dc(S){if(It.saving)return;const I=It,ye=S.kind==="delete_project"||S.kind==="delete_building";if(ye){I.saving=!0;const te=e.querySelector("[data-confirm-dialog-ok]");te&&(te.disabled=!0)}try{if(S.kind==="delete_project"){const te=N.projects.find(Je=>Je.id===S.projectId);if(!te||!t.deleteProject)throw new Error("当前对象不可删除。");const Be=os("project",te.id);if(Be)throw new Error(Be);const mt=!!I.catalogOrigin,vt=mt?li(pa()).findIndex(Je=>Je.project.id===te.id):N.projects.indexOf(te);if(await t.deleteProject(te.id),I!==It||!e.isConnected)return;I.saving=!1,bt(),z="overview",St=`已删除项目「${te?.name??S.projectId}」。`,await Zs({kind:"project",index:vt,fromCatalog:mt})}else if(S.kind==="delete_building"){const te=N.buildings.find(vt=>vt.id===S.buildingId);if(!te||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Be=os("building",te.id);if(Be)throw new Error(Be);const mt=N.buildings.filter(vt=>vt.projectId===te.projectId).indexOf(te);if(await t.deleteBuilding(te.id),I!==It||!e.isConnected)return;I.saving=!1,bt(),z="overview",St=`已删除楼宇「${te?.name??S.buildingId}」。`,await Zs({kind:"building",index:mt})}else if(S.kind==="delete_floor"){const te=N.floors.find(Ve=>Ve.id===S.floorId),Be=t.deleteFloor?.bind(t),mt=ws(S.floorId,N,i.scope,!!Be,ce.get(S.floorId),ke[S.floorId]);if(mt||!Be)throw new Error(mt||"无法删除楼层。");const vt=await t.getFloorDevices(S.floorId),Je=ws(S.floorId,N,i.scope,!0,vt,{state:"loaded"});if(Je)throw new Error(Je);if(Dt||Ke!==S.floorId)return;await Be(S.floorId),bt(),z="building",St=`已删除楼层「${te?.name??S.floorId}」。`,await Zt()}else if(S.kind==="clear_floor_plan"){const te=N.floors.find(Be=>Be.id===S.floorId);te&&await t.upsertFloor?.({id:te.id,buildingId:te.buildingId,kind:te.kind,level:te.level,name:te.name,areaSqm:te.areaSqm,expectedPlanVersion:te.plan?.planVersion??0,planImageUrl:null}),bt(),St=`已清空「${te?.name??""}」平面底图。`,await Zt()}else if(S.kind==="delete_zone"){const te=N.zones.find(Be=>Be.id===S.zoneId);await t.deleteZone?.(S.zoneId,S.revision),te&&r.removed(te.floorId,te.id),da===S.zoneId&&(da=null),Lt={selector:"[data-zone-choice]"},bt(),St=`已删除功能区「${te?.name??""}」。`,await Zt()}else if(S.kind==="delete_doc"){const te=Se.find(Be=>Be.id===S.docId);await t.deleteFloorDoc?.(S.docId),bt(),St=`已移除工程资料「${te?.name??""}」。`,await At(),K()}else if(S.kind==="delete_device"){const te=X.find(Be=>Be.id===S.deviceId);await t.deleteDeploymentDevice?.(S.deviceId),m===S.deviceId&&(m=null,re=!1,de=!1,k=null),bt(),St=`已删除设备「${te?.name??""}」（关联分组与灯点已同步清理）。`,await Ka(),await At(),K()}else if(S.kind==="delete_group"){const te=le.find(Be=>Be.id===S.groupId);await t.deleteDeviceGroup?.(S.groupId),bt(),St=`已删除设备分组「${te?.name??""}」。`,await At(),K()}else if(S.kind==="delete_connection"){const te=R.find(Be=>Be.id===S.connectionId);await t.deleteConnection?.(S.connectionId),bt(),St=`已删除接入通道「${te?.name??""}」。`,await kn(),K()}else S.kind==="restart_edge"&&(await t.restartEdgeService?.(S.projectId),bt(),St="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",K())}catch(te){if(ye&&I===It&&e.isConnected){I.saving=!1,ta=null,al(I,te),K(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(ye)return;bt(),Et(te),K()}}let Qs="binding";function nl(){if(re=!1,me=!1,de=!1,K(),!m)return;const S=CSS.escape(m);(g==="device_list"?e.querySelector(Qs==="binding"?`[data-view-binding="${S}"]`:`[data-object-actions="dep-device-${S}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${S}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ol(){return ve.render({tree:N,session:i,scope:U,maxGranularity:Yn[g].granularity,isOpen:Fe,placement:"content",includeProjectSpaces:g==="project_config"})}function sl(S){ve.bind(S,{onToggle:()=>{const I=e.querySelector('[data-role="global-space-wrap"]');if(!I)return;Fe=!Fe;const ye=document.createRange().createContextualFragment(ol()),te=ye.firstElementChild;I.replaceWith(ye),sl(te),te.querySelector(Fe?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{Fe=!1},onPick:ss,onProjectSpace:async(I,ye)=>{const te=N.projectSpaces?.find(Be=>Be.id===I);te&&((at!==te.projectId||U.level==="all-projects"||z!=="overview"&&!te.relatedBuildingIds.includes(pt))&&await ss(ya({level:"project",projectId:te.projectId})),!Dt&&g==="project_config"&&at===te.projectId&&ko(I,ye??"",".pacom-path-trigger"))}})}async function ss(S){_t&&bt(),b=j="";const I=on(N,S,at);if(g==="project_config"&&ia(U)===ia(I))return;St="",aa="",g==="project_config"&&(Xo(),ea=!1,(I.level!=="floor"||I.floorId!==Ke)&&(da=null),(I.level!=="building"&&I.level!=="floor"||I.buildingId!==pt)&&(oa="all",ca="")),(g==="connections"||g==="acceptance"||I.level==="project"||I.level==="all-projects")&&(dt=I),g==="connections"&&(bn="all",Ra="",wa=null,ma=null),g==="project_config"&&I.level==="all-projects"&&at&&(Lt={selector:is(at),scrollTop:$a.get("all")}),U=I,at=I.level==="all-projects"?"":I.projectId,I.level==="floor"?qa(I.floorId):(pt=I.level==="building"?I.buildingId:"",Ke="",m=null,re=!1,me=!1),g==="project_config"&&(z=I.level==="floor"||I.level==="building"?I.level:"overview",Da="zones"),Kt=null;const ye=H={nav:g,key:ia(I)};K();try{await Promise.all([Ka(),kn(),At()])}catch(Be){!Dt&&H===ye&&g===ye.nav&&ia(U)===ye.key&&Et(Be)}if(H!==ye||(H=void 0,Dt||g!==ye.nav||ia(U)!==ye.key))return;const te=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);K(),te&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function is(S){const I=CSS.escape(S);return`#catalog-panel [data-drill-building="${I}"], #catalog-panel [data-open-project="${I}"]:not([role]), #catalog-panel [data-pin="${I}"]`}function ei(S,I){const ye=N.projects.find(te=>te.id===S);!ye||!t.updateProject||!p.updateProject||!i.scope.allowedProjectIds.includes(S)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(S)||(bt(),It.project=ye,It.catalogOrigin=I,yn=di(ye),Bn=!0,i.scope.canEditDeployment&&Js("project",S),K(),It.deletion&&ns())}function il(S,I){const ye=N.buildings.find(te=>te.id===S&&te.projectId===at);!ye||!i.scope.canEditDeployment||!i.scope.allowedBuildingIds.includes(S)||!p.updateBuilding||(bt(),za=S,It.building=ye,It.catalogOrigin=I,Js("building",S),K(),ns())}function ko(S,I,ye){const te=location.hash,Be=!!b;Be||history.replaceState({...history.state,catalogReturn:{path:te,origin:ye}},""),b=S,j=I,x=ye,ll(),Us(),b&&!Be&&location.hash!==te&&history.replaceState({...history.state,catalogProfileParent:te},"")}function ll(){const S=N.projects.find(Ye=>Ye.id===at);let I="";if(S&&g==="project_config")if(b==="project:"+S.id)I=gd(S,!!t.projectMap,p.updateProject&&(i.scope.canEditDeployment||!!i.scope.projectProfileWriteIds?.includes(S.id)),i.orgName);else if(b.startsWith("building:")){const Ye=bl(pa(),S).find(nt=>b==="building:"+nt.building.id);Ye&&(I=vd(Ye.building,S,Ye.floors,Ye.partial,Ye.editable))}else{const Ye=N.projectSpaces?.find(nt=>nt.id===b&&nt.projectId===S.id&&(!pt||z==="overview"||nt.relatedBuildingIds.includes(pt)));Ye&&(!j||Ye.floors.some(nt=>nt.id===j))&&(I=bd(Ye,S,j,N.buildings))}if(Ce?.(),Ce=void 0,f?.remove(),f=void 0,!I){b=j="";return}const ye=document.createElement("dialog");f=ye,ye.className="pd-profile",ye.innerHTML='<button type="button" class="pacom-square-icon-btn pd-close" aria-label="关闭资料">'+Le("x",16)+"</button>"+I;const te=ye.querySelector("h2");te.id="catalog-profile-title",ye.setAttribute("aria-labelledby",te.id);let Be=!1;const mt=(Ye=!0)=>{if(Be)return;const nt=history.state?.catalogProfileParent;if(Ye&&typeof nt=="string"&&nt!==location.hash){Be=!0,history.back();return}Ce?.(),Ce=void 0,b=j="",ye.close(),ye.remove(),f=void 0;const wt=new URL(window.location.href),xt=new URLSearchParams(wt.hash.split("?")[1]);xt.delete("space"),xt.delete("spaceFloor"),wt.hash="deployment?"+xt,history.replaceState(history.state,"",wt),Ko=wt.hash,([...e.querySelectorAll(x)].find(Ue=>Ue.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};ye.addEventListener("cancel",Ye=>{Ye.preventDefault(),mt()}),ye.querySelector(".pd-close").onclick=()=>mt();const vt=ye.querySelector("[data-open-edit-proj]");vt&&S&&(vt.onclick=()=>{mt(!1),ei(S.id)});const Je=ye.querySelector("[data-profile-edit-building]");Je&&(Je.onclick=()=>{const Ye=b.slice(9);mt(!1),il(Ye,"[data-building-info]")}),ye.addEventListener("click",Ye=>{const nt=Ye.target.closest("[data-show-space]");if(nt&&ko(nt.dataset.showSpace,nt.dataset.spaceFloor??"",x),Ye.target===ye){const wt=ye.getBoundingClientRect();(Ye.clientX<wt.left||Ye.clientX>wt.right||Ye.clientY<wt.top||Ye.clientY>wt.bottom)&&mt()}}),e.append(ye),ye.showModal();const Ve=ye.querySelector("[data-recorded-map]");Ve&&S&&t.projectMap&&(Ce=Sd(Ve,S,t.projectMap))}function rl(S){const I=S.target?.closest("[data-show-space]");if(!I||I.closest("dialog")||g!=="project_config")return;const ye=I.dataset.showSpace,te=I.dataset.spaceFloor??"";ko(ye,te,'[data-show-space="'+CSS.escape(ye)+'"]'+(te?'[data-space-floor="'+CSS.escape(te)+'"]':""))}e.addEventListener("click",rl);function pc(){const S=e.querySelector("[data-building-info]");S&&(S.onclick=()=>ko("building:"+pt,"","[data-building-info]"));const I=e.querySelector("[data-project-info]");I&&(I.onclick=()=>ko("project:"+at,"","[data-project-info]"));const ye=e.querySelector("[data-object-directory]");if(ye){const c=ia(U),u=ie.get(c)??{mode:"cards",sort:"default"};ie.set(c,u);const C=pa(),P=U.level==="all-projects"?void 0:N.projects.find(Ae=>Ae.id===at),je=P?bl(C,P):li(C);he=Ed(e,ye,je,u,t.projectMap,{remember:Us,open:Ae=>{P&&N.buildings.some(tt=>tt.id===Ae&&tt.projectId===P.id)?(Lt={selector:"[data-project-location-current]"},ss(ya({level:"building",projectId:P.id,buildingId:Ae}))):!P&&N.projects.some(tt=>tt.id===Ae)&&ss(ya({level:"project",projectId:Ae}))},edit:P?il:ei,spaces:P?(N.projectSpaces??[]).filter(Ae=>Ae.projectId===P.id):void 0,footer:P?Ae=>Ts((N.projectSpaces??[]).filter(tt=>tt.projectId===P.id),Ae,N.buildings):void 0,empty:P?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${Le("building-2",20)}</span><h3>${C.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${C.canEdit&&C.caps.createBuilding?"使用上方「创建楼宇」添加第一栋楼宇。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusMarker:Lt&&u.mode==="map"?u.selectedId:void 0}),Ne&&we?.path===window.location.hash&&typeof we.origin=="string"&&!b&&(Lt={selector:we.origin,scrollTop:u.scrollTop}),Ne&&u.selectedId&&!Lt&&(Lt={selector:is(u.selectedId),scrollTop:u.scrollTop}),Ne=!1}const te=e.querySelector("[data-return-whole]");te&&(te.onclick=()=>Ye("building",!0));const Be=e.querySelector(".dep-building-photo");Be&&(Be.open=Ot===pt,Be.ontoggle=()=>{Be.isConnected&&(Ot=Be.open?pt:void 0)}),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{q&&Qo(q)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{q&&Qo(q,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",c=>{xn&&(c.currentTarget.disabled=!0,Zs(xn))}),e.querySelectorAll(".dep-action-popover").forEach(c=>{c.addEventListener("toggle",()=>{if(!c.matches(":popover-open"))return;const u=e.querySelector(`[popovertarget="${CSS.escape(c.id)}"]`);if(u){if(!CSS.supports("position-area","bottom span-left")){const C=u.getBoundingClientRect();c.style.left=Math.max(8,Math.min(C.right-c.offsetWidth,innerWidth-c.offsetWidth-8))+"px",c.style.top=(C.bottom+c.offsetHeight+8<innerHeight?C.bottom+4:Math.max(8,C.top-c.offsetHeight-4))+"px"}c.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const mt=pt,vt=tl.get(mt)??{floorZoom:1,detail:!0};if(tl.set(mt,vt),as=sd(e,vt),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(In){const c=In.request;Vn(c.kind,c.objectId,c.deviceIds,c.floorId,!0)}}),g==="project_config"&&z==="floor"){const c=N.floors.find(u=>u.id===Ke&&u.buildingId===pt);c&&w.bind(e,c,el(c.id),async u=>{if(!t.saveFloorManagementBoundary||u.floorId!==Ke||g!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const C=await t.saveFloorManagementBoundary(u);return N={...N,floors:N.floors.map(P=>P.id===C.id?C:P)},g==="project_config"&&z==="floor"&&Ke===C.id&&K(),C}),c&&r.bind(e,Xs(c),{save:u=>{if(!t.upsertZone||g!=="project_config"||z!=="floor"||Ke!==u.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(u)},saved:u=>{N={...N,zones:N.zones.some(C=>C.id===u.id)?N.zones.map(C=>C.id===u.id?u:C):[...N.zones,u]},g==="project_config"&&z==="floor"&&Ke===u.floorId&&(Jt(`已保存「${u.name}」的功能区轮廓。`),K(),e.querySelector("[data-zone-choice]")?.focus())},remove:Qi,reload:Zt})}sl(e);const Je=e.querySelector("[data-device-disclosure]");function Ve(c){Ee=c,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(g.startsWith("device_")&&!c));const u=e.querySelector("#dep-device-children");u&&(u.hidden=!c),Je?.setAttribute("aria-expanded",String(c)),Je?.setAttribute("aria-label",c?"收起设备部署子菜单":"展开设备部署子菜单")}Je?.addEventListener("click",()=>Ve(!Ee)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ve(!0);const c=g.startsWith("device_")?g:"device_marking",u=e.querySelector(`.pacom-unified-rail [data-dep-nav="${c}"]`);c===g?u?.focus():u?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",c=>{bt(),On=c.currentTarget.dataset.pickTarget==="group"?"group":"device",K()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async c=>{c.preventDefault();const u=On,C=String(new FormData(c.currentTarget).get("target")??"");if(!u||!i.scope.canEditDeployment||!An(pa()).some(je=>je.id===C))return;const P=U;bt(),qa(C),Kt={nav:g,label:Yn[g].title,scope:P,floorId:C},await At(),K(),e.querySelector(u==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(c=>{c.onclick=async()=>{const u=c.dataset.deployFloor,C=U;N.floors.some(P=>P.id===u)&&(qa(u),Kt={nav:g,label:"楼层列表",scope:C,floorId:u},await At(),K(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(c=>{c.addEventListener("click",async()=>{const u=c.dataset.depNav??"project_config",C=!!c.closest(".pacom-unified-rail"),P=u==="connections"&&C;if(!(g===u&&C&&!P)){if(P&&(dt=U,bn=ao(R,U,i.scope).some(Cs)?"attention":"all",Ra="",wa=null),u.startsWith("device_")&&(Ee=!0),Xo(),_t&&bt(),g=u,re=!1,me=!1,ba=!1,ma=null,ea=!1,Kt=null,St="",Q="",aa="",nn=null,u==="project_config"){Ki(_a),await Zt();return}if((u==="acceptance"||u==="connections")&&(U.level==="all-projects"?dt=U:(dt.level==="all-projects"||dt.projectId!==at)&&(dt=on(N,void 0,at)),U=dt),U.level==="floor"?qa(U.floorId):(Ke="",pt=U.level==="building"?U.buildingId:"",m=null),Vs(),await Promise.all([Ka(),kn()]),await At(),K(),C){const je=P&&bn==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${u}"]`;e.querySelector(je)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Kt)return;const{nav:c,projectOrigin:u,scope:C,deviceId:P,floorId:je}=Kt;if(C&&(U=on(N,C,at),(c==="connections"||c==="acceptance")&&(dt=U),Ke=U.level==="floor"?U.floorId:"",pt=U.level==="floor"||U.level==="building"?U.buildingId:"",U.level!=="all-projects"&&(at=U.projectId),re=!1,m=null),Kt=null,g=c,St="",Q="",aa="",c==="project_config"){Ki(u),await Zt();return}await Ka(),c==="connections"&&await kn(),await At(),K(),je&&e.querySelector(`[data-deploy-floor="${CSS.escape(je)}"], [data-matrix-floor="${CSS.escape(je)}"]`)?.focus(),P&&e.querySelector(`[data-open-scoped-device="${CSS.escape(P)}"], [data-topo-jump="${CSS.escape(P)}"], [data-matrix-device="${CSS.escape(P)}"]`)?.focus(),m&&e.querySelector(`[data-topo-jump="${CSS.escape(m)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{Q="",K()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",c=>{c.stopPropagation(),ea=!ea,K()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{ea=!1,Ea=!Ea,K()}),e.querySelectorAll("[data-batch-area-opt]").forEach(c=>{c.addEventListener("change",()=>{c.dataset.batchAreaOpt==="below"&&(Va=c.checked),c.dataset.batchAreaOpt==="roof"&&(Mt=c.checked),K()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Ea=!1,K()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async c=>{c.preventDefault();const u=c.currentTarget,C=u.dataset.applyBatchArea,P=Number(new FormData(u).get("batchStdArea")??0);if(!Number.isFinite(P)||P<=0)return;const je=Ca(C).filter(Ae=>Ae.areaSqm?!1:Ae.kind==="above"?!0:Ae.kind==="below"?Va:Ae.kind==="roof"?Mt:!1);if(je.length===0){Et("当前勾选范围内没有空缺面积的楼层。"),K();return}try{for(const Ae of je)await t.upsertFloor?.({id:Ae.id,buildingId:Ae.buildingId,kind:Ae.kind,level:Ae.level,name:Ae.name,areaSqm:P});Ea=!1,Jt(`已为 ${je.length} 个楼层（${je.map(Ae=>Ae.name).slice(0,4).join("、")}${je.length>4?" 等":""}）批量填入面积 ${P} m²。`),await Zt()}catch(Ae){Et(Ae),K()}});function Ye(c,u=!1){u?(Ot=pt,Lt={selector:".dep-building-photo summary",scrollTop:0}):(Ot=void 0,Lt=c==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Ke)}"]`,scrollTop:$a.get(pt)}:{selector:is(pt),scrollTop:$a.get(at)}),z=c,Vs(),da=null,ea=!1,St="",aa="",nn=null,K()}e.querySelectorAll("[data-proj-drill]").forEach(c=>{c.onclick=()=>Ye(c.dataset.projDrill??"overview")});const nt=async c=>{N.floors.some(u=>u.id===c&&u.buildingId===pt)&&(Xo(),qa(c),z="floor",Lt={selector:"[data-rail-pick][aria-pressed=true]"},await At(),K())};e.querySelectorAll("[data-drill-floor]").forEach(c=>{c.addEventListener("click",u=>{if(u.target?.closest("button, label, input, [data-stop-row]"))return;const C=c.dataset.drillFloor;C&&nt(C)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(c=>{c.addEventListener("click",u=>{u.stopPropagation();const C=c.dataset.drillFloorBtn;C&&nt(C).then(()=>{c.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(c=>{c.addEventListener("click",()=>{oa=c.dataset.floorListFilter??"all",K()})}),Qa(e.querySelector("[data-floor-list-search]"),c=>{ca=c.currentTarget.value,K();const u=e.querySelector("[data-floor-list-search]");u&&(u.focus(),u.setSelectionRange(ca.length,ca.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(c=>{c.addEventListener("click",()=>{Da=c.dataset.floorDetailTab??"zones",K()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(c=>{c.addEventListener("click",async u=>{u.stopPropagation();const C=c.dataset.jumpFloorMarking,P=N.floors.find(je=>je.id===C&&je.buildingId===pt);P&&(Kt={nav:"project_config",label:`${P.name} 配置`,projectOrigin:{level:"floor",projectId:at,buildingId:pt,floorId:P.id}},qa(P.id),g="device_marking",await At(),K())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async c=>{const u=c.currentTarget.dataset.jumpFloorConfig;u&&qa(u),g="project_config",z=u?"floor":"overview",Kt=null,await At(),K()}),e.querySelectorAll("dialog").forEach(c=>{c.addEventListener("cancel",u=>{u.target===c&&(u.preventDefault(),!It.saving&&(Ga?Ga=null:Yo(),K()))})}),e.querySelectorAll("[data-close-modals]").forEach(c=>{c.addEventListener("click",()=>{It.saving||(Yo(),K())})}),e.querySelectorAll("[data-modal-scrim]").forEach(c=>{c.addEventListener("click",u=>{u.target===c&&!It.saving&&(Yo(),K())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{ta&&dc(ta.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(c=>{c.addEventListener("click",()=>{bt(),hn=!0,yn=di(),c.focus({preventScroll:!0}),K()})});const wt=at;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{at===wt&&ei(wt)}),e.querySelectorAll("[data-open-new-bld]").forEach(c=>{c.addEventListener("click",()=>{at!==wt||!i.scope.canEditDeployment||!p.createBuilding||!N.projects.some(u=>u.id===wt)||(bt(),Uo=!0,K())})}),e.querySelectorAll("[data-edit-building]").forEach(c=>{c.addEventListener("click",u=>{u.stopPropagation(),ea=!1,bt(),za=c.dataset.editBuilding??null,It.building=N.buildings.find(C=>C.id===za),za&&Js("building",za),c.focus({preventScroll:!0}),K(),ns()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{bt(),Ho=!0,K()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{bt(),ea=!1,$n=!0,K()}),e.querySelectorAll("[data-open-new-dev]").forEach(c=>{c.addEventListener("click",()=>{bt(),Vo=!0,K()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{bt(),Yt={mode:"create",track:"mesh_auto",draftName:"",draftType:_i.mesh_auto[0],draftMemberIds:[]},K()}),e.querySelectorAll("[data-edit-group]").forEach(c=>{c.addEventListener("click",()=>{const u=le.find(C=>C.id===c.dataset.editGroup);u&&(bt(),Yt={mode:"edit",groupId:u.id,track:u.track,draftName:u.name,draftType:u.groupType,draftMemberIds:[...u.deviceIds]},K())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",c=>{Yt&&(Yt.draftName=c.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",c=>{Yt&&(Yt.draftType=c.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(c=>{c.addEventListener("change",()=>{if(!Yt)return;const u=new Set(Yt.draftMemberIds);c.checked?u.add(c.value):u.delete(c.value),Yt.draftMemberIds=Array.from(u),zt="",K()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",c=>{if(!Yt)return;const u=c.currentTarget.value??"mesh_auto",C=_i[u],P=C.includes(Yt.draftType)?Yt.draftType:C[0],je=new Set((u==="mesh_auto"?X.filter(gn):X).map(Ae=>Ae.id));Yt={...Yt,track:u,draftType:P,draftMemberIds:Yt.draftMemberIds.filter(Ae=>je.has(Ae))},K()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{bt(),ba=!1,ma=null,wo={mode:"create"};const c=U;Nn={projectId:c.level==="all-projects"?"":c.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:c.level==="building"||c.level==="floor"?c.buildingId:"",floorId:c.level==="floor"?c.floorId:""},K()}),e.querySelectorAll("[data-edit-conn]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.editConn;u&&(bt(),ma=null,wo={mode:"edit",connectionId:u},K())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.openFreezeFloor??"";bt(),So=u||Ke,Sn=!0,K()})});const xt=e.querySelector("form.dep-object-form");xt&&cc(xt),e.querySelector("[data-delete-proj]")?.addEventListener("click",c=>{const u=c.currentTarget.dataset.deleteProj,C=N.projects.find(P=>P.id===u);!u||!C||os("project",u)||(ta={title:`删除项目「${C.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:u}},K())}),e.querySelector("[data-delete-building]")?.addEventListener("click",c=>{const u=c.currentTarget.dataset.deleteBuilding,C=N.buildings.find(P=>P.id===u);!u||!C||os("building",u)||(ta={title:`删除楼宇「${C.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:u}},K())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(c=>{c.addEventListener("click",async u=>{u.stopPropagation(),ea=!1;const C=c.dataset.fillMissingFloors;if(C)try{const P=await sc(C);Jt(P>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Zt()}catch(P){Et(P),K()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async c=>{c.preventDefault();const u=c.currentTarget,C=u.dataset.createFloor,P=new FormData(u),je=String(P.get("fName")??"").trim().toUpperCase(),Ae=String(P.get("fArea")??"").trim();if(Bs={name:je,area:Ae},!je)return;const tt=Xn(je)??je;if(Ca(C).some(ua=>(Xn(ua.name)??ua.name.toUpperCase())===tt)){zt=`楼层「${je}」已存在，请使用其他名称。`,K(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Pt=ds(je),Wt=Pt>=999?"roof":Pt<0?"below":"above",qt=Pt>=999?99:Pt||1;try{const ua=await t.upsertFloor?.({buildingId:C,kind:Wt,level:qt,name:je,areaSqm:Ae?Number(Ae):null});bt(),ua&&(Ke=ua.id),St=`已新增楼层「${je}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Zt()}catch(ua){zt=la(ua),K()}});const Ue=e.querySelector("[data-save-floor]");if(Ue&&p.spatial&&i.scope.canEditDeployment){const c=Ue.dataset.saveFloor,u=Ue.elements.namedItem("fName"),C=Ue.elements.namedItem("fArea"),P=l.get(c);P&&(u.value=P.name,C.value=P.area),Ue.addEventListener("input",()=>{l.set(c,{name:u.value,area:C.value})})}Ue?.addEventListener("submit",async c=>{c.preventDefault();const u=c.currentTarget,C=u.dataset.saveFloor,P=N.floors.find(sa=>sa.id===C);if(!P||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(C))return;const je=l.get(C),Ae=new FormData(u),tt=String(Ae.get("fName")??"").trim()||P.name,jt=String(Ae.get("fArea")??"").trim(),Pt=Xn(tt)??tt.toUpperCase();if(Ca(P.buildingId).some(sa=>sa.id!==P.id&&(Xn(sa.name)??sa.name.toUpperCase())===Pt)){aa=`楼层「${tt}」已存在，请避免重复命名。`,K();return}const qt=ds(tt),ua=qt>=999?"roof":qt<0?"below":"above",Zn=qt>=999?99:qt||P.level;try{await t.upsertFloor({id:P.id,buildingId:P.buildingId,kind:ua,level:Zn,name:tt,areaSqm:jt?Number(jt):null}),l.get(C)===je&&l.delete(C),St=`已保存楼层「${tt}」属性。`,await Zt()}catch(sa){Et(sa),K()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",c=>{const u=c.currentTarget.dataset.deleteFloor,C=N.floors.find(je=>je.id===u);if(!u||!C)return;const P=ws(u,N,i.scope,!!t.deleteFloor,ce.get(u),ke[u]);if(P){Et(P),K();return}bt(),ta={title:`删除楼层「${C.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:u}},K()});async function ut(c,u){const C=N.floors.find(P=>P.id===c);if(C)try{const P=await $s(u,1800,.84);await t.upsertFloor?.({id:C.id,buildingId:C.buildingId,kind:C.kind,level:C.level,name:C.name,areaSqm:C.areaSqm,expectedPlanVersion:C.plan?.planVersion??0,planImageUrl:P}),fa?.floorId===C.id&&(fa=null),Jt(`已更新「${C.name}」平面底图（${u.name}）。`),await Zt()}catch(P){Et(P),K()}}e.querySelectorAll("[data-upload-floor]").forEach(c=>{c.addEventListener("change",()=>{const u=c.dataset.uploadFloor,C=c.files?.[0];u&&C&&ut(u,C)})});const ze=e.querySelector("[data-single-floor-drop]");ze&&i.scope.canEditDeployment&&p.spatial&&(ze.addEventListener("dragover",c=>{c.preventDefault(),ze.classList.add("is-drop-active")}),ze.addEventListener("dragleave",()=>{ze.classList.remove("is-drop-active")}),ze.addEventListener("drop",c=>{c.preventDefault(),ze.classList.remove("is-drop-active");const u=ze.dataset.singleFloorDrop,C=Array.from(c.dataTransfer?.files??[]).find(P=>P.type.startsWith("image/"));u&&C&&ut(u,C)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",c=>{const u=c.currentTarget.dataset.clearFloorPlan,C=N.floors.find(P=>P.id===u);!u||!C||(bt(),ta={title:`清空「${C.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:u}},K())}),e.querySelectorAll("[data-open-lightbox]").forEach(c=>{c.addEventListener("click",u=>{u.stopPropagation();const C=c.dataset.lbTitle??"平面底图预览",P=c.dataset.lbSrc??"";P&&(Ga={title:C,imageUrl:P},K())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ga=null,K()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",c=>{c.target===c.currentTarget&&(Ga=null,K())});function Ft(c,u){if(!c||u.length===0)return;const C=Ca(c),P=new Map;C.forEach(je=>{const Ae=Xn(je.name)??je.name.toUpperCase();P.set(Ae,P.has(Ae)?null:je)}),!wn&&(Sa.push(...u.map(je=>{const Ae=Xn(je.name),tt=Ae?P.get(Ae):void 0;return{id:crypto.randomUUID(),file:je,matchedFloorId:tt?.id??null,error:je.type&&!je.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),zt="",$n=!0,K())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",c=>{const u=c.currentTarget;Ft(u.dataset.batchUploadFloors??"",Array.from(u.files??[]))});const Tt=e.querySelector("[data-batch-dropzone]");Tt&&i.scope.canEditDeployment&&p.spatial&&(Tt.addEventListener("dragover",c=>{c.preventDefault(),bo||(bo=!0,Tt.style.borderColor="var(--pacom-accent-solid)",Tt.style.background="var(--pacom-accent-soft)")}),Tt.addEventListener("dragleave",()=>{bo=!1,Tt.style.borderColor="",Tt.style.background=""}),Tt.addEventListener("drop",c=>{c.preventDefault(),bo=!1;const u=Array.from(c.dataTransfer?.files??[]);Ft(Tt.dataset.batchDropzone??"",u)})),e.querySelectorAll("[data-batch-override-floor]").forEach(c=>{c.addEventListener("change",()=>{const u=Sa.find(C=>C.id===c.dataset.batchOverrideFloor);u&&(u.matchedFloorId=c.value||null,K())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Sa=[],K()}),e.querySelectorAll("[data-remove-batch-file]").forEach(c=>{c.onclick=()=>{wn||(Sa=Sa.filter(u=>u.id!==c.dataset.removeBatchFile),K())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(wn||!i.scope.canEditDeployment||!t.upsertFloor)return;const c=Ca(pt);if(!ur(Sa,c).ready){zt="请逐张选择不同的目标楼层，或移除不需要的文件。",K();return}const u=[...Sa];wn=!0,zt="",K();for(const C of u){const P=c.find(je=>je.id===C.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(P.id))throw new Error("当前账号无法更换该楼层图纸");const je=await $s(C.file,1800,.84);await t.upsertFloor({id:P.id,buildingId:P.buildingId,kind:P.kind,level:P.level,name:P.name,areaSqm:P.areaSqm,expectedPlanVersion:P.plan?.planVersion??0,planImageUrl:je}),Sa=Sa.filter(Ae=>Ae.id!==C.id),ho.push(`${C.file.name} → ${P.name}`),fa?.floorId===P.id&&(fa=null)}catch(je){C.error=la(je)}}wn=!1,Sa.length?zt="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(St=`已导入 ${ho.length} 张底图：${ho.join("、")}。`,bt()),await Zt(),$n||Gi()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(c=>{c.addEventListener("click",async()=>{const u=Tr.find(P=>P.key===c.dataset.applyZoneTpl),C=N.floors.find(P=>P.id===c.dataset.tplFloor);if(!(!u||!C))try{for(const P of u.items)await t.upsertZone?.({floorId:C.id,name:`${C.name} ${P.suffix}`,category:P.category});St=`已按「${u.label}」模板为 ${C.name} 创建 ${u.items.length} 个功能区。`,await Zt()}catch(P){Et(P),K()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async c=>{const u=c.currentTarget,C=u.dataset.attachDoc,P=u.files?.[0],je=N.floors.find(tt=>tt.id===C);if(!C||!P||!je||!t.attachFloorDoc)return;const Ae=P.size>=1024*1024?`${(P.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(P.size/1024))} KB`;try{if(!P.size||P.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");Wr(P.name,P.type);const tt=await Rr(P);if(Dt||Ke!==C)return;await t.attachFloorDoc({floorId:C,name:P.name,category:Pd(P.name),boundScope:`${je.name} ｜ 工程资料`,planVersion:je.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Ae,fileUrl:tt,mimeType:P.type||void 0}),St=`已为 ${je.name} 关联文档「${P.name}」。`,await At(),K()}catch(tt){Et(tt),K()}}),e.querySelectorAll("[data-doc-category]").forEach(c=>{c.addEventListener("change",async()=>{const u=c.dataset.docCategory;if(!(!u||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(u,c.value),St=`已更新资料分类为「${c.value}」。`,await At(),K()}catch(C){Et(C),K()}})}),e.querySelectorAll("[data-del-doc]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.delDoc,C=Se.find(P=>P.id===u);!u||!C||(bt(),ta={title:`移除工程资料「${C.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:u}},K())})}),e.querySelectorAll("[data-preview-doc]").forEach(c=>{c.addEventListener("click",async()=>{const u=Se.find(P=>P.id===c.dataset.previewDoc);if(!u)return;const C=$;try{const P=await Zr(t,u);if(Dt||C!==$||Ke!==u.floorId||!Se.some(je=>je.id===u.id))return;P.type.startsWith("image/")&&!u.name.toLowerCase().endsWith(".dwg")?Ga={title:u.name,imageUrl:P.url}:(Gr(u.name,P.blob),St="已下载工程附件「"+u.name+"」。")}catch(P){if(Dt||C!==$)return;Et(P)}K()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async c=>{c.preventDefault();const u=c.currentTarget.dataset.addZone,C=new FormData(c.currentTarget),P=String(C.get("zoneName")??"").trim(),je=String(C.get("zoneCat")??"office");if(P)try{await t.upsertZone?.({floorId:u,name:P,category:je}),St=`已添加功能区「${P}」。`,await Zt()}catch(Ae){Et(Ae),K()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(c=>{c.addEventListener("click",()=>{const u=N.floors.find(P=>P.id===Ke),C=N.zones.find(P=>P.id===c.dataset.zoneListDraw&&P.floorId===Ke);!u||!C||!Xs(u).canWrite(C.id)||(r.open(u,C),K(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(c=>{c.addEventListener("click",()=>{da=c.dataset.editZone??null,K()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{da=null,K()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async c=>{c.preventDefault();const u=c.currentTarget,C=new FormData(u),P=String(C.get("zName")??"").trim(),je=String(C.get("zCat")??"office");if(P)try{await t.upsertZone?.({id:u.dataset.saveEditZone,floorId:u.dataset.zoneFloor,name:P,category:je,expectedRevision:N.zones.find(Ae=>Ae.id===u.dataset.saveEditZone)?.revision??0}),da=null,St=`已更新功能区「${P}」。`,await Zt()}catch(Ae){Et(Ae),K()}}),e.querySelectorAll("[data-del-zone]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.delZone,C=N.zones.find(P=>P.id===u);C&&Qi(C)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.openCopyZones??null;bt(),$o=u,Za=new Set,K()})}),e.querySelectorAll("[data-copy-preset]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.copyPreset,C=Ca(pt).filter(P=>P.id!==$o);u==="empty"?Za=new Set(C.filter(P=>P.kind==="above"&&N.zones.filter(je=>je.floorId===P.id).length===0).map(P=>P.id)):u==="above"?Za=new Set(C.filter(P=>P.kind==="above").map(P=>P.id)):Za.clear(),K()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(c=>{c.addEventListener("change",()=>{const u=c.dataset.copyTargetFloor;u&&(c.checked?Za.add(u):Za.delete(u),K())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async c=>{const u=c.currentTarget.dataset.confirmCopyZones,C=Array.from(Za);if(!(!u||C.length===0))try{const P=await t.copyZonesToFloors?.(u,C)??0;bt(),Za.clear(),St=`已将当前层功能区复用至 ${C.length} 个目标楼层（共新增 ${P} 个功能区）。`,await Zt()}catch(P){Et(P),K()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(c=>{c.addEventListener("click",async()=>{const u=c.dataset.scrubberFloor;u&&(qa(u),await At(),K(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{ge=!0,K(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Ht=e.querySelector("[data-dep-canvas-search]");Ht?.addEventListener("focus",()=>{ge||(ge=!0,K(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Qa(Ht,c=>{Pa=c.currentTarget.value,ge=!0,K();const u=e.querySelector("[data-dep-canvas-search]");u&&(u.focus(),u.setSelectionRange(Pa.length,Pa.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{ge=!ge,K()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{ge=!1,K();const c=e.querySelector("[data-compact-search]");(c?.getClientRects().length?c:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(c=>{c.addEventListener("click",()=>{Ie=c.dataset.devFilter??"all",K()})}),e.querySelectorAll("[data-brush]").forEach(c=>{c.addEventListener("click",()=>{Ta=c.dataset.brush??"device",K()})}),e.querySelectorAll("[data-dep-zoom]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.depZoom;u==="in"?De=Math.min(2.6,Number((De+.2).toFixed(2))):u==="out"?De=Math.max(.6,Number((De-.2).toFixed(2))):(De=1,Ze=0,it=0),ts()})});const Gt=e.querySelector('[data-role="dep-stage"]');if(Gt&&!me){let c=!1,u=0,C=0,P=0,je=0;Gt.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(c=!0,u=tt.clientX,C=tt.clientY,P=Ze,je=it,Gt.classList.add("is-panning"),Gt.setPointerCapture?.(tt.pointerId))}),Gt.addEventListener("pointermove",tt=>{c&&(Ze=P+(tt.clientX-u),it=je+(tt.clientY-C),ts())});const Ae=()=>{c&&(c=!1,Gt.classList.remove("is-panning"))};Gt.addEventListener("pointerup",Ae),Gt.addEventListener("pointercancel",Ae),Gt.addEventListener("wheel",tt=>{tt.preventDefault();const jt=tt.deltaY<0?.12:-.12;De=Math.max(.6,Math.min(2.6,Number((De+jt).toFixed(2)))),ts()},{passive:!1}),Gt.addEventListener("dblclick",tt=>{tt.target?.closest("button")||(De=1,Ze=0,it=0,ts())})}e.querySelectorAll("[data-drag-pin]").forEach(c=>{c.addEventListener("pointerdown",u=>{if(u.button!==0||me||Ta!=="device"||!i.scope.canEditDeployment)return;const C=e.querySelector('[data-role="deploy-plan"]');if(!C)return;const P=c.dataset.dragPin,je=c.style.left,Ae=c.style.top,tt=u.clientX,jt=u.clientY;let Pt=!1,Wt=.5,qt=.5;const ua=xa=>{const Ln=Math.hypot(xa.clientX-tt,xa.clientY-jt);if(!Pt&&Ln<5)return;Pt=!0,c.classList.add("is-dragging");const Gn=C.getBoundingClientRect();Wt=Math.max(.02,Math.min(.98,(xa.clientX-Gn.left)/Gn.width)),qt=Math.max(.02,Math.min(.98,(xa.clientY-Gn.top)/Gn.height)),c.style.left=`${(Wt*100).toFixed(2)}%`,c.style.top=`${(qt*100).toFixed(2)}%`},Zn=()=>{Wo=void 0,window.removeEventListener("pointermove",ua),window.removeEventListener("pointerup",dl),window.removeEventListener("pointercancel",sa),c.classList.remove("is-dragging")},sa=()=>{Zn(),c.style.left=je,c.style.top=Ae};Wo=sa;const dl=async()=>{if(Zn(),Dt||!Pt)return;M=!0,window.setTimeout(()=>{M=!1},120);const xa=X.find(Ln=>Ln.id===P);if(xa){if(xa.planPoint&&Math.abs(xa.planPoint.x-Wt)<.001&&Math.abs(xa.planPoint.y-qt)<.001){c.style.left=je,c.style.top=Ae;return}try{const Ln=N.floors.find(Gn=>Gn.id===Ke)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:xa.id,floorId:Ke,planVersion:Ln,x:Wt,y:qt,expectedVersion:xa.version}),Jt(`已拖拽微调「${xa.name}」坐标（硬件绑定与物理复核保持不变）。`),await At(),K()}catch(Ln){c.style.left=je,c.style.top=Ae,Et(Ln),K()}}};window.addEventListener("pointermove",ua),window.addEventListener("pointerup",dl),window.addEventListener("pointercancel",sa)})}),Qa(e.querySelector("[data-list-search]"),c=>{st=c.currentTarget.value,K();const u=e.querySelector("[data-list-search]");u&&(u.focus(),u.setSelectionRange(st.length,st.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",c=>{et=c.currentTarget.value??"all",K()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",c=>{kt=c.currentTarget.value??"all",K()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{st="",et="all",kt="all",K()}),e.querySelectorAll("[data-refresh-dep]").forEach(c=>{c.addEventListener("click",async()=>{await Zt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async c=>{if(c.preventDefault(),!t.createDeploymentDevice)return;const u=new FormData(c.currentTarget),C=String(u.get("devName")??"").trim(),P=String(u.get("devPreset")??"sensor"),je=String(u.get("devZone")??"")||null,Ae=Mi.find(tt=>tt.key===P)??Mi[0];if(!(!C||!Ke))try{const tt=await t.createDeploymentDevice({projectId:at,buildingId:pt,floorId:Ke,logicalZoneId:je,name:C,category:Ae.category,defaultProxy:Ae.defaultProxy,defaultRelay:Ae.defaultRelay});bt(),m=tt.id,re=!0,ee="binding",de=!1;const jt=!!N.floors.find(Pt=>Pt.id===Ke)?.plan;me=g==="device_marking"&&jt,!jt&&g==="device_marking"&&(ge=!0),Jt(me?`已新增「${C}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${C}」（待入网 ｜ 未标记，${Ae.hint}）。`),await At(),ga(X.find(Pt=>Pt.id===tt.id)),K()}catch(tt){zt=la(tt),K()}}),e.querySelectorAll("[data-pick-dev]").forEach(c=>{c.addEventListener("click",u=>{if(u.stopPropagation(),M)return;m=c.dataset.pickDev??null,re=!0,ee="binding",de=!1;const C=X.find(P=>P.id===m);ga(C),K()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(c=>{c.addEventListener("click",u=>{if(u.target?.closest("button"))return;m=c.dataset.openDevDrawer??null,re=!0,ee="binding",de=!1;const C=X.find(P=>P.id===m);ga(C),K()})}),e.querySelectorAll("[data-open-dev-params]").forEach(c=>{c.addEventListener("click",u=>{u.stopPropagation(),Qs="more",m=c.dataset.openDevParams??null,re=!0,ee="params",de=!1;const C=X.find(P=>P.id===m);ga(C),K()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(c=>{c.addEventListener("click",async u=>{u.stopPropagation();const C=X.find(P=>P.id===c.dataset.quickVerifyDev);if(!(!C||!C.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:C.id,gatewayId:C.hardwareBinding.gatewayId,protocol:C.hardwareBinding.protocol,networkAddress:C.hardwareBinding.networkAddress,portOrChannel:C.hardwareBinding.portOrChannel,modbusUnitId:C.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:C.version}),St=`已完成「${C.name}」现场物理安装一键复核。`,await At(),m===C.id&&ga(X.find(P=>P.id===C.id)),K()}catch(P){Et(P),K()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(c=>{c.addEventListener("click",()=>{de=!de,K()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async c=>{if(c.preventDefault(),!t.updateDeploymentDevice)return;const u=c.currentTarget,C=u.dataset.saveDevMeta,P=new FormData(u),je=String(P.get("editDevName")??"").trim(),Ae=String(P.get("editDevZone")??"")||null;if(je)try{await t.updateDeploymentDevice(C,{name:je,logicalZoneId:Ae}),de=!1,St=`已更新设备基础信息「${je}」。`,await At(),K()}catch(tt){Et(tt),K()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",c=>{const u=c.currentTarget.dataset.delDev,C=X.find(P=>P.id===u);!u||!C||(bt(),ta={title:`删除设备「${C.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:u}},K())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",c=>{const u=c.currentTarget.dataset.openPlanSwapReview??Ke;bt(),Go=u,K()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async c=>{const u=c.currentTarget.dataset.clearPlanAlert;if(!(!u||!t.clearPlanChangeAlert))try{const C=_e[u];if(!C||u!==Ke)return;await t.clearPlanChangeAlert(u,{expectedPlanVersion:C.currentVersion,devices:X.filter(P=>P.floorId===u&&P.planPoint).map(P=>({deviceId:P.id,version:P.version})),lightMarkers:A.filter(P=>P.floorId===u).map(({id:P,x:je,y:Ae})=>({id:P,x:je,y:Ae}))}),await At(),delete _e[u],bt(),Jt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),K()}catch(C){Et(C),K()}}),e.querySelectorAll("[data-drawer-tab]").forEach(c=>{c.addEventListener("click",()=>{ee=c.dataset.drawerTab??"binding",K()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",nl),e.querySelectorAll("[data-toggle-place]").forEach(c=>{c.addEventListener("click",()=>{g!=="device_marking"?(g="device_marking",me=!0):me=!me,K()})}),e.querySelectorAll("[data-binding-field]").forEach(c=>{const u=()=>{const C=X.find(je=>je.id===m);if(!C||((!k||k.deviceId!==C.id)&&ga(C),!k))return;const P=c.dataset.bindingField;if(P==="protocol"?k.protocol=c.value:P==="gatewayId"?k.gatewayId=c.value:P==="networkAddress"?k.networkAddress=c.value:P==="portOrChannel"?k.portOrChannel=c.value:P==="modbusUnitId"&&(k.modbusUnitId=c.value),P==="protocol"){const je=e.querySelector("[data-modbus-unit]");je&&(je.hidden=!c.value.startsWith("modbus_"))}V.set(C.id,{draft:{...k},version:V.get(C.id)?.version??C.version})};c.addEventListener("input",u),c.addEventListener("change",u)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const c=X.find(u=>u.id===m);c&&((!k||k.deviceId!==c.id)&&ga(c),k&&(k.physicalInstalled=!k.physicalInstalled,V.set(c.id,{draft:{...k},version:V.get(c.id)?.version??c.version})),K())}),e.querySelectorAll("[data-ping-dev]").forEach(c=>{c.addEventListener("click",u=>{u.stopPropagation();const C=X.find(P=>P.id===c.dataset.pingDev);C&&Vn("identify",C.id,[C.id],C.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async c=>{if(!t.addLightMarker)return;const u=c.currentTarget.dataset.addLightMarker,C=A.filter(P=>P.deviceId===u).length+1;try{await t.addLightMarker({deviceId:u,floorId:Ke,channel:`回路 ${C}`,label:`照明点位 ${C}`,x:Math.min(.86,.35+C*.1),y:.42}),Ta="light_marker",Jt(`已新增「回路 ${C}」可视化灯点。`),await At(),K()}catch(P){Et(P),K()}}),e.querySelectorAll("[data-del-light-marker]").forEach(c=>{c.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const u=c.dataset.delLightMarker;if(u)try{await t.deleteLightMarker(u),await At(),K()}catch(C){Et(C),K()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(c=>{c.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const u=c.dataset.meshDev,C=c.dataset.toggleMeshRole,P=ae[u]??{proxy:!1,relay:!1,meshUuid:Pr(Ke)};try{await t.updateMeshRole(u,Ke,{[C]:!P[C]}),fa?.floorId===Ke&&(fa=null),Jt(`已更新节点 ${C.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await At(),K()}catch(je){Et(je),K()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async c=>{if(M)return;const u=X.find(Ae=>Ae.id===m),C=c.currentTarget.getBoundingClientRect(),P=Math.max(.02,Math.min(.98,(c.clientX-C.left)/C.width)),je=Math.max(.02,Math.min(.98,(c.clientY-C.top)/C.height));if(me&&u){try{const Ae=N.floors.find(tt=>tt.id===Ke)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:u.id,floorId:Ke,planVersion:Ae,x:P,y:je,expectedVersion:u.version}),me=!1,Jt(`已更新「${u.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await At(),K()}catch(Ae){Et(Ae),K()}return}if(Ta==="light_marker"&&u?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Ae=A.filter(tt=>tt.deviceId===u.id).length+1;try{await t.addLightMarker({deviceId:u.id,floorId:Ke,channel:`回路 ${Ae}`,label:`灯点 ${Ae}`,x:Number(P.toFixed(4)),y:Number(je.toFixed(4))}),Jt(`已为「${u.name}」布置「回路 ${Ae}」可视化灯点。`),await At(),K()}catch(tt){Et(tt),K()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const c=m;c&&(V.delete(c),await At(),ga(X.find(u=>u.id===c)),K(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async c=>{c.preventDefault();const u=X.find(tt=>tt.id===m);if(!u)return;const C=new FormData(c.currentTarget),P=String(C.get("gatewayId")??"").trim(),je=String(C.get("networkAddress")??"").trim(),Ae=String(C.get("portOrChannel")??"").trim();if(u.category!=="gateway"&&!P){aa="请先为本层登记并选择所属上游网关，再保存硬件绑定。",K();return}if(!je){aa="请填写设备网络地址或通信主题后再保存硬件绑定。",K();return}try{await t.updateDeviceHardwareBinding({deviceId:u.id,gatewayId:u.category==="gateway"?u.id:P,protocol:String(C.get("protocol")),networkAddress:je,portOrChannel:Ae,modbusUnitId:String(C.get("protocol")).startsWith("modbus_")&&C.get("modbusUnitId")?Number(C.get("modbusUnitId")):void 0,physicalInstalled:k?.deviceId===u.id?k.physicalInstalled:u.physicalInstalled,expectedVersion:V.get(u.id)?.version??u.version}),V.delete(u.id),aa="",fa?.floorId===Ke&&(fa=null),Jt(`已保存「${u.name}」硬件绑定与物理复核状态。`),await At(),m===u.id&&ga(X.find(tt=>tt.id===u.id)),K()}catch(tt){Et(tt),K()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await At(),K()});const va=e.querySelector("[data-save-dev-params]");if(va){const c=va.dataset.saveDevParams,u=X.find(je=>je.id===c),C=T.get(c),P=va.querySelector("[type=submit]");if(u&&C?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const je=t.saveDeviceParams.bind(t);va.addEventListener("input",()=>{P.disabled=se.has(c)||!Bl(va,u,C.values)}),va.addEventListener("submit",async Ae=>{Ae.preventDefault();const tt=Bl(va,u,C.values);if(!(!tt||se.has(c)||!i.scope.canEditDeployment||Ke!==u.floorId||T.get(c)!==C)){P.disabled=!0,se.add(c);try{if(await je(c,u.floorId,tt,C.signature),Dt||Ke!==u.floorId)return;fa?.floorId===u.floorId&&(fa=null),Jt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await At()}catch(jt){!Dt&&Ke===u.floorId&&(T.set(c,{state:"error",message:"参数未确认保存，请重新读取。"+la(jt)}),Et(jt))}finally{se.delete(c),!Dt&&Ke===u.floorId&&K()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const c=X.find(u=>u.id===m);c&&Yi(c)}),e.querySelectorAll("[data-ftt-dev]").forEach(c=>{c.addEventListener("click",u=>{u.stopPropagation();const C=X.find(P=>P.id===c.dataset.fttDev);C&&Yi(C)})}),e.querySelectorAll("[data-batch-ftt]").forEach(c=>{c.addEventListener("click",()=>void Xi(Ke))}),e.querySelectorAll("[data-floor-ftt]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.floorFtt;u&&Xi(u)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{fa=null,K()}),e.querySelectorAll("[data-export-inv]").forEach(c=>{c.addEventListener("click",()=>oc())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Yt)return;const c=X.filter(C=>gn(C)&&(C.category==="lighting"||C.category==="sensor")).map(C=>C.id),u=new Set([...Yt.draftMemberIds,...c]);Yt.draftMemberIds=Array.from(u),zt="",K()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async c=>{if(c.preventDefault(),!t.upsertDeviceGroup)return;const u=c.currentTarget,C=u.dataset.saveGroup||void 0,P=new FormData(u),je=String(P.get("gName")??"").trim(),Ae=P.get("gTrack")??"mesh_auto",tt=String(P.get("gType")??"灯光联动组"),jt=Array.from(new Set(P.getAll("gMemberIds").map(Wt=>String(Wt)).filter(Boolean)));if(!je)return;const Pt=jt.map(Wt=>X.find(qt=>qt.id===Wt)).filter(Wt=>!!(Wt&&Wt.category!=="gateway"));if(Ae==="mesh_auto"&&tt.includes("灯")&&!Pt.some(Wt=>Wt.category==="lighting")){zt="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",K();return}if(Pt.length===0){zt="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",K();return}try{await t.upsertDeviceGroup({id:C,track:Ae,groupType:tt,name:je,floorId:Ke,includesAdapter:Ae==="mesh_auto",deviceIds:jt}),bt(),Jt(`${C?"已更新":"已新建"}${Ae==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${je}」（${jt.length} 台成员）。`),await At(),K()}catch(Wt){zt=la(Wt),K()}}),e.querySelectorAll("[data-del-group]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.delGroup,C=le.find(P=>P.id===u);!u||!C||(bt(),ta={title:`删除设备分组「${C.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:u}},K())})}),e.querySelectorAll("[data-test-group]").forEach(c=>{c.addEventListener("click",()=>{const u=le.find(P=>P.id===c.dataset.testGroup);if(!u)return;const C=X.filter(P=>u.deviceIds.includes(P.id)&&P.category!=="gateway");C.length&&Vn("group_test",u.id,C.map(P=>P.id),Ke)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>nc()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Ut=[],K()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Ke){Et("当前未选中可同步的楼层或后端同步接口未就绪。"),K();return}const c=Ke;if(!i.scope.canEditDeployment||!rn(N,i.scope,c)||fe.has(c))return;const u=oe[c]??G;fe.add(c),K();try{const C=await t.syncEdgeGateway(c);if(Dt)return;oe[c]=C;const P=u.dirty||C.version!==u.version;P&&(delete rt[c],fa?.floorId===c&&(fa=null)),Ke===c&&(G=C,g==="device_network"&&Jt(P?`已同步边缘基线 v${C.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${C.version}。`))}catch(C){!Dt&&Ke===c&&Et(C,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{fe.delete(c),!Dt&&Ke===c&&K()}}),e.querySelectorAll("[data-topo-mode]").forEach(c=>{c.addEventListener("click",()=>{Ct=c.dataset.topoMode??"mesh",K()})}),e.querySelectorAll("[data-inventory-view]").forEach(c=>{c.onclick=()=>{yt=c.dataset.inventoryView==="topology"?"topology":"list",K(),e.querySelector(`[data-inventory-view="${yt}"]`)?.focus()}});const Ba=e.querySelector("[data-group-search]");Qa(Ba,c=>{lt=c.currentTarget.value,K(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(c=>{c.onclick=()=>{$e=c.dataset.selectGroup??null,K(),e.querySelector(`[data-select-group="${CSS.escape($e??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(c=>{c.onclick=()=>{Qs="binding",m=c.dataset.viewBinding??null,re=!0,ee="binding",ga(X.find(u=>u.id===m)),K()}});async function ls(c,u){const C=[...ce.values()].flat().find(Ae=>Ae.id===c);if(!C||!i.scope.allowedFloorIds.includes(C.floorId))return;const P=U,je=g;g=u,qa(C.floorId),await At(),!(Ke!==C.floorId||!X.some(Ae=>Ae.id===c))&&(m=c,re=!0,ee="binding",Kt={nav:je,label:Yn[je].title,scope:P,deviceId:c},ga(C),K(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(c=>{c.onclick=()=>{ls(c.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(c=>{c.addEventListener("click",()=>{if(U.level!=="floor"){ls(c.dataset.topoJump,"device_marking");return}m=c.dataset.topoJump??null,re=!0,ee="binding",de=!1,Kt={nav:g,label:Yn[g].title},g="device_marking";const u=X.find(C=>C.id===m);ga(u),K()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async c=>{c.currentTarget.disabled=!0,await kn(),K(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",c=>{wa=c.currentTarget.dataset.inspectConnection??null,bn="attention",Ra="",K(),wa&&e.querySelector(`[data-select-topo-conn="${CSS.escape(wa)}"],[data-expand-conn="${CSS.escape(wa)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",c=>{c.stopPropagation(),ba=!ba,ma=null,K()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(c=>{c.addEventListener("click",u=>{u.stopPropagation();const C=c.dataset.toggleConnRowMenu??null;ma=ma===C?null:C,ba=!1,K()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(c=>{c.addEventListener("click",()=>{wa=c.dataset.selectTopoConn??null,K()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(c=>{c.addEventListener("click",async()=>{const u=c.dataset.connJumpDev??null,C=c.dataset.connJumpFloor??"",P=U;C&&qa(C),m=u,re=!0,ee="binding",Kt={nav:"connections",label:"系统接入",scope:P},g="device_list",await At(),ga(X.find(je=>je.id===u)),K()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ba=!1,bt(),ta={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:at}},K()}),e.querySelectorAll("[data-conn-view]").forEach(c=>{c.addEventListener("click",()=>{La=c.dataset.connView??"list",K()})}),Qa(e.querySelector("[data-conn-search]"),c=>{Ra=c.currentTarget.value,K();const u=e.querySelector("[data-conn-search]");u&&(u.focus(),u.setSelectionRange(Ra.length,Ra.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",c=>{bn=c.currentTarget.value??"all",K()}),e.querySelector("[data-conn-project]")?.addEventListener("change",c=>{const u=c.currentTarget.value,C=e.querySelector("[data-save-conn]"),P=new FormData(C);Nn={projectId:u,buildingId:"",floorId:"",name:String(P.get("cName")??""),protocol:String(P.get("cProto")??"bacnet_ip"),endpoint:String(P.get("cEndpoint")??"")},K(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",c=>{const u=c.currentTarget.value,C=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!C)return;if(!u){C.disabled=!0,C.innerHTML='<option value="">全项目不限楼层</option>';return}C.disabled=!1;const P=Ca(u);C.innerHTML=`<option value="">整栋 / 不限楼层</option>${P.map(je=>`<option value="${o(je.id)}">${o(je.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async c=>{if(c.preventDefault(),!t.upsertConnection)return;const u=c.currentTarget,C=u.dataset.saveConn||void 0,P=new FormData(u),je=String(P.get("cName")??"").trim(),Ae=String(P.get("cProto")??"bacnet_ip"),tt=String(P.get("cEndpoint")??"").trim(),jt=String(P.get("cBuilding")??"").trim(),Pt=String(P.get("cFloor")??"").trim(),Wt=R.find(qt=>qt.id===C)?.projectId??String(P.get("cProject")??Nn?.projectId??"");if(Nn={projectId:Wt,name:je,buildingId:jt,floorId:Pt,protocol:Ae,endpoint:tt},!je||!tt||!N.projects.some(qt=>qt.id===Wt)||jt&&!N.buildings.some(qt=>qt.id===jt&&qt.projectId===Wt)||Pt&&!N.floors.some(qt=>qt.id===Pt&&qt.buildingId===jt)){zt="请选择有效的项目和服务范围。",K();return}try{const qt=await t.upsertConnection({id:C,projectId:Wt,buildingId:jt,floorId:Pt,name:je,protocol:Ae,endpoint:tt});bt(),aa="";const ua=ao([qt],U,i.scope).length>0;if(St=`已保存通道「${je}」。${ys[qt.status]?.label??""}`,ua)Ra="",bn="all",wa=qt.id;else{const Zn=[N.projects.find(sa=>sa.id===qt.projectId)?.name,N.buildings.find(sa=>sa.id===qt.buildingId)?.name,N.floors.find(sa=>sa.id===qt.floorId)?.name].filter(Boolean).join(" / ");St+=` · 归属 ${Zn}，超出当前查看范围。`}await kn(),K(),ua&&e.querySelector(`[data-expand-conn="${CSS.escape(qt.id)}"],[data-select-topo-conn="${CSS.escape(qt.id)}"]`)?.focus()}catch(qt){zt=la(qt),K(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.delConn,C=R.find(P=>P.id===u);!u||!C||(bt(),ma=null,ta={title:`删除接入通道「${C.name}」`,body:`删除后将停止对端点 ${C.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:u}},K())})}),e.querySelectorAll("[data-expand-conn]").forEach(c=>{c.addEventListener("click",()=>{const u=c.dataset.expandConn??null;wa=wa===u?null:u,K()})}),e.querySelectorAll("[data-ping-conn]").forEach(c=>{c.addEventListener("click",()=>{const u=R.find(C=>C.id===c.dataset.pingConn);u&&Vn("connection_probe",u.id,[],u.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(c=>{c.addEventListener("click",async()=>{const u=c.dataset.endpointVal??"",C=c.dataset.copyEndpoint??null;ma=null;try{await navigator.clipboard.writeText(u),zs=C,St=`已复制接入端点：${u}`,K(),window.setTimeout(()=>{zs=null,K()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(c=>{c.addEventListener("click",()=>{Zi=c.dataset.accFilter??"all",K()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(c=>{c.addEventListener("click",async()=>{const u=c.dataset.toggleDeferFloor,C=c.dataset.deferNext==="1";if(!(!u||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!rn(N,i.scope,u)||be.has(u))){be.add(u);try{const P=await t.toggleFloorDeferred(u,C);if(Dt)return;if(P.includes(u)!==C)throw new Error("本期范围未确认，请重新读取。");if(C?Xe.add(u):Xe.delete(u),delete J[u],await Ka(),Dt)return;const je=N.floors.find(Ae=>Ae.id===u)?.name??u;St=C?`已将「${je}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${je}」恢复纳入本期交付范围。`,K()}catch(P){Et(P),K()}finally{be.delete(u)}}})});async function ti(c){const u={batch:c,meta:null};_t=u,K();try{if(!rn(N,i.scope,c.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const C=await t.getDeliverySnapshotMeta(c.id);if(C&&(C.batchId!==c.id||C.floorId!==c.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");u.meta=C??{batchId:c.id,floorId:c.floorId,floorName:N.floors.find(P=>P.id===c.floorId)?.name??c.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(C){u.error="交付证据读取失败。"+la(C)}!Dt&&_t===u&&K()}e.querySelectorAll("[data-open-snapshot]").forEach(c=>{c.onclick=()=>{const u=pe.find(C=>C.id===c.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(C.floorId));u&&(bt(),ti(u))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{_t&&ti(_t.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async c=>{if(c.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=c.currentTarget,C=u.dataset.signOffDelivery,P=new FormData(u),je=String(P.get("signRecipient")??"").trim(),Ae=String(P.get("signNote")??"").trim();if(!je){zt="请填写接收方签收人姓名与部门后再确认签收。",K();return}if(Un.has(C))return;const tt=_t;Un.add(C);try{const jt=_t?.meta;if(!jt||jt.batchId!==C||!jt.configSignature||!_t||!mn(pa(),_t.batch,jt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Pt=await t.signOffDeliveryBatch(C,je,Ae,jt.configSignature);if(Pt.id!==C||Pt.floorId!==jt.floorId||Pt.versionTag!==tt?.batch.versionTag||Pt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ka(),Dt||_t!==tt)return;zt="",Jt(`交付基线 ${Pt.versionTag} 已由「${je}」正式签收交付（状态：已交付）。`),await ti(Pt)}catch(jt){!Dt&&_t===tt&&(zt=la(jt),K())}finally{Un.delete(C)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Hn=!Hn,zt="",K(),Hn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Hn=!1,xo="",zt="",K()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",c=>{xo=c.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async c=>{if(c.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=c.currentTarget,C=u.dataset.confirmRejectDelivery,P=String(new FormData(u).get("rejectReason")??"").trim();if(xo=P,!P){zt="请填写具体退回整改原因后再确认退回。",K(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Un.has(C))return;const je=_t;Un.add(C);try{if(!_t?.meta||!mn(pa(),_t.batch,_t.meta).canSignOff||_t.batch.id!==C||_t.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(u.inert)return;u.inert=!0;const Ae=_t.batch,tt=_t.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const jt=await t.rejectDeliveryBatch(C,P,tt);if(jt.id!==Ae.id||jt.floorId!==Ae.floorId||jt.projectId!==Ae.projectId||jt.versionTag!==Ae.versionTag||jt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ka(),Dt||_t!==je)return;bt(),Jt(`基线 ${jt.versionTag} 已退回整改（原因：${P}）。`),K()}catch(Ae){!Dt&&_t===je&&(zt=la(Ae),K())}finally{Un.delete(C)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{_t?.meta&&ic(_t.batch,_t.meta)}),e.querySelectorAll("[data-progress-view]").forEach(c=>c.onclick=()=>{vo=c.dataset.progressView==="history"?"history":"checks",K(),e.querySelector(`[data-progress-view="${vo}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(c=>{c.addEventListener("click",async()=>{const u=c.dataset.matrixFloor,C=c.dataset.matrixNav??"device_marking",P=c.dataset.matrixOffline==="1",je=U;bt(),g=C,u&&qa(u),Kt={nav:"acceptance",label:"配置进度",scope:je,deviceId:c.dataset.matrixDevice,floorId:u},m=c.dataset.matrixDevice||null,re=!!m,m&&(ee="binding"),C==="project_config"&&(z=u?"floor":"overview"),C==="device_list"&&P&&(et="offline"),await At(),K()})});const En=e.querySelector("[data-confirm-freeze]");En?.querySelector("[name=freezeNote]")?.addEventListener("input",c=>{Ns=c.currentTarget.value});async function cl(c){const u=En?.dataset.confirmFreeze;if(!En||!u||!i.scope.canEditDeployment||!rn(N,i.scope,u)||Zo.has(u))return;const C=Os,P=()=>!Dt&&C===Os&&Sn&&u===So,je=String(new FormData(En).get("freezeNote")??"").trim();Zo.add(u),En.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Ae=>{Ae.disabled=!0});try{let Ae;if(c){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Ae=await t.saveDeliveryStageSnapshot(u,je||"阶段性施工留档")}else{const tt=J[u];if(!tt||!po(pa(),u).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Ae=await t.freezeDeliveryBatch(u,je||"全层自检通过，正式交付冻结",tt)}if(Dt)return;P()&&(bt(),Jt(c?`已保存阶段留档 ${Ae.versionTag}（已核验 ${Ae.verifiedCount}/${Ae.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Ae.versionTag}（核验 ${Ae.verifiedCount}/${Ae.deviceCount}），可在下方记录中执行「去签收」。`)),g==="acceptance"&&!Sn&&await Ka()}catch(Ae){P()&&(zt=la(Ae))}finally{Zo.delete(u),!Dt&&(!Sn||So===u)&&K()}}En?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{cl(!0)}),En?.addEventListener("submit",c=>{c.preventDefault(),cl(!1)})}return q?await Qo(q):await Zt(),document.addEventListener("keydown",Gs),document.addEventListener("click",es),Vt&&(aa="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",K()),()=>{Dt=!0,e.removeEventListener("click",rl),f?.remove(),he?.(),he=void 0,Ce?.(),$+=1,Jo+=1,Ws+=1,document.removeEventListener("keydown",Gs),document.removeEventListener("click",es),It=ui(),zn?.abort(),Wo?.(),as?.(),v.destroy()}}const Hl="pacom.web.home.list-width",Vl=400,eo=320,xp=12;function kp(){let e=Vl;try{const a=na.persistent.getItem(Hl),n=Number(a);Number.isFinite(n)&&n>=eo&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=Vl,p=e;const v=d=>{p=Math.max(eo,Math.min(i,Math.round(d))),n.style.setProperty("--home-list-width",p+"px"),s.setAttribute("aria-valuenow",String(p)),s.setAttribute("aria-valuetext",p+" 像素")},w=()=>{const d=n.clientWidth;i=Math.max(eo,Math.floor(Math.min(d*.7,d-eo-xp))),s.setAttribute("aria-valuemin",String(eo)),s.setAttribute("aria-valuemax",String(i)),v(l?p:e)};function r(){e=p;try{na.persistent.setItem(Hl,String(e))}catch{}}w(),t=new ResizeObserver(w),t.observe(n),s.addEventListener("pointerdown",d=>{d.button!==0||!d.isPrimary||(l={id:d.pointerId,initial:p,offset:d.clientX-n.getBoundingClientRect().left-p},s.setPointerCapture(d.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",d=>{d.pointerId===l?.id&&v(d.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",d=>{d.pointerId===l?.id&&(v(d.clientX-n.getBoundingClientRect().left-l.offset),p!==l.initial&&r(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),v(e)}),s.addEventListener("keydown",d=>{if(d.altKey||d.ctrlKey||d.metaKey)return;const y=d.shiftKey?32:16,E={ArrowLeft:p-y,ArrowRight:p+y,Home:eo,End:i};if(!Object.hasOwn(E,d.key))return;d.preventDefault();const b=p;v(E[d.key]),p!==b&&r()})}}}function Wl(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function Ip(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function xs(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Aa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function Zl(e){const t=Ip(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=xs(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const Gl={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},jp={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Ep=Le("chevron-down",12);function Te(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Kl(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function Lp(e,t,a){const n=tn(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,p=Q=>a.scope.allowedFloorIds.includes(Q),v=n.floors.filter(Q=>p(Q.id)),w=i||n.projects.length<=1&&n.buildings.length<=1&&v.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",r=w!=="floors-only",d=w==="floors-only"&&v.length<=1;let y=an(),E="devices";const b=kp(),j=go();let x=!1,f="",h="all",F="all";const g=new URLSearchParams(window.location.hash.split("?")[1]??"");g.get("scope")==="all"&&(y={level:"all-projects"});const ne=v.find(Q=>Q.id===g.get("floor")),z=n.buildings.find(Q=>Q.id===(ne?.buildingId??g.get("building"))),U=n.projects.find(Q=>Q.id===g.get("project"));U&&(y={level:"project",projectId:U.id}),z&&(y={level:"building",projectId:z.projectId,buildingId:z.id}),ne&&z&&(y={level:"floor",projectId:z.projectId,buildingId:z.id,floorId:ne.id});const ve=g.get("device"),H=g.get("zone");let ie=ve,we=!!ve,Ne,he=ve||ne&&!H?"canvas":"list",Ce="control",Fe="",Ee=!1,Oe="today",Me="devices";const q=t.mode==="demo",B=new Set,W=new Set;let Y=[],N=[],Pe=[],Qe=[],X=null,ce=null,Ge=null,ke=null,D=[],A=0,ae="",xe=!1,G="",oe="",T=!1,fe=0;const se=new Map,be=new Map;let le=[],Se=[];function R(Q){const Ie=_(Q,Y,le,Se);N=Ie.alarms,Pe=Ie.orders}const L={devices:new Set,alarms:new Set,orders:new Set};function pe(Q,Ie){const ge=L[Q].size;if(!ge)return String(Ie);const re=Re(y).length;return ge>=re?"暂无数据":`${Ie}（已读 ${re-ge}/${re} 层）`}function _(Q,Ie,ge,re){return Ti(Q,a.scope,Ie,ge,re)}let J=1,_e=0,rt=0,Xe=!1,ot=null,$=!1;function M(Q,Ie){const ge=Ia(Q);return ge.status==="forbidden"?`当前账号无权查看${Ie}（403）`:`${Ie}加载失败：${ge.detail}`}function O(Q,Ie){if(Ie<=1)return{left:50,top:48};if(Ie===2)return Q===0?{left:56,top:44}:{left:34,top:60};const ge=Math.min(3,Math.ceil(Math.sqrt(Ie))),re=Math.ceil(Ie/ge),ee=Q%ge,m=Math.floor(Q/ge),k=ge===1?50:20+60/(ge-1)*ee,V=re===1?48:24+52/(re-1)*m;return{left:Math.round(k),top:Math.round(V)}}function Z(){return n.zones.filter(Q=>!(y.level==="floor"&&Q.floorId!==y.floorId||i&&!i.includes(Q.id)))}function ue(Q){return[...n.floors.filter(ge=>ge.buildingId!==Q?!1:w==="floors-only"?a.scope.allowedFloorIds.includes(ge.id):!0)].sort((ge,re)=>Kl(re.name)-Kl(ge.name))}function qe(Q){const Ie=ue(Q),ge=Ie.filter(m=>m.kind==="above").sort((m,k)=>m.level-k.level),re=ge.find(m=>!!m.plan),ee=ge.find(m=>m.level===1)??ge[0];return re??ee??Ie.find(m=>!!m.plan)??Ie[0]??null}function Re(Q){if(Q.level==="floor")return v.filter(Ie=>Ie.id===Q.floorId);if(Q.level==="building")return ue(Q.buildingId).filter(Ie=>p(Ie.id));if(Q.level==="project"){const Ie=new Set(n.buildings.filter(ge=>ge.projectId===Q.projectId).map(ge=>ge.id));return v.filter(ge=>Ie.has(ge.buildingId))}return v}function We(Q){if(Q.level==="all-projects")return"全部项目";const Ie=n.projects.find(ee=>ee.id===Q.projectId);if(Q.level==="project")return Ie?.name??"当前项目";const ge=n.buildings.find(ee=>ee.id===Q.buildingId);if(Q.level==="building")return[Ie?.name,ge?.name].filter(Boolean).join(" ")||"当前楼宇";const re=n.floors.find(ee=>ee.id===Q.floorId);return[Ie?.name,ge?.name,re?.name].filter(Boolean).join(" ")||"当前楼层"}function ht(Q){const Ie=new Set(ue(Q).map(ge=>ge.id));return N.some(ge=>Ie.has(ge.floorId)&&ge.status==="active")}function dt(Q){return N.some(Ie=>Ie.floorId===Q&&Ie.status==="active")}function ct(Q){const Ie=n.projects[0];if(!Ie)return{level:"all-projects"};let ge=Q;if(ge.level==="floor"){const re=ge.floorId,ee=n.floors.find(k=>k.id===re&&p(k.id)),m=ee?n.buildings.find(k=>k.id===ee.buildingId):null;ee&&m?ge={level:"floor",projectId:m.projectId,buildingId:m.id,floorId:ee.id}:ge={level:"all-projects"}}else if(ge.level==="building"){const re=ge.buildingId,ee=n.buildings.find(m=>m.id===re);ee?ge={level:"building",projectId:ee.projectId,buildingId:ee.id}:ge={level:"all-projects"}}else if(ge.level==="project"){const re=ge.projectId;n.projects.find(m=>m.id===re)||(ge={level:"all-projects"})}if(Q.level!=="all-projects"&&ge.level==="all-projects"&&n.projects.length===1){const re=w==="floors-only"?v[0]:void 0;return re?{level:"floor",projectId:Ie.id,buildingId:re.buildingId,floorId:re.id}:{level:"project",projectId:Ie.id}}return ge}async function He(Q,Ie="navigation"){const ge=Ie==="initial";Ie!=="picker"&&(x=!1);const re=++A;if(n.projects.length===0){y={level:"all-projects"},ya(y),Y=[],N=[],Pe=[],Qe=[],ce=null,Ge=null,ke=null,D=[],Mt();return}const ee=ct(Q),[m,k=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ge&&typeof history<"u"&&m==="home"){const V=Wl(y),de=Wl(ee);if(V!==de){const me=new URLSearchParams(k);if(!["scope","project","building","floor"].some(De=>me.has(De))){for(const[De,Ze]of new URLSearchParams(V.slice(V.indexOf("?")+1)))me.set(De,Ze);history.replaceState(history.state,"","#home?"+me)}history.pushState(history.state,"",de)}}if(f="",h="all",Ne=void 0,ae="",T=!1,Xe=!1,X=null,se.clear(),le=[],Se=[],G="",oe="",Object.values(L).forEach(V=>V.clear()),Y=[],N=[],Pe=[],ie=ge?ve:null,we=!1,xe=!0,y=ee,ya(ee),ce=null,Ge=null,ke=null,D=[],Qe=[],Fe="",F=ge&&H?H:"all",Ee=!1,W.clear(),J=1,_e=0,rt=0,ot&&(ot(),ot=null),Mt(),y.level==="floor"){const V=y.floorId,[de,me,De,Ze]=await Promise.allSettled([t.getFloorDevices(V),t.listAlarms(V),t.listWorkOrders(V),t.listFloorDocs?t.listFloorDocs(V):Promise.resolve([])]);if($||re!==A||y.level!=="floor"||y.floorId!==V)return;de.status==="fulfilled"?(Y=Fa(de.value,V,a.scope),ae=V):(Y=[],ie=null,we=!1,L.devices.add(V),ce=M(de.reason,"该楼层设备")),me.status==="fulfilled"?le=me.value:(N=[],L.alarms.add(V),Ge=M(me.reason,"该楼层告警")),De.status==="fulfilled"?Se=De.value:(Pe=[],L.orders.add(V),ke=M(De.reason,"该楼层工单")),R(V),i&&de.status==="rejected"&&(L.alarms.add(V),L.orders.add(V)),Qe=Ze.status==="fulfilled"?Ze.value:[],oe=Ze.status==="rejected"?M(Ze.reason,"楼层文档"):"",ce||(Y.some($e=>$e.id===ie)?ge&&ve&&(we=!0,he="canvas"):(ie=Y[1]?.id??Y[0]?.id??null,we=!1));const it=()=>!$&&re===A,yt={device:0,alarm:0,receipt:0,order:0},lt=async $e=>{if(!it())return;const st=$e.type==="control.receipt.updated"?"receipt":$e.type==="alarm.changed"?"alarm":$e.type==="telemetry.updated"||$e.type==="device.connectivity"?"device":null;if(!st)return;const et=$e.type==="control.receipt.updated"?se.get($e.batchId):void 0;if(st==="receipt"&&(!et||et.complete))return;const kt=et?++et.revision:++yt[st],Ct=()=>it()&&(et?et.revision:yt[st])===kt;try{if($e.type==="control.receipt.updated"){const Ut=await t.getControlBatch($e.batchId);Ct()&&et&&Ut.batchId===$e.batchId&&Vt(Ut,et)}else if(st==="device"){const Ut=await t.getFloorDevices(V);if(!Ct())return;Y=Fa(Ut,V,a.scope),ae=V,L.devices.delete(V),ce=null,i&&(Ge||L.alarms.delete(V),ke||L.orders.delete(V)),R(V)}else{const Ut=await t.listAlarms(V);if(!Ct())return;le=Ut,R(V),Ge=null,(!i||!ce)&&L.alarms.delete(V)}}catch(Ut){if(!Ct())return;st==="device"?(Y=[],ae="",we=!1,i&&(N=[],Pe=[],L.alarms.add(V),L.orders.add(V)),L.devices.add(V),ce=M(Ut,"该楼层设备")):st==="alarm"?(le=[],R(V),L.alarms.add(V),Ge=M(Ut,"该楼层告警")):G=M(Ut,"控制回执")}Ct()&&pt()};ot=t.subscribeFloorEvents(V,lt,async()=>{if(!it())return;Xe=!1;const[$e,st,et]=[++yt.device,++yt.alarm,++yt.order],kt=[...se.keys()].map(Ra=>$t(Ra,re)),[Ct,Ut,La]=await Promise.allSettled([t.getFloorDevices(V),t.listAlarms(V),t.listWorkOrders(V)]);it()&&($e===yt.device&&(Y=Ct.status==="fulfilled"?Fa(Ct.value,V,a.scope):[],ae=Ct.status==="fulfilled"?V:"",ce=Ct.status==="rejected"?M(Ct.reason,"该楼层设备"):null,ce?L.devices.add(V):L.devices.delete(V)),st===yt.alarm&&(le=Ut.status==="fulfilled"?Ut.value:[],Ge=Ut.status==="rejected"?M(Ut.reason,"该楼层告警"):null),et===yt.order&&(Se=La.status==="fulfilled"?La.value:[],ke=La.status==="rejected"?M(La.reason,"该楼层工单"):null),Ge||i&&ce?L.alarms.add(V):L.alarms.delete(V),ke||i&&ce?L.orders.add(V):L.orders.delete(V),R(V),pt(),await Promise.all(kt))},()=>{it()&&(Xe=!0,pt())})}else{we=!1;const V=Re(y);if(V.length===0)Y=[],N=[],Pe=[];else{const de=[],me=[],De=[],Ze=[];for(let it=0;it<V.length;it+=4){const yt=await Promise.all(V.slice(it,it+4).map(async lt=>{const[$e,st,et]=await Promise.allSettled([t.getFloorDevices(lt.id),t.listAlarms(lt.id),t.listWorkOrders(lt.id)]);return{fl:lt,dRes:$e,aRes:st,wRes:et}}));if(re!==A)return;for(const{fl:lt,dRes:$e,aRes:st,wRes:et}of yt){const Ct=[n.buildings.find(La=>La.id===lt.buildingId)?.name??"",lt.name].filter(Boolean).join(" ")||lt.id,Ut=_(lt.id,$e.status==="fulfilled"?$e.value:[],st.status==="fulfilled"?st.value:[],et.status==="fulfilled"?et.value:[]);i&&$e.status==="rejected"&&(L.alarms.add(lt.id),L.orders.add(lt.id)),$e.status==="fulfilled"?de.push(...Fa($e.value,lt.id,a.scope)):(L.devices.add(lt.id),Ze.push(`${Ct} 设备：${M($e.reason,"设备")}`)),st.status==="fulfilled"?me.push(...Ut.alarms):(L.alarms.add(lt.id),Ze.push(`${Ct} 告警：${M(st.reason,"告警")}`)),et.status==="fulfilled"?De.push(...Ut.orders):(L.orders.add(lt.id),Ze.push(`${Ct} 工单：${M(et.reason,"工单")}`))}}if(re!==A)return;Y=de,N=me,Pe=De,D=Ze}}xe=!1,Mt()}function Bt(Q){return Q?n.zones.find(Ie=>Ie.id===Q)?.name??Q:"未分配逻辑区"}function gt(){const Q=f.trim().toLowerCase();return Y.filter(Ie=>F!=="all"&&Ie.logicalZoneId!==F||h!=="all"&&Ie.category!==h?!1:Q?Ie.name.toLowerCase().includes(Q)||Ie.id.toLowerCase().includes(Q)||Bt(Ie.logicalZoneId).toLowerCase().includes(Q):!0)}async function $t(Q,Ie){const ge=se.get(Q);if(!ge||ge.complete)return;const re=++ge.revision,ee=()=>!$&&Ie===A&&ge.revision===re;try{const m=await t.getControlBatch(Q);if(!ee())return;if(m.batchId!==Q)throw new Error("回执批次不匹配。");Vt(m,ge)}catch(m){ee()&&(G=M(m,"控制回执"))}ee()&&pt()}function Vt(Q,Ie){if(y.level!=="floor"||Q.floorId!==y.floorId)throw new Error("回执范围不一致，请重新核对。");const ge=new Set(Q.receipts.map(re=>re.deviceId));if(ge.size!==Q.receipts.length||Q.receipts.some(re=>!Ie.ids.has(re.deviceId)||re.command!==Ie.command||re.targetValue!==Ie.value))throw new Error("控制回执与下发对象不一致。");Ie.complete=ge.size===Ie.ids.size&&Q.receipts.every(re=>["verified_success","rejected","timeout","failed"].includes(re.status)),(!X||(se.get(X.batchId)?.sequence??0)<=Ie.sequence)&&(X=Q,Ie.sequence===fe&&(G=Ie.complete?"":"已提交，等待逐设备回执。"));for(const re of Q.receipts)re.status!=="verified_success"||!Y.some(ee=>ee.id===re.deviceId)||(be.get(re.deviceId)??0)>Ie.sequence||(be.set(re.deviceId,Ie.sequence),re.command==="device.restore_auto"?B.delete(re.deviceId):B.add(re.deviceId))}async function at(Q,Ie,ge){if($||T||y.level!=="floor"||ae!==y.floorId||!s||!Q.length)return;const re=[...new Set(Q)];if(re.map(V=>Y.find(de=>de.floorId===ae&&de.id===V)).some(V=>!V||!Aa(V,Ie))){G="所选设备未全部开放此控制项。",pt();return}const m=A,k={sequence:++fe,ids:new Set(re),command:Ie,value:ge,revision:0,complete:!1};T=!0,G="正在提交设备控制…",pt();try{const V=await t.dispatchControlBatch({floorId:ae,idempotencyKey:crypto.randomUUID(),targets:re.map(de=>({deviceId:de,command:Ie,targetValue:ge}))});if($||m!==A)return;if(!V.batchId)throw new Error("缺少控制批次号。");Vt(V,k),se.set(V.batchId,k),k.complete||$t(V.batchId,m)}catch(V){if($||m!==A)return;G=V instanceof Error?`控制未确认：${V.message}`:"控制未确认，请核对设备状态。"}finally{!$&&m===A&&(T=!1,pt())}}function pt(){if(js(e,pt))return;const Q=document.activeElement,Ie=Q?.dataset?.role,ge=Q&&"selectionStart"in Q?Q.selectionStart:null,re=Q&&"selectionEnd"in Q?Q.selectionEnd:null,ee=e.querySelector(".pacom-list")?.scrollTop??0;Mt();const m=e.querySelector(".pacom-list");if(m&&(m.scrollTop=ee),Ie==="search"||Ie==="space-search"){const k=e.querySelector(`[data-role="${Ie}"]`);k&&(k.focus(),ge!==null&&re!==null&&k.setSelectionRange(ge,re))}}function Ke(){const Q=e.querySelector('[data-role="canvas-viewport"]');Q&&(Q.style.transform=`translate(${_e}px, ${rt}px) scale(${J})`);const Ie=e.querySelector('[data-role="zoom-label"]');Ie&&(Ie.textContent=`${Math.round(J*100)}%`)}function oa(Q,Ie){return`<div class="pacom-directory-empty"><span>${Ie?"没有匹配的":"暂无"}${Q}</span>${Ie?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function ca(){const Q=y;if(Q.level==="all-projects"){const re=f.trim().toLowerCase(),ee=n.projects.filter(m=>!re||m.name.toLowerCase().includes(re));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${ee.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${ee.map(m=>{const k=n.buildings.filter(V=>V.projectId===m.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Te(m.id)}">
                  <div>
                    <div class="pacom-row-title">${Te(m.name)}</div>
                    <div class="pacom-row-sub">${Te(m.city??"")} ｜ 楼宇数量 ${k}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${ee.length?"":oa("项目",!!re)}
        </div>
      `}if(Q.level==="project"){const re=f.trim().toLowerCase(),ee=n.buildings.filter(m=>m.projectId===Q.projectId&&(!re||m.name.toLowerCase().includes(re)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${ee.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${ee.map(m=>{const k=new Set(ue(m.id).map(Ze=>Ze.id)),V=Y.filter(Ze=>k.has(Ze.floorId)),de=V.filter(Ze=>Ze.connectivity==="online").length,me=ht(m.id),De=V.length?Math.round(de/V.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Te(m.projectId)}:${Te(m.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${me?"pacom-dot--warning":de>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Te(m.name)}</div>
                      <div class="pacom-row-sub">地上 ${m.aboveFloors} 层 ｜ ${m.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${De!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${De!==null?`在线 ${De}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${ee.length?"":oa("楼宇",!!re)}
        </div>
      `}if(Q.level==="building"){const re=f.trim().toLowerCase(),ee=ue(Q.buildingId).filter(k=>!re||k.name.toLowerCase().includes(re)),m=n.buildings.find(k=>k.id===Q.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Te(m?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${ee.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${ee.map(k=>{const V=p(k.id),de=N.filter(me=>me.floorId===k.id&&me.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${V?"":"opacity:0.6;"}" data-nav-scope="floor:${Te(Q.projectId)}:${Te(Q.buildingId)}:${Te(k.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${de>0?"pacom-dot--warning":k.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Te(m?.name??"")} ${Te(k.name)}</div>
                      <div class="pacom-row-sub">${k.plan?"2D 平面控图就绪":"暂未上传平面图"}${de>0?` ｜ ${de} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${V&&k.plan?"pacom-badge--online":"pacom-badge--neutral"}">${V?k.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${ee.length?"":oa("楼层",!!re)}
        </div>
      `}if(E==="devices"){const re=gt(),ee=Z(),m=Y.filter(k=>W.has(k.id)&&Aa(k,"lighting.power")).map(k=>k.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${h==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${h==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${h==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${h==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${h==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${re.length} 台${s&&m.length?` ｜ 已选 ${m.length}`:""}</span>
          </div>
          ${ee.length>0&&!ce?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${F==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${ee.map(k=>`<button type="button" class="pacom-zone-pill ${F===k.id?"is-active":""}" data-filter-zone="${Te(k.id)}">${Te(k.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ce?`<div class="pacom-alert-banner">${Te(ce)}</div>`:re.length===0?oa("设备",!!f.trim()):re.map(k=>{const V=k.id===ie&&we,de=W.has(k.id),me=ja(k.connectivity,!!k.hardwareBinding),De=k.connectivity!=="online"?me.label:k.category==="lighting"?`${k.telemetry.dimming?.value??"--"}%`:k.category==="hvac"?`${k.telemetry.setpoint?.value??"--"}°C`:k.category==="sensor"?`${k.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${V?"is-selected":""}">
                          ${s&&Aa(k,"lighting.power")?`<input type="checkbox" name="devCheck-${Te(k.id)}" data-check-device="${Te(k.id)}" ${de?"checked":""} aria-label="勾选 ${Te(k.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Te(k.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Te(k.name)}</span>
                              <span class="pacom-row-sub">${Te(Bt(k.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Te(Gl[k.category])}</span>
                            </span>
                            <span class="pacom-badge ${me.cls}">
                              <span class="pacom-dot ${me.dot}"></span>${Te(De)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&m.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${m.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const Ie=f.trim().toLowerCase();if(E==="zones"){const re=Z().filter(m=>m.name.toLowerCase().includes(Ie)),ee={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${re.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${re.map(m=>{const k=Y.filter(Ze=>Ze.logicalZoneId===m.id),V=k.filter(Ze=>Ze.connectivity==="online").length,de=k.filter(Ze=>Ze.category==="lighting"||Ze.category==="hvac").length,me=F===m.id,De=ee[m.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${me?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Te(me?"all":m.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Te(m.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${V}/${k.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${De.temp} ｜ ${De.occ}</div>
                  ${de>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Te(m.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Te(m.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${re.length?"":oa("功能区",!!Ie)}
        </div>
      `}const ge=N.filter(re=>(re.title+" "+re.message).toLowerCase().includes(Ie));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ge.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${Ge?`<div class="pacom-alert-banner">${Te(Ge)}</div>`:ge.length===0?oa("告警",!!Ie):ge.map(re=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Te(re.title)}</strong>
                      <span class="pacom-badge ${re.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${re.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Te(re.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Te(re.deviceId)}">定位设备</button>
                      ${re.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Te(re.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function _a(Q){const Ie=y,ge=Z().length,re=Ie.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[E]:Ie.level==="building"?"搜索楼层…":Ie.level==="project"?"搜索楼宇…":"搜索项目…",ee=Ie.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",pe("devices",Y.length)],["zones","区域",ge],["alarms","告警",pe("alarms",Q)]].map(([m,k,V])=>`<button type="button" class="pacom-tab" aria-pressed="${E===m}" data-hud-tab="${m}">${k} ${V}</button>`).join("")}
        </div>`:(Ie.level==="project"||Ie.level==="building")&&Q>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${pe("alarms",Q)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Le("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${re}" value="${Te(f)}" aria-label="${re}" />
          </label>
          ${ee}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${ca()}</div>
      </aside>
    `}function $a(Q){if(d||y.level!=="building"&&y.level!=="floor")return"";const Ie=y.buildingId,ge=y.projectId,re=ue(Ie);return!r&&re.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${r?`<button type="button" class="pacom-elev-item ${y.level==="building"?"is-active":""}" data-nav-scope="building:${Te(ge)}:${Te(Ie)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${re.map(ee=>{const m=p(ee.id),k=y.level==="floor"&&y.floorId===ee.id,V=N.filter(me=>me.floorId===ee.id&&me.status==="active").length,de=V>0;return`
              <button type="button" class="pacom-elev-item ${k?"is-active":""} ${m?"":"is-locked"}"
                data-nav-scope="floor:${Te(ge)}:${Te(Ie)}:${Te(ee.id)}"
                title="${Te(ee.name)}${m?de?` ｜ ${V} 条告警`:"":"（无权限）"}">
                ${de?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Te(ee.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Ot(Q,Ie){const ge=y;if(ge.level==="floor")return ce?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${Me==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${Me==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${Me==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Le("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(J*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Le("plus",14)}</button>
        </div>
      `;const re=Y.length>0?Math.round(Q/Y.length*100):null,ee=q?ge.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",m=q?"96.2%":"暂无数据",k=q?String(Math.round(96.2*.45+93.6*.35+(re??100)*.2)):re!==null?`${re}%`:"暂无数据",V=q?"健康":"在线率",de=ge.level==="building"?qe(ge.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${re!==null&&re>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${V} <strong>${k}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${m}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${ee}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Ie>0||L.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${pe("alarms",Ie)}</strong></span>
        </button>
        ${ge.level==="building"&&de?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Te(ge.projectId)}:${Te(ge.buildingId)}:${Te(de.id)}">进入 ${Te(de.name)} 平面图 →</button>`:""}
      </div>
    `}function Lt(Q,Ie){const ge=y;if(ge.level==="all-projects")return`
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
            ${n.projects.map((k,V)=>{const de=new Set(n.buildings.filter($e=>$e.projectId===k.id).map($e=>$e.id)),me=new Set(n.floors.filter($e=>de.has($e.buildingId)).map($e=>$e.id)),De=Y.filter($e=>me.has($e.floorId)),Ze=De.filter($e=>$e.connectivity==="online").length,it=N.filter($e=>me.has($e.floorId)&&$e.status==="active").length,yt=[...me].some($e=>L.devices.has($e))?"设备数据不完整":De.length>0?`在线 ${Math.round(Ze/De.length*100)}%${it>0?` ｜ 告警 ${it}`:""}`:"暂无设备",lt=O(V,n.projects.length);return`
                <button type="button" class="pacom-pin ${V===0?"is-selected":""}" style="left:${lt.left}%; top:${lt.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Te(k.id)}">
                  <span class="pacom-dot ${it>0||[...me].some($e=>L.alarms.has($e)||L.devices.has($e))?"pacom-dot--warning":Ze>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Te(k.name)} ｜ ${yt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ge.level==="project"){const k=n.projects.find(me=>me.id===ge.projectId)??n.projects[0],V=n.buildings.filter(me=>!k||me.projectId===k.id),de=V.map((me,De)=>{const Ze=new Set(ue(me.id).map(et=>et.id)),it=Y.filter(et=>Ze.has(et.floorId)),yt=it.filter(et=>et.connectivity==="online").length,lt=N.filter(et=>Ze.has(et.floorId)&&et.status==="active").length,$e=[...Ze].some(et=>L.devices.has(et))?"设备数据不完整":it.length>0?`在线 ${Math.round(yt/it.length*100)}%${lt>0?` ｜ 告警 ${lt}`:""}`:"暂无设备",st=O(De,V.length);return`
            <button type="button" class="pacom-pin ${De===0?"is-selected":""}" style="left:${st.left}%; top:${st.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Te(me.projectId)}:${Te(me.id)}">
              <span class="pacom-dot ${lt>0||[...Ze].some(et=>L.alarms.has(et)||L.devices.has(et))?"pacom-dot--warning":yt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Te(me.name)} ｜ ${$e}</span>
            </button>`}).join("");return k?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Te(k.imageUrl)}" alt="${Te(k.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${de}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Le("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Te(k?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${V.map(me=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Te(me.projectId)}:${Te(me.id)}">${Te(me.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ge.level==="building"){const k=n.buildings.find(it=>it.id===ge.buildingId),V=qe(ge.buildingId),de=ue(ge.buildingId);if(!k?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Le("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Te(k?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${de.slice(0,6).map(it=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Te(ge.projectId)}:${Te(ge.buildingId)}:${Te(it.id)}">${Te(it.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const me=V?Y.filter(it=>it.floorId===V.id):[],De=me.filter(it=>it.connectivity==="online").length,Ze=V&&L.devices.has(V.id)?"设备数据不完整":me.length>0?`在线 ${De}/${me.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Te(k.imageUrl)}" alt="${Te(k.name)} 整栋实景图" style="max-height:74vh;" />
            ${V?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Te(ge.projectId)}:${Te(ge.buildingId)}:${Te(V.id)}">
                    <span class="pacom-dot ${dt(V.id)||L.devices.has(V.id)||L.alarms.has(V.id)?"pacom-dot--warning":De>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Te(k.name)} ${Te(V.name)} ｜ ${Ze}</span>
                  </button>`:""}
          </div>
        </div>
      `}const re=n.floors.find(k=>k.id===ge.floorId),ee=n.buildings.find(k=>k.id===ge.buildingId),m=Z();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ce?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Te(ce)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:re?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${_e}px, ${rt}px) scale(${J});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Te(re.plan.imageUrl)}" alt="${Te(ee?.name??"楼宇")} ${Te(re.name)} 平面图" />
                  ${Vi(re,m,{selectedId:F,action:"filter-zone",detail:k=>{if(Me==="devices")return"";const V=Y.filter(me=>me.floorId===re.id&&me.logicalZoneId===k.id).map(me=>me.telemetry[Me]).filter(me=>me&&!me.stale);if(Me==="temp"){const me=V.flatMap(De=>typeof De.value=="number"&&De.unit==="°C"?[De.value]:[]);return me.length?`${(me.reduce((De,Ze)=>De+Ze,0)/me.length).toFixed(1)} °C`:"暂无温度数据"}const de=V.flatMap(me=>typeof me.value=="boolean"?[me.value]:[]);return de.length?de.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${Y.filter(k=>k.planPoint).map(k=>{const V=N.some(it=>it.deviceId===k.id&&it.status==="active"),de=E==="alarms",me=F!=="all"&&k.logicalZoneId!==F||de&&!V,De=de&&V?"background:var(--pacom-status-critical);":"",Ze=k.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${k.id===ie&&we?"is-selected":""} ${k.connectivity==="offline"?"pacom-pin--offline":""} ${me?"pacom-pin--dimmed":""}"
                          style="left:${(k.planPoint.x*100).toFixed(2)}%; top:${Ze.toFixed(2)}%; ${De}"
                          data-pin-device="${Te(k.id)}" title="${Te(k.name)}">
                          <span class="pacom-dot ${V?"pacom-dot--critical":ja(k.connectivity,!!k.hardwareBinding).dot}"></span>
                          <span>${Te(Zl(k))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Le("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Te(ee?.name??"")} ${Te(re?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(re?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function ea(){if(y.level!=="floor"||!we)return"";const Q=Y.find($e=>$e.id===ie);if(!Q)return"";const Ie=Q.category==="lighting",ge=Q.category==="hvac",re=xs(Q,"dimming"),ee=typeof re=="number"?re:50,m=xs(Q,"setpoint"),k=typeof m=="number"?m:24,V=B.has(Q.id),de=N.filter($e=>$e.deviceId===Q.id&&$e.status==="active"),me=Pe.filter($e=>$e.deviceId===Q.id&&$e.status!=="closed"),De=Q.hardwareBinding?.gatewayId,Ze=De?Y.find($e=>$e.id===De)?.name??`已绑定网关（${De}，详情不可见）`:"未绑定上游网关",it=Qe,yt=ja(Q.connectivity,!!Q.hardwareBinding),lt=q?Ie?[{label:"当前开关",value:ee>0?"开启":"关闭"},{label:"当前亮度",value:`${ee}%`},{label:"实时功率",value:ee>0?`${Math.round(ee*1.4)} W`:"0 W"},{label:"运行模式",value:V?"人工覆盖":"自动策略"}]:ge?[{label:"室内温度",value:`${Q.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${k.toFixed(1)}°C`},{label:"运行工况",value:Q.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:V?"人工覆盖":"自动策略"}]:Q.category==="sensor"?[{label:"实时温度",value:`${Q.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${Q.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${Q.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:Q.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:Q.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:Q.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:Q.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:Q.connectivity==="online"?"18 ms":"--"}]:Object.values(Q.telemetry).map($e=>({label:$e.label||$e.key,value:xs(Q,$e.key)===null?"暂无数据":`${$e.value}${$e.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Te(Q.name)}</h2>
            <div class="pacom-row-sub">${Te(Bt(Q.logicalZoneId))} ｜ ${Te(Gl[Q.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${yt.cls}">
              ${yt.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Le("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ce==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ce==="trend"}" data-drawer-tab="trend">趋势与告警${de.length>0?` (${de.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ce==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Ce==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${lt.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${lt.map($e=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Te($e.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Te($e.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ge&&q?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${Q.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Te(Q.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${Q.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${Q.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${Q.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${Q.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${k.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Ie||ge?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${V&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Te(Q.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${Q.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Ie?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Aa(Q,"lighting.power")&&!T?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Aa(Q,"lighting.power")&&!T?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${re===null&&!q?"待选择":`${ee}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${ee}" data-ctrl-slider="lighting.dimming" ${s&&Aa(Q,"lighting.dimming")&&!T?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Aa(Q,"hvac.power")&&!T?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Aa(Q,"hvac.power")&&!T?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${k-.5}" ${s&&Aa(Q,"hvac.setpoint")&&typeof m=="number"&&!T?"":"disabled"}>-0.5°C</button>
                        <strong>${k.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${k+.5}" ${s&&Aa(Q,"hvac.setpoint")&&typeof m=="number"&&!T?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${X?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Te(X.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${X.receipts.map($e=>{const st=jp[$e.status]??{text:$e.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Te($e.deviceId)}</strong> ｜ ${Te($e.command)} → ${Te($e.targetValue)}</div>
                              ${$e.errorMessage?`<div style="color:var(--pacom-status-critical);">${Te($e.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${st.badge}">${st.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Ce==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Ie?"亮度 %":ge?"温度 °C":Q.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Te(Q.id)}">查看完整时序 →</button>
                </div>
                ${q?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${Q.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Ie?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ge?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${de.length===0&&me.length===0?`<div class="pacom-row-sub">${Ge||ke?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${de.map($e=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Te($e.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Te($e.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${me.map($e=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Te($e.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Te($e.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Te(Ze)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Te(Zl(Q))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Te(Bt(Q.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Fe?`<div class="pacom-info-banner">${Te(Fe)}</div>`:""}
                ${it.length===0?`<div class="pacom-row-sub">${oe?Te(oe):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:it.map($e=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Te($e.name)}">${Te($e.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Te($e.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Le("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Te(Q.id)}</code> ｜ v${Q.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${Q.planPoint?`x=${Q.planPoint.x.toFixed(2)}, y=${Q.planPoint.y.toFixed(2)} (图 v${Q.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${Q.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${Q.hardwareBinding?`${Q.hardwareBinding.protocol.toUpperCase()} ｜ ${Q.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Ea(Q,Ie){const ge=Oe==="week",re=Y.flatMap(m=>{const k=m.telemetry.temp;return m.connectivity==="online"&&k&&!k.stale&&(!k.unit||["°C","℃","C"].includes(k.unit))&&typeof k.value=="number"&&Number.isFinite(k.value)?[k.value]:[]}),ee=re.length?`${Number((re.reduce((m,k)=>m+k,0)/re.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ge,periodTitle:ge?"本周运行汇总简报":"今日值班晨报",filename:ge?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:q?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ge?"本周累计节能":"昨日能耗偏差",energyValue:q?ge?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:ee,onlineDisplay:pe("devices",`${Q}/${Y.length}`),alarmDisplay:pe("alarms",Ie),offlineCount:pe("devices",Y.filter(m=>m.connectivity==="offline").length),overrideCount:Y.filter(m=>B.has(m.id)).length,openWorkOrderCount:pe("orders",Pe.filter(m=>m.status!=="closed").length)}}function Va(Q,Ie){if(!Ee)return"";const ge=Ea(Q,Ie),re=N.filter(ee=>ee.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Te(We(y))} ${ge.periodTitle}</strong>
            <div class="pacom-row-sub">${Te(ge.weatherLine)}</div>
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
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ge.energyLabel}</span><strong style="color:${q?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Te(ge.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Te(ge.tempDisplay)} ｜ ${ge.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ge.alarmDisplay} 告警 ｜ ${ge.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ge.overrideCount} 覆盖 ｜ ${ge.openWorkOrderCount} 工单</strong></div>
        </div>
        ${re.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${re.map(ee=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Te(ee.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Te(ee.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function Mt(){if(js(e,Mt)||x&&j.deferWhileComposing(Mt))return;if(b.disconnect(),xe){Na(e,"home",{scrollContext:[y],body:`<div class="pacom-workspace-tools">${j.render({placement:"content",tree:n,session:a,scope:y,isOpen:x})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),Da();return}if(n.projects.length===0){const m=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Na(e,"home",{scrollContext:[y],body:vn(m,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const Q=N.filter(m=>m.status==="active").length,Ie=Y.filter(m=>m.connectivity==="online").length,ge=Ea(Ie,Q),re=[];Ge&&re.push(Ge),ke&&re.push(ke),D.length>0&&re.push(...D);const ee=ge.tempDisplay!=="暂无数据"?`${ge.onlineDisplay} 在线 ｜ ${ge.tempDisplay} ｜ 简报`:`${ge.onlineDisplay} 在线 ｜ 简报`;Na(e,"home",{scrollContext:[y],body:`
          <div class="pacom-workspace-tools">
            ${j.render({placement:"content",tree:n,session:a,scope:y,alarmFloorIds:Array.from(new Set(N.filter(m=>m.status==="active").map(m=>m.floorId))),isOpen:x})}
            <div class="pacom-workspace-actions">
              ${ce?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Ee}" title="点击查看运行简报">
                      <span class="pacom-dot ${re.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Te(ee)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Ep}</span>
                    </button>`}
            </div>
            ${Va(Ie,Q)}
          </div>

        ${Xe?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${G?`<p class="pacom-info-banner" role="status">${Te(G)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${he==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${he==="canvas"}">${y.level==="floor"?"楼层图":y.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${he}">
          ${_a(Q)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${re.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Te(re.slice(0,3).join("；"))}${re.length>3?` 等 ${re.length} 项`:""}
                </div>`:""}
          ${Lt()}
          ${$a()}
          ${Ot(Ie,Q)}
          ${ea()}
          </section>
        </div>
    `}),Ta()}function Da(){j.bind(e,{onToggle:()=>{x=!x,x&&(Ee=!1),Mt(),x&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{x=!1},onPick:Q=>{He(Q,"picker")}})}function da(){we=!1,Ne&&(he=Ne.pane),Mt();const Q=e.querySelector(".pacom-list");Q&&Ne&&(Q.scrollTop=Ne.scrollTop);const Ie=Ne?.attribute??"data-pin-device",ge=Ne?.value??ie,re=[...e.querySelectorAll("["+Ie+"]")].find(m=>m.getAttribute(Ie)===ge),ee=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(re?.getClientRects().length?re:ee)?.focus({preventScroll:!0}),Ne=void 0}function Ta(){Da(),e.querySelectorAll("[data-nav-scope]").forEach(ee=>{ee.addEventListener("click",m=>{if(m.stopPropagation(),ee.dataset.navScope){const k=Pi(ee.dataset.navScope);k.level==="floor"&&(he="canvas"),He(k)}})}),b.bind(e),e.querySelectorAll("[data-home-pane]").forEach(ee=>{ee.addEventListener("click",()=>{he=ee.dataset.homePane==="canvas"?"canvas":"list",Mt(),e.querySelector(`[data-home-pane="${he}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(ee=>{ee.addEventListener("click",()=>{E=ee.dataset.hudTab,f="",Mt(),e.querySelector(`[data-hud-tab="${E}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{f="",Mt(),e.querySelector('[data-role="search"]')?.focus()});const Q=e.querySelector('[data-role="search"]');Qa(Q,ee=>{f=ee.currentTarget.value,pt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",ee=>{h=ee.currentTarget.value,Mt()}),e.querySelectorAll("[data-filter-zone]").forEach(ee=>{ee.addEventListener("click",m=>{m.stopPropagation(),F=ee.dataset.filterZone??"all",Mt()})});for(const ee of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+ee+"]").forEach(m=>{m.addEventListener("click",k=>{const V=m.getAttribute(ee);!V||!Y.some(de=>de.id===V)||(k.stopPropagation(),Ne={attribute:ee,value:V,pane:ee==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},ie=V,we=!0,he="canvas",x=!1,Ee=!1,Mt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(ee=>{ee.addEventListener("change",()=>{const m=ee.dataset.checkDevice;m&&(ee.checked&&Y.some(k=>k.id===m&&Aa(k,"lighting.power"))?W.add(m):W.delete(m),Mt(),[...e.querySelectorAll("[data-check-device]")].find(k=>k.dataset.checkDevice===m)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",da),e.querySelectorAll("[data-drawer-tab]").forEach(ee=>{ee.addEventListener("click",()=>{Ce=ee.dataset.drawerTab??"control",Fe="",Mt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(ee=>{ee.addEventListener("click",async()=>{const m=ee.dataset.drawerDocId??"",k=Qe.find(De=>De.id===m);if(!k)return;const V=A,de=ie,me=()=>!$&&V===A&&we&&Ce==="profile"&&ie===de;try{const De=await Zr(t,k);if(!me())return;Gr(k.name,De.blob),Fe="已下载「"+k.name+"」。"}catch(De){if(!me())return;Fe="附件读取失败。"+(De instanceof Error?De.message:String(De))}Mt()})}),e.querySelectorAll("[data-briefing-period]").forEach(ee=>{ee.addEventListener("click",()=>{Oe=ee.dataset.briefingPeriod??"today",Mt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(ee=>{ee.addEventListener("click",()=>{const m=ee.dataset.goAlarmId??"",k=N.find(V=>V.id===m)?.floorId;window.location.hash=m&&k?"#alarms?"+new URLSearchParams({alarm:m,floor:k}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(ee=>{ee.addEventListener("click",()=>{const m=ee.dataset.goWoId??"",k=Pe.find(V=>V.id===m)?.floorId;window.location.hash=m&&k?"#alarms?"+new URLSearchParams({wo:m,floor:k}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",ee=>{const m=ee.currentTarget.dataset.releaseOverride;m&&at([m],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(ee=>{ee.addEventListener("click",m=>{m.stopPropagation();const k=ee.dataset.zonePower,V=ee.dataset.zoneVal==="true";if(!k)return;const de=Y.filter(De=>De.logicalZoneId===k&&De.category==="lighting").map(De=>De.id),me=Y.filter(De=>De.logicalZoneId===k&&De.category==="hvac").map(De=>De.id);de.length?at(de,"lighting.power",V):me.length&&at(me,"hvac.power",V)})}),e.querySelectorAll("[data-go-alarms]").forEach(ee=>{ee.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(ee=>{ee.addEventListener("click",()=>{const m=ee.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(m)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(ee=>{ee.addEventListener("click",()=>{const m=ee.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(m)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(ee=>{ee.addEventListener("click",m=>{m.stopPropagation(),Ee=!Ee,Ee&&(x=!1),Mt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const ee=Y.filter(Ze=>Ze.connectivity==="online").length,m=N.filter(Ze=>Ze.status==="active").length,k=Ea(ee,m),V=[`PACOM Station ${k.periodTitle}（${We(y)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,k.weatherLine,`${k.energyLabel}：${k.energyValue}`,`当前有效测点均温：${k.tempDisplay}`,`设备在线：${k.onlineDisplay}（离线 ${k.offlineCount} 台）`,`待处理告警：${k.alarmDisplay}`,`本次确认人工覆盖：${k.overrideCount} 台 ｜ 未结工单：${k.openWorkOrderCount} 项`].join(`
`),de=new Blob([V],{type:"text/plain;charset=utf-8;"}),me=URL.createObjectURL(de),De=document.createElement("a");De.href=me,De.download=k.filename,De.click(),URL.revokeObjectURL(me)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(ee=>{ee.addEventListener("click",()=>{if(!ie||!ee.dataset.ctrlCmd)return;const m=ee.dataset.ctrlVal??"",k=m==="true"?!0:m==="false"?!1:Number(m);at([ie],ee.dataset.ctrlCmd,k)})});const Ie=e.querySelector("[data-ctrl-slider]");Fc(Ie),Ie?.addEventListener("change",ee=>{const m=ee.currentTarget;!ie||!m.dataset.ctrlSlider||at([ie],m.dataset.ctrlSlider,Number(m.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(ee=>{ee.addEventListener("click",()=>{const m=Array.from(W),k=ee.dataset.batchVal??"",V=k==="true"?!0:k==="false"?!1:k;at(m,ee.dataset.batchCmd,V)})}),e.querySelectorAll("[data-ack-alarm]").forEach(ee=>{ee.addEventListener("click",async()=>{if(!ee.dataset.ackAlarm||y.level!=="floor"||!l||!N.some(de=>de.id===ee.dataset.ackAlarm)||ee.disabled)return;ee.disabled=!0;const m=y.floorId,k=A;let V=!1;try{await t.acknowledgeAlarm(ee.dataset.ackAlarm,"首页快速确认"),V=!0;const de=await t.listAlarms(m);if($||k!==A||y.level!=="floor"||y.floorId!==m)return;le=de,R(m),G="",L.alarms.delete(m),Ge=null,Mt()}catch(de){if($||k!==A)return;V&&(Ge=M(de,"告警列表"),L.alarms.add(m)),G=V?"已确认，告警列表刷新失败。":M(de,"告警确认"),Mt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(ee=>{ee.addEventListener("click",()=>{const m=ee.dataset.canvasLayer;m&&(Me=m,Mt())})}),e.querySelectorAll("[data-zoom]").forEach(ee=>{ee.addEventListener("click",()=>{const m=ee.dataset.zoom;m==="in"?J=Math.min(2.6,Number((J+.2).toFixed(2))):m==="out"?J=Math.max(.6,Number((J-.2).toFixed(2))):(J=1,_e=0,rt=0),Ke()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",ee=>{ee.preventDefault();const m=y;if(m.level!=="building"&&m.level!=="floor")return;const k=ue(m.buildingId),V=[...r?[{level:"building",projectId:m.projectId,buildingId:m.buildingId}]:[],...k.map(De=>({level:"floor",projectId:m.projectId,buildingId:m.buildingId,floorId:De.id}))],de=V.findIndex(De=>De.level==="building"?m.level==="building":De.level==="floor"&&m.level==="floor"&&De.floorId===m.floorId);if(de<0)return;const me=Math.max(0,Math.min(V.length-1,de+(ee.deltaY>0?1:-1)));me!==de&&V[me]&&He(V[me])},{passive:!1});const re=e.querySelector('[data-role="canvas-stage"]');if(re&&!ce){let ee=!1,m=!1,k=0,V=0,de=0,me=0;re.addEventListener("pointerdown",Ze=>{Ze.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(ee=!0,m=!1,k=Ze.clientX,V=Ze.clientY,de=_e,me=rt,re.classList.add("is-panning"),re.setPointerCapture?.(Ze.pointerId))}),re.addEventListener("pointermove",Ze=>{if(!ee)return;const it=Ze.clientX-k,yt=Ze.clientY-V;(Math.abs(it)>3||Math.abs(yt)>3)&&(m=!0),_e=de+it,rt=me+yt,Ke()});const De=()=>{ee&&(ee=!1,re.classList.remove("is-panning"),!m&&(x||Ee)&&(x=!1,Ee=!1,Mt()))};re.addEventListener("pointerup",De),re.addEventListener("pointercancel",De),re.addEventListener("wheel",Ze=>{Ze.preventDefault();const it=Ze.deltaY<0?.12:-.12;J=Math.max(.6,Math.min(2.6,Number((J+it).toFixed(2)))),Ke()},{passive:!1}),re.addEventListener("dblclick",Ze=>{Ze.target?.closest("button")||(J=1,_e=0,rt=0,Ke())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",ee=>{ee.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(x||Ee)&&(x=!1,Ee=!1,Mt())})}const Pa=Q=>{if(Q.key==="Escape")if(x||Ee){const Ie=x?"button.pacom-path-trigger":"[data-toggle-briefing]";x=!1,Ee=!1,Mt(),e.querySelector(Ie)?.focus({preventScroll:!0})}else we&&da()};return e.addEventListener("keydown",Pa),await He(y,"initial"),()=>{$=!0,b.disconnect(),A+=1,ot&&(ot(),ot=null),e.removeEventListener("keydown",Pa)}}const Cp=new Set(["lighting","hvac","alarm_rules"]),Yl={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},fs=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function qp(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Ap(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function Xl(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function tc(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function gs(e){const a=tc(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function Mp(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function Jl(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":Mp(e)}function Fp(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function _p(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function Dp(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function Ql(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const vs={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function Tp(e,t,a){let n=an();const s=go();let l=!1;const i=await t.getSpatialTree(),p=tn(i,a.scope);let v=Ql(p,n),w=v.projectId,r=v.scopeFloorIds,d=v.defaultCreateFloorId,y=v.scopeLabel,E=[],b=vs,j=[];const x=new Map,f=new Set,h=new Map;function F(){f.clear(),h.forEach(se=>se()),h.clear()}let g=0,ne=!1,z=!1,U="",ve="manual",H="balanced",ie="all",we=null,Ne="",he=!1,Ce="",Fe="",Ee=!1,Oe=!1,Me="all",q=null,B="",W="";const Y=t.mode==="demo",N=new Set,Pe=new Map;let Qe=0,X="",ce=Y?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const Ge=Y?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],ke=Y?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let D=[];function A(){return d?x.get(d)??[]:[]}function ae(){return Y?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${b.calendar.workdayStart} – ${b.calendar.workdayEnd}（节假日跳过）`,scope:`${y} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${y} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${b.calendar.nightGuardStart} – 次日 ${b.calendar.nightGuardEnd}`,scope:`${y} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let xe=[];async function G(){const se=++g,be=[...r],le=w;z=!0,F();let Se=!1;const[R,L,pe]=await Promise.all([Promise.allSettled(be.map(Xe=>t.listScenes(Xe))),le?t.getRuntimeSettings(le).catch(()=>(Se=!0,vs)):Promise.resolve(vs),Promise.allSettled(be.map(Xe=>t.getFloorDevices(Xe)))]);if(ne||se!==g)return;N.clear();const _=[];le&&(L.projectId!==le||L.rules.some(Xe=>Xe.projectId!==le))&&(Se=!0),Qe=R.filter(Xe=>Xe.status==="rejected").length,Se&&_.push("项目策略读取失败");const J=new Map;R.forEach((Xe,ot)=>{const $=be[ot];Xe.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&pe[ot]?.status==="rejected"&&Qe++,Xe.status==="rejected"&&_.push(`${p.floors.find(Z=>Z.id===$)?.name??$} 场景读取失败`);const M=pe[ot],O=new Set(Fa(M?.status==="fulfilled"?M.value:[],$,a.scope).map(Z=>Z.id));if(Xe.status==="fulfilled")for(const Z of Xe.value)Z.floorId!==$||a.scope.allowedZoneIds?.length&&!Z.actions.every(ue=>O.has(ue.deviceId))||J.has(Z.id)||J.set(Z.id,Z)}),E=Array.from(J.values()),b=Se?vs:L,U=Se?"":le,x.clear();const _e=[];be.forEach((Xe,ot)=>{const $=pe[ot];$?.status!=="fulfilled"&&(N.add(Xe),_.push(`${p.floors.find(O=>O.id===Xe)?.name??Xe} 设备读取失败`));const M=$?.status==="fulfilled"?Fa($.value,Xe,a.scope):[];x.set(Xe,M),_e.push(...M)}),j=_e,X=_.join("；"),(!d||!be.includes(d))&&(d=v.defaultCreateFloorId);const rt=A();D=[gs(rt[0])],xe=ae(),z=!1;for(const[Xe,ot]of Pe)be.includes(ot.scene.floorId)?oe(Xe,ot.scene.floorId,se):Pe.delete(Xe)}function oe(se,be,le){const Se=async R=>{const L=Pe.get(R);if(ne||le!==g||!L||L.scene.floorId!==be)return;const pe=++L.revision,_=()=>!ne&&le===g&&Pe.get(R)===L&&L.revision===pe;try{const J=await t.getControlBatch(R);if(!_())return;if(J.batchId!==R)throw new Error("返回的回执批次不一致。");const _e=Jl(J,L.scene),rt=Ge.find(Xe=>Xe.batchId===R);rt&&(rt.status=_e),we?.batchId===R&&(we=J),_e!=="pending"&&(Pe.delete(R),[...Pe.values()].some(Xe=>Xe.scene.floorId===be)||(h.get(be)?.(),h.delete(be),f.delete(be)))}catch(J){if(!_())return;W=J instanceof Error?J.message:"回执读取失败。"}T()};if(!h.has(be)){const R=t.subscribeFloorEvents(be,L=>{L.type==="control.receipt.updated"&&Se(L.batchId)},()=>{f.delete(be);for(const[L,pe]of Pe)pe.scene.floorId===be&&Se(L)},()=>{!ne&&le===g&&(f.add(be),T())});h.set(be,R)}Se(se)}await G();function T(){if(js(e,T)||l&&s.deferWhileComposing(T))return;const se=Ne.trim().toLowerCase(),be=se?E.filter($=>`${$.name} ${$.description}`.toLowerCase().includes(se)):E,le=b.rules.filter($=>Cp.has($.category)),Se=ie==="all"?le:ie==="cbm"?[]:le.filter($=>$.category===ie),R=ie==="all"||ie==="cbm",L=Me==="issues"?Ge.filter($=>$.status!=="verified"):Ge,pe=fs.find($=>$.id===H)??fs[1],_=a.scope.canControlDevices,J=a.scope.canEditScenes,_e=a.scope.canEditSettings,rt=a.scope.activeOverrides.find($=>$.module==="settings"&&$.status==="active");Na(e,"scenes",{scrollContext:[ve,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:p,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${ve==="rules"?_e?rt?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${Y?`<button type="button" class="pacom-badge ${ce.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ce.length>0?`人工覆盖中：${ce.length} 台 ${Le("chevron-down",12)}`:`全部自动托管 ${Le("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Oe?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${Ge.length}）</button>
              ${ve==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${J?"":"disabled"}>${he?"收起表单":"+ 新建场景"}</button>`:ve==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Ee?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${ce.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Le("x",16)}</button>
              </div>
              ${ce.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':ce.map($=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o($.name)}</div>
                            <div class="pacom-row-sub">${o($.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o($.id)}" ${_?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${ce.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${_?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ve==="manual"}" data-scene-tab="manual">快捷场景${Qe===0?`（${E.length}）`:Qe<r.length?`（已读 ${E.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ve==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ve==="rules"}" data-scene-tab="rules">条件联动（${le.length+ke.length}）</button>
          </nav>

        ${Oe?`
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
                  <button class="pacom-tab" aria-pressed="${Me==="all"}" data-log-filter="all">全部（${Ge.length}）</button>
                  <button class="pacom-tab" aria-pressed="${Me==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${L.length} 条</span>
              </div>
              ${!Y&&!L.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${L.map($=>`
                    <div class="pacom-receipt-item" style="align-items:flex-start;">
                      <div style="display:flex; flex-direction:column; gap:2px;">
                        <div style="display:flex; align-items:center; gap:6px;">
                          <strong style="font-size:13px;">${o($.device)}</strong>
                          <span class="pacom-badge pacom-badge--neutral">${o($.source)}</span>
                        </div>
                        <span class="pacom-row-sub">${o($.action)} ｜ ${o($.at)}</span>
                      </div>
                      <span class="pacom-badge ${$.status==="verified"?"pacom-badge--online":$.status==="pending"?"pacom-badge--accent":$.status==="overridden"?"pacom-badge--warning":"pacom-badge--critical"}">
                        ${$.status==="verified"?"回读确认":$.status==="pending"?"等待回读":$.status==="overridden"?"覆盖跳过":"执行异常/超时"}
                      </span>
                    </div>`).join("")}
              </div>
            </aside>`:""}

        <div class="pacom-content-page">
          ${B?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(B)}</span></div>`:""}
          ${f.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${X?`<div class="pacom-alert-banner" role="status">${o(X)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${W?`<div class="pacom-alert-banner">${o(W)}</div>`:""}

          ${ve==="manual"?`
              ${we?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o(we.batchId)}</span>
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
                            ${we.receipts.map($=>`
                                <tr>
                                  <td><code style="font-size:12px;">${o($.deviceId)}</code></td>
                                  <td>${o($.command)}</td>
                                  <td>${o(String($.targetValue))}${$.errorMessage?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o($.errorMessage)}</div>`:""}</td>
                                  <td>
                                    <span class="pacom-badge ${$.status==="verified_success"?"pacom-badge--online":$.status==="timeout"?"pacom-badge--critical":"pacom-badge--accent"}">${o($.status)}</span>
                                  </td>
                                </tr>`).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>`:""}

              ${he?(()=>{const $=A();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${z?"disabled":""}>
                                <option value="" disabled ${d?"":"selected"}>选择目标楼层</option>
                                ${r.map(M=>`<option value="${o(M)}" ${M===d?"selected":""}>${o(_p(p,M))}</option>`).join("")}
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
                          <input class="pacom-input" name="description" value="${o(Fe)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${D.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${z||$.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${$.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':D.map((M,O)=>{const Z=$.find(qe=>qe.id===M.deviceId)??$[0],ue=tc(Z);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${O}" data-draft-dev="${O}" aria-label="目标设备" ${z?"disabled":""}>
                                ${$.map(qe=>`<option value="${o(qe.id)}" ${qe.id===M.deviceId?"selected":""}>${o(qe.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${O}" data-draft-cmd="${O}" aria-label="执行指令" ${z?"disabled":""}>
                                ${ue.map(qe=>`<option value="${qe.value}" ${M.command===qe.value?"selected":""}>${o(qe.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${O}" data-draft-val="${O}" value="${o(M.targetValue)}" placeholder="目标值" aria-label="目标值" ${z?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${O}" ${D.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!J||z||!d||$.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(Ne)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Qe?"已读取的场景":`共 ${be.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${be.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Qe?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:be.map($=>{const M=qp($),O=$.actions.slice(0,3).map(Z=>{const ue=j.find(Re=>Re.id===Z.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??Z.deviceId,qe=Z.command==="lighting.dimming"?`亮度 ${Z.targetValue}%`:Z.command==="hvac.setpoint"?`设温 ${Z.targetValue}°C`:Z.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(ue)} → ${o(qe)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o($.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${M.map(Z=>`<span class="pacom-badge pacom-badge--accent">${o(Z)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${$.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o($.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${O}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o($.lastExecutedAt?$.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o($.id)}" ${_?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ve==="schedule_oss"?Y?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${pe.title}</div>
                    <span class="pacom-kpi-delta">${pe.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${pe.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${pe.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${ce.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${fs.map($=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${H===$.id}" data-oss-mode="${$.id}" ${_?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${$.title}</strong>
                          <span class="pacom-badge ${H===$.id?"pacom-badge--online":"pacom-badge--neutral"}">${H===$.id?"当前生效":$.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${$.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${$.estSaving}</span>
                      </button>`).join("")}
                  </div>
                </section>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">${o(y)} 自动排程时间表</h2>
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
                          ${xe.map($=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o($.name)}</span>
                                    ${$.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o($.windowLabel)}</div>
                                </td>
                                <td>${Ap($.startHour,$.endHour,$.enabled)}</td>
                                <td><span class="pacom-row-sub">${o($.scope)}</span></td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px;">
                                    <span class="pacom-row-sub">${$.enabled?"已启用":"已暂停"}</span>
                                    <button
                                      type="button"
                                      class="pacom-switch"
                                      role="switch"
                                      aria-checked="${$.enabled}"
                                      aria-label="切换排程 ${o($.name)}"
                                      data-toggle-schedule="${o($.id)}"
                                      ${_?"":"disabled"}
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map($=>{const M=$==="all"?"全部":Yl[$]??$,O=$==="all"?le.length+ke.length:$==="cbm"?ke.length:le.filter(Z=>Z.category===$).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${ie===$}" data-rule-cat="${$}">
                              <span>${M}</span><span class="pacom-count-num">${O}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${Se.map($=>{const M=q===$.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(Yl[$.category]??$.category)}</span>
                                  <span>${o($.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${$.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o($.summary)} ｜ 范围：${o($.scopeLabel)} ｜ 回执：${o($.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o($.id)}">${M?"收起逻辑":"查看逻辑"}</button>
                                <span class="pacom-row-sub">${$.enabled?"已启用":"已停用"}</span>
                                <button
                                  type="button"
                                  class="pacom-switch"
                                  role="switch"
                                  aria-checked="${$.enabled?"true":"false"}"
                                  aria-label="切换 ${o($.name)}"
                                  data-toggle-strategy-rule="${o($.id)}"
                                  data-rule-ver="${$.version}"
                                  data-rule-next="${!$.enabled}"
                                  ${_e?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${M?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${Y?`<div><strong>IF 触发条件：</strong>${$.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":$.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o($.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o($.scopeLabel)} ｜ 当前版本：v${$.version} ｜ 最近同步：${o($.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${R?ke.map($=>{const M=Math.min(100,Math.round($.runtimeHours/$.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o($.name)}</span>
                                      <span class="pacom-badge ${M>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${$.runtimeHours} / ${$.thresholdHours} h（${M}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${M}%; background:${M>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o($.equipment)} ｜ 上次重置：${o($.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${$.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${$.enabled}" data-toggle-cbm="${o($.id)}" aria-label="切换 ${o($.name)}" ${_e?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,T(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:$=>{n=$,v=Ql(p,$),w=v.projectId,r=v.scopeFloorIds,d=v.defaultCreateFloorId,y=v.scopeLabel,we=null,Y||(Ge.length=0),Pe.clear(),X="",B="",W="",z=!0,T(),G().then(()=>T())}}),e.querySelectorAll("[data-scene-tab]").forEach($=>{$.addEventListener("click",()=>{ve=$.dataset.sceneTab??"manual",B="",T()})}),e.querySelectorAll("[data-toggle-overrides]").forEach($=>{$.addEventListener("click",()=>{Ee=!Ee,T()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{_&&(ce=[],B="已释放全部人工覆盖设备，自动节能策略已恢复托管。",T())}),e.querySelectorAll("[data-release-one]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const M=$.dataset.releaseOne;ce=ce.filter(O=>O.id!==M),B="已恢复该设备的自动策略托管。",T()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach($=>{$.addEventListener("click",()=>{Oe=!Oe,T()})}),e.querySelectorAll("[data-log-filter]").forEach($=>{$.addEventListener("click",()=>{Me=$.dataset.logFilter??"all",T()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{we=null,T()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const M=$.dataset.ossMode;if(!M)return;H=M;const O=fs.find(Z=>Z.id===M);B=`已切换至「${O?.title??M}」模式（明日预测启动 ${O?.predictedStart??""}）。`,T()})}),e.querySelectorAll("[data-toggle-schedule]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const M=$.dataset.toggleSchedule,O=xe.find(Z=>Z.id===M);O&&(O.enabled=!O.enabled,B=`排程「${O.name}」已${O.enabled?"恢复启用":"临时暂停"}。`,T())})}),e.querySelectorAll("[data-rule-cat]").forEach($=>{$.addEventListener("click",()=>{ie=$.dataset.ruleCat??"all",T()})}),e.querySelectorAll("[data-expand-rule]").forEach($=>{$.addEventListener("click",()=>{const M=$.dataset.expandRule??null;q=q===M?null:M,T()})}),e.querySelectorAll("[data-toggle-cbm]").forEach($=>{$.addEventListener("click",()=>{if(!_e)return;const M=ke.find(O=>O.id===$.dataset.toggleCbm);M&&(M.enabled=!M.enabled,B=`工时维保规则「${M.name}」已${M.enabled?"启用":"停用"}。`,T())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach($=>{$.addEventListener("click",async()=>{const M=w,O=g,Z=$.dataset.toggleStrategyRule,ue=b.rules.find(qe=>qe.id===Z&&qe.projectId===M);if(!(!_e||!ue||z||U!==M||n.level==="all-projects")){W="";try{if(await t.toggleRuntimeRule(ue.id,$.dataset.ruleNext==="true",ue.version),ne||O!==g)return;const qe=await t.getRuntimeSettings(M);if(ne||O!==g)return;if(qe.projectId!==M||qe.rules.some(Re=>Re.projectId!==M))throw new Error("返回的规则范围与当前项目不一致。");b=qe,B="条件联动规则已更新。"}catch(qe){if(ne||O!==g)return;W=qe instanceof Error?qe.message:String(qe)}T()}})}),e.querySelectorAll("[data-toggle-create]").forEach($=>{$.addEventListener("click",()=>{!J&&!he||(he=!he,T())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",$=>{const M=$.currentTarget.value;if(r.includes(M)){d=M;const O=A();D=[gs(O[0])],W="",T()}});const Xe=e.querySelector('[data-role="new-scene-form"]');Xe?.querySelector('input[name="name"]')?.addEventListener("input",$=>{Ce=$.currentTarget.value}),Xe?.querySelector('input[name="description"]')?.addEventListener("input",$=>{Fe=$.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!J||z)return;const $=A();D.push(gs($[0])),T()}),e.querySelectorAll("[data-del-draft-action]").forEach($=>{$.addEventListener("click",()=>{if(!J)return;const M=Number($.dataset.delDraftAction);D.length>1&&(D.splice(M,1),T())})}),e.querySelectorAll("[data-draft-dev]").forEach($=>{$.addEventListener("change",()=>{if(!J)return;const M=D[Number($.dataset.draftDev)];if(!M)return;M.deviceId=$.value;const O=A().find(Z=>Z.id===$.value);if(O&&!Xl(O,M.command).ok){const Z=gs(O);M.command=Z.command,M.targetValue=Z.targetValue}T()})}),e.querySelectorAll("[data-draft-cmd]").forEach($=>{$.addEventListener("change",()=>{if(!J)return;const M=D[Number($.dataset.draftCmd)];M&&(M.command=$.value)})}),e.querySelectorAll("[data-draft-val]").forEach($=>{$.addEventListener("change",()=>{if(!J)return;const M=D[Number($.dataset.draftVal)];M&&(M.targetValue=$.value)})});const ot=e.querySelector("[data-scene-search]");Qa(ot,$=>{const M=$.currentTarget,O=M.selectionStart??M.value.length;Ne=M.value,T();const Z=e.querySelector("[data-scene-search]");Z&&(Z.focus(),Z.setSelectionRange(O,O))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void G().then(T)),e.querySelectorAll("[data-exec-scene]").forEach($=>{$.addEventListener("click",async()=>{if(!_)return;W="";const M=E.find(Z=>Z.id===$.dataset.execScene),O=g;try{if(!M||z||N.has(M.floorId)||$.disabled)return;$.disabled=!0;const Z=await t.executeScene(M.id);if(ne||O!==g)return;const ue=Jl(Z,M);ue==="pending"&&(Pe.set(Z.batchId,{scene:M,revision:0}),oe(Z.batchId,M.floorId,O)),we=Z,M.lastExecutedAt=Z.createdAt,Ge.unshift({id:`cmd-${Date.now()}`,batchId:we.batchId,at:"刚刚",source:"快捷场景",device:M?.name??"快捷场景",action:`${we.receipts.length} 台设备联动下发`,status:ue}),T()}catch(Z){if(ne||O!==g)return;W=Z instanceof Error?Z.message:String(Z),T()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!J||z)return;const M=new FormData($.currentTarget);Ce=String(M.get("name")??Ce),Fe=String(M.get("description")??Fe),W="";const O=d,Z=O?Dp(p,O):"";if(!Z||!O||!r.includes(O)){W="当前无可用的已授权项目或楼层，无法创建场景。",T();return}const ue=A(),qe=[];for(let Re=0;Re<D.length;Re++){const We=D[Re];if(!We.deviceId){W=`第 ${Re+1} 条动作未选择有效目标设备。`,T();return}const ht=ue.find(He=>He.id===We.deviceId);if(!ht||ht.floorId&&ht.floorId!==O){W=`第 ${Re+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,T();return}const dt=Xl(ht,We.command);if(!dt.ok){W=`第 ${Re+1} 条动作指令与设备能力不匹配：${dt.error}`,T();return}const ct=Fp(We.command,We.targetValue);if(!ct.ok){W=`第 ${Re+1} 条动作参数无效：${ct.error}`,T();return}qe.push({deviceId:We.deviceId,command:We.command,targetValue:ct.value})}try{await t.createScene({projectId:Z,floorId:O,name:Ce,description:Fe,actions:qe}),Ce="",Fe="",await G(),he=!1,B=`快捷场景已保存（共绑定 ${qe.length} 条联动动作）。`,T()}catch(Re){W=Re instanceof Error?Re.message:String(Re),T()}})}T();const fe=()=>{ne||(ne=!0,window.removeEventListener("hashchange",fe),g+=1,F())};return window.addEventListener("hashchange",fe,{once:!0}),fe}function Pp(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${Le("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const er={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function jo(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function Rp(e,t,a){let n="calendar",s=an();const l=go();let i=!1;const p=tn(await t.getSpatialTree(),a.scope);function v(Me){return Me.level!=="all-projects"&&p.projects.some(q=>q.id===Me.projectId)?Me.projectId:""}function w(Me=""){return{projectId:Me,calendar:{projectId:Me,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function r(Me){const q=p.projects.find(Qe=>Qe.id===Me)?.name??"当前项目",W=p.buildings.filter(Qe=>Qe.projectId===Me)[0],Y=W?p.floors.find(Qe=>Qe.buildingId===W.id):void 0,N=W?`${q} / ${W.name}`:q,Pe=W&&Y?`${W.name} ${Y.name}`:N;return[{id:"nr-1",groupName:"暖通运维组",scope:N,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Pe,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${q}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let d=v(s),y="",E=0,b=!1,j="",x=w(""),f=x.calendar.workdayStart,h=x.calendar.workdayEnd,F=!0,g=[];const ne=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let z="flat";const U=t.mode!=="demo",ve={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},H={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},ie={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},we={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Ne=r(d),he="",Ce="";async function Fe(Me,q=!0){const B=++E;if(d=Me,y="",b=!!Me,j="",g=[],he="",Ce="",Ne=r(Me),!Me){x=w(""),f=x.calendar.workdayStart,h=x.calendar.workdayEnd,b=!1,Oe();return}q&&Oe();try{const W=await t.getRuntimeSettings(Me);if(B!==E||d!==Me)return;x={...W,projectId:Me,calendar:{...W.calendar,projectId:Me}},y=Me,f=x.calendar.workdayStart,h=x.calendar.workdayEnd,b=!1,Oe()}catch(W){if(B!==E||d!==Me)return;const Y=Ia(W);y="",x=w(""),b=!1,j=Y.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${Y.detail}`,Oe()}}function Ee(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(q=>{const B=er[q];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===q}" data-stab="${q}">
                  ${Le(B.icon,16)}
                  <span>${B.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Oe(){if(i&&l.deferWhileComposing(Oe))return;const Me=!!d&&!b&&!j&&y===d&&x.projectId===d,q=a.scope.canEditSettings&&Me,B=a.scope.activeOverrides.find(X=>X.module==="settings"&&X.status==="active"),W=p.projects.find(X=>X.id===d)?.name??"当前项目",Y=Me?x.rules.filter(X=>X.category==="weather_area"):[],N=Me?x.rules.filter(X=>X.category==="metering_carbon"):[],Pe=Me?x.rules.filter(X=>X.category==="templates"):[],Qe=er[n];Na(e,"settings",{scrollContext:[n,d,s],menu:Ee(),status:b?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?B?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Qe.label}</h2>
                <p class="pacom-unified-subtitle">${Qe.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:p,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${B?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${B.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(B.approvedBy)} ｜ 到期自动收回：${o(B.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(B.reason)}</span>
                      </div>
                    </div>`:""}
              ${he?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(he)}</span></div>`:""}
              ${j?`<div class="pacom-alert-banner">${o(j)}</div>`:""}
              ${Ce?`<div class="pacom-alert-banner">${o(Ce)}</div>`:""}

              ${d?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${Me?`版本 v${x.calendar.version}`:b?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(f)}" aria-label="工作日上班时间" ${q?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(h)}" aria-label="工作日下班时间" ${q?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o(x.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(x.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${U?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${F?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${F}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${q?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${Me?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${q?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${U?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${ne.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${ne.map(X=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(X.date)}</span><span class="pacom-badge pacom-badge--accent">${o(X.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(X.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(X.id)}" ${q?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${q?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${q?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${q?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${q?"":"disabled"}>+ 添加例外</button>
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
                                ${g.map(X=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(X.ruleName)}</div>
                                        ${X.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(X.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(X.beforeWindow)}</td>
                                      <td><strong>${o(X.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${X.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${X.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:U?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?jo([...Y,...N],q):n==="guardrails"?jo(Pe,q):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!q||U?"disabled":""}>
                              <option value="regional_station" ${ve.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ve.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(W)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(ve.billingArea)}" aria-label="计费面积" ${q?"":"disabled"} />
                          </div>
                        </div>
                        ${jo(Y,q)}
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(ve.tariffYuan)}" aria-label="综合电价" ${q?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(ve.tariffPeak)}" aria-label="峰段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(ve.tariffFlat)}" aria-label="平段电价" ${q?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(ve.tariffValley)}" aria-label="谷段电价" ${q?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${q?"":"disabled"}>
                              <option value="0.5271" ${ve.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ve.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${jo(N,q)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${U?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!q||U?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(H.minTemp)}" aria-label="最低设定温度" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(H.maxTemp)}" aria-label="最高设定温度" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${q?"":"disabled"}>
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(H.readbackTimeoutSec)}" aria-label="回读超时阈值" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${U?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!q||U?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${jo(Pe,q)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(we.dailyDigestTime)}" aria-label="每日简报发送时间" ${q?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${we.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${q?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${we.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${q?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(ie.delayMin)}" aria-label="自动派单延迟分钟数" ${q?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ie.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${q?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${q?"":"disabled"}>
                                <option value="暖通运维组" ${ie.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${ie.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${ie.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ie.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${q?"":"disabled"}>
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
                                ${Ne.map(X=>`
                                    <tr>
                                      <td><strong>${o(X.groupName)}</strong></td>
                                      <td>${o(X.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(X.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(X.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${X.enabled}" data-toggle-nr="${o(X.id)}" aria-label="切换 ${o(X.groupName)} 通知规则" ${q?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:p.projects.length?Pp(p):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Oe(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:X=>{s=X;const ce=v(X);if(ce!==d||!Me){Fe(ce,!0);return}Oe()}}),e.querySelectorAll("[data-stab]").forEach(X=>{X.addEventListener("click",()=>{n=X.dataset.stab??"calendar",he="",Ce="",Oe()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!q||U||(F=!F,he=`法定节假日自动跳过已${F?"开启":"关闭"}。`,Oe())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",X=>{if(X.preventDefault(),!q||U)return;const ce=new FormData(X.currentTarget);ne.push({id:`sd-${Date.now()}`,date:String(ce.get("date")??""),label:String(ce.get("label")??""),mode:String(ce.get("mode")??"保持工作日工况")}),he="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Oe()}),e.querySelectorAll("[data-del-sd]").forEach(X=>{X.addEventListener("click",()=>{if(!q||U)return;const ce=ne.findIndex(Ge=>Ge.id===X.dataset.delSd);ce>=0&&ne.splice(ce,1),Oe()})}),e.querySelectorAll("[data-tariff-mode]").forEach(X=>{X.addEventListener("click",()=>{z=X.dataset.tariffMode??"flat",Oe()})}),e.querySelectorAll("[data-energy-field]").forEach(X=>{X.addEventListener("change",()=>{if(!q||U)return;const ce=X.dataset.energyField;ce&&(ve[ce]=X.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!q||U||(he=z==="flat"?`能耗计费与气象口径已保存（面积 ${ve.billingArea} m² ｜ 综合电价 ¥${ve.tariffYuan}/kWh ｜ 因子 ${ve.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ve.tariffPeak} / 平 ¥${ve.tariffFlat} / 谷 ¥${ve.tariffValley}）。`,Oe())}),e.querySelectorAll("[data-guard-field]").forEach(X=>{X.addEventListener("change",()=>{if(!q||U)return;const ce=X.dataset.guardField;ce&&(H[ce]=X.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!q||U||(he=`控制保护参数已保存（温区 ${H.minTemp}–${H.maxTemp}°C ｜ 超时 ${H.readbackTimeoutSec}s）。`,Oe())}),e.querySelectorAll("[data-auto-wo]").forEach(X=>{X.addEventListener("change",()=>{if(!q)return;const ce=X.dataset.autoWo;ce&&(ie[ce]=X.value),he="超时自动派单配置已更新。",Oe()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(X=>{X.addEventListener("click",()=>{if(!q)return;const ce=X.dataset.toggleAutowo;ce&&(ie[ce]=!ie[ce],he="自动派单保护策略已更新。",Oe())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",X=>{q&&(we.dailyDigestTime=X.currentTarget.value,he=`每日晨间简报发送时刻已更新为 ${we.dailyDigestTime}。`,Oe())}),e.querySelectorAll("[data-notify-key]").forEach(X=>{X.addEventListener("click",()=>{if(!q)return;const ce=X.dataset.notifyKey;ce&&(we[ce]=!we[ce],he="消息通知偏好已更新。",Oe())})}),e.querySelectorAll("[data-toggle-nr]").forEach(X=>{X.addEventListener("click",()=>{if(!q)return;const ce=Ne.find(Ge=>Ge.id===X.dataset.toggleNr);ce&&(ce.enabled=!ce.enabled,he=`工作组「${ce.groupName}」的分流推送规则已${ce.enabled?"启用":"停用"}。`,Oe())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",X=>{q&&(f=X.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",X=>{q&&(h=X.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!Me||!d)return;const X=E,ce=d;Ce="";try{const Ge=await t.previewCalendarImpact(ce,f,h);if(X!==E||d!==ce)return;g=Ge,Oe()}catch(Ge){if(X!==E||d!==ce)return;Ce=Ge instanceof Error?Ge.message:String(Ge),Oe()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!q||!d||y!==d||x.projectId!==d)return;const X=E,ce=d,Ge=x.calendar.version;Ce="";try{const ke=await t.saveWorkCalendar(ce,f,h,Ge);if(X!==E||d!==ce)return;x={...x,calendar:{...ke,projectId:ce}},f=ke.workdayStart,h=ke.workdayEnd,he=`工作时间配置已保存至 v${ke.version}（工作日 ${ke.workdayStart}–${ke.workdayEnd}）`,g=[],Oe()}catch(ke){if(X!==E||d!==ce)return;Ce=ke instanceof Error?ke.message:String(ke),Oe()}}),e.querySelectorAll("[data-toggle-rule]").forEach(X=>{X.addEventListener("click",async()=>{if(!q||!d||y!==d||x.projectId!==d)return;const ce=X.dataset.toggleRule,Ge=x.rules.find(A=>A.id===ce);if(!Ge)return;const ke=E,D=d;Ce="";try{if(await t.toggleRuntimeRule(ce,X.dataset.ruleNext==="true",Ge.version),ke!==E||d!==D)return;const A=await t.getRuntimeSettings(D);if(ke!==E||d!==D)return;x={...A,projectId:D,calendar:{...A.calendar,projectId:D}},y=D,he="策略状态与版本回执已更新。",Oe()}catch(A){if(ke!==E||d!==D)return;Ce=A instanceof Error?A.message:String(A),Oe()}})})}await Fe(d,!1)}const tr="pacom.web.sidebar.collapsed",zp=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,mi=[{id:"home",label:Ma.home,icon:"building-2"},{id:"analysis",label:Ma.analysis,icon:"chart-column"},{id:"alarms",label:Ma.alarms,icon:"triangle-alert"},{id:"scenes",label:Ma.scenes,icon:"sparkles"},{id:"settings",label:Ma.settings,icon:"settings-2"},{id:"deployment",label:Ma.deployment,icon:"network"}];function fi(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Ma,e)?e:"home"}function Nt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Mn=new WeakMap;function Hp(e){Mn.get(e)?.()}async function Vp(e,t,a,n,s,l){Mn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:p}=Mc(t);let v=a;const w=new Map;let r=fi(),d=na.persistent.getItem(tr)==="1";const y=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",E=window.matchMedia("(max-width: 850px)");let b=!1,j=!1,x=!1,f="",h=!1,F=!1,g=!1;Mn.set(e,()=>{g=!0,p(),Mn.delete(e)});function ne(M){return v.orgId||v.orgName?[{id:v.orgId??"org-current",name:v.orgName??"当前机构",projectCount:M}]:v.scope.deploymentAccess==="project-directory"||M===0&&v.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:M}]}const z=()=>v.scope.deploymentAccess==="project-directory";let U=!z()&&i.listOrganizations?await i.listOrganizations().catch(()=>ne(v.scope.allowedProjectIds.length)):ne(v.scope.allowedProjectIds.length);if(g)return;let ve=i.getActiveOrganizationId?.()||U[0]?.id||"",H="",ie=!1,we=null,Ne=0,he={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function Ce(M){return v.scope.visibleModules.includes(M)}function Fe(){if(Ce(r))return;const M=mi.find(O=>Ce(O.id));if(!M&&!Ce("account"))throw new Error("当前账号没有可访问的工作区。");r=M?.id??"account",history.replaceState(null,"","#"+r)}Fe();function Ee(){return U.find(M=>M.id===ve)??U[0]??{id:v.orgId??"",name:v.orgName??"暂无机构信息",projectCount:0}}function Oe(M){if(i.mode==="demo"&&M.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const O=M.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Nt(O)}</span>`}async function Me(M,O=q){if(!z()&&i.listOrganizations){const Z=await i.listOrganizations().catch(()=>ne(M??v.scope.allowedProjectIds.length));if(O!==q||F||g)return;U=Z,ve=i.getActiveOrganizationId?.()||U[0]?.id||""}else U=ne(M??v.scope.allowedProjectIds.length),ve=U[0]?.id??""}let q=0,B="loading",W=[],Y=[],N=new Map;async function Pe(){if(F||g)return;const M=++q;B="loading";let O=!1;const Z=ue=>ue.catch(()=>(O=!0,[]));W=[],Y=[],N=new Map,he={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const ue=tn(await i.getSpatialTree(),v.scope);if(M!==q)return;const qe=new Map(ue.projects.map(gt=>[gt.id,gt.name])),Re=new Map(ue.buildings.map(gt=>[gt.id,[qe.get(gt.projectId),gt.name].join(" / ")]));if(z()){const gt=($t,Vt,at,pt,Ke)=>({id:$t,title:Vt,category:at,hash:"#deployment?sec="+pt+"&scope="+encodeURIComponent(Ke)});Y=[...ue.projects.map($t=>gt($t.id,$t.name,"项目","projects","project:"+$t.id)),...ue.buildings.map($t=>gt($t.id,Re.get($t.id),"楼宇","buildings","building:"+$t.projectId+":"+$t.id)),...ue.floors.map($t=>{const Vt=ue.buildings.find(at=>at.id===$t.buildingId);return gt($t.id,Re.get(Vt.id)+" / "+$t.name,"楼层","floors","floor:"+Vt.projectId+":"+Vt.id+":"+$t.id)})];return}Y=[...ue.projects.map(gt=>({id:gt.id,title:gt.name,category:"项目",hash:"#home?project="+encodeURIComponent(gt.id)})),...ue.buildings.map(gt=>({id:gt.id,title:Re.get(gt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(gt.id)})),...ue.floors.map(gt=>({id:gt.id,title:[Re.get(gt.buildingId),gt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(gt.id)}))],ce(),await Me(ue.projects.length,M);const We=[],ht=[],dt=[],ct=[],He=new Map,Bt=[];for(let gt=0;gt<ue.floors.length;gt+=6){if(M!==q)return;await Promise.all(ue.floors.slice(gt,gt+6).map(async $t=>{const[Vt,at,pt,Ke]=await Promise.all([Z(i.getFloorDevices($t.id)),Ce("alarms")?Z(i.listAlarms($t.id)):[],Ce("alarms")?Z(i.listWorkOrders($t.id)):[],Ce("scenes")?Z(i.listScenes($t.id)):[]]),oa=ue.buildings.find(Ot=>Ot.id===$t.buildingId),ca=[ue.projects.find(Ot=>Ot.id===oa?.projectId)?.name,oa?.name,$t.name].filter(Boolean).join(" / ");if(Ce("deployment")){const Ot="#deployment?sec=floors&floor="+encodeURIComponent($t.id);$t.plan&&Bt.push({id:$t.id,title:ca+" · 楼层图",category:"图纸",hash:Ot});for(const Lt of i.listFloorDocs?await Z(i.listFloorDocs($t.id)):[])Bt.push({id:Lt.id,title:ca+" · "+Lt.name,category:Lt.category,hash:Ot+"&tab=docs"})}for(const Ot of Vt)Ot.floorId===$t.id&&(!v.scope.allowedZoneIds?.length||v.scope.allowedZoneIds.includes(Ot.logicalZoneId??""))&&(We.push(Ot),He.set(Ot.id,ca));const _a=Ti($t.id,v.scope,Vt,at,pt);ht.push(..._a.alarms),dt.push(..._a.orders);const $a=new Set(We.map(Ot=>Ot.id));ct.push(...Ke.filter(Ot=>Ot.floorId===$t.id&&(!v.scope.allowedZoneIds?.length||Ot.actions.every(Lt=>$a.has(Lt.deviceId)))))}))}if(M!==q)return;W=Bt.sort((gt,$t)=>gt.title.localeCompare($t.title,"zh-CN",{numeric:!0})),N=He,he={devices:We,zones:ue.zones,alarms:ht,workOrders:dt,scenes:ct},Ne=ht.filter(gt=>gt.status==="active").length,R()}catch{O=!0}finally{M===q&&(B=O?"partial":"ready",ce())}}function Qe(){const M=mi.filter(Z=>Ce(Z.id));let O=!1;return M.map(Z=>`
        ${(Z.id==="settings"||Z.id==="deployment")&&!O?(O=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${Z.id}" data-route="${Z.id}" aria-current="${r===Z.id?"page":"false"}" aria-label="${Z.label}" title="${Z.label}">
          ${Le(Z.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${Z.label}</span>
          ${Z.id==="alarms"&&Ne>0?`<span class="pacom-nav-count" title="待处理告警 ${Ne} 条">${Ne}</span>`:""}
        </a>`).join("")}function X(){const M=H.trim().toLowerCase(),O=mi.filter(He=>Ce(He.id)),Z=M?O.filter(He=>He.label.toLowerCase().includes(M)).slice(0,4):O,ue=M?he.devices.filter(He=>`${He.name} ${He.id} ${He.category} ${N.get(He.id)??""}`.toLowerCase().includes(M)).slice(0,5):he.devices.slice(0,3),qe=M?he.zones.filter(He=>He.name.toLowerCase().includes(M)).slice(0,3):[],Re=Ce("alarms")?M?he.alarms.filter(He=>`${He.title} ${He.message} ${He.id}`.toLowerCase().includes(M)).slice(0,4):he.alarms.filter(He=>He.status==="active").slice(0,2):[],We=Ce("alarms")?M?he.workOrders.filter(He=>`${He.title} ${He.id}`.toLowerCase().includes(M)).slice(0,3):[]:[],ht=Ce("scenes")?M?he.scenes.filter(He=>`${He.name} ${He.description}`.toLowerCase().includes(M)).slice(0,3):[]:[],dt=Ce("deployment")?M?W.filter(He=>`${He.title} ${He.category}`.toLowerCase().includes(M)).slice(0,4):W.slice(0,2):[],ct=[];if(M){const He=M.split(/\s+/),Bt=Y.filter(gt=>He.every($t=>gt.title.toLowerCase().includes($t))).slice(0,6);Bt.length&&ct.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+Bt.map(gt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Nt(gt.hash)}"><span>${Nt(gt.title)}</span><span class="pacom-badge pacom-badge--neutral">${gt.category}</span></button>`).join(""))}return ue.length&&ct.push(`<div class="pacom-search-group">${M?"设备（首页）":"常用设备直达"}</div>`+ue.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(He.floorId)}&amp;device=${encodeURIComponent(He.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(He.name)}<small class="pacom-row-sub" style="display:block">${Nt(N.get(He.id)??"")}</small></span><span class="pacom-badge ${He.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${He.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),qe.length&&ct.push('<div class="pacom-search-group">功能区</div>'+qe.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(He.floorId)}&amp;zone=${encodeURIComponent(He.id)}"><span>${Nt(He.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Re.length&&ct.push(`<div class="pacom-search-group">${M?"告警":"待处理告警"}</div>`+Re.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(He.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(He.title)}</span><span class="pacom-badge pacom-badge--warning">${He.status==="active"?"待处理":"已确认"}</span></button>`).join("")),We.length&&ct.push('<div class="pacom-search-group">运维工单</div>'+We.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(He.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(He.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ht.length&&ct.push('<div class="pacom-search-group">场景</div>'+ht.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Nt(He.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),dt.length&&ct.push('<div class="pacom-search-group">图纸与工程文档</div>'+dt.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="${He.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(He.title)}</span><span class="pacom-badge pacom-badge--neutral">${Nt(He.category)}</span></button>`).join("")),Z.length&&ct.push('<div class="pacom-search-group">工作区</div>'+Z.map(He=>`<button type="button" class="pacom-search-hit" data-search-hash="#${He.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Le(He.icon,14)}${Nt(He.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),B!=="ready"&&ct.push(`<div class="pacom-nav-empty" role="status">${B==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),ct.length?ct.join(""):`<div class="pacom-nav-empty">未找到与「${Nt(H)}」匹配的设备、区域、告警、工单或图纸</div>`}function ce(){const M=e.querySelector('[data-role="cmd-body"]');if(!ie||!M)return;const O=document.activeElement,Z=O&&M.contains(O)?O.dataset.searchHash:void 0;M.innerHTML=X(),Ge(M),Z&&(M.querySelector(`[data-search-hash="${CSS.escape(Z)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function Ge(M){M.querySelectorAll("[data-search-hash]").forEach(O=>{O.addEventListener("click",()=>{const Z=O.dataset.searchHash||"#home";ie=!1,H="",A(),b=!1,window.location.hash===Z?(r=fi(),J(!0)):window.location.hash=Z})})}function ke(){ie=!1,A();const M=E.matches&&!b?"mobile-menu-btn":"open-cmd";(we?.isConnected?we:e.querySelector(`[data-role="${M}"]`))?.focus(),we=null}function D(){const M=document.activeElement;we=M instanceof HTMLElement&&M!==document.body?M:null,j=!1,L(),ie=!0,A()}function A(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!ie)return;const M=document.createElement("div");M.className="pacom-cmd-scrim",M.dataset.role="cmd-scrim",M.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Le("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Nt(H)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${X()}
        </div>
      </div>
    `,e.appendChild(M),M.addEventListener("click",ue=>{ue.target===M&&ke()});const O=M.querySelector('[data-role="cmd-input"]'),Z=M.querySelector('[data-role="cmd-body"]');Z&&Ge(Z),M.addEventListener("keydown",ue=>{if(ue.isComposing||ue.keyCode===229)return;const qe=Array.from(M.querySelectorAll("[data-search-hash]")),Re=qe.indexOf(document.activeElement);if(qe.length&&(ue.key==="ArrowDown"||ue.key==="ArrowUp"))ue.preventDefault(),qe[ue.key==="ArrowDown"?(Re+1)%qe.length:Re<=0?qe.length-1:Re-1]?.focus();else if(ue.key==="Tab"){const We=qe.at(-1)??O;ue.shiftKey&&document.activeElement===O?(ue.preventDefault(),We?.focus()):!ue.shiftKey&&document.activeElement===We&&(ue.preventDefault(),O?.focus())}}),O?.focus(),O?.addEventListener("input",ue=>{H=ue.currentTarget.value,ce()})}function ae(){return!z()&&v.role==="org_admin"&&!!i.createOrganization}function xe(){if(!j)return"";const M=v.displayName.slice(0,1)||"U",O=ae();return`
      <div class="pacom-org-popover ${d?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${f?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Nt(f)}</div>`:""}
        ${U.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':U.map(Z=>{const ue=Z.id===ve;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${ue}" data-pop-org="${Nt(Z.id)}" ${h?"disabled":""}>
                    ${Oe(Z)}
                    <span class="pacom-pop-text">
                      <b>${Nt(Z.name)}</b>
                      <small>${Z.projectCount>0?`${Z.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${ue?Le("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${O?x?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${h?"disabled":""}>创建</button>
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
          <span class="pacom-pop-avatar" aria-hidden="true">${Nt(M)}</span>
          <span class="pacom-pop-text">
            <b>${Nt(v.displayName)}</b>
            <small>${Nt(v.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Le("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let G=null,oe=0,T=null;function fe(){const M=e.querySelector(".pacom-skip-to-content");M&&(M.hidden=!T);const O=E.matches&&T?e.querySelector(".pacom-mobile-bar"):T;l?.(O)}function se(M){M.target instanceof HTMLElement&&(T=M.target,fe())}function be(){oe++,T=null,fe(),G?.(),G=null}async function le(M){be(),r!=="deployment"&&w.clear();const O=oe,Z=new Proxy(i,{get(qe,Re){const We=Reflect.get(qe,Re);if(typeof We!="function")return We;const ht=()=>{if(O!==oe)throw new DOMException("工作区已关闭","AbortError")};return(...dt)=>{ht();const ct=We.apply(qe,dt);return ct instanceof Promise?ct.then(He=>(ht(),He)):ct}}}),ue=qe=>{O===oe?G=qe??null:qe?.()};Fe(),document.title=`${Ma[r]} ｜ PACOM Station`;try{switch(r){case"home":ue(await Lp(M,Z,v));return;case"analysis":await nd(M,Z,v);return;case"alarms":await Vc(M,Z,v);return;case"scenes":ue(await Tp(M,Z,v));return;case"settings":await Rp(M,Z,v);return;case"deployment":ue(await Sp(M,Z,v,Ee().name,qe=>{O!==oe||g||F||(v=qe,s?.(qe),R(),Pe())},w));return;case"account":await zc(M,Z,v,qe=>{O===oe&&(v=qe,s?.(qe),R(),L())},Se);return}}catch(qe){if(O===oe)throw qe}}async function Se(){j=!1,b=!1,ie=!1,ul(),$();try{await i.logout()}finally{window.location.hash="#login",n()}}function R(){const M=e.querySelector('[data-role="nav-list"]');if(!M)return;const O=document.activeElement,Z=O instanceof HTMLElement&&M.contains(O)?O.dataset.route:void 0;M.innerHTML=Qe(),Z&&M.querySelector(`[data-route="${CSS.escape(Z)}"]`)?.focus({preventScroll:!0})}function L(){e.querySelector('[data-role="org-popover"]')?.remove();const M=e.querySelector('[data-role="org-menu-btn"]');if(M&&M.setAttribute("aria-expanded",String(j)),!j)return;const O=document.createElement("div");O.innerHTML=xe().trim();const Z=O.firstElementChild;Z&&(e.appendChild(Z),_())}async function pe(M){if(!i.switchOrganization||h)return;h=!0,f="";const O=an();let Z=!1;F=!0,w.clear(),s?.(null),q++,be(),p(),j=!1,ie=!1,Ne=0,W=[],Y=[],N.clear(),he={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},ul();const ue=(Re,We=!1)=>{g||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Nt(Re)}</p>${We?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void qe()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Se()))},qe=async()=>{ue("正在确认机构和访问范围…");try{const Re=await i.getSession();if(g)return;if(!Re){$(),window.location.hash="#login",n();return}if(Z&&(Re.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==M)throw new Error("会话尚未确认目标机构，请重新读取。");const[We,ht]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(g)return;v=Re,s?.(Re),U=ht??ne(We.projects.length),ve=Re.orgId??i.getActiveOrganizationId?.()??"",ya({level:"all-projects"}),F=!1,h=!1,b=!1,x=!1,r="home",history.replaceState(null,"","#home"),await J(!0),Pe()}catch(Re){ue(Re instanceof Error?Re.message:"机构权限加载失败。",!0)}};ue("正在切换机构…");try{await i.switchOrganization(M),Z=!0,g||await qe()}catch(Re){if(g)return;typeof Re=="object"&&Re!==null&&"status"in Re&&Re.status===403?(F=!1,h=!1,j=!0,f=Re instanceof Error?Re.message:"无权切换机构",s?.(v),ya(O),await J(!0),Pe()):ue(Re instanceof Error?Re.message:"未能确认机构切换结果。",!0)}}function _(){e.querySelectorAll("[data-pop-org]").forEach(M=>{M.addEventListener("click",()=>{const O=M.dataset.popOrg;if(O){if(O===ve){j=!1,f="",L();return}pe(O)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",M=>{M.stopPropagation(),f="",x=!x,L(),x&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async M=>{if(M.preventDefault(),!ae()||!i.createOrganization||h)return;const O=new FormData(M.currentTarget),Z=String(O.get("orgName")??"").trim();if(!Z)return;h=!0,f="",L();let ue;try{ue=await i.createOrganization(Z)}catch(qe){h=!1,f=qe instanceof Error&&qe.message.trim()?qe.message.trim():"新建机构失败，请稍后重试。",L();return}h=!1,await pe(ue.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(M=>{M.addEventListener("click",()=>{j=!1,x=!1,b=!1,r="account",window.location.hash==="#account"?J(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Se()})}async function J(M){if(F||g)return;const O=e.querySelector('[data-role="main-stage"]');if(!M&&O){const ue=e.querySelector(".pacom-nav-rail");ue&&(ue.classList.toggle("is-collapsed",d&&!E.matches),ue.classList.toggle("is-mobile-open",b),ue.inert=E.matches&&!b);const qe=e.querySelector('[data-role="mobile-scrim"]');qe&&qe.classList.toggle("is-open",b),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(b)),L();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${r}-content" hidden>跳至${r==="deployment"?"部署":Ma[r]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${b}" aria-label="打开导航菜单">
            ${Le("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Ma[r]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Nt(v.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${b?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${d&&!E.matches?"is-collapsed":""} ${b?"is-mobile-open":""}" aria-label="主导航" ${E.matches&&!b?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${zp}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${d?"展开侧栏":"收起侧栏"}" aria-label="${d?"展开侧栏":"收起侧栏"}">
              ${Le("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${y}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Le("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${y}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Qe()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${r==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${j}" aria-label="${Nt(Ee().name)}，机构与账户" title="${Nt(Ee().name)} ｜ ${Nt(v.displayName)}">
              ${Oe(Ee())}
              <span class="pacom-org-name">${Nt(Ee().name)}</span>
              ${Le("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{d=!d,j=!1,na.persistent.setItem(tr,d?"1":"0");const ue=e.querySelector(".pacom-nav-rail"),qe=e.querySelector('[data-role="toggle-sidebar"]');ue&&ue.classList.toggle("is-collapsed",d),qe&&(qe.title=d?"展开侧栏":"收起侧栏",qe.setAttribute("aria-label",qe.title),qe.innerHTML=Le("panel-left",16)),L()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",D),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{b=!b,J(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{b=!1,j=!1,J(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",ue=>{ue.stopPropagation(),j=!j,j||(f=""),L()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",ue=>{if(ue.button!==0||ue.ctrlKey||ue.metaKey||ue.shiftKey||ue.altKey)return;const qe=ue.target instanceof Element?ue.target.closest("a[data-route]"):null;qe?.dataset.route===r&&(b&&qe.hash!==window.location.hash||(ue.preventDefault(),b&&(b=!1,J(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",ue=>{ue.preventDefault(),b&&(b=!1,J(!1));const qe=e.querySelector(".pacom-workspace-content");qe&&(qe.scrollTop=0,qe.focus())}),L(),A();const Z=e.querySelector('[data-role="main-stage"]');Z&&await le(Z)}const _e=M=>{const O=M.target;j&&!O?.closest('[data-role="org-popover"]')&&!O?.closest('[data-role="org-menu-btn"]')&&(j=!1,f="",L())},rt=M=>{if(M.isComposing||M.keyCode===229||F||g)return;const O=(M.metaKey||M.ctrlKey)&&M.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){O&&M.preventDefault();return}if(O){M.preventDefault(),ie?ke():D();return}M.key==="Escape"&&(ie?(M.preventDefault(),M.stopImmediatePropagation(),ke()):j?(M.preventDefault(),M.stopImmediatePropagation(),j=!1,f="",L(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):b&&(M.preventDefault(),M.stopImmediatePropagation(),b=!1,J(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Xe=()=>{if(F||g)return;p(),r=fi(),j=!1,b=!1,ie=!1,J(!0),Pe()},ot=()=>{b=!1,fe(),J(!1)};function $(){g=!0,w.clear(),q++,be(),p(),e.removeEventListener("pacom-workspace-header",se),document.removeEventListener("click",_e),document.removeEventListener("keydown",rt,!0),E.removeEventListener("change",ot),window.removeEventListener("hashchange",Xe),Mn.get(e)===$&&Mn.delete(e)}Mn.set(e,$),e.addEventListener("pacom-workspace-header",se),document.addEventListener("click",_e),document.addEventListener("keydown",rt,!0),E.addEventListener("change",ot),window.addEventListener("hashchange",Xe),await J(!0),Pe()}const Ya=["password","sms"];function gi(e){return/^[^\s@]+@[^\s@]+$/.test(Rt(e))}function vi(e){const t=Ps(e);return t==="cn"||t==="phone"}const Ao=new WeakMap;function Wp(e){Ao.get(e)?.()}function Zp(e,t,a,n){Ao.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),p=s.has("password-email"),v=p&&!l&&!i,w=l&&!p&&!i,r=wc(s),d=r??"登录账号",y=typeof a=="function"?void 0:a.reconnect;let E=!1,b=!1;const j=(n?.prefillAccount??"").trim();let x=v&&!gi(j)?"":j,f="",h=vi(j)?j:"",F="",g=!1,ne=(n?.notice??"").trim(),z={},U="",ve=!1,H="",ie=0,we=null,Ne=0,he=null,Ce=1,Fe="",Ee="",Oe="",Me="",q=!1,B=!1,W={},Y="",N=0,Pe=null,Qe=0,X=null,ce=null,Ge=null,ke=null,D=!1;const A=Hi(e);function ae(O){O.key==="Escape"&&he&&(O.preventDefault(),J())}function xe(){ie=0,we!==null&&(window.clearInterval(we),we=null)}function G(){N=0,Pe!==null&&(window.clearInterval(Pe),Pe=null)}function oe(){ce?.(),ce=null,Ge?.(),Ge=null}function T(){D=!0,ke?.(),ke=null,oe(),A.destroy(),xe(),G(),document.removeEventListener("keydown",ae),e.classList.remove("bare-login"),Ao.get(e)===T&&Ao.delete(e)}document.addEventListener("keydown",ae),Ao.set(e,T);function fe(O=60){xe(),ie=O,we=window.setInterval(()=>{ie-=1,ie<=0&&xe();const Z=e.querySelector('[data-act="send-sms"]');Z&&(Z.disabled=ie>0,Z.textContent=ie>0?`${ie} 秒后重发`:H?"重新获取":"获取验证码")},1e3)}function se(O=60){G(),N=O,Pe=window.setInterval(()=>{N-=1,N<=0&&G();const Z=e.querySelector('[data-act="reset-resend"]');Z&&(Z.disabled=N>0||B,Z.textContent=N>0?`${N} 秒后重发`:"重新获取")},1e3)}function be(O){ne=O.trim();const Z=e.querySelector('[data-role="login-notice"]');if(!ne){Z?.remove();return}if(Z){const qe=Z.querySelector("span");qe&&(qe.textContent=ne);return}const ue=e.querySelector(".au-h1");ue&&ue.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${io}<span>${o(ne)}</span></div>`)}function le(){const O=e.querySelector("#au-login-ferr");if(O)if(U){O.hidden=!1;const Z=O.querySelector('[data-role="ferr-text"]');Z&&(Z.textContent=U)}else O.hidden=!0}function Se(O){const Z=e.querySelector(`.au-field[data-f="${O}"]`),ue=e.querySelector(`#au-${O}`),qe=e.querySelector(`#au-${O}-err`),Re=z[O]??"";Z?.classList.toggle("bad",!!Re),ue?.setAttribute("aria-invalid",Re?"true":"false"),qe&&(qe.textContent=Re)}function R(O,Z){const ue=O.querySelector(`.au-field[data-f="${Z}"]`),qe=O.querySelector(`#au-${Z}`),Re=O.querySelector(`#au-${Z}-err`),We=W[Z]??"";ue?.classList.toggle("bad",!!We),qe?.setAttribute("aria-invalid",We?"true":"false"),Re&&(Re.textContent=We)}function L(O){const Z=O.querySelector("#au-rs-ferr");if(Z)if(Y){Z.hidden=!1;const ue=Z.querySelector('[data-role="rs-ferr-text"]');ue&&(ue.textContent=Y)}else Z.hidden=!0}function pe(){const O=e.querySelector('form[data-form="login"] fieldset'),Z=e.querySelector('form[data-form="login"] button[type="submit"]');O&&(O.disabled=ve),Z&&(Z.disabled=ve,Z.innerHTML=ve?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function _(O,Z){A.close(),X=Z??(document.activeElement instanceof HTMLElement?document.activeElement:null),he=O,Xe(),O==="reset"?e.querySelector(Ce===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function J(O=!0){if(!he)return;A.close(),he=null,Qe+=1,B=!1,G(),oe(),Xe();const Z=X;X=null,O&&Z&&document.contains(Z)&&Z.focus({preventScroll:!0})}function _e(O){const Z=O?"au-account-scrim is-no-anim":"au-account-scrim";if(Ce===1){const qe=Fe.trim().length>0&&!B;return`
        <div class="${Z}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Bo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":ks["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${B?"disabled":""}>
                  <div class="au-field ${W.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Fe)}" aria-invalid="${W.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(W.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${Y?"":"hidden"}>
                    ${cn}
                    <span data-role="rs-ferr-text">${o(Y)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${qe?"":"disabled"}>
                ${B?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${Z}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Bo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${io}<span>如该账户已注册，验证码已发送至 ${o(Ee)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${B?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${B?"disabled":""}>
                <div class="au-field ${W.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Oe)}" aria-invalid="${W.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${N>0||B?"disabled":""}>
                      ${N>0?`${N} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(W.rs_code??"")}</p>
                </div>

                <div class="au-field ${W.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${oo("au-rs-pwd-info","设置新密码说明",qi)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${q?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Me)}" aria-invalid="${W.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${q?"隐藏密码":"显示密码"}">
                      ${q?un:pn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(W.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${Y?"":"hidden"}>
                  ${cn}
                  <span data-role="rs-ferr-text">${o(Y)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${B?"disabled":""}>
              ${B?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function rt(O){return he?he==="reset"?_e(O):he==="contact"?Ar():"":""}function Xe(){const O=e.querySelector('[data-role="modal-host"]');if(!O)return;const Z=O.childElementCount>0;if(oe(),A.close(),O.innerHTML=rt(Z),!he)return;ce=Dr(O.querySelector(".au-account-dlg")),Ge=_r(O),O.querySelectorAll('[data-act="close-modal"]').forEach(ht=>{ht.addEventListener("click",()=>J())}),O.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ht=>{ht.target===ht.currentTarget&&J()});const ue=O.querySelector("#au-rs_id"),qe=O.querySelector('[data-role="reset-submit"]');ue?.addEventListener("input",()=>{Fe=ue.value,qe&&(qe.disabled=Fe.trim().length===0||B),(W.rs_id||Y)&&(delete W.rs_id,Y="",R(O,"rs_id"),L(O))}),O.querySelector("#au-reset-form")?.addEventListener("submit",async ht=>{if(ht.preventDefault(),B)return;W={},Y="";const dt=Rt(ue?.value??Fe);Fe=dt;const ct=hs(dt);if(ct){W.rs_id=ct,R(O,"rs_id"),ue?.focus({preventScroll:!0});return}const He=++Qe;B=!0,Xe();try{const Bt=await t.sendVerificationCode({target:dt,purpose:"reset"});if(D||he!=="reset"||He!==Qe)return;B=!1,Ee=Bt.maskedTarget||dn(dt),Oe="",Me="",W={},Y="",Ce=2,se(Bt.cooldownSeconds||60),Xe(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(Bt){if(D||he!=="reset"||He!==Qe)return;B=!1,Y=Bt instanceof Error?Bt.message:"暂时无法发送验证码，请稍后再试。",Xe(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),O.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{B||(Qe+=1,G(),Ce=1,Oe="",Me="",W={},Y="",Xe(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Re=O.querySelector("#au-rs_code"),We=O.querySelector("#au-rs_pwd");Re?.addEventListener("input",()=>{Oe=Re.value.replace(/\D/g,"").slice(0,6),Re.value=Oe,(W.rs_code||Y)&&(delete W.rs_code,Y="",R(O,"rs_code"),L(O))}),We?.addEventListener("input",()=>{Me=We.value,(W.rs_pwd||Y)&&(delete W.rs_pwd,Y="",R(O,"rs_pwd"),L(O))}),O.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ht=>{q=!q;const dt=ht.currentTarget;if(We){const ct=We.selectionStart,He=We.selectionEnd;We.type=q?"text":"password",We.focus({preventScroll:!0}),ct!==null&&He!==null&&We.setSelectionRange(ct,He)}dt.setAttribute("aria-label",q?"隐藏密码":"显示密码"),dt.innerHTML=q?un:pn}),O.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(N>0||B)return;const ht=Rt(Fe),dt=++Qe,ct=O.querySelector('[data-act="reset-resend"]');ct&&(ct.disabled=!0,ct.textContent="发送中…"),Y="",L(O);try{const He=await t.sendVerificationCode({target:ht,purpose:"reset"});if(D||he!=="reset"||Ce!==2||dt!==Qe)return;Ee=He.maskedTarget||dn(ht),se(He.cooldownSeconds||60),ct&&(ct.disabled=!0,ct.textContent=`${N} 秒后重发`),Re?.focus({preventScroll:!0})}catch(He){if(D||he!=="reset"||Ce!==2||dt!==Qe)return;ct&&(ct.disabled=!1,ct.textContent="重新获取"),Y=He instanceof Error?He.message:"暂时无法发送验证码，请稍后再试。",L(O)}}),O.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ht=>{if(ht.preventDefault(),B)return;W={},Y="",/^\d{6}$/.test(Oe.trim())||(W.rs_code="请输入 6 位验证码");const dt=Ai(Me);if(dt&&(W.rs_pwd=dt),R(O,"rs_code"),R(O,"rs_pwd"),L(O),Object.keys(W).length>0){const He=Object.keys(W)[0];O.querySelector(`#au-${He}`)?.focus({preventScroll:!0});return}const ct=Rt(Fe);B=!0,Xe();try{if(await t.confirmPasswordReset({account:ct,verificationCode:Oe.trim(),newPassword:Me}),D)return;J(!1),x=v&&!gi(ct)?"":ct,f="",vi(ct)&&(h=ct),U="",z={},E?$("password",!1):(ot(),le()),be("密码已重置，请使用新密码登录"),e.querySelector(x?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(He){if(D||he!=="reset")return;B=!1,Y=He instanceof Error?He.message:"验证码不正确或已过期，请检查后重试。",Xe(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function ot(){A.close();const O=`
      <span data-role="login-novcode-wrap" ${H?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,Z=E?`
        <div class="au-field ${z.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(h)}" aria-invalid="${z.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${ie>0?"disabled":""}>
              ${ie>0?`${ie} 秒后重发`:H?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(z.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!y?ks["sms-login"]:H?`验证码已发送至 ${o(H)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${z.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${d}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${v?"email":w?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(x)}" aria-invalid="${z.id?"true":"false"}" />
          </div>
          ${r?"":`<p class="au-hint" role="status">${yc}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(z.id??"")}</p>
        </div>
      `,ue=E?`
        <div class="au-field ${z.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${O}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(F)}" aria-invalid="${z.scode?"true":"false"}" />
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
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${b?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(f)}" aria-invalid="${z.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${b?"隐藏密码":"显示密码"}">
              ${b?un:pn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(z.pwd??"")}</p>
        </div>
      `,qe=e.querySelector('[data-role="fields-host"]');if(qe){if(qe.setAttribute("aria-labelledby",E?"au-tab-sms":"au-tab-password"),qe.innerHTML=`${Z}${ue}`,y){qe.querySelectorAll("input").forEach(Re=>{Re.readOnly=!0}),qe.querySelectorAll("button").forEach(Re=>{Re.disabled=!0});return}M(qe)}}function $(O,Z=!1){const ue=O==="sms";E===ue||ve||(ue&&!h.trim()&&vi(x)?h=x.trim():!ue&&l&&!x.trim()&&h.trim()&&(x=h.trim()),E=ue,z={},U="",e.querySelectorAll('[data-act="switch-mode"]').forEach(qe=>{const Re=qe.dataset.mode===O;qe.setAttribute("aria-selected",String(Re)),qe.tabIndex=Re?0:-1,Re&&Z&&qe.focus({preventScroll:!0})}),mo(e),ot(),le(),Z||(E?H?e.querySelector("#au-scode")?.focus({preventScroll:!0}):h.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(x.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function M(O){const Z=O.querySelector("#au-id"),ue=O.querySelector("#au-pwd"),qe=O.querySelector("#au-sphone"),Re=O.querySelector("#au-scode");Z?.addEventListener("input",()=>{x=Z.value,(z.id||U)&&(delete z.id,U="",Se("id"),le())}),ue?.addEventListener("input",()=>{f=ue.value,(z.pwd||U)&&(delete z.pwd,U="",Se("pwd"),le())}),qe?.addEventListener("input",()=>{if(h=qe.value,Ne+=1,H||ie>0){H="",xe();const We=O.querySelector("#au-sphone-hint");We&&(We.textContent="");const ht=O.querySelector('[data-role="login-novcode-wrap"]');ht&&(ht.hidden=!0),A.close();const dt=O.querySelector('[data-act="send-sms"]');dt&&(dt.disabled=!1,dt.textContent="获取验证码")}(z.sphone||U)&&(delete z.sphone,U="",Se("sphone"),le())}),Re?.addEventListener("input",()=>{F=Re.value.replace(/\D/g,"").slice(0,6),Re.value=F,(z.scode||U)&&(delete z.scode,U="",Se("scode"),le())}),O.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",We=>{b=!b;const ht=We.currentTarget,dt=O.querySelector("#au-pwd");if(dt){const ct=dt.selectionStart,He=dt.selectionEnd;dt.type=b?"text":"password",dt.focus({preventScroll:!0}),ct!==null&&He!==null&&dt.setSelectionRange(ct,He)}ht.setAttribute("aria-label",b?"隐藏密码":"显示密码"),ht.innerHTML=b?un:pn}),O.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const We=Ja(h);if(We){z={...z,sphone:We},Se("sphone"),O.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete z.sphone,Se("sphone");const ht=Rt(h),dt=++Ne,ct=O.querySelector('[data-act="send-sms"]');ct&&(ct.disabled=!0,ct.textContent="发送中…");try{const He=await t.sendVerificationCode({target:ht,purpose:"login"});if(D||dt!==Ne||Rt(h)!==ht)return;H=He.maskedTarget||dn(ht);const Bt=O.querySelector("#au-sphone-hint");Bt&&(Bt.textContent=`验证码已发送至 ${H}`);const gt=O.querySelector('[data-role="login-novcode-wrap"]');gt&&(gt.hidden=!1),fe(He.cooldownSeconds||60),ct&&(ct.disabled=!0,ct.textContent=`${ie} 秒后重发`),O.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(He){if(D||dt!==Ne||Rt(h)!==ht)return;ct&&(ct.disabled=!1,ct.textContent=H?"重新获取":"获取验证码"),U=He instanceof Error?He.message:"暂时无法发送验证码，请稍后再试。",le()}}),O.querySelector('[data-act="open-reset"]')?.addEventListener("click",We=>{Ce=1,Fe=(E?h:x).trim(),Ee="",Oe="",Me="",q=!1,B=!1,W={},Y="",G(),_("reset",We.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${jr}</div>
            <h1 class="au-h1">登录</h1>
            ${y?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${io}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${ne?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${io}<span>${o(ne)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${cn}
                  <span data-role="ferr-text"></span>
                </div>
                <label class="au-check au-keep-login" data-f="keep">
                  <input type="checkbox" name="keep" ${y?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${y?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${y?"disabled":""}>注册</button>
              </p>
            </div>
          </main>
        </div>
        ${qr()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,y&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",y,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",O=>{g=O.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async O=>{if(O.preventDefault(),!(ve||typeof a!="function")){if(z={},U="",E){const Z=Ja(h);Z&&(z.sphone=Z),/^\d{6}$/.test(F.trim())||(z.scode="请输入 6 位验证码"),Se("sphone"),Se("scode")}else{if(!x.trim())z.id="请输入"+d;else if(v&&!gi(x))z.id="请输入有效的电子邮箱";else if(w){const Z=Ja(x);Z&&(z.id=Z)}f||(z.pwd="请输入密码"),Se("id"),Se("pwd")}if(le(),Object.keys(z).length>0){const Z=Object.keys(z)[0];e.querySelector(`#au-${Z}`)?.focus({preventScroll:!0});return}ve=!0,pe();try{const Z=await t.login({method:E?"sms":"password",account:Rt(E?h:x),...E?{smsCode:F.trim()}:{password:f},rememberMe:g});if(D)return;T(),a(Z)}catch(Z){if(D)return;ve=!1,U=Z instanceof Error?Z.message:E?"验证码不正确或已过期":"账户或密码不正确",pe(),le()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{y||(n?.onOpenRegister?(T(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(O=>{O.addEventListener("click",()=>{const Z=O.dataset.mode;Z&&$(Z,!1)}),O.addEventListener("keydown",Z=>{const ue=E?"sms":"password",qe=Ya.indexOf(ue);Z.key==="ArrowRight"?(Z.preventDefault(),$(Ya[(qe+1)%Ya.length],!0)):Z.key==="ArrowLeft"?(Z.preventDefault(),$(Ya[(qe-1+Ya.length)%Ya.length],!0)):Z.key==="Home"?(Z.preventDefault(),$(Ya[0],!0)):Z.key==="End"&&(Z.preventDefault(),$(Ya[Ya.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",O=>{_("contact",O.currentTarget)}),ot(),mo(e),ke=Fr(e),x.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const bi="请阅读并同意《隐私保护声明》和《使用条款》。",Xa=["join","apply"],qn=1e3,to=50,bs=60,ar=110,Mo=new WeakMap;function Bp(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(Eo,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function Gp(e){Mo.get(e)?.()}function Kp(e,t,a){Mo.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,p=null,v=null,w=null,r=a.initialJoinReceipt??null,d=a.initialApplyReceipt??null,y="",E=!1,b=null;const j=(a.inviteToken??"").trim(),x=!!(a.isInviteRoute||j),f=a.currentSession??null;let h=!1,F=null,g=null,ne="",z="",U="",ve="",H=0,ie=null,we=0,Ne="",he=!1,Ce=!1,Fe=xl(a.prefillCode??""),Ee="",Oe=!1,Me=0,q="",B="",W="",Y="",N="",Pe=!1,Qe=!1,X="",ce=0,Ge=null,ke=0,D="",A="",ae="",xe="",G="",oe="",T="",fe="",se="",be=!1,le="",Se=0,R=null,L=0,pe=null,_={},J="",_e=!1;const rt=Hi(e);function Xe(m){m.key==="Escape"&&l&&(m.preventDefault(),ct())}function ot(){ce=0,Ge!==null&&(window.clearInterval(Ge),Ge=null)}function $(){Se=0,R!==null&&(window.clearInterval(R),R=null)}function M(){H=0,ie!==null&&(window.clearInterval(ie),ie=null)}function O(){v?.(),v=null,w?.(),w=null}function Z(){n=!0,b?.(),b=null,O(),rt.destroy(),ot(),$(),M(),pe!==null&&(window.clearTimeout(pe),pe=null),document.removeEventListener("keydown",Xe),e.classList.remove("bare-login"),Mo.get(e)===Z&&Mo.delete(e)}document.addEventListener("keydown",Xe),Mo.set(e,Z);function ue(m){ot(),ce=m,Ge=window.setInterval(()=>{ce-=1,ce<=0&&ot();const k=e.querySelector('[data-act="jn-send-code"]');k&&(k.disabled=ce>0,k.textContent=ce>0?`${ce} 秒后重发`:X?"重新获取":"获取验证码")},1e3)}function qe(m){$(),Se=m,R=window.setInterval(()=>{Se-=1,Se<=0&&$();const k=e.querySelector('[data-act="ap-send-code"]');k&&(k.disabled=Se>0,k.textContent=Se>0?`${Se} 秒后重发`:le?"重新获取":"获取验证码")},1e3)}function Re(){const m=e.querySelector("#au-reg-ferr");if(m)if(J){m.hidden=!1;const k=m.querySelector('[data-role="ferr-text"]');k&&(k.textContent=J)}else m.hidden=!0}function We(m){const k=e.querySelector(`.au-field[data-f="${m}"]`),V=e.querySelector(`#au-${m}`),de=e.querySelector(`#au-${m}-err`),me=_[m]??"";k?.classList.toggle("bad",!!me),V?.setAttribute("aria-invalid",me?"true":"false"),de&&(de.textContent=me)}function ht(m,k){const V=e.querySelector("form[data-reg-form] fieldset"),de=e.querySelector('form[data-reg-form] button[type="submit"]');V&&(V.disabled=_e),de&&(de.disabled=_e,de.innerHTML=_e?`<span class="au-spinner" aria-hidden="true"></span><span>${o(m)}</span>`:`<span>${o(k)}</span>`)}function dt(m,k){rt.close(),i=k??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=m,gt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ct(){if(!l)return;l=null,p=null,O(),gt();const m=i;i=null,m&&document.contains(m)&&m.focus({preventScroll:!0})}function He(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Bo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Il()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function Bt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Bo}</button>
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
    `}function gt(){const m=e.querySelector('[data-role="modal-host"]');if(m){if(O(),!l){m.innerHTML="";return}m.innerHTML=l==="contact"?Ar():l==="withdraw_confirm"?Bt():He(),v=Dr(m.querySelector(".au-account-dlg")),w=_r(m),m.querySelectorAll('[data-act="close-modal"]').forEach(k=>{k.addEventListener("click",()=>ct())}),m.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",k=>{k.target===k.currentTarget&&ct()}),m.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const k=p;p=null,l=null,O(),gt(),k?.()}),m.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!r||!t.withdrawJoinApplication||E)){l=null,O(),gt(),E=!0,J="",ge();try{if(await t.withdrawJoinApplication(r.requestId,r.withdrawToken),n)return;E=!1,r=null,Y="",X="",ke+=1,ot(),y="申请已撤回，修改信息并重新验证后即可再次提交。",ge()}catch(k){if(n)return;E=!1,J=k instanceof Error?k.message:"暂时无法撤回申请，请稍后再试。",ge()}}})}}function $t(m,k,V,de){return`
      <div class="au-field au-consent-field ${_[de]?"bad":""}" data-f="${de}">
        <div class="au-check au-consent-row">
          <input id="${m}" type="checkbox" name="${k}" aria-labelledby="${m}-text" aria-describedby="au-${de}-err" ${V?"checked":""} aria-invalid="${_[de]?"true":"false"}" />
          <span class="au-consent-text" id="${m}-text">
            <label class="au-consent-label" for="${m}">我已阅读并同意 PACOM </label>${Il()}
          </span>
        </div>
        <p class="au-err" id="au-${de}-err" aria-live="polite">${o(_[de]??"")}</p>
      </div>
    `}async function Vt(m){const k=m.replace(/\D/g,"");if(k.length!==9){Ee="",Oe=!1,at();return}const V=++Me;Oe=!0,Ee="",at();try{const de=await t.resolveInviteCode(k);if(n||V!==Me)return;Oe=!1,de.valid&&de.organizationName?(Ee=de.organizationName,delete _.jn_code):(Ee="",_.jn_code=de.message??"邀请码不正确或已失效，请向机构管理员确认。"),We("jn_code"),at()}catch(de){if(n||V!==Me)return;Oe=!1,Ee="",_.jn_code=de instanceof Error?de.message:"暂时无法核验邀请码，请稍后再试。",We("jn_code"),at()}}function at(){const m=e.querySelector('[data-role="jn-code-match"]'),k=e.querySelector('[data-role="jn-nocode-wrap"]');m&&(Ee?(m.hidden=!1,m.innerHTML=`${yl}<span>目标机构：${o(Ee)}</span>`):(m.hidden=!0,m.innerHTML="")),k&&(k.hidden=!!Ee)}function pt(){const m=`
      <span data-role="jn-nocode-wrap" ${Ee?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,k=`
      <span data-role="jn-novcode-wrap" ${X?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${y?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${io}<span>${o(y)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${_e?"disabled":""}>
          <div class="au-field ${_.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${m}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Fe)}" aria-invalid="${_.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${Ee?"":"hidden"}>
              ${Ee?`${yl}<span>目标机构：${o(Ee)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(_.jn_code??"")}</p>
          </div>

          <div class="au-field ${_.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(q)}" aria-invalid="${_.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(_.jn_name??"")}</p>
          </div>

          <div class="au-field ${_.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(B)}" aria-invalid="${_.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(_.jn_dept??"")}</p>
          </div>

          <div class="au-field ${_.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(W)}" aria-invalid="${_.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ce>0?"disabled":""}>
                ${ce>0?`${ce} 秒后重发`:X?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(_.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${X?`验证码已发送至 ${o(X)}`:""}</p>
          </div>

          <div class="au-field ${_.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${k}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Y)}" aria-invalid="${_.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(_.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${_.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${oo("au-jn-pwd-info","设置密码说明",qi)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Pe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(N)}" aria-invalid="${_.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Pe?"隐藏密码":"显示密码"}">
                ${Pe?un:pn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(_.jn_pwd??"")}</p>
          </div>

          ${$t("au-jn_consent","jn_consent",Qe,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${J?"":"hidden"}>
            ${cn}
            <span data-role="ferr-text">${o(J)}</span>
          </div>

          <button type="submit" class="au-primary" ${_e?"disabled":""}>
            ${_e?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Ke(){const m=Sl(A),k=Oa(se),V=k>=qn*.8?`${k} / ${qn}`:"",de=`
      <span data-role="ap-novcode-wrap" ${le?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${_e?"disabled":""}>
          <div class="au-field ${_.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${oo("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(D)}" aria-invalid="${_.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(_.ap_org??"")}</p>
          </div>

          <div class="au-field ${_.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${A?"":"is-placeholder"}" aria-label="省份" aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${A?"":"selected"}>省份</option>
                  ${Lr.map(([me])=>`<option value="${o(me)}" ${A===me?"selected":""}>${o(me)}</option>`).join("")}
                </select>
                ${$l}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ae?"":"is-placeholder"}" aria-label="城市" ${A?"":"disabled"} aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${ae?"":"selected"}>城市</option>
                  ${m.map(me=>`<option value="${o(me)}" ${ae===me?"selected":""}>${o(me)}</option>`).join("")}
                </select>
                ${$l}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(_.ap_region??"")}</p>
          </div>

          <div class="au-field ${_.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(xe)}" aria-invalid="${_.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(_.ap_name??"")}</p>
          </div>

          <div class="au-field ${_.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(G)}" aria-invalid="${_.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(_.ap_dept??"")}</p>
          </div>

          <div class="au-field ${_.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${oo("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(oe)}" aria-invalid="${_.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(_.ap_email??"")}</p>
          </div>

          <div class="au-field ${_.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(T)}" aria-invalid="${_.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${Se>0?"disabled":""}>
                ${Se>0?`${Se} 秒后重发`:le?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(_.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${le?`验证码已发送至 ${o(le)}`:""}</p>
          </div>

          <div class="au-field ${_.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${de}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(fe)}" aria-invalid="${_.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(_.ap_sms??"")}</p>
          </div>

          <div class="au-field ${_.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${_.ap_overview?"true":"false"}">${o(se)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(_.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${V?"":"hidden"}>${o(V)}</p>
          </div>

          ${$t("au-ap_consent","ap_consent",be,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${J?"":"hidden"}>
            ${cn}
            <span data-role="ferr-text">${o(J)}</span>
          </div>

          <button type="submit" class="au-primary" ${_e?"disabled":""}>
            ${_e?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function oa(){const m=hs(W);if(m){_.jn_account=m,We("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete _.jn_account,We("jn_account");const k=Rt(W),V=++ke,de=e.querySelector('[data-act="jn-send-code"]');de&&(de.disabled=!0,de.textContent="发送中…");try{const me=await t.sendVerificationCode({target:k,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||V!==ke||Rt(W)!==k)return;X=me.maskedTarget||dn(k);const De=e.querySelector("#au-jn_account-hint");De&&(De.textContent=`验证码已发送至 ${X}`);const Ze=e.querySelector('[data-role="jn-novcode-wrap"]');Ze&&(Ze.hidden=!1),ue(me.cooldownSeconds||60),de&&(de.disabled=!0,de.textContent=`${ce} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(me){if(n||V!==ke||Rt(W)!==k)return;de&&(de.disabled=!1,de.textContent=X?"重新获取":"获取验证码"),J=me instanceof Error?me.message:"暂时无法发送验证码，请稍后再试。",Re()}}async function ca(){const m=Ja(T);if(m){_.ap_phone=m,We("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete _.ap_phone,We("ap_phone");const k=Rt(T),V=++L,de=e.querySelector('[data-act="ap-send-code"]');de&&(de.disabled=!0,de.textContent="发送中…");try{const me=await t.sendVerificationCode({target:k,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||V!==L||Rt(T)!==k)return;le=me.maskedTarget||dn(k);const De=e.querySelector("#au-ap_phone-hint");De&&(De.textContent=`验证码已发送至 ${le}`);const Ze=e.querySelector('[data-role="ap-novcode-wrap"]');Ze&&(Ze.hidden=!1),qe(me.cooldownSeconds||60),de&&(de.disabled=!0,de.textContent=`${Se} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(me){if(n||V!==L||Rt(T)!==k)return;de&&(de.disabled=!1,de.textContent=le?"重新获取":"获取验证码"),J=me instanceof Error?me.message:"暂时无法发送验证码，请稍后再试。",Re()}}function _a(m){const k=m.querySelector("#au-jn_code"),V=m.querySelector("#au-jn_name"),de=m.querySelector("#au-jn_dept"),me=m.querySelector("#au-jn_account"),De=m.querySelector("#au-jn_vcode"),Ze=m.querySelector("#au-jn_pwd"),it=m.querySelector("#au-jn_consent");k?.addEventListener("input",()=>{Fe=xl(k.value),k.value=Fe,(_.jn_code||J)&&(delete _.jn_code,J="",We("jn_code"),Re()),Vt(Fe)}),V?.addEventListener("input",()=>{q=V.value,(_.jn_name||J)&&(delete _.jn_name,J="",We("jn_name"),Re())}),de?.addEventListener("input",()=>{B=de.value,_.jn_dept&&(delete _.jn_dept,We("jn_dept"))}),me?.addEventListener("input",()=>{if(W=me.value,ke+=1,X||ce>0){X="",ot();const yt=m.querySelector("#au-jn_account-hint");yt&&(yt.textContent="");const lt=m.querySelector('[data-role="jn-novcode-wrap"]');lt&&(lt.hidden=!0),rt.close();const $e=m.querySelector('[data-act="jn-send-code"]');$e&&($e.disabled=!1,$e.textContent="获取验证码")}(_.jn_account||J)&&(delete _.jn_account,J="",We("jn_account"),Re())}),De?.addEventListener("input",()=>{Y=De.value.replace(/\D/g,"").slice(0,6),De.value=Y,(_.jn_vcode||J)&&(delete _.jn_vcode,J="",We("jn_vcode"),Re())}),Ze?.addEventListener("input",()=>{N=Ze.value,(_.jn_pwd||J)&&(delete _.jn_pwd,J="",We("jn_pwd"),Re())}),it?.addEventListener("change",()=>{Qe=it.checked,Qe&&_.jn_consent&&(delete _.jn_consent,We("jn_consent"))}),m.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",yt=>{Pe=!Pe;const lt=yt.currentTarget;if(Ze){const $e=Ze.selectionStart,st=Ze.selectionEnd;Ze.type=Pe?"text":"password",Ze.focus({preventScroll:!0}),$e!==null&&st!==null&&Ze.setSelectionRange($e,st)}lt.setAttribute("aria-label",Pe?"隐藏密码":"显示密码"),lt.innerHTML=Pe?un:pn}),m.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",yt=>{const lt=hs(W);if(lt){_.jn_account=lt,We("jn_account"),me?.focus({preventScroll:!0});return}if(!Qe){p=()=>{Qe=!0,it&&(it.checked=!0),delete _.jn_consent,We("jn_consent"),oa()},dt("consent_ask",yt.currentTarget);return}oa()}),m.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async yt=>{if(yt.preventDefault(),_e)return;_={},J="",y&&(y="",m.querySelector('[data-role="jn-form-notice"]')?.remove());const lt=Fe.replace(/\D/g,"");if(lt.length!==9)_.jn_code="请输入 9 位机构邀请码";else if(!Ee){const et=++Me;Oe=!0;try{const kt=await t.resolveInviteCode(lt);if(n||et!==Me)return;Oe=!1,kt.valid&&kt.organizationName?(Ee=kt.organizationName,at()):_.jn_code=kt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(kt){if(n||et!==Me)return;Oe=!1,_.jn_code=kt instanceof Error?kt.message:"暂时无法核验邀请码，请稍后再试。"}}q.trim()?Oa(q.trim())>to&&(_.jn_name=`姓名不超过 ${to} 个字`):_.jn_name="请输入姓名",Oa(B.trim())>bs&&(_.jn_dept=`部门 / 职务不超过 ${bs} 个字`);const $e=hs(W);$e&&(_.jn_account=$e),/^\d{6}$/.test(Y.trim())||(_.jn_vcode="请输入 6 位验证码");const st=Ai(N);st&&(_.jn_pwd=st),Qe||(_.jn_consent=bi);for(const et of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])We(et);if(Re(),Object.keys(_).length>0){const et=Object.keys(_)[0];m.querySelector(`#au-${et}`)?.focus({preventScroll:!0});return}_e=!0,ht("正在提交…","注册并申请加入");try{if(r=await t.registerAndJoin({inviteCode:lt,displayName:q.trim(),departmentTitle:B.trim()||void 0,account:Rt(W),verificationCode:Y.trim(),password:N,consentAcceptedAt:new Date().toISOString()}),n)return;_e=!1,ge()}catch(et){if(n)return;_e=!1,J=et instanceof Error?et.message:"暂时无法提交申请，请稍后再试。",ht("正在提交…","注册并申请加入"),Re()}})}function $a(m){Mr(m);const k=m.querySelector("#au-ap_org"),V=m.querySelector("#au-ap_prov"),de=m.querySelector("#au-ap_city"),me=m.querySelector("#au-ap_name"),De=m.querySelector("#au-ap_dept"),Ze=m.querySelector("#au-ap_email"),it=m.querySelector("#au-ap_phone"),yt=m.querySelector("#au-ap_sms"),lt=m.querySelector("#au-ap_overview"),$e=m.querySelector("#au-ap_overview-count"),st=m.querySelector("#au-ap_consent");k?.addEventListener("input",()=>{D=k.value,(_.ap_org||J)&&(delete _.ap_org,J="",We("ap_org"),Re())}),V?.addEventListener("change",()=>{A=V.value,V.classList.toggle("is-placeholder",!A);const et=Sl(A);ae=et.length===1?et[0]:"",de&&(de.disabled=!A,de.innerHTML=`<option value="" ${ae?"":"selected"}>城市</option>`+et.map(kt=>`<option value="${o(kt)}" ${ae===kt?"selected":""}>${o(kt)}</option>`).join(""),de.classList.toggle("is-placeholder",!ae)),A&&ae&&_.ap_region&&(delete _.ap_region,We("ap_region"))}),de?.addEventListener("change",()=>{ae=de.value,de.classList.toggle("is-placeholder",!ae),A&&ae&&_.ap_region&&(delete _.ap_region,We("ap_region"))}),me?.addEventListener("input",()=>{xe=me.value,(_.ap_name||J)&&(delete _.ap_name,J="",We("ap_name"),Re())}),De?.addEventListener("input",()=>{G=De.value,_.ap_dept&&(delete _.ap_dept,We("ap_dept"))}),Ze?.addEventListener("input",()=>{oe=Ze.value,(_.ap_email||J)&&(delete _.ap_email,J="",We("ap_email"),Re())}),it?.addEventListener("input",()=>{if(T=it.value,L+=1,le||Se>0){le="",$();const et=m.querySelector("#au-ap_phone-hint");et&&(et.textContent="");const kt=m.querySelector('[data-role="ap-novcode-wrap"]');kt&&(kt.hidden=!0),rt.close();const Ct=m.querySelector('[data-act="ap-send-code"]');Ct&&(Ct.disabled=!1,Ct.textContent="获取验证码")}(_.ap_phone||J)&&(delete _.ap_phone,J="",We("ap_phone"),Re())}),yt?.addEventListener("input",()=>{fe=yt.value.replace(/\D/g,"").slice(0,6),yt.value=fe,(_.ap_sms||J)&&(delete _.ap_sms,J="",We("ap_sms"),Re())}),lt?.addEventListener("input",()=>{se=lt.value;const et=Oa(se);$e&&(et>=qn*.8?($e.textContent=`${et} / ${qn}`,$e.hidden=!1):$e.hidden=!0),_.ap_overview&&et<=qn&&(delete _.ap_overview,We("ap_overview"))}),st?.addEventListener("change",()=>{be=st.checked,be&&_.ap_consent&&(delete _.ap_consent,We("ap_consent"))}),m.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",et=>{const kt=Ja(T);if(kt){_.ap_phone=kt,We("ap_phone"),it?.focus({preventScroll:!0});return}if(!be){p=()=>{be=!0,st&&(st.checked=!0),delete _.ap_consent,We("ap_consent"),ca()},dt("consent_ask",et.currentTarget);return}ca()}),m.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async et=>{if(et.preventDefault(),_e)return;_={},J="",D.trim()?Oa(D.trim())>ar&&(_.ap_org=`机构名称不超过 ${ar} 个字`):_.ap_org="请输入机构名称",(!A||!ae)&&(_.ap_region="请选择所在地区"),xe.trim()?Oa(xe.trim())>to&&(_.ap_name=`姓名不超过 ${to} 个字`):_.ap_name="请输入姓名",Oa(G.trim())>bs&&(_.ap_dept=`部门 / 职务不超过 ${bs} 个字`),lo(oe)||(_.ap_email="请输入有效的电子邮箱");const kt=Ja(T);kt&&(_.ap_phone=kt),/^\d{6}$/.test(fe.trim())||(_.ap_sms="请输入 6 位短信验证码"),Oa(se)>qn&&(_.ap_overview=`项目概况不超过 ${qn} 个字`),be||(_.ap_consent=bi);for(const Ct of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])We(Ct);if(Re(),Object.keys(_).length>0){const Ct=Object.keys(_)[0],Ut=Ct==="ap_region"?A?"au-ap_city":"au-ap_prov":`au-${Ct}`;m.querySelector(`#${Ut}`)?.focus({preventScroll:!0});return}_e=!0,ht("正在提交…","提交开通申请");try{if(d=await t.submitOrgApplication({organizationName:D.trim(),province:A,city:ae,contactName:xe.trim(),departmentTitle:G.trim()||void 0,email:Rt(oe),phone:Rt(T),smsCode:fe.trim(),projectOverview:se.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;_e=!1,ge()}catch(Ct){if(n)return;_e=!1,J=Ct instanceof Error?Ct.message:"暂时无法提交开通申请，请稍后再试。",ht("正在提交…","提交开通申请"),Re()}})}function Ot(){rt.close();const m=e.querySelector('[data-role="reg-body-host"]');if(!m)return;m.setAttribute("aria-labelledby","au-tab-"+s);const k=s==="join"?"register-join":"org-application",V=t.authCapabilities.has(k)?"":`<div class="au-notice-soft au-form-notice" role="status">${io}<span>${ks[k]}</span></div>`;s==="join"?(m.innerHTML=V+pt(),_a(m)):(m.innerHTML=V+Ke(),$a(m))}function Lt(m,k=!1){s===m||_e||(s=m,_={},J="",y="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(V=>{const de=V.dataset.tab===m;V.setAttribute("aria-selected",String(de)),V.tabIndex=de?0:-1,de&&k&&V.focus({preventScroll:!0})}),mo(e),Ot(),e.querySelector(".au-left")?.scrollTo({top:0}))}function ea(){if(d)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(d.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(d.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${Do}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(d.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(d.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const m=r;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(m.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(m.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(m.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Do}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(m.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(m.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${J?"":"hidden"}>
          ${cn}
          <span data-role="ferr-text">${o(J)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${E?"disabled":""}>${E?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function Ea(m){M(),H=m,ie=window.setInterval(()=>{H-=1,H<=0&&M();const k=e.querySelector('[data-act="iv-send-sec"]');k&&(k.disabled=H>0,k.textContent=H>0?`${H} 秒后重发`:ve?"重新获取":"获取验证码")},1e3)}function Va(m){return m.requiredSecondaryChannel!==void 0?m.requiredSecondaryChannel:bc(m.kind,m.role,m.targetChannel)}function Mt(m){return Rt(m).toLowerCase().replace(/[\s\-()]/g,"")}function Da(m,k){if(!m)return!1;const V=Mt(k.targetValue);if(!V)return!1;const de=k.targetChannel==="email"?m.email:m.phone;return!!de&&Mt(de)===V}async function da(m){const k=m==="phone"?Ja(z):lo(z)?"":"请输入有效的电子邮箱";if(k){_.iv_sec=k,We("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete _.iv_sec,We("iv_sec");const V=Rt(z),de=++we,me=e.querySelector('[data-act="iv-send-sec"]');me&&(me.disabled=!0,me.textContent="发送中…");try{const De=await t.sendVerificationCode({target:V,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||de!==we||Rt(z)!==V)return;ve=De.maskedTarget||dn(V);const Ze=e.querySelector("#au-iv_sec-hint");Ze&&(Ze.textContent=`验证码已发送至 ${ve}`);const it=e.querySelector('[data-role="iv-novcode-wrap"]');it&&(it.hidden=!1),Ea(De.cooldownSeconds||60),me&&(me.disabled=!0,me.textContent=`${H} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(De){if(n||de!==we||Rt(z)!==V)return;me&&(me.disabled=!1,me.textContent=ve?"重新获取":"获取验证码"),J=De instanceof Error?De.message:"暂时无法发送验证码，请稍后再试。",Re()}}function Ta(){if(h)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(F&&F.status==="accepted"){const $e=F.kind==="owner",st=$e?"机构已完成开通":"邀请已被接受",et=f?`该${$e?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(F.organizationName)}</b>。`:`该${$e?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(F.organizationName)}</b>。`;return{title:`${st} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${st}</h1>
          <p class="au-lead">${et}</p>
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"进入工作区":"前往登录"}</span></button>
        `}}if(g||!F||F.status!=="pending"){const $e=F?.kind==="owner",st=F?.organizationName?o(F.organizationName):"",et=F?.inviterName?o(F.inviterName):"机构管理员";let kt="邀请链接已失效",Ct="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return g==="unavailable"?(kt="暂时无法核验邀请",Ct=o(ks.invitation)):g==="temporary"?(kt="暂时无法核验链接",Ct="暂时无法读取邀请信息，请稍后重试。"):F?.status==="expired"?(kt=$e?"开通链接已过期":"邀请链接已过期",Ct=$e?`开通${st?`<b>${st}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${st?`<b>${st}</b>的`:""}邀请链接已过期，请联系${et}重新发送。`):F?.status==="revoked"&&(kt=$e?"开通链接已撤销":"邀请已撤销",Ct=$e?`开通${st?`<b>${st}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${st?`<b>${st}</b>的`:""}邀请已被撤销，如需加入请联系${et}重新发送。`),{title:`${kt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${kt}</h1>
          <p class="au-lead">${Ct}</p>
          ${g==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${f?"iv-back-ws":"back-login"}"><span>${f?"返回工作区":"返回登录"}</span></button>
        `}}const m=F,k=m.kind==="owner",V=k?"开通机构":"加入机构",de=m.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",me=m.targetChannel==="phone"?kl(m.targetValue):m.targetValue;if(f){if(Da(f,m)){const kt=k?`<b>${o(m.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(m.expiresAt)}</span>`:`${o(m.inviterName||"机构管理员")}邀请你以${o(m.roleLabel||"成员")}身份加入<b>${o(m.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(m.expiresAt)}</span>`;return{title:`${V} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${V}</h1>
            <p class="au-lead">${kt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(m.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(m.roleLabel||(k?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(f.displayName)} ｜ ${o(me)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${J?"":"hidden"}>
              ${cn}
              <span data-role="ferr-text">${o(J)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${_e?"disabled":""}>
              ${_e?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${k?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const $e=dn(m.targetValue),st=f.email||(f.phone?kl(f.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${k?`该开通链接面向 <b>${o($e)}</b> 开通${o(m.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o($e)}</b> 加入${o(m.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(f.displayName)}${st?` ｜ ${o(st)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o($e)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(m.accountExists){const $e=k?`<b>${o(m.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(m.expiresAt)}</span>`:`${o(m.inviterName||"机构管理员")}邀请你以${o(m.roleLabel||"成员")}身份加入<b>${o(m.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(m.expiresAt)}</span>`;return{title:`${V} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${V}</h1>
          <p class="au-lead">${$e}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(m.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(m.roleLabel||(k?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(me)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${k?"登录并开通":"登录并加入"}</span></button>
        `}}const De=k?`<b>${o(m.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(m.expiresAt)}</span>`:`${o(m.inviterName||"机构管理员")}邀请你以${o(m.roleLabel||"成员")}身份加入<b>${o(m.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(m.expiresAt)}</span>`,Ze=k?"完成开通":"注册并加入",it=Va(m),yt=k?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${wl}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${m.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(me)}</span>
            </div>
            ${m.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${m.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${o(m.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${de}</span>
            <span class="au-lab-status">${wl}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(me)}</span>
          </div>
        </div>`,lt=it?(()=>{const $e=it==="phone",st=$e?"手机号码":"电子邮箱",et=$e?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",kt=$e?"短信验证码":"邮件验证码",Ct=$e?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${_.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${st}</label>
                  ${oo("au-iv-sec-info",`${st}说明`,[et])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${$e?"tel":"email"}" inputmode="${$e?"tel":"email"}" autocomplete="${$e?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(z)}" aria-invalid="${_.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${H>0?"disabled":""}>
                  ${H>0?`${H} 秒后重发`:ve?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(_.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ve?`验证码已发送至 ${o(ve)}`:""}</p>
            </div>

            <div class="au-field ${_.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${kt}</label>
                <span data-role="iv-novcode-wrap" ${ve?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${Ct}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(U)}" aria-invalid="${_.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(_.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${V} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${V}</h1>
        <p class="au-lead">${De}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${_e?"disabled":""}>
            ${yt}

            <div class="au-field ${_.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(ne)}" aria-invalid="${_.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(_.iv_name??"")}</p>
            </div>

            ${lt}

            <div class="au-field ${_.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${oo("au-iv-pwd-info","设置密码说明",qi)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${he?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ne)}" aria-invalid="${_.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${he?"隐藏密码":"显示密码"}">
                  ${he?un:pn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(_.iv_pwd??"")}</p>
            </div>

            ${$t("au-iv_consent","iv_consent",Ce,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${J?"":"hidden"}>
              ${cn}
              <span data-role="ferr-text">${o(J)}</span>
            </div>

            <button type="submit" class="au-primary" ${_e?"disabled":""}>
              ${_e?`<span class="au-spinner" aria-hidden="true"></span><span>${k?"正在开通…":"正在提交…"}</span>`:`<span>${Ze}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Pa(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{ee(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{Z(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!F)return;const lt=`#invite?token=${encodeURIComponent(F.token)}`,$e=F.kind==="owner"?`登录后即可开通${F.organizationName}`:`登录后即可加入${F.organizationName}`;Z(),a.onGoLoginForInvite?a.onGoLoginForInvite(F.targetValue,$e,lt):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!F)return;const lt=`#invite?token=${encodeURIComponent(F.token)}`,st=`请使用 ${dn(F.targetValue)} 登录以${F.kind==="owner"?"开通机构":"接受邀请"}`;Z(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(lt,st):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(_e||!F)){_e=!0,J="",ge();try{const lt=await t.acceptInvitation({token:F.token});if(n)return;Z(),a.onAuthenticated(lt)}catch(lt){if(n)return;_e=!1,J=lt instanceof Error?lt.message:"暂时无法确认加入，请稍后再试。",ge()}}});const m=e.querySelector('form[data-reg-form="invite"]');if(!m||!F)return;const k=e.querySelector("#au-iv_name"),V=e.querySelector("#au-iv_sec"),de=e.querySelector("#au-iv_seccode"),me=e.querySelector("#au-iv_pwd"),De=e.querySelector("#au-iv_consent"),Ze=F.kind==="owner",it=Ze?"完成开通":"注册并加入",yt=Va(F);k?.addEventListener("input",()=>{ne=k.value,(_.iv_name||J)&&(delete _.iv_name,J="",We("iv_name"),Re())}),V?.addEventListener("input",()=>{if(z=V.value,we+=1,ve||H>0){ve="",M();const lt=e.querySelector("#au-iv_sec-hint");lt&&(lt.textContent="");const $e=e.querySelector('[data-role="iv-novcode-wrap"]');$e&&($e.hidden=!0),rt.close();const st=e.querySelector('[data-act="iv-send-sec"]');st&&(st.disabled=!1,st.textContent="获取验证码")}(_.iv_sec||J)&&(delete _.iv_sec,J="",We("iv_sec"),Re())}),de?.addEventListener("input",()=>{U=de.value.replace(/\D/g,"").slice(0,6),de.value=U,(_.iv_seccode||J)&&(delete _.iv_seccode,J="",We("iv_seccode"),Re())}),me?.addEventListener("input",()=>{Ne=me.value,(_.iv_pwd||J)&&(delete _.iv_pwd,J="",We("iv_pwd"),Re())}),De?.addEventListener("change",()=>{Ce=De.checked,Ce&&_.iv_consent&&(delete _.iv_consent,We("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",lt=>{if(!yt)return;const $e=yt==="phone"?Ja(z):lo(z)?"":"请输入有效的电子邮箱";if($e){_.iv_sec=$e,We("iv_sec"),V?.focus({preventScroll:!0});return}if(!Ce){p=()=>{Ce=!0,De&&(De.checked=!0),delete _.iv_consent,We("iv_consent"),da(yt)},dt("consent_ask",lt.currentTarget);return}da(yt)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",lt=>{he=!he;const $e=lt.currentTarget;if(me){const st=me.selectionStart,et=me.selectionEnd;me.type=he?"text":"password",me.focus({preventScroll:!0}),st!==null&&et!==null&&me.setSelectionRange(st,et)}$e.setAttribute("aria-label",he?"隐藏密码":"显示密码"),$e.innerHTML=he?un:pn}),m.addEventListener("submit",async lt=>{if(lt.preventDefault(),_e||!F)return;if(_={},J="",ne.trim()?Oa(ne.trim())>to&&(_.iv_name=`姓名不超过 ${to} 个字`):_.iv_name="请输入姓名",yt){const et=yt==="phone"?Ja(z):lo(z)?"":"请输入有效的电子邮箱";et&&(_.iv_sec=et),/^\d{6}$/.test(U.trim())||(_.iv_seccode=yt==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const $e=Ai(Ne);$e&&(_.iv_pwd=$e),Ce||(_.iv_consent=bi);const st=yt?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const et of st)We(et);if(Re(),Object.keys(_).length>0){const et=Object.keys(_)[0];e.querySelector(`#au-${et}`)?.focus({preventScroll:!0});return}_e=!0,ht(Ze?"正在开通…":"正在提交…",it);try{const et=await t.acceptInvitation({token:F.token,displayName:ne.trim(),password:Ne,consentAcceptedAt:new Date().toISOString(),...yt?{secondaryContact:Rt(z),secondaryVerificationCode:U.trim()}:{}});if(n)return;Z(),a.onAuthenticated(et)}catch(et){if(n)return;_e=!1,J=et instanceof Error?et.message:"暂时无法完成激活，请稍后再试。",ht(Ze?"正在开通…":"正在提交…",it),Re()}})}function Q(m){m.querySelectorAll('[data-act="back-login"]').forEach(k=>{k.addEventListener("click",()=>{Z(),a.onBackToLogin()})})}function Ie(m){return`<div class="au-logo">${jr}</div>${m}`}function ge(){b?.(),b=null,rt.close();let m="";if(r||d){const k=ea();document.title=k.title,m=k.bodyHtml}else if(x){const k=Ta();document.title=k.title,m=k.bodyHtml}else document.title="注册 ｜ PACOM Station",m=`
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
            <main class="au-group">${Ie(m)}</main>
          </div>
          ${qr()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,Q(e),e.querySelectorAll('[data-act="open-contact"]').forEach(k=>{k.addEventListener("click",V=>{dt("contact",V.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",k=>{!r||!t.withdrawJoinApplication||E||dt("withdraw_confirm",k.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(k=>{k.addEventListener("click",()=>{const V=k.dataset.copyVal??"";V&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(V).catch(()=>{}),k.classList.add("is-copied"),k.setAttribute("aria-label","已复制申请单号"),k.innerHTML=Er,pe!==null&&window.clearTimeout(pe),pe=window.setTimeout(()=>{pe=null,k.classList.remove("is-copied"),k.setAttribute("aria-label","复制申请单号"),k.innerHTML=Do},1800))})}),!r&&!d&&!x?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(k=>{k.addEventListener("click",()=>{const V=k.dataset.tab;V&&Lt(V,!1)}),k.addEventListener("keydown",V=>{const de=Xa.indexOf(s);V.key==="ArrowRight"?(V.preventDefault(),Lt(Xa[(de+1)%Xa.length],!0)):V.key==="ArrowLeft"?(V.preventDefault(),Lt(Xa[(de-1+Xa.length)%Xa.length],!0)):V.key==="Home"?(V.preventDefault(),Lt(Xa[0],!0)):V.key==="End"&&(V.preventDefault(),Lt(Xa[Xa.length-1],!0))})}),Ot(),mo(e)):x&&!h&&Pa(),b=Fr(e)}function re(){const m=e.querySelector("main.au-group");if(!m)return;const k=Ta();document.title=k.title,m.innerHTML=Ie(k.bodyHtml),Q(m),h||Pa()}async function ee(m=!1){if(!(n||h)){h=!0,F=null,g=null,m?re():ge();try{const k=await t.getInvitationPreview(j);if(n)return;Bp(k,j)?(F=k,ne=k.prefillName??""):g="temporary"}catch(k){if(n)return;if(!t.authCapabilities.has("invitation"))g="unavailable";else{const V=k&&typeof k=="object"&&"status"in k?k.status:void 0,de=k&&typeof k=="object"&&"code"in k?k.code:void 0;g=V===410||V===404&&de==="NOT_FOUND"?"invalid":"temporary"}}if(h=!1,re(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!f&&F?.status==="pending"&&!F.accountExists){const k=Va(F),V=ne.trim()?k?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(V)?.focus({preventScroll:!0})}else if(m){const k=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");k?.tagName==="H1"&&(k.tabIndex=-1),k?.focus({preventScroll:!0})}}}}x&&j&&!r&&!d?ee():(ge(),!x&&!r&&!d&&Fe.replace(/\D/g,"").length===9&&(Vt(Fe),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function Yp(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Xp(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{ks as A,Sc as F,yc as P,hc as a,tn as b,Hp as c,Wp as d,Gp as e,Zp as f,Vp as g,rn as h,Yp as i,Le as j,Np as k,wc as l,Kp as m,ul as n,Xp as p,or as r,ya as s,Up as u,na as w};
