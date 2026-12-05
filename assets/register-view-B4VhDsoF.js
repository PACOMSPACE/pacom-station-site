import{P as fr,m as Sl,R as Co,n as On,k as go,l as kc,a as Hi,r as Ic,v as jc,o as Ec,p as Lc,q as Cc,s as qc,B as Qt,t as Ac,M as Do,z as Mc,h as ji,c as Fc,g as _c}from"./contracts-q6v24Htv.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();function pn(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function gr(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function Ia(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function Ma(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function Wi(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(Ma(a,e,t).map($=>$.id)),d=n.filter($=>$.floorId===e&&(!l||i.has($.deviceId))),u=new Set(d.map($=>$.id));return{alarms:d,orders:s.filter($=>$.floorId===e&&(!l||($.deviceId?i.has($.deviceId):!!($.alarmId&&u.has($.alarmId)))))}}function Dc(e,t){const a=new Set(t.allowedProjectSpaceIds);return(e.projectSpaces??[]).filter(n=>a.has(n.id)&&t.allowedProjectIds.includes(n.projectId)&&e.projects.some(s=>s.id===n.projectId)).map(n=>({...n,relatedBuildingIds:n.relatedBuildingIds.filter(s=>t.allowedBuildingIds.includes(s)&&e.buildings.some(l=>l.id===s&&l.projectId===n.projectId)),floors:n.floors.filter(s=>t.allowedFloorIds.includes(s.id)).map(({previousBuildingId:s,...l})=>s&&t.allowedBuildingIds.includes(s)?{...l,previousBuildingId:s}:l)}))}function Na(e,t){const a=e.projects.filter($=>t.allowedProjectIds.includes($.id)),n=new Set(a.map($=>$.id)),s=e.buildings.filter($=>n.has($.projectId)&&t.allowedBuildingIds.includes($.id)),l=new Set(s.map($=>$.id)),i=e.floors.filter($=>l.has($.buildingId)&&t.allowedFloorIds.includes($.id)),d=new Set(i.map($=>$.id)),u=e.zones.filter($=>d.has($.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes($.id)));return{projects:a,buildings:s,floors:i,zones:u,...e.projectSpaces?{projectSpaces:Dc(e,t)}:{}}}const Cs={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Pc="密码登录尚未接通。",Tc=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Rc(e){const t=Tc.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const zc=new Set(fr.filter(e=>e!=="password-username"));function pu(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):zc;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(fr.filter(n=>a.has(n)))}let Ei;function uu(e){Ei=e}const oa={get persistent(){return Ei?.persistent??globalThis.localStorage},get tab(){return Ei?.tab??globalThis.sessionStorage}};function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function di(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const Po=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function Oo(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function Li(e,t){const a=Po(e.names.at(-1));if(a===t)return!0;const n=Oo(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===Oo(a))}function Bc(e,t){const a=e.names.slice(0,-1).map(Po);function n(l){let i=t;for(const d of l){if(!i.startsWith(d))return!1;i=i.slice(d.length).replace(/^\//,"")}return Li(e,i)}function s(l){let i=t;for(const d of[...l].reverse()){if(!i.endsWith(d))return!1;i=i.slice(0,-d.length).replace(/\/$/,"")}return Li(e,i)}return a.some((l,i)=>{const d=a.slice(i);return n(d)||s(d)})}function Oc(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:Oo(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function Nc(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter($=>Li($,n));if(s.length)return s;const l=e.filter($=>Bc($,n));if(l.length)return l;const i=a.join(""),d=$=>Po($.names.at(-1)),u=e.some($=>$.level==="floor")?Oc(a):[];return e.filter($=>{const r=d($),c=$.names.slice(0,-1).map(Po),b=c.join("");function w(S){const x=S.indexOf(c[0]??""),m=c[1];return x>=0&&m?S.every((h,D)=>D===x||(/^\d+$/.test(h)?m===h:m.includes(h))):S.every(h=>/^\d+$/.test(h)?c.includes(h):b.includes(h))}if(a.includes(r)&&w(a.filter(S=>S!==r)))return!0;if(u.length){if($.level==="floor")return u.some(S=>($.floorNumber===S.number||Oo(r)===S.number)&&w(S.parents));if(Oo(i)!==void 0)return!1}const g=Po($.place??"");return r.includes(i)||g&&g.includes(i)?!0:a.length>1&&a.some(S=>r.includes(S)||g.includes(S))&&a.every(S=>r.includes(S)||b.includes(S)||g.includes(S))})}const Uc={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',satellite:'<path d="m12 7 5 5-5 5-5-5zM9.5 9.5l-2-2m7 7 2 2"/><path d="m2 6 4-4 3 3-4 4zm13 13 4-4 3 3-4 4zM3 14a7 7 0 0 1 7 7m-7-3a3 3 0 0 1 3 3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',"layout-grid":'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',"pencil-line":'<g transform="translate(2 2) scale(.83333)"><path d="m15 5 4 4M20 4a2.83 2.83 0 0 0-4 0L3.6 16.4 2 22l5.6-1.6L20 8a2.83 2.83 0 0 0 0-4Z"/></g>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function Hc(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Le(e,t=16,a=""){const n=Hc(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${Uc[e]}</svg>`}const Rs="pacom.web.spaceScope.v1";function Wc(){try{if(oa.tab){const e=oa.tab.getItem(Rs);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let qs;function nn(){return qs??=Wc()}function $a(e){qs=e;try{oa.tab&&oa.tab.setItem(Rs,JSON.stringify(e))}catch{}return qs}function Vc(){try{return!!oa.tab.getItem(Rs)}catch{return!1}}function xl(){qs={level:"all-projects"};try{oa.tab&&oa.tab.removeItem(Rs)}catch{}}function Vi(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ra(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function Zc(e){const t=Na(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(x=>({key:"project:"+x.id,names:[x.name],level:"project",place:[x.province,x.city,x.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(x=>[x.id,x.name])),l=new Map(t.buildings.map(x=>[x.id,{key:["building",x.projectId,x.id].join(":"),names:[s.get(x.projectId),x.name],parent:"project:"+x.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),d=a==="floor"?[...t.floors].sort((x,m)=>+(m.kind==="roof")-+(x.kind==="roof")||Number(di(m))-Number(di(x))).map(x=>{const m=l.get(x.buildingId);return{key:"floor:"+m.key.slice(9)+":"+x.id,names:[...m.names,x.name],parent:m.key,level:"floor",floorNumber:di(x),alarm:i.has(x.id)}}):[],u={key:"all",level:"all",names:["全部项目"]},$=[],r=new Map;if(e.includeProjectSpaces&&a!=="project")for(const x of t.projectSpaces??[]){const m="space:"+x.id,h=[s.get(x.projectId),x.name];$.push({key:m,names:h,parent:"project:"+x.projectId,level:"building"}),r.set(m,{projectId:x.projectId,id:x.id});for(const D of x.kind==="shared-underground"?x.floors:[]){const v="space-floor:"+D.id;$.push({key:v,names:[...h,D.name],parent:m,level:"floor",floorNumber:String(D.level)}),r.set(v,{projectId:x.projectId,id:x.id,floorId:D.id})}}const c=[u,...n,...a==="project"?[]:l.values(),...d,...$],b=new Map(c.map(x=>[x.key,x])),w=new Map;for(const x of c){if(!x.parent)continue;const m=w.get(x.parent);m?m.push(x):w.set(x.parent,[x])}const g=e.scope??nn();let S=ra(g);return a==="project"&&g.level!=="all-projects"&&(S="project:"+g.projectId),a==="building"&&g.level==="floor"&&(S=["building",g.projectId,g.buildingId].join(":")),{choices:c,byKey:b,children:w,spaceTargets:r,roots:[u,...n],selected:b.get(S)??u,granularity:a,projectCount:n.length}}function pi({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function vr(e,t){const a=c=>c.names.at(-1);function n(c,b=""){const w=c.key===e.selected.key,g=e.children.has(c.key),S=c.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",x=g?`<span class="pacom-space-chevron" aria-hidden="true">${Le("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${w?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(c.key)}" aria-current="${w}" tabindex="-1"${g?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(c))}${S}</span>${b?"<small>"+o(b)+"</small>":""}</span>${x}
    </button></div>`}function s(c,b,w){const g=w?o(a(w)):"项目",S=c==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回楼宇列表">${Le("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${c}" data-pane-path="${o(w?.key??"root")}" ${t.column===c?"data-shown":""}>
      <div class="pacom-space-pop-label">${S}<span role="heading" aria-level="2">${g}</span></div>${b.map(x=>n(x)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let d,u=!0;if(t.query.trim()){const c=Nc(e.choices,t.query),b={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},w=c[0]?.level,g=c.length&&c.every(m=>e.spaceTargets.has(m.key)&&m.level==="building")?"项目直属空间":w&&c.every(m=>m.level===w)?b[w]:"搜索结果",S=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";d=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${c.length?g+" "+c.length:S}</div>
      ${c.map(m=>n(m,m.names.slice(0,-1).join(" / ")||(m.place&&!a(m).includes(t.query.trim())?m.place:""))).join("")}</div>`;const x=e.byKey.get(t.searchRoot??"");if(!x)return d;u=x.level==="project"}else d=s("project",e.roots);if(!l||!e.children.has(l.key))return d;const $=u?s("building",e.children.get(l.key),l):"",r=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return d+$+r}function Gc(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((d,u)=>u<n.length-1?`<span class="pacom-path-muted">${o(d)}</span>`:o(d)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${Le("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Le("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Le("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${vr(t,a)}</div></div>`:""}
    </div>`}function ho(){let e,t,a=!1,n=!1,s=!1,l=!1,i,d,u=null,$="",r;const c=new Map;let b,w=!1,g;function S(x){x?.querySelectorAll("[data-pane-path]").forEach(m=>{m.getClientRects().length&&c.set(m.dataset.panePath,m.scrollTop)})}return{deferWhileComposing(x){return!w||!d?.isConnected?!1:(g=x,!0)},render(x){b?.abort(),i=void 0,w=!1,g=void 0;const m=typeof document>"u"?null:document.activeElement,h=a&&x.isOpen?d:void 0;u&&m===u&&!x.isOpen&&(n=!0),h?S(h):c.clear();const D=h?.querySelector("[data-search-results]")?.scrollTop??0;if(c.set("results",D),$="",m&&h?.contains(m)){const v=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(ee=>m.hasAttribute(ee));$=v?"["+v+'="'+CSS.escape(m.getAttribute(v)??"")+'"]':"[data-global-space-search]"}return d=void 0,r=a&&x.isOpen&&typeof HTMLInputElement<"u"&&m instanceof HTMLInputElement&&m.hasAttribute("data-global-space-search")?[m.selectionStart??0,m.selectionEnd??0]:void 0,e=Zc(x),!a||!x.isOpen?t=pi(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...pi(e),query:t.query}),a=x.isOpen,Gc(x,e,t)},bind(x,m){const h=x.querySelector("button.pacom-path-trigger");u=h,n&&h&&(h.focus({preventScroll:!0}),n=!1),h?.addEventListener("pointerdown",P=>{l=P.pointerType==="mouse"}),h?.addEventListener("click",P=>{P.stopPropagation(),s=P.detail===0,m.onToggle()});function D(P){m.onPick($a(Vi(P.key)))}const v=x.querySelector('[data-role="global-space-pop"]');if(x.querySelectorAll("[data-global-space-pick]").forEach(P=>{v?.contains(P)||P.addEventListener("click",F=>{F.stopPropagation();const te=e.byKey.get(P.dataset.globalSpacePick);te&&(i?.(!1),D(te))})}),!a||!h)return;const ee=v?.querySelector("[data-global-space-search]"),q=v?.querySelector(".pacom-space-pop-cols");if(!v||!ee||!q)return;d=v,v.toggleAttribute("data-keyboard-focus",s),b=new AbortController;const{signal:O}=b;function J(){w=!1;const P=g;g=void 0,P&&queueMicrotask(()=>{x.isConnected&&P()})}function z(P=!1){O.aborted||(b?.abort(),i=void 0,a=!1,d=void 0,m.onDismiss(),J(),v.remove(),h.setAttribute("aria-expanded","false"),P&&h.focus({preventScroll:!0}))}i=z,v.addEventListener("pointerdown",()=>{s=!1,v.removeAttribute("data-keyboard-focus")});const le=v.querySelector("[data-clear-space-search]"),$e=e.children.size?e.granularity==="floor"&&e.choices.some(P=>P.level==="floor")?3:2:1,De=window.matchMedia("(any-hover: hover)");function me(){const P=h.getBoundingClientRect(),F=window.visualViewport,te=F?.width??innerWidth,he=F?.height??innerHeight,Ae=F?.offsetLeft??0,Xe=F?.offsetTop??0;if(P.bottom<=Xe||P.top>=Xe+he||P.right<=Ae||P.left>=Ae+te){z();return}const A=Math.max(0,te-16),X=q.children.length,Q=A<520,ge=Math.min(A,!Q&&$e>1?520:400),se=Math.max(Ae+8,Math.min(P.left,Ae+te-8-ge)),ye=Math.min(Ae+te-8-se,400+($e-1)*240),B=$e>1?Math.min(240,Math.max(140,(ye-400)/($e-1))):0,L=Math.min(400,ye-B*($e-1)),ce=Q?ge:L+B*(X-1),_=Xe+he-P.bottom-14,oe=P.top-Xe-14,Pe=_<220&&oe>_;v.toggleAttribute("data-narrow",Q),v.toggleAttribute("data-stacked",Q&&(De.matches||l)),v.toggleAttribute("data-up",Pe),q.dataset.columns=String(X),q.style.setProperty("--pacom-picker-first",L+"px"),q.style.setProperty("--pacom-picker-child",B+"px"),q.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((Pe?oe:_)-ee.parentElement.offsetHeight)/$e))+"px"),v.style.width=ce+"px",v.style.maxHeight=Math.max(0,Pe?oe:_)+"px";const it=(!F||F.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");v.style.left=it?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${ge+8}px))`:se+"px",v.style.top=(Pe?P.top-6-v.offsetHeight:P.bottom+6)+"px";const Ke=new Set(Array.from(q.children).filter(at=>at.getClientRects().length).map(at=>at.dataset.panePath));q.querySelectorAll("[aria-expanded]").forEach(at=>{at.setAttribute("aria-expanded",String(Ke.has(at.dataset.globalSpacePick)))})}function Me(P=q){return[...P.querySelectorAll(".pacom-space-pop-item")].filter(F=>F.getClientRects().length)}function Te(P,F=!1,te=!0){if(!P||(q.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(A=>{A.tabIndex=-1}),P.tabIndex=0,F&&P.focus({preventScroll:!0}),!te))return;const he=P.closest(".pacom-space-pop-col"),Ae=P.getBoundingClientRect(),Xe=he.getBoundingClientRect();Ae.top<Xe.top?he.scrollTop+=Ae.top-Xe.top:Ae.bottom>Xe.bottom&&(he.scrollTop+=Ae.bottom-Xe.bottom)}function Ee(){for(const P of q.querySelectorAll(".pacom-space-pop-col")){const F=c.get(P.dataset.panePath??"results");F!==void 0&&(P.scrollTop=F)}}function Re(P=!1,F){S(v);const te=document.activeElement,he=te?.closest("[data-global-space-pick]"),Ae=q.contains(te),Xe=document.createElement("template");Xe.innerHTML=vr(e,t);const A=Array.from(Xe.content.children);for(const[se,ye]of A.entries()){const B=q.children[se];B?B.dataset.panePath!==ye.dataset.panePath||B.dataset.query!==ye.dataset.query?B.replaceWith(ye):B.toggleAttribute("data-shown",ye.hasAttribute("data-shown")):q.append(ye)}for(;q.children.length>A.length;)q.lastElementChild.remove();for(const se of q.querySelectorAll("[data-global-space-pick]")){const ye=se.dataset.globalSpacePick===e.selected.key;se.setAttribute("aria-current",String(ye)),se.closest(".pacom-space-choice").classList.toggle("is-active",ye)}le.hidden=!t.query,me(),Ee();const X=Me(),Q=F&&X.find(se=>se.dataset.globalSpacePick===F)||P&&X.find(se=>se.closest("[data-shown]"))||X.find(se=>se===he)||X.find(se=>se.getAttribute("aria-current")==="true")||X[0],ge=P||Ae&&!q.contains(document.activeElement);Te(Q,ge,ge)}function qe(P,F,te){const he=e.children.has(P.key);if(!he&&te!=="hover")return;const Ae=!!F.closest("[data-search-results]"),Xe=te==="confirm"?void 0:Ae?he?P.key:void 0:t.searchRoot;let A=t.project,X=t.building,Q=t.column;if(P.level==="project"||P.level==="all")A=he?P.key:"",(te!=="hover"||A!==t.project||Xe!==t.searchRoot)&&(X="",Q=he?"building":"project");else if(P.level==="building")A=P.parent,X=he?P.key:"",Q=he?"floor":"building";else if(Ae&&te==="hover")A="",X="",Q="project";else return;te==="hover"&&A===t.project&&X===t.building&&Q===t.column&&Xe===t.searchRoot||(te==="confirm"&&(ee.value=t.query=""),Object.assign(t,{project:A,building:X,column:Q,searchRoot:Xe}),Re(te!=="hover",te==="confirm"?P.key:void 0))}function M(P){const F=e.byKey.get(P.dataset.globalSpacePick);if(!F)return;const te=e.spaceTargets.get(F.key);if(te){!te.floorId&&e.children.has(F.key)?qe(F,P,"confirm"):(z(!0),m.onProjectSpace?.(te.id,te.floorId));return}if(e.children.has(F.key)){const he=e.selected.key!==F.key||ra(nn())!==F.key;e.selected=F,qe(F,P,"confirm"),he&&D(F)}else n=!0,z(!0),D(F)}function U(P){const F=P==="project"?t.project:t.building;F===t.searchRoot&&(t.searchRoot=void 0),t.column=P,t.building="",P==="project"&&(t.project=""),Re(!0,F)}let W,K;function fe(){clearTimeout(K),W=void 0}v.addEventListener("pointermove",P=>{if(P.pointerType!=="mouse"||P.buttons||w)return;l||(l=!0,!De.matches&&v.hasAttribute("data-narrow")&&me());const F=P.target.closest("[data-global-space-pick]")??void 0;F!==W&&(fe(),F&&(W=F,K=setTimeout(()=>{const te=e.byKey.get(F.dataset.globalSpacePick);!O.aborted&&F.isConnected&&F.matches(":hover")&&te&&qe(te,F,"hover")},120)))}),v.addEventListener("pointerleave",fe),v.addEventListener("pointerdown",fe),O.addEventListener("abort",fe,{once:!0}),v.showPopover?.(),me();const xe=Me();if(Te(xe.find(P=>P.getAttribute("aria-current")==="true")??xe[0]),Ee(),$){const P=v.querySelector($);P?.matches(".pacom-space-pop-item")&&P.getClientRects().length?Te(P,!0):(P?.getClientRects().length?P:ee).focus({preventScroll:!0})}r&&ee.setSelectionRange(...r);function Z(){!w&&t.query!==ee.value&&(fe(),t={...pi(e),query:ee.value},Re())}ee.addEventListener("compositionstart",()=>{w=!0}),ee.addEventListener("compositionend",()=>{J(),Z()}),ee.addEventListener("input",Z),v.addEventListener("click",P=>{P.stopPropagation();const F=P.target.closest("button");if(!F)return;if(F.hasAttribute("data-close-space"))return z(!0);if(F.hasAttribute("data-clear-space-search")){ee.value="",Z(),ee.focus();return}const te=F.dataset.spaceBack;if(te==="project"||te==="building")return U(te);F.hasAttribute("data-global-space-pick")&&M(F)}),v.addEventListener("keydown",P=>{if(fe(),P.isComposing||w||P.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(P.key)&&(s=!0,v.setAttribute("data-keyboard-focus","")),P.key==="Escape"||P.key==="Tab"&&P.shiftKey&&P.target===ee){P.preventDefault(),P.stopPropagation(),z(!0);return}const F=P.target;if(F===ee){if(P.key==="Enter"&&t.query.trim()){const Q=Me(q.querySelector("[data-search-results]")??q);Q.length===1&&(P.preventDefault(),M(Q[0]));return}if(P.key!=="ArrowDown"&&P.key!=="ArrowUp")return}const te=F.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),he=F.closest(".pacom-space-pop-col");if(P.key==="ArrowRight"&&te){const Q=e.byKey.get(te.dataset.globalSpacePick);Q&&e.children.has(Q.key)&&(P.preventDefault(),qe(Q,te,"right"));return}if(P.key==="ArrowLeft"&&he&&!he.hasAttribute("data-search-results")){const Q=he.dataset.spaceColumn==="floor"?"building":he.dataset.spaceColumn==="building"?"project":void 0;Q&&(P.preventDefault(),U(Q));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(P.key))return;const Ae=Me(he??q);if(!Ae.length)return;P.preventDefault();const Xe=te?Ae.indexOf(te):-1,A=Ae.length-1,X=P.key==="Home"?0:P.key==="End"?A:P.key==="ArrowDown"?Math.min(A,Xe+1):Xe<0?A:Math.max(0,Xe-1);Te(Ae[X],!0)});const ie=P=>{P.target instanceof Node&&!v.contains(P.target)&&!h.contains(P.target)&&z()};document.addEventListener("focusin",ie,{signal:O}),document.addEventListener("pointerdown",ie,{capture:!0,signal:O});const pe=()=>{if(me(),!O.aborted&&!Me().some(P=>P.tabIndex===0)){const P=Me();Te(P.find(F=>F.getAttribute("aria-current")==="true")??P[0],!!q.contains(document.activeElement))}};window.addEventListener("resize",pe,{signal:O}),document.addEventListener("transitionend",P=>{!v.contains(P.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(P.propertyName)&&pe()},{capture:!0,signal:O}),window.visualViewport?.addEventListener("resize",pe,{signal:O}),window.visualViewport?.addEventListener("scroll",me,{signal:O}),document.addEventListener("scroll",P=>{v.contains(P.target)||me()},{capture:!0,signal:O});const we=new IntersectionObserver(P=>{P.some(F=>!F.isIntersecting)&&z()});we.observe(h);const Ie=new MutationObserver(()=>{v.isConnected||b?.abort()});Ie.observe(x.ownerDocument.body,{childList:!0,subtree:!0}),O.addEventListener("abort",()=>{Ie.disconnect(),we.disconnect()},{once:!0})}}}function Kc(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,d)=>{const u=t.get(i);if(u&&u.expiresAt>Date.now())return u.promise;const $={promise:d(),expiresAt:1/0};return t.set(i,$),$.promise.then(()=>{$.expiresAt=Date.now()+a},()=>{t.get(i)===$&&t.delete(i)}),$.promise};return{adapter:new Proxy(e,{get(i,d,u){if(d==="subscribeFloorEvents")return(r,c,b,w)=>i.subscribeFloorEvents(r,g=>((g.type==="telemetry.updated"||g.type==="device.connectivity")&&t.delete(`getFloorDevices:${r}`),g.type==="alarm.changed"&&(t.delete(`listAlarms:${r}`),t.delete(`listWorkOrders:${r}`)),c(g)),()=>{t.delete(`getFloorDevices:${r}`),t.delete(`listAlarms:${r}`),t.delete(`listWorkOrders:${r}`),b?.()},w);if(d==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(d==="getFloorDevices")return r=>s(`getFloorDevices:${r}`,()=>i.getFloorDevices(r));if(d==="listAlarms")return r=>s(`listAlarms:${r}`,()=>i.listAlarms(r));if(d==="listWorkOrders")return r=>s(`listWorkOrders:${r}`,()=>i.listWorkOrders(r));const $=Reflect.get(i,d,u);if(typeof $=="function"){const r=String(d),c=r.startsWith("get")||r.startsWith("list")||r.startsWith("subscribe")||r.startsWith("preview");return(...b)=>{c||n();const w=$.apply(i,b);return!c&&w instanceof Promise?w.finally(n):w}}return $}}),clear:n}}const No=new WeakMap;function As(e,t){const a=document.activeElement,n=a&&No.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function br(e){const t=No.get(e);No.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function Yc(e){if(e){e.addEventListener("pointerdown",()=>{No.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>br(e),0)})}}function en(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,No.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,br(e),s(l)}),e.addEventListener("input",s)}const hr=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",Xc=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],kl=365,Jc=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function yr(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function Ms(e){return e.id||JSON.stringify(e.dataset)}function Zi(e){const t=new Map;for(const a of e.querySelectorAll(hr)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:Ms(s.parentElement),bounds:yr(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?Ms(l):void 0,scrollLeft:a.scrollLeft})}return t}function vo(e,t=Zi(e)){for(const a of e.querySelectorAll(hr)){const n=a.querySelector(Jc);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(w=>Ms(w)===s.focused)?.focus({preventScroll:!0})),!s||s.button===Ms(n))continue;l.getAnimations?.().forEach(b=>b.cancel());const i=s.bounds,d=yr(l,a);if(!i.width||!d.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const u=i.x-d.x,$=i.y-d.y,r=d.width-i.width-u,c=d.height-i.height-$;l.animate(Xc.map(([b,w])=>({offset:b/kl,left:u*(1-w)+"px",right:r*(1-w)+"px",top:$*(1-w)+"px",bottom:c*(1-w)+"px"})),{duration:kl,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),d=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:d})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Il=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function jl(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function Qc(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(Il))(s.scrollLeft||s.scrollTop)&&n.set(jl(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Il)){const i=n.get(jl(l));i&&l.scrollTo(i)}s.scrollTop=a}}const Aa={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function Ua(e,t,a){const n=Aa[t],s=JSON.stringify(a.scrollContext??[]),l=Qc(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?Zi(e):new Map,d=document.activeElement,u=d?.closest('[role="tablist"]'),$=u&&e.contains(u)?{label:u.getAttribute("aria-label"),index:[...u.querySelectorAll($r)].indexOf(d)}:void 0,r=d?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(d),c=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const b=e.querySelector(`#${t}-content`);b&&(b.dataset.scrollKey=s,l?.(b)),ed(e,$),vo(e,i);const w=e.querySelector(".pacom-unified-rail"),g=w?.querySelector('[aria-current="true"]');w?.addEventListener("focusin",S=>{S.target instanceof HTMLElement&&Fs(w,S.target,!0)}),w&&g&&(r&&g.focus({preventScroll:!0}),Fs(w,g,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function Fs(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),d=a?parseFloat(getComputedStyle(e).paddingLeft):0,u=($,r,c,b)=>$<c?$-c:Math.max(0,r-b);if(n){const $=l.left+e.clientLeft;e.scrollLeft+=u(i.left,i.right,$+d,$+e.clientWidth-d)}if(s){const $=l.top+e.clientTop;e.scrollTop+=u(i.top,i.bottom,$+d,$+e.clientHeight-d)}}const $r='button[role="tab"]:not(:disabled)';function ed(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll($r)],s=u=>n.forEach($=>{$.tabIndex=$===u?0:-1}),l=n.find(u=>u.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),d=i&&n[t.index]||l;s(d),d&&(i&&d.focus({preventScroll:!0}),Fs(a,d)),a.addEventListener("focusout",u=>{(!(u.relatedTarget instanceof Node)||!a.contains(u.relatedTarget))&&s(n.find($=>$.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",u=>{const $=n.indexOf(u.target);if($<0||u.altKey||u.ctrlKey||u.metaKey)return;let r;switch(u.key){case"ArrowLeft":r=($+n.length-1)%n.length;break;case"ArrowRight":r=($+1)%n.length;break;case"Home":r=0;break;case"End":r=n.length-1;break;default:return}u.preventDefault(),s(n[r]);const c=n[r];c&&(c.focus({preventScroll:!0}),Fs(a,c))})}}const ui=["org_admin","project_admin","operator","space_user"],td=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function vt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function mi(e){return e?e.slice(0,16).replace("T"," "):"—"}function ms(e){return e==="deployment"?"系统部署":"运行设置"}async function ad(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,d=a.scope.canViewAuditLogs,u=i||a.role==="operator",$=a.scope.deploymentAccess==="project-directory",r=!$&&a.role!=="space_user";let c="profile";const b=t.mode==="live";let w=[],g=[],S=[],x={state:"loaded"},m={state:"loaded"},h={state:"loaded"};function D(Ie,P){const{status:F,detail:te}=Ia(Ie);return F==="forbidden"?{state:"forbidden",message:`无权查看${P}（403）`}:{state:"error",message:`${P}加载失败：${te}`}}let v="",ee="all",q="all",O="all",J=!1,z=!1,le="",$e=a.displayName,De=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",me=b?"":"138-0013-8072",Me="",Te="";const Ee={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Re(Ie){const[P,F,te,he]=await Promise.allSettled([Ie?t.getSession():Promise.resolve(null),r?t.listOrgMembers():Promise.resolve([]),u?t.listOverrides():Promise.resolve([]),d?t.listAuditLogs():Promise.resolve([])]);F.status==="fulfilled"?(w=F.value,x={state:"loaded"}):(w=[],x=D(F.reason,"成员列表")),te.status==="fulfilled"?(g=te.value,m={state:"loaded"}):(g=[],m=D(te.reason,"限时提权记录")),he.status==="fulfilled"?(S=he.value,h={state:"loaded"}):(S=[],h=D(he.reason,"审计日志")),Ie&&P.status==="fulfilled"&&P.value&&(a=P.value,n(P.value))}async function qe(){await Re(!0),pe()}await Re(!1);function M(){const Ie=["profile"];return r&&Ie.push("members","roles"),u&&Ie.push("overrides"),d&&Ie.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${Ie.map(P=>{const F=Ee[P],te=P==="overrides"?g.filter(he=>he.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${c===P}" data-anav="${P}">
                  ${Le(F.icon,16)}
                  <span>${F.label}</span>
                  ${te>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${te}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function U(){return c==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':c==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':c==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function W(){const Ie=a.scope.activeOverrides.filter(F=>F.status==="active"),P=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${vt(a.roleLabel)}</span>
        </div>
        ${b?`<div class="pacom-settings-card" data-role="profile-readonly">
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
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${vt($e)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${vt(De)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${vt(me)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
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
          ${Ie.length>0?Ie.map(F=>`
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
    `}function K(){if(x.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${vt(x.message??"成员列表加载失败")}</div>`;const Ie=v.trim().toLowerCase(),P=w.filter(F=>ee!=="all"&&F.role!==ee?!1:Ie?`${F.displayName} ${F.email} ${F.roleLabel} ${F.scopeSummary}`.toLowerCase().includes(Ie):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${vt(v)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${ee==="all"?"selected":""}>全部角色（${w.length}）</option>
            ${ui.map(F=>`<option value="${F}" ${ee===F?"selected":""}>${vt(Co[F])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${P.length} / ${w.length} 人</span>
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
    `}function fe(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${ui.map(Ie=>{const P=x.state==="loaded"?w.filter(F=>F.role===Ie).length+" 人":x.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${vt(Co[Ie])}</span>
                  <span class="pacom-setting-desc">${vt(Sl[Ie])}</span>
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
                ${td.map(Ie=>`
                  <tr>
                    <td><strong style="font-weight:450;">${vt(Ie.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${Ie.org_admin.tone}">${vt(Ie.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Ie.project_admin.tone}">${vt(Ie.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Ie.operator.tone}">${vt(Ie.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${Ie.space_user.tone}">${vt(Ie.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function xe(){return m.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${vt(m.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${g.filter(P=>P.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${g.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:g.map(P=>`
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
    `}function Z(){if(h.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${vt(h.message??"审计日志加载失败")}</div>`;const Ie=S.filter(P=>{if(q==="success"&&P.result!=="success"||q==="denied"&&P.result==="success")return!1;if(O!=="all"){const F=`${P.action} ${P.target}`.toLowerCase();if(O==="control"&&!F.includes("control")&&!F.includes("scene")||O==="alarm"&&!F.includes("alarm")&&!F.includes("work")||O==="deploy"&&!F.includes("deploy")&&!F.includes("plan")&&!F.includes("hardware")&&!F.includes("project")&&!F.includes("building")&&!F.includes("floor")&&!F.includes("zone")||O==="settings"&&!F.includes("settings")||O==="override"&&!F.includes("override"))return!1}return!0});return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <select class="pacom-select" name="auditActionCat" data-audit-cat aria-label="按行为类别筛选">
            <option value="all" ${O==="all"?"selected":""}>全部操作类别</option>
            <option value="override" ${O==="override"?"selected":""}>限时提权审批</option>
            <option value="control" ${O==="control"?"selected":""}>设备控制与场景</option>
            <option value="alarm" ${O==="alarm"?"selected":""}>告警与工单处置</option>
            <option value="deploy" ${O==="deploy"?"selected":""}>系统部署与空间</option>
            <option value="settings" ${O==="settings"?"selected":""}>运行设置变更</option>
          </select>
          <div class="pacom-tabs" role="tablist" aria-label="按执行结果筛选">
            <button type="button" class="pacom-tab" role="tab" aria-selected="${q==="all"}" data-audit-filter="all">全部（${S.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${q==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${q==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${Ie.length} 条只读记录</span>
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
              ${Ie.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':Ie.map(P=>`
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
    `}function ie(){const Ie=[];if(J&&l){const P=a.role==="org_admin"?ui:["project_admin","operator","space_user"];Ie.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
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
        </div>`)}if(z&&i){const P=w.filter(F=>F.role==="operator");Ie.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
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
        </div>`)}return Ie.join("")}function pe(){const Ie=Ee[c],P=U();Ua(e,"account",{scrollContext:[c],menu:M(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${vt(a.roleLabel)}</span>`,dialogs:ie(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${P?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${Ie.label}</h2>
                  <p class="pacom-unified-subtitle">${Ie.subtitle}</p>
                </div>
                ${P?`<div class="pacom-unified-head-actions">${P}</div>`:""}
              </div>
              ${Me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${vt(Me)}</span></div>`:""}
              ${Te?`<div class="pacom-alert-banner">${vt(Te)}</div>`:""}
              ${c==="profile"?W():c==="members"?K():c==="roles"?fe():c==="overrides"?xe():Z()}
            </div>
          </div>`}),we()}function we(){e.querySelectorAll("[data-anav]").forEach(P=>{P.addEventListener("click",()=>{c=P.dataset.anav??"profile",Me="",Te="",pe()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",P=>{P.preventDefault();const F=new FormData(P.currentTarget);$e=String(F.get("displayName")??"").trim()||a.displayName,De=String(F.get("jobTitle")??"").trim()||De,me=String(F.get("phone")??"").trim()||me,Me=`已保存个人资料：${$e}（${De}）｜ ${me}`,pe()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{J=!0,z=!1,le="",pe()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{z=!0,J=!1,le="",pe()}),e.querySelectorAll("[data-close-modals]").forEach(P=>{P.addEventListener("click",()=>{J=!1,z=!1,le="",pe()})}),e.querySelectorAll("[data-modal-scrim]").forEach(P=>{P.addEventListener("click",F=>{F.target===P&&(J=!1,z=!1,le="",pe())})});const Ie=e.querySelector("[data-member-search]");en(Ie,P=>{const F=P.currentTarget,te=F.selectionStart??F.value.length;v=F.value,pe();const he=e.querySelector("[data-member-search]");he&&(he.focus(),he.setSelectionRange(te,te))}),e.querySelector("[data-role-filter]")?.addEventListener("change",P=>{ee=P.currentTarget.value,pe()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async P=>{P.preventDefault(),le="",Te="";const F=P.currentTarget;if(F.inert)return;const te=new FormData(F);F.inert=!0;try{const he=await t.inviteOrgMember(String(te.get("email")??""),String(te.get("role")));J=!1,le="",Me=`已向 ${he.email} 发送「${he.roleLabel}」邀请。`,await qe()}catch(he){if(le=he instanceof Error?he.message:String(he),F.isConnected){const Ae=F.querySelector('[data-role="account-modal-error"]'),Xe=Ae??document.createElement("div");Xe.className="pacom-alert-banner",Xe.setAttribute("role","alert"),Xe.setAttribute("data-role","account-modal-error"),Xe.textContent=le,Ae||F.querySelector(".dep-modal-body")?.prepend(Xe)}}finally{F.inert=!1,le&&F.isConnected&&F.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async P=>{P.preventDefault(),le="",Te="";const F=P.currentTarget;if(F.inert)return;const te=new FormData(F);F.inert=!0;try{const he=await t.grantOverride({targetUserId:String(te.get("targetUserId")??""),module:String(te.get("module")??"deployment"),durationHours:Number(te.get("durationHours")??8),reason:String(te.get("reason")??"")});z=!1,le="",Me=`已为「${he.targetUserName}」开启「${ms(he.module)}」${he.durationHours} 小时限时修改权，到期自动收回。`,await qe()}catch(he){if(le=he instanceof Error?he.message:String(he),F.isConnected){const Ae=F.querySelector('[data-role="account-modal-error"]'),Xe=Ae??document.createElement("div");Xe.className="pacom-alert-banner",Xe.setAttribute("role","alert"),Xe.setAttribute("data-role","account-modal-error"),Xe.textContent=le,Ae||F.querySelector(".dep-modal-body")?.prepend(Xe)}}finally{F.inert=!1,le&&F.isConnected&&F.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(P=>{P.addEventListener("click",async()=>{const F=P.dataset.revokeOverride;if(F){Te="";try{const te=await t.revokeOverride(F);Me=`已提前收回「${te.targetUserName}」的「${ms(te.module)}」限时修改权。`,await qe()}catch(te){Te=te instanceof Error?te.message:String(te),pe()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(P=>{P.addEventListener("click",()=>{q=P.dataset.auditFilter??"all",pe()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",P=>{O=P.currentTarget.value??"all",pe()})}pe()}function Gi(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function wr(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!Gi(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Sr(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(d=>[d.targetId,d])).size!==t.results.length||t.results.some(d=>!n.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(d=>d.status==="confirmed").length,i=t.results.filter(d=>d.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function xr(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function io(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function _s(e){return e.status==="degraded"||e.status==="disconnected"}function nd(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function rn(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function zs(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function tn(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const An={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},od={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},sd={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function id(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function ld(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function fi(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function rd(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let d=Na(await t.getSpatialTree(),a.scope);function u(te){return te.level==="floor"?d.floors.some(he=>he.id===te.floorId)?te:{level:"all-projects"}:te.level==="building"?d.buildings.some(he=>he.id===te.buildingId)?te:{level:"all-projects"}:te.level==="project"?d.projects.some(he=>he.id===te.projectId)?te:{level:"all-projects"}:{level:"all-projects"}}let $=u(nn());const r=d.floors.find(te=>te.id===n.get("floor")),c=d.buildings.find(te=>te.id===r?.buildingId);(s||l)&&r&&c&&($={level:"floor",projectId:c.projectId,buildingId:c.id,floorId:r.id});const b=ho();let w=!1,g=[],S=[],x=[],m=l?"workorders":"alarms",h="all",D="all",v="all",ee=t.mode==="demo"?"impact":"time",q=!1,O="",J=s,z=l,le=null,$e=null,De="resolved";const me=new Set,Me=new Map,Te=new Map,Ee=new Set,Re=new Map,qe=new Map;let M=0,U=!1,W="loaded",K="loaded",fe=[],xe="",Z="";function ie(te){if(te.level==="floor")return d.floors.some(he=>he.id===te.floorId)?[te.floorId]:[];if(te.level==="building")return d.buildings.some(he=>he.id===te.buildingId)?d.floors.filter(he=>he.buildingId===te.buildingId).map(he=>he.id):[];if(te.level==="project"){if(!d.projects.some(Ae=>Ae.id===te.projectId))return[];const he=new Set(d.buildings.filter(Ae=>Ae.projectId===te.projectId).map(Ae=>Ae.id));return d.floors.filter(Ae=>he.has(Ae.buildingId)).map(Ae=>Ae.id)}return d.floors.map(he=>he.id)}function pe(te){const he=qe.get(te.id);if(he)return he;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:te.assigneeId??"",tasks:[],history:[]};const Ae=te.id.match(/(\d+)$/),Xe=`WO-2026-${Ae?Ae[1]:te.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,A={estCost:"¥ 450",actualCost:te.status==="closed"?"¥ 380":"--",cmmsNo:Xe,assigneeGroup:"暖通运维组",tasks:[{id:`${te.id}-t1`,label:"核查设备供电与现场指示灯状态",done:te.status!=="open"},{id:`${te.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:te.status==="resolved"||te.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:te.createdAt?te.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${Xe}）`}]};return qe.set(te.id,A),A}async function we(){const te=++M,he=ie($);if(W="loaded",K="loaded",fe=[],he.length===0){U=!1,g=[],S=[],x=[],me.clear(),F();return}const Ae=[],Xe=[],A=[],X=[];let Q=0,ge=0,se=0,ye=0,B=0,L=0;for(let _=0;_<he.length;_+=4){const oe=await Promise.all(he.slice(_,_+4).map(async Pe=>{const[it,Ke,at]=await Promise.allSettled([t.listAlarms(Pe),t.listWorkOrders(Pe),t.getFloorDevices(Pe)]);return{fid:Pe,aRes:it,wRes:Ke,dRes:at}}));if(te!==M)return;for(const{fid:Pe,aRes:it,wRes:Ke,dRes:at}of oe){const I=d.floors.find(de=>de.id===Pe),N=[(I?d.buildings.find(de=>de.id===I.buildingId):void 0)?.name,I?.name].filter(Boolean).join(" ")||Pe,H=Wi(Pe,a.scope,at.status==="fulfilled"?at.value:[],it.status==="fulfilled"?it.value:[],Ke.status==="fulfilled"?Ke.value:[]);if(a.scope.allowedZoneIds?.length&&at.status==="rejected"){const de=Ia(at.reason);de.status==="forbidden"?(ge++,B++):(se++,L++),X.push(`${N} 无法核实功能区的设备范围：${de.detail}`);continue}if(it.status==="fulfilled")Q+=1,Ae.push(...H.alarms);else{const de=Ia(it.reason);de.status==="forbidden"?ge+=1:se+=1,X.push(`${N} 告警：${de.status==="forbidden"?"无权查看（403）":de.detail}`)}if(Ke.status==="fulfilled")ye+=1,Xe.push(...H.orders);else{const de=Ia(Ke.reason);de.status==="forbidden"?B+=1:L+=1,X.push(`${N} 工单：${de.status==="forbidden"?"无权查看（403）":de.detail}`)}if(at.status==="fulfilled")A.push(...Ma(at.value,Pe,a.scope));else{const de=Ia(at.reason);X.push(`${N} 设备资料：${de.status==="forbidden"?"无权查看（403）":de.detail}`)}}}if(te!==M)return;U=!1,g=Ae,S=Xe,x=A,fe=X,W=ge+se===0?"loaded":Q>0?"partial":se===0?"forbidden":"error",K=B+L===0?"loaded":ye>0?"partial":L===0?"forbidden":"error";const ce=new Set(g.filter(_=>_.status==="active"&&!Me.has(_.id)).map(_=>_.id));for(const _ of Array.from(me))ce.has(_)||me.delete(_);S.forEach(_=>pe(_)),F()}function Ie(te){if(!te)return{name:"楼层通用",zone:"当前范围",dev:null};const he=x.find(A=>A.id===te)??null;if(!he)return{name:te,zone:"当前范围",dev:null};const Ae=he.logicalZoneId?d.zones.find(A=>A.id===he.logicalZoneId)?.name??sd[he.logicalZoneId]:void 0,Xe=d.floors.find(A=>A.id===he.floorId)?.name??"当前楼层";return{name:he.name,zone:Ae??Xe,dev:he}}async function P(te){const he=Ie(te.deviceId).dev;if(!he){Re.set(te.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${te.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),J=te.id,F();return}if(he.connectivity==="offline"){Re.set(te.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${he.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),J=te.id,F();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Re.set(te.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),J=te.id,F();return}try{if(Ee.has(te.id))return;Ee.add(te.id);const Ae=Te.get(te.id),Xe=Ae??{requestId:`ftt-alm-${te.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:he.projectId,floorId:he.floorId,objectId:he.id,deviceIds:[he.id]},A=Ae&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Ae.requestId,Ae):await t.runDeploymentDiagnostic(Xe);if(Sr(Xe,A,t.mode).waiting){Te.set(te.id,Xe),Re.set(te.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+Xe.requestId]}),g.some(se=>se.id===te.id)&&F();return}Te.delete(te.id);const Q=A.results.find(se=>se.targetId===he.id),ge=Q?.status==="confirmed";Re.set(te.id,{verdict:ge?"pass":"fail",summary:ge?`自检通过（PASS）：「${he.name}」已收到网关诊断确认回执（${A.requestId}）。`:`自检未通过（FAIL）：「${he.name}」诊断状态 ${Q?.status??"failed"}（${Q?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${A.requestId}（模式：${A.mode}）`,`2. 设备回执状态：${Q?.status??"failed"}${Q?.message?` ｜ ${Q.message}`:""}`]})}catch(Ae){Re.set(te.id,{verdict:"fail",summary:`单机自检请求失败：${Ae instanceof Error?Ae.message:String(Ae)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{Ee.delete(te.id)}g.some(Ae=>Ae.id===te.id)&&(J=te.id,F())}function F(){if(w&&b.deferWhileComposing(F))return;const te=g.filter(B=>B.status==="active"&&!Me.has(B.id)),he=S.filter(B=>!pe(B).cancelled&&(B.status==="open"||B.status==="assigned"||B.status==="in_progress")),Ae=new Set(g.filter(B=>B.status==="acknowledged").map(B=>B.id)).size,Xe=g.filter(B=>Me.has(B.id)).length,A=O.trim().toLowerCase(),X=g.filter(B=>{const L=Me.has(B.id);if(h==="snoozed"){if(!L)return!1}else if(h==="active"){if(B.status!=="active"||L)return!1}else if(h==="acknowledged"){if(B.status!=="acknowledged")return!1}else if(L)return!1;if(v!=="all"&&B.severity!==v)return!1;if(!A)return!0;const ce=Ie(B.deviceId);return`${B.title} ${B.message} ${ce.name} ${ce.zone} ${B.deviceId}`.toLowerCase().includes(A)}),Q=new Map;for(const B of X){const L=Ie(B.deviceId),ce=L.dev?.hardwareBinding?.gatewayId,_=ce?x.find(Ke=>Ke.id===ce&&Ke.floorId===B.floorId):void 0,oe=q?ce?`gw:${B.projectId}:${B.floorId}:${ce}`:`dev:${B.projectId}:${B.floorId}:${B.deviceId}`:B.id,Pe=ce?`根因网关：${_?.name??ce}`:`根因设备：${L.name}`,it=Q.get(oe)??{rootLabel:Pe,items:[]};it.items.push(B),Q.set(oe,it)}const ge=Array.from(Q.values());ee==="impact"&&ge.sort((B,L)=>fi(L.items[0]).costYuan-fi(B.items[0]).costYuan);const se=S.filter(B=>{const L=pe(B);if(D==="cancelled"){if(!L.cancelled)return!1}else if(L.cancelled||D==="open"&&(B.status==="resolved"||B.status==="closed")||D==="resolved"&&B.status!=="resolved"||D==="closed"&&B.status!=="closed")return!1;if(!A)return!0;const ce=Ie(B.deviceId);return`${B.title} ${B.description} ${B.id} ${L.cmmsNo} ${ce.name}`.toLowerCase().includes(A)});Ua(e,"alarms",{scrollContext:[m,$],body:`
          <div class="pacom-workspace-tools">
            ${b.render({placement:"content",tree:d,session:a,scope:$,alarmFloorIds:te.map(B=>B.floorId),isOpen:w})}
            <div class="pacom-workspace-actions">
              ${m==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${q}" data-toggle-group="1" aria-label="按拓扑根因归并">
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
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m==="alarms"}" data-main-tab="alarms">实时告警${U?"":W==="loaded"?`（${g.length-Xe}）`:W==="partial"?`（${g.length-Xe}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m==="workorders"}" data-main-tab="workorders">运维工单${U?"":K==="loaded"?`（${S.length}）`:K==="partial"?`（${S.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${U?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${m==="alarms"&&h==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${W==="forbidden"?"无权查看":W==="error"?"加载失败":`${te.length}<span class="pacom-kpi-unit">条${W==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${m==="workorders"&&D==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${K==="forbidden"?"无权查看":K==="error"?"加载失败":`${he.length}<span class="pacom-kpi-unit">单${K==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${m==="alarms"&&h==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${W==="loaded"||W==="partial"?`${Ae}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${xe?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(xe)}</span></div>`:""}
          ${fe.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${W==="partial"||K==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(fe.slice(0,3).join("；"))}${fe.length>3?` 等 ${fe.length} 项`:""}</div>`:""}
          ${Z?`<div class="pacom-alert-banner">${o(Z)}</div>`:""}

          ${m==="alarms"?`
              <section class="pacom-table-card">
                <div class="pacom-table-toolbar">
                  <div class="pacom-table-toolbar-group" style="flex:1; min-width:min(240px,100%);">
                    <input class="pacom-input" name="alarmSearch" style="max-width:240px;" data-alarm-search placeholder="搜索告警、设备或功能区…" value="${o(O)}" aria-label="搜索告警" />
                    <select class="pacom-select" name="severityFilter" data-severity-filter aria-label="按告警级别筛选">
                      <option value="all" ${v==="all"?"selected":""}>全部级别</option>
                      <option value="critical" ${v==="critical"?"selected":""}>严重</option>
                      <option value="major" ${v==="major"?"selected":""}>重要</option>
                      <option value="minor" ${v==="minor"?"selected":""}>一般</option>
                    </select>
                    <select class="pacom-select" name="alarmSort" data-alarm-sort aria-label="告警排序方式">
                      ${t.mode==="demo"?`<option value="impact" ${ee==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${ee==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${h==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${h==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${h==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${h==="snoozed"}" data-status-pill="snoozed">已忽略（${Xe}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${me.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${me.size}）</button>`:""}
                    <span class="pacom-row-sub">${W==="forbidden"?"无权查看":W==="error"?"加载失败":`共 ${ge.length} 项${W==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${W==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':W==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':ie($).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':ge.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${ge.map(B=>{const L=B.items[0],ce=od[L.severity]??{label:L.severity,cls:"pacom-badge--neutral"},_=Ie(L.deviceId),oe=t.mode==="demo"?ld(L):null,Pe=(Date.now()-Date.parse(L.triggeredAt))/6e4,it=fi(L),Ke=J===L.id,at=Me.get(L.id),I=!!at,T=me.has(L.id),N=Re.get(L.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(L.id)}" data-check-alarm="${o(L.id)}" ${T?"checked":""} ${!i||L.status!=="active"||I?"disabled":""} aria-label="选择 ${o(L.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${ce.cls}">${o(ce.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(L.title)}</span>
                                      ${q?`<span class="pacom-badge pacom-badge--accent">${o(B.rootLabel)}${B.items.length>1?` ｜ 影响 ${B.items.length} 项`:""}</span>`:""}
                                      ${N?`<span class="pacom-badge ${N.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(N.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(L.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(_.name)}</div>
                                    <div class="pacom-row-sub">${o(_.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(it.costLabel)}</div><div class="pacom-row-sub">${o(it.comfortLabel)}</div>`:o(L.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${oe?o(oe.duration):L.status!=="resolved"&&Number.isFinite(Pe)&&Pe>=0?`${Math.floor(Pe)} 分钟`:"暂无数据"}</div>
                                    ${oe?`<div class="pacom-row-sub" style="color:${oe.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(oe.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${I?"pacom-badge--neutral":L.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${I?`忽略 ${o(at?.duration)}`:L.status==="active"?"待处理":L.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${I?`<button class="pacom-btn" data-unsnooze="${o(L.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
                                            ${L.status==="active"?`<button class="pacom-btn" data-mark-actioned="${o(L.id)}" ${i?"":"disabled"}>标记已处置</button>`:""}
                                            ${L.workOrderId?'<span class="pacom-badge pacom-badge--accent">已转单</span>':`<button class="pacom-btn pacom-btn--primary" data-to-wo="${o(L.id)}" ${i?"":"disabled"}>转工单</button>`}
                                          `}
                                      <button class="pacom-btn pacom-btn--ghost" data-expand-alarm="${o(L.id)}">${Ke?"收起":"诊断"}</button>
                                    </div>
                                  </td>
                                </tr>
                                ${Ke?`
                                    <tr class="pacom-table-detail-row">
                                      <td colspan="8">
                                        <div class="pacom-wo-workbench" style="gap:14px;">
                                          <div style="display:flex; flex-direction:column; gap:10px;">
                                            <div style="font-size:13px; color:var(--pacom-text-body);">
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o(id(L))}
                                            </div>
                                            ${at?`<div class="pacom-info-banner">忽略周期：${o(at.duration)} ｜ 原因备注：${o(at.reason)}</div>`:""}
                                            ${N?`
                                                <div class="pacom-banner ${N.verdict==="pass"?"pacom-banner--ok":N.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(N.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${N.steps.map(H=>`<span>${o(H)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(L.id)}</code> ｜ 设备编号 <code>${o(L.deviceId)}</code> ｜ 关联工单 ${o(L.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(L.id)}">${Te.has(L.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!I&&L.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(L.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(L.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(L.deviceId)}" data-device-floor="${o(L.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&le===L.id?`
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
              ${(()=>{const B=z?S.find(L=>L.id===z)??null:null;if(B){const L=Ie(B.deviceId),ce=pe(B),_=!!(!i||ce.cancelled||B.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(B.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(B.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?ce.cmmsNo:B.id)}</span>
                        ${ce.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(B.id)}" data-wo-status="${o(B.id)}" aria-label="更新工单状态" ${_?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(oe=>`<option value="${oe}" ${B.status===oe?"selected":""}>${An[oe]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${ce.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${$e===B.id?`
                        <form data-close-wo-form="${o(B.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${An[De]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
                          <div class="pacom-work-order-fields">
                            <input class="pacom-input" name="cause" placeholder="故障根因（如：Modbus 端子松动）" value="${o(ce.cause??"")}" required />
                            <input class="pacom-input" name="solution" placeholder="处置方案（如：紧固端子并重启采集确认回读）" value="${o(ce.solution??"")}" required />
                            <input class="pacom-input" name="actualCost" placeholder="实际费用（如 ¥380）" value="${o(ce.actualCost==="--"?"":ce.actualCost)}" />
                          </div>
                          <div style="display:flex; justify-content:flex-end; gap:8px;">
                            <button class="pacom-btn" type="button" data-cancel-close-wo="1">取消</button>
                            <button class="pacom-btn pacom-btn--primary" type="submit" ${i?"":"disabled"}>保存并更新状态</button>
                          </div>
                        </form>`:""}
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(B.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(L.name)}</span><span>负责人</span><span>${o(B.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(B.createdAt)}</span><span>更新时间</span><span>${o(B.updatedAt)}</span></div>
                      ${B.deviceId?`<button class="pacom-btn" data-locate-home="${o(B.deviceId)}" data-device-floor="${o(B.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(B.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${ce.tasks.map(oe=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(oe.id)}" data-wo-task="${o(B.id)}" data-task-id="${o(oe.id)}" ${oe.done?"checked":""} ${_?"disabled":""} />
                                    <span>${o(oe.label)}</span>
                                  </span>
                                  ${oe.unit?`<span class="pacom-row-sub">实测：${o(oe.reading??"--")} ${o(oe.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${ce.history.map(oe=>`<span>• <span class="pacom-row-sub">${o(oe.at)}</span> — ${o(oe.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(B.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(ce.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(L.name)}（${o(L.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(ce.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(ce.estCost)} / 实际 ${o(ce.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(ce.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(ce.solution??"待完单填写")}</span>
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
                      <input class="pacom-input" name="woSearch" style="max-width:240px;" data-alarm-search placeholder="搜索工单标题、编号或设备…" value="${o(O)}" aria-label="搜索工单" />
                      <div class="pacom-tabs" role="group" aria-label="工单状态筛选">
                        <button class="pacom-tab" aria-pressed="${D==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${D==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${D==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${D==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${D==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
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
                            ${se.map(L=>{const ce=Ie(L.deviceId),_=pe(L),oe=!!(!i||_.cancelled||L.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(L.title)}</span>
                                        ${_.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(L.description)} ｜ <code>${o(L.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(ce.name)}</div>
                                      <div class="pacom-row-sub">${o(ce.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(L.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(_.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(_.assigneeGroup)} ｜ 预估 ${o(_.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(L.id)}" data-wo-status="${o(L.id)}" aria-label="更新工单状态" ${oe?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(Pe=>`<option value="${Pe}" ${L.status===Pe?"selected":""}>${An[Pe]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${_.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(L.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${$e===L.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(L.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${An[De]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
    `}),b.bind(e,{onToggle:()=>{w=!w,F(),w&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{w=!1},onPick:B=>{$=B,g=[],S=[],x=[],U=!0,me.clear(),J=null,z=null,le=null,$e=null,xe="",Z="",F(),we()}}),e.querySelectorAll("[data-main-tab]").forEach(B=>{B.addEventListener("click",()=>{m=B.dataset.mainTab??"alarms",xe="",F()})}),e.querySelectorAll("[data-kpi-filter]").forEach(B=>{B.addEventListener("click",()=>{const L=B.dataset.kpiFilter;xe="",L==="workorders"?(m="workorders",D=D==="open"?"all":"open"):(L==="active"||L==="acknowledged")&&(m="alarms",h=h===L?"all":L),F()})}),e.querySelectorAll("[data-status-pill]").forEach(B=>{B.addEventListener("click",()=>{h=B.dataset.statusPill??"all",F()})}),e.querySelectorAll("[data-wo-pill]").forEach(B=>{B.addEventListener("click",()=>{D=B.dataset.woPill??"all",F()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{xe="",we()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{q=!q,F()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",B=>{v=B.currentTarget.value,F()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",B=>{ee=B.currentTarget.value??"impact",F()});const ye=e.querySelector("[data-alarm-search]");en(ye,B=>{const L=B.currentTarget,ce=L.selectionStart??L.value.length;O=L.value,F();const _=e.querySelector("[data-alarm-search]");_&&(_.focus(),_.setSelectionRange(ce,ce))}),e.querySelectorAll("[data-check-alarm]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const L=B.dataset.checkAlarm;L&&(B.checked?me.add(L):me.delete(L),F())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Z="";const B=new Set(g.filter(ce=>ce.status==="active"&&!Me.has(ce.id)).map(ce=>ce.id)),L=Array.from(me).filter(ce=>B.has(ce));if(L.length===0){me.clear(),F();return}try{for(const ce of L)await t.acknowledgeAlarm(ce,"告警中心批量确认");me.clear(),xe=`已批量确认 ${L.length} 条告警。`,await we()}catch(ce){Z=ce instanceof Error?ce.message:String(ce),F()}}),e.querySelectorAll("[data-expand-alarm]").forEach(B=>{B.addEventListener("click",()=>{const L=B.dataset.expandAlarm??null;J=J===L?null:L,le=null,F(),L&&e.querySelector(`[data-expand-alarm="${CSS.escape(L)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(B=>{B.addEventListener("click",()=>{const L=B.dataset.expandWo??null;z=z===L?null:L,F(),L&&e.querySelector(`[data-expand-wo="${CSS.escape(L)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(B=>{B.addEventListener("click",()=>{const L=g.find(ce=>ce.id===B.dataset.runFtt);L&&P(L)})}),e.querySelectorAll("[data-open-snooze]").forEach(B=>{B.addEventListener("click",()=>{i&&(le=B.dataset.openSnooze??null,F())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{le=null,F()}),e.querySelectorAll("[data-snooze-form]").forEach(B=>{B.addEventListener("submit",L=>{if(L.preventDefault(),!i)return;const ce=B.dataset.snoozeForm;if(!ce)return;const _=new FormData(B),oe=String(_.get("duration")??"24h"),Pe=String(_.get("reason")??"").trim()||"现场核查中";Me.set(ce,{duration:oe,reason:Pe}),me.delete(ce),le=null,xe=`已限时忽略该告警（${oe} ｜ ${Pe}），可在「已忽略」页签中随时恢复。`,F()})}),e.querySelectorAll("[data-unsnooze]").forEach(B=>{B.addEventListener("click",()=>{if(!i)return;const L=B.dataset.unsnooze;L&&(Me.delete(L),xe="已恢复该告警的实时监控。",F())})}),e.querySelectorAll("[data-go-ts]").forEach(B=>{B.addEventListener("click",()=>{const L=B.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(L)}`})}),e.querySelectorAll("[data-locate-home]").forEach(B=>{B.addEventListener("click",()=>{const L=B.dataset.locateHome??"",ce=B.dataset.deviceFloor;window.location.hash=L&&ce?`#home?${new URLSearchParams({floor:ce,device:L})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Z="";const L=B.dataset.markActioned;try{await t.acknowledgeAlarm(L,"现场自处理完成（Mark Actioned）"),me.delete(L),xe="已确认该告警并记录现场处理说明。",await we()}catch(ce){Z=ce instanceof Error?ce.message:String(ce),F()}})}),e.querySelectorAll("[data-to-wo]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Z="";const L=g.find(ce=>ce.id===B.dataset.toWo);if(L)try{await t.createWorkOrder({floorId:L.floorId,deviceId:L.deviceId,alarmId:L.id,title:`处置告警：${L.title}`,description:L.message}),xe=`已将「${L.title}」转为运维工单。`,await we()}catch(ce){Z=ce instanceof Error?ce.message:String(ce),F()}})}),e.querySelectorAll("[data-wo-status]").forEach(B=>{B.addEventListener("change",async()=>{if(!i)return;const L=B.dataset.woStatus,ce=B.value;if(Z="",ce==="cancelled"){if(t.mode!=="demo")return;const _=S.find(oe=>oe.id===L);if(_){const oe=pe(_);oe.cancelled=!0,oe.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),xe="工单已移入「已取消」分类并锁定编辑。",F()}return}if(t.mode==="demo"&&(ce==="resolved"||ce==="closed")){$e=L,De=ce,F();return}try{B.disabled=!0;const _=await t.updateWorkOrderStatus(L,ce);if(_?.id!==L||_.status!==ce)throw new Error("尚未收到该工单的状态确认。");const oe=S.find(Pe=>Pe.id===L);oe&&pe(oe).history.unshift({at:"刚刚",text:`状态变更为「${An[ce]}」`}),xe="工单状态已更新。",await we()}catch(_){Z=_ instanceof Error?_.message:String(_),await we()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{$e=null,F()}),e.querySelectorAll("[data-close-wo-form]").forEach(B=>{B.addEventListener("submit",async L=>{if(L.preventDefault(),!i||t.mode!=="demo")return;const ce=B.dataset.closeWoForm,_=new FormData(B),oe=String(_.get("cause")??"").trim(),Pe=String(_.get("solution")??"").trim(),it=String(_.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(ce,De);const Ke=S.find(at=>at.id===ce);if(Ke){const at=pe(Ke);at.cause=oe,at.solution=Pe,it&&(at.actualCost=it),at.history.unshift({at:"刚刚",text:`流转至「${An[De]}」｜ 根因：${oe}`})}$e=null,z=ce,xe=`工单已更新为「${An[De]}」，根因与方案已沉淀归档。`,await we()}catch(Ke){Z=Ke instanceof Error?Ke.message:String(Ke),F()}})}),e.querySelectorAll("[data-wo-task]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const L=S.find(oe=>oe.id===B.dataset.woTask);if(!L)return;const _=pe(L).tasks.find(oe=>oe.id===B.dataset.taskId);_&&(_.done=B.checked),F()})})}await we()}function ka(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const cd=Le("chevron-down",12),fs=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],dd={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},pd=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Ha=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function kr(e){return e<Ha.length?"none":`${4+Math.floor(e/Ha.length)*2} 3`}function Ci(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Ha[e%Ha.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${kr(e)}"/></svg>`}function qi(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Ha.length}function ud(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=qi(l);let d=0,u=i;for(;s.has(u);)d++,u=Math.floor(d/Ha.length)*Ha.length+(i+d)%Ha.length;n.set(l,u),s.add(u)}return n}function md(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function fd(e,t){const a=Math.max(...e.series.map(b=>Math.max(b.value,b.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),d=228,u=184,$=132,r=[0,.25,.5,.75,1].map(b=>{const w=Math.round(u-b*$);return`<line x1="${l-8}" y1="${w}" x2="${i-18}" y2="${w}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${b===0?"0":"3 3"}" />`}).join(""),c=e.series.map((b,w)=>{const g=l+w*(n+s),S=Math.max(0,Math.round(b.value/a*$)),x=u-S,m=typeof b.baseline=="number"&&b.value>b.baseline*1.08,h=m?`<rect x="${g-8}" y="34" width="${n+16}" height="${u-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",D=typeof b.baseline=="number"?`<line x1="${g-5}" y1="${Math.round(u-b.baseline/a*$)}" x2="${g+n+5}" y2="${Math.round(u-b.baseline/a*$)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",v=t&&(m||w===1)?`<g><title>${m?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${g+n/2}" cy="18" r="7" fill="${m?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${g+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${m?"!":"S"}</text></g>`:"",ee=b.value>=1e4?`${(b.value/1e3).toFixed(1)}k`:b.value.toLocaleString("en-US");return`
        ${h}
        ${D}
        ${v}
        <g>
          <title>${o(b.label)}：实测 ${b.value.toLocaleString("en-US")} ${o(e.unit)}${b.baseline!==void 0?` / 基线 ${b.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${g}" y="${x}" width="${n}" height="${S}" rx="7" fill="${m?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${g+n/2}" y="${x-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${ee}</text>
        <text x="${g+n/2}" y="${u+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(b.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${d}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${r}
      ${c}
    </svg>
  `}function gd(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function vd(e){const t=e.points.filter(d=>typeof d=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((d,u)=>d+u,0)/t.length,l=e.points[e.points.length-1],i=d=>Math.abs(d)<100&&!Number.isInteger(d)?d.toFixed(1):Math.round(d).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function bd(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,d)=>{const x=[];for(const z of i)for(const le of z.points)typeof le=="number"&&x.push(le);const m=x.length?Math.min(...x)*.92:0,h=x.length?Math.max(...x)*1.08:100,D=Math.max(h-m,1),v=[0,.5,1].map(z=>{const le=Math.round(26+106*(1-z)),$e=(m+D*z).toFixed(D<15?1:0);return`
          <line x1="44" y1="${le}" x2="662" y2="${le}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${z===0?"0":"3 3"}" />
          <text x="38" y="${le+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${$e}</text>
        `}).join(""),ee=n.map((z,le)=>`<text x="${44+le/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${z}</text>`).join(""),q=i.map((z,le)=>{const $e=Ha[z.colorIdx%Ha.length],De=z.points,me=[];let Me=44,Te=26+106/2,Ee=!1;De.forEach((qe,M)=>{const U=44+M/(De.length-1)*618;if(typeof qe=="number"){const W=26+106*(1-(qe-m)/D);me.push(`${U.toFixed(1)},${W.toFixed(1)}`),Me=U,Te=W}else Ee=!0});const Re=a?De.map((qe,M)=>{if(typeof qe!="number")return null;const U=44+M/(De.length-1)*618,K=26+106*(1-(qe*.96-m)/D);return`${U.toFixed(1)},${K.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Re?`<polyline fill="none" stroke="${$e}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Re}" />`:""}
          ${me.length?`<polyline fill="none" stroke="${$e}" stroke-width="2" stroke-dasharray="${kr(z.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${me.join(" ")}" />`:""}
          ${Ee?`<line x1="${Me.toFixed(1)}" y1="${Te.toFixed(1)}" x2="662" y2="${Te.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Te-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),O=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,J=i.map((z,le)=>{const $e=vd(z);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${Ci(z.colorIdx)}${o(z.deviceName)} ｜ ${o(z.label)}</span></td>
            <td><strong>${o($e.curr)}</strong> <span class="pacom-row-sub">${o(z.unit)}</span></td>
            <td>${o($e.min)} <span class="pacom-row-sub">${o(z.unit)}</span></td>
            <td>${o($e.avg)} <span class="pacom-row-sub">${o(z.unit)}</span></td>
            <td>${o($e.max)} <span class="pacom-row-sub">${o(z.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(d)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((z,le)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${Ci(z.colorIdx)}${o(z.deviceName)}｜${o(z.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${v}
          ${ee}
          ${O}
          ${q}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(d)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${J}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const d=l.get(i.unit)??[];d.push(i),l.set(i.unit,d)}return Array.from(l.entries()).map(([i,d])=>s(d,`按单位分组泳道（${i}）`)).join("")}function hd(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map(ka).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map(ka).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function yd(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(d=>`${d.deviceName}｜${d.label}(${d.unit})`)].map(ka).join(","),n=t.map((d,u)=>[d,...e.map($=>$.points[u]??"No Data")].map(ka).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function $d(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),d=n.get("points"),u=n.get("mode"),$=n.get("interval");let r=s==="timeseries"?"timeseries":l&&fs.some(Q=>Q.id===l)?l:"energy",c="7d",b="2026-11-16",w="2026-11-23";const g=await t.getSpatialTree(),S=Na(g,a.scope),x=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",m=t.mode!=="demo";function h(Q){if(S.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(Q.level==="all-projects")return{scope:Q,scopeId:"",scopeLabel:"全部项目",floorIds:S.floors.map(L=>L.id)};const ge=S.floors[0],se=ge?S.buildings.find(L=>L.id===ge.buildingId):S.buildings[0],ye=se?S.projects.find(L=>L.id===se.projectId):S.projects[0],B=()=>ge&&se&&ye?{scope:{level:"floor",projectId:ye.id,buildingId:se.id,floorId:ge.id},scopeId:ge.id,scopeLabel:`${ye.name} / ${se.name} / ${ge.name}`,floorIds:[ge.id]}:se&&ye?{scope:{level:"building",projectId:ye.id,buildingId:se.id},scopeId:x?"":se.id,scopeLabel:`${ye.name} / ${se.name}`,floorIds:[]}:{scope:{level:"project",projectId:ye.id},scopeId:x?"":ye.id,scopeLabel:ye.name,floorIds:[]};if(Q.level==="floor"){const L=S.floors.find(ce=>ce.id===Q.floorId);if(L){const ce=S.buildings.find(oe=>oe.id===L.buildingId),_=ce?S.projects.find(oe=>oe.id===ce.projectId):void 0;return{scope:{level:"floor",projectId:_?.id??Q.projectId,buildingId:ce?.id??Q.buildingId,floorId:L.id},scopeId:L.id,scopeLabel:[_?.name,ce?.name,L.name].filter(Boolean).join(" / "),floorIds:[L.id]}}return B()}if(Q.level==="building"){const L=S.buildings.find(ce=>ce.id===Q.buildingId);if(L){const ce=S.projects.find(_=>_.id===L.projectId);return{scope:{level:"building",projectId:ce?.id??Q.projectId,buildingId:L.id},scopeId:x?"":L.id,scopeLabel:[ce?.name,L.name].filter(Boolean).join(" / "),floorIds:S.floors.filter(_=>_.buildingId===L.id).map(_=>_.id)}}return B()}if(Q.level==="project"){const L=S.projects.find(ce=>ce.id===Q.projectId);if(L){const ce=new Set(S.buildings.filter(_=>_.projectId===L.id).map(_=>_.id));return{scope:{level:"project",projectId:L.id},scopeId:x?"":L.id,scopeLabel:L.name,floorIds:S.floors.filter(_=>ce.has(_.buildingId)).map(_=>_.id)}}return B()}return B()}const D=h(nn());let v=D.scope;const ee=ho();let q=!1,O=D.scopeId,J=D.scopeLabel,z=D.floorIds,le="chart",$e=!m,De="breakdown",me=!1,Me=[],Te=null,Ee=null,Re=0,qe=0,M=[],U=!1,W="",K=[];const fe=new Map;let xe=[],Z=new Map;const ie=new Set,pe=new Set;let we=[];function Ie(Q){if(fe.clear(),xe=[],m){ie.clear(),pe.clear(),we=[];return}K.forEach(se=>{const ye=gd(se).map(B=>({...B,colorIdx:qi(B.id)}));fe.set(se.id,ye),xe.push(...ye)}),ie.clear(),pe.clear();const ge=[];if(Q&&d?d.split(",").forEach(se=>{xe.some(ye=>ye.id===se)&&ge.push(se)}):Q&&i&&fe.has(i)&&(fe.get(i)??[]).slice(0,2).forEach(se=>ge.push(se.id)),!ge.length){const se=K.find(L=>L.category==="hvac"),ye=K.find(L=>L.category==="sensor"),B=K.find(L=>L.category==="lighting");se&&(fe.get(se.id)??[]).slice(0,2).forEach(L=>ge.push(L.id)),ye&&(fe.get(ye.id)??[]).slice(0,1).forEach(L=>ge.push(L.id)),B&&(fe.get(B.id)??[]).slice(0,1).forEach(L=>ge.push(L.id)),ge.length||xe.slice(0,3).forEach(L=>ge.push(L.id))}ge.forEach(se=>ie.add(se)),K.filter((se,ye)=>ye<2||(fe.get(se.id)??[]).some(B=>ie.has(B.id))).forEach(se=>pe.add(se.id)),we=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:xe.filter(se=>se.pointKey==="temp"||se.pointKey==="setpoint"||se.pointKey==="co2").slice(0,4).map(se=>se.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:xe.filter(se=>se.pointKey==="dimming"||se.pointKey==="power").slice(0,4).map(se=>se.id),mode:"grouped",interval:"15m"}]}async function P(Q){if(m)return;const ge=++qe,se=[...z];Q||(K=[],Ie(!1));const ye=await Promise.allSettled(se.map(async B=>Ma(await t.getFloorDevices(B),B,a.scope)));ge===qe&&(M=se.filter((B,L)=>ye[L]?.status==="rejected"),K=ye.flatMap(B=>B.status==="fulfilled"?B.value:[]),Ie(Q),!Q&&r==="timeseries"&&X())}await P(!0);let F=u==="shared"||u==="grouped"?u:"grouped",te=$==="15m"||$==="1h"||$==="1d"?$:"1h",he=!1,Ae="";function Xe(){return c==="custom"&&!m?"30d":c==="custom"?"7d":c}async function A(){const Q=++Re,ge=O,se=J,ye=r==="timeseries"?"energy":r,B=Xe();if(!ge){Te=null,Ee=null,Me=[],W="";const L=new Set(z),ce=x?S.floors.filter(oe=>L.has(oe.id)).map(oe=>{const Pe=S.buildings.find(Ke=>Ke.id===oe.buildingId),it=S.projects.find(Ke=>Ke.id===Pe.projectId);return{id:oe.id,label:[it.name,Pe.name,oe.name].join(" / "),key:ra({level:"floor",projectId:it.id,buildingId:Pe.id,floorId:oe.id})}}):S.projects.map(oe=>({id:oe.id,label:oe.name,key:ra({level:"project",projectId:oe.id})}));if(U=ce.length>0&&r!=="timeseries",X(),!U)return;const _=await Promise.all(ce.map(async oe=>{try{const Pe=await t.getAnalysisReport(ye,B,oe.id);if(Pe.scopeId!==oe.id||Pe.category!==ye||Pe.range!==B)throw Error("返回的报表范围不符");const it=Pe.kpis[0];return{...oe,value:it?[it.label,it.value,it.unit].filter(Boolean).join(" "):"暂无指标"}}catch(Pe){return{...oe,value:Ia(Pe).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(Q!==Re)return;Me=_,U=!1,X();return}U=!0,W="",X();try{const L=await t.getAnalysisReport(ye,B,ge);if(Q!==Re)return;if(L?.scopeId!==ge||L.category!==ye||L.range!==B)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Te=L,Ee={scopeId:ge,scopeLabel:se,category:ye,range:B},U=!1,X()}catch(L){if(Q!==Re)return;Te=null,Ee=null,U=!1,W=L instanceof Error?L.message:String(L),X()}}function X(){if(q&&ee.deferWhileComposing(X))return;if(!S.projects.length){Ua(e,"analysis",{scrollContext:[r,ra(v)],body:`
          <div class="pacom-workspace-tools">
            ${ee.render({placement:"content",tree:S,session:a,scope:v,isOpen:q})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const Q=r==="timeseries",ge=r==="timeseries"?"energy":r,se=Xe(),ye=!!(!U&&!W&&Te&&Ee&&Ee.scopeId===O&&Ee.category===ge&&Ee.range===se),B=fs.find(I=>I.id===ge)??fs[0],L=ye?Te:null,ce=v.level==="floor"?v.floorId:null,_=ce?S.floors.find(I=>I.id===ce):S.floors.find(I=>z.includes(I.id)&&!!I.plan?.imageUrl),oe=L?L.zoneBreakdown.filter(I=>I.status==="warning"):[],Pe=dd[ge],it=L?Math.max(...L.zoneBreakdown.map(I=>I.value),1):1,Ke=xe.filter(I=>ie.has(I.id));Z=ud(Ke.map(I=>I.id),Z);for(const I of xe)I.colorIdx=Z.get(I.id)??qi(I.id);const at=Q?!M.length&&!m&&!U&&Ke.length>0:ye;Ua(e,"analysis",{scrollContext:[r,ra(v)],body:`
          <div class="pacom-workspace-tools">
            ${ee.render({placement:"content",tree:S,session:a,scope:v,isOpen:q})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${c==="today"?"selected":""}>今日</option>
                <option value="7d" ${c==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${c==="30d"?"selected":""}>近 30 天</option>
                ${m?"":`<option value="custom" ${c==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${at?"":"disabled"}>导出 CSV</button>
              ${!Q&&O?`<button class="pacom-btn ${me?"pacom-btn--primary":""}" data-toggle-canvas="1">${me?"关闭对照":"空间对照"}</button>`:""}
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
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(b)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(w)}" data-custom-end />
                </div>
              </div>`:""}


        ${!O&&!Q?`<section class="pacom-settings-card pacom-project-directory" aria-label="${x?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${x?"授权楼层":"项目"} · ${B?.label??ge}</h3>
                ${U?'<p role="status">正在读取各范围的报表…</p>':Me.map(I=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o(I.key)}">
                <strong>${o(I.label)}</strong><span>${o(I.value)} ${Le("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:Q?m?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${M.length?`<p role="status">${M.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${Ke.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${we.map(I=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o(I.id)}">${Le("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o(I.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${K.map(I=>{const T=fe.get(I.id)??[],N=pe.has(I.id),H=T.filter(de=>ie.has(de.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o(I.id)}" style="cursor:pointer; justify-content:space-between;" title="${o(I.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${N?"0deg":"-90deg"}); opacity:0.65;">${cd}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o(I.name)}</div>
                                <div class="pacom-row-sub">${T.length} 个测点 ｜ ${I.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${H>0?`<span class="pacom-badge pacom-badge--accent">${H}</span>`:""}
                          </button>
                          ${N?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${T.map(de=>{const _e=ie.has(de.id);return`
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
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Le("clock",12)} 排程(S) ｜ ${Le("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${he}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${te==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${te==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${te==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${F==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${F==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${bd(Ke,F,he)}
              </div>
            </div>`:W?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(W)}</div>
              </div>`:L?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${L.kpis.map(I=>{const T=md(I.value,I.unit);return`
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
                    <h2 class="pacom-section-title">${o(B?.label??"趋势")}趋势（${o(L.unit)}）</h2>
                    ${m?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(J)} ｜ 更新于 ${o(L.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${m?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${$e}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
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
                      ${oe.length>0?`关注：${oe.map(I=>o(I.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:m?"":`${o(B?.desc??"空间运行洞察")} ｜ ${o(Pe.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${le==="chart"?L.series.length?fd(L,$e&&!m):"<p>当前期间暂无趋势记录</p>":`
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
                            ${L.series.map(I=>{const T=typeof I.baseline=="number"&&I.value>I.baseline*1.08;return`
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
                          ${L.zoneBreakdown.map(I=>{const T=Math.max(0,Math.round(I.value/it*100));return`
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
                    <h2 class="pacom-section-title">${me?`${o(_?.name??"当前范围")} 空间对照预览`:m?"报表范围":ge==="energy"&&De==="load"?"峰谷负荷分布（Load Profile）":Pe.title}</h2>
                    ${!m&&!me&&ge==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${De==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${De==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${me?"与首页状态独立":m?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${me?_?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(_.plan.imageUrl)}" alt="${o(_.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':m?`<strong>${o(J)}</strong><span class="pacom-row-sub">已返回 ${L.series.length} 个统计时段、${L.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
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
                        ${(ge==="energy"&&De==="load"?pd:Pe.items).map(I=>`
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
                      <strong>正在加载 ${o(J)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),ee.bind(e,{onToggle:()=>{q=!q,X(),q&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{q=!1},onPick:I=>{const T=h(I);v=T.scope,O=T.scopeId,J=T.scopeLabel,z=T.floorIds,Ee=null,P(!1),A()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{P(!1)}),e.querySelectorAll("[data-cat]").forEach(I=>{I.addEventListener("click",()=>{r=I.dataset.cat??"energy",Ae="",r==="timeseries"?X():A()})}),e.querySelector("[data-range-select]")?.addEventListener("change",I=>{c=I.currentTarget.value??"7d",A()}),e.querySelector("[data-custom-start]")?.addEventListener("change",I=>{b=I.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",I=>{w=I.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach(I=>{I.addEventListener("click",()=>{le=I.dataset.chartMode??"chart",X()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{$e=!$e,X()}),e.querySelectorAll("[data-energy-right]").forEach(I=>{I.addEventListener("click",()=>{De=I.dataset.energyRight??"breakdown",X()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{Q?at&&yd(Ke):ye&&L&&hd(L)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{me=!me,X()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach(I=>{I.addEventListener("click",()=>{const T=I.dataset.tsExpand;T&&(pe.has(T)?pe.delete(T):pe.add(T),X())})}),e.querySelectorAll("[data-ts-point]").forEach(I=>{I.addEventListener("change",()=>{const T=I.dataset.tsPoint;T&&(I.checked?ie.add(T):ie.delete(T),Ae="",X())})}),e.querySelectorAll("[data-ts-mode]").forEach(I=>{I.addEventListener("click",()=>{F=I.dataset.tsMode??"grouped",X()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",I=>{te=I.currentTarget.value??"1h",X()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{he=!he,X()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const T=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(ie).join(","))}&mode=${F}&interval=${te}`,N=`${window.location.origin}${window.location.pathname}${T}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(N).catch(()=>{}),window.history.replaceState(null,"",T),Ae=`已复制分享链接（含 ${ie.size} 个测点、${F==="grouped"?"按单位分组":"单图叠合"}、${te} 粒度）。`,X()}),e.querySelectorAll("[data-load-fav]").forEach(I=>{I.addEventListener("click",()=>{const T=we.find(N=>N.id===I.dataset.loadFav);T&&(ie.clear(),T.pointIds.forEach(N=>{ie.add(N);const H=N.split(":")[0];H&&pe.add(H)}),F=T.mode,te=T.interval,Ae=`已加载收藏视图「${T.name}」。`,X())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(ie.size===0)return;const I=`自定义对比 #${we.length+1}（${ie.size} 测点）`;we.push({id:`fav-${Date.now()}`,name:I,pointIds:Array.from(ie),mode:F,interval:te}),Ae=`已保存当前时序配置为「${I}」。`,X()})}await A()}const Ir={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function Wa(e){return!!e&&Object.hasOwn(Ir,e)}function bo(e){return Wa(e)?Ir[e]:e?"待核对":"未记录"}function Rn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function jr(e){return Rn(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Ho(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function qo(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function Ai(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!Wa(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Ho(a,t),valid:Rn(a),point:a}}function Er(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${Le("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function wd(e,t){const a=e.location;if(!a?.confirmed||!Rn(a)||!Wa(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function El(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function Sd(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),d=i.find(g=>g.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};function u(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const S=a.querySelector(".dep-fit-area");S&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(x=>El(x,S,t.floorZoom))}const g=n?.querySelector(".pacom-plan-img");g&&n&&El(g,n)}function $(g){if(!l)return;const S=l.getBoundingClientRect(),x=g.getBoundingClientRect();x.top<S.top?l.scrollTop+=x.top-S.top:x.bottom>S.bottom&&(l.scrollTop+=x.bottom-S.bottom)}s?.addEventListener("keydown",g=>{if(!(g.target instanceof HTMLButtonElement))return;const S=i.indexOf(g.target);if(S<0)return;const x={ArrowUp:S-1,ArrowDown:S+1,Home:0,End:i.length-1}[g.key];if(x===void 0)return;g.preventDefault();const m=i[Math.max(0,Math.min(x,i.length-1))];i.forEach(h=>{h.tabIndex=h===m?0:-1}),m.focus({preventScroll:!0}),$(m)}),s?.querySelectorAll("[data-rail-scroll]").forEach(g=>g.onclick=()=>l?.scrollBy({top:(g.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(g=>g.onclick=()=>{t.floorZoom=g.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(g.dataset.spatialZoom))*10)/10)),u()});const r=a?.querySelector("[data-floor-inspector]"),c=()=>{r&&(r.textContent=t.detail?"收起详情":"展开详情",r.setAttribute("aria-expanded",String(t.detail)))};r&&(r.onclick=()=>{t.detail=!t.detail,c(),u()},c());const b=new ResizeObserver(u);[a,a?.querySelector(".dep-fit-area"),n,l].forEach(g=>{g&&b.observe(g)});const w=new MutationObserver(()=>u());return a&&w.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",u,!0),u(),d&&$(d),()=>{b.disconnect(),w.disconnect(),e.removeEventListener("load",u,!0)}}function xd(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Le("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Le("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Le("minus",16)}</button></div>`}function Mi(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function gi(e){const t=new Map;for(const a of e.tree.buildings){const n=t.get(a.projectId);n?n.push(a.id):t.set(a.projectId,[a.id])}return e.tree.projects.map(a=>({project:a,buildingIds:t.get(a.id)??[],partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Xt=e=>"building"in e?e.building:e.project,Wo=e=>"building"in e?"楼宇":"项目";function Ll(e,t){return e.tree.buildings.filter(a=>a.projectId===t.id).map(a=>{const n=e.tree.floors.filter(d=>d.buildingId===a.id),s=!e.hasFullSpatialInventory,l=n.filter(d=>d.kind==="above").length,i=n.filter(d=>d.kind==="below").length;return{building:a,project:t,buildingIds:[a.id],partial:s,floorCount:l+i,floors:i?`${l}，地下 ${i}`:String(l),editable:e.canEdit&&e.caps.updateBuilding&&e.session.scope.allowedBuildingIds.includes(a.id)}}).sort((a,n)=>a.building.name.localeCompare(n.building.name,"zh-CN",{numeric:!0}))}const kd=[["cards","卡片","layout-grid"],["map","地图","map"],["list","列表","list"]];function Id(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+kd.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}">${Le(n)}<span class="catalog-view-label" aria-hidden="true">${a}</span></button>`).join("")+"</div>"}function jd(e,t=!1){const a=Xt(e),n=Wo(e),s=t?"pd-thumb":"pd-cover",l="暂无"+n+"图片",i=`<span class="pd-placeholder-mark" aria-hidden="true">${Le("image",t?16:20)}${t?"":'<span class="pd-missing-caption">'+l+"</span>"}</span>`,d=a.imageUrl?.trim();return`<span class="${s}${d?"":" is-placeholder"}" role="img" aria-label="${o(a.name)}${d?"封面":l}">
    ${d?`<img alt="" src="${o(d)}"><template>${i}</template>`:i}</span>`}function Lr(e,t){const a=Xt(e),n="building"in e;return`<button type="button" class="${t}" ${n?"data-drill-building":"data-open-project"}="${o(a.id)}" aria-label="打开${o(a.name)}">${o(a.name)}</button>`}function Fi(e,t){const a=Xt(e),n=Wo(e),s="building"in e,l=o("catalog-menu-"+t+"-"+a.id),i=d=>`<button type="button" role="menuitem" tabindex="-1" ${d?s?"data-edit-catalog-building":"data-edit-catalog-project":s?"data-view-catalog-building":"data-open-project"}="${o(a.id)}">${Le(d?"pencil-line":"eye")}<span>${d?"编辑":"查看"}${n}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${l}"><span class="pd-more-face">${Le("more-horizontal")}</span></button>
    <div class="pd-menu" id="${l}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${i(!1)}${e.editable?i(!0):""}</div></div>`}function Qn(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Ds(e){return e.areaSqm!=null&&Number.isFinite(e.areaSqm)?e.areaSqm.toLocaleString("zh-CN")+" m²":e.areaVerification==="unverified"?"待核实":"未填写"}function Cr(e,t){const a=t==="card"?"h3":"h4",{project:n}=e,s="building"in e?Qn(e.partial?"可见楼层":"楼层",e.floors)+Qn("建筑面积",Ds(e.building)):Qn("项目类型",n.projectType)+Qn(e.partial?"可见楼宇数量":"楼宇数量",String(e.buildingIds.length))+Qn("项目地址",Mi(n))+Qn("项目说明",n.description,"is-description");return _i(e)+`<div class="pd-summary-body"><header class="pd-title-row"><${a} class="pd-project-title">${Lr(e,"pd-title-link")}</${a}>${Fi(e,t)}</header><dl class="pd-project-facts">${s}</dl></div>`}function _i(e,t=!1){const a=Xt(e);return`<button class="pd-image-link" type="button" tabindex="-1" data-catalog-image="${o(a.id)}" aria-label="通过图片打开${o(a.name)}">${jd(e,t)}</button>`}function qr(e,t){return`<h3 class="catalog-section">${t}<span class="catalog-badge">${e}</span></h3>`}function Ed(e,t,a){const n=e[0]?Wo(e[0]):"项目",s=n==="楼宇",l=r=>"building"in r?r.floorCount:r.buildingIds.length,i=[...e].sort((r,c)=>{const b=Xt(r).name.localeCompare(Xt(c).name,"zh-CN",{numeric:!0});return t==="name"?b*(a?1:-1):(l(r)-l(c))*(a?1:-1)||b}),d=(r,c)=>`<th scope="col"${r===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${r}" aria-label="按${c}${r===t&&a?"降序":"升序"}排列">${c}${Le(r===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,u=(e.some(r=>r.partial)?"可见":"")+(s?"楼层":"楼宇数量");function $(r){return"building"in r?[r.floors,Ds(r.building)]:[r.project.projectType||"未填写",String(r.buildingIds.length),Mi(r.project)||"未填写"]}return qr(i.length,n)+`<div class="pd-tablebox"><table class="pd-table" aria-label="${n}列表"><colgroup><col class="col-image"><col class="col-name">${s?"":'<col class="col-type">'}<col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="${n}图片"></th>${d("name",n+"名称")}${s?"":'<th scope="col">项目类型</th>'}${d("count",u)}<th scope="col">${s?"建筑面积":"项目地址"}</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${i.map(r=>`<tr><td>${_i(r,!0)}</td><td>${Lr(r,"pd-row-name")}</td>${$(r).map(c=>"<td>"+o(c)+"</td>").join("")}<td>${Fi(r,"row")}</td></tr>`).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="${n}列表">${i.map(r=>`<li>${_i(r,!0)}<button type="button" class="pd-compact-open" ${"building"in r?"data-drill-building":"data-open-project"}="${o(Xt(r).id)}" aria-label="打开${o(Xt(r).name)}"><span class="pd-compact-name">${o(Xt(r).name)}</span><span>${"building"in r?u+" "+o(r.floors)+"　"+Ds(r.building):o(r.project.projectType||"类型未填写")+"　"+u+" "+r.buildingIds.length}</span>${"building"in r?"":"<span>"+o(Mi(r.project)||"地址未填写")+"</span>"}</button>${Fi(r,"compact")}</li>`).join("")}</ul></div>`}function Ld(e){return qr(e.length,e[0]?Wo(e[0]):"项目")+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(Xt(t).name)}">${Cr(t,"card")}</article>`).join("")+"</div>"}function vi(e,t="项目"){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="${t}" data-mode="${e}"></section>`}const Ps={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},Cd=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],Ar={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},qd=[...new Set([...Object.keys(Ar),...Intl.supportedValuesOf?.("timeZone")??[]])],Mr=e=>Ar[e]??e;function Ad(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function Bs(e,t,a=[]){return e.length?'<section class="pd-spaces" aria-label="项目直属空间">'+e.map(n=>{const s=(i,d=n.name)=>`<button type="button" class="pacom-btn pacom-btn--ghost" data-show-space="${o(n.id)}"${i?' data-space-floor="'+o(i)+'"':""}>${o(d)}${Le("chevron-right",14)}</button>`;if(n.kind==="outdoor"||!n.floors.length)return'<div class="pd-space-row"><div class="pd-space-label">'+Le(n.kind==="outdoor"?"map":"layers",16)+s()+"</div>"+(t?"<small>"+o(a.filter(i=>n.relatedBuildingIds.includes(i.id)).map(i=>i.name).join("、"))+"</small>":"")+"</div>";const l='<div class="pd-space-label">'+Le("layers",16)+s()+(n.usage?"<span>"+o(n.usage)+"</span>":"")+"</div>";return t?'<section class="pd-space-list">'+l+n.floors.map(i=>'<div class="pd-space-row">'+s(i.id,i.name)+(i.sheets?.draft?"<small>待校准图纸</small>":i.plan===void 0?"":"<small>"+(i.plan?"已上传楼层图":"未上传楼层图")+"</small>")+"</div>").join("")+"</section>":'<div class="pd-space-row">'+l+'<div class="pd-space-links">'+n.floors.map(i=>s(i.id,i.name)).join("")+"</div></div>"}).join("")+"</section>":""}function pa(e,t){return t?"<dt>"+e+"</dt><dd>"+o(t)+"</dd>":""}function Cl(e,t){if(!e||!/(?:Z|[+-]\d{2}:\d{2})$/.test(e)||!Number.isFinite(Date.parse(e)))return"未记录";const a=new Date(e);try{return t?new Intl.DateTimeFormat("zh-CN",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(a):a.toISOString().slice(0,16).replace("T"," ")+" UTC"}catch{return a.toISOString().slice(0,16).replace("T"," ")+" UTC"}}function Fr(e,t,a){const n=e.location,s=jr(n);return"<details><summary>系统信息</summary><dl>"+pa(t+" ID",e.id)+pa("创建时间",Cl(e.createdAt,a))+pa("最近修改",Cl(e.updatedAt,a))+(s&&Wa(n?.crs)?pa(t+"位置",s+"（"+bo(n?.crs)+"）"):"")+"</dl></details>"}function _r(e,t){return e&&(/^data:image\/(?:webp|jpeg|png);base64,/i.test(e)||/^(?:https?:|blob:|\.{0,2}\/)/i.test(e))?'<a class="pd-cover-original" href="'+o(e)+'" target="_blank" rel="noopener noreferrer" aria-label="查看'+o(t)+'原图"><img class="pd-profile-cover" src="'+o(e)+'" alt="'+o(t)+'"></a>':'<div class="pd-profile-cover pd-empty-cover">'+Le("image",20)+"<span>暂无图片</span></div>"}function Md(e,t,a,n){const s=e.location,l=wd(e);return"<h2>项目资料</h2><h3>"+o(e.name)+"</h3>"+(n?'<p class="pacom-row-sub">'+o(n)+"</p>":"")+_r(e.imageUrl,e.name+"项目封面")+"<dl>"+pa("项目类型",e.projectType)+pa("所在地",[...new Set([e.province,e.city].filter(Boolean))].join(""))+pa("详细地址",e.address)+pa("时区",e.timezone?Mr(e.timezone):void 0)+pa("项目说明",e.description)+"</dl>"+(l?'<a class="dep-project-location-link" href="'+o(l)+'" target="_blank" rel="noopener noreferrer">查看地图</a>':s?.confirmed&&Rn(s)&&Wa(s.crs)&&t?'<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden><img alt="项目位置"><span aria-hidden="true" class="reg-map-pin">'+Le("map-pin",20)+'</span><figcaption class="reg-map-attribution"></figcaption></figure></details>':"")+Fr(e,"项目",e.timezone)+(a?'<button type="button" class="pacom-btn" data-open-edit-proj>'+Le("pencil-line",16)+" 编辑项目</button>":"")}function Fd(e,t,a,n,s){return"<h2>楼宇资料</h2><h3>"+o(e.name)+'</h3><p class="pacom-row-sub">'+o(t.name)+"</p>"+_r(e.imageUrl,e.name+"楼宇图片")+"<dl>"+pa("主要用途",e.usage)+pa(n?"可见楼层":"楼层",a)+pa("建筑面积",Ds(e))+pa("楼宇地址",e.address)+pa("楼宇说明",e.description)+"</dl>"+Fr(e,"楼宇",t.timezone)+(s?'<button type="button" class="pacom-btn" data-profile-edit-building>'+Le("pencil-line",16)+" 编辑楼宇</button>":"")}function _d(e,t,a,n){const s=e.floors.find(d=>d.id===a),l=[t.name,e.name,...s?[s.name]:[]].map(o).join(" › "),i=n.filter(d=>e.relatedBuildingIds.includes(d.id)).map(d=>d.name).join("、");return'<p class="pacom-row-sub">'+l+"</p><h2>"+o(s?.name??e.name)+"</h2><dl>"+pa("用途",e.usage)+pa("关联楼宇",i)+"</dl>"+(s?s.plan||s.sheets?.draft?"":'<p class="pacom-row-sub">'+(s.plan===null?"尚未上传本层楼层图。":"暂无可读取的楼层图资料。")+"</p>":e.kind==="outdoor"?'<p class="pacom-row-sub">'+(e.boundary?.length?"已登记区域边界。":"尚无可显示的区域边界。")+"</p>":e.floors.length?Bs([e],!0):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}function ja(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function Dd(e){return{updateProject:!!e.updateProject,updateBuilding:!!e.updateBuilding,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function da(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const eo={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},xs={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},To={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},lo={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},Di=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],Dr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],Pi=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],Pd=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function bn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&Pd.has(e.hardwareBinding.protocol))}function Pr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function gs(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const ql={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},Ti={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},Td=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function Rd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function to(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const $=/^\d+$/.test(l[1])?Number(l[1]):ql[l[1]];if($)return`B${$}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const d=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const u=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(u){const $=/^\d+$/.test(u[1])?Number(u[1]):ql[u[1]];if($)return`${$}F`}return null}function Ki(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function ks(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await Ki(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const d=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),u=Math.max(1,Math.round(i.naturalWidth*d)),$=Math.max(1,Math.round(i.naturalHeight*d)),r=document.createElement("canvas");r.width=u,r.height=$;const c=r.getContext("2d");if(!c){s(n);return}c.drawImage(i,0,0,u,$);const b=r.toDataURL("image/webp",a);s(b.length>0&&b.length<n.length?b:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function Al(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function Tr(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!kc(t.devices,e.deviceCount,a)}function zd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function Yi(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!Tr(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function fn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=zd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&Tr(t,n,e.isDemoMode?"demo":"live"),d=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),u=Yi(e,t.floorId),$=u?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:u?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:$};if(t.status==="draft")return{actionLabel:d?"已退回整改":"阶段留档",badgeLabel:d?"已退回":"阶段留档",badgeCls:d?"pacom-badge--critical":"pacom-badge--warning",validityLabel:d?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:d,canSignOff:!1,latestEffectiveVersion:$};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:$};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:$};const r=e.tree.floors.find(S=>S.id===t.floorId),c=e.tree.buildings.find(S=>S.id===r?.buildingId),b=e.session.scope,w=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),g=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:w?g?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:w?g?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(w&&!g&&b.canReceiveDelivery&&!b.allowedZoneIds?.length&&c?.projectId===t.projectId&&b.allowedProjectIds.includes(t.projectId)&&b.allowedBuildingIds.includes(c.id)&&b.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:$}}function Rr(e,t,a){const n=a??mo(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:Yi(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",d=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:d,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function mo(e,t){const a=e.tree.floors.find(v=>v.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],d=e.deferredFloorIds.has(t),u=!!a?.plan,$=i.filter(v=>!!v.planPoint).length,r=i.filter(v=>v.physicalInstalled&&!!v.hardwareBinding).length,c=i.filter(v=>v.connectivity==="online").length,b=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),w=!b||b.dirty||!b.lastSyncedAt,g=e.planChangeAlerts[t]??null,S=On(a),x=e.floorFttRecords[t],m=x?.edgeSyncVersion!=null?x.edgeSyncVersion===b?.version:!!(x?.configSignature&&x.configSignature===e.floorCurrentSignatures?.[t]),h=!w&&!g&&!S&&m&&x?.floorId===t&&x.deviceCount===i.length&&Number.isFinite(Date.parse(x.passedAt))?x:null,D=[];return e.floorCurrentSignatures?.[t]||D.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&D.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&D.push("全层验收需要完整楼层权限"),d||(s==="forbidden"?D.push(l||"无权查看本层设备（403）"):s==="error"?D.push(l||"设备列表加载失败"):(u||D.push("待上传平面底图"),i.length===0&&D.push("本层尚无登记设备"),i.length>0&&$<i.length&&D.push(`未标记 ${i.length-$} 台`),i.length>0&&r<i.length&&D.push(`待绑定或复核 ${i.length-r} 台`),i.length>0&&c<i.length&&D.push(`待入网或离线 ${i.length-c} 台`),w&&D.push("待同步边缘配置"),g&&D.push("换图后待核对点位"),S&&D.push("管理边界待复核"),a&&e.tree.zones.some(v=>v.floorId===t&&go(v,a))&&D.push("功能区轮廓待复核"),i.length>0&&!h&&D.push("尚未通过全层自检（FTT）"))),{hasPlan:u,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:$,boundVerifiedCount:r,onlineCount:c,syncDirty:w,planAlert:g,fttRecord:h,deferred:d,blockers:D,readyForFormalFreeze:!d&&s==="loaded"&&i.length>0&&D.length===0}}function Bd(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function Xi(e,t,a=[]){if(e.managedFloorMode==="selected")return[];const n=new Set(t.map(l=>l.kind==="roof"?"RF":l.kind==="below"?`B${Math.abs(l.level)}`:`${l.level}F`));for(const l of a)if(l.projectId===e.projectId)for(const i of l.floors)i.previousBuildingId===e.id&&i.kind==="below"&&n.add(`B${Math.abs(i.level)}`);const s=[];for(let l=1;l<=e.aboveFloors;l+=1){const i=`${l}F`;n.has(i)||s.push({kind:"above",level:l,name:i})}for(let l=1;l<=e.belowFloors;l+=1){const i=`B${l}`;n.has(i)||s.push({kind:"below",level:-l,name:i})}return e.hasRoof&&!n.has("RF")&&s.push({kind:"roof",level:99,name:"RF"}),s}function zn(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${Le("info",14)}</button>`}function Od(e){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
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
    ${e?'<p class="reg-hint" role="status" data-map-edit-note hidden></p>':'<div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>'}`}const Tn=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),Nd=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Pn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:e.projection==="geographic"?a.north+t.y*(a.south-a.north):Nd(Tn(a.north)+t.y*(Tn(a.south)-Tn(a.north))),crs:e.crs}}function Fa(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:e.projection==="geographic"?(t.lat-a.north)/(a.south-a.north):(Tn(t.lat)-Tn(a.north))/(Tn(a.south)-Tn(a.north))}}function an(e,t){if(!Bn(t))return;if(t.crs===e.crs)return t;const a=e.registrations?.find(n=>Ho(n.source,t))?.display;return Bn(a)&&a.crs===e.crs?a:void 0}function ya(e,t){if(!e||!Bn(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function Bn(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Wa(e.crs)}function Os(e){const t=e.bounds;if(!Bn({lng:t.west,lat:t.north,crs:e.crs})||!Bn({lng:t.east,lat:t.south,crs:e.crs})||e.projection!==void 0&&!["geographic","web-mercator"].includes(e.projection)||e.projection!=="geographic"&&Math.max(Math.abs(t.north),Math.abs(t.south))>85.051129||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Ns(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function Ud(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=e.querySelector("[role=status]"),d=l.querySelector(".reg-map-pin");let u;const $=async()=>{if(u?.abort(),!e.open||!l.hidden||!n?.confirmed)return;const r=u=new AbortController;i.textContent="正在读取地图…";try{const c=await a.frame({city:t.city,province:t.province,center:n},r.signal);if(r.signal.aborted)return;const b=Os(c),w=an(c,n);if(!w||!ya(c,w)){i.textContent=n.crs!==c.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=b,await s.decode(),r.signal.aborted)return;const g=Fa(c,w);d.style.left=g.x*100+"%",d.style.top=g.y*100+"%",Ns(l.querySelector("figcaption"),c),l.hidden=!1,i.textContent=""}catch{r.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",$),()=>{u?.abort(),e.removeEventListener("toggle",$)}}function Hd(e,t,a,n,s,l,i,d){const u=A=>e.querySelector(A),$=u("[name=pAddr]"),r=u("#reg-places"),c=u("#reg-map"),b=u("[data-map-canvas]"),w=u("[data-map-image]"),g=u(".reg-map-pin"),S=u("[data-map-attribution]"),x=u("[data-map-toggle]"),m=u("[data-map-status]"),h=u("[data-search-status]"),D=e.querySelector("[data-map-keep-address]");let v=!1;const ee=()=>d?d.preview():t.location;let q,O=!1,J=[],z=-1,le,$e,De,me,Me={x:.5,y:.5},Te=1,Ee=0,Re=0,qe=1,M=1;const U=(A,X,Q)=>Math.max(X,Math.min(Q,A)),W=A=>{h.textContent=A,h.hidden=!A};function K(){clearTimeout(le),$e?.abort(),J=[],z=-1,r.hidden=!0,$.setAttribute("aria-expanded","false"),$.removeAttribute("aria-activedescendant"),W("")}function fe(){if(!O||!q||!t.open||!b.clientWidth||!w.naturalWidth)return;const A=b.clientWidth,X=b.clientHeight,Q=Math.max(A/w.naturalWidth,X/w.naturalHeight)*Te;qe=w.naturalWidth*Q,M=w.naturalHeight*Q,Ee=U(A/2-Me.x*qe,A-qe,0),Re=U(X/2-Me.y*M,X-M,0),Me={x:(A/2-Ee)/qe,y:(X/2-Re)/M},Object.assign(w.style,{width:qe+"px",height:M+"px",left:Ee+"px",top:Re+"px"});const ge=an(q,t.pending??ee());if(g.hidden=!ya(q,ge),ge&&!g.hidden){const se=Fa(q,ge);g.style.left=Ee+se.x*qe+"px",g.style.top=Re+se.y*M+"px"}}function xe(){c.hidden=!t.open,x.setAttribute("aria-expanded",String(t.open)),u("[data-map-confirm]").disabled=!O||!ya(q,t.pending),u("[data-map-use-address]").hidden=!t.nearby||!ya(q,t.pending),D&&(D.hidden=!t.pending&&!t.needsReview),t.open&&O&&t.pending&&!ya(q,t.pending)&&(m.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function Z(A){De?.abort(),me?.abort();const X=De=new AbortController;q=void 0,O=!1,w.hidden=!0,g.hidden=!0,S.hidden=!0,m.textContent="正在读取底图…",xe();try{if(!a)throw Error();const Q=await a.frame({...n(),center:A,zoom:t.zoom},X.signal);if(X.signal.aborted||i.aborted)return;const ge=Os(Q);q=Q,Te=1;const se=an(Q,A);if(Me=se&&ya(Q,se)?Fa(Q,se):{x:.5,y:.5},w.src=ge,await w.decode(),X.signal.aborted||i.aborted)return;O=!0,w.hidden=!1,Ns(S,Q);const ye=ee();m.textContent=t.nearby||(t.pending?"请核对落点":ye&&ye.crs!==Q.crs&&an(Q,ye)?"原位置已按底图配准显示，可重新选点。":ye&&ye.crs!==Q.crs?`当前坐标为 ${bo(ye.crs)}，此底图为 ${bo(Q.crs)}。可重新选点。`:"点击地图选择位置"),fe(),xe()}catch{if(X.signal.aborted||i.aborted)return;m.textContent="此范围的底图暂不可用，可保留手填地址。",xe()}}function ie(A){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},K(),t.open=!0,xe(),Z(A??t.pending??ee())}function pe(A){De?.abort(),me?.abort(),t.open=!1,A&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,xe(),x.focus({preventScroll:!0})}async function we(A,X){t.pending=A,t.source=X,t.nearby=void 0,m.textContent="落点待确认",fe(),xe(),me?.abort();const Q=me=new AbortController;try{const ge=await a?.reverse(A,Q.signal);if(Q.signal.aborted||i.aborted)return;t.nearby=ge?.address??ge?.label,O&&ya(q,t.pending)&&(m.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),xe()}catch{!Q.signal.aborted&&!i.aborted&&(m.textContent=O&&ya(q,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function Ie(A){const X=J[A];X&&(K(),Bn(X.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(X),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,Bn(X.point)?(ie(X.point),we(X.point,"search"),b.focus({preventScroll:!0})):(d?.invalidate(),t.open&&pe(!1),xe(),$.focus()))}function P(){t.beforeMap=void 0,d?.invalidate(),K(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,me?.abort(),t.open&&(De?.abort(),t.open=!1),xe()}$.addEventListener("compositionstart",()=>{v=!0,K()}),$.addEventListener("compositionend",()=>{v=!1,F()}),$.addEventListener("input",F);function F(){P();const A=$.value.trim();if(v||A.length<2||!a)return;const X=$e=new AbortController;le=setTimeout(async()=>{try{const Q=await a.search(A,n(),X.signal);if(X.signal.aborted||i.aborted)return;J=Q.slice(0,8),r.replaceChildren(),z=-1,J.forEach((ge,se)=>{const ye=document.createElement("div");ye.id="reg-place-"+se,ye.dataset.place=String(se),ye.setAttribute("role","option"),ye.setAttribute("aria-selected","false"),ye.textContent=ge.label,r.append(ye)}),r.hidden=!J.length,$.setAttribute("aria-expanded",String(!!J.length)),W(J.length?"":"未找到候选，可保留手填地址。")}catch{!X.signal.aborted&&!i.aborted&&W("地址检索暂不可用，可保留手填地址。")}},250)}r.addEventListener("pointerdown",A=>A.preventDefault()),r.addEventListener("click",A=>{const X=A.target.closest("[data-place]");X&&Ie(Number(X.dataset.place))}),$.addEventListener("blur",()=>K()),$.addEventListener("keydown",A=>{if(v||A.isComposing||A.keyCode===229||!J.length)return;if(A.key==="Enter"&&z>=0){A.preventDefault(),Ie(z);return}if(!["ArrowDown","ArrowUp"].includes(A.key))return;A.preventDefault(),z=U(z+(A.key==="ArrowDown"?1:-1),0,J.length-1),Array.from(r.children).forEach((Q,ge)=>Q.setAttribute("aria-selected",String(ge===z)));const X=r.children[z];$.setAttribute("aria-activedescendant",X.id),X.scrollIntoView({block:"nearest"})}),x.onclick=()=>{t.open?pe(!0):(ie(),b.focus({preventScroll:!0}))},u("[data-map-confirm]").onclick=()=>{if(!O||!t.pending||!ya(q,t.pending))return;const A=t.pending,X=t.location;(!X?.confirmed||!Ho(X,A))&&(t.location={...A,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),d?.reset(),t.needsReview=!1,pe(!1)},u("[data-map-cancel]").onclick=()=>pe(!0);function te(){t.location=void 0,d?.reset(),t.needsReview=!1,pe(!1),(e.querySelector("[data-manual-position] > summary")??$).focus()}u("[data-map-address-only]").onclick=te,D&&(D.onclick=te),u("[data-map-use-address]").onclick=()=>{t.nearby&&($.value=t.nearby,l())};function he(A){!q||!O||(q.extentLabel?(Te=U(Te*2**A,1,8),fe()):(t.zoom=U(t.zoom+A,3,18),Z(Pn(q,Me))))}e.querySelectorAll("[data-map-zoom]").forEach(A=>A.onclick=()=>he(Number(A.dataset.mapZoom)));let Ae;b.addEventListener("pointerdown",A=>{!O||A.button!==0||A.target.closest("button,a")||(b.setPointerCapture(A.pointerId),Ae={id:A.pointerId,x:A.clientX,y:A.clientY,start:{...Me},moved:!1})}),b.addEventListener("pointermove",A=>{if(!Ae||A.pointerId!==Ae.id)return;const X=A.clientX-Ae.x,Q=A.clientY-Ae.y;Math.abs(X)+Math.abs(Q)>4&&(Ae.moved=!0),Ae.moved&&(Me={x:Ae.start.x-X/qe,y:Ae.start.y-Q/M},fe())}),b.addEventListener("pointercancel",()=>{Ae=void 0}),b.addEventListener("pointerup",A=>{if(!Ae||A.pointerId!==Ae.id||!q||!O)return;const X=Ae;if(Ae=void 0,X.moved){if(!q.extentLabel){const ge={x:X.start.x-(A.clientX-X.x)/qe,y:X.start.y-(A.clientY-X.y)/M};Z(Pn(q,ge))}return}const Q=b.getBoundingClientRect();we(Pn(q,{x:U((A.clientX-Q.left-Ee)/qe,0,1),y:U((A.clientY-Q.top-Re)/M,0,1)}),"map")}),b.addEventListener("keydown",A=>{if(A.target!==b||!q||!O)return;if(A.key==="Enter"||A.key===" "){A.preventDefault(),t.pending?u("[data-map-confirm]").focus():we(Pn(q,Me),"map");return}const X=+(A.key==="ArrowRight")-+(A.key==="ArrowLeft"),Q=+(A.key==="ArrowDown")-+(A.key==="ArrowUp");if(X||Q){A.preventDefault();const ge=an(q,t.pending??ee()),se=ge&&ya(q,ge)?Fa(q,ge):Me,ye={x:U(se.x+X*12/qe,0,1),y:U(se.y+Q*12/M,0,1)};Me=ye,we(Pn(q,ye),"map")}else(A.key==="+"||A.key==="-")&&(A.preventDefault(),he(A.key==="+"?1:-1))}),e.addEventListener("keydown",A=>{v||A.isComposing||A.keyCode===229||A.key!=="Escape"||r.hidden&&!t.open||(A.preventDefault(),A.stopPropagation(),r.hidden?pe(!0):K())});const Xe=new ResizeObserver(fe);return Xe.observe(b),i.addEventListener("abort",()=>{K(),De?.abort(),me?.abort(),Xe.disconnect()},{once:!0}),t.open?ie():xe(),{regionChanged:P}}const Oa=(e,t,a=!1)=>'<button type="button" class="pacom-btn'+(a?" pacom-btn--primary":"")+'" data-sp="'+e+'">'+t+"</button>",Fn=e=>e instanceof Error?e.message:"操作失败，请重试。";function zr(e){const t=e.trim().split(/[\s,，、]+/).filter(Boolean);if(t.some(a=>!/^B([1-9]|10)$/i.test(a)))throw Error("请按 B1、B2 的格式填写楼层号。");return t.map(a=>-Number(a.slice(1)))}function Wd(e,t,a,n,s,l){const i=a==="outdoor",d=i?"室外区域":"共用地下空间",u=document.createElement("dialog");u.className="sp-dialog",u.setAttribute("aria-label","创建"+d),u.innerHTML="<form><h2>创建"+d+'</h2><p class="sp-sub">'+o(t.name)+'</p><label>名称<input required maxlength="100" name="spaceName" value="'+d+'"></label><label>用途<input name="usage" maxlength="120"></label>'+(i?"":'<label>地下楼层<input name="levels" placeholder="例如 B1、B2"></label>')+(n.length?"<fieldset><legend>关联楼宇</legend>"+n.map(g=>'<label><input type="checkbox" name="building" value="'+o(g.id)+'">'+o(g.name)+"</label>").join("")+"</fieldset>":"")+'<p role="alert"></p><footer>'+Oa("cancel","取消")+'<button class="pacom-btn pacom-btn--primary" type="submit">创建</button></footer></form>',e.append(u),u.showModal();const $=u.querySelector("form");$.querySelector("[name=spaceName]").select();let c=!1;const b=crypto.randomUUID(),w=()=>{u.close(),u.remove(),l.isConnected&&l.focus({preventScroll:!0})};u.oncancel=g=>{g.preventDefault(),c||w()},u.querySelector("[data-sp=cancel]").onclick=w,$.onsubmit=async g=>{if(g.preventDefault(),c)return;const S=new FormData($),x=$.querySelector("[role=alert]");try{const m={kind:a,requestId:b,name:String(S.get("spaceName")??"").trim(),usage:String(S.get("usage")??"").trim(),relatedBuildingIds:S.getAll("building").map(String),levels:zr(String(S.get("levels")??""))};c=!0,$.inert=!0,await s(m),u.isConnected&&w()}catch(m){x.textContent=Fn(m)}finally{$.inert=!1,c=!1}}}function Vd(e,t,a){if(e.kind==="shared-underground"&&!t)return a?Oa("levels",Le("plus",16)+" 添加地下楼层"):"";const n=Hi(e,t||void 0),s=n.draft??n.current;return'<section class="sp-sheet" data-sheet-version="'+(s?.planVersion??0)+'">'+(s?'<div class="sp-sheet-heading"><h3>'+o(s.fileName)+"</h3><span>"+(n.draft?"独立预览 · 待校准":"已校准 · V"+s.planVersion)+'</span></div><div class="sp-preview"><img alt="图纸独立预览" src="'+o(s.imageUrl)+'"><span class="sp-preview-status" role="status" hidden>图纸暂时无法读取，可打开原图重试。</span><div class="sp-points"></div></div>'+(n.current&&n.draft?'<p class="sp-sub">园区地图继续使用已校准的 V'+n.current.planVersion+"。</p>":""):"")+'<div class="sp-buttons">'+(s?Oa("original","查看原图"):"")+(a?Oa("upload",Le("upload",16)+(s?" 更换图纸":" 上传图纸"))+(n.draft?Oa("calibrate","校准位置",!0)+Oa("discard","放弃待校准图"):"")+(e.kind==="outdoor"?Oa("boundary",e.boundary?.length?"编辑边界":"绘制边界"):""):"")+'</div><input type="file" aria-label="选择空间图纸" accept="image/png,image/jpeg,image/webp" hidden><p role="alert"></p></section>'}function Zd(e,t,a,n){const s=document.createElement("dialog");s.className="sp-original",s.setAttribute("aria-label","图纸原图"),s.innerHTML='<header><h2></h2><button type="button" class="pacom-btn" data-size disabled>原始尺寸</button><button type="button" class="pacom-btn" data-close>关闭</button></header><div class="sp-original-viewport" role="region" aria-label="图纸浏览区" tabindex="0"><img hidden><div class="sp-original-state"><span role="status"></span><button type="button" class="pacom-btn" data-retry hidden>重试</button></div></div>',s.querySelector("h2").textContent=t.fileName;const l=s.querySelector(".sp-original-viewport"),i=l.querySelector("img");i.alt=t.fileName;const d=s.querySelector("[data-size]"),u=l.querySelector(".sp-original-state"),$=u.querySelector("[role=status]"),r=u.querySelector("[data-retry]");i.onload=()=>{if(!s.open||n.aborted)return;u.hidden=!0,i.hidden=!1,d.disabled=!1;const w=e.querySelector(".sp-preview img");w?.complete&&!w.naturalWidth&&(w.src=t.imageUrl)},i.onerror=()=>{$.textContent="图纸暂时无法读取，请重试或重新打开资料。",r.hidden=!1};const c=()=>{$.textContent="正在读取图纸…",r.hidden=!0,u.hidden=!1,i.hidden=!0,d.disabled=!0,i.src=t.imageUrl};r.onclick=()=>{l.focus({preventScroll:!0}),c()},d.onclick=()=>{const w=l.toggleAttribute("data-native");d.textContent=w?"适应窗口":"原始尺寸",w&&l.scrollTo((l.scrollWidth-l.clientWidth)/2,(l.scrollHeight-l.clientHeight)/2),l.focus({preventScroll:!0})};const b=()=>{n.removeEventListener("abort",b),s.close(),s.remove(),a.isConnected&&a.focus({preventScroll:!0})};s.querySelector("[data-close]").onclick=b,s.oncancel=w=>{w.preventDefault(),w.stopPropagation(),b()},s.onclick=w=>{if(w.target!==s)return;const g=s.getBoundingClientRect();(w.clientX<g.left||w.clientX>g.right||w.clientY<g.top||w.clientY>g.bottom)&&b()},n.addEventListener("abort",b,{once:!0}),e.append(s),s.showModal(),c()}function Gd(e,t,a,n,s,l,i){const d=new AbortController,u=a||void 0,$=q=>e.querySelector(q),r=(q,O)=>{const J=$('[data-sp="'+q+'"]');J&&(J.onclick=O)},c=e.querySelector(".sp-sheet");let b=!1;async function w(q){if(b||!e.isConnected)return;b=!0,e.setAttribute("aria-busy","true");const O=e.querySelector(".sp-edit [role=alert]")??e.querySelector(".sp-sheet>[role=alert],.sp-levels [role=alert]");try{await l(q)}catch(J){O&&(O.textContent=Fn(J))}finally{b=!1,e.removeAttribute("aria-busy")}}if(r("levels",()=>{if($(".sp-levels"))return;const q=document.createElement("form");q.className="sp-levels",q.innerHTML='<label>地下楼层<input name="levels" required placeholder="例如 B3、B4"></label><p role="alert"></p><button class="pacom-btn" type="submit">添加</button>',e.append(q),q.querySelector("input").focus(),q.onsubmit=O=>{O.preventDefault();try{w({op:"levels",levels:zr(q.querySelector("input").value)})}catch(J){q.querySelector("[role=alert]").textContent=Fn(J)}}}),!c)return()=>d.abort();const g=Hi(t,u),S=g.draft??g.current,x=$("[data-sp=original]");S&&x&&(x.onclick=()=>Zd(e,S,x,d.signal));const m=c.querySelector(".sp-preview img"),h=c.querySelector(".sp-preview-status");if(m&&h){const q=()=>{const O=m.complete&&!m.naturalWidth;m.hidden=O,h.hidden=!O,c.querySelector(".sp-points").hidden=O};m.addEventListener("load",q,{signal:d.signal}),m.addEventListener("error",q,{signal:d.signal}),q()}const D=g.draft,v=c.querySelector("input");if(r("upload",()=>v.click()),v.oncancel=()=>$("[data-sp=upload]")?.focus(),v.onchange=async()=>{const q=v.files?.[0];if(!q||b)return;const O=c.querySelector("[role=alert]");try{if(q.size>5*1024*1024)throw Error("请选择 5 MB 以内的图纸。");const J=await Ki(q),z=new Image;z.src=J,await z.decode(),d.signal.aborted||await w({op:"upload",floorId:u,fileName:q.name,imageUrl:J,widthPx:z.naturalWidth,heightPx:z.naturalHeight})}catch(J){O.textContent=Fn(J)}finally{v.value=""}},r("discard",()=>void w({op:"discard",floorId:u})),u&&g.current&&!D&&i){const q=c.querySelector(".sp-preview img");i(u).then(O=>{if(d.signal.aborted)return;const J=c.querySelector(".sp-points"),z=O.flatMap(De=>{const me=De.planPoint&&Ic(g,De.planPoint.planVersion,De.planPoint);return me?[{pt:me,name:De.name}]:[]});function le(){const De=Math.min(q.clientWidth/(q.naturalWidth||1),q.clientHeight/(q.naturalHeight||1)),me=q.naturalWidth*De,Me=q.naturalHeight*De;J.style.inset="auto",J.style.left=(q.clientWidth-me)/2+"px",J.style.top=(q.clientHeight-Me)/2+"px",J.style.width=me+"px",J.style.height=Me+"px"}J.innerHTML=z.map(({pt:De,name:me})=>'<span class="sp-device" role="img" aria-label="'+o(me)+'" title="'+o(me)+'" style="left:'+100*De.x+"%;top:"+100*De.y+'%"></span>').join("");const $e=new ResizeObserver(le);$e.observe(q),q.addEventListener("load",le,{signal:d.signal}),le(),d.signal.addEventListener("abort",()=>$e.disconnect(),{once:!0})}).catch(()=>{d.signal.aborted||(c.querySelector("[role=alert]").textContent="本层设备点位暂不可读取。")})}function ee(q){if(e.querySelector(".sp-edit"))return;const O=D;if(!q&&!O)return;const J=document.createElement("form");J.className="sp-edit",e.classList.add("sp-editing"),c.hidden=!0,J.innerHTML="<h3>"+(q?"绘制室外边界":"校准位置")+'</h3><p class="sp-sub">'+(q?"按边界顺序选点，可直接输入测绘坐标。":"先在图纸上选点，再选择园区对应位置或填入测绘坐标。至少三个控制点和一个独立检查点。")+'</p><div class="sp-panels">'+(q?"":'<figure><figcaption>图纸</figcaption><div class="sp-image"><img alt="校准图纸" src="'+o(O.imageUrl)+'"></div></figure>')+'<figure><figcaption>园区位置</figcaption><div class="sp-image sp-reference"><span>正在读取园区底图…</span></div><small class="sp-credit"></small></figure></div><div class="sp-fields">'+(q?"":'<label>图上 X（%）<input name="x" type="number" min="0" max="100" step="any"></label><label>图上 Y（%）<input name="y" type="number" min="0" max="100" step="any"></label>')+'<label>经度<input name="lng" type="number" step="any"></label><label>纬度<input name="lat" type="number" step="any"></label><label>坐标系<select name="crs"><option>CGCS2000</option><option>WGS84</option></select></label>'+(q?"":'<label>点类型<select name="role"><option value="control">控制点</option><option value="check">检查点</option></select></label>')+Oa("add","添加点")+'</div><ol class="sp-pair-list"></ol>'+(q?"":'<label class="sp-tolerance">允许误差（m）<input name="tolerance" type="number" step="any" min="0" placeholder="按项目测量要求填写"></label>')+'<p role="status"></p><p role="alert"></p><footer>'+Oa("cancel-edit","取消")+(q?"":Oa("verify","检查偏差"))+'<button type="submit" class="pacom-btn pacom-btn--primary">'+(q?"保存边界":"确认校准")+"</button></footer>",e.append(J);const z=fe=>J.elements.namedItem(fe),le=J.querySelector("[role=alert]"),$e=J.querySelector("[role=status]");let De;const me=q?(t.boundary??[]).map(fe=>({ground:fe,image:{x:0,y:0},check:!1})):[];me[0]&&(z("crs").value=me[0].ground.crs);const Me=J.querySelector("ol");function Te(){Me.innerHTML=me.map((ie,pe)=>"<li>"+(q?"顶点":ie.check?"检查点":"控制点")+" "+(pe+1)+"<span>"+ie.ground.lng.toFixed(6)+"°, "+ie.ground.lat.toFixed(6)+'°</span><button type="button" data-remove="'+pe+'" aria-label="移除第 '+(pe+1)+' 个点">'+Le("x",14)+"</button></li>").join("");for(const ie of J.querySelectorAll(".sp-dot"))ie.remove();const fe=J.querySelector(".sp-panels figure:first-child .sp-image"),xe=J.querySelector(".sp-reference"),Z=(ie,pe,we)=>{const Ie=ie.querySelector("img");if(!Ie?.naturalWidth)return;const P=Math.min(ie.clientWidth/Ie.naturalWidth,ie.clientHeight/Ie.naturalHeight),F=Ie.naturalWidth*P,te=Ie.naturalHeight*P,he=document.createElement("span");he.className="sp-dot",he.textContent=String(we+1),he.style.left=(ie.clientWidth-F)/2+F*pe.x+"px",he.style.top=(ie.clientHeight-te)/2+te*pe.y+"px",ie.append(he)};me.forEach((ie,pe)=>{!q&&fe&&Z(fe,ie.image,pe),De&&ie.ground.crs===De.crs&&Z(xe,Fa(De,ie.ground),pe)})}const Ee=new AbortController;d.signal.addEventListener("abort",()=>Ee.abort(),{once:!0});const Re=J.querySelector(".sp-reference");s?s.frame({purpose:"directory",center:n.location,province:n.province,city:n.city},Ee.signal).then(async fe=>{const xe=new Image;xe.alt="园区定位底图",xe.src=Os(fe),await xe.decode(),!Ee.signal.aborted&&(De=fe,Re.replaceChildren(xe),Ns(J.querySelector(".sp-credit"),fe),Te())}).catch(()=>{Ee.signal.aborted||(Re.textContent="底图暂不可用，请输入测绘坐标。")}):Re.textContent="请输入测绘坐标。";const qe=new ResizeObserver(Te);qe.observe(Re),Ee.signal.addEventListener("abort",()=>qe.disconnect(),{once:!0}),J.addEventListener("click",fe=>{const xe=fe.target,Z=xe.closest(".sp-image"),ie=Z?.querySelector("img");if(Z&&ie?.naturalWidth){const we=Z.getBoundingClientRect(),Ie=Math.min(we.width/ie.naturalWidth,we.height/ie.naturalHeight),P=ie.naturalWidth*Ie,F=ie.naturalHeight*Ie,te={x:(fe.clientX-we.left-(we.width-P)/2)/P,y:(fe.clientY-we.top-(we.height-F)/2)/F};if(te.x<0||te.x>1||te.y<0||te.y>1)return;if(Z===Re&&De){const he=Pn(De,te);z("lng").value=he.lng.toFixed(8),z("lat").value=he.lat.toFixed(8),z("crs").value=he.crs}else q||(z("x").value=(te.x*100).toFixed(4),z("y").value=(te.y*100).toFixed(4))}const pe=xe.closest("[data-remove]");pe&&(me.splice(Number(pe.dataset.remove),1),Te(),$e.textContent="")});const M=fe=>{if(!z(fe).value.trim())throw Error("请补齐本组点位。");return Number(z(fe).value)};J.querySelector("[data-sp=add]").onclick=()=>{try{const fe={lng:M("lng"),lat:M("lat"),crs:z("crs").value};if(!jc(fe)||me.some(Z=>Z.ground.crs!==fe.crs))throw Error("请核对经纬度并使用同一坐标系。");const xe=q?{x:0,y:0}:{x:M("x")/100,y:M("y")/100};if(xe.x<0||xe.x>1||xe.y<0||xe.y>1)throw Error("图上坐标应在 0 至 100% 之间。");me.push({ground:fe,image:xe,check:!q&&z("role").value==="check"});for(const Z of q?["lng","lat"]:["x","y","lng","lat"])z(Z).value="";!q&&me.filter(Z=>!Z.check).length>=3&&(z("role").value="check"),Te(),le.textContent="",$e.textContent=""}catch(fe){le.textContent=Fn(fe)}};const U=()=>{const fe=J.querySelector(".sp-image img");return{widthPx:O.widthPx||fe?.naturalWidth||0,heightPx:O.heightPx||fe?.naturalHeight||0}},W=()=>{const{widthPx:fe,heightPx:xe}=U(),Z=Ec(fe,xe,me,M("tolerance"));$e.textContent="最大偏差 "+Z.maxErrorM.toFixed(2)+" m，符合本次允许误差。",le.textContent=""},K=J.querySelector("[data-sp=verify]");K&&(K.onclick=()=>{try{W()}catch(fe){$e.textContent="",le.textContent=Fn(fe)}}),J.onsubmit=fe=>{fe.preventDefault();try{q||W(),w(q?{op:"boundary",vertices:me.map(xe=>xe.ground)}:{op:"calibrate",floorId:u,planVersion:O.planVersion,...U(),pairs:me,toleranceM:M("tolerance")})}catch(xe){le.textContent=Fn(xe)}},J.querySelector("[data-sp=cancel-edit]").onclick=()=>{Ee.abort(),J.remove(),c.hidden=!1,e.classList.remove("sp-editing"),$("[data-sp="+(q?"boundary":"calibrate")+"]")?.focus()},Te(),J.querySelector("input")?.focus()}return r("calibrate",()=>ee(!1)),r("boundary",()=>ee(!0)),()=>d.abort()}function Br(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(r=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),r&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const r=s.getBoundingClientRect(),{width:c,height:b}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-c-8,r.right-c))+"px",n.style.top=Math.max(8,Math.min(innerHeight-b-8,r.bottom+b+14<innerHeight?r.bottom+6:r.top-b-6))+"px"}function d(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function u(r,c){l();const b=document.getElementById(r.getAttribute("aria-controls")??"");if(!b||!e.contains(b))return;n=b,s=r,r.setAttribute("aria-expanded","true"),n.showPopover(),i();const w=d();(c==="first"?w[0]:c==="last"?w.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",r=>{const c=r.target.closest("[data-project-more],[data-space-create-menu]");c?c===s?l(!0):u(c,r.detail===0?"first":void 0):r.target.closest("[role=menuitem]")&&l()},a);const $=r=>{const c=r.target;n&&!n.contains(c)&&!s?.contains(c)&&l()};return document.addEventListener("pointerdown",$,{...a,capture:!0}),document.addEventListener("focusin",$,a),e.addEventListener("keydown",r=>{const c=r.target.closest("[data-project-more],[data-space-create-menu]");if(c&&(r.key==="ArrowDown"||r.key==="ArrowUp")){r.preventDefault(),r.stopPropagation(),u(c,r.key==="ArrowUp"?"last":"first");return}if(!n)return;if(r.key==="Escape"){r.preventDefault(),r.stopPropagation(),l(!0);return}if(r.key==="Tab"){l(!0);return}const b=d(),w=b.indexOf(document.activeElement),g={ArrowDown:(w+1)%b.length,ArrowUp:w<=0?b.length-1:w-1,Home:0,End:b.length-1}[r.key];g!==void 0&&(r.preventDefault(),r.stopPropagation(),b[g]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}const Ri=38*Math.PI/180,bi=(e,t,a)=>Math.min(Math.max(e,t),a);function zi(e,t,a){return{x:t,y:e.tilted?a/Math.cos(Ri):a}}function Ro(e,t,a,n=0){const s=(a.x-t.x)*t.scale,l=(a.y-t.y)*t.scale,i=e.tilted?l*Math.cos(Ri)-n*t.scale*Math.sin(Ri):l;return{x:e.width/2+s,y:e.height/2+i}}function fo(e,t){const a=zi(e,e.width/2,-e.height/2),n=zi(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=bi(t.scale,l,Math.max(l*6,3));return{scale:i,x:bi(t.x,s/i,e.imageWidth-s/i),y:bi(t.y,-a.y/i,e.imageHeight-n.y/i)}}function Kd(e,t,a=0){if(!t.length)return fo(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const n=t.map(g=>g.x),s=t.map(g=>g.y),l=Math.min(...n),i=Math.max(...n),d=Math.min(...s),u=Math.max(...s),$=Math.min(.65*e.width,Math.max(1,e.width-a-24)),r=Math.min($/Math.max(1,i-l),.53*e.height/Math.max(1,u-d),2),c=fo(e,{x:(l+i)/2,y:(d+u)/2,scale:r}),w=e.width/2+(i-c.x)*c.scale-(e.width-a);return w<=0?c:fo(e,{...c,x:c.x+w/c.scale})}function Yd(e,t,a,n){if(!Array.isArray(e.buildings3d))return[];const s=new Map(n.flatMap(i=>i.buildingIds.map(d=>[d,i.project.id]))),l=[];for(const i of e.buildings3d){if(!i||!s.has(i.buildingId)||s.get(i.buildingId)!==i.projectId||!Number.isFinite(i.heightMeters)||i.heightMeters<=0||!Array.isArray(i.footprint))continue;const d=i.footprint;if(!d.length||!d.every(h=>h&&ya(e,{lng:h.lng,lat:h.lat,crs:h.crs??e.crs})))continue;const u=d.map(h=>Fa(e,{...h,crs:e.crs})),$=u[u.length-1];$.x===u[0].x&&$.y===u[0].y&&u.pop();let r=1/0,c=-1/0,b=1/0,w=-1/0;for(const h of u)r=Math.min(r,h.x),c=Math.max(c,h.x),b=Math.min(b,h.y),w=Math.max(w,h.y);if(!(c>r&&w>b)||!Lc(u.map(h=>({x:(h.x-r)/(c-r),y:(h.y-b)/(w-b)}))))continue;const g=d.reduce((h,D)=>h+D.lat,0)/d.length,S=(e.bounds.east-e.bounds.west)*Math.PI/180*6378137*Math.cos(g*Math.PI/180);if(!(S>0))continue;const x=u.map(h=>({x:h.x*t,y:h.y*a})),m=i.heightMeters*t/S;Number.isFinite(m)&&l.push({base:x,height:m,depth:w*a})}return l.sort((i,d)=>i.depth-d.depth)}function Xd(e,t,a,n){if(!a.tilted||!t.length){e.childElementCount&&e.replaceChildren();return}const s=document.createDocumentFragment();function l(i,d){const u=document.createElementNS("http://www.w3.org/2000/svg","polygon");u.setAttribute("class",d),u.setAttribute("points",i.map($=>$.x+","+$.y).join(" ")),s.append(u)}for(const i of t){const d=i.base.map(r=>Ro(a,n,r)),u=i.base.map(r=>Ro(a,n,r,i.height)),$=i.base.map((r,c)=>{const b=(c+1)%i.base.length;return{depth:r.y+i.base[b].y,points:[d[c],d[b],u[b],u[c]]}});for(const r of $.sort((c,b)=>c.depth-b.depth))l(r.points,"wall");l(u,"roof")}e.replaceChildren(s)}const Jd=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}];function Qd(e,t,a,n){const s=e.querySelector(".map-plan-layer"),l=t.flatMap(b=>b.floors.map(w=>({id:w.id,name:w.name,space:b}))),i=[];for(const b of t){const w=b.kind==="outdoor"?[void 0]:b.floors.map(g=>g.id);for(const g of w){const S=Hi(b,g).current;S?.calibration&&i.push({space:b,floor:g,drawing:S})}}i.some(b=>b.floor===a.plane)||delete a.plane;const d=b=>Jd.map(w=>Cc(qc(b.drawing),w)),u=i.flatMap(d),$=e.querySelector(".sp-map-plane");let r;if(l.length){const b=new Set(l.map(g=>g.space.id)).size>1;$.innerHTML='<select aria-label="地图显示层"><option value="">地表</option>'+l.map(g=>'<option value="'+o(g.id)+'">'+o(b?g.name+" · "+g.space.name:g.name)+"</option>").join("")+"</select>";const w=$.querySelector("select");w.value=a.plane??"",w.onchange=()=>{const g=l.find(x=>x.id===w.value),S=g&&i.find(x=>x.floor===g.id);if(g&&(!S||r&&!d(S).every(x=>r(x)))){w.value=a.plane??"";const x=document.createElement("button");x.type="button",x.hidden=!0,x.dataset.showSpace=g.space.id,x.dataset.spaceFloor=g.id,e.append(x),x.click(),x.remove();return}a.plane=g?.id,n()}}else $.hidden=!0;function c(b){r=b,e.toggleAttribute("data-underground",!!a.plane);const w=new Map([...s.querySelectorAll(":scope > g")].map(S=>[S.dataset.space,S])),g="http://www.w3.org/2000/svg";for(const S of i.filter(x=>x.floor===a.plane)){const x=S.floor??S.space.id,m=d(S).map(b);if(!m.every(J=>!!J))continue;const[h,D,v]=m;let ee=w.get(x);if(!ee){ee=document.createElementNS(g,"g"),ee.dataset.space=x;const J=document.createElementNS(g,"image");if(J.dataset.space=x,J.setAttribute("width","1"),J.setAttribute("height","1"),J.setAttribute("preserveAspectRatio","none"),J.setAttribute("aria-label",S.drawing.fileName),J.setAttribute("href",S.drawing.imageUrl),ee.append(J),s.append(ee),!S.floor&&S.space.boundary?.length){const z=document.createElementNS(g,"clipPath");z.id="clip-"+crypto.randomUUID(),z.append(document.createElementNS(g,"polygon")),ee.prepend(z),ee.setAttribute("clip-path","url(#"+z.id+")")}}const q=ee.querySelector("image"),O=ee.querySelector("polygon");if(O){const J=S.space.boundary.map(b);O.setAttribute("points",J.every(z=>!!z)?J.map(z=>z.x+","+z.y).join(" "):"")}w.delete(x),q.setAttribute("transform","matrix("+[D.x-h.x,D.y-h.y,v.x-h.x,v.y-h.y,h.x,h.y].join(" ")+")"),q.setAttribute("opacity",S.floor?"0.94":"0.68")}for(const S of w.values())S.remove()}return{reference:u,paint:c,fitPoints(b){return u.flatMap(w=>{const g=an(b,w);return g?[Fa(b,g)]:[]})}}}function ep(e){const t=e[0];if(!t)return;const a=e.filter(c=>c.crs===t.crs),n=a.map(c=>c.lng),s=a.map(c=>c.lat),l=(Math.max(...n)+Math.min(...n))/2,i=(Math.max(...s)+Math.min(...s))/2,d=Math.cos(i*Math.PI/180),u=Math.max(25e-5,(Math.max(...n)-Math.min(...n))*d/2,(Math.max(...s)-Math.min(...s))/2)*1.5,$=document.createElement("canvas");$.width=$.height=1024;const r=$.getContext("2d");r.fillStyle="#fafafa",r.fillRect(0,0,1024,1024),r.strokeStyle="#d9ddde";for(let c=0;c<=1024;c+=64)r.beginPath(),r.moveTo(c,0),r.lineTo(c,1024),r.moveTo(0,c),r.lineTo(1024,c),r.stroke();return{crs:t.crs,projection:"web-mercator",bounds:{west:l-u/d,east:l+u/d,north:i+u,south:i-u},imageUrl:$.toDataURL(),attribution:"园区坐标网",attributionUrl:""}}function tp(e,t,a,n,s,l,i=[]){const d=t.length?Wo(t[0]):e.dataset.objectDirectory==="楼宇"?"楼宇":"项目",u=i.filter(A=>A.boundary&&A.boundary.length>=3&&A.boundary.every(X=>Rn(X)&&Wa(X.crs))),$=t.filter(A=>{const X=Xt(A);return X.location?.confirmed&&Rn(X.location)&&Wa(X.location.crs)}),r=(A,X,Q)=>`<button type="button" data-map-tool="${A}" aria-label="${X}">${Q}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="${d}位置"><div class="map-ground"></div><svg class="map-buildings" aria-hidden="true" focusable="false"></svg>
    <svg class="map-plan-layer" aria-label="已校准空间图纸"></svg><div class="map-gesture" tabindex="0" role="group" aria-label="${d}地图，方向键平移，加减键缩放"></div><svg class="map-spaces" aria-label="项目直属空间边界"></svg><div class="map-markers"></div><label class="sp-map-plane"></label>
    <div class="catalog-map-tools" role="group" aria-label="地图工具">
      <div class="map-display-tools"><div role="group" aria-label="底图图层">${r("layer","切换底图",Le("map"))}</div>
        <div role="group" aria-label="地图视角">${r("camera","切换地图视角","2D")}</div></div>
      <div class="map-zoom-tools" role="group" aria-label="地图缩放">${r("fit","显示全部"+d,Le("scan"))}${r("in","放大",Le("plus"))}${r("out","缩小",Le("minus"))}</div>
    </div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const c=e.querySelector("figure"),b=c.querySelector(".map-ground"),w=c.querySelector(".map-buildings"),g=c.querySelector(".map-gesture"),S=c.querySelector(".map-spaces"),x=u.map(A=>{const X=document.createElementNS("http://www.w3.org/2000/svg","polygon");return X.setAttribute("role","button"),X.setAttribute("aria-label",A.name),X.dataset.showSpace=A.id,X.style.display="none",X.addEventListener("keydown",Q=>{(Q.key==="Enter"||Q.key===" ")&&(Q.preventDefault(),X.dispatchEvent(new MouseEvent("click",{bubbles:!0})))}),S.append(X),{space:A,shape:X,points:[]}}),m=c.querySelector(".map-markers"),h=c.querySelector(".catalog-map-tools"),D=c.querySelector("[role=status]"),v=c.querySelector("[data-map-retry]"),ee=c.querySelector("figcaption"),q=new AbortController,O={signal:q.signal};let J,z,le,$e,De=!0,me=[],Me=n.layer??"street",Te=[],Ee,Re,qe=0,M=l;const U=Qd(c,i,n,()=>{xe(),s(),P(),we()}),W=[...u.flatMap(A=>A.boundary),...U.reference],K=A=>c.querySelector(`[data-map-tool="${A}"]`);function fe(){return{width:c.clientWidth,height:c.clientHeight,imageWidth:z?.naturalWidth??1,imageHeight:z?.naturalHeight??1,tilted:!n.plane&&!!n.view3d&&me.length>0}}function xe(A=!1){clearTimeout(qe);const X=Re;Ee?.remove(),Ee=void 0,Re=void 0,X?.setAttribute("aria-expanded","false"),A&&X?.isConnected&&X.focus({preventScroll:!0})}function Z(){if(!Ee||!Re)return;const A=c.getBoundingClientRect(),X=Re.getBoundingClientRect(),Q=Math.min(A.width-Ee.offsetWidth-8,Math.max(8,X.left-A.left+X.width/2-Ee.offsetWidth/2)),ge=X.top-A.top-Ee.offsetHeight-5;Ee.style.left=Math.max(8,Q)+"px",Ee.style.top=Math.max(8,Math.min(A.height-Ee.offsetHeight-26,ge>=8?ge:X.bottom-A.top+5))+"px"}function ie(A,X,Q=!1){Re!==A&&xe(),clearTimeout(qe),Re=A,A.setAttribute("aria-expanded","true"),Ee||(Ee=document.createElement("aside"),Ee.className="catalog-popup",Ee.setAttribute("aria-label",d+"摘要"),c.append(Ee),Ee.onpointerenter=()=>clearTimeout(qe),Ee.onpointerleave=ge=>{ge.pointerType==="mouse"&&pe()}),Ee.innerHTML=(X.length===1?Cr(X[0],"map"):"<h4>同一位置的"+d+"</h4>"+X.map(Xt).map(ge=>`<button type="button" data-map-choice="${o(ge.id)}">${o(ge.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭${d}摘要">${Le("x",14)}</button>`,Ee.querySelector(".map-close").onclick=()=>xe(!0);for(const ge of Ee.querySelectorAll("[data-map-choice]"))ge.onclick=()=>{const se=X.find(ye=>Xt(ye).id===ge.dataset.mapChoice);se&&ie(A,[se],!0)};Z(),Q&&Ee.querySelector("button")?.focus({preventScroll:!0})}function pe(){clearTimeout(qe),qe=window.setTimeout(()=>{!Ee?.matches(":hover,:focus-within")&&!Re?.matches(":hover,:focus-visible")&&!Ee?.querySelector(":popover-open")&&xe()},220)}function we(){if(!z||!le)return;const A=fe();if(!A.width||!A.height)return;const X=c.getBoundingClientRect();if(De||!$e){const se=Te.find(B=>!B.pin.hidden)?.pin.offsetWidth||44,ye=X.right-h.getBoundingClientRect().left+se/2+4;$e=Kd(A,[...Te.map(B=>B.point),...x.flatMap(B=>B.points),...U.fitPoints(le).map(B=>({x:B.x*A.imageWidth,y:B.y*A.imageHeight}))],ye)}else $e=fo(A,$e);const Q=$e;Xd(w,me,A,Q),U.paint(se=>{const ye=an(le,se);if(!ye)return;const B=Fa(le,ye);return Ro(A,Q,{x:B.x*A.imageWidth,y:B.y*A.imageHeight})});for(const{shape:se,points:ye}of x)ye.length&&se.setAttribute("points",ye.map(B=>{const L=Ro(A,Q,B);return L.x+","+L.y}).join(" "));b.style.transform=A.tilted?"rotateX(38deg)":"none",z.style.width=A.imageWidth*Q.scale+"px",z.style.height=A.imageHeight*Q.scale+"px",z.style.left=A.width/2-Q.x*Q.scale+"px",z.style.top=A.height/2-Q.y*Q.scale+"px";const ge=[...c.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(se=>!se.hasAttribute("hidden")).map(se=>se.getBoundingClientRect());for(const se of Te){const{x:ye,y:B}=Ro(A,Q,se.point),L=se.pin;L.style.left=ye+"px",L.style.top=B+"px",L.hidden=ye<0||B<0||ye>A.width||B>A.height,L.hidden||ge.push(L.getBoundingClientRect())}for(const{pin:se}of Te){const ye=se.querySelector(".map-marker-name");if(ye.hidden=se.hidden,ye.hidden)continue;let B=!1;for(const L of["right","left","above","below"]){ye.dataset.side=L;const ce=ye.getBoundingClientRect();if(ce.left>=X.left+3&&ce.right<=X.right-3&&ce.top>=X.top+3&&ce.bottom<=X.bottom-3&&!ge.some(_=>ce.left<_.right&&ce.right>_.left&&ce.top<_.bottom&&ce.bottom>_.top)){ge.push(ce),B=!0;break}}ye.hidden=!B}Re?.hidden?xe():Z(),K("in").disabled=fo(A,{...Q,scale:Q.scale*1.4}).scale-Q.scale<1e-5,K("out").disabled=Q.scale-fo(A,{...Q,scale:Q.scale/1.4}).scale<1e-5}function Ie(){if(Te=[],m.replaceChildren(),!le||!z)return;for(const X of x){const Q=X.space.boundary.map(ge=>an(le,ge));X.points=Q.every(ge=>ge&&ya(le,ge))?Q.map(ge=>{const se=Fa(le,ge);return{x:se.x*z.naturalWidth,y:se.y*z.naturalHeight}}):[],X.shape.style.display=X.points.length?"":"none",X.shape.setAttribute("tabindex",X.points.length?"0":"-1")}const A=new Map;for(const X of $){const Q=an(le,Xt(X).location);if(!Q||!ya(le,Q))continue;const ge=Q.lng+","+Q.lat,se=A.get(ge);se?se.items.push(X):A.set(ge,{items:[X],point:Fa(le,Q)})}for(const{items:X,point:Q}of A.values()){const ge=Xt(X[0]),se=document.createElement("button");se.type="button",se.className="map-marker",se.dataset.pin=ge.id,se.setAttribute("aria-expanded","false"),se.setAttribute("aria-label","查看"+X.map(ye=>Xt(ye).name).join("、")+"的"+d+"摘要"),se.innerHTML=Le("map-pin",20)+`<span class="map-marker-name">${o(X.length===1?ge.name:X.length+" 个"+d)}</span>`,se.onpointerenter=ye=>{ye.pointerType==="mouse"&&se!==Re&&!Ee?.matches(":focus-within")&&ie(se,X)},se.onpointerleave=ye=>{ye.pointerType==="mouse"&&pe()},se.onclick=ye=>ie(se,X,ye.detail===0),Te.push({items:X,pin:se,point:{x:Q.x*z.naturalWidth,y:Q.y*z.naturalHeight}}),m.append(se)}}function P(){const A=K("layer"),X=le?le.layer??"street":Me,Q=X==="satellite",ge=Q?"卫星影像":"标准地图",se=Q?"标准地图":"卫星影像",ye=le?`当前${ge}，切换到${se}`:`${ge}${J?"加载中":"未加载"}，切换到${se}`;A.dataset.layer!==X&&(A.innerHTML=Le(Q?"satellite":"map"),A.dataset.layer=X),A.setAttribute("aria-label",ye),A.setAttribute("aria-disabled",String(!!J||!a||!$.length&&!u.length&&!U.reference.length));const B=K("camera"),L=!n.plane&&!!n.view3d&&me.length>0;B.textContent=L?"3D":"2D",B.setAttribute("aria-label",L?"当前 3D，切换到 2D":me.length?"当前 2D，切换到 3D":"地图视角 2D"),B.setAttribute("aria-disabled",String(!!n.plane||!me.length)),B.disabled=!z}async function F(A=Me){J?.abort();const X=J=new AbortController;Me=A;const Q=$.find(ge=>Xt(ge).id===n.selectedId)??$[0];if(xe(),v.hidden=!0,z||(K("in").disabled=K("out").disabled=K("fit").disabled=!0),P(),!a&&!W.length||!Q&&!W.length){J=void 0,P(),D.textContent=$.length||u.length?"地图服务暂不可用，可在卡片或列表中查看。":"当前"+d+"没有已确认的可用位置。";return}D.textContent="正在读取地图…";try{const ge=Q?Xt(Q).location:u[0]?.boundary?.[0]??U.reference[0],se=[...$.map(H=>Xt(H).location),...W],ye=se.filter(H=>H.crs===ge.crs),B=ye.map(H=>H.lng),L=ye.map(H=>H.lat),ce={west:Math.min(...B),east:Math.max(...B),south:Math.min(...L),north:Math.max(...L)};let _,oe=!1;try{if(!a)throw Error("缺少底图服务");_=await a.frame({province:Q?.project.province,city:Q?.project.city,center:ge,bounds:ce,referencePoints:se,purpose:"directory",layer:A},X.signal)}catch(H){if(X.signal.aborted||z||A==="satellite")throw H;const de=ep(W);if(!de)throw H;_=de,oe=!0}if(X.signal.aborted)return;if((_.layer??"street")!==A)throw Error("服务返回的图层与所选图层不符。");const Pe=new Image;if(Pe.alt=A==="satellite"?"项目卫星影像":"项目标准地图",Pe.draggable=!1,Pe.src=oe?_.imageUrl:Os(_),oe&&(Pe.alt="园区坐标网"),await Pe.decode(),X.signal.aborted)return;const it=le,Ke=z,at=$e,I=Yd(_,Pe.naturalWidth,Pe.naturalHeight,t);if(z=Pe,le=_,me=I,b.replaceChildren(Pe),oe?(ee.hidden=!1,ee.textContent="园区坐标网 · 地理底图未加载"):Ns(ee,_),n.view3d&&!me.length&&(n.view3d=!1),n.layer=A,s(),xe(),Te=[],m.replaceChildren(),!De&&it&&Ke&&at&&it.crs===_.crs){const H=Fa(_,Pn(it,{x:at.x/Ke.naturalWidth,y:at.y/Ke.naturalHeight}));$e={x:H.x*Pe.naturalWidth,y:H.y*Pe.naturalHeight,scale:at.scale*Ke.naturalWidth/Pe.naturalWidth*(_.bounds.east-_.bounds.west)/(it.bounds.east-it.bounds.west)}}else De=!0;Ie(),P(),we(),K("fit").disabled=!1;const T=Te.reduce((H,de)=>H+de.items.length,0),N=T===t.length?"显示全部"+d:"复位当前地图";if(K("fit").setAttribute("aria-label",N),D.textContent=T===t.length?"":`此图显示 ${T} / ${t.length} 个${d}。其余${d}可在卡片或列表中查看。`,M){const H=Te.find(de=>de.items.some(_e=>Xt(_e).id===M));H&&H.pin.focus({preventScroll:!0}),M=void 0}}catch{if(X.signal.aborted)return;const ge=A==="satellite"?"卫星影像":"标准地图";D.textContent=ge+"暂不可用。"+(z?"已保留当前底图。":"可重试或切换底图。"),v.hidden=!1}finally{J===X&&!X.signal.aborted&&(J=void 0,P())}}function te(A){$e&&($e.scale*=A,De=!1,we())}c.addEventListener("click",A=>{const X=A.target.closest("[data-map-tool]")?.dataset.mapTool;if(X==="layer"&&!J&&a&&($.length||u.length||U.reference.length)){const Q=le?le.layer??"street":Me;F(Q==="street"?"satellite":"street")}X==="camera"&&z&&me.length&&!n.plane&&(n.view3d=!n.view3d,s(),P(),we()),(X==="in"||X==="out")&&te(X==="in"?1.35:1/1.35),X==="fit"&&(De=!0,we())},O),v.onclick=()=>void F();for(const A of c.querySelectorAll("[data-map-tool]"))A.onpointerenter=A.onfocus=()=>{delete A.dataset.tipDismissed};c.addEventListener("keydown",A=>{if(A.key==="Escape"){const X=c.querySelector("[data-map-tool]:hover"),Q=c.querySelector("[data-map-tool]:focus-visible");X&&(X.dataset.tipDismissed=""),Q&&(Q.dataset.tipDismissed="")}A.key==="Escape"&&Ee&&(A.stopPropagation(),A.preventDefault(),xe(!0))},O),g.onkeydown=A=>{if(!$e)return;if(A.key==="+"||A.key==="="||A.key==="-"){A.preventDefault(),te(A.key==="-"?1/1.35:1.35);return}const X=70/$e.scale,Q={ArrowUp:[0,-X],ArrowDown:[0,X],ArrowLeft:[-X,0],ArrowRight:[X,0]}[A.key];Q&&(A.preventDefault(),$e.x+=Q[0],$e.y+=Q[1],De=!1,we())};let he;const Ae=A=>{const X=g.getBoundingClientRect();return zi(fe(),A.clientX-X.left-X.width/2,A.clientY-X.top-X.height/2)};g.onpointerdown=A=>{A.button!==0||!$e||(xe(),he={id:A.pointerId,at:Ae(A),camera:{...$e}},g.setPointerCapture(A.pointerId))},g.onpointermove=A=>{if(!he||A.pointerId!==he.id)return;const X=Ae(A),Q=he.camera;De=!1,$e={...Q,x:Q.x+(he.at.x-X.x)/Q.scale,y:Q.y+(he.at.y-X.y)/Q.scale},we()},g.onlostpointercapture=()=>{he=void 0};const Xe=new ResizeObserver(we);return Xe.observe(c),F(),()=>{J?.abort(),q.abort(),Xe.disconnect(),xe()}}function ap(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),d=[...i.querySelectorAll("[data-directory-mode]")],u=new AbortController,$={signal:u.signal},r=Br(t);let c;const b=new Map(a.map(g=>[Xt(g).id,g]));function w(){c?.(),c=void 0,r.close();const g=d.find(x=>x.dataset.directoryMode===n.mode)??d[0],S=Zi(i.parentElement);for(const x of d)x.setAttribute("aria-selected",String(x===g)),x.tabIndex=x===g?0:-1;if(vo(i.parentElement,S),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",g.id),!a.length&&l.empty&&!(n.mode==="map"&&l.spaces?.length))t.innerHTML=l.empty;else if(n.mode==="map")c=tp(t,a,s,n,l.remember,l.focusMarker,l.spaces),l.focusMarker=void 0;else if(n.mode==="list"){const[x,m]=n.sort.split("-");t.innerHTML=Ed(a,x==="count"?"count":"name",m!=="desc")}else t.innerHTML=Ld(a);n.mode!=="map"&&l.footer&&t.insertAdjacentHTML("beforeend",l.footer(n.mode==="list"))}for(const g of d){const S=()=>{delete g.dataset.tipDismissed,g.toggleAttribute("data-tip-below",i.getBoundingClientRect().top<34)};g.addEventListener("pointerenter",S,$),g.addEventListener("focus",S,$),g.addEventListener("click",()=>{const x=g.dataset.directoryMode;n.mode!==x&&(n.mode=x,l.remember(),w())},$)}return i.ownerDocument.addEventListener("keydown",g=>{if(g.key==="Escape")for(const S of d)S.matches(":hover,:focus-visible")&&(S.dataset.tipDismissed="")},$),t.addEventListener("click",g=>{const S=g.target.closest("button");if(!S)return;const x=S.dataset.sort;if(x){const h=n.sort===x+"-asc"||x==="name"&&n.sort==="default";n.sort=x+(h?"-desc":"-asc"),l.remember(),w(),t.querySelector('[data-sort="'+x+'"]')?.focus({preventScroll:!0});return}const m=S.dataset.openProject??S.dataset.drillBuilding??S.dataset.catalogImage??S.dataset.viewCatalogBuilding??S.dataset.editCatalogProject??S.dataset.editCatalogBuilding;if(!(!m||!b.has(m)))if(n.selectedId=m,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),S.hasAttribute("data-edit-catalog-project")||S.hasAttribute("data-edit-catalog-building")){if(!b.get(m).editable)return;const h=CSS.escape(m),D=n.mode==="map"?`[data-pin="${h}"]`:`#catalog-panel [data-project-more="${h}"]`;l.edit(m,D)}else l.open(m)},$),t.addEventListener("error",g=>{if(!(g.target instanceof HTMLImageElement))return;const S=g.target.closest(".pd-cover,.pd-thumb"),x=S?.querySelector("template");S&&x&&(S.classList.add("is-placeholder"),S.replaceChildren(x.content.cloneNode(!0)))},{...$,capture:!0}),w(),()=>{u.abort(),r.dispose(),c?.()}}function Bi(e,t,a,n,s=!0,l=!0){const i=e==="project"?"项目图片":"楼宇图片",d=a?"更换图片":e==="project"?"选择图片":"上传图片";return`<div><span class="reg-label" id="reg-image-label">${i}</span><div class="reg-drop${e==="project"?" reg-project-image":""}${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||(e==="project"&&a?"":"支持 JPG、PNG、WebP"))}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Le("upload",16)}<span data-upload-caption>${d}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${d}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function Or(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const u=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(u)},s.onclick=u=>{!t()&&!s.matches(".reg-project-image.reg-has-image")&&!u.target.closest("label,button,input")&&n.click()};let i=0;const d=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=u=>{!u.dataTransfer?.types.includes("Files")||t()||(u.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=u=>{u.dataTransfer?.types.includes("Files")&&(u.preventDefault(),u.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&d()},s.ondrop=u=>{u.preventDefault(),d(),t()||a(u.dataTransfer?.files[0])}}function Nr(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Ur=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,gn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',vn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',np='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',un='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',co='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',zo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',op='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',sp='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',Ml='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',Fl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',_l='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Uo=Le("x",16),Hr=Le("check",14),ip="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",Wr=ip.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function Dl(e){return Wr.find(([t])=>t===e)?.[1]??[]}const lp=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ba(e){return Array.from(String(e??"")).length}function Bt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function po(e){const t=Bt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(d=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(d));return l&&i}function Us(e){const t=Bt(e);if(!t)return"";if(t.includes("@"))return po(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=lp.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function Qa(e){const t=Bt(e);if(!t)return"请输入有效的手机号码";const a=Us(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function Is(e){const t=Bt(e);if(!t)return"请输入电子邮箱或手机号码";const a=Us(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function mn(e){const t=Bt(e);if(!t)return"";if(t.includes("@"))return po(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:Us(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function Pl(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function Tl(e){const t=Bt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const Oi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],rp="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function Ni(e){if(!e)return"请设置密码";const t=Ba(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>rp.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function Vr(){return"https://docs.pacom.cn".trim()}function Rl(){const e=Vr(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function Zr(){const e=Vr();return`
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
              <span class="au-contact-icon" aria-hidden="true">${op}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${zo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${sp}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function ro(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${np}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function Kr(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,d=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const u=r=>{s.style.height=`${Math.max(d,Math.round(i+r.clientY-l))}px`},$=()=>{t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",$),t.removeEventListener("pointercancel",$)};t.addEventListener("pointermove",u),t.addEventListener("pointerup",$),t.addEventListener("pointercancel",$)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function Yr(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function Xr(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${Hr}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${zo}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function Jr(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(u=>!u.closest("[hidden]")&&u.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],d=document.activeElement;n.shiftKey?(!d||d===l||!e.contains(d))&&(n.preventDefault(),i.focus()):(!d||d===i||!e.contains(d))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}function cp(e){const t=e.manual??qo(e.position.location),a=["CGCS2000","WGS84","GCJ02"],n=(s,l,i,d)=>`<label><span class="reg-label">${s}</span><span class="reg-degree-input"><input class="pacom-input" type="number" step="any" min="${-i}" max="${i}" name="${l}" value="${o(d)}" aria-label="${s}，单位为度"><span aria-hidden="true">°</span></span></label>`;return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary><span data-position-text></span><span>坐标详情 ${Le("chevron-down",14)}</span></summary>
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
  </details>`}function dp(e,t,a){const n=e.querySelector("[data-manual-position]"),s=D=>n.querySelector(`[name="${D}"]`),l=s("pLng"),i=s("pLat"),d=s("pConfirmLocation"),u=n.querySelector("[name=pCrs]"),$=n.querySelector("[data-manual-confirm]"),r=n.querySelector("[data-coordinate-error]"),c=n.querySelector("[data-reset-coordinates]"),b=n.querySelector("[data-crs-record]"),w=n.querySelector("[data-crs-name]"),g=n.querySelector("[data-crs-field]"),S=n.querySelector("[data-map-address-only]");function x(){const D=qo(t.position.location);t.manual={...D,open:n.open},l.value=D.lng,i.value=D.lat,u.value=D.crs,d.checked=!1}function m(){n.hidden=t.position.open;const D=t.manual,v=D&&Ai(D,t.position.location),ee=!!D?.editCrs||!!v?.changed||!Wa(t.position.location?.crs);b.hidden=ee,g.hidden=!ee,w.textContent=bo(t.position.location?.crs),S.hidden=!t.position.location&&!D?.lng&&!D?.lat,c.hidden=!v?.changed,$.hidden=!(v?.changed&&v.valid),$.parentElement.hidden=$.hidden&&c.hidden,d.checked=!$.hidden&&!!D?.confirmed,$.querySelector("span").textContent=v?.point?"确认使用这组坐标":"确认清除项目坐标",r.hidden=!v?.changed||v.valid,r.textContent=!D?.crs&&D?.lng&&D.lat?"请选择这组坐标的坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const h=D=>{t.manual||(t.manual=qo(t.position.location));const v=t.manual;(v.lng!==l.value||v.lat!==i.value||v.crs!==u.value)&&(v.confirmed=!1),Object.assign(v,{lng:l.value,lat:i.value,crs:u.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),D.target===d&&(v.confirmed=d.checked),m()};return n.addEventListener("input",h),n.addEventListener("change",h),n.querySelector("[data-change-crs]").onclick=()=>{(t.manual??=qo(t.position.location)).editCrs=!0,m(),u.focus()},n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=qo(t.position.location)).open=n.open)}),c.onclick=()=>{x(),m(),a(),l.focus()},m(),{sync:m,reset:x,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const D=t.manual&&Ai(t.manual,t.position.location);return D?.changed&&D.valid&&t.manual?.confirmed?D.point??void 0:t.position.location}}}function hi(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function pp(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function Qr(e,t){return!Ho(e,t)||!!(e?.confirmed&&!t?.confirmed)}function zl(e,t,a=!1){return e?a||!e.confirmed||!Rn(e)||!Wa(e.crs)?"地图位置待核对":Qr(e,t)?"地图位置待保存":"地图位置已确认":t?"地图位置待移除":"尚未设置地图位置"}function ec(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,d=e.manual&&Ai(e.manual,n),u=(r,c)=>({status:r,reason:c,next:void 0});if(s)return u("地图位置待确认",t?"请确认或取消地图选点":"请确认落点，或仅保留地址");if(d?.changed){if(i)return u("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!d.valid||!e.manual?.confirmed)return u("手动坐标待确认","请核对手动坐标");const r=d.point?{...d.point,confirmed:!0,confirmedAt:a}:null;return{status:zl(r,t?.location),reason:"",next:r}}if(l&&!(t?.location&&Ho(t.location,n)))return u("地图位置待核对",t?"请重新核对或移除地图位置":"请确认落点，或仅保留地址");if(t){const r=l&&["province","city","address"].some(c=>e[c].trim()!==(t[c]??"").trim());return{status:zl(n,t.location,r),reason:"",next:n}}let $="";if(l)$="地址已更改，原落点将保留";else if(n){const r=jr(n);$=r?`${n.confirmed?"已确认":"待核对"} · ${r} · 坐标系 ${bo(n.crs)}`:"坐标无效，请核对"}return{status:$,reason:"",next:n}}function Bl(e,t,a){const{reason:n,next:s}=ec(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const d=e[i].trim();d!==(t[i]??"").trim()&&(l[i]=d)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),Qr(s,t.location)&&(l.location=s??null),l}function Ao(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function Ol(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org reg-current-org">当前机构：${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Le("x",16)}</button></header>
      <div class="dep-modal-body reg-project-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div class="reg-project-name"><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div class="reg-project-type"><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${Ao(Cd,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${Ao(Object.keys(Ps),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${Ao(Ps[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Od(!!a)}${a?cp(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${Ao(qd,e.timezone,a&&!e.timezone?"尚未设置":void 0,Mr)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${Bi("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function up(e,t,a,n,s){const l=M=>e.querySelector(M),i=l("[name=pName]"),d=l("[name=pType]"),u=l("[name=pProvince]"),$=l("[name=pCity]"),r=l("[name=pAddr]"),c=l("[name=pTimezone]"),b=l("[name=pDescription]"),w=l("[type=submit]"),g=l("[data-object-error]"),S=l("[data-reg-drop]"),x=l("[data-object-image]"),m=l("[data-object-preview] img");let h=!1,D=!1;const v=n.kind==="edit"?n.project:void 0,ee=v?dp(e,t,z):void 0,q=e.querySelector(".reg-position"),O=l("[data-position-text]"),J=e.querySelector("[data-map-edit-note]");r.value=t.address;function z(){Object.assign(t,{name:i.value,projectType:d.value,province:u.value,city:$.value,address:r.value,timezone:c.value,description:b.value}),ee?.sync();const{status:M,reason:U}=ec(t,v);q&&(q.hidden=!M),O.textContent=M,J&&(J.hidden=!(t.position.open&&U),J.textContent=J.hidden?"":M);const W=v&&Bl(t,v);let K="";h?K=v?"正在保存项目":"正在创建项目":t.imageRead?K="正在读取图片":t.name.trim()?U?K=U:W&&!Object.keys(W).length&&(K="尚无更改"):K="请先填写项目名称",w.setAttribute("aria-disabled",String(!!K)),w.disabled=v?!!K:h,l("#reg-submit-reason").textContent=K,w.textContent=v?h?"正在保存…":"保存更改":h?"正在创建…":"创建项目";const fe=D&&!t.name.trim();l("#reg-name-error").hidden=!fe,i.setAttribute("aria-invalid",String(fe))}function le(M,U,W=!1){W&&M&&!Array.from(u.options).some(fe=>fe.value===M)&&u.add(new Option(M,M)),u.value=M;const K=Ps[M]??[];$.innerHTML=Ao(K,W||K.includes(U)?U:K.length===1?K[0]:"","城市"),$.disabled=!M,t.manualTimezone||(c.value=Ad(M))}function $e(M){M.province&&Object.hasOwn(Ps,M.province)&&le(M.province,M.city??""),M.point?r.value=M.address??M.label:r.value="",z()}const De=Hd(e,t.position,a,()=>({province:u.value,city:$.value}),{apply:$e,snapshot:()=>({province:u.value,city:$.value,address:r.value,timezone:c.value}),restore:M=>{le(M.province,M.city,!0),r.value=M.address,t.manualTimezone||(c.value=M.timezone)}},z,s,ee);u.onchange=()=>{le(u.value,""),De.regionChanged(),z()},$.onchange=()=>{De.regionChanged(),z()},c.onchange=()=>{t.manualTimezone=!0,z()},e.addEventListener("input",z),e.addEventListener("change",z),Kr(e),Nr(e,s);const me=l("[data-image-caption]");function Me(){t.imageUrl?t.filename?me.textContent=t.filename:m.naturalWidth?me.textContent=`${m.naturalWidth} × ${m.naturalHeight} px`:me.textContent=m.complete?"图片预览暂不可用":"":me.textContent="支持 JPG、PNG、WebP"}m.addEventListener("load",Me,{signal:s}),m.addEventListener("error",Me,{signal:s});function Te(){t.imageUrl?m.getAttribute("src")!==t.imageUrl&&(m.src=t.imageUrl):m.removeAttribute("src"),m.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,S.classList.toggle("reg-has-image",!!t.imageUrl);const M=t.imageUrl?"更换图片":"选择图片";l("[data-upload-caption]").textContent=M,x.setAttribute("aria-label",M),Me()}const Ee=l("[data-image-status]");function Re(){const M=t.imageRead;Ee.textContent=M?"正在读取图片…":t.imageError||"",M&&M.then(()=>{s.aborted||t.imageRead||(Te(),Ee.textContent=t.imageError||"",z())})}function qe(M){if(!(!M||h)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(M.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const U=ks(M,1400,.82).then(W=>{t.imageRead===U&&(t.imageUrl=W,t.filename=M.name)},W=>{t.imageRead===U&&(t.imageError=W instanceof Error?W.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===U&&(t.imageRead=void 0)});t.imageRead=U}Re(),z()}}Or(e,()=>h,qe),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Te(),Ee.textContent="",z(),x.focus({preventScroll:!0})},e.onsubmit=async M=>{if(M.preventDefault(),h||t.imageRead)return;if(D=!0,z(),w.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const U=e.ownerDocument.activeElement;h=!0,t.saveError=g.textContent="",z(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const W=Bl(t,n.project,new Date().toISOString());W&&Object.keys(W).length&&await n.save(W)}else{const W=pp(t);W&&await n.save(W)}}catch(W){s.aborted||(t.saveError=g.textContent=W instanceof Error?W.message:"提交失败，请重试。",g.scrollIntoView({block:"nearest"}))}finally{s.aborted||(h=!1,e.removeAttribute("aria-busy"),e.inert=!1,z(),U instanceof HTMLElement&&e.contains(U)&&U.focus({preventScroll:!0}))}},Te(),Re(),z()}function tc(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function mp(e,t){const a=t==="device"?"新增设备":"新建分组",n=zs(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o(tc(e,s))}">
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
  </dialog>`}function fp(e,t){const a=zs(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const d=t.get(l.id);return d===void 0?"分组信息未提供":`${d} 个分组`}if(e.activeNav==="device_network"){const d=i.filter(u=>u.category==="gateway").length;return i.length?`${d} 网关 · ${i.length-d} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(d=>d.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o(tc(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(d=>{const u=s(d);return`<button type="button" data-deploy-floor="${o(d.id)}" aria-label="${o(tn(e.tree,d.id,!0))}，${o(u)}">
            <strong>${o(d.name)}</strong><small>${o(u)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function hn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Le(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${Le("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function ac(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=ja(l.connectivity,!!l.hardwareBinding),d=l.hardwareBinding,u=[e.tree.projects.find($=>$.id===l.projectId)?.name,e.tree.buildings.find($=>$.id===l.buildingId)?.name,e.tree.floors.find($=>$.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(u)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),d=t.filter(u=>u.category!=="gateway"&&(u.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(u=>`<li data-binding-to="${o(u.id)}" class="${u.connectivity==="offline"?"is-offline":""}">${s(u)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Hs(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function Nl(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function gp(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return hn(a,n.spatial,"plug");const l=io(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,d=i-e.unreadConnectionProjects,u=e.unreadConnectionProjects>0,$=u?`<div class="pacom-alert-banner" role="status">已读取 ${d} / ${i} 个项目的通道。${d?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",r=z=>[t.projects.find(le=>le.id===z.projectId)?.name,t.buildings.find(le=>le.id===z.buildingId)?.name,t.floors.find(le=>le.id===z.floorId)?.name].filter(Boolean).join(" / "),c=z=>o(nd(z,s.level==="floor"?t.floors.find(le=>le.id===z.floorId)?.name:void 0)),b=e.connSearch.trim().toLowerCase(),w=l.filter(z=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?_s(z):e.connStatusFilter===z.status))&&[z.name,z.protocol,z.endpoint,r(z)].some(le=>le.toLowerCase().includes(b))),g=l.filter(_s),S=w.find(z=>z.id===e.expandedConnId),x=[...e.buildingDevicesByFloor.values()].flat(),m=Nl(a,n.manageConnections,"接入服务尚未提供编辑能力"),h=Nl(a,e.canDiagnose,"诊断服务尚未接通"),D=z=>{const le=Bd(z,x);return le.length?le.map($e=>`<div class="pacom-setting-row"><div><strong>${o($e.pointName)}</strong><div>${o($e.deviceName)} · ${o($e.value)} · ${o($e.lastSeen||"暂无采样时间")}${$e.quality==="delayed"?" · 过期":""}</div></div>${$e.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o($e.deviceId)}" data-conn-jump-floor="${o(x.find(De=>De.id===$e.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},v=z=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(z.id)}" ${h}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(z.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===z.id}">更多</button>${e.connMenuOpenId===z.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(z.id)}" data-endpoint-val="${o(z.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(z.id)}" ${m}>编辑</button><button class="pacom-btn" data-del-conn="${o(z.id)}" ${m}>删除</button></div>`:""}</div>`,ee=z=>`<span class="pacom-badge ${xs[z.status]?.cls}">${xs[z.status]?.label??"未知"}</span>`,q=z=>l.reduce((le,$e)=>le+$e[z],0),O=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${w.map(z=>`<tr><td><strong>${c(z)}</strong>${s.level!=="floor"?`<small>${o(r(z))}</small>`:""}</td><td>${o(z.protocol.toUpperCase())}</td><td>${o(z.endpoint)}</td><td>${z.collectedPoints} 采集 / ${z.calculatedPoints} 计算</td><td>${ee(z)}</td><td><button class="pacom-btn" data-expand-conn="${o(z.id)}" aria-expanded="${S?.id===z.id}">点位</button>${v(z)}</td></tr>${S?.id===z.id?`<tr class="pacom-table-detail-row"><td colspan="6">${D(z)}</td></tr>`:""}`).join("")}</tbody></table></div>`,J=`<div class="dep-review-split"><div class="dep-connection-graph">${w.map(z=>{const le=x.find($e=>$e.id===z.gatewayId);return`<div class="dep-channel-path" data-channel="${o(z.id)}" data-state="${o(z.status)}"><span class="dep-graph-node ${le?"":"is-unknown"}">${o(le?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(z.id)}" aria-pressed="${S?.id===z.id}"><strong>${c(z)}</strong><small>${o(z.protocol.toUpperCase())} · ${o(z.endpoint)}</small>${ee(z)}</button><i></i><span class="dep-graph-node ${z.pointMappings?.length?"":"is-unknown"}">${z.pointMappings?.length?`已映射 ${z.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${S?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(S.id)}" aria-label="关闭通道详情">×</button><h3>${c(S)}</h3><p>${o(r(S))}</p><p>端点　${o(S.endpoint)}</p><p>最近心跳　${o(S.lastHeartbeatAt||"暂无记录")}</p>${D(S)}${v(S)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${$}<div class="dep-summary-strip"><span>通道连通 <b>${d?`${l.filter(z=>z.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${d?q("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${d?q("calculatedPoints"):"未知"}</b></span></div>
    ${g.length?`<div class="dep-issue-line">${g.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(g[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Hs("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(z=>`<option value="${z}" ${e.connStatusFilter===z?"selected":""}>${z==="attention"?"异常（降级或断开）":xs[z]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${w.length?e.connViewMode==="list"?O:J:`<div class="pacom-empty-state">${d?u?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function _n(e){const t=e.viewScope;return zs(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function Ul(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function vp(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return hn(n,a.spatial,"clipboard-check");const s=_n(e),l=M=>tn(t,M,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(M=>s.some(U=>U.id===M.floorId)),d=new Map(s.map(M=>[M.id,mo(e,M.id)])),u=s.filter(M=>!d.get(M.id)?.deferred),$=s.length-u.length,r=u.filter(M=>!!M.plan).length,c=u.filter(M=>d.get(M.id)?.deviceLoadState==="loaded"),b=u.length-c.length,w=c.flatMap(M=>e.buildingDevicesByFloor.get(M.id)??[]),g=w.filter(M=>!!M.planPoint).length,S=w.filter(M=>M.connectivity==="online").length,x=w.filter(M=>M.physicalInstalled&&!!M.hardwareBinding).length,m=c.filter(M=>d.get(M.id)?.deviceCount),h=m.filter(M=>e.edgeSyncByFloor[M.id]?.lastSyncedAt&&!e.edgeSyncByFloor[M.id]?.dirty).length,D=m.filter(M=>!!d.get(M.id)?.fttRecord).length,v=c.filter(M=>!d.get(M.id)?.deviceCount),ee=`${m.length} 层已有登记设备 · ${v.length} 层待登记`,q=b?[c.length?`已读 ${c.length} 层中，${ee}`:"设备登记状态待核实",`${b} 层读取失败/无权`].join(" · "):ee,O=new Map(s.map(M=>[M.id,Rr(e,M.id,d.get(M.id))])),J=u.filter(M=>O.get(M.id)?.curDelivery?.status==="delivered").length,z=u.filter(M=>O.get(M.id)?.curDelivery?.status==="frozen").length,le=u.filter(M=>d.get(M.id)?.readyForFormalFreeze&&!O.get(M.id)?.curDelivery).length,$e=[];le>0&&$e.push(`待冻结 ${le} 层`),z>0&&$e.push(`待签收 ${z} 层`),J>0&&$e.push(`已交付 ${J} 层`);const De=e.acceptanceFilter,me=De==="active"?m:De==="pending"?v:s,Me=[["底图",r,u.length,"层"],["设备标记",g,w.length,"台"],["现场核验",x,w.length,"台"],["设备在线",S,w.length,"台"],["边缘同步",h,m.length,"层"],["全层自检",D,m.length,"层"],["签收交付",J,u.length,"层"]],Te=m.flatMap(M=>(e.buildingDevicesByFloor.get(M.id)??[]).flatMap(U=>{const W=U.planPoint?!U.hardwareBinding||!U.physicalInstalled?"待绑定或复核":U.connectivity!=="online"?"待恢复连接":"":"待标记";return W?[{floor:M,device:U,problem:W}]:[]})),Ee=m.find(M=>!O.get(M.id)?.curDelivery)??m.find(M=>O.get(M.id)?.curDelivery?.status==="frozen")??u[0],Re=()=>{if(!Ee)return"";const M=o(Ee.id),U=(xe,Z)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(Ee.id))}</span><button class="pacom-btn pacom-btn--primary" ${Z}>${o(xe)}</button></div>`,W=d.get(Ee.id),K=O.get(Ee.id)?.curDelivery;if(W.deviceLoadState!=="loaded")return W.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':U("重新读取设备",'data-refresh-dep="1"');if(K?.status==="delivered")return"";if(K)return U("查看交付快照",`data-open-snapshot="${o(K.batch.id)}"`);if(!n)return"";if(!W.hasPlan||W.blockers.some(xe=>xe.includes("边界")||xe.includes("轮廓")))return U("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${M}"`);if(W.planAlert)return U("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${M}"`);const fe=Te.find(xe=>xe.floor.id===Ee.id);return fe?U(`处理 ${fe.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${M}" data-matrix-device="${o(fe.device.id)}"`):W.deviceCount?W.syncDirty?U("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${M}"`):!W.fttRecord&&e.canDiagnose?U("执行全层自检",`data-floor-ftt="${M}"`):W.readyForFormalFreeze?U("冻结本层基线",`data-open-freeze-floor="${M}"`):"":U("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${M}"`)},qe=e.batchFttResult&&s.some(M=>M.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(M=>M.buildingId)).size} · ${s.length} 个楼层</span>${Hs("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${u.length} 层 · 暂缓 ${$} 层 · ${q}</p>
    <div class="dep-progress-steps">${Me.map(([M,U,W,K])=>{const fe=b>0&&M!=="底图",xe=fe?c.length&&W&&M!=="签收交付"?`已读 ${U} / ${W} ${K} · 部分楼层未读取`:"数据未读全":W?`${U} / ${W} ${K}`:"不适用";return`<div><span>${M}</span><strong>${xe}</strong>${W&&!fe?`<progress aria-label="${M}" value="${U}" max="${W}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Re():""}
    ${Te.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Te.length} 台</span></h3>${Te.map(({floor:M,device:U,problem:W})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(M.id)}" data-matrix-device="${o(U.id)}"><strong>${o(U.name)}</strong><span>${o(l(M.id))} · ${W}</span>${Le("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${qe?`<div class="pacom-banner ${qe.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(qe.floorName)} ｜ ${qe.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${qe.passed}/${qe.total} 台${qe.failedNames.length?` ｜ 异常：${o(qe.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Le("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${$e.length>0?`当前验收进展：${$e.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",m.length],["pending","待登记设备",v.length]].map(([M,U,W])=>{const K=M==="all"||!b?W:c.length?`已读 ${W}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${De===M}" id="dep-accept-tab-${M}" aria-controls="dep-accept-floor-panel" data-acc-filter="${M}">${U} ${K}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${De}">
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
                  ${me.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${b&&De!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:me.map(M=>{const U=e.buildingDevicesByFloor.get(M.id)??[],W=t.zones.filter(F=>F.floorId===M.id),K=d.get(M.id),fe=U.some(F=>F.connectivity!=="online"&&!bn(F)),xe=fe?"device_list":"device_network",Z=O.get(M.id),ie=Z.curDelivery,pe=e.buildingDeliveries.find(F=>F.floorId===M.id&&F.status!=="draft"),we=Z.label,Ie=Z.cls,P=a.deferredFloors&&!ie;return`
                              <tr style="${K.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(M.id))}</strong>
                                    <span class="pacom-row-sub">${M.areaSqm?`${M.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Z.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(Z.currentVersionTag)}</div>`:pe?`<div class="pacom-row-sub dep-nowrap">历史 ${o(pe.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(M.id)}">
                                    <span class="pacom-dot ${K.planAlert?"pacom-dot--warning":K.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${K.planAlert?"换图待核对":K.hasPlan?`已传图 ｜ ${W.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${K.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(M.id)}">
                                        <span class="pacom-dot ${U.length>0&&K.placedCount===U.length&&!K.planAlert?"pacom-dot--online":U.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${U.length>0?`${K.placedCount}/${U.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${U.length?"":"disabled"} data-matrix-nav="${xe}" data-matrix-floor="${o(M.id)}" ${fe?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${U.length>0&&K.onlineCount===U.length?"pacom-dot--online":U.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${U.length>0?`${K.onlineCount}/${U.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${K.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${U.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(M.id)}">
                                        <span class="pacom-dot ${U.length>0&&K.boundVerifiedCount===U.length?"pacom-dot--online":U.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${U.length>0?`${K.boundVerifiedCount}/${U.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${Ie}" title="${o(K.blockers.join("；"))}">${we}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${P?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(M.id)}" data-defer-next="${K.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${K.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!K.deferred&&U.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(M.id)}" ${!n||!e.canDiagnose||K.blockers.some(F=>!F.includes("FTT"))?`disabled title="${o(K.blockers.filter(F=>!F.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${ie?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ie.batch.id)}">查看交付</button>`:ie?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(ie.batch.id)}">${fn(e,ie.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(M.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${K.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(M=>{const U=l(M.floorId),W=fn(e,M),K=e.deliverySnapshotMetaMap[M.id];return`
                          <tr style="${W.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(M.versionTag)}</div>

                            </td>
                            <td>${o(U)}</td>
                            <td><strong>${M.verifiedCount}</strong> / ${M.deviceCount} 台</td>
                            <td>
                              <div>${o(M.frozenBy)}${W.isRejected&&K?.rejectedBy?` → ${o(K.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(M.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${W.badgeCls}">${W.badgeLabel}</span><div class="pacom-row-sub">${W.actionLabel} · ${o(W.validityLabel)}</div>${M.status==="frozen"&&(W.missingEvidence||W.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${W.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(M.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(M.id)}">${M.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function Hl(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function yi(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function bp(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(w=>w.open),i=l.at(-1),d=document.activeElement,u=Hl(i??e,d),$=d?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),r=d?.closest("[popover]")?.id,c=r?e.querySelector(`[popovertarget="${CSS.escape(r)}"]`):d?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),b=Hl(e,c??null);return function(){if(!e.isConnected)return;const g=a(),S=g.at(-1),x=i&&!g.some(h=>n(h)===n(i)),m=x?t.get(n(i)):void 0;for(const h of l)g.some(D=>n(D)===n(h))||t.delete(n(h));S&&!l.some(h=>n(h)===n(S))&&t.set(n(S),b??u);for(const h of g)l.some(D=>n(D)===n(h))&&h.setAttribute("data-redrawn",""),h.showModal();if(S){if(x&&yi(S,m)||n(S)===n(i)&&yi(S,u))return;(S.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??S.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else x?yi(e,m)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):$&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape($)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function hp(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function uo(e,t){return e==="roof"?{kind:e,level:Qt.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function Wl(e){if(e==="RF")return uo("roof",Qt.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>Qt[l]?null:uo(l,s)}function Ts(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>Qt.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${Qt.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>Qt.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${Qt.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(uo("above",s));for(let s=1;s<=Number(n);s+=1)t.push(uo("below",s));if(e.hasRoof&&t.push(uo("roof",Qt.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>Qt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Qt.total} 个楼层。`};const l=new Set;for(const i of s){const d=i.split("-"),u=Wl(d[0]??""),$=d.length===2?Wl(d[1]??""):null;if(!u||d.length>2||d.length===2&&(!$||u.kind!==$.kind||u.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${Qt.above}F、B1–B${Qt.below}、RF；范围请使用同类楼层，如 7F-9F。`};const r=[];if($){const c=Math.min(Math.abs(u.level),Math.abs($.level)),b=Math.max(Math.abs(u.level),Math.abs($.level));for(let w=c;w<=b;w+=1)r.push(uo(u.kind,w))}else r.push(u);for(const c of r){if(l.has(c.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${c.name} 重复，请删除重复项或重叠范围。`};l.add(c.name),t.push(c)}if(t.length>Qt.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${Qt.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function cn(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function Vl(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function nc(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=Ts(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const Zl=new WeakSet;function yp(e){if(!e.matches("[data-create-bld]")||Zl.has(e))return;Zl.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",d={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(c=>{const b=c.dataset.projectFloorPanel===l;c.hidden=!b,c.querySelectorAll("input").forEach(w=>{w.disabled=i||!b,w.required=b&&(w.name==="bAbove"||w.name==="bSelectedFloors"),w.removeAttribute("aria-invalid")})});const u=Ts(d);if(!u.ok&&l){const c={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[u.field];e.querySelector(`[name="${c}"]`)?.setAttribute("aria-invalid","true")}const $=e.querySelector("[data-project-floor-preview]"),r=nc(d);$&&$.innerHTML!==r&&($.innerHTML=r)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function $p(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(r=>r.id===e.activeProjectId)??t.projects[0]??null,d=t.buildings.find(r=>r.id===e.activeBuildingId)??(i?t.buildings.find(r=>r.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(Ol(e.registration,e.organizationName??e.session.orgName??""));const u=e.editingProject;if(e.showEditProjectModal&&e.registration&&u&&s.push(Ol(e.registration,e.organizationName??e.session.orgName??"",{project:u,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(u.id),deleteSection:e.session.scope.canEditDeployment?Vl("proj",u.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const r=e.bldFormDraft,c={floorMode:r?.floorMode??"",above:r?.above??"",below:r?.below??"",hasRoof:r?.hasRoof??!1,selectedFloors:r?.selectedFloors??""},b=a&&n.createBuilding,w=b?"":"disabled",g=b&&c.floorMode==="whole"?"":"disabled",S=b&&c.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${o(i.id)}" data-floor-plan-readonly="${!b}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${o(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(r?.name??"")}" required ${w} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${c.floorMode==="whole"?"checked":""} required ${w} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${c.floorMode==="selected"?"checked":""} required ${w} />指定楼层</label>
              </div>
            </fieldset>
            <div data-project-floor-panel="whole" ${c.floorMode==="whole"?"":"hidden"}>
              <div class="dep-param-grid">
                <label class="dep-field"><span class="dep-field-label">地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Qt.above}" step="1" placeholder="填写实际层数" value="${o(c.above)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${c.floorMode==="whole"?"required":""} ${g} /></label>
                <label class="dep-field"><span class="dep-field-label">地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Qt.below}" step="1" placeholder="留空表示无地下楼层" value="${o(c.below)}" data-project-floor-input="1" aria-describedby="new-building-floor-preview" ${g} /></label>
              </div>
              <label style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" data-project-floor-input="1" ${c.hasRoof?"checked":""} ${g} />包含屋顶层（RF）</label>
            </div>
            <div data-project-floor-panel="selected" ${c.floorMode==="selected"?"":"hidden"}>
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(c.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${c.floorMode==="selected"?"required":""} ${S} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${nc(c)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${o(r?.area??"")}" ${w} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${o(r?.stdFloorArea??"")}" ${w} /></label>
            ${Bi("building","newBldImg",r?.imageUrl,void 0,b,!!r?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const $=e.editingBuildingId?t.buildings.find(r=>r.id===e.editingBuildingId)??null:null;if($){const r=e.bldFormDraft,c=e.sortedBuildingFloors($.id),b=$.managedFloorMode==="selected",w=e.hasFullSpatialInventory&&$.managedFloorMode==="whole"?Xi($,c,e.tree.projectSpaces):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${o($.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${o(t.projects.find(g=>g.id===$.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(r?.name??$.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${b?"指定楼层":$.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${b?o(c.map(g=>g.name).join("、")||"尚无已建楼层"):`地上 ${$.aboveFloors} 层 · 地下 ${$.belowFloors} 层${$.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${b?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${Qt.above}" value="${o(r?.above??$.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${Qt.below}" value="${o(r?.below??$.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${b?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${r?.hasRoof??$.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${w.length>0?`<span class="pacom-row-sub">已建 ${c.length} 个楼层，待补齐 ${w.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${c.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(r?.area??$.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${Bi("building","bldImgUpload",r?.imageUrl??$.imageUrl,void 0,a&&n.spatial,!!r?.imageUrl&&r.imageUrl!==$.imageUrl)}
            ${Vl("building",$.id)}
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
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
      </dialog>`)}if(e.showBatchModal&&d){const r=e.sortedBuildingFloors(d.id),{counts:c,duplicates:b,missing:w,ready:g}=xr(e.pendingBatchUploads,r),S=c.size,x=b.size>0,m=Array.from(c.keys()).filter(h=>!!r.find(D=>D.id===h)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(h=>h.id===d.projectId)?.name??"")} / ${o(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <div class="dep-upload-drop" data-batch-dropzone="${o(d.id)}" style="padding:22px; flex-direction:column; align-items:center; text-align:center; gap:8px; ${e.batchDropActive?"border-color:var(--pacom-accent-solid); background:var(--pacom-accent-soft);":""}">
              <strong style="font-size:14px; font-weight:450;">拖拽多张平面图到此区域，或点击选择文件</strong>
              <span class="pacom-row-sub">自动识别 01F、02F平面、首层、屋面、RF、地下室B1 等中英文文件名，支持手动调整目标楼层</span>
              <label class="pacom-btn" style="cursor:${!a||!n.spatial?"not-allowed":"pointer"}; margin-top:4px; opacity:${!a||!n.spatial?"0.45":"1"};">
                <span>选择多张图片</span>
                <input type="file" name="batchFloorPlans" accept="image/*" multiple data-batch-upload-floors="${o(d.id)}" class="dep-file-input" aria-label="选择多张楼层图" ${e.batchBusy||!a||!n.spatial?"disabled":""} />
              </label>
            </div>
            ${x?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${b.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:m>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${m} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${S} 层 · 待选 ${w} 张 · 重复 ${b.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(h=>{const D=!!(h.matchedFloorId&&b.has(h.matchedFloorId)),v=h.matchedFloorId?!!r.find(ee=>ee.id===h.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${D?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(h.file.name)}">${o(h.file.name)}</div>
                              ${D?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':v?'<span class="pacom-row-sub">将覆盖已有底图</span>':h.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(h.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(h.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${r.map(ee=>`<option value="${o(ee.id)}" ${h.matchedFloorId===ee.id?"selected":""}>${o(ee.name)}</option>`).join("")}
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
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!g||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${S} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&d){const r=t.floors.find(b=>b.id===e.copyZoneSourceFloorId),c=e.sortedBuildingFloors(d.id).filter(b=>b.id!==e.copyZoneSourceFloorId);r&&c.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(r.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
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
                ${c.map(b=>{const w=e.copyTargetFloorIds.has(b.id),g=t.zones.filter(S=>S.floorId===b.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${w?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(b.id)}" data-copy-target-floor="${o(b.id)}" ${w?"checked":""} style="margin:0;" />
                        <span>${o(b.name)}${g>0?` (${g}区)`:""}</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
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
      </dialog>`)}if(e.groupModal){const r=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(D=>D.id===e.groupModal.groupId)??null:null,c=e.groupModal.track,b=Ti[c],w=b.includes(e.groupModal.draftType)?e.groupModal.draftType:b[0],g=new Set(e.groupModal.draftMemberIds),S=c==="mesh_auto"?e.floorDevices.filter(D=>D.category==="gateway"):[],x=new Set(S.map(D=>D.id));c==="mesh_auto"&&x.forEach(D=>g.add(D));const m=c==="mesh_auto"?e.floorDevices.filter(D=>bn(D)&&D.category!=="gateway"):e.floorDevices,h=c==="mesh_auto"&&w.includes("灯")&&!m.some(D=>D.category==="lighting"&&g.has(D.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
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
                  ${b.map(D=>`<option value="${D}" ${w===D?"selected":""}>${D}</option>`).join("")}
                </select>
              </label>
            </div>
            ${c==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${S.length>0?o(S.map(D=>D.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${S.map(D=>`<input type="hidden" name="gMemberIds" value="${o(D.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${m.length} 台）</span>
                  ${zn("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${c==="mesh_auto"&&m.some(D=>D.category==="lighting"||D.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${m.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':m.map(D=>{const v=g.has(D.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(D.id)}" ${v?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(D.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${To[D.category]}</span>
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
      </dialog>`)}if(e.connModal){const r=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(h=>h.id===e.connModal.connectionId)??null:null,c=e.connFormDraft,b=r?.projectId??c?.projectId??"",w=t.buildings.filter(h=>h.projectId===b),g=c?.buildingId??r?.buildingId??"",S=g?e.sortedBuildingFloors(g):[],x=c?.floorId??r?.floorId??"",m=c?.protocol??r?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${r?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(r?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${r?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${r||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(h=>h.id===b)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(h=>`<option value="${o(h.id)}" ${h.id===b?"selected":""}>${o(h.name)}</option>`).join("")}</select>`}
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
                  ${w.map(h=>`<option value="${o(h.id)}" ${g===h.id?"selected":""}>${o(h.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${S.map(h=>`<option value="${o(h.id)}" ${x===h.id?"selected":""}>${o(h.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([h,D])=>`<option value="${h}" ${m===h?"selected":""}>${D}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const c=t.floors.find(D=>D.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(D.id))?.id??"",b=t.floors.find(D=>D.id===c),w=c?mo(e,c):null,g=c&&!w?.deferred?Yi(e,c):null,S=!w||w.deviceCount===0,x=!!w?.deferred,m=!!g,h=!!w?.readyForFormalFreeze&&!m;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(c)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${h?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${zn("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(tn(t,c,!0))}</strong></div>
            ${x?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(b?.name??"")} 当前标为「本期不纳入」</span>
                       <span class="pacom-banner-sub">暂缓楼层不参与本期交付冻结；如需纳入验收，请先在门控矩阵点击「恢复纳入」。</span>
                     </div>
                   </div>`:S?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">本层尚无已登记设备（0 / 0）</span>
                         <span class="pacom-banner-sub">禁止为空楼层生成阶段留档或正式冻结快照，请先在「设备标记」添加并配置设备。</span>
                       </div>
                     </div>`:m&&g?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                         <div class="pacom-banner-text">
                           <span class="pacom-banner-title">${g.status==="delivered"?`当前基线已完成签收交付（${o(g.batch.versionTag)}）`:`当前基线已正式冻结待签收（${o(g.batch.versionTag)}）`}</span>
                           <span class="pacom-banner-sub">${g.status==="delivered"?"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「查看交付」追溯签收凭证。":"当前配置与图纸点位无新增变更，无需重复冻结；可直接点击下方「去签收」完成接收方签收。"}</span>
                         </div>
                       </div>`:h?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(b?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${w.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(w.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${S||x||m?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(h?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${m&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(g.batch.id)}">${g.status==="delivered"?"查看交付":fn(e,g.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!S&&!x&&!h&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(c)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${h?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!h?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:r,error:c}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(r.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Le("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(c||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${c?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:r,meta:c}=e.snapshotDetailModal,b=fn(e,r,c),w=c.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(r.versionTag)}</span>
              <span class="pacom-badge ${b.badgeCls}">${b.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${cn(e.modalError)}
            <p class="pacom-row-sub">${o(b.actionLabel)} · ${o(b.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(c.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(c.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${c.planVersion>0?`v${c.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${c.edgeSyncVersion?`v${c.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${r.verifiedCount} / ${r.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(r.frozenBy)} ｜ 时间：${o(r.frozenAt.replace("T"," ").slice(0,19))}${c.fttPassedAt?` ｜ 自检凭证：${o(c.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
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
                          ${c.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':c.devices.map(g=>{const S=ja(g.connectivity,g.bound),x=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(g.name)}</strong>
                                          <div class="pacom-row-sub">${o(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${x}</span></td>
                                        <td>
                                          <div style="font-size:13px;">${g.bound?`${o((g.protocol??"").toUpperCase())} ${o(g.address??"")}`:"未绑定"}</div>
                                          <div class="pacom-row-sub">${o(g.gatewayName??"—")}${g.portOrChannel?` ｜ ${o(g.portOrChannel)}`:""}</div>
                                        </td>
                                        <td><span class="pacom-row-sub">${o(g.paramsSummary??"未记录参数")}</span><div>${g.diagnostic?`${g.diagnostic.mode==="demo"?"演示回读":"现场回读"} · ${o(g.diagnostic.recordedAt)} · ${o(g.diagnostic.requestId)}`:"无逐设备回执记录"}</div></td>
                                        <td style="white-space:nowrap;">
                                          <span class="pacom-badge ${g.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${g.physicalInstalled?"已复核":"待复核"}</span>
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
                   </div>`:b.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:b.missingEvidence?w?`<div class="pacom-row-sub">当前记录核验进度 ${r.verifiedCount}/${r.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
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
                               <span class="pacom-banner-title">已退回整改${c.rejectedBy?`（退回人：${o(c.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${c.rejectedAt?`时间：${o(c.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(c.rejectReason??r.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${r.status==="frozen"?o(b.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(r.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const r=t.floors.find(S=>S.id===e.planSwapReviewFloorId),c=e.planChangeAlerts[e.planSwapReviewFloorId],w=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(S=>!!S.planPoint),g=e.lightMarkers.filter(S=>S.floorId===e.planSwapReviewFloorId);if(r&&c){const S=On(r),x=a&&e.session.scope.allowedFloorIds.includes(r.id)&&!e.session.scope.allowedZoneIds?.length,m=S?"先回到该层配置，复核管理边界后再确认点位。":x?"":"确认全层点位需要该楼层的完整部署权限。",h=[...w.map(D=>({name:D.name,point:D.planPoint})),...g.map(D=>({name:D.label,point:D}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(r.name)} ｜ v${c.previousVersion} → v${c.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Le("x",16)}</button>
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
                ${h.length?h.map(({name:D,point:v})=>`<div class="dep-check-item">
                  <span>${o(D)}</span>
                  <span class="pacom-row-sub">${Math.round(v.x*100)}%, ${Math.round(v.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${m?`<p class="pacom-row-sub">${o(m)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(r.id)}" ${m?"disabled":""}>确认点位核对无误</button>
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
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const Gl={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},Kl=4*1024*1024;function oc(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(Gl,a)?Gl[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function sc(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(Kl/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=oc(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>Kl)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,d=>d.charCodeAt(0))],{type:l})}}function ic(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function js(e,t,a,n,s,l){return!n||!a.canEditDeployment||!pn(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":gr(s)}function Yl(e,t,a,n,s,l,i){const d=a.buildings.filter(h=>e==="project"?h.projectId===t:h.id===t),u=new Set(d.map(h=>h.id)),$=e==="project"?t:d[0]?.projectId,r=e==="project"?(a.projectSpaces??[]).filter(h=>h.projectId===t):[],c=[...a.floors.filter(h=>u.has(h.buildingId)),...r.flatMap(h=>h.floors)],b=s&&n.canEditDeployment&&$!==void 0&&a.projects.some(h=>h.id===$)&&n.allowedProjectIds.includes($)&&d.every(h=>n.allowedBuildingIds.includes(h.id))&&r.every(h=>n.allowedProjectSpaceIds?.includes(h.id))&&c.every(h=>n.allowedFloorIds.includes(h.id))&&!n.allowedZoneIds?.length,w=new Map;for(const h of c){const D=l.get(h.id);b&&D&&i[h.id]?.state==="loaded"&&D.every(v=>v.floorId===h.id)&&w.set(h.id,D)}const g=new Map;let S=!1;function x(){if(!b)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!S&&g.size)return{state:"retry",reason:[...g.values()].some(v=>v==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(w.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const h=gr([...w.values()].flat());return{state:h?"blocked":"ready",reason:h}}async function m(h,D){if(S||!b)return;const v=c.filter(ee=>!w.has(ee.id));S=!0;try{for(let ee=0;ee<v.length&&D();ee+=4)await Promise.all(v.slice(ee,ee+4).map(async q=>{try{const O=await h(q.id);if(O.some(J=>J.floorId!==q.id))throw new Error("设备清单与楼层不符");w.set(q.id,O),g.delete(q.id)}catch(O){g.set(q.id,Ia(O).status)}}))}finally{S=!1}}return{kind:e,id:t,status:x,readMissing:m}}const wp="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Sp=600,xp=300,kp=200;let Ip=0;function Ji(e){const t=new AbortController;let a,n,s,l,i;function d(){clearTimeout(s),n=void 0}function u(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function $(){if(u(),!a)return;const{trigger:v,panel:ee,placeholder:q}=a;a=void 0,v.hasAttribute("data-info-hint")||v.setAttribute("aria-expanded","false");const O=(v.getAttribute("aria-describedby")??"").split(/\s+/).filter(J=>J&&J!==ee.id);O.length?v.setAttribute("aria-describedby",O.join(" ")):v.removeAttribute("aria-describedby"),q||v.removeAttribute("aria-controls"),ee.popover==="manual"&&(ee.hidePopover(),ee.removeAttribute("popover")),ee.hidden=!0,q?.isConnected?q.replaceWith(ee):ee.remove()}function r(){d(),$()}function c(){if(!a)return;const{trigger:v,panel:ee}=a;if(!v.isConnected||!v.getClientRects().length)return r();const q=v.getBoundingClientRect(),O=12,J=ee.offsetWidth,z=ee.offsetHeight,le=(Me,Te)=>Math.max(O,Math.min(Me,Te-O));let $e=le(q.left+(q.width-J)/2,window.innerWidth-J),De=q.top-z-4,me="top";De<O&&(me="bottom",De=q.bottom+4),v.hasAttribute("data-info-hint")&&window.innerWidth>=961&&q.right+8+J<=window.innerWidth-O&&(me="right",$e=q.right+8,De=q.top+(q.height-z)/2),ee.dataset.side=me,ee.style.left=Math.round($e)+"px",ee.style.top=Math.round(le(De,window.innerHeight-z))+"px"}function b(v,ee){if(!v.isConnected||!v.getClientRects().length)return;if(a?.trigger!==v){r();const O=v.dataset.infoTrigger?document.getElementById(v.dataset.infoTrigger):null;if(v.dataset.infoTrigger&&!O)return;const J=O??document.createElement("div"),z=O?document.createComment("info"):void 0;if(z&&J.replaceWith(z),!O)if(J.id="pacom-info-"+ ++Ip,J.className="pacom-info-popover",J.textContent=v.dataset.infoHint??v.dataset.infoNote??"",v.hasAttribute("data-info-hint"))J.dataset.menuHint="";else{const De=document.createElement("span");De.className="pacom-info-title",De.textContent=v.getAttribute("aria-label"),J.prepend(De),v.setAttribute("aria-controls",J.id)}const le=v.closest('dialog:modal,[aria-modal="true"]');(le??document.body).appendChild(J),J.tabIndex=-1,J.hidden=!1,le&&typeof J.showPopover=="function"&&(J.popover="manual",J.showPopover());const $e=[v.getAttribute("aria-describedby"),J.id].filter(Boolean).join(" ");v.setAttribute("aria-describedby",$e),a={trigger:v,panel:J,placeholder:z,display:ee}}const{panel:q}=a;u(),a.display=ee,q.dataset.display=ee,q.setAttribute("role",ee==="pinned"?"dialog":"tooltip"),ee==="pinned"?(q.setAttribute("aria-modal","false"),q.setAttribute("aria-label",v.getAttribute("aria-label")??v.textContent?.trim()??"")):(q.removeAttribute("aria-modal"),q.removeAttribute("aria-label")),v.hasAttribute("data-info-hint")||v.setAttribute("aria-expanded",String(ee==="pinned")),c()}function w(v){const ee=v instanceof Element?v.closest(wp):null;return ee&&e.contains(ee)&&!ee.matches(":disabled")?ee:null}function g(v){return v instanceof Node&&a&&(a.trigger.contains(v)||a.panel.contains(v))}function S(v){return v.hasAttribute("data-info-preview")||v.hasAttribute("data-info-note")||v.hasAttribute("data-info-hint")}function x(){u(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return $();a.panel.dataset.exiting="",l=window.setTimeout($,kp)}},xp)}function m(v){if(v.pointerType!=="mouse")return;const ee=i;if(ee&&(v.clientX<ee.left||v.clientX>=ee.right||v.clientY<ee.top||v.clientY>=ee.bottom)&&(i=void 0),g(v.target))return u();const q=w(v.target);q?.hasAttribute("data-info-hint")&&i||!q||v.relatedTarget instanceof Node&&q.contains(v.relatedTarget)||!S(q)||a?.display==="pinned"||(d(),n=q,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&b(q,"preview")},q.hasAttribute("data-info-hint")?0:Sp))}function h(v){if(v.pointerType!=="mouse")return;const ee=v.relatedTarget instanceof Node?v.relatedTarget:null;n&&!n.contains(ee)&&d(),a?.display==="preview"&&g(v.target)&&!g(ee)&&!a.trigger.matches(":focus-visible")&&x()}const D={signal:t.signal};return document.addEventListener("pointerover",m,D),document.addEventListener("pointerout",h,D),document.addEventListener("click",v=>{const ee=w(v.target);ee?.hasAttribute("data-info-hint")&&(i=ee.matches(":hover")?ee.getBoundingClientRect():void 0,r())},{...D,capture:!0}),document.addEventListener("focusin",v=>{const ee=w(v.target);ee&&S(ee)&&ee.matches(":focus-visible")&&a?.display!=="pinned"&&(d(),b(ee,"preview"))},D),document.addEventListener("focusout",v=>{g(v.target)&&!g(v.relatedTarget)&&r()},D),document.addEventListener("pointerdown",v=>{a&&!g(v.target)?r():d()},{...D,capture:!0}),document.addEventListener("click",v=>{const ee=w(v.target);!ee||ee.hasAttribute("data-info-hint")||(v.preventDefault(),a?.trigger===ee&&a.display==="pinned"?r():b(ee,"pinned"))},D),document.addEventListener("keydown",v=>{if(i=void 0,v.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),r();return}if(v.key!=="Escape"||(d(),!a))return;v.preventDefault(),v.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),r()},{...D,capture:!0}),window.addEventListener("resize",c,D),window.addEventListener("scroll",c,{...D,capture:!0}),{close:r,destroy(){t.abort(),r()}}}const lc={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},jp=new Set(Object.values(lc).flatMap(e=>e.fields.map(([t])=>t)));function Ep(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>jp.has(a)&&Number.isFinite(n))}function rc(e){return lc[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Lp(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=rc(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([d,u,$,r,c],b)=>{const w=a.values?.[d];return`<label class="dep-field"${l.length===3&&b===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${u}</span>
        <input class="pacom-input" name="${d}" type="number" min="${$}" max="${r}" step="${c??1}" value="${Number.isFinite(w)?w:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function Xl(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of rc(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function Ui(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Qi(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${On(e)?" needs-review":""}" points="${Ui(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const d=a.selectedId===i.id,u=go(i,e),$=a.action==="filter-zone"&&d?"all":i.id,r=a.action?` data-${a.action}="${o($)}"`:"",c=a.detail?.(i),b=o(i.name+(u?" · 待复核":"")+(c?` · ${c}`:""));if(s.push(`<polygon class="plan-zone-shape${d?" is-selected":""}${u?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${Ui(i.outline.vertices)}"${r}><title>${b}</title></polygon>`),a.labels===!1)continue;const w=Ac(i.outline.vertices);if(!w)continue;const g=`left:${w.x*100}%;top:${w.y*100}%`;l.push(r?`<button type="button" class="plan-zone-label" style="${g}"${r} aria-pressed="${d}">${b}</button>`:`<span class="plan-zone-label" style="${g}">${b}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Bo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function cc(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${Le("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function dc(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(g=>g.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:Pr(e.activeFloorId)},i=e.lightMarkers.filter(g=>g.deviceId===a.id),d=ja(a.connectivity,!!a.hardwareBinding),u=Bo(n,s.lightMarkers,"待后端回路灯点接口对接"),$=Bo(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),r=Bo(n,s.manageDevice,"待后端设备管理接口对接"),c=e.tree.zones.filter(g=>g.floorId===e.activeFloorId),b=e.floorDevices.filter(g=>g.category==="gateway"),w=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:b[0]?.id??""),protocol:a.hardwareBinding?.protocol??Pi[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${d.cls}">${d.label}</span>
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
                ${c.map(g=>`<option value="${o(g.id)}" ${a.logicalZoneId===g.id?"selected":""}>${o(g.name)}</option>`).join("")}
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${o(a.id)}" ${u}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(g=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(g.channel)}</strong> ｜ ${o(g.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(g.id)}" ${u}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${bn(a)?`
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
                    ${b.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${b.map(g=>`<option value="${o(g.id)}" ${w.gatewayId===g.id?"selected":""}>${o(g.name)}${g.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${Pi.map(g=>`<option value="${g}" ${w.protocol===g?"selected":""}>${g.toUpperCase()}</option>`).join("")}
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
          </form>`:Lp(e,a)}
      </div>
    </aside>
  `}function Cp(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${hn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(m=>m.id===e.activeFloorId)??s[0],i=e.floorDevices,d=t.zones.filter(m=>m.floorId===e.activeFloorId),u=e.drawerOpen?i.find(m=>m.id===e.selectedId)??null:null,$=e.canvasSearch.trim().toLowerCase(),r=i.filter(m=>!(e.deviceFilter==="unverified"&&m.physicalInstalled||e.deviceFilter==="unplaced"&&m.planPoint||$&&!`${m.name} ${e.getZoneLabel(m.logicalZoneId)}`.toLowerCase().includes($))),c=i.filter(m=>!m.planPoint).length,b=e.planChangeAlerts[e.activeFloorId]??null,w=i.find(m=>m.category==="lighting")??null,g=e.canvasBrush==="light_marker"&&u?.category==="lighting"&&a&&n.lightMarkers,S=!!l?.plan,x=Bo(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${S?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Le("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Le("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${c>0?` ｜ 未标记 ${c}`:""}</button>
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
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(m=>!m.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(m=>!m.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${r.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':r.map(m=>`
                                <div class="pacom-row ${m.id===e.selectedId&&e.drawerOpen?"is-selected":""}" data-pick-dev="${o(m.id)}" style="padding:8px 10px;">
                                  <div style="min-width:0;">
                                    <div class="pacom-row-title" style="font-size:14px;">${o(m.name)}</div>
                                    <div class="pacom-row-sub">${o(e.getZoneLabel(m.logicalZoneId))} ｜ ${m.physicalInstalled?"已复核":"待复核"}</div>
                                  </div>
                                  <span class="pacom-badge ${m.planPoint?"pacom-badge--online":"pacom-badge--warning"}">${m.planPoint?"已标记":"未标记"}</span>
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
               </div>`:g?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(u.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${w?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(w.id)}">选中 ${o(Al(w))}</button>`:""}
                   </div>`:b?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${b.currentVersion}，请核对本层 ${i.filter(m=>m.planPoint).length} 个点位</span>
                       <button type="button" class="dep-canvas-mode-cancel" data-open-plan-swap-review="${o(e.activeFloorId)}">核对受影响点位</button>
                     </div>`:e.canvasBrush==="zone"&&l?.plan&&!d.some(m=>m.outline)?`<div class="dep-canvas-empty-hint" role="status"><span>本层尚无已绘制的功能区。</span>
                         <button type="button" class="pacom-btn" data-jump-floor-config="${o(l.id)}">前往楼层配置</button></div>`:l?.plan&&i.length===0?`<div class="dep-canvas-empty-hint" role="status">
                         <span>本层底图已就绪，点击右上角「+ 新增设备」即可开始标记</span>
                       </div>`:""}

        <div class="pacom-canvas-stage" data-role="dep-stage" style="cursor:${e.placingMode||g?"crosshair":"grab"};">
          ${l?.plan?`
              <div class="pacom-canvas-viewport" data-role="dep-viewport" style="transform: translate(${e.panX}px, ${e.panY}px) scale(${e.zoom});">
                <div class="pacom-plan-wrap" data-role="deploy-plan">
                  <img class="pacom-plan-img" src="${o(l.plan.imageUrl)}" alt="${o(l.name)} 平面底图" />
                  ${Qi(l,d,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(m=>m.planPoint).map(m=>{const h=a&&e.canvasBrush==="device"&&!e.placingMode,D=m.connectivity==="online"&&!m.physicalInstalled?"pacom-dot--warning":ja(m.connectivity,!!m.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${m.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${m.connectivity==="offline"?"pacom-pin--offline":""} ${h?"is-draggable":""}"
                          style="left:${(m.planPoint.x*100).toFixed(2)}%; top:${(m.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(m.id)}" ${h?`data-drag-pin="${o(m.id)}"`:""}
                          title="${o(m.name)}${m.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${h?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${D}"></span>
                          <span>${o(Al(m))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(m=>i.some(h=>h.id===m.deviceId)).map(m=>`
                            <span class="dep-light-dot" style="left:${(m.x*100).toFixed(1)}%; top:${(m.y*100).toFixed(1)}%;" title="${o(m.label)}（${o(m.channel)}）">
                              ${Le("sparkles",12)}<span>${o(m.label.slice(0,6))}</span>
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

        ${Er(s,e.activeFloorId,"scrubber-floor")}

        ${S?`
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
      ${dc(e,!1)}
    </div>
  `}function qp(e){if(e.tree.projects.length===0)return hn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=wr(e),s=a.filter(S=>S.connectivity==="online").length,l=a.filter(S=>S.connectivity==="offline").length,i=a.filter(Gi).length,d=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),u=e.floorDeviceLoadState??{},$=t?Object.entries(u).filter(([,S])=>S.state!=="loaded"):e.activeFloorId&&u[e.activeFloorId]&&u[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,u[e.activeFloorId]]]:[],r=$.length>0,c=S=>r?"":`（${S}）`,b=t?Object.values(u).filter(S=>S.state==="loaded").length:r?0:1,w=r&&$.every(([,S])=>S.state==="forbidden"),g=r?b===0?w?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${b} 层，另有 ${$.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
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
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Le("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(g)}</span>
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
                ${n.length===0?a.length===0?r?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${w?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o($.map(([,S])=>S.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${d?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(S=>`
                          <tr style="${t?"":"cursor:pointer;"} ${S.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(S.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(S.name)}</div>
                              <div class="pacom-row-sub">${t?o(tn(e.tree,S.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(S.logicalZoneId))} ｜ ${o(To[S.category])} ｜ v${S.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${S.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${S.hardwareBinding?S.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span>
                                ${S.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${S.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${S.planPoint?`${Math.round(S.planPoint.x*100)}%, ${Math.round(S.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${S.hardwareBinding?`<strong>${o(S.hardwareBinding.protocol.toUpperCase())} · ${o(S.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(S.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const x=ja(S.connectivity,!!S.hardwareBinding);return`<span class="pacom-badge ${x.cls}">${x.label}</span>`})()}</td>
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
  `}function Ap(e){if(e.tree.projects.length===0)return hn(e.canEdit,e.caps.spatial,"folder-kanban");const t=Bo(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(r=>[r.id,r])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(r=>[r.name,...r.deviceIds.map(c=>a.get(c)?.name??"")].some(c=>c.toLowerCase().includes(n))),l=s.filter(r=>r.track==="mesh_auto"),i=s.filter(r=>r.track==="cloud_biz"),d=s.find(r=>r.id===e.selectedGroupId)??s[0],u=r=>{const c=r.map(b=>a.get(b)?.name??b).slice(0,3);return c.length===0?"暂未编排成员设备":`${c.join("、")}${r.length>3?` 等 ${r.length} 台`:""}`},$=r=>{const c=r.deviceIds.map(w=>a.get(w)),b=r.track==="mesh_auto"&&r.groupType.includes("灯")&&!c.some(w=>w?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${r.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(r.id)}" aria-expanded="${r.id===d?.id}">${o(r.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(r.groupType)}</span>
          ${b?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${r.deviceIds.length} 台成员 · ${c.filter(w=>!w||w.connectivity!=="online").length} 台待检查 ｜ ${o(u(r.deviceIds))}</span>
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
            ${zn("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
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
            ${zn("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map($).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${o(d.name)} · 成员</h3>${d.deviceIds.map(r=>{const c=a.get(r);return c?`<div class="pacom-setting-row"><span>${o(c.name)} <small>${o(ja(c.connectivity,!!c.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(r)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function Mp(e){if(e.tree.projects.length===0)return hn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&bn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!bn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Hs("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?ac(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(d=>d.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function Mo(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Fp(e,t,a,n="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return hn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const d=s.projects.find($=>$.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!d)return vi(n);const u=s.buildings.filter($=>$.projectId===d.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const $=u.find(r=>r.id===e.activeBuildingId)??u[0]??null;if(!$)return vi(n,"楼宇");if(e.session.scope.deploymentAccess==="project-directory"){const r=e.sortedBuildingFloors($.id),c=e.projectDrill==="floor"&&r.find(w=>w.id===e.activeFloorId),b=el(d.name,$.name,c?c.name:void 0);if(c){const w=s.zones.filter(g=>g.floorId===c.id);return b+'<h3 class="dep-project-root-name">功能区</h3>'+(w.length?'<ul class="pacom-list">'+w.map(g=>"<li>"+o(g.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return b+Bs((s.projectSpaces??[]).filter(w=>w.relatedBuildingIds.includes($.id)),!1)+'<h3 class="dep-project-root-name">楼层</h3>'+(r.length?r.map(w=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+o(w.id)+'">'+o(w.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const r=e.sortedBuildingFloors($.id),c=r.find(b=>b.id===e.activeFloorId)??r[0]??null;if(c)return Pp(e,d,$,r,c,t,a)}return Dp(e,d,$)}return vi(n,"楼宇")}function _p(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""}`}function el(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function Dp(e,t,a){const{canEdit:n,caps:s}=e,l=Mo(n,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),d=i.filter(x=>!x.plan),u=d.length,$=u===1?d[0]:null,r=i.filter(x=>e.tree.zones.filter(m=>m.floorId===x.id).length===0).length,c=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?Xi(a,i,e.tree.projectSpaces):[],b=i.filter(x=>!x.areaSqm),w=b.filter(x=>x.kind==="above"?!0:x.kind==="below"?e.batchAreaIncludeBelow:x.kind==="roof"?e.batchAreaIncludeRoof:!1),g=e.floorListSearch.trim().toLowerCase(),S=i.filter(x=>{if(e.floorListFilter==="missing_plan"&&x.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(m=>m.floorId===x.id).length>0)return!1;if(g){const m=e.tree.zones.filter(h=>h.floorId===x.id).map(h=>h.name).join(" ");if(!`${x.name} ${m}`.toLowerCase().includes(g))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${el(t.name,a.name)}
        ${Bs((e.tree.projectSpaces??[]).filter(x=>x.projectId===t.id&&x.relatedBuildingIds.includes(a.id)),!1)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${o(a.imageUrl)}" alt="${o(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${n&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${o(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${o(_p(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Le("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${o(a.id)}" ${l}>楼宇参数</button>
                   ${b.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${o(a.id)}" ${l}>批量填面积</button>`:""}
                   ${i.length>0&&c.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${o(a.id)}" ${l}>补齐缺失 ${c.length} 层</button>`:""}
                   ${i.length>0&&u===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${$?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${o($.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o($.id)}" accept="image/*" data-upload-floor="${o($.id)}" ${l} />
               </label>`:u>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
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
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${u}</button>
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
                ${S.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':S.map(x=>{const m=e.tree.zones.filter(h=>h.floorId===x.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(x.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${x.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(x.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${x.areaSqm?`${x.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${x.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${o(x.managementBoundary.areaName)}</span>${On(x)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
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
                                ${m.length>0?`<span>${m.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(m.slice(0,2).map(h=>h.name.replace(new RegExp(`^${x.name}\\s*`,"i"),"")).join("、"))}${m.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${S.length} / ${i.length} 层 ｜ 已传底图 ${i.length-u} 层</span>
          </div>
        </div>`}
    </div>
  `}function Pp(e,t,a,n,s,l,i){const{canEdit:d,caps:u}=e,$=Mo(d,u.spatial,"待后端空间建档接口对接"),r=Mo(d,u.floorDocs,"待后端工程资料接口对接"),c=e.tree.zones.filter(h=>h.floorId===s.id),b=e.floorDocs.filter(h=>h.floorId===s.id),w=e.floorDevices.filter(h=>h.floorId===s.id),g=e.floorDeviceLoadState?.[s.id],S=js(s.id,e.tree,e.session.scope,u.spatial,e.buildingDevicesByFloor.get(s.id),g),x=n.filter(h=>h.id!==s.id),m=d&&u.spatial;return`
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
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Le("building-2",16)}</button>${Er(n,s.id,"drill-floor-btn")}${s.plan?xd():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${m?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${m?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${$} />
        </label>
        ${s.managementBoundary?.mode==="partial"||c.some(h=>h.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${$}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Le("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${m?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${m?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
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
        <span class="pacom-row-sub">${g?.state==="loaded"?`已关联 ${w.length} 台设备`:"设备清单待核实"} ｜ ${c.length} 个功能区</span>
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
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${b.length}）</button>
            </div>
            ${zn("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?c.length>0&&x.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${$}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!u.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!u.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${r} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${c.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${Dr.map(h=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(h.key)}" data-tpl-floor="${o(s.id)}" ${$}>+ ${o(h.label)}</button>`).join("")}
                    </div>
                  </div>`:c.map(h=>e.editingZoneId===h.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(h.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(h.name)}" required ${$} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${$}>
                                  ${Object.keys(lo).map(D=>`<option value="${D}" ${h.category===D?"selected":""}>${lo[D]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${$}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(h.name)} <span class="pacom-badge pacom-badge--neutral">${o(lo[h.category]??h.category)}</span></span><span class="pacom-row-sub">${h.outline?go(h,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(h.id)}" ${On(s)?'disabled title="请先复核管理边界"':$}>${h.outline?go(h,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(h.id)}" ${$}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(h.id)}" ${$}>删除</button>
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
                    ${Object.keys(lo).map(h=>`<option value="${h}">${lo[h]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${$}>+ 添加功能区</button>
              </form>`:b.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':b.map(h=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(h.name)}</span>
                        <span class="pacom-row-sub">${o(h.boundScope)} · ${h.planVersion?`关联底图 v${h.planVersion}`:"未记录底图版本"} ｜ ${o(h.size)} ｜ ${o(h.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(h.id)}" data-doc-category="${o(h.id)}" aria-label="资料分类" style="width:108px;" ${Mo(d,u.manageDocs,"待后端资料分类接口对接")}>
                          ${Td.map(D=>`<option value="${D}" ${h.category===D?"selected":""}>${D}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(h.id)}">${h.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(h.id)}" ${Mo(d,u.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function vs(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(d=>d.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function ao(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function Tp(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:ao(e,"bName"),area:ao(e,"bArea"),stdFloorArea:ao(e,"bStdFloorArea"),above:ao(e,"bAbove"),below:ao(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:ao(e,"bSelectedFloors"),imageUrl:t}}function Jl(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const l=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(l)||l<0||l>Qt.above||!Number.isInteger(i)||i<0||i>Qt.below||!(l||i||e.hasRoof))return null;l!==t.aboveFloors&&(s.aboveFloors=l),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function Eo(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function Rp(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const no=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,zp={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},bs=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Bp(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const d=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:d,devices:u,canWrite:$}=l;if(!i.plan)return"";const r=e.get(i.id),c=r&&$(r.id)?r:void 0,b=d.find(h=>h.id===t.get(i.id)),w=On(i),g=!!(c&&(c.conflict||!Rp(c,l))),S=!!c&&!g,x=d.filter(h=>h.outline).length,m=c?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${c?`<strong role="heading" aria-level="3">${c.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(h=>`<option value="${o(h.id)}"${h.id===b?.id?" selected":""}>${o(h.name)}${h.outline?go(h,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${b&&$(b.id)?`<button type="button" class="pacom-btn" data-zone-edit${w?" disabled":""}>${b.outline?go(b,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${$()?`<button type="button" class="pacom-btn" data-zone-new${w?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${S?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(c.name)}"${m}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${m}>${Object.entries(lo).map(([h,D])=>`<option value="${h}"${c.category===h?" selected":""}>${D}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${Qi(i,d,{selectedId:b?.id,omitId:S?c.id:void 0,action:c?void 0:"pick-zone",labels:!c})}
        ${u.filter(h=>h.floorId===i.id&&h.planPoint).map(h=>`<span class="dep-zone-device" data-zone-device="${o(h.id)}" style="${bs(h.planPoint)}" title="${o(h.name)}"></span>`).join("")}
        ${S?`<div class="dep-zone-draw" data-zone-canvas tabindex="0" aria-label="功能区图纸。方向键移动光标，回车落点。">
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon class="plan-zone-shape is-selected" data-zone-line /></svg>
          <div data-zone-handles aria-hidden="true"></div><span class="dep-zone-cursor" data-zone-cursor></span>
        </div>`:""}
      </div></div>
      ${g?`<p role="status">图纸、边界或功能区已更新。请重新载入后核对轮廓。</p>
        <div class="dep-zone-tools"><button type="button" class="pacom-btn" data-zone-reload>载入最新图纸</button><button type="button" class="pacom-btn" data-zone-cancel>取消</button></div>`:""}
      ${S?`<p class="pacom-row-sub">沿边线依次点选顶点。可拖动顶点，或选中顶点后在图上点选新位置。键盘用方向键移动，回车落点。</p>
        <div class="dep-zone-tools">
          <select class="pacom-select" data-zone-vertex aria-label="选择要编辑的顶点"${m}></select>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-insert${m}>在其后加点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-drop-vertex${m}>删除顶点</button>
          <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-undo${m}>撤销</button>
          <span class="pacom-row-sub" data-zone-count aria-live="polite"></span>
        </div>
        <p class="dep-boundary-error" role="status" data-zone-error></p>
        <div class="dep-zone-tools dep-zone-commit"><button type="button" class="pacom-btn" data-zone-cancel${m}>取消</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${c.saving?"保存中…":"保存功能区"}</button></div>`:!g&&(w||x<d.length)?`<p class="pacom-row-sub">${w?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-x} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,d){const{floor:u,zones:$}=i,r=l.querySelector("[data-zone-workspace]");if(!r||r.dataset.zoneWorkspace!==u.id)return;const c=U=>r.querySelector(U),b=U=>{r.isConnected&&(r.outerHTML=n(i),s(l,i,d),l.querySelector(U)?.focus())},w=U=>{t.set(u.id,U),b("[data-zone-choice]")};c("[data-zone-search]")?.addEventListener("input",U=>{const W=U.currentTarget.value.trim().toLowerCase();r.querySelectorAll("[data-zone-choice] option").forEach(K=>{K.hidden=!!K.value&&!K.text.toLowerCase().includes(W)})}),c("[data-zone-choice]")?.addEventListener("change",U=>w(U.currentTarget.value)),r.querySelectorAll("[data-pick-zone]").forEach(U=>U.addEventListener("click",()=>w(U.dataset.pickZone)));const g=$.find(U=>U.id===t.get(u.id));c("[data-zone-new]")?.addEventListener("click",()=>{a(u),b("[data-zone-name]")}),c("[data-zone-edit]")?.addEventListener("click",()=>{a(u,g),b("[data-zone-name]")}),c("[data-zone-remove]")?.addEventListener("click",()=>{g&&d.remove(g)}),c("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(u.id),b("[data-zone-choice]")}),c("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(u.id),await d.reload()});const S=e.get(u.id),x=c("[data-zone-canvas]");if(!S||!x)return;const m=S,h=c("[data-zone-vertex]"),D=c("[data-zone-save]"),v=c("[data-zone-name]"),ee=c("[data-zone-type]"),q=c("[data-zone-drop-vertex]"),O=c("[data-zone-insert]"),J=c("[data-zone-undo]"),z=c("[data-zone-handles]"),le=c("[data-zone-line]"),$e=c("[data-zone-cursor]"),De=c("[data-zone-error]"),me=c("[data-zone-count]");function Me(U){le.setAttribute("points",Ui(U)),z.innerHTML=U.map((W,K)=>`<i class="dep-zone-handle${K===m.selected?" is-selected":""}" style="${bs(W)}"></i>`).join(""),$e.style.cssText=bs(m.cursor)}function Te(){Me(m.vertices);const U=m.insertAfter===void 0?"新增顶点":`在顶点 ${m.insertAfter+1} 后新增`;h.innerHTML=`<option value="-1">${U}</option>`+m.vertices.map((K,fe)=>`<option value="${fe}">顶点 ${fe+1}</option>`).join(""),h.value=String(m.selected),q.disabled=m.saving||m.selected<0,O.disabled=q.disabled||m.vertices.length>=Do,J.disabled=m.saving||!m.history.length,me.textContent=`${m.vertices.length} 个顶点`;const W=Mc(u,$,m.vertices,m.id);De.textContent=m.error||(m.vertices.length>=3?W:""),De.hidden=!De.textContent,D.disabled=m.saving||!m.name.trim()||!!W}function Ee(U,W){m.history.push(m.vertices),m.vertices=U,Eo(m,W),m.error="",Te()}function Re(U){if(!m.saving)if(m.cursor=U,m.selected>=0){const W=m.vertices[m.selected];(W.x!==U.x||W.y!==U.y)&&Ee(m.vertices.map((K,fe)=>fe===m.selected?U:K),m.selected)}else if(m.vertices.length<Do){const W=[...m.vertices];W.splice(m.insertAfter===void 0?W.length:m.insertAfter+1,0,U),Ee(W,-1)}else m.error=`最多可绘制 ${Do} 个顶点。`,Te()}const qe=U=>{const W=x.getBoundingClientRect();return{x:no((U.clientX-W.left)/W.width),y:no((U.clientY-W.top)/W.height)}};let M;x.addEventListener("pointerdown",U=>{if(U.button!==0||m.saving||M)return;U.preventDefault(),x.focus({preventScroll:!0});const W=qe(U),K=x.getBoundingClientRect();let fe=-1,xe=U.pointerType==="touch"?13:8;m.vertices.forEach((Z,ie)=>{const pe=Math.hypot((W.x-Z.x)*K.width,(W.y-Z.y)*K.height);pe<xe&&(fe=ie,xe=pe)}),fe>=0&&Eo(m,fe),M={id:U.pointerId,vertex:fe,x:U.clientX,y:U.clientY},x.setPointerCapture(U.pointerId),Te()}),x.addEventListener("pointermove",U=>{if(M?.id!==U.pointerId||M.vertex<0)return;const W=qe(U);Me(m.vertices.map((K,fe)=>fe===M.vertex?W:K))}),x.addEventListener("pointerup",U=>{if(M?.id!==U.pointerId)return;const W=Math.hypot(U.clientX-M.x,U.clientY-M.y)>2;M.vertex<0||W?Re(qe(U)):Te(),M=void 0}),x.addEventListener("pointercancel",()=>{M=void 0,Te()}),x.addEventListener("keydown",U=>{if(m.saving)return;const W=zp[U.key];if(W){U.preventDefault();const K=U.shiftKey?.05:.01;m.cursor={x:no(m.cursor.x+W[0]*K),y:no(m.cursor.y+W[1]*K)},$e.style.cssText=bs(m.cursor)}else(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),Re({...m.cursor}))}),h.addEventListener("change",()=>{Eo(m,Number(h.value)),Te(),x.focus()}),v.addEventListener("input",()=>{m.name=v.value,Te()}),ee.addEventListener("change",()=>{m.category=ee.value}),O.addEventListener("click",()=>{const U=m.selected,W=m.vertices[U],K=m.vertices[(U+1)%m.vertices.length];Eo(m,-1),m.insertAfter=U,m.cursor={x:no((W.x+K.x)/2),y:no((W.y+K.y)/2)},Te(),x.focus()}),q.addEventListener("click",()=>{Ee(m.vertices.filter((U,W)=>W!==m.selected),-1),x.focus()}),J.addEventListener("click",()=>{m.vertices=m.history.pop(),Eo(m,-1),m.error="",Te(),x.focus()}),D.addEventListener("click",async()=>{if(!(D.disabled||m.saving)){m.saving=!0;for(const U of r.querySelectorAll("input,select,button"))U.disabled=!0;D.textContent="保存中…";try{const U=await d.save({id:m.id,name:m.name.trim(),category:m.category,floorId:u.id,expectedRevision:m.revision,drawing:{vertices:structuredClone(m.vertices),expectedPlanVersion:m.planVersion,expectedBoundaryRevision:m.boundaryRevision}});e.get(u.id)===m&&e.delete(u.id),t.set(u.id,U.id),d.saved(U)}catch(U){m.saving=!1,m.conflict=[404,409,412].includes(Number(U?.status))||/^(404|409|412) /.test(String(U instanceof Error?U.message:U)),m.error=(U instanceof Error?U.message:String(U)).replace(/^\d{3} [A-Z_]+: /,""),r.isConnected?b(m.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===u.id&&await d.reload()}}}),Te()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const hs=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function pc(e,t){const a=e.map(({x:i,y:d})=>`${i*1e3},${d*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:d})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${d*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function Es(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&ji(e.vertices))}function Ql(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function uc(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Op(e,t){if(!uc(e,t))return`<div class="dep-boundary-editor">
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
  </div>`}function Np(){const e=new Map;function t(n,s){const l=n.managementBoundary,i=s?e.get(n.id):void 0,d=On(n),u=l?.mode==="partial"?`${l.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${o(u)}</p>
        </div>
        ${!i&&s&&n.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${n.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?Op(n,i):""}
    </section>`}function a(n,s,l,i){const d=n.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==s.id||!l)return;function u(v){d?.isConnected&&(d.outerHTML=t(s,l),a(n,s,l,i),v&&n.querySelector(v)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,Ql(s)),u("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,Ql(s)),u("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),u("[data-boundary-open]")});const $=e.get(s.id);if(!$||!uc(s,$))return;const r=$,c=d.querySelector("[data-boundary-canvas]"),b=d.querySelector("[data-boundary-save]"),w=d.querySelector("[data-boundary-undo]"),g=d.querySelector("[data-boundary-count]"),S=d.querySelector("[data-boundary-error]");let x=r.vertices.at(-1)??{x:.5,y:.5},m=!1;function h(){c&&(c.innerHTML=pc(r.vertices,m?x:void 0)),b&&(b.disabled=!Es(r)),w&&(w.disabled=!r.vertices.length||r.saving),g&&(g.textContent=`${r.vertices.length} 个顶点`),S&&(S.textContent=r.error,S.hidden=!r.error)}function D(v){r.saving||(r.vertices.length>=Do?r.error=`边界最多可添加 ${Do} 个顶点。`:(r.vertices.push(v),r.error=r.vertices.length>=3&&!ji(r.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),h())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",v=>{r.mode=v.currentTarget.value==="whole"?"whole":"partial",r.error="",u("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",v=>{r.areaName=v.currentTarget.value,b&&(b.disabled=!Es(r))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{r.vertices=[],r.error="",h(),c?.focus()}),w?.addEventListener("click",()=>{r.vertices.pop(),r.error=r.vertices.length>=3&&!ji(r.vertices)?"请继续调整边界顶点。":"",h(),w.disabled&&c?.focus()}),c?.addEventListener("click",v=>{const ee=c.getBoundingClientRect();!ee.width||!ee.height||(x={x:hs((v.clientX-ee.left)/ee.width),y:hs((v.clientY-ee.top)/ee.height)},D(x))}),c?.addEventListener("focus",()=>{m=!0,h()}),c?.addEventListener("blur",()=>{m=!1,h()}),c?.addEventListener("keydown",v=>{if(r.saving)return;if(v.key==="Enter"||v.key===" "){v.preventDefault(),D({...x});return}const q={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[v.key];if(!q)return;v.preventDefault();const O=v.shiftKey?.05:.01;x={x:hs(x.x+q[0]*O),y:hs(x.y+q[1]*O)},h()}),b?.addEventListener("click",async()=>{if(!Es(r))return;r.saving=!0,u();let v;try{v=await i({floorId:s.id,expectedPlanVersion:r.expectedPlanVersion,expectedBoundaryRevision:r.expectedBoundaryRevision,boundary:r.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:r.areaName.trim(),vertices:structuredClone(r.vertices)}}),e.get(s.id)===r&&e.delete(s.id)}catch(z){r.error=(z instanceof Error?z.message:String(z)).replace(/^\d{3} [A-Z_]+: /,""),r.saving=!1}const ee=n.querySelector("[data-floor-management-boundary]");if(!ee||ee.dataset.floorManagementBoundary!==s.id)return;const q=Number(ee.dataset.boundaryPlanVersion),O=Number(ee.dataset.boundaryRevision);if(q!==r.expectedPlanVersion||O!==r.expectedBoundaryRevision&&O!==v?.managementBoundary?.revision)return;const J=v??s;ee.outerHTML=t(J,l),a(n,J,l,i),n.querySelector(v?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function er(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=Ia(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function dn(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function $i(){return{imageSequence:0,readingImage:!1,saving:!1}}const Up="pacom.web.deployState.v2";function Hp(e){try{if(oa.tab){const t=oa.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Wp(e,t,a,n,s,l=new Map){let i=a;const d=Dd(t),u=Ji(e),$=Np(),r=Bp(),c=[Up,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),b=Hp(c),w=new URLSearchParams(window.location.hash.split("?")[1]??"");let g=w.get("space")??"",S=w.get("spaceFloor")??"",x=".pacom-path-trigger",m;const h=w.get("sec"),D=w.get("floor");let v=h?h==="floorplan"||h==="devices"?"device_marking":h==="inventory"?"device_list":h==="groups"?"device_groups":h==="network"||h==="network_topo"?"device_network":h==="connections"?"connections":h==="overview"||h==="acceptance"?"acceptance":"project_config":b.activeNav??"project_config";const ee=i.scope.deploymentAccess==="project-directory";ee&&(v="project_config");let q=h==="floors"?"floor":h==="buildings"?"building":!h&&b.projectDrill?b.projectDrill:"overview",O=nn();const J=ho();let z;const le=new Map;for(const[k,j]of Object.entries(b.directories??{})){if(!j||!["cards","list","map"].includes(j.mode))continue;const ke=["default","name-asc","name-desc","count-asc","count-desc"],G=j.sort==="reverse"?"name-desc":j.sort==="name"?"name-asc":j.sort;le.set(k,{mode:j.mode,sort:ke.includes(G)?G:"default",layer:j.layer==="satellite"?"satellite":"street",view3d:j.view3d===!0,selectedId:typeof j.selectedId=="string"?j.selectedId:void 0,scrollTop:Number.isFinite(j.scrollTop)?j.scrollTop:0})}const $e=history.state?.catalogReturn;let De=!0,me,Me,Te,Ee,Re=!1,qe=!0,M=v;const U=[c,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let W,K=!1,fe="";try{const k=JSON.parse(oa.tab.getItem(U)??"null");typeof k?.id=="string"&&typeof k.name=="string"&&(W=k)}catch{}let xe=W?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),Z=Na(xe,i.scope);function ie(k,j){const{scope:ke}=i;if(ee||i.role!=="org_admin"||ke.allowedZoneIds?.length)return!1;const G=new Set(ke.allowedProjectIds),Oe=new Set(ke.allowedBuildingIds),pt=new Set(ke.allowedFloorIds);if(!k&&!j&&xe.projects.some(Ue=>!G.has(Ue.id)))return!1;const mt=xe.buildings.filter(Ue=>(!k||Ue.id===k)&&(!j||Ue.projectId===j));if(mt.some(Ue=>!G.has(Ue.projectId)||!Oe.has(Ue.id)))return!1;const Qe=new Set(mt.map(Ue=>Ue.id));return xe.floors.every(Ue=>!Qe.has(Ue.buildingId)||pt.has(Ue.id))}function pe(){const k=new Set(Z.floors.map(j=>j.id));for(const j of l.keys())(!i.scope.canEditDeployment||!k.has(j))&&l.delete(j)}pe();let we=[];const Ie=new Map;let P={},F={};const te=new Map;let he=[],Ae={};const Xe=()=>({version:0,dirty:!0,lastSyncedAt:null});let A=Xe(),X={};const Q=new Map,ge=new Set,se=new Set,ye=new Set;let B=[],L=[],ce=[],_=new Set,oe=[],Pe={},it={},Ke={},at={},I=new Set;const T=new Map;let N=0,H=!1;const de=w.get("scope"),_e=Vc()?O.level==="all-projects"?O:{level:"project",projectId:O.projectId}:void 0,Ne=de?Vi(de):_e??b.workScope,Ge=Ne&&Ne.level!=="all-projects"&&!Z.projects.some(k=>k.id===Ne.projectId)?{level:"all-projects"}:Ne;O=rn(Z,Ge,b.activeProjectId);const ft=D&&Z.projectSpaces?.find(k=>k.floors.some(j=>j.id===D));ft&&(h==="floors"||h==="projects"||!h)&&(v="project_config",q="overview",O={level:"project",projectId:ft.projectId},g=ft.id,S=D);const ht=b.reviewScope,dt=O.level!=="all-projects"&&ht&&ht.level!=="all-projects"&&ht.projectId===O.projectId;let qt=!(de&&(v==="acceptance"||v==="connections"))&&dt?rn(Z,ht):O;(v==="connections"||v==="acceptance")&&(O=qt),!de&&!D&&v==="project_config"&&!h&&b.projectLocation?.projectId!==(O.level==="all-projects"?"":O.projectId)&&(q="overview");const yt=O.level!=="all-projects"?O.projectId:"",St=O.level==="building"||O.level==="floor"?O.buildingId:"",ea=O.level==="floor"?O.floorId:"",Ht=D?Z.floors.find(k=>k.id===D):null,Wt=Ht?Z.buildings.find(k=>k.id===Ht.buildingId):null,ta=!!(D&&!ft&&(!Wt||!Z.projects.some(k=>k.id===Wt.projectId)));ta&&(v="project_config",q="overview");let nt=ta?"":Wt?.projectId??yt,gt=(ta?void 0:Wt?.id)??(St&&Z.buildings.some(k=>k.id===St&&k.projectId===nt)?St:b.activeBuildingId&&Z.buildings.some(k=>k.id===b.activeBuildingId&&k.projectId===nt)?b.activeBuildingId:Z.buildings.find(k=>k.projectId===nt)?.id??""),Je=(ta?void 0:Ht?.id)??(ea&&Z.floors.some(k=>k.id===ea&&k.buildingId===gt)?ea:b.activeFloorId&&Z.floors.some(k=>k.id===b.activeFloorId&&k.buildingId===gt)&&q==="floor"&&v==="project_config"?b.activeFloorId:"");Ht&&Wt&&!ta&&(O={level:"floor",projectId:Wt.projectId,buildingId:Wt.id,floorId:Ht.id},(v==="connections"||v==="acceptance")&&(qt=O)),!ta&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&$a(O);let _a="all",zt="",sa=b.projectLocation;const Da=new Map;let Pa,Pt=!g&&$e?.path===window.location.hash&&typeof $e.origin=="string"?{selector:$e.origin}:void 0,xt=!1,Ta=!1,Va=!1,on=!1,Ea=w.get("tab")==="docs"?"docs":"zones",ae=null,Ce="device",be="",ve="",re="all",y=!1,E=!1,V="binding",ne=null,ue=null;const Be=new Map;let Ve=!1,ot=!1,ut=1,st=0,Se=0,rt=w.get("tab")==="topology"?"topology":"list",et="",jt=null,kt="",Ut="all",Ra="all",Vo="mesh",Ws=[],Zo=w.get("tab")==="topology"?"topology":"list",sn="",yn="all",wa=null,fa=null,Vs=null,ha=!1,yo=w.get("tab")==="history"?"history":"checks",tl="all",ga=null,Ot="",Kt=null,$n=!W&&w.get("new")==="project"&&i.scope.canEditDeployment&&d.spatial;if(w.has("new")){const k=new URL(window.location.href);w.delete("new");const j=w.toString();k.hash="deployment"+(j?"?"+j:""),history.replaceState(history.state,"",k)}let wn=$n?hi():void 0,Nn;$n&&(nt=gt=Je="",O=$a({level:"all-projects"}),v="project_config",q="overview");let Et=$i(),Un=!1,Go=!1,Za=null,za=null,Ko=!1,Zs=null,Sn=!1,$o=!1,Sa=[],xn=!1,wo=[];const So=b.markingOrigin;if(v==="device_marking"&&(!h||D===b.activeFloorId)&&So?.userId===i.userId&&So.orgId===t.getActiveOrganizationId?.()&&So.level==="floor"&&So.projectId===nt){const k=vs(Z,So,nt),j=Z.floors.find(ke=>ke.id===k.floorId&&i.scope.allowedFloorIds.includes(ke.id));j&&(Kt={nav:"project_config",label:`${j.name} 配置`,projectOrigin:k})}let xo=null,Ga=new Set,Hn=null,Yo=!1,Yt=null,ko=null,Wn=null,kn=!1,Io="",Gs=0,Ks,Xo;const Jo=new Set,Vn=new Set;let Tt=null,Zn=!1,jo="",Qo=null,aa=null,Ka=null,It="",na="",In,ln=null;function Jt(k){na="",ln=null,v==="device_marking"?(ve=k,It=""):(It=k,ve="")}function Ct(k,j=null){It="",ve="",na=da(k),ln=j}let Ft=!1,es;function Ys(k=!1){if(v==="project_config"&&(sa=nt?vs(Z,{level:q,projectId:nt,buildingId:gt,floorId:Je},nt):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const j={project_config:q==="building"?"buildings":q==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},ke=new URLSearchParams({sec:j[v]});O.level==="floor"?ke.set("floor",O.floorId):ke.set("scope",ra(O)),g&&v==="project_config"&&(ke.set("space",g),S&&ke.set("spaceFloor",S)),q==="floor"&&v==="project_config"&&Ea==="docs"&&ke.set("tab","docs"),(v==="device_list"&&rt==="topology"||v==="connections"&&Zo==="topology")&&ke.set("tab","topology"),v==="acceptance"&&yo==="history"&&ke.set("tab","history");const G="#deployment?"+ke;G!==es&&G!==window.location.hash&&(es&&!k?history.pushState({...history.state,deploymentScopeRoute:G},"",G):history.replaceState(history.state,"",G)),es=G}try{oa.tab&&oa.tab.setItem(c,JSON.stringify({directories:Object.fromEntries(le),activeNav:v,projectDrill:q,activeProjectId:nt,activeBuildingId:gt,activeFloorId:Je,projectLocation:sa,workScope:O,reviewScope:qt,markingOrigin:v==="device_marking"&&Kt?.projectOrigin?{...Kt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function va(k){if(!k){ue=null;return}const j=Be.get(k.id);if(j){ue={...j.draft};return}const ke=we.filter(G=>G.category==="gateway");ue={deviceId:k.id,gatewayId:k.hardwareBinding?.gatewayId??(k.category==="gateway"?k.id:ke[0]?.id??""),protocol:k.hardwareBinding?.protocol??Pi[0],networkAddress:k.hardwareBinding?.networkAddress??"",portOrChannel:k.hardwareBinding?.portOrChannel??"",modbusUnitId:String(k.hardwareBinding?.modbusUnitId??""),physicalInstalled:k.physicalInstalled}}function La(k){return[...Z.floors.filter(j=>j.buildingId===k)].sort((j,ke)=>gs(ke.name)-gs(j.name))}function Xs(k){if(!k)return"未分配功能区";const j=Z.zones.find(G=>G.id===k);if(!j)return k;const ke=Z.floors.find(G=>G.id===j.floorId);return ke?j.name.replace(new RegExp(`^${ke.name}\\s*`,"i"),""):j.name}function al(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function ts(){aa&&(Un||za)?aa=null:bt()}function bt(){if(!(xn||Et.saving)){if(Tt){const k=Tt.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(k)}"]`)?.focus({preventScroll:!0}))}(Un||za)&&Et.catalogOrigin&&(Pt={selector:Et.catalogOrigin}),Sn&&(Sa=[],wo=[],queueMicrotask(al)),Ot="",$n&&(Pt={selector:"[data-open-new-proj]"}),$n=!1,wn=void 0,Et=$i(),Un=!1,Go=!1,Za=null,za=null,Ko=!1,Zs=null,Sn=!1,xo=null,Hn=null,Yo=!1,Yt=null,ko=null,Wn=null,kn=!1,Gs++,Ks=void 0,Tt=null,Zn=!1,jo="",Qo=null,aa=null}}function fc(){return!!($n||Un||Go||za||Ko||Sn||xo||Hn||Yo||Yt||ko||kn||Tt||Qo||aa)}function Js(){if(v==="connections"||v==="acceptance"){O=qt=rn(Z,qt,nt);return}if(v==="project_config"){if(!nt){O={level:"all-projects"},q="overview";return}const k=vs(Z,{level:q,projectId:nt,buildingId:gt,floorId:Je},nt);k.level==="floor"?O={level:"floor",projectId:k.projectId,buildingId:k.buildingId,floorId:k.floorId}:k.level==="building"?O={level:"building",projectId:k.projectId,buildingId:k.buildingId}:O=rn(Z,void 0,k.projectId)}else O=rn(Z,O,nt)}function Ca(k){const j=Z.floors.find(Oe=>Oe.id===k);if(!j)return;Je&&Je!==j.id&&(ne?T.set(Je,{selectedId:ne,drawerOpen:E,drawerTab:V}):T.delete(Je)),Je=j.id,gt=j.buildingId;const ke=Z.buildings.find(Oe=>Oe.id===j.buildingId);ke&&(nt=ke.projectId,O={level:"floor",projectId:ke.projectId,buildingId:ke.id,floorId:j.id});const G=T.get(j.id);G?(ne=G.selectedId,E=G.drawerOpen,V=G.drawerTab):(ne=null,E=!1),ot=!1,ae=null,ut=1,st=0,Se=0}function as(){if(v!=="project_config")return;const k=q==="building"?gt:q==="overview"?nt||"all":"",j=e.querySelector("#deployment-content");if(k&&j){Da.set(k,j.scrollTop);const ke=le.get(ra(O));ke&&(ke.scrollTop=j.scrollTop)}}function nl(k){if(!k&&O.level==="all-projects"){nt=gt=Je="",q="overview";return}const j=vs(Z,k,nt);nt=j.projectId,gt=j.buildingId??"",Je=j.floorId??"",q=j.level,Pt=j.level==="floor"?{selector:"[data-jump-floor-marking]"}:j.level==="building"?{selector:"[data-project-location-current]",scrollTop:Da.get(gt)}:{selector:"[data-project-config-heading]",scrollTop:Da.get(nt)}}async function _t(){if(ee)return;const k=++N,j=Je;if(!j){we=[],he=[],Ae={},A=Xe(),B=[],L=[];return}let ke=null;const G=[],Oe=(We,At)=>{const{status:Gt,detail:Dt}=Ia(At);G.push(Gt==="forbidden"?`无权查看${We}（403）`:`${We}加载失败：${Dt}`)},[pt,mt,Qe,Ue,lt,Ye,$t,wt]=await Promise.all([t.getFloorDevices(j).catch(We=>(ke=We,null)),t.listLightMarkers?t.listLightMarkers(j).catch(We=>(Oe("照明灯点",We),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(j).catch(We=>(Oe("Mesh 角色",We),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(j).catch(We=>(Oe("边缘同步",We),Xe())):Promise.resolve(Xe()),t.listDeviceGroups?t.listDeviceGroups(j).catch(We=>(Oe("设备分组",We),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(j).catch(We=>(Oe("工程资料",We),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(j).catch(We=>(Oe("全层自检",We),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(j).catch(We=>(Oe("配置版本",We),"")):Promise.resolve("")]);if(k!==N||j!==Je)return;if(ke!==null){const We=er(ke,tn(Z,j,!0));we=[],Ie.delete(j),F[j]=We,Ct(We.message??"设备列表加载失败")}else we=Ma(pt??[],j,i.scope),Ie.set(j,we),F[j]={state:"loaded"},G.length>0&&Ct(G.join("；"));const He=new Set(we.map(We=>We.id));if(he=mt.filter(We=>He.has(We.deviceId)&&We.floorId===j),Ae=Object.fromEntries(Object.entries(Qe).filter(([We])=>He.has(We))),A=Ue,X[j]=Ue,B=lt.filter(We=>We.floorId===j).map(We=>({...We,deviceIds:We.deviceIds.filter(At=>He.has(At))})).filter(We=>!i.scope.allowedZoneIds?.length||We.deviceIds.length>0),L=Ye,wt?it[j]=wt:delete it[j],$t?at[j]=$t:delete at[j],Q.clear(),t.getDeviceParams){const We=t.getDeviceParams.bind(t);await Promise.all(we.map(async At=>{try{if(!wt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Gt=await We(At.id);if(!Ep(Gt))throw new Error("参数响应格式无效");k===N&&Q.set(At.id,{state:"loaded",values:Gt,signature:wt})}catch(Gt){k===N&&Q.set(At.id,{state:"error",message:"设备参数读取失败。"+da(Gt)})}}))}if(k!==N||j!==Je)return;ne&&!we.some(We=>We.id===ne)&&(ne=null,E=!1,Ve=!1,ue=null);const ct=we.find(We=>We.id===ne);(!ue||ue.deviceId!==ct?.id)&&va(ct)}let ns=0,Qs=0;async function jn(){if(ee)return;const k=++Qs,j=O.level==="all-projects"?Z.projects.map(G=>G.id):[O.projectId].filter(Boolean),ke=await Promise.allSettled(j.map(G=>t.listConnections(G)));k===Qs&&(ce=[],_=new Set,ke.forEach((G,Oe)=>{const pt=j[Oe];G.status==="fulfilled"?ce.push(...G.value.filter(mt=>mt.projectId===pt)):_.add(pt)}))}async function Ya(){if(ee)return;const k=++ns,j=O,ke=zs(Z,j),G=ke.flatMap(He=>La(He.id)).filter(He=>j.level!=="floor"||He.id===j.floorId),Oe=v==="acceptance"||j.level==="floor",pt=v==="device_groups"&&j.level!=="floor",mt=new Map;async function Qe(He,ct,We){try{return await We}catch(At){const Gt=mt.get(He)??[];Gt.push(ct+"读取失败。"+da(At)),mt.set(He,Gt);return}}const Ue=await Promise.all(ke.map(async He=>{const[ct,We,At]=await Promise.all([Qe(He.id,"图纸变更",t.listPlanChangeAlerts?.(He.id)),Oe?Qe(He.id,"本期范围",t.listDeferredFloorIds?.(He.id)):void 0,Oe&&!i.scope.allowedZoneIds?.length?Qe(He.id,"交付证据",t.listDeliverySnapshotMeta?.(He.id)):void 0]);return{alerts:ct,deferred:We??[],evidence:At}})),lt=async He=>{let ct=null;const[We,At,Gt,Dt,ba,ia]=await Promise.all([t.getFloorDevices(He.id).catch(ca=>(ct=ca,null)),Oe?Qe(He.id,"边缘同步",t.getEdgeSyncState?.(He.id)):void 0,Oe?Qe(He.id,"全层自检",t.getFloorFttRecord?.(He.id)):void 0,Oe&&pn(Z,i.scope,He.id)?Qe(He.id,"交付批次",t.listDeliveryBatches(He.id)):void 0,Oe?Qe(He.id,"配置版本",t.getFloorCurrentSignature?.(He.id)):void 0,pt?Qe(He.id,"设备分组",t.listDeviceGroups?.(He.id)):void 0]);return{id:He.id,devices:We,deviceError:ct,sync:At,ftt:Gt,deliveries:Dt??[],signature:ba,floorGroups:ia}},Ye=[];for(let He=0;He<G.length;He+=4){if(k!==ns)return;Ye.push(...await Promise.all(G.slice(He,He+4).map(lt)))}if(k!==ns)return;te.clear(),Ie.clear(),F={},X={},at={},Ke={},I=new Set,Pe={},it={};const $t=new Map;for(const He of Ue){Object.assign(Ke,He.alerts),Object.assign(Pe,He.evidence);for(const ct of He.deferred)I.add(ct)}P={};const wt=[];for(const He of G){const ct=[...mt.get(He.buildingId)??[],...mt.get(He.id)??[]];ct.length&&(P[He.id]=ct.join("；"),wt.push(tn(Z,He.id,!0)+"："+P[He.id]))}for(const He of Ye){if(He.deviceError!==null||He.devices===null){const ct=er(He.deviceError,tn(Z,He.id,!0));F[He.id]=ct,wt.push(ct.message??"设备列表加载失败")}else Ie.set(He.id,Ma(He.devices,He.id,i.scope)),F[He.id]={state:"loaded"};He.floorGroups&&te.set(He.id,He.floorGroups.length),He.sync&&(X[He.id]=He.sync),He.ftt&&(at[He.id]=He.ftt),He.signature&&(it[He.id]=He.signature);for(const ct of He.deliveries)ct.floorId===He.id&&$t.set(ct.id,ct)}wt.length>0&&Ct(wt.join("；")),oe=[...$t.values()].sort((He,ct)=>ct.frozenAt.localeCompare(He.frozenAt))}async function Zt(k,j,ke=!1,G=!1){na="",ln=null;const Oe=j||G?await t.getSession():await t.getSession().catch(()=>null);if((j||G)&&!Oe)throw Error("当前机构授权尚未同步");if(Oe&&(Oe.userId!==i.userId||Oe.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const pt=await t.getSpatialTree(),mt=Na(pt,(Oe??i).scope);if(j&&!mt.projects.some(Qe=>Qe.id===j.id))throw Error("当前授权空间尚未返回新项目");if(Oe&&(i=Oe,(j||k||ke||G)&&s?.(Oe)),xe=pt,Z=mt,pe(),j?(v="project_config",q="overview",nt=j.id,gt=Je="",O=qt=$a({level:"project",projectId:j.id}),It=`已创建项目「${j.name}」。`,Pt={selector:"[data-space-create-menu]"}):G&&(nt=gt=Je="",O=$a({level:"all-projects"}),v="project_config",q="overview",It="",Pt={selector:Z.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),k?.kind==="project"&&k.fromCatalog){nt=gt=Je="",O=$a({level:"all-projects"});const Qe=gi(ua()),Ue=Qe[Math.min(k.index,Qe.length-1)],lt=le.get("all");lt&&(lt.selectedId=Ue?.project.id),Pt={selector:Ue?ps(Ue.project.id):"[data-open-new-proj]"}}else if(k?.kind==="project")nt=Z.projects[Math.min(k.index,Z.projects.length-1)]?.id??"",Pt={selector:nt?".pacom-path-trigger":"[data-open-new-proj]"};else if(k?.kind==="building"){const Qe=Z.buildings.filter(lt=>lt.projectId===nt),Ue=Qe[Math.min(k.index,Qe.length-1)];Pt={selector:Ue?`[data-drill-building="${CSS.escape(Ue.id)}"]`:"[data-space-create-menu]"}}if(Z.projects.length===0)nt="",gt="",Je="",q="overview";else{nt&&!Z.projects.some(lt=>lt.id===nt)&&(nt="",q="overview");const Qe=Z.buildings.filter(lt=>lt.projectId===nt);Qe.some(lt=>lt.id===gt)||(gt=Qe[0]?.id??"",q!=="overview"&&(q="overview"),Je=""),(gt?La(gt):[]).some(lt=>lt.id===Je)||(Je="",q==="floor"&&(q=gt?"building":"overview"))}if(Js(),await Promise.all([jn(),Ya()]),await _t(),k&&(In=void 0),j||G){W=void 0;try{oa.tab.removeItem(U)}catch{}}Y()}async function os(k,j=!1){if(!K){K=!0,W={id:k.id,name:k.name},fe="正在读取当前机构的授权项目…";try{oa.tab.setItem(U,JSON.stringify(W))}catch{}Y();try{await Zt(void 0,j?void 0:k,!1,j)}catch{if(!e.isConnected)return;fe=j?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{K=!1,e.isConnected&&W&&(It="",Pt={selector:"[data-reload-created]"},Y())}}}async function ei(k){try{await Zt(k)}catch{if(!e.isConnected)return;In=k,Pt={selector:"[data-reload-after-deletion]"},Y()}}const ti=k=>{if(!document.body.contains(e)){document.removeEventListener("keydown",ti),document.removeEventListener("click",ss),ls?.(),u.destroy();return}if(!(k.isComposing||k.keyCode===229)&&!((m?.open||e.querySelector(".sp-dialog:modal"))&&k.key==="Escape")){if(k.key==="Escape"){const j=e.querySelector(".dep-action-popover:popover-open");if(j){k.preventDefault(),j.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(j.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&k.preventDefault(),Et.saving)return;Ka?(Ka=null,Y()):fc()?(ts(),Y()):ha||fa||xt?(ha=!1,fa=null,xt=!1,Y()):Re?(Re=!1,Y(),e.querySelector(".pacom-path-trigger")?.focus()):ot?(ot=!1,Y()):E&&pl();return}hp(k,e)}},ss=k=>{if(!document.body.contains(e)){document.removeEventListener("click",ss);return}const j=k.target;ha&&!j?.closest(".dep-more-wrap")&&(ha=!1,Y()),fa&&!j?.closest(".dep-conn-ops")&&(fa=null,Y()),xt&&!j?.closest(".dep-l2-more-wrap")&&(xt=!1,Y()),Re&&!j?.closest('[data-role="global-space-wrap"]')&&(Re=!1,Y())};function is(){const k=e.querySelector('[data-role="dep-viewport"]');k&&(k.style.transform=`translate(${st}px, ${Se}px) scale(${ut})`);const j=e.querySelector('[data-role="dep-zoom-label"]');j&&(j.textContent=`${Math.round(ut*100)}%`)}let En,ai=!1;function Ln(k){return k.kind==="connection_probe"?v==="connections"&&io(ce,O,i.scope).some(j=>j.id===k.objectId&&j.projectId===k.projectId):k.kind==="floor_test"&&v==="acceptance"?_n(ua()).some(j=>j.id===k.floorId):nt===k.projectId&&Je===k.floorId}async function Gn(k,j,ke,G,Oe=!1){if(ai||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const pt=k==="connection_probe"?io(ce,O,i.scope).find(Ue=>Ue.id===j):void 0;if(k==="connection_probe"&&!pt)return;const mt=pt?.projectId??Z.buildings.find(Ue=>Ue.id===Z.floors.find(lt=>lt.id===G)?.buildingId)?.projectId;if(!mt||!i.scope.allowedProjectIds.includes(mt)||G&&!i.scope.allowedFloorIds.includes(G))return;const Qe=Oe?En?.request:{requestId:crypto.randomUUID(),kind:k,objectId:j,projectId:mt,floorId:G,deviceIds:ke};if(!(!Qe||!Ln(Qe))){ai=!0,Oe||(En=void 0),na="",It="",Y();try{if(k==="floor_test"&&(!G||!pn(Z,i.scope,G)))throw new Error("全层自检需要完整楼层权限。");if(k==="floor_test"&&G&&!Oe&&(Qe.configSignature=await t.getFloorCurrentSignature?.(G),!Qe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(Ft||!Ln(Qe))return;const Ue=Oe&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Qe.requestId,Qe):await t.runDeploymentDiagnostic(Qe),lt=Sr(Qe,Ue,t.mode);if(Ln(Qe)){En={request:Qe,receipt:Ue};const $t=`${t.mode==="demo"?"演示回执":"设备回执"}：${lt.confirmed} 已确认、${lt.waiting} 待回读、${lt.failed} 失败。`;lt.failed?Ct($t):Jt($t)}if(k==="floor_test"&&G&&lt.total&&lt.confirmed===lt.total&&t.recordFloorFttPass){if(Ft||!Ln(Qe))return;const Ye=Qe.configSignature,$t=await t.getFloorCurrentSignature?.(G);if(!$t||!Ye)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(Ft||!Ln(Qe))return;if(Ye!==$t)throw new Error("楼层配置已变化，请重新发起全层自检");const wt=await t.recordFloorFttPass(G,lt.total,{requestId:Qe.requestId,configSignature:Ye});(_n(ua()).some(He=>He.id===G)||Je===G)&&(at[G]=wt)}}catch(Ue){Ln(Qe)&&Ct(`未取得有效设备回执。${da(Ue)}`)}finally{ai=!1,Y()}}}function ol(k){Gn("device_test",k.id,[k.id],k.floorId)}async function sl(k){const j=Ie.get(k)??[],ke=mo(ua(),k);if(ke.deferred||ke.blockers.some(G=>!G.includes("FTT"))||!j.length||X[k]?.dirty||j.some(G=>!G.planPoint||!G.physicalInstalled||!G.hardwareBinding||G.connectivity!=="online")){Ct("请先完成本层标记、绑定、现场复核、入网与配置同步。"),Y();return}await Gn("floor_test",k,j.map(G=>G.id),k)}function gc(){const k=we.filter(bn),j=[],ke=k.filter(Ye=>Ye.connectivity==="offline"),G=k.filter(Gi),Oe=k.filter(Ye=>Ye.connectivity==="online"),pt=k.filter(Ye=>!Ye.planPoint),mt=k.filter(Ye=>Ae[Ye.id]?.proxy).length,Qe=k.filter(Ye=>Ae[Ye.id]?.relay).length,Ue=k.length?Qe/k.length:0;k.length===0?j.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(ke.length>0&&ke.forEach(Ye=>j.push({level:"fail",title:`无线节点不可达：${Ye.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:Ye.id})),G.length>0&&j.push({level:"warn",title:`尚有 ${G.length} 台无线节点待绑定入网`,detail:`${G.map(Ye=>Ye.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:G[0]?.id}),ke.length===0&&G.length===0&&Oe.length>0&&j.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Oe.length} 台已绑定无线节点均正常响应心跳。`})),k.length>0&&mt<1?j.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):mt>0&&j.push({level:"ok",title:`代理节点配置合理（${mt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ue>.25&&k.length>=4&&j.push({level:"warn",title:`中继比例偏高（${Math.round(Ue*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),pt.length>0&&j.push({level:"warn",title:`尚有 ${pt.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),Ws=j;const lt=j.filter(Ye=>Ye.level!=="ok").length;Jt(`已完成无线蓝牙 Mesh 网络体检（检测 ${k.length} 台节点，在线 ${Oe.length} 台，待处理 ${lt} 项）。`),Y()}function vc(){const k=ua(),j=Ue=>tn(Z,Ue,!0);if(v==="acceptance"){if(_n(k).some(ct=>P[ct.id])||i.scope.allowedZoneIds?.length){Ct("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),Y();return}const Ue=_n(k).filter(ct=>!k.deferredFloorIds.has(ct.id)),lt=Ue.filter(ct=>F[ct.id]&&F[ct.id].state!=="loaded");if(lt.length>0){const ct=lt.map(We=>F[We.id]?.message??`${j(We.id)}：设备读取失败`).join("；");Ct(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${ct}）。`),Y();return}const Ye=[`[楼层部署汇总 - ${Ul(k)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ue.map(ct=>{const We=mo(k,ct.id),At=Rr(k,ct.id,We);return[j(ct.id),We.deferred?"本期不纳入（暂缓）":"纳入本期",We.planAlert?"换图待核对":We.hasPlan?`已就绪(v${ct.plan?.planVersion??1})`:"待传底图",`${We.placedCount}/${We.deviceCount}`,`${We.boundVerifiedCount}/${We.deviceCount}`,`${We.onlineCount}/${We.deviceCount}`,We.deferred?"本期不纳入":We.deviceCount===0?"未部署":We.syncDirty?"待同步":"已同步",We.deferred?"不适用":We.deviceCount===0?"未部署":We.fttRecord?"已通过":"未自检",At.label,At.currentVersionTag||"—",We.blockers.join(" / ")||"无"].map(ka).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ue.flatMap(ct=>(Ie.get(ct.id)??[]).map(We=>[j(ct.id),We.name,We.category,Xs(We.logicalZoneId),We.planPoint?`${Math.round(We.planPoint.x*100)}%/${Math.round(We.planPoint.y*100)}%`:"未标记",We.hardwareBinding?`${We.hardwareBinding.protocol} ${We.hardwareBinding.networkAddress}`:"未绑定",We.physicalInstalled?"已复核":"待复核",ja(We.connectivity,!!We.hardwareBinding).label].map(ka).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...oe.filter(ct=>Ue.some(We=>We.id===ct.floorId)).map(ct=>{const We=fn(k,ct),At=Pe[ct.id],Gt=At?.signedOffBy?`签收:${At.signedOffBy}`:At?.rejectedBy?`退回:${At.rejectedBy}`:"—";return[ct.versionTag,j(ct.floorId),`${ct.verifiedCount}/${ct.deviceCount}`,We.actionLabel,We.validityLabel,We.latestEffectiveVersion,ct.frozenBy,Gt,ct.frozenAt,ct.note??""].map(ka).join(",")})],$t=new Blob([`\uFEFF${Ye.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),wt=URL.createObjectURL($t),He=document.createElement("a");He.href=wt,He.download=`pacom-deployment-checklist-${Ul(k).replaceAll(" / ","-")}.csv`,He.click(),URL.revokeObjectURL(wt);return}const ke=v==="device_list"?wr(k):we,G=(v==="device_list"&&O.level!=="floor"?Object.entries(F):Je&&F[Je]?[[Je,F[Je]]]:[]).filter(([,Ue])=>Ue.state!=="loaded");if(G.length>0&&ke.length===0){Ct(`当前范围设备列表读取失败或无权查看，无法导出：${G.map(([,Ue])=>Ue.message).filter(Boolean).join("；")}`),Y();return}const Oe=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...ke.map(Ue=>[tn(Z,Ue.floorId,!0),Ue.name,Ue.category,Xs(Ue.logicalZoneId),Ue.planPoint?`${Math.round(Ue.planPoint.x*100)}%/${Math.round(Ue.planPoint.y*100)}%`:"未标记",Ue.hardwareBinding?`${Ue.hardwareBinding.protocol} ${Ue.hardwareBinding.networkAddress}`:"未绑定",Ue.physicalInstalled?"已复核":"待复核",ja(Ue.connectivity,!!Ue.hardwareBinding).label].map(ka).join(",")),...G.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...G.map(([Ue,lt])=>[j(Ue),lt.state==="forbidden"?"无权查看（403）":"读取失败",lt.message??""].map(ka).join(","))]:[]],pt=new Blob([`\uFEFF${Oe.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),mt=URL.createObjectURL(pt),Qe=document.createElement("a");Qe.href=mt,Qe.download="pacom-device-list.csv",Qe.click(),URL.revokeObjectURL(mt),G.length>0&&(Ct(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${G.map(([Ue])=>j(Ue)).join("、")}`),Y())}async function bc(k){const j=Z.buildings.find(G=>G.id===k);if(!j||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!ie(j.id)||j.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const ke=Xi(j,La(j.id),Z.projectSpaces);for(const G of ke)await t.upsertFloor({buildingId:j.id,kind:G.kind,level:G.level,name:G.name,expectedBuildingPlan:{aboveFloors:j.aboveFloors,belowFloors:j.belowFloors,hasRoof:j.hasRoof}});return ke.length}function hc(k,j){const ke=fn(ua(),k,j),G=[`[PACOM Station 单批交付快照 - ${k.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[k.versionTag,ke.actionLabel,ke.validityLabel,ke.latestEffectiveVersion,j.floorName,j.planVersion>0?`v${j.planVersion}`:"无底图",`v${j.edgeSyncVersion}`,`${k.verifiedCount}/${k.deviceCount}`,k.frozenBy,k.frozenAt,j.signedOffBy??"—",j.signedOffAt??"—",j.rejectedBy??"—",j.rejectReason??"—",j.signOffNote??k.note??""].map(ka).join(","),"","[逐设备核验快照]",...j.snapshotSource==="legacy_missing"?[ka("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...j.devices.map(Qe=>[Qe.name,Qe.category,Qe.zoneLabel,Qe.placed&&Qe.planX!==void 0&&Qe.planY!==void 0?`${Math.round(Qe.planX*100)}%/${Math.round(Qe.planY*100)}%`:Qe.placed?"已标记":"未标记",Qe.gatewayName??"—",Qe.bound?`${(Qe.protocol??"").toUpperCase()} ${Qe.address??""}`:"未绑定",Qe.portOrChannel??"—",Qe.paramsSummary??"默认参数",Qe.physicalInstalled?"已复核":"待复核",ja(Qe.connectivity,Qe.bound).label].map(ka).join(","))]],Oe=new Blob([`\uFEFF${G.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),pt=URL.createObjectURL(Oe),mt=document.createElement("a");mt.href=pt,mt.download=`pacom-snapshot-${k.versionTag}.csv`,mt.click(),URL.revokeObjectURL(pt)}function il(){return O.level==="all-projects"?_.size:Number(_.has(O.projectId))}function yc(){const k=io(ce,O,i.scope).filter(_s).length,j=il(),G=(k?`当前范围有 ${k} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(j?`${j} 个项目的通道未能读取。`:""),Oe=(pt,mt,Qe,Ue)=>`
      <button type="button" class="pacom-unified-item" aria-current="${v===pt}" data-dep-nav="${pt}" ${Ue&&Qe?`data-info-hint="${o(Ue)}"`:""}>
        ${mt?Le(mt,16):""}
        <span>${eo[pt].title}</span>
        ${Qe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Qe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${In||W?'inert aria-disabled="true"':""}>
        ${Oe("project_config","layers")}
        ${ee?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${v.startsWith("device_")&&!qe}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${qe}" aria-controls="dep-device-children" aria-label="${qe?"收起":"展开"}设备部署子菜单">${Le("network",16)}${Le("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${qe?"":"hidden"}>
            ${Oe("device_marking")}
            ${Oe("device_list")}
            ${Oe("device_groups")}
            ${Oe("device_network",void 0,Je&&O.level==="floor"&&A.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Oe("connections","plug",k?"crit":j?"warn":void 0,G)}
        ${Oe("acceptance","clipboard-check")}`}
      </nav>
    `}function ni(k){if(Z.projects.length===0)return"";if(v==="project_config"){if(q!=="overview")return'<button type="button" class="pacom-square-icon-btn" data-building-info aria-label="楼宇资料" title="楼宇资料">'+Le("info",16)+"</button>";if(O.level!=="all-projects"){const ke=us(nt),G=(k&&d.createBuilding?'<button type="button" role="menuitem" data-open-new-bld>'+Le("building-2",16)+"楼宇</button>":"")+(ke?'<button type="button" role="menuitem" data-new-space="outdoor">'+Le("map",16)+'室外区域</button><button type="button" role="menuitem" data-new-space="shared-underground">'+Le("layers",16)+"共用地下空间</button>":"");return'<div class="catalog-actions"><button type="button" class="pacom-square-icon-btn" data-project-info aria-label="项目资料" title="项目资料">'+Le("info",16)+"</button>"+(G?'<button type="button" class="pacom-btn" data-space-create-menu aria-haspopup="menu" aria-expanded="false" aria-controls="sp-create-menu">'+Le("plus",16)+" 创建 "+Le("chevron-down",14)+'</button><div class="pd-menu" tabindex="-1" role="menu" aria-label="创建空间" id="sp-create-menu" popover="manual">'+G+"</div>":"")+"</div>"}const j=dn(k,d.spatial,"待后端空间建档接口对接");return k?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${j}>${Le("plus",16)}<span>创建项目</span></button>`:""}if(v.startsWith("device_")&&O.level!=="floor"){const j=v==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(v==="device_network")return"";const ke=v==="device_groups",G=_n(ua()).length?dn(k,ke?d.deviceGroups:d.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return j+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(ke?"group":"device")+'" '+G+">"+(ke?"+ 新建分组":"+ 新增设备")+"</button>"}if(v==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${dn(k,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(v==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!k||we.length===0?`disabled title="${k?F[Je]?.state!=="loaded"?o(F[Je]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${dn(k,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(v==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${dn(k,d.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(v==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${ge.has(Je)?"disabled":dn(k&&pn(Z,i.scope,Je),d.edgeSync,"待后端边缘同步接口对接")}>${A.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(v==="connections"){const j=dn(k,d.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${ha}" aria-label="更多操作" title="更多操作">${Le("more-horizontal",16)}</button>
          ${ha?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${j}>
                     ${Le("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${dn(k,d.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function oi(k){return{floor:k,zones:Z.zones.filter(j=>j.floorId===k.id),devices:we.filter(j=>j.floorId===k.id),canWrite:j=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(k.id)&&(!i.scope.allowedZoneIds?.length||!!(j&&i.scope.allowedZoneIds.includes(j)))}}function ll(k){bt(),aa={title:`删除功能区「${k.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:k.id,revision:k.revision??0}},Y()}function rl(k){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(k)}function ua(){return{session:i,hasFullSpatialInventory:ie(q==="building"||q==="floor"?gt:void 0,O.level==="all-projects"?void 0:nt),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:d,tree:Z,activeNav:v,projectDrill:q,activeProjectId:nt,activeBuildingId:gt,activeFloorId:Je,floorDevices:v==="device_list"&&O.level!=="floor"?[...Ie.values()].flat():we,buildingDevicesByFloor:Ie,floorDeviceLoadState:F,floorGateReadErrors:P,lightMarkers:he,meshRoles:Ae,edgeSync:A,edgeSyncByFloor:X,deviceParams:Q,groups:B,floorDocs:L,connections:ce,unreadConnectionProjects:il(),buildingDeliveries:oe,deliverySnapshotMetaMap:Pe,floorCurrentSignatures:it,planChangeAlerts:Ke,floorFttRecords:at,deferredFloorIds:I,floorListFilter:_a,floorListSearch:zt,l2MoreOpen:xt,batchAreaOpen:Ta,batchAreaIncludeBelow:Va,batchAreaIncludeRoof:on,floorDetailTab:Ea,editingZoneId:ae,canvasBrush:Ce,canvasSearch:be,canvasNotice:ve,deviceFilter:re,hudPoolOpen:y,drawerOpen:E,drawerTab:V,selectedId:ne,bindingDraft:ue,bindingDraftVersion:ne?Be.get(ne)?.version:void 0,editingDeviceMeta:Ve,placingMode:ot,zoom:ut,panX:st,panY:Se,listSearch:kt,inventoryView:rt,groupSearch:et,selectedGroupId:jt,listStatusFilter:Ut,listCategoryFilter:Ra,topoMode:Vo,meshFindings:Ws,connViewMode:Zo,connSearch:sn,connStatusFilter:yn,expandedConnId:wa,selectedTopoConnId:wa,viewScope:O,connMenuOpenId:fa,copiedEndpointId:Vs,connMoreOpen:ha,acceptanceFilter:tl,progressView:yo,batchFttResult:ga,modalError:Ot,returnTrail:Kt,showNewProjectModal:$n,registration:wn,organizationName:n,showEditProjectModal:Un,editingProject:Et.project,showNewBuildingModal:Go,bldFormDraft:Za,editingBuildingId:za,showNewFloorModal:Ko,floorFormDraft:Zs,showBatchModal:Sn,batchDropActive:$o,pendingBatchUploads:Sa,batchBusy:xn,batchCompleted:wo,copyZoneSourceFloorId:xo,copyTargetFloorIds:Ga,showNewDevModal:Yo,groupModal:Yt,connModal:ko,connFormDraft:Wn,showFreezeModal:kn,freezeNoteDraft:Ks,writingSnapshot:Jo.has(Io),freezeTargetFloorId:Io,snapshotDetailModal:Tt,snapshotRejectOpen:Zn,snapshotRejectReason:jo,planSwapReviewFloorId:Qo,confirmDialog:aa,lightboxPlan:Ka,sortedBuildingFloors:La,getZoneLabel:Xs}}const cl=new Map;let ls;const $c=bp(e);function wc(k){const j=Et;if(j.deletion&&(Kn(),k.querySelector("[data-retry-object-inventory]").onclick=()=>{rs()}),wn&&k.matches("[data-create-project],[data-save-project]")){Nn=new AbortController;const Ue=()=>j===Et&&!Ft&&e.isConnected,lt=()=>Ue()&&!j.saving&&(i.scope.canEditDeployment||!!j.project&&!!i.scope.projectProfileWriteIds?.includes(j.project.id)),Ye=j.project;if(k.matches("[data-save-project]")&&(!Ye||k.dataset.saveProject!==Ye.id))return;up(k,wn,!i.scope.canEditDeployment&&Ye&&i.scope.projectProfileWriteIds?.includes(Ye.id)?void 0:t.projectMap,Ye?{kind:"edit",project:Ye,save:async $t=>{if(!lt()||!t.updateProject||!i.scope.allowedProjectIds.includes(Ye.id))throw Error("当前账号无法修改此项目。");j.saving=!0;try{await t.updateProject(Ye.id,$t)}finally{j.saving=!1,Ue()&&Kn()}if(Ue()){bt(),It=`已保存项目「${$t.name??Ye.name}」信息。`;try{await Zt(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",Y()}}}}:{kind:"create",save:async $t=>{if(!lt()||!t.createProject)throw Error("当前账号无法创建项目。");j.saving=!0;let wt;try{wt=await t.createProject($t)}finally{j.saving=!1}Ue()&&(bt(),await os(wt))}},Nn.signal);return}const ke=k.matches("[data-create-bld]"),G=j.building,Oe=()=>i.scope.canEditDeployment&&(ke?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(k.dataset.createBld??""):!!t.updateBuilding&&!!G&&i.scope.allowedBuildingIds.includes(G.id));Nn=new AbortController,Nr(k,Nn.signal),ke&&yp(k);const pt=()=>{const Ue=k.querySelector('button[type="submit"]'),lt=Tp(k,Za?.imageUrl);Za=lt;const Ye=!ke&&G?Jl(lt,G):null,$t=ke?!!lt.name.trim()&&Ts(lt).ok:!!Ye&&Object.keys(Ye).length>0,wt=k.querySelector("[data-plan-impact]"),He=Ye&&G?Fc(G,Ye,Z.floors,ie(G.id)):"";wt&&(wt.textContent=He,wt.hidden=!He),Ue.disabled=!Oe()||j.saving||j.readingImage||!$t||!!He||k.matches(":invalid")};k.addEventListener("input",pt),k.addEventListener("change",pt),pt(),j.saving&&mt();function mt(){k.setAttribute("aria-busy","true"),k.querySelectorAll("input,button,select,textarea").forEach(Ue=>{Ue.disabled=!0})}const Qe=k.querySelector("[data-object-image]");k.querySelector("[data-remove-photo]").onclick=()=>{!Oe()||j.saving||(j.imageSequence++,j.readingImage=!1,Za&&(Za.imageUrl=void 0),Y(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},Or(k,()=>!Oe()||j.saving,async Ue=>{if(!Ue||!Oe()||j.saving)return;const lt=++j.imageSequence;j.readingImage=!0,Qe.value="",Qe.focus({preventScroll:!0}),Ot="",k.querySelector("[data-object-error]").textContent="",pt();try{if(!["image/jpeg","image/png","image/webp"].includes(Ue.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const Ye=await ks(Ue,1200,.84);if(j!==Et||lt!==j.imageSequence||!e.isConnected)return;Za&&(Za.imageUrl=Ye)}catch(Ye){if(j!==Et||lt!==j.imageSequence)return;Ot=da(Ye)}finally{j===Et&&lt===j.imageSequence&&e.isConnected&&(j.readingImage=!1,Y())}}),k.addEventListener("submit",async Ue=>{if(Ue.preventDefault(),j!==Et||j.saving||j.readingImage||!Oe()||(pt(),k.querySelector('button[type="submit"]').disabled||!k.reportValidity()))return;const lt=Za;j.saving=!0,mt();let Ye,$t;try{if(lt&&ke){const wt=Ts(lt);if(!wt.ok||!lt.floorMode)throw new Error("请检查楼层范围。");const He={projectId:k.dataset.createBld,name:lt.name.trim(),managedFloorMode:lt.floorMode,aboveFloors:wt.aboveFloors,belowFloors:wt.belowFloors,hasRoof:wt.hasRoof,areaSqm:lt.area?Number(lt.area):null,imageUrl:lt.imageUrl,floors:wt.floors.map(Gt=>({...Gt,areaSqm:Gt.kind==="above"&&lt.stdFloorArea?Number(lt.stdFloorArea):null}))},ct=JSON.stringify(He);j.createRequest?.key!==ct&&(j.createRequest={key:ct,id:crypto.randomUUID()});const We=await t.createBuildingWithFloors({...He,requestId:j.createRequest.id});if(j!==Et||!e.isConnected)return;as(),gt=We.building.id;const At=We.floors.length===1?We.floors[0]:void 0;Je=At?.id??"",q=At?"floor":"building",Ea="zones",_a="all",zt="",Ye={selector:"[data-project-location-current]"},$t=At?`已创建「${We.building.name}」，请上传 ${At.name} 底图。`:`已创建「${We.building.name}」及 ${We.floors.length} 个楼层。`}else{const wt=Jl(lt,G);await t.updateBuilding(G.id,wt),$t=`已保存楼宇「${lt.name.trim()}」参数。`}}catch(wt){j===Et&&e.isConnected&&(j.saving=!1,Ot=da(wt),Y());return}if(!(j!==Et||!e.isConnected)){j.saving=!1,bt(),It=$t,Ye&&(Pt=Ye);try{await Zt(void 0,void 0,!0)}catch{na="已保存。页面加载失败，请刷新后继续。",Y()}}})}function Y(){if(As(e,Y)||Re&&J.deferWhileComposing(Y)||Ft||Et.saving&&wn&&e.querySelector("form.reg-form"))return;me?.(),me=void 0,Me?.(),Me=void 0,Ee?.(),Ee=void 0,Xo?.(),Nn?.abort();const k=$c();ls?.(),v!==M&&v.startsWith("device_")&&(qe=!0),M=v,v!=="project_config"&&(g=S=""),Ys(),u.close();const j=ua(),{canEdit:ke}=j,G=i.scope.activeOverrides.find(Dt=>Dt.module==="deployment"&&Dt.status==="active"),Oe=G?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${G.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(G.approvedBy)} ｜ 到期自动收回：${o(G.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(G.reason)}</span>
          </div>
        </div>`:"",pt=eo[v],mt=!!Z.projects.length&&O.level!=="floor"&&["device_marking","device_groups","device_network"].includes(v),Qe=v==="device_marking"&&!mt,Ue=Z.projects.length?ul():"";v==="project_config"&&q!=="overview"&&!Z.buildings.some(Dt=>Dt.id===gt&&Dt.projectId===nt)&&(q="overview");const lt=v==="project_config"&&Ue&&q==="overview",Ye=lt?`<div class="catalog-toolbar">${Ue}${Id(le.get(ra(O))?.mode??"cards")}${ni(ke)}</div>`:Ue,$t=z?.nav===v&&z.key===ra(O),wt=En?.request,He=wt&&Ln(wt)?En:void 0,ct=He?.request.kind==="connection_probe"?[He.request.objectId]:He?.request.deviceIds??[],We=He?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${He.receipt.results.length} / ${ct.length}）</summary>
      ${ct.map(Dt=>{const ba=He.receipt.results.find(ca=>ca.targetId===Dt),ia=we.find(ca=>ca.id===Dt)?.name??ce.find(ca=>ca.id===Dt)?.name??Dt;return`<p>${o(ia)} · ${ba?{queued:"已排队",confirmed:"已确认",failed:"失败"}[ba.status]:"待回读"} ${ba?`<time>${o(ba.recordedAt)}</time> ${o(ba.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",At=(na?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(na)}</span>
           ${ln?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${ln.nav}">${o(ln.label)}</button>`:""}
         </div>`:"")+We,Gt=Hn?{dialogs:mp(j,Hn),evidenceDock:""}:$p(j);if(Ua(e,"deployment",{scrollContext:[v,O,q,nt,gt,Je,rt,Zo,yo],menu:yc(),status:!ke&&!i.scope.projectProfileWriteIds?.includes(nt)?'<span class="pacom-badge pacom-badge--warning">只读</span>':G?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Gt.evidenceDock,dialogs:Gt.dialogs,body:`
          ${W?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(W.name)}」，${o(fe)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${K?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${K?"disabled":""}>返回可访问项目</button></div></section>`:In?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${In.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:$t?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${v==="project_config"?" dep-project-title":""}">${pt.title}</h2>
                  ${Ue}<p role="status">正在读取所选范围…</p></div></section>`:Qe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${pt.title}</h2>
                        ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Le("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                      </div>
                      ${v==="project_config"&&!Z.projects.length?"":`<p class="pacom-unified-subtitle">${pt.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${ni(ke)}
                    </div>
                  </div>
                  ${Ue}
                  ${Oe}
                  ${At}
                  ${Cp(j)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${v==="project_config"?" dep-project-title":""}" ${v==="project_config"?'tabindex="-1" data-project-config-heading':""}>${pt.title}</h2>
                              ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Le("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                            </div>
                            ${v==="project_config"&&!Z.projects.length?"":`<p class="pacom-unified-subtitle">${pt.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${lt?"":ni(ke)}
                          </div>
                        </div>
                  ${Ye}
                  ${Oe}
                  ${It?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(It)}</span></div>`:""}
                  ${At}
                  ${mt?fp(j,te):v==="project_config"?Fp(j,Dt=>$.render(Dt,rl(Dt.id)),Dt=>r.render(oi(Dt)),le.get(ra(O))?.mode):v==="device_list"?qp(j):v==="device_groups"?Ap(j):v==="device_network"?Mp(j):v==="connections"?gp(j):vp(j)}
                </div>
              </div>`}
      `}),xc(),k(),Pt&&!$t&&!g){const{selector:Dt,scrollTop:ba}=Pt;Pt=void 0;const ia=e.querySelector("#deployment-content");ia&&ba!==void 0&&(ia.scrollTop=ba),([...e.querySelectorAll(Dt)].find(ri=>ri.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:ba!==void 0})}g&&gl()}function si(k,j){const ke=k==="project"?!!t.deleteProject:!!t.deleteBuilding;Et.deletion=Yl(k,j,xe,i.scope,ke,Ie,F)}function Kn(){const k=e.querySelector(".dep-object-danger"),j=Et.deleteIssue??Et.deletion?.status();if(!k||!j)return;const ke=k.querySelector("[data-delete-reason]"),G=k.querySelector("[data-retry-object-inventory]"),Oe=k.querySelector("[data-delete-proj], [data-delete-building]");G===document.activeElement&&j.state!=="retry"&&ke.focus({preventScroll:!0}),G.hidden=j.state!=="retry",G.disabled=Et.saving,Oe.disabled=Et.saving||j.state!=="ready",ke.textContent=j.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function rs(){const k=Et;if(!k.deletion||k.saving||k.deleteIssue&&k.deleteIssue.state!=="retry")return;const j=()=>Et===k&&e.isConnected;if(k.deleteIssue){const{kind:G,id:Oe}=k.deletion;k.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Kn();try{const[pt,mt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!j())return;if(!pt)throw new Error("无权继续删除，请重新登录。");k.deletion=Yl(G,Oe,mt,pt.scope,!0,new Map,{}),k.deleteIssue=void 0}catch(pt){j()&&dl(k,pt);return}}const ke=k.deletion.readMissing(G=>t.getFloorDevices(G),j);Kn(),await ke,j()&&Kn()}function dl(k,j){const{status:ke,detail:G}=Ia(j);k.deleteIssue={state:ke==="forbidden"?"blocked":"retry",reason:G||"删除未获确认，请重新核查。"},Kn()}function cs(k,j){const ke=Et.deletion;if(!i.scope.canEditDeployment||!ke||ke.id!==j||ke.kind!==k)return"无法核实该对象的删除权限。";const G=Et.deleteIssue??ke.status();return G.state==="ready"?"":G.reason}async function Sc(k){if(Et.saving)return;const j=Et,ke=k.kind==="delete_project"||k.kind==="delete_building";if(ke){j.saving=!0;const G=e.querySelector("[data-confirm-dialog-ok]");G&&(G.disabled=!0)}try{if(k.kind==="delete_project"){const G=Z.projects.find(Qe=>Qe.id===k.projectId);if(!G||!t.deleteProject)throw new Error("当前对象不可删除。");const Oe=cs("project",G.id);if(Oe)throw new Error(Oe);const pt=!!j.catalogOrigin,mt=pt?gi(ua()).findIndex(Qe=>Qe.project.id===G.id):Z.projects.indexOf(G);if(await t.deleteProject(G.id),j!==Et||!e.isConnected)return;j.saving=!1,bt(),q="overview",It=`已删除项目「${G?.name??k.projectId}」。`,await ei({kind:"project",index:mt,fromCatalog:pt})}else if(k.kind==="delete_building"){const G=Z.buildings.find(mt=>mt.id===k.buildingId);if(!G||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Oe=cs("building",G.id);if(Oe)throw new Error(Oe);const pt=Z.buildings.filter(mt=>mt.projectId===G.projectId).indexOf(G);if(await t.deleteBuilding(G.id),j!==Et||!e.isConnected)return;j.saving=!1,bt(),q="overview",It=`已删除楼宇「${G?.name??k.buildingId}」。`,await ei({kind:"building",index:pt})}else if(k.kind==="delete_floor"){const G=Z.floors.find(Ue=>Ue.id===k.floorId),Oe=t.deleteFloor?.bind(t),pt=js(k.floorId,Z,i.scope,!!Oe,Ie.get(k.floorId),F[k.floorId]);if(pt||!Oe)throw new Error(pt||"无法删除楼层。");const mt=await t.getFloorDevices(k.floorId),Qe=js(k.floorId,Z,i.scope,!0,mt,{state:"loaded"});if(Qe)throw new Error(Qe);if(Ft||Je!==k.floorId)return;await Oe(k.floorId),bt(),q="building",It=`已删除楼层「${G?.name??k.floorId}」。`,await Zt()}else if(k.kind==="clear_floor_plan"){const G=Z.floors.find(Oe=>Oe.id===k.floorId);G&&await t.upsertFloor?.({id:G.id,buildingId:G.buildingId,kind:G.kind,level:G.level,name:G.name,areaSqm:G.areaSqm,expectedPlanVersion:G.plan?.planVersion??0,planImageUrl:null}),bt(),It=`已清空「${G?.name??""}」平面底图。`,await Zt()}else if(k.kind==="delete_zone"){const G=Z.zones.find(Oe=>Oe.id===k.zoneId);await t.deleteZone?.(k.zoneId,k.revision),G&&r.removed(G.floorId,G.id),ae===k.zoneId&&(ae=null),Pt={selector:"[data-zone-choice]"},bt(),It=`已删除功能区「${G?.name??""}」。`,await Zt()}else if(k.kind==="delete_doc"){const G=L.find(Oe=>Oe.id===k.docId);await t.deleteFloorDoc?.(k.docId),bt(),It=`已移除工程资料「${G?.name??""}」。`,await _t(),Y()}else if(k.kind==="delete_device"){const G=we.find(Oe=>Oe.id===k.deviceId);await t.deleteDeploymentDevice?.(k.deviceId),ne===k.deviceId&&(ne=null,E=!1,Ve=!1,ue=null),bt(),It=`已删除设备「${G?.name??""}」（关联分组与灯点已同步清理）。`,await Ya(),await _t(),Y()}else if(k.kind==="delete_group"){const G=B.find(Oe=>Oe.id===k.groupId);await t.deleteDeviceGroup?.(k.groupId),bt(),It=`已删除设备分组「${G?.name??""}」。`,await _t(),Y()}else if(k.kind==="delete_connection"){const G=ce.find(Oe=>Oe.id===k.connectionId);await t.deleteConnection?.(k.connectionId),bt(),It=`已删除接入通道「${G?.name??""}」。`,await jn(),Y()}else k.kind==="restart_edge"&&(await t.restartEdgeService?.(k.projectId),bt(),It="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",Y())}catch(G){if(ke&&j===Et&&e.isConnected){j.saving=!1,aa=null,dl(j,G),Y(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(ke)return;bt(),Ct(G),Y()}}let ii="binding";function pl(){if(E=!1,ot=!1,Ve=!1,Y(),!ne)return;const k=CSS.escape(ne);(v==="device_list"?e.querySelector(ii==="binding"?`[data-view-binding="${k}"]`:`[data-object-actions="dep-device-${k}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${k}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function ul(){return J.render({tree:Z,session:i,scope:O,maxGranularity:eo[v].granularity,isOpen:Re,placement:"content",includeProjectSpaces:v==="project_config"})}function ml(k){J.bind(k,{onToggle:()=>{const j=e.querySelector('[data-role="global-space-wrap"]');if(!j)return;Re=!Re;const ke=document.createRange().createContextualFragment(ul()),G=ke.firstElementChild;j.replaceWith(ke),ml(G),G.querySelector(Re?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{Re=!1},onPick:ds,onProjectSpace:async(j,ke)=>{const G=Z.projectSpaces?.find(Oe=>Oe.id===j);G&&((nt!==G.projectId||O.level==="all-projects"||q!=="overview"&&!G.relatedBuildingIds.includes(gt))&&await ds($a({level:"project",projectId:G.projectId})),!Ft&&v==="project_config"&&nt===G.projectId&&Yn(j,ke??"",".pacom-path-trigger"))}})}async function ds(k){Tt&&bt(),g=S="";const j=rn(Z,k,nt);if(v==="project_config"&&ra(O)===ra(j))return;It="",na="",v==="project_config"&&(as(),xt=!1,(j.level!=="floor"||j.floorId!==Je)&&(ae=null),(j.level!=="building"&&j.level!=="floor"||j.buildingId!==gt)&&(_a="all",zt="")),(v==="connections"||v==="acceptance"||j.level==="project"||j.level==="all-projects")&&(qt=j),v==="connections"&&(yn="all",sn="",wa=null,fa=null),v==="project_config"&&j.level==="all-projects"&&nt&&(Pt={selector:ps(nt),scrollTop:Da.get("all")}),O=j,nt=j.level==="all-projects"?"":j.projectId,j.level==="floor"?Ca(j.floorId):(gt=j.level==="building"?j.buildingId:"",Je="",ne=null,E=!1,ot=!1),v==="project_config"&&(q=j.level==="floor"||j.level==="building"?j.level:"overview",Ea="zones"),Kt=null;const ke=z={nav:v,key:ra(j)};Y();try{await Promise.all([Ya(),jn(),_t()])}catch(Oe){!Ft&&z===ke&&v===ke.nav&&ra(O)===ke.key&&Ct(Oe)}if(z!==ke||(z=void 0,Ft||v!==ke.nav||ra(O)!==ke.key))return;const G=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);Y(),G&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function ps(k){const j=CSS.escape(k);return`#catalog-panel [data-drill-building="${j}"], #catalog-panel [data-open-project="${j}"]:not([role]), #catalog-panel [data-pin="${j}"]`}function li(k,j){const ke=Z.projects.find(G=>G.id===k);!ke||!t.updateProject||!d.updateProject||!i.scope.allowedProjectIds.includes(k)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(k)||(bt(),Et.project=ke,Et.catalogOrigin=j,wn=hi(ke),Un=!0,i.scope.canEditDeployment&&si("project",k),Y(),Et.deletion&&rs())}function fl(k,j){const ke=Z.buildings.find(G=>G.id===k&&G.projectId===nt);!ke||!i.scope.canEditDeployment||!i.scope.allowedBuildingIds.includes(k)||!d.updateBuilding||(bt(),za=k,Et.building=ke,Et.catalogOrigin=j,si("building",k),Y(),rs())}function Yn(k,j,ke){const G=location.hash,Oe=!!g;Oe||history.replaceState({...history.state,catalogReturn:{path:G,origin:ke}},""),g=k,S=j,x=ke,gl(),Ys(Oe),g&&!Oe&&location.hash!==G&&history.replaceState({...history.state,catalogProfileParent:G},"")}function gl(){Te?.(),Te=void 0;const k=Z.projects.find(Ye=>Ye.id===nt);let j,ke="";if(k&&v==="project_config")if(g==="project:"+k.id)ke=Md(k,!!t.projectMap,d.updateProject&&(i.scope.canEditDeployment||!!i.scope.projectProfileWriteIds?.includes(k.id)),i.orgName);else if(g.startsWith("building:")){const Ye=Ll(ua(),k).find($t=>g==="building:"+$t.building.id);Ye&&(ke=Fd(Ye.building,k,Ye.floors,Ye.partial,Ye.editable))}else{const Ye=Z.projectSpaces?.find($t=>$t.id===g&&$t.projectId===k.id&&(!gt||q==="overview"||$t.relatedBuildingIds.includes(gt)));Ye&&(!S||Ye.floors.some($t=>$t.id===S))&&(j=Ye,ke=_d(Ye,k,S,Z.buildings)+Vd(Ye,S,bl(k.id,Ye.id,S)))}if(Ee?.(),Ee=void 0,m?.remove(),m=void 0,!ke){g=S="";return}const G=document.createElement("dialog");m=G,G.className="pd-profile",j&&G.classList.add("sp-has-sheet"),G.innerHTML='<button type="button" class="pacom-square-icon-btn pd-close" aria-label="关闭资料">'+Le("x",16)+"</button>"+ke;const Oe=G.querySelector("h2");Oe.id="catalog-profile-title",G.setAttribute("aria-labelledby",Oe.id);let pt=!1;const mt=(Ye=!0)=>{if(pt)return;const $t=history.state?.catalogProfileParent;if(Ye&&typeof $t=="string"&&$t!==location.hash){pt=!0,history.back();return}Ee?.(),Ee=void 0,Te?.(),Te=void 0,g=S="",G.close(),G.remove(),m=void 0;const wt=new URL(window.location.href),He=new URLSearchParams(wt.hash.split("?")[1]);He.delete("space"),He.delete("spaceFloor"),wt.hash="deployment?"+He,history.replaceState(history.state,"",wt),es=wt.hash,([...e.querySelectorAll(x)].find(ct=>ct.getClientRects().length)??e.querySelector(".pacom-path-trigger"))?.focus({preventScroll:!0})};G.addEventListener("cancel",Ye=>{Ye.preventDefault(),mt()}),G.querySelector(".pd-close").onclick=()=>mt();const Qe=G.querySelector("[data-open-edit-proj]");Qe&&k&&(Qe.onclick=()=>{mt(!1),li(k.id)});const Ue=G.querySelector("[data-profile-edit-building]");if(Ue&&(Ue.onclick=()=>{const Ye=g.slice(9);mt(!1),fl(Ye,"[data-building-info]")}),G.addEventListener("click",Ye=>{const $t=Ye.target.closest("[data-show-space]");if($t&&Yn($t.dataset.showSpace,$t.dataset.spaceFloor??"",x),Ye.target===G){const wt=G.getBoundingClientRect();(Ye.clientX<wt.left||Ye.clientX>wt.right||Ye.clientY<wt.top||Ye.clientY>wt.bottom)&&mt()}}),e.append(G),G.showModal(),j&&k){const Ye=j;Te=Gd(G,Ye,S,k,t.projectMap,async $t=>{if(!bl(k.id,Ye.id,S)||!t.changeProjectSpace)throw Error("当前空间不可编辑。");await t.changeProjectSpace(k.id,Ye.id,Ye.revision??0,$t),!Ft&&nt===k.id&&G.isConnected&&await hl(k.id)},$t=>t.getFloorDevices($t))}const lt=G.querySelector("[data-recorded-map]");lt&&k&&t.projectMap&&(Ee=Ud(lt,k,t.projectMap))}function vl(k){const j=k.target?.closest("[data-show-space]");if(!j||j.closest("dialog")||v!=="project_config")return;const ke=j.dataset.showSpace,G=j.dataset.spaceFloor??"",Oe=j.closest(".catalog-map")?".sp-map-plane select":'[data-show-space="'+CSS.escape(ke)+'"]'+(G?'[data-space-floor="'+CSS.escape(G)+'"]':"");Yn(ke,G,Oe)}e.addEventListener("click",vl);function us(k){return!!(t.createProjectSpace&&t.changeProjectSpace&&i.scope.allowedProjectIds.includes(k)&&(i.scope.projectSpaceWriteIds?.includes(k)??i.scope.canEditDeployment))}function bl(k,j,ke){const G=i.scope,Oe=G.editableProjectSpaceIds?.includes(j)??(G.canEditDeployment&&!!G.allowedProjectSpaceIds?.includes(j)),pt=!ke||(G.editableProjectSpaceFloorIds?.includes(ke)??G.allowedFloorIds.includes(ke));return us(k)&&Oe&&pt}async function hl(k){const j=await t.getSession();if(!j||j.userId!==i.userId||j.orgId!==i.orgId)throw Error("当前身份已变更，请重新登录。");const ke=await t.getSpatialTree();Ft||nt!==k||(i=j,xe=ke,Z=Na(ke,j.scope),s?.(j),Y())}function xc(){const k=e.querySelector(".catalog-actions");if(k){const p=Br(k);Me=p.dispose;for(const f of k.querySelectorAll("[data-new-space]"))f.onclick=()=>{const C=Z.projects.find(je=>je.id===nt);if(!C||!us(C.id))return;p.close();const R=k.querySelector("[data-space-create-menu]");Wd(e,C,f.dataset.newSpace,Z.buildings.filter(je=>je.projectId===C.id),async je=>{const Fe=await t.createProjectSpace(C.id,je);await hl(C.id),!Ft&&nt===C.id&&Z.projectSpaces?.some(tt=>tt.id===Fe)&&Yn(Fe,"",'[data-show-space="'+CSS.escape(Fe)+'"]')},R)}}const j=e.querySelector("[data-building-info]");j&&(j.onclick=()=>Yn("building:"+gt,"","[data-building-info]"));const ke=e.querySelector("[data-project-info]");ke&&(ke.onclick=()=>Yn("project:"+nt,"","[data-project-info]"));const G=e.querySelector("[data-object-directory]");if(G){const p=ra(O),f=le.get(p)??{mode:"cards",sort:"default"};le.set(p,f);const C=ua(),R=O.level==="all-projects"?void 0:Z.projects.find(Fe=>Fe.id===nt),je=R?Ll(C,R):gi(C);me=ap(e,G,je,f,t.projectMap,{remember:Ys,open:Fe=>{R&&Z.buildings.some(tt=>tt.id===Fe&&tt.projectId===R.id)?(Pt={selector:"[data-project-location-current]"},ds($a({level:"building",projectId:R.id,buildingId:Fe}))):!R&&Z.projects.some(tt=>tt.id===Fe)&&ds($a({level:"project",projectId:Fe}))},edit:R?fl:li,spaces:R?(Z.projectSpaces??[]).filter(Fe=>Fe.projectId===R.id):void 0,footer:R?Fe=>Bs((Z.projectSpaces??[]).filter(tt=>tt.projectId===R.id),Fe,Z.buildings):void 0,empty:R?`<section class="dep-first-project dep-first-building"><span class="dep-first-icon">${Le("building-2",20)}</span><h3>${C.hasFullSpatialInventory?"尚无楼宇":"暂无可访问的楼宇"}</h3><p>${us(R.id)?"使用上方「创建」添加项目空间。":"请联系机构管理员核对楼宇访问范围。"}</p></section>`:void 0,focusMarker:Pt&&f.mode==="map"?f.selectedId:void 0}),De&&$e?.path===window.location.hash&&typeof $e.origin=="string"&&!g&&(Pt={selector:$e.origin,scrollTop:f.scrollTop}),De&&f.selectedId&&!Pt&&(Pt={selector:ps(f.selectedId),scrollTop:f.scrollTop}),De=!1}const Oe=e.querySelector("[data-return-whole]");Oe&&(Oe.onclick=()=>Ye("building",!0));const pt=e.querySelector(".dep-building-photo");pt&&(pt.open=Pa===gt,pt.ontoggle=()=>{pt.isConnected&&(Pa=pt.open?gt:void 0)}),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{W&&os(W)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{W&&os(W,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",p=>{In&&(p.currentTarget.disabled=!0,ei(In))}),e.querySelectorAll(".dep-action-popover").forEach(p=>{p.addEventListener("toggle",()=>{if(!p.matches(":popover-open"))return;const f=e.querySelector(`[popovertarget="${CSS.escape(p.id)}"]`);if(f){if(!CSS.supports("position-area","bottom span-left")){const C=f.getBoundingClientRect();p.style.left=Math.max(8,Math.min(C.right-p.offsetWidth,innerWidth-p.offsetWidth-8))+"px",p.style.top=(C.bottom+p.offsetHeight+8<innerHeight?C.bottom+4:Math.max(8,C.top-p.offsetHeight-4))+"px"}p.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const mt=gt,Qe=cl.get(mt)??{floorZoom:1,detail:!0};if(cl.set(mt,Qe),ls=Sd(e,Qe),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(En){const p=En.request;Gn(p.kind,p.objectId,p.deviceIds,p.floorId,!0)}}),v==="project_config"&&q==="floor"){const p=Z.floors.find(f=>f.id===Je&&f.buildingId===gt);p&&$.bind(e,p,rl(p.id),async f=>{if(!t.saveFloorManagementBoundary||f.floorId!==Je||v!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const C=await t.saveFloorManagementBoundary(f);return Z={...Z,floors:Z.floors.map(R=>R.id===C.id?C:R)},v==="project_config"&&q==="floor"&&Je===C.id&&Y(),C}),p&&r.bind(e,oi(p),{save:f=>{if(!t.upsertZone||v!=="project_config"||q!=="floor"||Je!==f.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(f)},saved:f=>{Z={...Z,zones:Z.zones.some(C=>C.id===f.id)?Z.zones.map(C=>C.id===f.id?f:C):[...Z.zones,f]},v==="project_config"&&q==="floor"&&Je===f.floorId&&(Jt(`已保存「${f.name}」的功能区轮廓。`),Y(),e.querySelector("[data-zone-choice]")?.focus())},remove:ll,reload:Zt})}ml(e);const Ue=e.querySelector("[data-device-disclosure]");function lt(p){qe=p,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(v.startsWith("device_")&&!p));const f=e.querySelector("#dep-device-children");f&&(f.hidden=!p),Ue?.setAttribute("aria-expanded",String(p)),Ue?.setAttribute("aria-label",p?"收起设备部署子菜单":"展开设备部署子菜单")}Ue?.addEventListener("click",()=>lt(!qe)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{lt(!0);const p=v.startsWith("device_")?v:"device_marking",f=e.querySelector(`.pacom-unified-rail [data-dep-nav="${p}"]`);p===v?f?.focus():f?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",p=>{bt(),Hn=p.currentTarget.dataset.pickTarget==="group"?"group":"device",Y()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async p=>{p.preventDefault();const f=Hn,C=String(new FormData(p.currentTarget).get("target")??"");if(!f||!i.scope.canEditDeployment||!_n(ua()).some(je=>je.id===C))return;const R=O;bt(),Ca(C),Kt={nav:v,label:eo[v].title,scope:R,floorId:C},await _t(),Y(),e.querySelector(f==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(p=>{p.onclick=async()=>{const f=p.dataset.deployFloor,C=O;Z.floors.some(R=>R.id===f)&&(Ca(f),Kt={nav:v,label:"楼层列表",scope:C,floorId:f},await _t(),Y(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(p=>{p.addEventListener("click",async()=>{const f=p.dataset.depNav??"project_config",C=!!p.closest(".pacom-unified-rail"),R=f==="connections"&&C;if(!(v===f&&C&&!R)){if(R&&(qt=O,yn=io(ce,O,i.scope).some(_s)?"attention":"all",sn="",wa=null),f.startsWith("device_")&&(qe=!0),as(),Tt&&bt(),v=f,E=!1,ot=!1,ha=!1,fa=null,xt=!1,Kt=null,It="",ve="",na="",ln=null,f==="project_config"){nl(sa),await Zt();return}if((f==="acceptance"||f==="connections")&&(O.level==="all-projects"?qt=O:(qt.level==="all-projects"||qt.projectId!==nt)&&(qt=rn(Z,void 0,nt)),O=qt),O.level==="floor"?Ca(O.floorId):(Je="",gt=O.level==="building"?O.buildingId:"",ne=null),Js(),await Promise.all([Ya(),jn()]),await _t(),Y(),C){const je=R&&yn==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${f}"]`;e.querySelector(je)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Kt)return;const{nav:p,projectOrigin:f,scope:C,deviceId:R,floorId:je}=Kt;if(C&&(O=rn(Z,C,nt),(p==="connections"||p==="acceptance")&&(qt=O),Je=O.level==="floor"?O.floorId:"",gt=O.level==="floor"||O.level==="building"?O.buildingId:"",O.level!=="all-projects"&&(nt=O.projectId),E=!1,ne=null),Kt=null,v=p,It="",ve="",na="",p==="project_config"){nl(f),await Zt();return}await Ya(),p==="connections"&&await jn(),await _t(),Y(),je&&e.querySelector(`[data-deploy-floor="${CSS.escape(je)}"], [data-matrix-floor="${CSS.escape(je)}"]`)?.focus(),R&&e.querySelector(`[data-open-scoped-device="${CSS.escape(R)}"], [data-topo-jump="${CSS.escape(R)}"], [data-matrix-device="${CSS.escape(R)}"]`)?.focus(),ne&&e.querySelector(`[data-topo-jump="${CSS.escape(ne)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{ve="",Y()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",p=>{p.stopPropagation(),xt=!xt,Y()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{xt=!1,Ta=!Ta,Y()}),e.querySelectorAll("[data-batch-area-opt]").forEach(p=>{p.addEventListener("change",()=>{p.dataset.batchAreaOpt==="below"&&(Va=p.checked),p.dataset.batchAreaOpt==="roof"&&(on=p.checked),Y()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{Ta=!1,Y()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async p=>{p.preventDefault();const f=p.currentTarget,C=f.dataset.applyBatchArea,R=Number(new FormData(f).get("batchStdArea")??0);if(!Number.isFinite(R)||R<=0)return;const je=La(C).filter(Fe=>Fe.areaSqm?!1:Fe.kind==="above"?!0:Fe.kind==="below"?Va:Fe.kind==="roof"?on:!1);if(je.length===0){Ct("当前勾选范围内没有空缺面积的楼层。"),Y();return}try{for(const Fe of je)await t.upsertFloor?.({id:Fe.id,buildingId:Fe.buildingId,kind:Fe.kind,level:Fe.level,name:Fe.name,areaSqm:R});Ta=!1,Jt(`已为 ${je.length} 个楼层（${je.map(Fe=>Fe.name).slice(0,4).join("、")}${je.length>4?" 等":""}）批量填入面积 ${R} m²。`),await Zt()}catch(Fe){Ct(Fe),Y()}});function Ye(p,f=!1){f?(Pa=gt,Pt={selector:".dep-building-photo summary",scrollTop:0}):(Pa=void 0,Pt=p==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(Je)}"]`,scrollTop:Da.get(gt)}:{selector:ps(gt),scrollTop:Da.get(nt)}),q=p,Js(),ae=null,xt=!1,It="",na="",ln=null,Y()}e.querySelectorAll("[data-proj-drill]").forEach(p=>{p.onclick=()=>Ye(p.dataset.projDrill??"overview")});const $t=async p=>{Z.floors.some(f=>f.id===p&&f.buildingId===gt)&&(as(),Ca(p),q="floor",Pt={selector:"[data-rail-pick][aria-pressed=true]"},await _t(),Y())};e.querySelectorAll("[data-drill-floor]").forEach(p=>{p.addEventListener("click",f=>{if(f.target?.closest("button, label, input, [data-stop-row]"))return;const C=p.dataset.drillFloor;C&&$t(C)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(p=>{p.addEventListener("click",f=>{f.stopPropagation();const C=p.dataset.drillFloorBtn;C&&$t(C).then(()=>{p.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(p=>{p.addEventListener("click",()=>{_a=p.dataset.floorListFilter??"all",Y()})}),en(e.querySelector("[data-floor-list-search]"),p=>{zt=p.currentTarget.value,Y();const f=e.querySelector("[data-floor-list-search]");f&&(f.focus(),f.setSelectionRange(zt.length,zt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(p=>{p.addEventListener("click",()=>{Ea=p.dataset.floorDetailTab??"zones",Y()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(p=>{p.addEventListener("click",async f=>{f.stopPropagation();const C=p.dataset.jumpFloorMarking,R=Z.floors.find(je=>je.id===C&&je.buildingId===gt);R&&(Kt={nav:"project_config",label:`${R.name} 配置`,projectOrigin:{level:"floor",projectId:nt,buildingId:gt,floorId:R.id}},Ca(R.id),v="device_marking",await _t(),Y())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async p=>{const f=p.currentTarget.dataset.jumpFloorConfig;f&&Ca(f),v="project_config",q=f?"floor":"overview",Kt=null,await _t(),Y()}),e.querySelectorAll("dialog").forEach(p=>{p.addEventListener("cancel",f=>{f.target===p&&(f.preventDefault(),!Et.saving&&(Ka?Ka=null:ts(),Y()))})}),e.querySelectorAll("[data-close-modals]").forEach(p=>{p.addEventListener("click",()=>{Et.saving||(ts(),Y())})}),e.querySelectorAll("[data-modal-scrim]").forEach(p=>{p.addEventListener("click",f=>{f.target===p&&!Et.saving&&(ts(),Y())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{aa&&Sc(aa.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(p=>{p.addEventListener("click",()=>{bt(),$n=!0,wn=hi(),p.focus({preventScroll:!0}),Y()})});const wt=nt;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{nt===wt&&li(wt)}),e.querySelectorAll("[data-open-new-bld]").forEach(p=>{p.addEventListener("click",()=>{nt!==wt||!i.scope.canEditDeployment||!d.createBuilding||!Z.projects.some(f=>f.id===wt)||(bt(),Go=!0,Y())})}),e.querySelectorAll("[data-edit-building]").forEach(p=>{p.addEventListener("click",f=>{f.stopPropagation(),xt=!1,bt(),za=p.dataset.editBuilding??null,Et.building=Z.buildings.find(C=>C.id===za),za&&si("building",za),p.focus({preventScroll:!0}),Y(),rs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{bt(),Ko=!0,Y()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{bt(),xt=!1,Sn=!0,Y()}),e.querySelectorAll("[data-open-new-dev]").forEach(p=>{p.addEventListener("click",()=>{bt(),Yo=!0,Y()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{bt(),Yt={mode:"create",track:"mesh_auto",draftName:"",draftType:Ti.mesh_auto[0],draftMemberIds:[]},Y()}),e.querySelectorAll("[data-edit-group]").forEach(p=>{p.addEventListener("click",()=>{const f=B.find(C=>C.id===p.dataset.editGroup);f&&(bt(),Yt={mode:"edit",groupId:f.id,track:f.track,draftName:f.name,draftType:f.groupType,draftMemberIds:[...f.deviceIds]},Y())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",p=>{Yt&&(Yt.draftName=p.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",p=>{Yt&&(Yt.draftType=p.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(p=>{p.addEventListener("change",()=>{if(!Yt)return;const f=new Set(Yt.draftMemberIds);p.checked?f.add(p.value):f.delete(p.value),Yt.draftMemberIds=Array.from(f),Ot="",Y()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",p=>{if(!Yt)return;const f=p.currentTarget.value??"mesh_auto",C=Ti[f],R=C.includes(Yt.draftType)?Yt.draftType:C[0],je=new Set((f==="mesh_auto"?we.filter(bn):we).map(Fe=>Fe.id));Yt={...Yt,track:f,draftType:R,draftMemberIds:Yt.draftMemberIds.filter(Fe=>je.has(Fe))},Y()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{bt(),ha=!1,fa=null,ko={mode:"create"};const p=O;Wn={projectId:p.level==="all-projects"?"":p.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:p.level==="building"||p.level==="floor"?p.buildingId:"",floorId:p.level==="floor"?p.floorId:""},Y()}),e.querySelectorAll("[data-edit-conn]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.editConn;f&&(bt(),fa=null,ko={mode:"edit",connectionId:f},Y())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.openFreezeFloor??"";bt(),Io=f||Je,kn=!0,Y()})});const He=e.querySelector("form.dep-object-form");He&&wc(He),e.querySelector("[data-delete-proj]")?.addEventListener("click",p=>{const f=p.currentTarget.dataset.deleteProj,C=Z.projects.find(R=>R.id===f);!f||!C||cs("project",f)||(aa={title:`删除项目「${C.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:f}},Y())}),e.querySelector("[data-delete-building]")?.addEventListener("click",p=>{const f=p.currentTarget.dataset.deleteBuilding,C=Z.buildings.find(R=>R.id===f);!f||!C||cs("building",f)||(aa={title:`删除楼宇「${C.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:f}},Y())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(p=>{p.addEventListener("click",async f=>{f.stopPropagation(),xt=!1;const C=p.dataset.fillMissingFloors;if(C)try{const R=await bc(C);Jt(R>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Zt()}catch(R){Ct(R),Y()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async p=>{p.preventDefault();const f=p.currentTarget,C=f.dataset.createFloor,R=new FormData(f),je=String(R.get("fName")??"").trim().toUpperCase(),Fe=String(R.get("fArea")??"").trim();if(Zs={name:je,area:Fe},!je)return;const tt=to(je)??je;if(La(C).some(ma=>(to(ma.name)??ma.name.toUpperCase())===tt)){Ot=`楼层「${je}」已存在，请使用其他名称。`,Y(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Rt=gs(je),Vt=Rt>=999?"roof":Rt<0?"below":"above",Mt=Rt>=999?99:Rt||1;try{const ma=await t.upsertFloor?.({buildingId:C,kind:Vt,level:Mt,name:je,areaSqm:Fe?Number(Fe):null});bt(),ma&&(Je=ma.id),It=`已新增楼层「${je}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Zt()}catch(ma){Ot=da(ma),Y()}});const ct=e.querySelector("[data-save-floor]");if(ct&&d.spatial&&i.scope.canEditDeployment){const p=ct.dataset.saveFloor,f=ct.elements.namedItem("fName"),C=ct.elements.namedItem("fArea"),R=l.get(p);R&&(f.value=R.name,C.value=R.area),ct.addEventListener("input",()=>{l.set(p,{name:f.value,area:C.value})})}ct?.addEventListener("submit",async p=>{p.preventDefault();const f=p.currentTarget,C=f.dataset.saveFloor,R=Z.floors.find(la=>la.id===C);if(!R||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(C))return;const je=l.get(C),Fe=new FormData(f),tt=String(Fe.get("fName")??"").trim()||R.name,Lt=String(Fe.get("fArea")??"").trim(),Rt=to(tt)??tt.toUpperCase();if(La(R.buildingId).some(la=>la.id!==R.id&&(to(la.name)??la.name.toUpperCase())===Rt)){na=`楼层「${tt}」已存在，请避免重复命名。`,Y();return}const Mt=gs(tt),ma=Mt>=999?"roof":Mt<0?"below":"above",Xn=Mt>=999?99:Mt||R.level;try{await t.upsertFloor({id:R.id,buildingId:R.buildingId,kind:ma,level:Xn,name:tt,areaSqm:Lt?Number(Lt):null}),l.get(C)===je&&l.delete(C),It=`已保存楼层「${tt}」属性。`,await Zt()}catch(la){Ct(la),Y()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",p=>{const f=p.currentTarget.dataset.deleteFloor,C=Z.floors.find(je=>je.id===f);if(!f||!C)return;const R=js(f,Z,i.scope,!!t.deleteFloor,Ie.get(f),F[f]);if(R){Ct(R),Y();return}bt(),aa={title:`删除楼层「${C.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:f}},Y()});async function We(p,f){const C=Z.floors.find(R=>R.id===p);if(C)try{const R=await ks(f,1800,.84);await t.upsertFloor?.({id:C.id,buildingId:C.buildingId,kind:C.kind,level:C.level,name:C.name,areaSqm:C.areaSqm,expectedPlanVersion:C.plan?.planVersion??0,planImageUrl:R}),ga?.floorId===C.id&&(ga=null),Jt(`已更新「${C.name}」平面底图（${f.name}）。`),await Zt()}catch(R){Ct(R),Y()}}e.querySelectorAll("[data-upload-floor]").forEach(p=>{p.addEventListener("change",()=>{const f=p.dataset.uploadFloor,C=p.files?.[0];f&&C&&We(f,C)})});const At=e.querySelector("[data-single-floor-drop]");At&&i.scope.canEditDeployment&&d.spatial&&(At.addEventListener("dragover",p=>{p.preventDefault(),At.classList.add("is-drop-active")}),At.addEventListener("dragleave",()=>{At.classList.remove("is-drop-active")}),At.addEventListener("drop",p=>{p.preventDefault(),At.classList.remove("is-drop-active");const f=At.dataset.singleFloorDrop,C=Array.from(p.dataTransfer?.files??[]).find(R=>R.type.startsWith("image/"));f&&C&&We(f,C)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",p=>{const f=p.currentTarget.dataset.clearFloorPlan,C=Z.floors.find(R=>R.id===f);!f||!C||(bt(),aa={title:`清空「${C.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:f}},Y())}),e.querySelectorAll("[data-open-lightbox]").forEach(p=>{p.addEventListener("click",f=>{f.stopPropagation();const C=p.dataset.lbTitle??"平面底图预览",R=p.dataset.lbSrc??"";R&&(Ka={title:C,imageUrl:R},Y())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ka=null,Y()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",p=>{p.target===p.currentTarget&&(Ka=null,Y())});function Gt(p,f){if(!p||f.length===0)return;const C=La(p),R=new Map;C.forEach(je=>{const Fe=to(je.name)??je.name.toUpperCase();R.set(Fe,R.has(Fe)?null:je)}),!xn&&(Sa.push(...f.map(je=>{const Fe=to(je.name),tt=Fe?R.get(Fe):void 0;return{id:crypto.randomUUID(),file:je,matchedFloorId:tt?.id??null,error:je.type&&!je.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Ot="",Sn=!0,Y())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",p=>{const f=p.currentTarget;Gt(f.dataset.batchUploadFloors??"",Array.from(f.files??[]))});const Dt=e.querySelector("[data-batch-dropzone]");Dt&&i.scope.canEditDeployment&&d.spatial&&(Dt.addEventListener("dragover",p=>{p.preventDefault(),$o||($o=!0,Dt.style.borderColor="var(--pacom-accent-solid)",Dt.style.background="var(--pacom-accent-soft)")}),Dt.addEventListener("dragleave",()=>{$o=!1,Dt.style.borderColor="",Dt.style.background=""}),Dt.addEventListener("drop",p=>{p.preventDefault(),$o=!1;const f=Array.from(p.dataTransfer?.files??[]);Gt(Dt.dataset.batchDropzone??"",f)})),e.querySelectorAll("[data-batch-override-floor]").forEach(p=>{p.addEventListener("change",()=>{const f=Sa.find(C=>C.id===p.dataset.batchOverrideFloor);f&&(f.matchedFloorId=p.value||null,Y())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{Sa=[],Y()}),e.querySelectorAll("[data-remove-batch-file]").forEach(p=>{p.onclick=()=>{xn||(Sa=Sa.filter(f=>f.id!==p.dataset.removeBatchFile),Y())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(xn||!i.scope.canEditDeployment||!t.upsertFloor)return;const p=La(gt);if(!xr(Sa,p).ready){Ot="请逐张选择不同的目标楼层，或移除不需要的文件。",Y();return}const f=[...Sa];xn=!0,Ot="",Y();for(const C of f){const R=p.find(je=>je.id===C.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(R.id))throw new Error("当前账号无法更换该楼层图纸");const je=await ks(C.file,1800,.84);await t.upsertFloor({id:R.id,buildingId:R.buildingId,kind:R.kind,level:R.level,name:R.name,areaSqm:R.areaSqm,expectedPlanVersion:R.plan?.planVersion??0,planImageUrl:je}),Sa=Sa.filter(Fe=>Fe.id!==C.id),wo.push(`${C.file.name} → ${R.name}`),ga?.floorId===R.id&&(ga=null)}catch(je){C.error=da(je)}}xn=!1,Sa.length?Ot="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(It=`已导入 ${wo.length} 张底图：${wo.join("、")}。`,bt()),await Zt(),Sn||al()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(p=>{p.addEventListener("click",async()=>{const f=Dr.find(R=>R.key===p.dataset.applyZoneTpl),C=Z.floors.find(R=>R.id===p.dataset.tplFloor);if(!(!f||!C))try{for(const R of f.items)await t.upsertZone?.({floorId:C.id,name:`${C.name} ${R.suffix}`,category:R.category});It=`已按「${f.label}」模板为 ${C.name} 创建 ${f.items.length} 个功能区。`,await Zt()}catch(R){Ct(R),Y()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async p=>{const f=p.currentTarget,C=f.dataset.attachDoc,R=f.files?.[0],je=Z.floors.find(tt=>tt.id===C);if(!C||!R||!je||!t.attachFloorDoc)return;const Fe=R.size>=1024*1024?`${(R.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(R.size/1024))} KB`;try{if(!R.size||R.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");oc(R.name,R.type);const tt=await Ki(R);if(Ft||Je!==C)return;await t.attachFloorDoc({floorId:C,name:R.name,category:Rd(R.name),boundScope:`${je.name} ｜ 工程资料`,planVersion:je.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Fe,fileUrl:tt,mimeType:R.type||void 0}),It=`已为 ${je.name} 关联文档「${R.name}」。`,await _t(),Y()}catch(tt){Ct(tt),Y()}}),e.querySelectorAll("[data-doc-category]").forEach(p=>{p.addEventListener("change",async()=>{const f=p.dataset.docCategory;if(!(!f||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(f,p.value),It=`已更新资料分类为「${p.value}」。`,await _t(),Y()}catch(C){Ct(C),Y()}})}),e.querySelectorAll("[data-del-doc]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.delDoc,C=L.find(R=>R.id===f);!f||!C||(bt(),aa={title:`移除工程资料「${C.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:f}},Y())})}),e.querySelectorAll("[data-preview-doc]").forEach(p=>{p.addEventListener("click",async()=>{const f=L.find(R=>R.id===p.dataset.previewDoc);if(!f)return;const C=N;try{const R=await sc(t,f);if(Ft||C!==N||Je!==f.floorId||!L.some(je=>je.id===f.id))return;R.type.startsWith("image/")&&!f.name.toLowerCase().endsWith(".dwg")?Ka={title:f.name,imageUrl:R.url}:(ic(f.name,R.blob),It="已下载工程附件「"+f.name+"」。")}catch(R){if(Ft||C!==N)return;Ct(R)}Y()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async p=>{p.preventDefault();const f=p.currentTarget.dataset.addZone,C=new FormData(p.currentTarget),R=String(C.get("zoneName")??"").trim(),je=String(C.get("zoneCat")??"office");if(R)try{await t.upsertZone?.({floorId:f,name:R,category:je}),It=`已添加功能区「${R}」。`,await Zt()}catch(Fe){Ct(Fe),Y()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(p=>{p.addEventListener("click",()=>{const f=Z.floors.find(R=>R.id===Je),C=Z.zones.find(R=>R.id===p.dataset.zoneListDraw&&R.floorId===Je);!f||!C||!oi(f).canWrite(C.id)||(r.open(f,C),Y(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(p=>{p.addEventListener("click",()=>{ae=p.dataset.editZone??null,Y()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{ae=null,Y()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async p=>{p.preventDefault();const f=p.currentTarget,C=new FormData(f),R=String(C.get("zName")??"").trim(),je=String(C.get("zCat")??"office");if(R)try{await t.upsertZone?.({id:f.dataset.saveEditZone,floorId:f.dataset.zoneFloor,name:R,category:je,expectedRevision:Z.zones.find(Fe=>Fe.id===f.dataset.saveEditZone)?.revision??0}),ae=null,It=`已更新功能区「${R}」。`,await Zt()}catch(Fe){Ct(Fe),Y()}}),e.querySelectorAll("[data-del-zone]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.delZone,C=Z.zones.find(R=>R.id===f);C&&ll(C)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.openCopyZones??null;bt(),xo=f,Ga=new Set,Y()})}),e.querySelectorAll("[data-copy-preset]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.copyPreset,C=La(gt).filter(R=>R.id!==xo);f==="empty"?Ga=new Set(C.filter(R=>R.kind==="above"&&Z.zones.filter(je=>je.floorId===R.id).length===0).map(R=>R.id)):f==="above"?Ga=new Set(C.filter(R=>R.kind==="above").map(R=>R.id)):Ga.clear(),Y()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(p=>{p.addEventListener("change",()=>{const f=p.dataset.copyTargetFloor;f&&(p.checked?Ga.add(f):Ga.delete(f),Y())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async p=>{const f=p.currentTarget.dataset.confirmCopyZones,C=Array.from(Ga);if(!(!f||C.length===0))try{const R=await t.copyZonesToFloors?.(f,C)??0;bt(),Ga.clear(),It=`已将当前层功能区复用至 ${C.length} 个目标楼层（共新增 ${R} 个功能区）。`,await Zt()}catch(R){Ct(R),Y()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(p=>{p.addEventListener("click",async()=>{const f=p.dataset.scrubberFloor;f&&(Ca(f),await _t(),Y(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{y=!0,Y(),e.querySelector("[data-dep-canvas-search]")?.focus()});const ba=e.querySelector("[data-dep-canvas-search]");ba?.addEventListener("focus",()=>{y||(y=!0,Y(),e.querySelector("[data-dep-canvas-search]")?.focus())}),en(ba,p=>{be=p.currentTarget.value,y=!0,Y();const f=e.querySelector("[data-dep-canvas-search]");f&&(f.focus(),f.setSelectionRange(be.length,be.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{y=!y,Y()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{y=!1,Y();const p=e.querySelector("[data-compact-search]");(p?.getClientRects().length?p:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(p=>{p.addEventListener("click",()=>{re=p.dataset.devFilter??"all",Y()})}),e.querySelectorAll("[data-brush]").forEach(p=>{p.addEventListener("click",()=>{Ce=p.dataset.brush??"device",Y()})}),e.querySelectorAll("[data-dep-zoom]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.depZoom;f==="in"?ut=Math.min(2.6,Number((ut+.2).toFixed(2))):f==="out"?ut=Math.max(.6,Number((ut-.2).toFixed(2))):(ut=1,st=0,Se=0),is()})});const ia=e.querySelector('[data-role="dep-stage"]');if(ia&&!ot){let p=!1,f=0,C=0,R=0,je=0;ia.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(p=!0,f=tt.clientX,C=tt.clientY,R=st,je=Se,ia.classList.add("is-panning"),ia.setPointerCapture?.(tt.pointerId))}),ia.addEventListener("pointermove",tt=>{p&&(st=R+(tt.clientX-f),Se=je+(tt.clientY-C),is())});const Fe=()=>{p&&(p=!1,ia.classList.remove("is-panning"))};ia.addEventListener("pointerup",Fe),ia.addEventListener("pointercancel",Fe),ia.addEventListener("wheel",tt=>{tt.preventDefault();const Lt=tt.deltaY<0?.12:-.12;ut=Math.max(.6,Math.min(2.6,Number((ut+Lt).toFixed(2)))),is()},{passive:!1}),ia.addEventListener("dblclick",tt=>{tt.target?.closest("button")||(ut=1,st=0,Se=0,is())})}e.querySelectorAll("[data-drag-pin]").forEach(p=>{p.addEventListener("pointerdown",f=>{if(f.button!==0||ot||Ce!=="device"||!i.scope.canEditDeployment)return;const C=e.querySelector('[data-role="deploy-plan"]');if(!C)return;const R=p.dataset.dragPin,je=p.style.left,Fe=p.style.top,tt=f.clientX,Lt=f.clientY;let Rt=!1,Vt=.5,Mt=.5;const ma=xa=>{const qn=Math.hypot(xa.clientX-tt,xa.clientY-Lt);if(!Rt&&qn<5)return;Rt=!0,p.classList.add("is-dragging");const Jn=C.getBoundingClientRect();Vt=Math.max(.02,Math.min(.98,(xa.clientX-Jn.left)/Jn.width)),Mt=Math.max(.02,Math.min(.98,(xa.clientY-Jn.top)/Jn.height)),p.style.left=`${(Vt*100).toFixed(2)}%`,p.style.top=`${(Mt*100).toFixed(2)}%`},Xn=()=>{Xo=void 0,window.removeEventListener("pointermove",ma),window.removeEventListener("pointerup",wl),window.removeEventListener("pointercancel",la),p.classList.remove("is-dragging")},la=()=>{Xn(),p.style.left=je,p.style.top=Fe};Xo=la;const wl=async()=>{if(Xn(),Ft||!Rt)return;H=!0,window.setTimeout(()=>{H=!1},120);const xa=we.find(qn=>qn.id===R);if(xa){if(xa.planPoint&&Math.abs(xa.planPoint.x-Vt)<.001&&Math.abs(xa.planPoint.y-Mt)<.001){p.style.left=je,p.style.top=Fe;return}try{const qn=Z.floors.find(Jn=>Jn.id===Je)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:xa.id,floorId:Je,planVersion:qn,x:Vt,y:Mt,expectedVersion:xa.version}),Jt(`已拖拽微调「${xa.name}」坐标（硬件绑定与物理复核保持不变）。`),await _t(),Y()}catch(qn){p.style.left=je,p.style.top=Fe,Ct(qn),Y()}}};window.addEventListener("pointermove",ma),window.addEventListener("pointerup",wl),window.addEventListener("pointercancel",la)})}),en(e.querySelector("[data-list-search]"),p=>{kt=p.currentTarget.value,Y();const f=e.querySelector("[data-list-search]");f&&(f.focus(),f.setSelectionRange(kt.length,kt.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",p=>{Ut=p.currentTarget.value??"all",Y()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",p=>{Ra=p.currentTarget.value??"all",Y()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{kt="",Ut="all",Ra="all",Y()}),e.querySelectorAll("[data-refresh-dep]").forEach(p=>{p.addEventListener("click",async()=>{await Zt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.createDeploymentDevice)return;const f=new FormData(p.currentTarget),C=String(f.get("devName")??"").trim(),R=String(f.get("devPreset")??"sensor"),je=String(f.get("devZone")??"")||null,Fe=Di.find(tt=>tt.key===R)??Di[0];if(!(!C||!Je))try{const tt=await t.createDeploymentDevice({projectId:nt,buildingId:gt,floorId:Je,logicalZoneId:je,name:C,category:Fe.category,defaultProxy:Fe.defaultProxy,defaultRelay:Fe.defaultRelay});bt(),ne=tt.id,E=!0,V="binding",Ve=!1;const Lt=!!Z.floors.find(Rt=>Rt.id===Je)?.plan;ot=v==="device_marking"&&Lt,!Lt&&v==="device_marking"&&(y=!0),Jt(ot?`已新增「${C}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${C}」（待入网 ｜ 未标记，${Fe.hint}）。`),await _t(),va(we.find(Rt=>Rt.id===tt.id)),Y()}catch(tt){Ot=da(tt),Y()}}),e.querySelectorAll("[data-pick-dev]").forEach(p=>{p.addEventListener("click",f=>{if(f.stopPropagation(),H)return;ne=p.dataset.pickDev??null,E=!0,V="binding",Ve=!1;const C=we.find(R=>R.id===ne);va(C),Y()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(p=>{p.addEventListener("click",f=>{if(f.target?.closest("button"))return;ne=p.dataset.openDevDrawer??null,E=!0,V="binding",Ve=!1;const C=we.find(R=>R.id===ne);va(C),Y()})}),e.querySelectorAll("[data-open-dev-params]").forEach(p=>{p.addEventListener("click",f=>{f.stopPropagation(),ii="more",ne=p.dataset.openDevParams??null,E=!0,V="params",Ve=!1;const C=we.find(R=>R.id===ne);va(C),Y()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(p=>{p.addEventListener("click",async f=>{f.stopPropagation();const C=we.find(R=>R.id===p.dataset.quickVerifyDev);if(!(!C||!C.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:C.id,gatewayId:C.hardwareBinding.gatewayId,protocol:C.hardwareBinding.protocol,networkAddress:C.hardwareBinding.networkAddress,portOrChannel:C.hardwareBinding.portOrChannel,modbusUnitId:C.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:C.version}),It=`已完成「${C.name}」现场物理安装一键复核。`,await _t(),ne===C.id&&va(we.find(R=>R.id===C.id)),Y()}catch(R){Ct(R),Y()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(p=>{p.addEventListener("click",()=>{Ve=!Ve,Y()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.updateDeploymentDevice)return;const f=p.currentTarget,C=f.dataset.saveDevMeta,R=new FormData(f),je=String(R.get("editDevName")??"").trim(),Fe=String(R.get("editDevZone")??"")||null;if(je)try{await t.updateDeploymentDevice(C,{name:je,logicalZoneId:Fe}),Ve=!1,It=`已更新设备基础信息「${je}」。`,await _t(),Y()}catch(tt){Ct(tt),Y()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",p=>{const f=p.currentTarget.dataset.delDev,C=we.find(R=>R.id===f);!f||!C||(bt(),aa={title:`删除设备「${C.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:f}},Y())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",p=>{const f=p.currentTarget.dataset.openPlanSwapReview??Je;bt(),Qo=f,Y()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async p=>{const f=p.currentTarget.dataset.clearPlanAlert;if(!(!f||!t.clearPlanChangeAlert))try{const C=Ke[f];if(!C||f!==Je)return;await t.clearPlanChangeAlert(f,{expectedPlanVersion:C.currentVersion,devices:we.filter(R=>R.floorId===f&&R.planPoint).map(R=>({deviceId:R.id,version:R.version})),lightMarkers:he.filter(R=>R.floorId===f).map(({id:R,x:je,y:Fe})=>({id:R,x:je,y:Fe}))}),await _t(),delete Ke[f],bt(),Jt("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),Y()}catch(C){Ct(C),Y()}}),e.querySelectorAll("[data-drawer-tab]").forEach(p=>{p.addEventListener("click",()=>{V=p.dataset.drawerTab??"binding",Y()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",pl),e.querySelectorAll("[data-toggle-place]").forEach(p=>{p.addEventListener("click",()=>{v!=="device_marking"?(v="device_marking",ot=!0):ot=!ot,Y()})}),e.querySelectorAll("[data-binding-field]").forEach(p=>{const f=()=>{const C=we.find(je=>je.id===ne);if(!C||((!ue||ue.deviceId!==C.id)&&va(C),!ue))return;const R=p.dataset.bindingField;if(R==="protocol"?ue.protocol=p.value:R==="gatewayId"?ue.gatewayId=p.value:R==="networkAddress"?ue.networkAddress=p.value:R==="portOrChannel"?ue.portOrChannel=p.value:R==="modbusUnitId"&&(ue.modbusUnitId=p.value),R==="protocol"){const je=e.querySelector("[data-modbus-unit]");je&&(je.hidden=!p.value.startsWith("modbus_"))}Be.set(C.id,{draft:{...ue},version:Be.get(C.id)?.version??C.version})};p.addEventListener("input",f),p.addEventListener("change",f)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const p=we.find(f=>f.id===ne);p&&((!ue||ue.deviceId!==p.id)&&va(p),ue&&(ue.physicalInstalled=!ue.physicalInstalled,Be.set(p.id,{draft:{...ue},version:Be.get(p.id)?.version??p.version})),Y())}),e.querySelectorAll("[data-ping-dev]").forEach(p=>{p.addEventListener("click",f=>{f.stopPropagation();const C=we.find(R=>R.id===p.dataset.pingDev);C&&Gn("identify",C.id,[C.id],C.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async p=>{if(!t.addLightMarker)return;const f=p.currentTarget.dataset.addLightMarker,C=he.filter(R=>R.deviceId===f).length+1;try{await t.addLightMarker({deviceId:f,floorId:Je,channel:`回路 ${C}`,label:`照明点位 ${C}`,x:Math.min(.86,.35+C*.1),y:.42}),Ce="light_marker",Jt(`已新增「回路 ${C}」可视化灯点。`),await _t(),Y()}catch(R){Ct(R),Y()}}),e.querySelectorAll("[data-del-light-marker]").forEach(p=>{p.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const f=p.dataset.delLightMarker;if(f)try{await t.deleteLightMarker(f),await _t(),Y()}catch(C){Ct(C),Y()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(p=>{p.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const f=p.dataset.meshDev,C=p.dataset.toggleMeshRole,R=Ae[f]??{proxy:!1,relay:!1,meshUuid:Pr(Je)};try{await t.updateMeshRole(f,Je,{[C]:!R[C]}),ga?.floorId===Je&&(ga=null),Jt(`已更新节点 ${C.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await _t(),Y()}catch(je){Ct(je),Y()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async p=>{if(H)return;const f=we.find(Fe=>Fe.id===ne),C=p.currentTarget.getBoundingClientRect(),R=Math.max(.02,Math.min(.98,(p.clientX-C.left)/C.width)),je=Math.max(.02,Math.min(.98,(p.clientY-C.top)/C.height));if(ot&&f){try{const Fe=Z.floors.find(tt=>tt.id===Je)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:f.id,floorId:Je,planVersion:Fe,x:R,y:je,expectedVersion:f.version}),ot=!1,Jt(`已更新「${f.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await _t(),Y()}catch(Fe){Ct(Fe),Y()}return}if(Ce==="light_marker"&&f?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Fe=he.filter(tt=>tt.deviceId===f.id).length+1;try{await t.addLightMarker({deviceId:f.id,floorId:Je,channel:`回路 ${Fe}`,label:`灯点 ${Fe}`,x:Number(R.toFixed(4)),y:Number(je.toFixed(4))}),Jt(`已为「${f.name}」布置「回路 ${Fe}」可视化灯点。`),await _t(),Y()}catch(tt){Ct(tt),Y()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const p=ne;p&&(Be.delete(p),await _t(),va(we.find(f=>f.id===p)),Y(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async p=>{p.preventDefault();const f=we.find(tt=>tt.id===ne);if(!f)return;const C=new FormData(p.currentTarget),R=String(C.get("gatewayId")??"").trim(),je=String(C.get("networkAddress")??"").trim(),Fe=String(C.get("portOrChannel")??"").trim();if(f.category!=="gateway"&&!R){na="请先为本层登记并选择所属上游网关，再保存硬件绑定。",Y();return}if(!je){na="请填写设备网络地址或通信主题后再保存硬件绑定。",Y();return}try{await t.updateDeviceHardwareBinding({deviceId:f.id,gatewayId:f.category==="gateway"?f.id:R,protocol:String(C.get("protocol")),networkAddress:je,portOrChannel:Fe,modbusUnitId:String(C.get("protocol")).startsWith("modbus_")&&C.get("modbusUnitId")?Number(C.get("modbusUnitId")):void 0,physicalInstalled:ue?.deviceId===f.id?ue.physicalInstalled:f.physicalInstalled,expectedVersion:Be.get(f.id)?.version??f.version}),Be.delete(f.id),na="",ga?.floorId===Je&&(ga=null),Jt(`已保存「${f.name}」硬件绑定与物理复核状态。`),await _t(),ne===f.id&&va(we.find(tt=>tt.id===f.id)),Y()}catch(tt){Ct(tt),Y()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await _t(),Y()});const ca=e.querySelector("[data-save-dev-params]");if(ca){const p=ca.dataset.saveDevParams,f=we.find(je=>je.id===p),C=Q.get(p),R=ca.querySelector("[type=submit]");if(f&&C?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const je=t.saveDeviceParams.bind(t);ca.addEventListener("input",()=>{R.disabled=se.has(p)||!Xl(ca,f,C.values)}),ca.addEventListener("submit",async Fe=>{Fe.preventDefault();const tt=Xl(ca,f,C.values);if(!(!tt||se.has(p)||!i.scope.canEditDeployment||Je!==f.floorId||Q.get(p)!==C)){R.disabled=!0,se.add(p);try{if(await je(p,f.floorId,tt,C.signature),Ft||Je!==f.floorId)return;ga?.floorId===f.floorId&&(ga=null),Jt("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await _t()}catch(Lt){!Ft&&Je===f.floorId&&(Q.set(p,{state:"error",message:"参数未确认保存，请重新读取。"+da(Lt)}),Ct(Lt))}finally{se.delete(p),!Ft&&Je===f.floorId&&Y()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const p=we.find(f=>f.id===ne);p&&ol(p)}),e.querySelectorAll("[data-ftt-dev]").forEach(p=>{p.addEventListener("click",f=>{f.stopPropagation();const C=we.find(R=>R.id===p.dataset.fttDev);C&&ol(C)})}),e.querySelectorAll("[data-batch-ftt]").forEach(p=>{p.addEventListener("click",()=>void sl(Je))}),e.querySelectorAll("[data-floor-ftt]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.floorFtt;f&&sl(f)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ga=null,Y()}),e.querySelectorAll("[data-export-inv]").forEach(p=>{p.addEventListener("click",()=>vc())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Yt)return;const p=we.filter(C=>bn(C)&&(C.category==="lighting"||C.category==="sensor")).map(C=>C.id),f=new Set([...Yt.draftMemberIds,...p]);Yt.draftMemberIds=Array.from(f),Ot="",Y()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.upsertDeviceGroup)return;const f=p.currentTarget,C=f.dataset.saveGroup||void 0,R=new FormData(f),je=String(R.get("gName")??"").trim(),Fe=R.get("gTrack")??"mesh_auto",tt=String(R.get("gType")??"灯光联动组"),Lt=Array.from(new Set(R.getAll("gMemberIds").map(Vt=>String(Vt)).filter(Boolean)));if(!je)return;const Rt=Lt.map(Vt=>we.find(Mt=>Mt.id===Vt)).filter(Vt=>!!(Vt&&Vt.category!=="gateway"));if(Fe==="mesh_auto"&&tt.includes("灯")&&!Rt.some(Vt=>Vt.category==="lighting")){Ot="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",Y();return}if(Rt.length===0){Ot="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",Y();return}try{await t.upsertDeviceGroup({id:C,track:Fe,groupType:tt,name:je,floorId:Je,includesAdapter:Fe==="mesh_auto",deviceIds:Lt}),bt(),Jt(`${C?"已更新":"已新建"}${Fe==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${je}」（${Lt.length} 台成员）。`),await _t(),Y()}catch(Vt){Ot=da(Vt),Y()}}),e.querySelectorAll("[data-del-group]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.delGroup,C=B.find(R=>R.id===f);!f||!C||(bt(),aa={title:`删除设备分组「${C.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:f}},Y())})}),e.querySelectorAll("[data-test-group]").forEach(p=>{p.addEventListener("click",()=>{const f=B.find(R=>R.id===p.dataset.testGroup);if(!f)return;const C=we.filter(R=>f.deviceIds.includes(R.id)&&R.category!=="gateway");C.length&&Gn("group_test",f.id,C.map(R=>R.id),Je)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>gc()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{Ws=[],Y()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!Je){Ct("当前未选中可同步的楼层或后端同步接口未就绪。"),Y();return}const p=Je;if(!i.scope.canEditDeployment||!pn(Z,i.scope,p)||ge.has(p))return;const f=X[p]??A;ge.add(p),Y();try{const C=await t.syncEdgeGateway(p);if(Ft)return;X[p]=C;const R=f.dirty||C.version!==f.version;R&&(delete at[p],ga?.floorId===p&&(ga=null)),Je===p&&(A=C,v==="device_network"&&Jt(R?`已同步边缘基线 v${C.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${C.version}。`))}catch(C){!Ft&&Je===p&&Ct(C,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{ge.delete(p),!Ft&&Je===p&&Y()}}),e.querySelectorAll("[data-topo-mode]").forEach(p=>{p.addEventListener("click",()=>{Vo=p.dataset.topoMode??"mesh",Y()})}),e.querySelectorAll("[data-inventory-view]").forEach(p=>{p.onclick=()=>{rt=p.dataset.inventoryView==="topology"?"topology":"list",Y(),e.querySelector(`[data-inventory-view="${rt}"]`)?.focus()}});const ri=e.querySelector("[data-group-search]");en(ri,p=>{et=p.currentTarget.value,Y(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(p=>{p.onclick=()=>{jt=p.dataset.selectGroup??null,Y(),e.querySelector(`[data-select-group="${CSS.escape(jt??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(p=>{p.onclick=()=>{ii="binding",ne=p.dataset.viewBinding??null,E=!0,V="binding",va(we.find(f=>f.id===ne)),Y()}});async function yl(p,f){const C=[...Ie.values()].flat().find(Fe=>Fe.id===p);if(!C||!i.scope.allowedFloorIds.includes(C.floorId))return;const R=O,je=v;v=f,Ca(C.floorId),await _t(),!(Je!==C.floorId||!we.some(Fe=>Fe.id===p))&&(ne=p,E=!0,V="binding",Kt={nav:je,label:eo[je].title,scope:R,deviceId:p},va(C),Y(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(p=>{p.onclick=()=>{yl(p.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(p=>{p.addEventListener("click",()=>{if(O.level!=="floor"){yl(p.dataset.topoJump,"device_marking");return}ne=p.dataset.topoJump??null,E=!0,V="binding",Ve=!1,Kt={nav:v,label:eo[v].title},v="device_marking";const f=we.find(C=>C.id===ne);va(f),Y()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async p=>{p.currentTarget.disabled=!0,await jn(),Y(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",p=>{wa=p.currentTarget.dataset.inspectConnection??null,yn="attention",sn="",Y(),wa&&e.querySelector(`[data-select-topo-conn="${CSS.escape(wa)}"],[data-expand-conn="${CSS.escape(wa)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",p=>{p.stopPropagation(),ha=!ha,fa=null,Y()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(p=>{p.addEventListener("click",f=>{f.stopPropagation();const C=p.dataset.toggleConnRowMenu??null;fa=fa===C?null:C,ha=!1,Y()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(p=>{p.addEventListener("click",()=>{wa=p.dataset.selectTopoConn??null,Y()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(p=>{p.addEventListener("click",async()=>{const f=p.dataset.connJumpDev??null,C=p.dataset.connJumpFloor??"",R=O;C&&Ca(C),ne=f,E=!0,V="binding",Kt={nav:"connections",label:"系统接入",scope:R},v="device_list",await _t(),va(we.find(je=>je.id===f)),Y()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{ha=!1,bt(),aa={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:nt}},Y()}),e.querySelectorAll("[data-conn-view]").forEach(p=>{p.addEventListener("click",()=>{Zo=p.dataset.connView??"list",Y()})}),en(e.querySelector("[data-conn-search]"),p=>{sn=p.currentTarget.value,Y();const f=e.querySelector("[data-conn-search]");f&&(f.focus(),f.setSelectionRange(sn.length,sn.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",p=>{yn=p.currentTarget.value??"all",Y()}),e.querySelector("[data-conn-project]")?.addEventListener("change",p=>{const f=p.currentTarget.value,C=e.querySelector("[data-save-conn]"),R=new FormData(C);Wn={projectId:f,buildingId:"",floorId:"",name:String(R.get("cName")??""),protocol:String(R.get("cProto")??"bacnet_ip"),endpoint:String(R.get("cEndpoint")??"")},Y(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",p=>{const f=p.currentTarget.value,C=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!C)return;if(!f){C.disabled=!0,C.innerHTML='<option value="">全项目不限楼层</option>';return}C.disabled=!1;const R=La(f);C.innerHTML=`<option value="">整栋 / 不限楼层</option>${R.map(je=>`<option value="${o(je.id)}">${o(je.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.upsertConnection)return;const f=p.currentTarget,C=f.dataset.saveConn||void 0,R=new FormData(f),je=String(R.get("cName")??"").trim(),Fe=String(R.get("cProto")??"bacnet_ip"),tt=String(R.get("cEndpoint")??"").trim(),Lt=String(R.get("cBuilding")??"").trim(),Rt=String(R.get("cFloor")??"").trim(),Vt=ce.find(Mt=>Mt.id===C)?.projectId??String(R.get("cProject")??Wn?.projectId??"");if(Wn={projectId:Vt,name:je,buildingId:Lt,floorId:Rt,protocol:Fe,endpoint:tt},!je||!tt||!Z.projects.some(Mt=>Mt.id===Vt)||Lt&&!Z.buildings.some(Mt=>Mt.id===Lt&&Mt.projectId===Vt)||Rt&&!Z.floors.some(Mt=>Mt.id===Rt&&Mt.buildingId===Lt)){Ot="请选择有效的项目和服务范围。",Y();return}try{const Mt=await t.upsertConnection({id:C,projectId:Vt,buildingId:Lt,floorId:Rt,name:je,protocol:Fe,endpoint:tt});bt(),na="";const ma=io([Mt],O,i.scope).length>0;if(It=`已保存通道「${je}」。${xs[Mt.status]?.label??""}`,ma)sn="",yn="all",wa=Mt.id;else{const Xn=[Z.projects.find(la=>la.id===Mt.projectId)?.name,Z.buildings.find(la=>la.id===Mt.buildingId)?.name,Z.floors.find(la=>la.id===Mt.floorId)?.name].filter(Boolean).join(" / ");It+=` · 归属 ${Xn}，超出当前查看范围。`}await jn(),Y(),ma&&e.querySelector(`[data-expand-conn="${CSS.escape(Mt.id)}"],[data-select-topo-conn="${CSS.escape(Mt.id)}"]`)?.focus()}catch(Mt){Ot=da(Mt),Y(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.delConn,C=ce.find(R=>R.id===f);!f||!C||(bt(),fa=null,aa={title:`删除接入通道「${C.name}」`,body:`删除后将停止对端点 ${C.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:f}},Y())})}),e.querySelectorAll("[data-expand-conn]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.expandConn??null;wa=wa===f?null:f,Y()})}),e.querySelectorAll("[data-ping-conn]").forEach(p=>{p.addEventListener("click",()=>{const f=ce.find(C=>C.id===p.dataset.pingConn);f&&Gn("connection_probe",f.id,[],f.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(p=>{p.addEventListener("click",async()=>{const f=p.dataset.endpointVal??"",C=p.dataset.copyEndpoint??null;fa=null;try{await navigator.clipboard.writeText(f),Vs=C,It=`已复制接入端点：${f}`,Y(),window.setTimeout(()=>{Vs=null,Y()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(p=>{p.addEventListener("click",()=>{tl=p.dataset.accFilter??"all",Y()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(p=>{p.addEventListener("click",async()=>{const f=p.dataset.toggleDeferFloor,C=p.dataset.deferNext==="1";if(!(!f||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!pn(Z,i.scope,f)||ye.has(f))){ye.add(f);try{const R=await t.toggleFloorDeferred(f,C);if(Ft)return;if(R.includes(f)!==C)throw new Error("本期范围未确认，请重新读取。");if(C?I.add(f):I.delete(f),delete it[f],await Ya(),Ft)return;const je=Z.floors.find(Fe=>Fe.id===f)?.name??f;It=C?`已将「${je}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${je}」恢复纳入本期交付范围。`,Y()}catch(R){Ct(R),Y()}finally{ye.delete(f)}}})});async function ci(p){const f={batch:p,meta:null};Tt=f,Y();try{if(!pn(Z,i.scope,p.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const C=await t.getDeliverySnapshotMeta(p.id);if(C&&(C.batchId!==p.id||C.floorId!==p.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");f.meta=C??{batchId:p.id,floorId:p.floorId,floorName:Z.floors.find(R=>R.id===p.floorId)?.name??p.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(C){f.error="交付证据读取失败。"+da(C)}!Ft&&Tt===f&&Y()}e.querySelectorAll("[data-open-snapshot]").forEach(p=>{p.onclick=()=>{const f=oe.find(C=>C.id===p.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(C.floorId));f&&(bt(),ci(f))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Tt&&ci(Tt.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const f=p.currentTarget,C=f.dataset.signOffDelivery,R=new FormData(f),je=String(R.get("signRecipient")??"").trim(),Fe=String(R.get("signNote")??"").trim();if(!je){Ot="请填写接收方签收人姓名与部门后再确认签收。",Y();return}if(Vn.has(C))return;const tt=Tt;Vn.add(C);try{const Lt=Tt?.meta;if(!Lt||Lt.batchId!==C||!Lt.configSignature||!Tt||!fn(ua(),Tt.batch,Lt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Rt=await t.signOffDeliveryBatch(C,je,Fe,Lt.configSignature);if(Rt.id!==C||Rt.floorId!==Lt.floorId||Rt.versionTag!==tt?.batch.versionTag||Rt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await Ya(),Ft||Tt!==tt)return;Ot="",Jt(`交付基线 ${Rt.versionTag} 已由「${je}」正式签收交付（状态：已交付）。`),await ci(Rt)}catch(Lt){!Ft&&Tt===tt&&(Ot=da(Lt),Y())}finally{Vn.delete(C)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Zn=!Zn,Ot="",Y(),Zn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Zn=!1,jo="",Ot="",Y()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",p=>{jo=p.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async p=>{if(p.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const f=p.currentTarget,C=f.dataset.confirmRejectDelivery,R=String(new FormData(f).get("rejectReason")??"").trim();if(jo=R,!R){Ot="请填写具体退回整改原因后再确认退回。",Y(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(Vn.has(C))return;const je=Tt;Vn.add(C);try{if(!Tt?.meta||!fn(ua(),Tt.batch,Tt.meta).canSignOff||Tt.batch.id!==C||Tt.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(f.inert)return;f.inert=!0;const Fe=Tt.batch,tt=Tt.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const Lt=await t.rejectDeliveryBatch(C,R,tt);if(Lt.id!==Fe.id||Lt.floorId!==Fe.floorId||Lt.projectId!==Fe.projectId||Lt.versionTag!==Fe.versionTag||Lt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await Ya(),Ft||Tt!==je)return;bt(),Jt(`基线 ${Lt.versionTag} 已退回整改（原因：${R}）。`),Y()}catch(Fe){!Ft&&Tt===je&&(Ot=da(Fe),Y())}finally{Vn.delete(C)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Tt?.meta&&hc(Tt.batch,Tt.meta)}),e.querySelectorAll("[data-progress-view]").forEach(p=>p.onclick=()=>{yo=p.dataset.progressView==="history"?"history":"checks",Y(),e.querySelector(`[data-progress-view="${yo}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(p=>{p.addEventListener("click",async()=>{const f=p.dataset.matrixFloor,C=p.dataset.matrixNav??"device_marking",R=p.dataset.matrixOffline==="1",je=O;bt(),v=C,f&&Ca(f),Kt={nav:"acceptance",label:"配置进度",scope:je,deviceId:p.dataset.matrixDevice,floorId:f},ne=p.dataset.matrixDevice||null,E=!!ne,ne&&(V="binding"),C==="project_config"&&(q=f?"floor":"overview"),C==="device_list"&&R&&(Ut="offline"),await _t(),Y()})});const Cn=e.querySelector("[data-confirm-freeze]");Cn?.querySelector("[name=freezeNote]")?.addEventListener("input",p=>{Ks=p.currentTarget.value});async function $l(p){const f=Cn?.dataset.confirmFreeze;if(!Cn||!f||!i.scope.canEditDeployment||!pn(Z,i.scope,f)||Jo.has(f))return;const C=Gs,R=()=>!Ft&&C===Gs&&kn&&f===Io,je=String(new FormData(Cn).get("freezeNote")??"").trim();Jo.add(f),Cn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Fe=>{Fe.disabled=!0});try{let Fe;if(p){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Fe=await t.saveDeliveryStageSnapshot(f,je||"阶段性施工留档")}else{const tt=it[f];if(!tt||!mo(ua(),f).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Fe=await t.freezeDeliveryBatch(f,je||"全层自检通过，正式交付冻结",tt)}if(Ft)return;R()&&(bt(),Jt(p?`已保存阶段留档 ${Fe.versionTag}（已核验 ${Fe.verifiedCount}/${Fe.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Fe.versionTag}（核验 ${Fe.verifiedCount}/${Fe.deviceCount}），可在下方记录中执行「去签收」。`)),v==="acceptance"&&!kn&&await Ya()}catch(Fe){R()&&(Ot=da(Fe))}finally{Jo.delete(f),!Ft&&(!kn||Io===f)&&Y()}}Cn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{$l(!0)}),Cn?.addEventListener("submit",p=>{p.preventDefault(),$l(!1)})}return W?await os(W):await Zt(),document.addEventListener("keydown",ti),document.addEventListener("click",ss),ta&&(na="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",Y()),()=>{Ft=!0,e.removeEventListener("click",vl),Me?.(),Te?.(),m?.remove(),me?.(),me=void 0,Ee?.(),N+=1,ns+=1,Qs+=1,document.removeEventListener("keydown",ti),document.removeEventListener("click",ss),Et=$i(),Nn?.abort(),Xo?.(),ls?.(),u.destroy()}}const tr="pacom.web.home.list-width",ar=400,oo=320,Vp=12;function Zp(){let e=ar;try{const a=oa.persistent.getItem(tr),n=Number(a);Number.isFinite(n)&&n>=oo&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=ar,d=e;const u=c=>{d=Math.max(oo,Math.min(i,Math.round(c))),n.style.setProperty("--home-list-width",d+"px"),s.setAttribute("aria-valuenow",String(d)),s.setAttribute("aria-valuetext",d+" 像素")},$=()=>{const c=n.clientWidth;i=Math.max(oo,Math.floor(Math.min(c*.7,c-oo-Vp))),s.setAttribute("aria-valuemin",String(oo)),s.setAttribute("aria-valuemax",String(i)),u(l?d:e)};function r(){e=d;try{oa.persistent.setItem(tr,String(e))}catch{}}$(),t=new ResizeObserver($),t.observe(n),s.addEventListener("pointerdown",c=>{c.button!==0||!c.isPrimary||(l={id:c.pointerId,initial:d,offset:c.clientX-n.getBoundingClientRect().left-d},s.setPointerCapture(c.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",c=>{c.pointerId===l?.id&&u(c.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",c=>{c.pointerId===l?.id&&(u(c.clientX-n.getBoundingClientRect().left-l.offset),d!==l.initial&&r(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),u(e)}),s.addEventListener("keydown",c=>{if(c.altKey||c.ctrlKey||c.metaKey)return;const b=c.shiftKey?32:16,w={ArrowLeft:d-b,ArrowRight:d+b,Home:oo,End:i};if(!Object.hasOwn(w,c.key))return;c.preventDefault();const g=d;u(w[c.key]),d!==g&&r()})}}}function nr(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function Gp(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function Ls(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function qa(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function or(e){const t=Gp(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=Ls(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const sr={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},Kp={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},Yp=Le("chevron-down",12);function ze(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ir(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function Xp(e,t,a){const n=Na(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,d=ae=>a.scope.allowedFloorIds.includes(ae),u=n.floors.filter(ae=>d(ae.id)),$=i||n.projects.length<=1&&n.buildings.length<=1&&u.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",r=$!=="floors-only",c=$==="floors-only"&&u.length<=1;let b=nn(),w="devices";const g=Zp(),S=ho();let x=!1,m="",h="all",D="all";const v=new URLSearchParams(window.location.hash.split("?")[1]??"");v.get("scope")==="all"&&(b={level:"all-projects"});const ee=u.find(ae=>ae.id===v.get("floor")),q=n.buildings.find(ae=>ae.id===(ee?.buildingId??v.get("building"))),O=n.projects.find(ae=>ae.id===v.get("project"));O&&(b={level:"project",projectId:O.id}),q&&(b={level:"building",projectId:q.projectId,buildingId:q.id}),ee&&q&&(b={level:"floor",projectId:q.projectId,buildingId:q.id,floorId:ee.id});const J=v.get("device"),z=v.get("zone");let le=J,$e=!!J,De,me=J||ee&&!z?"canvas":"list",Me="control",Te="",Ee=!1,Re="today",qe="devices";const M=t.mode==="demo",U=new Set,W=new Set;let K=[],fe=[],xe=[],Z=[],ie=null,pe=null,we=null,Ie=null,P=[],F=0,te="",he=!1,Ae="",Xe="",A=!1,X=0;const Q=new Map,ge=new Map;let se=[],ye=[];function B(ae){const Ce=_(ae,K,se,ye);fe=Ce.alarms,xe=Ce.orders}const L={devices:new Set,alarms:new Set,orders:new Set};function ce(ae,Ce){const be=L[ae].size;if(!be)return String(Ce);const ve=Ne(b).length;return be>=ve?"暂无数据":`${Ce}（已读 ${ve-be}/${ve} 层）`}function _(ae,Ce,be,ve){return Wi(ae,a.scope,Ce,be,ve)}let oe=1,Pe=0,it=0,Ke=!1,at=null,I=!1;function T(ae,Ce){const be=Ia(ae);return be.status==="forbidden"?`当前账号无权查看${Ce}（403）`:`${Ce}加载失败：${be.detail}`}function N(ae,Ce){if(Ce<=1)return{left:50,top:48};if(Ce===2)return ae===0?{left:56,top:44}:{left:34,top:60};const be=Math.min(3,Math.ceil(Math.sqrt(Ce))),ve=Math.ceil(Ce/be),re=ae%be,y=Math.floor(ae/be),E=be===1?50:20+60/(be-1)*re,V=ve===1?48:24+52/(ve-1)*y;return{left:Math.round(E),top:Math.round(V)}}function H(){return n.zones.filter(ae=>!(b.level==="floor"&&ae.floorId!==b.floorId||i&&!i.includes(ae.id)))}function de(ae){return[...n.floors.filter(be=>be.buildingId!==ae?!1:$==="floors-only"?a.scope.allowedFloorIds.includes(be.id):!0)].sort((be,ve)=>ir(ve.name)-ir(be.name))}function _e(ae){const Ce=de(ae),be=Ce.filter(y=>y.kind==="above").sort((y,E)=>y.level-E.level),ve=be.find(y=>!!y.plan),re=be.find(y=>y.level===1)??be[0];return ve??re??Ce.find(y=>!!y.plan)??Ce[0]??null}function Ne(ae){if(ae.level==="floor")return u.filter(Ce=>Ce.id===ae.floorId);if(ae.level==="building")return de(ae.buildingId).filter(Ce=>d(Ce.id));if(ae.level==="project"){const Ce=new Set(n.buildings.filter(be=>be.projectId===ae.projectId).map(be=>be.id));return u.filter(be=>Ce.has(be.buildingId))}return u}function Ge(ae){if(ae.level==="all-projects")return"全部项目";const Ce=n.projects.find(re=>re.id===ae.projectId);if(ae.level==="project")return Ce?.name??"当前项目";const be=n.buildings.find(re=>re.id===ae.buildingId);if(ae.level==="building")return[Ce?.name,be?.name].filter(Boolean).join(" ")||"当前楼宇";const ve=n.floors.find(re=>re.id===ae.floorId);return[Ce?.name,be?.name,ve?.name].filter(Boolean).join(" ")||"当前楼层"}function ft(ae){const Ce=new Set(de(ae).map(be=>be.id));return fe.some(be=>Ce.has(be.floorId)&&be.status==="active")}function ht(ae){return fe.some(Ce=>Ce.floorId===ae&&Ce.status==="active")}function dt(ae){const Ce=n.projects[0];if(!Ce)return{level:"all-projects"};let be=ae;if(be.level==="floor"){const ve=be.floorId,re=n.floors.find(E=>E.id===ve&&d(E.id)),y=re?n.buildings.find(E=>E.id===re.buildingId):null;re&&y?be={level:"floor",projectId:y.projectId,buildingId:y.id,floorId:re.id}:be={level:"all-projects"}}else if(be.level==="building"){const ve=be.buildingId,re=n.buildings.find(y=>y.id===ve);re?be={level:"building",projectId:re.projectId,buildingId:re.id}:be={level:"all-projects"}}else if(be.level==="project"){const ve=be.projectId;n.projects.find(y=>y.id===ve)||(be={level:"all-projects"})}if(ae.level!=="all-projects"&&be.level==="all-projects"&&n.projects.length===1){const ve=$==="floors-only"?u[0]:void 0;return ve?{level:"floor",projectId:Ce.id,buildingId:ve.buildingId,floorId:ve.id}:{level:"project",projectId:Ce.id}}return be}async function Ze(ae,Ce="navigation"){const be=Ce==="initial";Ce!=="picker"&&(x=!1);const ve=++F;if(n.projects.length===0){b={level:"all-projects"},$a(b),K=[],fe=[],xe=[],Z=[],pe=null,we=null,Ie=null,P=[],xt();return}const re=dt(ae),[y,E=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!be&&typeof history<"u"&&y==="home"){const V=nr(b),ne=nr(re);if(V!==ne){const ue=new URLSearchParams(E);if(!["scope","project","building","floor"].some(Be=>ue.has(Be))){for(const[Be,Ve]of new URLSearchParams(V.slice(V.indexOf("?")+1)))ue.set(Be,Ve);history.replaceState(history.state,"","#home?"+ue)}history.pushState(history.state,"",ne)}}if(m="",h="all",De=void 0,te="",A=!1,Ke=!1,ie=null,Q.clear(),se=[],ye=[],Ae="",Xe="",Object.values(L).forEach(V=>V.clear()),K=[],fe=[],xe=[],le=be?J:null,$e=!1,he=!0,b=re,$a(re),pe=null,we=null,Ie=null,P=[],Z=[],Te="",D=be&&z?z:"all",Ee=!1,W.clear(),oe=1,Pe=0,it=0,at&&(at(),at=null),xt(),b.level==="floor"){const V=b.floorId,[ne,ue,Be,Ve]=await Promise.allSettled([t.getFloorDevices(V),t.listAlarms(V),t.listWorkOrders(V),t.listFloorDocs?t.listFloorDocs(V):Promise.resolve([])]);if(I||ve!==F||b.level!=="floor"||b.floorId!==V)return;ne.status==="fulfilled"?(K=Ma(ne.value,V,a.scope),te=V):(K=[],le=null,$e=!1,L.devices.add(V),pe=T(ne.reason,"该楼层设备")),ue.status==="fulfilled"?se=ue.value:(fe=[],L.alarms.add(V),we=T(ue.reason,"该楼层告警")),Be.status==="fulfilled"?ye=Be.value:(xe=[],L.orders.add(V),Ie=T(Be.reason,"该楼层工单")),B(V),i&&ne.status==="rejected"&&(L.alarms.add(V),L.orders.add(V)),Z=Ve.status==="fulfilled"?Ve.value:[],Xe=Ve.status==="rejected"?T(Ve.reason,"楼层文档"):"",pe||(K.some(Se=>Se.id===le)?be&&J&&($e=!0,me="canvas"):(le=K[1]?.id??K[0]?.id??null,$e=!1));const ot=()=>!I&&ve===F,ut={device:0,alarm:0,receipt:0,order:0},st=async Se=>{if(!ot())return;const rt=Se.type==="control.receipt.updated"?"receipt":Se.type==="alarm.changed"?"alarm":Se.type==="telemetry.updated"||Se.type==="device.connectivity"?"device":null;if(!rt)return;const et=Se.type==="control.receipt.updated"?Q.get(Se.batchId):void 0;if(rt==="receipt"&&(!et||et.complete))return;const jt=et?++et.revision:++ut[rt],kt=()=>ot()&&(et?et.revision:ut[rt])===jt;try{if(Se.type==="control.receipt.updated"){const Ut=await t.getControlBatch(Se.batchId);kt()&&et&&Ut.batchId===Se.batchId&&ea(Ut,et)}else if(rt==="device"){const Ut=await t.getFloorDevices(V);if(!kt())return;K=Ma(Ut,V,a.scope),te=V,L.devices.delete(V),pe=null,i&&(we||L.alarms.delete(V),Ie||L.orders.delete(V)),B(V)}else{const Ut=await t.listAlarms(V);if(!kt())return;se=Ut,B(V),we=null,(!i||!pe)&&L.alarms.delete(V)}}catch(Ut){if(!kt())return;rt==="device"?(K=[],te="",$e=!1,i&&(fe=[],xe=[],L.alarms.add(V),L.orders.add(V)),L.devices.add(V),pe=T(Ut,"该楼层设备")):rt==="alarm"?(se=[],B(V),L.alarms.add(V),we=T(Ut,"该楼层告警")):Ae=T(Ut,"控制回执")}kt()&&Wt()};at=t.subscribeFloorEvents(V,st,async()=>{if(!ot())return;Ke=!1;const[Se,rt,et]=[++ut.device,++ut.alarm,++ut.order],jt=[...Q.keys()].map(Vo=>St(Vo,ve)),[kt,Ut,Ra]=await Promise.allSettled([t.getFloorDevices(V),t.listAlarms(V),t.listWorkOrders(V)]);ot()&&(Se===ut.device&&(K=kt.status==="fulfilled"?Ma(kt.value,V,a.scope):[],te=kt.status==="fulfilled"?V:"",pe=kt.status==="rejected"?T(kt.reason,"该楼层设备"):null,pe?L.devices.add(V):L.devices.delete(V)),rt===ut.alarm&&(se=Ut.status==="fulfilled"?Ut.value:[],we=Ut.status==="rejected"?T(Ut.reason,"该楼层告警"):null),et===ut.order&&(ye=Ra.status==="fulfilled"?Ra.value:[],Ie=Ra.status==="rejected"?T(Ra.reason,"该楼层工单"):null),we||i&&pe?L.alarms.add(V):L.alarms.delete(V),Ie||i&&pe?L.orders.add(V):L.orders.delete(V),B(V),Wt(),await Promise.all(jt))},()=>{ot()&&(Ke=!0,Wt())})}else{$e=!1;const V=Ne(b);if(V.length===0)K=[],fe=[],xe=[];else{const ne=[],ue=[],Be=[],Ve=[];for(let ot=0;ot<V.length;ot+=4){const ut=await Promise.all(V.slice(ot,ot+4).map(async st=>{const[Se,rt,et]=await Promise.allSettled([t.getFloorDevices(st.id),t.listAlarms(st.id),t.listWorkOrders(st.id)]);return{fl:st,dRes:Se,aRes:rt,wRes:et}}));if(ve!==F)return;for(const{fl:st,dRes:Se,aRes:rt,wRes:et}of ut){const kt=[n.buildings.find(Ra=>Ra.id===st.buildingId)?.name??"",st.name].filter(Boolean).join(" ")||st.id,Ut=_(st.id,Se.status==="fulfilled"?Se.value:[],rt.status==="fulfilled"?rt.value:[],et.status==="fulfilled"?et.value:[]);i&&Se.status==="rejected"&&(L.alarms.add(st.id),L.orders.add(st.id)),Se.status==="fulfilled"?ne.push(...Ma(Se.value,st.id,a.scope)):(L.devices.add(st.id),Ve.push(`${kt} 设备：${T(Se.reason,"设备")}`)),rt.status==="fulfilled"?ue.push(...Ut.alarms):(L.alarms.add(st.id),Ve.push(`${kt} 告警：${T(rt.reason,"告警")}`)),et.status==="fulfilled"?Be.push(...Ut.orders):(L.orders.add(st.id),Ve.push(`${kt} 工单：${T(et.reason,"工单")}`))}}if(ve!==F)return;K=ne,fe=ue,xe=Be,P=Ve}}he=!1,xt()}function qt(ae){return ae?n.zones.find(Ce=>Ce.id===ae)?.name??ae:"未分配逻辑区"}function yt(){const ae=m.trim().toLowerCase();return K.filter(Ce=>D!=="all"&&Ce.logicalZoneId!==D||h!=="all"&&Ce.category!==h?!1:ae?Ce.name.toLowerCase().includes(ae)||Ce.id.toLowerCase().includes(ae)||qt(Ce.logicalZoneId).toLowerCase().includes(ae):!0)}async function St(ae,Ce){const be=Q.get(ae);if(!be||be.complete)return;const ve=++be.revision,re=()=>!I&&Ce===F&&be.revision===ve;try{const y=await t.getControlBatch(ae);if(!re())return;if(y.batchId!==ae)throw new Error("回执批次不匹配。");ea(y,be)}catch(y){re()&&(Ae=T(y,"控制回执"))}re()&&Wt()}function ea(ae,Ce){if(b.level!=="floor"||ae.floorId!==b.floorId)throw new Error("回执范围不一致，请重新核对。");const be=new Set(ae.receipts.map(ve=>ve.deviceId));if(be.size!==ae.receipts.length||ae.receipts.some(ve=>!Ce.ids.has(ve.deviceId)||ve.command!==Ce.command||ve.targetValue!==Ce.value))throw new Error("控制回执与下发对象不一致。");Ce.complete=be.size===Ce.ids.size&&ae.receipts.every(ve=>["verified_success","rejected","timeout","failed"].includes(ve.status)),(!ie||(Q.get(ie.batchId)?.sequence??0)<=Ce.sequence)&&(ie=ae,Ce.sequence===X&&(Ae=Ce.complete?"":"已提交，等待逐设备回执。"));for(const ve of ae.receipts)ve.status!=="verified_success"||!K.some(re=>re.id===ve.deviceId)||(ge.get(ve.deviceId)??0)>Ce.sequence||(ge.set(ve.deviceId,Ce.sequence),ve.command==="device.restore_auto"?U.delete(ve.deviceId):U.add(ve.deviceId))}async function Ht(ae,Ce,be){if(I||A||b.level!=="floor"||te!==b.floorId||!s||!ae.length)return;const ve=[...new Set(ae)];if(ve.map(V=>K.find(ne=>ne.floorId===te&&ne.id===V)).some(V=>!V||!qa(V,Ce))){Ae="所选设备未全部开放此控制项。",Wt();return}const y=F,E={sequence:++X,ids:new Set(ve),command:Ce,value:be,revision:0,complete:!1};A=!0,Ae="正在提交设备控制…",Wt();try{const V=await t.dispatchControlBatch({floorId:te,idempotencyKey:crypto.randomUUID(),targets:ve.map(ne=>({deviceId:ne,command:Ce,targetValue:be}))});if(I||y!==F)return;if(!V.batchId)throw new Error("缺少控制批次号。");ea(V,E),Q.set(V.batchId,E),E.complete||St(V.batchId,y)}catch(V){if(I||y!==F)return;Ae=V instanceof Error?`控制未确认：${V.message}`:"控制未确认，请核对设备状态。"}finally{!I&&y===F&&(A=!1,Wt())}}function Wt(){if(As(e,Wt))return;const ae=document.activeElement,Ce=ae?.dataset?.role,be=ae&&"selectionStart"in ae?ae.selectionStart:null,ve=ae&&"selectionEnd"in ae?ae.selectionEnd:null,re=e.querySelector(".pacom-list")?.scrollTop??0;xt();const y=e.querySelector(".pacom-list");if(y&&(y.scrollTop=re),Ce==="search"||Ce==="space-search"){const E=e.querySelector(`[data-role="${Ce}"]`);E&&(E.focus(),be!==null&&ve!==null&&E.setSelectionRange(be,ve))}}function ta(){const ae=e.querySelector('[data-role="canvas-viewport"]');ae&&(ae.style.transform=`translate(${Pe}px, ${it}px) scale(${oe})`);const Ce=e.querySelector('[data-role="zoom-label"]');Ce&&(Ce.textContent=`${Math.round(oe*100)}%`)}function nt(ae,Ce){return`<div class="pacom-directory-empty"><span>${Ce?"没有匹配的":"暂无"}${ae}</span>${Ce?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function gt(){const ae=b;if(ae.level==="all-projects"){const ve=m.trim().toLowerCase(),re=n.projects.filter(y=>!ve||y.name.toLowerCase().includes(ve));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${re.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${re.map(y=>{const E=n.buildings.filter(V=>V.projectId===y.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${ze(y.id)}">
                  <div>
                    <div class="pacom-row-title">${ze(y.name)}</div>
                    <div class="pacom-row-sub">${ze(y.city??"")} ｜ 楼宇数量 ${E}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${re.length?"":nt("项目",!!ve)}
        </div>
      `}if(ae.level==="project"){const ve=m.trim().toLowerCase(),re=n.buildings.filter(y=>y.projectId===ae.projectId&&(!ve||y.name.toLowerCase().includes(ve)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${re.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${re.map(y=>{const E=new Set(de(y.id).map(Ve=>Ve.id)),V=K.filter(Ve=>E.has(Ve.floorId)),ne=V.filter(Ve=>Ve.connectivity==="online").length,ue=ft(y.id),Be=V.length?Math.round(ne/V.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${ze(y.projectId)}:${ze(y.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ue?"pacom-dot--warning":ne>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ze(y.name)}</div>
                      <div class="pacom-row-sub">地上 ${y.aboveFloors} 层 ｜ ${y.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Be!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Be!==null?`在线 ${Be}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${re.length?"":nt("楼宇",!!ve)}
        </div>
      `}if(ae.level==="building"){const ve=m.trim().toLowerCase(),re=de(ae.buildingId).filter(E=>!ve||E.name.toLowerCase().includes(ve)),y=n.buildings.find(E=>E.id===ae.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${ze(y?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${re.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${re.map(E=>{const V=d(E.id),ne=fe.filter(ue=>ue.floorId===E.id&&ue.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${V?"":"opacity:0.6;"}" data-nav-scope="floor:${ze(ae.projectId)}:${ze(ae.buildingId)}:${ze(E.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${ne>0?"pacom-dot--warning":E.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${ze(y?.name??"")} ${ze(E.name)}</div>
                      <div class="pacom-row-sub">${E.plan?"2D 平面控图就绪":"暂未上传平面图"}${ne>0?` ｜ ${ne} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${V&&E.plan?"pacom-badge--online":"pacom-badge--neutral"}">${V?E.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${re.length?"":nt("楼层",!!ve)}
        </div>
      `}if(w==="devices"){const ve=yt(),re=H(),y=K.filter(E=>W.has(E.id)&&qa(E,"lighting.power")).map(E=>E.id);return`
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
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${ve.length} 台${s&&y.length?` ｜ 已选 ${y.length}`:""}</span>
          </div>
          ${re.length>0&&!pe?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${D==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${re.map(E=>`<button type="button" class="pacom-zone-pill ${D===E.id?"is-active":""}" data-filter-zone="${ze(E.id)}">${ze(E.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${pe?`<div class="pacom-alert-banner">${ze(pe)}</div>`:ve.length===0?nt("设备",!!m.trim()):ve.map(E=>{const V=E.id===le&&$e,ne=W.has(E.id),ue=ja(E.connectivity,!!E.hardwareBinding),Be=E.connectivity!=="online"?ue.label:E.category==="lighting"?`${E.telemetry.dimming?.value??"--"}%`:E.category==="hvac"?`${E.telemetry.setpoint?.value??"--"}°C`:E.category==="sensor"?`${E.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${V?"is-selected":""}">
                          ${s&&qa(E,"lighting.power")?`<input type="checkbox" name="devCheck-${ze(E.id)}" data-check-device="${ze(E.id)}" ${ne?"checked":""} aria-label="勾选 ${ze(E.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${ze(E.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${ze(E.name)}</span>
                              <span class="pacom-row-sub">${ze(qt(E.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${ze(sr[E.category])}</span>
                            </span>
                            <span class="pacom-badge ${ue.cls}">
                              <span class="pacom-dot ${ue.dot}"></span>${ze(Be)}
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
      `}const Ce=m.trim().toLowerCase();if(w==="zones"){const ve=H().filter(y=>y.name.toLowerCase().includes(Ce)),re={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${ve.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${ve.map(y=>{const E=K.filter(Ve=>Ve.logicalZoneId===y.id),V=E.filter(Ve=>Ve.connectivity==="online").length,ne=E.filter(Ve=>Ve.category==="lighting"||Ve.category==="hvac").length,ue=D===y.id,Be=re[y.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${ue?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${ze(ue?"all":y.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${ze(y.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${V}/${E.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Be.temp} ｜ ${Be.occ}</div>
                  ${ne>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${ze(y.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${ze(y.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${ve.length?"":nt("功能区",!!Ce)}
        </div>
      `}const be=fe.filter(ve=>(ve.title+" "+ve.message).toLowerCase().includes(Ce));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${be.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${we?`<div class="pacom-alert-banner">${ze(we)}</div>`:be.length===0?nt("告警",!!Ce):be.map(ve=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${ze(ve.title)}</strong>
                      <span class="pacom-badge ${ve.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${ve.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${ze(ve.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${ze(ve.deviceId)}">定位设备</button>
                      ${ve.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${ze(ve.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function Je(ae){const Ce=b,be=H().length,ve=Ce.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[w]:Ce.level==="building"?"搜索楼层…":Ce.level==="project"?"搜索楼宇…":"搜索项目…",re=Ce.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",ce("devices",K.length)],["zones","区域",be],["alarms","告警",ce("alarms",ae)]].map(([y,E,V])=>`<button type="button" class="pacom-tab" aria-pressed="${w===y}" data-hud-tab="${y}">${E} ${V}</button>`).join("")}
        </div>`:(Ce.level==="project"||Ce.level==="building")&&ae>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${ce("alarms",ae)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Le("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${ve}" value="${ze(m)}" aria-label="${ve}" />
          </label>
          ${re}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${gt()}</div>
      </aside>
    `}function _a(ae){if(c||b.level!=="building"&&b.level!=="floor")return"";const Ce=b.buildingId,be=b.projectId,ve=de(Ce);return!r&&ve.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${r?`<button type="button" class="pacom-elev-item ${b.level==="building"?"is-active":""}" data-nav-scope="building:${ze(be)}:${ze(Ce)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${ve.map(re=>{const y=d(re.id),E=b.level==="floor"&&b.floorId===re.id,V=fe.filter(ue=>ue.floorId===re.id&&ue.status==="active").length,ne=V>0;return`
              <button type="button" class="pacom-elev-item ${E?"is-active":""} ${y?"":"is-locked"}"
                data-nav-scope="floor:${ze(be)}:${ze(Ce)}:${ze(re.id)}"
                title="${ze(re.name)}${y?ne?` ｜ ${V} 条告警`:"":"（无权限）"}">
                ${ne?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${ze(re.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function zt(ae,Ce){const be=b;if(be.level==="floor")return pe?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${qe==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Le("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(oe*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Le("plus",14)}</button>
        </div>
      `;const ve=K.length>0?Math.round(ae/K.length*100):null,re=M?be.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",y=M?"96.2%":"暂无数据",E=M?String(Math.round(96.2*.45+93.6*.35+(ve??100)*.2)):ve!==null?`${ve}%`:"暂无数据",V=M?"健康":"在线率",ne=be.level==="building"?_e(be.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${ve!==null&&ve>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${V} <strong>${E}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${y}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${re}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${Ce>0||L.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${ce("alarms",Ce)}</strong></span>
        </button>
        ${be.level==="building"&&ne?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${ze(be.projectId)}:${ze(be.buildingId)}:${ze(ne.id)}">进入 ${ze(ne.name)} 平面图 →</button>`:""}
      </div>
    `}function sa(ae,Ce){const be=b;if(be.level==="all-projects")return`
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
            ${n.projects.map((E,V)=>{const ne=new Set(n.buildings.filter(Se=>Se.projectId===E.id).map(Se=>Se.id)),ue=new Set(n.floors.filter(Se=>ne.has(Se.buildingId)).map(Se=>Se.id)),Be=K.filter(Se=>ue.has(Se.floorId)),Ve=Be.filter(Se=>Se.connectivity==="online").length,ot=fe.filter(Se=>ue.has(Se.floorId)&&Se.status==="active").length,ut=[...ue].some(Se=>L.devices.has(Se))?"设备数据不完整":Be.length>0?`在线 ${Math.round(Ve/Be.length*100)}%${ot>0?` ｜ 告警 ${ot}`:""}`:"暂无设备",st=N(V,n.projects.length);return`
                <button type="button" class="pacom-pin ${V===0?"is-selected":""}" style="left:${st.left}%; top:${st.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${ze(E.id)}">
                  <span class="pacom-dot ${ot>0||[...ue].some(Se=>L.alarms.has(Se)||L.devices.has(Se))?"pacom-dot--warning":Ve>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${ze(E.name)} ｜ ${ut}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(be.level==="project"){const E=n.projects.find(ue=>ue.id===be.projectId)??n.projects[0],V=n.buildings.filter(ue=>!E||ue.projectId===E.id),ne=V.map((ue,Be)=>{const Ve=new Set(de(ue.id).map(et=>et.id)),ot=K.filter(et=>Ve.has(et.floorId)),ut=ot.filter(et=>et.connectivity==="online").length,st=fe.filter(et=>Ve.has(et.floorId)&&et.status==="active").length,Se=[...Ve].some(et=>L.devices.has(et))?"设备数据不完整":ot.length>0?`在线 ${Math.round(ut/ot.length*100)}%${st>0?` ｜ 告警 ${st}`:""}`:"暂无设备",rt=N(Be,V.length);return`
            <button type="button" class="pacom-pin ${Be===0?"is-selected":""}" style="left:${rt.left}%; top:${rt.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${ze(ue.projectId)}:${ze(ue.id)}">
              <span class="pacom-dot ${st>0||[...Ve].some(et=>L.alarms.has(et)||L.devices.has(et))?"pacom-dot--warning":ut>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${ze(ue.name)} ｜ ${Se}</span>
            </button>`}).join("");return E?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${ze(E.imageUrl)}" alt="${ze(E.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${ne}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Le("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${ze(E?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${V.map(ue=>`<button type="button" class="pacom-btn" data-nav-scope="building:${ze(ue.projectId)}:${ze(ue.id)}">${ze(ue.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(be.level==="building"){const E=n.buildings.find(ot=>ot.id===be.buildingId),V=_e(be.buildingId),ne=de(be.buildingId);if(!E?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Le("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${ze(E?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${ne.slice(0,6).map(ot=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${ze(be.projectId)}:${ze(be.buildingId)}:${ze(ot.id)}">${ze(ot.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const ue=V?K.filter(ot=>ot.floorId===V.id):[],Be=ue.filter(ot=>ot.connectivity==="online").length,Ve=V&&L.devices.has(V.id)?"设备数据不完整":ue.length>0?`在线 ${Be}/${ue.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${ze(E.imageUrl)}" alt="${ze(E.name)} 整栋实景图" style="max-height:74vh;" />
            ${V?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${ze(be.projectId)}:${ze(be.buildingId)}:${ze(V.id)}">
                    <span class="pacom-dot ${ht(V.id)||L.devices.has(V.id)||L.alarms.has(V.id)?"pacom-dot--warning":Be>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${ze(E.name)} ${ze(V.name)} ｜ ${Ve}</span>
                  </button>`:""}
          </div>
        </div>
      `}const ve=n.floors.find(E=>E.id===be.floorId),re=n.buildings.find(E=>E.id===be.buildingId),y=H();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${pe?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${ze(pe)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:ve?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${Pe}px, ${it}px) scale(${oe});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${ze(ve.plan.imageUrl)}" alt="${ze(re?.name??"楼宇")} ${ze(ve.name)} 平面图" />
                  ${Qi(ve,y,{selectedId:D,action:"filter-zone",detail:E=>{if(qe==="devices")return"";const V=K.filter(ue=>ue.floorId===ve.id&&ue.logicalZoneId===E.id).map(ue=>ue.telemetry[qe]).filter(ue=>ue&&!ue.stale);if(qe==="temp"){const ue=V.flatMap(Be=>typeof Be.value=="number"&&Be.unit==="°C"?[Be.value]:[]);return ue.length?`${(ue.reduce((Be,Ve)=>Be+Ve,0)/ue.length).toFixed(1)} °C`:"暂无温度数据"}const ne=V.flatMap(ue=>typeof ue.value=="boolean"?[ue.value]:[]);return ne.length?ne.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${K.filter(E=>E.planPoint).map(E=>{const V=fe.some(ot=>ot.deviceId===E.id&&ot.status==="active"),ne=w==="alarms",ue=D!=="all"&&E.logicalZoneId!==D||ne&&!V,Be=ne&&V?"background:var(--pacom-status-critical);":"",Ve=E.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${E.id===le&&$e?"is-selected":""} ${E.connectivity==="offline"?"pacom-pin--offline":""} ${ue?"pacom-pin--dimmed":""}"
                          style="left:${(E.planPoint.x*100).toFixed(2)}%; top:${Ve.toFixed(2)}%; ${Be}"
                          data-pin-device="${ze(E.id)}" title="${ze(E.name)}">
                          <span class="pacom-dot ${V?"pacom-dot--critical":ja(E.connectivity,!!E.hardwareBinding).dot}"></span>
                          <span>${ze(or(E))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Le("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${ze(re?.name??"")} ${ze(ve?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(ve?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Da(){if(b.level!=="floor"||!$e)return"";const ae=K.find(Se=>Se.id===le);if(!ae)return"";const Ce=ae.category==="lighting",be=ae.category==="hvac",ve=Ls(ae,"dimming"),re=typeof ve=="number"?ve:50,y=Ls(ae,"setpoint"),E=typeof y=="number"?y:24,V=U.has(ae.id),ne=fe.filter(Se=>Se.deviceId===ae.id&&Se.status==="active"),ue=xe.filter(Se=>Se.deviceId===ae.id&&Se.status!=="closed"),Be=ae.hardwareBinding?.gatewayId,Ve=Be?K.find(Se=>Se.id===Be)?.name??`已绑定网关（${Be}，详情不可见）`:"未绑定上游网关",ot=Z,ut=ja(ae.connectivity,!!ae.hardwareBinding),st=M?Ce?[{label:"当前开关",value:re>0?"开启":"关闭"},{label:"当前亮度",value:`${re}%`},{label:"实时功率",value:re>0?`${Math.round(re*1.4)} W`:"0 W"},{label:"运行模式",value:V?"人工覆盖":"自动策略"}]:be?[{label:"室内温度",value:`${ae.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${E.toFixed(1)}°C`},{label:"运行工况",value:ae.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:V?"人工覆盖":"自动策略"}]:ae.category==="sensor"?[{label:"实时温度",value:`${ae.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${ae.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${ae.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:ae.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:ae.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:ae.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:ae.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:ae.connectivity==="online"?"18 ms":"--"}]:Object.values(ae.telemetry).map(Se=>({label:Se.label||Se.key,value:Ls(ae,Se.key)===null?"暂无数据":`${Se.value}${Se.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${ze(ae.name)}</h2>
            <div class="pacom-row-sub">${ze(qt(ae.logicalZoneId))} ｜ ${ze(sr[ae.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${ut.cls}">
              ${ut.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Le("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Me==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Me==="trend"}" data-drawer-tab="trend">趋势与告警${ne.length>0?` (${ne.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Me==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Me==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${st.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${st.map(Se=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${ze(Se.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${ze(Se.value)}</strong>
                  </div>`).join("")}
            </div>

            ${be&&M?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${ae.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${ze(ae.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${ae.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${ae.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${ae.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${ae.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${E.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${Ce||be?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${V&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${ze(ae.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${ae.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${Ce?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&qa(ae,"lighting.power")&&!A?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&qa(ae,"lighting.power")&&!A?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${ve===null&&!M?"待选择":`${re}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${re}" data-ctrl-slider="lighting.dimming" ${s&&qa(ae,"lighting.dimming")&&!A?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&qa(ae,"hvac.power")&&!A?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&qa(ae,"hvac.power")&&!A?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${E-.5}" ${s&&qa(ae,"hvac.setpoint")&&typeof y=="number"&&!A?"":"disabled"}>-0.5°C</button>
                        <strong>${E.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${E+.5}" ${s&&qa(ae,"hvac.setpoint")&&typeof y=="number"&&!A?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${ie?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${ze(ie.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${ie.receipts.map(Se=>{const rt=Kp[Se.status]??{text:Se.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${ze(Se.deviceId)}</strong> ｜ ${ze(Se.command)} → ${ze(Se.targetValue)}</div>
                              ${Se.errorMessage?`<div style="color:var(--pacom-status-critical);">${ze(Se.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${rt.badge}">${rt.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Me==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${Ce?"亮度 %":be?"温度 °C":ae.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${ze(ae.id)}">查看完整时序 →</button>
                </div>
                ${M?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${ae.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${Ce?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":be?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${ne.length===0&&ue.length===0?`<div class="pacom-row-sub">${we||Ie?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${ne.map(Se=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ze(Se.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(Se.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${ue.map(Se=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${ze(Se.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(Se.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${ze(Ve)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${ze(or(ae))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${ze(qt(ae.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Te?`<div class="pacom-info-banner">${ze(Te)}</div>`:""}
                ${ot.length===0?`<div class="pacom-row-sub">${Xe?ze(Xe):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:ot.map(Se=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${ze(Se.name)}">${ze(Se.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${ze(Se.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Le("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${ze(ae.id)}</code> ｜ v${ae.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${ae.planPoint?`x=${ae.planPoint.x.toFixed(2)}, y=${ae.planPoint.y.toFixed(2)} (图 v${ae.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${ae.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${ae.hardwareBinding?`${ae.hardwareBinding.protocol.toUpperCase()} ｜ ${ae.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Pa(ae,Ce){const be=Re==="week",ve=K.flatMap(y=>{const E=y.telemetry.temp;return y.connectivity==="online"&&E&&!E.stale&&(!E.unit||["°C","℃","C"].includes(E.unit))&&typeof E.value=="number"&&Number.isFinite(E.value)?[E.value]:[]}),re=ve.length?`${Number((ve.reduce((y,E)=>y+E,0)/ve.length).toFixed(1))}°C`:"暂无数据";return{isWeek:be,periodTitle:be?"本周运行汇总简报":"今日值班晨报",filename:be?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:M?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:be?"本周累计节能":"昨日能耗偏差",energyValue:M?be?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:re,onlineDisplay:ce("devices",`${ae}/${K.length}`),alarmDisplay:ce("alarms",Ce),offlineCount:ce("devices",K.filter(y=>y.connectivity==="offline").length),overrideCount:K.filter(y=>U.has(y.id)).length,openWorkOrderCount:ce("orders",xe.filter(y=>y.status!=="closed").length)}}function Pt(ae,Ce){if(!Ee)return"";const be=Pa(ae,Ce),ve=fe.filter(re=>re.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${ze(Ge(b))} ${be.periodTitle}</strong>
            <div class="pacom-row-sub">${ze(be.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!be.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${be.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Le("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${be.energyLabel}</span><strong style="color:${M?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${ze(be.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${ze(be.tempDisplay)} ｜ ${be.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${be.alarmDisplay} 告警 ｜ ${be.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${be.overrideCount} 覆盖 ｜ ${be.openWorkOrderCount} 工单</strong></div>
        </div>
        ${ve.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${ve.map(re=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${ze(re.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${ze(re.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function xt(){if(As(e,xt)||x&&S.deferWhileComposing(xt))return;if(g.disconnect(),he){Ua(e,"home",{scrollContext:[b],body:`<div class="pacom-workspace-tools">${S.render({placement:"content",tree:n,session:a,scope:b,isOpen:x})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),Ta();return}if(n.projects.length===0){const y=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");Ua(e,"home",{scrollContext:[b],body:hn(y,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const ae=fe.filter(y=>y.status==="active").length,Ce=K.filter(y=>y.connectivity==="online").length,be=Pa(Ce,ae),ve=[];we&&ve.push(we),Ie&&ve.push(Ie),P.length>0&&ve.push(...P);const re=be.tempDisplay!=="暂无数据"?`${be.onlineDisplay} 在线 ｜ ${be.tempDisplay} ｜ 简报`:`${be.onlineDisplay} 在线 ｜ 简报`;Ua(e,"home",{scrollContext:[b],body:`
          <div class="pacom-workspace-tools">
            ${S.render({placement:"content",tree:n,session:a,scope:b,alarmFloorIds:Array.from(new Set(fe.filter(y=>y.status==="active").map(y=>y.floorId))),isOpen:x})}
            <div class="pacom-workspace-actions">
              ${pe?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${Ee}" title="点击查看运行简报">
                      <span class="pacom-dot ${ve.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${ze(re)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${Yp}</span>
                    </button>`}
            </div>
            ${Pt(Ce,ae)}
          </div>

        ${Ke?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${Ae?`<p class="pacom-info-banner" role="status">${ze(Ae)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${me==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${me==="canvas"}">${b.level==="floor"?"楼层图":b.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${me}">
          ${Je(ae)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${ve.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${ze(ve.slice(0,3).join("；"))}${ve.length>3?` 等 ${ve.length} 项`:""}
                </div>`:""}
          ${sa()}
          ${_a()}
          ${zt(Ce,ae)}
          ${Da()}
          </section>
        </div>
    `}),on()}function Ta(){S.bind(e,{onToggle:()=>{x=!x,x&&(Ee=!1),xt(),x&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{x=!1},onPick:ae=>{Ze(ae,"picker")}})}function Va(){$e=!1,De&&(me=De.pane),xt();const ae=e.querySelector(".pacom-list");ae&&De&&(ae.scrollTop=De.scrollTop);const Ce=De?.attribute??"data-pin-device",be=De?.value??le,ve=[...e.querySelectorAll("["+Ce+"]")].find(y=>y.getAttribute(Ce)===be),re=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(ve?.getClientRects().length?ve:re)?.focus({preventScroll:!0}),De=void 0}function on(){Ta(),e.querySelectorAll("[data-nav-scope]").forEach(re=>{re.addEventListener("click",y=>{if(y.stopPropagation(),re.dataset.navScope){const E=Vi(re.dataset.navScope);E.level==="floor"&&(me="canvas"),Ze(E)}})}),g.bind(e),e.querySelectorAll("[data-home-pane]").forEach(re=>{re.addEventListener("click",()=>{me=re.dataset.homePane==="canvas"?"canvas":"list",xt(),e.querySelector(`[data-home-pane="${me}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(re=>{re.addEventListener("click",()=>{w=re.dataset.hudTab,m="",xt(),e.querySelector(`[data-hud-tab="${w}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{m="",xt(),e.querySelector('[data-role="search"]')?.focus()});const ae=e.querySelector('[data-role="search"]');en(ae,re=>{m=re.currentTarget.value,Wt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",re=>{h=re.currentTarget.value,xt()}),e.querySelectorAll("[data-filter-zone]").forEach(re=>{re.addEventListener("click",y=>{y.stopPropagation(),D=re.dataset.filterZone??"all",xt()})});for(const re of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+re+"]").forEach(y=>{y.addEventListener("click",E=>{const V=y.getAttribute(re);!V||!K.some(ne=>ne.id===V)||(E.stopPropagation(),De={attribute:re,value:V,pane:re==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},le=V,$e=!0,me="canvas",x=!1,Ee=!1,xt(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(re=>{re.addEventListener("change",()=>{const y=re.dataset.checkDevice;y&&(re.checked&&K.some(E=>E.id===y&&qa(E,"lighting.power"))?W.add(y):W.delete(y),xt(),[...e.querySelectorAll("[data-check-device]")].find(E=>E.dataset.checkDevice===y)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Va),e.querySelectorAll("[data-drawer-tab]").forEach(re=>{re.addEventListener("click",()=>{Me=re.dataset.drawerTab??"control",Te="",xt()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(re=>{re.addEventListener("click",async()=>{const y=re.dataset.drawerDocId??"",E=Z.find(Be=>Be.id===y);if(!E)return;const V=F,ne=le,ue=()=>!I&&V===F&&$e&&Me==="profile"&&le===ne;try{const Be=await sc(t,E);if(!ue())return;ic(E.name,Be.blob),Te="已下载「"+E.name+"」。"}catch(Be){if(!ue())return;Te="附件读取失败。"+(Be instanceof Error?Be.message:String(Be))}xt()})}),e.querySelectorAll("[data-briefing-period]").forEach(re=>{re.addEventListener("click",()=>{Re=re.dataset.briefingPeriod??"today",xt()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(re=>{re.addEventListener("click",()=>{const y=re.dataset.goAlarmId??"",E=fe.find(V=>V.id===y)?.floorId;window.location.hash=y&&E?"#alarms?"+new URLSearchParams({alarm:y,floor:E}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(re=>{re.addEventListener("click",()=>{const y=re.dataset.goWoId??"",E=xe.find(V=>V.id===y)?.floorId;window.location.hash=y&&E?"#alarms?"+new URLSearchParams({wo:y,floor:E}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",re=>{const y=re.currentTarget.dataset.releaseOverride;y&&Ht([y],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(re=>{re.addEventListener("click",y=>{y.stopPropagation();const E=re.dataset.zonePower,V=re.dataset.zoneVal==="true";if(!E)return;const ne=K.filter(Be=>Be.logicalZoneId===E&&Be.category==="lighting").map(Be=>Be.id),ue=K.filter(Be=>Be.logicalZoneId===E&&Be.category==="hvac").map(Be=>Be.id);ne.length?Ht(ne,"lighting.power",V):ue.length&&Ht(ue,"hvac.power",V)})}),e.querySelectorAll("[data-go-alarms]").forEach(re=>{re.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(re=>{re.addEventListener("click",()=>{const y=re.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(y)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(re=>{re.addEventListener("click",()=>{const y=re.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(y)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(re=>{re.addEventListener("click",y=>{y.stopPropagation(),Ee=!Ee,Ee&&(x=!1),xt()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const re=K.filter(Ve=>Ve.connectivity==="online").length,y=fe.filter(Ve=>Ve.status==="active").length,E=Pa(re,y),V=[`PACOM Station ${E.periodTitle}（${Ge(b)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,E.weatherLine,`${E.energyLabel}：${E.energyValue}`,`当前有效测点均温：${E.tempDisplay}`,`设备在线：${E.onlineDisplay}（离线 ${E.offlineCount} 台）`,`待处理告警：${E.alarmDisplay}`,`本次确认人工覆盖：${E.overrideCount} 台 ｜ 未结工单：${E.openWorkOrderCount} 项`].join(`
`),ne=new Blob([V],{type:"text/plain;charset=utf-8;"}),ue=URL.createObjectURL(ne),Be=document.createElement("a");Be.href=ue,Be.download=E.filename,Be.click(),URL.revokeObjectURL(ue)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(re=>{re.addEventListener("click",()=>{if(!le||!re.dataset.ctrlCmd)return;const y=re.dataset.ctrlVal??"",E=y==="true"?!0:y==="false"?!1:Number(y);Ht([le],re.dataset.ctrlCmd,E)})});const Ce=e.querySelector("[data-ctrl-slider]");Yc(Ce),Ce?.addEventListener("change",re=>{const y=re.currentTarget;!le||!y.dataset.ctrlSlider||Ht([le],y.dataset.ctrlSlider,Number(y.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(re=>{re.addEventListener("click",()=>{const y=Array.from(W),E=re.dataset.batchVal??"",V=E==="true"?!0:E==="false"?!1:E;Ht(y,re.dataset.batchCmd,V)})}),e.querySelectorAll("[data-ack-alarm]").forEach(re=>{re.addEventListener("click",async()=>{if(!re.dataset.ackAlarm||b.level!=="floor"||!l||!fe.some(ne=>ne.id===re.dataset.ackAlarm)||re.disabled)return;re.disabled=!0;const y=b.floorId,E=F;let V=!1;try{await t.acknowledgeAlarm(re.dataset.ackAlarm,"首页快速确认"),V=!0;const ne=await t.listAlarms(y);if(I||E!==F||b.level!=="floor"||b.floorId!==y)return;se=ne,B(y),Ae="",L.alarms.delete(y),we=null,xt()}catch(ne){if(I||E!==F)return;V&&(we=T(ne,"告警列表"),L.alarms.add(y)),Ae=V?"已确认，告警列表刷新失败。":T(ne,"告警确认"),xt()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(re=>{re.addEventListener("click",()=>{const y=re.dataset.canvasLayer;y&&(qe=y,xt())})}),e.querySelectorAll("[data-zoom]").forEach(re=>{re.addEventListener("click",()=>{const y=re.dataset.zoom;y==="in"?oe=Math.min(2.6,Number((oe+.2).toFixed(2))):y==="out"?oe=Math.max(.6,Number((oe-.2).toFixed(2))):(oe=1,Pe=0,it=0),ta()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",re=>{re.preventDefault();const y=b;if(y.level!=="building"&&y.level!=="floor")return;const E=de(y.buildingId),V=[...r?[{level:"building",projectId:y.projectId,buildingId:y.buildingId}]:[],...E.map(Be=>({level:"floor",projectId:y.projectId,buildingId:y.buildingId,floorId:Be.id}))],ne=V.findIndex(Be=>Be.level==="building"?y.level==="building":Be.level==="floor"&&y.level==="floor"&&Be.floorId===y.floorId);if(ne<0)return;const ue=Math.max(0,Math.min(V.length-1,ne+(re.deltaY>0?1:-1)));ue!==ne&&V[ue]&&Ze(V[ue])},{passive:!1});const ve=e.querySelector('[data-role="canvas-stage"]');if(ve&&!pe){let re=!1,y=!1,E=0,V=0,ne=0,ue=0;ve.addEventListener("pointerdown",Ve=>{Ve.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(re=!0,y=!1,E=Ve.clientX,V=Ve.clientY,ne=Pe,ue=it,ve.classList.add("is-panning"),ve.setPointerCapture?.(Ve.pointerId))}),ve.addEventListener("pointermove",Ve=>{if(!re)return;const ot=Ve.clientX-E,ut=Ve.clientY-V;(Math.abs(ot)>3||Math.abs(ut)>3)&&(y=!0),Pe=ne+ot,it=ue+ut,ta()});const Be=()=>{re&&(re=!1,ve.classList.remove("is-panning"),!y&&(x||Ee)&&(x=!1,Ee=!1,xt()))};ve.addEventListener("pointerup",Be),ve.addEventListener("pointercancel",Be),ve.addEventListener("wheel",Ve=>{Ve.preventDefault();const ot=Ve.deltaY<0?.12:-.12;oe=Math.max(.6,Math.min(2.6,Number((oe+ot).toFixed(2)))),ta()},{passive:!1}),ve.addEventListener("dblclick",Ve=>{Ve.target?.closest("button")||(oe=1,Pe=0,it=0,ta())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",re=>{re.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(x||Ee)&&(x=!1,Ee=!1,xt())})}const Ea=ae=>{if(ae.key==="Escape")if(x||Ee){const Ce=x?"button.pacom-path-trigger":"[data-toggle-briefing]";x=!1,Ee=!1,xt(),e.querySelector(Ce)?.focus({preventScroll:!0})}else $e&&Va()};return e.addEventListener("keydown",Ea),await Ze(b,"initial"),()=>{I=!0,g.disconnect(),F+=1,at&&(at(),at=null),e.removeEventListener("keydown",Ea)}}const Jp=new Set(["lighting","hvac","alarm_rules"]),lr={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},ys=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function Qp(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function eu(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function rr(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function mc(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function $s(e){const a=mc(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function tu(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function cr(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":tu(e)}function au(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function nu(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function ou(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function dr(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const ws={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function su(e,t,a){let n=nn();const s=ho();let l=!1;const i=await t.getSpatialTree(),d=Na(i,a.scope);let u=dr(d,n),$=u.projectId,r=u.scopeFloorIds,c=u.defaultCreateFloorId,b=u.scopeLabel,w=[],g=ws,S=[];const x=new Map,m=new Set,h=new Map;function D(){m.clear(),h.forEach(Q=>Q()),h.clear()}let v=0,ee=!1,q=!1,O="",J="manual",z="balanced",le="all",$e=null,De="",me=!1,Me="",Te="",Ee=!1,Re=!1,qe="all",M=null,U="",W="";const K=t.mode==="demo",fe=new Set,xe=new Map;let Z=0,ie="",pe=K?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const we=K?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],Ie=K?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let P=[];function F(){return c?x.get(c)??[]:[]}function te(){return K?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${g.calendar.workdayStart} – ${g.calendar.workdayEnd}（节假日跳过）`,scope:`${b} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${b} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${g.calendar.nightGuardStart} – 次日 ${g.calendar.nightGuardEnd}`,scope:`${b} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let he=[];async function Ae(){const Q=++v,ge=[...r],se=$;q=!0,D();let ye=!1;const[B,L,ce]=await Promise.all([Promise.allSettled(ge.map(Ke=>t.listScenes(Ke))),se?t.getRuntimeSettings(se).catch(()=>(ye=!0,ws)):Promise.resolve(ws),Promise.allSettled(ge.map(Ke=>t.getFloorDevices(Ke)))]);if(ee||Q!==v)return;fe.clear();const _=[];se&&(L.projectId!==se||L.rules.some(Ke=>Ke.projectId!==se))&&(ye=!0),Z=B.filter(Ke=>Ke.status==="rejected").length,ye&&_.push("项目策略读取失败");const oe=new Map;B.forEach((Ke,at)=>{const I=ge[at];Ke.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&ce[at]?.status==="rejected"&&Z++,Ke.status==="rejected"&&_.push(`${d.floors.find(H=>H.id===I)?.name??I} 场景读取失败`);const T=ce[at],N=new Set(Ma(T?.status==="fulfilled"?T.value:[],I,a.scope).map(H=>H.id));if(Ke.status==="fulfilled")for(const H of Ke.value)H.floorId!==I||a.scope.allowedZoneIds?.length&&!H.actions.every(de=>N.has(de.deviceId))||oe.has(H.id)||oe.set(H.id,H)}),w=Array.from(oe.values()),g=ye?ws:L,O=ye?"":se,x.clear();const Pe=[];ge.forEach((Ke,at)=>{const I=ce[at];I?.status!=="fulfilled"&&(fe.add(Ke),_.push(`${d.floors.find(N=>N.id===Ke)?.name??Ke} 设备读取失败`));const T=I?.status==="fulfilled"?Ma(I.value,Ke,a.scope):[];x.set(Ke,T),Pe.push(...T)}),S=Pe,ie=_.join("；"),(!c||!ge.includes(c))&&(c=u.defaultCreateFloorId);const it=F();P=[$s(it[0])],he=te(),q=!1;for(const[Ke,at]of xe)ge.includes(at.scene.floorId)?Xe(Ke,at.scene.floorId,Q):xe.delete(Ke)}function Xe(Q,ge,se){const ye=async B=>{const L=xe.get(B);if(ee||se!==v||!L||L.scene.floorId!==ge)return;const ce=++L.revision,_=()=>!ee&&se===v&&xe.get(B)===L&&L.revision===ce;try{const oe=await t.getControlBatch(B);if(!_())return;if(oe.batchId!==B)throw new Error("返回的回执批次不一致。");const Pe=cr(oe,L.scene),it=we.find(Ke=>Ke.batchId===B);it&&(it.status=Pe),$e?.batchId===B&&($e=oe),Pe!=="pending"&&(xe.delete(B),[...xe.values()].some(Ke=>Ke.scene.floorId===ge)||(h.get(ge)?.(),h.delete(ge),m.delete(ge)))}catch(oe){if(!_())return;W=oe instanceof Error?oe.message:"回执读取失败。"}A()};if(!h.has(ge)){const B=t.subscribeFloorEvents(ge,L=>{L.type==="control.receipt.updated"&&ye(L.batchId)},()=>{m.delete(ge);for(const[L,ce]of xe)ce.scene.floorId===ge&&ye(L)},()=>{!ee&&se===v&&(m.add(ge),A())});h.set(ge,B)}ye(Q)}await Ae();function A(){if(As(e,A)||l&&s.deferWhileComposing(A))return;const Q=De.trim().toLowerCase(),ge=Q?w.filter(I=>`${I.name} ${I.description}`.toLowerCase().includes(Q)):w,se=g.rules.filter(I=>Jp.has(I.category)),ye=le==="all"?se:le==="cbm"?[]:se.filter(I=>I.category===le),B=le==="all"||le==="cbm",L=qe==="issues"?we.filter(I=>I.status!=="verified"):we,ce=ys.find(I=>I.id===z)??ys[1],_=a.scope.canControlDevices,oe=a.scope.canEditScenes,Pe=a.scope.canEditSettings,it=a.scope.activeOverrides.find(I=>I.module==="settings"&&I.status==="active");Ua(e,"scenes",{scrollContext:[J,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:d,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${J==="rules"?Pe?it?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${K?`<button type="button" class="pacom-badge ${pe.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${pe.length>0?`人工覆盖中：${pe.length} 台 ${Le("chevron-down",12)}`:`全部自动托管 ${Le("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Re?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${we.length}）</button>
              ${J==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${oe?"":"disabled"}>${me?"收起表单":"+ 新建场景"}</button>`:J==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${Ee?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${pe.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Le("x",16)}</button>
              </div>
              ${pe.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':pe.map(I=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o(I.name)}</div>
                            <div class="pacom-row-sub">${o(I.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o(I.id)}" ${_?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${pe.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${_?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${J==="manual"}" data-scene-tab="manual">快捷场景${Z===0?`（${w.length}）`:Z<r.length?`（已读 ${w.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${J==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${J==="rules"}" data-scene-tab="rules">条件联动（${se.length+Ie.length}）</button>
          </nav>

        ${Re?`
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
                  <button class="pacom-tab" aria-pressed="${qe==="all"}" data-log-filter="all">全部（${we.length}）</button>
                  <button class="pacom-tab" aria-pressed="${qe==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${L.length} 条</span>
              </div>
              ${!K&&!L.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${L.map(I=>`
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
          ${m.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${ie?`<div class="pacom-alert-banner" role="status">${o(ie)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${W?`<div class="pacom-alert-banner">${o(W)}</div>`:""}

          ${J==="manual"?`
              ${$e?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:8px;">
                        <h2 class="pacom-section-title">最近执行逐设备回执</h2>
                        <span class="pacom-badge pacom-badge--accent">批次 ${o($e.batchId)}</span>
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
                            ${$e.receipts.map(I=>`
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

              ${me?(()=>{const I=F();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${q?"disabled":""}>
                                <option value="" disabled ${c?"":"selected"}>选择目标楼层</option>
                                ${r.map(T=>`<option value="${o(T)}" ${T===c?"selected":""}>${o(nu(d,T))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o(Me)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(Te)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${P.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${q||I.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${I.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':P.map((T,N)=>{const H=I.find(_e=>_e.id===T.deviceId)??I[0],de=mc(H);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${N}" data-draft-dev="${N}" aria-label="目标设备" ${q?"disabled":""}>
                                ${I.map(_e=>`<option value="${o(_e.id)}" ${_e.id===T.deviceId?"selected":""}>${o(_e.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${N}" data-draft-cmd="${N}" aria-label="执行指令" ${q?"disabled":""}>
                                ${de.map(_e=>`<option value="${_e.value}" ${T.command===_e.value?"selected":""}>${o(_e.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${N}" data-draft-val="${N}" value="${o(T.targetValue)}" placeholder="目标值" aria-label="目标值" ${q?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${N}" ${P.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!oe||q||!c||I.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(De)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Z?"已读取的场景":`共 ${ge.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${ge.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Z?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:ge.map(I=>{const T=Qp(I),N=I.actions.slice(0,3).map(H=>{const de=S.find(Ne=>Ne.id===H.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??H.deviceId,_e=H.command==="lighting.dimming"?`亮度 ${H.targetValue}%`:H.command==="hvac.setpoint"?`设温 ${H.targetValue}°C`:H.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(de)} → ${o(_e)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o(I.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${T.map(H=>`<span class="pacom-badge pacom-badge--accent">${o(H)}</span>`).join("")}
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
              </div>`:J==="schedule_oss"?K?`
                <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="优化启停运行状态">
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">当前优化启停模式</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ce.title}</div>
                    <span class="pacom-kpi-delta">${ce.estSaving}</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">明日预测预启动时刻</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ce.predictedStart}</div>
                    <span class="pacom-kpi-delta">结合室外气象与热惯性动态计算</span>
                  </div>
                  <div class="pacom-kpi-cell">
                    <span class="pacom-kpi-label">本周累计节省运行工时</span>
                    <div class="pacom-kpi-value" style="font-size:18px;">${ce.savedHours}</div>
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${pe.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${ys.map(I=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${z===I.id}" data-oss-mode="${I.id}" ${_?"":"disabled"}>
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
                    <h2 class="pacom-section-title">${o(b)} 自动排程时间表</h2>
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
                          ${he.map(I=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o(I.name)}</span>
                                    ${I.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o(I.windowLabel)}</div>
                                </td>
                                <td>${eu(I.startHour,I.endHour,I.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map(I=>{const T=I==="all"?"全部":lr[I]??I,N=I==="all"?se.length+Ie.length:I==="cbm"?Ie.length:se.filter(H=>H.category===I).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${le===I}" data-rule-cat="${I}">
                              <span>${T}</span><span class="pacom-count-num">${N}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${ye.map(I=>{const T=M===I.id;return`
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
                                  ${Pe?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${T?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${K?`<div><strong>IF 触发条件：</strong>${I.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":I.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o(I.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o(I.scopeLabel)} ｜ 当前版本：v${I.version} ｜ 最近同步：${o(I.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${B?Ie.map(I=>{const T=Math.min(100,Math.round(I.runtimeHours/I.thresholdHours*100));return`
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
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${I.enabled}" data-toggle-cbm="${o(I.id)}" aria-label="切换 ${o(I.name)}" ${Pe?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,A(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:I=>{n=I,u=dr(d,I),$=u.projectId,r=u.scopeFloorIds,c=u.defaultCreateFloorId,b=u.scopeLabel,$e=null,K||(we.length=0),xe.clear(),ie="",U="",W="",q=!0,A(),Ae().then(()=>A())}}),e.querySelectorAll("[data-scene-tab]").forEach(I=>{I.addEventListener("click",()=>{J=I.dataset.sceneTab??"manual",U="",A()})}),e.querySelectorAll("[data-toggle-overrides]").forEach(I=>{I.addEventListener("click",()=>{Ee=!Ee,A()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{_&&(pe=[],U="已释放全部人工覆盖设备，自动节能策略已恢复托管。",A())}),e.querySelectorAll("[data-release-one]").forEach(I=>{I.addEventListener("click",()=>{if(!_)return;const T=I.dataset.releaseOne;pe=pe.filter(N=>N.id!==T),U="已恢复该设备的自动策略托管。",A()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach(I=>{I.addEventListener("click",()=>{Re=!Re,A()})}),e.querySelectorAll("[data-log-filter]").forEach(I=>{I.addEventListener("click",()=>{qe=I.dataset.logFilter??"all",A()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{$e=null,A()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach(I=>{I.addEventListener("click",()=>{if(!_)return;const T=I.dataset.ossMode;if(!T)return;z=T;const N=ys.find(H=>H.id===T);U=`已切换至「${N?.title??T}」模式（明日预测启动 ${N?.predictedStart??""}）。`,A()})}),e.querySelectorAll("[data-toggle-schedule]").forEach(I=>{I.addEventListener("click",()=>{if(!_)return;const T=I.dataset.toggleSchedule,N=he.find(H=>H.id===T);N&&(N.enabled=!N.enabled,U=`排程「${N.name}」已${N.enabled?"恢复启用":"临时暂停"}。`,A())})}),e.querySelectorAll("[data-rule-cat]").forEach(I=>{I.addEventListener("click",()=>{le=I.dataset.ruleCat??"all",A()})}),e.querySelectorAll("[data-expand-rule]").forEach(I=>{I.addEventListener("click",()=>{const T=I.dataset.expandRule??null;M=M===T?null:T,A()})}),e.querySelectorAll("[data-toggle-cbm]").forEach(I=>{I.addEventListener("click",()=>{if(!Pe)return;const T=Ie.find(N=>N.id===I.dataset.toggleCbm);T&&(T.enabled=!T.enabled,U=`工时维保规则「${T.name}」已${T.enabled?"启用":"停用"}。`,A())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach(I=>{I.addEventListener("click",async()=>{const T=$,N=v,H=I.dataset.toggleStrategyRule,de=g.rules.find(_e=>_e.id===H&&_e.projectId===T);if(!(!Pe||!de||q||O!==T||n.level==="all-projects")){W="";try{if(await t.toggleRuntimeRule(de.id,I.dataset.ruleNext==="true",de.version),ee||N!==v)return;const _e=await t.getRuntimeSettings(T);if(ee||N!==v)return;if(_e.projectId!==T||_e.rules.some(Ne=>Ne.projectId!==T))throw new Error("返回的规则范围与当前项目不一致。");g=_e,U="条件联动规则已更新。"}catch(_e){if(ee||N!==v)return;W=_e instanceof Error?_e.message:String(_e)}A()}})}),e.querySelectorAll("[data-toggle-create]").forEach(I=>{I.addEventListener("click",()=>{!oe&&!me||(me=!me,A())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",I=>{const T=I.currentTarget.value;if(r.includes(T)){c=T;const N=F();P=[$s(N[0])],W="",A()}});const Ke=e.querySelector('[data-role="new-scene-form"]');Ke?.querySelector('input[name="name"]')?.addEventListener("input",I=>{Me=I.currentTarget.value}),Ke?.querySelector('input[name="description"]')?.addEventListener("input",I=>{Te=I.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!oe||q)return;const I=F();P.push($s(I[0])),A()}),e.querySelectorAll("[data-del-draft-action]").forEach(I=>{I.addEventListener("click",()=>{if(!oe)return;const T=Number(I.dataset.delDraftAction);P.length>1&&(P.splice(T,1),A())})}),e.querySelectorAll("[data-draft-dev]").forEach(I=>{I.addEventListener("change",()=>{if(!oe)return;const T=P[Number(I.dataset.draftDev)];if(!T)return;T.deviceId=I.value;const N=F().find(H=>H.id===I.value);if(N&&!rr(N,T.command).ok){const H=$s(N);T.command=H.command,T.targetValue=H.targetValue}A()})}),e.querySelectorAll("[data-draft-cmd]").forEach(I=>{I.addEventListener("change",()=>{if(!oe)return;const T=P[Number(I.dataset.draftCmd)];T&&(T.command=I.value)})}),e.querySelectorAll("[data-draft-val]").forEach(I=>{I.addEventListener("change",()=>{if(!oe)return;const T=P[Number(I.dataset.draftVal)];T&&(T.targetValue=I.value)})});const at=e.querySelector("[data-scene-search]");en(at,I=>{const T=I.currentTarget,N=T.selectionStart??T.value.length;De=T.value,A();const H=e.querySelector("[data-scene-search]");H&&(H.focus(),H.setSelectionRange(N,N))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void Ae().then(A)),e.querySelectorAll("[data-exec-scene]").forEach(I=>{I.addEventListener("click",async()=>{if(!_)return;W="";const T=w.find(H=>H.id===I.dataset.execScene),N=v;try{if(!T||q||fe.has(T.floorId)||I.disabled)return;I.disabled=!0;const H=await t.executeScene(T.id);if(ee||N!==v)return;const de=cr(H,T);de==="pending"&&(xe.set(H.batchId,{scene:T,revision:0}),Xe(H.batchId,T.floorId,N)),$e=H,T.lastExecutedAt=H.createdAt,we.unshift({id:`cmd-${Date.now()}`,batchId:$e.batchId,at:"刚刚",source:"快捷场景",device:T?.name??"快捷场景",action:`${$e.receipts.length} 台设备联动下发`,status:de}),A()}catch(H){if(ee||N!==v)return;W=H instanceof Error?H.message:String(H),A()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async I=>{if(I.preventDefault(),!oe||q)return;const T=new FormData(I.currentTarget);Me=String(T.get("name")??Me),Te=String(T.get("description")??Te),W="";const N=c,H=N?ou(d,N):"";if(!H||!N||!r.includes(N)){W="当前无可用的已授权项目或楼层，无法创建场景。",A();return}const de=F(),_e=[];for(let Ne=0;Ne<P.length;Ne++){const Ge=P[Ne];if(!Ge.deviceId){W=`第 ${Ne+1} 条动作未选择有效目标设备。`,A();return}const ft=de.find(Ze=>Ze.id===Ge.deviceId);if(!ft||ft.floorId&&ft.floorId!==N){W=`第 ${Ne+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,A();return}const ht=rr(ft,Ge.command);if(!ht.ok){W=`第 ${Ne+1} 条动作指令与设备能力不匹配：${ht.error}`,A();return}const dt=au(Ge.command,Ge.targetValue);if(!dt.ok){W=`第 ${Ne+1} 条动作参数无效：${dt.error}`,A();return}_e.push({deviceId:Ge.deviceId,command:Ge.command,targetValue:dt.value})}try{await t.createScene({projectId:H,floorId:N,name:Me,description:Te,actions:_e}),Me="",Te="",await Ae(),me=!1,U=`快捷场景已保存（共绑定 ${_e.length} 条联动动作）。`,A()}catch(Ne){W=Ne instanceof Error?Ne.message:String(Ne),A()}})}A();const X=()=>{ee||(ee=!0,window.removeEventListener("hashchange",X),v+=1,D())};return window.addEventListener("hashchange",X,{once:!0}),X}function iu(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${Le("chevron-right",16)}</span></button>`}).join("")}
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
      </div>`).join("")}async function lu(e,t,a){let n="calendar",s=nn();const l=ho();let i=!1;const d=Na(await t.getSpatialTree(),a.scope);function u(qe){return qe.level!=="all-projects"&&d.projects.some(M=>M.id===qe.projectId)?qe.projectId:""}function $(qe=""){return{projectId:qe,calendar:{projectId:qe,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function r(qe){const M=d.projects.find(Z=>Z.id===qe)?.name??"当前项目",W=d.buildings.filter(Z=>Z.projectId===qe)[0],K=W?d.floors.find(Z=>Z.buildingId===W.id):void 0,fe=W?`${M} / ${W.name}`:M,xe=W&&K?`${W.name} ${K.name}`:fe;return[{id:"nr-1",groupName:"暖通运维组",scope:fe,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:xe,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${M}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let c=u(s),b="",w=0,g=!1,S="",x=$(""),m=x.calendar.workdayStart,h=x.calendar.workdayEnd,D=!0,v=[];const ee=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let q="flat";const O=t.mode!=="demo",J={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},z={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},le={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},$e={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let De=r(c),me="",Me="";async function Te(qe,M=!0){const U=++w;if(c=qe,b="",g=!!qe,S="",v=[],me="",Me="",De=r(qe),!qe){x=$(""),m=x.calendar.workdayStart,h=x.calendar.workdayEnd,g=!1,Re();return}M&&Re();try{const W=await t.getRuntimeSettings(qe);if(U!==w||c!==qe)return;x={...W,projectId:qe,calendar:{...W.calendar,projectId:qe}},b=qe,m=x.calendar.workdayStart,h=x.calendar.workdayEnd,g=!1,Re()}catch(W){if(U!==w||c!==qe)return;const K=Ia(W);b="",x=$(""),g=!1,S=K.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${K.detail}`,Re()}}function Ee(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(M=>{const U=pr[M];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===M}" data-stab="${M}">
                  ${Le(U.icon,16)}
                  <span>${U.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Re(){if(i&&l.deferWhileComposing(Re))return;const qe=!!c&&!g&&!S&&b===c&&x.projectId===c,M=a.scope.canEditSettings&&qe,U=a.scope.activeOverrides.find(ie=>ie.module==="settings"&&ie.status==="active"),W=d.projects.find(ie=>ie.id===c)?.name??"当前项目",K=qe?x.rules.filter(ie=>ie.category==="weather_area"):[],fe=qe?x.rules.filter(ie=>ie.category==="metering_carbon"):[],xe=qe?x.rules.filter(ie=>ie.category==="templates"):[],Z=pr[n];Ua(e,"settings",{scrollContext:[n,c,s],menu:Ee(),status:g?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?U?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Z.label}</h2>
                <p class="pacom-unified-subtitle">${Z.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:d,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${U?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${U.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(U.approvedBy)} ｜ 到期自动收回：${o(U.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(U.reason)}</span>
                      </div>
                    </div>`:""}
              ${me?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(me)}</span></div>`:""}
              ${S?`<div class="pacom-alert-banner">${o(S)}</div>`:""}
              ${Me?`<div class="pacom-alert-banner">${o(Me)}</div>`:""}

              ${c?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${qe?`版本 v${x.calendar.version}`:g?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(m)}" aria-label="工作日上班时间" ${M?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(h)}" aria-label="工作日下班时间" ${M?"":"disabled"} />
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
${O?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${D?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${D}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${M?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${qe?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${M?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${O?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${ee.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${ee.map(ie=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(ie.date)}</span><span class="pacom-badge pacom-badge--accent">${o(ie.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(ie.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(ie.id)}" ${M?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${M?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${M?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${M?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${M?"":"disabled"}>+ 添加例外</button>
                      </form>
                    </div>
                  </section>`}

                  ${v.length>0?`
                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">受影响的定时与夜间规则预览</h2>
                          <span class="pacom-row-sub">共 ${v.length} 条</span>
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
                                ${v.map(ie=>`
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
                      </section>`:""}`:O?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?Lo([...K,...fe],M):n==="guardrails"?Lo(xe,M):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!M||O?"disabled":""}>
                              <option value="regional_station" ${J.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${J.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(W)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(J.billingArea)}" aria-label="计费面积" ${M?"":"disabled"} />
                          </div>
                        </div>
                        ${Lo(K,M)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${q==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${q==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${q==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(J.tariffYuan)}" aria-label="综合电价" ${M?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(J.tariffPeak)}" aria-label="峰段电价" ${M?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(J.tariffFlat)}" aria-label="平段电价" ${M?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(J.tariffValley)}" aria-label="谷段电价" ${M?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${M?"":"disabled"}>
                              <option value="0.5271" ${J.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${J.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${Lo(fe,M)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${O?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!M||O?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(z.minTemp)}" aria-label="最低设定温度" ${M?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(z.maxTemp)}" aria-label="最高设定温度" ${M?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${M?"":"disabled"}>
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
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(z.readbackTimeoutSec)}" aria-label="回读超时阈值" ${M?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${O?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!M||O?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${Lo(xe,M)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o($e.dailyDigestTime)}" aria-label="每日简报发送时间" ${M?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${$e.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${M?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${$e.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${M?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(le.delayMin)}" aria-label="自动派单延迟分钟数" ${M?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${le.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${M?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${M?"":"disabled"}>
                                <option value="暖通运维组" ${le.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${le.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${le.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${le.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${M?"":"disabled"}>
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
                                ${De.map(ie=>`
                                    <tr>
                                      <td><strong>${o(ie.groupName)}</strong></td>
                                      <td>${o(ie.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(ie.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(ie.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${ie.enabled}" data-toggle-nr="${o(ie.id)}" aria-label="切换 ${o(ie.groupName)} 通知规则" ${M?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:d.projects.length?iu(d):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Re(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:ie=>{s=ie;const pe=u(ie);if(pe!==c||!qe){Te(pe,!0);return}Re()}}),e.querySelectorAll("[data-stab]").forEach(ie=>{ie.addEventListener("click",()=>{n=ie.dataset.stab??"calendar",me="",Me="",Re()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!M||O||(D=!D,me=`法定节假日自动跳过已${D?"开启":"关闭"}。`,Re())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",ie=>{if(ie.preventDefault(),!M||O)return;const pe=new FormData(ie.currentTarget);ee.push({id:`sd-${Date.now()}`,date:String(pe.get("date")??""),label:String(pe.get("label")??""),mode:String(pe.get("mode")??"保持工作日工况")}),me="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Re()}),e.querySelectorAll("[data-del-sd]").forEach(ie=>{ie.addEventListener("click",()=>{if(!M||O)return;const pe=ee.findIndex(we=>we.id===ie.dataset.delSd);pe>=0&&ee.splice(pe,1),Re()})}),e.querySelectorAll("[data-tariff-mode]").forEach(ie=>{ie.addEventListener("click",()=>{q=ie.dataset.tariffMode??"flat",Re()})}),e.querySelectorAll("[data-energy-field]").forEach(ie=>{ie.addEventListener("change",()=>{if(!M||O)return;const pe=ie.dataset.energyField;pe&&(J[pe]=ie.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!M||O||(me=q==="flat"?`能耗计费与气象口径已保存（面积 ${J.billingArea} m² ｜ 综合电价 ¥${J.tariffYuan}/kWh ｜ 因子 ${J.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${J.tariffPeak} / 平 ¥${J.tariffFlat} / 谷 ¥${J.tariffValley}）。`,Re())}),e.querySelectorAll("[data-guard-field]").forEach(ie=>{ie.addEventListener("change",()=>{if(!M||O)return;const pe=ie.dataset.guardField;pe&&(z[pe]=ie.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!M||O||(me=`控制保护参数已保存（温区 ${z.minTemp}–${z.maxTemp}°C ｜ 超时 ${z.readbackTimeoutSec}s）。`,Re())}),e.querySelectorAll("[data-auto-wo]").forEach(ie=>{ie.addEventListener("change",()=>{if(!M)return;const pe=ie.dataset.autoWo;pe&&(le[pe]=ie.value),me="超时自动派单配置已更新。",Re()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(ie=>{ie.addEventListener("click",()=>{if(!M)return;const pe=ie.dataset.toggleAutowo;pe&&(le[pe]=!le[pe],me="自动派单保护策略已更新。",Re())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",ie=>{M&&($e.dailyDigestTime=ie.currentTarget.value,me=`每日晨间简报发送时刻已更新为 ${$e.dailyDigestTime}。`,Re())}),e.querySelectorAll("[data-notify-key]").forEach(ie=>{ie.addEventListener("click",()=>{if(!M)return;const pe=ie.dataset.notifyKey;pe&&($e[pe]=!$e[pe],me="消息通知偏好已更新。",Re())})}),e.querySelectorAll("[data-toggle-nr]").forEach(ie=>{ie.addEventListener("click",()=>{if(!M)return;const pe=De.find(we=>we.id===ie.dataset.toggleNr);pe&&(pe.enabled=!pe.enabled,me=`工作组「${pe.groupName}」的分流推送规则已${pe.enabled?"启用":"停用"}。`,Re())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",ie=>{M&&(m=ie.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",ie=>{M&&(h=ie.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!qe||!c)return;const ie=w,pe=c;Me="";try{const we=await t.previewCalendarImpact(pe,m,h);if(ie!==w||c!==pe)return;v=we,Re()}catch(we){if(ie!==w||c!==pe)return;Me=we instanceof Error?we.message:String(we),Re()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!M||!c||b!==c||x.projectId!==c)return;const ie=w,pe=c,we=x.calendar.version;Me="";try{const Ie=await t.saveWorkCalendar(pe,m,h,we);if(ie!==w||c!==pe)return;x={...x,calendar:{...Ie,projectId:pe}},m=Ie.workdayStart,h=Ie.workdayEnd,me=`工作时间配置已保存至 v${Ie.version}（工作日 ${Ie.workdayStart}–${Ie.workdayEnd}）`,v=[],Re()}catch(Ie){if(ie!==w||c!==pe)return;Me=Ie instanceof Error?Ie.message:String(Ie),Re()}}),e.querySelectorAll("[data-toggle-rule]").forEach(ie=>{ie.addEventListener("click",async()=>{if(!M||!c||b!==c||x.projectId!==c)return;const pe=ie.dataset.toggleRule,we=x.rules.find(F=>F.id===pe);if(!we)return;const Ie=w,P=c;Me="";try{if(await t.toggleRuntimeRule(pe,ie.dataset.ruleNext==="true",we.version),Ie!==w||c!==P)return;const F=await t.getRuntimeSettings(P);if(Ie!==w||c!==P)return;x={...F,projectId:P,calendar:{...F.calendar,projectId:P}},b=P,me="策略状态与版本回执已更新。",Re()}catch(F){if(Ie!==w||c!==P)return;Me=F instanceof Error?F.message:String(F),Re()}})})}await Te(c,!1)}const ur="pacom.web.sidebar.collapsed",ru=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,wi=[{id:"home",label:Aa.home,icon:"building-2"},{id:"analysis",label:Aa.analysis,icon:"chart-column"},{id:"alarms",label:Aa.alarms,icon:"triangle-alert"},{id:"scenes",label:Aa.scenes,icon:"sparkles"},{id:"settings",label:Aa.settings,icon:"settings-2"},{id:"deployment",label:Aa.deployment,icon:"network"}];function Si(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(Aa,e)?e:"home"}function Nt(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const Dn=new WeakMap;function mu(e){Dn.get(e)?.()}async function fu(e,t,a,n,s,l){Dn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:d}=Kc(t);let u=a;const $=new Map;let r=Si(),c=oa.persistent.getItem(ur)==="1";const b=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",w=window.matchMedia("(max-width: 850px)");let g=!1,S=!1,x=!1,m="",h=!1,D=!1,v=!1;Dn.set(e,()=>{v=!0,d(),Dn.delete(e)});function ee(T){return u.orgId||u.orgName?[{id:u.orgId??"org-current",name:u.orgName??"当前机构",projectCount:T}]:u.scope.deploymentAccess==="project-directory"||T===0&&u.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:T}]}const q=()=>u.scope.deploymentAccess==="project-directory";let O=!q()&&i.listOrganizations?await i.listOrganizations().catch(()=>ee(u.scope.allowedProjectIds.length)):ee(u.scope.allowedProjectIds.length);if(v)return;let J=i.getActiveOrganizationId?.()||O[0]?.id||"",z="",le=!1,$e=null,De=0,me={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function Me(T){return u.scope.visibleModules.includes(T)}function Te(){if(Me(r))return;const T=wi.find(N=>Me(N.id));if(!T&&!Me("account"))throw new Error("当前账号没有可访问的工作区。");r=T?.id??"account",history.replaceState(null,"","#"+r)}Te();function Ee(){return O.find(T=>T.id===J)??O[0]??{id:u.orgId??"",name:u.orgName??"暂无机构信息",projectCount:0}}function Re(T){if(i.mode==="demo"&&T.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const N=T.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Nt(N)}</span>`}async function qe(T,N=M){if(!q()&&i.listOrganizations){const H=await i.listOrganizations().catch(()=>ee(T??u.scope.allowedProjectIds.length));if(N!==M||D||v)return;O=H,J=i.getActiveOrganizationId?.()||O[0]?.id||""}else O=ee(T??u.scope.allowedProjectIds.length),J=O[0]?.id??""}let M=0,U="loading",W=[],K=[],fe=new Map;async function xe(){if(D||v)return;const T=++M;U="loading";let N=!1;const H=de=>de.catch(()=>(N=!0,[]));W=[],K=[],fe=new Map,me={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const de=Na(await i.getSpatialTree(),u.scope);if(T!==M)return;const _e=new Map(de.projects.map(yt=>[yt.id,yt.name])),Ne=new Map(de.buildings.map(yt=>[yt.id,[_e.get(yt.projectId),yt.name].join(" / ")]));if(q()){const yt=(St,ea,Ht,Wt,ta)=>({id:St,title:ea,category:Ht,hash:"#deployment?sec="+Wt+"&scope="+encodeURIComponent(ta)});K=[...de.projects.map(St=>yt(St.id,St.name,"项目","projects","project:"+St.id)),...de.buildings.map(St=>yt(St.id,Ne.get(St.id),"楼宇","buildings","building:"+St.projectId+":"+St.id)),...de.floors.map(St=>{const ea=de.buildings.find(Ht=>Ht.id===St.buildingId);return yt(St.id,Ne.get(ea.id)+" / "+St.name,"楼层","floors","floor:"+ea.projectId+":"+ea.id+":"+St.id)})];return}K=[...de.projects.map(yt=>({id:yt.id,title:yt.name,category:"项目",hash:"#home?project="+encodeURIComponent(yt.id)})),...de.buildings.map(yt=>({id:yt.id,title:Ne.get(yt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(yt.id)})),...de.floors.map(yt=>({id:yt.id,title:[Ne.get(yt.buildingId),yt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(yt.id)}))],pe(),await qe(de.projects.length,T);const Ge=[],ft=[],ht=[],dt=[],Ze=new Map,qt=[];for(let yt=0;yt<de.floors.length;yt+=6){if(T!==M)return;await Promise.all(de.floors.slice(yt,yt+6).map(async St=>{const[ea,Ht,Wt,ta]=await Promise.all([H(i.getFloorDevices(St.id)),Me("alarms")?H(i.listAlarms(St.id)):[],Me("alarms")?H(i.listWorkOrders(St.id)):[],Me("scenes")?H(i.listScenes(St.id)):[]]),nt=de.buildings.find(zt=>zt.id===St.buildingId),gt=[de.projects.find(zt=>zt.id===nt?.projectId)?.name,nt?.name,St.name].filter(Boolean).join(" / ");if(Me("deployment")){const zt="#deployment?sec=floors&floor="+encodeURIComponent(St.id);St.plan&&qt.push({id:St.id,title:gt+" · 楼层图",category:"图纸",hash:zt});for(const sa of i.listFloorDocs?await H(i.listFloorDocs(St.id)):[])qt.push({id:sa.id,title:gt+" · "+sa.name,category:sa.category,hash:zt+"&tab=docs"})}for(const zt of ea)zt.floorId===St.id&&(!u.scope.allowedZoneIds?.length||u.scope.allowedZoneIds.includes(zt.logicalZoneId??""))&&(Ge.push(zt),Ze.set(zt.id,gt));const Je=Wi(St.id,u.scope,ea,Ht,Wt);ft.push(...Je.alarms),ht.push(...Je.orders);const _a=new Set(Ge.map(zt=>zt.id));dt.push(...ta.filter(zt=>zt.floorId===St.id&&(!u.scope.allowedZoneIds?.length||zt.actions.every(sa=>_a.has(sa.deviceId)))))}))}if(T!==M)return;W=qt.sort((yt,St)=>yt.title.localeCompare(St.title,"zh-CN",{numeric:!0})),fe=Ze,me={devices:Ge,zones:de.zones,alarms:ft,workOrders:ht,scenes:dt},De=ft.filter(yt=>yt.status==="active").length,B()}catch{N=!0}finally{T===M&&(U=N?"partial":"ready",pe())}}function Z(){const T=wi.filter(H=>Me(H.id));let N=!1;return T.map(H=>`
        ${(H.id==="settings"||H.id==="deployment")&&!N?(N=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${H.id}" data-route="${H.id}" aria-current="${r===H.id?"page":"false"}" aria-label="${H.label}" title="${H.label}">
          ${Le(H.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${H.label}</span>
          ${H.id==="alarms"&&De>0?`<span class="pacom-nav-count" title="待处理告警 ${De} 条">${De}</span>`:""}
        </a>`).join("")}function ie(){const T=z.trim().toLowerCase(),N=wi.filter(Ze=>Me(Ze.id)),H=T?N.filter(Ze=>Ze.label.toLowerCase().includes(T)).slice(0,4):N,de=T?me.devices.filter(Ze=>`${Ze.name} ${Ze.id} ${Ze.category} ${fe.get(Ze.id)??""}`.toLowerCase().includes(T)).slice(0,5):me.devices.slice(0,3),_e=T?me.zones.filter(Ze=>Ze.name.toLowerCase().includes(T)).slice(0,3):[],Ne=Me("alarms")?T?me.alarms.filter(Ze=>`${Ze.title} ${Ze.message} ${Ze.id}`.toLowerCase().includes(T)).slice(0,4):me.alarms.filter(Ze=>Ze.status==="active").slice(0,2):[],Ge=Me("alarms")?T?me.workOrders.filter(Ze=>`${Ze.title} ${Ze.id}`.toLowerCase().includes(T)).slice(0,3):[]:[],ft=Me("scenes")?T?me.scenes.filter(Ze=>`${Ze.name} ${Ze.description}`.toLowerCase().includes(T)).slice(0,3):[]:[],ht=Me("deployment")?T?W.filter(Ze=>`${Ze.title} ${Ze.category}`.toLowerCase().includes(T)).slice(0,4):W.slice(0,2):[],dt=[];if(T){const Ze=T.split(/\s+/),qt=K.filter(yt=>Ze.every(St=>yt.title.toLowerCase().includes(St))).slice(0,6);qt.length&&dt.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+qt.map(yt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Nt(yt.hash)}"><span>${Nt(yt.title)}</span><span class="pacom-badge pacom-badge--neutral">${yt.category}</span></button>`).join(""))}return de.length&&dt.push(`<div class="pacom-search-group">${T?"设备（首页）":"常用设备直达"}</div>`+de.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ze.floorId)}&amp;device=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.name)}<small class="pacom-row-sub" style="display:block">${Nt(fe.get(Ze.id)??"")}</small></span><span class="pacom-badge ${Ze.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${Ze.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),_e.length&&dt.push('<div class="pacom-search-group">功能区</div>'+_e.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(Ze.floorId)}&amp;zone=${encodeURIComponent(Ze.id)}"><span>${Nt(Ze.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Ne.length&&dt.push(`<div class="pacom-search-group">${T?"告警":"待处理告警"}</div>`+Ne.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.title)}</span><span class="pacom-badge pacom-badge--warning">${Ze.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ge.length&&dt.push('<div class="pacom-search-group">运维工单</div>'+Ge.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(Ze.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ft.length&&dt.push('<div class="pacom-search-group">场景</div>'+ft.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Nt(Ze.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ht.length&&dt.push('<div class="pacom-search-group">图纸与工程文档</div>'+ht.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ze.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Nt(Ze.title)}</span><span class="pacom-badge pacom-badge--neutral">${Nt(Ze.category)}</span></button>`).join("")),H.length&&dt.push('<div class="pacom-search-group">工作区</div>'+H.map(Ze=>`<button type="button" class="pacom-search-hit" data-search-hash="#${Ze.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Le(Ze.icon,14)}${Nt(Ze.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),U!=="ready"&&dt.push(`<div class="pacom-nav-empty" role="status">${U==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),dt.length?dt.join(""):`<div class="pacom-nav-empty">未找到与「${Nt(z)}」匹配的设备、区域、告警、工单或图纸</div>`}function pe(){const T=e.querySelector('[data-role="cmd-body"]');if(!le||!T)return;const N=document.activeElement,H=N&&T.contains(N)?N.dataset.searchHash:void 0;T.innerHTML=ie(),we(T),H&&(T.querySelector(`[data-search-hash="${CSS.escape(H)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function we(T){T.querySelectorAll("[data-search-hash]").forEach(N=>{N.addEventListener("click",()=>{const H=N.dataset.searchHash||"#home";le=!1,z="",F(),g=!1,window.location.hash===H?(r=Si(),oe(!0)):window.location.hash=H})})}function Ie(){le=!1,F();const T=w.matches&&!g?"mobile-menu-btn":"open-cmd";($e?.isConnected?$e:e.querySelector(`[data-role="${T}"]`))?.focus(),$e=null}function P(){const T=document.activeElement;$e=T instanceof HTMLElement&&T!==document.body?T:null,S=!1,L(),le=!0,F()}function F(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!le)return;const T=document.createElement("div");T.className="pacom-cmd-scrim",T.dataset.role="cmd-scrim",T.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Le("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Nt(z)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${ie()}
        </div>
      </div>
    `,e.appendChild(T),T.addEventListener("click",de=>{de.target===T&&Ie()});const N=T.querySelector('[data-role="cmd-input"]'),H=T.querySelector('[data-role="cmd-body"]');H&&we(H),T.addEventListener("keydown",de=>{if(de.isComposing||de.keyCode===229)return;const _e=Array.from(T.querySelectorAll("[data-search-hash]")),Ne=_e.indexOf(document.activeElement);if(_e.length&&(de.key==="ArrowDown"||de.key==="ArrowUp"))de.preventDefault(),_e[de.key==="ArrowDown"?(Ne+1)%_e.length:Ne<=0?_e.length-1:Ne-1]?.focus();else if(de.key==="Tab"){const Ge=_e.at(-1)??N;de.shiftKey&&document.activeElement===N?(de.preventDefault(),Ge?.focus()):!de.shiftKey&&document.activeElement===Ge&&(de.preventDefault(),N?.focus())}}),N?.focus(),N?.addEventListener("input",de=>{z=de.currentTarget.value,pe()})}function te(){return!q()&&u.role==="org_admin"&&!!i.createOrganization}function he(){if(!S)return"";const T=u.displayName.slice(0,1)||"U",N=te();return`
      <div class="pacom-org-popover ${c?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${m?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Nt(m)}</div>`:""}
        ${O.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':O.map(H=>{const de=H.id===J;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${de}" data-pop-org="${Nt(H.id)}" ${h?"disabled":""}>
                    ${Re(H)}
                    <span class="pacom-pop-text">
                      <b>${Nt(H.name)}</b>
                      <small>${H.projectCount>0?`${H.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${de?Le("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${N?x?`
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
          <span class="pacom-pop-avatar" aria-hidden="true">${Nt(T)}</span>
          <span class="pacom-pop-text">
            <b>${Nt(u.displayName)}</b>
            <small>${Nt(u.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Le("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let Ae=null,Xe=0,A=null;function X(){const T=e.querySelector(".pacom-skip-to-content");T&&(T.hidden=!A);const N=w.matches&&A?e.querySelector(".pacom-mobile-bar"):A;l?.(N)}function Q(T){T.target instanceof HTMLElement&&(A=T.target,X())}function ge(){Xe++,A=null,X(),Ae?.(),Ae=null}async function se(T){ge(),r!=="deployment"&&$.clear();const N=Xe,H=new Proxy(i,{get(_e,Ne){const Ge=Reflect.get(_e,Ne);if(typeof Ge!="function")return Ge;const ft=()=>{if(N!==Xe)throw new DOMException("工作区已关闭","AbortError")};return(...ht)=>{ft();const dt=Ge.apply(_e,ht);return dt instanceof Promise?dt.then(Ze=>(ft(),Ze)):dt}}}),de=_e=>{N===Xe?Ae=_e??null:_e?.()};Te(),document.title=`${Aa[r]} ｜ PACOM Station`;try{switch(r){case"home":de(await Xp(T,H,u));return;case"analysis":await $d(T,H,u);return;case"alarms":await rd(T,H,u);return;case"scenes":de(await su(T,H,u));return;case"settings":await lu(T,H,u);return;case"deployment":de(await Wp(T,H,u,Ee().name,_e=>{N!==Xe||v||D||(u=_e,s?.(_e),B(),xe())},$));return;case"account":await ad(T,H,u,_e=>{N===Xe&&(u=_e,s?.(_e),B(),L())},ye);return}}catch(_e){if(N===Xe)throw _e}}async function ye(){S=!1,g=!1,le=!1,xl(),I();try{await i.logout()}finally{window.location.hash="#login",n()}}function B(){const T=e.querySelector('[data-role="nav-list"]');if(!T)return;const N=document.activeElement,H=N instanceof HTMLElement&&T.contains(N)?N.dataset.route:void 0;T.innerHTML=Z(),H&&T.querySelector(`[data-route="${CSS.escape(H)}"]`)?.focus({preventScroll:!0})}function L(){e.querySelector('[data-role="org-popover"]')?.remove();const T=e.querySelector('[data-role="org-menu-btn"]');if(T&&T.setAttribute("aria-expanded",String(S)),!S)return;const N=document.createElement("div");N.innerHTML=he().trim();const H=N.firstElementChild;H&&(e.appendChild(H),_())}async function ce(T){if(!i.switchOrganization||h)return;h=!0,m="";const N=nn();let H=!1;D=!0,$.clear(),s?.(null),M++,ge(),d(),S=!1,le=!1,De=0,W=[],K=[],fe.clear(),me={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},xl();const de=(Ne,Ge=!1)=>{v||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Nt(Ne)}</p>${Ge?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void _e()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void ye()))},_e=async()=>{de("正在确认机构和访问范围…");try{const Ne=await i.getSession();if(v)return;if(!Ne){I(),window.location.hash="#login",n();return}if(H&&(Ne.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==T)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ge,ft]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(v)return;u=Ne,s?.(Ne),O=ft??ee(Ge.projects.length),J=Ne.orgId??i.getActiveOrganizationId?.()??"",$a({level:"all-projects"}),D=!1,h=!1,g=!1,x=!1,r="home",history.replaceState(null,"","#home"),await oe(!0),xe()}catch(Ne){de(Ne instanceof Error?Ne.message:"机构权限加载失败。",!0)}};de("正在切换机构…");try{await i.switchOrganization(T),H=!0,v||await _e()}catch(Ne){if(v)return;typeof Ne=="object"&&Ne!==null&&"status"in Ne&&Ne.status===403?(D=!1,h=!1,S=!0,m=Ne instanceof Error?Ne.message:"无权切换机构",s?.(u),$a(N),await oe(!0),xe()):de(Ne instanceof Error?Ne.message:"未能确认机构切换结果。",!0)}}function _(){e.querySelectorAll("[data-pop-org]").forEach(T=>{T.addEventListener("click",()=>{const N=T.dataset.popOrg;if(N){if(N===J){S=!1,m="",L();return}ce(N)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",T=>{T.stopPropagation(),m="",x=!x,L(),x&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async T=>{if(T.preventDefault(),!te()||!i.createOrganization||h)return;const N=new FormData(T.currentTarget),H=String(N.get("orgName")??"").trim();if(!H)return;h=!0,m="",L();let de;try{de=await i.createOrganization(H)}catch(_e){h=!1,m=_e instanceof Error&&_e.message.trim()?_e.message.trim():"新建机构失败，请稍后重试。",L();return}h=!1,await ce(de.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(T=>{T.addEventListener("click",()=>{S=!1,x=!1,g=!1,r="account",window.location.hash==="#account"?oe(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{ye()})}async function oe(T){if(D||v)return;const N=e.querySelector('[data-role="main-stage"]');if(!T&&N){const de=e.querySelector(".pacom-nav-rail");de&&(de.classList.toggle("is-collapsed",c&&!w.matches),de.classList.toggle("is-mobile-open",g),de.inert=w.matches&&!g);const _e=e.querySelector('[data-role="mobile-scrim"]');_e&&_e.classList.toggle("is-open",g),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(g)),L();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${r}-content" hidden>跳至${r==="deployment"?"部署":Aa[r]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${g}" aria-label="打开导航菜单">
            ${Le("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${Aa[r]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Nt(u.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${g?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${c&&!w.matches?"is-collapsed":""} ${g?"is-mobile-open":""}" aria-label="主导航" ${w.matches&&!g?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${ru}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${c?"展开侧栏":"收起侧栏"}" aria-label="${c?"展开侧栏":"收起侧栏"}">
              ${Le("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${b}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Le("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${b}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Z()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${r==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${S}" aria-label="${Nt(Ee().name)}，机构与账户" title="${Nt(Ee().name)} ｜ ${Nt(u.displayName)}">
              ${Re(Ee())}
              <span class="pacom-org-name">${Nt(Ee().name)}</span>
              ${Le("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{c=!c,S=!1,oa.persistent.setItem(ur,c?"1":"0");const de=e.querySelector(".pacom-nav-rail"),_e=e.querySelector('[data-role="toggle-sidebar"]');de&&de.classList.toggle("is-collapsed",c),_e&&(_e.title=c?"展开侧栏":"收起侧栏",_e.setAttribute("aria-label",_e.title),_e.innerHTML=Le("panel-left",16)),L()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",P),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{g=!g,oe(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{g=!1,S=!1,oe(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",de=>{de.stopPropagation(),S=!S,S||(m=""),L()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",de=>{if(de.button!==0||de.ctrlKey||de.metaKey||de.shiftKey||de.altKey)return;const _e=de.target instanceof Element?de.target.closest("a[data-route]"):null;_e?.dataset.route===r&&(g&&_e.hash!==window.location.hash||(de.preventDefault(),g&&(g=!1,oe(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",de=>{de.preventDefault(),g&&(g=!1,oe(!1));const _e=e.querySelector(".pacom-workspace-content");_e&&(_e.scrollTop=0,_e.focus())}),L(),F();const H=e.querySelector('[data-role="main-stage"]');H&&await se(H)}const Pe=T=>{const N=T.target;S&&!N?.closest('[data-role="org-popover"]')&&!N?.closest('[data-role="org-menu-btn"]')&&(S=!1,m="",L())},it=T=>{if(T.isComposing||T.keyCode===229||D||v)return;const N=(T.metaKey||T.ctrlKey)&&T.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){N&&T.preventDefault();return}if(N){T.preventDefault(),le?Ie():P();return}T.key==="Escape"&&(le?(T.preventDefault(),T.stopImmediatePropagation(),Ie()):S?(T.preventDefault(),T.stopImmediatePropagation(),S=!1,m="",L(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):g&&(T.preventDefault(),T.stopImmediatePropagation(),g=!1,oe(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},Ke=()=>{if(D||v)return;d(),r=Si(),S=!1,g=!1,le=!1,oe(!0),xe()},at=()=>{g=!1,X(),oe(!1)};function I(){v=!0,$.clear(),M++,ge(),d(),e.removeEventListener("pacom-workspace-header",Q),document.removeEventListener("click",Pe),document.removeEventListener("keydown",it,!0),w.removeEventListener("change",at),window.removeEventListener("hashchange",Ke),Dn.get(e)===I&&Dn.delete(e)}Dn.set(e,I),e.addEventListener("pacom-workspace-header",Q),document.addEventListener("click",Pe),document.addEventListener("keydown",it,!0),w.addEventListener("change",at),window.addEventListener("hashchange",Ke),await oe(!0),xe()}const Xa=["password","sms"];function xi(e){return/^[^\s@]+@[^\s@]+$/.test(Bt(e))}function ki(e){const t=Us(e);return t==="cn"||t==="phone"}const Fo=new WeakMap;function gu(e){Fo.get(e)?.()}function vu(e,t,a,n){Fo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),d=s.has("password-email"),u=d&&!l&&!i,$=l&&!d&&!i,r=Rc(s),c=r??"登录账号",b=typeof a=="function"?void 0:a.reconnect;let w=!1,g=!1;const S=(n?.prefillAccount??"").trim();let x=u&&!xi(S)?"":S,m="",h=ki(S)?S:"",D="",v=!1,ee=(n?.notice??"").trim(),q={},O="",J=!1,z="",le=0,$e=null,De=0,me=null,Me=1,Te="",Ee="",Re="",qe="",M=!1,U=!1,W={},K="",fe=0,xe=null,Z=0,ie=null,pe=null,we=null,Ie=null,P=!1;const F=Ji(e);function te(N){N.key==="Escape"&&me&&(N.preventDefault(),oe())}function he(){le=0,$e!==null&&(window.clearInterval($e),$e=null)}function Ae(){fe=0,xe!==null&&(window.clearInterval(xe),xe=null)}function Xe(){pe?.(),pe=null,we?.(),we=null}function A(){P=!0,Ie?.(),Ie=null,Xe(),F.destroy(),he(),Ae(),document.removeEventListener("keydown",te),e.classList.remove("bare-login"),Fo.get(e)===A&&Fo.delete(e)}document.addEventListener("keydown",te),Fo.set(e,A);function X(N=60){he(),le=N,$e=window.setInterval(()=>{le-=1,le<=0&&he();const H=e.querySelector('[data-act="send-sms"]');H&&(H.disabled=le>0,H.textContent=le>0?`${le} 秒后重发`:z?"重新获取":"获取验证码")},1e3)}function Q(N=60){Ae(),fe=N,xe=window.setInterval(()=>{fe-=1,fe<=0&&Ae();const H=e.querySelector('[data-act="reset-resend"]');H&&(H.disabled=fe>0||U,H.textContent=fe>0?`${fe} 秒后重发`:"重新获取")},1e3)}function ge(N){ee=N.trim();const H=e.querySelector('[data-role="login-notice"]');if(!ee){H?.remove();return}if(H){const _e=H.querySelector("span");_e&&(_e.textContent=ee);return}const de=e.querySelector(".au-h1");de&&de.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${co}<span>${o(ee)}</span></div>`)}function se(){const N=e.querySelector("#au-login-ferr");if(N)if(O){N.hidden=!1;const H=N.querySelector('[data-role="ferr-text"]');H&&(H.textContent=O)}else N.hidden=!0}function ye(N){const H=e.querySelector(`.au-field[data-f="${N}"]`),de=e.querySelector(`#au-${N}`),_e=e.querySelector(`#au-${N}-err`),Ne=q[N]??"";H?.classList.toggle("bad",!!Ne),de?.setAttribute("aria-invalid",Ne?"true":"false"),_e&&(_e.textContent=Ne)}function B(N,H){const de=N.querySelector(`.au-field[data-f="${H}"]`),_e=N.querySelector(`#au-${H}`),Ne=N.querySelector(`#au-${H}-err`),Ge=W[H]??"";de?.classList.toggle("bad",!!Ge),_e?.setAttribute("aria-invalid",Ge?"true":"false"),Ne&&(Ne.textContent=Ge)}function L(N){const H=N.querySelector("#au-rs-ferr");if(H)if(K){H.hidden=!1;const de=H.querySelector('[data-role="rs-ferr-text"]');de&&(de.textContent=K)}else H.hidden=!0}function ce(){const N=e.querySelector('form[data-form="login"] fieldset'),H=e.querySelector('form[data-form="login"] button[type="submit"]');N&&(N.disabled=J),H&&(H.disabled=J,H.innerHTML=J?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function _(N,H){F.close(),ie=H??(document.activeElement instanceof HTMLElement?document.activeElement:null),me=N,Ke(),N==="reset"?e.querySelector(Me===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function oe(N=!0){if(!me)return;F.close(),me=null,Z+=1,U=!1,Ae(),Xe(),Ke();const H=ie;ie=null,N&&H&&document.contains(H)&&H.focus({preventScroll:!0})}function Pe(N){const H=N?"au-account-scrim is-no-anim":"au-account-scrim";if(Me===1){const _e=Te.trim().length>0&&!U;return`
        <div class="${H}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Uo}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":Cs["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${U?"disabled":""}>
                  <div class="au-field ${W.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Te)}" aria-invalid="${W.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(W.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${K?"":"hidden"}>
                    ${un}
                    <span data-role="rs-ferr-text">${o(K)}</span>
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
      <div class="${H}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Uo}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${co}<span>如该账户已注册，验证码已发送至 ${o(Ee)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${U?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${U?"disabled":""}>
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Re)}" aria-invalid="${W.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${fe>0||U?"disabled":""}>
                      ${fe>0?`${fe} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(W.rs_code??"")}</p>
                </div>

                <div class="au-field ${W.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${ro("au-rs-pwd-info","设置新密码说明",Oi)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${M?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(qe)}" aria-invalid="${W.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${M?"隐藏密码":"显示密码"}">
                      ${M?vn:gn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(W.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${K?"":"hidden"}>
                  ${un}
                  <span data-role="rs-ferr-text">${o(K)}</span>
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
    `}function it(N){return me?me==="reset"?Pe(N):me==="contact"?Gr():"":""}function Ke(){const N=e.querySelector('[data-role="modal-host"]');if(!N)return;const H=N.childElementCount>0;if(Xe(),F.close(),N.innerHTML=it(H),!me)return;pe=Jr(N.querySelector(".au-account-dlg")),we=Xr(N),N.querySelectorAll('[data-act="close-modal"]').forEach(ft=>{ft.addEventListener("click",()=>oe())}),N.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ft=>{ft.target===ft.currentTarget&&oe()});const de=N.querySelector("#au-rs_id"),_e=N.querySelector('[data-role="reset-submit"]');de?.addEventListener("input",()=>{Te=de.value,_e&&(_e.disabled=Te.trim().length===0||U),(W.rs_id||K)&&(delete W.rs_id,K="",B(N,"rs_id"),L(N))}),N.querySelector("#au-reset-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),U)return;W={},K="";const ht=Bt(de?.value??Te);Te=ht;const dt=Is(ht);if(dt){W.rs_id=dt,B(N,"rs_id"),de?.focus({preventScroll:!0});return}const Ze=++Z;U=!0,Ke();try{const qt=await t.sendVerificationCode({target:ht,purpose:"reset"});if(P||me!=="reset"||Ze!==Z)return;U=!1,Ee=qt.maskedTarget||mn(ht),Re="",qe="",W={},K="",Me=2,Q(qt.cooldownSeconds||60),Ke(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(qt){if(P||me!=="reset"||Ze!==Z)return;U=!1,K=qt instanceof Error?qt.message:"暂时无法发送验证码，请稍后再试。",Ke(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),N.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{U||(Z+=1,Ae(),Me=1,Re="",qe="",W={},K="",Ke(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Ne=N.querySelector("#au-rs_code"),Ge=N.querySelector("#au-rs_pwd");Ne?.addEventListener("input",()=>{Re=Ne.value.replace(/\D/g,"").slice(0,6),Ne.value=Re,(W.rs_code||K)&&(delete W.rs_code,K="",B(N,"rs_code"),L(N))}),Ge?.addEventListener("input",()=>{qe=Ge.value,(W.rs_pwd||K)&&(delete W.rs_pwd,K="",B(N,"rs_pwd"),L(N))}),N.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ft=>{M=!M;const ht=ft.currentTarget;if(Ge){const dt=Ge.selectionStart,Ze=Ge.selectionEnd;Ge.type=M?"text":"password",Ge.focus({preventScroll:!0}),dt!==null&&Ze!==null&&Ge.setSelectionRange(dt,Ze)}ht.setAttribute("aria-label",M?"隐藏密码":"显示密码"),ht.innerHTML=M?vn:gn}),N.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(fe>0||U)return;const ft=Bt(Te),ht=++Z,dt=N.querySelector('[data-act="reset-resend"]');dt&&(dt.disabled=!0,dt.textContent="发送中…"),K="",L(N);try{const Ze=await t.sendVerificationCode({target:ft,purpose:"reset"});if(P||me!=="reset"||Me!==2||ht!==Z)return;Ee=Ze.maskedTarget||mn(ft),Q(Ze.cooldownSeconds||60),dt&&(dt.disabled=!0,dt.textContent=`${fe} 秒后重发`),Ne?.focus({preventScroll:!0})}catch(Ze){if(P||me!=="reset"||Me!==2||ht!==Z)return;dt&&(dt.disabled=!1,dt.textContent="重新获取"),K=Ze instanceof Error?Ze.message:"暂时无法发送验证码，请稍后再试。",L(N)}}),N.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ft=>{if(ft.preventDefault(),U)return;W={},K="",/^\d{6}$/.test(Re.trim())||(W.rs_code="请输入 6 位验证码");const ht=Ni(qe);if(ht&&(W.rs_pwd=ht),B(N,"rs_code"),B(N,"rs_pwd"),L(N),Object.keys(W).length>0){const Ze=Object.keys(W)[0];N.querySelector(`#au-${Ze}`)?.focus({preventScroll:!0});return}const dt=Bt(Te);U=!0,Ke();try{if(await t.confirmPasswordReset({account:dt,verificationCode:Re.trim(),newPassword:qe}),P)return;oe(!1),x=u&&!xi(dt)?"":dt,m="",ki(dt)&&(h=dt),O="",q={},w?I("password",!1):(at(),se()),ge("密码已重置，请使用新密码登录"),e.querySelector(x?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(Ze){if(P||me!=="reset")return;U=!1,K=Ze instanceof Error?Ze.message:"验证码不正确或已过期，请检查后重试。",Ke(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function at(){F.close();const N=`
      <span data-role="login-novcode-wrap" ${z?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,H=w?`
        <div class="au-field ${q.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(h)}" aria-invalid="${q.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${le>0?"disabled":""}>
              ${le>0?`${le} 秒后重发`:z?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(q.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!b?Cs["sms-login"]:z?`验证码已发送至 ${o(z)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${q.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${c}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${u?"email":$?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(x)}" aria-invalid="${q.id?"true":"false"}" />
          </div>
          ${r?"":`<p class="au-hint" role="status">${Pc}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(q.id??"")}</p>
        </div>
      `,de=w?`
        <div class="au-field ${q.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${N}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(D)}" aria-invalid="${q.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${o(q.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${q.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${g?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(m)}" aria-invalid="${q.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${g?"隐藏密码":"显示密码"}">
              ${g?vn:gn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(q.pwd??"")}</p>
        </div>
      `,_e=e.querySelector('[data-role="fields-host"]');if(_e){if(_e.setAttribute("aria-labelledby",w?"au-tab-sms":"au-tab-password"),_e.innerHTML=`${H}${de}`,b){_e.querySelectorAll("input").forEach(Ne=>{Ne.readOnly=!0}),_e.querySelectorAll("button").forEach(Ne=>{Ne.disabled=!0});return}T(_e)}}function I(N,H=!1){const de=N==="sms";w===de||J||(de&&!h.trim()&&ki(x)?h=x.trim():!de&&l&&!x.trim()&&h.trim()&&(x=h.trim()),w=de,q={},O="",e.querySelectorAll('[data-act="switch-mode"]').forEach(_e=>{const Ne=_e.dataset.mode===N;_e.setAttribute("aria-selected",String(Ne)),_e.tabIndex=Ne?0:-1,Ne&&H&&_e.focus({preventScroll:!0})}),vo(e),at(),se(),H||(w?z?e.querySelector("#au-scode")?.focus({preventScroll:!0}):h.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(x.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function T(N){const H=N.querySelector("#au-id"),de=N.querySelector("#au-pwd"),_e=N.querySelector("#au-sphone"),Ne=N.querySelector("#au-scode");H?.addEventListener("input",()=>{x=H.value,(q.id||O)&&(delete q.id,O="",ye("id"),se())}),de?.addEventListener("input",()=>{m=de.value,(q.pwd||O)&&(delete q.pwd,O="",ye("pwd"),se())}),_e?.addEventListener("input",()=>{if(h=_e.value,De+=1,z||le>0){z="",he();const Ge=N.querySelector("#au-sphone-hint");Ge&&(Ge.textContent="");const ft=N.querySelector('[data-role="login-novcode-wrap"]');ft&&(ft.hidden=!0),F.close();const ht=N.querySelector('[data-act="send-sms"]');ht&&(ht.disabled=!1,ht.textContent="获取验证码")}(q.sphone||O)&&(delete q.sphone,O="",ye("sphone"),se())}),Ne?.addEventListener("input",()=>{D=Ne.value.replace(/\D/g,"").slice(0,6),Ne.value=D,(q.scode||O)&&(delete q.scode,O="",ye("scode"),se())}),N.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ge=>{g=!g;const ft=Ge.currentTarget,ht=N.querySelector("#au-pwd");if(ht){const dt=ht.selectionStart,Ze=ht.selectionEnd;ht.type=g?"text":"password",ht.focus({preventScroll:!0}),dt!==null&&Ze!==null&&ht.setSelectionRange(dt,Ze)}ft.setAttribute("aria-label",g?"隐藏密码":"显示密码"),ft.innerHTML=g?vn:gn}),N.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ge=Qa(h);if(Ge){q={...q,sphone:Ge},ye("sphone"),N.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete q.sphone,ye("sphone");const ft=Bt(h),ht=++De,dt=N.querySelector('[data-act="send-sms"]');dt&&(dt.disabled=!0,dt.textContent="发送中…");try{const Ze=await t.sendVerificationCode({target:ft,purpose:"login"});if(P||ht!==De||Bt(h)!==ft)return;z=Ze.maskedTarget||mn(ft);const qt=N.querySelector("#au-sphone-hint");qt&&(qt.textContent=`验证码已发送至 ${z}`);const yt=N.querySelector('[data-role="login-novcode-wrap"]');yt&&(yt.hidden=!1),X(Ze.cooldownSeconds||60),dt&&(dt.disabled=!0,dt.textContent=`${le} 秒后重发`),N.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(Ze){if(P||ht!==De||Bt(h)!==ft)return;dt&&(dt.disabled=!1,dt.textContent=z?"重新获取":"获取验证码"),O=Ze instanceof Error?Ze.message:"暂时无法发送验证码，请稍后再试。",se()}}),N.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ge=>{Me=1,Te=(w?h:x).trim(),Ee="",Re="",qe="",M=!1,U=!1,W={},K="",Ae(),_("reset",Ge.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${Ur}</div>
            <h1 class="au-h1">登录</h1>
            ${b?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${co}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${ee?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${co}<span>${o(ee)}</span></div>`:""}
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
                  <input type="checkbox" name="keep" ${b?"disabled":""} />
                  <span>30 天内保持登录</span>
                </label>
                <button type="submit" class="au-primary" ${b?"disabled":""}>
                  <span>登录</span>
                </button>
              </fieldset>
            </form>
            <div class="au-login-actions">
              <div class="au-login-divider" aria-hidden="true"></div>
              <p class="au-noacct">
                没有账户？<button type="button" class="au-inline" data-act="open-register" ${b?"disabled":""}>注册</button>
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
  `,b&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",b,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",N=>{v=N.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async N=>{if(N.preventDefault(),!(J||typeof a!="function")){if(q={},O="",w){const H=Qa(h);H&&(q.sphone=H),/^\d{6}$/.test(D.trim())||(q.scode="请输入 6 位验证码"),ye("sphone"),ye("scode")}else{if(!x.trim())q.id="请输入"+c;else if(u&&!xi(x))q.id="请输入有效的电子邮箱";else if($){const H=Qa(x);H&&(q.id=H)}m||(q.pwd="请输入密码"),ye("id"),ye("pwd")}if(se(),Object.keys(q).length>0){const H=Object.keys(q)[0];e.querySelector(`#au-${H}`)?.focus({preventScroll:!0});return}J=!0,ce();try{const H=await t.login({method:w?"sms":"password",account:Bt(w?h:x),...w?{smsCode:D.trim()}:{password:m},rememberMe:v});if(P)return;A(),a(H)}catch(H){if(P)return;J=!1,O=H instanceof Error?H.message:w?"验证码不正确或已过期":"账户或密码不正确",ce(),se()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{b||(n?.onOpenRegister?(A(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(N=>{N.addEventListener("click",()=>{const H=N.dataset.mode;H&&I(H,!1)}),N.addEventListener("keydown",H=>{const de=w?"sms":"password",_e=Xa.indexOf(de);H.key==="ArrowRight"?(H.preventDefault(),I(Xa[(_e+1)%Xa.length],!0)):H.key==="ArrowLeft"?(H.preventDefault(),I(Xa[(_e-1+Xa.length)%Xa.length],!0)):H.key==="Home"?(H.preventDefault(),I(Xa[0],!0)):H.key==="End"&&(H.preventDefault(),I(Xa[Xa.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",N=>{_("contact",N.currentTarget)}),at(),vo(e),Ie=Yr(e),x.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const Ii="请阅读并同意《隐私保护声明》和《使用条款》。",Ja=["join","apply"],Mn=1e3,so=50,Ss=60,mr=110,_o=new WeakMap;function cu(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(Co,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function bu(e){_o.get(e)?.()}function hu(e,t,a){_o.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,d=null,u=null,$=null,r=a.initialJoinReceipt??null,c=a.initialApplyReceipt??null,b="",w=!1,g=null;const S=(a.inviteToken??"").trim(),x=!!(a.isInviteRoute||S),m=a.currentSession??null;let h=!1,D=null,v=null,ee="",q="",O="",J="",z=0,le=null,$e=0,De="",me=!1,Me=!1,Te=Pl(a.prefillCode??""),Ee="",Re=!1,qe=0,M="",U="",W="",K="",fe="",xe=!1,Z=!1,ie="",pe=0,we=null,Ie=0,P="",F="",te="",he="",Ae="",Xe="",A="",X="",Q="",ge=!1,se="",ye=0,B=null,L=0,ce=null,_={},oe="",Pe=!1;const it=Ji(e);function Ke(y){y.key==="Escape"&&l&&(y.preventDefault(),dt())}function at(){pe=0,we!==null&&(window.clearInterval(we),we=null)}function I(){ye=0,B!==null&&(window.clearInterval(B),B=null)}function T(){z=0,le!==null&&(window.clearInterval(le),le=null)}function N(){u?.(),u=null,$?.(),$=null}function H(){n=!0,g?.(),g=null,N(),it.destroy(),at(),I(),T(),ce!==null&&(window.clearTimeout(ce),ce=null),document.removeEventListener("keydown",Ke),e.classList.remove("bare-login"),_o.get(e)===H&&_o.delete(e)}document.addEventListener("keydown",Ke),_o.set(e,H);function de(y){at(),pe=y,we=window.setInterval(()=>{pe-=1,pe<=0&&at();const E=e.querySelector('[data-act="jn-send-code"]');E&&(E.disabled=pe>0,E.textContent=pe>0?`${pe} 秒后重发`:ie?"重新获取":"获取验证码")},1e3)}function _e(y){I(),ye=y,B=window.setInterval(()=>{ye-=1,ye<=0&&I();const E=e.querySelector('[data-act="ap-send-code"]');E&&(E.disabled=ye>0,E.textContent=ye>0?`${ye} 秒后重发`:se?"重新获取":"获取验证码")},1e3)}function Ne(){const y=e.querySelector("#au-reg-ferr");if(y)if(oe){y.hidden=!1;const E=y.querySelector('[data-role="ferr-text"]');E&&(E.textContent=oe)}else y.hidden=!0}function Ge(y){const E=e.querySelector(`.au-field[data-f="${y}"]`),V=e.querySelector(`#au-${y}`),ne=e.querySelector(`#au-${y}-err`),ue=_[y]??"";E?.classList.toggle("bad",!!ue),V?.setAttribute("aria-invalid",ue?"true":"false"),ne&&(ne.textContent=ue)}function ft(y,E){const V=e.querySelector("form[data-reg-form] fieldset"),ne=e.querySelector('form[data-reg-form] button[type="submit"]');V&&(V.disabled=Pe),ne&&(ne.disabled=Pe,ne.innerHTML=Pe?`<span class="au-spinner" aria-hidden="true"></span><span>${o(y)}</span>`:`<span>${o(E)}</span>`)}function ht(y,E){it.close(),i=E??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=y,yt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function dt(){if(!l)return;l=null,d=null,N(),yt();const y=i;i=null,y&&document.contains(y)&&y.focus({preventScroll:!0})}function Ze(){return`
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
    `}function yt(){const y=e.querySelector('[data-role="modal-host"]');if(y){if(N(),!l){y.innerHTML="";return}y.innerHTML=l==="contact"?Gr():l==="withdraw_confirm"?qt():Ze(),u=Jr(y.querySelector(".au-account-dlg")),$=Xr(y),y.querySelectorAll('[data-act="close-modal"]').forEach(E=>{E.addEventListener("click",()=>dt())}),y.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",E=>{E.target===E.currentTarget&&dt()}),y.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const E=d;d=null,l=null,N(),yt(),E?.()}),y.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!r||!t.withdrawJoinApplication||w)){l=null,N(),yt(),w=!0,oe="",be();try{if(await t.withdrawJoinApplication(r.requestId,r.withdrawToken),n)return;w=!1,r=null,K="",ie="",Ie+=1,at(),b="申请已撤回，修改信息并重新验证后即可再次提交。",be()}catch(E){if(n)return;w=!1,oe=E instanceof Error?E.message:"暂时无法撤回申请，请稍后再试。",be()}}})}}function St(y,E,V,ne){return`
      <div class="au-field au-consent-field ${_[ne]?"bad":""}" data-f="${ne}">
        <div class="au-check au-consent-row">
          <input id="${y}" type="checkbox" name="${E}" aria-labelledby="${y}-text" aria-describedby="au-${ne}-err" ${V?"checked":""} aria-invalid="${_[ne]?"true":"false"}" />
          <span class="au-consent-text" id="${y}-text">
            <label class="au-consent-label" for="${y}">我已阅读并同意 PACOM </label>${Rl()}
          </span>
        </div>
        <p class="au-err" id="au-${ne}-err" aria-live="polite">${o(_[ne]??"")}</p>
      </div>
    `}async function ea(y){const E=y.replace(/\D/g,"");if(E.length!==9){Ee="",Re=!1,Ht();return}const V=++qe;Re=!0,Ee="",Ht();try{const ne=await t.resolveInviteCode(E);if(n||V!==qe)return;Re=!1,ne.valid&&ne.organizationName?(Ee=ne.organizationName,delete _.jn_code):(Ee="",_.jn_code=ne.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ge("jn_code"),Ht()}catch(ne){if(n||V!==qe)return;Re=!1,Ee="",_.jn_code=ne instanceof Error?ne.message:"暂时无法核验邀请码，请稍后再试。",Ge("jn_code"),Ht()}}function Ht(){const y=e.querySelector('[data-role="jn-code-match"]'),E=e.querySelector('[data-role="jn-nocode-wrap"]');y&&(Ee?(y.hidden=!1,y.innerHTML=`${Ml}<span>目标机构：${o(Ee)}</span>`):(y.hidden=!0,y.innerHTML="")),E&&(E.hidden=!!Ee)}function Wt(){const y=`
      <span data-role="jn-nocode-wrap" ${Ee?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,E=`
      <span data-role="jn-novcode-wrap" ${ie?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${b?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${co}<span>${o(b)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${Pe?"disabled":""}>
          <div class="au-field ${_.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${y}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Te)}" aria-invalid="${_.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${Ee?"":"hidden"}>
              ${Ee?`${Ml}<span>目标机构：${o(Ee)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(_.jn_code??"")}</p>
          </div>

          <div class="au-field ${_.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(M)}" aria-invalid="${_.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(_.jn_name??"")}</p>
          </div>

          <div class="au-field ${_.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(U)}" aria-invalid="${_.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(_.jn_dept??"")}</p>
          </div>

          <div class="au-field ${_.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(W)}" aria-invalid="${_.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${pe>0?"disabled":""}>
                ${pe>0?`${pe} 秒后重发`:ie?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(_.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${ie?`验证码已发送至 ${o(ie)}`:""}</p>
          </div>

          <div class="au-field ${_.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${E}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(K)}" aria-invalid="${_.jn_vcode?"true":"false"}" />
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
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${xe?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(fe)}" aria-invalid="${_.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${xe?"隐藏密码":"显示密码"}">
                ${xe?vn:gn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(_.jn_pwd??"")}</p>
          </div>

          ${St("au-jn_consent","jn_consent",Z,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${oe?"":"hidden"}>
            ${un}
            <span data-role="ferr-text">${o(oe)}</span>
          </div>

          <button type="submit" class="au-primary" ${Pe?"disabled":""}>
            ${Pe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function ta(){const y=Dl(F),E=Ba(Q),V=E>=Mn*.8?`${E} / ${Mn}`:"",ne=`
      <span data-role="ap-novcode-wrap" ${se?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${Pe?"disabled":""}>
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
                  ${Wr.map(([ue])=>`<option value="${o(ue)}" ${F===ue?"selected":""}>${o(ue)}</option>`).join("")}
                </select>
                ${Fl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${te?"":"is-placeholder"}" aria-label="城市" ${F?"":"disabled"} aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${te?"":"selected"}>城市</option>
                  ${y.map(ue=>`<option value="${o(ue)}" ${te===ue?"selected":""}>${o(ue)}</option>`).join("")}
                </select>
                ${Fl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(_.ap_region??"")}</p>
          </div>

          <div class="au-field ${_.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(he)}" aria-invalid="${_.ap_name?"true":"false"}" />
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
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${ye>0?"disabled":""}>
                ${ye>0?`${ye} 秒后重发`:se?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(_.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${se?`验证码已发送至 ${o(se)}`:""}</p>
          </div>

          <div class="au-field ${_.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${ne}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(X)}" aria-invalid="${_.ap_sms?"true":"false"}" />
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
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${V?"":"hidden"}>${o(V)}</p>
          </div>

          ${St("au-ap_consent","ap_consent",ge,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${oe?"":"hidden"}>
            ${un}
            <span data-role="ferr-text">${o(oe)}</span>
          </div>

          <button type="submit" class="au-primary" ${Pe?"disabled":""}>
            ${Pe?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function nt(){const y=Is(W);if(y){_.jn_account=y,Ge("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete _.jn_account,Ge("jn_account");const E=Bt(W),V=++Ie,ne=e.querySelector('[data-act="jn-send-code"]');ne&&(ne.disabled=!0,ne.textContent="发送中…");try{const ue=await t.sendVerificationCode({target:E,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||V!==Ie||Bt(W)!==E)return;ie=ue.maskedTarget||mn(E);const Be=e.querySelector("#au-jn_account-hint");Be&&(Be.textContent=`验证码已发送至 ${ie}`);const Ve=e.querySelector('[data-role="jn-novcode-wrap"]');Ve&&(Ve.hidden=!1),de(ue.cooldownSeconds||60),ne&&(ne.disabled=!0,ne.textContent=`${pe} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(ue){if(n||V!==Ie||Bt(W)!==E)return;ne&&(ne.disabled=!1,ne.textContent=ie?"重新获取":"获取验证码"),oe=ue instanceof Error?ue.message:"暂时无法发送验证码，请稍后再试。",Ne()}}async function gt(){const y=Qa(A);if(y){_.ap_phone=y,Ge("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete _.ap_phone,Ge("ap_phone");const E=Bt(A),V=++L,ne=e.querySelector('[data-act="ap-send-code"]');ne&&(ne.disabled=!0,ne.textContent="发送中…");try{const ue=await t.sendVerificationCode({target:E,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||V!==L||Bt(A)!==E)return;se=ue.maskedTarget||mn(E);const Be=e.querySelector("#au-ap_phone-hint");Be&&(Be.textContent=`验证码已发送至 ${se}`);const Ve=e.querySelector('[data-role="ap-novcode-wrap"]');Ve&&(Ve.hidden=!1),_e(ue.cooldownSeconds||60),ne&&(ne.disabled=!0,ne.textContent=`${ye} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(ue){if(n||V!==L||Bt(A)!==E)return;ne&&(ne.disabled=!1,ne.textContent=se?"重新获取":"获取验证码"),oe=ue instanceof Error?ue.message:"暂时无法发送验证码，请稍后再试。",Ne()}}function Je(y){const E=y.querySelector("#au-jn_code"),V=y.querySelector("#au-jn_name"),ne=y.querySelector("#au-jn_dept"),ue=y.querySelector("#au-jn_account"),Be=y.querySelector("#au-jn_vcode"),Ve=y.querySelector("#au-jn_pwd"),ot=y.querySelector("#au-jn_consent");E?.addEventListener("input",()=>{Te=Pl(E.value),E.value=Te,(_.jn_code||oe)&&(delete _.jn_code,oe="",Ge("jn_code"),Ne()),ea(Te)}),V?.addEventListener("input",()=>{M=V.value,(_.jn_name||oe)&&(delete _.jn_name,oe="",Ge("jn_name"),Ne())}),ne?.addEventListener("input",()=>{U=ne.value,_.jn_dept&&(delete _.jn_dept,Ge("jn_dept"))}),ue?.addEventListener("input",()=>{if(W=ue.value,Ie+=1,ie||pe>0){ie="",at();const ut=y.querySelector("#au-jn_account-hint");ut&&(ut.textContent="");const st=y.querySelector('[data-role="jn-novcode-wrap"]');st&&(st.hidden=!0),it.close();const Se=y.querySelector('[data-act="jn-send-code"]');Se&&(Se.disabled=!1,Se.textContent="获取验证码")}(_.jn_account||oe)&&(delete _.jn_account,oe="",Ge("jn_account"),Ne())}),Be?.addEventListener("input",()=>{K=Be.value.replace(/\D/g,"").slice(0,6),Be.value=K,(_.jn_vcode||oe)&&(delete _.jn_vcode,oe="",Ge("jn_vcode"),Ne())}),Ve?.addEventListener("input",()=>{fe=Ve.value,(_.jn_pwd||oe)&&(delete _.jn_pwd,oe="",Ge("jn_pwd"),Ne())}),ot?.addEventListener("change",()=>{Z=ot.checked,Z&&_.jn_consent&&(delete _.jn_consent,Ge("jn_consent"))}),y.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",ut=>{xe=!xe;const st=ut.currentTarget;if(Ve){const Se=Ve.selectionStart,rt=Ve.selectionEnd;Ve.type=xe?"text":"password",Ve.focus({preventScroll:!0}),Se!==null&&rt!==null&&Ve.setSelectionRange(Se,rt)}st.setAttribute("aria-label",xe?"隐藏密码":"显示密码"),st.innerHTML=xe?vn:gn}),y.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",ut=>{const st=Is(W);if(st){_.jn_account=st,Ge("jn_account"),ue?.focus({preventScroll:!0});return}if(!Z){d=()=>{Z=!0,ot&&(ot.checked=!0),delete _.jn_consent,Ge("jn_consent"),nt()},ht("consent_ask",ut.currentTarget);return}nt()}),y.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async ut=>{if(ut.preventDefault(),Pe)return;_={},oe="",b&&(b="",y.querySelector('[data-role="jn-form-notice"]')?.remove());const st=Te.replace(/\D/g,"");if(st.length!==9)_.jn_code="请输入 9 位机构邀请码";else if(!Ee){const et=++qe;Re=!0;try{const jt=await t.resolveInviteCode(st);if(n||et!==qe)return;Re=!1,jt.valid&&jt.organizationName?(Ee=jt.organizationName,Ht()):_.jn_code=jt.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch(jt){if(n||et!==qe)return;Re=!1,_.jn_code=jt instanceof Error?jt.message:"暂时无法核验邀请码，请稍后再试。"}}M.trim()?Ba(M.trim())>so&&(_.jn_name=`姓名不超过 ${so} 个字`):_.jn_name="请输入姓名",Ba(U.trim())>Ss&&(_.jn_dept=`部门 / 职务不超过 ${Ss} 个字`);const Se=Is(W);Se&&(_.jn_account=Se),/^\d{6}$/.test(K.trim())||(_.jn_vcode="请输入 6 位验证码");const rt=Ni(fe);rt&&(_.jn_pwd=rt),Z||(_.jn_consent=Ii);for(const et of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ge(et);if(Ne(),Object.keys(_).length>0){const et=Object.keys(_)[0];y.querySelector(`#au-${et}`)?.focus({preventScroll:!0});return}Pe=!0,ft("正在提交…","注册并申请加入");try{if(r=await t.registerAndJoin({inviteCode:st,displayName:M.trim(),departmentTitle:U.trim()||void 0,account:Bt(W),verificationCode:K.trim(),password:fe,consentAcceptedAt:new Date().toISOString()}),n)return;Pe=!1,be()}catch(et){if(n)return;Pe=!1,oe=et instanceof Error?et.message:"暂时无法提交申请，请稍后再试。",ft("正在提交…","注册并申请加入"),Ne()}})}function _a(y){Kr(y);const E=y.querySelector("#au-ap_org"),V=y.querySelector("#au-ap_prov"),ne=y.querySelector("#au-ap_city"),ue=y.querySelector("#au-ap_name"),Be=y.querySelector("#au-ap_dept"),Ve=y.querySelector("#au-ap_email"),ot=y.querySelector("#au-ap_phone"),ut=y.querySelector("#au-ap_sms"),st=y.querySelector("#au-ap_overview"),Se=y.querySelector("#au-ap_overview-count"),rt=y.querySelector("#au-ap_consent");E?.addEventListener("input",()=>{P=E.value,(_.ap_org||oe)&&(delete _.ap_org,oe="",Ge("ap_org"),Ne())}),V?.addEventListener("change",()=>{F=V.value,V.classList.toggle("is-placeholder",!F);const et=Dl(F);te=et.length===1?et[0]:"",ne&&(ne.disabled=!F,ne.innerHTML=`<option value="" ${te?"":"selected"}>城市</option>`+et.map(jt=>`<option value="${o(jt)}" ${te===jt?"selected":""}>${o(jt)}</option>`).join(""),ne.classList.toggle("is-placeholder",!te)),F&&te&&_.ap_region&&(delete _.ap_region,Ge("ap_region"))}),ne?.addEventListener("change",()=>{te=ne.value,ne.classList.toggle("is-placeholder",!te),F&&te&&_.ap_region&&(delete _.ap_region,Ge("ap_region"))}),ue?.addEventListener("input",()=>{he=ue.value,(_.ap_name||oe)&&(delete _.ap_name,oe="",Ge("ap_name"),Ne())}),Be?.addEventListener("input",()=>{Ae=Be.value,_.ap_dept&&(delete _.ap_dept,Ge("ap_dept"))}),Ve?.addEventListener("input",()=>{Xe=Ve.value,(_.ap_email||oe)&&(delete _.ap_email,oe="",Ge("ap_email"),Ne())}),ot?.addEventListener("input",()=>{if(A=ot.value,L+=1,se||ye>0){se="",I();const et=y.querySelector("#au-ap_phone-hint");et&&(et.textContent="");const jt=y.querySelector('[data-role="ap-novcode-wrap"]');jt&&(jt.hidden=!0),it.close();const kt=y.querySelector('[data-act="ap-send-code"]');kt&&(kt.disabled=!1,kt.textContent="获取验证码")}(_.ap_phone||oe)&&(delete _.ap_phone,oe="",Ge("ap_phone"),Ne())}),ut?.addEventListener("input",()=>{X=ut.value.replace(/\D/g,"").slice(0,6),ut.value=X,(_.ap_sms||oe)&&(delete _.ap_sms,oe="",Ge("ap_sms"),Ne())}),st?.addEventListener("input",()=>{Q=st.value;const et=Ba(Q);Se&&(et>=Mn*.8?(Se.textContent=`${et} / ${Mn}`,Se.hidden=!1):Se.hidden=!0),_.ap_overview&&et<=Mn&&(delete _.ap_overview,Ge("ap_overview"))}),rt?.addEventListener("change",()=>{ge=rt.checked,ge&&_.ap_consent&&(delete _.ap_consent,Ge("ap_consent"))}),y.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",et=>{const jt=Qa(A);if(jt){_.ap_phone=jt,Ge("ap_phone"),ot?.focus({preventScroll:!0});return}if(!ge){d=()=>{ge=!0,rt&&(rt.checked=!0),delete _.ap_consent,Ge("ap_consent"),gt()},ht("consent_ask",et.currentTarget);return}gt()}),y.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async et=>{if(et.preventDefault(),Pe)return;_={},oe="",P.trim()?Ba(P.trim())>mr&&(_.ap_org=`机构名称不超过 ${mr} 个字`):_.ap_org="请输入机构名称",(!F||!te)&&(_.ap_region="请选择所在地区"),he.trim()?Ba(he.trim())>so&&(_.ap_name=`姓名不超过 ${so} 个字`):_.ap_name="请输入姓名",Ba(Ae.trim())>Ss&&(_.ap_dept=`部门 / 职务不超过 ${Ss} 个字`),po(Xe)||(_.ap_email="请输入有效的电子邮箱");const jt=Qa(A);jt&&(_.ap_phone=jt),/^\d{6}$/.test(X.trim())||(_.ap_sms="请输入 6 位短信验证码"),Ba(Q)>Mn&&(_.ap_overview=`项目概况不超过 ${Mn} 个字`),ge||(_.ap_consent=Ii);for(const kt of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ge(kt);if(Ne(),Object.keys(_).length>0){const kt=Object.keys(_)[0],Ut=kt==="ap_region"?F?"au-ap_city":"au-ap_prov":`au-${kt}`;y.querySelector(`#${Ut}`)?.focus({preventScroll:!0});return}Pe=!0,ft("正在提交…","提交开通申请");try{if(c=await t.submitOrgApplication({organizationName:P.trim(),province:F,city:te,contactName:he.trim(),departmentTitle:Ae.trim()||void 0,email:Bt(Xe),phone:Bt(A),smsCode:X.trim(),projectOverview:Q.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;Pe=!1,be()}catch(kt){if(n)return;Pe=!1,oe=kt instanceof Error?kt.message:"暂时无法提交开通申请，请稍后再试。",ft("正在提交…","提交开通申请"),Ne()}})}function zt(){it.close();const y=e.querySelector('[data-role="reg-body-host"]');if(!y)return;y.setAttribute("aria-labelledby","au-tab-"+s);const E=s==="join"?"register-join":"org-application",V=t.authCapabilities.has(E)?"":`<div class="au-notice-soft au-form-notice" role="status">${co}<span>${Cs[E]}</span></div>`;s==="join"?(y.innerHTML=V+Wt(),Je(y)):(y.innerHTML=V+ta(),_a(y))}function sa(y,E=!1){s===y||Pe||(s=y,_={},oe="",b="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(V=>{const ne=V.dataset.tab===y;V.setAttribute("aria-selected",String(ne)),V.tabIndex=ne?0:-1,ne&&E&&V.focus({preventScroll:!0})}),vo(e),zt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Da(){if(c)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(c.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(c.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${zo}</button>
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
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(y.requestId)}" aria-label="复制申请单号" title="复制申请单号">${zo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(y.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${oe?"":"hidden"}>
          ${un}
          <span data-role="ferr-text">${o(oe)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${w?"disabled":""}>${w?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function Pa(y){T(),z=y,le=window.setInterval(()=>{z-=1,z<=0&&T();const E=e.querySelector('[data-act="iv-send-sec"]');E&&(E.disabled=z>0,E.textContent=z>0?`${z} 秒后重发`:J?"重新获取":"获取验证码")},1e3)}function Pt(y){return y.requiredSecondaryChannel!==void 0?y.requiredSecondaryChannel:_c(y.kind,y.role,y.targetChannel)}function xt(y){return Bt(y).toLowerCase().replace(/[\s\-()]/g,"")}function Ta(y,E){if(!y)return!1;const V=xt(E.targetValue);if(!V)return!1;const ne=E.targetChannel==="email"?y.email:y.phone;return!!ne&&xt(ne)===V}async function Va(y){const E=y==="phone"?Qa(q):po(q)?"":"请输入有效的电子邮箱";if(E){_.iv_sec=E,Ge("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete _.iv_sec,Ge("iv_sec");const V=Bt(q),ne=++$e,ue=e.querySelector('[data-act="iv-send-sec"]');ue&&(ue.disabled=!0,ue.textContent="发送中…");try{const Be=await t.sendVerificationCode({target:V,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||ne!==$e||Bt(q)!==V)return;J=Be.maskedTarget||mn(V);const Ve=e.querySelector("#au-iv_sec-hint");Ve&&(Ve.textContent=`验证码已发送至 ${J}`);const ot=e.querySelector('[data-role="iv-novcode-wrap"]');ot&&(ot.hidden=!1),Pa(Be.cooldownSeconds||60),ue&&(ue.disabled=!0,ue.textContent=`${z} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Be){if(n||ne!==$e||Bt(q)!==V)return;ue&&(ue.disabled=!1,ue.textContent=J?"重新获取":"获取验证码"),oe=Be instanceof Error?Be.message:"暂时无法发送验证码，请稍后再试。",Ne()}}function on(){if(h)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(D&&D.status==="accepted"){const Se=D.kind==="owner",rt=Se?"机构已完成开通":"邀请已被接受",et=m?`该${Se?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(D.organizationName)}</b>。`:`该${Se?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(D.organizationName)}</b>。`;return{title:`${rt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${rt}</h1>
          <p class="au-lead">${et}</p>
          <button type="button" class="au-secondary" data-act="${m?"iv-back-ws":"back-login"}"><span>${m?"进入工作区":"前往登录"}</span></button>
        `}}if(v||!D||D.status!=="pending"){const Se=D?.kind==="owner",rt=D?.organizationName?o(D.organizationName):"",et=D?.inviterName?o(D.inviterName):"机构管理员";let jt="邀请链接已失效",kt="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return v==="unavailable"?(jt="暂时无法核验邀请",kt=o(Cs.invitation)):v==="temporary"?(jt="暂时无法核验链接",kt="暂时无法读取邀请信息，请稍后重试。"):D?.status==="expired"?(jt=Se?"开通链接已过期":"邀请链接已过期",kt=Se?`开通${rt?`<b>${rt}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${rt?`<b>${rt}</b>的`:""}邀请链接已过期，请联系${et}重新发送。`):D?.status==="revoked"&&(jt=Se?"开通链接已撤销":"邀请已撤销",kt=Se?`开通${rt?`<b>${rt}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${rt?`<b>${rt}</b>的`:""}邀请已被撤销，如需加入请联系${et}重新发送。`),{title:`${jt} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${jt}</h1>
          <p class="au-lead">${kt}</p>
          ${v==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${m?"iv-back-ws":"back-login"}"><span>${m?"返回工作区":"返回登录"}</span></button>
        `}}const y=D,E=y.kind==="owner",V=E?"开通机构":"加入机构",ne=y.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",ue=y.targetChannel==="phone"?Tl(y.targetValue):y.targetValue;if(m){if(Ta(m,y)){const jt=E?`<b>${o(y.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`:`${o(y.inviterName||"机构管理员")}邀请你以${o(y.roleLabel||"成员")}身份加入<b>${o(y.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`;return{title:`${V} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${V}</h1>
            <p class="au-lead">${jt}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(y.roleLabel||(E?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(m.displayName)} ｜ ${o(ue)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${oe?"":"hidden"}>
              ${un}
              <span data-role="ferr-text">${o(oe)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${Pe?"disabled":""}>
              ${Pe?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${E?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const Se=mn(y.targetValue),rt=m.email||(m.phone?Tl(m.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${E?`该开通链接面向 <b>${o(Se)}</b> 开通${o(y.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(Se)}</b> 加入${o(y.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(m.displayName)}${rt?` ｜ ${o(rt)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(Se)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(y.accountExists){const Se=E?`<b>${o(y.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`:`${o(y.inviterName||"机构管理员")}邀请你以${o(y.roleLabel||"成员")}身份加入<b>${o(y.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`;return{title:`${V} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${V}</h1>
          <p class="au-lead">${Se}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(y.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(y.roleLabel||(E?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(ue)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${E?"登录并开通":"登录并加入"}</span></button>
        `}}const Be=E?`<b>${o(y.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`:`${o(y.inviterName||"机构管理员")}邀请你以${o(y.roleLabel||"成员")}身份加入<b>${o(y.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(y.expiresAt)}</span>`,Ve=E?"完成开通":"注册并加入",ot=Pt(y),ut=E?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${_l}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${y.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(ue)}</span>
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
            <span class="au-lab-t">${ne}</span>
            <span class="au-lab-status">${_l}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(ue)}</span>
          </div>
        </div>`,st=ot?(()=>{const Se=ot==="phone",rt=Se?"手机号码":"电子邮箱",et=Se?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",jt=Se?"短信验证码":"邮件验证码",kt=Se?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${_.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${rt}</label>
                  ${ro("au-iv-sec-info",`${rt}说明`,[et])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${Se?"tel":"email"}" inputmode="${Se?"tel":"email"}" autocomplete="${Se?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(q)}" aria-invalid="${_.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${z>0?"disabled":""}>
                  ${z>0?`${z} 秒后重发`:J?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(_.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${J?`验证码已发送至 ${o(J)}`:""}</p>
            </div>

            <div class="au-field ${_.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${jt}</label>
                <span data-role="iv-novcode-wrap" ${J?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${kt}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(O)}" aria-invalid="${_.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(_.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${V} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${V}</h1>
        <p class="au-lead">${Be}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${Pe?"disabled":""}>
            ${ut}

            <div class="au-field ${_.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(ee)}" aria-invalid="${_.iv_name?"true":"false"}" />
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
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${me?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(De)}" aria-invalid="${_.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${me?"隐藏密码":"显示密码"}">
                  ${me?vn:gn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(_.iv_pwd??"")}</p>
            </div>

            ${St("au-iv_consent","iv_consent",Me,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${oe?"":"hidden"}>
              ${un}
              <span data-role="ferr-text">${o(oe)}</span>
            </div>

            <button type="submit" class="au-primary" ${Pe?"disabled":""}>
              ${Pe?`<span class="au-spinner" aria-hidden="true"></span><span>${E?"正在开通…":"正在提交…"}</span>`:`<span>${Ve}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function Ea(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{re(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{H(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!D)return;const st=`#invite?token=${encodeURIComponent(D.token)}`,Se=D.kind==="owner"?`登录后即可开通${D.organizationName}`:`登录后即可加入${D.organizationName}`;H(),a.onGoLoginForInvite?a.onGoLoginForInvite(D.targetValue,Se,st):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!D)return;const st=`#invite?token=${encodeURIComponent(D.token)}`,rt=`请使用 ${mn(D.targetValue)} 登录以${D.kind==="owner"?"开通机构":"接受邀请"}`;H(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(st,rt):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(Pe||!D)){Pe=!0,oe="",be();try{const st=await t.acceptInvitation({token:D.token});if(n)return;H(),a.onAuthenticated(st)}catch(st){if(n)return;Pe=!1,oe=st instanceof Error?st.message:"暂时无法确认加入，请稍后再试。",be()}}});const y=e.querySelector('form[data-reg-form="invite"]');if(!y||!D)return;const E=e.querySelector("#au-iv_name"),V=e.querySelector("#au-iv_sec"),ne=e.querySelector("#au-iv_seccode"),ue=e.querySelector("#au-iv_pwd"),Be=e.querySelector("#au-iv_consent"),Ve=D.kind==="owner",ot=Ve?"完成开通":"注册并加入",ut=Pt(D);E?.addEventListener("input",()=>{ee=E.value,(_.iv_name||oe)&&(delete _.iv_name,oe="",Ge("iv_name"),Ne())}),V?.addEventListener("input",()=>{if(q=V.value,$e+=1,J||z>0){J="",T();const st=e.querySelector("#au-iv_sec-hint");st&&(st.textContent="");const Se=e.querySelector('[data-role="iv-novcode-wrap"]');Se&&(Se.hidden=!0),it.close();const rt=e.querySelector('[data-act="iv-send-sec"]');rt&&(rt.disabled=!1,rt.textContent="获取验证码")}(_.iv_sec||oe)&&(delete _.iv_sec,oe="",Ge("iv_sec"),Ne())}),ne?.addEventListener("input",()=>{O=ne.value.replace(/\D/g,"").slice(0,6),ne.value=O,(_.iv_seccode||oe)&&(delete _.iv_seccode,oe="",Ge("iv_seccode"),Ne())}),ue?.addEventListener("input",()=>{De=ue.value,(_.iv_pwd||oe)&&(delete _.iv_pwd,oe="",Ge("iv_pwd"),Ne())}),Be?.addEventListener("change",()=>{Me=Be.checked,Me&&_.iv_consent&&(delete _.iv_consent,Ge("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",st=>{if(!ut)return;const Se=ut==="phone"?Qa(q):po(q)?"":"请输入有效的电子邮箱";if(Se){_.iv_sec=Se,Ge("iv_sec"),V?.focus({preventScroll:!0});return}if(!Me){d=()=>{Me=!0,Be&&(Be.checked=!0),delete _.iv_consent,Ge("iv_consent"),Va(ut)},ht("consent_ask",st.currentTarget);return}Va(ut)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",st=>{me=!me;const Se=st.currentTarget;if(ue){const rt=ue.selectionStart,et=ue.selectionEnd;ue.type=me?"text":"password",ue.focus({preventScroll:!0}),rt!==null&&et!==null&&ue.setSelectionRange(rt,et)}Se.setAttribute("aria-label",me?"隐藏密码":"显示密码"),Se.innerHTML=me?vn:gn}),y.addEventListener("submit",async st=>{if(st.preventDefault(),Pe||!D)return;if(_={},oe="",ee.trim()?Ba(ee.trim())>so&&(_.iv_name=`姓名不超过 ${so} 个字`):_.iv_name="请输入姓名",ut){const et=ut==="phone"?Qa(q):po(q)?"":"请输入有效的电子邮箱";et&&(_.iv_sec=et),/^\d{6}$/.test(O.trim())||(_.iv_seccode=ut==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const Se=Ni(De);Se&&(_.iv_pwd=Se),Me||(_.iv_consent=Ii);const rt=ut?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const et of rt)Ge(et);if(Ne(),Object.keys(_).length>0){const et=Object.keys(_)[0];e.querySelector(`#au-${et}`)?.focus({preventScroll:!0});return}Pe=!0,ft(Ve?"正在开通…":"正在提交…",ot);try{const et=await t.acceptInvitation({token:D.token,displayName:ee.trim(),password:De,consentAcceptedAt:new Date().toISOString(),...ut?{secondaryContact:Bt(q),secondaryVerificationCode:O.trim()}:{}});if(n)return;H(),a.onAuthenticated(et)}catch(et){if(n)return;Pe=!1,oe=et instanceof Error?et.message:"暂时无法完成激活，请稍后再试。",ft(Ve?"正在开通…":"正在提交…",ot),Ne()}})}function ae(y){y.querySelectorAll('[data-act="back-login"]').forEach(E=>{E.addEventListener("click",()=>{H(),a.onBackToLogin()})})}function Ce(y){return`<div class="au-logo">${Ur}</div>${y}`}function be(){g?.(),g=null,it.close();let y="";if(r||c){const E=Da();document.title=E.title,y=E.bodyHtml}else if(x){const E=on();document.title=E.title,y=E.bodyHtml}else document.title="注册 ｜ PACOM Station",y=`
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
            <main class="au-group">${Ce(y)}</main>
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
    `,ae(e),e.querySelectorAll('[data-act="open-contact"]').forEach(E=>{E.addEventListener("click",V=>{ht("contact",V.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",E=>{!r||!t.withdrawJoinApplication||w||ht("withdraw_confirm",E.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(E=>{E.addEventListener("click",()=>{const V=E.dataset.copyVal??"";V&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(V).catch(()=>{}),E.classList.add("is-copied"),E.setAttribute("aria-label","已复制申请单号"),E.innerHTML=Hr,ce!==null&&window.clearTimeout(ce),ce=window.setTimeout(()=>{ce=null,E.classList.remove("is-copied"),E.setAttribute("aria-label","复制申请单号"),E.innerHTML=zo},1800))})}),!r&&!c&&!x?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(E=>{E.addEventListener("click",()=>{const V=E.dataset.tab;V&&sa(V,!1)}),E.addEventListener("keydown",V=>{const ne=Ja.indexOf(s);V.key==="ArrowRight"?(V.preventDefault(),sa(Ja[(ne+1)%Ja.length],!0)):V.key==="ArrowLeft"?(V.preventDefault(),sa(Ja[(ne-1+Ja.length)%Ja.length],!0)):V.key==="Home"?(V.preventDefault(),sa(Ja[0],!0)):V.key==="End"&&(V.preventDefault(),sa(Ja[Ja.length-1],!0))})}),zt(),vo(e)):x&&!h&&Ea(),g=Yr(e)}function ve(){const y=e.querySelector("main.au-group");if(!y)return;const E=on();document.title=E.title,y.innerHTML=Ce(E.bodyHtml),ae(y),h||Ea()}async function re(y=!1){if(!(n||h)){h=!0,D=null,v=null,y?ve():be();try{const E=await t.getInvitationPreview(S);if(n)return;cu(E,S)?(D=E,ee=E.prefillName??""):v="temporary"}catch(E){if(n)return;if(!t.authCapabilities.has("invitation"))v="unavailable";else{const V=E&&typeof E=="object"&&"status"in E?E.status:void 0,ne=E&&typeof E=="object"&&"code"in E?E.code:void 0;v=V===410||V===404&&ne==="NOT_FOUND"?"invalid":"temporary"}}if(h=!1,ve(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!m&&D?.status==="pending"&&!D.accountExists){const E=Pt(D),V=ee.trim()?E?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(V)?.focus({preventScroll:!0})}else if(y){const E=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");E?.tagName==="H1"&&(E.tabIndex=-1),E?.focus({preventScroll:!0})}}}}x&&S&&!r&&!c?re():(be(),!x&&!r&&!c&&Te.replace(/\D/g,"").length===9&&(ea(Te),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function yu(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function $u(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{Cs as A,zc as F,Pc as P,Dc as a,Na as b,mu as c,gu as d,bu as e,vu as f,fu as g,pn as h,yu as i,Le as j,pu as k,Rc as l,hu as m,xl as n,$u as p,gr as r,$a as s,uu as u,oa as w};
