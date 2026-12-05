import{P as fr,m as Sl,R as Co,n as On,k as go,l as kc,a as Hi,r as Ic,v as jc,o as Ec,p as Lc,q as Cc,s as qc,B as Qt,t as Ac,M as Do,z as Mc,h as ji,c as Fc,g as _c}from"./contracts-q6v24Htv.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();function pn(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function gr(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Ia(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function Ma(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function Wi(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(Ma(a,e,t).map($=>$.id)),p=n.filter($=>$.floorId===e&&(!l||i.has($.deviceId))),f=new Set(p.map($=>$.id));return{alarms:p,orders:s.filter($=>$.floorId===e&&(!l||($.deviceId?i.has($.deviceId):!!($.alarmId&&f.has($.alarmId)))))}}function Dc(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function Oa(e,t){const a=e.projects.filter($=>t.allowedProjectIds.includes($.id)),n=new Set(a.map($=>$.id)),s=e.buildings.filter($=>n.has($.projectId)&&t.allowedBuildingIds.includes($.id)),l=new Set(s.map($=>$.id)),i=e.floors.filter($=>l.has($.buildingId)&&t.allowedFloorIds.includes($.id)),p=new Set(i.map($=>$.id)),f=e.zones.filter($=>p.has($.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes($.id)));return{projects:a,buildings:s,floors:i,zones:f,...e.projectSpaces?{projectSpaces:Dc(e,t)}:{}}}const Cs={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Pc="密码登录尚未接通。",Tc=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Rc(e){const t=Tc.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Bc=new Set(fr.filter(e=>e!=="password-username"));function du(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Bc;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(fr.filter(n=>a.has(n)))}let Ei;function pu(e){Ei=e}const oa={get persistent(){return Ei?.persistent??globalThis.localStorage},get tab(){return Ei?.tab??globalThis.sessionStorage}};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function di(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const Po=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Oo(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function Li(e,t){const a=Po(e.names.at(-1));if(a===t)return!0;const n=Oo(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Oo(a))}function zc(e,t){const a=e.names.slice(0,-1).map(Po);function n(l){let i=t;for(const p of l){if(!i.startsWith(p))return!1;i=i.slice(p.length).replace(/^\//,"")}return Li(e,i)}function s(l){let i=t;for(const p of[...l].reverse()){if(!i.endsWith(p))return!1;i=i.slice(0,-p.length).replace(/\/$/,"")}return Li(e,i)}return a.some((l,i)=>{const p=a.slice(i);return n(p)||s(p)})}function Oc(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Oo(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function Nc(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter($=>Li($,n));if(s.length)return s;const l=e.filter($=>zc($,n));if(l.length)return l;const i=a.join(""),p=$=>Po($.names.at(-1)),f=e.some($=>$.level==="floor")?Oc(a):[];return e.filter($=>{const r=p($),c=$.names.slice(0,-1).map(Po),h=c.join("");function k(S){const w=S.indexOf(c[0]??""),v=c[1];return w>=0&&v?S.every((m,M)=>M===w||(/^\d+$/.test(m)?v===m:v.includes(m))):S.every(m=>/^\d+$/.test(m)?c.includes(m):h.includes(m))}if(a.includes(r)&&k(a.filter(S=>S!==r)))return!0;if(f.length){if($.level==="floor")return f.some(S=>($.floorNumber===S.number||Oo(r)===S.number)&&k(S.parents));if(Oo(i)!==void 0)return!1}const b=Po($.place??"");return r.includes(i)||b&&b.includes(i)?!0:a.length>1&&a.some(S=>r.includes(S)||b.includes(S))&&a.every(S=>r.includes(S)||h.includes(S)||b.includes(S))})}const Uc={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Hc(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function je(e,t=16,a=""){const n=Hc(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Uc[e]}</svg>`}const Rs="pacom.web.spaceScope.v1";function Wc(){try{if(oa.tab){const e=oa.tab.getItem(Rs);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let qs;function nn(){return qs??=Wc()}function $a(e){qs=e;try{oa.tab&&oa.tab.setItem(Rs,JSON.stringify(e))}catch{}return qs}function Vc(){try{return!!oa.tab.getItem(Rs)}catch{return!1}}function xl(){qs={level:"all-projects"};try{oa.tab&&oa.tab.removeItem(Rs)}catch{}}function Vi(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ra(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Zc(e){const t=Oa(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(w=>({key:"project:"+w.id,names:[w.name],level:"project",place:[w.province,w.city,w.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(w=>[w.id,w.name])),l=new Map(t.buildings.map(w=>[w.id,{key:["building",w.projectId,w.id].join(":"),names:[s.get(w.projectId),w.name],parent:"project:"+w.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),p=a==="floor"?[...t.floors].sort((w,v)=>+(v.kind==="roof")-+(w.kind==="roof")||Number(di(v))-Number(di(w))).map(w=>{const v=l.get(w.buildingId);return{key:"floor:"+v.key.slice(9)+":"+w.id,names:[...v.names,w.name],parent:v.key,level:"floor",floorNumber:di(w),alarm:i.has(w.id)}}):[],f={key:"all",level:"all",names:["全部项目"]},$=[],r=new Map;if(e.includeProjectSpaces&&a!=="project")for(const w of t.projectSpaces??[]){const v="space:"+w.id,m=[s.get(w.projectId),w.name];$.push({key:v,names:m,parent:"project:"+w.projectId,level:"building"}),r.set(v,{projectId:w.projectId,id:w.id});for(const M of w.kind==="shared-underground"?w.floors:[]){const u="space-floor:"+M.id;$.push({key:u,names:[...m,M.name],parent:v,level:"floor",floorNumber:String(M.level)}),r.set(u,{projectId:w.projectId,id:w.id,floorId:M.id})}}const c=[f,...n,...a==="project"?[]:l.values(),...p,...$],h=new Map(c.map(w=>[w.key,w])),k=new Map;for(const w of c){if(!w.parent)continue;const v=k.get(w.parent);v?v.push(w):k.set(w.parent,[w])}const b=e.scope??nn();let S=ra(b);return a==="project"&&b.level!=="all-projects"&&(S="project:"+b.projectId),a==="building"&&b.level==="floor"&&(S=["building",b.projectId,b.buildingId].join(":")),{choices:c,byKey:h,children:k,spaceTargets:r,roots:[f,...n],selected:h.get(S)??f,granularity:a,projectCount:n.length}}function pi({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function vr(e,t){const a=c=>c.names.at(-1);function n(c,h=""){const k=c.key===e.selected.key,b=e.children.has(c.key),S=c.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",w=b?`<span class="pacom-space-chevron" aria-hidden="true">${je("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${k?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(c.key)}" aria-current="${k}" tabindex="-1"${b?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(c))}${S}</span>${h?"<small>"+o(h)+"</small>":""}</span>${w}
    </button></div>`}function s(c,h,k){const b=k?o(a(k)):"项目",S=c==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回楼宇列表">${je("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${c}" data-pane-path="${o(k?.key??"root")}" ${t.column===c?"data-shown":""}>
      <div class="pacom-space-pop-label">${S}<span role="heading" aria-level="2">${b}</span></div>${h.map(w=>n(w)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let p,f=!0;if(t.query.trim()){const c=Nc(e.choices,t.query),h={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},k=c[0]?.level,b=c.length&&c.every(v=>e.spaceTargets.has(v.key)&&v.level==="building")?"项目直属空间":k&&c.every(v=>v.level===k)?h[k]:"搜索结果",S=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";p=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${c.length?b+" "+c.length:S}</div>
      ${c.map(v=>n(v,v.names.slice(0,-1).join(" / ")||(v.place&&!a(v).includes(t.query.trim())?v.place:""))).join("")}</div>`;const w=e.byKey.get(t.searchRoot??"");if(!w)return p;f=w.level==="project"}else p=s("project",e.roots);if(!l||!e.children.has(l.key))return p;const $=f?s("building",e.children.get(l.key),l):"",r=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return p+$+r}function Gc(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((p,f)=>f<n.length-1?`<span class="pacom-path-muted">${o(p)}</span>`:o(p)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${je("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${je("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${je("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${vr(t,a)}</div></div>`:""}
    </div>`}function ho(){let e,t,a=!1,n=!1,s=!1,l=!1,i,p,f=null,$="",r;const c=new Map;let h,k=!1,b;function S(w){w?.querySelectorAll("[data-pane-path]").forEach(v=>{v.getClientRects().length&&c.set(v.dataset.panePath,v.scrollTop)})}return{deferWhileComposing(w){return!k||!p?.isConnected?!1:(b=w,!0)},render(w){h?.abort(),i=void 0,k=!1,b=void 0;const v=typeof document>"u"?null:document.activeElement,m=a&&w.isOpen?p:void 0;f&&v===f&&!w.isOpen&&(n=!0),m?S(m):c.clear();const M=m?.querySelector("[data-search-results]")?.scrollTop??0;if(c.set("results",M),$="",v&&m?.contains(v)){const u=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(Y=>v.hasAttribute(Y));$=u?"["+u+'="'+CSS.escape(v.getAttribute(u)??"")+'"]':"[data-global-space-search]"}return p=void 0,r=a&&w.isOpen&&typeof HTMLInputElement<"u"&&v instanceof HTMLInputElement&&v.hasAttribute("data-global-space-search")?[v.selectionStart??0,v.selectionEnd??0]:void 0,e=Zc(w),!a||!w.isOpen?t=pi(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...pi(e),query:t.query}),a=w.isOpen,Gc(w,e,t)},bind(w,v){const m=w.querySelector("button.pacom-path-trigger");f=m,n&&m&&(m.focus({preventScroll:!0}),n=!1),m?.addEventListener("pointerdown",P=>{l=P.pointerType==="mouse"}),m?.addEventListener("click",P=>{P.stopPropagation(),s=P.detail===0,v.onToggle()});function M(P){v.onPick($a(Vi(P.key)))}const u=w.querySelector('[data-role="global-space-pop"]');if(w.querySelectorAll("[data-global-space-pick]").forEach(P=>{u?.contains(P)||P.addEventListener("click",F=>{F.stopPropagation();const ne=e.byKey.get(P.dataset.globalSpacePick);ne&&(i?.(!1),M(ne))})}),!a||!m)return;const Y=u?.querySelector("[data-global-space-search]"),z=u?.querySelector(".pacom-space-pop-cols");if(!u||!Y||!z)return;p=u,u.toggleAttribute("data-keyboard-focus",s),h=new AbortController;const{signal:U}=h;function se(){k=!1;const P=b;b=void 0,P&&queueMicrotask(()=>{w.isConnected&&P()})}function B(P=!1){U.aborted||(h?.abort(),i=void 0,a=!1,p=void 0,v.onDismiss(),se(),u.remove(),m.setAttribute("aria-expanded","false"),P&&m.focus({preventScroll:!0}))}i=B,u.addEventListener("pointerdown",()=>{s=!1,u.removeAttribute("data-keyboard-focus")});const le=u.querySelector("[data-clear-space-search]"),ye=e.children.size?e.granularity==="floor"&&e.choices.some(P=>P.level==="floor")?3:2:1,Be=window.matchMedia("(any-hover: hover)");function ve(){const P=m.getBoundingClientRect(),F=window.visualViewport,ne=F?.width??innerWidth,Se=F?.height??innerHeight,Ae=F?.offsetLeft??0,Xe=F?.offsetTop??0;if(P.bottom<=Xe||P.top>=Xe+Se||P.right<=Ae||P.left>=Ae+ne){B();return}const A=Math.max(0,ne-16),J=z.children.length,Q=A<520,me=Math.min(A,!Q&&ye>1?520:400),oe=Math.max(Ae+8,Math.min(P.left,Ae+ne-8-me)),be=Math.min(Ae+ne-8-oe,400+(ye-1)*240),O=ye>1?Math.min(240,Math.max(140,(be-400)/(ye-1))):0,C=Math.min(400,be-O*(ye-1)),re=Q?me:C+O*(J-1),_=Xe+Se-P.bottom-14,ae=P.top-Xe-14,De=_<220&&ae>_;u.toggleAttribute("data-narrow",Q),u.toggleAttribute("data-stacked",Q&&(Be.matches||l)),u.toggleAttribute("data-up",De),z.dataset.columns=String(J),z.style.setProperty("--pacom-picker-first",C+"px"),z.style.setProperty("--pacom-picker-child",O+"px"),z.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((De?ae:_)-Y.parentElement.offsetHeight)/ye))+"px"),u.style.width=re+"px",u.style.maxHeight=Math.max(0,De?ae:_)+"px";const it=(!F||F.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");u.style.left=it?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${me+8}px))`:oe+"px",u.style.top=(De?P.top-6-u.offsetHeight:P.bottom+6)+"px";const Ke=new Set(Array.from(z.children).filter(at=>at.getClientRects().length).map(at=>at.dataset.panePath));z.querySelectorAll("[aria-expanded]").forEach(at=>{at.setAttribute("aria-expanded",String(Ke.has(at.dataset.globalSpacePick)))})}function Fe(P=z){return[...P.querySelectorAll(".pacom-space-pop-item")].filter(F=>F.getClientRects().length)}function Pe(P,F=!1,ne=!0){if(!P||(z.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(A=>{A.tabIndex=-1}),P.tabIndex=0,F&&P.focus({preventScroll:!0}),!ne))return;const Se=P.closest(".pacom-space-pop-col"),Ae=P.getBoundingClientRect(),Xe=Se.getBoundingClientRect();Ae.top<Xe.top?Se.scrollTop+=Ae.top-Xe.top:Ae.bottom>Xe.bottom&&(Se.scrollTop+=Ae.bottom-Xe.bottom)}function Ce(){for(const P of z.querySelectorAll(".pacom-space-pop-col")){const F=c.get(P.dataset.panePath??"results");F!==void 0&&(P.scrollTop=F)}}function Te(P=!1,F){S(u);const ne=document.activeElement,Se=ne?.closest("[data-global-space-pick]"),Ae=z.contains(ne),Xe=document.createElement("template");Xe.innerHTML=vr(e,t);const A=Array.from(Xe.content.children);for(const[oe,be]of A.entries()){const O=z.children[oe];O?O.dataset.panePath!==be.dataset.panePath||O.dataset.query!==be.dataset.query?O.replaceWith(be):O.toggleAttribute("data-shown",be.hasAttribute("data-shown")):z.append(be)}for(;z.children.length>A.length;)z.lastElementChild.remove();for(const oe of z.querySelectorAll("[data-global-space-pick]")){const be=oe.dataset.globalSpacePick===e.selected.key;oe.setAttribute("aria-current",String(be)),oe.closest(".pacom-space-choice").classList.toggle("is-active",be)}le.hidden=!t.query,ve(),Ce();const J=Fe(),Q=F&&J.find(oe=>oe.dataset.globalSpacePick===F)||P&&J.find(oe=>oe.closest("[data-shown]"))||J.find(oe=>oe===Se)||J.find(oe=>oe.getAttribute("aria-current")==="true")||J[0],me=P||Ae&&!z.contains(document.activeElement);Pe(Q,me,me)}function qe(P,F,ne){const Se=e.children.has(P.key);if(!Se&&ne!=="hover")return;const Ae=!!F.closest("[data-search-results]"),Xe=ne==="confirm"?void 0:Ae?Se?P.key:void 0:t.searchRoot;let A=t.project,J=t.building,Q=t.column;if(P.level==="project"||P.level==="all")A=Se?P.key:"",(ne!=="hover"||A!==t.project||Xe!==t.searchRoot)&&(J="",Q=Se?"building":"project");else if(P.level==="building")A=P.parent,J=Se?P.key:"",Q=Se?"floor":"building";else if(Ae&&ne==="hover")A="",J="",Q="project";else return;ne==="hover"&&A===t.project&&J===t.building&&Q===t.column&&Xe===t.searchRoot||(ne==="confirm"&&(Y.value=t.query=""),Object.assign(t,{project:A,building:J,column:Q,searchRoot:Xe}),Te(ne!=="hover",ne==="confirm"?P.key:void 0))}function L(P){const F=e.byKey.get(P.dataset.globalSpacePick);if(!F)return;const ne=e.spaceTargets.get(F.key);if(ne){!ne.floorId&&e.children.has(F.key)?qe(F,P,"confirm"):(B(!0),v.onProjectSpace?.(ne.id,ne.floorId));return}if(e.children.has(F.key)){const Se=e.selected.key!==F.key||ra(nn())!==F.key;e.selected=F,qe(F,P,"confirm"),Se&&M(F)}else n=!0,B(!0),M(F)}function R(P){const F=P==="project"?t.project:t.building;F===t.searchRoot&&(t.searchRoot=void 0),t.column=P,t.building="",P==="project"&&(t.project=""),Te(!0,F)}let H,V;function xe(){clearTimeout(V),H=void 0}u.addEventListener("pointermove",P=>{if(P.pointerType!=="mouse"||P.buttons||k)return;l||(l=!0,!Be.matches&&u.hasAttribute("data-narrow")&&ve());const F=P.target.closest("[data-global-space-pick]")??void 0;F!==H&&(xe(),F&&(H=F,V=setTimeout(()=>{const ne=e.byKey.get(F.dataset.globalSpacePick);!U.aborted&&F.isConnected&&F.matches(":hover")&&ne&&qe(ne,F,"hover")},120)))}),u.addEventListener("pointerleave",xe),u.addEventListener("pointerdown",xe),U.addEventListener("abort",xe,{once:!0}),u.showPopover?.(),ve();const Le=Fe();if(Pe(Le.find(P=>P.getAttribute("aria-current")==="true")??Le[0]),Ce(),$){const P=u.querySelector($);P?.matches(".pacom-space-pop-item")&&P.getClientRects().length?Pe(P,!0):(P?.getClientRects().length?P:Y).focus({preventScroll:!0})}r&&Y.setSelectionRange(...r);function K(){!k&&t.query!==Y.value&&(xe(),t={...pi(e),query:Y.value},Te())}Y.addEventListener("compositionstart",()=>{k=!0}),Y.addEventListener("compositionend",()=>{se(),K()}),Y.addEventListener("input",K),u.addEventListener("click",P=>{P.stopPropagation();const F=P.target.closest("button");if(!F)return;if(F.hasAttribute("data-close-space"))return B(!0);if(F.hasAttribute("data-clear-space-search")){Y.value="",K(),Y.focus();return}const ne=F.dataset.spaceBack;if(ne==="project"||ne==="building")return R(ne);F.hasAttribute("data-global-space-pick")&&L(F)}),u.addEventListener("keydown",P=>{if(xe(),P.isComposing||k||P.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(P.key)&&(s=!0,u.setAttribute("data-keyboard-focus","")),P.key==="Escape"||P.key==="Tab"&&P.shiftKey&&P.target===Y){P.preventDefault(),P.stopPropagation(),B(!0);return}const F=P.target;if(F===Y){if(P.key==="Enter"&&t.query.trim()){const Q=Fe(z.querySelector("[data-search-results]")??z);Q.length===1&&(P.preventDefault(),L(Q[0]));return}if(P.key!=="ArrowDown"&&P.key!=="ArrowUp")return}const ne=F.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),Se=F.closest(".pacom-space-pop-col");if(P.key==="ArrowRight"&&ne){const Q=e.byKey.get(ne.dataset.globalSpacePick);Q&&e.children.has(Q.key)&&(P.preventDefault(),qe(Q,ne,"right"));return}if(P.key==="ArrowLeft"&&Se&&!Se.hasAttribute("data-search-results")){const Q=Se.dataset.spaceColumn==="floor"?"building":Se.dataset.spaceColumn==="building"?"project":void 0;Q&&(P.preventDefault(),R(Q));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(P.key))return;const Ae=Fe(Se??z);if(!Ae.length)return;P.preventDefault();const Xe=ne?Ae.indexOf(ne):-1,A=Ae.length-1,J=P.key==="Home"?0:P.key==="End"?A:P.key==="ArrowDown"?Math.min(A,Xe+1):Xe<0?A:Math.max(0,Xe-1);Pe(Ae[J],!0)});const ce=P=>{P.target instanceof Node&&!u.contains(P.target)&&!m.contains(P.target)&&B()};document.addEventListener("focusin",ce,{signal:U}),document.addEventListener("pointerdown",ce,{capture:!0,signal:U});const ue=()=>{if(ve(),!U.aborted&&!Fe().some(P=>P.tabIndex===0)){const P=Fe();Pe(P.find(F=>F.getAttribute("aria-current")==="true")??P[0],!!z.contains(document.activeElement))}};window.addEventListener("resize",ue,{signal:U}),document.addEventListener("transitionend",P=>{!u.contains(P.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(P.propertyName)&&ue()},{capture:!0,signal:U}),window.visualViewport?.addEventListener("resize",ue,{signal:U}),window.visualViewport?.addEventListener("scroll",ve,{signal:U}),document.addEventListener("scroll",P=>{u.contains(P.target)||ve()},{capture:!0,signal:U});const he=new IntersectionObserver(P=>{P.some(F=>!F.isIntersecting)&&B()});he.observe(m);const ke=new MutationObserver(()=>{u.isConnected||h?.abort()});ke.observe(w.ownerDocument.body,{childList:!0,subtree:!0}),U.addEventListener("abort",()=>{ke.disconnect(),he.disconnect()},{once:!0})}}}function Kc(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,p)=>{const f=t.get(i);if(f&&f.expiresAt>Date.now())return f.promise;const $={promise:p(),expiresAt:1/0};return t.set(i,$),$.promise.then(()=>{$.expiresAt=Date.now()+a},()=>{t.get(i)===$&&t.delete(i)}),$.promise};return{adapter:new Proxy(e,{get(i,p,f){if(p==="subscribeFloorEvents")return(r,c,h,k)=>i.subscribeFloorEvents(r,b=>((b.type==="telemetry.updated"||b.type==="device.connectivity")&&t.delete(`getFloorDevices:${r}`),b.type==="alarm.changed"&&(t.delete(`listAlarms:${r}`),t.delete(`listWorkOrders:${r}`)),c(b)),()=>{t.delete(`getFloorDevices:${r}`),t.delete(`listAlarms:${r}`),t.delete(`listWorkOrders:${r}`),h?.()},k);if(p==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(p==="getFloorDevices")return r=>s(`getFloorDevices:${r}`,()=>i.getFloorDevices(r));if(p==="listAlarms")return r=>s(`listAlarms:${r}`,()=>i.listAlarms(r));if(p==="listWorkOrders")return r=>s(`listWorkOrders:${r}`,()=>i.listWorkOrders(r));const $=Reflect.get(i,p,f);if(typeof $=="function"){const r=String(p),c=r.startsWith("get")||r.startsWith("list")||r.startsWith("subscribe")||r.startsWith("preview");return(...h)=>{c||n();const k=$.apply(i,h);return!c&&k instanceof Promise?k.finally(n):k}}return $}}),clear:n}}const No=new WeakMap;function As(e,t){const a=document.activeElement,n=a&&No.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function br(e){const t=No.get(e);No.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Yc(e){if(e){e.addEventListener("pointerdown",()=>{No.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>br(e),0)})}}function Qa(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,No.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,br(e),s(l)}),e.addEventListener("input",s)}const hr=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",Xc=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],kl=365,Jc=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function yr(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function Ms(e){return e.id||JSON.stringify(e.dataset)}function Zi(e){const t=new Map;for(const a of e.querySelectorAll(hr)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:Ms(s.parentElement),bounds:yr(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?Ms(l):void 0,scrollLeft:a.scrollLeft})}return t}function vo(e,t=Zi(e)){for(const a of e.querySelectorAll(hr)){const n=a.querySelector(Jc);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(k=>Ms(k)===s.focused)?.focus({preventScroll:!0})),!s||s.button===Ms(n))continue;l.getAnimations?.().forEach(h=>h.cancel());const i=s.bounds,p=yr(l,a);if(!i.width||!p.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const f=i.x-p.x,$=i.y-p.y,r=p.width-i.width-f,c=p.height-i.height-$;l.animate(Xc.map(([h,k])=>({offset:h/kl,left:f*(1-k)+"px",right:r*(1-k)+"px",top:$*(1-k)+"px",bottom:c*(1-k)+"px"})),{duration:kl,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),p=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:p})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Il=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function jl(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Qc(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(Il))(s.scrollLeft||s.scrollTop)&&n.set(jl(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Il)){const i=n.get(jl(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Aa={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Na(e,t,a){const n=Aa[t],s=JSON.stringify(a.scrollContext??[]),l=Qc(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Zi(e):new Map,p=document.activeElement,f=p?.closest('[role="tablist"]'),$=f&&e.contains(f)?{label:f.getAttribute("aria-label"),index:[...f.querySelectorAll($r)].indexOf(p)}:void 0,r=p?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(p),c=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const h=e.querySelector(`#${t}-content`);h&&(h.dataset.scrollKey=s,l?.(h)),ed(e,$),vo(e,i);const k=e.querySelector(".pacom-unified-rail"),b=k?.querySelector('[aria-current="true"]');k?.addEventListener("focusin",S=>{S.target instanceof HTMLElement&&Fs(k,S.target,!0)}),k&&b&&(r&&b.focus({preventScroll:!0}),Fs(k,b,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function Fs(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),p=a?parseFloat(getComputedStyle(e).paddingLeft):0,f=($,r,c,h)=>$<c?$-c:Math.max(0,r-h);if(n){const $=l.left+e.clientLeft;e.scrollLeft+=f(i.left,i.right,$+p,$+e.clientWidth-p)}if(s){const $=l.top+e.clientTop;e.scrollTop+=f(i.top,i.bottom,$+p,$+e.clientHeight-p)}}const $r='button[role="tab"]:not(:disabled)';function ed(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll($r)],s=f=>n.forEach($=>{$.tabIndex=$===f?0:-1}),l=n.find(f=>f.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),p=i&&n[t.index]||l;s(p),p&&(i&&p.focus({preventScroll:!0}),Fs(a,p)),a.addEventListener("focusout",f=>{(!(f.relatedTarget instanceof Node)||!a.contains(f.relatedTarget))&&s(n.find($=>$.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",f=>{const $=n.indexOf(f.target);if($<0||f.altKey||f.ctrlKey||f.metaKey)return;let r;switch(f.key){case"ArrowLeft":r=($+n.length-1)%n.length;break;case"ArrowRight":r=($+1)%n.length;break;case"Home":r=0;break;case"End":r=n.length-1;break;default:return}f.preventDefault(),s(n[r]);const c=n[r];c&&(c.focus({preventScroll:!0}),Fs(a,c))})}}const ui=["org_admin","project_admin","operator","space_user"],td=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function vt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function mi(e){return e?e.slice(0,16).replace("T"," "):"—"}function ms(e){return e==="deployment"?"系统部署":"运行设置"}async function ad(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,p=a.scope.canViewAuditLogs,f=i||a.role==="operator",$=a.scope.deploymentAccess==="project-directory",r=!$&&a.role!=="space_user";let c="profile";const h=t.mode==="live";let k=[],b=[],S=[],w={state:"loaded"},v={state:"loaded"},m={state:"loaded"};function M(ke,P){const{status:F,detail:ne}=Ia(ke);return F==="forbidden"?{state:"forbidden",message:`无权查看${P}（403）`}:{state:"error",message:`${P}加载失败：${ne}`}}let u="",Y="all",z="all",U="all",se=!1,B=!1,le="",ye=a.displayName,Be=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",ve=h?"":"138-0013-8072",Fe="",Pe="";const Ce={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Te(ke){const[P,F,ne,Se]=await Promise.allSettled([ke?t.getSession():Promise.resolve(null),r?t.listOrgMembers():Promise.resolve([]),f?t.listOverrides():Promise.resolve([]),p?t.listAuditLogs():Promise.resolve([])]);F.status==="fulfilled"?(k=F.value,w={state:"loaded"}):(k=[],w=M(F.reason,"成员列表")),ne.status==="fulfilled"?(b=ne.value,v={state:"loaded"}):(b=[],v=M(ne.reason,"限时提权记录")),Se.status==="fulfilled"?(S=Se.value,m={state:"loaded"}):(S=[],m=M(Se.reason,"审计日志")),ke&&P.status==="fulfilled"&&P.value&&(a=P.value,n(P.value))}async function qe(){await Te(!0),ue()}await Te(!1);function L(){const ke=["profile"];return r&&ke.push("members","roles"),f&&ke.push("overrides"),p&&ke.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${ke.map(P=>{const F=Ce[P],ne=P==="overrides"?b.filter(Se=>Se.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${c===P}" data-anav="${P}">
                  ${je(F.icon,16)}
                  <span>${F.label}</span>
                  ${ne>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${ne}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function R(){return c==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':c==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':c==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function H(){const ke=a.scope.activeOverrides.filter(F=>F.status==="active"),P=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${vt(a.roleLabel)}</span>
        </div>
        ${h?`<div class="pacom-settings-card" data-role="profile-readonly">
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
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${vt(Be)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${vt(ve)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${vt(P)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${vt($?"按云平台授权查看项目和空间目录。":Sl[a.role])}</span>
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
              ${$?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${ke.length>0?ke.map(F=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${vt(ms(F.module))}（${F.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${vt(F.approvedBy)} ｜ 到期时间：${vt(mi(F.expiresAt))} ｜ 事由：${vt(F.reason)}</span>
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
    `}function V(){if(w.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${vt(w.message??"成员列表加载失败")}</div>`;const ke=u.trim().toLowerCase(),P=k.filter(F=>Y!=="all"&&F.role!==Y?!1:ke?`${F.displayName} ${F.email} ${F.roleLabel} ${F.scopeSummary}`.toLowerCase().includes(ke):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${vt(u)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${Y==="all"?"selected":""}>全部角色（${k.length}）</option>
            ${ui.map(F=>`<option value="${F}" ${Y===F?"selected":""}>${vt(Co[F])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${P.length} / ${k.length} 人</span>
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
              ${P.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':P.map(F=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${vt(F.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${vt(F.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${vt(F.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${F.role==="org_admin"||F.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${vt(F.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${vt(F.scopeSummary)}</span></td>
                          <td>
                            <span class="pacom-badge ${F.status==="active"?"pacom-badge--online":"pacom-badge--neutral"}">
                              ${F.status==="active"?"正常":F.status==="invited"?"邀请中":"已停用"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function xe(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${ui.map(ke=>{const P=w.state==="loaded"?k.filter(F=>F.role===ke).length+" 人":w.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${vt(Co[ke])}</span>
                  <span class="pacom-setting-desc">${vt(Sl[ke])}</span>
                </div>
                <span class="pacom-badge pacom-badge--neutral">${P}</span>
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
                ${td.map(ke=>`
                  <tr>
                    <td><strong style="font-weight:450;">${vt(ke.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${ke.org_admin.tone}">${vt(ke.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${ke.project_admin.tone}">${vt(ke.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${ke.operator.tone}">${vt(ke.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${ke.space_user.tone}">${vt(ke.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Le(){return v.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${vt(v.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${b.filter(P=>P.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${b.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:b.map(P=>`
                          <tr>
                            <td><strong style="font-weight:450;">${vt(P.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${vt(ms(P.module))}</span></td>
                            <td>
                              <div>${P.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${vt(mi(P.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${vt(P.approvedBy)}</div>
                              <div class="pacom-row-sub">${vt(P.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${P.status==="active"?"pacom-badge--online":P.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${P.status==="active"?"生效中":P.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${P.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${vt(P.id)}">提前收回</button>`:`<span class="pacom-row-sub">${P.revokedBy?`${vt(P.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function K(){if(m.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${vt(m.message??"审计日志加载失败")}</div>`;const ke=S.filter(P=>{if(z==="success"&&P.result!=="success"||z==="denied"&&P.result==="success")return!1;if(U!=="all"){const F=`${P.action} ${P.target}`.toLowerCase();if(U==="control"&&!F.includes("control")&&!F.includes("scene")||U==="alarm"&&!F.includes("alarm")&&!F.includes("work")||U==="deploy"&&!F.includes("deploy")&&!F.includes("plan")&&!F.includes("hardware")&&!F.includes("project")&&!F.includes("building")&&!F.includes("floor")&&!F.includes("zone")||U==="settings"&&!F.includes("settings")||U==="override"&&!F.includes("override"))return!1}return!0});return`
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
            <button type="button" class="pacom-tab" role="tab" aria-selected="${z==="all"}" data-audit-filter="all">全部（${S.length}）</button>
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
              ${ke.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':ke.map(P=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${vt(P.action)}</div>
                            ${P.detail?`<div class="pacom-row-sub">${vt(P.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${vt(P.target)}</code></td>
                          <td>
                            <div>${vt(P.actor)}</div>
                            <div class="pacom-row-sub">${vt(Co[P.role]??P.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${vt(mi(P.at))}</span></td>
                          <td style="text-align:right;">
                            <span class="pacom-badge ${P.result==="success"?"pacom-badge--online":"pacom-badge--critical"}">
                              ${P.result==="success"?"成功":"已拦截"}
                            </span>
                          </td>
                        </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `}function ce(){const ke=[];if(se&&l){const P=a.role==="org_admin"?ui:["project_admin","operator","space_user"];ke.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${le?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${vt(le)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${P.map(F=>`<option value="${F}" ${F==="space_user"?"selected":""}>${vt(Co[F])}</option>`).join("")}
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
        </div>`)}if(B&&i){const P=k.filter(F=>F.role==="operator");ke.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${le?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${vt(le)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${P.length===0?'<option value="">暂无运营人员</option>':P.map(F=>`<option value="${vt(F.userId)}">${vt(F.displayName)}（${vt(F.email)}）</option>`).join("")}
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
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${P.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return ke.join("")}function ue(){const ke=Ce[c],P=R();Na(e,"account",{scrollContext:[c],menu:L(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${vt(a.roleLabel)}</span>`,dialogs:ce(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${P?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${ke.label}</h2>
                  <p class="pacom-unified-subtitle">${ke.subtitle}</p>
                </div>
                ${P?`<div class="pacom-unified-head-actions">${P}</div>`:""}
              </div>
              ${Fe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${vt(Fe)}</span></div>`:""}
              ${Pe?`<div class="pacom-alert-banner">${vt(Pe)}</div>`:""}
              ${c==="profile"?H():c==="members"?V():c==="roles"?xe():c==="overrides"?Le():K()}
            </div>
          </div>`}),he()}function he(){e.querySelectorAll("[data-anav]").forEach(P=>{P.addEventListener("click",()=>{c=P.dataset.anav??"profile",Fe="",Pe="",ue()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",P=>{P.preventDefault();const F=new FormData(P.currentTarget);ye=String(F.get("displayName")??"").trim()||a.displayName,Be=String(F.get("jobTitle")??"").trim()||Be,ve=String(F.get("phone")??"").trim()||ve,Fe=`已保存个人资料：${ye}（${Be}）｜ ${ve}`,ue()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{se=!0,B=!1,le="",ue()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{B=!0,se=!1,le="",ue()}),e.querySelectorAll("[data-close-modals]").forEach(P=>{P.addEventListener("click",()=>{se=!1,B=!1,le="",ue()})}),e.querySelectorAll("[data-modal-scrim]").forEach(P=>{P.addEventListener("click",F=>{F.target===P&&(se=!1,B=!1,le="",ue())})});const ke=e.querySelector("[data-member-search]");Qa(ke,P=>{const F=P.currentTarget,ne=F.selectionStart??F.value.length;u=F.value,ue();const Se=e.querySelector("[data-member-search]");Se&&(Se.focus(),Se.setSelectionRange(ne,ne))}),e.querySelector("[data-role-filter]")?.addEventListener("change",P=>{Y=P.currentTarget.value,ue()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async P=>{P.preventDefault(),le="",Pe="";const F=P.currentTarget;if(F.inert)return;const ne=new FormData(F);F.inert=!0;try{const Se=await t.inviteOrgMember(String(ne.get("email")??""),String(ne.get("role")));se=!1,le="",Fe=`已向 ${Se.email} 发送「${Se.roleLabel}」邀请。`,await qe()}catch(Se){if(le=Se instanceof Error?Se.message:String(Se),F.isConnected){const Ae=F.querySelector('[data-role="account-modal-error"]'),Xe=Ae??document.createElement("div");Xe.className="pacom-alert-banner",Xe.setAttribute("role","alert"),Xe.setAttribute("data-role","account-modal-error"),Xe.textContent=le,Ae||F.querySelector(".dep-modal-body")?.prepend(Xe)}}finally{F.inert=!1,le&&F.isConnected&&F.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async P=>{P.preventDefault(),le="",Pe="";const F=P.currentTarget;if(F.inert)return;const ne=new FormData(F);F.inert=!0;try{const Se=await t.grantOverride({targetUserId:String(ne.get("targetUserId")??""),module:String(ne.get("module")??"deployment"),durationHours:Number(ne.get("durationHours")??8),reason:String(ne.get("reason")??"")});B=!1,le="",Fe=`已为「${Se.targetUserName}」开启「${ms(Se.module)}」${Se.durationHours} 小时限时修改权，到期自动收回。`,await qe()}catch(Se){if(le=Se instanceof Error?Se.message:String(Se),F.isConnected){const Ae=F.querySelector('[data-role="account-modal-error"]'),Xe=Ae??document.createElement("div");Xe.className="pacom-alert-banner",Xe.setAttribute("role","alert"),Xe.setAttribute("data-role","account-modal-error"),Xe.textContent=le,Ae||F.querySelector(".dep-modal-body")?.prepend(Xe)}}finally{F.inert=!1,le&&F.isConnected&&F.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(P=>{P.addEventListener("click",async()=>{const F=P.dataset.revokeOverride;if(F){Pe="";try{const ne=await t.revokeOverride(F);Fe=`已提前收回「${ne.targetUserName}」的「${ms(ne.module)}」限时修改权。`,await qe()}catch(ne){Pe=ne instanceof Error?ne.message:String(ne),ue()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(P=>{P.addEventListener("click",()=>{z=P.dataset.auditFilter??"all",ue()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",P=>{U=P.currentTarget.value??"all",ue()})}ue()}function Gi(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function wr(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!Gi(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Sr(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(p=>[p.targetId,p])).size!==t.results.length||t.results.some(p=>!n.includes(p.targetId)||!Number.isFinite(Date.parse(p.recordedAt))||!["queued","confirmed","failed"].includes(p.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(p=>p.status==="confirmed").length,i=t.results.filter(p=>p.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function xr(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function io(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function _s(e){return e.status==="degraded"||e.status==="disconnected"}function nd(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function rn(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function Bs(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function en(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const An={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},od={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},sd={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function id(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function ld(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function fi(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function rd(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let p=Oa(await t.getSpatialTree(),a.scope);function f(ne){return ne.level==="floor"?p.floors.some(Se=>Se.id===ne.floorId)?ne:{level:"all-projects"}:ne.level==="building"?p.buildings.some(Se=>Se.id===ne.buildingId)?ne:{level:"all-projects"}:ne.level==="project"?p.projects.some(Se=>Se.id===ne.projectId)?ne:{level:"all-projects"}:{level:"all-projects"}}let $=f(nn());const r=p.floors.find(ne=>ne.id===n.get("floor")),c=p.buildings.find(ne=>ne.id===r?.buildingId);(s||l)&&r&&c&&($={level:"floor",projectId:c.projectId,buildingId:c.id,floorId:r.id});const h=ho();let k=!1,b=[],S=[],w=[],v=l?"workorders":"alarms",m="all",M="all",u="all",Y=t.mode==="demo"?"impact":"time",z=!1,U="",se=s,B=l,le=null,ye=null,Be="resolved";const ve=new Set,Fe=new Map,Pe=new Map,Ce=new Set,Te=new Map,qe=new Map;let L=0,R=!1,H="loaded",V="loaded",xe=[],Le="",K="";function ce(ne){if(ne.level==="floor")return p.floors.some(Se=>Se.id===ne.floorId)?[ne.floorId]:[];if(ne.level==="building")return p.buildings.some(Se=>Se.id===ne.buildingId)?p.floors.filter(Se=>Se.buildingId===ne.buildingId).map(Se=>Se.id):[];if(ne.level==="project"){if(!p.projects.some(Ae=>Ae.id===ne.projectId))return[];const Se=new Set(p.buildings.filter(Ae=>Ae.projectId===ne.projectId).map(Ae=>Ae.id));return p.floors.filter(Ae=>Se.has(Ae.buildingId)).map(Ae=>Ae.id)}return p.floors.map(Se=>Se.id)}function ue(ne){const Se=qe.get(ne.id);if(Se)return Se;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:ne.assigneeId??"",tasks:[],history:[]};const Ae=ne.id.match(/(\d+)$/),Xe=`WO-2026-${Ae?Ae[1]:ne.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,A={estCost:"¥ 450",actualCost:ne.status==="closed"?"¥ 380":"--",cmmsNo:Xe,assigneeGroup:"暖通运维组",tasks:[{id:`${ne.id}-t1`,label:"核查设备供电与现场指示灯状态",done:ne.status!=="open"},{id:`${ne.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:ne.status==="resolved"||ne.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:ne.createdAt?ne.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${Xe}）`}]};return qe.set(ne.id,A),A}async function he(){const ne=++L,Se=ce($);if(H="loaded",V="loaded",xe=[],Se.length===0){R=!1,b=[],S=[],w=[],ve.clear(),F();return}const Ae=[],Xe=[],A=[],J=[];let Q=0,me=0,oe=0,be=0,O=0,C=0;for(let _=0;_<Se.length;_+=4){const ae=await Promise.all(Se.slice(_,_+4).map(async De=>{const[it,Ke,at]=await Promise.allSettled([t.listAlarms(De),t.listWorkOrders(De),t.getFloorDevices(De)]);return{fid:De,aRes:it,wRes:Ke,dRes:at}}));if(ne!==L)return;for(const{fid:De,aRes:it,wRes:Ke,dRes:at}of ae){const I=p.floors.find(de=>de.id===De),N=[(I?p.buildings.find(de=>de.id===I.buildingId):void 0)?.name,I?.name].filter(Boolean).join(" ")||De,W=Wi(De,a.scope,at.status==="fulfilled"?at.value:[],it.status==="fulfilled"?it.value:[],Ke.status==="fulfilled"?Ke.value:[]);if(a.scope.allowedZoneIds?.length&&at.status==="rejected"){const de=Ia(at.reason);de.status==="forbidden"?(me++,O++):(oe++,C++),J.push(`${N} 无法核实功能区的设备范围：${de.detail}`);continue}if(it.status==="fulfilled")Q+=1,Ae.push(...W.alarms);else{const de=Ia(it.reason);de.status==="forbidden"?me+=1:oe+=1,J.push(`${N} 告警：${de.status==="forbidden"?"无权查看（403）":de.detail}`)}if(Ke.status==="fulfilled")be+=1,Xe.push(...W.orders);else{const de=Ia(Ke.reason);de.status==="forbidden"?O+=1:C+=1,J.push(`${N} 工单：${de.status==="forbidden"?"无权查看（403）":de.detail}`)}if(at.status==="fulfilled")A.push(...Ma(at.value,De,a.scope));else{const de=Ia(at.reason);J.push(`${N} 设备资料：${de.status==="forbidden"?"无权查看（403）":de.detail}`)}}}if(ne!==L)return;R=!1,b=Ae,S=Xe,w=A,xe=J,H=me+oe===0?"loaded":Q>0?"partial":oe===0?"forbidden":"error",V=O+C===0?"loaded":be>0?"partial":C===0?"forbidden":"error";const re=new Set(b.filter(_=>_.status==="active"&&!Fe.has(_.id)).map(_=>_.id));for(const _ of Array.from(ve))re.has(_)||ve.delete(_);S.forEach(_=>ue(_)),F()}function ke(ne){if(!ne)return{name:"楼层通用",zone:"当前范围",dev:null};const Se=w.find(A=>A.id===ne)??null;if(!Se)return{name:ne,zone:"当前范围",dev:null};const Ae=Se.logicalZoneId?p.zones.find(A=>A.id===Se.logicalZoneId)?.name??sd[Se.logicalZoneId]:void 0,Xe=p.floors.find(A=>A.id===Se.floorId)?.name??"当前楼层";return{name:Se.name,zone:Ae??Xe,dev:Se}}async function P(ne){const Se=ke(ne.deviceId).dev;if(!Se){Te.set(ne.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${ne.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),se=ne.id,F();return}if(Se.connectivity==="offline"){Te.set(ne.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${Se.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),se=ne.id,F();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Te.set(ne.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),se=ne.id,F();return}try{if(Ce.has(ne.id))return;Ce.add(ne.id);const Ae=Pe.get(ne.id),Xe=Ae??{requestId:`ftt-alm-${ne.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:Se.projectId,floorId:Se.floorId,objectId:Se.id,deviceIds:[Se.id]},A=Ae&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Ae.requestId,Ae):await t.runDeploymentDiagnostic(Xe);if(Sr(Xe,A,t.mode).waiting){Pe.set(ne.id,Xe),Te.set(ne.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+Xe.requestId]}),b.some(oe=>oe.id===ne.id)&&F();return}Pe.delete(ne.id);const Q=A.results.find(oe=>oe.targetId===Se.id),me=Q?.status==="confirmed";Te.set(ne.id,{verdict:me?"pass":"fail",summary:me?`自检通过（PASS）：「${Se.name}」已收到网关诊断确认回执（${A.requestId}）。`:`自检未通过（FAIL）：「${Se.name}」诊断状态 ${Q?.status??"failed"}（${Q?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${A.requestId}（模式：${A.mode}）`,`2. 设备回执状态：${Q?.status??"failed"}${Q?.message?` ｜ ${Q.message}`:""}`]})}catch(Ae){Te.set(ne.id,{verdict:"fail",summary:`单机自检请求失败：${Ae instanceof Error?Ae.message:String(Ae)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{Ce.delete(ne.id)}b.some(Ae=>Ae.id===ne.id)&&(se=ne.id,F())}function F(){if(k&&h.deferWhileComposing(F))return;const ne=b.filter(O=>O.status==="active"&&!Fe.has(O.id)),Se=S.filter(O=>!ue(O).cancelled&&(O.status==="open"||O.status==="assigned"||O.status==="in_progress")),Ae=new Set(b.filter(O=>O.status==="acknowledged").map(O=>O.id)).size,Xe=b.filter(O=>Fe.has(O.id)).length,A=U.trim().toLowerCase(),J=b.filter(O=>{const C=Fe.has(O.id);if(m==="snoozed"){if(!C)return!1}else if(m==="active"){if(O.status!=="active"||C)return!1}else if(m==="acknowledged"){if(O.status!=="acknowledged")return!1}else if(C)return!1;if(u!=="all"&&O.severity!==u)return!1;if(!A)return!0;const re=ke(O.deviceId);return`${O.title} ${O.message} ${re.name} ${re.zone} ${O.deviceId}`.toLowerCase().includes(A)}),Q=new Map;for(const O of J){const C=ke(O.deviceId),re=C.dev?.hardwareBinding?.gatewayId,_=re?w.find(Ke=>Ke.id===re&&Ke.floorId===O.floorId):void 0,ae=z?re?`gw:${O.projectId}:${O.floorId}:${re}`:`dev:${O.projectId}:${O.floorId}:${O.deviceId}`:O.id,De=re?`根因网关：${_?.name??re}`:`根因设备：${C.name}`,it=Q.get(ae)??{rootLabel:De,items:[]};it.items.push(O),Q.set(ae,it)}const me=Array.from(Q.values());Y==="impact"&&me.sort((O,C)=>fi(C.items[0]).costYuan-fi(O.items[0]).costYuan);const oe=S.filter(O=>{const C=ue(O);if(M==="cancelled"){if(!C.cancelled)return!1}else if(C.cancelled||M==="open"&&(O.status==="resolved"||O.status==="closed")||M==="resolved"&&O.status!=="resolved"||M==="closed"&&O.status!=="closed")return!1;if(!A)return!0;const re=ke(O.deviceId);return`${O.title} ${O.description} ${O.id} ${C.cmmsNo} ${re.name}`.toLowerCase().includes(A)});Na(e,"alarms",{scrollContext:[v,$],body:`
          <div class="pacom-workspace-tools">
            ${h.render({placement:"content",tree:p,session:a,scope:$,alarmFloorIds:ne.map(O=>O.floorId),isOpen:k})}
            <div class="pacom-workspace-actions">
              ${v==="alarms"?`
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
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${v==="alarms"}" data-main-tab="alarms">实时告警${R?"":H==="loaded"?`（${b.length-Xe}）`:H==="partial"?`（${b.length-Xe}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${v==="workorders"}" data-main-tab="workorders">运维工单${R?"":V==="loaded"?`（${S.length}）`:V==="partial"?`（${S.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${R?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${v==="alarms"&&m==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${H==="forbidden"?"无权查看":H==="error"?"加载失败":`${ne.length}<span class="pacom-kpi-unit">条${H==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${v==="workorders"&&M==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${V==="forbidden"?"无权查看":V==="error"?"加载失败":`${Se.length}<span class="pacom-kpi-unit">单${V==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${v==="alarms"&&m==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${H==="loaded"||H==="partial"?`${Ae}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${Le?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Le)}</span></div>`:""}
          ${xe.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${H==="partial"||V==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(xe.slice(0,3).join("；"))}${xe.length>3?` 等 ${xe.length} 项`:""}</div>`:""}
          ${K?`<div class="pacom-alert-banner">${o(K)}</div>`:""}

          ${v==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(U)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${u==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${u==="critical"?"selected":""}>严重</option>
                      <option value="major" ${u==="major"?"selected":""}>重要</option>
                      <option value="minor" ${u==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${Y==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${Y==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${m==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${m==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${m==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${m==="snoozed"}" data-status-pill="snoozed">已忽略（${Xe}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ve.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ve.size}）</button>`:""}
                    <span class="pacom-row-sub">${H==="forbidden"?"无权查看":H==="error"?"加载失败":`共 ${me.length} 项${H==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${H==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':H==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ce($).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':me.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${me.map(O=>{const C=O.items[0],re=od[C.severity]??{label:C.severity,cls:"pacom-badge--neutral"},_=ke(C.deviceId),ae=t.mode==="demo"?ld(C):null,De=(Date.now()-Date.parse(C.triggeredAt))/6e4,it=fi(C),Ke=se===C.id,at=Fe.get(C.id),I=!!at,D=ve.has(C.id),N=Te.get(C.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(C.id)}" data-check-alarm="${o(C.id)}" ${D?"checked":""} ${!i||C.status!=="active"||I?"disabled":""} aria-label="选择 ${o(C.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${re.cls}">${o(re.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(C.title)}</span>
                                      ${z?`<span class="pacom-badge pacom-badge--accent">${o(O.rootLabel)}${O.items.length>1?` ｜ 影响 ${O.items.length} 项`:""}</span>`:""}
                                      ${N?`<span class="pacom-badge ${N.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(N.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(C.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(_.name)}</div>
                                    <div class="pacom-row-sub">${o(_.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(it.costLabel)}</div><div class="pacom-row-sub">${o(it.comfortLabel)}</div>`:o(C.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${ae?o(ae.duration):C.status!=="resolved"&&Number.isFinite(De)&&De>=0?`${Math.floor(De)} 分钟`:"暂无数据"}</div>
                                    ${ae?`<div class="pacom-row-sub" style="color:${ae.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(ae.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${I?"pacom-badge--neutral":C.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${I?`忽略 ${o(at?.duration)}`:C.status==="active"?"待处理":C.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${I?`<button class="pacom-btn" data-unsnooze="${o(C.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${C.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(C.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${C.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(C.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(C.id)}">${Ke?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Ke?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(id(C))}
                                            </div>
                                            ${at?`<div class="pacom-info-banner">忽略周期：${o(at.duration)} ｜ 原因备注：${o(at.reason)}</div>`:""}
                                            ${N?`
                                                <div class="pacom-banner ${N.verdict==="pass"?"pacom-banner--ok":N.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(N.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${N.steps.map(W=>`<span>${o(W)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(C.id)}</code> ｜ 设备编号 <code>${o(C.deviceId)}</code> ｜ 关联工单 ${o(C.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(C.id)}">${Pe.has(C.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!I&&C.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(C.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(C.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(C.deviceId)}" data-device-floor="${o(C.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&le===C.id?`
                                                <form data-snooze-form="${o(C.id)}" style="display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle);">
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
              ${(()=>{const O=B?S.find(C=>C.id===B)??null:null;if(O){const C=ke(O.deviceId),re=ue(O),_=!!(!i||re.cancelled||O.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(O.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(O.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?re.cmmsNo:O.id)}</span>
                        ${re.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(O.id)}" data-wo-status="${o(O.id)}" aria-label="更新工单状态" ${_?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(ae=>`<option value="${ae}" ${O.status===ae?"selected":""}>${An[ae]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${re.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${ye===O.id?`
                        <form data-close-wo-form="${o(O.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${An[Be]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(re.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(re.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(re.actualCost==="--"?"":re.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(O.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(C.name)}</span><span>负责人</span><span>${o(O.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(O.createdAt)}</span><span>更新时间</span><span>${o(O.updatedAt)}</span></div>
                      ${O.deviceId?`<button class="pacom-btn" data-locate-home="${o(O.deviceId)}" data-device-floor="${o(O.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(O.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${re.tasks.map(ae=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(ae.id)}" data-wo-task="${o(O.id)}" data-task-id="${o(ae.id)}" ${ae.done?"checked":""} ${_?"disabled":""} />
                                    <span>${o(ae.label)}</span>
                                  </span>
                                  ${ae.unit?`<span class="pacom-row-sub">实测：${o(ae.reading??"--")} ${o(ae.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${re.history.map(ae=>`<span>• <span class="pacom-row-sub">${o(ae.at)}</span> — ${o(ae.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(O.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(re.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(C.name)}（${o(C.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(re.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(re.estCost)} / 实际 ${o(re.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(re.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(re.solution??"待完单填写")}</span>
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
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(U)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${M==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${M==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${M==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${M==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${M==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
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
                            ${oe.map(C=>{const re=ke(C.deviceId),_=ue(C),ae=!!(!i||_.cancelled||C.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(C.title)}</span>
                                        ${_.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(C.description)} ｜ <code>${o(C.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(re.name)}</div>
                                      <div class="pacom-row-sub">${o(re.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(C.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(_.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(_.assigneeGroup)} ｜ 预估 ${o(_.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(C.id)}" data-wo-status="${o(C.id)}" aria-label="更新工单状态" ${ae?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(De=>`<option value="${De}" ${C.status===De?"selected":""}>${An[De]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${_.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(C.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${ye===C.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(C.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${An[Be]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
    `}),h.bind(e,{onToggle:()=>{k=!k,F(),k&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{k=!1},onPick:O=>{$=O,b=[],S=[],w=[],R=!0,ve.clear(),se=null,B=null,le=null,ye=null,Le="",K="",F(),he()}}),e.querySelectorAll("[data-main-tab]").forEach(O=>{O.addEventListener("click",()=>{v=O.dataset.mainTab??"alarms",Le="",F()})}),e.querySelectorAll("[data-kpi-filter]").forEach(O=>{O.addEventListener("click",()=>{const C=O.dataset.kpiFilter;Le="",C==="workorders"?(v="workorders",M=M==="open"?"all":"open"):(C==="active"||C==="acknowledged")&&(v="alarms",m=m===C?"all":C),F()})}),e.querySelectorAll("[data-status-pill]").forEach(O=>{O.addEventListener("click",()=>{m=O.dataset.statusPill??"all",F()})}),e.querySelectorAll("[data-wo-pill]").forEach(O=>{O.addEventListener("click",()=>{M=O.dataset.woPill??"all",F()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{Le="",he()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{z=!z,F()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",O=>{u=O.currentTarget.value,F()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",O=>{Y=O.currentTarget.value??"impact",F()});const be=e.querySelector("[data-alarm-search]");Qa(be,O=>{const C=O.currentTarget,re=C.selectionStart??C.value.length;U=C.value,F();const _=e.querySelector("[data-alarm-search]");_&&(_.focus(),_.setSelectionRange(re,re))}),e.querySelectorAll("[data-check-alarm]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const C=O.dataset.checkAlarm;C&&(O.checked?ve.add(C):ve.delete(C),F())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;K="";const O=new Set(b.filter(re=>re.status==="active"&&!Fe.has(re.id)).map(re=>re.id)),C=Array.from(ve).filter(re=>O.has(re));if(C.length===0){ve.clear(),F();return}try{for(const re of C)await t.acknowledgeAlarm(re,"告警中心批量确认");ve.clear(),Le=`已批量确认 ${C.length} 条告警。`,await he()}catch(re){K=re instanceof Error?re.message:String(re),F()}}),e.querySelectorAll("[data-expand-alarm]").forEach(O=>{O.addEventListener("click",()=>{const C=O.dataset.expandAlarm??null;se=se===C?null:C,le=null,F(),C&&e.querySelector(`[data-expand-alarm="${CSS.escape(C)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(O=>{O.addEventListener("click",()=>{const C=O.dataset.expandWo??null;B=B===C?null:C,F(),C&&e.querySelector(`[data-expand-wo="${CSS.escape(C)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(O=>{O.addEventListener("click",()=>{const C=b.find(re=>re.id===O.dataset.runFtt);C&&P(C)})}),e.querySelectorAll("[data-open-snooze]").forEach(O=>{O.addEventListener("click",()=>{i&&(le=O.dataset.openSnooze??null,F())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{le=null,F()}),e.querySelectorAll("[data-snooze-form]").forEach(O=>{O.addEventListener("submit",C=>{if(C.preventDefault(),!i)return;const re=O.dataset.snoozeForm;if(!re)return;const _=new FormData(O),ae=String(_.get("duration")??"24h"),De=String(_.get("reason")??"").trim()||"现场核查中";Fe.set(re,{duration:ae,reason:De}),ve.delete(re),le=null,Le=`已限时忽略该告警（${ae} ｜ ${De}），可在「已忽略」页签中随时恢复。`,F()})}),e.querySelectorAll("[data-unsnooze]").forEach(O=>{O.addEventListener("click",()=>{if(!i)return;const C=O.dataset.unsnooze;C&&(Fe.delete(C),Le="已恢复该告警的实时监控。",F())})}),e.querySelectorAll("[data-go-ts]").forEach(O=>{O.addEventListener("click",()=>{const C=O.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(C)}`})}),e.querySelectorAll("[data-locate-home]").forEach(O=>{O.addEventListener("click",()=>{const C=O.dataset.locateHome??"",re=O.dataset.deviceFloor;window.location.hash=C&&re?`#home?${new URLSearchParams({floor:re,device:C})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;K="";const C=O.dataset.markActioned;try{await t.acknowledgeAlarm(C,"现场自处理完成（Mark Actioned）"),ve.delete(C),Le="已确认该告警并记录现场处理说明。",await he()}catch(re){K=re instanceof Error?re.message:String(re),F()}})}),e.querySelectorAll("[data-to-wo]").forEach(O=>{O.addEventListener("click",async()=>{if(!i)return;K="";const C=b.find(re=>re.id===O.dataset.toWo);if(C)try{await t.createWorkOrder({floorId:C.floorId,deviceId:C.deviceId,alarmId:C.id,title:`处置告警：${C.title}`,description:C.message}),Le=`已将「${C.title}」转为运维工单。`,await he()}catch(re){K=re instanceof Error?re.message:String(re),F()}})}),e.querySelectorAll("[data-wo-status]").forEach(O=>{O.addEventListener("change",async()=>{if(!i)return;const C=O.dataset.woStatus,re=O.value;if(K="",re==="cancelled"){if(t.mode!=="demo")return;const _=S.find(ae=>ae.id===C);if(_){const ae=ue(_);ae.cancelled=!0,ae.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),Le="工单已移入「已取消」分类并锁定编辑。",F()}return}if(t.mode==="demo"&&(re==="resolved"||re==="closed")){ye=C,Be=re,F();return}try{O.disabled=!0;const _=await t.updateWorkOrderStatus(C,re);if(_?.id!==C||_.status!==re)throw new Error("尚未收到该工单的状态确认。");const ae=S.find(De=>De.id===C);ae&&ue(ae).history.unshift({at:"刚刚",text:`状态变更为「${An[re]}」`}),Le="工单状态已更新。",await he()}catch(_){K=_ instanceof Error?_.message:String(_),await he()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{ye=null,F()}),e.querySelectorAll("[data-close-wo-form]").forEach(O=>{O.addEventListener("submit",async C=>{if(C.preventDefault(),!i||t.mode!=="demo")return;const re=O.dataset.closeWoForm,_=new FormData(O),ae=String(_.get("cause")??"").trim(),De=String(_.get("solution")??"").trim(),it=String(_.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(re,Be);const Ke=S.find(at=>at.id===re);if(Ke){const at=ue(Ke);at.cause=ae,at.solution=De,it&&(at.actualCost=it),at.history.unshift({at:"刚刚",text:`流转至「${An[Be]}」｜ 根因：${ae}`})}ye=null,B=re,Le=`工单已更新为「${An[Be]}」，根因与方案已沉淀归档。`,await he()}catch(Ke){K=Ke instanceof Error?Ke.message:String(Ke),F()}})}),e.querySelectorAll("[data-wo-task]").forEach(O=>{O.addEventListener("change",()=>{if(!i)return;const C=S.find(ae=>ae.id===O.dataset.woTask);if(!C)return;const _=ue(C).tasks.find(ae=>ae.id===O.dataset.taskId);_&&(_.done=O.checked),F()})})}await he()}function ka(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const cd=je("chevron-down",12),fs=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],dd={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},pd=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ua=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function kr(e){return e<Ua.length?"none":`${4+Math.floor(e/Ua.length)*2} 3`}function Ci(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ua[e%Ua.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${kr(e)}"/></svg>`}function qi(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ua.length}function ud(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=qi(l);let p=0,f=i;for(;s.has(f);)p++,f=Math.floor(p/Ua.length)*Ua.length+(i+p)%Ua.length;n.set(l,f),s.add(f)}return n}function md(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function fd(e,t){const a=Math.max(...e.series.map(h=>Math.max(h.value,h.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),p=228,f=184,$=132,r=[0,.25,.5,.75,1].map(h=>{const k=Math.round(f-h*$);return`<line x1="${l-8}" y1="${k}" x2="${i-18}" y2="${k}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${h===0?"0":"3 3"}" />`}).join(""),c=e.series.map((h,k)=>{const b=l+k*(n+s),S=Math.max(0,Math.round(h.value/a*$)),w=f-S,v=typeof h.baseline=="number"&&h.value>h.baseline*1.08,m=v?`<rect x="${b-8}" y="34" width="${n+16}" height="${f-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",M=typeof h.baseline=="number"?`<line x1="${b-5}" y1="${Math.round(f-h.baseline/a*$)}" x2="${b+n+5}" y2="${Math.round(f-h.baseline/a*$)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",u=t&&(v||k===1)?`<g><title>${v?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${b+n/2}" cy="18" r="7" fill="${v?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${b+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${v?"!":"S"}</text></g>`:"",Y=h.value>=1e4?`${(h.value/1e3).toFixed(1)}k`:h.value.toLocaleString("en-US");return`
        ${m}
        ${M}
        ${u}
        <g>
          <title>${o(h.label)}：实测 ${h.value.toLocaleString("en-US")} ${o(e.unit)}${h.baseline!==void 0?` / 基线 ${h.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${b}" y="${w}" width="${n}" height="${S}" rx="7" fill="${v?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${b+n/2}" y="${w-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${Y}</text>
        <text x="${b+n/2}" y="${f+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(h.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${p}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${r}
      ${c}
    </svg>
  `}function gd(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function vd(e){const t=e.points.filter(p=>typeof p=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((p,f)=>p+f,0)/t.length,l=e.points[e.points.length-1],i=p=>Math.abs(p)<100&&!Number.isInteger(p)?p.toFixed(1):Math.round(p).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function bd(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,p)=>{const w=[];for(const B of i)for(const le of B.points)typeof le=="number"&&w.push(le);const v=w.length?Math.min(...w)*.92:0,m=w.length?Math.max(...w)*1.08:100,M=Math.max(m-v,1),u=[0,.5,1].map(B=>{const le=Math.round(26+106*(1-B)),ye=(v+M*B).toFixed(M<15?1:0);return`
          <line x1="44" y1="${le}" x2="662" y2="${le}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${B===0?"0":"3 3"}" />
          <text x="38" y="${le+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${ye}</text>
        `}).join(""),Y=n.map((B,le)=>`<text x="${44+le/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${B}</text>`).join(""),z=i.map((B,le)=>{const ye=Ua[B.colorIdx%Ua.length],Be=B.points,ve=[];let Fe=44,Pe=26+106/2,Ce=!1;Be.forEach((qe,L)=>{const R=44+L/(Be.length-1)*618;if(typeof qe=="number"){const H=26+106*(1-(qe-v)/M);ve.push(`${R.toFixed(1)},${H.toFixed(1)}`),Fe=R,Pe=H}else Ce=!0});const Te=a?Be.map((qe,L)=>{if(typeof qe!="number")return null;const R=44+L/(Be.length-1)*618,V=26+106*(1-(qe*.96-v)/M);return`${R.toFixed(1)},${V.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Te?`<polyline fill="none" stroke="${ye}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Te}" />`:""}
          ${ve.length?`<polyline fill="none" stroke="${ye}" stroke-width="2" stroke-dasharray="${kr(B.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${ve.join(" ")}" />`:""}
          ${Ce?`<line x1="${Fe.toFixed(1)}" y1="${Pe.toFixed(1)}" x2="662" y2="${Pe.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Pe-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),U=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,se=i.map((B,le)=>{const ye=vd(B);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Ci(B.colorIdx)}${o(B.deviceName)} ｜ ${o(B.label)}</span></td>
            <td><strong>${o(ye.curr)}</strong> <span class="pacom-row-sub">${o(B.unit)}</span></td>
            <td>${o(ye.min)} <span class="pacom-row-sub">${o(B.unit)}</span></td>
            <td>${o(ye.avg)} <span class="pacom-row-sub">${o(B.unit)}</span></td>
            <td>${o(ye.max)} <span class="pacom-row-sub">${o(B.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(p)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((B,le)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Ci(B.colorIdx)}${o(B.deviceName)}｜${o(B.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${u}
          ${Y}
          ${U}
          ${z}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(p)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${se}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const p=l.get(i.unit)??[];p.push(i),l.set(i.unit,p)}return Array.from(l.entries()).map(([i,p])=>s(p,`按单位分组泳道（${i}）`)).join("")}function hd(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(ka).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(ka).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function yd(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(p=>`${p.deviceName}｜${p.label}(${p.unit})`)].map(ka).join(","),n=t.map((p,f)=>[p,...e.map($=>$.points[f]??"No Data")].map(ka).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function $d(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),p=n.get("points"),f=n.get("mode"),$=n.get("interval");let r=s==="timeseries"?"timeseries":l&&fs.some(Q=>Q.id===l)?l:"energy",c="7d",h="2026-11-16",k="2026-11-23";const b=await t.getSpatialTree(),S=Oa(b,a.scope),w=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",v=t.mode!=="demo";function m(Q){if(S.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(Q.level==="all-projects")return{scope:Q,scopeId:"",scopeLabel:"全部项目",floorIds:S.floors.map(C=>C.id)};const me=S.floors[0],oe=me?S.buildings.find(C=>C.id===me.buildingId):S.buildings[0],be=oe?S.projects.find(C=>C.id===oe.projectId):S.projects[0],O=()=>me&&oe&&be?{scope:{level:"floor",projectId:be.id,buildingId:oe.id,floorId:me.id},scopeId:me.id,scopeLabel:`${be.name} / ${oe.name} / ${me.name}`,floorIds:[me.id]}:oe&&be?{scope:{level:"building",projectId:be.id,buildingId:oe.id},scopeId:w?"":oe.id,scopeLabel:`${be.name} / ${oe.name}`,floorIds:[]}:{scope:{level:"project",projectId:be.id},scopeId:w?"":be.id,scopeLabel:be.name,floorIds:[]};if(Q.level==="floor"){const C=S.floors.find(re=>re.id===Q.floorId);if(C){const re=S.buildings.find(ae=>ae.id===C.buildingId),_=re?S.projects.find(ae=>ae.id===re.projectId):void 0;return{scope:{level:"floor",projectId:_?.id??Q.projectId,buildingId:re?.id??Q.buildingId,floorId:C.id},scopeId:C.id,scopeLabel:[_?.name,re?.name,C.name].filter(Boolean).join(" / "),floorIds:[C.id]}}return O()}if(Q.level==="building"){const C=S.buildings.find(re=>re.id===Q.buildingId);if(C){const re=S.projects.find(_=>_.id===C.projectId);return{scope:{level:"building",projectId:re?.id??Q.projectId,buildingId:C.id},scopeId:w?"":C.id,scopeLabel:[re?.name,C.name].filter(Boolean).join(" / "),floorIds:S.floors.filter(_=>_.buildingId===C.id).map(_=>_.id)}}return O()}if(Q.level==="project"){const C=S.projects.find(re=>re.id===Q.projectId);if(C){const re=new Set(S.buildings.filter(_=>_.projectId===C.id).map(_=>_.id));return{scope:{level:"project",projectId:C.id},scopeId:w?"":C.id,scopeLabel:C.name,floorIds:S.floors.filter(_=>re.has(_.buildingId)).map(_=>_.id)}}return O()}return O()}const M=m(nn());let u=M.scope;const Y=ho();let z=!1,U=M.scopeId,se=M.scopeLabel,B=M.floorIds,le="chart",ye=!v,Be="breakdown",ve=!1,Fe=[],Pe=null,Ce=null,Te=0,qe=0,L=[],R=!1,H="",V=[];const xe=new Map;let Le=[],K=new Map;const ce=new Set,ue=new Set;let he=[];function ke(Q){if(xe.clear(),Le=[],v){ce.clear(),ue.clear(),he=[];return}V.forEach(oe=>{const be=gd(oe).map(O=>({...O,colorIdx:qi(O.id)}));xe.set(oe.id,be),Le.push(...be)}),ce.clear(),ue.clear();const me=[];if(Q&&p?p.split(",").forEach(oe=>{Le.some(be=>be.id===oe)&&me.push(oe)}):Q&&i&&xe.has(i)&&(xe.get(i)??[]).slice(0,2).forEach(oe=>me.push(oe.id)),!me.length){const oe=V.find(C=>C.category==="hvac"),be=V.find(C=>C.category==="sensor"),O=V.find(C=>C.category==="lighting");oe&&(xe.get(oe.id)??[]).slice(0,2).forEach(C=>me.push(C.id)),be&&(xe.get(be.id)??[]).slice(0,1).forEach(C=>me.push(C.id)),O&&(xe.get(O.id)??[]).slice(0,1).forEach(C=>me.push(C.id)),me.length||Le.slice(0,3).forEach(C=>me.push(C.id))}me.forEach(oe=>ce.add(oe)),V.filter((oe,be)=>be<2||(xe.get(oe.id)??[]).some(O=>ce.has(O.id))).forEach(oe=>ue.add(oe.id)),he=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:Le.filter(oe=>oe.pointKey==="temp"||oe.pointKey==="setpoint"||oe.pointKey==="co2").slice(0,4).map(oe=>oe.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:Le.filter(oe=>oe.pointKey==="dimming"||oe.pointKey==="power").slice(0,4).map(oe=>oe.id),mode:"grouped",interval:"15m"}]}async function P(Q){if(v)return;const me=++qe,oe=[...B];Q||(V=[],ke(!1));const be=await Promise.allSettled(oe.map(async O=>Ma(await t.getFloorDevices(O),O,a.scope)));me===qe&&(L=oe.filter((O,C)=>be[C]?.status==="rejected"),V=be.flatMap(O=>O.status==="fulfilled"?O.value:[]),ke(Q),!Q&&r==="timeseries"&&J())}await P(!0);let F=f==="shared"||f==="grouped"?f:"grouped",ne=$==="15m"||$==="1h"||$==="1d"?$:"1h",Se=!1,Ae="";function Xe(){return c==="custom"&&!v?"30d":c==="custom"?"7d":c}async function A(){const Q=++Te,me=U,oe=se,be=r==="timeseries"?"energy":r,O=Xe();if(!me){Pe=null,Ce=null,Fe=[],H="";const C=new Set(B),re=w?S.floors.filter(ae=>C.has(ae.id)).map(ae=>{const De=S.buildings.find(Ke=>Ke.id===ae.buildingId),it=S.projects.find(Ke=>Ke.id===De.projectId);return{id:ae.id,label:[it.name,De.name,ae.name].join(" / "),key:ra({level:"floor",projectId:it.id,buildingId:De.id,floorId:ae.id})}}):S.projects.map(ae=>({id:ae.id,label:ae.name,key:ra({level:"project",projectId:ae.id})}));if(R=re.length>0&&r!=="timeseries",J(),!R)return;const _=await Promise.all(re.map(async ae=>{try{const De=await t.getAnalysisReport(be,O,ae.id);if(De.scopeId!==ae.id||De.category!==be||De.range!==O)throw Error("返回的报表范围不符");const it=De.kpis[0];return{...ae,value:it?[it.label,it.value,it.unit].filter(Boolean).join(" "):"暂无指标"}}catch(De){return{...ae,value:Ia(De).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(Q!==Te)return;Fe=_,R=!1,J();return}R=!0,H="",J();try{const C=await t.getAnalysisReport(be,O,me);if(Q!==Te)return;if(C?.scopeId!==me||C.category!==be||C.range!==O)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Pe=C,Ce={scopeId:me,scopeLabel:oe,category:be,range:O},R=!1,J()}catch(C){if(Q!==Te)return;Pe=null,Ce=null,R=!1,H=C instanceof Error?C.message:String(C),J()}}function J(){if(z&&Y.deferWhileComposing(J))return;if(!S.projects.length){Na(e,"analysis",{scrollContext:[r,ra(u)],body:`
          <div class="pacom-workspace-tools">
            ${Y.render({placement:"content",tree:S,session:a,scope:u,isOpen:z})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Q=r==="timeseries",me=r==="timeseries"?"energy":r,oe=Xe(),be=!!(!R&&!H&&Pe&&Ce&&Ce.scopeId===U&&Ce.category===me&&Ce.range===oe),O=fs.find(I=>I.id===me)??fs[0],C=be?Pe:null,re=u.level==="floor"?u.floorId:null,_=re?S.floors.find(I=>I.id===re):S.floors.find(I=>B.includes(I.id)&&!!I.plan?.imageUrl),ae=C?C.zoneBreakdown.filter(I=>I.status==="warning"):[],De=dd[me],it=C?Math.max(...C.zoneBreakdown.map(I=>I.value),1):1,Ke=Le.filter(I=>ce.has(I.id));K=ud(Ke.map(I=>I.id),K);for(const I of Le)I.colorIdx=K.get(I.id)??qi(I.id);const at=Q?!L.length&&!v&&!R&&Ke.length>0:be;Na(e,"analysis",{scrollContext:[r,ra(u)],body:`
          <div class="pacom-workspace-tools">
            ${Y.render({placement:"content",tree:S,session:a,scope:u,isOpen:z})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${c==="today"?"selected":""}>今日</option>
                <option value="7d" ${c==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${c==="30d"?"selected":""}>近 30 天</option>
                ${v?"":`<option value="custom" ${c==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${at?"":"disabled"}>导出 CSV</button>
              ${!Q&&U?`<button class="pacom-btn ${ve?"pacom-btn--primary":""}" data-toggle-canvas="1">${ve?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${fs.map(I=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${r===I.id}" data-cat="${I.id}">${I.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${r==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${c==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(h)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(k)}" data-custom-end />
                </div>
              </div>`:""}


        ${!U&&!Q?`<section class="pacom-settings-card pacom-project-directory" aria-label="${w?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${w?"授权楼层":"项目"} · ${O?.label??me}</h3>
                ${R?'<p role="status">正在读取各范围的报表…</p>':Fe.map(I=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(I.key)}">
                <strong>${o(I.label)}</strong><span>${o(I.value)} ${je("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:Q?v?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${L.length?`<p role="status">${L.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${Ke.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${he.map(I=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(I.id)}">${je("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(I.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${V.map(I=>{const D=xe.get(I.id)??[],N=ue.has(I.id),W=D.filter(de=>ce.has(de.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(I.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(I.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${N?"0deg":"-90deg"}); opacity:0.65;">${cd}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(I.name)}</div>
                                <div class="pacom-row-sub">${D.length} 个测点 ｜ ${I.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${W>0?`<span class="pacom-badge pacom-badge--accent">${W}</span>`:""}
                          </button>
                          ${N?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${D.map(de=>{const _e=ce.has(de.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${_e?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(de.id)}" data-ts-point="${o(de.id)}" ${_e?"checked":""} />
                                            ${Ci(de.colorIdx)}
                                            <span style="color:var(--pacom-text-primary);">${o(de.label)}</span>
                                          </span>
                                          <span class="pacom-row-sub">${o(de.unit)}</span>
                                        </label>`}).join("")}
                                </div>`:""}
                        </div>`}).join("")}
                </div>
              </aside>
              <div class="pacom-subnav-main">
                ${Ae?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(Ae)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${je("clock",12)} 排程(S) ｜ ${je("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${Se}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${ne==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${ne==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${ne==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${F==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${F==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${bd(Ke,F,Se)}
              </div>
            </div>`:H?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(H)}</div>
              </div>`:C?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${C.kpis.map(I=>{const D=md(I.value,I.unit);return`
                      <div class="pacom-kpi-cell" title="${o(D.title)}">
                        <span class="pacom-kpi-label">${o(I.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(D.value)}</span>
                          ${D.unit?`<span class="pacom-kpi-unit">${o(D.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o(I.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o(O?.label??"趋势")}趋势（${o(C.unit)}）</h2>
                    ${v?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(se)} ｜ 更新于 ${o(C.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${v?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${ye}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${le==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${le==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${ae.length>0?`关注：${ae.map(I=>o(I.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:v?"":`${o(O?.desc??"空间运行洞察")} ｜ ${o(De.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${le==="chart"?C.series.length?fd(C,ye&&!v):"<p>当前期间暂无趋势记录</p>":`
                      <div class="pacom-table-wrap">
                        <table class="pacom-table">
                          <thead>
                            <tr>
                              <th>统计时段</th>
                              <th>实测值（${o(C.unit)}）</th>
                              <th>基线参考</th>
                              <th>状态</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${C.series.map(I=>{const D=typeof I.baseline=="number"&&I.value>I.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o(I.label)}</strong></td>
                                    <td>${I.value.toLocaleString("en-US")}</td>
                                    <td>${I.baseline!==void 0?I.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${I.baseline===void 0?"pacom-badge--neutral":D?"pacom-badge--warning":"pacom-badge--online"}">${I.baseline===void 0?"无基线":D?"超基线":"正常"}</span></td>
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
                    <span class="pacom-row-sub">${C.zoneBreakdown.length} 个功能区</span>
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
                          ${C.zoneBreakdown.map(I=>{const D=Math.max(0,Math.round(I.value/it*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o(I.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${D}%; height:100%; border-radius:999px; background:${I.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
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
                    <h2 class="pacom-section-title">${ve?`${o(_?.name??"当前范围")} 空间对照预览`:v?"报表范围":me==="energy"&&Be==="load"?"峰谷负荷分布（Load Profile）":De.title}</h2>
                    ${!v&&!ve&&me==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Be==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Be==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${ve?"与首页状态独立":v?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${ve?_?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(_.plan.imageUrl)}" alt="${o(_.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':v?`<strong>${o(se)}</strong><span class="pacom-row-sub">已返回 ${C.series.length} 个统计时段、${C.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${me==="environment"?`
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
                        ${(me==="energy"&&Be==="load"?pd:De.items).map(I=>`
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
                      <strong>正在加载 ${o(se)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),Y.bind(e,{onToggle:()=>{z=!z,J(),z&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{z=!1},onPick:I=>{const D=m(I);u=D.scope,U=D.scopeId,se=D.scopeLabel,B=D.floorIds,Ce=null,P(!1),A()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{P(!1)}),e.querySelectorAll("[data-cat]").forEach(I=>{I.addEventListener("click",()=>{r=I.dataset.cat??"energy",Ae="",r==="timeseries"?J():A()})}),e.querySelector("[data-range-select]")?.addEventListener("change",I=>{c=I.currentTarget.value??"7d",A()}),e.querySelector("[data-custom-start]")?.addEventListener("change",I=>{h=I.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",I=>{k=I.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(I=>{I.addEventListener("click",()=>{le=I.dataset.chartMode??"chart",J()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{ye=!ye,J()}),e.querySelectorAll("[data-energy-right]").forEach(I=>{I.addEventListener("click",()=>{Be=I.dataset.energyRight??"breakdown",J()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Q?at&&yd(Ke):be&&C&&hd(C)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{ve=!ve,J()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(I=>{I.addEventListener("click",()=>{const D=I.dataset.tsExpand;D&&(ue.has(D)?ue.delete(D):ue.add(D),J())})}),e.querySelectorAll("[data-ts-point]").forEach(I=>{I.addEventListener("change",()=>{const D=I.dataset.tsPoint;D&&(I.checked?ce.add(D):ce.delete(D),Ae="",J())})}),e.querySelectorAll("[data-ts-mode]").forEach(I=>{I.addEventListener("click",()=>{F=I.dataset.tsMode??"grouped",J()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",I=>{ne=I.currentTarget.value??"1h",J()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{Se=!Se,J()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const D=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ce).join(","))}&mode=${F}&interval=${ne}`,N=`${window.location.origin}${window.location.pathname}${D}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(N).catch(()=>{}),window.history.replaceState(null,"",D),Ae=`已复制分享链接（含 ${ce.size} 个测点、${F==="grouped"?"按单位分组":"单图叠合"}、${ne} 粒度）。`,J()}),e.querySelectorAll("[data-load-fav]").forEach(I=>{I.addEventListener("click",()=>{const D=he.find(N=>N.id===I.dataset.loadFav);D&&(ce.clear(),D.pointIds.forEach(N=>{ce.add(N);const W=N.split(":")[0];W&&ue.add(W)}),F=D.mode,ne=D.interval,Ae=`已加载收藏视图「${D.name}」。`,J())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ce.size===0)return;const I=`自定义对比 #${he.length+1}（${ce.size} 测点）`;he.push({id:`fav-${Date.now()}`,name:I,pointIds:Array.from(ce),mode:F,interval:ne}),Ae=`已保存当前时序配置为「${I}」。`,J()})}await A()}const Ir={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Ha(e){return!!e&&Object.hasOwn(Ir,e)}function bo(e){return Ha(e)?Ir[e]:e?"待核对":"未记录"}function Rn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function jr(e){return Rn(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Ho(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function qo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Ai(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Ha(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Ho(a,t),valid:Rn(a),point:a}}function Er(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${je("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function wd(e,t){const a=e.location;if(!a?.confirmed||!Rn(a)||!Ha(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function El(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function Sd(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),p=i.find(b=>b.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};function f(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const S=a.querySelector(".dep-fit-area");S&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(w=>El(w,S,t.floorZoom))}const b=n?.querySelector(".pacom-plan-img");b&&n&&El(b,n)}function $(b){if(!l)return;const S=l.getBoundingClientRect(),w=b.getBoundingClientRect();w.top<S.top?l.scrollTop+=w.top-S.top:w.bottom>S.bottom&&(l.scrollTop+=w.bottom-S.bottom)}s?.addEventListener("keydown",b=>{if(!(b.target instanceof HTMLButtonElement))return;const S=i.indexOf(b.target);if(S<0)return;const w={ArrowUp:S-1,ArrowDown:S+1,Home:0,End:i.length-1}[b.key];if(w===void 0)return;b.preventDefault();const v=i[Math.max(0,Math.min(w,i.length-1))];i.forEach(m=>{m.tabIndex=m===v?0:-1}),v.focus({preventScroll:!0}),$(v)}),s?.querySelectorAll("[data-rail-scroll]").forEach(b=>b.onclick=()=>l?.scrollBy({top:(b.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(b=>b.onclick=()=>{t.floorZoom=b.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(b.dataset.spatialZoom))*10)/10)),f()});const r=a?.querySelector("[data-floor-inspector]"),c=()=>{r&&(r.textContent=t.detail?"收起详情":"展开详情",r.setAttribute("aria-expanded",String(t.detail)))};r&&(r.onclick=()=>{t.detail=!t.detail,c(),f()},c());const h=new ResizeObserver(f);[a,a?.querySelector(".dep-fit-area"),n,l].forEach(b=>{b&&h.observe(b)});const k=new MutationObserver(()=>f());return a&&k.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",f,!0),f(),p&&$(p),()=>{h.disconnect(),k.disconnect(),e.removeEventListener("load",f,!0)}}function xd(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${je("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${je("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${je("minus",16)}</button></div>`}function Mi(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function gi(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Xt=e=>"building"in e?e.building:e.project,Wo=e=>"building"in e?"楼宇":"项目";function Ll(e,t){return e.tree.buildings.filter(a=>a.projectId===t.id).map(a=>{const n=e.tree.floors.filter(p=>p.buildingId===a.id),s=!e.hasFullSpatialInventory,l=n.filter(p=>p.kind==="above").length,i=n.filter(p=>p.kind==="below").length;return{building:a,project:t,buildingIds:[a.id],partial:s,floorCount:l+i,floors:i?`${l}，地下 ${i}`:String(l),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(a.id)}}).sort((a,n)=>a.building.name.localeCompare(n.building.name,"zh-CN",{numeric:!0}))}const kd=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function Id(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+kd.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${je(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function jd(e,t=!1){const a=Xt(e),n=Wo(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${je("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,p=a.imageUrl?.trim();return`<span class="${s}${p?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${p?"封面":l}">
    ${p?`<img alt="" src="${o(p)}"><template>${i}</template>`:i}</span>`}function Lr(e,t){const a=Xt(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function Fi(e,t){const a=Xt(e),n=Wo(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=p=>`<button type="button" role="menuitem" tabindex="-1" ${p?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-open-project"}="${o(a.id)}">${je(p?"pencil-line":"eye")}<span>${p?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${je("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function Qn(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Ds(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function Cr(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?Qn(e.partial?"可见楼层":"楼层",e.floors)+Qn("建筑面积",Ds(e.building)):Qn("项目类型",n.projectType)+Qn(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+Qn("项目地址",Mi(n))+Qn("项目说明",n.description,"is-description");return _i(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${Lr(e,"pd-title-link")}</${a}>${Fi(e,t)}</header><dl class="pd-project-facts">${s}</dl></div>`}function _i(e,t=!1){const a=Xt(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${jd(e,t)}</button>`}function qr(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function Ed(e,t,a){const n=e[0]?Wo(e[0]):"项目",s=n==="楼宇",l=r=>"building"in r?r.floorCount:r.buildingIds.length,i=[...e].sort((r,c)=>{const h=Xt(r).name.localeCompare(Xt(c).name,"zh-CN",{numeric:!0});return t==="name"?h*(a?1:-1):(l(r)-l(c))*(a?1:-1)||h}),p=(r,c)=>`<th scope="col"${r===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${r}" aria-label="按${c}${r===t&&a?"降序":"升序"}排列">${c}${je(r===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,f=(e.some(r=>r.partial)?"可见":"")+(s?"楼层":"楼宇数量");function $(r){return"building"in r?[r.floors,Ds(r.building)]:[r.project.projectType||"未填写",String(r.buildingIds.length),Mi(r.project)||"未填写"]}return qr(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${p("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${p("count",f)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(r=>`<tr><td>${_i(r,!0)}</td><td>${Lr(r,"pd-row-name")}</td>${$(r).map(c=>"<td>"+o(c)+"</td>").join("")}<td>${Fi(r,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(r=>`<li>${_i(r,!0)}<button type="button" class="pd-compact-open" ${"building"in r?"data-drill-building":"data-open-project"}="${o(Xt(r).id)}" aria-label="打开${o(Xt(r).name)}"><span class="pd-compact-name">${o(Xt(r).name)}</span><span>${"building"in r?f+" "+o(r.floors)+"　"+Ds(r.building):o(r.project.projectType||"类型未填写")+"　"+f+" "+r.buildingIds.length}</span>${"building"in r?"":"<span>"+o(Mi(r.project)||"地址未填写")+"</span>"}</button>${Fi(r,"compact")}</li>`).join("")}</ul></div>`}function Ld(e){return qr(e.length,e[0]?Wo(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(Xt(t).name)}">${Cr(t,"card")}</article>`).join("")+"</div>"}function vi(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const Ps={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Cd=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Ar={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},qd=[...new Set([...Object.keys(Ar),...Intl.supportedValuesOf?.("timeZone")??[]])],Mr=e=>Ar[e]??e;function Ad(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function zs(e,t,a=[]){return e.length?'<section class="pd-spaces" aria-label="项目直属空间">'+e.map(n=>{const s=(i,p=n.name)=>`<button type="button" class="pacom-btn pacom-btn--ghost" data-show-space="${o(n.id)}"${i?' data-space-floor="'+o(i)+'"':""}>${o(p)}${je("chevron-right",14)}</button>`;if(n.kind==="outdoor"||!n.floors.length)return'<div class="pd-space-row"><div class="pd-space-label">'+je(n.kind==="outdoor"?"map":"layers",16)+s()+"</div>"+(t?"<small>"+o(a.filter(i=>n.relatedBuildingIds.includes(i.id)).map(i=>i.name).join("、"))+"</small>":"")+"</div>";const l='<div class="pd-space-label">'+je("layers",16)+s()+(n.usage?"<span>"+o(n.usage)+"</span>":"")+"</div>";return t?'<section class="pd-space-list">'+l+n.floors.map(i=>'<div class="pd-space-row">'+s(i.id,i.name)+(i.sheets?.draft?"<small>待校准图纸</small>":i.plan===void 0?"":"<small>"+(i.plan?"已上传楼层图":"未上传楼层图")+"</small>")+"</div>").join("")+"</section>":'<div class="pd-space-row">'+l+'<div class="pd-space-links">'+n.floors.map(i=>s(i.id,i.name)).join("")+"</div></div>"}).join("")+"</section>":""}function pa(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function Cl(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"未记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function Fr(e,t,a){const n=e.location,s=jr(n);return"<details><summary>系统信息</summary><dl>"+pa(t+" ID",e.id)+pa("创建时间",Cl(e.createdAt,a))+pa("最近修改",Cl(e.updatedAt,a))+(s&&Ha(n?.crs)?pa(t+"位置",s+"（"+bo(n?.crs)+"）"):"")+"</dl></details>"}function _r(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+je("image",20)+"<span>暂无图片</span></div>"}function Md(e,t,a,n){const s=e.location,l=wd(e);return"<h2>项目资料</h2><h3>"+o(e.name)+"</h3>"+(n?'<p class="pacom-row-sub">'+o(n)+"</p>":"")+_r(e.imageUrl,e.name+"项目封面")+"<dl>"+pa("项目类型",e.projectType)+pa("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+pa("详细地址",e.address)+pa("时区",e.timezone?Mr(e.timezone):void 0)+pa("项目说明",e.description)+"</dl>"+(l?'<a class="dep-project-location-link" href="'+o(l)+'" target="_blank" rel="noopener noreferrer">查看地图</a>':s?.confirmed&&Rn(s)&&Ha(s.crs)&&t?'<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden><img alt="项目位置"><span aria-hidden="true" class="reg-map-pin">'+je("map-pin",20)+'</span><figcaption class="reg-map-attribution"></figcaption></figure></details>':"")+Fr(e,"项目",e.timezone)+(a?'<button type="button" class="pacom-btn" data-open-edit-proj>'+je("pencil-line",16)+" 编辑项目</button>":"")}function Fd(e,t,a,n,s){return"<h2>楼宇资料</h2><h3>"+o(e.name)+'</h3><p class="pacom-row-sub">'+o(t.name)+"</p>"+_r(e.imageUrl,e.name+"楼宇图片")+"<dl>"+pa("主要用途",e.usage)+pa(n?"可见楼层":"楼层",a)+pa("建筑面积",Ds(e))+pa("楼宇地址",e.address)+pa("楼宇说明",e.description)+"</dl>"+Fr(e,"楼宇",t.timezone)+(s?'<button type="button" class="pacom-btn" data-profile-edit-building>'+je("pencil-line",16)+" 编辑楼宇</button>":"")}function _d(e,t,a,n){const s=e.floors.find(p=>p.id===a),l=[t.name,e.name,...s?[s.name]:[]].map(o).join(" › "),i=n.filter(p=>e.relatedBuildingIds.includes(p.id)).map(p=>p.name).join("、");return'<p class="pacom-row-sub">'+l+"</p><h2>"+o(s?.name??e.name)+"</h2><dl>"+pa("用途",e.usage)+pa("关联楼宇",i)+"</dl>"+(s?s.plan||s.sheets?.draft?"":'<p class="pacom-row-sub">'+(s.plan===null?"尚未上传本层楼层图。":"暂无可读取的楼层图资料。")+"</p>":e.kind==="outdoor"?'<p class="pacom-row-sub">'+(e.boundary?.length?"已登记区域边界。":"尚无可显示的区域边界。")+"</p>":e.floors.length?zs([e],!0):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}function ja(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Dd(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function da(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const eo={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},xs={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},To={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},lo={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Di=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Dr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Pi=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Pd=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function bn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Pd.has(e.hardwareBinding.protocol))}function Pr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function gs(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const ql={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Ti={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Td=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Rd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function to(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const $=/^\d+$/.test(l[1])?Number(l[1]):ql[l[1]];if($)return`B${$}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const p=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(p)return`${Number(p[1])}F`;const f=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(f){const $=/^\d+$/.test(f[1])?Number(f[1]):ql[f[1]];if($)return`${$}F`}return null}function Ki(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function ks(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await Ki(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const p=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),f=Math.max(1,Math.round(i.naturalWidth*p)),$=Math.max(1,Math.round(i.naturalHeight*p)),r=document.createElement("canvas");r.width=f,r.height=$;const c=r.getContext("2d");if(!c){s(n);return}c.drawImage(i,0,0,f,$);const h=r.toDataURL("image/webp",a);s(h.length>0&&h.length<n.length?h:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function Al(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Tr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!kc(t.devices,e.deviceCount,a)}function Bd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function Yi(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!Tr(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function fn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=Bd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&Tr(t,n,e.isDemoMode?"demo":"live"),p=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),f=Yi(e,t.floorId),$=f?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:f?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:$};if(t.status==="draft")return{actionLabel:p?"已退回整改":"阶段留档",badgeLabel:p?"已退回":"阶段留档",badgeCls:p?"pacom-badge--critical":"pacom-badge--warning",validityLabel:p?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:p,canSignOff:!1,latestEffectiveVersion:$};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:$};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:$};const r=e.tree.floors.find(S=>S.id===t.floorId),c=e.tree.buildings.find(S=>S.id===r?.buildingId),h=e.session.scope,k=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),b=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:k?b?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:k?b?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(k&&!b&&h.canReceiveDelivery&&!h.allowedZoneIds?.length&&c?.projectId===t.projectId&&h.allowedProjectIds.includes(t.projectId)&&h.allowedBuildingIds.includes(c.id)&&h.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:$}}function Rr(e,t,a){const n=a??mo(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:Yi(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",p=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:p,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function mo(e,t){const a=e.tree.floors.find(u=>u.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],p=e.deferredFloorIds.has(t),f=!!a?.plan,$=i.filter(u=>!!u.planPoint).length,r=i.filter(u=>u.physicalInstalled&&!!u.hardwareBinding).length,c=i.filter(u=>u.connectivity==="online").length,h=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),k=!h||h.dirty||!h.lastSyncedAt,b=e.planChangeAlerts[t]??null,S=On(a),w=e.floorFttRecords[t],v=w?.edgeSyncVersion!=null?w.edgeSyncVersion===h?.version:!!(w?.configSignature&&w.configSignature===e.floorCurrentSignatures?.[t]),m=!k&&!b&&!S&&v&&w?.floorId===t&&w.deviceCount===i.length&&Number.isFinite(Date.parse(w.passedAt))?w:null,M=[];return e.floorCurrentSignatures?.[t]||M.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&M.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&M.push("全层验收需要完整楼层权限"),p||(s==="forbidden"?M.push(l||"无权查看本层设备（403）"):s==="error"?M.push(l||"设备列表加载失败"):(f||M.push("待上传平面底图"),i.length===0&&M.push("本层尚无登记设备"),i.length>0&&$<i.length&&M.push(`未标记 ${i.length-$} 台`),i.length>0&&r<i.length&&M.push(`待绑定或复核 ${i.length-r} 台`),i.length>0&&c<i.length&&M.push(`待入网或离线 ${i.length-c} 台`),k&&M.push("待同步边缘配置"),b&&M.push("换图后待核对点位"),S&&M.push("管理边界待复核"),a&&e.tree.zones.some(u=>u.floorId===t&&go(u,a))&&M.push("功能区轮廓待复核"),i.length>0&&!m&&M.push("尚未通过全层自检（FTT）"))),{hasPlan:f,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:$,boundVerifiedCount:r,onlineCount:c,syncDirty:k,planAlert:b,fttRecord:m,deferred:p,blockers:M,readyForFormalFreeze:!p&&s==="loaded"&&i.length>0&&M.length===0}}function zd(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function Xi(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function Bn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${je("info",14)}</button>`}function Od(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const Tn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),Nd=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Pn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):Nd(Tn(a.north)+t.y*(Tn(a.south)-Tn(a.north))),crs:e.crs}}function Fa(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(Tn(t.lat)-Tn(a.north))/(Tn(a.south)-Tn(a.north))}}function an(e,t){if(!zn(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Ho(n.source,t))?.display;return zn(a)&&a.crs===e.crs?a:void 0}function ya(e,t){if(!e||!zn(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function zn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Ha(e.crs)}function Os(e){const t=e.bounds;if(!zn({lng:t.west,lat:t.north,crs:e.crs})||!zn({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Ns(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function Ud(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=e.querySelector("[role=status]"),p=l.querySelector(".reg-map-pin");let f;const $=async()=>{if(f?.abort(),!e.open||!l.hidden||!n?.confirmed)return;const r=f=new AbortController;i.textContent="正在读取地图…";try{const c=await a.frame({city:t.city,province:t.province,center:n},r.signal);if(r.signal.aborted)return;const h=Os(c),k=an(c,n);if(!k||!ya(c,k)){i.textContent=n.crs!==c.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=h,await s.decode(),r.signal.aborted)return;const b=Fa(c,k);p.style.left=b.x*100+"%",p.style.top=b.y*100+"%",Ns(l.querySelector("figcaption"),c),l.hidden=!1,i.textContent=""}catch{r.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",$),()=>{f?.abort(),e.removeEventListener("toggle",$)}}function Hd(e,t,a,n,s,l,i,p){const f=A=>e.querySelector(A),$=f("[name=pAddr]"),r=f("#reg-places"),c=f("#reg-map"),h=f("[data-map-canvas]"),k=f("[data-map-image]"),b=f(".reg-map-pin"),S=f("[data-map-attribution]"),w=f("[data-map-toggle]"),v=f("[data-map-status]"),m=f("[data-search-status]"),M=e.querySelector("[data-map-keep-address]");let u=!1;const Y=()=>p?p.preview():t.location;let z,U=!1,se=[],B=-1,le,ye,Be,ve,Fe={x:.5,y:.5},Pe=1,Ce=0,Te=0,qe=1,L=1;const R=(A,J,Q)=>Math.max(J,Math.min(Q,A)),H=A=>{m.textContent=A,m.hidden=!A};function V(){clearTimeout(le),ye?.abort(),se=[],B=-1,r.hidden=!0,$.setAttribute("aria-expanded","false"),$.removeAttribute("aria-activedescendant"),H("")}function xe(){if(!U||!z||!t.open||!h.clientWidth||!k.naturalWidth)return;const A=h.clientWidth,J=h.clientHeight,Q=Math.max(A/k.naturalWidth,J/k.naturalHeight)*Pe;qe=k.naturalWidth*Q,L=k.naturalHeight*Q,Ce=R(A/2-Fe.x*qe,A-qe,0),Te=R(J/2-Fe.y*L,J-L,0),Fe={x:(A/2-Ce)/qe,y:(J/2-Te)/L},Object.assign(k.style,{width:qe+"px",height:L+"px",left:Ce+"px",top:Te+"px"});const me=an(z,t.pending??Y());if(b.hidden=!ya(z,me),me&&!b.hidden){const oe=Fa(z,me);b.style.left=Ce+oe.x*qe+"px",b.style.top=Te+oe.y*L+"px"}}function Le(){c.hidden=!t.open,w.setAttribute("aria-expanded",String(t.open)),f("[data-map-confirm]").disabled=!U||!ya(z,t.pending),f("[data-map-use-address]").hidden=!t.nearby||!ya(z,t.pending),M&&(M.hidden=!t.pending&&!t.needsReview),t.open&&U&&t.pending&&!ya(z,t.pending)&&(v.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function K(A){Be?.abort(),ve?.abort();const J=Be=new AbortController;z=void 0,U=!1,k.hidden=!0,b.hidden=!0,S.hidden=!0,v.textContent="正在读取底图…",Le();try{if(!a)throw Error();const Q=await a.frame({...n(),center:A,zoom:t.zoom},J.signal);if(J.signal.aborted||i.aborted)return;const me=Os(Q);z=Q,Pe=1;const oe=an(Q,A);if(Fe=oe&&ya(Q,oe)?Fa(Q,oe):{x:.5,y:.5},k.src=me,await k.decode(),J.signal.aborted||i.aborted)return;U=!0,k.hidden=!1,Ns(S,Q);const be=Y();v.textContent=t.nearby||(t.pending?"请核对落点":be&&be.crs!==Q.crs&&an(Q,be)?"原位置已按底图配准显示，可重新选点。":be&&be.crs!==Q.crs?`当前坐标为 ${bo(be.crs)}，此底图为 ${bo(Q.crs)}。可重新选点。`:"点击地图选择位置"),xe(),Le()}catch{if(J.signal.aborted||i.aborted)return;v.textContent="此范围的底图暂不可用，可保留手填地址。",Le()}}function ce(A){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},V(),t.open=!0,Le(),K(A??t.pending??Y())}function ue(A){Be?.abort(),ve?.abort(),t.open=!1,A&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,Le(),w.focus({preventScroll:!0})}async function he(A,J){t.pending=A,t.source=J,t.nearby=void 0,v.textContent="落点待确认",xe(),Le(),ve?.abort();const Q=ve=new AbortController;try{const me=await a?.reverse(A,Q.signal);if(Q.signal.aborted||i.aborted)return;t.nearby=me?.address??me?.label,U&&ya(z,t.pending)&&(v.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),Le()}catch{!Q.signal.aborted&&!i.aborted&&(v.textContent=U&&ya(z,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function ke(A){const J=se[A];J&&(V(),zn(J.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(J),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,zn(J.point)?(ce(J.point),he(J.point,"search"),h.focus({preventScroll:!0})):(p?.invalidate(),t.open&&ue(!1),Le(),$.focus()))}function P(){t.beforeMap=void 0,p?.invalidate(),V(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,ve?.abort(),t.open&&(Be?.abort(),t.open=!1),Le()}$.addEventListener("compositionstart",()=>{u=!0,V()}),$.addEventListener("compositionend",()=>{u=!1,F()}),$.addEventListener("input",F);function F(){P();const A=$.value.trim();if(u||A.length<2||!a)return;const J=ye=new AbortController;le=setTimeout(async()=>{try{const Q=await a.search(A,n(),J.signal);if(J.signal.aborted||i.aborted)return;se=Q.slice(0,8),r.replaceChildren(),B=-1,se.forEach((me,oe)=>{const be=document.createElement("div");be.id="reg-place-"+oe,be.dataset.place=String(oe),be.setAttribute("role","option"),be.setAttribute("aria-selected","false"),be.textContent=me.label,r.append(be)}),r.hidden=!se.length,$.setAttribute("aria-expanded",String(!!se.length)),H(se.length?"":"未找到候选，可保留手填地址。")}catch{!J.signal.aborted&&!i.aborted&&H("地址检索暂不可用，可保留手填地址。")}},250)}r.addEventListener("pointerdown",A=>A.preventDefault()),r.addEventListener("click",A=>{const J=A.target.closest("[data-place]");J&&ke(Number(J.dataset.place))}),$.addEventListener("blur",()=>V()),$.addEventListener("keydown",A=>{if(u||A.isComposing||A.keyCode===229||!se.length)return;if(A.key==="Enter"&&B>=0){A.preventDefault(),ke(B);return}if(!["ArrowDown","ArrowUp"].includes(A.key))return;A.preventDefault(),B=R(B+(A.key==="ArrowDown"?1:-1),0,se.length-1),Array.from(r.children).forEach((Q,me)=>Q.setAttribute("aria-selected",String(me===B)));const J=r.children[B];$.setAttribute("aria-activedescendant",J.id),J.scrollIntoView({block:"nearest"})}),w.onclick=()=>{t.open?ue(!0):(ce(),h.focus({preventScroll:!0}))},f("[data-map-confirm]").onclick=()=>{if(!U||!t.pending||!ya(z,t.pending))return;const A=t.pending,J=t.location;(!J?.confirmed||!Ho(J,A))&&(t.location={...A,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),p?.reset(),t.needsReview=!1,ue(!1)},f("[data-map-cancel]").onclick=()=>ue(!0);function ne(){t.location=void 0,p?.reset(),t.needsReview=!1,ue(!1),(e.querySelector("[data-manual-position] > summary")??$).focus()}f("[data-map-address-only]").onclick=ne,M&&(M.onclick=ne),f("[data-map-use-address]").onclick=()=>{t.nearby&&($.value=t.nearby,l())};function Se(A){!z||!U||(z.extentLabel?(Pe=R(Pe*2**A,1,8),xe()):(t.zoom=R(t.zoom+A,3,18),K(Pn(z,Fe))))}e.querySelectorAll("[data-map-zoom]").forEach(A=>A.onclick=()=>Se(Number(A.dataset.mapZoom)));let Ae;h.addEventListener("pointerdown",A=>{!U||A.button!==0||A.target.closest("button,a")||(h.setPointerCapture(A.pointerId),Ae={id:A.pointerId,x:A.clientX,y:A.clientY,start:{...Fe},moved:!1})}),h.addEventListener("pointermove",A=>{if(!Ae||A.pointerId!==Ae.id)return;const J=A.clientX-Ae.x,Q=A.clientY-Ae.y;Math.abs(J)+Math.abs(Q)>4&&(Ae.moved=!0),Ae.moved&&(Fe={x:Ae.start.x-J/qe,y:Ae.start.y-Q/L},xe())}),h.addEventListener("pointercancel",()=>{Ae=void 0}),h.addEventListener("pointerup",A=>{if(!Ae||A.pointerId!==Ae.id||!z||!U)return;const J=Ae;if(Ae=void 0,J.moved){if(!z.extentLabel){const me={x:J.start.x-(A.clientX-J.x)/qe,y:J.start.y-(A.clientY-J.y)/L};K(Pn(z,me))}return}const Q=h.getBoundingClientRect();he(Pn(z,{x:R((A.clientX-Q.left-Ce)/qe,0,1),y:R((A.clientY-Q.top-Te)/L,0,1)}),"map")}),h.addEventListener("keydown",A=>{if(A.target!==h||!z||!U)return;if(A.key==="Enter"||A.key===" "){A.preventDefault(),t.pending?f("[data-map-confirm]").focus():he(Pn(z,Fe),"map");return}const J=+(A.key==="ArrowRight")-+(A.key==="ArrowLeft"),Q=+(A.key==="ArrowDown")-+(A.key==="ArrowUp");if(J||Q){A.preventDefault();const me=an(z,t.pending??Y()),oe=me&&ya(z,me)?Fa(z,me):Fe,be={x:R(oe.x+J*12/qe,0,1),y:R(oe.y+Q*12/L,0,1)};Fe=be,he(Pn(z,be),"map")}else(A.key==="+"||A.key==="-")&&(A.preventDefault(),Se(A.key==="+"?1:-1))}),e.addEventListener("keydown",A=>{u||A.isComposing||A.keyCode===229||A.key!=="Escape"||r.hidden&&!t.open||(A.preventDefault(),A.stopPropagation(),r.hidden?ue(!0):V())});const Xe=new ResizeObserver(xe);return Xe.observe(h),i.addEventListener("abort",()=>{V(),Be?.abort(),ve?.abort(),Xe.disconnect()},{once:!0}),t.open?ce():Le(),{regionChanged:P}}const tn=(e,t,a=!1)=>'<button type="button" class="pacom-btn'+(a?" pacom-btn--primary":"")+'" data-sp="'+e+'">'+t+"</button>",Fn=e=>e instanceof Error?e.message:"操作失败，请重试。";function Br(e){const t=e.trim().split(/[\s,，、]+/).filter(Boolean);if(t.some(a=>!/^B([1-9]|10)$/i.test(a)))throw Error("请按 B1、B2 的格式填写楼层号。");return t.map(a=>-Number(a.slice(1)))}function Wd(e,t,a,n,s,l){const i=a==="outdoor",p=i?"室外区域":"共用地下空间",f=document.createElement("dialog");f.className="sp-dialog",f.setAttribute("aria-label","创建"+p),f.innerHTML="<form><h2>创建"+p+'</h2><p class="sp-sub">'+o(t.name)+'</p><label>名称<input required maxlength="100" name="spaceName" value="'+p+'"></label><label>用途<input name="usage" maxlength="120"></label>'+(i?"":'<label>地下楼层<input name="levels" placeholder="例如 B1、B2"></label>')+(n.length?"<fieldset><legend>关联楼宇</legend>"+n.map(b=>'<label><input type="checkbox" name="building" value="'+o(b.id)+'">'+o(b.name)+"</label>").join("")+"</fieldset>":"")+'<p role="alert"></p><footer>'+tn("cancel","取消")+'<button class="pacom-btn pacom-btn--primary" type="submit">创建</button></footer></form>',e.append(f),f.showModal();const $=f.querySelector("form");$.querySelector("[name=spaceName]").select();let c=!1;const h=crypto.randomUUID(),k=()=>{f.close(),f.remove(),l.isConnected&&l.focus({preventScroll:!0})};f.oncancel=b=>{b.preventDefault(),c||k()},f.querySelector("[data-sp=cancel]").onclick=k,$.onsubmit=async b=>{if(b.preventDefault(),c)return;const S=new FormData($),w=$.querySelector("[role=alert]");try{const v={kind:a,requestId:h,name:String(S.get("spaceName")??"").trim(),usage:String(S.get("usage")??"").trim(),relatedBuildingIds:S.getAll("building").map(String),levels:Br(String(S.get("levels")??""))};c=!0,$.inert=!0,await s(v),f.isConnected&&k()}catch(v){w.textContent=Fn(v)}finally{$.inert=!1,c=!1}}}function Vd(e,t,a){if(e.kind==="shared-underground"&&!t)return a?tn("levels",je("plus",16)+" 添加地下楼层"):"";const n=Hi(e,t||void 0),s=n.draft??n.current;return'<section class="sp-sheet" data-sheet-version="'+(s?.planVersion??0)+'">'+(s?'<div class="sp-sheet-heading"><h3>'+o(s.fileName)+"</h3><span>"+(n.draft?"独立预览 · 待校准":"已校准 · V"+s.planVersion)+'</span></div><div class="sp-preview"><img alt="图纸独立预览" src="'+o(s.imageUrl)+'"><div class="sp-points"></div></div>'+(n.current&&n.draft?'<p class="sp-sub">园区地图继续使用已校准的 V'+n.current.planVersion+"。</p>":""):"")+'<div class="sp-buttons">'+(a?tn("upload",je("upload",16)+(s?" 更换图纸":" 上传图纸"))+(n.draft?tn("calibrate","校准位置",!0)+tn("discard","放弃待校准图"):"")+(e.kind==="outdoor"?tn("boundary",e.boundary?.length?"编辑边界":"绘制边界"):""):"")+'</div><input type="file" aria-label="选择空间图纸" accept="image/png,image/jpeg,image/webp" hidden><p role="alert"></p></section>'}function Zd(e,t,a,n,s,l,i){const p=new AbortController,f=a||void 0,$=m=>e.querySelector(m),r=(m,M)=>{const u=$('[data-sp="'+m+'"]');u&&(u.onclick=M)},c=e.querySelector(".sp-sheet");let h=!1;async function k(m){if(h||!e.isConnected)return;h=!0,e.setAttribute("aria-busy","true");const M=e.querySelector(".sp-edit [role=alert]")??e.querySelector(".sp-sheet>[role=alert],.sp-levels [role=alert]");try{await l(m)}catch(u){M&&(M.textContent=Fn(u))}finally{h=!1,e.removeAttribute("aria-busy")}}if(r("levels",()=>{if($(".sp-levels"))return;const m=document.createElement("form");m.className="sp-levels",m.innerHTML='<label>地下楼层<input name="levels" required placeholder="例如 B3、B4"></label><p role="alert"></p><button class="pacom-btn" type="submit">添加</button>',e.append(m),m.querySelector("input").focus(),m.onsubmit=M=>{M.preventDefault();try{k({op:"levels",levels:Br(m.querySelector("input").value)})}catch(u){m.querySelector("[role=alert]").textContent=Fn(u)}}}),!c)return()=>p.abort();const b=Hi(t,f),S=b.draft,w=c.querySelector("input");if(r("upload",()=>w.click()),w.oncancel=()=>$("[data-sp=upload]")?.focus(),w.onchange=async()=>{const m=w.files?.[0];if(!m||h)return;const M=c.querySelector("[role=alert]");try{if(m.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const u=await Ki(m),Y=new Image;Y.src=u,await Y.decode(),p.signal.aborted||await k({op:"upload",floorId:f,fileName:m.name,imageUrl:u,widthPx:Y.naturalWidth,heightPx:Y.naturalHeight})}catch(u){M.textContent=Fn(u)}finally{w.value=""}},r("discard",()=>void k({op:"discard",floorId:f})),f&&b.current&&!S&&i){const m=c.querySelector(".sp-preview img");i(f).then(M=>{if(p.signal.aborted)return;const u=c.querySelector(".sp-points"),Y=M.flatMap(se=>{const B=se.planPoint&&Ic(b,se.planPoint.planVersion,se.planPoint);return B?[{pt:B,name:se.name}]:[]});function z(){const se=Math.min(m.clientWidth/(m.naturalWidth||1),m.clientHeight/(m.naturalHeight||1)),B=m.naturalWidth*se,le=m.naturalHeight*se;u.style.inset="auto",u.style.left=(m.clientWidth-B)/2+"px",u.style.top=(m.clientHeight-le)/2+"px",u.style.width=B+"px",u.style.height=le+"px"}u.innerHTML=Y.map(({pt:se,name:B})=>'<span class="sp-device" role="img" aria-label="'+o(B)+'" title="'+o(B)+'" style="left:'+100*se.x+"%;top:"+100*se.y+'%"></span>').join("");const U=new ResizeObserver(z);U.observe(m),m.addEventListener("load",z,{signal:p.signal}),z(),p.signal.addEventListener("abort",()=>U.disconnect(),{once:!0})}).catch(()=>{p.signal.aborted||(c.querySelector("[role=alert]").textContent="本层设备点位暂不可读取。")})}function v(m){if(e.querySelector(".sp-edit"))return;const M=S;if(!m&&!M)return;const u=document.createElement("form");u.className="sp-edit",e.classList.add("sp-editing"),c.hidden=!0,u.innerHTML="<h3>"+(m?"绘制室外边界":"校准位置")+'</h3><p class="sp-sub">'+(m?"按边界顺序选点，可直接输入测绘坐标。":"先在图纸上选点，再选择园区对应位置或填入测绘坐标。至少三个控制点和一个独立检查点。")+'</p><div class="sp-panels">'+(m?"":'<figure><figcaption>图纸</figcaption><div class="sp-image"><img alt="校准图纸" src="'+o(M.imageUrl)+'"></div></figure>')+'<figure><figcaption>园区位置</figcaption><div class="sp-image sp-reference"><span>正在读取园区底图…</span></div><small class="sp-credit"></small></figure></div><div class="sp-fields">'+(m?"":'<label>图上 X（%）<input name="x" type="number" min="0" max="100" step="any"></label><label>图上 Y（%）<input name="y" type="number" min="0" max="100" step="any"></label>')+'<label>经度<input name="lng" type="number" step="any"></label><label>纬度<input name="lat" type="number" step="any"></label><label>坐标系<select name="crs"><option>CGCS2000</option><option>WGS84</option></select></label>'+(m?"":'<label>点类型<select name="role"><option value="control">控制点</option><option value="check">检查点</option></select></label>')+tn("add","添加点")+'</div><ol class="sp-pair-list"></ol>'+(m?"":'<label class="sp-tolerance">允许误差（m）<input name="tolerance" type="number" step="any" min="0" placeholder="按项目测量要求填写"></label>')+'<p role="status"></p><p role="alert"></p><footer>'+tn("cancel-edit","取消")+(m?"":tn("verify","检查偏差"))+'<button type="submit" class="pacom-btn pacom-btn--primary">'+(m?"保存边界":"确认校准")+"</button></footer>",e.append(u);const Y=L=>u.elements.namedItem(L),z=u.querySelector("[role=alert]"),U=u.querySelector("[role=status]");let se;const B=m?(t.boundary??[]).map(L=>({ground:L,image:{x:0,y:0},check:!1})):[];B[0]&&(Y("crs").value=B[0].ground.crs);const le=u.querySelector("ol");function ye(){le.innerHTML=B.map((V,xe)=>"<li>"+(m?"顶点":V.check?"检查点":"控制点")+" "+(xe+1)+"<span>"+V.ground.lng.toFixed(6)+"°, "+V.ground.lat.toFixed(6)+'°</span><button type="button" data-remove="'+xe+'" aria-label="移除第 '+(xe+1)+' 个点">'+je("x",14)+"</button></li>").join("");for(const V of u.querySelectorAll(".sp-dot"))V.remove();const L=u.querySelector(".sp-panels figure:first-child .sp-image"),R=u.querySelector(".sp-reference"),H=(V,xe,Le)=>{const K=V.querySelector("img");if(!K?.naturalWidth)return;const ce=Math.min(V.clientWidth/K.naturalWidth,V.clientHeight/K.naturalHeight),ue=K.naturalWidth*ce,he=K.naturalHeight*ce,ke=document.createElement("span");ke.className="sp-dot",ke.textContent=String(Le+1),ke.style.left=(V.clientWidth-ue)/2+ue*xe.x+"px",ke.style.top=(V.clientHeight-he)/2+he*xe.y+"px",V.append(ke)};B.forEach((V,xe)=>{!m&&L&&H(L,V.image,xe),se&&V.ground.crs===se.crs&&H(R,Fa(se,V.ground),xe)})}const Be=new AbortController;p.signal.addEventListener("abort",()=>Be.abort(),{once:!0});const ve=u.querySelector(".sp-reference");s?s.frame({purpose:"directory",center:n.location,province:n.province,city:n.city},Be.signal).then(async L=>{const R=new Image;R.alt="园区定位底图",R.src=Os(L),await R.decode(),!Be.signal.aborted&&(se=L,ve.replaceChildren(R),Ns(u.querySelector(".sp-credit"),L),ye())}).catch(()=>{Be.signal.aborted||(ve.textContent="底图暂不可用，请输入测绘坐标。")}):ve.textContent="请输入测绘坐标。";const Fe=new ResizeObserver(ye);Fe.observe(ve),Be.signal.addEventListener("abort",()=>Fe.disconnect(),{once:!0}),u.addEventListener("click",L=>{const R=L.target,H=R.closest(".sp-image"),V=H?.querySelector("img");if(H&&V?.naturalWidth){const Le=H.getBoundingClientRect(),K=Math.min(Le.width/V.naturalWidth,Le.height/V.naturalHeight),ce=V.naturalWidth*K,ue=V.naturalHeight*K,he={x:(L.clientX-Le.left-(Le.width-ce)/2)/ce,y:(L.clientY-Le.top-(Le.height-ue)/2)/ue};if(he.x<0||he.x>1||he.y<0||he.y>1)return;if(H===ve&&se){const ke=Pn(se,he);Y("lng").value=ke.lng.toFixed(8),Y("lat").value=ke.lat.toFixed(8),Y("crs").value=ke.crs}else m||(Y("x").value=(he.x*100).toFixed(4),Y("y").value=(he.y*100).toFixed(4))}const xe=R.closest("[data-remove]");xe&&(B.splice(Number(xe.dataset.remove),1),ye(),U.textContent="")});const Pe=L=>{if(!Y(L).value.trim())throw Error("请补齐本组点位。");return Number(Y(L).value)};u.querySelector("[data-sp=add]").onclick=()=>{try{const L={lng:Pe("lng"),lat:Pe("lat"),crs:Y("crs").value};if(!jc(L)||B.some(H=>H.ground.crs!==L.crs))throw Error("请核对经纬度并使用同一坐标系。");const R=m?{x:0,y:0}:{x:Pe("x")/100,y:Pe("y")/100};if(R.x<0||R.x>1||R.y<0||R.y>1)throw Error("图上坐标应在 0 至 100% 之间。");B.push({ground:L,image:R,check:!m&&Y("role").value==="check"});for(const H of m?["lng","lat"]:["x","y","lng","lat"])Y(H).value="";!m&&B.filter(H=>!H.check).length>=3&&(Y("role").value="check"),ye(),z.textContent="",U.textContent=""}catch(L){z.textContent=Fn(L)}};const Ce=()=>{const L=u.querySelector(".sp-image img");return{widthPx:M.widthPx||L?.naturalWidth||0,heightPx:M.heightPx||L?.naturalHeight||0}},Te=()=>{const{widthPx:L,heightPx:R}=Ce(),H=Ec(L,R,B,Pe("tolerance"));U.textContent="最大偏差 "+H.maxErrorM.toFixed(2)+" m，符合本次允许误差。",z.textContent=""},qe=u.querySelector("[data-sp=verify]");qe&&(qe.onclick=()=>{try{Te()}catch(L){U.textContent="",z.textContent=Fn(L)}}),u.onsubmit=L=>{L.preventDefault();try{m||Te(),k(m?{op:"boundary",vertices:B.map(R=>R.ground)}:{op:"calibrate",floorId:f,planVersion:M.planVersion,...Ce(),pairs:B,toleranceM:Pe("tolerance")})}catch(R){z.textContent=Fn(R)}},u.querySelector("[data-sp=cancel-edit]").onclick=()=>{Be.abort(),u.remove(),c.hidden=!1,e.classList.remove("sp-editing"),$("[data-sp="+(m?"boundary":"calibrate")+"]")?.focus()},ye(),u.querySelector("input")?.focus()}return r("calibrate",()=>v(!1)),r("boundary",()=>v(!0)),()=>p.abort()}function zr(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(r=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),r&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const r=s.getBoundingClientRect(),{width:c,height:h}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-c-8,r.right-c))+"px",n.style.top=Math.max(8,Math.min(innerHeight-h-8,r.bottom+h+14<innerHeight?r.bottom+6:r.top-h-6))+"px"}function p(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function f(r,c){l();const h=document.getElementById(r.getAttribute("aria-controls")??"");if(!h||!e.contains(h))return;n=h,s=r,r.setAttribute("aria-expanded","true"),n.showPopover(),i();const k=p();(c==="first"?k[0]:c==="last"?k.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",r=>{const c=r.target.closest("[data-project-more],[data-space-create-menu]");c?c===s?l(!0):f(c,r.detail===0?"first":void 0):r.target.closest("[role=menuitem]")&&l()},a);const $=r=>{const c=r.target;n&&!n.contains(c)&&!s?.contains(c)&&l()};return document.addEventListener("pointerdown",$,{...a,capture:!0}),document.addEventListener("focusin",$,a),e.addEventListener("keydown",r=>{const c=r.target.closest("[data-project-more],[data-space-create-menu]");if(c&&(r.key==="ArrowDown"||r.key==="ArrowUp")){r.preventDefault(),r.stopPropagation(),f(c,r.key==="ArrowUp"?"last":"first");return}if(!n)return;if(r.key==="Escape"){r.preventDefault(),r.stopPropagation(),l(!0);return}if(r.key==="Tab"){l(!0);return}const h=p(),k=h.indexOf(document.activeElement),b={ArrowDown:(k+1)%h.length,ArrowUp:k<=0?h.length-1:k-1,Home:0,End:h.length-1}[r.key];b!==void 0&&(r.preventDefault(),r.stopPropagation(),h[b]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}const Ri=38*Math.PI/180,bi=(e,t,a)=>Math.min(Math.max(e,t),a);function Bi(e,t,a){return{x:t,y:e.tilted?a/Math.cos(Ri):a}}function Ro(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(Ri)-n*t.scale*Math.sin(Ri):l;return{x:e.width/2+s,y:e.height/2+i}}function fo(e,t){const a=Bi(e,e.width/2,-e.height/2),n=Bi(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=bi(t.scale,l,Math.max(l*6,3));return{scale:i,x:bi(t.x,s/i,e.imageWidth-s/i),y:bi(t.y,-a.y/i,e.imageHeight-n.y/i)}}function Gd(e,t,a=0){if(!t.length)return fo(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(b=>b.x),s=t.map(b=>b.y),l=Math.min(...n),i=Math.max(...n),p=Math.min(...s),f=Math.max(...s),$=Math.min(.65*e.width,Math.max(1,e.width-a-24)),r=Math.min($/Math.max(1,i-l),.53*e.height/Math.max(1,f-p),2),c=fo(e,{x:(l+i)/2,y:(p+f)/2,scale:r}),k=e.width/2+(i-c.x)*c.scale-(e.width-a);return k<=0?c:fo(e,{...c,x:c.x+k/c.scale})}function Kd(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(p=>[p,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const p=i.footprint;if(!p.length||!p.every(m=>m&&ya(e,{lng:m.lng,lat:m.lat,crs:m.crs??e.crs})))continue;const f=p.map(m=>Fa(e,{...m,crs:e.crs})),$=f[f.length-1];$.x===f[0].x&&$.y===f[0].y&&f.pop();let r=1/0,c=-1/0,h=1/0,k=-1/0;for(const m of f)r=Math.min(r,m.x),c=Math.max(c,m.x),h=Math.min(h,m.y),k=Math.max(k,m.y);if(!(c>r&&k>h)||!Lc(f.map(m=>({x:(m.x-r)/(c-r),y:(m.y-h)/(k-h)}))))continue;const b=p.reduce((m,M)=>m+M.lat,0)/p.length,S=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(b*Math.PI/180);if(!(S>0))continue;const w=f.map(m=>({x:m.x*t,y:m.y*a})),v=i.heightMeters*t/S;Number.isFinite(v)&&l.push({base:w,height:v,depth:k*a})}return l.sort((i,p)=>i.depth-p.depth)}function Yd(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,p){const f=document.createElementNS("http://www.w3.org/2000/svg","polygon");f.setAttribute("class",p),f.setAttribute("points",i.map($=>$.x+","+$.y).join(" ")),s.append(f)}for(const i of t){const p=i.base.map(r=>Ro(a,n,r)),f=i.base.map(r=>Ro(a,n,r,i.height)),$=i.base.map((r,c)=>{const h=(c+1)%i.base.length;return{depth:r.y+i.base[h].y,points:[p[c],p[h],f[h],f[c]]}});for(const r of $.sort((c,h)=>c.depth-h.depth))l(r.points,"wall");l(f,"roof")}e.replaceChildren(s)}const Xd=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}];function Jd(e,t,a,n){const s=e.querySelector(".map-plan-layer"),l=t.flatMap(h=>h.floors.map(k=>({id:k.id,name:k.name,space:h}))),i=[];for(const h of t){const k=h.kind==="outdoor"?[void 0]:h.floors.map(b=>b.id);for(const b of k){const S=Hi(h,b).current;S?.calibration&&i.push({space:h,floor:b,drawing:S})}}i.some(h=>h.floor===a.plane)||delete a.plane;const p=h=>Xd.map(k=>Cc(qc(h.drawing),k)),f=i.flatMap(p),$=e.querySelector(".sp-map-plane");let r;if(l.length){const h=new Set(l.map(b=>b.space.id)).size>1;$.innerHTML='<select aria-label="地图显示层"><option value="">地表</option>'+l.map(b=>'<option value="'+o(b.id)+'">'+o(h?b.name+" · "+b.space.name:b.name)+"</option>").join("")+"</select>";const k=$.querySelector("select");k.value=a.plane??"",k.onchange=()=>{const b=l.find(w=>w.id===k.value),S=b&&i.find(w=>w.floor===b.id);if(b&&(!S||r&&!p(S).every(w=>r(w)))){k.value=a.plane??"";const w=document.createElement("button");w.type="button",w.hidden=!0,w.dataset.showSpace=b.space.id,w.dataset.spaceFloor=b.id,e.append(w),w.click(),w.remove();return}a.plane=b?.id,n()}}else $.hidden=!0;function c(h){r=h,e.toggleAttribute("data-underground",!!a.plane);const k=new Map([...s.querySelectorAll(":scope > g")].map(S=>[S.dataset.space,S])),b="http://www.w3.org/2000/svg";for(const S of i.filter(w=>w.floor===a.plane)){const w=S.floor??S.space.id,v=p(S).map(h);if(!v.every(se=>!!se))continue;const[m,M,u]=v;let Y=k.get(w);if(!Y){Y=document.createElementNS(b,"g"),Y.dataset.space=w;const se=document.createElementNS(b,"image");if(se.dataset.space=w,se.setAttribute("width","1"),se.setAttribute("height","1"),se.setAttribute("preserveAspectRatio","none"),se.setAttribute("aria-label",S.drawing.fileName),se.setAttribute("href",S.drawing.imageUrl),Y.append(se),s.append(Y),!S.floor&&S.space.boundary?.length){const B=document.createElementNS(b,"clipPath");B.id="clip-"+crypto.randomUUID(),B.append(document.createElementNS(b,"polygon")),Y.prepend(B),Y.setAttribute("clip-path","url(#"+B.id+")")}}const z=Y.querySelector("image"),U=Y.querySelector("polygon");if(U){const se=S.space.boundary.map(h);U.setAttribute("points",se.every(B=>!!B)?se.map(B=>B.x+","+B.y).join(" "):"")}k.delete(w),z.setAttribute("transform","matrix("+[M.x-m.x,M.y-m.y,u.x-m.x,u.y-m.y,m.x,m.y].join(" ")+")"),z.setAttribute("opacity",S.floor?"0.94":"0.68")}for(const S of k.values())S.remove()}return{reference:f,paint:c,fitPoints(h){return f.flatMap(k=>{const b=an(h,k);return b?[Fa(h,b)]:[]})}}}function Qd(e){const t=e[0];if(!t)return;const a=e.filter(c=>c.crs===t.crs),n=a.map(c=>c.lng),s=a.map(c=>c.lat),l=(Math.max(...n)+Math.min(...n))/2,i=(Math.max(...s)+Math.min(...s))/2,p=Math.cos(i*Math.PI/180),f=Math.max(25e-5,(Math.max(...n)-Math.min(...n))*p/2,(Math.max(...s)-Math.min(...s))/2)*1.5,$=document.createElement("canvas");$.width=$.height=1024;const r=$.getContext("2d");r.fillStyle="#fafafa",r.fillRect(0,0,1024,1024),r.strokeStyle="#d9ddde";for(let c=0;c<=1024;c+=64)r.beginPath(),r.moveTo(c,0),r.lineTo(c,1024),r.moveTo(0,c),r.lineTo(1024,c),r.stroke();return{crs:t.crs,projection:"web-mercator",bounds:{west:l-f/p,east:l+f/p,north:i+f,south:i-f},imageUrl:$.toDataURL(),attribution:"园区坐标网",attributionUrl:""}}function ep(e,t,a,n,s,l,i=[]){const p=t.length?Wo(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",f=i.filter(A=>A.boundary&&A.boundary.length>=3&&A.boundary.every(J=>Rn(J)&&Ha(J.crs))),$=t.filter(A=>{const J=Xt(A);return J.location?.confirmed&&Rn(J.location)&&Ha(J.location.crs)}),r=(A,J,Q)=>`<button type="button" data-map-tool="${A}" aria-label="${J}">${Q}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${p}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <svg class="map-plan-layer" aria-label="已校准空间图纸"></svg><div class="map-gesture" tabindex="0" role="group" aria-label="${p}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="项目直属空间边界"></svg><div class="map-markers"></div><label class="sp-map-plane"></label>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${r("layer","切换底图",je("map"))}</div>
        <div role="group" aria-label="地图视角">${r("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${r("fit","显示全部"+p,je("scan"))}${r("in","放大",je("plus"))}${r("out","缩小",je("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const c=e.querySelector("figure"),h=c.querySelector(".map-ground"),k=c.querySelector(".map-buildings"),b=c.querySelector(".map-gesture"),S=c.querySelector(".map-spaces"),w=f.map(A=>{const J=document.createElementNS("http://www.w3.org/2000/svg","polygon");return J.setAttribute("role","button"),J.setAttribute("aria-label",A.name),J.dataset.showSpace=A.id,J.style.display="none",J.addEventListener("keydown",Q=>{(Q.key==="Enter"||Q.key===" ")&&(Q.preventDefault(),J.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),S.append(J),{space:A,shape:J,points:[]}}),v=c.querySelector(".map-markers"),m=c.querySelector(".catalog-map-tools"),M=c.querySelector("[role=status]"),u=c.querySelector("[data-map-retry]"),Y=c.querySelector("figcaption"),z=new AbortController,U={signal:z.signal};let se,B,le,ye,Be=!0,ve=[],Fe=n.layer??"street",Pe=[],Ce,Te,qe=0,L=l;const R=Jd(c,i,n,()=>{Le(),s(),P(),he()}),H=[...f.flatMap(A=>A.boundary),...R.reference],V=A=>c.querySelector(`[data-map-tool="${A}"]`);function xe(){return{width:c.clientWidth,height:c.clientHeight,imageWidth:B?.naturalWidth??1,imageHeight:B?.naturalHeight??1,tilted:!n.plane&&!!n.view3d&&ve.length>0}}function Le(A=!1){clearTimeout(qe);const J=Te;Ce?.remove(),Ce=void 0,Te=void 0,J?.setAttribute("aria-expanded","false"),A&&J?.isConnected&&J.focus({preventScroll:!0})}function K(){if(!Ce||!Te)return;const A=c.getBoundingClientRect(),J=Te.getBoundingClientRect(),Q=Math.min(A.width-Ce.offsetWidth-8,Math.max(8,J.left-A.left+J.width/2-Ce.offsetWidth/2)),me=J.top-A.top-Ce.offsetHeight-5;Ce.style.left=Math.max(8,Q)+"px",Ce.style.top=Math.max(8,Math.min(A.height-Ce.offsetHeight-26,me>=8?me:J.bottom-A.top+5))+"px"}function ce(A,J,Q=!1){Te!==A&&Le(),clearTimeout(qe),Te=A,A.setAttribute("aria-expanded","true"),Ce||(Ce=document.createElement("aside"),Ce.className="catalog-popup",Ce.setAttribute("aria-label",p+"摘要"),c.append(Ce),Ce.onpointerenter=()=>clearTimeout(qe),Ce.onpointerleave=me=>{me.pointerType==="mouse"&&ue()}),Ce.innerHTML=(J.length===1?Cr(J[0],"map"):"<h4>同一位置的"+p+"</h4>"+J.map(Xt).map(me=>`<button type="button" data-map-choice="${o(me.id)}">${o(me.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${p}摘要">${je("x",14)}</button>`,Ce.querySelector(".map-close").onclick=()=>Le(!0);for(const me of Ce.querySelectorAll("[data-map-choice]"))me.onclick=()=>{const oe=J.find(be=>Xt(be).id===me.dataset.mapChoice);oe&&ce(A,[oe],!0)};K(),Q&&Ce.querySelector("button")?.focus({preventScroll:!0})}function ue(){clearTimeout(qe),qe=window.setTimeout(()=>{!Ce?.matches(":hover,:focus-within")&&!Te?.matches(":hover,:focus-visible")&&!Ce?.querySelector(":popover-open")&&Le()},220)}function he(){if(!B||!le)return;const A=xe();if(!A.width||!A.height)return;const J=c.getBoundingClientRect();if(Be||!ye){const oe=Pe.find(O=>!O.pin.hidden)?.pin.offsetWidth||44,be=J.right-m.getBoundingClientRect().left+oe/2+4;ye=Gd(A,[...Pe.map(O=>O.point),...w.flatMap(O=>O.points),...R.fitPoints(le).map(O=>({x:O.x*A.imageWidth,y:O.y*A.imageHeight}))],be)}else ye=fo(A,ye);const Q=ye;Yd(k,ve,A,Q),R.paint(oe=>{const be=an(le,oe);if(!be)return;const O=Fa(le,be);return Ro(A,Q,{x:O.x*A.imageWidth,y:O.y*A.imageHeight})});for(const{shape:oe,points:be}of w)be.length&&oe.setAttribute("points",be.map(O=>{const C=Ro(A,Q,O);return C.x+","+C.y}).join(" "));h.style.transform=A.tilted?"rotateX(38deg)":"none",B.style.width=A.imageWidth*Q.scale+"px",B.style.height=A.imageHeight*Q.scale+"px",B.style.left=A.width/2-Q.x*Q.scale+"px",B.style.top=A.height/2-Q.y*Q.scale+"px";const me=[...c.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(oe=>!oe.hasAttribute("hidden")).map(oe=>oe.getBoundingClientRect());for(const oe of Pe){const{x:be,y:O}=Ro(A,Q,oe.point),C=oe.pin;C.style.left=be+"px",C.style.top=O+"px",C.hidden=be<0||O<0||be>A.width||O>A.height,C.hidden||me.push(C.getBoundingClientRect())}for(const{pin:oe}of Pe){const be=oe.querySelector(".map-marker-name");if(be.hidden=oe.hidden,be.hidden)continue;let O=!1;for(const C of["right","left","above","below"]){be.dataset.side=C;const re=be.getBoundingClientRect();if(re.left>=J.left+3&&re.right<=J.right-3&&re.top>=J.top+3&&re.bottom<=J.bottom-3&&!me.some(_=>re.left<_.right&&re.right>_.left&&re.top<_.bottom&&re.bottom>_.top)){me.push(re),O=!0;break}}be.hidden=!O}Te?.hidden?Le():K(),V("in").disabled=fo(A,{...Q,scale:Q.scale*1.4}).scale-Q.scale<1e-5,V("out").disabled=Q.scale-fo(A,{...Q,scale:Q.scale/1.4}).scale<1e-5}function ke(){if(Pe=[],v.replaceChildren(),!le||!B)return;for(const J of w){const Q=J.space.boundary.map(me=>an(le,me));J.points=Q.every(me=>me&&ya(le,me))?Q.map(me=>{const oe=Fa(le,me);return{x:oe.x*B.naturalWidth,y:oe.y*B.naturalHeight}}):[],J.shape.style.display=J.points.length?"":"none",J.shape.setAttribute("tabindex",J.points.length?"0":"-1")}const A=new Map;for(const J of $){const Q=an(le,Xt(J).location);if(!Q||!ya(le,Q))continue;const me=Q.lng+","+Q.lat,oe=A.get(me);oe?oe.items.push(J):A.set(me,{items:[J],point:Fa(le,Q)})}for(const{items:J,point:Q}of A.values()){const me=Xt(J[0]),oe=document.createElement("button");oe.type="button",oe.className="map-marker",oe.dataset.pin=me.id,oe.setAttribute("aria-expanded","false"),oe.setAttribute("aria-label","查看"+J.map(be=>Xt(be).name).join("、")+"的"+p+"摘要"),oe.innerHTML=je("map-pin",20)+`<span class="map-marker-name">${o(J.length===1?me.name:J.length+" 个"+p)}</span>`,oe.onpointerenter=be=>{be.pointerType==="mouse"&&oe!==Te&&!Ce?.matches(":focus-within")&&ce(oe,J)},oe.onpointerleave=be=>{be.pointerType==="mouse"&&ue()},oe.onclick=be=>ce(oe,J,be.detail===0),Pe.push({items:J,pin:oe,point:{x:Q.x*B.naturalWidth,y:Q.y*B.naturalHeight}}),v.append(oe)}}function P(){const A=V("layer"),J=le?le.layer??"street":Fe,Q=J==="satellite",me=Q?"卫星影像":"标准地图",oe=Q?"标准地图":"卫星影像",be=le?`当前${me}，切换到${oe}`:`${me}${se?"加载中":"未加载"}，切换到${oe}`;A.dataset.layer!==J&&(A.innerHTML=je(Q?"satellite":"map"),A.dataset.layer=J),A.setAttribute("aria-label",be),A.setAttribute("aria-disabled",String(!!se||!a||!$.length&&!f.length&&!R.reference.length));const O=V("camera"),C=!n.plane&&!!n.view3d&&ve.length>0;O.textContent=C?"3D":"2D",O.setAttribute("aria-label",C?"当前 3D，切换到 2D":ve.length?"当前 2D，切换到 3D":"地图视角 2D"),O.setAttribute("aria-disabled",String(!!n.plane||!ve.length)),O.disabled=!B}async function F(A=Fe){se?.abort();const J=se=new AbortController;Fe=A;const Q=$.find(me=>Xt(me).id===n.selectedId)??$[0];if(Le(),u.hidden=!0,B||(V("in").disabled=V("out").disabled=V("fit").disabled=!0),P(),!a&&!H.length||!Q&&!H.length){se=void 0,P(),M.textContent=$.length||f.length?"地图服务暂不可用，可在卡片或列表中查看。":"当前"+p+"没有已确认的可用位置。";return}M.textContent="正在读取地图…";try{const me=Q?Xt(Q).location:f[0]?.boundary?.[0]??R.reference[0],oe=[...$.map(W=>Xt(W).location),...H],be=oe.filter(W=>W.crs===me.crs),O=be.map(W=>W.lng),C=be.map(W=>W.lat),re={west:Math.min(...O),east:Math.max(...O),south:Math.min(...C),north:Math.max(...C)};let _,ae=!1;try{if(!a)throw Error("缺少底图服务");_=await a.frame({province:Q?.project.province,city:Q?.project.city,center:me,bounds:re,referencePoints:oe,purpose:"directory",layer:A},J.signal)}catch(W){if(J.signal.aborted||B||A==="satellite")throw W;const de=Qd(H);if(!de)throw W;_=de,ae=!0}if(J.signal.aborted)return;if((_.layer??"street")!==A)throw Error("服务返回的图层与所选图层不符。");const De=new Image;if(De.alt=A==="satellite"?"项目卫星影像":"项目标准地图",De.draggable=!1,De.src=ae?_.imageUrl:Os(_),ae&&(De.alt="园区坐标网"),await De.decode(),J.signal.aborted)return;const it=le,Ke=B,at=ye,I=Kd(_,De.naturalWidth,De.naturalHeight,t);if(B=De,le=_,ve=I,h.replaceChildren(De),ae?(Y.hidden=!1,Y.textContent="园区坐标网 · 地理底图未加载"):Ns(Y,_),n.view3d&&!ve.length&&(n.view3d=!1),n.layer=A,s(),Le(),Pe=[],v.replaceChildren(),!Be&&it&&Ke&&at&&it.crs===_.crs){const W=Fa(_,Pn(it,{x:at.x/Ke.naturalWidth,y:at.y/Ke.naturalHeight}));ye={x:W.x*De.naturalWidth,y:W.y*De.naturalHeight,scale:at.scale*Ke.naturalWidth/De.naturalWidth*(_.bounds.east-_.bounds.west)/(it.bounds.east-it.bounds.west)}}else Be=!0;ke(),P(),he(),V("fit").disabled=!1;const D=Pe.reduce((W,de)=>W+de.items.length,0),N=D===t.length?"显示全部"+p:"复位当前地图";if(V("fit").setAttribute("aria-label",N),M.textContent=D===t.length?"":`此图显示 ${D} / ${t.length} 个${p}。其余${p}可在卡片或列表中查看。`,L){const W=Pe.find(de=>de.items.some(_e=>Xt(_e).id===L));W&&W.pin.focus({preventScroll:!0}),L=void 0}}catch{if(J.signal.aborted)return;const me=A==="satellite"?"卫星影像":"标准地图";M.textContent=me+"暂不可用。"+(B?"已保留当前底图。":"可重试或切换底图。"),u.hidden=!1}finally{se===J&&!J.signal.aborted&&(se=void 0,P())}}function ne(A){ye&&(ye.scale*=A,Be=!1,he())}c.addEventListener("click",A=>{const J=A.target.closest("[data-map-tool]")?.dataset.mapTool;if(J==="layer"&&!se&&a&&($.length||f.length||R.reference.length)){const Q=le?le.layer??"street":Fe;F(Q==="street"?"satellite":"street")}J==="camera"&&B&&ve.length&&!n.plane&&(n.view3d=!n.view3d,s(),P(),he()),(J==="in"||J==="out")&&ne(J==="in"?1.35:1/1.35),J==="fit"&&(Be=!0,he())},U),u.onclick=()=>void F();for(const A of c.querySelectorAll("[data-map-tool]"))A.onpointerenter=A.onfocus=()=>{delete A.dataset.tipDismissed};c.addEventListener("keydown",A=>{if(A.key==="Escape"){const J=c.querySelector("[data-map-tool]:hover"),Q=c.querySelector("[data-map-tool]:focus-visible");J&&(J.dataset.tipDismissed=""),Q&&(Q.dataset.tipDismissed="")}A.key==="Escape"&&Ce&&(A.stopPropagation(),A.preventDefault(),Le(!0))},U),b.onkeydown=A=>{if(!ye)return;if(A.key==="+"||A.key==="="||A.key==="-"){A.preventDefault(),ne(A.key==="-"?1/1.35:1.35);return}const J=70/ye.scale,Q={ArrowUp:[0,-J],ArrowDown:[0,J],ArrowLeft:[-J,0],ArrowRight:[J,0]}[A.key];Q&&(A.preventDefault(),ye.x+=Q[0],ye.y+=Q[1],Be=!1,he())};let Se;const Ae=A=>{const J=b.getBoundingClientRect();return Bi(xe(),A.clientX-J.left-J.width/2,A.clientY-J.top-J.height/2)};b.onpointerdown=A=>{A.button!==0||!ye||(Le(),Se={id:A.pointerId,at:Ae(A),camera:{...ye}},b.setPointerCapture(A.pointerId))},b.onpointermove=A=>{if(!Se||A.pointerId!==Se.id)return;const J=Ae(A),Q=Se.camera;Be=!1,ye={...Q,x:Q.x+(Se.at.x-J.x)/Q.scale,y:Q.y+(Se.at.y-J.y)/Q.scale},he()},b.onlostpointercapture=()=>{Se=void 0};const Xe=new ResizeObserver(he);return Xe.observe(c),F(),()=>{se?.abort(),z.abort(),Xe.disconnect(),Le()}}function tp(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),p=[...i.querySelectorAll("[data-directory-mode]")],f=new AbortController,$={signal:f.signal},r=zr(t);let c;const h=new Map(a.map(b=>[Xt(b).id,b]));function k(){c?.(),c=void 0,r.close();const b=p.find(w=>w.dataset.directoryMode===n.mode)??p[0],S=Zi(i.parentElement);for(const w of p)w.setAttribute("aria-selected",String(w===b)),w.tabIndex=w===b?0:-1;if(vo(i.parentElement,S),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",b.id),!a.length&&l.empty&&!(n.mode==="map"&&l.spaces?.length))t.innerHTML=l.empty;else if(n.mode==="map")c=ep(t,a,s,n,l.remember,l.focusMarker,l.spaces),l.focusMarker=void 0;else if(n.mode==="list"){const[w,v]=n.sort.split("-");t.innerHTML=Ed(a,w==="count"?"count":"name",v!=="desc")}else t.innerHTML=Ld(a);n.mode!=="map"&&l.footer&&t.insertAdjacentHTML("beforeend",l.footer(n.mode==="list"))}for(const b of p){const S=()=>{delete b.dataset.tipDismissed,b.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};b.addEventListener("pointerenter",S,$),b.addEventListener("focus",S,$),b.addEventListener("click",()=>{const w=b.dataset.directoryMode;n.mode!==w&&(n.mode=w,l.remember(),k())},$)}return i.ownerDocument.addEventListener("keydown",b=>{if(b.key==="Escape")for(const S of p)S.matches(":hover,:focus-visible")&&(S.dataset.tipDismissed="")},$),t.addEventListener("click",b=>{const S=b.target.closest("button");if(!S)return;const w=S.dataset.sort;if(w){const m=n.sort===w+"-asc"||w==="name"&&n.sort==="default";n.sort=w+(m?"-desc":"-asc"),l.remember(),k(),t.querySelector('[data-sort="'+w+'"]')?.focus({preventScroll:!0});return}const v=S.dataset.openProject??S.dataset.drillBuilding??S.dataset.catalogImage??S.dataset.viewCatalogBuilding??S.dataset.editCatalogProject??S.dataset.editCatalogBuilding;if(!(!v||!h.has(v)))if(n.selectedId=v,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),S.hasAttribute("data-edit-catalog-project")||S.hasAttribute("data-edit-catalog-building")){if(!h.get(v).editable)return;const m=CSS.escape(v),M=n.mode==="map"?`[data-pin="${m}"]`:`#catalog-panel [data-project-more="${m}"]`;l.edit(v,M)}else l.open(v)},$),t.addEventListener("error",b=>{if(!(b.target instanceof HTMLImageElement))return;const S=b.target.closest(".pd-cover,.pd-thumb"),w=S?.querySelector("template");S&&w&&(S.classList.add("is-placeholder"),S.replaceChildren(w.content.cloneNode(!0)))},{...$,capture:!0}),k(),()=>{f.abort(),r.dispose(),c?.()}}function zi(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",p=a?"更换图片":e==="project"?"选择图片":"上传图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop${e==="project"?" reg-project-image":""}${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(e==="project"&&a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${je("upload",16)}<span data-upload-caption>${p}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${p}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function Or(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const f=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(f)},s.onclick=f=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!f.target.closest("label,button,input")&&n.click()};let i=0;const p=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=f=>{!f.dataTransfer?.types.includes("Files")||t()||(f.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=f=>{f.dataTransfer?.types.includes("Files")&&(f.preventDefault(),f.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&p()},s.ondrop=f=>{f.preventDefault(),p(),t()||a(f.dataTransfer?.files[0])}}function Nr(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Ur=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,gn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',vn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',ap='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',un='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',co='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',Bo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',np='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',op='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ml='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Fl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',_l='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Uo=je("x",16),Hr=je("check",14),sp="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Wr=sp.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Dl(e){return Wr.find(([t])=>t===e)?.[1]??[]}const ip=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function za(e){return Array.from(String(e??"")).length}function zt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function po(e){const t=zt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(p=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(p));return l&&i}function Us(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return po(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=ip.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function Ja(e){const t=zt(e);if(!t)return"请输入有效的手机号码";const a=Us(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Is(e){const t=zt(e);if(!t)return"请输入电子邮箱或手机号码";const a=Us(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function mn(e){const t=zt(e);if(!t)return"";if(t.includes("@"))return po(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:Us(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Pl(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Tl(e){const t=zt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Oi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],lp="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ni(e){if(!e)return"请设置密码";const t=za(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>lp.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function Vr(){return"https://docs.pacom.cn".trim()}function Rl(){const e=Vr(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function Zr(){const e=Vr();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function Gr(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Uo}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${np}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${Bo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${op}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function ro(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${ap}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function Kr(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,p=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const f=r=>{s.style.height=`${Math.max(p,Math.round(i+r.clientY-l))}px`},$=()=>{t.removeEventListener("pointermove",f),t.removeEventListener("pointerup",$),t.removeEventListener("pointercancel",$)};t.addEventListener("pointermove",f),t.addEventListener("pointerup",$),t.addEventListener("pointercancel",$)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Yr(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function Xr(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Hr}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${Bo}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function Jr(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(f=>!f.closest("[hidden]")&&f.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],p=document.activeElement;n.shiftKey?(!p||p===l||!e.contains(p))&&(n.preventDefault(),i.focus()):(!p||p===i||!e.contains(p))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function rp(e){const t=e.manual??qo(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,p)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(p)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary><span data-position-text></span><span>坐标详情 ${je("chevron-down",14)}</span></summary>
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
  </details>`}function cp(e,t,a){const n=e.querySelector("[data-manual-position]"),s=M=>n.querySelector(`[name="${M}"]`),l=s("pLng"),i=s("pLat"),p=s("pConfirmLocation"),f=n.querySelector("[name=pCrs]"),$=n.querySelector("[data-manual-confirm]"),r=n.querySelector("[data-coordinate-error]"),c=n.querySelector("[data-reset-coordinates]"),h=n.querySelector("[data-crs-record]"),k=n.querySelector("[data-crs-name]"),b=n.querySelector("[data-crs-field]"),S=n.querySelector("[data-map-address-only]");function w(){const M=qo(t.position.location);t.manual={...M,open:n.open},l.value=M.lng,i.value=M.lat,f.value=M.crs,p.checked=!1}function v(){n.hidden=t.position.open;const M=t.manual,u=M&&Ai(M,t.position.location),Y=!!M?.editCrs||!!u?.changed||!Ha(t.position.location?.crs);h.hidden=Y,b.hidden=!Y,k.textContent=bo(t.position.location?.crs),S.hidden=!t.position.location&&!M?.lng&&!M?.lat,c.hidden=!u?.changed,$.hidden=!(u?.changed&&u.valid),$.parentElement.hidden=$.hidden&&c.hidden,p.checked=!$.hidden&&!!M?.confirmed,$.querySelector("span").textContent=u?.point?"确认使用这组坐标":"确认清除项目坐标",r.hidden=!u?.changed||u.valid,r.textContent=!M?.crs&&M?.lng&&M.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const m=M=>{t.manual||(t.manual=qo(t.position.location));const u=t.manual;(u.lng!==l.value||u.lat!==i.value||u.crs!==f.value)&&(u.confirmed=!1),Object.assign(u,{lng:l.value,lat:i.value,crs:f.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),M.target===p&&(u.confirmed=p.checked),v()};return n.addEventListener("input",m),n.addEventListener("change",m),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=qo(t.position.location)).editCrs=!0,v(),f.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=qo(t.position.location)).open=n.open)}),c.onclick=()=>{w(),v(),a(),l.focus()},v(),{sync:v,reset:w,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const M=t.manual&&Ai(t.manual,t.position.location);return M?.changed&&M.valid&&t.manual?.confirmed?M.point??void 0:t.position.location}}}function hi(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function dp(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function Qr(e,t){return!Ho(e,t)||!!(e?.confirmed&&!t?.confirmed)}function Bl(e,t,a=!1){return e?a||!e.confirmed||!Rn(e)||!Ha(e.crs)?"地图位置待核对":Qr(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function ec(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,p=e.manual&&Ai(e.manual,n),f=(r,c)=>({status:r,reason:c,next:void 0});if(s)return f("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(p?.changed){if(i)return f("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!p.valid||!e.manual?.confirmed)return f("手动坐标待确认","请核对手动坐标");const r=p.point?{...p.point,confirmed:!0,confirmedAt:a}:null;return{status:Bl(r,t?.location),reason:"",next:r}}if(l&&!(t?.location&&Ho(t.location,n)))return f("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const r=l&&["province","city","address"].some(c=>e[c].trim()!==(t[c]??"").trim());return{status:Bl(n,t.location,r),reason:"",next:n}}let $="";if(l)$="地址已更改，原落点将保留";else if(n){const r=jr(n);$=r?`${n.confirmed?"已确认":"待核对"} · ${r} · 坐标系 ${bo(n.crs)}`:"坐标无效，请核对"}return{status:$,reason:"",next:n}}function zl(e,t,a){const{reason:n,next:s}=ec(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const p=e[i].trim();p!==(t[i]??"").trim()&&(l[i]=p)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),Qr(s,t.location)&&(l.location=s??null),l}function Ao(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function Ol(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${Ao(Cd,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${Ao(Object.keys(Ps),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${Ao(Ps[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Od(!!a)}${a?rp(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${Ao(qd,e.timezone,a&&!e.timezone?"尚未设置":void 0,Mr)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${zi("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function pp(e,t,a,n,s){const l=L=>e.querySelector(L),i=l("[name=pName]"),p=l("[name=pType]"),f=l("[name=pProvince]"),$=l("[name=pCity]"),r=l("[name=pAddr]"),c=l("[name=pTimezone]"),h=l("[name=pDescription]"),k=l("[type=submit]"),b=l("[data-object-error]"),S=l("[data-reg-drop]"),w=l("[data-object-image]"),v=l("[data-object-preview] img");let m=!1,M=!1;const u=n.kind==="edit"?n.project:void 0,Y=u?cp(e,t,B):void 0,z=e.querySelector(".reg-position"),U=l("[data-position-text]"),se=e.querySelector("[data-map-edit-note]");r.value=t.address;function B(){Object.assign(t,{name:i.value,projectType:p.value,province:f.value,city:$.value,address:r.value,timezone:c.value,description:h.value}),Y?.sync();const{status:L,reason:R}=ec(t,u);z&&(z.hidden=!L),U.textContent=L,se&&(se.hidden=!(t.position.open&&R),se.textContent=se.hidden?"":L);const H=u&&zl(t,u);let V="";m?V=u?"正在保存项目":"正在创建项目":t.imageRead?V="正在读取图片":t.name.trim()?R?V=R:H&&!Object.keys(H).length&&(V="尚无更改"):V="请先填写项目名称",k.setAttribute("aria-disabled",String(!!V)),k.disabled=u?!!V:m,l("#reg-submit-reason").textContent=V,k.textContent=u?m?"正在保存…":"保存更改":m?"正在创建…":"创建项目";const xe=M&&!t.name.trim();l("#reg-name-error").hidden=!xe,i.setAttribute("aria-invalid",String(xe))}function le(L,R,H=!1){H&&L&&!Array.from(f.options).some(xe=>xe.value===L)&&f.add(new Option(L,L)),f.value=L;const V=Ps[L]??[];$.innerHTML=Ao(V,H||V.includes(R)?R:V.length===1?V[0]:"","城市"),$.disabled=!L,t.manualTimezone||(c.value=Ad(L))}function ye(L){L.province&&Object.hasOwn(Ps,L.province)&&le(L.province,L.city??""),L.point?r.value=L.address??L.label:r.value="",B()}const Be=Hd(e,t.position,a,()=>({province:f.value,city:$.value}),{apply:ye,snapshot:()=>({province:f.value,city:$.value,address:r.value,timezone:c.value}),restore:L=>{le(L.province,L.city,!0),r.value=L.address,t.manualTimezone||(c.value=L.timezone)}},B,s,Y);f.onchange=()=>{le(f.value,""),Be.regionChanged(),B()},$.onchange=()=>{Be.regionChanged(),B()},c.onchange=()=>{t.manualTimezone=!0,B()},e.addEventListener("input",B),e.addEventListener("change",B),Kr(e),Nr(e,s);const ve=l("[data-image-caption]");function Fe(){t.imageUrl?t.filename?ve.textContent=t.filename:v.naturalWidth?ve.textContent=`${v.naturalWidth} × ${v.naturalHeight} px`:ve.textContent=v.complete?"图片预览暂不可用":"":ve.textContent="支持 JPG、PNG、WebP"}v.addEventListener("load",Fe,{signal:s}),v.addEventListener("error",Fe,{signal:s});function Pe(){t.imageUrl?v.getAttribute("src")!==t.imageUrl&&(v.src=t.imageUrl):v.removeAttribute("src"),v.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,S.classList.toggle("reg-has-image",!!t.imageUrl);const L=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=L,w.setAttribute("aria-label",L),Fe()}const Ce=l("[data-image-status]");function Te(){const L=t.imageRead;Ce.textContent=L?"正在读取图片…":t.imageError||"",L&&L.then(()=>{s.aborted||t.imageRead||(Pe(),Ce.textContent=t.imageError||"",B())})}function qe(L){if(!(!L||m)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(L.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const R=ks(L,1400,.82).then(H=>{t.imageRead===R&&(t.imageUrl=H,t.filename=L.name)},H=>{t.imageRead===R&&(t.imageError=H instanceof Error?H.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===R&&(t.imageRead=void 0)});t.imageRead=R}Te(),B()}}Or(e,()=>m,qe),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Pe(),Ce.textContent="",B(),w.focus({preventScroll:!0})},e.onsubmit=async L=>{if(L.preventDefault(),m||t.imageRead)return;if(M=!0,B(),k.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const R=e.ownerDocument.activeElement;m=!0,t.saveError=b.textContent="",B(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const H=zl(t,n.project,new Date().toISOString());H&&Object.keys(H).length&&await n.save(H)}else{const H=dp(t);H&&await n.save(H)}}catch(H){s.aborted||(t.saveError=b.textContent=H instanceof Error?H.message:"提交失败，请重试。",b.scrollIntoView({block:"nearest"}))}finally{s.aborted||(m=!1,e.removeAttribute("aria-busy"),e.inert=!1,B(),R instanceof HTMLElement&&e.contains(R)&&R.focus({preventScroll:!0}))}},Pe(),Te(),B()}function tc(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function up(e,t){const a=t==="device"?"新增设备":"新建分组",n=Bs(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(tc(e,s))}">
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
  </dialog>`}function mp(e,t){const a=Bs(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const p=t.get(l.id);return p===void 0?"分组信息未提供":`${p} 个分组`}if(e.activeNav==="device_network"){const p=i.filter(f=>f.category==="gateway").length;return i.length?`${p} 网关 · ${i.length-p} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(p=>p.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(tc(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(p=>{const f=s(p);return`<button type="button" data-deploy-floor="${o(p.id)}" aria-label="${o(en(e.tree,p.id,!0))}，${o(f)}">
            <strong>${o(p.name)}</strong><small>${o(f)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function hn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${je(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${je("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function ac(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=ja(l.connectivity,!!l.hardwareBinding),p=l.hardwareBinding,f=[e.tree.projects.find($=>$.id===l.projectId)?.name,e.tree.buildings.find($=>$.id===l.buildingId)?.name,e.tree.floors.find($=>$.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(f)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(p?[p.protocol.toUpperCase(),p.networkAddress,p.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),p=t.filter(f=>f.category!=="gateway"&&(f.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${p.map(f=>`<li data-binding-to="${o(f.id)}" class="${f.connectivity==="offline"?"is-offline":""}">${s(f)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Hs(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function Nl(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function fp(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return hn(a,n.spatial,"plug");const l=io(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,p=i-e.unreadConnectionProjects,f=e.unreadConnectionProjects>0,$=f?`<div class="pacom-alert-banner" role="status">已读取 ${p} / ${i} 个项目的通道。${p?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",r=B=>[t.projects.find(le=>le.id===B.projectId)?.name,t.buildings.find(le=>le.id===B.buildingId)?.name,t.floors.find(le=>le.id===B.floorId)?.name].filter(Boolean).join(" / "),c=B=>o(nd(B,s.level==="floor"?t.floors.find(le=>le.id===B.floorId)?.name:void 0)),h=e.connSearch.trim().toLowerCase(),k=l.filter(B=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?_s(B):e.connStatusFilter===B.status))&&[B.name,B.protocol,B.endpoint,r(B)].some(le=>le.toLowerCase().includes(h))),b=l.filter(_s),S=k.find(B=>B.id===e.expandedConnId),w=[...e.buildingDevicesByFloor.values()].flat(),v=Nl(a,n.manageConnections,"接入服务尚未提供编辑能力"),m=Nl(a,e.canDiagnose,"诊断服务尚未接通"),M=B=>{const le=zd(B,w);return le.length?le.map(ye=>`<div class="pacom-setting-row"><div><strong>${o(ye.pointName)}</strong><div>${o(ye.deviceName)} · ${o(ye.value)} · ${o(ye.lastSeen||"暂无采样时间")}${ye.quality==="delayed"?" · 过期":""}</div></div>${ye.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(ye.deviceId)}" data-conn-jump-floor="${o(w.find(Be=>Be.id===ye.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},u=B=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(B.id)}" ${m}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(B.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===B.id}">更多</button>${e.connMenuOpenId===B.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(B.id)}" data-endpoint-val="${o(B.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(B.id)}" ${v}>编辑</button><button class="pacom-btn" data-del-conn="${o(B.id)}" ${v}>删除</button></div>`:""}</div>`,Y=B=>`<span class="pacom-badge ${xs[B.status]?.cls}">${xs[B.status]?.label??"未知"}</span>`,z=B=>l.reduce((le,ye)=>le+ye[B],0),U=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${k.map(B=>`<tr><td><strong>${c(B)}</strong>${s.level!=="floor"?`<small>${o(r(B))}</small>`:""}</td><td>${o(B.protocol.toUpperCase())}</td><td>${o(B.endpoint)}</td><td>${B.collectedPoints} 采集 / ${B.calculatedPoints} 计算</td><td>${Y(B)}</td><td><button class="pacom-btn" data-expand-conn="${o(B.id)}" aria-expanded="${S?.id===B.id}">点位</button>${u(B)}</td></tr>${S?.id===B.id?`<tr class="pacom-table-detail-row"><td colspan="6">${M(B)}</td></tr>`:""}`).join("")}</tbody></table></div>`,se=`<div class="dep-review-split"><div class="dep-connection-graph">${k.map(B=>{const le=w.find(ye=>ye.id===B.gatewayId);return`<div class="dep-channel-path" data-channel="${o(B.id)}" data-state="${o(B.status)}"><span class="dep-graph-node ${le?"":"is-unknown"}">${o(le?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(B.id)}" aria-pressed="${S?.id===B.id}"><strong>${c(B)}</strong><small>${o(B.protocol.toUpperCase())} · ${o(B.endpoint)}</small>${Y(B)}</button><i></i><span class="dep-graph-node ${B.pointMappings?.length?"":"is-unknown"}">${B.pointMappings?.length?`已映射 ${B.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${S?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(S.id)}" aria-label="关闭通道详情">×</button><h3>${c(S)}</h3><p>${o(r(S))}</p><p>端点　${o(S.endpoint)}</p><p>最近心跳　${o(S.lastHeartbeatAt||"暂无记录")}</p>${M(S)}${u(S)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${$}<div class="dep-summary-strip"><span>通道连通 <b>${p?`${l.filter(B=>B.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${p?z("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${p?z("calculatedPoints"):"未知"}</b></span></div>
    ${b.length?`<div class="dep-issue-line">${b.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(b[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Hs("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(B=>`<option value="${B}" ${e.connStatusFilter===B?"selected":""}>${B==="attention"?"异常（降级或断开）":xs[B]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${k.length?e.connViewMode==="list"?U:se:`<div class="pacom-empty-state">${p?f?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function _n(e){const t=e.viewScope;return Bs(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function Ul(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function gp(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return hn(n,a.spatial,"clipboard-check");const s=_n(e),l=L=>en(t,L,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(L=>s.some(R=>R.id===L.floorId)),p=new Map(s.map(L=>[L.id,mo(e,L.id)])),f=s.filter(L=>!p.get(L.id)?.deferred),$=s.length-f.length,r=f.filter(L=>!!L.plan).length,c=f.filter(L=>p.get(L.id)?.deviceLoadState==="loaded"),h=f.length-c.length,k=c.flatMap(L=>e.buildingDevicesByFloor.get(L.id)??[]),b=k.filter(L=>!!L.planPoint).length,S=k.filter(L=>L.connectivity==="online").length,w=k.filter(L=>L.physicalInstalled&&!!L.hardwareBinding).length,v=c.filter(L=>p.get(L.id)?.deviceCount),m=v.filter(L=>e.edgeSyncByFloor[L.id]?.lastSyncedAt&&!e.edgeSyncByFloor[L.id]?.dirty).length,M=v.filter(L=>!!p.get(L.id)?.fttRecord).length,u=c.filter(L=>!p.get(L.id)?.deviceCount),Y=`${v.length} 层已有登记设备 · ${u.length} 层待登记`,z=h?[c.length?`已读 ${c.length} 层中，${Y}`:"设备登记状态待核实",`${h} 层读取失败/无权`].join(" · "):Y,U=new Map(s.map(L=>[L.id,Rr(e,L.id,p.get(L.id))])),se=f.filter(L=>U.get(L.id)?.curDelivery?.status==="delivered").length,B=f.filter(L=>U.get(L.id)?.curDelivery?.status==="frozen").length,le=f.filter(L=>p.get(L.id)?.readyForFormalFreeze&&!U.get(L.id)?.curDelivery).length,ye=[];le>0&&ye.push(`待冻结 ${le} 层`),B>0&&ye.push(`待签收 ${B} 层`),se>0&&ye.push(`已交付 ${se} 层`);const Be=e.acceptanceFilter,ve=Be==="active"?v:Be==="pending"?u:s,Fe=[["底图",r,f.length,"层"],["设备标记",b,k.length,"台"],["现场核验",w,k.length,"台"],["设备在线",S,k.length,"台"],["边缘同步",m,v.length,"层"],["全层自检",M,v.length,"层"],["签收交付",se,f.length,"层"]],Pe=v.flatMap(L=>(e.buildingDevicesByFloor.get(L.id)??[]).flatMap(R=>{const H=R.planPoint?!R.hardwareBinding||!R.physicalInstalled?"待绑定或复核":R.connectivity!=="online"?"待恢复连接":"":"待标记";return H?[{floor:L,device:R,problem:H}]:[]})),Ce=v.find(L=>!U.get(L.id)?.curDelivery)??v.find(L=>U.get(L.id)?.curDelivery?.status==="frozen")??f[0],Te=()=>{if(!Ce)return"";const L=o(Ce.id),R=(Le,K)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(Ce.id))}</span><button class="pacom-btn pacom-btn--primary" ${K}>${o(Le)}</button></div>`,H=p.get(Ce.id),V=U.get(Ce.id)?.curDelivery;if(H.deviceLoadState!=="loaded")return H.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':R("重新读取设备",'data-refresh-dep="1"');if(V?.status==="delivered")return"";if(V)return R("查看交付快照",`data-open-snapshot="${o(V.batch.id)}"`);if(!n)return"";if(!H.hasPlan||H.blockers.some(Le=>Le.includes("边界")||Le.includes("轮廓")))return R("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${L}"`);if(H.planAlert)return R("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${L}"`);const xe=Pe.find(Le=>Le.floor.id===Ce.id);return xe?R(`处理 ${xe.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${L}" data-matrix-device="${o(xe.device.id)}"`):H.deviceCount?H.syncDirty?R("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${L}"`):!H.fttRecord&&e.canDiagnose?R("执行全层自检",`data-floor-ftt="${L}"`):H.readyForFormalFreeze?R("冻结本层基线",`data-open-freeze-floor="${L}"`):"":R("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${L}"`)},qe=e.batchFttResult&&s.some(L=>L.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(L=>L.buildingId)).size} · ${s.length} 个楼层</span>${Hs("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${f.length} 层 · 暂缓 ${$} 层 · ${z}</p>
    <div class="dep-progress-steps">${Fe.map(([L,R,H,V])=>{const xe=h>0&&L!=="底图",Le=xe?c.length&&H&&L!=="签收交付"?`已读 ${R} / ${H} ${V} · 部分楼层未读取`:"数据未读全":H?`${R} / ${H} ${V}`:"不适用";return`<div><span>${L}</span><strong>${Le}</strong>${H&&!xe?`<progress aria-label="${L}" value="${R}" max="${H}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Te():""}
    ${Pe.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Pe.length} 台</span></h3>${Pe.map(({floor:L,device:R,problem:H})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(L.id)}" data-matrix-device="${o(R.id)}"><strong>${o(R.name)}</strong><span>${o(l(L.id))} · ${H}</span>${je("chevron-right",14)}</button>`).join("")}</section>`:""}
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
          <span class="pacom-row-sub">${ye.length>0?`当前验收进展：${ye.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",v.length],["pending","待登记设备",u.length]].map(([L,R,H])=>{const V=L==="all"||!h?H:c.length?`已读 ${H}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Be===L}" id="dep-accept-tab-${L}" aria-controls="dep-accept-floor-panel" data-acc-filter="${L}">${R} ${V}</button>`}).join("")}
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
                  ${ve.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${h&&Be!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:ve.map(L=>{const R=e.buildingDevicesByFloor.get(L.id)??[],H=t.zones.filter(F=>F.floorId===L.id),V=p.get(L.id),xe=R.some(F=>F.connectivity!=="online"&&!bn(F)),Le=xe?"device_list":"device_network",K=U.get(L.id),ce=K.curDelivery,ue=e.buildingDeliveries.find(F=>F.floorId===L.id&&F.status!=="draft"),he=K.label,ke=K.cls,P=a.deferredFloors&&!ce;return`
                              <tr style="${V.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(L.id))}</strong>
                                    <span class="pacom-row-sub">${L.areaSqm?`${L.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${K.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(K.currentVersionTag)}</div>`:ue?`<div class="pacom-row-sub dep-nowrap">历史 ${o(ue.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(L.id)}">
                                    <span class="pacom-dot ${V.planAlert?"pacom-dot--warning":V.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${V.planAlert?"换图待核对":V.hasPlan?`已传图 ｜ ${H.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${V.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${V.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(L.id)}">
                                        <span class="pacom-dot ${R.length>0&&V.placedCount===R.length&&!V.planAlert?"pacom-dot--online":R.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${R.length>0?`${V.placedCount}/${R.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${V.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${R.length?"":"disabled"} data-matrix-nav="${Le}" data-matrix-floor="${o(L.id)}" ${xe?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${R.length>0&&V.onlineCount===R.length?"pacom-dot--online":R.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${R.length>0?`${V.onlineCount}/${R.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${V.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${R.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(L.id)}">
                                        <span class="pacom-dot ${R.length>0&&V.boundVerifiedCount===R.length?"pacom-dot--online":R.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${R.length>0?`${V.boundVerifiedCount}/${R.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${ke}" title="${o(V.blockers.join("；"))}">${he}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${P?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(L.id)}" data-defer-next="${V.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${V.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!V.deferred&&R.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(L.id)}" ${!n||!e.canDiagnose||V.blockers.some(F=>!F.includes("FTT"))?`disabled title="${o(V.blockers.filter(F=>!F.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${ce?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ce.batch.id)}">查看交付</button>`:ce?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ce.batch.id)}">${fn(e,ce.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(L.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${V.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${Bn("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(L=>{const R=l(L.floorId),H=fn(e,L),V=e.deliverySnapshotMetaMap[L.id];return`
                          <tr style="${H.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(L.versionTag)}</div>

                            </td>
                            <td>${o(R)}</td>
                            <td><strong>${L.verifiedCount}</strong> / ${L.deviceCount} 台</td>
                            <td>
                              <div>${o(L.frozenBy)}${H.isRejected&&V?.rejectedBy?` → ${o(V.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(L.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${H.badgeCls}">${H.badgeLabel}</span><div class="pacom-row-sub">${H.actionLabel} · ${o(H.validityLabel)}</div>${L.status==="frozen"&&(H.missingEvidence||H.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${H.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(L.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(L.id)}">${L.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Hl(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function yi(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function vp(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(k=>k.open),i=l.at(-1),p=document.activeElement,f=Hl(i??e,p),$=p?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),r=p?.closest("[popover]")?.id,c=r?e.querySelector(`[popovertarget="${CSS.escape(r)}"]`):p?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),h=Hl(e,c??null);return function(){if(!e.isConnected)return;const b=a(),S=b.at(-1),w=i&&!b.some(m=>n(m)===n(i)),v=w?t.get(n(i)):void 0;for(const m of l)b.some(M=>n(M)===n(m))||t.delete(n(m));S&&!l.some(m=>n(m)===n(S))&&t.set(n(S),h??f);for(const m of b)l.some(M=>n(M)===n(m))&&m.setAttribute("data-redrawn",""),m.showModal();if(S){if(w&&yi(S,v)||n(S)===n(i)&&yi(S,f))return;(S.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??S.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else w?yi(e,v)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):$&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape($)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function bp(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function uo(e,t){return e==="roof"?{kind:e,level:Qt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Wl(e){if(e==="RF")return uo("roof",Qt.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Qt[l]?null:uo(l,s)}function Ts(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Qt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Qt.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>Qt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Qt.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(uo("above",s));for(let s=1;s<=Number(n);s+=1)t.push(uo("below",s));if(e.hasRoof&&t.push(uo("roof",Qt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Qt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Qt.total} 个楼层。`};const l=new Set;for(const i of s){const p=i.split("-"),f=Wl(p[0]??""),$=p.length===2?Wl(p[1]??""):null;if(!f||p.length>2||p.length===2&&(!$||f.kind!==$.kind||f.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Qt.above}F、B1–B${Qt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const r=[];if($){const c=Math.min(Math.abs(f.level),Math.abs($.level)),h=Math.max(Math.abs(f.level),Math.abs($.level));for(let k=c;k<=h;k+=1)r.push(uo(f.kind,k))}else r.push(f);for(const c of r){if(l.has(c.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${c.name} 重复，请删除重复项或重叠范围。`};l.add(c.name),t.push(c)}if(t.length>Qt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Qt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function cn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function Vl(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function nc(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Ts(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const Zl=new WeakSet;function hp(e){if(!e.matches("[data-create-bld]")||Zl.has(e))return;Zl.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",p={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(c=>{const h=c.dataset.projectFloorPanel===l;c.hidden=!h,c.querySelectorAll("input").forEach(k=>{k.disabled=i||!h,k.required=h&&(k.name==="bAbove"||k.name==="bSelectedFloors"),k.removeAttribute("aria-invalid")})});const f=Ts(p);if(!f.ok&&l){const c={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[f.field];e.querySelector(`[name="${c}"]`)?.setAttribute("aria-invalid","true")}const $=e.querySelector("[data-project-floor-preview]"),r=nc(p);$&&$.innerHTML!==r&&($.innerHTML=r)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function yp(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,p=t.buildings.find(r=>r.id===e.activeBuildingId)??(i?t.buildings.find(r=>r.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(Ol(e.registration,e.organizationName??e.session.orgName??""));const f=e.editingProject;if(e.showEditProjectModal&&e.registration&&f&&s.push(Ol(e.registration,e.organizationName??e.session.orgName??"",{project:f,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(f.id),deleteSection:e.session.scope.canEditDeployment?Vl("proj",f.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const r=e.bldFormDraft,c={floorMode:r?.floorMode??"",above:r?.above??"",below:r?.below??"",hasRoof:r?.hasRoof??!1,selectedFloors:r?.selectedFloors??""},h=a&&n.createBuilding,k=h?"":"disabled",b=h&&c.floorMode==="whole"?"":"disabled",S=h&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${o(i.id)}" data-floor-plan-readonly="${!h}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${o(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(r?.name??"")}" required ${k} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${c.floorMode==="whole"?"checked":""} required ${k} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${c.floorMode==="selected"?"checked":""} required ${k} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${c.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Qt.above}" step="1" placeholder="填写实际层数" value="${o(c.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${c.floorMode==="whole"?"required":""} ${b} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Qt.below}" step="1" placeholder="留空表示无地下楼层" value="${o(c.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${b} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${c.hasRoof?"checked":""} ${b} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${c.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(c.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${c.floorMode==="selected"?"required":""} ${S} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${nc(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${o(r?.area??"")}" ${k} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${o(r?.stdFloorArea??"")}" ${k} /></label>
            ${zi("building","newBldImg",r?.imageUrl,void 0,h,!!r?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const $=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId)??null:null;if($){const r=e.bldFormDraft,c=e.sortedBuildingFloors($.id),h=$.managedFloorMode==="selected",k=e.hasFullSpatialInventory&&$.managedFloorMode==="whole"?Xi($,c,e.tree.projectSpaces):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${o($.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${o(t.projects.find(b=>b.id===$.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(r?.name??$.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${h?"指定楼层":$.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${h?o(c.map(b=>b.name).join("、")||"尚无已建楼层"):`地上 ${$.aboveFloors} 层 · 地下 ${$.belowFloors} 层${$.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${h?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Qt.above}" value="${o(r?.above??$.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Qt.below}" value="${o(r?.below??$.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${h?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${r?.hasRoof??$.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${k.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${k.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(r?.area??$.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${zi("building","bldImgUpload",r?.imageUrl??$.imageUrl,void 0,a&&n.spatial,!!r?.imageUrl&&r.imageUrl!==$.imageUrl)}
            ${Vl("building",$.id)}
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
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
      </dialog>`)}if(e.showBatchModal&&p){const r=e.sortedBuildingFloors(p.id),{counts:c,duplicates:h,missing:k,ready:b}=xr(e.pendingBatchUploads,r),S=c.size,w=h.size>0,v=Array.from(c.keys()).filter(m=>!!r.find(M=>M.id===m)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(m=>m.id===p.projectId)?.name??"")} / ${o(p.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(p.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(p.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${w?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${h.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:v>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${v} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${S} 层 · 待选 ${k} 张 · 重复 ${h.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(m=>{const M=!!(m.matchedFloorId&&h.has(m.matchedFloorId)),u=m.matchedFloorId?!!r.find(Y=>Y.id===m.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${M?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(m.file.name)}">${o(m.file.name)}</div>
                              ${M?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':u?'<span class="pacom-row-sub">将覆盖已有底图</span>':m.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(m.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(m.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(Y=>`<option value="${o(Y.id)}" ${m.matchedFloorId===Y.id?"selected":""}>${o(Y.name)}</option>`).join("")}
                            </select>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-remove-batch-file="${o(m.id)}" ${e.batchBusy?"disabled":""}>移除</button>
                            ${m.error?`<span role="alert">${o(m.error)}</span>`:""}
                          </div>`}).join("")}
                    </div>
                  </div>`:""}
          </div>
          <div class="dep-modal-foot">
            <span aria-live="polite">${e.batchBusy?"正在导入…":e.batchCompleted.map(o).join("、")}</span><button type="button" class="pacom-btn pacom-btn--ghost" data-cancel-batch-upload="1" ${e.batchBusy||e.pendingBatchUploads.length===0?"disabled":""}>清空已选</button>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!b||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${S} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&p){const r=t.floors.find(h=>h.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(p.id).filter(h=>h.id!==e.copyZoneSourceFloorId);r&&c.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(r.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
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
                ${c.map(h=>{const k=e.copyTargetFloorIds.has(h.id),b=t.zones.filter(S=>S.floorId===h.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${k?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(h.id)}" data-copy-target-floor="${o(h.id)}" ${k?"checked":""} style="margin:0;" />
                        <span>${o(h.name)}${b>0?` (${b}区)`:""}</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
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
                <select class="pacom-select" name="devPreset">${Di.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(M=>M.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,h=Ti[c],k=h.includes(e.groupModal.draftType)?e.groupModal.draftType:h[0],b=new Set(e.groupModal.draftMemberIds),S=c==="mesh_auto"?e.floorDevices.filter(M=>M.category==="gateway"):[],w=new Set(S.map(M=>M.id));c==="mesh_auto"&&w.forEach(M=>b.add(M));const v=c==="mesh_auto"?e.floorDevices.filter(M=>bn(M)&&M.category!=="gateway"):e.floorDevices,m=c==="mesh_auto"&&k.includes("灯")&&!v.some(M=>M.category==="lighting"&&b.has(M.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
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
                  <option value="mesh_auto" ${c==="mesh_auto"?"selected":""}>端侧 Mesh 自治组</option>
                  <option value="cloud_biz" ${c==="cloud_biz"?"selected":""}>云端业务分组</option>
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分组类别</span>
                <select class="pacom-select" name="gType" data-group-draft-type="1">
                  ${h.map(M=>`<option value="${M}" ${k===M?"selected":""}>${M}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${S.length>0?o(S.map(M=>M.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${S.map(M=>`<input type="hidden" name="gMemberIds" value="${o(M.id)}" />`).join("")}
                   </div>`:""}
            ${m?`<div class="pacom-banner" style="padding:9px 12px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title" style="font-size:13px;">当前未勾选照明执行设备（驱动器 / 开关面板）</span>
                       <span class="pacom-banner-sub">灯光联动组至少需勾选 1 台照明执行端才可创建；可点击下方「一键勾选本层照明与传感」。</span>
                     </div>
                   </div>`:""}
            <div class="dep-field">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span class="dep-field-label">
                  <span>选择末端成员（可选 ${v.length} 台）</span>
                  ${Bn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${c==="mesh_auto"&&v.some(M=>M.category==="lighting"||M.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${v.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':v.map(M=>{const u=b.has(M.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(M.id)}" ${u?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(M.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${To[M.category]}</span>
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
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(m=>m.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,h=r?.projectId??c?.projectId??"",k=t.buildings.filter(m=>m.projectId===h),b=c?.buildingId??r?.buildingId??"",S=b?e.sortedBuildingFloors(b):[],w=c?.floorId??r?.floorId??"",v=c?.protocol??r?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${r||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(m=>m.id===h)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(m=>`<option value="${o(m.id)}" ${m.id===h?"selected":""}>${o(m.name)}</option>`).join("")}</select>`}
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
                  ${k.map(m=>`<option value="${o(m.id)}" ${b===m.id?"selected":""}>${o(m.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${b?"":"disabled"}>
                  <option value="">${b?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${S.map(m=>`<option value="${o(m.id)}" ${w===m.id?"selected":""}>${o(m.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([m,M])=>`<option value="${m}" ${v===m?"selected":""}>${M}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find(M=>M.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(M.id))?.id??"",h=t.floors.find(M=>M.id===c),k=c?mo(e,c):null,b=c&&!k?.deferred?Yi(e,c):null,S=!k||k.deviceCount===0,w=!!k?.deferred,v=!!b,m=!!k?.readyForFormalFreeze&&!v;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${m?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${Bn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(en(t,c,!0))}</strong></div>
            ${w?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(h?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:S?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:v&&b?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${b.status==="delivered"?`当前基线已完成签收交付（${o(b.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(b.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${b.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:m?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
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
            ${S||w||v?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(m?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${v&&b?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(b.batch.id)}">${b.status==="delivered"?"查看交付":fn(e,b.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!S&&!w&&!m&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${m?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!m?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:r,error:c}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(r.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${je("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:r,meta:c}=e.snapshotDetailModal,h=fn(e,r,c),k=c.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(r.versionTag)}</span>
              <span class="pacom-badge ${h.badgeCls}">${h.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <p class="pacom-row-sub">${o(h.actionLabel)} · ${o(h.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(c.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(c.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${c.planVersion>0?`v${c.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${c.edgeSyncVersion?`v${c.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${r.verifiedCount} / ${r.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(r.frozenBy)} ｜ 时间：${o(r.frozenAt.replace("T"," ").slice(0,19))}${c.fttPassedAt?` ｜ 自检凭证：${o(c.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(b=>{const S=ja(b.connectivity,b.bound),w=b.placed&&b.planX!==void 0&&b.planY!==void 0?`${Math.round(b.planX*100)}% / ${Math.round(b.planY*100)}%`:b.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(b.name)}</strong>
                                          <div class="pacom-row-sub">${o(b.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${w}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${b.bound?`${o((b.protocol??"").toUpperCase())} ${o(b.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o(b.gatewayName??"—")}${b.portOrChannel?` ｜ ${o(b.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o(b.paramsSummary??"未记录参数")}</span><div>${b.diagnostic?`${b.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o(b.diagnostic.recordedAt)} · ${o(b.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${b.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${b.physicalInstalled?"已复核":"待复核"}</span>
                                          <span class="pacom-badge ${S.cls}" style="margin-left:4px;">${S.label}</span>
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
                               <span class="pacom-banner-title">已退回整改${c.rejectedBy?`（退回人：${o(c.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${c.rejectedAt?`时间：${o(c.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(c.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${r.status==="frozen"?o(h.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const r=t.floors.find(S=>S.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],k=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(S=>!!S.planPoint),b=e.lightMarkers.filter(S=>S.floorId===e.planSwapReviewFloorId);if(r&&c){const S=On(r),w=a&&e.session.scope.allowedFloorIds.includes(r.id)&&!e.session.scope.allowedZoneIds?.length,v=S?"先回到该层配置，复核管理边界后再确认点位。":w?"":"确认全层点位需要该楼层的完整部署权限。",m=[...k.map(M=>({name:M.name,point:M.planPoint})),...b.map(M=>({name:M.label,point:M}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(r.name)} ｜ v${c.previousVersion} → v${c.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${je("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${k.length} 台 ｜ 关联回路灯点 ${b.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${m.length?m.map(({name:M,point:u})=>`<div class="dep-check-item">
                  <span>${o(M)}</span>
                  <span class="pacom-row-sub">${Math.round(u.x*100)}%, ${Math.round(u.y*100)}%</span>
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
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const Gl={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},Kl=4*1024*1024;function oc(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(Gl,a)?Gl[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function sc(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(Kl/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=oc(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>Kl)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,p=>p.charCodeAt(0))],{type:l})}}function ic(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function js(e,t,a,n,s,l){return!n||!a.canEditDeployment||!pn(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":gr(s)}function Yl(e,t,a,n,s,l,i){const p=a.buildings.filter(m=>e==="project"?m.projectId===t:m.id===t),f=new Set(p.map(m=>m.id)),$=e==="project"?t:p[0]?.projectId,r=e==="project"?(a.projectSpaces??[]).filter(m=>m.projectId===t):[],c=[...a.floors.filter(m=>f.has(m.buildingId)),...r.flatMap(m=>m.floors)],h=s&&n.canEditDeployment&&$!==void 0&&a.projects.some(m=>m.id===$)&&n.allowedProjectIds.includes($)&&p.every(m=>n.allowedBuildingIds.includes(m.id))&&r.every(m=>n.allowedProjectSpaceIds?.includes(m.id))&&c.every(m=>n.allowedFloorIds.includes(m.id))&&!n.allowedZoneIds?.length,k=new Map;for(const m of c){const M=l.get(m.id);h&&M&&i[m.id]?.state==="loaded"&&M.every(u=>u.floorId===m.id)&&k.set(m.id,M)}const b=new Map;let S=!1;function w(){if(!h)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!S&&b.size)return{state:"retry",reason:[...b.values()].some(u=>u==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(k.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const m=gr([...k.values()].flat());return{state:m?"blocked":"ready",reason:m}}async function v(m,M){if(S||!h)return;const u=c.filter(Y=>!k.has(Y.id));S=!0;try{for(let Y=0;Y<u.length&&M();Y+=4)await Promise.all(u.slice(Y,Y+4).map(async z=>{try{const U=await m(z.id);if(U.some(se=>se.floorId!==z.id))throw new Error("设备清单与楼层不符");k.set(z.id,U),b.delete(z.id)}catch(U){b.set(z.id,Ia(U).status)}}))}finally{S=!1}}return{kind:e,id:t,status:w,readMissing:v}}const $p="button[data-info-trigger],button[data-info-note],button[data-info-hint]",wp=600,Sp=300,xp=200;let kp=0;function Ji(e){const t=new AbortController;let a,n,s,l,i;function p(){clearTimeout(s),n=void 0}function f(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function $(){if(f(),!a)return;const{trigger:u,panel:Y,placeholder:z}=a;a=void 0,u.hasAttribute("data-info-hint")||u.setAttribute("aria-expanded","false");const U=(u.getAttribute("aria-describedby")??"").split(/\s+/).filter(se=>se&&se!==Y.id);U.length?u.setAttribute("aria-describedby",U.join(" ")):u.removeAttribute("aria-describedby"),z||u.removeAttribute("aria-controls"),Y.popover==="manual"&&(Y.hidePopover(),Y.removeAttribute("popover")),Y.hidden=!0,z?.isConnected?z.replaceWith(Y):Y.remove()}function r(){p(),$()}function c(){if(!a)return;const{trigger:u,panel:Y}=a;if(!u.isConnected||!u.getClientRects().length)return r();const z=u.getBoundingClientRect(),U=12,se=Y.offsetWidth,B=Y.offsetHeight,le=(Fe,Pe)=>Math.max(U,Math.min(Fe,Pe-U));let ye=le(z.left+(z.width-se)/2,window.innerWidth-se),Be=z.top-B-4,ve="top";Be<U&&(ve="bottom",Be=z.bottom+4),u.hasAttribute("data-info-hint")&&window.innerWidth>=961&&z.right+8+se<=window.innerWidth-U&&(ve="right",ye=z.right+8,Be=z.top+(z.height-B)/2),Y.dataset.side=ve,Y.style.left=Math.round(ye)+"px",Y.style.top=Math.round(le(Be,window.innerHeight-B))+"px"}function h(u,Y){if(!u.isConnected||!u.getClientRects().length)return;if(a?.trigger!==u){r();const U=u.dataset.infoTrigger?document.getElementById(u.dataset.infoTrigger):null;if(u.dataset.infoTrigger&&!U)return;const se=U??document.createElement("div"),B=U?document.createComment("info"):void 0;if(B&&se.replaceWith(B),!U)if(se.id="pacom-info-"+ ++kp,se.className="pacom-info-popover",se.textContent=u.dataset.infoHint??u.dataset.infoNote??"",u.hasAttribute("data-info-hint"))se.dataset.menuHint="";else{const Be=document.createElement("span");Be.className="pacom-info-title",Be.textContent=u.getAttribute("aria-label"),se.prepend(Be),u.setAttribute("aria-controls",se.id)}const le=u.closest('dialog:modal,[aria-modal="true"]');(le??document.body).appendChild(se),se.tabIndex=-1,se.hidden=!1,le&&typeof se.showPopover=="function"&&(se.popover="manual",se.showPopover());const ye=[u.getAttribute("aria-describedby"),se.id].filter(Boolean).join(" ");u.setAttribute("aria-describedby",ye),a={trigger:u,panel:se,placeholder:B,display:Y}}const{panel:z}=a;f(),a.display=Y,z.dataset.display=Y,z.setAttribute("role",Y==="pinned"?"dialog":"tooltip"),Y==="pinned"?(z.setAttribute("aria-modal","false"),z.setAttribute("aria-label",u.getAttribute("aria-label")??u.textContent?.trim()??"")):(z.removeAttribute("aria-modal"),z.removeAttribute("aria-label")),u.hasAttribute("data-info-hint")||u.setAttribute("aria-expanded",String(Y==="pinned")),c()}function k(u){const Y=u instanceof Element?u.closest($p):null;return Y&&e.contains(Y)&&!Y.matches(":disabled")?Y:null}function b(u){return u instanceof Node&&a&&(a.trigger.contains(u)||a.panel.contains(u))}function S(u){return u.hasAttribute("data-info-preview")||u.hasAttribute("data-info-note")||u.hasAttribute("data-info-hint")}function w(){f(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return $();a.panel.dataset.exiting="",l=window.setTimeout($,xp)}},Sp)}function v(u){if(u.pointerType!=="mouse")return;const Y=i;if(Y&&(u.clientX<Y.left||u.clientX>=Y.right||u.clientY<Y.top||u.clientY>=Y.bottom)&&(i=void 0),b(u.target))return f();const z=k(u.target);z?.hasAttribute("data-info-hint")&&i||!z||u.relatedTarget instanceof Node&&z.contains(u.relatedTarget)||!S(z)||a?.display==="pinned"||(p(),n=z,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&h(z,"preview")},z.hasAttribute("data-info-hint")?0:wp))}function m(u){if(u.pointerType!=="mouse")return;const Y=u.relatedTarget instanceof Node?u.relatedTarget:null;n&&!n.contains(Y)&&p(),a?.display==="preview"&&b(u.target)&&!b(Y)&&!a.trigger.matches(":focus-visible")&&w()}const M={signal:t.signal};return document.addEventListener("pointerover",v,M),document.addEventListener("pointerout",m,M),document.addEventListener("click",u=>{const Y=k(u.target);Y?.hasAttribute("data-info-hint")&&(i=Y.matches(":hover")?Y.getBoundingClientRect():void 0,r())},{...M,capture:!0}),document.addEventListener("focusin",u=>{const Y=k(u.target);Y&&S(Y)&&Y.matches(":focus-visible")&&a?.display!=="pinned"&&(p(),h(Y,"preview"))},M),document.addEventListener("focusout",u=>{b(u.target)&&!b(u.relatedTarget)&&r()},M),document.addEventListener("pointerdown",u=>{a&&!b(u.target)?r():p()},{...M,capture:!0}),document.addEventListener("click",u=>{const Y=k(u.target);!Y||Y.hasAttribute("data-info-hint")||(u.preventDefault(),a?.trigger===Y&&a.display==="pinned"?r():h(Y,"pinned"))},M),document.addEventListener("keydown",u=>{if(i=void 0,u.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),r();return}if(u.key!=="Escape"||(p(),!a))return;u.preventDefault(),u.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),r()},{...M,capture:!0}),window.addEventListener("resize",c,M),window.addEventListener("scroll",c,{...M,capture:!0}),{close:r,destroy(){t.abort(),r()}}}const lc={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Ip=new Set(Object.values(lc).flatMap(e=>e.fields.map(([t])=>t)));function jp(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>Ip.has(a)&&Number.isFinite(n))}function rc(e){return lc[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Ep(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=rc(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([p,f,$,r,c],h)=>{const k=a.values?.[p];return`<label class="dep-field"${l.length===3&&h===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${f}</span>
        <input class="pacom-input" name="${p}" type="number" min="${$}" max="${r}" step="${c??1}" value="${Number.isFinite(k)?k:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function Xl(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of rc(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Ui(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Qi(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${On(e)?" needs-review":""}" points="${Ui(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const p=a.selectedId===i.id,f=go(i,e),$=a.action==="filter-zone"&&p?"all":i.id,r=a.action?` data-${a.action}="${o($)}"`:"",c=a.detail?.(i),h=o(i.name+(f?" · 待复核":"")+(c?` · ${c}`:""));if(s.push(`<polygon class="plan-zone-shape${p?" is-selected":""}${f?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${Ui(i.outline.vertices)}"${r}><title>${h}</title></polygon>`),a.labels===!1)continue;const k=Ac(i.outline.vertices);if(!k)continue;const b=`left:${k.x*100}%;top:${k.y*100}%`;l.push(r?`<button type="button" class="plan-zone-label" style="${b}"${r} aria-pressed="${p}">${h}</button>`:`<span class="plan-zone-label" style="${b}">${h}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function zo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function cc(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${je("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function dc(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(b=>b.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Pr(e.activeFloorId)},i=e.lightMarkers.filter(b=>b.deviceId===a.id),p=ja(a.connectivity,!!a.hardwareBinding),f=zo(n,s.lightMarkers,"待后端回路灯点接口对接"),$=zo(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),r=zo(n,s.manageDevice,"待后端设备管理接口对接"),c=e.tree.zones.filter(b=>b.floorId===e.activeFloorId),h=e.floorDevices.filter(b=>b.category==="gateway"),k=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:h[0]?.id??""),protocol:a.hardwareBinding?.protocol??Pi[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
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
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${je("x",16)}</button>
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
                ${c.map(b=>`<option value="${o(b.id)}" ${a.logicalZoneId===b.id?"selected":""}>${o(b.name)}</option>`).join("")}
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${o(a.id)}" ${f}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(b=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(b.channel)}</strong> ｜ ${o(b.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(b.id)}" ${f}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${bn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${Bn("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${o(l.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${o(a.id)}" ${$}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${o(a.id)}" ${$}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${n?"":"disabled"}>
                    ${h.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${h.map(b=>`<option value="${o(b.id)}" ${k.gatewayId===b.id?"selected":""}>${o(b.name)}${b.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Pi.map(b=>`<option value="${b}" ${k.protocol===b?"selected":""}>${b.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(k.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(k.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${k.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${o(k.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${k.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:Ep(e,a)}
      </div>
    </aside>
  `}function Lp(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${hn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(v=>v.id===e.activeFloorId)??s[0],i=e.floorDevices,p=t.zones.filter(v=>v.floorId===e.activeFloorId),f=e.drawerOpen?i.find(v=>v.id===e.selectedId)??null:null,$=e.canvasSearch.trim().toLowerCase(),r=i.filter(v=>!(e.deviceFilter==="unverified"&&v.physicalInstalled||e.deviceFilter==="unplaced"&&v.planPoint||$&&!`${v.name} ${e.getZoneLabel(v.logicalZoneId)}`.toLowerCase().includes($))),c=i.filter(v=>!v.planPoint).length,h=e.planChangeAlerts[e.activeFloorId]??null,k=i.find(v=>v.category==="lighting")??null,b=e.canvasBrush==="light_marker"&&f?.category==="lighting"&&a&&n.lightMarkers,S=!!l?.plan,w=zo(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${S?`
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
                      <strong role="heading" aria-level="3" style="font-size:14px;">${o(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${r.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${je("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(v=>!v.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(v=>!v.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${r.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':r.map(v=>`
                                <div class="pacom-row ${v.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${o(v.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${o(v.name)}</div>
                                    <div class="pacom-row-sub">${o(e.getZoneLabel(v.logicalZoneId))} ｜ ${v.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${v.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${v.planPoint?"已标记":"未标记"}</span>
                                </div>`).join("")}
                    </div>
                  </div>`:""}
            </div>`:""}

        ${e.canvasNotice?`<div class="dep-canvas-toast" role="status">
                 <span class="pacom-dot pacom-dot--online"></span>
                 <span>${o(e.canvasNotice)}</span>
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${je("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&f?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(f.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:b?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(f.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${k?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(k.id)}">选中 ${o(Al(k))}</button>`:""}
                   </div>`:h?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${h.currentVersion}，请核对本层 ${i.filter(v=>v.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!p.some(v=>v.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||b?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${Qi(l,p,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(v=>v.planPoint).map(v=>{const m=a&&e.canvasBrush==="device"&&!e.placingMode,M=v.connectivity==="online"&&!v.physicalInstalled?"pacom-dot--warning":ja(v.connectivity,!!v.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${v.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${v.connectivity==="offline"?"pacom-pin--offline":""} ${m?"is-draggable":""}"
                          style="left:${(v.planPoint.x*100).toFixed(2)}%; top:${(v.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(v.id)}" ${m?`data-drag-pin="${o(v.id)}"`:""}
                          title="${o(v.name)}${v.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${m?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${M}"></span>
                          <span>${o(Al(v))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(v=>i.some(m=>m.id===v.deviceId)).map(v=>`
                            <span class="dep-light-dot" style="left:${(v.x*100).toFixed(1)}%; top:${(v.y*100).toFixed(1)}%;" title="${o(v.label)}（${o(v.channel)}）">
                              ${je("sparkles",12)}<span>${o(v.label.slice(0,6))}</span>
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
                               <input type="file" name="markingNoPlanUpload_${o(e.activeFloorId)}" accept="image/*" data-upload-floor="${o(e.activeFloorId)}" style="display:none;" ${w} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${Er(s,e.activeFloorId,"scrubber-floor")}

        ${S?`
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
      ${dc(e,!1)}
    </div>
  `}function Cp(e){if(e.tree.projects.length===0)return hn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=wr(e),s=a.filter(S=>S.connectivity==="online").length,l=a.filter(S=>S.connectivity==="offline").length,i=a.filter(Gi).length,p=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),f=e.floorDeviceLoadState??{},$=t?Object.entries(f).filter(([,S])=>S.state!=="loaded"):e.activeFloorId&&f[e.activeFloorId]&&f[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,f[e.activeFloorId]]]:[],r=$.length>0,c=S=>r?"":`（${S}）`,h=t?Object.values(f).filter(S=>S.state==="loaded").length:r?0:1,k=r&&$.every(([,S])=>S.state==="forbidden"),b=r?h===0?k?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${h} 层，另有 ${$.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
    <div class="dep-work-row--list ${e.drawerOpen?"is-drawer-open":""}">
      <div class="dep-work-main">
        ${Hs("设备展示","inventory-view",[["list","清单"],["topology","拓扑"]],e.inventoryView)}
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <input class="pacom-input" name="deviceListSearch" style="width:220px;" data-list-search placeholder="搜索设备名称或功能区…" value="${o(e.listSearch)}" aria-label="搜索设备列表" />
            <select class="pacom-select" name="deviceListFilter" data-list-filter aria-label="按设备状态筛选">
              <option value="all" ${e.listStatusFilter==="all"?"selected":""}>全部状态${c(a.length)}</option>
              <option value="online" ${e.listStatusFilter==="online"?"selected":""}>仅看在线${c(s)}</option>
              <option value="offline" ${e.listStatusFilter==="offline"?"selected":""}>仅看离线${c(l)}</option>
              ${i>0||e.listStatusFilter==="waiting"?`<option value="waiting" ${e.listStatusFilter==="waiting"?"selected":""}>待入网${c(i)}</option>`:""}
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${c(a.filter(S=>!S.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(To).map(S=>`<option value="${S}" ${e.listCategoryFilter===S?"selected":""}>${To[S]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${je("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(b)}</span>
        </div>

        ${e.inventoryView==="topology"?ac(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?r?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${k?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o($.map(([,S])=>S.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${p?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(S=>`
                          <tr style="${t?"":"cursor:pointer;"} ${S.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(S.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(S.name)}</div>
                              <div class="pacom-row-sub">${t?o(en(e.tree,S.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(S.logicalZoneId))} ｜ ${o(To[S.category])} ｜ v${S.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${S.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${S.hardwareBinding?S.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span>
                                ${S.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${S.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${S.planPoint?`${Math.round(S.planPoint.x*100)}%, ${Math.round(S.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${S.hardwareBinding?`<strong>${o(S.hardwareBinding.protocol.toUpperCase())} · ${o(S.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(S.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const w=ja(S.connectivity,!!S.hardwareBinding);return`<span class="pacom-badge ${w.cls}">${w.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(S.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(S.id)}">查看绑定</button>
                                ${cc("dep-device-"+S.id,S.name,`
                                ${S.hardwareBinding&&!S.physicalInstalled&&e.canEdit?`<button type="button" class="pacom-btn pacom-btn--sm" data-quick-verify-dev="${o(S.id)}">一键复核</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ping-dev="${o(S.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>定位闪灯</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-open-dev-params="${o(S.id)}">配置</button>
                                <button type="button" class="pacom-btn pacom-btn--sm" data-ftt-dev="${o(S.id)}" ${e.canEdit?"":'disabled title="当前角色为只读权限"'}>单机自检</button>`)}`}
                              </div>
                            </td>
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>

        </div>`}
      </div>
      ${dc(e,!0)}
    </div>
  `}function qp(e){if(e.tree.projects.length===0)return hn(e.canEdit,e.caps.spatial,"folder-kanban");const t=zo(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(r=>[r.id,r])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(r=>[r.name,...r.deviceIds.map(c=>a.get(c)?.name??"")].some(c=>c.toLowerCase().includes(n))),l=s.filter(r=>r.track==="mesh_auto"),i=s.filter(r=>r.track==="cloud_biz"),p=s.find(r=>r.id===e.selectedGroupId)??s[0],f=r=>{const c=r.map(h=>a.get(h)?.name??h).slice(0,3);return c.length===0?"暂未编排成员设备":`${c.join("、")}${r.length>3?` 等 ${r.length} 台`:""}`},$=r=>{const c=r.deviceIds.map(k=>a.get(k)),h=r.track==="mesh_auto"&&r.groupType.includes("灯")&&!c.some(k=>k?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${r.id===p?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(r.id)}" aria-expanded="${r.id===p?.id}">${o(r.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(r.groupType)}</span>
          ${h?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${r.deviceIds.length} 台成员 · ${c.filter(k=>!k||k.connectivity!=="online").length} 台待检查 ｜ ${o(f(r.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(r.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${cc("dep-group-"+r.id,r.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(r.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(r.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${o(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${Bn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:l.map($).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${i.length}）</span>
            ${Bn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map($).join("")}
        </div>
      </section>
    </div>
    ${p?`<section class="dep-section-card"><h3>${o(p.name)} · 成员</h3>${p.deviceIds.map(r=>{const c=a.get(r);return c?`<div class="pacom-setting-row"><span>${o(c.name)} <small>${o(ja(c.connectivity,!!c.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(r)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Ap(e){if(e.tree.projects.length===0)return hn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&bn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!bn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Hs("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?ac(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(p=>p.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Mo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Mp(e,t,a,n="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return hn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const p=s.projects.find($=>$.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!p)return vi(n);const f=s.buildings.filter($=>$.projectId===p.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const $=f.find(r=>r.id===e.activeBuildingId)??f[0]??null;if(!$)return vi(n,"楼宇");if(e.session.scope.deploymentAccess==="project-directory"){const r=e.sortedBuildingFloors($.id),c=e.projectDrill==="floor"&&r.find(k=>k.id===e.activeFloorId),h=el(p.name,$.name,c?c.name:void 0);if(c){const k=s.zones.filter(b=>b.floorId===c.id);return h+'<h3 class="dep-project-root-name">功能区</h3>'+(k.length?'<ul class="pacom-list">'+k.map(b=>"<li>"+o(b.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return h+zs((s.projectSpaces??[]).filter(k=>k.relatedBuildingIds.includes($.id)),!1)+'<h3 class="dep-project-root-name">楼层</h3>'+(r.length?r.map(k=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+o(k.id)+'">'+o(k.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const r=e.sortedBuildingFloors($.id),c=r.find(h=>h.id===e.activeFloorId)??r[0]??null;if(c)return Dp(e,p,$,r,c,t,a)}return _p(e,p,$)}return vi(n,"楼宇")}function Fp(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""}`}function el(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function _p(e,t,a){const{canEdit:n,caps:s}=e,l=Mo(n,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),p=i.filter(w=>!w.plan),f=p.length,$=f===1?p[0]:null,r=i.filter(w=>e.tree.zones.filter(v=>v.floorId===w.id).length===0).length,c=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?Xi(a,i,e.tree.projectSpaces):[],h=i.filter(w=>!w.areaSqm),k=h.filter(w=>w.kind==="above"?!0:w.kind==="below"?e.batchAreaIncludeBelow:w.kind==="roof"?e.batchAreaIncludeRoof:!1),b=e.floorListSearch.trim().toLowerCase(),S=i.filter(w=>{if(e.floorListFilter==="missing_plan"&&w.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(v=>v.floorId===w.id).length>0)return!1;if(b){const v=e.tree.zones.filter(m=>m.floorId===w.id).map(m=>m.name).join(" ");if(!`${w.name} ${v}`.toLowerCase().includes(b))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${el(t.name,a.name)}
        ${zs((e.tree.projectSpaces??[]).filter(w=>w.projectId===t.id&&w.relatedBuildingIds.includes(a.id)),!1)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${o(a.imageUrl)}" alt="${o(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${n&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${o(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${o(Fp(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${je("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${o(a.id)}" ${l}>楼宇参数</button>
                   ${h.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${o(a.id)}" ${l}>批量填面积</button>`:""}
                   ${i.length>0&&c.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${o(a.id)}" ${l}>补齐缺失 ${c.length} 层</button>`:""}
                   ${i.length>0&&f===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${$?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${o($.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o($.id)}" accept="image/*" data-upload-floor="${o($.id)}" ${l} />
               </label>`:f>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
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
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${f}</button>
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${k.length===0||!n||!s.spatial?"disabled":""}>应用至 ${k.length} 个空缺层</button>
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
                ${S.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':S.map(w=>{const v=e.tree.zones.filter(m=>m.floorId===w.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(w.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${w.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(w.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${w.areaSqm?`${w.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${w.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${o(w.managementBoundary.areaName)}</span>${On(w)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  ${w.plan?`<button type="button" class="dep-floor-thumb" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(w.name)} 平面底图" data-lb-src="${o(w.plan.imageUrl)}" title="查看大图"><img src="${o(w.plan.imageUrl)}" alt="${o(w.name)}" /></button>
                                         <span class="pacom-badge ${e.planChangeAlerts[w.id]?"pacom-badge--warning":"pacom-badge--online"}">${e.planChangeAlerts[w.id]?"换图待核对":"已就绪"}</span>`:'<span class="pacom-badge pacom-badge--warning">待上传</span>'}
                                  <label class="pacom-btn pacom-btn--ghost pacom-btn--sm dep-project-upload" data-stop-row="1" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                                    <span>${w.plan?"替换":"上传"}</span>
                                    <input type="file" class="dep-project-file-input" name="floorPlan_${o(w.id)}" accept="image/*" data-upload-floor="${o(w.id)}" ${l} />
                                  </label>
                                </div>
                              </td>
                              <td>
                                ${v.length>0?`<span>${v.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(v.slice(0,2).map(m=>m.name.replace(new RegExp(`^${w.name}\\s*`,"i"),"")).join("、"))}${v.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
                              </td>
                              <td>
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                  <button type="button" class="pacom-btn pacom-btn--sm" data-drill-floor-btn="${o(w.id)}">${n?"配置楼层":"查看楼层"}</button>
                                </div>
                              </td>
                            </tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="pacom-table-footer">
            <span>显示 ${S.length} / ${i.length} 层 ｜ 已传底图 ${i.length-f} 层</span>
          </div>
        </div>`}
    </div>
  `}function Dp(e,t,a,n,s,l,i){const{canEdit:p,caps:f}=e,$=Mo(p,f.spatial,"待后端空间建档接口对接"),r=Mo(p,f.floorDocs,"待后端工程资料接口对接"),c=e.tree.zones.filter(m=>m.floorId===s.id),h=e.floorDocs.filter(m=>m.floorId===s.id),k=e.floorDevices.filter(m=>m.floorId===s.id),b=e.floorDeviceLoadState?.[s.id],S=js(s.id,e.tree,e.session.scope,f.spatial,e.buildingDevicesByFloor.get(s.id),b),w=n.filter(m=>m.id!==s.id),v=p&&f.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${el(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${c.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${je("building-2",16)}</button>${Er(n,s.id,"drill-floor-btn")}${s.plan?xd():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${v?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${v?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${$} />
        </label>
        ${s.managementBoundary?.mode==="partial"||c.some(m=>m.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${$}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${je("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${v?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":p?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${v?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${$} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":l(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${b?.state==="loaded"?`已关联 ${k.length} 台设备`:"设备清单待核实"} ｜ ${c.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${o(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${o(s.name)}" required ${$} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${o(s.areaSqm??"")}" placeholder="选填" ${$} />
            </label>
            <button type="submit" class="pacom-btn" ${$}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${S?`disabled title="${o(S)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${c.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${h.length}）</button>
            </div>
            ${Bn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?c.length>0&&w.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${$}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!p||!f.floorDocs?"not-allowed":"pointer"}; opacity:${!p||!f.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${r} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${c.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Dr.map(m=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(m.key)}" data-tpl-floor="${o(s.id)}" ${$}>+ ${o(m.label)}</button>`).join("")}
                    </div>
                  </div>`:c.map(m=>e.editingZoneId===m.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(m.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(m.name)}" required ${$} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${$}>
                                  ${Object.keys(lo).map(M=>`<option value="${M}" ${m.category===M?"selected":""}>${lo[M]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${$}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(m.name)} <span class="pacom-badge pacom-badge--neutral">${o(lo[m.category]??m.category)}</span></span><span class="pacom-row-sub">${m.outline?go(m,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(m.id)}" ${On(s)?'disabled title="请先复核管理边界"':$}>${m.outline?go(m,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(m.id)}" ${$}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(m.id)}" ${$}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(s.name)} 东侧实验区" required ${$} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${$}>
                    ${Object.keys(lo).map(m=>`<option value="${m}">${lo[m]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${$}>+ 添加功能区</button>
              </form>`:h.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':h.map(m=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(m.name)}</span>
                        <span class="pacom-row-sub">${o(m.boundScope)} · ${m.planVersion?`关联底图 v${m.planVersion}`:"未记录底图版本"} ｜ ${o(m.size)} ｜ ${o(m.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(m.id)}" data-doc-category="${o(m.id)}" aria-label="资料分类" style="width:108px;" ${Mo(p,f.manageDocs,"待后端资料分类接口对接")}>
                          ${Td.map(M=>`<option value="${M}" ${m.category===M?"selected":""}>${M}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(m.id)}">${m.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(m.id)}" ${Mo(p,f.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function vs(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(p=>p.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function ao(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function Pp(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:ao(e,"bName"),area:ao(e,"bArea"),stdFloorArea:ao(e,"bStdFloorArea"),above:ao(e,"bAbove"),below:ao(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:ao(e,"bSelectedFloors"),imageUrl:t}}function Jl(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const l=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(l)||l<0||l>Qt.above||!Number.isInteger(i)||i<0||i>Qt.below||!(l||i||e.hasRoof))return null;l!==t.aboveFloors&&(s.aboveFloors=l),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function Eo(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function Tp(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const no=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Rp={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},bs=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Bp(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const p=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:p,history:[],selected:-1,cursor:p.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:p,devices:f,canWrite:$}=l;if(!i.plan)return"";const r=e.get(i.id),c=r&&$(r.id)?r:void 0,h=p.find(m=>m.id===t.get(i.id)),k=On(i),b=!!(c&&(c.conflict||!Tp(c,l))),S=!!c&&!b,w=p.filter(m=>m.outline).length,v=c?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${c?`<strong role="heading" aria-level="3">${c.id?"编辑功能区":"绘制功能区"}</strong>`:`${p.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${p.length}）</option>
            ${p.map(m=>`<option value="${o(m.id)}"${m.id===h?.id?" selected":""}>${o(m.name)}${m.outline?go(m,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${h&&$(h.id)?`<button type="button" class="pacom-btn" data-zone-edit${k?" disabled":""}>${h.outline?go(h,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${$()?`<button type="button" class="pacom-btn" data-zone-new${k?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${S?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(c.name)}"${v}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${v}>${Object.entries(lo).map(([m,M])=>`<option value="${m}"${c.category===m?" selected":""}>${M}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${Qi(i,p,{selectedId:h?.id,omitId:S?c.id:void 0,action:c?void 0:"pick-zone",labels:!c})}
        ${f.filter(m=>m.floorId===i.id&&m.planPoint).map(m=>`<span class="dep-zone-device" data-zone-device="${o(m.id)}" style="${bs(m.planPoint)}" title="${o(m.name)}"></span>`).join("")}
        ${S?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${b?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${S?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${v}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${v}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${v}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${v}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${v}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${c.saving?"保存中…":"保存功能区"}</button></div>`:!b&&(k||w<p.length)?`<p class="pacom-row-sub">${k?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${p.length-w} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,p){const{floor:f,zones:$}=i,r=l.querySelector("[data-zone-workspace]");if(!r||r.dataset.zoneWorkspace!==f.id)return;const c=R=>r.querySelector(R),h=R=>{r.isConnected&&(r.outerHTML=n(i),s(l,i,p),l.querySelector(R)?.focus())},k=R=>{t.set(f.id,R),h("[data-zone-choice]")};c("[data-zone-search]")?.addEventListener("input",R=>{const H=R.currentTarget.value.trim().toLowerCase();r.querySelectorAll("[data-zone-choice] option").forEach(V=>{V.hidden=!!V.value&&!V.text.toLowerCase().includes(H)})}),c("[data-zone-choice]")?.addEventListener("change",R=>k(R.currentTarget.value)),r.querySelectorAll("[data-pick-zone]").forEach(R=>R.addEventListener("click",()=>k(R.dataset.pickZone)));const b=$.find(R=>R.id===t.get(f.id));c("[data-zone-new]")?.addEventListener("click",()=>{a(f),h("[data-zone-name]")}),c("[data-zone-edit]")?.addEventListener("click",()=>{a(f,b),h("[data-zone-name]")}),c("[data-zone-remove]")?.addEventListener("click",()=>{b&&p.remove(b)}),c("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(f.id),h("[data-zone-choice]")}),c("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(f.id),await p.reload()});const S=e.get(f.id),w=c("[data-zone-canvas]");if(!S||!w)return;const v=S,m=c("[data-zone-vertex]"),M=c("[data-zone-save]"),u=c("[data-zone-name]"),Y=c("[data-zone-type]"),z=c("[data-zone-drop-vertex]"),U=c("[data-zone-insert]"),se=c("[data-zone-undo]"),B=c("[data-zone-handles]"),le=c("[data-zone-line]"),ye=c("[data-zone-cursor]"),Be=c("[data-zone-error]"),ve=c("[data-zone-count]");function Fe(R){le.setAttribute("points",Ui(R)),B.innerHTML=R.map((H,V)=>`<i class="dep-zone-handle${V===v.selected?" is-selected":""}" style="${bs(H)}"></i>`).join(""),ye.style.cssText=bs(v.cursor)}function Pe(){Fe(v.vertices);const R=v.insertAfter===void 0?"新增顶点":`在顶点 ${v.insertAfter+1} 后新增`;m.innerHTML=`<option value="-1">${R}</option>`+v.vertices.map((V,xe)=>`<option value="${xe}">顶点 ${xe+1}</option>`).join(""),m.value=String(v.selected),z.disabled=v.saving||v.selected<0,U.disabled=z.disabled||v.vertices.length>=Do,se.disabled=v.saving||!v.history.length,ve.textContent=`${v.vertices.length} 个顶点`;const H=Mc(f,$,v.vertices,v.id);Be.textContent=v.error||(v.vertices.length>=3?H:""),Be.hidden=!Be.textContent,M.disabled=v.saving||!v.name.trim()||!!H}function Ce(R,H){v.history.push(v.vertices),v.vertices=R,Eo(v,H),v.error="",Pe()}function Te(R){if(!v.saving)if(v.cursor=R,v.selected>=0){const H=v.vertices[v.selected];(H.x!==R.x||H.y!==R.y)&&Ce(v.vertices.map((V,xe)=>xe===v.selected?R:V),v.selected)}else if(v.vertices.length<Do){const H=[...v.vertices];H.splice(v.insertAfter===void 0?H.length:v.insertAfter+1,0,R),Ce(H,-1)}else v.error=`最多可绘制 ${Do} 个顶点。`,Pe()}const qe=R=>{const H=w.getBoundingClientRect();return{x:no((R.clientX-H.left)/H.width),y:no((R.clientY-H.top)/H.height)}};let L;w.addEventListener("pointerdown",R=>{if(R.button!==0||v.saving||L)return;R.preventDefault(),w.focus({preventScroll:!0});const H=qe(R),V=w.getBoundingClientRect();let xe=-1,Le=R.pointerType==="touch"?13:8;v.vertices.forEach((K,ce)=>{const ue=Math.hypot((H.x-K.x)*V.width,(H.y-K.y)*V.height);ue<Le&&(xe=ce,Le=ue)}),xe>=0&&Eo(v,xe),L={id:R.pointerId,vertex:xe,x:R.clientX,y:R.clientY},w.setPointerCapture(R.pointerId),Pe()}),w.addEventListener("pointermove",R=>{if(L?.id!==R.pointerId||L.vertex<0)return;const H=qe(R);Fe(v.vertices.map((V,xe)=>xe===L.vertex?H:V))}),w.addEventListener("pointerup",R=>{if(L?.id!==R.pointerId)return;const H=Math.hypot(R.clientX-L.x,R.clientY-L.y)>2;L.vertex<0||H?Te(qe(R)):Pe(),L=void 0}),w.addEventListener("pointercancel",()=>{L=void 0,Pe()}),w.addEventListener("keydown",R=>{if(v.saving)return;const H=Rp[R.key];if(H){R.preventDefault();const V=R.shiftKey?.05:.01;v.cursor={x:no(v.cursor.x+H[0]*V),y:no(v.cursor.y+H[1]*V)},ye.style.cssText=bs(v.cursor)}else(R.key==="Enter"||R.key===" ")&&(R.preventDefault(),Te({...v.cursor}))}),m.addEventListener("change",()=>{Eo(v,Number(m.value)),Pe(),w.focus()}),u.addEventListener("input",()=>{v.name=u.value,Pe()}),Y.addEventListener("change",()=>{v.category=Y.value}),U.addEventListener("click",()=>{const R=v.selected,H=v.vertices[R],V=v.vertices[(R+1)%v.vertices.length];Eo(v,-1),v.insertAfter=R,v.cursor={x:no((H.x+V.x)/2),y:no((H.y+V.y)/2)},Pe(),w.focus()}),z.addEventListener("click",()=>{Ce(v.vertices.filter((R,H)=>H!==v.selected),-1),w.focus()}),se.addEventListener("click",()=>{v.vertices=v.history.pop(),Eo(v,-1),v.error="",Pe(),w.focus()}),M.addEventListener("click",async()=>{if(!(M.disabled||v.saving)){v.saving=!0;for(const R of r.querySelectorAll("input,select,button"))R.disabled=!0;M.textContent="保存中…";try{const R=await p.save({id:v.id,name:v.name.trim(),category:v.category,floorId:f.id,expectedRevision:v.revision,drawing:{vertices:structuredClone(v.vertices),expectedPlanVersion:v.planVersion,expectedBoundaryRevision:v.boundaryRevision}});e.get(f.id)===v&&e.delete(f.id),t.set(f.id,R.id),p.saved(R)}catch(R){v.saving=!1,v.conflict=[404,409,412].includes(Number(R?.status))||/^(404|409|412) /.test(String(R instanceof Error?R.message:R)),v.error=(R instanceof Error?R.message:String(R)).replace(/^\d{3} [A-Z_]+: /,""),r.isConnected?h(v.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===f.id&&await p.reload()}}}),Pe()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const hs=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function pc(e,t){const a=e.map(({x:i,y:p})=>`${i*1e3},${p*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:p})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${p*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function Es(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&ji(e.vertices))}function Ql(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function uc(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function zp(e,t){if(!uc(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${pc(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${Es(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function Op(){const e=new Map;function t(n,s){const l=n.managementBoundary,i=s?e.get(n.id):void 0,p=On(n),f=l?.mode==="partial"?`${l.areaName} · 部分区域${p?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${o(f)}</p>
        </div>
        ${!i&&s&&n.plan?`<button type="button" class="pacom-btn" data-boundary-open>${p?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${n.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${p&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?zp(n,i):""}
    </section>`}function a(n,s,l,i){const p=n.querySelector("[data-floor-management-boundary]");if(!p||p.dataset.floorManagementBoundary!==s.id||!l)return;function f(u){p?.isConnected&&(p.outerHTML=t(s,l),a(n,s,l,i),u&&n.querySelector(u)?.focus())}p.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,Ql(s)),f("[data-boundary-mode]")}),p.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,Ql(s)),f("[data-boundary-mode]")}),p.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),f("[data-boundary-open]")});const $=e.get(s.id);if(!$||!uc(s,$))return;const r=$,c=p.querySelector("[data-boundary-canvas]"),h=p.querySelector("[data-boundary-save]"),k=p.querySelector("[data-boundary-undo]"),b=p.querySelector("[data-boundary-count]"),S=p.querySelector("[data-boundary-error]");let w=r.vertices.at(-1)??{x:.5,y:.5},v=!1;function m(){c&&(c.innerHTML=pc(r.vertices,v?w:void 0)),h&&(h.disabled=!Es(r)),k&&(k.disabled=!r.vertices.length||r.saving),b&&(b.textContent=`${r.vertices.length} 个顶点`),S&&(S.textContent=r.error,S.hidden=!r.error)}function M(u){r.saving||(r.vertices.length>=Do?r.error=`边界最多可添加 ${Do} 个顶点。`:(r.vertices.push(u),r.error=r.vertices.length>=3&&!ji(r.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),m())}p.querySelector("[data-boundary-mode]")?.addEventListener("change",u=>{r.mode=u.currentTarget.value==="whole"?"whole":"partial",r.error="",f("[data-boundary-mode]")}),p.querySelector("[data-boundary-name]")?.addEventListener("input",u=>{r.areaName=u.currentTarget.value,h&&(h.disabled=!Es(r))}),p.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{r.vertices=[],r.error="",m(),c?.focus()}),k?.addEventListener("click",()=>{r.vertices.pop(),r.error=r.vertices.length>=3&&!ji(r.vertices)?"请继续调整边界顶点。":"",m(),k.disabled&&c?.focus()}),c?.addEventListener("click",u=>{const Y=c.getBoundingClientRect();!Y.width||!Y.height||(w={x:hs((u.clientX-Y.left)/Y.width),y:hs((u.clientY-Y.top)/Y.height)},M(w))}),c?.addEventListener("focus",()=>{v=!0,m()}),c?.addEventListener("blur",()=>{v=!1,m()}),c?.addEventListener("keydown",u=>{if(r.saving)return;if(u.key==="Enter"||u.key===" "){u.preventDefault(),M({...w});return}const z={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[u.key];if(!z)return;u.preventDefault();const U=u.shiftKey?.05:.01;w={x:hs(w.x+z[0]*U),y:hs(w.y+z[1]*U)},m()}),h?.addEventListener("click",async()=>{if(!Es(r))return;r.saving=!0,f();let u;try{u=await i({floorId:s.id,expectedPlanVersion:r.expectedPlanVersion,expectedBoundaryRevision:r.expectedBoundaryRevision,boundary:r.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:r.areaName.trim(),vertices:structuredClone(r.vertices)}}),e.get(s.id)===r&&e.delete(s.id)}catch(B){r.error=(B instanceof Error?B.message:String(B)).replace(/^\d{3} [A-Z_]+: /,""),r.saving=!1}const Y=n.querySelector("[data-floor-management-boundary]");if(!Y||Y.dataset.floorManagementBoundary!==s.id)return;const z=Number(Y.dataset.boundaryPlanVersion),U=Number(Y.dataset.boundaryRevision);if(z!==r.expectedPlanVersion||U!==r.expectedBoundaryRevision&&U!==u?.managementBoundary?.revision)return;const se=u??s;Y.outerHTML=t(se,l),a(n,se,l,i),n.querySelector(u?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function er(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=Ia(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function dn(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function $i(){return{imageSequence:0,readingImage:!1,saving:!1}}const Np="pacom.web.deployState.v2";function Up(e){try{if(oa.tab){const t=oa.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Hp(e,t,a,n,s,l=new Map){let i=a;const p=Dd(t),f=Ji(e),$=Op(),r=Bp(),c=[Np,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),h=Up(c),k=new URLSearchParams(window.location.hash.split("?")[1]??"");let b=k.get("space")??"",S=k.get("spaceFloor")??"",w=".pacom-path-trigger",v;const m=k.get("sec"),M=k.get("floor");let u=m?m==="floorplan"||m==="devices"?"device_marking":m==="inventory"?"device_list":m==="groups"?"device_groups":m==="network"||m==="network_topo"?"device_network":m==="connections"?"connections":m==="overview"||m==="acceptance"?"acceptance":"project_config":h.activeNav??"project_config";const Y=i.scope.deploymentAccess==="project-directory";Y&&(u="project_config");let z=m==="floors"?"floor":m==="buildings"?"building":!m&&h.projectDrill?h.projectDrill:"overview",U=nn();const se=ho();let B;const le=new Map;for(const[x,j]of Object.entries(h.directories??{})){if(!j||!["cards","list","map"].includes(j.mode))continue;const we=["default","name-asc","name-desc","count-asc","count-desc"],G=j.sort==="reverse"?"name-desc":j.sort==="name"?"name-asc":j.sort;le.set(x,{mode:j.mode,sort:we.includes(G)?G:"default",layer:j.layer==="satellite"?"satellite":"street",view3d:j.view3d===!0,selectedId:typeof j.selectedId=="string"?j.selectedId:void 0,scrollTop:Number.isFinite(j.scrollTop)?j.scrollTop:0})}const ye=history.state?.catalogReturn;let Be=!0,ve,Fe,Pe,Ce,Te=!1,qe=!0,L=u;const R=[c,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let H,V=!1,xe="";try{const x=JSON.parse(oa.tab.getItem(R)??"null");typeof x?.id=="string"&&typeof x.name=="string"&&(H=x)}catch{}let Le=H?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),K=Oa(Le,i.scope);function ce(x,j){const{scope:we}=i;if(Y||i.role!=="org_admin"||we.allowedZoneIds?.length)return!1;const G=new Set(we.allowedProjectIds),Oe=new Set(we.allowedBuildingIds),pt=new Set(we.allowedFloorIds);if(!x&&!j&&Le.projects.some(Ue=>!G.has(Ue.id)))return!1;const mt=Le.buildings.filter(Ue=>(!x||Ue.id===x)&&(!j||Ue.projectId===j));if(mt.some(Ue=>!G.has(Ue.projectId)||!Oe.has(Ue.id)))return!1;const Qe=new Set(mt.map(Ue=>Ue.id));return Le.floors.every(Ue=>!Qe.has(Ue.buildingId)||pt.has(Ue.id))}function ue(){const x=new Set(K.floors.map(j=>j.id));for(const j of l.keys())(!i.scope.canEditDeployment||!x.has(j))&&l.delete(j)}ue();let he=[];const ke=new Map;let P={},F={};const ne=new Map;let Se=[],Ae={};const Xe=()=>({version:0,dirty:!0,lastSyncedAt:null});let A=Xe(),J={};const Q=new Map,me=new Set,oe=new Set,be=new Set;let O=[],C=[],re=[],_=new Set,ae=[],De={},it={},Ke={},at={},I=new Set;const D=new Map;let N=0,W=!1;const de=k.get("scope"),_e=Vc()?U.level==="all-projects"?U:{level:"project",projectId:U.projectId}:void 0,Ne=de?Vi(de):_e??h.workScope,Ge=Ne&&Ne.level!=="all-projects"&&!K.projects.some(x=>x.id===Ne.projectId)?{level:"all-projects"}:Ne;U=rn(K,Ge,h.activeProjectId);const ft=M&&K.projectSpaces?.find(x=>x.floors.some(j=>j.id===M));ft&&(m==="floors"||m==="projects"||!m)&&(u="project_config",z="overview",U={level:"project",projectId:ft.projectId},b=ft.id,S=M);const ht=h.reviewScope,dt=U.level!=="all-projects"&&ht&&ht.level!=="all-projects"&&ht.projectId===U.projectId;let qt=!(de&&(u==="acceptance"||u==="connections"))&&dt?rn(K,ht):U;(u==="connections"||u==="acceptance")&&(U=qt),!de&&!M&&u==="project_config"&&!m&&h.projectLocation?.projectId!==(U.level==="all-projects"?"":U.projectId)&&(z="overview");const yt=U.level!=="all-projects"?U.projectId:"",St=U.level==="building"||U.level==="floor"?U.buildingId:"",ea=U.level==="floor"?U.floorId:"",Ht=M?K.floors.find(x=>x.id===M):null,Wt=Ht?K.buildings.find(x=>x.id===Ht.buildingId):null,ta=!!(M&&!ft&&(!Wt||!K.projects.some(x=>x.id===Wt.projectId)));ta&&(u="project_config",z="overview");let nt=ta?"":Wt?.projectId??yt,gt=(ta?void 0:Wt?.id)??(St&&K.buildings.some(x=>x.id===St&&x.projectId===nt)?St:h.activeBuildingId&&K.buildings.some(x=>x.id===h.activeBuildingId&&x.projectId===nt)?h.activeBuildingId:K.buildings.find(x=>x.projectId===nt)?.id??""),Je=(ta?void 0:Ht?.id)??(ea&&K.floors.some(x=>x.id===ea&&x.buildingId===gt)?ea:h.activeFloorId&&K.floors.some(x=>x.id===h.activeFloorId&&x.buildingId===gt)&&z==="floor"&&u==="project_config"?h.activeFloorId:"");Ht&&Wt&&!ta&&(U={level:"floor",projectId:Wt.projectId,buildingId:Wt.id,floorId:Ht.id},(u==="connections"||u==="acceptance")&&(qt=U)),!ta&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&$a(U);let _a="all",Bt="",sa=h.projectLocation;const Da=new Map;let Pa,Pt=!b&&ye?.path===window.location.hash&&typeof ye.origin=="string"?{selector:ye.origin}:void 0,xt=!1,Ta=!1,Wa=!1,on=!1,Ea=k.get("tab")==="docs"?"docs":"zones",ee=null,Ee="device",ge="",fe="",ie="all",y=!1,E=!1,Z="binding",te=null,pe=null;const ze=new Map;let Ve=!1,ot=!1,ut=1,st=0,$e=0,rt=k.get("tab")==="topology"?"topology":"list",et="",jt=null,kt="",Ut="all",Ra="all",Vo="mesh",Ws=[],Zo=k.get("tab")==="topology"?"topology":"list",sn="",yn="all",wa=null,fa=null,Vs=null,ha=!1,yo=k.get("tab")==="history"?"history":"checks",tl="all",ga=null,Ot="",Kt=null,$n=!H&&k.get("new")==="project"&&i.scope.canEditDeployment&&p.spatial;if(k.has("new")){const x=new URL(window.location.href);k.delete("new");const j=k.toString();x.hash="deployment"+(j?"?"+j:""),history.replaceState(history.state,"",x)}let wn=$n?hi():void 0,Nn;$n&&(nt=gt=Je="",U=$a({level:"all-projects"}),u="project_config",z="overview");let Et=$i(),Un=!1,Go=!1,Va=null,Ba=null,Ko=!1,Zs=null,Sn=!1,$o=!1,Sa=[],xn=!1,wo=[];const So=h.markingOrigin;if(u==="device_marking"&&(!m||M===h.activeFloorId)&&So?.userId===i.userId&&So.orgId===t.getActiveOrganizationId?.()&&So.level==="floor"&&So.projectId===nt){const x=vs(K,So,nt),j=K.floors.find(we=>we.id===x.floorId&&i.scope.allowedFloorIds.includes(we.id));j&&(Kt={nav:"project_config",label:`${j.name} 配置`,projectOrigin:x})}let xo=null,Za=new Set,Hn=null,Yo=!1,Yt=null,ko=null,Wn=null,kn=!1,Io="",Gs=0,Ks,Xo;const Jo=new Set,Vn=new Set;let Tt=null,Zn=!1,jo="",Qo=null,aa=null,Ga=null,It="",na="",In,ln=null;function Jt(x){na="",ln=null,u==="device_marking"?(fe=x,It=""):(It=x,fe="")}function Ct(x,j=null){It="",fe="",na=da(x),ln=j}let Ft=!1,es;function Ys(x=!1){if(u==="project_config"&&(sa=nt?vs(K,{level:z,projectId:nt,buildingId:gt,floorId:Je},nt):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const j={project_config:z==="building"?"buildings":z==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},we=new URLSearchParams({sec:j[u]});U.level==="floor"?we.set("floor",U.floorId):we.set("scope",ra(U)),b&&u==="project_config"&&(we.set("space",b),S&&we.set("spaceFloor",S)),z==="floor"&&u==="project_config"&&Ea==="docs"&&we.set("tab","docs"),(u==="device_list"&&rt==="topology"||u==="connections"&&Zo==="topology")&&we.set("tab","topology"),u==="acceptance"&&yo==="history"&&we.set("tab","history");const G="#deployment?"+we;G!==es&&G!==window.location.hash&&(es&&!x?history.pushState({...history.state,deploymentScopeRoute:G},"",G):history.replaceState(history.state,"",G)),es=G}try{oa.tab&&oa.tab.setItem(c,JSON.stringify({directories:Object.fromEntries(le),activeNav:u,projectDrill:z,activeProjectId:nt,activeBuildingId:gt,activeFloorId:Je,projectLocation:sa,workScope:U,reviewScope:qt,markingOrigin:u==="device_marking"&&Kt?.projectOrigin?{...Kt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function va(x){if(!x){pe=null;return}const j=ze.get(x.id);if(j){pe={...j.draft};return}const we=he.filter(G=>G.category==="gateway");pe={deviceId:x.id,gatewayId:x.hardwareBinding?.gatewayId??(x.category==="gateway"?x.id:we[0]?.id??""),protocol:x.hardwareBinding?.protocol??Pi[0],networkAddress:x.hardwareBinding?.networkAddress??"",portOrChannel:x.hardwareBinding?.portOrChannel??"",modbusUnitId:String(x.hardwareBinding?.modbusUnitId??""),physicalInstalled:x.physicalInstalled}}function La(x){return[...K.floors.filter(j=>j.buildingId===x)].sort((j,we)=>gs(we.name)-gs(j.name))}function Xs(x){if(!x)return"未分配功能区";const j=K.zones.find(G=>G.id===x);if(!j)return x;const we=K.floors.find(G=>G.id===j.floorId);return we?j.name.replace(new RegExp(`^${we.name}\\s*`,"i"),""):j.name}function al(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function ts(){aa&&(Un||Ba)?aa=null:bt()}function bt(){if(!(xn||Et.saving)){if(Tt){const x=Tt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(x)}"]`)?.focus({preventScroll:!0}))}(Un||Ba)&&Et.catalogOrigin&&(Pt={selector:Et.catalogOrigin}),Sn&&(Sa=[],wo=[],queueMicrotask(al)),Ot="",$n&&(Pt={selector:"[data-open-new-proj]"}),$n=!1,wn=void 0,Et=$i(),Un=!1,Go=!1,Va=null,Ba=null,Ko=!1,Zs=null,Sn=!1,xo=null,Hn=null,Yo=!1,Yt=null,ko=null,Wn=null,kn=!1,Gs++,Ks=void 0,Tt=null,Zn=!1,jo="",Qo=null,aa=null}}function fc(){return!!($n||Un||Go||Ba||Ko||Sn||xo||Hn||Yo||Yt||ko||kn||Tt||Qo||aa)}function Js(){if(u==="connections"||u==="acceptance"){U=qt=rn(K,qt,nt);return}if(u==="project_config"){if(!nt){U={level:"all-projects"},z="overview";return}const x=vs(K,{level:z,projectId:nt,buildingId:gt,floorId:Je},nt);x.level==="floor"?U={level:"floor",projectId:x.projectId,buildingId:x.buildingId,floorId:x.floorId}:x.level==="building"?U={level:"building",projectId:x.projectId,buildingId:x.buildingId}:U=rn(K,void 0,x.projectId)}else U=rn(K,U,nt)}function Ca(x){const j=K.floors.find(Oe=>Oe.id===x);if(!j)return;Je&&Je!==j.id&&(te?D.set(Je,{selectedId:te,drawerOpen:E,drawerTab:Z}):D.delete(Je)),Je=j.id,gt=j.buildingId;const we=K.buildings.find(Oe=>Oe.id===j.buildingId);we&&(nt=we.projectId,U={level:"floor",projectId:we.projectId,buildingId:we.id,floorId:j.id});const G=D.get(j.id);G?(te=G.selectedId,E=G.drawerOpen,Z=G.drawerTab):(te=null,E=!1),ot=!1,ee=null,ut=1,st=0,$e=0}function as(){if(u!=="project_config")return;const x=z==="building"?gt:z==="overview"?nt||"all":"",j=e.querySelector("#deployment-content");if(x&&j){Da.set(x,j.scrollTop);const we=le.get(ra(U));we&&(we.scrollTop=j.scrollTop)}}function nl(x){if(!x&&U.level==="all-projects"){nt=gt=Je="",z="overview";return}const j=vs(K,x,nt);nt=j.projectId,gt=j.buildingId??"",Je=j.floorId??"",z=j.level,Pt=j.level==="floor"?{selector:"[data-jump-floor-marking]"}:j.level==="building"?{selector:"[data-project-location-current]",scrollTop:Da.get(gt)}:{selector:"[data-project-config-heading]",scrollTop:Da.get(nt)}}async function _t(){if(Y)return;const x=++N,j=Je;if(!j){he=[],Se=[],Ae={},A=Xe(),O=[],C=[];return}let we=null;const G=[],Oe=(We,At)=>{const{status:Gt,detail:Dt}=Ia(At);G.push(Gt==="forbidden"?`无权查看${We}（403）`:`${We}加载失败：${Dt}`)},[pt,mt,Qe,Ue,lt,Ye,$t,wt]=await Promise.all([t.getFloorDevices(j).catch(We=>(we=We,null)),t.listLightMarkers?t.listLightMarkers(j).catch(We=>(Oe("照明灯点",We),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(j).catch(We=>(Oe("Mesh 角色",We),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(j).catch(We=>(Oe("边缘同步",We),Xe())):Promise.resolve(Xe()),t.listDeviceGroups?t.listDeviceGroups(j).catch(We=>(Oe("设备分组",We),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(j).catch(We=>(Oe("工程资料",We),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(j).catch(We=>(Oe("全层自检",We),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(j).catch(We=>(Oe("配置版本",We),"")):Promise.resolve("")]);if(x!==N||j!==Je)return;if(we!==null){const We=er(we,en(K,j,!0));he=[],ke.delete(j),F[j]=We,Ct(We.message??"设备列表加载失败")}else he=Ma(pt??[],j,i.scope),ke.set(j,he),F[j]={state:"loaded"},G.length>0&&Ct(G.join("；"));const He=new Set(he.map(We=>We.id));if(Se=mt.filter(We=>He.has(We.deviceId)&&We.floorId===j),Ae=Object.fromEntries(Object.entries(Qe).filter(([We])=>He.has(We))),A=Ue,J[j]=Ue,O=lt.filter(We=>We.floorId===j).map(We=>({...We,deviceIds:We.deviceIds.filter(At=>He.has(At))})).filter(We=>!i.scope.allowedZoneIds?.length||We.deviceIds.length>0),C=Ye,wt?it[j]=wt:delete it[j],$t?at[j]=$t:delete at[j],Q.clear(),t.getDeviceParams){const We=t.getDeviceParams.bind(t);await Promise.all(he.map(async At=>{try{if(!wt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Gt=await We(At.id);if(!jp(Gt))throw new Error("参数响应格式无效");x===N&&Q.set(At.id,{state:"loaded",values:Gt,signature:wt})}catch(Gt){x===N&&Q.set(At.id,{state:"error",message:"设备参数读取失败。"+da(Gt)})}}))}if(x!==N||j!==Je)return;te&&!he.some(We=>We.id===te)&&(te=null,E=!1,Ve=!1,pe=null);const ct=he.find(We=>We.id===te);(!pe||pe.deviceId!==ct?.id)&&va(ct)}let ns=0,Qs=0;async function jn(){if(Y)return;const x=++Qs,j=U.level==="all-projects"?K.projects.map(G=>G.id):[U.projectId].filter(Boolean),we=await Promise.allSettled(j.map(G=>t.listConnections(G)));x===Qs&&(re=[],_=new Set,we.forEach((G,Oe)=>{const pt=j[Oe];G.status==="fulfilled"?re.push(...G.value.filter(mt=>mt.projectId===pt)):_.add(pt)}))}async function Ka(){if(Y)return;const x=++ns,j=U,we=Bs(K,j),G=we.flatMap(He=>La(He.id)).filter(He=>j.level!=="floor"||He.id===j.floorId),Oe=u==="acceptance"||j.level==="floor",pt=u==="device_groups"&&j.level!=="floor",mt=new Map;async function Qe(He,ct,We){try{return await We}catch(At){const Gt=mt.get(He)??[];Gt.push(ct+"读取失败。"+da(At)),mt.set(He,Gt);return}}const Ue=await Promise.all(we.map(async He=>{const[ct,We,At]=await Promise.all([Qe(He.id,"图纸变更",t.listPlanChangeAlerts?.(He.id)),Oe?Qe(He.id,"本期范围",t.listDeferredFloorIds?.(He.id)):void 0,Oe&&!i.scope.allowedZoneIds?.length?Qe(He.id,"交付证据",t.listDeliverySnapshotMeta?.(He.id)):void 0]);return{alerts:ct,deferred:We??[],evidence:At}})),lt=async He=>{let ct=null;const[We,At,Gt,Dt,ba,ia]=await Promise.all([t.getFloorDevices(He.id).catch(ca=>(ct=ca,null)),Oe?Qe(He.id,"边缘同步",t.getEdgeSyncState?.(He.id)):void 0,Oe?Qe(He.id,"全层自检",t.getFloorFttRecord?.(He.id)):void 0,Oe&&pn(K,i.scope,He.id)?Qe(He.id,"交付批次",t.listDeliveryBatches(He.id)):void 0,Oe?Qe(He.id,"配置版本",t.getFloorCurrentSignature?.(He.id)):void 0,pt?Qe(He.id,"设备分组",t.listDeviceGroups?.(He.id)):void 0]);return{id:He.id,devices:We,deviceError:ct,sync:At,ftt:Gt,deliveries:Dt??[],signature:ba,floorGroups:ia}},Ye=[];for(let He=0;He<G.length;He+=4){if(x!==ns)return;Ye.push(...await Promise.all(G.slice(He,He+4).map(lt)))}if(x!==ns)return;ne.clear(),ke.clear(),F={},J={},at={},Ke={},I=new Set,De={},it={};const $t=new Map;for(const He of Ue){Object.assign(Ke,He.alerts),Object.assign(De,He.evidence);for(const ct of He.deferred)I.add(ct)}P={};const wt=[];for(const He of G){const ct=[...mt.get(He.buildingId)??[],...mt.get(He.id)??[]];ct.length&&(P[He.id]=ct.join("；"),wt.push(en(K,He.id,!0)+"："+P[He.id]))}for(const He of Ye){if(He.deviceError!==null||He.devices===null){const ct=er(He.deviceError,en(K,He.id,!0));F[He.id]=ct,wt.push(ct.message??"设备列表加载失败")}else ke.set(He.id,Ma(He.devices,He.id,i.scope)),F[He.id]={state:"loaded"};He.floorGroups&&ne.set(He.id,He.floorGroups.length),He.sync&&(J[He.id]=He.sync),He.ftt&&(at[He.id]=He.ftt),He.signature&&(it[He.id]=He.signature);for(const ct of He.deliveries)ct.floorId===He.id&&$t.set(ct.id,ct)}wt.length>0&&Ct(wt.join("；")),ae=[...$t.values()].sort((He,ct)=>ct.frozenAt.localeCompare(He.frozenAt))}async function Zt(x,j,we=!1,G=!1){na="",ln=null;const Oe=j||G?await t.getSession():await t.getSession().catch(()=>null);if((j||G)&&!Oe)throw Error("当前机构授权尚未同步");if(Oe&&(Oe.userId!==i.userId||Oe.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const pt=await t.getSpatialTree(),mt=Oa(pt,(Oe??i).scope);if(j&&!mt.projects.some(Qe=>Qe.id===j.id))throw Error("当前授权空间尚未返回新项目");if(Oe&&(i=Oe,(j||x||we||G)&&s?.(Oe)),Le=pt,K=mt,ue(),j?(u="project_config",z="overview",nt=j.id,gt=Je="",U=qt=$a({level:"project",projectId:j.id}),It=`已创建项目「${j.name}」。`,Pt={selector:"[data-space-create-menu]"}):G&&(nt=gt=Je="",U=$a({level:"all-projects"}),u="project_config",z="overview",It="",Pt={selector:K.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),x?.kind==="project"&&x.fromCatalog){nt=gt=Je="",U=$a({level:"all-projects"});const Qe=gi(ua()),Ue=Qe[Math.min(x.index,Qe.length-1)],lt=le.get("all");lt&&(lt.selectedId=Ue?.project.id),Pt={selector:Ue?ps(Ue.project.id):"[data-open-new-proj]"}}else if(x?.kind==="project")nt=K.projects[Math.min(x.index,K.projects.length-1)]?.id??"",Pt={selector:nt?".pacom-path-trigger":"[data-open-new-proj]"};else if(x?.kind==="building"){const Qe=K.buildings.filter(lt=>lt.projectId===nt),Ue=Qe[Math.min(x.index,Qe.length-1)];Pt={selector:Ue?`[data-drill-building="${CSS.escape(Ue.id)}"]`:"[data-space-create-menu]"}}if(K.projects.length===0)nt="",gt="",Je="",z="overview";else{nt&&!K.projects.some(lt=>lt.id===nt)&&(nt="",z="overview");const Qe=K.buildings.filter(lt=>lt.projectId===nt);Qe.some(lt=>lt.id===gt)||(gt=Qe[0]?.id??"",z!=="overview"&&(z="overview"),Je=""),(gt?La(gt):[]).some(lt=>lt.id===Je)||(Je="",z==="floor"&&(z=gt?"building":"overview"))}if(Js(),await Promise.all([jn(),Ka()]),await _t(),x&&(In=void 0),j||G){H=void 0;try{oa.tab.removeItem(R)}catch{}}X()}async function os(x,j=!1){if(!V){V=!0,H={id:x.id,name:x.name},xe="正在读取当前机构的授权项目…";try{oa.tab.setItem(R,JSON.stringify(H))}catch{}X();try{await Zt(void 0,j?void 0:x,!1,j)}catch{if(!e.isConnected)return;xe=j?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{V=!1,e.isConnected&&H&&(It="",Pt={selector:"[data-reload-created]"},X())}}}async function ei(x){try{await Zt(x)}catch{if(!e.isConnected)return;In=x,Pt={selector:"[data-reload-after-deletion]"},X()}}const ti=x=>{if(!document.body.contains(e)){document.removeEventListener("keydown",ti),document.removeEventListener("click",ss),ls?.(),f.destroy();return}if(!(x.isComposing||x.keyCode===229)&&!((v?.open||e.querySelector(".sp-dialog:modal"))&&x.key==="Escape")){if(x.key==="Escape"){const j=e.querySelector(".dep-action-popover:popover-open");if(j){x.preventDefault(),j.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(j.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&x.preventDefault(),Et.saving)return;Ga?(Ga=null,X()):fc()?(ts(),X()):ha||fa||xt?(ha=!1,fa=null,xt=!1,X()):Te?(Te=!1,X(),e.querySelector(".pacom-path-trigger")?.focus()):ot?(ot=!1,X()):E&&pl();return}bp(x,e)}},ss=x=>{if(!document.body.contains(e)){document.removeEventListener("click",ss);return}const j=x.target;ha&&!j?.closest(".dep-more-wrap")&&(ha=!1,X()),fa&&!j?.closest(".dep-conn-ops")&&(fa=null,X()),xt&&!j?.closest(".dep-l2-more-wrap")&&(xt=!1,X()),Te&&!j?.closest('[data-role="global-space-wrap"]')&&(Te=!1,X())};function is(){const x=e.querySelector('[data-role="dep-viewport"]');x&&(x.style.transform=`translate(${st}px, ${$e}px) scale(${ut})`);const j=e.querySelector('[data-role="dep-zoom-label"]');j&&(j.textContent=`${Math.round(ut*100)}%`)}let En,ai=!1;function Ln(x){return x.kind==="connection_probe"?u==="connections"&&io(re,U,i.scope).some(j=>j.id===x.objectId&&j.projectId===x.projectId):x.kind==="floor_test"&&u==="acceptance"?_n(ua()).some(j=>j.id===x.floorId):nt===x.projectId&&Je===x.floorId}async function Gn(x,j,we,G,Oe=!1){if(ai||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const pt=x==="connection_probe"?io(re,U,i.scope).find(Ue=>Ue.id===j):void 0;if(x==="connection_probe"&&!pt)return;const mt=pt?.projectId??K.buildings.find(Ue=>Ue.id===K.floors.find(lt=>lt.id===G)?.buildingId)?.projectId;if(!mt||!i.scope.allowedProjectIds.includes(mt)||G&&!i.scope.allowedFloorIds.includes(G))return;const Qe=Oe?En?.request:{requestId:crypto.randomUUID(),kind:x,objectId:j,projectId:mt,floorId:G,deviceIds:we};if(!(!Qe||!Ln(Qe))){ai=!0,Oe||(En=void 0),na="",It="",X();try{if(x==="floor_test"&&(!G||!pn(K,i.scope,G)))throw new Error("全层自检需要完整楼层权限。");if(x==="floor_test"&&G&&!Oe&&(Qe.configSignature=await t.getFloorCurrentSignature?.(G),!Qe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Ft||!Ln(Qe))return;const Ue=Oe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Qe.requestId,Qe):await t.runDeploymentDiagnostic(Qe),lt=Sr(Qe,Ue,t.mode);if(Ln(Qe)){En={request:Qe,receipt:Ue};const $t=`${t.mode==="demo"?"演示回执":"设备回执"}：${lt.confirmed} 已确认、${lt.waiting} 待回读、${lt.failed} 失败。`;lt.failed?Ct($t):Jt($t)}if(x==="floor_test"&&G&&lt.total&&lt.confirmed===lt.total&&t.recordFloorFttPass){if(Ft||!Ln(Qe))return;const Ye=Qe.configSignature,$t=await t.getFloorCurrentSignature?.(G);if(!$t||!Ye)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Ft||!Ln(Qe))return;if(Ye!==$t)throw new Error("楼层配置已变化，请重新发起全层自检");const wt=await t.recordFloorFttPass(G,lt.total,{requestId:Qe.requestId,configSignature:Ye});(_n(ua()).some(He=>He.id===G)||Je===G)&&(at[G]=wt)}}catch(Ue){Ln(Qe)&&Ct(`未取得有效设备回执。${da(Ue)}`)}finally{ai=!1,X()}}}function ol(x){Gn("device_test",x.id,[x.id],x.floorId)}async function sl(x){const j=ke.get(x)??[],we=mo(ua(),x);if(we.deferred||we.blockers.some(G=>!G.includes("FTT"))||!j.length||J[x]?.dirty||j.some(G=>!G.planPoint||!G.physicalInstalled||!G.hardwareBinding||G.connectivity!=="online")){Ct("请先完成本层标记、绑定、现场复核、入网与配置同步。"),X();return}await Gn("floor_test",x,j.map(G=>G.id),x)}function gc(){const x=he.filter(bn),j=[],we=x.filter(Ye=>Ye.connectivity==="offline"),G=x.filter(Gi),Oe=x.filter(Ye=>Ye.connectivity==="online"),pt=x.filter(Ye=>!Ye.planPoint),mt=x.filter(Ye=>Ae[Ye.id]?.proxy).length,Qe=x.filter(Ye=>Ae[Ye.id]?.relay).length,Ue=x.length?Qe/x.length:0;x.length===0?j.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(we.length>0&&we.forEach(Ye=>j.push({level:"fail",title:`无线节点不可达：${Ye.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Ye.id})),G.length>0&&j.push({level:"warn",title:`尚有 ${G.length} 台无线节点待绑定入网`,detail:`${G.map(Ye=>Ye.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:G[0]?.id}),we.length===0&&G.length===0&&Oe.length>0&&j.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Oe.length} 台已绑定无线节点均正常响应心跳。`})),x.length>0&&mt<1?j.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):mt>0&&j.push({level:"ok",title:`代理节点配置合理（${mt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ue>.25&&x.length>=4&&j.push({level:"warn",title:`中继比例偏高（${Math.round(Ue*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),pt.length>0&&j.push({level:"warn",title:`尚有 ${pt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Ws=j;const lt=j.filter(Ye=>Ye.level!=="ok").length;Jt(`已完成无线蓝牙 Mesh 网络体检（检测 ${x.length} 台节点，在线 ${Oe.length} 台，待处理 ${lt} 项）。`),X()}function vc(){const x=ua(),j=Ue=>en(K,Ue,!0);if(u==="acceptance"){if(_n(x).some(ct=>P[ct.id])||i.scope.allowedZoneIds?.length){Ct("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),X();return}const Ue=_n(x).filter(ct=>!x.deferredFloorIds.has(ct.id)),lt=Ue.filter(ct=>F[ct.id]&&F[ct.id].state!=="loaded");if(lt.length>0){const ct=lt.map(We=>F[We.id]?.message??`${j(We.id)}：设备读取失败`).join("；");Ct(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${ct}）。`),X();return}const Ye=[`[楼层部署汇总 - ${Ul(x)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ue.map(ct=>{const We=mo(x,ct.id),At=Rr(x,ct.id,We);return[j(ct.id),We.deferred?"本期不纳入（暂缓）":"纳入本期",We.planAlert?"换图待核对":We.hasPlan?`已就绪(v${ct.plan?.planVersion??1})`:"待传底图",`${We.placedCount}/${We.deviceCount}`,`${We.boundVerifiedCount}/${We.deviceCount}`,`${We.onlineCount}/${We.deviceCount}`,We.deferred?"本期不纳入":We.deviceCount===0?"未部署":We.syncDirty?"待同步":"已同步",We.deferred?"不适用":We.deviceCount===0?"未部署":We.fttRecord?"已通过":"未自检",At.label,At.currentVersionTag||"—",We.blockers.join(" / ")||"无"].map(ka).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ue.flatMap(ct=>(ke.get(ct.id)??[]).map(We=>[j(ct.id),We.name,We.category,Xs(We.logicalZoneId),We.planPoint?`${Math.round(We.planPoint.x*100)}%/${Math.round(We.planPoint.y*100)}%`:"未标记",We.hardwareBinding?`${We.hardwareBinding.protocol} ${We.hardwareBinding.networkAddress}`:"未绑定",We.physicalInstalled?"已复核":"待复核",ja(We.connectivity,!!We.hardwareBinding).label].map(ka).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...ae.filter(ct=>Ue.some(We=>We.id===ct.floorId)).map(ct=>{const We=fn(x,ct),At=De[ct.id],Gt=At?.signedOffBy?`签收:${At.signedOffBy}`:At?.rejectedBy?`退回:${At.rejectedBy}`:"—";return[ct.versionTag,j(ct.floorId),`${ct.verifiedCount}/${ct.deviceCount}`,We.actionLabel,We.validityLabel,We.latestEffectiveVersion,ct.frozenBy,Gt,ct.frozenAt,ct.note??""].map(ka).join(",")})],$t=new Blob([`\uFEFF${Ye.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),wt=URL.createObjectURL($t),He=document.createElement("a");He.href=wt,He.download=`pacom-deployment-checklist-${Ul(x).replaceAll(" / ","-")}.csv`,He.click(),URL.revokeObjectURL(wt);return}const we=u==="device_list"?wr(x):he,G=(u==="device_list"&&U.level!=="floor"?Object.entries(F):Je&&F[Je]?[[Je,F[Je]]]:[]).filter(([,Ue])=>Ue.state!=="loaded");if(G.length>0&&we.length===0){Ct(`当前范围设备列表读取失败或无权查看，无法导出：${G.map(([,Ue])=>Ue.message).filter(Boolean).join("；")}`),X();return}const Oe=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...we.map(Ue=>[en(K,Ue.floorId,!0),Ue.name,Ue.category,Xs(Ue.logicalZoneId),Ue.planPoint?`${Math.round(Ue.planPoint.x*100)}%/${Math.round(Ue.planPoint.y*100)}%`:"未标记",Ue.hardwareBinding?`${Ue.hardwareBinding.protocol} ${Ue.hardwareBinding.networkAddress}`:"未绑定",Ue.physicalInstalled?"已复核":"待复核",ja(Ue.connectivity,!!Ue.hardwareBinding).label].map(ka).join(",")),...G.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...G.map(([Ue,lt])=>[j(Ue),lt.state==="forbidden"?"无权查看（403）":"读取失败",lt.message??""].map(ka).join(","))]:[]],pt=new Blob([`\uFEFF${Oe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),mt=URL.createObjectURL(pt),Qe=document.createElement("a");Qe.href=mt,Qe.download="pacom-device-list.csv",Qe.click(),URL.revokeObjectURL(mt),G.length>0&&(Ct(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${G.map(([Ue])=>j(Ue)).join("、")}`),X())}async function bc(x){const j=K.buildings.find(G=>G.id===x);if(!j||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!ce(j.id)||j.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const we=Xi(j,La(j.id),K.projectSpaces);for(const G of we)await t.upsertFloor({buildingId:j.id,kind:G.kind,level:G.level,name:G.name,expectedBuildingPlan:{aboveFloors:j.aboveFloors,belowFloors:j.belowFloors,hasRoof:j.hasRoof}});return we.length}function hc(x,j){const we=fn(ua(),x,j),G=[`[PACOM Station 单批交付快照 - ${x.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[x.versionTag,we.actionLabel,we.validityLabel,we.latestEffectiveVersion,j.floorName,j.planVersion>0?`v${j.planVersion}`:"无底图",`v${j.edgeSyncVersion}`,`${x.verifiedCount}/${x.deviceCount}`,x.frozenBy,x.frozenAt,j.signedOffBy??"—",j.signedOffAt??"—",j.rejectedBy??"—",j.rejectReason??"—",j.signOffNote??x.note??""].map(ka).join(","),"","[逐设备核验快照]",...j.snapshotSource==="legacy_missing"?[ka("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...j.devices.map(Qe=>[Qe.name,Qe.category,Qe.zoneLabel,Qe.placed&&Qe.planX!==void 0&&Qe.planY!==void 0?`${Math.round(Qe.planX*100)}%/${Math.round(Qe.planY*100)}%`:Qe.placed?"已标记":"未标记",Qe.gatewayName??"—",Qe.bound?`${(Qe.protocol??"").toUpperCase()} ${Qe.address??""}`:"未绑定",Qe.portOrChannel??"—",Qe.paramsSummary??"默认参数",Qe.physicalInstalled?"已复核":"待复核",ja(Qe.connectivity,Qe.bound).label].map(ka).join(","))]],Oe=new Blob([`\uFEFF${G.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),pt=URL.createObjectURL(Oe),mt=document.createElement("a");mt.href=pt,mt.download=`pacom-snapshot-${x.versionTag}.csv`,mt.click(),URL.revokeObjectURL(pt)}function il(){return U.level==="all-projects"?_.size:Number(_.has(U.projectId))}function yc(){const x=io(re,U,i.scope).filter(_s).length,j=il(),G=(x?`当前范围有 ${x} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(j?`${j} 个项目的通道未能读取。`:""),Oe=(pt,mt,Qe,Ue)=>`
      <button type="button" class="pacom-unified-item" aria-current="${u===pt}" data-dep-nav="${pt}" ${Ue&&Qe?`data-info-hint="${o(Ue)}"`:""}>
        ${mt?je(mt,16):""}
        <span>${eo[pt].title}</span>
        ${Qe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Qe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${In||H?'inert aria-disabled="true"':""}>
        ${Oe("project_config","layers")}
        ${Y?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${u.startsWith("device_")&&!qe}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${qe}" aria-controls="dep-device-children" aria-label="${qe?"收起":"展开"}设备部署子菜单">${je("network",16)}${je("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${qe?"":"hidden"}>
            ${Oe("device_marking")}
            ${Oe("device_list")}
            ${Oe("device_groups")}
            ${Oe("device_network",void 0,Je&&U.level==="floor"&&A.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Oe("connections","plug",x?"crit":j?"warn":void 0,G)}
        ${Oe("acceptance","clipboard-check")}`}
      </nav>
    `}function ni(x){if(K.projects.length===0)return"";if(u==="project_config"){if(z!=="overview")return'<button type="button" class="pacom-square-icon-btn" data-building-info aria-label="楼宇资料" title="楼宇资料">'+je("info",16)+"</button>";if(U.level!=="all-projects"){const we=us(nt),G=(x&&p.createBuilding?'<button type="button" role="menuitem" data-open-new-bld>'+je("building-2",16)+"楼宇</button>":"")+(we?'<button type="button" role="menuitem" data-new-space="outdoor">'+je("map",16)+'室外区域</button><button type="button" role="menuitem" data-new-space="shared-underground">'+je("layers",16)+"共用地下空间</button>":"");return'<div class="catalog-actions"><button type="button" class="pacom-square-icon-btn" data-project-info aria-label="项目资料" title="项目资料">'+je("info",16)+"</button>"+(G?'<button type="button" class="pacom-btn" data-space-create-menu aria-haspopup="menu" aria-expanded="false" aria-controls="sp-create-menu">'+je("plus",16)+" 创建 "+je("chevron-down",14)+'</button><div class="pd-menu" tabindex="-1" role="menu" aria-label="创建空间" id="sp-create-menu" popover="manual">'+G+"</div>":"")+"</div>"}const j=dn(x,p.spatial,"待后端空间建档接口对接");return x?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${j}>${je("plus",16)}<span>创建项目</span></button>`:""}if(u.startsWith("device_")&&U.level!=="floor"){const j=u==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(u==="device_network")return"";const we=u==="device_groups",G=_n(ua()).length?dn(x,we?p.deviceGroups:p.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return j+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(we?"group":"device")+'" '+G+">"+(we?"+ 新建分组":"+ 新增设备")+"</button>"}if(u==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${dn(x,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(u==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!x||he.length===0?`disabled title="${x?F[Je]?.state!=="loaded"?o(F[Je]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${dn(x,p.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(u==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${dn(x,p.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(u==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${me.has(Je)?"disabled":dn(x&&pn(K,i.scope,Je),p.edgeSync,"待后端边缘同步接口对接")}>${A.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(u==="connections"){const j=dn(x,p.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ha}" aria-label="更多操作" title="更多操作">${je("more-horizontal",16)}</button>
          ${ha?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${j}>
                     ${je("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${dn(x,p.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function oi(x){return{floor:x,zones:K.zones.filter(j=>j.floorId===x.id),devices:he.filter(j=>j.floorId===x.id),canWrite:j=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(x.id)&&(!i.scope.allowedZoneIds?.length||!!(j&&i.scope.allowedZoneIds.includes(j)))}}function ll(x){bt(),aa={title:`删除功能区「${x.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:x.id,revision:x.revision??0}},X()}function rl(x){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(x)}function ua(){return{session:i,hasFullSpatialInventory:ce(z==="building"||z==="floor"?gt:void 0,U.level==="all-projects"?void 0:nt),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:p,tree:K,activeNav:u,projectDrill:z,activeProjectId:nt,activeBuildingId:gt,activeFloorId:Je,floorDevices:u==="device_list"&&U.level!=="floor"?[...ke.values()].flat():he,buildingDevicesByFloor:ke,floorDeviceLoadState:F,floorGateReadErrors:P,lightMarkers:Se,meshRoles:Ae,edgeSync:A,edgeSyncByFloor:J,deviceParams:Q,groups:O,floorDocs:C,connections:re,unreadConnectionProjects:il(),buildingDeliveries:ae,deliverySnapshotMetaMap:De,floorCurrentSignatures:it,planChangeAlerts:Ke,floorFttRecords:at,deferredFloorIds:I,floorListFilter:_a,floorListSearch:Bt,l2MoreOpen:xt,batchAreaOpen:Ta,batchAreaIncludeBelow:Wa,batchAreaIncludeRoof:on,floorDetailTab:Ea,editingZoneId:ee,canvasBrush:Ee,canvasSearch:ge,canvasNotice:fe,deviceFilter:ie,hudPoolOpen:y,drawerOpen:E,drawerTab:Z,selectedId:te,bindingDraft:pe,bindingDraftVersion:te?ze.get(te)?.version:void 0,editingDeviceMeta:Ve,placingMode:ot,zoom:ut,panX:st,panY:$e,listSearch:kt,inventoryView:rt,groupSearch:et,selectedGroupId:jt,listStatusFilter:Ut,listCategoryFilter:Ra,topoMode:Vo,meshFindings:Ws,connViewMode:Zo,connSearch:sn,connStatusFilter:yn,expandedConnId:wa,selectedTopoConnId:wa,viewScope:U,connMenuOpenId:fa,copiedEndpointId:Vs,connMoreOpen:ha,acceptanceFilter:tl,progressView:yo,batchFttResult:ga,modalError:Ot,returnTrail:Kt,showNewProjectModal:$n,registration:wn,organizationName:n,showEditProjectModal:Un,editingProject:Et.project,showNewBuildingModal:Go,bldFormDraft:Va,editingBuildingId:Ba,showNewFloorModal:Ko,floorFormDraft:Zs,showBatchModal:Sn,batchDropActive:$o,pendingBatchUploads:Sa,batchBusy:xn,batchCompleted:wo,copyZoneSourceFloorId:xo,copyTargetFloorIds:Za,showNewDevModal:Yo,groupModal:Yt,connModal:ko,connFormDraft:Wn,showFreezeModal:kn,freezeNoteDraft:Ks,writingSnapshot:Jo.has(Io),freezeTargetFloorId:Io,snapshotDetailModal:Tt,snapshotRejectOpen:Zn,snapshotRejectReason:jo,planSwapReviewFloorId:Qo,confirmDialog:aa,lightboxPlan:Ga,sortedBuildingFloors:La,getZoneLabel:Xs}}const cl=new Map;let ls;const $c=vp(e);function wc(x){const j=Et;if(j.deletion&&(Kn(),x.querySelector("[data-retry-object-inventory]").onclick=()=>{rs()}),wn&&x.matches("[data-create-project],[data-save-project]")){Nn=new AbortController;const Ue=()=>j===Et&&!Ft&&e.isConnected,lt=()=>Ue()&&!j.saving&&(i.scope.canEditDeployment||!!j.project&&!!i.scope.projectProfileWriteIds?.includes(j.project.id)),Ye=j.project;if(x.matches("[data-save-project]")&&(!Ye||x.dataset.saveProject!==Ye.id))return;pp(x,wn,!i.scope.canEditDeployment&&Ye&&i.scope.projectProfileWriteIds?.includes(Ye.id)?void 0:t.projectMap,Ye?{kind:"edit",project:Ye,save:async $t=>{if(!lt()||!t.updateProject||!i.scope.allowedProjectIds.includes(Ye.id))throw Error("当前账号无法修改此项目。");j.saving=!0;try{await t.updateProject(Ye.id,$t)}finally{j.saving=!1,Ue()&&Kn()}if(Ue()){bt(),It=`已保存项目「${$t.name??Ye.name}」信息。`;try{await Zt(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",X()}}}}:{kind:"create",save:async $t=>{if(!lt()||!t.createProject)throw Error("当前账号无法创建项目。");j.saving=!0;let wt;try{wt=await t.createProject($t)}finally{j.saving=!1}Ue()&&(bt(),await os(wt))}},Nn.signal);return}const we=x.matches("[data-create-bld]"),G=j.building,Oe=()=>i.scope.canEditDeployment&&(we?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(x.dataset.createBld??""):!!t.updateBuilding&&!!G&&i.scope.allowedBuildingIds.includes(G.id));Nn=new AbortController,Nr(x,Nn.signal),we&&hp(x);const pt=()=>{const Ue=x.querySelector('button[type="submit"]'),lt=Pp(x,Va?.imageUrl);Va=lt;const Ye=!we&&G?Jl(lt,G):null,$t=we?!!lt.name.trim()&&Ts(lt).ok:!!Ye&&Object.keys(Ye).length>0,wt=x.querySelector("[data-plan-impact]"),He=Ye&&G?Fc(G,Ye,K.floors,ce(G.id)):"";wt&&(wt.textContent=He,wt.hidden=!He),Ue.disabled=!Oe()||j.saving||j.readingImage||!$t||!!He||x.matches(":invalid")};x.addEventListener("input",pt),x.addEventListener("change",pt),pt(),j.saving&&mt();function mt(){x.setAttribute("aria-busy","true"),x.querySelectorAll("input,button,select,textarea").forEach(Ue=>{Ue.disabled=!0})}const Qe=x.querySelector("[data-object-image]");x.querySelector("[data-remove-photo]").onclick=()=>{!Oe()||j.saving||(j.imageSequence++,j.readingImage=!1,Va&&(Va.imageUrl=void 0),X(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},Or(x,()=>!Oe()||j.saving,async Ue=>{if(!Ue||!Oe()||j.saving)return;const lt=++j.imageSequence;j.readingImage=!0,Qe.value="",Qe.focus({preventScroll:!0}),Ot="",x.querySelector("[data-object-error]").textContent="",pt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ue.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const Ye=await ks(Ue,1200,.84);if(j!==Et||lt!==j.imageSequence||!e.isConnected)return;Va&&(Va.imageUrl=Ye)}catch(Ye){if(j!==Et||lt!==j.imageSequence)return;Ot=da(Ye)}finally{j===Et&&lt===j.imageSequence&&e.isConnected&&(j.readingImage=!1,X())}}),x.addEventListener("submit",async Ue=>{if(Ue.preventDefault(),j!==Et||j.saving||j.readingImage||!Oe()||(pt(),x.querySelector('button[type="submit"]').disabled||!x.reportValidity()))return;const lt=Va;j.saving=!0,mt();let Ye,$t;try{if(lt&&we){const wt=Ts(lt);if(!wt.ok||!lt.floorMode)throw new Error("请检查楼层范围。");const He={projectId:x.dataset.createBld,name:lt.name.trim(),managedFloorMode:lt.floorMode,aboveFloors:wt.aboveFloors,belowFloors:wt.belowFloors,hasRoof:wt.hasRoof,areaSqm:lt.area?Number(lt.area):null,imageUrl:lt.imageUrl,floors:wt.floors.map(Gt=>({...Gt,areaSqm:Gt.kind==="above"&&lt.stdFloorArea?Number(lt.stdFloorArea):null}))},ct=JSON.stringify(He);j.createRequest?.key!==ct&&(j.createRequest={key:ct,id:crypto.randomUUID()});const We=await t.createBuildingWithFloors({...He,requestId:j.createRequest.id});if(j!==Et||!e.isConnected)return;as(),gt=We.building.id;const At=We.floors.length===1?We.floors[0]:void 0;Je=At?.id??"",z=At?"floor":"building",Ea="zones",_a="all",Bt="",Ye={selector:"[data-project-location-current]"},$t=At?`已创建「${We.building.name}」，请上传 ${At.name} 底图。`:`已创建「${We.building.name}」及 ${We.floors.length} 个楼层。`}else{const wt=Jl(lt,G);await t.updateBuilding(G.id,wt),$t=`已保存楼宇「${lt.name.trim()}」参数。`}}catch(wt){j===Et&&e.isConnected&&(j.saving=!1,Ot=da(wt),X());return}if(!(j!==Et||!e.isConnected)){j.saving=!1,bt(),It=$t,Ye&&(Pt=Ye);try{await Zt(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",X()}}})}function X(){if(As(e,X)||Te&&se.deferWhileComposing(X)||Ft||Et.saving&&wn&&e.querySelector("form.reg-form"))return;ve?.(),ve=void 0,Fe?.(),Fe=void 0,Ce?.(),Ce=void 0,Xo?.(),Nn?.abort();const x=$c();ls?.(),u!==L&&u.startsWith("device_")&&(qe=!0),L=u,u!=="project_config"&&(b=S=""),Ys(),f.close();const j=ua(),{canEdit:we}=j,G=i.scope.activeOverrides.find(Dt=>Dt.module==="deployment"&&Dt.status==="active"),Oe=G?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${G.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(G.approvedBy)} ｜ 到期自动收回：${o(G.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(G.reason)}</span>
          </div>
        </div>`:"",pt=eo[u],mt=!!K.projects.length&&U.level!=="floor"&&["device_marking","device_groups","device_network"].includes(u),Qe=u==="device_marking"&&!mt,Ue=K.projects.length?ul():"";u==="project_config"&&z!=="overview"&&!K.buildings.some(Dt=>Dt.id===gt&&Dt.projectId===nt)&&(z="overview");const lt=u==="project_config"&&Ue&&z==="overview",Ye=lt?`<div class="catalog-toolbar">${Ue}${Id(le.get(ra(U))?.mode??"cards")}${ni(we)}</div>`:Ue,$t=B?.nav===u&&B.key===ra(U),wt=En?.request,He=wt&&Ln(wt)?En:void 0,ct=He?.request.kind==="connection_probe"?[He.request.objectId]:He?.request.deviceIds??[],We=He?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${He.receipt.results.length} / ${ct.length}）</summary>
      ${ct.map(Dt=>{const ba=He.receipt.results.find(ca=>ca.targetId===Dt),ia=he.find(ca=>ca.id===Dt)?.name??re.find(ca=>ca.id===Dt)?.name??Dt;return`<p>${o(ia)} · ${ba?{queued:"已排队",confirmed:"已确认",failed:"失败"}[ba.status]:"待回读"} ${ba?`<time>${o(ba.recordedAt)}</time> ${o(ba.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",At=(na?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(na)}</span>
           ${ln?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${ln.nav}">${o(ln.label)}</button>`:""}
         </div>`:"")+We,Gt=Hn?{dialogs:up(j,Hn),evidenceDock:""}:yp(j);if(Na(e,"deployment",{scrollContext:[u,U,z,nt,gt,Je,rt,Zo,yo],menu:yc(),status:!we&&!i.scope.projectProfileWriteIds?.includes(nt)?'<span class="pacom-badge pacom-badge--warning">只读</span>':G?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Gt.evidenceDock,dialogs:Gt.dialogs,body:`
          ${H?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(H.name)}」，${o(xe)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${V?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${V?"disabled":""}>返回可访问项目</button></div></section>`:In?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${In.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:$t?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${u==="project_config"?" dep-project-title":""}">${pt.title}</h2>
                  ${Ue}<p role="status">正在读取所选范围…</p></div></section>`:Qe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${pt.title}</h2>
                        ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                      </div>
                      ${u==="project_config"&&!K.projects.length?"":`<p class="pacom-unified-subtitle">${pt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${ni(we)}
                    </div>
                  </div>
                  ${Ue}
                  ${Oe}
                  ${At}
                  ${Lp(j)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${u==="project_config"?" dep-project-title":""}" ${u==="project_config"?'tabindex="-1" data-project-config-heading':""}>${pt.title}</h2>
                              ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${je("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                            </div>
                            ${u==="project_config"&&!K.projects.length?"":`<p class="pacom-unified-subtitle">${pt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${lt?"":ni(we)}
                          </div>
                        </div>
                  ${Ye}
                  ${Oe}
                  ${It?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(It)}</span></div>`:""}
                  ${At}
                  ${mt?mp(j,ne):u==="project_config"?Mp(j,Dt=>$.render(Dt,rl(Dt.id)),Dt=>r.render(oi(Dt)),le.get(ra(U))?.mode):u==="device_list"?Cp(j):u==="device_groups"?qp(j):u==="device_network"?Ap(j):u==="connections"?fp(j):gp(j)}
                </div>
              </div>`}
      `}),xc(),x(),Pt&&!$t&&!b){const{selector:Dt,scrollTop:ba}=Pt;Pt=void 0;const ia=e.querySelector("#deployment-content");ia&&ba!==void 0&&(ia.scrollTop=ba),([...e.querySelectorAll(Dt)].find(ri=>ri.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:ba!==void 0})}b&&gl()}function si(x,j){const we=x==="project"?!!t.deleteProject:!!t.deleteBuilding;Et.deletion=Yl(x,j,Le,i.scope,we,ke,F)}function Kn(){const x=e.querySelector(".dep-object-danger"),j=Et.deleteIssue??Et.deletion?.status();if(!x||!j)return;const we=x.querySelector("[data-delete-reason]"),G=x.querySelector("[data-retry-object-inventory]"),Oe=x.querySelector("[data-delete-proj], [data-delete-building]");G===document.activeElement&&j.state!=="retry"&&we.focus({preventScroll:!0}),G.hidden=j.state!=="retry",G.disabled=Et.saving,Oe.disabled=Et.saving||j.state!=="ready",we.textContent=j.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function rs(){const x=Et;if(!x.deletion||x.saving||x.deleteIssue&&x.deleteIssue.state!=="retry")return;const j=()=>Et===x&&e.isConnected;if(x.deleteIssue){const{kind:G,id:Oe}=x.deletion;x.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Kn();try{const[pt,mt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!j())return;if(!pt)throw new Error("无权继续删除，请重新登录。");x.deletion=Yl(G,Oe,mt,pt.scope,!0,new Map,{}),x.deleteIssue=void 0}catch(pt){j()&&dl(x,pt);return}}const we=x.deletion.readMissing(G=>t.getFloorDevices(G),j);Kn(),await we,j()&&Kn()}function dl(x,j){const{status:we,detail:G}=Ia(j);x.deleteIssue={state:we==="forbidden"?"blocked":"retry",reason:G||"删除未获确认，请重新核查。"},Kn()}function cs(x,j){const we=Et.deletion;if(!i.scope.canEditDeployment||!we||we.id!==j||we.kind!==x)return"无法核实该对象的删除权限。";const G=Et.deleteIssue??we.status();return G.state==="ready"?"":G.reason}async function Sc(x){if(Et.saving)return;const j=Et,we=x.kind==="delete_project"||x.kind==="delete_building";if(we){j.saving=!0;const G=e.querySelector("[data-confirm-dialog-ok]");G&&(G.disabled=!0)}try{if(x.kind==="delete_project"){const G=K.projects.find(Qe=>Qe.id===x.projectId);if(!G||!t.deleteProject)throw new Error("当前对象不可删除。");const Oe=cs("project",G.id);if(Oe)throw new Error(Oe);const pt=!!j.catalogOrigin,mt=pt?gi(ua()).findIndex(Qe=>Qe.project.id===G.id):K.projects.indexOf(G);if(await t.deleteProject(G.id),j!==Et||!e.isConnected)return;j.saving=!1,bt(),z="overview",It=`已删除项目「${G?.name??x.projectId}」。`,await ei({kind:"project",index:mt,fromCatalog:pt})}else if(x.kind==="delete_building"){const G=K.buildings.find(mt=>mt.id===x.buildingId);if(!G||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Oe=cs("building",G.id);if(Oe)throw new Error(Oe);const pt=K.buildings.filter(mt=>mt.projectId===G.projectId).indexOf(G);if(await t.deleteBuilding(G.id),j!==Et||!e.isConnected)return;j.saving=!1,bt(),z="overview",It=`已删除楼宇「${G?.name??x.buildingId}」。`,await ei({kind:"building",index:pt})}else if(x.kind==="delete_floor"){const G=K.floors.find(Ue=>Ue.id===x.floorId),Oe=t.deleteFloor?.bind(t),pt=js(x.floorId,K,i.scope,!!Oe,ke.get(x.floorId),F[x.floorId]);if(pt||!Oe)throw new Error(pt||"无法删除楼层。");const mt=await t.getFloorDevices(x.floorId),Qe=js(x.floorId,K,i.scope,!0,mt,{state:"loaded"});if(Qe)throw new Error(Qe);if(Ft||Je!==x.floorId)return;await Oe(x.floorId),bt(),z="building",It=`已删除楼层「${G?.name??x.floorId}」。`,await Zt()}else if(x.kind==="clear_floor_plan"){const G=K.floors.find(Oe=>Oe.id===x.floorId);G&&await t.upsertFloor?.({id:G.id,buildingId:G.buildingId,kind:G.kind,level:G.level,name:G.name,areaSqm:G.areaSqm,expectedPlanVersion:G.plan?.planVersion??0,planImageUrl:null}),bt(),It=`已清空「${G?.name??""}」平面底图。`,await Zt()}else if(x.kind==="delete_zone"){const G=K.zones.find(Oe=>Oe.id===x.zoneId);await t.deleteZone?.(x.zoneId,x.revision),G&&r.removed(G.floorId,G.id),ee===x.zoneId&&(ee=null),Pt={selector:"[data-zone-choice]"},bt(),It=`已删除功能区「${G?.name??""}」。`,await Zt()}else if(x.kind==="delete_doc"){const G=C.find(Oe=>Oe.id===x.docId);await t.deleteFloorDoc?.(x.docId),bt(),It=`已移除工程资料「${G?.name??""}」。`,await _t(),X()}else if(x.kind==="delete_device"){const G=he.find(Oe=>Oe.id===x.deviceId);await t.deleteDeploymentDevice?.(x.deviceId),te===x.deviceId&&(te=null,E=!1,Ve=!1,pe=null),bt(),It=`已删除设备「${G?.name??""}」（关联分组与灯点已同步清理）。`,await Ka(),await _t(),X()}else if(x.kind==="delete_group"){const G=O.find(Oe=>Oe.id===x.groupId);await t.deleteDeviceGroup?.(x.groupId),bt(),It=`已删除设备分组「${G?.name??""}」。`,await _t(),X()}else if(x.kind==="delete_connection"){const G=re.find(Oe=>Oe.id===x.connectionId);await t.deleteConnection?.(x.connectionId),bt(),It=`已删除接入通道「${G?.name??""}」。`,await jn(),X()}else x.kind==="restart_edge"&&(await t.restartEdgeService?.(x.projectId),bt(),It="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",X())}catch(G){if(we&&j===Et&&e.isConnected){j.saving=!1,aa=null,dl(j,G),X(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(we)return;bt(),Ct(G),X()}}let ii="binding";function pl(){if(E=!1,ot=!1,Ve=!1,X(),!te)return;const x=CSS.escape(te);(u==="device_list"?e.querySelector(ii==="binding"?`[data-view-binding="${x}"]`:`[data-object-actions="dep-device-${x}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${x}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ul(){return se.render({tree:K,session:i,scope:U,maxGranularity:eo[u].granularity,isOpen:Te,placement:"content",includeProjectSpaces:u==="project_config"})}function ml(x){se.bind(x,{onToggle:()=>{const j=e.querySelector('[data-role="global-space-wrap"]');if(!j)return;Te=!Te;const we=document.createRange().createContextualFragment(ul()),G=we.firstElementChild;j.replaceWith(we),ml(G),G.querySelector(Te?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{Te=!1},onPick:ds,onProjectSpace:async(j,we)=>{const G=K.projectSpaces?.find(Oe=>Oe.id===j);G&&((nt!==G.projectId||U.level==="all-projects"||z!=="overview"&&!G.relatedBuildingIds.includes(gt))&&await ds($a({level:"project",projectId:G.projectId})),!Ft&&u==="project_config"&&nt===G.projectId&&Yn(j,we??"",".pacom-path-trigger"))}})}async function ds(x){Tt&&bt(),b=S="";const j=rn(K,x,nt);if(u==="project_config"&&ra(U)===ra(j))return;It="",na="",u==="project_config"&&(as(),xt=!1,(j.level!=="floor"||j.floorId!==Je)&&(ee=null),(j.level!=="building"&&j.level!=="floor"||j.buildingId!==gt)&&(_a="all",Bt="")),(u==="connections"||u==="acceptance"||j.level==="project"||j.level==="all-projects")&&(qt=j),u==="connections"&&(yn="all",sn="",wa=null,fa=null),u==="project_config"&&j.level==="all-projects"&&nt&&(Pt={selector:ps(nt),scrollTop:Da.get("all")}),U=j,nt=j.level==="all-projects"?"":j.projectId,j.level==="floor"?Ca(j.floorId):(gt=j.level==="building"?j.buildingId:"",Je="",te=null,E=!1,ot=!1),u==="project_config"&&(z=j.level==="floor"||j.level==="building"?j.level:"overview",Ea="zones"),Kt=null;const we=B={nav:u,key:ra(j)};X();try{await Promise.all([Ka(),jn(),_t()])}catch(Oe){!Ft&&B===we&&u===we.nav&&ra(U)===we.key&&Ct(Oe)}if(B!==we||(B=void 0,Ft||u!==we.nav||ra(U)!==we.key))return;const G=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);X(),G&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function ps(x){const j=CSS.escape(x);return`#catalog-panel [data-drill-building="${j}"], #catalog-panel [data-open-project="${j}"]:not([role]), #catalog-panel [data-pin="${j}"]`}function li(x,j){const we=K.projects.find(G=>G.id===x);!we||!t.updateProject||!p.updateProject||!i.scope.allowedProjectIds.includes(x)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(x)||(bt(),Et.project=we,Et.catalogOrigin=j,wn=hi(we),Un=!0,i.scope.canEditDeployment&&si("project",x),X(),Et.deletion&&rs())}function fl(x,j){const we=K.buildings.find(G=>G.id===x&&G.projectId===nt);!we||!i.scope.canEditDeployment||!i.scope.allowedBuildingIds.includes(x)||!p.updateBuilding||(bt(),Ba=x,Et.building=we,Et.catalogOrigin=j,si("building",x),X(),rs())}function Yn(x,j,we){const G=location.hash,Oe=!!b;Oe||history.replaceState({...history.state,catalogReturn:{path:G,origin:we}},""),b=x,S=j,w=we,gl(),Ys(Oe),b&&!Oe&&location.hash!==G&&history.replaceState({...history.state,catalogProfileParent:G},"")}function gl(){Pe?.(),Pe=void 0;const x=K.projects.find(Ye=>Ye.id===nt);let j,we="";if(x&&u==="project_config")if(b==="project:"+x.id)we=Md(x,!!t.projectMap,p.updateProject&&(i.scope.canEditDeployment||!!i.scope.projectProfileWriteIds?.includes(x.id)),i.orgName);else if(b.startsWith("building:")){const Ye=Ll(ua(),x).find($t=>b==="building:"+$t.building.id);Ye&&(we=Fd(Ye.building,x,Ye.floors,Ye.partial,Ye.editable))}else{const Ye=K.projectSpaces?.find($t=>$t.id===b&&$t.projectId===x.id&&(!gt||z==="overview"||$t.relatedBuildingIds.includes(gt)));Ye&&(!S||Ye.floors.some($t=>$t.id===S))&&(j=Ye,we=_d(Ye,x,S,K.buildings)+Vd(Ye,S,bl(x.id,Ye.id,S)))}if(Ce?.(),Ce=void 0,v?.remove(),v=void 0,!we){b=S="";return}const G=document.createElement("dialog");v=G,G.className="pd-profile",j&&G.classList.add("sp-has-sheet"),G.innerHTML='<button type="button" class="pacom-square-icon-btn pd-close" aria-label="关闭资料">'+je("x",16)+"</button>"+we;const Oe=G.querySelector("h2");Oe.id="catalog-profile-title",G.setAttribute("aria-labelledby",Oe.id);let pt=!1;const mt=(Ye=!0)=>{if(pt)return;const $t=history.state?.catalogProfileParent;if(Ye&&typeof $t=="string"&&$t!==location.hash){pt=!0,history.back();return}Ce?.(),Ce=void 0,Pe?.(),Pe=void 0,b=S="",G.close(),G.remove(),v=void 0;const wt=new URL(window.location.href),He=new URLSearchParams(wt.hash.split("?")[1]);He.delete("space"),He.delete("spaceFloor"),wt.hash="deployment?"+He,history.replaceState(history.state,"",wt),es=wt.hash,([...e.querySelectorAll(w)].find(ct=>ct.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};G.addEventListener("cancel",Ye=>{Ye.preventDefault(),mt()}),G.querySelector(".pd-close").onclick=()=>mt();const Qe=G.querySelector("[data-open-edit-proj]");Qe&&x&&(Qe.onclick=()=>{mt(!1),li(x.id)});const Ue=G.querySelector("[data-profile-edit-building]");if(Ue&&(Ue.onclick=()=>{const Ye=b.slice(9);mt(!1),fl(Ye,"[data-building-info]")}),G.addEventListener("click",Ye=>{const $t=Ye.target.closest("[data-show-space]");if($t&&Yn($t.dataset.showSpace,$t.dataset.spaceFloor??"",w),Ye.target===G){const wt=G.getBoundingClientRect();(Ye.clientX<wt.left||Ye.clientX>wt.right||Ye.clientY<wt.top||Ye.clientY>wt.bottom)&&mt()}}),e.append(G),G.showModal(),j&&x){const Ye=j;Pe=Zd(G,Ye,S,x,t.projectMap,async $t=>{if(!bl(x.id,Ye.id,S)||!t.changeProjectSpace)throw Error("当前空间不可编辑。");await t.changeProjectSpace(x.id,Ye.id,Ye.revision??0,$t),!Ft&&nt===x.id&&G.isConnected&&await hl(x.id)},$t=>t.getFloorDevices($t))}const lt=G.querySelector("[data-recorded-map]");lt&&x&&t.projectMap&&(Ce=Ud(lt,x,t.projectMap))}function vl(x){const j=x.target?.closest("[data-show-space]");if(!j||j.closest("dialog")||u!=="project_config")return;const we=j.dataset.showSpace,G=j.dataset.spaceFloor??"",Oe=j.closest(".catalog-map")?".sp-map-plane select":'[data-show-space="'+CSS.escape(we)+'"]'+(G?'[data-space-floor="'+CSS.escape(G)+'"]':"");Yn(we,G,Oe)}e.addEventListener("click",vl);function us(x){return!!(t.createProjectSpace&&t.changeProjectSpace&&i.scope.allowedProjectIds.includes(x)&&(i.scope.projectSpaceWriteIds?.includes(x)??i.scope.canEditDeployment))}function bl(x,j,we){const G=i.scope,Oe=G.editableProjectSpaceIds?.includes(j)??(G.canEditDeployment&&!!G.allowedProjectSpaceIds?.includes(j)),pt=!we||(G.editableProjectSpaceFloorIds?.includes(we)??G.allowedFloorIds.includes(we));return us(x)&&Oe&&pt}async function hl(x){const j=await t.getSession();if(!j||j.userId!==i.userId||j.orgId!==i.orgId)throw Error("当前身份已变更，请重新登录。");const we=await t.getSpatialTree();Ft||nt!==x||(i=j,Le=we,K=Oa(we,j.scope),s?.(j),X())}function xc(){const x=e.querySelector(".catalog-actions");if(x){const d=zr(x);Fe=d.dispose;for(const g of x.querySelectorAll("[data-new-space]"))g.onclick=()=>{const q=K.projects.find(Ie=>Ie.id===nt);if(!q||!us(q.id))return;d.close();const T=x.querySelector("[data-space-create-menu]");Wd(e,q,g.dataset.newSpace,K.buildings.filter(Ie=>Ie.projectId===q.id),async Ie=>{const Me=await t.createProjectSpace(q.id,Ie);await hl(q.id),!Ft&&nt===q.id&&K.projectSpaces?.some(tt=>tt.id===Me)&&Yn(Me,"",'[data-show-space="'+CSS.escape(Me)+'"]')},T)}}const j=e.querySelector("[data-building-info]");j&&(j.onclick=()=>Yn("building:"+gt,"","[data-building-info]"));const we=e.querySelector("[data-project-info]");we&&(we.onclick=()=>Yn("project:"+nt,"","[data-project-info]"));const G=e.querySelector("[data-object-directory]");if(G){const d=ra(U),g=le.get(d)??{mode:"cards",sort:"default"};le.set(d,g);const q=ua(),T=U.level==="all-projects"?void 0:K.projects.find(Me=>Me.id===nt),Ie=T?Ll(q,T):gi(q);ve=tp(e,G,Ie,g,t.projectMap,{remember:Ys,open:Me=>{T&&K.buildings.some(tt=>tt.id===Me&&tt.projectId===T.id)?(Pt={selector:"[data-project-location-current]"},ds($a({level:"building",projectId:T.id,buildingId:Me}))):!T&&K.projects.some(tt=>tt.id===Me)&&ds($a({level:"project",projectId:Me}))},edit:T?fl:li,spaces:T?(K.projectSpaces??[]).filter(Me=>Me.projectId===T.id):void 0,footer:T?Me=>zs((K.projectSpaces??[]).filter(tt=>tt.projectId===T.id),Me,K.buildings):void 0,empty:T?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${je("building-2",20)}</span><h3>${q.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${us(T.id)?"使用上方「创建」添加项目空间。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusMarker:Pt&&g.mode==="map"?g.selectedId:void 0}),Be&&ye?.path===window.location.hash&&typeof ye.origin=="string"&&!b&&(Pt={selector:ye.origin,scrollTop:g.scrollTop}),Be&&g.selectedId&&!Pt&&(Pt={selector:ps(g.selectedId),scrollTop:g.scrollTop}),Be=!1}const Oe=e.querySelector("[data-return-whole]");Oe&&(Oe.onclick=()=>Ye("building",!0));const pt=e.querySelector(".dep-building-photo");pt&&(pt.open=Pa===gt,pt.ontoggle=()=>{pt.isConnected&&(Pa=pt.open?gt:void 0)}),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{H&&os(H)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{H&&os(H,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",d=>{In&&(d.currentTarget.disabled=!0,ei(In))}),e.querySelectorAll(".dep-action-popover").forEach(d=>{d.addEventListener("toggle",()=>{if(!d.matches(":popover-open"))return;const g=e.querySelector(`[popovertarget="${CSS.escape(d.id)}"]`);if(g){if(!CSS.supports("position-area","bottom span-left")){const q=g.getBoundingClientRect();d.style.left=Math.max(8,Math.min(q.right-d.offsetWidth,innerWidth-d.offsetWidth-8))+"px",d.style.top=(q.bottom+d.offsetHeight+8<innerHeight?q.bottom+4:Math.max(8,q.top-d.offsetHeight-4))+"px"}d.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const mt=gt,Qe=cl.get(mt)??{floorZoom:1,detail:!0};if(cl.set(mt,Qe),ls=Sd(e,Qe),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(En){const d=En.request;Gn(d.kind,d.objectId,d.deviceIds,d.floorId,!0)}}),u==="project_config"&&z==="floor"){const d=K.floors.find(g=>g.id===Je&&g.buildingId===gt);d&&$.bind(e,d,rl(d.id),async g=>{if(!t.saveFloorManagementBoundary||g.floorId!==Je||u!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const q=await t.saveFloorManagementBoundary(g);return K={...K,floors:K.floors.map(T=>T.id===q.id?q:T)},u==="project_config"&&z==="floor"&&Je===q.id&&X(),q}),d&&r.bind(e,oi(d),{save:g=>{if(!t.upsertZone||u!=="project_config"||z!=="floor"||Je!==g.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(g)},saved:g=>{K={...K,zones:K.zones.some(q=>q.id===g.id)?K.zones.map(q=>q.id===g.id?g:q):[...K.zones,g]},u==="project_config"&&z==="floor"&&Je===g.floorId&&(Jt(`已保存「${g.name}」的功能区轮廓。`),X(),e.querySelector("[data-zone-choice]")?.focus())},remove:ll,reload:Zt})}ml(e);const Ue=e.querySelector("[data-device-disclosure]");function lt(d){qe=d,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(u.startsWith("device_")&&!d));const g=e.querySelector("#dep-device-children");g&&(g.hidden=!d),Ue?.setAttribute("aria-expanded",String(d)),Ue?.setAttribute("aria-label",d?"收起设备部署子菜单":"展开设备部署子菜单")}Ue?.addEventListener("click",()=>lt(!qe)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{lt(!0);const d=u.startsWith("device_")?u:"device_marking",g=e.querySelector(`.pacom-unified-rail [data-dep-nav="${d}"]`);d===u?g?.focus():g?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",d=>{bt(),Hn=d.currentTarget.dataset.pickTarget==="group"?"group":"device",X()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async d=>{d.preventDefault();const g=Hn,q=String(new FormData(d.currentTarget).get("target")??"");if(!g||!i.scope.canEditDeployment||!_n(ua()).some(Ie=>Ie.id===q))return;const T=U;bt(),Ca(q),Kt={nav:u,label:eo[u].title,scope:T,floorId:q},await _t(),X(),e.querySelector(g==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(d=>{d.onclick=async()=>{const g=d.dataset.deployFloor,q=U;K.floors.some(T=>T.id===g)&&(Ca(g),Kt={nav:u,label:"楼层列表",scope:q,floorId:g},await _t(),X(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(d=>{d.addEventListener("click",async()=>{const g=d.dataset.depNav??"project_config",q=!!d.closest(".pacom-unified-rail"),T=g==="connections"&&q;if(!(u===g&&q&&!T)){if(T&&(qt=U,yn=io(re,U,i.scope).some(_s)?"attention":"all",sn="",wa=null),g.startsWith("device_")&&(qe=!0),as(),Tt&&bt(),u=g,E=!1,ot=!1,ha=!1,fa=null,xt=!1,Kt=null,It="",fe="",na="",ln=null,g==="project_config"){nl(sa),await Zt();return}if((g==="acceptance"||g==="connections")&&(U.level==="all-projects"?qt=U:(qt.level==="all-projects"||qt.projectId!==nt)&&(qt=rn(K,void 0,nt)),U=qt),U.level==="floor"?Ca(U.floorId):(Je="",gt=U.level==="building"?U.buildingId:"",te=null),Js(),await Promise.all([Ka(),jn()]),await _t(),X(),q){const Ie=T&&yn==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${g}"]`;e.querySelector(Ie)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Kt)return;const{nav:d,projectOrigin:g,scope:q,deviceId:T,floorId:Ie}=Kt;if(q&&(U=rn(K,q,nt),(d==="connections"||d==="acceptance")&&(qt=U),Je=U.level==="floor"?U.floorId:"",gt=U.level==="floor"||U.level==="building"?U.buildingId:"",U.level!=="all-projects"&&(nt=U.projectId),E=!1,te=null),Kt=null,u=d,It="",fe="",na="",d==="project_config"){nl(g),await Zt();return}await Ka(),d==="connections"&&await jn(),await _t(),X(),Ie&&e.querySelector(`[data-deploy-floor="${CSS.escape(Ie)}"], [data-matrix-floor="${CSS.escape(Ie)}"]`)?.focus(),T&&e.querySelector(`[data-open-scoped-device="${CSS.escape(T)}"], [data-topo-jump="${CSS.escape(T)}"], [data-matrix-device="${CSS.escape(T)}"]`)?.focus(),te&&e.querySelector(`[data-topo-jump="${CSS.escape(te)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{fe="",X()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",d=>{d.stopPropagation(),xt=!xt,X()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{xt=!1,Ta=!Ta,X()}),e.querySelectorAll("[data-batch-area-opt]").forEach(d=>{d.addEventListener("change",()=>{d.dataset.batchAreaOpt==="below"&&(Wa=d.checked),d.dataset.batchAreaOpt==="roof"&&(on=d.checked),X()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Ta=!1,X()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async d=>{d.preventDefault();const g=d.currentTarget,q=g.dataset.applyBatchArea,T=Number(new FormData(g).get("batchStdArea")??0);if(!Number.isFinite(T)||T<=0)return;const Ie=La(q).filter(Me=>Me.areaSqm?!1:Me.kind==="above"?!0:Me.kind==="below"?Wa:Me.kind==="roof"?on:!1);if(Ie.length===0){Ct("当前勾选范围内没有空缺面积的楼层。"),X();return}try{for(const Me of Ie)await t.upsertFloor?.({id:Me.id,buildingId:Me.buildingId,kind:Me.kind,level:Me.level,name:Me.name,areaSqm:T});Ta=!1,Jt(`已为 ${Ie.length} 个楼层（${Ie.map(Me=>Me.name).slice(0,4).join("、")}${Ie.length>4?" 等":""}）批量填入面积 ${T} m²。`),await Zt()}catch(Me){Ct(Me),X()}});function Ye(d,g=!1){g?(Pa=gt,Pt={selector:".dep-building-photo summary",scrollTop:0}):(Pa=void 0,Pt=d==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Je)}"]`,scrollTop:Da.get(gt)}:{selector:ps(gt),scrollTop:Da.get(nt)}),z=d,Js(),ee=null,xt=!1,It="",na="",ln=null,X()}e.querySelectorAll("[data-proj-drill]").forEach(d=>{d.onclick=()=>Ye(d.dataset.projDrill??"overview")});const $t=async d=>{K.floors.some(g=>g.id===d&&g.buildingId===gt)&&(as(),Ca(d),z="floor",Pt={selector:"[data-rail-pick][aria-pressed=true]"},await _t(),X())};e.querySelectorAll("[data-drill-floor]").forEach(d=>{d.addEventListener("click",g=>{if(g.target?.closest("button, label, input, [data-stop-row]"))return;const q=d.dataset.drillFloor;q&&$t(q)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(d=>{d.addEventListener("click",g=>{g.stopPropagation();const q=d.dataset.drillFloorBtn;q&&$t(q).then(()=>{d.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(d=>{d.addEventListener("click",()=>{_a=d.dataset.floorListFilter??"all",X()})}),Qa(e.querySelector("[data-floor-list-search]"),d=>{Bt=d.currentTarget.value,X();const g=e.querySelector("[data-floor-list-search]");g&&(g.focus(),g.setSelectionRange(Bt.length,Bt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(d=>{d.addEventListener("click",()=>{Ea=d.dataset.floorDetailTab??"zones",X()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(d=>{d.addEventListener("click",async g=>{g.stopPropagation();const q=d.dataset.jumpFloorMarking,T=K.floors.find(Ie=>Ie.id===q&&Ie.buildingId===gt);T&&(Kt={nav:"project_config",label:`${T.name} 配置`,projectOrigin:{level:"floor",projectId:nt,buildingId:gt,floorId:T.id}},Ca(T.id),u="device_marking",await _t(),X())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async d=>{const g=d.currentTarget.dataset.jumpFloorConfig;g&&Ca(g),u="project_config",z=g?"floor":"overview",Kt=null,await _t(),X()}),e.querySelectorAll("dialog").forEach(d=>{d.addEventListener("cancel",g=>{g.target===d&&(g.preventDefault(),!Et.saving&&(Ga?Ga=null:ts(),X()))})}),e.querySelectorAll("[data-close-modals]").forEach(d=>{d.addEventListener("click",()=>{Et.saving||(ts(),X())})}),e.querySelectorAll("[data-modal-scrim]").forEach(d=>{d.addEventListener("click",g=>{g.target===d&&!Et.saving&&(ts(),X())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{aa&&Sc(aa.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(d=>{d.addEventListener("click",()=>{bt(),$n=!0,wn=hi(),d.focus({preventScroll:!0}),X()})});const wt=nt;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{nt===wt&&li(wt)}),e.querySelectorAll("[data-open-new-bld]").forEach(d=>{d.addEventListener("click",()=>{nt!==wt||!i.scope.canEditDeployment||!p.createBuilding||!K.projects.some(g=>g.id===wt)||(bt(),Go=!0,X())})}),e.querySelectorAll("[data-edit-building]").forEach(d=>{d.addEventListener("click",g=>{g.stopPropagation(),xt=!1,bt(),Ba=d.dataset.editBuilding??null,Et.building=K.buildings.find(q=>q.id===Ba),Ba&&si("building",Ba),d.focus({preventScroll:!0}),X(),rs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{bt(),Ko=!0,X()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{bt(),xt=!1,Sn=!0,X()}),e.querySelectorAll("[data-open-new-dev]").forEach(d=>{d.addEventListener("click",()=>{bt(),Yo=!0,X()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{bt(),Yt={mode:"create",track:"mesh_auto",draftName:"",draftType:Ti.mesh_auto[0],draftMemberIds:[]},X()}),e.querySelectorAll("[data-edit-group]").forEach(d=>{d.addEventListener("click",()=>{const g=O.find(q=>q.id===d.dataset.editGroup);g&&(bt(),Yt={mode:"edit",groupId:g.id,track:g.track,draftName:g.name,draftType:g.groupType,draftMemberIds:[...g.deviceIds]},X())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",d=>{Yt&&(Yt.draftName=d.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",d=>{Yt&&(Yt.draftType=d.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(d=>{d.addEventListener("change",()=>{if(!Yt)return;const g=new Set(Yt.draftMemberIds);d.checked?g.add(d.value):g.delete(d.value),Yt.draftMemberIds=Array.from(g),Ot="",X()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",d=>{if(!Yt)return;const g=d.currentTarget.value??"mesh_auto",q=Ti[g],T=q.includes(Yt.draftType)?Yt.draftType:q[0],Ie=new Set((g==="mesh_auto"?he.filter(bn):he).map(Me=>Me.id));Yt={...Yt,track:g,draftType:T,draftMemberIds:Yt.draftMemberIds.filter(Me=>Ie.has(Me))},X()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{bt(),ha=!1,fa=null,ko={mode:"create"};const d=U;Wn={projectId:d.level==="all-projects"?"":d.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:d.level==="building"||d.level==="floor"?d.buildingId:"",floorId:d.level==="floor"?d.floorId:""},X()}),e.querySelectorAll("[data-edit-conn]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.editConn;g&&(bt(),fa=null,ko={mode:"edit",connectionId:g},X())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.openFreezeFloor??"";bt(),Io=g||Je,kn=!0,X()})});const He=e.querySelector("form.dep-object-form");He&&wc(He),e.querySelector("[data-delete-proj]")?.addEventListener("click",d=>{const g=d.currentTarget.dataset.deleteProj,q=K.projects.find(T=>T.id===g);!g||!q||cs("project",g)||(aa={title:`删除项目「${q.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:g}},X())}),e.querySelector("[data-delete-building]")?.addEventListener("click",d=>{const g=d.currentTarget.dataset.deleteBuilding,q=K.buildings.find(T=>T.id===g);!g||!q||cs("building",g)||(aa={title:`删除楼宇「${q.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:g}},X())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(d=>{d.addEventListener("click",async g=>{g.stopPropagation(),xt=!1;const q=d.dataset.fillMissingFloors;if(q)try{const T=await bc(q);Jt(T>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Zt()}catch(T){Ct(T),X()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async d=>{d.preventDefault();const g=d.currentTarget,q=g.dataset.createFloor,T=new FormData(g),Ie=String(T.get("fName")??"").trim().toUpperCase(),Me=String(T.get("fArea")??"").trim();if(Zs={name:Ie,area:Me},!Ie)return;const tt=to(Ie)??Ie;if(La(q).some(ma=>(to(ma.name)??ma.name.toUpperCase())===tt)){Ot=`楼层「${Ie}」已存在，请使用其他名称。`,X(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Rt=gs(Ie),Vt=Rt>=999?"roof":Rt<0?"below":"above",Mt=Rt>=999?99:Rt||1;try{const ma=await t.upsertFloor?.({buildingId:q,kind:Vt,level:Mt,name:Ie,areaSqm:Me?Number(Me):null});bt(),ma&&(Je=ma.id),It=`已新增楼层「${Ie}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Zt()}catch(ma){Ot=da(ma),X()}});const ct=e.querySelector("[data-save-floor]");if(ct&&p.spatial&&i.scope.canEditDeployment){const d=ct.dataset.saveFloor,g=ct.elements.namedItem("fName"),q=ct.elements.namedItem("fArea"),T=l.get(d);T&&(g.value=T.name,q.value=T.area),ct.addEventListener("input",()=>{l.set(d,{name:g.value,area:q.value})})}ct?.addEventListener("submit",async d=>{d.preventDefault();const g=d.currentTarget,q=g.dataset.saveFloor,T=K.floors.find(la=>la.id===q);if(!T||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(q))return;const Ie=l.get(q),Me=new FormData(g),tt=String(Me.get("fName")??"").trim()||T.name,Lt=String(Me.get("fArea")??"").trim(),Rt=to(tt)??tt.toUpperCase();if(La(T.buildingId).some(la=>la.id!==T.id&&(to(la.name)??la.name.toUpperCase())===Rt)){na=`楼层「${tt}」已存在，请避免重复命名。`,X();return}const Mt=gs(tt),ma=Mt>=999?"roof":Mt<0?"below":"above",Xn=Mt>=999?99:Mt||T.level;try{await t.upsertFloor({id:T.id,buildingId:T.buildingId,kind:ma,level:Xn,name:tt,areaSqm:Lt?Number(Lt):null}),l.get(q)===Ie&&l.delete(q),It=`已保存楼层「${tt}」属性。`,await Zt()}catch(la){Ct(la),X()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",d=>{const g=d.currentTarget.dataset.deleteFloor,q=K.floors.find(Ie=>Ie.id===g);if(!g||!q)return;const T=js(g,K,i.scope,!!t.deleteFloor,ke.get(g),F[g]);if(T){Ct(T),X();return}bt(),aa={title:`删除楼层「${q.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:g}},X()});async function We(d,g){const q=K.floors.find(T=>T.id===d);if(q)try{const T=await ks(g,1800,.84);await t.upsertFloor?.({id:q.id,buildingId:q.buildingId,kind:q.kind,level:q.level,name:q.name,areaSqm:q.areaSqm,expectedPlanVersion:q.plan?.planVersion??0,planImageUrl:T}),ga?.floorId===q.id&&(ga=null),Jt(`已更新「${q.name}」平面底图（${g.name}）。`),await Zt()}catch(T){Ct(T),X()}}e.querySelectorAll("[data-upload-floor]").forEach(d=>{d.addEventListener("change",()=>{const g=d.dataset.uploadFloor,q=d.files?.[0];g&&q&&We(g,q)})});const At=e.querySelector("[data-single-floor-drop]");At&&i.scope.canEditDeployment&&p.spatial&&(At.addEventListener("dragover",d=>{d.preventDefault(),At.classList.add("is-drop-active")}),At.addEventListener("dragleave",()=>{At.classList.remove("is-drop-active")}),At.addEventListener("drop",d=>{d.preventDefault(),At.classList.remove("is-drop-active");const g=At.dataset.singleFloorDrop,q=Array.from(d.dataTransfer?.files??[]).find(T=>T.type.startsWith("image/"));g&&q&&We(g,q)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",d=>{const g=d.currentTarget.dataset.clearFloorPlan,q=K.floors.find(T=>T.id===g);!g||!q||(bt(),aa={title:`清空「${q.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:g}},X())}),e.querySelectorAll("[data-open-lightbox]").forEach(d=>{d.addEventListener("click",g=>{g.stopPropagation();const q=d.dataset.lbTitle??"平面底图预览",T=d.dataset.lbSrc??"";T&&(Ga={title:q,imageUrl:T},X())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ga=null,X()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",d=>{d.target===d.currentTarget&&(Ga=null,X())});function Gt(d,g){if(!d||g.length===0)return;const q=La(d),T=new Map;q.forEach(Ie=>{const Me=to(Ie.name)??Ie.name.toUpperCase();T.set(Me,T.has(Me)?null:Ie)}),!xn&&(Sa.push(...g.map(Ie=>{const Me=to(Ie.name),tt=Me?T.get(Me):void 0;return{id:crypto.randomUUID(),file:Ie,matchedFloorId:tt?.id??null,error:Ie.type&&!Ie.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Ot="",Sn=!0,X())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",d=>{const g=d.currentTarget;Gt(g.dataset.batchUploadFloors??"",Array.from(g.files??[]))});const Dt=e.querySelector("[data-batch-dropzone]");Dt&&i.scope.canEditDeployment&&p.spatial&&(Dt.addEventListener("dragover",d=>{d.preventDefault(),$o||($o=!0,Dt.style.borderColor="var(--pacom-accent-solid)",Dt.style.background="var(--pacom-accent-soft)")}),Dt.addEventListener("dragleave",()=>{$o=!1,Dt.style.borderColor="",Dt.style.background=""}),Dt.addEventListener("drop",d=>{d.preventDefault(),$o=!1;const g=Array.from(d.dataTransfer?.files??[]);Gt(Dt.dataset.batchDropzone??"",g)})),e.querySelectorAll("[data-batch-override-floor]").forEach(d=>{d.addEventListener("change",()=>{const g=Sa.find(q=>q.id===d.dataset.batchOverrideFloor);g&&(g.matchedFloorId=d.value||null,X())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Sa=[],X()}),e.querySelectorAll("[data-remove-batch-file]").forEach(d=>{d.onclick=()=>{xn||(Sa=Sa.filter(g=>g.id!==d.dataset.removeBatchFile),X())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(xn||!i.scope.canEditDeployment||!t.upsertFloor)return;const d=La(gt);if(!xr(Sa,d).ready){Ot="请逐张选择不同的目标楼层，或移除不需要的文件。",X();return}const g=[...Sa];xn=!0,Ot="",X();for(const q of g){const T=d.find(Ie=>Ie.id===q.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(T.id))throw new Error("当前账号无法更换该楼层图纸");const Ie=await ks(q.file,1800,.84);await t.upsertFloor({id:T.id,buildingId:T.buildingId,kind:T.kind,level:T.level,name:T.name,areaSqm:T.areaSqm,expectedPlanVersion:T.plan?.planVersion??0,planImageUrl:Ie}),Sa=Sa.filter(Me=>Me.id!==q.id),wo.push(`${q.file.name} → ${T.name}`),ga?.floorId===T.id&&(ga=null)}catch(Ie){q.error=da(Ie)}}xn=!1,Sa.length?Ot="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(It=`已导入 ${wo.length} 张底图：${wo.join("、")}。`,bt()),await Zt(),Sn||al()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(d=>{d.addEventListener("click",async()=>{const g=Dr.find(T=>T.key===d.dataset.applyZoneTpl),q=K.floors.find(T=>T.id===d.dataset.tplFloor);if(!(!g||!q))try{for(const T of g.items)await t.upsertZone?.({floorId:q.id,name:`${q.name} ${T.suffix}`,category:T.category});It=`已按「${g.label}」模板为 ${q.name} 创建 ${g.items.length} 个功能区。`,await Zt()}catch(T){Ct(T),X()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async d=>{const g=d.currentTarget,q=g.dataset.attachDoc,T=g.files?.[0],Ie=K.floors.find(tt=>tt.id===q);if(!q||!T||!Ie||!t.attachFloorDoc)return;const Me=T.size>=1024*1024?`${(T.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(T.size/1024))} KB`;try{if(!T.size||T.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");oc(T.name,T.type);const tt=await Ki(T);if(Ft||Je!==q)return;await t.attachFloorDoc({floorId:q,name:T.name,category:Rd(T.name),boundScope:`${Ie.name} ｜ 工程资料`,planVersion:Ie.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Me,fileUrl:tt,mimeType:T.type||void 0}),It=`已为 ${Ie.name} 关联文档「${T.name}」。`,await _t(),X()}catch(tt){Ct(tt),X()}}),e.querySelectorAll("[data-doc-category]").forEach(d=>{d.addEventListener("change",async()=>{const g=d.dataset.docCategory;if(!(!g||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(g,d.value),It=`已更新资料分类为「${d.value}」。`,await _t(),X()}catch(q){Ct(q),X()}})}),e.querySelectorAll("[data-del-doc]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.delDoc,q=C.find(T=>T.id===g);!g||!q||(bt(),aa={title:`移除工程资料「${q.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:g}},X())})}),e.querySelectorAll("[data-preview-doc]").forEach(d=>{d.addEventListener("click",async()=>{const g=C.find(T=>T.id===d.dataset.previewDoc);if(!g)return;const q=N;try{const T=await sc(t,g);if(Ft||q!==N||Je!==g.floorId||!C.some(Ie=>Ie.id===g.id))return;T.type.startsWith("image/")&&!g.name.toLowerCase().endsWith(".dwg")?Ga={title:g.name,imageUrl:T.url}:(ic(g.name,T.blob),It="已下载工程附件「"+g.name+"」。")}catch(T){if(Ft||q!==N)return;Ct(T)}X()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const g=d.currentTarget.dataset.addZone,q=new FormData(d.currentTarget),T=String(q.get("zoneName")??"").trim(),Ie=String(q.get("zoneCat")??"office");if(T)try{await t.upsertZone?.({floorId:g,name:T,category:Ie}),It=`已添加功能区「${T}」。`,await Zt()}catch(Me){Ct(Me),X()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(d=>{d.addEventListener("click",()=>{const g=K.floors.find(T=>T.id===Je),q=K.zones.find(T=>T.id===d.dataset.zoneListDraw&&T.floorId===Je);!g||!q||!oi(g).canWrite(q.id)||(r.open(g,q),X(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(d=>{d.addEventListener("click",()=>{ee=d.dataset.editZone??null,X()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{ee=null,X()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async d=>{d.preventDefault();const g=d.currentTarget,q=new FormData(g),T=String(q.get("zName")??"").trim(),Ie=String(q.get("zCat")??"office");if(T)try{await t.upsertZone?.({id:g.dataset.saveEditZone,floorId:g.dataset.zoneFloor,name:T,category:Ie,expectedRevision:K.zones.find(Me=>Me.id===g.dataset.saveEditZone)?.revision??0}),ee=null,It=`已更新功能区「${T}」。`,await Zt()}catch(Me){Ct(Me),X()}}),e.querySelectorAll("[data-del-zone]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.delZone,q=K.zones.find(T=>T.id===g);q&&ll(q)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.openCopyZones??null;bt(),xo=g,Za=new Set,X()})}),e.querySelectorAll("[data-copy-preset]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.copyPreset,q=La(gt).filter(T=>T.id!==xo);g==="empty"?Za=new Set(q.filter(T=>T.kind==="above"&&K.zones.filter(Ie=>Ie.floorId===T.id).length===0).map(T=>T.id)):g==="above"?Za=new Set(q.filter(T=>T.kind==="above").map(T=>T.id)):Za.clear(),X()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(d=>{d.addEventListener("change",()=>{const g=d.dataset.copyTargetFloor;g&&(d.checked?Za.add(g):Za.delete(g),X())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async d=>{const g=d.currentTarget.dataset.confirmCopyZones,q=Array.from(Za);if(!(!g||q.length===0))try{const T=await t.copyZonesToFloors?.(g,q)??0;bt(),Za.clear(),It=`已将当前层功能区复用至 ${q.length} 个目标楼层（共新增 ${T} 个功能区）。`,await Zt()}catch(T){Ct(T),X()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(d=>{d.addEventListener("click",async()=>{const g=d.dataset.scrubberFloor;g&&(Ca(g),await _t(),X(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{y=!0,X(),e.querySelector("[data-dep-canvas-search]")?.focus()});const ba=e.querySelector("[data-dep-canvas-search]");ba?.addEventListener("focus",()=>{y||(y=!0,X(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Qa(ba,d=>{ge=d.currentTarget.value,y=!0,X();const g=e.querySelector("[data-dep-canvas-search]");g&&(g.focus(),g.setSelectionRange(ge.length,ge.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{y=!y,X()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{y=!1,X();const d=e.querySelector("[data-compact-search]");(d?.getClientRects().length?d:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(d=>{d.addEventListener("click",()=>{ie=d.dataset.devFilter??"all",X()})}),e.querySelectorAll("[data-brush]").forEach(d=>{d.addEventListener("click",()=>{Ee=d.dataset.brush??"device",X()})}),e.querySelectorAll("[data-dep-zoom]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.depZoom;g==="in"?ut=Math.min(2.6,Number((ut+.2).toFixed(2))):g==="out"?ut=Math.max(.6,Number((ut-.2).toFixed(2))):(ut=1,st=0,$e=0),is()})});const ia=e.querySelector('[data-role="dep-stage"]');if(ia&&!ot){let d=!1,g=0,q=0,T=0,Ie=0;ia.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(d=!0,g=tt.clientX,q=tt.clientY,T=st,Ie=$e,ia.classList.add("is-panning"),ia.setPointerCapture?.(tt.pointerId))}),ia.addEventListener("pointermove",tt=>{d&&(st=T+(tt.clientX-g),$e=Ie+(tt.clientY-q),is())});const Me=()=>{d&&(d=!1,ia.classList.remove("is-panning"))};ia.addEventListener("pointerup",Me),ia.addEventListener("pointercancel",Me),ia.addEventListener("wheel",tt=>{tt.preventDefault();const Lt=tt.deltaY<0?.12:-.12;ut=Math.max(.6,Math.min(2.6,Number((ut+Lt).toFixed(2)))),is()},{passive:!1}),ia.addEventListener("dblclick",tt=>{tt.target?.closest("button")||(ut=1,st=0,$e=0,is())})}e.querySelectorAll("[data-drag-pin]").forEach(d=>{d.addEventListener("pointerdown",g=>{if(g.button!==0||ot||Ee!=="device"||!i.scope.canEditDeployment)return;const q=e.querySelector('[data-role="deploy-plan"]');if(!q)return;const T=d.dataset.dragPin,Ie=d.style.left,Me=d.style.top,tt=g.clientX,Lt=g.clientY;let Rt=!1,Vt=.5,Mt=.5;const ma=xa=>{const qn=Math.hypot(xa.clientX-tt,xa.clientY-Lt);if(!Rt&&qn<5)return;Rt=!0,d.classList.add("is-dragging");const Jn=q.getBoundingClientRect();Vt=Math.max(.02,Math.min(.98,(xa.clientX-Jn.left)/Jn.width)),Mt=Math.max(.02,Math.min(.98,(xa.clientY-Jn.top)/Jn.height)),d.style.left=`${(Vt*100).toFixed(2)}%`,d.style.top=`${(Mt*100).toFixed(2)}%`},Xn=()=>{Xo=void 0,window.removeEventListener("pointermove",ma),window.removeEventListener("pointerup",wl),window.removeEventListener("pointercancel",la),d.classList.remove("is-dragging")},la=()=>{Xn(),d.style.left=Ie,d.style.top=Me};Xo=la;const wl=async()=>{if(Xn(),Ft||!Rt)return;W=!0,window.setTimeout(()=>{W=!1},120);const xa=he.find(qn=>qn.id===T);if(xa){if(xa.planPoint&&Math.abs(xa.planPoint.x-Vt)<.001&&Math.abs(xa.planPoint.y-Mt)<.001){d.style.left=Ie,d.style.top=Me;return}try{const qn=K.floors.find(Jn=>Jn.id===Je)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:xa.id,floorId:Je,planVersion:qn,x:Vt,y:Mt,expectedVersion:xa.version}),Jt(`已拖拽微调「${xa.name}」坐标（硬件绑定与物理复核保持不变）。`),await _t(),X()}catch(qn){d.style.left=Ie,d.style.top=Me,Ct(qn),X()}}};window.addEventListener("pointermove",ma),window.addEventListener("pointerup",wl),window.addEventListener("pointercancel",la)})}),Qa(e.querySelector("[data-list-search]"),d=>{kt=d.currentTarget.value,X();const g=e.querySelector("[data-list-search]");g&&(g.focus(),g.setSelectionRange(kt.length,kt.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",d=>{Ut=d.currentTarget.value??"all",X()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",d=>{Ra=d.currentTarget.value??"all",X()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{kt="",Ut="all",Ra="all",X()}),e.querySelectorAll("[data-refresh-dep]").forEach(d=>{d.addEventListener("click",async()=>{await Zt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.createDeploymentDevice)return;const g=new FormData(d.currentTarget),q=String(g.get("devName")??"").trim(),T=String(g.get("devPreset")??"sensor"),Ie=String(g.get("devZone")??"")||null,Me=Di.find(tt=>tt.key===T)??Di[0];if(!(!q||!Je))try{const tt=await t.createDeploymentDevice({projectId:nt,buildingId:gt,floorId:Je,logicalZoneId:Ie,name:q,category:Me.category,defaultProxy:Me.defaultProxy,defaultRelay:Me.defaultRelay});bt(),te=tt.id,E=!0,Z="binding",Ve=!1;const Lt=!!K.floors.find(Rt=>Rt.id===Je)?.plan;ot=u==="device_marking"&&Lt,!Lt&&u==="device_marking"&&(y=!0),Jt(ot?`已新增「${q}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${q}」（待入网 ｜ 未标记，${Me.hint}）。`),await _t(),va(he.find(Rt=>Rt.id===tt.id)),X()}catch(tt){Ot=da(tt),X()}}),e.querySelectorAll("[data-pick-dev]").forEach(d=>{d.addEventListener("click",g=>{if(g.stopPropagation(),W)return;te=d.dataset.pickDev??null,E=!0,Z="binding",Ve=!1;const q=he.find(T=>T.id===te);va(q),X()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(d=>{d.addEventListener("click",g=>{if(g.target?.closest("button"))return;te=d.dataset.openDevDrawer??null,E=!0,Z="binding",Ve=!1;const q=he.find(T=>T.id===te);va(q),X()})}),e.querySelectorAll("[data-open-dev-params]").forEach(d=>{d.addEventListener("click",g=>{g.stopPropagation(),ii="more",te=d.dataset.openDevParams??null,E=!0,Z="params",Ve=!1;const q=he.find(T=>T.id===te);va(q),X()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(d=>{d.addEventListener("click",async g=>{g.stopPropagation();const q=he.find(T=>T.id===d.dataset.quickVerifyDev);if(!(!q||!q.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:q.id,gatewayId:q.hardwareBinding.gatewayId,protocol:q.hardwareBinding.protocol,networkAddress:q.hardwareBinding.networkAddress,portOrChannel:q.hardwareBinding.portOrChannel,modbusUnitId:q.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:q.version}),It=`已完成「${q.name}」现场物理安装一键复核。`,await _t(),te===q.id&&va(he.find(T=>T.id===q.id)),X()}catch(T){Ct(T),X()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(d=>{d.addEventListener("click",()=>{Ve=!Ve,X()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.updateDeploymentDevice)return;const g=d.currentTarget,q=g.dataset.saveDevMeta,T=new FormData(g),Ie=String(T.get("editDevName")??"").trim(),Me=String(T.get("editDevZone")??"")||null;if(Ie)try{await t.updateDeploymentDevice(q,{name:Ie,logicalZoneId:Me}),Ve=!1,It=`已更新设备基础信息「${Ie}」。`,await _t(),X()}catch(tt){Ct(tt),X()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",d=>{const g=d.currentTarget.dataset.delDev,q=he.find(T=>T.id===g);!g||!q||(bt(),aa={title:`删除设备「${q.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:g}},X())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",d=>{const g=d.currentTarget.dataset.openPlanSwapReview??Je;bt(),Qo=g,X()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async d=>{const g=d.currentTarget.dataset.clearPlanAlert;if(!(!g||!t.clearPlanChangeAlert))try{const q=Ke[g];if(!q||g!==Je)return;await t.clearPlanChangeAlert(g,{expectedPlanVersion:q.currentVersion,devices:he.filter(T=>T.floorId===g&&T.planPoint).map(T=>({deviceId:T.id,version:T.version})),lightMarkers:Se.filter(T=>T.floorId===g).map(({id:T,x:Ie,y:Me})=>({id:T,x:Ie,y:Me}))}),await _t(),delete Ke[g],bt(),Jt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),X()}catch(q){Ct(q),X()}}),e.querySelectorAll("[data-drawer-tab]").forEach(d=>{d.addEventListener("click",()=>{Z=d.dataset.drawerTab??"binding",X()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",pl),e.querySelectorAll("[data-toggle-place]").forEach(d=>{d.addEventListener("click",()=>{u!=="device_marking"?(u="device_marking",ot=!0):ot=!ot,X()})}),e.querySelectorAll("[data-binding-field]").forEach(d=>{const g=()=>{const q=he.find(Ie=>Ie.id===te);if(!q||((!pe||pe.deviceId!==q.id)&&va(q),!pe))return;const T=d.dataset.bindingField;if(T==="protocol"?pe.protocol=d.value:T==="gatewayId"?pe.gatewayId=d.value:T==="networkAddress"?pe.networkAddress=d.value:T==="portOrChannel"?pe.portOrChannel=d.value:T==="modbusUnitId"&&(pe.modbusUnitId=d.value),T==="protocol"){const Ie=e.querySelector("[data-modbus-unit]");Ie&&(Ie.hidden=!d.value.startsWith("modbus_"))}ze.set(q.id,{draft:{...pe},version:ze.get(q.id)?.version??q.version})};d.addEventListener("input",g),d.addEventListener("change",g)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const d=he.find(g=>g.id===te);d&&((!pe||pe.deviceId!==d.id)&&va(d),pe&&(pe.physicalInstalled=!pe.physicalInstalled,ze.set(d.id,{draft:{...pe},version:ze.get(d.id)?.version??d.version})),X())}),e.querySelectorAll("[data-ping-dev]").forEach(d=>{d.addEventListener("click",g=>{g.stopPropagation();const q=he.find(T=>T.id===d.dataset.pingDev);q&&Gn("identify",q.id,[q.id],q.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async d=>{if(!t.addLightMarker)return;const g=d.currentTarget.dataset.addLightMarker,q=Se.filter(T=>T.deviceId===g).length+1;try{await t.addLightMarker({deviceId:g,floorId:Je,channel:`回路 ${q}`,label:`照明点位 ${q}`,x:Math.min(.86,.35+q*.1),y:.42}),Ee="light_marker",Jt(`已新增「回路 ${q}」可视化灯点。`),await _t(),X()}catch(T){Ct(T),X()}}),e.querySelectorAll("[data-del-light-marker]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const g=d.dataset.delLightMarker;if(g)try{await t.deleteLightMarker(g),await _t(),X()}catch(q){Ct(q),X()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(d=>{d.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const g=d.dataset.meshDev,q=d.dataset.toggleMeshRole,T=Ae[g]??{proxy:!1,relay:!1,meshUuid:Pr(Je)};try{await t.updateMeshRole(g,Je,{[q]:!T[q]}),ga?.floorId===Je&&(ga=null),Jt(`已更新节点 ${q.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await _t(),X()}catch(Ie){Ct(Ie),X()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async d=>{if(W)return;const g=he.find(Me=>Me.id===te),q=d.currentTarget.getBoundingClientRect(),T=Math.max(.02,Math.min(.98,(d.clientX-q.left)/q.width)),Ie=Math.max(.02,Math.min(.98,(d.clientY-q.top)/q.height));if(ot&&g){try{const Me=K.floors.find(tt=>tt.id===Je)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:g.id,floorId:Je,planVersion:Me,x:T,y:Ie,expectedVersion:g.version}),ot=!1,Jt(`已更新「${g.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await _t(),X()}catch(Me){Ct(Me),X()}return}if(Ee==="light_marker"&&g?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Me=Se.filter(tt=>tt.deviceId===g.id).length+1;try{await t.addLightMarker({deviceId:g.id,floorId:Je,channel:`回路 ${Me}`,label:`灯点 ${Me}`,x:Number(T.toFixed(4)),y:Number(Ie.toFixed(4))}),Jt(`已为「${g.name}」布置「回路 ${Me}」可视化灯点。`),await _t(),X()}catch(tt){Ct(tt),X()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const d=te;d&&(ze.delete(d),await _t(),va(he.find(g=>g.id===d)),X(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async d=>{d.preventDefault();const g=he.find(tt=>tt.id===te);if(!g)return;const q=new FormData(d.currentTarget),T=String(q.get("gatewayId")??"").trim(),Ie=String(q.get("networkAddress")??"").trim(),Me=String(q.get("portOrChannel")??"").trim();if(g.category!=="gateway"&&!T){na="请先为本层登记并选择所属上游网关，再保存硬件绑定。",X();return}if(!Ie){na="请填写设备网络地址或通信主题后再保存硬件绑定。",X();return}try{await t.updateDeviceHardwareBinding({deviceId:g.id,gatewayId:g.category==="gateway"?g.id:T,protocol:String(q.get("protocol")),networkAddress:Ie,portOrChannel:Me,modbusUnitId:String(q.get("protocol")).startsWith("modbus_")&&q.get("modbusUnitId")?Number(q.get("modbusUnitId")):void 0,physicalInstalled:pe?.deviceId===g.id?pe.physicalInstalled:g.physicalInstalled,expectedVersion:ze.get(g.id)?.version??g.version}),ze.delete(g.id),na="",ga?.floorId===Je&&(ga=null),Jt(`已保存「${g.name}」硬件绑定与物理复核状态。`),await _t(),te===g.id&&va(he.find(tt=>tt.id===g.id)),X()}catch(tt){Ct(tt),X()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await _t(),X()});const ca=e.querySelector("[data-save-dev-params]");if(ca){const d=ca.dataset.saveDevParams,g=he.find(Ie=>Ie.id===d),q=Q.get(d),T=ca.querySelector("[type=submit]");if(g&&q?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const Ie=t.saveDeviceParams.bind(t);ca.addEventListener("input",()=>{T.disabled=oe.has(d)||!Xl(ca,g,q.values)}),ca.addEventListener("submit",async Me=>{Me.preventDefault();const tt=Xl(ca,g,q.values);if(!(!tt||oe.has(d)||!i.scope.canEditDeployment||Je!==g.floorId||Q.get(d)!==q)){T.disabled=!0,oe.add(d);try{if(await Ie(d,g.floorId,tt,q.signature),Ft||Je!==g.floorId)return;ga?.floorId===g.floorId&&(ga=null),Jt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await _t()}catch(Lt){!Ft&&Je===g.floorId&&(Q.set(d,{state:"error",message:"参数未确认保存，请重新读取。"+da(Lt)}),Ct(Lt))}finally{oe.delete(d),!Ft&&Je===g.floorId&&X()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const d=he.find(g=>g.id===te);d&&ol(d)}),e.querySelectorAll("[data-ftt-dev]").forEach(d=>{d.addEventListener("click",g=>{g.stopPropagation();const q=he.find(T=>T.id===d.dataset.fttDev);q&&ol(q)})}),e.querySelectorAll("[data-batch-ftt]").forEach(d=>{d.addEventListener("click",()=>void sl(Je))}),e.querySelectorAll("[data-floor-ftt]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.floorFtt;g&&sl(g)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ga=null,X()}),e.querySelectorAll("[data-export-inv]").forEach(d=>{d.addEventListener("click",()=>vc())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Yt)return;const d=he.filter(q=>bn(q)&&(q.category==="lighting"||q.category==="sensor")).map(q=>q.id),g=new Set([...Yt.draftMemberIds,...d]);Yt.draftMemberIds=Array.from(g),Ot="",X()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertDeviceGroup)return;const g=d.currentTarget,q=g.dataset.saveGroup||void 0,T=new FormData(g),Ie=String(T.get("gName")??"").trim(),Me=T.get("gTrack")??"mesh_auto",tt=String(T.get("gType")??"灯光联动组"),Lt=Array.from(new Set(T.getAll("gMemberIds").map(Vt=>String(Vt)).filter(Boolean)));if(!Ie)return;const Rt=Lt.map(Vt=>he.find(Mt=>Mt.id===Vt)).filter(Vt=>!!(Vt&&Vt.category!=="gateway"));if(Me==="mesh_auto"&&tt.includes("灯")&&!Rt.some(Vt=>Vt.category==="lighting")){Ot="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",X();return}if(Rt.length===0){Ot="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",X();return}try{await t.upsertDeviceGroup({id:q,track:Me,groupType:tt,name:Ie,floorId:Je,includesAdapter:Me==="mesh_auto",deviceIds:Lt}),bt(),Jt(`${q?"已更新":"已新建"}${Me==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${Ie}」（${Lt.length} 台成员）。`),await _t(),X()}catch(Vt){Ot=da(Vt),X()}}),e.querySelectorAll("[data-del-group]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.delGroup,q=O.find(T=>T.id===g);!g||!q||(bt(),aa={title:`删除设备分组「${q.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:g}},X())})}),e.querySelectorAll("[data-test-group]").forEach(d=>{d.addEventListener("click",()=>{const g=O.find(T=>T.id===d.dataset.testGroup);if(!g)return;const q=he.filter(T=>g.deviceIds.includes(T.id)&&T.category!=="gateway");q.length&&Gn("group_test",g.id,q.map(T=>T.id),Je)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>gc()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Ws=[],X()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Je){Ct("当前未选中可同步的楼层或后端同步接口未就绪。"),X();return}const d=Je;if(!i.scope.canEditDeployment||!pn(K,i.scope,d)||me.has(d))return;const g=J[d]??A;me.add(d),X();try{const q=await t.syncEdgeGateway(d);if(Ft)return;J[d]=q;const T=g.dirty||q.version!==g.version;T&&(delete at[d],ga?.floorId===d&&(ga=null)),Je===d&&(A=q,u==="device_network"&&Jt(T?`已同步边缘基线 v${q.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${q.version}。`))}catch(q){!Ft&&Je===d&&Ct(q,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{me.delete(d),!Ft&&Je===d&&X()}}),e.querySelectorAll("[data-topo-mode]").forEach(d=>{d.addEventListener("click",()=>{Vo=d.dataset.topoMode??"mesh",X()})}),e.querySelectorAll("[data-inventory-view]").forEach(d=>{d.onclick=()=>{rt=d.dataset.inventoryView==="topology"?"topology":"list",X(),e.querySelector(`[data-inventory-view="${rt}"]`)?.focus()}});const ri=e.querySelector("[data-group-search]");Qa(ri,d=>{et=d.currentTarget.value,X(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(d=>{d.onclick=()=>{jt=d.dataset.selectGroup??null,X(),e.querySelector(`[data-select-group="${CSS.escape(jt??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(d=>{d.onclick=()=>{ii="binding",te=d.dataset.viewBinding??null,E=!0,Z="binding",va(he.find(g=>g.id===te)),X()}});async function yl(d,g){const q=[...ke.values()].flat().find(Me=>Me.id===d);if(!q||!i.scope.allowedFloorIds.includes(q.floorId))return;const T=U,Ie=u;u=g,Ca(q.floorId),await _t(),!(Je!==q.floorId||!he.some(Me=>Me.id===d))&&(te=d,E=!0,Z="binding",Kt={nav:Ie,label:eo[Ie].title,scope:T,deviceId:d},va(q),X(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(d=>{d.onclick=()=>{yl(d.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(d=>{d.addEventListener("click",()=>{if(U.level!=="floor"){yl(d.dataset.topoJump,"device_marking");return}te=d.dataset.topoJump??null,E=!0,Z="binding",Ve=!1,Kt={nav:u,label:eo[u].title},u="device_marking";const g=he.find(q=>q.id===te);va(g),X()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async d=>{d.currentTarget.disabled=!0,await jn(),X(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",d=>{wa=d.currentTarget.dataset.inspectConnection??null,yn="attention",sn="",X(),wa&&e.querySelector(`[data-select-topo-conn="${CSS.escape(wa)}"],[data-expand-conn="${CSS.escape(wa)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",d=>{d.stopPropagation(),ha=!ha,fa=null,X()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(d=>{d.addEventListener("click",g=>{g.stopPropagation();const q=d.dataset.toggleConnRowMenu??null;fa=fa===q?null:q,ha=!1,X()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(d=>{d.addEventListener("click",()=>{wa=d.dataset.selectTopoConn??null,X()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(d=>{d.addEventListener("click",async()=>{const g=d.dataset.connJumpDev??null,q=d.dataset.connJumpFloor??"",T=U;q&&Ca(q),te=g,E=!0,Z="binding",Kt={nav:"connections",label:"系统接入",scope:T},u="device_list",await _t(),va(he.find(Ie=>Ie.id===g)),X()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ha=!1,bt(),aa={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:nt}},X()}),e.querySelectorAll("[data-conn-view]").forEach(d=>{d.addEventListener("click",()=>{Zo=d.dataset.connView??"list",X()})}),Qa(e.querySelector("[data-conn-search]"),d=>{sn=d.currentTarget.value,X();const g=e.querySelector("[data-conn-search]");g&&(g.focus(),g.setSelectionRange(sn.length,sn.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",d=>{yn=d.currentTarget.value??"all",X()}),e.querySelector("[data-conn-project]")?.addEventListener("change",d=>{const g=d.currentTarget.value,q=e.querySelector("[data-save-conn]"),T=new FormData(q);Wn={projectId:g,buildingId:"",floorId:"",name:String(T.get("cName")??""),protocol:String(T.get("cProto")??"bacnet_ip"),endpoint:String(T.get("cEndpoint")??"")},X(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",d=>{const g=d.currentTarget.value,q=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!q)return;if(!g){q.disabled=!0,q.innerHTML='<option value="">全项目不限楼层</option>';return}q.disabled=!1;const T=La(g);q.innerHTML=`<option value="">整栋 / 不限楼层</option>${T.map(Ie=>`<option value="${o(Ie.id)}">${o(Ie.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.upsertConnection)return;const g=d.currentTarget,q=g.dataset.saveConn||void 0,T=new FormData(g),Ie=String(T.get("cName")??"").trim(),Me=String(T.get("cProto")??"bacnet_ip"),tt=String(T.get("cEndpoint")??"").trim(),Lt=String(T.get("cBuilding")??"").trim(),Rt=String(T.get("cFloor")??"").trim(),Vt=re.find(Mt=>Mt.id===q)?.projectId??String(T.get("cProject")??Wn?.projectId??"");if(Wn={projectId:Vt,name:Ie,buildingId:Lt,floorId:Rt,protocol:Me,endpoint:tt},!Ie||!tt||!K.projects.some(Mt=>Mt.id===Vt)||Lt&&!K.buildings.some(Mt=>Mt.id===Lt&&Mt.projectId===Vt)||Rt&&!K.floors.some(Mt=>Mt.id===Rt&&Mt.buildingId===Lt)){Ot="请选择有效的项目和服务范围。",X();return}try{const Mt=await t.upsertConnection({id:q,projectId:Vt,buildingId:Lt,floorId:Rt,name:Ie,protocol:Me,endpoint:tt});bt(),na="";const ma=io([Mt],U,i.scope).length>0;if(It=`已保存通道「${Ie}」。${xs[Mt.status]?.label??""}`,ma)sn="",yn="all",wa=Mt.id;else{const Xn=[K.projects.find(la=>la.id===Mt.projectId)?.name,K.buildings.find(la=>la.id===Mt.buildingId)?.name,K.floors.find(la=>la.id===Mt.floorId)?.name].filter(Boolean).join(" / ");It+=` · 归属 ${Xn}，超出当前查看范围。`}await jn(),X(),ma&&e.querySelector(`[data-expand-conn="${CSS.escape(Mt.id)}"],[data-select-topo-conn="${CSS.escape(Mt.id)}"]`)?.focus()}catch(Mt){Ot=da(Mt),X(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.delConn,q=re.find(T=>T.id===g);!g||!q||(bt(),fa=null,aa={title:`删除接入通道「${q.name}」`,body:`删除后将停止对端点 ${q.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:g}},X())})}),e.querySelectorAll("[data-expand-conn]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.expandConn??null;wa=wa===g?null:g,X()})}),e.querySelectorAll("[data-ping-conn]").forEach(d=>{d.addEventListener("click",()=>{const g=re.find(q=>q.id===d.dataset.pingConn);g&&Gn("connection_probe",g.id,[],g.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(d=>{d.addEventListener("click",async()=>{const g=d.dataset.endpointVal??"",q=d.dataset.copyEndpoint??null;fa=null;try{await navigator.clipboard.writeText(g),Vs=q,It=`已复制接入端点：${g}`,X(),window.setTimeout(()=>{Vs=null,X()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(d=>{d.addEventListener("click",()=>{tl=d.dataset.accFilter??"all",X()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(d=>{d.addEventListener("click",async()=>{const g=d.dataset.toggleDeferFloor,q=d.dataset.deferNext==="1";if(!(!g||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!pn(K,i.scope,g)||be.has(g))){be.add(g);try{const T=await t.toggleFloorDeferred(g,q);if(Ft)return;if(T.includes(g)!==q)throw new Error("本期范围未确认，请重新读取。");if(q?I.add(g):I.delete(g),delete it[g],await Ka(),Ft)return;const Ie=K.floors.find(Me=>Me.id===g)?.name??g;It=q?`已将「${Ie}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${Ie}」恢复纳入本期交付范围。`,X()}catch(T){Ct(T),X()}finally{be.delete(g)}}})});async function ci(d){const g={batch:d,meta:null};Tt=g,X();try{if(!pn(K,i.scope,d.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const q=await t.getDeliverySnapshotMeta(d.id);if(q&&(q.batchId!==d.id||q.floorId!==d.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");g.meta=q??{batchId:d.id,floorId:d.floorId,floorName:K.floors.find(T=>T.id===d.floorId)?.name??d.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(q){g.error="交付证据读取失败。"+da(q)}!Ft&&Tt===g&&X()}e.querySelectorAll("[data-open-snapshot]").forEach(d=>{d.onclick=()=>{const g=ae.find(q=>q.id===d.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(q.floorId));g&&(bt(),ci(g))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Tt&&ci(Tt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const g=d.currentTarget,q=g.dataset.signOffDelivery,T=new FormData(g),Ie=String(T.get("signRecipient")??"").trim(),Me=String(T.get("signNote")??"").trim();if(!Ie){Ot="请填写接收方签收人姓名与部门后再确认签收。",X();return}if(Vn.has(q))return;const tt=Tt;Vn.add(q);try{const Lt=Tt?.meta;if(!Lt||Lt.batchId!==q||!Lt.configSignature||!Tt||!fn(ua(),Tt.batch,Lt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Rt=await t.signOffDeliveryBatch(q,Ie,Me,Lt.configSignature);if(Rt.id!==q||Rt.floorId!==Lt.floorId||Rt.versionTag!==tt?.batch.versionTag||Rt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ka(),Ft||Tt!==tt)return;Ot="",Jt(`交付基线 ${Rt.versionTag} 已由「${Ie}」正式签收交付（状态：已交付）。`),await ci(Rt)}catch(Lt){!Ft&&Tt===tt&&(Ot=da(Lt),X())}finally{Vn.delete(q)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Zn=!Zn,Ot="",X(),Zn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Zn=!1,jo="",Ot="",X()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",d=>{jo=d.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async d=>{if(d.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const g=d.currentTarget,q=g.dataset.confirmRejectDelivery,T=String(new FormData(g).get("rejectReason")??"").trim();if(jo=T,!T){Ot="请填写具体退回整改原因后再确认退回。",X(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Vn.has(q))return;const Ie=Tt;Vn.add(q);try{if(!Tt?.meta||!fn(ua(),Tt.batch,Tt.meta).canSignOff||Tt.batch.id!==q||Tt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(g.inert)return;g.inert=!0;const Me=Tt.batch,tt=Tt.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const Lt=await t.rejectDeliveryBatch(q,T,tt);if(Lt.id!==Me.id||Lt.floorId!==Me.floorId||Lt.projectId!==Me.projectId||Lt.versionTag!==Me.versionTag||Lt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ka(),Ft||Tt!==Ie)return;bt(),Jt(`基线 ${Lt.versionTag} 已退回整改（原因：${T}）。`),X()}catch(Me){!Ft&&Tt===Ie&&(Ot=da(Me),X())}finally{Vn.delete(q)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Tt?.meta&&hc(Tt.batch,Tt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(d=>d.onclick=()=>{yo=d.dataset.progressView==="history"?"history":"checks",X(),e.querySelector(`[data-progress-view="${yo}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(d=>{d.addEventListener("click",async()=>{const g=d.dataset.matrixFloor,q=d.dataset.matrixNav??"device_marking",T=d.dataset.matrixOffline==="1",Ie=U;bt(),u=q,g&&Ca(g),Kt={nav:"acceptance",label:"配置进度",scope:Ie,deviceId:d.dataset.matrixDevice,floorId:g},te=d.dataset.matrixDevice||null,E=!!te,te&&(Z="binding"),q==="project_config"&&(z=g?"floor":"overview"),q==="device_list"&&T&&(Ut="offline"),await _t(),X()})});const Cn=e.querySelector("[data-confirm-freeze]");Cn?.querySelector("[name=freezeNote]")?.addEventListener("input",d=>{Ks=d.currentTarget.value});async function $l(d){const g=Cn?.dataset.confirmFreeze;if(!Cn||!g||!i.scope.canEditDeployment||!pn(K,i.scope,g)||Jo.has(g))return;const q=Gs,T=()=>!Ft&&q===Gs&&kn&&g===Io,Ie=String(new FormData(Cn).get("freezeNote")??"").trim();Jo.add(g),Cn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Me=>{Me.disabled=!0});try{let Me;if(d){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Me=await t.saveDeliveryStageSnapshot(g,Ie||"阶段性施工留档")}else{const tt=it[g];if(!tt||!mo(ua(),g).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Me=await t.freezeDeliveryBatch(g,Ie||"全层自检通过，正式交付冻结",tt)}if(Ft)return;T()&&(bt(),Jt(d?`已保存阶段留档 ${Me.versionTag}（已核验 ${Me.verifiedCount}/${Me.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Me.versionTag}（核验 ${Me.verifiedCount}/${Me.deviceCount}），可在下方记录中执行「去签收」。`)),u==="acceptance"&&!kn&&await Ka()}catch(Me){T()&&(Ot=da(Me))}finally{Jo.delete(g),!Ft&&(!kn||Io===g)&&X()}}Cn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{$l(!0)}),Cn?.addEventListener("submit",d=>{d.preventDefault(),$l(!1)})}return H?await os(H):await Zt(),document.addEventListener("keydown",ti),document.addEventListener("click",ss),ta&&(na="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",X()),()=>{Ft=!0,e.removeEventListener("click",vl),Fe?.(),Pe?.(),v?.remove(),ve?.(),ve=void 0,Ce?.(),N+=1,ns+=1,Qs+=1,document.removeEventListener("keydown",ti),document.removeEventListener("click",ss),Et=$i(),Nn?.abort(),Xo?.(),ls?.(),f.destroy()}}const tr="pacom.web.home.list-width",ar=400,oo=320,Wp=12;function Vp(){let e=ar;try{const a=oa.persistent.getItem(tr),n=Number(a);Number.isFinite(n)&&n>=oo&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=ar,p=e;const f=c=>{p=Math.max(oo,Math.min(i,Math.round(c))),n.style.setProperty("--home-list-width",p+"px"),s.setAttribute("aria-valuenow",String(p)),s.setAttribute("aria-valuetext",p+" 像素")},$=()=>{const c=n.clientWidth;i=Math.max(oo,Math.floor(Math.min(c*.7,c-oo-Wp))),s.setAttribute("aria-valuemin",String(oo)),s.setAttribute("aria-valuemax",String(i)),f(l?p:e)};function r(){e=p;try{oa.persistent.setItem(tr,String(e))}catch{}}$(),t=new ResizeObserver($),t.observe(n),s.addEventListener("pointerdown",c=>{c.button!==0||!c.isPrimary||(l={id:c.pointerId,initial:p,offset:c.clientX-n.getBoundingClientRect().left-p},s.setPointerCapture(c.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",c=>{c.pointerId===l?.id&&f(c.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",c=>{c.pointerId===l?.id&&(f(c.clientX-n.getBoundingClientRect().left-l.offset),p!==l.initial&&r(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),f(e)}),s.addEventListener("keydown",c=>{if(c.altKey||c.ctrlKey||c.metaKey)return;const h=c.shiftKey?32:16,k={ArrowLeft:p-h,ArrowRight:p+h,Home:oo,End:i};if(!Object.hasOwn(k,c.key))return;c.preventDefault();const b=p;f(k[c.key]),p!==b&&r()})}}}function nr(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function Zp(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function Ls(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function qa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function or(e){const t=Zp(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=Ls(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const sr={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Gp={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Kp=je("chevron-down",12);function Re(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ir(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function Yp(e,t,a){const n=Oa(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,p=ee=>a.scope.allowedFloorIds.includes(ee),f=n.floors.filter(ee=>p(ee.id)),$=i||n.projects.length<=1&&n.buildings.length<=1&&f.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",r=$!=="floors-only",c=$==="floors-only"&&f.length<=1;let h=nn(),k="devices";const b=Vp(),S=ho();let w=!1,v="",m="all",M="all";const u=new URLSearchParams(window.location.hash.split("?")[1]??"");u.get("scope")==="all"&&(h={level:"all-projects"});const Y=f.find(ee=>ee.id===u.get("floor")),z=n.buildings.find(ee=>ee.id===(Y?.buildingId??u.get("building"))),U=n.projects.find(ee=>ee.id===u.get("project"));U&&(h={level:"project",projectId:U.id}),z&&(h={level:"building",projectId:z.projectId,buildingId:z.id}),Y&&z&&(h={level:"floor",projectId:z.projectId,buildingId:z.id,floorId:Y.id});const se=u.get("device"),B=u.get("zone");let le=se,ye=!!se,Be,ve=se||Y&&!B?"canvas":"list",Fe="control",Pe="",Ce=!1,Te="today",qe="devices";const L=t.mode==="demo",R=new Set,H=new Set;let V=[],xe=[],Le=[],K=[],ce=null,ue=null,he=null,ke=null,P=[],F=0,ne="",Se=!1,Ae="",Xe="",A=!1,J=0;const Q=new Map,me=new Map;let oe=[],be=[];function O(ee){const Ee=_(ee,V,oe,be);xe=Ee.alarms,Le=Ee.orders}const C={devices:new Set,alarms:new Set,orders:new Set};function re(ee,Ee){const ge=C[ee].size;if(!ge)return String(Ee);const fe=Ne(h).length;return ge>=fe?"暂无数据":`${Ee}（已读 ${fe-ge}/${fe} 层）`}function _(ee,Ee,ge,fe){return Wi(ee,a.scope,Ee,ge,fe)}let ae=1,De=0,it=0,Ke=!1,at=null,I=!1;function D(ee,Ee){const ge=Ia(ee);return ge.status==="forbidden"?`当前账号无权查看${Ee}（403）`:`${Ee}加载失败：${ge.detail}`}function N(ee,Ee){if(Ee<=1)return{left:50,top:48};if(Ee===2)return ee===0?{left:56,top:44}:{left:34,top:60};const ge=Math.min(3,Math.ceil(Math.sqrt(Ee))),fe=Math.ceil(Ee/ge),ie=ee%ge,y=Math.floor(ee/ge),E=ge===1?50:20+60/(ge-1)*ie,Z=fe===1?48:24+52/(fe-1)*y;return{left:Math.round(E),top:Math.round(Z)}}function W(){return n.zones.filter(ee=>!(h.level==="floor"&&ee.floorId!==h.floorId||i&&!i.includes(ee.id)))}function de(ee){return[...n.floors.filter(ge=>ge.buildingId!==ee?!1:$==="floors-only"?a.scope.allowedFloorIds.includes(ge.id):!0)].sort((ge,fe)=>ir(fe.name)-ir(ge.name))}function _e(ee){const Ee=de(ee),ge=Ee.filter(y=>y.kind==="above").sort((y,E)=>y.level-E.level),fe=ge.find(y=>!!y.plan),ie=ge.find(y=>y.level===1)??ge[0];return fe??ie??Ee.find(y=>!!y.plan)??Ee[0]??null}function Ne(ee){if(ee.level==="floor")return f.filter(Ee=>Ee.id===ee.floorId);if(ee.level==="building")return de(ee.buildingId).filter(Ee=>p(Ee.id));if(ee.level==="project"){const Ee=new Set(n.buildings.filter(ge=>ge.projectId===ee.projectId).map(ge=>ge.id));return f.filter(ge=>Ee.has(ge.buildingId))}return f}function Ge(ee){if(ee.level==="all-projects")return"全部项目";const Ee=n.projects.find(ie=>ie.id===ee.projectId);if(ee.level==="project")return Ee?.name??"当前项目";const ge=n.buildings.find(ie=>ie.id===ee.buildingId);if(ee.level==="building")return[Ee?.name,ge?.name].filter(Boolean).join(" ")||"当前楼宇";const fe=n.floors.find(ie=>ie.id===ee.floorId);return[Ee?.name,ge?.name,fe?.name].filter(Boolean).join(" ")||"当前楼层"}function ft(ee){const Ee=new Set(de(ee).map(ge=>ge.id));return xe.some(ge=>Ee.has(ge.floorId)&&ge.status==="active")}function ht(ee){return xe.some(Ee=>Ee.floorId===ee&&Ee.status==="active")}function dt(ee){const Ee=n.projects[0];if(!Ee)return{level:"all-projects"};let ge=ee;if(ge.level==="floor"){const fe=ge.floorId,ie=n.floors.find(E=>E.id===fe&&p(E.id)),y=ie?n.buildings.find(E=>E.id===ie.buildingId):null;ie&&y?ge={level:"floor",projectId:y.projectId,buildingId:y.id,floorId:ie.id}:ge={level:"all-projects"}}else if(ge.level==="building"){const fe=ge.buildingId,ie=n.buildings.find(y=>y.id===fe);ie?ge={level:"building",projectId:ie.projectId,buildingId:ie.id}:ge={level:"all-projects"}}else if(ge.level==="project"){const fe=ge.projectId;n.projects.find(y=>y.id===fe)||(ge={level:"all-projects"})}if(ee.level!=="all-projects"&&ge.level==="all-projects"&&n.projects.length===1){const fe=$==="floors-only"?f[0]:void 0;return fe?{level:"floor",projectId:Ee.id,buildingId:fe.buildingId,floorId:fe.id}:{level:"project",projectId:Ee.id}}return ge}async function Ze(ee,Ee="navigation"){const ge=Ee==="initial";Ee!=="picker"&&(w=!1);const fe=++F;if(n.projects.length===0){h={level:"all-projects"},$a(h),V=[],xe=[],Le=[],K=[],ue=null,he=null,ke=null,P=[],xt();return}const ie=dt(ee),[y,E=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ge&&typeof history<"u"&&y==="home"){const Z=nr(h),te=nr(ie);if(Z!==te){const pe=new URLSearchParams(E);if(!["scope","project","building","floor"].some(ze=>pe.has(ze))){for(const[ze,Ve]of new URLSearchParams(Z.slice(Z.indexOf("?")+1)))pe.set(ze,Ve);history.replaceState(history.state,"","#home?"+pe)}history.pushState(history.state,"",te)}}if(v="",m="all",Be=void 0,ne="",A=!1,Ke=!1,ce=null,Q.clear(),oe=[],be=[],Ae="",Xe="",Object.values(C).forEach(Z=>Z.clear()),V=[],xe=[],Le=[],le=ge?se:null,ye=!1,Se=!0,h=ie,$a(ie),ue=null,he=null,ke=null,P=[],K=[],Pe="",M=ge&&B?B:"all",Ce=!1,H.clear(),ae=1,De=0,it=0,at&&(at(),at=null),xt(),h.level==="floor"){const Z=h.floorId,[te,pe,ze,Ve]=await Promise.allSettled([t.getFloorDevices(Z),t.listAlarms(Z),t.listWorkOrders(Z),t.listFloorDocs?t.listFloorDocs(Z):Promise.resolve([])]);if(I||fe!==F||h.level!=="floor"||h.floorId!==Z)return;te.status==="fulfilled"?(V=Ma(te.value,Z,a.scope),ne=Z):(V=[],le=null,ye=!1,C.devices.add(Z),ue=D(te.reason,"该楼层设备")),pe.status==="fulfilled"?oe=pe.value:(xe=[],C.alarms.add(Z),he=D(pe.reason,"该楼层告警")),ze.status==="fulfilled"?be=ze.value:(Le=[],C.orders.add(Z),ke=D(ze.reason,"该楼层工单")),O(Z),i&&te.status==="rejected"&&(C.alarms.add(Z),C.orders.add(Z)),K=Ve.status==="fulfilled"?Ve.value:[],Xe=Ve.status==="rejected"?D(Ve.reason,"楼层文档"):"",ue||(V.some($e=>$e.id===le)?ge&&se&&(ye=!0,ve="canvas"):(le=V[1]?.id??V[0]?.id??null,ye=!1));const ot=()=>!I&&fe===F,ut={device:0,alarm:0,receipt:0,order:0},st=async $e=>{if(!ot())return;const rt=$e.type==="control.receipt.updated"?"receipt":$e.type==="alarm.changed"?"alarm":$e.type==="telemetry.updated"||$e.type==="device.connectivity"?"device":null;if(!rt)return;const et=$e.type==="control.receipt.updated"?Q.get($e.batchId):void 0;if(rt==="receipt"&&(!et||et.complete))return;const jt=et?++et.revision:++ut[rt],kt=()=>ot()&&(et?et.revision:ut[rt])===jt;try{if($e.type==="control.receipt.updated"){const Ut=await t.getControlBatch($e.batchId);kt()&&et&&Ut.batchId===$e.batchId&&ea(Ut,et)}else if(rt==="device"){const Ut=await t.getFloorDevices(Z);if(!kt())return;V=Ma(Ut,Z,a.scope),ne=Z,C.devices.delete(Z),ue=null,i&&(he||C.alarms.delete(Z),ke||C.orders.delete(Z)),O(Z)}else{const Ut=await t.listAlarms(Z);if(!kt())return;oe=Ut,O(Z),he=null,(!i||!ue)&&C.alarms.delete(Z)}}catch(Ut){if(!kt())return;rt==="device"?(V=[],ne="",ye=!1,i&&(xe=[],Le=[],C.alarms.add(Z),C.orders.add(Z)),C.devices.add(Z),ue=D(Ut,"该楼层设备")):rt==="alarm"?(oe=[],O(Z),C.alarms.add(Z),he=D(Ut,"该楼层告警")):Ae=D(Ut,"控制回执")}kt()&&Wt()};at=t.subscribeFloorEvents(Z,st,async()=>{if(!ot())return;Ke=!1;const[$e,rt,et]=[++ut.device,++ut.alarm,++ut.order],jt=[...Q.keys()].map(Vo=>St(Vo,fe)),[kt,Ut,Ra]=await Promise.allSettled([t.getFloorDevices(Z),t.listAlarms(Z),t.listWorkOrders(Z)]);ot()&&($e===ut.device&&(V=kt.status==="fulfilled"?Ma(kt.value,Z,a.scope):[],ne=kt.status==="fulfilled"?Z:"",ue=kt.status==="rejected"?D(kt.reason,"该楼层设备"):null,ue?C.devices.add(Z):C.devices.delete(Z)),rt===ut.alarm&&(oe=Ut.status==="fulfilled"?Ut.value:[],he=Ut.status==="rejected"?D(Ut.reason,"该楼层告警"):null),et===ut.order&&(be=Ra.status==="fulfilled"?Ra.value:[],ke=Ra.status==="rejected"?D(Ra.reason,"该楼层工单"):null),he||i&&ue?C.alarms.add(Z):C.alarms.delete(Z),ke||i&&ue?C.orders.add(Z):C.orders.delete(Z),O(Z),Wt(),await Promise.all(jt))},()=>{ot()&&(Ke=!0,Wt())})}else{ye=!1;const Z=Ne(h);if(Z.length===0)V=[],xe=[],Le=[];else{const te=[],pe=[],ze=[],Ve=[];for(let ot=0;ot<Z.length;ot+=4){const ut=await Promise.all(Z.slice(ot,ot+4).map(async st=>{const[$e,rt,et]=await Promise.allSettled([t.getFloorDevices(st.id),t.listAlarms(st.id),t.listWorkOrders(st.id)]);return{fl:st,dRes:$e,aRes:rt,wRes:et}}));if(fe!==F)return;for(const{fl:st,dRes:$e,aRes:rt,wRes:et}of ut){const kt=[n.buildings.find(Ra=>Ra.id===st.buildingId)?.name??"",st.name].filter(Boolean).join(" ")||st.id,Ut=_(st.id,$e.status==="fulfilled"?$e.value:[],rt.status==="fulfilled"?rt.value:[],et.status==="fulfilled"?et.value:[]);i&&$e.status==="rejected"&&(C.alarms.add(st.id),C.orders.add(st.id)),$e.status==="fulfilled"?te.push(...Ma($e.value,st.id,a.scope)):(C.devices.add(st.id),Ve.push(`${kt} 设备：${D($e.reason,"设备")}`)),rt.status==="fulfilled"?pe.push(...Ut.alarms):(C.alarms.add(st.id),Ve.push(`${kt} 告警：${D(rt.reason,"告警")}`)),et.status==="fulfilled"?ze.push(...Ut.orders):(C.orders.add(st.id),Ve.push(`${kt} 工单：${D(et.reason,"工单")}`))}}if(fe!==F)return;V=te,xe=pe,Le=ze,P=Ve}}Se=!1,xt()}function qt(ee){return ee?n.zones.find(Ee=>Ee.id===ee)?.name??ee:"未分配逻辑区"}function yt(){const ee=v.trim().toLowerCase();return V.filter(Ee=>M!=="all"&&Ee.logicalZoneId!==M||m!=="all"&&Ee.category!==m?!1:ee?Ee.name.toLowerCase().includes(ee)||Ee.id.toLowerCase().includes(ee)||qt(Ee.logicalZoneId).toLowerCase().includes(ee):!0)}async function St(ee,Ee){const ge=Q.get(ee);if(!ge||ge.complete)return;const fe=++ge.revision,ie=()=>!I&&Ee===F&&ge.revision===fe;try{const y=await t.getControlBatch(ee);if(!ie())return;if(y.batchId!==ee)throw new Error("回执批次不匹配。");ea(y,ge)}catch(y){ie()&&(Ae=D(y,"控制回执"))}ie()&&Wt()}function ea(ee,Ee){if(h.level!=="floor"||ee.floorId!==h.floorId)throw new Error("回执范围不一致，请重新核对。");const ge=new Set(ee.receipts.map(fe=>fe.deviceId));if(ge.size!==ee.receipts.length||ee.receipts.some(fe=>!Ee.ids.has(fe.deviceId)||fe.command!==Ee.command||fe.targetValue!==Ee.value))throw new Error("控制回执与下发对象不一致。");Ee.complete=ge.size===Ee.ids.size&&ee.receipts.every(fe=>["verified_success","rejected","timeout","failed"].includes(fe.status)),(!ce||(Q.get(ce.batchId)?.sequence??0)<=Ee.sequence)&&(ce=ee,Ee.sequence===J&&(Ae=Ee.complete?"":"已提交，等待逐设备回执。"));for(const fe of ee.receipts)fe.status!=="verified_success"||!V.some(ie=>ie.id===fe.deviceId)||(me.get(fe.deviceId)??0)>Ee.sequence||(me.set(fe.deviceId,Ee.sequence),fe.command==="device.restore_auto"?R.delete(fe.deviceId):R.add(fe.deviceId))}async function Ht(ee,Ee,ge){if(I||A||h.level!=="floor"||ne!==h.floorId||!s||!ee.length)return;const fe=[...new Set(ee)];if(fe.map(Z=>V.find(te=>te.floorId===ne&&te.id===Z)).some(Z=>!Z||!qa(Z,Ee))){Ae="所选设备未全部开放此控制项。",Wt();return}const y=F,E={sequence:++J,ids:new Set(fe),command:Ee,value:ge,revision:0,complete:!1};A=!0,Ae="正在提交设备控制…",Wt();try{const Z=await t.dispatchControlBatch({floorId:ne,idempotencyKey:crypto.randomUUID(),targets:fe.map(te=>({deviceId:te,command:Ee,targetValue:ge}))});if(I||y!==F)return;if(!Z.batchId)throw new Error("缺少控制批次号。");ea(Z,E),Q.set(Z.batchId,E),E.complete||St(Z.batchId,y)}catch(Z){if(I||y!==F)return;Ae=Z instanceof Error?`控制未确认：${Z.message}`:"控制未确认，请核对设备状态。"}finally{!I&&y===F&&(A=!1,Wt())}}function Wt(){if(As(e,Wt))return;const ee=document.activeElement,Ee=ee?.dataset?.role,ge=ee&&"selectionStart"in ee?ee.selectionStart:null,fe=ee&&"selectionEnd"in ee?ee.selectionEnd:null,ie=e.querySelector(".pacom-list")?.scrollTop??0;xt();const y=e.querySelector(".pacom-list");if(y&&(y.scrollTop=ie),Ee==="search"||Ee==="space-search"){const E=e.querySelector(`[data-role="${Ee}"]`);E&&(E.focus(),ge!==null&&fe!==null&&E.setSelectionRange(ge,fe))}}function ta(){const ee=e.querySelector('[data-role="canvas-viewport"]');ee&&(ee.style.transform=`translate(${De}px, ${it}px) scale(${ae})`);const Ee=e.querySelector('[data-role="zoom-label"]');Ee&&(Ee.textContent=`${Math.round(ae*100)}%`)}function nt(ee,Ee){return`<div class="pacom-directory-empty"><span>${Ee?"没有匹配的":"暂无"}${ee}</span>${Ee?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function gt(){const ee=h;if(ee.level==="all-projects"){const fe=v.trim().toLowerCase(),ie=n.projects.filter(y=>!fe||y.name.toLowerCase().includes(fe));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${ie.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${ie.map(y=>{const E=n.buildings.filter(Z=>Z.projectId===y.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${Re(y.id)}">
                  <div>
                    <div class="pacom-row-title">${Re(y.name)}</div>
                    <div class="pacom-row-sub">${Re(y.city??"")} ｜ 楼宇数量 ${E}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${ie.length?"":nt("项目",!!fe)}
        </div>
      `}if(ee.level==="project"){const fe=v.trim().toLowerCase(),ie=n.buildings.filter(y=>y.projectId===ee.projectId&&(!fe||y.name.toLowerCase().includes(fe)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${ie.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${ie.map(y=>{const E=new Set(de(y.id).map(Ve=>Ve.id)),Z=V.filter(Ve=>E.has(Ve.floorId)),te=Z.filter(Ve=>Ve.connectivity==="online").length,pe=ft(y.id),ze=Z.length?Math.round(te/Z.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${Re(y.projectId)}:${Re(y.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${pe?"pacom-dot--warning":te>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Re(y.name)}</div>
                      <div class="pacom-row-sub">地上 ${y.aboveFloors} 层 ｜ ${y.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${ze!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${ze!==null?`在线 ${ze}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${ie.length?"":nt("楼宇",!!fe)}
        </div>
      `}if(ee.level==="building"){const fe=v.trim().toLowerCase(),ie=de(ee.buildingId).filter(E=>!fe||E.name.toLowerCase().includes(fe)),y=n.buildings.find(E=>E.id===ee.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${Re(y?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${ie.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${ie.map(E=>{const Z=p(E.id),te=xe.filter(pe=>pe.floorId===E.id&&pe.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${Z?"":"opacity:0.6;"}" data-nav-scope="floor:${Re(ee.projectId)}:${Re(ee.buildingId)}:${Re(E.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${te>0?"pacom-dot--warning":E.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${Re(y?.name??"")} ${Re(E.name)}</div>
                      <div class="pacom-row-sub">${E.plan?"2D 平面控图就绪":"暂未上传平面图"}${te>0?` ｜ ${te} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Z&&E.plan?"pacom-badge--online":"pacom-badge--neutral"}">${Z?E.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${ie.length?"":nt("楼层",!!fe)}
        </div>
      `}if(k==="devices"){const fe=yt(),ie=W(),y=V.filter(E=>H.has(E.id)&&qa(E,"lighting.power")).map(E=>E.id);return`
        <div class="pacom-pane-toolbar" style="padding:10px 12px; gap:8px;">
          ${i?`<div class="pacom-info-banner">我的区域视图：仅显示获授权的 ${i.length} 个功能区及设备。</div>`:""}
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <select class="pacom-select" style="height:28px; font-size:12px;" name="deviceCategory" data-role="category" aria-label="按设备类型筛选">
              <option value="all" ${m==="all"?"selected":""}>全部类型</option>
              <option value="lighting" ${m==="lighting"?"selected":""}>照明</option>
              <option value="hvac" ${m==="hvac"?"selected":""}>暖通空调</option>
              <option value="sensor" ${m==="sensor"?"selected":""}>环境传感</option>
              <option value="gateway" ${m==="gateway"?"selected":""}>网关</option>
            </select>
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${fe.length} 台${s&&y.length?` ｜ 已选 ${y.length}`:""}</span>
          </div>
          ${ie.length>0&&!ue?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${M==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${ie.map(E=>`<button type="button" class="pacom-zone-pill ${M===E.id?"is-active":""}" data-filter-zone="${Re(E.id)}">${Re(E.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${ue?`<div class="pacom-alert-banner">${Re(ue)}</div>`:fe.length===0?nt("设备",!!v.trim()):fe.map(E=>{const Z=E.id===le&&ye,te=H.has(E.id),pe=ja(E.connectivity,!!E.hardwareBinding),ze=E.connectivity!=="online"?pe.label:E.category==="lighting"?`${E.telemetry.dimming?.value??"--"}%`:E.category==="hvac"?`${E.telemetry.setpoint?.value??"--"}°C`:E.category==="sensor"?`${E.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${Z?"is-selected":""}">
                          ${s&&qa(E,"lighting.power")?`<input type="checkbox" name="devCheck-${Re(E.id)}" data-check-device="${Re(E.id)}" ${te?"checked":""} aria-label="勾选 ${Re(E.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${Re(E.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${Re(E.name)}</span>
                              <span class="pacom-row-sub">${Re(qt(E.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${Re(sr[E.category])}</span>
                            </span>
                            <span class="pacom-badge ${pe.cls}">
                              <span class="pacom-dot ${pe.dot}"></span>${Re(ze)}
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
      `}const Ee=v.trim().toLowerCase();if(k==="zones"){const fe=W().filter(y=>y.name.toLowerCase().includes(Ee)),ie={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${fe.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${fe.map(y=>{const E=V.filter(Ve=>Ve.logicalZoneId===y.id),Z=E.filter(Ve=>Ve.connectivity==="online").length,te=E.filter(Ve=>Ve.category==="lighting"||Ve.category==="hvac").length,pe=M===y.id,ze=ie[y.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${pe?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${Re(pe?"all":y.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${Re(y.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${Z}/${E.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${ze.temp} ｜ ${ze.occ}</div>
                  ${te>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${Re(y.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${Re(y.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${fe.length?"":nt("功能区",!!Ee)}
        </div>
      `}const ge=xe.filter(fe=>(fe.title+" "+fe.message).toLowerCase().includes(Ee));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ge.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${he?`<div class="pacom-alert-banner">${Re(he)}</div>`:ge.length===0?nt("告警",!!Ee):ge.map(fe=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${Re(fe.title)}</strong>
                      <span class="pacom-badge ${fe.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${fe.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${Re(fe.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${Re(fe.deviceId)}">定位设备</button>
                      ${fe.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${Re(fe.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Je(ee){const Ee=h,ge=W().length,fe=Ee.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[k]:Ee.level==="building"?"搜索楼层…":Ee.level==="project"?"搜索楼宇…":"搜索项目…",ie=Ee.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",re("devices",V.length)],["zones","区域",ge],["alarms","告警",re("alarms",ee)]].map(([y,E,Z])=>`<button type="button" class="pacom-tab" aria-pressed="${k===y}" data-hud-tab="${y}">${E} ${Z}</button>`).join("")}
        </div>`:(Ee.level==="project"||Ee.level==="building")&&ee>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${re("alarms",ee)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${je("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${fe}" value="${Re(v)}" aria-label="${fe}" />
          </label>
          ${ie}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${gt()}</div>
      </aside>
    `}function _a(ee){if(c||h.level!=="building"&&h.level!=="floor")return"";const Ee=h.buildingId,ge=h.projectId,fe=de(Ee);return!r&&fe.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${r?`<button type="button" class="pacom-elev-item ${h.level==="building"?"is-active":""}" data-nav-scope="building:${Re(ge)}:${Re(Ee)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${fe.map(ie=>{const y=p(ie.id),E=h.level==="floor"&&h.floorId===ie.id,Z=xe.filter(pe=>pe.floorId===ie.id&&pe.status==="active").length,te=Z>0;return`
              <button type="button" class="pacom-elev-item ${E?"is-active":""} ${y?"":"is-locked"}"
                data-nav-scope="floor:${Re(ge)}:${Re(Ee)}:${Re(ie.id)}"
                title="${Re(ie.name)}${y?te?` ｜ ${Z} 条告警`:"":"（无权限）"}">
                ${te?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${Re(ie.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function Bt(ee,Ee){const ge=h;if(ge.level==="floor")return ue?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${je("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(ae*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${je("plus",14)}</button>
        </div>
      `;const fe=V.length>0?Math.round(ee/V.length*100):null,ie=L?ge.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",y=L?"96.2%":"暂无数据",E=L?String(Math.round(96.2*.45+93.6*.35+(fe??100)*.2)):fe!==null?`${fe}%`:"暂无数据",Z=L?"健康":"在线率",te=ge.level==="building"?_e(ge.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${fe!==null&&fe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${Z} <strong>${E}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${y}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${ie}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Ee>0||C.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${re("alarms",Ee)}</strong></span>
        </button>
        ${ge.level==="building"&&te?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${Re(ge.projectId)}:${Re(ge.buildingId)}:${Re(te.id)}">进入 ${Re(te.name)} 平面图 →</button>`:""}
      </div>
    `}function sa(ee,Ee){const ge=h;if(ge.level==="all-projects")return`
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
            ${n.projects.map((E,Z)=>{const te=new Set(n.buildings.filter($e=>$e.projectId===E.id).map($e=>$e.id)),pe=new Set(n.floors.filter($e=>te.has($e.buildingId)).map($e=>$e.id)),ze=V.filter($e=>pe.has($e.floorId)),Ve=ze.filter($e=>$e.connectivity==="online").length,ot=xe.filter($e=>pe.has($e.floorId)&&$e.status==="active").length,ut=[...pe].some($e=>C.devices.has($e))?"设备数据不完整":ze.length>0?`在线 ${Math.round(Ve/ze.length*100)}%${ot>0?` ｜ 告警 ${ot}`:""}`:"暂无设备",st=N(Z,n.projects.length);return`
                <button type="button" class="pacom-pin ${Z===0?"is-selected":""}" style="left:${st.left}%; top:${st.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${Re(E.id)}">
                  <span class="pacom-dot ${ot>0||[...pe].some($e=>C.alarms.has($e)||C.devices.has($e))?"pacom-dot--warning":Ve>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${Re(E.name)} ｜ ${ut}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ge.level==="project"){const E=n.projects.find(pe=>pe.id===ge.projectId)??n.projects[0],Z=n.buildings.filter(pe=>!E||pe.projectId===E.id),te=Z.map((pe,ze)=>{const Ve=new Set(de(pe.id).map(et=>et.id)),ot=V.filter(et=>Ve.has(et.floorId)),ut=ot.filter(et=>et.connectivity==="online").length,st=xe.filter(et=>Ve.has(et.floorId)&&et.status==="active").length,$e=[...Ve].some(et=>C.devices.has(et))?"设备数据不完整":ot.length>0?`在线 ${Math.round(ut/ot.length*100)}%${st>0?` ｜ 告警 ${st}`:""}`:"暂无设备",rt=N(ze,Z.length);return`
            <button type="button" class="pacom-pin ${ze===0?"is-selected":""}" style="left:${rt.left}%; top:${rt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${Re(pe.projectId)}:${Re(pe.id)}">
              <span class="pacom-dot ${st>0||[...Ve].some(et=>C.alarms.has(et)||C.devices.has(et))?"pacom-dot--warning":ut>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${Re(pe.name)} ｜ ${$e}</span>
            </button>`}).join("");return E?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${Re(E.imageUrl)}" alt="${Re(E.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${te}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${je("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Re(E?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${Z.map(pe=>`<button type="button" class="pacom-btn" data-nav-scope="building:${Re(pe.projectId)}:${Re(pe.id)}">${Re(pe.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ge.level==="building"){const E=n.buildings.find(ot=>ot.id===ge.buildingId),Z=_e(ge.buildingId),te=de(ge.buildingId);if(!E?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${je("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${Re(E?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${te.slice(0,6).map(ot=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${Re(ge.projectId)}:${Re(ge.buildingId)}:${Re(ot.id)}">${Re(ot.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const pe=Z?V.filter(ot=>ot.floorId===Z.id):[],ze=pe.filter(ot=>ot.connectivity==="online").length,Ve=Z&&C.devices.has(Z.id)?"设备数据不完整":pe.length>0?`在线 ${ze}/${pe.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${Re(E.imageUrl)}" alt="${Re(E.name)} 整栋实景图" style="max-height:74vh;" />
            ${Z?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${Re(ge.projectId)}:${Re(ge.buildingId)}:${Re(Z.id)}">
                    <span class="pacom-dot ${ht(Z.id)||C.devices.has(Z.id)||C.alarms.has(Z.id)?"pacom-dot--warning":ze>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${Re(E.name)} ${Re(Z.name)} ｜ ${Ve}</span>
                  </button>`:""}
          </div>
        </div>
      `}const fe=n.floors.find(E=>E.id===ge.floorId),ie=n.buildings.find(E=>E.id===ge.buildingId),y=W();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${ue?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${Re(ue)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:fe?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${De}px, ${it}px) scale(${ae});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${Re(fe.plan.imageUrl)}" alt="${Re(ie?.name??"楼宇")} ${Re(fe.name)} 平面图" />
                  ${Qi(fe,y,{selectedId:M,action:"filter-zone",detail:E=>{if(qe==="devices")return"";const Z=V.filter(pe=>pe.floorId===fe.id&&pe.logicalZoneId===E.id).map(pe=>pe.telemetry[qe]).filter(pe=>pe&&!pe.stale);if(qe==="temp"){const pe=Z.flatMap(ze=>typeof ze.value=="number"&&ze.unit==="°C"?[ze.value]:[]);return pe.length?`${(pe.reduce((ze,Ve)=>ze+Ve,0)/pe.length).toFixed(1)} °C`:"暂无温度数据"}const te=Z.flatMap(pe=>typeof pe.value=="boolean"?[pe.value]:[]);return te.length?te.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${V.filter(E=>E.planPoint).map(E=>{const Z=xe.some(ot=>ot.deviceId===E.id&&ot.status==="active"),te=k==="alarms",pe=M!=="all"&&E.logicalZoneId!==M||te&&!Z,ze=te&&Z?"background:var(--pacom-status-critical);":"",Ve=E.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${E.id===le&&ye?"is-selected":""} ${E.connectivity==="offline"?"pacom-pin--offline":""} ${pe?"pacom-pin--dimmed":""}"
                          style="left:${(E.planPoint.x*100).toFixed(2)}%; top:${Ve.toFixed(2)}%; ${ze}"
                          data-pin-device="${Re(E.id)}" title="${Re(E.name)}">
                          <span class="pacom-dot ${Z?"pacom-dot--critical":ja(E.connectivity,!!E.hardwareBinding).dot}"></span>
                          <span>${Re(or(E))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${je("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${Re(ie?.name??"")} ${Re(fe?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(fe?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Da(){if(h.level!=="floor"||!ye)return"";const ee=V.find($e=>$e.id===le);if(!ee)return"";const Ee=ee.category==="lighting",ge=ee.category==="hvac",fe=Ls(ee,"dimming"),ie=typeof fe=="number"?fe:50,y=Ls(ee,"setpoint"),E=typeof y=="number"?y:24,Z=R.has(ee.id),te=xe.filter($e=>$e.deviceId===ee.id&&$e.status==="active"),pe=Le.filter($e=>$e.deviceId===ee.id&&$e.status!=="closed"),ze=ee.hardwareBinding?.gatewayId,Ve=ze?V.find($e=>$e.id===ze)?.name??`已绑定网关（${ze}，详情不可见）`:"未绑定上游网关",ot=K,ut=ja(ee.connectivity,!!ee.hardwareBinding),st=L?Ee?[{label:"当前开关",value:ie>0?"开启":"关闭"},{label:"当前亮度",value:`${ie}%`},{label:"实时功率",value:ie>0?`${Math.round(ie*1.4)} W`:"0 W"},{label:"运行模式",value:Z?"人工覆盖":"自动策略"}]:ge?[{label:"室内温度",value:`${ee.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${E.toFixed(1)}°C`},{label:"运行工况",value:ee.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:Z?"人工覆盖":"自动策略"}]:ee.category==="sensor"?[{label:"实时温度",value:`${ee.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${ee.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${ee.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:ee.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:ee.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:ee.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:ee.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:ee.connectivity==="online"?"18 ms":"--"}]:Object.values(ee.telemetry).map($e=>({label:$e.label||$e.key,value:Ls(ee,$e.key)===null?"暂无数据":`${$e.value}${$e.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${Re(ee.name)}</h2>
            <div class="pacom-row-sub">${Re(qt(ee.logicalZoneId))} ｜ ${Re(sr[ee.category])}</div>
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
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Fe==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Fe==="trend"}" data-drawer-tab="trend">趋势与告警${te.length>0?` (${te.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Fe==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Fe==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${st.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${st.map($e=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${Re($e.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${Re($e.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ge&&L?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${ee.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${Re(ee.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${ee.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${ee.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${ee.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${ee.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${E.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Ee||ge?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${Z&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${Re(ee.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${ee.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Ee?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&qa(ee,"lighting.power")&&!A?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&qa(ee,"lighting.power")&&!A?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${fe===null&&!L?"待选择":`${ie}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${ie}" data-ctrl-slider="lighting.dimming" ${s&&qa(ee,"lighting.dimming")&&!A?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&qa(ee,"hvac.power")&&!A?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&qa(ee,"hvac.power")&&!A?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${E-.5}" ${s&&qa(ee,"hvac.setpoint")&&typeof y=="number"&&!A?"":"disabled"}>-0.5°C</button>
                        <strong>${E.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${E+.5}" ${s&&qa(ee,"hvac.setpoint")&&typeof y=="number"&&!A?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${ce?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${Re(ce.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${ce.receipts.map($e=>{const rt=Gp[$e.status]??{text:$e.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${Re($e.deviceId)}</strong> ｜ ${Re($e.command)} → ${Re($e.targetValue)}</div>
                              ${$e.errorMessage?`<div style="color:var(--pacom-status-critical);">${Re($e.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${rt.badge}">${rt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Fe==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Ee?"亮度 %":ge?"温度 °C":ee.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${Re(ee.id)}">查看完整时序 →</button>
                </div>
                ${L?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${ee.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Ee?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ge?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${te.length===0&&pe.length===0?`<div class="pacom-row-sub">${he||ke?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${te.map($e=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Re($e.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Re($e.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${pe.map($e=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${Re($e.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Re($e.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${Re(Ve)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${Re(or(ee))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${Re(qt(ee.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Pe?`<div class="pacom-info-banner">${Re(Pe)}</div>`:""}
                ${ot.length===0?`<div class="pacom-row-sub">${Xe?Re(Xe):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:ot.map($e=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${Re($e.name)}">${Re($e.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${Re($e.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${je("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${Re(ee.id)}</code> ｜ v${ee.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${ee.planPoint?`x=${ee.planPoint.x.toFixed(2)}, y=${ee.planPoint.y.toFixed(2)} (图 v${ee.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${ee.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${ee.hardwareBinding?`${ee.hardwareBinding.protocol.toUpperCase()} ｜ ${ee.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Pa(ee,Ee){const ge=Te==="week",fe=V.flatMap(y=>{const E=y.telemetry.temp;return y.connectivity==="online"&&E&&!E.stale&&(!E.unit||["°C","℃","C"].includes(E.unit))&&typeof E.value=="number"&&Number.isFinite(E.value)?[E.value]:[]}),ie=fe.length?`${Number((fe.reduce((y,E)=>y+E,0)/fe.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ge,periodTitle:ge?"本周运行汇总简报":"今日值班晨报",filename:ge?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:L?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ge?"本周累计节能":"昨日能耗偏差",energyValue:L?ge?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:ie,onlineDisplay:re("devices",`${ee}/${V.length}`),alarmDisplay:re("alarms",Ee),offlineCount:re("devices",V.filter(y=>y.connectivity==="offline").length),overrideCount:V.filter(y=>R.has(y.id)).length,openWorkOrderCount:re("orders",Le.filter(y=>y.status!=="closed").length)}}function Pt(ee,Ee){if(!Ce)return"";const ge=Pa(ee,Ee),fe=xe.filter(ie=>ie.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${Re(Ge(h))} ${ge.periodTitle}</strong>
            <div class="pacom-row-sub">${Re(ge.weatherLine)}</div>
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
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ge.energyLabel}</span><strong style="color:${L?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${Re(ge.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${Re(ge.tempDisplay)} ｜ ${ge.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ge.alarmDisplay} 告警 ｜ ${ge.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ge.overrideCount} 覆盖 ｜ ${ge.openWorkOrderCount} 工单</strong></div>
        </div>
        ${fe.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${fe.map(ie=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${Re(ie.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Re(ie.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function xt(){if(As(e,xt)||w&&S.deferWhileComposing(xt))return;if(b.disconnect(),Se){Na(e,"home",{scrollContext:[h],body:`<div class="pacom-workspace-tools">${S.render({placement:"content",tree:n,session:a,scope:h,isOpen:w})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),Ta();return}if(n.projects.length===0){const y=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Na(e,"home",{scrollContext:[h],body:hn(y,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const ee=xe.filter(y=>y.status==="active").length,Ee=V.filter(y=>y.connectivity==="online").length,ge=Pa(Ee,ee),fe=[];he&&fe.push(he),ke&&fe.push(ke),P.length>0&&fe.push(...P);const ie=ge.tempDisplay!=="暂无数据"?`${ge.onlineDisplay} 在线 ｜ ${ge.tempDisplay} ｜ 简报`:`${ge.onlineDisplay} 在线 ｜ 简报`;Na(e,"home",{scrollContext:[h],body:`
          <div class="pacom-workspace-tools">
            ${S.render({placement:"content",tree:n,session:a,scope:h,alarmFloorIds:Array.from(new Set(xe.filter(y=>y.status==="active").map(y=>y.floorId))),isOpen:w})}
            <div class="pacom-workspace-actions">
              ${ue?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Ce}" title="点击查看运行简报">
                      <span class="pacom-dot ${fe.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${Re(ie)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Kp}</span>
                    </button>`}
            </div>
            ${Pt(Ee,ee)}
          </div>

        ${Ke?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${Ae?`<p class="pacom-info-banner" role="status">${Re(Ae)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ve==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ve==="canvas"}">${h.level==="floor"?"楼层图":h.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ve}">
          ${Je(ee)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${fe.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${Re(fe.slice(0,3).join("；"))}${fe.length>3?` 等 ${fe.length} 项`:""}
                </div>`:""}
          ${sa()}
          ${_a()}
          ${Bt(Ee,ee)}
          ${Da()}
          </section>
        </div>
    `}),on()}function Ta(){S.bind(e,{onToggle:()=>{w=!w,w&&(Ce=!1),xt(),w&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{w=!1},onPick:ee=>{Ze(ee,"picker")}})}function Wa(){ye=!1,Be&&(ve=Be.pane),xt();const ee=e.querySelector(".pacom-list");ee&&Be&&(ee.scrollTop=Be.scrollTop);const Ee=Be?.attribute??"data-pin-device",ge=Be?.value??le,fe=[...e.querySelectorAll("["+Ee+"]")].find(y=>y.getAttribute(Ee)===ge),ie=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(fe?.getClientRects().length?fe:ie)?.focus({preventScroll:!0}),Be=void 0}function on(){Ta(),e.querySelectorAll("[data-nav-scope]").forEach(ie=>{ie.addEventListener("click",y=>{if(y.stopPropagation(),ie.dataset.navScope){const E=Vi(ie.dataset.navScope);E.level==="floor"&&(ve="canvas"),Ze(E)}})}),b.bind(e),e.querySelectorAll("[data-home-pane]").forEach(ie=>{ie.addEventListener("click",()=>{ve=ie.dataset.homePane==="canvas"?"canvas":"list",xt(),e.querySelector(`[data-home-pane="${ve}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(ie=>{ie.addEventListener("click",()=>{k=ie.dataset.hudTab,v="",xt(),e.querySelector(`[data-hud-tab="${k}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{v="",xt(),e.querySelector('[data-role="search"]')?.focus()});const ee=e.querySelector('[data-role="search"]');Qa(ee,ie=>{v=ie.currentTarget.value,Wt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",ie=>{m=ie.currentTarget.value,xt()}),e.querySelectorAll("[data-filter-zone]").forEach(ie=>{ie.addEventListener("click",y=>{y.stopPropagation(),M=ie.dataset.filterZone??"all",xt()})});for(const ie of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+ie+"]").forEach(y=>{y.addEventListener("click",E=>{const Z=y.getAttribute(ie);!Z||!V.some(te=>te.id===Z)||(E.stopPropagation(),Be={attribute:ie,value:Z,pane:ie==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},le=Z,ye=!0,ve="canvas",w=!1,Ce=!1,xt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(ie=>{ie.addEventListener("change",()=>{const y=ie.dataset.checkDevice;y&&(ie.checked&&V.some(E=>E.id===y&&qa(E,"lighting.power"))?H.add(y):H.delete(y),xt(),[...e.querySelectorAll("[data-check-device]")].find(E=>E.dataset.checkDevice===y)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Wa),e.querySelectorAll("[data-drawer-tab]").forEach(ie=>{ie.addEventListener("click",()=>{Fe=ie.dataset.drawerTab??"control",Pe="",xt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(ie=>{ie.addEventListener("click",async()=>{const y=ie.dataset.drawerDocId??"",E=K.find(ze=>ze.id===y);if(!E)return;const Z=F,te=le,pe=()=>!I&&Z===F&&ye&&Fe==="profile"&&le===te;try{const ze=await sc(t,E);if(!pe())return;ic(E.name,ze.blob),Pe="已下载「"+E.name+"」。"}catch(ze){if(!pe())return;Pe="附件读取失败。"+(ze instanceof Error?ze.message:String(ze))}xt()})}),e.querySelectorAll("[data-briefing-period]").forEach(ie=>{ie.addEventListener("click",()=>{Te=ie.dataset.briefingPeriod??"today",xt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(ie=>{ie.addEventListener("click",()=>{const y=ie.dataset.goAlarmId??"",E=xe.find(Z=>Z.id===y)?.floorId;window.location.hash=y&&E?"#alarms?"+new URLSearchParams({alarm:y,floor:E}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(ie=>{ie.addEventListener("click",()=>{const y=ie.dataset.goWoId??"",E=Le.find(Z=>Z.id===y)?.floorId;window.location.hash=y&&E?"#alarms?"+new URLSearchParams({wo:y,floor:E}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",ie=>{const y=ie.currentTarget.dataset.releaseOverride;y&&Ht([y],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(ie=>{ie.addEventListener("click",y=>{y.stopPropagation();const E=ie.dataset.zonePower,Z=ie.dataset.zoneVal==="true";if(!E)return;const te=V.filter(ze=>ze.logicalZoneId===E&&ze.category==="lighting").map(ze=>ze.id),pe=V.filter(ze=>ze.logicalZoneId===E&&ze.category==="hvac").map(ze=>ze.id);te.length?Ht(te,"lighting.power",Z):pe.length&&Ht(pe,"hvac.power",Z)})}),e.querySelectorAll("[data-go-alarms]").forEach(ie=>{ie.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(ie=>{ie.addEventListener("click",()=>{const y=ie.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(y)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(ie=>{ie.addEventListener("click",()=>{const y=ie.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(y)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(ie=>{ie.addEventListener("click",y=>{y.stopPropagation(),Ce=!Ce,Ce&&(w=!1),xt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const ie=V.filter(Ve=>Ve.connectivity==="online").length,y=xe.filter(Ve=>Ve.status==="active").length,E=Pa(ie,y),Z=[`PACOM Station ${E.periodTitle}（${Ge(h)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,E.weatherLine,`${E.energyLabel}：${E.energyValue}`,`当前有效测点均温：${E.tempDisplay}`,`设备在线：${E.onlineDisplay}（离线 ${E.offlineCount} 台）`,`待处理告警：${E.alarmDisplay}`,`本次确认人工覆盖：${E.overrideCount} 台 ｜ 未结工单：${E.openWorkOrderCount} 项`].join(`
`),te=new Blob([Z],{type:"text/plain;charset=utf-8;"}),pe=URL.createObjectURL(te),ze=document.createElement("a");ze.href=pe,ze.download=E.filename,ze.click(),URL.revokeObjectURL(pe)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(ie=>{ie.addEventListener("click",()=>{if(!le||!ie.dataset.ctrlCmd)return;const y=ie.dataset.ctrlVal??"",E=y==="true"?!0:y==="false"?!1:Number(y);Ht([le],ie.dataset.ctrlCmd,E)})});const Ee=e.querySelector("[data-ctrl-slider]");Yc(Ee),Ee?.addEventListener("change",ie=>{const y=ie.currentTarget;!le||!y.dataset.ctrlSlider||Ht([le],y.dataset.ctrlSlider,Number(y.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(ie=>{ie.addEventListener("click",()=>{const y=Array.from(H),E=ie.dataset.batchVal??"",Z=E==="true"?!0:E==="false"?!1:E;Ht(y,ie.dataset.batchCmd,Z)})}),e.querySelectorAll("[data-ack-alarm]").forEach(ie=>{ie.addEventListener("click",async()=>{if(!ie.dataset.ackAlarm||h.level!=="floor"||!l||!xe.some(te=>te.id===ie.dataset.ackAlarm)||ie.disabled)return;ie.disabled=!0;const y=h.floorId,E=F;let Z=!1;try{await t.acknowledgeAlarm(ie.dataset.ackAlarm,"首页快速确认"),Z=!0;const te=await t.listAlarms(y);if(I||E!==F||h.level!=="floor"||h.floorId!==y)return;oe=te,O(y),Ae="",C.alarms.delete(y),he=null,xt()}catch(te){if(I||E!==F)return;Z&&(he=D(te,"告警列表"),C.alarms.add(y)),Ae=Z?"已确认，告警列表刷新失败。":D(te,"告警确认"),xt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(ie=>{ie.addEventListener("click",()=>{const y=ie.dataset.canvasLayer;y&&(qe=y,xt())})}),e.querySelectorAll("[data-zoom]").forEach(ie=>{ie.addEventListener("click",()=>{const y=ie.dataset.zoom;y==="in"?ae=Math.min(2.6,Number((ae+.2).toFixed(2))):y==="out"?ae=Math.max(.6,Number((ae-.2).toFixed(2))):(ae=1,De=0,it=0),ta()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",ie=>{ie.preventDefault();const y=h;if(y.level!=="building"&&y.level!=="floor")return;const E=de(y.buildingId),Z=[...r?[{level:"building",projectId:y.projectId,buildingId:y.buildingId}]:[],...E.map(ze=>({level:"floor",projectId:y.projectId,buildingId:y.buildingId,floorId:ze.id}))],te=Z.findIndex(ze=>ze.level==="building"?y.level==="building":ze.level==="floor"&&y.level==="floor"&&ze.floorId===y.floorId);if(te<0)return;const pe=Math.max(0,Math.min(Z.length-1,te+(ie.deltaY>0?1:-1)));pe!==te&&Z[pe]&&Ze(Z[pe])},{passive:!1});const fe=e.querySelector('[data-role="canvas-stage"]');if(fe&&!ue){let ie=!1,y=!1,E=0,Z=0,te=0,pe=0;fe.addEventListener("pointerdown",Ve=>{Ve.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(ie=!0,y=!1,E=Ve.clientX,Z=Ve.clientY,te=De,pe=it,fe.classList.add("is-panning"),fe.setPointerCapture?.(Ve.pointerId))}),fe.addEventListener("pointermove",Ve=>{if(!ie)return;const ot=Ve.clientX-E,ut=Ve.clientY-Z;(Math.abs(ot)>3||Math.abs(ut)>3)&&(y=!0),De=te+ot,it=pe+ut,ta()});const ze=()=>{ie&&(ie=!1,fe.classList.remove("is-panning"),!y&&(w||Ce)&&(w=!1,Ce=!1,xt()))};fe.addEventListener("pointerup",ze),fe.addEventListener("pointercancel",ze),fe.addEventListener("wheel",Ve=>{Ve.preventDefault();const ot=Ve.deltaY<0?.12:-.12;ae=Math.max(.6,Math.min(2.6,Number((ae+ot).toFixed(2)))),ta()},{passive:!1}),fe.addEventListener("dblclick",Ve=>{Ve.target?.closest("button")||(ae=1,De=0,it=0,ta())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",ie=>{ie.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(w||Ce)&&(w=!1,Ce=!1,xt())})}const Ea=ee=>{if(ee.key==="Escape")if(w||Ce){const Ee=w?"button.pacom-path-trigger":"[data-toggle-briefing]";w=!1,Ce=!1,xt(),e.querySelector(Ee)?.focus({preventScroll:!0})}else ye&&Wa()};return e.addEventListener("keydown",Ea),await Ze(h,"initial"),()=>{I=!0,b.disconnect(),F+=1,at&&(at(),at=null),e.removeEventListener("keydown",Ea)}}const Xp=new Set(["lighting","hvac","alarm_rules"]),lr={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},ys=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Jp(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function Qp(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function rr(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function mc(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function $s(e){const a=mc(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function eu(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function cr(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":eu(e)}function tu(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function au(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function nu(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function dr(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const ws={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function ou(e,t,a){let n=nn();const s=ho();let l=!1;const i=await t.getSpatialTree(),p=Oa(i,a.scope);let f=dr(p,n),$=f.projectId,r=f.scopeFloorIds,c=f.defaultCreateFloorId,h=f.scopeLabel,k=[],b=ws,S=[];const w=new Map,v=new Set,m=new Map;function M(){v.clear(),m.forEach(Q=>Q()),m.clear()}let u=0,Y=!1,z=!1,U="",se="manual",B="balanced",le="all",ye=null,Be="",ve=!1,Fe="",Pe="",Ce=!1,Te=!1,qe="all",L=null,R="",H="";const V=t.mode==="demo",xe=new Set,Le=new Map;let K=0,ce="",ue=V?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const he=V?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],ke=V?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let P=[];function F(){return c?w.get(c)??[]:[]}function ne(){return V?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${b.calendar.workdayStart} – ${b.calendar.workdayEnd}（节假日跳过）`,scope:`${h} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${h} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${b.calendar.nightGuardStart} – 次日 ${b.calendar.nightGuardEnd}`,scope:`${h} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let Se=[];async function Ae(){const Q=++u,me=[...r],oe=$;z=!0,M();let be=!1;const[O,C,re]=await Promise.all([Promise.allSettled(me.map(Ke=>t.listScenes(Ke))),oe?t.getRuntimeSettings(oe).catch(()=>(be=!0,ws)):Promise.resolve(ws),Promise.allSettled(me.map(Ke=>t.getFloorDevices(Ke)))]);if(Y||Q!==u)return;xe.clear();const _=[];oe&&(C.projectId!==oe||C.rules.some(Ke=>Ke.projectId!==oe))&&(be=!0),K=O.filter(Ke=>Ke.status==="rejected").length,be&&_.push("项目策略读取失败");const ae=new Map;O.forEach((Ke,at)=>{const I=me[at];Ke.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&re[at]?.status==="rejected"&&K++,Ke.status==="rejected"&&_.push(`${p.floors.find(W=>W.id===I)?.name??I} 场景读取失败`);const D=re[at],N=new Set(Ma(D?.status==="fulfilled"?D.value:[],I,a.scope).map(W=>W.id));if(Ke.status==="fulfilled")for(const W of Ke.value)W.floorId!==I||a.scope.allowedZoneIds?.length&&!W.actions.every(de=>N.has(de.deviceId))||ae.has(W.id)||ae.set(W.id,W)}),k=Array.from(ae.values()),b=be?ws:C,U=be?"":oe,w.clear();const De=[];me.forEach((Ke,at)=>{const I=re[at];I?.status!=="fulfilled"&&(xe.add(Ke),_.push(`${p.floors.find(N=>N.id===Ke)?.name??Ke} 设备读取失败`));const D=I?.status==="fulfilled"?Ma(I.value,Ke,a.scope):[];w.set(Ke,D),De.push(...D)}),S=De,ce=_.join("；"),(!c||!me.includes(c))&&(c=f.defaultCreateFloorId);const it=F();P=[$s(it[0])],Se=ne(),z=!1;for(const[Ke,at]of Le)me.includes(at.scene.floorId)?Xe(Ke,at.scene.floorId,Q):Le.delete(Ke)}function Xe(Q,me,oe){const be=async O=>{const C=Le.get(O);if(Y||oe!==u||!C||C.scene.floorId!==me)return;const re=++C.revision,_=()=>!Y&&oe===u&&Le.get(O)===C&&C.revision===re;try{const ae=await t.getControlBatch(O);if(!_())return;if(ae.batchId!==O)throw new Error("返回的回执批次不一致。");const De=cr(ae,C.scene),it=he.find(Ke=>Ke.batchId===O);it&&(it.status=De),ye?.batchId===O&&(ye=ae),De!=="pending"&&(Le.delete(O),[...Le.values()].some(Ke=>Ke.scene.floorId===me)||(m.get(me)?.(),m.delete(me),v.delete(me)))}catch(ae){if(!_())return;H=ae instanceof Error?ae.message:"回执读取失败。"}A()};if(!m.has(me)){const O=t.subscribeFloorEvents(me,C=>{C.type==="control.receipt.updated"&&be(C.batchId)},()=>{v.delete(me);for(const[C,re]of Le)re.scene.floorId===me&&be(C)},()=>{!Y&&oe===u&&(v.add(me),A())});m.set(me,O)}be(Q)}await Ae();function A(){if(As(e,A)||l&&s.deferWhileComposing(A))return;const Q=Be.trim().toLowerCase(),me=Q?k.filter(I=>`${I.name} ${I.description}`.toLowerCase().includes(Q)):k,oe=b.rules.filter(I=>Xp.has(I.category)),be=le==="all"?oe:le==="cbm"?[]:oe.filter(I=>I.category===le),O=le==="all"||le==="cbm",C=qe==="issues"?he.filter(I=>I.status!=="verified"):he,re=ys.find(I=>I.id===B)??ys[1],_=a.scope.canControlDevices,ae=a.scope.canEditScenes,De=a.scope.canEditSettings,it=a.scope.activeOverrides.find(I=>I.module==="settings"&&I.status==="active");Na(e,"scenes",{scrollContext:[se,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:p,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${se==="rules"?De?it?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${V?`<button type="button" class="pacom-badge ${ue.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${ue.length>0?`人工覆盖中：${ue.length} 台 ${je("chevron-down",12)}`:`全部自动托管 ${je("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Te?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${he.length}）</button>
              ${se==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${ae?"":"disabled"}>${ve?"收起表单":"+ 新建场景"}</button>`:se==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Ce?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${ue.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${je("x",16)}</button>
              </div>
              ${ue.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':ue.map(I=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(I.name)}</div>
                            <div class="pacom-row-sub">${o(I.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(I.id)}" ${_?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${ue.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${_?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${se==="manual"}" data-scene-tab="manual">快捷场景${K===0?`（${k.length}）`:K<r.length?`（已读 ${k.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${se==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${se==="rules"}" data-scene-tab="rules">条件联动（${oe.length+ke.length}）</button>
          </nav>

        ${Te?`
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
                  <button class="pacom-tab" aria-pressed="${qe==="all"}" data-log-filter="all">全部（${he.length}）</button>
                  <button class="pacom-tab" aria-pressed="${qe==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${C.length} 条</span>
              </div>
              ${!V&&!C.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${C.map(I=>`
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
          ${R?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(R)}</span></div>`:""}
          ${v.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${ce?`<div class="pacom-alert-banner" role="status">${o(ce)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${H?`<div class="pacom-alert-banner">${o(H)}</div>`:""}

          ${se==="manual"?`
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
                            ${ye.receipts.map(I=>`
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

              ${ve?(()=>{const I=F();return`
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
                                <option value="" disabled ${c?"":"selected"}>选择目标楼层</option>
                                ${r.map(D=>`<option value="${o(D)}" ${D===c?"selected":""}>${o(au(p,D))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o(Fe)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(Pe)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${P.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${z||I.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${I.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':P.map((D,N)=>{const W=I.find(_e=>_e.id===D.deviceId)??I[0],de=mc(W);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${N}" data-draft-dev="${N}" aria-label="目标设备" ${z?"disabled":""}>
                                ${I.map(_e=>`<option value="${o(_e.id)}" ${_e.id===D.deviceId?"selected":""}>${o(_e.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${N}" data-draft-cmd="${N}" aria-label="执行指令" ${z?"disabled":""}>
                                ${de.map(_e=>`<option value="${_e.value}" ${D.command===_e.value?"selected":""}>${o(_e.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${N}" data-draft-val="${N}" value="${o(D.targetValue)}" placeholder="目标值" aria-label="目标值" ${z?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${N}" ${P.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!ae||z||!c||I.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(Be)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${K?"已读取的场景":`共 ${me.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${me.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${K?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:me.map(I=>{const D=Jp(I),N=I.actions.slice(0,3).map(W=>{const de=S.find(Ne=>Ne.id===W.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??W.deviceId,_e=W.command==="lighting.dimming"?`亮度 ${W.targetValue}%`:W.command==="hvac.setpoint"?`设温 ${W.targetValue}°C`:W.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(de)} → ${o(_e)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(I.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${D.map(W=>`<span class="pacom-badge pacom-badge--accent">${o(W)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${I.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o(I.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${N}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o(I.lastExecutedAt?I.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o(I.id)}" ${_?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:se==="schedule_oss"?V?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${re.title}</div>
                    <span class="pacom-kpi-delta">${re.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${re.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${re.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${ue.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${ys.map(I=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${B===I.id}" data-oss-mode="${I.id}" ${_?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${I.title}</strong>
                          <span class="pacom-badge ${B===I.id?"pacom-badge--online":"pacom-badge--neutral"}">${B===I.id?"当前生效":I.badge}</span>
                        </div>
                        <span class="pacom-setting-desc">${I.desc}</span>
                        <span class="pacom-row-sub" style="margin-top:4px; color:var(--pacom-text-primary); font-weight:500;">${I.estSaving}</span>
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
                          ${Se.map(I=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(I.name)}</span>
                                    ${I.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(I.windowLabel)}</div>
                                </td>
                                <td>${Qp(I.startHour,I.endHour,I.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(I=>{const D=I==="all"?"全部":lr[I]??I,N=I==="all"?oe.length+ke.length:I==="cbm"?ke.length:oe.filter(W=>W.category===I).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${le===I}" data-rule-cat="${I}">
                              <span>${D}</span><span class="pacom-count-num">${N}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${be.map(I=>{const D=L===I.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(lr[I.category]??I.category)}</span>
                                  <span>${o(I.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${I.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o(I.summary)} ｜ 范围：${o(I.scopeLabel)} ｜ 回执：${o(I.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o(I.id)}">${D?"收起逻辑":"查看逻辑"}</button>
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
                                  ${De?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${D?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${V?`<div><strong>IF 触发条件：</strong>${I.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":I.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o(I.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o(I.scopeLabel)} ｜ 当前版本：v${I.version} ｜ 最近同步：${o(I.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${O?ke.map(I=>{const D=Math.min(100,Math.round(I.runtimeHours/I.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o(I.name)}</span>
                                      <span class="pacom-badge ${D>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${I.runtimeHours} / ${I.thresholdHours} h（${D}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${D}%; background:${D>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o(I.equipment)} ｜ 上次重置：${o(I.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${I.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${I.enabled}" data-toggle-cbm="${o(I.id)}" aria-label="切换 ${o(I.name)}" ${De?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,A(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:I=>{n=I,f=dr(p,I),$=f.projectId,r=f.scopeFloorIds,c=f.defaultCreateFloorId,h=f.scopeLabel,ye=null,V||(he.length=0),Le.clear(),ce="",R="",H="",z=!0,A(),Ae().then(()=>A())}}),e.querySelectorAll("[data-scene-tab]").forEach(I=>{I.addEventListener("click",()=>{se=I.dataset.sceneTab??"manual",R="",A()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(I=>{I.addEventListener("click",()=>{Ce=!Ce,A()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{_&&(ue=[],R="已释放全部人工覆盖设备，自动节能策略已恢复托管。",A())}),e.querySelectorAll("[data-release-one]").forEach(I=>{I.addEventListener("click",()=>{if(!_)return;const D=I.dataset.releaseOne;ue=ue.filter(N=>N.id!==D),R="已恢复该设备的自动策略托管。",A()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(I=>{I.addEventListener("click",()=>{Te=!Te,A()})}),e.querySelectorAll("[data-log-filter]").forEach(I=>{I.addEventListener("click",()=>{qe=I.dataset.logFilter??"all",A()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{ye=null,A()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(I=>{I.addEventListener("click",()=>{if(!_)return;const D=I.dataset.ossMode;if(!D)return;B=D;const N=ys.find(W=>W.id===D);R=`已切换至「${N?.title??D}」模式（明日预测启动 ${N?.predictedStart??""}）。`,A()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(I=>{I.addEventListener("click",()=>{if(!_)return;const D=I.dataset.toggleSchedule,N=Se.find(W=>W.id===D);N&&(N.enabled=!N.enabled,R=`排程「${N.name}」已${N.enabled?"恢复启用":"临时暂停"}。`,A())})}),e.querySelectorAll("[data-rule-cat]").forEach(I=>{I.addEventListener("click",()=>{le=I.dataset.ruleCat??"all",A()})}),e.querySelectorAll("[data-expand-rule]").forEach(I=>{I.addEventListener("click",()=>{const D=I.dataset.expandRule??null;L=L===D?null:D,A()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(I=>{I.addEventListener("click",()=>{if(!De)return;const D=ke.find(N=>N.id===I.dataset.toggleCbm);D&&(D.enabled=!D.enabled,R=`工时维保规则「${D.name}」已${D.enabled?"启用":"停用"}。`,A())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(I=>{I.addEventListener("click",async()=>{const D=$,N=u,W=I.dataset.toggleStrategyRule,de=b.rules.find(_e=>_e.id===W&&_e.projectId===D);if(!(!De||!de||z||U!==D||n.level==="all-projects")){H="";try{if(await t.toggleRuntimeRule(de.id,I.dataset.ruleNext==="true",de.version),Y||N!==u)return;const _e=await t.getRuntimeSettings(D);if(Y||N!==u)return;if(_e.projectId!==D||_e.rules.some(Ne=>Ne.projectId!==D))throw new Error("返回的规则范围与当前项目不一致。");b=_e,R="条件联动规则已更新。"}catch(_e){if(Y||N!==u)return;H=_e instanceof Error?_e.message:String(_e)}A()}})}),e.querySelectorAll("[data-toggle-create]").forEach(I=>{I.addEventListener("click",()=>{!ae&&!ve||(ve=!ve,A())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",I=>{const D=I.currentTarget.value;if(r.includes(D)){c=D;const N=F();P=[$s(N[0])],H="",A()}});const Ke=e.querySelector('[data-role="new-scene-form"]');Ke?.querySelector('input[name="name"]')?.addEventListener("input",I=>{Fe=I.currentTarget.value}),Ke?.querySelector('input[name="description"]')?.addEventListener("input",I=>{Pe=I.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!ae||z)return;const I=F();P.push($s(I[0])),A()}),e.querySelectorAll("[data-del-draft-action]").forEach(I=>{I.addEventListener("click",()=>{if(!ae)return;const D=Number(I.dataset.delDraftAction);P.length>1&&(P.splice(D,1),A())})}),e.querySelectorAll("[data-draft-dev]").forEach(I=>{I.addEventListener("change",()=>{if(!ae)return;const D=P[Number(I.dataset.draftDev)];if(!D)return;D.deviceId=I.value;const N=F().find(W=>W.id===I.value);if(N&&!rr(N,D.command).ok){const W=$s(N);D.command=W.command,D.targetValue=W.targetValue}A()})}),e.querySelectorAll("[data-draft-cmd]").forEach(I=>{I.addEventListener("change",()=>{if(!ae)return;const D=P[Number(I.dataset.draftCmd)];D&&(D.command=I.value)})}),e.querySelectorAll("[data-draft-val]").forEach(I=>{I.addEventListener("change",()=>{if(!ae)return;const D=P[Number(I.dataset.draftVal)];D&&(D.targetValue=I.value)})});const at=e.querySelector("[data-scene-search]");Qa(at,I=>{const D=I.currentTarget,N=D.selectionStart??D.value.length;Be=D.value,A();const W=e.querySelector("[data-scene-search]");W&&(W.focus(),W.setSelectionRange(N,N))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Ae().then(A)),e.querySelectorAll("[data-exec-scene]").forEach(I=>{I.addEventListener("click",async()=>{if(!_)return;H="";const D=k.find(W=>W.id===I.dataset.execScene),N=u;try{if(!D||z||xe.has(D.floorId)||I.disabled)return;I.disabled=!0;const W=await t.executeScene(D.id);if(Y||N!==u)return;const de=cr(W,D);de==="pending"&&(Le.set(W.batchId,{scene:D,revision:0}),Xe(W.batchId,D.floorId,N)),ye=W,D.lastExecutedAt=W.createdAt,he.unshift({id:`cmd-${Date.now()}`,batchId:ye.batchId,at:"刚刚",source:"快捷场景",device:D?.name??"快捷场景",action:`${ye.receipts.length} 台设备联动下发`,status:de}),A()}catch(W){if(Y||N!==u)return;H=W instanceof Error?W.message:String(W),A()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async I=>{if(I.preventDefault(),!ae||z)return;const D=new FormData(I.currentTarget);Fe=String(D.get("name")??Fe),Pe=String(D.get("description")??Pe),H="";const N=c,W=N?nu(p,N):"";if(!W||!N||!r.includes(N)){H="当前无可用的已授权项目或楼层，无法创建场景。",A();return}const de=F(),_e=[];for(let Ne=0;Ne<P.length;Ne++){const Ge=P[Ne];if(!Ge.deviceId){H=`第 ${Ne+1} 条动作未选择有效目标设备。`,A();return}const ft=de.find(Ze=>Ze.id===Ge.deviceId);if(!ft||ft.floorId&&ft.floorId!==N){H=`第 ${Ne+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,A();return}const ht=rr(ft,Ge.command);if(!ht.ok){H=`第 ${Ne+1} 条动作指令与设备能力不匹配：${ht.error}`,A();return}const dt=tu(Ge.command,Ge.targetValue);if(!dt.ok){H=`第 ${Ne+1} 条动作参数无效：${dt.error}`,A();return}_e.push({deviceId:Ge.deviceId,command:Ge.command,targetValue:dt.value})}try{await t.createScene({projectId:W,floorId:N,name:Fe,description:Pe,actions:_e}),Fe="",Pe="",await Ae(),ve=!1,R=`快捷场景已保存（共绑定 ${_e.length} 条联动动作）。`,A()}catch(Ne){H=Ne instanceof Error?Ne.message:String(Ne),A()}})}A();const J=()=>{Y||(Y=!0,window.removeEventListener("hashchange",J),u+=1,M())};return window.addEventListener("hashchange",J,{once:!0}),J}function su(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${je("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const pr={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function Lo(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function iu(e,t,a){let n="calendar",s=nn();const l=ho();let i=!1;const p=Oa(await t.getSpatialTree(),a.scope);function f(qe){return qe.level!=="all-projects"&&p.projects.some(L=>L.id===qe.projectId)?qe.projectId:""}function $(qe=""){return{projectId:qe,calendar:{projectId:qe,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function r(qe){const L=p.projects.find(K=>K.id===qe)?.name??"当前项目",H=p.buildings.filter(K=>K.projectId===qe)[0],V=H?p.floors.find(K=>K.buildingId===H.id):void 0,xe=H?`${L} / ${H.name}`:L,Le=H&&V?`${H.name} ${V.name}`:xe;return[{id:"nr-1",groupName:"暖通运维组",scope:xe,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:Le,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${L}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let c=f(s),h="",k=0,b=!1,S="",w=$(""),v=w.calendar.workdayStart,m=w.calendar.workdayEnd,M=!0,u=[];const Y=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let z="flat";const U=t.mode!=="demo",se={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},B={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},le={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},ye={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Be=r(c),ve="",Fe="";async function Pe(qe,L=!0){const R=++k;if(c=qe,h="",b=!!qe,S="",u=[],ve="",Fe="",Be=r(qe),!qe){w=$(""),v=w.calendar.workdayStart,m=w.calendar.workdayEnd,b=!1,Te();return}L&&Te();try{const H=await t.getRuntimeSettings(qe);if(R!==k||c!==qe)return;w={...H,projectId:qe,calendar:{...H.calendar,projectId:qe}},h=qe,v=w.calendar.workdayStart,m=w.calendar.workdayEnd,b=!1,Te()}catch(H){if(R!==k||c!==qe)return;const V=Ia(H);h="",w=$(""),b=!1,S=V.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${V.detail}`,Te()}}function Ce(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(L=>{const R=pr[L];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===L}" data-stab="${L}">
                  ${je(R.icon,16)}
                  <span>${R.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Te(){if(i&&l.deferWhileComposing(Te))return;const qe=!!c&&!b&&!S&&h===c&&w.projectId===c,L=a.scope.canEditSettings&&qe,R=a.scope.activeOverrides.find(ce=>ce.module==="settings"&&ce.status==="active"),H=p.projects.find(ce=>ce.id===c)?.name??"当前项目",V=qe?w.rules.filter(ce=>ce.category==="weather_area"):[],xe=qe?w.rules.filter(ce=>ce.category==="metering_carbon"):[],Le=qe?w.rules.filter(ce=>ce.category==="templates"):[],K=pr[n];Na(e,"settings",{scrollContext:[n,c,s],menu:Ce(),status:b?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?R?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${K.label}</h2>
                <p class="pacom-unified-subtitle">${K.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:p,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${R?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${R.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(R.approvedBy)} ｜ 到期自动收回：${o(R.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(R.reason)}</span>
                      </div>
                    </div>`:""}
              ${ve?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(ve)}</span></div>`:""}
              ${S?`<div class="pacom-alert-banner">${o(S)}</div>`:""}
              ${Fe?`<div class="pacom-alert-banner">${o(Fe)}</div>`:""}

              ${c?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${qe?`版本 v${w.calendar.version}`:b?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(v)}" aria-label="工作日上班时间" ${L?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(m)}" aria-label="工作日下班时间" ${L?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o(w.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(w.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${U?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${M?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${M}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${L?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${qe?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${L?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${U?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${Y.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${Y.map(ce=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(ce.date)}</span><span class="pacom-badge pacom-badge--accent">${o(ce.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(ce.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(ce.id)}" ${L?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${L?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${L?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${L?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${L?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${u.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${u.length} 条</span>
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
                                ${u.map(ce=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(ce.ruleName)}</div>
                                        ${ce.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(ce.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(ce.beforeWindow)}</td>
                                      <td><strong>${o(ce.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${ce.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${ce.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:U?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?Lo([...V,...xe],L):n==="guardrails"?Lo(Le,L):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!L||U?"disabled":""}>
                              <option value="regional_station" ${se.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${se.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(H)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(se.billingArea)}" aria-label="计费面积" ${L?"":"disabled"} />
                          </div>
                        </div>
                        ${Lo(V,L)}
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
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(se.tariffYuan)}" aria-label="综合电价" ${L?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(se.tariffPeak)}" aria-label="峰段电价" ${L?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(se.tariffFlat)}" aria-label="平段电价" ${L?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(se.tariffValley)}" aria-label="谷段电价" ${L?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${L?"":"disabled"}>
                              <option value="0.5271" ${se.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${se.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Lo(xe,L)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${U?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!L||U?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(B.minTemp)}" aria-label="最低设定温度" ${L?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(B.maxTemp)}" aria-label="最高设定温度" ${L?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${L?"":"disabled"}>
                                <option value="2h" ${B.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${B.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${B.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${B.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(B.readbackTimeoutSec)}" aria-label="回读超时阈值" ${L?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${U?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!L||U?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Lo(Le,L)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(ye.dailyDigestTime)}" aria-label="每日简报发送时间" ${L?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ye.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${L?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${ye.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${L?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(le.delayMin)}" aria-label="自动派单延迟分钟数" ${L?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${le.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${L?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${L?"":"disabled"}>
                                <option value="暖通运维组" ${le.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${le.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${le.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${le.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${L?"":"disabled"}>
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
                                ${Be.map(ce=>`
                                    <tr>
                                      <td><strong>${o(ce.groupName)}</strong></td>
                                      <td>${o(ce.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(ce.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(ce.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${ce.enabled}" data-toggle-nr="${o(ce.id)}" aria-label="切换 ${o(ce.groupName)} 通知规则" ${L?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:p.projects.length?su(p):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Te(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:ce=>{s=ce;const ue=f(ce);if(ue!==c||!qe){Pe(ue,!0);return}Te()}}),e.querySelectorAll("[data-stab]").forEach(ce=>{ce.addEventListener("click",()=>{n=ce.dataset.stab??"calendar",ve="",Fe="",Te()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!L||U||(M=!M,ve=`法定节假日自动跳过已${M?"开启":"关闭"}。`,Te())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",ce=>{if(ce.preventDefault(),!L||U)return;const ue=new FormData(ce.currentTarget);Y.push({id:`sd-${Date.now()}`,date:String(ue.get("date")??""),label:String(ue.get("label")??""),mode:String(ue.get("mode")??"保持工作日工况")}),ve="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Te()}),e.querySelectorAll("[data-del-sd]").forEach(ce=>{ce.addEventListener("click",()=>{if(!L||U)return;const ue=Y.findIndex(he=>he.id===ce.dataset.delSd);ue>=0&&Y.splice(ue,1),Te()})}),e.querySelectorAll("[data-tariff-mode]").forEach(ce=>{ce.addEventListener("click",()=>{z=ce.dataset.tariffMode??"flat",Te()})}),e.querySelectorAll("[data-energy-field]").forEach(ce=>{ce.addEventListener("change",()=>{if(!L||U)return;const ue=ce.dataset.energyField;ue&&(se[ue]=ce.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!L||U||(ve=z==="flat"?`能耗计费与气象口径已保存（面积 ${se.billingArea} m² ｜ 综合电价 ¥${se.tariffYuan}/kWh ｜ 因子 ${se.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${se.tariffPeak} / 平 ¥${se.tariffFlat} / 谷 ¥${se.tariffValley}）。`,Te())}),e.querySelectorAll("[data-guard-field]").forEach(ce=>{ce.addEventListener("change",()=>{if(!L||U)return;const ue=ce.dataset.guardField;ue&&(B[ue]=ce.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!L||U||(ve=`控制保护参数已保存（温区 ${B.minTemp}–${B.maxTemp}°C ｜ 超时 ${B.readbackTimeoutSec}s）。`,Te())}),e.querySelectorAll("[data-auto-wo]").forEach(ce=>{ce.addEventListener("change",()=>{if(!L)return;const ue=ce.dataset.autoWo;ue&&(le[ue]=ce.value),ve="超时自动派单配置已更新。",Te()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(ce=>{ce.addEventListener("click",()=>{if(!L)return;const ue=ce.dataset.toggleAutowo;ue&&(le[ue]=!le[ue],ve="自动派单保护策略已更新。",Te())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",ce=>{L&&(ye.dailyDigestTime=ce.currentTarget.value,ve=`每日晨间简报发送时刻已更新为 ${ye.dailyDigestTime}。`,Te())}),e.querySelectorAll("[data-notify-key]").forEach(ce=>{ce.addEventListener("click",()=>{if(!L)return;const ue=ce.dataset.notifyKey;ue&&(ye[ue]=!ye[ue],ve="消息通知偏好已更新。",Te())})}),e.querySelectorAll("[data-toggle-nr]").forEach(ce=>{ce.addEventListener("click",()=>{if(!L)return;const ue=Be.find(he=>he.id===ce.dataset.toggleNr);ue&&(ue.enabled=!ue.enabled,ve=`工作组「${ue.groupName}」的分流推送规则已${ue.enabled?"启用":"停用"}。`,Te())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",ce=>{L&&(v=ce.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",ce=>{L&&(m=ce.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!qe||!c)return;const ce=k,ue=c;Fe="";try{const he=await t.previewCalendarImpact(ue,v,m);if(ce!==k||c!==ue)return;u=he,Te()}catch(he){if(ce!==k||c!==ue)return;Fe=he instanceof Error?he.message:String(he),Te()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!L||!c||h!==c||w.projectId!==c)return;const ce=k,ue=c,he=w.calendar.version;Fe="";try{const ke=await t.saveWorkCalendar(ue,v,m,he);if(ce!==k||c!==ue)return;w={...w,calendar:{...ke,projectId:ue}},v=ke.workdayStart,m=ke.workdayEnd,ve=`工作时间配置已保存至 v${ke.version}（工作日 ${ke.workdayStart}–${ke.workdayEnd}）`,u=[],Te()}catch(ke){if(ce!==k||c!==ue)return;Fe=ke instanceof Error?ke.message:String(ke),Te()}}),e.querySelectorAll("[data-toggle-rule]").forEach(ce=>{ce.addEventListener("click",async()=>{if(!L||!c||h!==c||w.projectId!==c)return;const ue=ce.dataset.toggleRule,he=w.rules.find(F=>F.id===ue);if(!he)return;const ke=k,P=c;Fe="";try{if(await t.toggleRuntimeRule(ue,ce.dataset.ruleNext==="true",he.version),ke!==k||c!==P)return;const F=await t.getRuntimeSettings(P);if(ke!==k||c!==P)return;w={...F,projectId:P,calendar:{...F.calendar,projectId:P}},h=P,ve="策略状态与版本回执已更新。",Te()}catch(F){if(ke!==k||c!==P)return;Fe=F instanceof Error?F.message:String(F),Te()}})})}await Pe(c,!1)}const ur="pacom.web.sidebar.collapsed",lu=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,wi=[{id:"home",label:Aa.home,icon:"building-2"},{id:"analysis",label:Aa.analysis,icon:"chart-column"},{id:"alarms",label:Aa.alarms,icon:"triangle-alert"},{id:"scenes",label:Aa.scenes,icon:"sparkles"},{id:"settings",label:Aa.settings,icon:"settings-2"},{id:"deployment",label:Aa.deployment,icon:"network"}];function Si(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Aa,e)?e:"home"}function Nt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Dn=new WeakMap;function uu(e){Dn.get(e)?.()}async function mu(e,t,a,n,s,l){Dn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:p}=Kc(t);let f=a;const $=new Map;let r=Si(),c=oa.persistent.getItem(ur)==="1";const h=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",k=window.matchMedia("(max-width: 850px)");let b=!1,S=!1,w=!1,v="",m=!1,M=!1,u=!1;Dn.set(e,()=>{u=!0,p(),Dn.delete(e)});function Y(D){return f.orgId||f.orgName?[{id:f.orgId??"org-current",name:f.orgName??"当前机构",projectCount:D}]:f.scope.deploymentAccess==="project-directory"||D===0&&f.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:D}]}const z=()=>f.scope.deploymentAccess==="project-directory";let U=!z()&&i.listOrganizations?await i.listOrganizations().catch(()=>Y(f.scope.allowedProjectIds.length)):Y(f.scope.allowedProjectIds.length);if(u)return;let se=i.getActiveOrganizationId?.()||U[0]?.id||"",B="",le=!1,ye=null,Be=0,ve={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function Fe(D){return f.scope.visibleModules.includes(D)}function Pe(){if(Fe(r))return;const D=wi.find(N=>Fe(N.id));if(!D&&!Fe("account"))throw new Error("当前账号没有可访问的工作区。");r=D?.id??"account",history.replaceState(null,"","#"+r)}Pe();function Ce(){return U.find(D=>D.id===se)??U[0]??{id:f.orgId??"",name:f.orgName??"暂无机构信息",projectCount:0}}function Te(D){if(i.mode==="demo"&&D.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const N=D.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Nt(N)}</span>`}async function qe(D,N=L){if(!z()&&i.listOrganizations){const W=await i.listOrganizations().catch(()=>Y(D??f.scope.allowedProjectIds.length));if(N!==L||M||u)return;U=W,se=i.getActiveOrganizationId?.()||U[0]?.id||""}else U=Y(D??f.scope.allowedProjectIds.length),se=U[0]?.id??""}let L=0,R="loading",H=[],V=[],xe=new Map;async function Le(){if(M||u)return;const D=++L;R="loading";let N=!1;const W=de=>de.catch(()=>(N=!0,[]));H=[],V=[],xe=new Map,ve={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const de=Oa(await i.getSpatialTree(),f.scope);if(D!==L)return;const _e=new Map(de.projects.map(yt=>[yt.id,yt.name])),Ne=new Map(de.buildings.map(yt=>[yt.id,[_e.get(yt.projectId),yt.name].join(" / ")]));if(z()){const yt=(St,ea,Ht,Wt,ta)=>({id:St,title:ea,category:Ht,hash:"#deployment?sec="+Wt+"&scope="+encodeURIComponent(ta)});V=[...de.projects.map(St=>yt(St.id,St.name,"项目","projects","project:"+St.id)),...de.buildings.map(St=>yt(St.id,Ne.get(St.id),"楼宇","buildings","building:"+St.projectId+":"+St.id)),...de.floors.map(St=>{const ea=de.buildings.find(Ht=>Ht.id===St.buildingId);return yt(St.id,Ne.get(ea.id)+" / "+St.name,"楼层","floors","floor:"+ea.projectId+":"+ea.id+":"+St.id)})];return}V=[...de.projects.map(yt=>({id:yt.id,title:yt.name,category:"项目",hash:"#home?project="+encodeURIComponent(yt.id)})),...de.buildings.map(yt=>({id:yt.id,title:Ne.get(yt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(yt.id)})),...de.floors.map(yt=>({id:yt.id,title:[Ne.get(yt.buildingId),yt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(yt.id)}))],ue(),await qe(de.projects.length,D);const Ge=[],ft=[],ht=[],dt=[],Ze=new Map,qt=[];for(let yt=0;yt<de.floors.length;yt+=6){if(D!==L)return;await Promise.all(de.floors.slice(yt,yt+6).map(async St=>{const[ea,Ht,Wt,ta]=await Promise.all([W(i.getFloorDevices(St.id)),Fe("alarms")?W(i.listAlarms(St.id)):[],Fe("alarms")?W(i.listWorkOrders(St.id)):[],Fe("scenes")?W(i.listScenes(St.id)):[]]),nt=de.buildings.find(Bt=>Bt.id===St.buildingId),gt=[de.projects.find(Bt=>Bt.id===nt?.projectId)?.name,nt?.name,St.name].filter(Boolean).join(" / ");if(Fe("deployment")){const Bt="#deployment?sec=floors&floor="+encodeURIComponent(St.id);St.plan&&qt.push({id:St.id,title:gt+" · 楼层图",category:"图纸",hash:Bt});for(const sa of i.listFloorDocs?await W(i.listFloorDocs(St.id)):[])qt.push({id:sa.id,title:gt+" · "+sa.name,category:sa.category,hash:Bt+"&tab=docs"})}for(const Bt of ea)Bt.floorId===St.id&&(!f.scope.allowedZoneIds?.length||f.scope.allowedZoneIds.includes(Bt.logicalZoneId??""))&&(Ge.push(Bt),Ze.set(Bt.id,gt));const Je=Wi(St.id,f.scope,ea,Ht,Wt);ft.push(...Je.alarms),ht.push(...Je.orders);const _a=new Set(Ge.map(Bt=>Bt.id));dt.push(...ta.filter(Bt=>Bt.floorId===St.id&&(!f.scope.allowedZoneIds?.length||Bt.actions.every(sa=>_a.has(sa.deviceId)))))}))}if(D!==L)return;H=qt.sort((yt,St)=>yt.title.localeCompare(St.title,"zh-CN",{numeric:!0})),xe=Ze,ve={devices:Ge,zones:de.zones,alarms:ft,workOrders:ht,scenes:dt},Be=ft.filter(yt=>yt.status==="active").length,O()}catch{N=!0}finally{D===L&&(R=N?"partial":"ready",ue())}}function K(){const D=wi.filter(W=>Fe(W.id));let N=!1;return D.map(W=>`
        ${(W.id==="settings"||W.id==="deployment")&&!N?(N=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${W.id}" data-route="${W.id}" aria-current="${r===W.id?"page":"false"}" aria-label="${W.label}" title="${W.label}">
          ${je(W.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${W.label}</span>
          ${W.id==="alarms"&&Be>0?`<span class="pacom-nav-count" title="待处理告警 ${Be} 条">${Be}</span>`:""}
        </a>`).join("")}function ce(){const D=B.trim().toLowerCase(),N=wi.filter(Ze=>Fe(Ze.id)),W=D?N.filter(Ze=>Ze.label.toLowerCase().includes(D)).slice(0,4):N,de=D?ve.devices.filter(Ze=>`${Ze.name} ${Ze.id} ${Ze.category} ${xe.get(Ze.id)??""}`.toLowerCase().includes(D)).slice(0,5):ve.devices.slice(0,3),_e=D?ve.zones.filter(Ze=>Ze.name.toLowerCase().includes(D)).slice(0,3):[],Ne=Fe("alarms")?D?ve.alarms.filter(Ze=>`${Ze.title} ${Ze.message} ${Ze.id}`.toLowerCase().includes(D)).slice(0,4):ve.alarms.filter(Ze=>Ze.status==="active").slice(0,2):[],Ge=Fe("alarms")?D?ve.workOrders.filter(Ze=>`${Ze.title} ${Ze.id}`.toLowerCase().includes(D)).slice(0,3):[]:[],ft=Fe("scenes")?D?ve.scenes.filter(Ze=>`${Ze.name} ${Ze.description}`.toLowerCase().includes(D)).slice(0,3):[]:[],ht=Fe("deployment")?D?H.filter(Ze=>`${Ze.title} ${Ze.category}`.toLowerCase().includes(D)).slice(0,4):H.slice(0,2):[],dt=[];if(D){const Ze=D.split(/\s+/),qt=V.filter(yt=>Ze.every(St=>yt.title.toLowerCase().includes(St))).slice(0,6);qt.length&&dt.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+qt.map(yt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Nt(yt.hash)}"><span>${Nt(yt.title)}</span><span class="pacom-badge pacom-badge--neutral">${yt.category}</span></button>`).join(""))}return de.length&&dt.push(`<div class="pacom-search-group">${D?"设备（首页）":"常用设备直达"}</div>`+de.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ze.floorId)}&amp;device=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.name)}<small class="pacom-row-sub" style="display:block">${Nt(xe.get(Ze.id)??"")}</small></span><span class="pacom-badge ${Ze.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ze.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),_e.length&&dt.push('<div class="pacom-search-group">功能区</div>'+_e.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ze.floorId)}&amp;zone=${encodeURIComponent(Ze.id)}"><span>${Nt(Ze.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Ne.length&&dt.push(`<div class="pacom-search-group">${D?"告警":"待处理告警"}</div>`+Ne.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.title)}</span><span class="pacom-badge pacom-badge--warning">${Ze.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ge.length&&dt.push('<div class="pacom-search-group">运维工单</div>'+Ge.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ft.length&&dt.push('<div class="pacom-search-group">场景</div>'+ft.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Nt(Ze.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ht.length&&dt.push('<div class="pacom-search-group">图纸与工程文档</div>'+ht.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ze.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.title)}</span><span class="pacom-badge pacom-badge--neutral">${Nt(Ze.category)}</span></button>`).join("")),W.length&&dt.push('<div class="pacom-search-group">工作区</div>'+W.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ze.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${je(Ze.icon,14)}${Nt(Ze.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),R!=="ready"&&dt.push(`<div class="pacom-nav-empty" role="status">${R==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),dt.length?dt.join(""):`<div class="pacom-nav-empty">未找到与「${Nt(B)}」匹配的设备、区域、告警、工单或图纸</div>`}function ue(){const D=e.querySelector('[data-role="cmd-body"]');if(!le||!D)return;const N=document.activeElement,W=N&&D.contains(N)?N.dataset.searchHash:void 0;D.innerHTML=ce(),he(D),W&&(D.querySelector(`[data-search-hash="${CSS.escape(W)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function he(D){D.querySelectorAll("[data-search-hash]").forEach(N=>{N.addEventListener("click",()=>{const W=N.dataset.searchHash||"#home";le=!1,B="",F(),b=!1,window.location.hash===W?(r=Si(),ae(!0)):window.location.hash=W})})}function ke(){le=!1,F();const D=k.matches&&!b?"mobile-menu-btn":"open-cmd";(ye?.isConnected?ye:e.querySelector(`[data-role="${D}"]`))?.focus(),ye=null}function P(){const D=document.activeElement;ye=D instanceof HTMLElement&&D!==document.body?D:null,S=!1,C(),le=!0,F()}function F(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!le)return;const D=document.createElement("div");D.className="pacom-cmd-scrim",D.dataset.role="cmd-scrim",D.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${je("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Nt(B)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ce()}
        </div>
      </div>
    `,e.appendChild(D),D.addEventListener("click",de=>{de.target===D&&ke()});const N=D.querySelector('[data-role="cmd-input"]'),W=D.querySelector('[data-role="cmd-body"]');W&&he(W),D.addEventListener("keydown",de=>{if(de.isComposing||de.keyCode===229)return;const _e=Array.from(D.querySelectorAll("[data-search-hash]")),Ne=_e.indexOf(document.activeElement);if(_e.length&&(de.key==="ArrowDown"||de.key==="ArrowUp"))de.preventDefault(),_e[de.key==="ArrowDown"?(Ne+1)%_e.length:Ne<=0?_e.length-1:Ne-1]?.focus();else if(de.key==="Tab"){const Ge=_e.at(-1)??N;de.shiftKey&&document.activeElement===N?(de.preventDefault(),Ge?.focus()):!de.shiftKey&&document.activeElement===Ge&&(de.preventDefault(),N?.focus())}}),N?.focus(),N?.addEventListener("input",de=>{B=de.currentTarget.value,ue()})}function ne(){return!z()&&f.role==="org_admin"&&!!i.createOrganization}function Se(){if(!S)return"";const D=f.displayName.slice(0,1)||"U",N=ne();return`
      <div class="pacom-org-popover ${c?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${v?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Nt(v)}</div>`:""}
        ${U.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':U.map(W=>{const de=W.id===se;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${de}" data-pop-org="${Nt(W.id)}" ${m?"disabled":""}>
                    ${Te(W)}
                    <span class="pacom-pop-text">
                      <b>${Nt(W.name)}</b>
                      <small>${W.projectCount>0?`${W.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${de?je("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${N?w?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${m?"disabled":""}>创建</button>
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
          <span class="pacom-pop-avatar" aria-hidden="true">${Nt(D)}</span>
          <span class="pacom-pop-text">
            <b>${Nt(f.displayName)}</b>
            <small>${Nt(f.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${je("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let Ae=null,Xe=0,A=null;function J(){const D=e.querySelector(".pacom-skip-to-content");D&&(D.hidden=!A);const N=k.matches&&A?e.querySelector(".pacom-mobile-bar"):A;l?.(N)}function Q(D){D.target instanceof HTMLElement&&(A=D.target,J())}function me(){Xe++,A=null,J(),Ae?.(),Ae=null}async function oe(D){me(),r!=="deployment"&&$.clear();const N=Xe,W=new Proxy(i,{get(_e,Ne){const Ge=Reflect.get(_e,Ne);if(typeof Ge!="function")return Ge;const ft=()=>{if(N!==Xe)throw new DOMException("工作区已关闭","AbortError")};return(...ht)=>{ft();const dt=Ge.apply(_e,ht);return dt instanceof Promise?dt.then(Ze=>(ft(),Ze)):dt}}}),de=_e=>{N===Xe?Ae=_e??null:_e?.()};Pe(),document.title=`${Aa[r]} ｜ PACOM Station`;try{switch(r){case"home":de(await Yp(D,W,f));return;case"analysis":await $d(D,W,f);return;case"alarms":await rd(D,W,f);return;case"scenes":de(await ou(D,W,f));return;case"settings":await iu(D,W,f);return;case"deployment":de(await Hp(D,W,f,Ce().name,_e=>{N!==Xe||u||M||(f=_e,s?.(_e),O(),Le())},$));return;case"account":await ad(D,W,f,_e=>{N===Xe&&(f=_e,s?.(_e),O(),C())},be);return}}catch(_e){if(N===Xe)throw _e}}async function be(){S=!1,b=!1,le=!1,xl(),I();try{await i.logout()}finally{window.location.hash="#login",n()}}function O(){const D=e.querySelector('[data-role="nav-list"]');if(!D)return;const N=document.activeElement,W=N instanceof HTMLElement&&D.contains(N)?N.dataset.route:void 0;D.innerHTML=K(),W&&D.querySelector(`[data-route="${CSS.escape(W)}"]`)?.focus({preventScroll:!0})}function C(){e.querySelector('[data-role="org-popover"]')?.remove();const D=e.querySelector('[data-role="org-menu-btn"]');if(D&&D.setAttribute("aria-expanded",String(S)),!S)return;const N=document.createElement("div");N.innerHTML=Se().trim();const W=N.firstElementChild;W&&(e.appendChild(W),_())}async function re(D){if(!i.switchOrganization||m)return;m=!0,v="";const N=nn();let W=!1;M=!0,$.clear(),s?.(null),L++,me(),p(),S=!1,le=!1,Be=0,H=[],V=[],xe.clear(),ve={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},xl();const de=(Ne,Ge=!1)=>{u||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Nt(Ne)}</p>${Ge?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void _e()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void be()))},_e=async()=>{de("正在确认机构和访问范围…");try{const Ne=await i.getSession();if(u)return;if(!Ne){I(),window.location.hash="#login",n();return}if(W&&(Ne.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==D)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ge,ft]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(u)return;f=Ne,s?.(Ne),U=ft??Y(Ge.projects.length),se=Ne.orgId??i.getActiveOrganizationId?.()??"",$a({level:"all-projects"}),M=!1,m=!1,b=!1,w=!1,r="home",history.replaceState(null,"","#home"),await ae(!0),Le()}catch(Ne){de(Ne instanceof Error?Ne.message:"机构权限加载失败。",!0)}};de("正在切换机构…");try{await i.switchOrganization(D),W=!0,u||await _e()}catch(Ne){if(u)return;typeof Ne=="object"&&Ne!==null&&"status"in Ne&&Ne.status===403?(M=!1,m=!1,S=!0,v=Ne instanceof Error?Ne.message:"无权切换机构",s?.(f),$a(N),await ae(!0),Le()):de(Ne instanceof Error?Ne.message:"未能确认机构切换结果。",!0)}}function _(){e.querySelectorAll("[data-pop-org]").forEach(D=>{D.addEventListener("click",()=>{const N=D.dataset.popOrg;if(N){if(N===se){S=!1,v="",C();return}re(N)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",D=>{D.stopPropagation(),v="",w=!w,C(),w&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async D=>{if(D.preventDefault(),!ne()||!i.createOrganization||m)return;const N=new FormData(D.currentTarget),W=String(N.get("orgName")??"").trim();if(!W)return;m=!0,v="",C();let de;try{de=await i.createOrganization(W)}catch(_e){m=!1,v=_e instanceof Error&&_e.message.trim()?_e.message.trim():"新建机构失败，请稍后重试。",C();return}m=!1,await re(de.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(D=>{D.addEventListener("click",()=>{S=!1,w=!1,b=!1,r="account",window.location.hash==="#account"?ae(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{be()})}async function ae(D){if(M||u)return;const N=e.querySelector('[data-role="main-stage"]');if(!D&&N){const de=e.querySelector(".pacom-nav-rail");de&&(de.classList.toggle("is-collapsed",c&&!k.matches),de.classList.toggle("is-mobile-open",b),de.inert=k.matches&&!b);const _e=e.querySelector('[data-role="mobile-scrim"]');_e&&_e.classList.toggle("is-open",b),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(b)),C();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${r}-content" hidden>跳至${r==="deployment"?"部署":Aa[r]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${b}" aria-label="打开导航菜单">
            ${je("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Aa[r]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Nt(f.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${b?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${c&&!k.matches?"is-collapsed":""} ${b?"is-mobile-open":""}" aria-label="主导航" ${k.matches&&!b?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${lu}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${c?"展开侧栏":"收起侧栏"}" aria-label="${c?"展开侧栏":"收起侧栏"}">
              ${je("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${h}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${je("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${h}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${K()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${r==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${S}" aria-label="${Nt(Ce().name)}，机构与账户" title="${Nt(Ce().name)} ｜ ${Nt(f.displayName)}">
              ${Te(Ce())}
              <span class="pacom-org-name">${Nt(Ce().name)}</span>
              ${je("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{c=!c,S=!1,oa.persistent.setItem(ur,c?"1":"0");const de=e.querySelector(".pacom-nav-rail"),_e=e.querySelector('[data-role="toggle-sidebar"]');de&&de.classList.toggle("is-collapsed",c),_e&&(_e.title=c?"展开侧栏":"收起侧栏",_e.setAttribute("aria-label",_e.title),_e.innerHTML=je("panel-left",16)),C()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",P),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{b=!b,ae(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{b=!1,S=!1,ae(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",de=>{de.stopPropagation(),S=!S,S||(v=""),C()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",de=>{if(de.button!==0||de.ctrlKey||de.metaKey||de.shiftKey||de.altKey)return;const _e=de.target instanceof Element?de.target.closest("a[data-route]"):null;_e?.dataset.route===r&&(b&&_e.hash!==window.location.hash||(de.preventDefault(),b&&(b=!1,ae(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",de=>{de.preventDefault(),b&&(b=!1,ae(!1));const _e=e.querySelector(".pacom-workspace-content");_e&&(_e.scrollTop=0,_e.focus())}),C(),F();const W=e.querySelector('[data-role="main-stage"]');W&&await oe(W)}const De=D=>{const N=D.target;S&&!N?.closest('[data-role="org-popover"]')&&!N?.closest('[data-role="org-menu-btn"]')&&(S=!1,v="",C())},it=D=>{if(D.isComposing||D.keyCode===229||M||u)return;const N=(D.metaKey||D.ctrlKey)&&D.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){N&&D.preventDefault();return}if(N){D.preventDefault(),le?ke():P();return}D.key==="Escape"&&(le?(D.preventDefault(),D.stopImmediatePropagation(),ke()):S?(D.preventDefault(),D.stopImmediatePropagation(),S=!1,v="",C(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):b&&(D.preventDefault(),D.stopImmediatePropagation(),b=!1,ae(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Ke=()=>{if(M||u)return;p(),r=Si(),S=!1,b=!1,le=!1,ae(!0),Le()},at=()=>{b=!1,J(),ae(!1)};function I(){u=!0,$.clear(),L++,me(),p(),e.removeEventListener("pacom-workspace-header",Q),document.removeEventListener("click",De),document.removeEventListener("keydown",it,!0),k.removeEventListener("change",at),window.removeEventListener("hashchange",Ke),Dn.get(e)===I&&Dn.delete(e)}Dn.set(e,I),e.addEventListener("pacom-workspace-header",Q),document.addEventListener("click",De),document.addEventListener("keydown",it,!0),k.addEventListener("change",at),window.addEventListener("hashchange",Ke),await ae(!0),Le()}const Ya=["password","sms"];function xi(e){return/^[^\s@]+@[^\s@]+$/.test(zt(e))}function ki(e){const t=Us(e);return t==="cn"||t==="phone"}const Fo=new WeakMap;function fu(e){Fo.get(e)?.()}function gu(e,t,a,n){Fo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),p=s.has("password-email"),f=p&&!l&&!i,$=l&&!p&&!i,r=Rc(s),c=r??"登录账号",h=typeof a=="function"?void 0:a.reconnect;let k=!1,b=!1;const S=(n?.prefillAccount??"").trim();let w=f&&!xi(S)?"":S,v="",m=ki(S)?S:"",M="",u=!1,Y=(n?.notice??"").trim(),z={},U="",se=!1,B="",le=0,ye=null,Be=0,ve=null,Fe=1,Pe="",Ce="",Te="",qe="",L=!1,R=!1,H={},V="",xe=0,Le=null,K=0,ce=null,ue=null,he=null,ke=null,P=!1;const F=Ji(e);function ne(N){N.key==="Escape"&&ve&&(N.preventDefault(),ae())}function Se(){le=0,ye!==null&&(window.clearInterval(ye),ye=null)}function Ae(){xe=0,Le!==null&&(window.clearInterval(Le),Le=null)}function Xe(){ue?.(),ue=null,he?.(),he=null}function A(){P=!0,ke?.(),ke=null,Xe(),F.destroy(),Se(),Ae(),document.removeEventListener("keydown",ne),e.classList.remove("bare-login"),Fo.get(e)===A&&Fo.delete(e)}document.addEventListener("keydown",ne),Fo.set(e,A);function J(N=60){Se(),le=N,ye=window.setInterval(()=>{le-=1,le<=0&&Se();const W=e.querySelector('[data-act="send-sms"]');W&&(W.disabled=le>0,W.textContent=le>0?`${le} 秒后重发`:B?"重新获取":"获取验证码")},1e3)}function Q(N=60){Ae(),xe=N,Le=window.setInterval(()=>{xe-=1,xe<=0&&Ae();const W=e.querySelector('[data-act="reset-resend"]');W&&(W.disabled=xe>0||R,W.textContent=xe>0?`${xe} 秒后重发`:"重新获取")},1e3)}function me(N){Y=N.trim();const W=e.querySelector('[data-role="login-notice"]');if(!Y){W?.remove();return}if(W){const _e=W.querySelector("span");_e&&(_e.textContent=Y);return}const de=e.querySelector(".au-h1");de&&de.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${co}<span>${o(Y)}</span></div>`)}function oe(){const N=e.querySelector("#au-login-ferr");if(N)if(U){N.hidden=!1;const W=N.querySelector('[data-role="ferr-text"]');W&&(W.textContent=U)}else N.hidden=!0}function be(N){const W=e.querySelector(`.au-field[data-f="${N}"]`),de=e.querySelector(`#au-${N}`),_e=e.querySelector(`#au-${N}-err`),Ne=z[N]??"";W?.classList.toggle("bad",!!Ne),de?.setAttribute("aria-invalid",Ne?"true":"false"),_e&&(_e.textContent=Ne)}function O(N,W){const de=N.querySelector(`.au-field[data-f="${W}"]`),_e=N.querySelector(`#au-${W}`),Ne=N.querySelector(`#au-${W}-err`),Ge=H[W]??"";de?.classList.toggle("bad",!!Ge),_e?.setAttribute("aria-invalid",Ge?"true":"false"),Ne&&(Ne.textContent=Ge)}function C(N){const W=N.querySelector("#au-rs-ferr");if(W)if(V){W.hidden=!1;const de=W.querySelector('[data-role="rs-ferr-text"]');de&&(de.textContent=V)}else W.hidden=!0}function re(){const N=e.querySelector('form[data-form="login"] fieldset'),W=e.querySelector('form[data-form="login"] button[type="submit"]');N&&(N.disabled=se),W&&(W.disabled=se,W.innerHTML=se?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function _(N,W){F.close(),ce=W??(document.activeElement instanceof HTMLElement?document.activeElement:null),ve=N,Ke(),N==="reset"?e.querySelector(Fe===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ae(N=!0){if(!ve)return;F.close(),ve=null,K+=1,R=!1,Ae(),Xe(),Ke();const W=ce;ce=null,N&&W&&document.contains(W)&&W.focus({preventScroll:!0})}function De(N){const W=N?"au-account-scrim is-no-anim":"au-account-scrim";if(Fe===1){const _e=Pe.trim().length>0&&!R;return`
        <div class="${W}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Uo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":Cs["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${R?"disabled":""}>
                  <div class="au-field ${H.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Pe)}" aria-invalid="${H.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(H.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${V?"":"hidden"}>
                    ${un}
                    <span data-role="rs-ferr-text">${o(V)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${_e?"":"disabled"}>
                ${R?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${W}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Uo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${co}<span>如该账户已注册，验证码已发送至 ${o(Ce)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${R?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${R?"disabled":""}>
                <div class="au-field ${H.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Te)}" aria-invalid="${H.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${xe>0||R?"disabled":""}>
                      ${xe>0?`${xe} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(H.rs_code??"")}</p>
                </div>

                <div class="au-field ${H.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${ro("au-rs-pwd-info","设置新密码说明",Oi)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${L?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(qe)}" aria-invalid="${H.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${L?"隐藏密码":"显示密码"}">
                      ${L?vn:gn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(H.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${V?"":"hidden"}>
                  ${un}
                  <span data-role="rs-ferr-text">${o(V)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${R?"disabled":""}>
              ${R?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function it(N){return ve?ve==="reset"?De(N):ve==="contact"?Gr():"":""}function Ke(){const N=e.querySelector('[data-role="modal-host"]');if(!N)return;const W=N.childElementCount>0;if(Xe(),F.close(),N.innerHTML=it(W),!ve)return;ue=Jr(N.querySelector(".au-account-dlg")),he=Xr(N),N.querySelectorAll('[data-act="close-modal"]').forEach(ft=>{ft.addEventListener("click",()=>ae())}),N.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ft=>{ft.target===ft.currentTarget&&ae()});const de=N.querySelector("#au-rs_id"),_e=N.querySelector('[data-role="reset-submit"]');de?.addEventListener("input",()=>{Pe=de.value,_e&&(_e.disabled=Pe.trim().length===0||R),(H.rs_id||V)&&(delete H.rs_id,V="",O(N,"rs_id"),C(N))}),N.querySelector("#au-reset-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),R)return;H={},V="";const ht=zt(de?.value??Pe);Pe=ht;const dt=Is(ht);if(dt){H.rs_id=dt,O(N,"rs_id"),de?.focus({preventScroll:!0});return}const Ze=++K;R=!0,Ke();try{const qt=await t.sendVerificationCode({target:ht,purpose:"reset"});if(P||ve!=="reset"||Ze!==K)return;R=!1,Ce=qt.maskedTarget||mn(ht),Te="",qe="",H={},V="",Fe=2,Q(qt.cooldownSeconds||60),Ke(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(qt){if(P||ve!=="reset"||Ze!==K)return;R=!1,V=qt instanceof Error?qt.message:"暂时无法发送验证码，请稍后再试。",Ke(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),N.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{R||(K+=1,Ae(),Fe=1,Te="",qe="",H={},V="",Ke(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Ne=N.querySelector("#au-rs_code"),Ge=N.querySelector("#au-rs_pwd");Ne?.addEventListener("input",()=>{Te=Ne.value.replace(/\D/g,"").slice(0,6),Ne.value=Te,(H.rs_code||V)&&(delete H.rs_code,V="",O(N,"rs_code"),C(N))}),Ge?.addEventListener("input",()=>{qe=Ge.value,(H.rs_pwd||V)&&(delete H.rs_pwd,V="",O(N,"rs_pwd"),C(N))}),N.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ft=>{L=!L;const ht=ft.currentTarget;if(Ge){const dt=Ge.selectionStart,Ze=Ge.selectionEnd;Ge.type=L?"text":"password",Ge.focus({preventScroll:!0}),dt!==null&&Ze!==null&&Ge.setSelectionRange(dt,Ze)}ht.setAttribute("aria-label",L?"隐藏密码":"显示密码"),ht.innerHTML=L?vn:gn}),N.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(xe>0||R)return;const ft=zt(Pe),ht=++K,dt=N.querySelector('[data-act="reset-resend"]');dt&&(dt.disabled=!0,dt.textContent="发送中…"),V="",C(N);try{const Ze=await t.sendVerificationCode({target:ft,purpose:"reset"});if(P||ve!=="reset"||Fe!==2||ht!==K)return;Ce=Ze.maskedTarget||mn(ft),Q(Ze.cooldownSeconds||60),dt&&(dt.disabled=!0,dt.textContent=`${xe} 秒后重发`),Ne?.focus({preventScroll:!0})}catch(Ze){if(P||ve!=="reset"||Fe!==2||ht!==K)return;dt&&(dt.disabled=!1,dt.textContent="重新获取"),V=Ze instanceof Error?Ze.message:"暂时无法发送验证码，请稍后再试。",C(N)}}),N.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),R)return;H={},V="",/^\d{6}$/.test(Te.trim())||(H.rs_code="请输入 6 位验证码");const ht=Ni(qe);if(ht&&(H.rs_pwd=ht),O(N,"rs_code"),O(N,"rs_pwd"),C(N),Object.keys(H).length>0){const Ze=Object.keys(H)[0];N.querySelector(`#au-${Ze}`)?.focus({preventScroll:!0});return}const dt=zt(Pe);R=!0,Ke();try{if(await t.confirmPasswordReset({account:dt,verificationCode:Te.trim(),newPassword:qe}),P)return;ae(!1),w=f&&!xi(dt)?"":dt,v="",ki(dt)&&(m=dt),U="",z={},k?I("password",!1):(at(),oe()),me("密码已重置，请使用新密码登录"),e.querySelector(w?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(Ze){if(P||ve!=="reset")return;R=!1,V=Ze instanceof Error?Ze.message:"验证码不正确或已过期，请检查后重试。",Ke(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function at(){F.close();const N=`
      <span data-role="login-novcode-wrap" ${B?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,W=k?`
        <div class="au-field ${z.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(m)}" aria-invalid="${z.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${le>0?"disabled":""}>
              ${le>0?`${le} 秒后重发`:B?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(z.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!h?Cs["sms-login"]:B?`验证码已发送至 ${o(B)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${z.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${c}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${f?"email":$?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(w)}" aria-invalid="${z.id?"true":"false"}" />
          </div>
          ${r?"":`<p class="au-hint" role="status">${Pc}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(z.id??"")}</p>
        </div>
      `,de=k?`
        <div class="au-field ${z.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${N}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(M)}" aria-invalid="${z.scode?"true":"false"}" />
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
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${b?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(v)}" aria-invalid="${z.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${b?"隐藏密码":"显示密码"}">
              ${b?vn:gn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(z.pwd??"")}</p>
        </div>
      `,_e=e.querySelector('[data-role="fields-host"]');if(_e){if(_e.setAttribute("aria-labelledby",k?"au-tab-sms":"au-tab-password"),_e.innerHTML=`${W}${de}`,h){_e.querySelectorAll("input").forEach(Ne=>{Ne.readOnly=!0}),_e.querySelectorAll("button").forEach(Ne=>{Ne.disabled=!0});return}D(_e)}}function I(N,W=!1){const de=N==="sms";k===de||se||(de&&!m.trim()&&ki(w)?m=w.trim():!de&&l&&!w.trim()&&m.trim()&&(w=m.trim()),k=de,z={},U="",e.querySelectorAll('[data-act="switch-mode"]').forEach(_e=>{const Ne=_e.dataset.mode===N;_e.setAttribute("aria-selected",String(Ne)),_e.tabIndex=Ne?0:-1,Ne&&W&&_e.focus({preventScroll:!0})}),vo(e),at(),oe(),W||(k?B?e.querySelector("#au-scode")?.focus({preventScroll:!0}):m.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(w.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function D(N){const W=N.querySelector("#au-id"),de=N.querySelector("#au-pwd"),_e=N.querySelector("#au-sphone"),Ne=N.querySelector("#au-scode");W?.addEventListener("input",()=>{w=W.value,(z.id||U)&&(delete z.id,U="",be("id"),oe())}),de?.addEventListener("input",()=>{v=de.value,(z.pwd||U)&&(delete z.pwd,U="",be("pwd"),oe())}),_e?.addEventListener("input",()=>{if(m=_e.value,Be+=1,B||le>0){B="",Se();const Ge=N.querySelector("#au-sphone-hint");Ge&&(Ge.textContent="");const ft=N.querySelector('[data-role="login-novcode-wrap"]');ft&&(ft.hidden=!0),F.close();const ht=N.querySelector('[data-act="send-sms"]');ht&&(ht.disabled=!1,ht.textContent="获取验证码")}(z.sphone||U)&&(delete z.sphone,U="",be("sphone"),oe())}),Ne?.addEventListener("input",()=>{M=Ne.value.replace(/\D/g,"").slice(0,6),Ne.value=M,(z.scode||U)&&(delete z.scode,U="",be("scode"),oe())}),N.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ge=>{b=!b;const ft=Ge.currentTarget,ht=N.querySelector("#au-pwd");if(ht){const dt=ht.selectionStart,Ze=ht.selectionEnd;ht.type=b?"text":"password",ht.focus({preventScroll:!0}),dt!==null&&Ze!==null&&ht.setSelectionRange(dt,Ze)}ft.setAttribute("aria-label",b?"隐藏密码":"显示密码"),ft.innerHTML=b?vn:gn}),N.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ge=Ja(m);if(Ge){z={...z,sphone:Ge},be("sphone"),N.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete z.sphone,be("sphone");const ft=zt(m),ht=++Be,dt=N.querySelector('[data-act="send-sms"]');dt&&(dt.disabled=!0,dt.textContent="发送中…");try{const Ze=await t.sendVerificationCode({target:ft,purpose:"login"});if(P||ht!==Be||zt(m)!==ft)return;B=Ze.maskedTarget||mn(ft);const qt=N.querySelector("#au-sphone-hint");qt&&(qt.textContent=`验证码已发送至 ${B}`);const yt=N.querySelector('[data-role="login-novcode-wrap"]');yt&&(yt.hidden=!1),J(Ze.cooldownSeconds||60),dt&&(dt.disabled=!0,dt.textContent=`${le} 秒后重发`),N.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(Ze){if(P||ht!==Be||zt(m)!==ft)return;dt&&(dt.disabled=!1,dt.textContent=B?"重新获取":"获取验证码"),U=Ze instanceof Error?Ze.message:"暂时无法发送验证码，请稍后再试。",oe()}}),N.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ge=>{Fe=1,Pe=(k?m:w).trim(),Ce="",Te="",qe="",L=!1,R=!1,H={},V="",Ae(),_("reset",Ge.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Ur}</div>
            <h1 class="au-h1">登录</h1>
            ${h?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${co}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${Y?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${co}<span>${o(Y)}</span></div>`:""}
            <div class="au-mode-seg" role="tablist" aria-label="登录方式" data-role="mode-seg">
              <button type="button" role="tab" aria-selected="true" tabindex="0" class="au-mode-tab" data-act="switch-mode" data-mode="password" id="au-tab-password" aria-controls="au-login-panel">密码登录</button>
              <button type="button" role="tab" aria-selected="false" tabindex="-1" class="au-mode-tab" data-act="switch-mode" data-mode="sms" id="au-tab-sms" aria-controls="au-login-panel">短信登录</button>
            </div>
            <form data-form="login" novalidate>
              <fieldset>
                <div data-role="fields-host" role="tabpanel" id="au-login-panel" aria-labelledby="au-tab-password"></div>
                <div class="au-ferr" id="au-login-ferr" role="alert" hidden>
                  ${un}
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
        ${Zr()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,h&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",h,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",N=>{u=N.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async N=>{if(N.preventDefault(),!(se||typeof a!="function")){if(z={},U="",k){const W=Ja(m);W&&(z.sphone=W),/^\d{6}$/.test(M.trim())||(z.scode="请输入 6 位验证码"),be("sphone"),be("scode")}else{if(!w.trim())z.id="请输入"+c;else if(f&&!xi(w))z.id="请输入有效的电子邮箱";else if($){const W=Ja(w);W&&(z.id=W)}v||(z.pwd="请输入密码"),be("id"),be("pwd")}if(oe(),Object.keys(z).length>0){const W=Object.keys(z)[0];e.querySelector(`#au-${W}`)?.focus({preventScroll:!0});return}se=!0,re();try{const W=await t.login({method:k?"sms":"password",account:zt(k?m:w),...k?{smsCode:M.trim()}:{password:v},rememberMe:u});if(P)return;A(),a(W)}catch(W){if(P)return;se=!1,U=W instanceof Error?W.message:k?"验证码不正确或已过期":"账户或密码不正确",re(),oe()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{h||(n?.onOpenRegister?(A(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(N=>{N.addEventListener("click",()=>{const W=N.dataset.mode;W&&I(W,!1)}),N.addEventListener("keydown",W=>{const de=k?"sms":"password",_e=Ya.indexOf(de);W.key==="ArrowRight"?(W.preventDefault(),I(Ya[(_e+1)%Ya.length],!0)):W.key==="ArrowLeft"?(W.preventDefault(),I(Ya[(_e-1+Ya.length)%Ya.length],!0)):W.key==="Home"?(W.preventDefault(),I(Ya[0],!0)):W.key==="End"&&(W.preventDefault(),I(Ya[Ya.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",N=>{_("contact",N.currentTarget)}),at(),vo(e),ke=Yr(e),w.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Ii="请阅读并同意《隐私保护声明》和《使用条款》。",Xa=["join","apply"],Mn=1e3,so=50,Ss=60,mr=110,_o=new WeakMap;function ru(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(Co,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function vu(e){_o.get(e)?.()}function bu(e,t,a){_o.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,p=null,f=null,$=null,r=a.initialJoinReceipt??null,c=a.initialApplyReceipt??null,h="",k=!1,b=null;const S=(a.inviteToken??"").trim(),w=!!(a.isInviteRoute||S),v=a.currentSession??null;let m=!1,M=null,u=null,Y="",z="",U="",se="",B=0,le=null,ye=0,Be="",ve=!1,Fe=!1,Pe=Pl(a.prefillCode??""),Ce="",Te=!1,qe=0,L="",R="",H="",V="",xe="",Le=!1,K=!1,ce="",ue=0,he=null,ke=0,P="",F="",ne="",Se="",Ae="",Xe="",A="",J="",Q="",me=!1,oe="",be=0,O=null,C=0,re=null,_={},ae="",De=!1;const it=Ji(e);function Ke(y){y.key==="Escape"&&l&&(y.preventDefault(),dt())}function at(){ue=0,he!==null&&(window.clearInterval(he),he=null)}function I(){be=0,O!==null&&(window.clearInterval(O),O=null)}function D(){B=0,le!==null&&(window.clearInterval(le),le=null)}function N(){f?.(),f=null,$?.(),$=null}function W(){n=!0,b?.(),b=null,N(),it.destroy(),at(),I(),D(),re!==null&&(window.clearTimeout(re),re=null),document.removeEventListener("keydown",Ke),e.classList.remove("bare-login"),_o.get(e)===W&&_o.delete(e)}document.addEventListener("keydown",Ke),_o.set(e,W);function de(y){at(),ue=y,he=window.setInterval(()=>{ue-=1,ue<=0&&at();const E=e.querySelector('[data-act="jn-send-code"]');E&&(E.disabled=ue>0,E.textContent=ue>0?`${ue} 秒后重发`:ce?"重新获取":"获取验证码")},1e3)}function _e(y){I(),be=y,O=window.setInterval(()=>{be-=1,be<=0&&I();const E=e.querySelector('[data-act="ap-send-code"]');E&&(E.disabled=be>0,E.textContent=be>0?`${be} 秒后重发`:oe?"重新获取":"获取验证码")},1e3)}function Ne(){const y=e.querySelector("#au-reg-ferr");if(y)if(ae){y.hidden=!1;const E=y.querySelector('[data-role="ferr-text"]');E&&(E.textContent=ae)}else y.hidden=!0}function Ge(y){const E=e.querySelector(`.au-field[data-f="${y}"]`),Z=e.querySelector(`#au-${y}`),te=e.querySelector(`#au-${y}-err`),pe=_[y]??"";E?.classList.toggle("bad",!!pe),Z?.setAttribute("aria-invalid",pe?"true":"false"),te&&(te.textContent=pe)}function ft(y,E){const Z=e.querySelector("form[data-reg-form] fieldset"),te=e.querySelector('form[data-reg-form] button[type="submit"]');Z&&(Z.disabled=De),te&&(te.disabled=De,te.innerHTML=De?`<span class="au-spinner" aria-hidden="true"></span><span>${o(y)}</span>`:`<span>${o(E)}</span>`)}function ht(y,E){it.close(),i=E??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=y,yt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function dt(){if(!l)return;l=null,p=null,N(),yt();const y=i;i=null,y&&document.contains(y)&&y.focus({preventScroll:!0})}function Ze(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Uo}</button>
          </div>
          <div class="db">
            <p class="au-dlead" style="margin-bottom:0;">
              发送验证码前，请先阅读并同意 PACOM
              ${Rl()}。
            </p>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="button" class="au-dlg-btn au-dlg-btn--primary" data-act="consent-confirm">同意并发送</button>
          </div>
        </section>
      </div>
    `}function qt(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Uo}</button>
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
    `}function yt(){const y=e.querySelector('[data-role="modal-host"]');if(y){if(N(),!l){y.innerHTML="";return}y.innerHTML=l==="contact"?Gr():l==="withdraw_confirm"?qt():Ze(),f=Jr(y.querySelector(".au-account-dlg")),$=Xr(y),y.querySelectorAll('[data-act="close-modal"]').forEach(E=>{E.addEventListener("click",()=>dt())}),y.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",E=>{E.target===E.currentTarget&&dt()}),y.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const E=p;p=null,l=null,N(),yt(),E?.()}),y.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!r||!t.withdrawJoinApplication||k)){l=null,N(),yt(),k=!0,ae="",ge();try{if(await t.withdrawJoinApplication(r.requestId,r.withdrawToken),n)return;k=!1,r=null,V="",ce="",ke+=1,at(),h="申请已撤回，修改信息并重新验证后即可再次提交。",ge()}catch(E){if(n)return;k=!1,ae=E instanceof Error?E.message:"暂时无法撤回申请，请稍后再试。",ge()}}})}}function St(y,E,Z,te){return`
      <div class="au-field au-consent-field ${_[te]?"bad":""}" data-f="${te}">
        <div class="au-check au-consent-row">
          <input id="${y}" type="checkbox" name="${E}" aria-labelledby="${y}-text" aria-describedby="au-${te}-err" ${Z?"checked":""} aria-invalid="${_[te]?"true":"false"}" />
          <span class="au-consent-text" id="${y}-text">
            <label class="au-consent-label" for="${y}">我已阅读并同意 PACOM </label>${Rl()}
          </span>
        </div>
        <p class="au-err" id="au-${te}-err" aria-live="polite">${o(_[te]??"")}</p>
      </div>
    `}async function ea(y){const E=y.replace(/\D/g,"");if(E.length!==9){Ce="",Te=!1,Ht();return}const Z=++qe;Te=!0,Ce="",Ht();try{const te=await t.resolveInviteCode(E);if(n||Z!==qe)return;Te=!1,te.valid&&te.organizationName?(Ce=te.organizationName,delete _.jn_code):(Ce="",_.jn_code=te.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ge("jn_code"),Ht()}catch(te){if(n||Z!==qe)return;Te=!1,Ce="",_.jn_code=te instanceof Error?te.message:"暂时无法核验邀请码，请稍后再试。",Ge("jn_code"),Ht()}}function Ht(){const y=e.querySelector('[data-role="jn-code-match"]'),E=e.querySelector('[data-role="jn-nocode-wrap"]');y&&(Ce?(y.hidden=!1,y.innerHTML=`${Ml}<span>目标机构：${o(Ce)}</span>`):(y.hidden=!0,y.innerHTML="")),E&&(E.hidden=!!Ce)}function Wt(){const y=`
      <span data-role="jn-nocode-wrap" ${Ce?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,E=`
      <span data-role="jn-novcode-wrap" ${ce?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${h?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${co}<span>${o(h)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${De?"disabled":""}>
          <div class="au-field ${_.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${y}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Pe)}" aria-invalid="${_.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${Ce?"":"hidden"}>
              ${Ce?`${Ml}<span>目标机构：${o(Ce)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(_.jn_code??"")}</p>
          </div>

          <div class="au-field ${_.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(L)}" aria-invalid="${_.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(_.jn_name??"")}</p>
          </div>

          <div class="au-field ${_.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(R)}" aria-invalid="${_.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(_.jn_dept??"")}</p>
          </div>

          <div class="au-field ${_.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(H)}" aria-invalid="${_.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${ue>0?"disabled":""}>
                ${ue>0?`${ue} 秒后重发`:ce?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(_.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${ce?`验证码已发送至 ${o(ce)}`:""}</p>
          </div>

          <div class="au-field ${_.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${E}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(V)}" aria-invalid="${_.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(_.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${_.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${ro("au-jn-pwd-info","设置密码说明",Oi)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${Le?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(xe)}" aria-invalid="${_.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${Le?"隐藏密码":"显示密码"}">
                ${Le?vn:gn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(_.jn_pwd??"")}</p>
          </div>

          ${St("au-jn_consent","jn_consent",K,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
            ${un}
            <span data-role="ferr-text">${o(ae)}</span>
          </div>

          <button type="submit" class="au-primary" ${De?"disabled":""}>
            ${De?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function ta(){const y=Dl(F),E=za(Q),Z=E>=Mn*.8?`${E} / ${Mn}`:"",te=`
      <span data-role="ap-novcode-wrap" ${oe?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${De?"disabled":""}>
          <div class="au-field ${_.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${ro("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(P)}" aria-invalid="${_.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(_.ap_org??"")}</p>
          </div>

          <div class="au-field ${_.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${F?"":"is-placeholder"}" aria-label="省份" aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${F?"":"selected"}>省份</option>
                  ${Wr.map(([pe])=>`<option value="${o(pe)}" ${F===pe?"selected":""}>${o(pe)}</option>`).join("")}
                </select>
                ${Fl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${ne?"":"is-placeholder"}" aria-label="城市" ${F?"":"disabled"} aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${ne?"":"selected"}>城市</option>
                  ${y.map(pe=>`<option value="${o(pe)}" ${ne===pe?"selected":""}>${o(pe)}</option>`).join("")}
                </select>
                ${Fl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(_.ap_region??"")}</p>
          </div>

          <div class="au-field ${_.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(Se)}" aria-invalid="${_.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(_.ap_name??"")}</p>
          </div>

          <div class="au-field ${_.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(Ae)}" aria-invalid="${_.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(_.ap_dept??"")}</p>
          </div>

          <div class="au-field ${_.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${ro("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Xe)}" aria-invalid="${_.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(_.ap_email??"")}</p>
          </div>

          <div class="au-field ${_.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(A)}" aria-invalid="${_.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${be>0?"disabled":""}>
                ${be>0?`${be} 秒后重发`:oe?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(_.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${oe?`验证码已发送至 ${o(oe)}`:""}</p>
          </div>

          <div class="au-field ${_.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${te}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(J)}" aria-invalid="${_.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(_.ap_sms??"")}</p>
          </div>

          <div class="au-field ${_.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${_.ap_overview?"true":"false"}">${o(Q)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(_.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${Z?"":"hidden"}>${o(Z)}</p>
          </div>

          ${St("au-ap_consent","ap_consent",me,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
            ${un}
            <span data-role="ferr-text">${o(ae)}</span>
          </div>

          <button type="submit" class="au-primary" ${De?"disabled":""}>
            ${De?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function nt(){const y=Is(H);if(y){_.jn_account=y,Ge("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete _.jn_account,Ge("jn_account");const E=zt(H),Z=++ke,te=e.querySelector('[data-act="jn-send-code"]');te&&(te.disabled=!0,te.textContent="发送中…");try{const pe=await t.sendVerificationCode({target:E,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||Z!==ke||zt(H)!==E)return;ce=pe.maskedTarget||mn(E);const ze=e.querySelector("#au-jn_account-hint");ze&&(ze.textContent=`验证码已发送至 ${ce}`);const Ve=e.querySelector('[data-role="jn-novcode-wrap"]');Ve&&(Ve.hidden=!1),de(pe.cooldownSeconds||60),te&&(te.disabled=!0,te.textContent=`${ue} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(pe){if(n||Z!==ke||zt(H)!==E)return;te&&(te.disabled=!1,te.textContent=ce?"重新获取":"获取验证码"),ae=pe instanceof Error?pe.message:"暂时无法发送验证码，请稍后再试。",Ne()}}async function gt(){const y=Ja(A);if(y){_.ap_phone=y,Ge("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete _.ap_phone,Ge("ap_phone");const E=zt(A),Z=++C,te=e.querySelector('[data-act="ap-send-code"]');te&&(te.disabled=!0,te.textContent="发送中…");try{const pe=await t.sendVerificationCode({target:E,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||Z!==C||zt(A)!==E)return;oe=pe.maskedTarget||mn(E);const ze=e.querySelector("#au-ap_phone-hint");ze&&(ze.textContent=`验证码已发送至 ${oe}`);const Ve=e.querySelector('[data-role="ap-novcode-wrap"]');Ve&&(Ve.hidden=!1),_e(pe.cooldownSeconds||60),te&&(te.disabled=!0,te.textContent=`${be} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(pe){if(n||Z!==C||zt(A)!==E)return;te&&(te.disabled=!1,te.textContent=oe?"重新获取":"获取验证码"),ae=pe instanceof Error?pe.message:"暂时无法发送验证码，请稍后再试。",Ne()}}function Je(y){const E=y.querySelector("#au-jn_code"),Z=y.querySelector("#au-jn_name"),te=y.querySelector("#au-jn_dept"),pe=y.querySelector("#au-jn_account"),ze=y.querySelector("#au-jn_vcode"),Ve=y.querySelector("#au-jn_pwd"),ot=y.querySelector("#au-jn_consent");E?.addEventListener("input",()=>{Pe=Pl(E.value),E.value=Pe,(_.jn_code||ae)&&(delete _.jn_code,ae="",Ge("jn_code"),Ne()),ea(Pe)}),Z?.addEventListener("input",()=>{L=Z.value,(_.jn_name||ae)&&(delete _.jn_name,ae="",Ge("jn_name"),Ne())}),te?.addEventListener("input",()=>{R=te.value,_.jn_dept&&(delete _.jn_dept,Ge("jn_dept"))}),pe?.addEventListener("input",()=>{if(H=pe.value,ke+=1,ce||ue>0){ce="",at();const ut=y.querySelector("#au-jn_account-hint");ut&&(ut.textContent="");const st=y.querySelector('[data-role="jn-novcode-wrap"]');st&&(st.hidden=!0),it.close();const $e=y.querySelector('[data-act="jn-send-code"]');$e&&($e.disabled=!1,$e.textContent="获取验证码")}(_.jn_account||ae)&&(delete _.jn_account,ae="",Ge("jn_account"),Ne())}),ze?.addEventListener("input",()=>{V=ze.value.replace(/\D/g,"").slice(0,6),ze.value=V,(_.jn_vcode||ae)&&(delete _.jn_vcode,ae="",Ge("jn_vcode"),Ne())}),Ve?.addEventListener("input",()=>{xe=Ve.value,(_.jn_pwd||ae)&&(delete _.jn_pwd,ae="",Ge("jn_pwd"),Ne())}),ot?.addEventListener("change",()=>{K=ot.checked,K&&_.jn_consent&&(delete _.jn_consent,Ge("jn_consent"))}),y.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",ut=>{Le=!Le;const st=ut.currentTarget;if(Ve){const $e=Ve.selectionStart,rt=Ve.selectionEnd;Ve.type=Le?"text":"password",Ve.focus({preventScroll:!0}),$e!==null&&rt!==null&&Ve.setSelectionRange($e,rt)}st.setAttribute("aria-label",Le?"隐藏密码":"显示密码"),st.innerHTML=Le?vn:gn}),y.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",ut=>{const st=Is(H);if(st){_.jn_account=st,Ge("jn_account"),pe?.focus({preventScroll:!0});return}if(!K){p=()=>{K=!0,ot&&(ot.checked=!0),delete _.jn_consent,Ge("jn_consent"),nt()},ht("consent_ask",ut.currentTarget);return}nt()}),y.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async ut=>{if(ut.preventDefault(),De)return;_={},ae="",h&&(h="",y.querySelector('[data-role="jn-form-notice"]')?.remove());const st=Pe.replace(/\D/g,"");if(st.length!==9)_.jn_code="请输入 9 位机构邀请码";else if(!Ce){const et=++qe;Te=!0;try{const jt=await t.resolveInviteCode(st);if(n||et!==qe)return;Te=!1,jt.valid&&jt.organizationName?(Ce=jt.organizationName,Ht()):_.jn_code=jt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(jt){if(n||et!==qe)return;Te=!1,_.jn_code=jt instanceof Error?jt.message:"暂时无法核验邀请码，请稍后再试。"}}L.trim()?za(L.trim())>so&&(_.jn_name=`姓名不超过 ${so} 个字`):_.jn_name="请输入姓名",za(R.trim())>Ss&&(_.jn_dept=`部门 / 职务不超过 ${Ss} 个字`);const $e=Is(H);$e&&(_.jn_account=$e),/^\d{6}$/.test(V.trim())||(_.jn_vcode="请输入 6 位验证码");const rt=Ni(xe);rt&&(_.jn_pwd=rt),K||(_.jn_consent=Ii);for(const et of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ge(et);if(Ne(),Object.keys(_).length>0){const et=Object.keys(_)[0];y.querySelector(`#au-${et}`)?.focus({preventScroll:!0});return}De=!0,ft("正在提交…","注册并申请加入");try{if(r=await t.registerAndJoin({inviteCode:st,displayName:L.trim(),departmentTitle:R.trim()||void 0,account:zt(H),verificationCode:V.trim(),password:xe,consentAcceptedAt:new Date().toISOString()}),n)return;De=!1,ge()}catch(et){if(n)return;De=!1,ae=et instanceof Error?et.message:"暂时无法提交申请，请稍后再试。",ft("正在提交…","注册并申请加入"),Ne()}})}function _a(y){Kr(y);const E=y.querySelector("#au-ap_org"),Z=y.querySelector("#au-ap_prov"),te=y.querySelector("#au-ap_city"),pe=y.querySelector("#au-ap_name"),ze=y.querySelector("#au-ap_dept"),Ve=y.querySelector("#au-ap_email"),ot=y.querySelector("#au-ap_phone"),ut=y.querySelector("#au-ap_sms"),st=y.querySelector("#au-ap_overview"),$e=y.querySelector("#au-ap_overview-count"),rt=y.querySelector("#au-ap_consent");E?.addEventListener("input",()=>{P=E.value,(_.ap_org||ae)&&(delete _.ap_org,ae="",Ge("ap_org"),Ne())}),Z?.addEventListener("change",()=>{F=Z.value,Z.classList.toggle("is-placeholder",!F);const et=Dl(F);ne=et.length===1?et[0]:"",te&&(te.disabled=!F,te.innerHTML=`<option value="" ${ne?"":"selected"}>城市</option>`+et.map(jt=>`<option value="${o(jt)}" ${ne===jt?"selected":""}>${o(jt)}</option>`).join(""),te.classList.toggle("is-placeholder",!ne)),F&&ne&&_.ap_region&&(delete _.ap_region,Ge("ap_region"))}),te?.addEventListener("change",()=>{ne=te.value,te.classList.toggle("is-placeholder",!ne),F&&ne&&_.ap_region&&(delete _.ap_region,Ge("ap_region"))}),pe?.addEventListener("input",()=>{Se=pe.value,(_.ap_name||ae)&&(delete _.ap_name,ae="",Ge("ap_name"),Ne())}),ze?.addEventListener("input",()=>{Ae=ze.value,_.ap_dept&&(delete _.ap_dept,Ge("ap_dept"))}),Ve?.addEventListener("input",()=>{Xe=Ve.value,(_.ap_email||ae)&&(delete _.ap_email,ae="",Ge("ap_email"),Ne())}),ot?.addEventListener("input",()=>{if(A=ot.value,C+=1,oe||be>0){oe="",I();const et=y.querySelector("#au-ap_phone-hint");et&&(et.textContent="");const jt=y.querySelector('[data-role="ap-novcode-wrap"]');jt&&(jt.hidden=!0),it.close();const kt=y.querySelector('[data-act="ap-send-code"]');kt&&(kt.disabled=!1,kt.textContent="获取验证码")}(_.ap_phone||ae)&&(delete _.ap_phone,ae="",Ge("ap_phone"),Ne())}),ut?.addEventListener("input",()=>{J=ut.value.replace(/\D/g,"").slice(0,6),ut.value=J,(_.ap_sms||ae)&&(delete _.ap_sms,ae="",Ge("ap_sms"),Ne())}),st?.addEventListener("input",()=>{Q=st.value;const et=za(Q);$e&&(et>=Mn*.8?($e.textContent=`${et} / ${Mn}`,$e.hidden=!1):$e.hidden=!0),_.ap_overview&&et<=Mn&&(delete _.ap_overview,Ge("ap_overview"))}),rt?.addEventListener("change",()=>{me=rt.checked,me&&_.ap_consent&&(delete _.ap_consent,Ge("ap_consent"))}),y.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",et=>{const jt=Ja(A);if(jt){_.ap_phone=jt,Ge("ap_phone"),ot?.focus({preventScroll:!0});return}if(!me){p=()=>{me=!0,rt&&(rt.checked=!0),delete _.ap_consent,Ge("ap_consent"),gt()},ht("consent_ask",et.currentTarget);return}gt()}),y.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async et=>{if(et.preventDefault(),De)return;_={},ae="",P.trim()?za(P.trim())>mr&&(_.ap_org=`机构名称不超过 ${mr} 个字`):_.ap_org="请输入机构名称",(!F||!ne)&&(_.ap_region="请选择所在地区"),Se.trim()?za(Se.trim())>so&&(_.ap_name=`姓名不超过 ${so} 个字`):_.ap_name="请输入姓名",za(Ae.trim())>Ss&&(_.ap_dept=`部门 / 职务不超过 ${Ss} 个字`),po(Xe)||(_.ap_email="请输入有效的电子邮箱");const jt=Ja(A);jt&&(_.ap_phone=jt),/^\d{6}$/.test(J.trim())||(_.ap_sms="请输入 6 位短信验证码"),za(Q)>Mn&&(_.ap_overview=`项目概况不超过 ${Mn} 个字`),me||(_.ap_consent=Ii);for(const kt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ge(kt);if(Ne(),Object.keys(_).length>0){const kt=Object.keys(_)[0],Ut=kt==="ap_region"?F?"au-ap_city":"au-ap_prov":`au-${kt}`;y.querySelector(`#${Ut}`)?.focus({preventScroll:!0});return}De=!0,ft("正在提交…","提交开通申请");try{if(c=await t.submitOrgApplication({organizationName:P.trim(),province:F,city:ne,contactName:Se.trim(),departmentTitle:Ae.trim()||void 0,email:zt(Xe),phone:zt(A),smsCode:J.trim(),projectOverview:Q.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;De=!1,ge()}catch(kt){if(n)return;De=!1,ae=kt instanceof Error?kt.message:"暂时无法提交开通申请，请稍后再试。",ft("正在提交…","提交开通申请"),Ne()}})}function Bt(){it.close();const y=e.querySelector('[data-role="reg-body-host"]');if(!y)return;y.setAttribute("aria-labelledby","au-tab-"+s);const E=s==="join"?"register-join":"org-application",Z=t.authCapabilities.has(E)?"":`<div class="au-notice-soft au-form-notice" role="status">${co}<span>${Cs[E]}</span></div>`;s==="join"?(y.innerHTML=Z+Wt(),Je(y)):(y.innerHTML=Z+ta(),_a(y))}function sa(y,E=!1){s===y||De||(s=y,_={},ae="",h="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(Z=>{const te=Z.dataset.tab===y;Z.setAttribute("aria-selected",String(te)),Z.tabIndex=te?0:-1,te&&E&&Z.focus({preventScroll:!0})}),vo(e),Bt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Da(){if(c)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(c.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(c.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${Bo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(c.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(c.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const y=r;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(y.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(y.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(y.requestId)}" aria-label="复制申请单号" title="复制申请单号">${Bo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(y.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
          ${un}
          <span data-role="ferr-text">${o(ae)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${k?"disabled":""}>${k?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function Pa(y){D(),B=y,le=window.setInterval(()=>{B-=1,B<=0&&D();const E=e.querySelector('[data-act="iv-send-sec"]');E&&(E.disabled=B>0,E.textContent=B>0?`${B} 秒后重发`:se?"重新获取":"获取验证码")},1e3)}function Pt(y){return y.requiredSecondaryChannel!==void 0?y.requiredSecondaryChannel:_c(y.kind,y.role,y.targetChannel)}function xt(y){return zt(y).toLowerCase().replace(/[\s\-()]/g,"")}function Ta(y,E){if(!y)return!1;const Z=xt(E.targetValue);if(!Z)return!1;const te=E.targetChannel==="email"?y.email:y.phone;return!!te&&xt(te)===Z}async function Wa(y){const E=y==="phone"?Ja(z):po(z)?"":"请输入有效的电子邮箱";if(E){_.iv_sec=E,Ge("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete _.iv_sec,Ge("iv_sec");const Z=zt(z),te=++ye,pe=e.querySelector('[data-act="iv-send-sec"]');pe&&(pe.disabled=!0,pe.textContent="发送中…");try{const ze=await t.sendVerificationCode({target:Z,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||te!==ye||zt(z)!==Z)return;se=ze.maskedTarget||mn(Z);const Ve=e.querySelector("#au-iv_sec-hint");Ve&&(Ve.textContent=`验证码已发送至 ${se}`);const ot=e.querySelector('[data-role="iv-novcode-wrap"]');ot&&(ot.hidden=!1),Pa(ze.cooldownSeconds||60),pe&&(pe.disabled=!0,pe.textContent=`${B} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(ze){if(n||te!==ye||zt(z)!==Z)return;pe&&(pe.disabled=!1,pe.textContent=se?"重新获取":"获取验证码"),ae=ze instanceof Error?ze.message:"暂时无法发送验证码，请稍后再试。",Ne()}}function on(){if(m)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(M&&M.status==="accepted"){const $e=M.kind==="owner",rt=$e?"机构已完成开通":"邀请已被接受",et=v?`该${$e?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(M.organizationName)}</b>。`:`该${$e?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(M.organizationName)}</b>。`;return{title:`${rt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${rt}</h1>
          <p class="au-lead">${et}</p>
          <button type="button" class="au-secondary" data-act="${v?"iv-back-ws":"back-login"}"><span>${v?"进入工作区":"前往登录"}</span></button>
        `}}if(u||!M||M.status!=="pending"){const $e=M?.kind==="owner",rt=M?.organizationName?o(M.organizationName):"",et=M?.inviterName?o(M.inviterName):"机构管理员";let jt="邀请链接已失效",kt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return u==="unavailable"?(jt="暂时无法核验邀请",kt=o(Cs.invitation)):u==="temporary"?(jt="暂时无法核验链接",kt="暂时无法读取邀请信息，请稍后重试。"):M?.status==="expired"?(jt=$e?"开通链接已过期":"邀请链接已过期",kt=$e?`开通${rt?`<b>${rt}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${rt?`<b>${rt}</b>的`:""}邀请链接已过期，请联系${et}重新发送。`):M?.status==="revoked"&&(jt=$e?"开通链接已撤销":"邀请已撤销",kt=$e?`开通${rt?`<b>${rt}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${rt?`<b>${rt}</b>的`:""}邀请已被撤销，如需加入请联系${et}重新发送。`),{title:`${jt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${jt}</h1>
          <p class="au-lead">${kt}</p>
          ${u==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${v?"iv-back-ws":"back-login"}"><span>${v?"返回工作区":"返回登录"}</span></button>
        `}}const y=M,E=y.kind==="owner",Z=E?"开通机构":"加入机构",te=y.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",pe=y.targetChannel==="phone"?Tl(y.targetValue):y.targetValue;if(v){if(Ta(v,y)){const jt=E?`<b>${o(y.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`:`${o(y.inviterName||"机构管理员")}邀请你以${o(y.roleLabel||"成员")}身份加入<b>${o(y.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`;return{title:`${Z} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${Z}</h1>
            <p class="au-lead">${jt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(y.roleLabel||(E?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(v.displayName)} ｜ ${o(pe)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
              ${un}
              <span data-role="ferr-text">${o(ae)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${De?"disabled":""}>
              ${De?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${E?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const $e=mn(y.targetValue),rt=v.email||(v.phone?Tl(v.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${E?`该开通链接面向 <b>${o($e)}</b> 开通${o(y.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o($e)}</b> 加入${o(y.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(v.displayName)}${rt?` ｜ ${o(rt)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o($e)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(y.accountExists){const $e=E?`<b>${o(y.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`:`${o(y.inviterName||"机构管理员")}邀请你以${o(y.roleLabel||"成员")}身份加入<b>${o(y.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`;return{title:`${Z} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${Z}</h1>
          <p class="au-lead">${$e}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(y.roleLabel||(E?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(pe)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${E?"登录并开通":"登录并加入"}</span></button>
        `}}const ze=E?`<b>${o(y.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`:`${o(y.inviterName||"机构管理员")}邀请你以${o(y.roleLabel||"成员")}身份加入<b>${o(y.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`,Ve=E?"完成开通":"注册并加入",ot=Pt(y),ut=E?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${_l}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${y.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(pe)}</span>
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
            <span class="au-lab-t">${te}</span>
            <span class="au-lab-status">${_l}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(pe)}</span>
          </div>
        </div>`,st=ot?(()=>{const $e=ot==="phone",rt=$e?"手机号码":"电子邮箱",et=$e?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",jt=$e?"短信验证码":"邮件验证码",kt=$e?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${_.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${rt}</label>
                  ${ro("au-iv-sec-info",`${rt}说明`,[et])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${$e?"tel":"email"}" inputmode="${$e?"tel":"email"}" autocomplete="${$e?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(z)}" aria-invalid="${_.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${B>0?"disabled":""}>
                  ${B>0?`${B} 秒后重发`:se?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(_.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${se?`验证码已发送至 ${o(se)}`:""}</p>
            </div>

            <div class="au-field ${_.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${jt}</label>
                <span data-role="iv-novcode-wrap" ${se?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${kt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(U)}" aria-invalid="${_.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(_.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${Z} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${Z}</h1>
        <p class="au-lead">${ze}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${De?"disabled":""}>
            ${ut}

            <div class="au-field ${_.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(Y)}" aria-invalid="${_.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(_.iv_name??"")}</p>
            </div>

            ${st}

            <div class="au-field ${_.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${ro("au-iv-pwd-info","设置密码说明",Oi)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${ve?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Be)}" aria-invalid="${_.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${ve?"隐藏密码":"显示密码"}">
                  ${ve?vn:gn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(_.iv_pwd??"")}</p>
            </div>

            ${St("au-iv_consent","iv_consent",Fe,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ae?"":"hidden"}>
              ${un}
              <span data-role="ferr-text">${o(ae)}</span>
            </div>

            <button type="submit" class="au-primary" ${De?"disabled":""}>
              ${De?`<span class="au-spinner" aria-hidden="true"></span><span>${E?"正在开通…":"正在提交…"}</span>`:`<span>${Ve}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Ea(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{ie(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{W(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!M)return;const st=`#invite?token=${encodeURIComponent(M.token)}`,$e=M.kind==="owner"?`登录后即可开通${M.organizationName}`:`登录后即可加入${M.organizationName}`;W(),a.onGoLoginForInvite?a.onGoLoginForInvite(M.targetValue,$e,st):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!M)return;const st=`#invite?token=${encodeURIComponent(M.token)}`,rt=`请使用 ${mn(M.targetValue)} 登录以${M.kind==="owner"?"开通机构":"接受邀请"}`;W(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(st,rt):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(De||!M)){De=!0,ae="",ge();try{const st=await t.acceptInvitation({token:M.token});if(n)return;W(),a.onAuthenticated(st)}catch(st){if(n)return;De=!1,ae=st instanceof Error?st.message:"暂时无法确认加入，请稍后再试。",ge()}}});const y=e.querySelector('form[data-reg-form="invite"]');if(!y||!M)return;const E=e.querySelector("#au-iv_name"),Z=e.querySelector("#au-iv_sec"),te=e.querySelector("#au-iv_seccode"),pe=e.querySelector("#au-iv_pwd"),ze=e.querySelector("#au-iv_consent"),Ve=M.kind==="owner",ot=Ve?"完成开通":"注册并加入",ut=Pt(M);E?.addEventListener("input",()=>{Y=E.value,(_.iv_name||ae)&&(delete _.iv_name,ae="",Ge("iv_name"),Ne())}),Z?.addEventListener("input",()=>{if(z=Z.value,ye+=1,se||B>0){se="",D();const st=e.querySelector("#au-iv_sec-hint");st&&(st.textContent="");const $e=e.querySelector('[data-role="iv-novcode-wrap"]');$e&&($e.hidden=!0),it.close();const rt=e.querySelector('[data-act="iv-send-sec"]');rt&&(rt.disabled=!1,rt.textContent="获取验证码")}(_.iv_sec||ae)&&(delete _.iv_sec,ae="",Ge("iv_sec"),Ne())}),te?.addEventListener("input",()=>{U=te.value.replace(/\D/g,"").slice(0,6),te.value=U,(_.iv_seccode||ae)&&(delete _.iv_seccode,ae="",Ge("iv_seccode"),Ne())}),pe?.addEventListener("input",()=>{Be=pe.value,(_.iv_pwd||ae)&&(delete _.iv_pwd,ae="",Ge("iv_pwd"),Ne())}),ze?.addEventListener("change",()=>{Fe=ze.checked,Fe&&_.iv_consent&&(delete _.iv_consent,Ge("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",st=>{if(!ut)return;const $e=ut==="phone"?Ja(z):po(z)?"":"请输入有效的电子邮箱";if($e){_.iv_sec=$e,Ge("iv_sec"),Z?.focus({preventScroll:!0});return}if(!Fe){p=()=>{Fe=!0,ze&&(ze.checked=!0),delete _.iv_consent,Ge("iv_consent"),Wa(ut)},ht("consent_ask",st.currentTarget);return}Wa(ut)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",st=>{ve=!ve;const $e=st.currentTarget;if(pe){const rt=pe.selectionStart,et=pe.selectionEnd;pe.type=ve?"text":"password",pe.focus({preventScroll:!0}),rt!==null&&et!==null&&pe.setSelectionRange(rt,et)}$e.setAttribute("aria-label",ve?"隐藏密码":"显示密码"),$e.innerHTML=ve?vn:gn}),y.addEventListener("submit",async st=>{if(st.preventDefault(),De||!M)return;if(_={},ae="",Y.trim()?za(Y.trim())>so&&(_.iv_name=`姓名不超过 ${so} 个字`):_.iv_name="请输入姓名",ut){const et=ut==="phone"?Ja(z):po(z)?"":"请输入有效的电子邮箱";et&&(_.iv_sec=et),/^\d{6}$/.test(U.trim())||(_.iv_seccode=ut==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const $e=Ni(Be);$e&&(_.iv_pwd=$e),Fe||(_.iv_consent=Ii);const rt=ut?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const et of rt)Ge(et);if(Ne(),Object.keys(_).length>0){const et=Object.keys(_)[0];e.querySelector(`#au-${et}`)?.focus({preventScroll:!0});return}De=!0,ft(Ve?"正在开通…":"正在提交…",ot);try{const et=await t.acceptInvitation({token:M.token,displayName:Y.trim(),password:Be,consentAcceptedAt:new Date().toISOString(),...ut?{secondaryContact:zt(z),secondaryVerificationCode:U.trim()}:{}});if(n)return;W(),a.onAuthenticated(et)}catch(et){if(n)return;De=!1,ae=et instanceof Error?et.message:"暂时无法完成激活，请稍后再试。",ft(Ve?"正在开通…":"正在提交…",ot),Ne()}})}function ee(y){y.querySelectorAll('[data-act="back-login"]').forEach(E=>{E.addEventListener("click",()=>{W(),a.onBackToLogin()})})}function Ee(y){return`<div class="au-logo">${Ur}</div>${y}`}function ge(){b?.(),b=null,it.close();let y="";if(r||c){const E=Da();document.title=E.title,y=E.bodyHtml}else if(w){const E=on();document.title=E.title,y=E.bodyHtml}else document.title="注册 ｜ PACOM Station",y=`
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
            <main class="au-group">${Ee(y)}</main>
          </div>
          ${Zr()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,ee(e),e.querySelectorAll('[data-act="open-contact"]').forEach(E=>{E.addEventListener("click",Z=>{ht("contact",Z.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",E=>{!r||!t.withdrawJoinApplication||k||ht("withdraw_confirm",E.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(E=>{E.addEventListener("click",()=>{const Z=E.dataset.copyVal??"";Z&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(Z).catch(()=>{}),E.classList.add("is-copied"),E.setAttribute("aria-label","已复制申请单号"),E.innerHTML=Hr,re!==null&&window.clearTimeout(re),re=window.setTimeout(()=>{re=null,E.classList.remove("is-copied"),E.setAttribute("aria-label","复制申请单号"),E.innerHTML=Bo},1800))})}),!r&&!c&&!w?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(E=>{E.addEventListener("click",()=>{const Z=E.dataset.tab;Z&&sa(Z,!1)}),E.addEventListener("keydown",Z=>{const te=Xa.indexOf(s);Z.key==="ArrowRight"?(Z.preventDefault(),sa(Xa[(te+1)%Xa.length],!0)):Z.key==="ArrowLeft"?(Z.preventDefault(),sa(Xa[(te-1+Xa.length)%Xa.length],!0)):Z.key==="Home"?(Z.preventDefault(),sa(Xa[0],!0)):Z.key==="End"&&(Z.preventDefault(),sa(Xa[Xa.length-1],!0))})}),Bt(),vo(e)):w&&!m&&Ea(),b=Yr(e)}function fe(){const y=e.querySelector("main.au-group");if(!y)return;const E=on();document.title=E.title,y.innerHTML=Ee(E.bodyHtml),ee(y),m||Ea()}async function ie(y=!1){if(!(n||m)){m=!0,M=null,u=null,y?fe():ge();try{const E=await t.getInvitationPreview(S);if(n)return;ru(E,S)?(M=E,Y=E.prefillName??""):u="temporary"}catch(E){if(n)return;if(!t.authCapabilities.has("invitation"))u="unavailable";else{const Z=E&&typeof E=="object"&&"status"in E?E.status:void 0,te=E&&typeof E=="object"&&"code"in E?E.code:void 0;u=Z===410||Z===404&&te==="NOT_FOUND"?"invalid":"temporary"}}if(m=!1,fe(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!v&&M?.status==="pending"&&!M.accountExists){const E=Pt(M),Z=Y.trim()?E?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(Z)?.focus({preventScroll:!0})}else if(y){const E=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");E?.tagName==="H1"&&(E.tabIndex=-1),E?.focus({preventScroll:!0})}}}}w&&S&&!r&&!c?ie():(ge(),!w&&!r&&!c&&Pe.replace(/\D/g,"").length===9&&(ea(Pe),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function hu(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function yu(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Cs as A,Bc as F,Pc as P,Dc as a,Oa as b,uu as c,fu as d,vu as e,gu as f,mu as g,pn as h,hu as i,je as j,du as k,Rc as l,bu as m,xl as n,yu as p,gr as r,$a as s,pu as u,oa as w};
