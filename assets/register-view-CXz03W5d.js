import{P as zl,j as Gi,R as vo,n as Ln,e as to,h as Vr,B as ta,k as Wr,M as yo,z as Zr,a as ni,b as Gr,g as Kr}from"./contracts-BmByTsdO.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const us={"sms-login":"短信登录尚未接通，请使用密码登录。","password-reset":"找回密码尚未接通。","register-join":"申请加入机构尚未接通。","org-application":"申请开通机构尚未接通。",invitation:"邀请加入尚未接通。"},Yr="密码登录尚未接通。",Xr=[["password-email","电子邮箱"],["password-phone","手机号码"],["password-username","用户名"]];function Jr(e){const t=Xr.filter(([a])=>e.has(a)).map(([,a])=>a);return t.length<=1?t[0]:t.slice(0,-1).join("、")+"或"+t.at(-1)}const Qr=new Set(zl.filter(e=>e!=="password-username"));function hp(e){const t=e.get("X-PACOM-Auth-Capabilities");if(t===null)return e.get("X-PACOM-Auth-Profile")==="cloud-password"?new Set(["password-email","password-username"]):Qr;const a=new Set(t.split(",").map(n=>n.trim()));return new Set(zl.filter(n=>a.has(n)))}let oi;function yp(e){oi=e}const ia={get persistent(){return oi?.persistent??globalThis.localStorage},get tab(){return oi?.tab??globalThis.sessionStorage}};function en(e,t,a){const n=e.floors.find(l=>l.id===a),s=n&&e.buildings.find(l=>l.id===n.buildingId);return!!s&&!t.allowedZoneIds?.length&&t.allowedFloorIds.includes(a)&&t.allowedBuildingIds.includes(s.id)&&t.allowedProjectIds.includes(s.projectId)}function Bl(e){const t=e.filter(a=>a.hardwareBinding).length;return t?`仍有 ${e.length} 台登记设备，其中 ${t} 台已绑定。请先解绑，再移除登记设备。`:e.length?`仍有 ${e.length} 台登记设备，移除设备后可删除。`:""}function wa(e){const t=typeof e=="object"&&e!==null&&"status"in e?e.status:void 0,a=typeof e=="object"&&e!==null&&"code"in e?String(e.code??""):"",n=e instanceof Error?e.message:String(e),s=n.replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()||n;return typeof t=="number"?{status:t===403?"forbidden":"error",detail:s}:{status:a.toUpperCase()==="FORBIDDEN"||/^403\b|\bFORBIDDEN\b|无权/i.test(n)?"forbidden":"error",detail:s}}function Ea(e,t,a){const n=a.allowedZoneIds?.length?new Set(a.allowedZoneIds):null;return e.filter(s=>!(s.floorId!==t||n&&(!s.logicalZoneId||!n.has(s.logicalZoneId))))}function yi(e,t,a,n,s){if(!t.allowedFloorIds.includes(e))return{alarms:[],orders:[]};const l=!!t.allowedZoneIds?.length,i=new Set(Ea(a,e,t).map(k=>k.id)),d=n.filter(k=>k.floorId===e&&(!l||i.has(k.deviceId))),v=new Set(d.map(k=>k.id));return{alarms:d,orders:s.filter(k=>k.floorId===e&&(!l||(k.deviceId?i.has(k.deviceId):!!(k.alarmId&&v.has(k.alarmId)))))}}function Za(e,t){const a=e.projects.filter(k=>t.allowedProjectIds.includes(k.id)),n=new Set(a.map(k=>k.id)),s=e.buildings.filter(k=>n.has(k.projectId)&&t.allowedBuildingIds.includes(k.id)),l=new Set(s.map(k=>k.id)),i=e.floors.filter(k=>l.has(k.buildingId)&&t.allowedFloorIds.includes(k.id)),d=new Set(i.map(k=>k.id)),v=e.zones.filter(k=>d.has(k.floorId)&&(!t.allowedZoneIds?.length||t.allowedZoneIds.includes(k.id)));return{projects:a,buildings:s,floors:i,zones:v}}function o(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Ns(e){return e.kind==="roof"?"rf":String(e.kind==="below"?-Math.abs(e.level):e.level)}const $o=e=>e.normalize("NFKC").toLowerCase().replace(/[\s/|｜·]+/gu,"");function jo(e){if(/^(rf|roof|屋顶层?|屋面层?)$/u.test(e))return"rf";const t=e.match(/^(b|地下|负|-)?(\d+)(?:f|楼|层)?$/u);if(t)return String(Number(t[2])*(t[1]?-1:1))}function si(e,t){const a=$o(e.names.at(-1));if(a===t)return!0;const n=jo(t);return e.level==="floor"&&n!==void 0&&(n===e.floorNumber||n===jo(a))}function ec(e,t){const a=e.names.slice(0,-1).map($o);function n(l){let i=t;for(const d of l){if(!i.startsWith(d))return!1;i=i.slice(d.length).replace(/^\//,"")}return si(e,i)}function s(l){let i=t;for(const d of[...l].reverse()){if(!i.endsWith(d))return!1;i=i.slice(0,-d.length).replace(/\/$/,"")}return si(e,i)}return a.some((l,i)=>{const d=a.slice(i);return n(d)||s(d)})}function tc(e){return e.flatMap((t,a)=>{const n=t.match(/(rf|roof|屋顶层?|屋面层?|(?:地下|负|b|-)?\d+(?:f|楼|层)?)$/u);if(!n)return[];const s=t.slice(0,n.index);return[{number:jo(n[0]),parents:[...e.slice(0,a),s,...e.slice(a+1)].filter(Boolean)}]})}function ac(e,t){const a=t.normalize("NFKC").toLowerCase().trim().split(/[\s/|｜·]+/u).filter(Boolean);if(!a.length)return[];const n=a.join("/"),s=e.filter(k=>si(k,n));if(s.length)return s;const l=e.filter(k=>ec(k,n));if(l.length)return l;const i=a.join(""),d=k=>$o(k.names.at(-1)),v=e.some(k=>k.level==="floor")?tc(a):[];return e.filter(k=>{const c=d(k),p=k.names.slice(0,-1).map($o),y=p.join("");function x(S){const f=S.indexOf(p[0]??""),m=p[1];return f>=0&&m?S.every((b,w)=>w===f||(/^\d+$/.test(b)?m===b:m.includes(b))):S.every(b=>/^\d+$/.test(b)?p.includes(b):y.includes(b))}if(a.includes(c)&&x(a.filter(S=>S!==c)))return!0;if(v.length){if(k.level==="floor")return v.some(S=>(k.floorNumber===S.number||jo(c)===S.number)&&x(S.parents));if(jo(i)!==void 0)return!1}const g=$o(k.place??"");return c.includes(i)||g&&g.includes(i)?!0:a.length>1&&a.some(S=>c.includes(S)||g.includes(S))&&a.every(S=>c.includes(S)||y.includes(S)||g.includes(S))})}const nc={eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',scan:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',"building-2":'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',"settings-2":'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',"chevrons-up-down":'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',minus:'<path d="M5 12h14"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"arrow-left":'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',check:'<path d="M20 6 9 17l-5-5"/>',menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',"panel-left":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',"layout-dashboard":'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',waypoints:'<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',"shield-check":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',"more-horizontal":'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"clipboard-check":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'};function oc(e){return e>=20?"1.5":e>=16?"1.75":e>=14?"2":"2.25"}function Fe(e,t=16,a=""){const n=oc(t);return`<svg${a?` class="${a}"`:""} width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">${nc[e]}</svg>`}const $s="pacom.web.spaceScope.v1";function sc(){try{if(ia.tab){const e=ia.tab.getItem($s);if(e){const t=JSON.parse(e);if(t&&typeof t=="object"&&"level"in t)return t}}}catch{}return{level:"all-projects"}}let ms;function Ga(){return ms??=sc()}function Fa(e){ms=e;try{ia.tab&&ia.tab.setItem($s,JSON.stringify(e))}catch{}return ms}function ic(){try{return!!ia.tab.getItem($s)}catch{return!1}}function Ki(){ms={level:"all-projects"};try{ia.tab&&ia.tab.removeItem($s)}catch{}}function $i(e){if(e==="all")return{level:"all-projects"};const t=e.split(":");return t[0]==="project"&&t[1]?{level:"project",projectId:t[1]}:t[0]==="building"&&t[1]&&t[2]?{level:"building",projectId:t[1],buildingId:t[2]}:t[0]==="floor"&&t[1]&&t[2]&&t[3]?{level:"floor",projectId:t[1],buildingId:t[2],floorId:t[3]}:{level:"all-projects"}}function ra(e){switch(e.level){case"all-projects":return"all";case"project":return"project:"+e.projectId;case"building":return["building",e.projectId,e.buildingId].join(":");case"floor":return["floor",e.projectId,e.buildingId,e.floorId].join(":")}}function lc(e){const t=Za(e.tree,e.session.scope),a=e.maxGranularity??"floor",n=t.projects.map(g=>({key:"project:"+g.id,names:[g.name],level:"project",place:[g.province,g.city,g.address].filter(Boolean).join(" ")})),s=new Map(t.projects.map(g=>[g.id,g.name])),l=new Map(t.buildings.map(g=>[g.id,{key:["building",g.projectId,g.id].join(":"),names:[s.get(g.projectId),g.name],parent:"project:"+g.projectId,level:"building"}])),i=new Set(e.alarmFloorIds),d=a==="floor"?[...t.floors].sort((g,S)=>+(S.kind==="roof")-+(g.kind==="roof")||Number(Ns(S))-Number(Ns(g))).map(g=>{const S=l.get(g.buildingId);return{key:"floor:"+S.key.slice(9)+":"+g.id,names:[...S.names,g.name],parent:S.key,level:"floor",floorNumber:Ns(g),alarm:i.has(g.id)}}):[],v={key:"all",level:"all",names:["全部项目"]},k=[v,...n,...a==="project"?[]:l.values(),...d],c=new Map(k.map(g=>[g.key,g])),p=new Map;for(const g of k){if(!g.parent)continue;const S=p.get(g.parent);S?S.push(g):p.set(g.parent,[g])}const y=e.scope??Ga();let x=ra(y);return a==="project"&&y.level!=="all-projects"&&(x="project:"+y.projectId),a==="building"&&y.level==="floor"&&(x=["building",y.projectId,y.buildingId].join(":")),{choices:k,byKey:c,children:p,roots:[v,...n],selected:c.get(x)??v,granularity:a,projectCount:n.length}}function Us({selected:e,byKey:t,children:a}){const n=t.get(e.parent??""),s=e.level==="project"?e.key:e.level==="building"?n?.key:n?.parent,l=e.level==="building"?e.key:e.level==="floor"?n?.key:"";return{project:s&&a.has(s)?s:"",building:l&&a.has(l)?l:"",column:e.level==="all"?"project":e.level,query:""}}function Ol(e,t){const a=p=>p.names.at(-1);function n(p,y=""){const x=p.key===e.selected.key,g=e.children.has(p.key),S=p.alarm?'<i class="pacom-elev-dot" role="img" aria-label="有告警" title="有告警"></i>':"",f=g?`<span class="pacom-space-chevron" aria-hidden="true">${Fe("chevron-right",16)}</span>`:"";return`<div class="pacom-space-choice${x?" is-active":""}"><button type="button" class="pacom-space-pop-item" data-global-space-pick="${o(p.key)}" aria-current="${x}" tabindex="-1"${g?' aria-expanded="false" aria-keyshortcuts="ArrowRight"':""}>
      <span class="pacom-space-choice-copy"><span>${o(a(p))}${S}</span>${y?"<small>"+o(y)+"</small>":""}</span>${f}
    </button></div>`}function s(p,y,x){const g=x?o(a(x)):"项目",S=p==="floor"?`<button type="button" class="pacom-space-back" data-space-back="building" aria-label="返回楼宇列表">${Fe("chevron-left",14)}</button>`:"";return`<div class="pacom-space-pop-col" data-space-column="${p}" data-pane-path="${o(x?.key??"root")}" ${t.column===p?"data-shown":""}>
      <div class="pacom-space-pop-label">${S}<span role="heading" aria-level="2">${g}</span></div>${y.map(f=>n(f)).join("")}</div>`}const l=e.byKey.get(t.project),i=e.byKey.get(t.building);let d,v=!0;if(t.query.trim()){const p=ac(e.choices,t.query),y={all:"搜索结果",project:"项目",building:"楼宇",floor:"楼层"},x=p[0]?.level,g=x&&p.every(m=>m.level===x)?y[x]:"搜索结果",S=e.granularity==="project"?"未找到匹配项目":"未找到匹配空间";d=`<div class="pacom-space-pop-col" data-search-results data-pane-path="results" data-query="${o(t.query)}"><div class="pacom-space-pop-label" role="status">${p.length?g+" "+p.length:S}</div>
      ${p.map(m=>n(m,m.names.slice(0,-1).join(" / ")||(m.place&&!a(m).includes(t.query.trim())?m.place:""))).join("")}</div>`;const f=e.byKey.get(t.searchRoot??"");if(!f)return d;v=f.level==="project"}else d=s("project",e.roots);if(!l||!e.children.has(l.key))return d;const k=v?s("building",e.children.get(l.key),l):"",c=i?.parent===l.key&&e.children.has(i.key)?s("floor",e.children.get(i.key),i):"";return d+k+c}function rc(e,t,a){if(!t.projectCount)return"";const n=t.selected.names,s=n.join(" / "),l=n.map((d,v)=>v<n.length-1?`<span class="pacom-path-muted">${o(d)}</span>`:o(d)).join(" ｜ "),i=t.granularity==="project"?"搜索项目":t.granularity==="building"?"搜索项目或楼宇":"搜索项目、楼宇或楼层";return`${e.placement==="content"?"":'<span class="pacom-title-slash" aria-hidden="true">/</span>'}
    <div class="pacom-path-wrap" data-role="global-space-wrap">
      <button type="button" class="pacom-path-trigger" data-global-space-toggle="1" aria-expanded="${e.isOpen}" aria-haspopup="dialog" aria-label="查看范围，${o(s)}" title="${o(s)}">
        <span>${l}</span>${Fe("chevron-down",16)}</button>
      ${e.isOpen?`<div popover="manual" class="pacom-space-popover pacom-path-popover" role="dialog" aria-label="${t.granularity==="project"?"切换项目":"切换空间"}" data-role="global-space-pop">
        <div class="pacom-space-pop-head">${Fe("search",16)}<input name="globalSpaceSearch" autocomplete="off" data-global-space-search aria-label="${i}" placeholder="${i}" value="${o(a.query)}">
          <button type="button" class="pacom-space-clear" data-clear-space-search aria-label="清除搜索"${a.query?"":" hidden"}>清除</button><button type="button" class="pacom-space-close" data-close-space aria-label="关闭">${Fe("x",16)}</button></div>
        <div class="pacom-space-pop-cols">${Ol(t,a)}</div></div>`:""}
    </div>`}function ao(){let e,t,a=!1,n=!1,s=!1,l=!1,i,d,v=null,k="",c;const p=new Map;let y,x=!1,g;function S(f){f?.querySelectorAll("[data-pane-path]").forEach(m=>{m.getClientRects().length&&p.set(m.dataset.panePath,m.scrollTop)})}return{deferWhileComposing(f){return!x||!d?.isConnected?!1:(g=f,!0)},render(f){y?.abort(),i=void 0,x=!1,g=void 0;const m=typeof document>"u"?null:document.activeElement,b=a&&f.isOpen?d:void 0;v&&m===v&&!f.isOpen&&(n=!0),b?S(b):p.clear();const w=b?.querySelector("[data-search-results]")?.scrollTop??0;if(p.set("results",w),k="",m&&b?.contains(m)){const M=["data-global-space-pick","data-space-back","data-close-space","data-clear-space-search","data-global-space-search"].find(Y=>m.hasAttribute(Y));k=M?"["+M+'="'+CSS.escape(m.getAttribute(M)??"")+'"]':"[data-global-space-search]"}return d=void 0,c=a&&f.isOpen&&typeof HTMLInputElement<"u"&&m instanceof HTMLInputElement&&m.hasAttribute("data-global-space-search")?[m.selectionStart??0,m.selectionEnd??0]:void 0,e=lc(f),!a||!f.isOpen?t=Us(e):(t.project&&!e.children.has(t.project)||t.building&&!e.children.has(t.building))&&(t={...Us(e),query:t.query}),a=f.isOpen,rc(f,e,t)},bind(f,m){const b=f.querySelector("button.pacom-path-trigger");v=b,n&&b&&(b.focus({preventScroll:!0}),n=!1),b?.addEventListener("pointerdown",C=>{l=C.pointerType==="mouse"}),b?.addEventListener("click",C=>{C.stopPropagation(),s=C.detail===0,m.onToggle()});function w(C){m.onPick(Fa($i(C.key)))}const M=f.querySelector('[data-role="global-space-pop"]');if(f.querySelectorAll("[data-global-space-pick]").forEach(C=>{M?.contains(C)||C.addEventListener("click",A=>{A.stopPropagation();const K=e.byKey.get(C.dataset.globalSpacePick);K&&(i?.(!1),w(K))})}),!a||!b)return;const Y=M?.querySelector("[data-global-space-search]"),X=M?.querySelector(".pacom-space-pop-cols");if(!M||!Y||!X)return;d=M,M.toggleAttribute("data-keyboard-focus",s),y=new AbortController;const{signal:ce}=y;function ae(){x=!1;const C=g;g=void 0,C&&queueMicrotask(()=>{f.isConnected&&C()})}function G(C=!1){ce.aborted||(y?.abort(),i=void 0,a=!1,d=void 0,m.onDismiss(),ae(),M.remove(),b.setAttribute("aria-expanded","false"),C&&b.focus({preventScroll:!0}))}i=G,M.addEventListener("pointerdown",()=>{s=!1,M.removeAttribute("data-keyboard-focus")});const se=M.querySelector("[data-clear-space-search]"),we=e.children.size?e.granularity==="floor"&&e.choices.some(C=>C.level==="floor")?3:2:1,Oe=window.matchMedia("(any-hover: hover)");function ge(){const C=b.getBoundingClientRect(),A=window.visualViewport,K=A?.width??innerWidth,be=A?.height??innerHeight,J=A?.offsetLeft??0,fe=A?.offsetTop??0;if(C.bottom<=fe||C.top>=fe+be||C.right<=J||C.left>=J+K){G();return}const le=Math.max(0,K-16),Re=X.children.length,je=le<520,Te=Math.min(le,!je&&we>1?520:400),Se=Math.max(J+8,Math.min(C.left,J+K-8-Te)),Ce=Math.min(J+K-8-Se,400+(we-1)*240),B=we>1?Math.min(240,Math.max(140,(Ce-400)/(we-1))):0,q=Math.min(400,Ce-B*(we-1)),pe=je?Te:q+B*(Re-1),_=fe+be-C.bottom-14,ee=C.top-fe-14,ze=_<220&&ee>_;M.toggleAttribute("data-narrow",je),M.toggleAttribute("data-stacked",je&&(Oe.matches||l)),M.toggleAttribute("data-up",ze),X.dataset.columns=String(Re),X.style.setProperty("--pacom-picker-first",q+"px"),X.style.setProperty("--pacom-picker-child",B+"px"),X.style.setProperty("--pacom-picker-pane-max",Math.max(96,Math.floor(((ze?ee:_)-Y.parentElement.offsetHeight)/we))+"px"),M.style.width=pe+"px",M.style.maxHeight=Math.max(0,ze?ee:_)+"px";const rt=(!A||A.scale===1)&&CSS.supports("left","anchor(--pacom-space-trigger left)");M.style.left=rt?`clamp(8px, anchor(--pacom-space-trigger left), calc(100vw - ${Te+8}px))`:Se+"px",M.style.top=(ze?C.top-6-M.offsetHeight:C.bottom+6)+"px";const et=new Set(Array.from(X.children).filter(nt=>nt.getClientRects().length).map(nt=>nt.dataset.panePath));X.querySelectorAll("[aria-expanded]").forEach(nt=>{nt.setAttribute("aria-expanded",String(et.has(nt.dataset.globalSpacePick)))})}function Ie(C=X){return[...C.querySelectorAll(".pacom-space-pop-item")].filter(A=>A.getClientRects().length)}function Ve(C,A=!1,K=!0){if(!C||(X.querySelectorAll('.pacom-space-pop-item[tabindex="0"]').forEach(le=>{le.tabIndex=-1}),C.tabIndex=0,A&&C.focus({preventScroll:!0}),!K))return;const be=C.closest(".pacom-space-pop-col"),J=C.getBoundingClientRect(),fe=be.getBoundingClientRect();J.top<fe.top?be.scrollTop+=J.top-fe.top:J.bottom>fe.bottom&&(be.scrollTop+=J.bottom-fe.bottom)}function ye(){for(const C of X.querySelectorAll(".pacom-space-pop-col")){const A=p.get(C.dataset.panePath??"results");A!==void 0&&(C.scrollTop=A)}}function Le(C=!1,A){S(M);const K=document.activeElement,be=K?.closest("[data-global-space-pick]"),J=X.contains(K),fe=document.createElement("template");fe.innerHTML=Ol(e,t);const le=Array.from(fe.content.children);for(const[Se,Ce]of le.entries()){const B=X.children[Se];B?B.dataset.panePath!==Ce.dataset.panePath||B.dataset.query!==Ce.dataset.query?B.replaceWith(Ce):B.toggleAttribute("data-shown",Ce.hasAttribute("data-shown")):X.append(Ce)}for(;X.children.length>le.length;)X.lastElementChild.remove();for(const Se of X.querySelectorAll("[data-global-space-pick]")){const Ce=Se.dataset.globalSpacePick===e.selected.key;Se.setAttribute("aria-current",String(Ce)),Se.closest(".pacom-space-choice").classList.toggle("is-active",Ce)}se.hidden=!t.query,ge(),ye();const Re=Ie(),je=A&&Re.find(Se=>Se.dataset.globalSpacePick===A)||C&&Re.find(Se=>Se.closest("[data-shown]"))||Re.find(Se=>Se===be)||Re.find(Se=>Se.getAttribute("aria-current")==="true")||Re[0],Te=C||J&&!X.contains(document.activeElement);Ve(je,Te,Te)}function R(C,A,K){const be=e.children.has(C.key);if(!be&&K!=="hover")return;const J=!!A.closest("[data-search-results]"),fe=K==="confirm"?void 0:J?be?C.key:void 0:t.searchRoot;let le=t.project,Re=t.building,je=t.column;if(C.level==="project"||C.level==="all")le=be?C.key:"",(K!=="hover"||le!==t.project||fe!==t.searchRoot)&&(Re="",je=be?"building":"project");else if(C.level==="building")le=C.parent,Re=be?C.key:"",je=be?"floor":"building";else if(J&&K==="hover")le="",Re="",je="project";else return;K==="hover"&&le===t.project&&Re===t.building&&je===t.column&&fe===t.searchRoot||(K==="confirm"&&(Y.value=t.query=""),Object.assign(t,{project:le,building:Re,column:je,searchRoot:fe}),Le(K!=="hover",K==="confirm"?C.key:void 0))}function T(C){const A=e.byKey.get(C.dataset.globalSpacePick);if(A)if(e.children.has(A.key)){const K=e.selected.key!==A.key||ra(Ga())!==A.key;e.selected=A,R(A,C,"confirm"),K&&w(A)}else n=!0,G(!0),w(A)}function H(C){const A=C==="project"?t.project:t.building;A===t.searchRoot&&(t.searchRoot=void 0),t.column=C,t.building="",C==="project"&&(t.project=""),Le(!0,A)}let z,Q;function xe(){clearTimeout(Q),z=void 0}M.addEventListener("pointermove",C=>{if(C.pointerType!=="mouse"||C.buttons||x)return;l||(l=!0,!Oe.matches&&M.hasAttribute("data-narrow")&&ge());const A=C.target.closest("[data-global-space-pick]")??void 0;A!==z&&(xe(),A&&(z=A,Q=setTimeout(()=>{const K=e.byKey.get(A.dataset.globalSpacePick);!ce.aborted&&A.isConnected&&A.matches(":hover")&&K&&R(K,A,"hover")},120)))}),M.addEventListener("pointerleave",xe),M.addEventListener("pointerdown",xe),ce.addEventListener("abort",xe,{once:!0}),M.showPopover?.(),ge();const _e=Ie();if(Ve(_e.find(C=>C.getAttribute("aria-current")==="true")??_e[0]),ye(),k){const C=M.querySelector(k);C?.matches(".pacom-space-pop-item")&&C.getClientRects().length?Ve(C,!0):(C?.getClientRects().length?C:Y).focus({preventScroll:!0})}c&&Y.setSelectionRange(...c);function Je(){!x&&t.query!==Y.value&&(xe(),t={...Us(e),query:Y.value},Le())}Y.addEventListener("compositionstart",()=>{x=!0}),Y.addEventListener("compositionend",()=>{ae(),Je()}),Y.addEventListener("input",Je),M.addEventListener("click",C=>{C.stopPropagation();const A=C.target.closest("button");if(!A)return;if(A.hasAttribute("data-close-space"))return G(!0);if(A.hasAttribute("data-clear-space-search")){Y.value="",Je(),Y.focus();return}const K=A.dataset.spaceBack;if(K==="project"||K==="building")return H(K);A.hasAttribute("data-global-space-pick")&&T(A)}),M.addEventListener("keydown",C=>{if(xe(),C.isComposing||x||C.keyCode===229)return;if(["Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(C.key)&&(s=!0,M.setAttribute("data-keyboard-focus","")),C.key==="Escape"||C.key==="Tab"&&C.shiftKey&&C.target===Y){C.preventDefault(),C.stopPropagation(),G(!0);return}const A=C.target;if(A===Y){if(C.key==="Enter"&&t.query.trim()){const je=Ie(X.querySelector("[data-search-results]")??X);je.length===1&&(C.preventDefault(),T(je[0]));return}if(C.key!=="ArrowDown"&&C.key!=="ArrowUp")return}const K=A.closest(".pacom-space-choice")?.querySelector("[data-global-space-pick]"),be=A.closest(".pacom-space-pop-col");if(C.key==="ArrowRight"&&K){const je=e.byKey.get(K.dataset.globalSpacePick);je&&e.children.has(je.key)&&(C.preventDefault(),R(je,K,"right"));return}if(C.key==="ArrowLeft"&&be&&!be.hasAttribute("data-search-results")){const je=be.dataset.spaceColumn==="floor"?"building":be.dataset.spaceColumn==="building"?"project":void 0;je&&(C.preventDefault(),H(je));return}if(!["ArrowDown","ArrowUp","Home","End"].includes(C.key))return;const J=Ie(be??X);if(!J.length)return;C.preventDefault();const fe=K?J.indexOf(K):-1,le=J.length-1,Re=C.key==="Home"?0:C.key==="End"?le:C.key==="ArrowDown"?Math.min(le,fe+1):fe<0?le:Math.max(0,fe-1);Ve(J[Re],!0)});const O=C=>{C.target instanceof Node&&!M.contains(C.target)&&!b.contains(C.target)&&G()};document.addEventListener("focusin",O,{signal:ce}),document.addEventListener("pointerdown",O,{capture:!0,signal:ce});const V=()=>{if(ge(),!ce.aborted&&!Ie().some(C=>C.tabIndex===0)){const C=Ie();Ve(C.find(A=>A.getAttribute("aria-current")==="true")??C[0],!!X.contains(document.activeElement))}};window.addEventListener("resize",V,{signal:ce}),document.addEventListener("transitionend",C=>{!M.contains(C.target)&&["width","padding","padding-left","margin-left","grid-template-columns","transform"].includes(C.propertyName)&&V()},{capture:!0,signal:ce}),window.visualViewport?.addEventListener("resize",V,{signal:ce}),window.visualViewport?.addEventListener("scroll",ge,{signal:ce}),document.addEventListener("scroll",C=>{M.contains(C.target)||ge()},{capture:!0,signal:ce});const qe=new IntersectionObserver(C=>{C.some(A=>!A.isIntersecting)&&G()});qe.observe(b);const me=new MutationObserver(()=>{M.isConnected||y?.abort()});me.observe(f.ownerDocument.body,{childList:!0,subtree:!0}),ce.addEventListener("abort",()=>{me.disconnect(),qe.disconnect()},{once:!0})}}}function cc(e){const t=new Map,a=2e3,n=()=>t.clear(),s=(i,d)=>{const v=t.get(i);if(v&&v.expiresAt>Date.now())return v.promise;const k={promise:d(),expiresAt:1/0};return t.set(i,k),k.promise.then(()=>{k.expiresAt=Date.now()+a},()=>{t.get(i)===k&&t.delete(i)}),k.promise};return{adapter:new Proxy(e,{get(i,d,v){if(d==="subscribeFloorEvents")return(c,p,y,x)=>i.subscribeFloorEvents(c,g=>((g.type==="telemetry.updated"||g.type==="device.connectivity")&&t.delete(`getFloorDevices:${c}`),g.type==="alarm.changed"&&(t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`)),p(g)),()=>{t.delete(`getFloorDevices:${c}`),t.delete(`listAlarms:${c}`),t.delete(`listWorkOrders:${c}`),y?.()},x);if(d==="getSpatialTree")return()=>s("getSpatialTree",()=>i.getSpatialTree());if(d==="getFloorDevices")return c=>s(`getFloorDevices:${c}`,()=>i.getFloorDevices(c));if(d==="listAlarms")return c=>s(`listAlarms:${c}`,()=>i.listAlarms(c));if(d==="listWorkOrders")return c=>s(`listWorkOrders:${c}`,()=>i.listWorkOrders(c));const k=Reflect.get(i,d,v);if(typeof k=="function"){const c=String(d),p=c.startsWith("get")||c.startsWith("list")||c.startsWith("subscribe")||c.startsWith("preview");return(...y)=>{p||n();const x=k.apply(i,y);return!p&&x instanceof Promise?x.finally(n):x}}return k}}),clear:n}}const Eo=new WeakMap;function fs(e,t){const a=document.activeElement,n=a&&Eo.get(a);return!n||!e.contains(a)?!1:(n.redraw=t,!0)}function Nl(e){const t=Eo.get(e);Eo.delete(e),t?.redraw&&queueMicrotask(()=>{e.isConnected&&t.redraw?.()})}function dc(e){if(e){e.addEventListener("pointerdown",()=>{Eo.set(e,{})});for(const t of["pointerup","pointercancel","lostpointercapture","blur"])e.addEventListener(t,()=>{setTimeout(()=>Nl(e),0)})}}function Va(e,t){if(!e)return;let a=!1,n;const s=l=>{a||l.isComposing||n===e.value||(n=e.value,t(l))};e.addEventListener("compositionstart",()=>{a=!0,Eo.set(e,{})}),e.addEventListener("compositionend",l=>{a=!1,Nl(e),s(l)}),e.addEventListener("input",s)}const Ul=".pacom-tabs, .au-mode-seg, .dep-rail-list, .pacom-dock-modes",pc=[[0,0],[40,.0859],[50,.1482],[60,.2198],[70,.3395],[80,.4408],[90,.5707],[100,.6652],[110,.7499],[120,.7996],[140,.872],[160,.9095],[180,.9364],[220,.9684],[280,.9916],[365,1]],Yi=365,uc=':scope > button:is([aria-selected="true"],[aria-pressed="true"])';function Hl(e,t){const a=e.getBoundingClientRect(),n=t.getBoundingClientRect();return{x:a.left-n.left+t.scrollLeft,y:a.top-n.top+t.scrollTop,width:a.width,height:a.height}}function vs(e){return e.id||JSON.stringify(e.dataset)}function wi(e){const t=new Map;for(const a of e.querySelectorAll(Ul)){const n=a.getAttribute("aria-label"),s=a.querySelector(":scope > button > .pacom-pill-surface");if(!n||!s)continue;const l=document.activeElement;t.set(n,{surface:s,button:vs(s.parentElement),bounds:Hl(s,a),focused:l instanceof HTMLButtonElement&&l.parentElement===a?vs(l):void 0,scrollLeft:a.scrollLeft})}return t}function jn(e,t=wi(e)){for(const a of e.querySelectorAll(Ul)){const n=a.querySelector(uc);if(!n)continue;const s=t.get(a.getAttribute("aria-label")??""),l=s?.surface??document.createElement("span");if(l.className="pacom-pill-surface",l.setAttribute("aria-hidden","true"),l.parentElement!==n&&n.prepend(l),s&&a.getAttribute("role")==="group"&&(a.scrollLeft=s.scrollLeft,s.focused&&[...a.querySelectorAll(":scope > button")].find(x=>vs(x)===s.focused)?.focus({preventScroll:!0})),!s||s.button===vs(n))continue;l.getAnimations?.().forEach(y=>y.cancel());const i=s.bounds,d=Hl(l,a);if(!i.width||!d.width||!l.animate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)continue;const v=i.x-d.x,k=i.y-d.y,c=d.width-i.width-v,p=d.height-i.height-k;l.animate(pc.map(([y,x])=>({offset:y/Yi,left:v*(1-x)+"px",right:c*(1-x)+"px",top:k*(1-x)+"px",bottom:p*(1-x)+"px"})),{duration:Yi,composite:"add"})}}typeof customElements<"u"&&!customElements.get("pacom-workspace-body")&&customElements.define("pacom-workspace-body",class extends HTMLElement{resize;frame=0;wide=[];main;connectedCallback(){const e=this.querySelector("main");if(!e||typeof ResizeObserver>"u")return;this.main=e;const t=[...e.querySelectorAll(".pacom-table-wrap > table.pacom-table")].filter(n=>n.tHead);if(!t.length)return;const a=()=>{this.wide=[];for(const n of t){const s=n.parentElement,l=n.getBoundingClientRect().width>s.clientWidth+.5;if(s.dataset.tableWidth=l?"wide":"fit",l){const i=n.closest(".pacom-subnav-main"),d=i&&getComputedStyle(i).overflowY==="auto"?i:e;this.wide.push({table:n,pane:d})}else n.tHead.style.removeProperty("--table-head-shift")}this.positionHeads()};this.resize=new ResizeObserver(a);for(const n of t)this.resize.observe(n),this.resize.observe(n.parentElement);this.resize.observe(e),a(),e.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})}positionHeads(){const e=this.main.getBoundingClientRect().top+this.main.clientTop;for(const{table:t,pane:a}of this.wide){const n=t.getBoundingClientRect(),s=t.tHead,l=Math.max(e,a.getBoundingClientRect().top+a.clientTop),i=Math.max(0,Math.min(l-n.top,n.height-s.offsetHeight));s.style.setProperty("--table-head-shift",i+"px")}}onScroll=e=>{this.frame||!this.wide.length||e.target!==this.main&&!this.wide.some(({pane:t})=>t===e.target)||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.positionHeads()}))};disconnectedCallback(){this.resize?.disconnect(),this.main?.removeEventListener("scroll",this.onScroll,!0),cancelAnimationFrame(this.frame)}});const Xi=".pacom-home-directory-body, .pacom-subnav-main, .pacom-subnav-layout .pacom-left-pane > .pacom-list, .pacom-table-wrap";function Ji(e){if(e.dataset.scrollPane)return e.dataset.scrollPane;const t=e.querySelector(":scope > table > thead");return t?"table:"+t.textContent?.trim():e.className}function mc(e,t){if(!e||e.dataset.scrollKey!==t)return;const a=e.scrollTop,n=new Map;for(const s of e.querySelectorAll(Xi))(s.scrollLeft||s.scrollTop)&&n.set(Ji(s),{top:s.scrollTop,left:s.scrollLeft});return s=>{for(const l of s.querySelectorAll(Xi)){const i=n.get(Ji(l));i&&l.scrollTo(i)}s.scrollTop=a}}const ja={home:"首页",analysis:"数据分析",alarms:"告警工单",scenes:"场景",settings:"运行设置",deployment:"系统部署",account:"机构与账户"};function _a(e,t,a){const n=ja[t],s=JSON.stringify(a.scrollContext??[]),l=mc(e.querySelector(`#${t}-content`),s),i=e.querySelector(`#${t}-content`)?wi(e):new Map,d=document.activeElement,v=d?.closest('[role="tablist"]'),k=v&&e.contains(v)?{label:v.getAttribute("aria-label"),index:[...v.querySelectorAll(Vl)].indexOf(d)}:void 0,c=d?.closest(".pacom-unified-rail button[aria-current]")&&e.contains(d),p=t==="deployment"?"部署正文":n+"正文";e.innerHTML=`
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
    ${a.dialogs??""}`;const y=e.querySelector(`#${t}-content`);y&&(y.dataset.scrollKey=s,l?.(y)),fc(e,k),jn(e,i);const x=e.querySelector(".pacom-unified-rail"),g=x?.querySelector('[aria-current="true"]');x?.addEventListener("focusin",S=>{S.target instanceof HTMLElement&&gs(x,S.target,!0)}),x&&g&&(c&&g.focus({preventScroll:!0}),gs(x,g,!0)),e.querySelector(".pacom-header-meta")?.dispatchEvent(new Event("pacom-workspace-header",{bubbles:!0}))}function gs(e,t,a=!1){const n=e.scrollWidth>e.clientWidth,s=a&&e.scrollHeight>e.clientHeight;if(!n&&!s)return;const l=e.getBoundingClientRect(),i=t.getBoundingClientRect(),d=a?parseFloat(getComputedStyle(e).paddingLeft):0,v=(k,c,p,y)=>k<p?k-p:Math.max(0,c-y);if(n){const k=l.left+e.clientLeft;e.scrollLeft+=v(i.left,i.right,k+d,k+e.clientWidth-d)}if(s){const k=l.top+e.clientTop;e.scrollTop+=v(i.top,i.bottom,k+d,k+e.clientHeight-d)}}const Vl='button[role="tab"]:not(:disabled)';function fc(e,t){for(const a of e.querySelectorAll('[role="tablist"]')){const n=[...a.querySelectorAll(Vl)],s=v=>n.forEach(k=>{k.tabIndex=k===v?0:-1}),l=n.find(v=>v.getAttribute("aria-selected")==="true")??n[0],i=t&&t.index>=0&&t.label===a.getAttribute("aria-label"),d=i&&n[t.index]||l;s(d),d&&(i&&d.focus({preventScroll:!0}),gs(a,d)),a.addEventListener("focusout",v=>{(!(v.relatedTarget instanceof Node)||!a.contains(v.relatedTarget))&&s(n.find(k=>k.getAttribute("aria-selected")==="true")??l)}),a.addEventListener("keydown",v=>{const k=n.indexOf(v.target);if(k<0||v.altKey||v.ctrlKey||v.metaKey)return;let c;switch(v.key){case"ArrowLeft":c=(k+n.length-1)%n.length;break;case"ArrowRight":c=(k+1)%n.length;break;case"Home":c=0;break;case"End":c=n.length-1;break;default:return}v.preventDefault(),s(n[c]);const p=n[c];p&&(p.focus({preventScroll:!0}),gs(a,p))})}}const Hs=["org_admin","project_admin","operator","space_user"],vc=[{module:"首页与设备控制",org_admin:{text:"机构全范围读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"授权范围读写",tone:"online"},space_user:{text:"授权空间可控",tone:"online"}},{module:"数据分析与报表导出",org_admin:{text:"查看与导出",tone:"online"},project_admin:{text:"查看与导出",tone:"online"},operator:{text:"查看与导出",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"告警工单与运维工单",org_admin:{text:"处置与派单",tone:"online"},project_admin:{text:"处置与派单",tone:"online"},operator:{text:"处置与派单",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"场景与快捷场景",org_admin:{text:"编排与执行",tone:"online"},project_admin:{text:"编排与执行",tone:"online"},operator:{text:"执行与编排",tone:"online"},space_user:{text:"不可见",tone:"neutral"}},{module:"运行设置（日历/能耗/保护）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"系统部署（项目/设备/拓扑）",org_admin:{text:"完全读写",tone:"online"},project_admin:{text:"授权项目读写",tone:"online"},operator:{text:"默认只读 ｜ 提权可改",tone:"warning"},space_user:{text:"不可见",tone:"neutral"}},{module:"成员管理与限时提权审批",org_admin:{text:"机构级管理与审批",tone:"accent"},project_admin:{text:"项目内管理与审批",tone:"accent"},operator:{text:"仅查看本人提权",tone:"neutral"},space_user:{text:"不可见",tone:"neutral"}},{module:"安全与操作审计日志（SR 6.1）",org_admin:{text:"只读查阅（防篡改）",tone:"accent"},project_admin:{text:"只读查阅（防篡改）",tone:"accent"},operator:{text:"无权访问",tone:"neutral"},space_user:{text:"无权访问",tone:"neutral"}}];function pt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Vs(e){return e?e.slice(0,16).replace("T"," "):"—"}function Go(e){return e==="deployment"?"系统部署":"运行设置"}async function gc(e,t,a,n,s){const l=a.scope.canManageMembers,i=a.scope.canGrantOverride,d=a.scope.canViewAuditLogs,v=i||a.role==="operator",k=a.scope.deploymentAccess==="project-directory",c=!k&&a.role!=="space_user";let p="profile";const y=t.mode==="live";let x=[],g=[],S=[],f={state:"loaded"},m={state:"loaded"},b={state:"loaded"};function w(me,C){const{status:A,detail:K}=wa(me);return A==="forbidden"?{state:"forbidden",message:`无权查看${C}（403）`}:{state:"error",message:`${C}加载失败：${K}`}}let M="",Y="all",X="all",ce="all",ae=!1,G=!1,se="",we=a.displayName,Oe=a.role==="org_admin"?"机构负责人":a.role==="project_admin"?"项目负责人":a.role==="operator"?"运行值守工程师":"园区空间用户",ge=y?"":"138-0013-8072",Ie="",Ve="";const ye={profile:{label:"个人资料",icon:"user",subtitle:"管理个人联系信息、查看当前角色与空间授权范围，以及本人正在生效的临时提权。"},members:{label:"成员管理",icon:"users",subtitle:"严格落实唯一账号与独立认证（SR 1.1），按 4 级角色与空间范围维护机构成员。"},roles:{label:"角色权限",icon:"shield-check",subtitle:"遵循 IEC 62443-3-3 与等保 2.0 最小权限原则，写权限与读权限严格隔离。"},overrides:{label:"限时提权",icon:"key-round",subtitle:"按 IEC 62443-3-3 SR 2.1 RE 3 为运营人员授予限时修改权，必须记录审批人与事由，到期自动收回。"},audit:{label:"审计日志",icon:"file-text",subtitle:"按 SR 6.1 仅授权管理员只读访问，防篡改记录所有登录、控制、配置变更与越权拦截事件。"}};async function Le(me){const[C,A,K,be]=await Promise.allSettled([me?t.getSession():Promise.resolve(null),c?t.listOrgMembers():Promise.resolve([]),v?t.listOverrides():Promise.resolve([]),d?t.listAuditLogs():Promise.resolve([])]);A.status==="fulfilled"?(x=A.value,f={state:"loaded"}):(x=[],f=w(A.reason,"成员列表")),K.status==="fulfilled"?(g=K.value,m={state:"loaded"}):(g=[],m=w(K.reason,"限时提权记录")),be.status==="fulfilled"?(S=be.value,b={state:"loaded"}):(S=[],b=w(be.reason,"审计日志")),me&&C.status==="fulfilled"&&C.value&&(a=C.value,n(C.value))}async function R(){await Le(!0),V()}await Le(!1);function T(){const me=["profile"];return c&&me.push("members","roles"),v&&me.push("overrides"),d&&me.push("audit"),`
      <nav class="pacom-unified-rail" aria-label="机构与账户菜单">
          ${me.map(C=>{const A=ye[C],K=C==="overrides"?g.filter(be=>be.status==="active").length:0;return`
                <button type="button" class="pacom-unified-item" aria-current="${p===C}" data-anav="${C}">
                  ${Fe(A.icon,16)}
                  <span>${A.label}</span>
                  ${K>0?`<span class="pacom-badge pacom-badge--accent" style="margin-left:auto;">${K}</span>`:""}
                </button>`}).join("")}
      </nav>
    `}function H(){return p==="members"&&l?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-invite="1">+ 邀请成员</button>':p==="overrides"&&i?'<button type="button" class="pacom-btn pacom-btn--primary" data-open-grant="1">+ 授予限时提权</button>':p==="audit"?'<span class="pacom-badge pacom-badge--neutral">只读防篡改 ｜ SR 6.1</span>':""}function z(){const me=a.scope.activeOverrides.filter(A=>A.status==="active"),C=a.scope.allowedZoneIds?.length?`授权 ${a.scope.allowedFloorIds.length} 个楼层 ｜ ${a.scope.allowedZoneIds.length} 个指定功能区`:`授权 ${a.scope.allowedProjectIds.length} 个项目 ｜ 可见楼宇数量 ${a.scope.allowedBuildingIds.length} ｜ ${a.scope.allowedFloorIds.length} 个楼层`;return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">个人资料与联系方式</h2>
          <span class="pacom-badge pacom-badge--accent">${pt(a.roleLabel)}</span>
        </div>
        ${y?`<div class="pacom-settings-card" data-role="profile-readonly">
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
                    <input class="pacom-input" style="width:140px;" name="displayName" value="${pt(we)}" aria-label="显示姓名" required />
                    <input class="pacom-input" style="width:170px;" name="jobTitle" value="${pt(Oe)}" aria-label="岗位职务" />
                  </div>
                </div>
                <div class="pacom-setting-row">
                  <div class="pacom-setting-meta">
                    <span class="pacom-setting-title">告警接收手机号</span>
                    <span class="pacom-setting-desc">用于接收重要告警短信与审批通知</span>
                  </div>
                  <div class="pacom-setting-control">
                    <input class="pacom-input" style="width:170px;" name="phone" value="${pt(ge)}" placeholder="138-xxxx-xxxx" aria-label="手机号" />
                    <button type="submit" class="pacom-btn pacom-btn--primary">保存资料</button>
                  </div>
                </div>
              </form>`}
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">当前权限与空间范围</h2>
          <span class="pacom-row-sub">${pt(C)}</span>
        </div>
        <div class="pacom-settings-card">
          <div class="pacom-setting-row">
            <div class="pacom-setting-meta">
              <span class="pacom-setting-title">角色职责</span>
              <span class="pacom-setting-desc">${pt(k?"按云平台授权查看项目和空间目录。":Gi[a.role])}</span>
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
              ${k?`<span class="pacom-badge pacom-badge--neutral">项目资料：${a.scope.projectProfileWriteIds?.length?"可编辑 "+a.scope.projectProfileWriteIds.length+" 个项目的名称与说明":"只读"}</span>`:a.role==="space_user"?'<span class="pacom-badge pacom-badge--neutral">配置与管理模块：不可见</span>':`<span class="pacom-badge ${a.scope.canEditSettings?"pacom-badge--online":"pacom-badge--warning"}">运行设置：${a.scope.canEditSettings?"可改":"只读"}</span>
                     <span class="pacom-badge ${a.scope.canEditDeployment?"pacom-badge--online":"pacom-badge--warning"}">系统部署：${a.scope.canEditDeployment?"可改":"只读"}</span>`}
            </div>
          </div>
          ${me.length>0?me.map(A=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">生效中的限时提权：${pt(Go(A.module))}（${A.durationHours}h）</span>
                        <span class="pacom-setting-desc">审批人：${pt(A.approvedBy)} ｜ 到期时间：${pt(Vs(A.expiresAt))} ｜ 事由：${pt(A.reason)}</span>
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
    `}function Q(){if(f.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="members-load-error">${pt(f.message??"成员列表加载失败")}</div>`;const me=M.trim().toLowerCase(),C=x.filter(A=>Y!=="all"&&A.role!==Y?!1:me?`${A.displayName} ${A.email} ${A.roleLabel} ${A.scopeSummary}`.toLowerCase().includes(me):!0);return`
      <div class="pacom-log-toolbar">
        <div class="pacom-log-filters">
          <input class="pacom-input" name="memberSearch" style="width:240px;" data-member-search placeholder="搜索成员姓名或授权范围…" value="${pt(M)}" aria-label="搜索机构成员" />
          <select class="pacom-select" name="memberRoleFilter" data-role-filter aria-label="按角色筛选">
            <option value="all" ${Y==="all"?"selected":""}>全部角色（${x.length}）</option>
            ${Hs.map(A=>`<option value="${A}" ${Y===A?"selected":""}>${pt(vo[A])}</option>`).join("")}
          </select>
        </div>
        <span class="pacom-row-sub">显示 ${C.length} / ${x.length} 人</span>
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
              ${C.length===0?'<tr><td colspan="4"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配成员</strong><span>可调整搜索关键词或角色筛选。</span></div></td></tr>':C.map(A=>`
                        <tr>
                          <td>
                            <div style="display:flex; align-items:center; gap:10px;">
                              <span class="pacom-pop-avatar">${pt(A.displayName.slice(0,1))}</span>
                              <div>
                                <div style="font-weight:450;">${pt(A.displayName)}</div>
                                ${l?`<div class="pacom-row-sub">${pt(A.email)}</div>`:""}
                              </div>
                            </div>
                          </td>
                          <td><span class="pacom-badge ${A.role==="org_admin"||A.role==="project_admin"?"pacom-badge--accent":"pacom-badge--neutral"}">${pt(A.roleLabel)}</span></td>
                          <td><span class="pacom-row-sub">${pt(A.scopeSummary)}</span></td>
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
    `}function xe(){return`
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title">四级标准角色说明</h2>
          <span class="pacom-row-sub">IEC 62443-3-3 SR 2.1 RE 2 ｜ 最小权限与职责分离</span>
        </div>
        <div class="pacom-settings-card">
          ${Hs.map(me=>{const C=f.state==="loaded"?x.filter(A=>A.role===me).length+" 人":f.state==="forbidden"?"无权查看人数":"人数读取失败";return`
              <div class="pacom-setting-row">
                <div class="pacom-setting-meta">
                  <span class="pacom-setting-title">${pt(vo[me])}</span>
                  <span class="pacom-setting-desc">${pt(Gi[me])}</span>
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
                ${vc.map(me=>`
                  <tr>
                    <td><strong style="font-weight:450;">${pt(me.module)}</strong></td>
                    <td><span class="pacom-badge pacom-badge--${me.org_admin.tone}">${pt(me.org_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${me.project_admin.tone}">${pt(me.project_admin.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${me.operator.tone}">${pt(me.operator.text)}</span></td>
                    <td><span class="pacom-badge pacom-badge--${me.space_user.tone}">${pt(me.space_user.text)}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function _e(){return m.state!=="loaded"?`<div class="pacom-alert-banner" role="alert" data-role="overrides-load-error">${pt(m.message??"限时提权记录加载失败")}</div>`:`
      <div class="pacom-kpi-strip pacom-kpi-strip--3" role="region" aria-label="限时提权统计">
        <div class="pacom-kpi-cell">
          <span class="pacom-kpi-label">当前生效提权</span>
          <div class="pacom-kpi-value">${g.filter(C=>C.status==="active").length}<span class="pacom-kpi-unit">条</span></div>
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
                ${g.length===0?`<tr><td colspan="${i?6:5}"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>暂无限时提权记录</strong><span>${i?"点击右上角「+ 授予限时提权」为运营人员按需开启限时修改权。":"当前无需临时提权，「运行设置」与「系统部署」保持默认只读。"}</span></div></td></tr>`:g.map(C=>`
                          <tr>
                            <td><strong style="font-weight:450;">${pt(C.targetUserName)}</strong></td>
                            <td><span class="pacom-badge pacom-badge--accent">${pt(Go(C.module))}</span></td>
                            <td>
                              <div>${C.durationHours} 小时</div>
                              <div class="pacom-row-sub">至 ${pt(Vs(C.expiresAt))}</div>
                            </td>
                            <td>
                              <div>${pt(C.approvedBy)}</div>
                              <div class="pacom-row-sub">${pt(C.reason)}</div>
                            </td>
                            <td>
                              <span class="pacom-badge ${C.status==="active"?"pacom-badge--online":C.status==="revoked"?"pacom-badge--warning":"pacom-badge--neutral"}">
                                ${C.status==="active"?"生效中":C.status==="revoked"?"已收回":"已到期"}
                              </span>
                            </td>
                            ${i?`<td style="text-align:right;">
                                    ${C.status==="active"?`<button type="button" class="pacom-btn pacom-btn--danger pacom-btn--sm" data-revoke-override="${pt(C.id)}">提前收回</button>`:`<span class="pacom-row-sub">${C.revokedBy?`${pt(C.revokedBy)} 收回`:"已结束"}</span>`}
                                  </td>`:""}
                          </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `}function Je(){if(b.state!=="loaded")return`<div class="pacom-alert-banner" role="alert" data-role="audit-load-error">${pt(b.message??"审计日志加载失败")}</div>`;const me=S.filter(C=>{if(X==="success"&&C.result!=="success"||X==="denied"&&C.result==="success")return!1;if(ce!=="all"){const A=`${C.action} ${C.target}`.toLowerCase();if(ce==="control"&&!A.includes("control")&&!A.includes("scene")||ce==="alarm"&&!A.includes("alarm")&&!A.includes("work")||ce==="deploy"&&!A.includes("deploy")&&!A.includes("plan")&&!A.includes("hardware")&&!A.includes("project")&&!A.includes("building")&&!A.includes("floor")&&!A.includes("zone")||ce==="settings"&&!A.includes("settings")||ce==="override"&&!A.includes("override"))return!1}return!0});return`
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
            <button type="button" class="pacom-tab" role="tab" aria-selected="${X==="all"}" data-audit-filter="all">全部（${S.length}）</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${X==="success"}" data-audit-filter="success">成功</button>
            <button type="button" class="pacom-tab" role="tab" aria-selected="${X==="denied"}" data-audit-filter="denied">已拦截</button>
          </div>
        </div>
        <span class="pacom-row-sub">共 ${me.length} 条只读记录</span>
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
              ${me.length===0?'<tr><td colspan="5"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>无匹配审计记录</strong><span>可放宽筛选条件查看全部日志。</span></div></td></tr>':me.map(C=>`
                        <tr>
                          <td>
                            <div style="font-weight:450;">${pt(C.action)}</div>
                            ${C.detail?`<div class="pacom-row-sub">${pt(C.detail)}</div>`:""}
                          </td>
                          <td><code style="font-size:12px;">${pt(C.target)}</code></td>
                          <td>
                            <div>${pt(C.actor)}</div>
                            <div class="pacom-row-sub">${pt(vo[C.role]??C.role)}</div>
                          </td>
                          <td><span class="pacom-row-sub">${pt(Vs(C.at))}</span></td>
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
    `}function O(){const me=[];if(ae&&l){const C=a.role==="org_admin"?Hs:["project_admin","operator","space_user"];me.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="邀请成员">
          <form class="dep-modal-card" data-role="invite-form" style="width:min(460px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">邀请新成员</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${se?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${pt(se)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">成员电子邮箱（唯一登录账号）</span>
                <input class="pacom-input" name="email" type="email" placeholder="name@company.com" required />
              </label>
              <label class="dep-field">
                <span class="dep-field-label">分配角色</span>
                <select class="pacom-select" name="role">
                  ${C.map(A=>`<option value="${A}" ${A==="space_user"?"selected":""}>${pt(vo[A])}</option>`).join("")}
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
        </div>`)}if(G&&i){const C=x.filter(A=>A.role==="operator");me.push(`
        <div class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="授予限时提权">
          <form class="dep-modal-card" data-role="grant-override-form" style="width:min(480px, 92vw);">
            <div class="dep-modal-head">
              <strong role="heading" aria-level="2" style="font-size:15px;">授予运营人员限时提权（SR 2.1 RE 3）</strong>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              ${se?`<div class="pacom-alert-banner" role="alert" data-role="account-modal-error">${pt(se)}</div>`:""}
              <label class="dep-field">
                <span class="dep-field-label">目标运营人员</span>
                <select class="pacom-select" name="targetUserId" required>
                  ${C.length===0?'<option value="">暂无运营人员</option>':C.map(A=>`<option value="${pt(A.userId)}">${pt(A.displayName)}（${pt(A.email)}）</option>`).join("")}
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
                <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${C.length===0?"disabled":""}>确认授权</button>
              </div>
            </div>
          </form>
        </div>`)}return me.join("")}function V(){const me=ye[p],C=H();_a(e,"account",{scrollContext:[p],menu:T(),status:`<span class="pacom-badge pacom-badge--neutral" data-desktop-role>${pt(a.roleLabel)}</span>`,dialogs:O(),body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head ${C?"pacom-unified-head--split":""}">
                <div class="pacom-unified-head-copy">
                  <h2 class="pacom-unified-title">${me.label}</h2>
                  <p class="pacom-unified-subtitle">${me.subtitle}</p>
                </div>
                ${C?`<div class="pacom-unified-head-actions">${C}</div>`:""}
              </div>
              ${Ie?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${pt(Ie)}</span></div>`:""}
              ${Ve?`<div class="pacom-alert-banner">${pt(Ve)}</div>`:""}
              ${p==="profile"?z():p==="members"?Q():p==="roles"?xe():p==="overrides"?_e():Je()}
            </div>
          </div>`}),qe()}function qe(){e.querySelectorAll("[data-anav]").forEach(C=>{C.addEventListener("click",()=>{p=C.dataset.anav??"profile",Ie="",Ve="",V()})}),e.querySelector('[data-role="profile-form"]')?.addEventListener("submit",C=>{C.preventDefault();const A=new FormData(C.currentTarget);we=String(A.get("displayName")??"").trim()||a.displayName,Oe=String(A.get("jobTitle")??"").trim()||Oe,ge=String(A.get("phone")??"").trim()||ge,Ie=`已保存个人资料：${we}（${Oe}）｜ ${ge}`,V()}),e.querySelector('[data-role="logout-btn"]')?.addEventListener("click",()=>{s()}),e.querySelector("[data-open-invite]")?.addEventListener("click",()=>{ae=!0,G=!1,se="",V()}),e.querySelector("[data-open-grant]")?.addEventListener("click",()=>{G=!0,ae=!1,se="",V()}),e.querySelectorAll("[data-close-modals]").forEach(C=>{C.addEventListener("click",()=>{ae=!1,G=!1,se="",V()})}),e.querySelectorAll("[data-modal-scrim]").forEach(C=>{C.addEventListener("click",A=>{A.target===C&&(ae=!1,G=!1,se="",V())})});const me=e.querySelector("[data-member-search]");Va(me,C=>{const A=C.currentTarget,K=A.selectionStart??A.value.length;M=A.value,V();const be=e.querySelector("[data-member-search]");be&&(be.focus(),be.setSelectionRange(K,K))}),e.querySelector("[data-role-filter]")?.addEventListener("change",C=>{Y=C.currentTarget.value,V()}),e.querySelector('[data-role="invite-form"]')?.addEventListener("submit",async C=>{C.preventDefault(),se="",Ve="";const A=C.currentTarget;if(A.inert)return;const K=new FormData(A);A.inert=!0;try{const be=await t.inviteOrgMember(String(K.get("email")??""),String(K.get("role")));ae=!1,se="",Ie=`已向 ${be.email} 发送「${be.roleLabel}」邀请。`,await R()}catch(be){if(se=be instanceof Error?be.message:String(be),A.isConnected){const J=A.querySelector('[data-role="account-modal-error"]'),fe=J??document.createElement("div");fe.className="pacom-alert-banner",fe.setAttribute("role","alert"),fe.setAttribute("data-role","account-modal-error"),fe.textContent=se,J||A.querySelector(".dep-modal-body")?.prepend(fe)}}finally{A.inert=!1,se&&A.isConnected&&A.querySelector('[type="submit"]')?.focus()}}),e.querySelector('[data-role="grant-override-form"]')?.addEventListener("submit",async C=>{C.preventDefault(),se="",Ve="";const A=C.currentTarget;if(A.inert)return;const K=new FormData(A);A.inert=!0;try{const be=await t.grantOverride({targetUserId:String(K.get("targetUserId")??""),module:String(K.get("module")??"deployment"),durationHours:Number(K.get("durationHours")??8),reason:String(K.get("reason")??"")});G=!1,se="",Ie=`已为「${be.targetUserName}」开启「${Go(be.module)}」${be.durationHours} 小时限时修改权，到期自动收回。`,await R()}catch(be){if(se=be instanceof Error?be.message:String(be),A.isConnected){const J=A.querySelector('[data-role="account-modal-error"]'),fe=J??document.createElement("div");fe.className="pacom-alert-banner",fe.setAttribute("role","alert"),fe.setAttribute("data-role","account-modal-error"),fe.textContent=se,J||A.querySelector(".dep-modal-body")?.prepend(fe)}}finally{A.inert=!1,se&&A.isConnected&&A.querySelector('[type="submit"]')?.focus()}}),e.querySelectorAll("[data-revoke-override]").forEach(C=>{C.addEventListener("click",async()=>{const A=C.dataset.revokeOverride;if(A){Ve="";try{const K=await t.revokeOverride(A);Ie=`已提前收回「${K.targetUserName}」的「${Go(K.module)}」限时修改权。`,await R()}catch(K){Ve=K instanceof Error?K.message:String(K),V()}}})}),e.querySelectorAll("[data-audit-filter]").forEach(C=>{C.addEventListener("click",()=>{X=C.dataset.auditFilter??"all",V()})}),e.querySelector("[data-audit-cat]")?.addEventListener("change",C=>{ce=C.currentTarget.value??"all",V()})}V()}function Si(e){return e.connectivity==="unknown"&&!e.hardwareBinding}function Wl(e){const t=e.listSearch.trim().toLowerCase();return e.floorDevices.filter(a=>{const n=e.listStatusFilter;if((n==="online"||n==="offline")&&a.connectivity!==n||n==="waiting"&&!Si(a)||n==="unverified"&&a.physicalInstalled||e.listCategoryFilter!=="all"&&a.category!==e.listCategoryFilter)return!1;const s=a.hardwareBinding;return[a.name,e.getZoneLabel(a.logicalZoneId),s?.protocol,s?.networkAddress,s?.portOrChannel].some(l=>l?.toLowerCase().includes(t))})}function Zl(e,t,a){if(t.mode!==a||t.requestId!==e.requestId||t.kind!==e.kind||t.objectId!==e.objectId||!Array.isArray(t.results))throw new Error("回执与请求不匹配");const n=e.kind==="connection_probe"?[e.objectId]:e.deviceIds;if(new Map(t.results.map(d=>[d.targetId,d])).size!==t.results.length||t.results.some(d=>!n.includes(d.targetId)||!Number.isFinite(Date.parse(d.recordedAt))||!["queued","confirmed","failed"].includes(d.status)))throw new Error("回执目标或时间无效");const l=t.results.filter(d=>d.status==="confirmed").length,i=t.results.filter(d=>d.status==="failed").length;return{confirmed:l,failed:i,waiting:n.length-l-i,total:n.length}}function Gl(e,t){const a=new Set(t.map(i=>i.id)),n=new Map;let s=0;for(const{matchedFloorId:i}of e)!i||!a.has(i)?s++:n.set(i,(n.get(i)??0)+1);const l=new Set([...n].filter(([,i])=>i>1).map(([i])=>i));return{ready:e.length>0&&!s&&!l.size&&e.every(i=>!i.file.type||i.file.type.startsWith("image/")),counts:n,duplicates:l,missing:s}}function Wn(e,t,a){return e.filter(n=>!a.allowedProjectIds.includes(n.projectId)||n.buildingId&&!a.allowedBuildingIds.includes(n.buildingId)||n.floorId&&!a.allowedFloorIds.includes(n.floorId)?!1:t.level==="all-projects"?!0:n.projectId!==t.projectId?!1:t.level==="project"?!0:n.buildingId===t.buildingId&&(t.level==="building"||n.floorId===t.floorId))}function bs(e){return e.status==="degraded"||e.status==="disconnected"}function bc(e,t){if(!t)return e.name;const a=e.name.split(/\s+/),n=t.toUpperCase();return a.length>1&&(a[0]?.toUpperCase()===n||a[0]?.toUpperCase().endsWith(n)&&/^[A-Z]\d+F$/i.test(a[0]))?a.slice(1).join(" "):e.name}function Xa(e,t,a=""){if(t?.level==="all-projects")return t;const n=t?.projectId??a,s=e.projects.find(l=>l.id===n)??e.projects.find(l=>l.id===a)??e.projects[0];if(!s)return{level:"all-projects"};if(t?.level==="building"||t?.level==="floor"){const l=e.buildings.find(i=>i.id===t.buildingId&&i.projectId===t.projectId&&i.projectId===s.id);if(l)return t.level==="floor"&&e.floors.some(i=>i.id===t.floorId&&i.buildingId===l.id)?t:{level:"building",projectId:s.id,buildingId:l.id}}return{level:"project",projectId:s.id}}function ws(e,t){return e.buildings.filter(a=>t.level==="all-projects"||a.projectId===t.projectId&&(t.level==="project"||a.id===t.buildingId))}function Wa(e,t,a=!1){const n=e.floors.find(i=>i.id===t);if(!n)return"";const s=e.buildings.find(i=>i.id===n.buildingId),l=a&&e.projects.find(i=>i.id===s?.projectId);return[l&&l.name,s?.name,n.name].filter(Boolean).join(" / ")}const wn={open:"待分派",assigned:"已指派",in_progress:"处理中",resolved:"已解决",closed:"已关闭"},hc={critical:{label:"严重",cls:"pacom-badge--critical"},major:{label:"重要",cls:"pacom-badge--warning"},minor:{label:"一般",cls:"pacom-badge--accent"},info:{label:"提示",cls:"pacom-badge--neutral"}},yc={"zone-e7f-lab-east":"东侧实验区","zone-e7f-office-west":"西侧办公区","zone-e7f-meeting-702":"702 会议室","zone-e7f-corridor":"核心走廊与弱电井"};function $c(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("modbus")||t.includes("心跳")?"建议先运行下方「单机自检（FTT）」或在「系统部署 → 网关与数据健康」核查 RS485/Modbus 链路状态，排除通信中断后再派单现场排查。":t.includes("co₂")||t.includes("co2")||t.includes("新风")?"建议在「首页」提高该区域新风/空调风速，或前往「场景」检查 CO₂ 联动阈值。":"建议先点击右侧「定位到首页」或「查看时序对比」核查实时工况，确认后可标记已处置或一键转工单。"}function wc(e){return e.severity==="critical"?{duration:"9.2h",trend:"↑ 24%",worsening:!0}:e.severity==="major"?{duration:"6.5h",trend:"↑ 18%",worsening:!0}:{duration:"2.1h",trend:"↓ 8%",worsening:!1}}function Ws(e){const t=`${e.title} ${e.message}`.toLowerCase();return t.includes("离线")||t.includes("vav")||e.severity==="critical"?{costYuan:840,costLabel:"¥ 840/月",comfortLabel:"舒适度 -4%"}:t.includes("co₂")||t.includes("co2")||e.severity==="major"?{costYuan:580,costLabel:"¥ 580/月",comfortLabel:"空气质量关注"}:{costYuan:210,costLabel:"¥ 210/月",comfortLabel:"能效轻度偏离"}}async function Sc(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("alarm"),l=n.get("wo"),i=a.scope.canManageAlarms;let d=Za(await t.getSpatialTree(),a.scope);function v(K){return K.level==="floor"?d.floors.some(be=>be.id===K.floorId)?K:{level:"all-projects"}:K.level==="building"?d.buildings.some(be=>be.id===K.buildingId)?K:{level:"all-projects"}:K.level==="project"?d.projects.some(be=>be.id===K.projectId)?K:{level:"all-projects"}:{level:"all-projects"}}let k=v(Ga());const c=d.floors.find(K=>K.id===n.get("floor")),p=d.buildings.find(K=>K.id===c?.buildingId);(s||l)&&c&&p&&(k={level:"floor",projectId:p.projectId,buildingId:p.id,floorId:c.id});const y=ao();let x=!1,g=[],S=[],f=[],m=l?"workorders":"alarms",b="all",w="all",M="all",Y=t.mode==="demo"?"impact":"time",X=!1,ce="",ae=s,G=l,se=null,we=null,Oe="resolved";const ge=new Set,Ie=new Map,Ve=new Map,ye=new Set,Le=new Map,R=new Map;let T=0,H=!1,z="loaded",Q="loaded",xe=[],_e="",Je="";function O(K){if(K.level==="floor")return d.floors.some(be=>be.id===K.floorId)?[K.floorId]:[];if(K.level==="building")return d.buildings.some(be=>be.id===K.buildingId)?d.floors.filter(be=>be.buildingId===K.buildingId).map(be=>be.id):[];if(K.level==="project"){if(!d.projects.some(J=>J.id===K.projectId))return[];const be=new Set(d.buildings.filter(J=>J.projectId===K.projectId).map(J=>J.id));return d.floors.filter(J=>be.has(J.buildingId)).map(J=>J.id)}return d.floors.map(be=>be.id)}function V(K){const be=R.get(K.id);if(be)return be;if(t.mode!=="demo")return{estCost:"",actualCost:"",cmmsNo:"",assigneeGroup:K.assigneeId??"",tasks:[],history:[]};const J=K.id.match(/(\d+)$/),fe=`WO-2026-${J?J[1]:K.id.replace(/[^a-zA-Z0-9]/g,"").slice(-3).toUpperCase()}`,le={estCost:"¥ 450",actualCost:K.status==="closed"?"¥ 380":"--",cmmsNo:fe,assigneeGroup:"暖通运维组",tasks:[{id:`${K.id}-t1`,label:"核查设备供电与现场指示灯状态",done:K.status!=="open"},{id:`${K.id}-t2`,label:"实测送风/回风温度并确认执行器动作",done:K.status==="resolved"||K.status==="closed",reading:"23.6",unit:"°C"}],history:[{at:K.createdAt?K.createdAt.slice(5,16).replace("T"," "):"刚刚",text:`创建工单并同步至 CMMS（${fe}）`}]};return R.set(K.id,le),le}async function qe(){const K=++T,be=O(k);if(z="loaded",Q="loaded",xe=[],be.length===0){H=!1,g=[],S=[],f=[],ge.clear(),A();return}const J=[],fe=[],le=[],Re=[];let je=0,Te=0,Se=0,Ce=0,B=0,q=0;for(let _=0;_<be.length;_+=4){const ee=await Promise.all(be.slice(_,_+4).map(async ze=>{const[rt,et,nt]=await Promise.allSettled([t.listAlarms(ze),t.listWorkOrders(ze),t.getFloorDevices(ze)]);return{fid:ze,aRes:rt,wRes:et,dRes:nt}}));if(K!==T)return;for(const{fid:ze,aRes:rt,wRes:et,dRes:nt}of ee){const $=d.floors.find(re=>re.id===ze),P=[($?d.buildings.find(re=>re.id===$.buildingId):void 0)?.name,$?.name].filter(Boolean).join(" ")||ze,N=yi(ze,a.scope,nt.status==="fulfilled"?nt.value:[],rt.status==="fulfilled"?rt.value:[],et.status==="fulfilled"?et.value:[]);if(a.scope.allowedZoneIds?.length&&nt.status==="rejected"){const re=wa(nt.reason);re.status==="forbidden"?(Te++,B++):(Se++,q++),Re.push(`${P} 无法核实功能区的设备范围：${re.detail}`);continue}if(rt.status==="fulfilled")je+=1,J.push(...N.alarms);else{const re=wa(rt.reason);re.status==="forbidden"?Te+=1:Se+=1,Re.push(`${P} 告警：${re.status==="forbidden"?"无权查看（403）":re.detail}`)}if(et.status==="fulfilled")Ce+=1,fe.push(...N.orders);else{const re=wa(et.reason);re.status==="forbidden"?B+=1:q+=1,Re.push(`${P} 工单：${re.status==="forbidden"?"无权查看（403）":re.detail}`)}if(nt.status==="fulfilled")le.push(...Ea(nt.value,ze,a.scope));else{const re=wa(nt.reason);Re.push(`${P} 设备资料：${re.status==="forbidden"?"无权查看（403）":re.detail}`)}}}if(K!==T)return;H=!1,g=J,S=fe,f=le,xe=Re,z=Te+Se===0?"loaded":je>0?"partial":Se===0?"forbidden":"error",Q=B+q===0?"loaded":Ce>0?"partial":q===0?"forbidden":"error";const pe=new Set(g.filter(_=>_.status==="active"&&!Ie.has(_.id)).map(_=>_.id));for(const _ of Array.from(ge))pe.has(_)||ge.delete(_);S.forEach(_=>V(_)),A()}function me(K){if(!K)return{name:"楼层通用",zone:"当前范围",dev:null};const be=f.find(le=>le.id===K)??null;if(!be)return{name:K,zone:"当前范围",dev:null};const J=be.logicalZoneId?d.zones.find(le=>le.id===be.logicalZoneId)?.name??yc[be.logicalZoneId]:void 0,fe=d.floors.find(le=>le.id===be.floorId)?.name??"当前楼层";return{name:be.name,zone:J??fe,dev:be}}async function C(K){const be=me(K.deviceId).dev;if(!be){Le.set(K.id,{verdict:"fail",summary:`无法执行单机自检：未获取到设备（${K.deviceId}）资料或资料加载失败，未向现场下发任何指令。`,steps:["1. 前置检查（Pre-check）：设备资料缺失，已中止诊断","2. 下发序列（Sequence）：未发起诊断请求"]}),ae=K.id,A();return}if(be.connectivity==="offline"){Le.set(K.id,{verdict:"fail",summary:`前置检查未通过（FAIL）：「${be.name}」当前通信离线，未向现场 BMS 下发任何覆盖指令。`,steps:["1. 前置检查（Pre-check）：设备离线，已安全中止","2. 下发序列（Sequence）：已跳过（保护现场工况）","3. 诊断建议：优先核查上游网关链路与现场供电状态"]}),ae=K.id,A();return}if(!t.runDeploymentDiagnostic||!a.scope.canEditDeployment){Le.set(K.id,{verdict:"warning",summary:"当前环境或账号权限未开放实时单机诊断接口，未下发试探指令。",steps:["1. 前置检查（Pre-check）：设备在线（资料已核对）","2. 下发序列（Sequence）：未调用真实诊断接口，不生成通过结论"]}),ae=K.id,A();return}try{if(ye.has(K.id))return;ye.add(K.id);const J=Ve.get(K.id),fe=J??{requestId:`ftt-alm-${K.id}-${Date.now().toString(36)}`,kind:"device_test",projectId:be.projectId,floorId:be.floorId,objectId:be.id,deviceIds:[be.id]},le=J&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(J.requestId,J):await t.runDeploymentDiagnostic(fe);if(Zl(fe,le,t.mode).waiting){Ve.set(K.id,fe),Le.set(K.id,{verdict:"warning",summary:"诊断已受理，等待设备回读。",steps:["请求编号："+fe.requestId]}),g.some(Se=>Se.id===K.id)&&A();return}Ve.delete(K.id);const je=le.results.find(Se=>Se.targetId===be.id),Te=je?.status==="confirmed";Le.set(K.id,{verdict:Te?"pass":"fail",summary:Te?`自检通过（PASS）：「${be.name}」已收到网关诊断确认回执（${le.requestId}）。`:`自检未通过（FAIL）：「${be.name}」诊断状态 ${je?.status??"failed"}（${je?.message??"未收到确认回执"}）。`,steps:[`1. 诊断请求编号：${le.requestId}（模式：${le.mode}）`,`2. 设备回执状态：${je?.status??"failed"}${je?.message?` ｜ ${je.message}`:""}`]})}catch(J){Le.set(K.id,{verdict:"fail",summary:`单机自检请求失败：${J instanceof Error?J.message:String(J)}`,steps:["1. 诊断接口返回异常，未确认通过。"]})}finally{ye.delete(K.id)}g.some(J=>J.id===K.id)&&(ae=K.id,A())}function A(){if(x&&y.deferWhileComposing(A))return;const K=g.filter(B=>B.status==="active"&&!Ie.has(B.id)),be=S.filter(B=>!V(B).cancelled&&(B.status==="open"||B.status==="assigned"||B.status==="in_progress")),J=new Set(g.filter(B=>B.status==="acknowledged").map(B=>B.id)).size,fe=g.filter(B=>Ie.has(B.id)).length,le=ce.trim().toLowerCase(),Re=g.filter(B=>{const q=Ie.has(B.id);if(b==="snoozed"){if(!q)return!1}else if(b==="active"){if(B.status!=="active"||q)return!1}else if(b==="acknowledged"){if(B.status!=="acknowledged")return!1}else if(q)return!1;if(M!=="all"&&B.severity!==M)return!1;if(!le)return!0;const pe=me(B.deviceId);return`${B.title} ${B.message} ${pe.name} ${pe.zone} ${B.deviceId}`.toLowerCase().includes(le)}),je=new Map;for(const B of Re){const q=me(B.deviceId),pe=q.dev?.hardwareBinding?.gatewayId,_=pe?f.find(et=>et.id===pe&&et.floorId===B.floorId):void 0,ee=X?pe?`gw:${B.projectId}:${B.floorId}:${pe}`:`dev:${B.projectId}:${B.floorId}:${B.deviceId}`:B.id,ze=pe?`根因网关：${_?.name??pe}`:`根因设备：${q.name}`,rt=je.get(ee)??{rootLabel:ze,items:[]};rt.items.push(B),je.set(ee,rt)}const Te=Array.from(je.values());Y==="impact"&&Te.sort((B,q)=>Ws(q.items[0]).costYuan-Ws(B.items[0]).costYuan);const Se=S.filter(B=>{const q=V(B);if(w==="cancelled"){if(!q.cancelled)return!1}else if(q.cancelled||w==="open"&&(B.status==="resolved"||B.status==="closed")||w==="resolved"&&B.status!=="resolved"||w==="closed"&&B.status!=="closed")return!1;if(!le)return!0;const pe=me(B.deviceId);return`${B.title} ${B.description} ${B.id} ${q.cmmsNo} ${pe.name}`.toLowerCase().includes(le)});_a(e,"alarms",{scrollContext:[m,k],body:`
          <div class="pacom-workspace-tools">
            ${y.render({placement:"content",tree:d,session:a,scope:k,alarmFloorIds:K.map(B=>B.floorId),isOpen:x})}
            <div class="pacom-workspace-actions">
              ${m==="alarms"?`
                  <label style="display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--pacom-text-body); cursor:pointer;">
                    <span>根因归并</span>
                    <button type="button" class="pacom-switch" role="switch" aria-checked="${X}" data-toggle-group="1" aria-label="按拓扑根因归并">
                      <span class="pacom-switch-thumb"></span>
                    </button>
                  </label>`:""}
              <span class="pacom-badge ${a.scope.canManageAlarms?"pacom-badge--online":"pacom-badge--warning"}">
                ${a.scope.canManageAlarms?"可处置与转单":"只读权限"}
              </span>
              <button class="pacom-icon-btn" data-refresh-alarms="1" title="刷新告警与工单" aria-label="刷新告警与工单">${Fe("refresh-cw",14)}</button>
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="告警工单视图">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m==="alarms"}" data-main-tab="alarms">实时告警${H?"":z==="loaded"?`（${g.length-fe}）`:z==="partial"?`（${g.length-fe}·不完整）`:"（读取异常）"}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${m==="workorders"}" data-main-tab="workorders">运维工单${H?"":Q==="loaded"?`（${S.length}）`:Q==="partial"?`（${S.length}·不完整）`:"（读取异常）"}</button>
          </nav>

        <div class="pacom-content-page">
          ${H?'<p class="pacom-row-sub" role="status">正在读取所选范围…</p>':`<div class="pacom-kpi-strip" role="region" aria-label="告警闭环状态筛选">
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="active"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${m==="alarms"&&b==="active"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">待处理告警</span>
              <div class="pacom-kpi-value">${z==="forbidden"?"无权查看":z==="error"?"加载失败":`${K.length}<span class="pacom-kpi-unit">条${z==="partial"?"（统计不完整）":""}</span>`}</div>
              <span class="pacom-kpi-delta">点击筛选待处理告警</span>
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="workorders"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${m==="workorders"&&w==="open"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">处理中工单</span>
              <div class="pacom-kpi-value">${Q==="forbidden"?"无权查看":Q==="error"?"加载失败":`${be.length}<span class="pacom-kpi-unit">单${Q==="partial"?"（统计不完整）":""}</span>`}</div>
              ${t.mode==="demo"?'<span class="pacom-kpi-delta">演示工单同步</span>':""}
            </button>
            <button type="button" class="pacom-kpi-cell" data-kpi-filter="acknowledged"
              style="border:0; background:transparent; text-align:left; cursor:pointer; ${m==="alarms"&&b==="acknowledged"?"box-shadow:inset 0 -2px 0 var(--pacom-accent-solid); background:var(--pacom-hover-layer);":""}">
              <span class="pacom-kpi-label">已确认告警</span>
              <div class="pacom-kpi-value">${z==="loaded"||z==="partial"?`${J}<span class="pacom-kpi-unit">项</span>`:"--"}</div>
            </button>
            <div class="pacom-kpi-cell">
              <span class="pacom-kpi-label">关单复发待查</span>
              <div class="pacom-kpi-value">—</div>
              <span class="pacom-kpi-delta">暂无复发记录数据</span>
            </div>
          </div>

          ${_e?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(_e)}</span></div>`:""}
          ${xe.length>0?`<div class="pacom-alert-banner" data-role="alarm-load-banner">${z==="partial"||Q==="partial"?"部分楼层数据读取失败，统计不完整：":"数据读取受限或失败："}${o(xe.slice(0,3).join("；"))}${xe.length>3?` 等 ${xe.length} 项`:""}</div>`:""}
          ${Je?`<div class="pacom-alert-banner">${o(Je)}</div>`:""}

          ${m==="alarms"?`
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
                      ${t.mode==="demo"?`<option value="impact" ${Y==="impact"?"selected":""}>按影响优先</option>`:""}
                      <option value="time" ${Y==="time"?"selected":""}>按触发时间</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="按状态筛选">
                      <button class="pacom-tab" aria-pressed="${b==="all"}" data-status-pill="all">全部</button>
                      <button class="pacom-tab" aria-pressed="${b==="active"}" data-status-pill="active">待处理</button>
                      <button class="pacom-tab" aria-pressed="${b==="acknowledged"}" data-status-pill="acknowledged">已确认</button>
                      ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${b==="snoozed"}" data-status-pill="snoozed">已忽略（${fe}）</button>`:""}
                    </div>
                  </div>
                  <div class="pacom-table-toolbar-group">
                    ${ge.size>0&&a.scope.canManageAlarms?`<button type="button" class="pacom-btn pacom-btn--primary" data-batch-ack="1">批量确认（${ge.size}）</button>`:""}
                    <span class="pacom-row-sub">${z==="forbidden"?"无权查看":z==="error"?"加载失败":`共 ${Te.length} 项${z==="partial"?"（部分楼层缺失）":""}`}</span>
                  </div>
                </div>
                ${z==="forbidden"?'<div class="pacom-empty-state"><strong>无权查看告警列表（403）</strong><span>当前账号无权读取所选范围的告警记录，请联系管理员确认权限。</span></div>':z==="error"?'<div class="pacom-empty-state"><strong>告警列表加载失败</strong><span>接口返回异常，请稍后重试或检查网络与后端服务。</span></div>':O(k).length===0?'<div class="pacom-empty-state"><strong>当前范围暂无楼层与告警数据</strong><span>该项目尚未建立楼宇或楼层，或暂未分配楼层权限。</span></div>':Te.length===0?'<div class="pacom-empty-state"><strong>当前条件下无告警</strong><span>楼层运行平稳，可切换筛选条件查看全部记录。</span></div>':`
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
                          ${Te.map(B=>{const q=B.items[0],pe=hc[q.severity]??{label:q.severity,cls:"pacom-badge--neutral"},_=me(q.deviceId),ee=t.mode==="demo"?wc(q):null,ze=(Date.now()-Date.parse(q.triggeredAt))/6e4,rt=Ws(q),et=ae===q.id,nt=Ie.get(q.id),$=!!nt,F=ge.has(q.id),P=Le.get(q.id);return`
                                <tr>
                                  <td>
                                    <input type="checkbox" name="alarmCheck-${o(q.id)}" data-check-alarm="${o(q.id)}" ${F?"checked":""} ${!i||q.status!=="active"||$?"disabled":""} aria-label="选择 ${o(q.title)}" />
                                  </td>
                                  <td><span class="pacom-badge ${pe.cls}">${o(pe.label)}</span></td>
                                  <td>
                                    <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                      <span>${o(q.title)}</span>
                                      ${X?`<span class="pacom-badge pacom-badge--accent">${o(B.rootLabel)}${B.items.length>1?` ｜ 影响 ${B.items.length} 项`:""}</span>`:""}
                                      ${P?`<span class="pacom-badge ${P.verdict==="pass"?"pacom-badge--online":"pacom-badge--critical"}">自检 ${o(P.verdict.toUpperCase())}</span>`:""}
                                    </div>
                                    <div class="pacom-row-sub">${o(q.message)}</div>
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${o(_.name)}</div>
                                    <div class="pacom-row-sub">${o(_.zone)}</div>
                                  </td>
                                  <td>
                                    ${t.mode==="demo"?`<div style="font-weight:500; color:var(--pacom-status-warning);">${o(rt.costLabel)}</div><div class="pacom-row-sub">${o(rt.comfortLabel)}</div>`:o(q.triggeredAt)}
                                  </td>
                                  <td>
                                    <div style="font-weight:500;">${ee?o(ee.duration):q.status!=="resolved"&&Number.isFinite(ze)&&ze>=0?`${Math.floor(ze)} 分钟`:"暂无数据"}</div>
                                    ${ee?`<div class="pacom-row-sub" style="color:${ee.worsening?"var(--pacom-status-warning)":"var(--pacom-status-online)"};">${o(ee.trend)}</div>`:""}
                                  </td>
                                  <td>
                                    <span class="pacom-badge ${$?"pacom-badge--neutral":q.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">
                                      ${$?`忽略 ${o(nt?.duration)}`:q.status==="active"?"待处理":q.status==="resolved"?"已恢复":"已确认"}
                                    </span>
                                  </td>
                                  <td>
                                    <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                      ${$?`<button class="pacom-btn" data-unsnooze="${o(q.id)}" ${i?"":"disabled"}>恢复监控</button>`:`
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
                                              <strong style="font-weight:500; color:var(--pacom-text-primary);">诊断建议：</strong>${o($c(q))}
                                            </div>
                                            ${nt?`<div class="pacom-info-banner">忽略周期：${o(nt.duration)} ｜ 原因备注：${o(nt.reason)}</div>`:""}
                                            ${P?`
                                                <div class="pacom-banner ${P.verdict==="pass"?"pacom-banner--ok":P.verdict==="fail"?"pacom-banner--critical":""}" style="flex-direction:column; align-items:flex-start; gap:6px;">
                                                  <span class="pacom-banner-title">${o(P.summary)}</span>
                                                  <div style="display:flex; flex-direction:column; gap:2px; font-size:12px; color:var(--pacom-text-body);">
                                                    ${P.steps.map(N=>`<span>${o(N)}</span>`).join("")}
                                                  </div>
                                                </div>`:""}
                                            <div class="pacom-row-sub">告警编号 <code>${o(q.id)}</code> ｜ 设备编号 <code>${o(q.deviceId)}</code> ｜ 关联工单 ${o(q.workOrderId??"无")}</div>
                                          </div>
                                          <div style="display:flex; flex-direction:column; gap:8px; padding:12px 14px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:12px; color:var(--pacom-text-secondary);">快速验真与处置</strong>
                                            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                              <button class="pacom-btn pacom-btn--primary" data-run-ftt="${o(q.id)}">${Ve.has(q.id)?"刷新诊断回执":"单机自检（FTT）"}</button>
                                              ${t.mode==="demo"&&!$&&q.status==="active"?`<button class="pacom-btn" data-open-snooze="${o(q.id)}" ${i?"":"disabled"}>限时忽略</button>`:""}
                                              <button class="pacom-btn" data-go-ts="${o(q.deviceId)}">时序对比 →</button>
                                              <button class="pacom-btn" data-locate-home="${o(q.deviceId)}" data-device-floor="${o(q.floorId)}">定位设备 →</button>
                                            </div>
                                            ${t.mode==="demo"&&se===q.id?`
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
              ${(()=>{const B=G?S.find(q=>q.id===G)??null:null;if(B){const q=me(B.deviceId),pe=V(B),_=!!(!i||pe.cancelled||B.status==="closed");return`
                  <section class="pacom-section" data-role="wo-workbench">
                    <div class="pacom-section-head">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <button type="button" class="pacom-btn" data-expand-wo="${o(B.id)}">← 返回运维工单列表</button>
                        <h2 class="pacom-section-title">${o(B.title)}</h2>
                        <span class="pacom-badge pacom-badge--accent">${o(t.mode==="demo"?pe.cmmsNo:B.id)}</span>
                        ${pe.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <select class="pacom-select" name="woStatus-${o(B.id)}" data-wo-status="${o(B.id)}" aria-label="更新工单状态" ${_?"disabled":""}>
                          ${["open","assigned","in_progress","resolved","closed"].map(ee=>`<option value="${ee}" ${B.status===ee?"selected":""}>${wn[ee]}</option>`).join("")}
                          ${t.mode==="demo"?`<option value="cancelled" ${pe.cancelled?"selected":""}>已取消</option>`:""}
                        </select>
                      </div>
                    </div>
                    ${we===B.id?`
                        <form data-close-wo-form="${o(B.id)}" class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${wn[Oe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
                    ${t.mode==="live"?`<div class="pacom-card"><p>${o(B.description)}</p><div class="pacom-kv-grid">
                      <span>关联设备</span><span>${o(q.name)}</span><span>负责人</span><span>${o(B.assigneeId||"待分派")}</span>
                      <span>创建时间</span><span>${o(B.createdAt)}</span><span>更新时间</span><span>${o(B.updatedAt)}</span></div>
                      ${B.deviceId?`<button class="pacom-btn" data-locate-home="${o(B.deviceId)}" data-device-floor="${o(B.floorId)}">定位设备</button>`:""}</div>`:`<div class="pacom-wo-workbench">
                      <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="pacom-card" style="gap:10px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">工单描述与现场检查任务清单</strong>
                          <div class="pacom-row-sub">${o(B.description)}</div>
                          <div style="display:flex; flex-direction:column; gap:6px;">
                            ${pe.tasks.map(ee=>`
                                <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:13px; padding:8px 12px; border-radius:10px; background:var(--pacom-surface-primary);">
                                  <span style="display:inline-flex; align-items:center; gap:8px;">
                                    <input type="checkbox" name="woTask-${o(ee.id)}" data-wo-task="${o(B.id)}" data-task-id="${o(ee.id)}" ${ee.done?"checked":""} ${_?"disabled":""} />
                                    <span>${o(ee.label)}</span>
                                  </span>
                                  ${ee.unit?`<span class="pacom-row-sub">实测：${o(ee.reading??"--")} ${o(ee.unit)}</span>`:""}
                                </label>`).join("")}
                          </div>
                        </div>
                        <div class="pacom-card" style="gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:14px;">全生命周期操作历史</strong>
                          <div style="display:flex; flex-direction:column; gap:6px; font-size:13px; color:var(--pacom-text-body);">
                            ${pe.history.map(ee=>`<span>• <span class="pacom-row-sub">${o(ee.at)}</span> — ${o(ee.text)}</span>`).join("")}
                          </div>
                        </div>
                      </div>
                      <div class="pacom-card" style="gap:10px;">
                        <strong role="heading" aria-level="3" style="font-size:14px;">工单摘要与费用核算</strong>
                        <div class="pacom-kv-grid">
                          <span class="pacom-kv-label">内部编号</span><span><code>${o(B.id)}</code></span>
                          <span class="pacom-kv-label">CMMS 同步</span><span><code>${o(pe.cmmsNo)}</code> ｜ 已同步</span>
                          <span class="pacom-kv-label">关联设备</span><span>${o(q.name)}（${o(q.zone)}）</span>
                          <span class="pacom-kv-label">处理工作组</span><span>${o(pe.assigneeGroup)}</span>
                          <span class="pacom-kv-label">费用核算</span><span>预估 ${o(pe.estCost)} / 实际 ${o(pe.actualCost)}</span>
                          <span class="pacom-kv-label">故障根因</span><span>${o(pe.cause??"待完单填写")}</span>
                          <span class="pacom-kv-label">处置方案</span><span>${o(pe.solution??"待完单填写")}</span>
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
                        <button class="pacom-tab" aria-pressed="${w==="all"}" data-wo-pill="all">全部</button>
                        <button class="pacom-tab" aria-pressed="${w==="open"}" data-wo-pill="open">进行中</button>
                        <button class="pacom-tab" aria-pressed="${w==="resolved"}" data-wo-pill="resolved">已解决</button>
                        <button class="pacom-tab" aria-pressed="${w==="closed"}" data-wo-pill="closed">已关闭</button>
                        ${t.mode==="demo"?`<button class="pacom-tab" aria-pressed="${w==="cancelled"}" data-wo-pill="cancelled">已取消</button>`:""}
                      </div>
                    </div>
                    <span class="pacom-row-sub">共 ${Se.length} 条工单</span>
                  </div>
                  ${Se.length===0?'<div class="pacom-empty-state"><strong>暂无符合条件的运维工单</strong><span>可在「实时告警」中一键将告警转为运维工单。</span></div>':`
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
                            ${Se.map(q=>{const pe=me(q.deviceId),_=V(q),ee=!!(!i||_.cancelled||q.status==="closed");return`
                                  <tr>
                                    <td>
                                      <div style="font-weight:500; display:flex; align-items:center; gap:6px;">
                                        <span>${o(q.title)}</span>
                                        ${_.cancelled?'<span class="pacom-badge pacom-badge--neutral">已取消</span>':""}
                                      </div>
                                      <div class="pacom-row-sub">${o(q.description)} ｜ <code>${o(q.id)}</code></div>
                                    </td>
                                    <td>
                                      <div style="font-weight:500;">${o(pe.name)}</div>
                                      <div class="pacom-row-sub">${o(pe.zone)}</div>
                                    </td>
                                    <td>
                                      ${t.mode==="live"?o(q.assigneeId||"待分派"):`<div style="font-weight:500;"><code>${o(_.cmmsNo)}</code> <span class="pacom-badge pacom-badge--online">已同步</span></div>
                                      <div class="pacom-row-sub">${o(_.assigneeGroup)} ｜ 预估 ${o(_.estCost)}</div>`}
                                    </td>
                                    <td>
                                      <div style="display:flex; justify-content:flex-end; gap:6px; align-items:center;">
                                        <select class="pacom-select" name="woStatusList-${o(q.id)}" data-wo-status="${o(q.id)}" aria-label="更新工单状态" ${ee?"disabled":""}>
                                          ${["open","assigned","in_progress","resolved","closed"].map(ze=>`<option value="${ze}" ${q.status===ze?"selected":""}>${wn[ze]}</option>`).join("")}
                                          ${t.mode==="demo"?`<option value="cancelled" ${_.cancelled?"selected":""}>已取消</option>`:""}
                                        </select>
                                        <button class="pacom-btn" data-expand-wo="${o(q.id)}">进入详情 →</button>
                                      </div>
                                    </td>
                                  </tr>
                                  ${we===q.id?`
                                      <tr class="pacom-table-detail-row">
                                        <td colspan="4">
                                          <form data-close-wo-form="${o(q.id)}" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; background:var(--pacom-surface-card); box-shadow:var(--pacom-shadow-xs);">
                                            <strong role="heading" aria-level="3" style="font-size:13px;">流转至「${wn[Oe]}」前请沉淀根因与方案（关单后将锁定编辑）</strong>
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
    `}),y.bind(e,{onToggle:()=>{x=!x,A(),x&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{x=!1},onPick:B=>{k=B,g=[],S=[],f=[],H=!0,ge.clear(),ae=null,G=null,se=null,we=null,_e="",Je="",A(),qe()}}),e.querySelectorAll("[data-main-tab]").forEach(B=>{B.addEventListener("click",()=>{m=B.dataset.mainTab??"alarms",_e="",A()})}),e.querySelectorAll("[data-kpi-filter]").forEach(B=>{B.addEventListener("click",()=>{const q=B.dataset.kpiFilter;_e="",q==="workorders"?(m="workorders",w=w==="open"?"all":"open"):(q==="active"||q==="acknowledged")&&(m="alarms",b=b===q?"all":q),A()})}),e.querySelectorAll("[data-status-pill]").forEach(B=>{B.addEventListener("click",()=>{b=B.dataset.statusPill??"all",A()})}),e.querySelectorAll("[data-wo-pill]").forEach(B=>{B.addEventListener("click",()=>{w=B.dataset.woPill??"all",A()})}),e.querySelector("[data-refresh-alarms]")?.addEventListener("click",()=>{_e="",qe()}),e.querySelector("[data-toggle-group]")?.addEventListener("click",()=>{X=!X,A()}),e.querySelector("[data-severity-filter]")?.addEventListener("change",B=>{M=B.currentTarget.value,A()}),e.querySelector("[data-alarm-sort]")?.addEventListener("change",B=>{Y=B.currentTarget.value??"impact",A()});const Ce=e.querySelector("[data-alarm-search]");Va(Ce,B=>{const q=B.currentTarget,pe=q.selectionStart??q.value.length;ce=q.value,A();const _=e.querySelector("[data-alarm-search]");_&&(_.focus(),_.setSelectionRange(pe,pe))}),e.querySelectorAll("[data-check-alarm]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const q=B.dataset.checkAlarm;q&&(B.checked?ge.add(q):ge.delete(q),A())})}),e.querySelector("[data-batch-ack]")?.addEventListener("click",async()=>{if(!i)return;Je="";const B=new Set(g.filter(pe=>pe.status==="active"&&!Ie.has(pe.id)).map(pe=>pe.id)),q=Array.from(ge).filter(pe=>B.has(pe));if(q.length===0){ge.clear(),A();return}try{for(const pe of q)await t.acknowledgeAlarm(pe,"告警中心批量确认");ge.clear(),_e=`已批量确认 ${q.length} 条告警。`,await qe()}catch(pe){Je=pe instanceof Error?pe.message:String(pe),A()}}),e.querySelectorAll("[data-expand-alarm]").forEach(B=>{B.addEventListener("click",()=>{const q=B.dataset.expandAlarm??null;ae=ae===q?null:q,se=null,A(),q&&e.querySelector(`[data-expand-alarm="${CSS.escape(q)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-expand-wo]").forEach(B=>{B.addEventListener("click",()=>{const q=B.dataset.expandWo??null;G=G===q?null:q,A(),q&&e.querySelector(`[data-expand-wo="${CSS.escape(q)}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-run-ftt]").forEach(B=>{B.addEventListener("click",()=>{const q=g.find(pe=>pe.id===B.dataset.runFtt);q&&C(q)})}),e.querySelectorAll("[data-open-snooze]").forEach(B=>{B.addEventListener("click",()=>{i&&(se=B.dataset.openSnooze??null,A())})}),e.querySelector("[data-cancel-snooze]")?.addEventListener("click",()=>{se=null,A()}),e.querySelectorAll("[data-snooze-form]").forEach(B=>{B.addEventListener("submit",q=>{if(q.preventDefault(),!i)return;const pe=B.dataset.snoozeForm;if(!pe)return;const _=new FormData(B),ee=String(_.get("duration")??"24h"),ze=String(_.get("reason")??"").trim()||"现场核查中";Ie.set(pe,{duration:ee,reason:ze}),ge.delete(pe),se=null,_e=`已限时忽略该告警（${ee} ｜ ${ze}），可在「已忽略」页签中随时恢复。`,A()})}),e.querySelectorAll("[data-unsnooze]").forEach(B=>{B.addEventListener("click",()=>{if(!i)return;const q=B.dataset.unsnooze;q&&(Ie.delete(q),_e="已恢复该告警的实时监控。",A())})}),e.querySelectorAll("[data-go-ts]").forEach(B=>{B.addEventListener("click",()=>{const q=B.dataset.goTs??"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(q)}`})}),e.querySelectorAll("[data-locate-home]").forEach(B=>{B.addEventListener("click",()=>{const q=B.dataset.locateHome??"",pe=B.dataset.deviceFloor;window.location.hash=q&&pe?`#home?${new URLSearchParams({floor:pe,device:q})}`:"#home"})}),e.querySelectorAll("[data-mark-actioned]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Je="";const q=B.dataset.markActioned;try{await t.acknowledgeAlarm(q,"现场自处理完成（Mark Actioned）"),ge.delete(q),_e="已确认该告警并记录现场处理说明。",await qe()}catch(pe){Je=pe instanceof Error?pe.message:String(pe),A()}})}),e.querySelectorAll("[data-to-wo]").forEach(B=>{B.addEventListener("click",async()=>{if(!i)return;Je="";const q=g.find(pe=>pe.id===B.dataset.toWo);if(q)try{await t.createWorkOrder({floorId:q.floorId,deviceId:q.deviceId,alarmId:q.id,title:`处置告警：${q.title}`,description:q.message}),_e=`已将「${q.title}」转为运维工单。`,await qe()}catch(pe){Je=pe instanceof Error?pe.message:String(pe),A()}})}),e.querySelectorAll("[data-wo-status]").forEach(B=>{B.addEventListener("change",async()=>{if(!i)return;const q=B.dataset.woStatus,pe=B.value;if(Je="",pe==="cancelled"){if(t.mode!=="demo")return;const _=S.find(ee=>ee.id===q);if(_){const ee=V(_);ee.cancelled=!0,ee.history.unshift({at:"刚刚",text:"将工单标记为「已取消」（不计入已关闭闭环率）"}),_e="工单已移入「已取消」分类并锁定编辑。",A()}return}if(t.mode==="demo"&&(pe==="resolved"||pe==="closed")){we=q,Oe=pe,A();return}try{B.disabled=!0;const _=await t.updateWorkOrderStatus(q,pe);if(_?.id!==q||_.status!==pe)throw new Error("尚未收到该工单的状态确认。");const ee=S.find(ze=>ze.id===q);ee&&V(ee).history.unshift({at:"刚刚",text:`状态变更为「${wn[pe]}」`}),_e="工单状态已更新。",await qe()}catch(_){Je=_ instanceof Error?_.message:String(_),await qe()}})}),e.querySelector("[data-cancel-close-wo]")?.addEventListener("click",()=>{we=null,A()}),e.querySelectorAll("[data-close-wo-form]").forEach(B=>{B.addEventListener("submit",async q=>{if(q.preventDefault(),!i||t.mode!=="demo")return;const pe=B.dataset.closeWoForm,_=new FormData(B),ee=String(_.get("cause")??"").trim(),ze=String(_.get("solution")??"").trim(),rt=String(_.get("actualCost")??"").trim();try{await t.updateWorkOrderStatus(pe,Oe);const et=S.find(nt=>nt.id===pe);if(et){const nt=V(et);nt.cause=ee,nt.solution=ze,rt&&(nt.actualCost=rt),nt.history.unshift({at:"刚刚",text:`流转至「${wn[Oe]}」｜ 根因：${ee}`})}we=null,G=pe,_e=`工单已更新为「${wn[Oe]}」，根因与方案已沉淀归档。`,await qe()}catch(et){Je=et instanceof Error?et.message:String(et),A()}})}),e.querySelectorAll("[data-wo-task]").forEach(B=>{B.addEventListener("change",()=>{if(!i)return;const q=S.find(ee=>ee.id===B.dataset.woTask);if(!q)return;const _=V(q).tasks.find(ee=>ee.id===B.dataset.taskId);_&&(_.done=B.checked),A()})})}await qe()}function $a(e){if(typeof e=="number"&&Number.isFinite(e))return String(e);const t=String(e??"");return'"'+(/^\s*[=+@-]|^[\t\r\n]/.test(t)?"'"+t:t).replaceAll('"','""')+'"'}const xc=Fe("chevron-down",12),Ko=[{id:"energy",label:"能源",desc:"分项能耗、峰谷负荷与节能基线对比"},{id:"environment",label:"环境",desc:"ASHRAE 舒适带、室内温湿度与 CO₂ 空气质量"},{id:"occupancy",label:"占用",desc:"工位与会议室空间利用率分析"},{id:"health",label:"设备健康",desc:"在线率、通信延迟与数采断流分布"},{id:"carbon",label:"碳排放",desc:"等效碳排强度与节能减碳基线"}],kc={energy:{title:"分项能耗构成与节能估算",summary:"已实现月度节省约 ¥ 1,420（潜在可再挖潜 ¥ 680），主要来自非占用时段暖通降载。",items:[{name:"暖通空调系统",pct:54.2,detail:"1,206 kWh",color:"var(--pacom-chart-series-1)"},{name:"智能照明回路",pct:28.6,detail:"637 kWh",color:"var(--pacom-chart-series-2)"},{name:"实验仪器与插座",pct:12.4,detail:"276 kWh",color:"var(--pacom-chart-series-3)"},{name:"网关与公共设施",pct:4.8,detail:"107 kWh",color:"var(--pacom-chart-series-4)"}]},environment:{title:"ASHRAE 舒适带与室内空气质量",summary:"全天温湿度综合达标率 96.2%，室内空间 CO₂ 全程低于 650 ppm。",items:[{name:"温度舒适区间（22–25°C）",pct:96.2,detail:"均温 23.4°C",color:"var(--pacom-chart-series-3)"},{name:"相对湿度达标（40–60%）",pct:94.5,detail:"均湿 51%",color:"var(--pacom-chart-series-1)"},{name:"室内 CO₂ 优良（<600 ppm）",pct:98.1,detail:"峰值 540 ppm",color:"var(--pacom-chart-series-2)"}]},occupancy:{title:"空间类型利用率分布",summary:"工作日 09:30–17:30 为使用高峰，午间与晚间具备进一步节能空间。",items:[{name:"东侧实验区",pct:74,detail:"高频使用",color:"var(--pacom-chart-series-1)"},{name:"702 会议室",pct:62,detail:"日均 4.8 小时",color:"var(--pacom-chart-series-2)"},{name:"西侧办公区",pct:52,detail:"弹性工位",color:"var(--pacom-chart-series-3)"}]},health:{title:"子系统在线与通信健康度",summary:"边缘网关与照明/传感链路运行稳定，1 台 VAV 离线待复核。",items:[{name:"照明与调光回路",pct:100,detail:"全部在线",color:"var(--pacom-status-online)"},{name:"环境传感网络",pct:100,detail:"延迟 18 ms",color:"var(--pacom-chart-series-1)"},{name:"暖通末端控制",pct:50,detail:"1 台离线",color:"var(--pacom-status-warning)"}]},carbon:{title:"碳排放来源拆解",summary:"按华南电网排放因子折算，本周期较基线减少碳排约 86 kgCO₂e。",items:[{name:"暖通制冷碳排",pct:54.2,detail:"634 kgCO₂e",color:"var(--pacom-chart-series-1)"},{name:"照明用电碳排",pct:28.6,detail:"335 kgCO₂e",color:"var(--pacom-chart-series-2)"},{name:"设备与基础负荷",pct:17.2,detail:"201 kgCO₂e",color:"var(--pacom-chart-series-4)"}]}},Ic=[{name:"14:00–16:00 峰值时段（主空调主机 + FCU）",pct:88,detail:"峰值 42.6 kW",color:"var(--pacom-status-warning)"},{name:"10:00–12:00 上午高峰（实验区全负荷）",pct:76,detail:"36.8 kW",color:"var(--pacom-chart-series-1)"},{name:"19:00–21:00 晚间值守（基础照明与通风）",pct:29,detail:"14.2 kW",color:"var(--pacom-chart-series-3)"}],Da=[1,3,4,2,5,6].map(e=>`var(--pacom-chart-series-${e})`);function Kl(e){return e<Da.length?"none":`${4+Math.floor(e/Da.length)*2} 3`}function ii(e){return`<svg aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" style="flex:none"><line x1="1" x2="19" y1="4" y2="4" stroke="${Da[e%Da.length]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${Kl(e)}"/></svg>`}function li(e){let t=0;for(const a of e)t=Math.imul(t,31)+a.charCodeAt(0)>>>0;return t%Da.length}function jc(e,t){const a=new Set(e),n=new Map([...t].filter(([l])=>a.has(l))),s=new Set(n.values());for(const l of[...a].sort()){if(n.has(l))continue;const i=li(l);let d=0,v=i;for(;s.has(v);)d++,v=Math.floor(d/Da.length)*Da.length+(i+d)%Da.length;n.set(l,v),s.add(v)}return n}function Ec(e,t){const a=Number(String(e).replaceAll(",","")),n=t??"";return Number.isFinite(a)?n==="kWh"&&Math.abs(a)>=1e4?{value:(a/1e3).toFixed(1),unit:"MWh",title:`精确值：${a.toLocaleString("en-US")} kWh`}:{value:Number.isInteger(a)?a.toLocaleString("en-US"):a.toLocaleString("en-US",{maximumFractionDigits:1}),unit:n,title:`${a.toLocaleString("en-US")} ${n}`.trim()}:{value:e,unit:n,title:`${e} ${n}`.trim()}}function Lc(e,t){const a=Math.max(...e.series.map(y=>Math.max(y.value,y.baseline??0)),1),n=46,s=34,l=36,i=Math.max(e.series.length*(n+s)+l*2,620),d=228,v=184,k=132,c=[0,.25,.5,.75,1].map(y=>{const x=Math.round(v-y*k);return`<line x1="${l-8}" y1="${x}" x2="${i-18}" y2="${x}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 55%, transparent)" stroke-dasharray="${y===0?"0":"3 3"}" />`}).join(""),p=e.series.map((y,x)=>{const g=l+x*(n+s),S=Math.max(0,Math.round(y.value/a*k)),f=v-S,m=typeof y.baseline=="number"&&y.value>y.baseline*1.08,b=m?`<rect x="${g-8}" y="34" width="${n+16}" height="${v-34}" rx="8" fill="color-mix(in oklch, var(--pacom-status-critical) 9%, transparent)" />`:"",w=typeof y.baseline=="number"?`<line x1="${g-5}" y1="${Math.round(v-y.baseline/a*k)}" x2="${g+n+5}" y2="${Math.round(v-y.baseline/a*k)}" stroke="var(--pacom-chart-series-2)" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6" />`:"",M=t&&(m||x===1)?`<g><title>${m?"事件：告警触发 / 负荷超基线":"事件：执行节能排程下发"}</title><circle cx="${g+n/2}" cy="18" r="7" fill="${m?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" /><text x="${g+n/2}" y="21" text-anchor="middle" font-size="8.5" font-weight="500" fill="var(--pacom-surface-card)">${m?"!":"S"}</text></g>`:"",Y=y.value>=1e4?`${(y.value/1e3).toFixed(1)}k`:y.value.toLocaleString("en-US");return`
        ${b}
        ${w}
        ${M}
        <g>
          <title>${o(y.label)}：实测 ${y.value.toLocaleString("en-US")} ${o(e.unit)}${y.baseline!==void 0?` / 基线 ${y.baseline.toLocaleString("en-US")} ${o(e.unit)}`:""}</title>
          <rect x="${g}" y="${f}" width="${n}" height="${S}" rx="7" fill="${m?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"}" opacity="0.88" />
        </g>
        <text x="${g+n/2}" y="${f-8}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--pacom-text-primary)">${Y}</text>
        <text x="${g+n/2}" y="${v+22}" text-anchor="middle" font-size="11" fill="var(--pacom-text-secondary)">${o(y.label)}</text>
      `}).join("");return`
    <svg viewBox="0 0 ${i} ${d}" style="width:100%; height:232px; display:block;" role="img" aria-label="${o(e.category)} 趋势图">
      ${c}
      ${p}
    </svg>
  `}function Cc(e){const t=e.connectivity==="offline";if(e.category==="hvac"){const a=Number(e.telemetry.setpoint?.value??24);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:t?[23.8,24,24.1,null,null,null,null,null]:[a+.8,a+.6,a+.3,a,a-.2,a+.1,a+.2,a],offline:t},{id:`${e.id}:setpoint`,deviceId:e.id,deviceName:e.name,pointKey:"setpoint",label:"设定温度",unit:"°C",points:t?[24,24,24,null,null,null,null,null]:[a,a,a,a,a,a,a,a],offline:t},{id:`${e.id}:valve`,deviceId:e.id,deviceName:e.name,pointKey:"valve",label:"冷阀开度",unit:"%",points:t?[42,46,51,null,null,null,null,null]:[20,24,38,62,74,68,52,30],offline:t}]}if(e.category==="lighting"){const a=Number(e.telemetry.dimming?.value??60);return[{id:`${e.id}:dimming`,deviceId:e.id,deviceName:e.name,pointKey:"dimming",label:"回路亮度",unit:"%",points:[0,0,Math.round(a*.8),a,a,Math.round(a*.6),a,Math.round(a*.9)],offline:t},{id:`${e.id}:power`,deviceId:e.id,deviceName:e.name,pointKey:"power",label:"实时功率",unit:"W",points:[12,12,220,285,290,175,280,245],offline:t}]}if(e.category==="sensor"){const a=Number(e.telemetry.temp?.value??23.4);return[{id:`${e.id}:temp`,deviceId:e.id,deviceName:e.name,pointKey:"temp",label:"室内温度",unit:"°C",points:[a-.5,a-.3,a,a+.3,a+.5,a+.2,a+.1,a],offline:t},{id:`${e.id}:co2`,deviceId:e.id,deviceName:e.name,pointKey:"co2",label:"CO₂ 浓度",unit:"ppm",points:[410,415,440,520,580,540,495,430],offline:t},{id:`${e.id}:humidity`,deviceId:e.id,deviceName:e.name,pointKey:"humidity",label:"相对湿度",unit:"%RH",points:[49,50,51,52,53,51,50,49],offline:t}]}return[{id:`${e.id}:latency`,deviceId:e.id,deviceName:e.name,pointKey:"latency",label:"心跳延迟",unit:"ms",points:[16,18,17,19,18,17,18,18],offline:t}]}function qc(e){const t=e.points.filter(d=>typeof d=="number");if(!t.length)return{min:"-",avg:"-",max:"-",curr:"离线"};const a=Math.min(...t),n=Math.max(...t),s=t.reduce((d,v)=>d+v,0)/t.length,l=e.points[e.points.length-1],i=d=>Math.abs(d)<100&&!Number.isInteger(d)?d.toFixed(1):Math.round(d).toString();return{min:i(a),avg:s.toFixed(Math.abs(s)<100?1:0),max:i(n),curr:typeof l=="number"?i(l):"离线"}}function Ac(e,t,a){const n=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"];if(!e.length)return'<div class="pacom-empty-state"><strong>尚未勾选设备测点</strong><span>请在左侧展开设备并勾选 1 个或多个测点以开始多点时序对比。</span></div>';const s=(i,d)=>{const f=[];for(const G of i)for(const se of G.points)typeof se=="number"&&f.push(se);const m=f.length?Math.min(...f)*.92:0,b=f.length?Math.max(...f)*1.08:100,w=Math.max(b-m,1),M=[0,.5,1].map(G=>{const se=Math.round(26+106*(1-G)),we=(m+w*G).toFixed(w<15?1:0);return`
          <line x1="44" y1="${se}" x2="662" y2="${se}" stroke="color-mix(in oklch, var(--pacom-stroke-light) 50%, transparent)" stroke-dasharray="${G===0?"0":"3 3"}" />
          <text x="38" y="${se+3}" text-anchor="end" font-size="10" fill="var(--pacom-text-secondary)">${we}</text>
        `}).join(""),Y=n.map((G,se)=>`<text x="${44+se/(n.length-1)*618}" y="152" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">${G}</text>`).join(""),X=i.map((G,se)=>{const we=Da[G.colorIdx%Da.length],Oe=G.points,ge=[];let Ie=44,Ve=26+106/2,ye=!1;Oe.forEach((R,T)=>{const H=44+T/(Oe.length-1)*618;if(typeof R=="number"){const z=26+106*(1-(R-m)/w);ge.push(`${H.toFixed(1)},${z.toFixed(1)}`),Ie=H,Ve=z}else ye=!0});const Le=a?Oe.map((R,T)=>{if(typeof R!="number")return null;const H=44+T/(Oe.length-1)*618,Q=26+106*(1-(R*.96-m)/w);return`${H.toFixed(1)},${Q.toFixed(1)}`}).filter(Boolean).join(" "):"";return`
          ${Le?`<polyline fill="none" stroke="${we}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.42" points="${Le}" />`:""}
          ${ge.length?`<polyline fill="none" stroke="${we}" stroke-width="2" stroke-dasharray="${Kl(G.colorIdx)}" stroke-linecap="round" stroke-linejoin="round" points="${ge.join(" ")}" />`:""}
          ${ye?`<line x1="${Ie.toFixed(1)}" y1="${Ve.toFixed(1)}" x2="662" y2="${Ve.toFixed(1)}" stroke="var(--pacom-status-offline)" stroke-width="1.6" stroke-dasharray="4 4" /><text x="658" y="${Ve-6}" text-anchor="end" font-size="10" fill="var(--pacom-status-warning)">No Data（断流离线）</text>`:""}
        `}).join(""),ce=`
      <g><title>09:00 自动执行早间预冷排程</title><circle cx="${44+3/7*618}" cy="12" r="6" fill="var(--pacom-chart-series-1)" /><text x="${44+3/7*618}" y="14.8" text-anchor="middle" font-size="7.5" font-weight="500" fill="var(--pacom-surface-card)">S</text></g>
      <g><title>15:00 VAV-02 通信离线告警</title><circle cx="${44+5/7*618}" cy="12" r="6" fill="var(--pacom-status-warning)" /><text x="${44+5/7*618}" y="15" text-anchor="middle" font-size="8" fill="var(--pacom-surface-card)">!</text></g>
    `,ae=i.map((G,se)=>{const we=qc(G);return`
          <tr>
            <td><span style="display:inline-flex; align-items:center; gap:6px;">${ii(G.colorIdx)}${o(G.deviceName)} ｜ ${o(G.label)}</span></td>
            <td><strong>${o(we.curr)}</strong> <span class="pacom-row-sub">${o(G.unit)}</span></td>
            <td>${o(we.min)} <span class="pacom-row-sub">${o(G.unit)}</span></td>
            <td>${o(we.avg)} <span class="pacom-row-sub">${o(G.unit)}</span></td>
            <td>${o(we.max)} <span class="pacom-row-sub">${o(G.unit)}</span></td>
          </tr>`}).join("");return`
      <div class="pacom-card" style="padding:14px 16px; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong role="heading" aria-level="3" style="font-size:13px;">${o(d)}</strong>
          <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:12px;">
            ${i.map((G,se)=>`<span style="display:inline-flex; align-items:center; gap:5px;">${ii(G.colorIdx)}${o(G.deviceName)}｜${o(G.label)}</span>`).join("")}
          </div>
        </div>
        <svg viewBox="0 0 680 158" style="width:100%; height:158px; display:block;">
          ${M}
          ${Y}
          ${ce}
          ${X}
        </svg>
        <div class="pacom-table-wrap" data-scroll-pane="${o(d)}" style="border-top:var(--hw) solid var(--pacom-border-subtle); padding-top:6px;">
          <table class="pacom-table" style="font-size:12px;">
            <thead><tr><th>测点</th><th>当前值</th><th>最小值 (Min)</th><th>平均值 (Avg)</th><th>最大值 (Max)</th></tr></thead>
            <tbody>${ae}</tbody>
          </table>
        </div>
      </div>
    `};if(t==="shared")return s(e,"单图叠合对比（Shared）");const l=new Map;for(const i of e){const d=l.get(i.unit)??[];d.push(i),l.set(i.unit,d)}return Array.from(l.entries()).map(([i,d])=>s(d,`按单位分组泳道（${i}）`)).join("")}function Mc(e){const t=[["时段",`数值 (${e.unit})`,`基线 (${e.unit})`].map($a).join(","),...e.series.map(l=>[l.label,l.value,l.baseline].map($a).join(","))],a=new Blob([`\uFEFF${t.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=`pacom-${e.category}-${e.range}.csv`,s.click(),URL.revokeObjectURL(n)}function Fc(e){const t=["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00"],a=["时间",...e.map(d=>`${d.deviceName}｜${d.label}(${d.unit})`)].map($a).join(","),n=t.map((d,v)=>[d,...e.map(k=>k.points[v]??"No Data")].map($a).join(",")),s=new Blob([`\uFEFF${[a,...n].join(`
`)}`],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(s),i=document.createElement("a");i.href=l,i.download="pacom-timeseries-export.csv",i.click(),URL.revokeObjectURL(l)}async function _c(e,t,a){const n=new URLSearchParams(window.location.hash.split("?")[1]??""),s=n.get("tab"),l=n.get("cat"),i=n.get("device"),d=n.get("points"),v=n.get("mode"),k=n.get("interval");let c=s==="timeseries"?"timeseries":l&&Ko.some(je=>je.id===l)?l:"energy",p="7d",y="2026-11-16",x="2026-11-23";const g=await t.getSpatialTree(),S=Za(g,a.scope),f=!!a.scope.allowedZoneIds?.length||a.role==="operator"||a.role==="space_user",m=t.mode!=="demo";function b(je){if(S.projects.length===0)return{scope:{level:"all-projects"},scopeId:"",scopeLabel:"暂无授权空间",floorIds:[]};if(je.level==="all-projects")return{scope:je,scopeId:"",scopeLabel:"全部项目",floorIds:S.floors.map(q=>q.id)};const Te=S.floors[0],Se=Te?S.buildings.find(q=>q.id===Te.buildingId):S.buildings[0],Ce=Se?S.projects.find(q=>q.id===Se.projectId):S.projects[0],B=()=>Te&&Se&&Ce?{scope:{level:"floor",projectId:Ce.id,buildingId:Se.id,floorId:Te.id},scopeId:Te.id,scopeLabel:`${Ce.name} / ${Se.name} / ${Te.name}`,floorIds:[Te.id]}:Se&&Ce?{scope:{level:"building",projectId:Ce.id,buildingId:Se.id},scopeId:f?"":Se.id,scopeLabel:`${Ce.name} / ${Se.name}`,floorIds:[]}:{scope:{level:"project",projectId:Ce.id},scopeId:f?"":Ce.id,scopeLabel:Ce.name,floorIds:[]};if(je.level==="floor"){const q=S.floors.find(pe=>pe.id===je.floorId);if(q){const pe=S.buildings.find(ee=>ee.id===q.buildingId),_=pe?S.projects.find(ee=>ee.id===pe.projectId):void 0;return{scope:{level:"floor",projectId:_?.id??je.projectId,buildingId:pe?.id??je.buildingId,floorId:q.id},scopeId:q.id,scopeLabel:[_?.name,pe?.name,q.name].filter(Boolean).join(" / "),floorIds:[q.id]}}return B()}if(je.level==="building"){const q=S.buildings.find(pe=>pe.id===je.buildingId);if(q){const pe=S.projects.find(_=>_.id===q.projectId);return{scope:{level:"building",projectId:pe?.id??je.projectId,buildingId:q.id},scopeId:f?"":q.id,scopeLabel:[pe?.name,q.name].filter(Boolean).join(" / "),floorIds:S.floors.filter(_=>_.buildingId===q.id).map(_=>_.id)}}return B()}if(je.level==="project"){const q=S.projects.find(pe=>pe.id===je.projectId);if(q){const pe=new Set(S.buildings.filter(_=>_.projectId===q.id).map(_=>_.id));return{scope:{level:"project",projectId:q.id},scopeId:f?"":q.id,scopeLabel:q.name,floorIds:S.floors.filter(_=>pe.has(_.buildingId)).map(_=>_.id)}}return B()}return B()}const w=b(Ga());let M=w.scope;const Y=ao();let X=!1,ce=w.scopeId,ae=w.scopeLabel,G=w.floorIds,se="chart",we=!m,Oe="breakdown",ge=!1,Ie=[],Ve=null,ye=null,Le=0,R=0,T=[],H=!1,z="",Q=[];const xe=new Map;let _e=[],Je=new Map;const O=new Set,V=new Set;let qe=[];function me(je){if(xe.clear(),_e=[],m){O.clear(),V.clear(),qe=[];return}Q.forEach(Se=>{const Ce=Cc(Se).map(B=>({...B,colorIdx:li(B.id)}));xe.set(Se.id,Ce),_e.push(...Ce)}),O.clear(),V.clear();const Te=[];if(je&&d?d.split(",").forEach(Se=>{_e.some(Ce=>Ce.id===Se)&&Te.push(Se)}):je&&i&&xe.has(i)&&(xe.get(i)??[]).slice(0,2).forEach(Se=>Te.push(Se.id)),!Te.length){const Se=Q.find(q=>q.category==="hvac"),Ce=Q.find(q=>q.category==="sensor"),B=Q.find(q=>q.category==="lighting");Se&&(xe.get(Se.id)??[]).slice(0,2).forEach(q=>Te.push(q.id)),Ce&&(xe.get(Ce.id)??[]).slice(0,1).forEach(q=>Te.push(q.id)),B&&(xe.get(B.id)??[]).slice(0,1).forEach(q=>Te.push(q.id)),Te.length||_e.slice(0,3).forEach(q=>Te.push(q.id))}Te.forEach(Se=>O.add(Se)),Q.filter((Se,Ce)=>Ce<2||(xe.get(Se.id)??[]).some(B=>O.has(B.id))).forEach(Se=>V.add(Se.id)),qe=[{id:"fav-hvac",name:"空调温控与 CO₂ 联动对照",pointIds:_e.filter(Se=>Se.pointKey==="temp"||Se.pointKey==="setpoint"||Se.pointKey==="co2").slice(0,4).map(Se=>Se.id),mode:"grouped",interval:"1h"},{id:"fav-light",name:"照明回路亮度与功率对比",pointIds:_e.filter(Se=>Se.pointKey==="dimming"||Se.pointKey==="power").slice(0,4).map(Se=>Se.id),mode:"grouped",interval:"15m"}]}async function C(je){if(m)return;const Te=++R,Se=[...G];je||(Q=[],me(!1));const Ce=await Promise.allSettled(Se.map(async B=>Ea(await t.getFloorDevices(B),B,a.scope)));Te===R&&(T=Se.filter((B,q)=>Ce[q]?.status==="rejected"),Q=Ce.flatMap(B=>B.status==="fulfilled"?B.value:[]),me(je),!je&&c==="timeseries"&&Re())}await C(!0);let A=v==="shared"||v==="grouped"?v:"grouped",K=k==="15m"||k==="1h"||k==="1d"?k:"1h",be=!1,J="";function fe(){return p==="custom"&&!m?"30d":p==="custom"?"7d":p}async function le(){const je=++Le,Te=ce,Se=ae,Ce=c==="timeseries"?"energy":c,B=fe();if(!Te){Ve=null,ye=null,Ie=[],z="";const q=new Set(G),pe=f?S.floors.filter(ee=>q.has(ee.id)).map(ee=>{const ze=S.buildings.find(et=>et.id===ee.buildingId),rt=S.projects.find(et=>et.id===ze.projectId);return{id:ee.id,label:[rt.name,ze.name,ee.name].join(" / "),key:ra({level:"floor",projectId:rt.id,buildingId:ze.id,floorId:ee.id})}}):S.projects.map(ee=>({id:ee.id,label:ee.name,key:ra({level:"project",projectId:ee.id})}));if(H=pe.length>0&&c!=="timeseries",Re(),!H)return;const _=await Promise.all(pe.map(async ee=>{try{const ze=await t.getAnalysisReport(Ce,B,ee.id);if(ze.scopeId!==ee.id||ze.category!==Ce||ze.range!==B)throw Error("返回的报表范围不符");const rt=ze.kpis[0];return{...ee,value:rt?[rt.label,rt.value,rt.unit].filter(Boolean).join(" "):"暂无指标"}}catch(ze){return{...ee,value:wa(ze).status==="forbidden"?"无权查看报表":"报表读取失败"}}}));if(je!==Le)return;Ie=_,H=!1,Re();return}H=!0,z="",Re();try{const q=await t.getAnalysisReport(Ce,B,Te);if(je!==Le)return;if(q?.scopeId!==Te||q.category!==Ce||q.range!==B)throw new Error("报表范围、分类或期间与当前选择不一致，请重新加载。");Ve=q,ye={scopeId:Te,scopeLabel:Se,category:Ce,range:B},H=!1,Re()}catch(q){if(je!==Le)return;Ve=null,ye=null,H=!1,z=q instanceof Error?q.message:String(q),Re()}}function Re(){if(X&&Y.deferWhileComposing(Re))return;if(!S.projects.length){_a(e,"analysis",{scrollContext:[c,ra(M)],body:`
          <div class="pacom-workspace-tools">
            ${Y.render({placement:"content",tree:S,session:a,scope:M,isOpen:X})}
          </div>

          <div class="pacom-content-page">
            <div class="pacom-card">
              <div class="pacom-empty-state">
                <strong>当前无可分析空间</strong>
                <span>您的账号暂未分配可查看的项目或楼层范围，请联系管理员授权。</span>
              </div>
            </div>
          </div>
      `});return}const je=c==="timeseries",Te=c==="timeseries"?"energy":c,Se=fe(),Ce=!!(!H&&!z&&Ve&&ye&&ye.scopeId===ce&&ye.category===Te&&ye.range===Se),B=Ko.find($=>$.id===Te)??Ko[0],q=Ce?Ve:null,pe=M.level==="floor"?M.floorId:null,_=pe?S.floors.find($=>$.id===pe):S.floors.find($=>G.includes($.id)&&!!$.plan?.imageUrl),ee=q?q.zoneBreakdown.filter($=>$.status==="warning"):[],ze=kc[Te],rt=q?Math.max(...q.zoneBreakdown.map($=>$.value),1):1,et=_e.filter($=>O.has($.id));Je=jc(et.map($=>$.id),Je);for(const $ of _e)$.colorIdx=Je.get($.id)??li($.id);const nt=je?!T.length&&!m&&!H&&et.length>0:Ce;_a(e,"analysis",{scrollContext:[c,ra(M)],body:`
          <div class="pacom-workspace-tools">
            ${Y.render({placement:"content",tree:S,session:a,scope:M,isOpen:X})}
            <div class="pacom-workspace-actions">
              <select class="pacom-select" name="analysisRange" data-range-select aria-label="选择时间范围" style="height:32px; width:108px;">
                <option value="today" ${p==="today"?"selected":""}>今日</option>
                <option value="7d" ${p==="7d"?"selected":""}>近 7 天</option>
                <option value="30d" ${p==="30d"?"selected":""}>近 30 天</option>
                ${m?"":`<option value="custom" ${p==="custom"?"selected":""}>自定义范围</option>`}
              </select>
              <button class="pacom-btn" data-export-csv="1" ${nt?"":"disabled"}>导出 CSV</button>
              ${!je&&ce?`<button class="pacom-btn ${ge?"pacom-btn--primary":""}" data-toggle-canvas="1">${ge?"关闭对照":"空间对照"}</button>`:""}
            </div>
          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="分析维度">
            ${Ko.map($=>`<button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c===$.id}" data-cat="${$.id}">${$.label}</button>`).join("")}
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${c==="timeseries"}" data-cat="timeseries">多点时序</button>
          </nav>
          ${p==="custom"?`
              <div class="pacom-header-toolbar" style="justify-content:flex-end;">
                <div style="display:inline-flex; align-items:center; gap:8px; font-size:12px;">
                  <span class="pacom-row-sub">自定义统计区间（最长支持 371 天）：</span>
                  <input class="pacom-input" name="customStart" type="date" style="width:136px; height:28px;" value="${o(y)}" data-custom-start />
                  <span class="pacom-row-sub">至</span>
                  <input class="pacom-input" name="customEnd" type="date" style="width:136px; height:28px;" value="${o(x)}" data-custom-end />
                </div>
              </div>`:""}


        ${!ce&&!je?`<section class="pacom-settings-card pacom-project-directory" aria-label="${f?"分楼层分析":"分项目分析"}"><h3 class="pacom-section-title">${f?"授权楼层":"项目"} · ${B?.label??Te}</h3>
                ${H?'<p role="status">正在读取各范围的报表…</p>':Ie.map($=>`<button type="button" class="pacom-project-directory-row" data-global-space-pick="${o($.key)}">
                <strong>${o($.label)}</strong><span>${o($.value)} ${Fe("chevron-right",16)}</span></button>`).join("")||"<p>暂无可分析的楼层</p>"}
              </section>`:je?m?`
              <div class="pacom-content-page">
                <div class="pacom-card">
                  <div class="pacom-empty-state">
                    <strong>暂未接入实时历史时序接口</strong>
                    <span>当前正式环境不生成合成历史曲线，待后端开放多点历史遥测接口后启用对比与导出。</span>
                  </div>
                </div>
              </div>`:`
            ${T.length?`<p role="status">${T.length} 个楼层的设备点位尚未读取，完整时序清单暂不能导出。<button type="button" class="pacom-btn" data-retry-points>重新读取</button></p>`:""}
            <div class="pacom-subnav-layout">
              <aside class="pacom-left-pane" style="--pacom-sidebar-width:296px;">
                <div class="pacom-pane-toolbar">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="2">设备 → 测点树</span>
                    <span class="pacom-row-sub">已选 ${et.length} 个测点</span>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:4px;">
                    <span class="pacom-row-sub">常用收藏视图</span>
                    ${qe.map($=>`<button type="button" class="pacom-btn" style="height:28px; justify-content:flex-start; font-size:12px;" data-load-fav="${o($.id)}">${Fe("star",14)}<span style="overflow:hidden;text-overflow:ellipsis;">${o($.name)}</span></button>`).join("")}
                    <button type="button" class="pacom-btn pacom-btn--ghost" style="height:26px; font-size:12px;" data-save-fav="1">+ 保存当前为收藏</button>
                  </div>
                </div>
                <div class="pacom-list">
                  ${Q.map($=>{const F=xe.get($.id)??[],P=V.has($.id),N=F.filter(re=>O.has(re.id)).length;return`
                        <div style="display:flex; flex-direction:column; gap:2px;">
                          <button type="button" class="pacom-row" data-ts-expand="${o($.id)}" style="cursor:pointer; justify-content:space-between;" title="${o($.name)}">
                            <div style="display:flex; align-items:center; gap:6px; min-width:0; flex:1;">
                              <span style="display:inline-flex; transition:transform 140ms ease; transform:rotate(${P?"0deg":"-90deg"}); opacity:0.65;">${xc}</span>
                              <div style="min-width:0; flex:1; text-align:left;">
                                <div class="pacom-row-title" style="font-size:13px;">${o($.name)}</div>
                                <div class="pacom-row-sub">${F.length} 个测点 ｜ ${$.connectivity==="online"?"在线":"离线"}</div>
                              </div>
                            </div>
                            ${N>0?`<span class="pacom-badge pacom-badge--accent">${N}</span>`:""}
                          </button>
                          ${P?`<div style="display:flex; flex-direction:column; gap:2px; padding-left:20px; padding-bottom:4px;">
                                  ${F.map(re=>{const Ee=O.has(re.id);return`
                                        <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 8px; border-radius:var(--pacom-control-radius); cursor:pointer; font-size:12px; background:${Ee?"var(--pacom-surface-recessed)":"transparent"};">
                                          <span style="display:inline-flex; align-items:center; gap:6px;">
                                            <input type="checkbox" name="tsPoint-${o(re.id)}" data-ts-point="${o(re.id)}" ${Ee?"checked":""} />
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
                ${J?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(J)}</span></div>`:""}
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">多测点实时遥测对比（Time Series）</h2>
                    <span class="pacom-row-sub" style="display:inline-flex; align-items:center; gap:6px;">${Fe("clock",12)} 排程(S) ｜ ${Fe("triangle-alert",12)} 告警(!) ｜ 虚线为断流/上周同期</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>对比上周同期</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${be}" data-ts-compare="1" aria-label="叠加对比上周同期曲线">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>
                    <select class="pacom-select" name="tsInterval" data-ts-interval aria-label="采样粒度" style="height:28px; font-size:12px;">
                      <option value="15m" ${K==="15m"?"selected":""}>15 分钟</option>
                      <option value="1h" ${K==="1h"?"selected":""}>1 小时</option>
                      <option value="1d" ${K==="1d"?"selected":""}>1 天</option>
                    </select>
                    <div class="pacom-tabs" role="group" aria-label="时序单位分组">
                      <button class="pacom-tab" aria-pressed="${A==="grouped"}" data-ts-mode="grouped">按单位分组</button>
                      <button class="pacom-tab" aria-pressed="${A==="shared"}" data-ts-mode="shared">单图叠合</button>
                    </div>
                    <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-ts-share="1">复制分享链接</button>
                  </div>
                </div>
                ${Ac(et,A,be)}
              </div>
            </div>`:z?`
              <div class="pacom-content-page">
                <div class="pacom-alert-banner">分析报表加载失败：${o(z)}</div>
              </div>`:q?`
            <div class="pacom-content-page">
              <div class="pacom-kpi-strip" role="region" aria-label="核心统计指标">
                ${q.kpis.map($=>{const F=Ec($.value,$.unit);return`
                      <div class="pacom-kpi-cell" title="${o(F.title)}">
                        <span class="pacom-kpi-label">${o($.label)}</span>
                        <div class="pacom-kpi-value">
                          <span>${o(F.value)}</span>
                          ${F.unit?`<span class="pacom-kpi-unit">${o(F.unit)}</span>`:""}
                        </div>
                        <span class="pacom-kpi-delta">${o($.delta??"")}</span>
                      </div>`}).join("")}
              </div>

              <section class="pacom-section">
                <div class="pacom-section-head">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 class="pacom-section-title">${o(B?.label??"趋势")}趋势（${o(q.unit)}）</h2>
                    ${m?"":'<span class="pacom-badge pacom-badge--online">数据完整度 99.4%</span>'}
                    <span class="pacom-row-sub">口径：${o(ae)} ｜ 更新于 ${o(q.updatedAt.slice(5,16).replace("T"," "))}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${m?"":`<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--pacom-text-secondary); cursor:pointer;">
                      <span>叠加事件标记</span>
                      <button type="button" class="pacom-switch" role="switch" aria-checked="${we}" data-toggle-events="1" aria-label="叠加告警与指令事件标记">
                        <span class="pacom-switch-thumb"></span>
                      </button>
                    </label>`}
                    <div class="pacom-tabs" role="group" aria-label="数据呈现方式">
                      <button class="pacom-tab" aria-pressed="${se==="chart"}" data-chart-mode="chart">趋势图</button>
                      <button class="pacom-tab" aria-pressed="${se==="table"}" data-chart-mode="table">明细原表</button>
                    </div>
                  </div>
                </div>

                <div class="pacom-card" style="gap:10px;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span class="pacom-row-sub">
                      ${ee.length>0?`关注：${ee.map($=>o($.zoneName)).join("、")} 指标偏高，建议前往场景优化启停时段。`:m?"":`${o(B?.desc??"空间运行洞察")} ｜ ${o(ze.summary)}`}
                    </span>
                    <button class="pacom-btn pacom-btn--ghost" style="height:26px; padding:0 8px; font-size:12px;" data-go-strategy="1">去场景优化 →</button>
                  </div>
                  ${se==="chart"?q.series.length?Lc(q,we&&!m):"<p>当前期间暂无趋势记录</p>":`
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
                            ${q.series.map($=>{const F=typeof $.baseline=="number"&&$.value>$.baseline*1.08;return`
                                  <tr>
                                    <td><strong>${o($.label)}</strong></td>
                                    <td>${$.value.toLocaleString("en-US")}</td>
                                    <td>${$.baseline!==void 0?$.baseline.toLocaleString("en-US"):"-"}</td>
                                    <td><span class="pacom-badge ${$.baseline===void 0?"pacom-badge--neutral":F?"pacom-badge--warning":"pacom-badge--online"}">${$.baseline===void 0?"无基线":F?"超基线":"正常"}</span></td>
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
                          ${q.zoneBreakdown.map($=>{const F=Math.max(0,Math.round($.value/rt*100));return`
                                <tr>
                                  <td style="font-weight:500;">${o($.zoneName.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</td>
                                  <td style="width:140px;">
                                    <div style="height:6px; border-radius:999px; background:var(--pacom-surface-recessed); overflow:hidden;">
                                      <div style="width:${F}%; height:100%; border-radius:999px; background:${$.status==="warning"?"var(--pacom-status-warning)":"var(--pacom-accent-solid)"};"></div>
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
                    <h2 class="pacom-section-title">${ge?`${o(_?.name??"当前范围")} 空间对照预览`:m?"报表范围":Te==="energy"&&Oe==="load"?"峰谷负荷分布（Load Profile）":ze.title}</h2>
                    ${!m&&!ge&&Te==="energy"?`
                        <div class="pacom-tabs" role="group" aria-label="能源分项与负荷">
                          <button class="pacom-tab" aria-pressed="${Oe==="breakdown"}" data-energy-right="breakdown">分项构成</button>
                          <button class="pacom-tab" aria-pressed="${Oe==="load"}" data-energy-right="load">峰谷负荷</button>
                        </div>`:`<span class="pacom-row-sub">${ge?"与首页状态独立":m?"":"当前周期结构占比"}</span>`}
                  </div>
                  <div class="pacom-card" style="flex:1; justify-content:center; gap:14px;">
                    ${ge?_?.plan?.imageUrl?`<img class="pacom-plan-img" src="${o(_.plan.imageUrl)}" alt="${o(_.name)} 平面图预览" style="max-height:240px; margin:0 auto;" />`:'<div class="pacom-empty-state"><strong>当前范围暂无平面图</strong><span>该楼层尚未上传平面图或当前选择为汇总范围。</span></div>':m?`<strong>${o(ae)}</strong><span class="pacom-row-sub">已返回 ${q.series.length} 个统计时段、${q.zoneBreakdown.length} 个功能区。分项节能与舒适带数据尚未接入。</span>`:`
                        ${Te==="environment"?`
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
                        ${(Te==="energy"&&Oe==="load"?Ic:ze.items).map($=>`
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
                      <strong>正在加载 ${o(ae)} 的分析报表…</strong>
                      <span>数据加载完成前已暂停图表与导出操作，避免跨范围错配。</span>
                    </div>
                  </div>
                </div>`}
    `}),Y.bind(e,{onToggle:()=>{X=!X,Re(),X&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{X=!1},onPick:$=>{const F=b($);M=F.scope,ce=F.scopeId,ae=F.scopeLabel,G=F.floorIds,ye=null,C(!1),le()}}),e.querySelector("[data-retry-points]")?.addEventListener("click",()=>{C(!1)}),e.querySelectorAll("[data-cat]").forEach($=>{$.addEventListener("click",()=>{c=$.dataset.cat??"energy",J="",c==="timeseries"?Re():le()})}),e.querySelector("[data-range-select]")?.addEventListener("change",$=>{p=$.currentTarget.value??"7d",le()}),e.querySelector("[data-custom-start]")?.addEventListener("change",$=>{y=$.currentTarget.value}),e.querySelector("[data-custom-end]")?.addEventListener("change",$=>{x=$.currentTarget.value}),e.querySelectorAll("[data-chart-mode]").forEach($=>{$.addEventListener("click",()=>{se=$.dataset.chartMode??"chart",Re()})}),e.querySelector("[data-toggle-events]")?.addEventListener("click",()=>{we=!we,Re()}),e.querySelectorAll("[data-energy-right]").forEach($=>{$.addEventListener("click",()=>{Oe=$.dataset.energyRight??"breakdown",Re()})}),e.querySelector("[data-export-csv]")?.addEventListener("click",()=>{je?nt&&Fc(et):Ce&&q&&Mc(q)}),e.querySelector("[data-toggle-canvas]")?.addEventListener("click",()=>{ge=!ge,Re()}),e.querySelector("[data-go-strategy]")?.addEventListener("click",()=>{window.location.hash="#scenes"}),e.querySelectorAll("[data-ts-expand]").forEach($=>{$.addEventListener("click",()=>{const F=$.dataset.tsExpand;F&&(V.has(F)?V.delete(F):V.add(F),Re())})}),e.querySelectorAll("[data-ts-point]").forEach($=>{$.addEventListener("change",()=>{const F=$.dataset.tsPoint;F&&($.checked?O.add(F):O.delete(F),J="",Re())})}),e.querySelectorAll("[data-ts-mode]").forEach($=>{$.addEventListener("click",()=>{A=$.dataset.tsMode??"grouped",Re()})}),e.querySelector("[data-ts-interval]")?.addEventListener("change",$=>{K=$.currentTarget.value??"1h",Re()}),e.querySelector("[data-ts-compare]")?.addEventListener("click",()=>{be=!be,Re()}),e.querySelector("[data-ts-share]")?.addEventListener("click",()=>{const F=`#analysis?tab=timeseries&points=${encodeURIComponent(Array.from(O).join(","))}&mode=${A}&interval=${K}`,P=`${window.location.origin}${window.location.pathname}${F}`;navigator.clipboard?.writeText&&navigator.clipboard.writeText(P).catch(()=>{}),window.history.replaceState(null,"",F),J=`已复制分享链接（含 ${O.size} 个测点、${A==="grouped"?"按单位分组":"单图叠合"}、${K} 粒度）。`,Re()}),e.querySelectorAll("[data-load-fav]").forEach($=>{$.addEventListener("click",()=>{const F=qe.find(P=>P.id===$.dataset.loadFav);F&&(O.clear(),F.pointIds.forEach(P=>{O.add(P);const N=P.split(":")[0];N&&V.add(N)}),A=F.mode,K=F.interval,J=`已加载收藏视图「${F.name}」。`,Re())})}),e.querySelector("[data-save-fav]")?.addEventListener("click",()=>{if(O.size===0)return;const $=`自定义对比 #${qe.length+1}（${O.size} 测点）`;qe.push({id:`fav-${Date.now()}`,name:$,pointIds:Array.from(O),mode:A,interval:K}),J=`已保存当前时序配置为「${$}」。`,Re()})}await le()}function Lo(e){const t=[...new Set([e.province?.trim(),e.city?.trim()].filter(n=>!!n))];let a=e.address?.trim()??"";for(const n of t)a.startsWith(n)&&(a=a.slice(n.length).replace(/^[\s·，,]+/u,""));return t.join("")+a}function Zs(e){const t=new Map;for(const a of e.tree.buildings)t.set(a.projectId,(t.get(a.projectId)??0)+1);return e.tree.projects.map(a=>({project:a,buildings:t.get(a.id)??0,partial:!e.hasFullSpatialInventory,editable:e.caps.updateProject&&(e.canEdit||!!e.session.scope.projectProfileWriteIds?.includes(a.id))})).sort((a,n)=>a.project.name.localeCompare(n.project.name,"zh-CN",{numeric:!0}))}const Dc=[["cards","卡片","layout-dashboard"],["map","地图","map-pin"],["list","列表","list"]];function Tc(e){return'<div class="pacom-tabs catalog-switch" role="tablist" aria-label="项目显示方式">'+Dc.map(([t,a,n])=>`<button type="button" role="tab" class="pacom-tab" aria-label="${a}" aria-controls="catalog-panel" id="catalog-tab-${t}" aria-selected="${e===t}" tabindex="${e===t?0:-1}" data-directory-mode="${t}" title="${a}">${Fe(n)}<span ${e===t?"":"hidden"}>${a}</span></button>`).join("")+"</div>"}function ri(e,t=!1){const a=t?"pd-thumb":"pd-cover";return e.imageUrl?.trim()?`<span class="${a}"><img alt="${o(e.name)}项目封面" src="${o(e.imageUrl)}"></span>`:`<span class="${a} is-placeholder" role="img" aria-label="${o(e.name)}未上传项目图片"><span class="pd-placeholder-mark" aria-hidden="true">${Fe("image",t?16:20)}${t?"":'<span class="pd-missing-caption">暂无项目图片</span>'}</span></span>`}function Yl(e,t){return`<button type="button" class="${t}" data-open-project="${o(e.id)}" aria-label="打开${o(e.name)}">${o(e.name)}</button>`}function ci(e,t){const{project:a,editable:n}=e,s=o("catalog-menu-"+t+"-"+a.id),l=i=>`<button type="button" role="menuitem" tabindex="-1" ${i?"data-edit-catalog-project":"data-open-project"}="${o(a.id)}">${Fe(i?"pencil":"eye")}<span>${i?"编辑项目":"查看项目"}</span></button>`;return`<div class="pd-actions"><button type="button" class="pd-more" data-project-more="${o(a.id)}" aria-label="${o(a.name)}的更多操作" aria-haspopup="menu" aria-expanded="false" aria-controls="${s}"><span class="pd-more-face">${Fe("more-horizontal")}</span></button>
    <div class="pd-menu" id="${s}" tabindex="-1" popover="manual" role="menu" aria-label="${o(a.name)}的操作">${l(!1)}${n?l(!0):""}</div></div>`}function Yo(e,t,a=""){const n=t?.trim();return`<div class="pd-fact ${a}"><dt>${e}</dt><dd${n?"":' class="is-missing"'}>${o(n||"未填写")}</dd></div>`}function Xl(e,t){const{project:a,buildings:n,partial:s}=e,l=t==="card"?"h3":"h4";return ri(a)+`<div class="pd-summary-body"><header class="pd-title-row"><${l} class="pd-project-title">${Yl(a,"pd-title-link")}</${l}>${ci(e,t)}</header><dl class="pd-project-facts">
    ${Yo("项目类型",a.projectType)}${Yo(s?"可见楼宇数量":"楼宇数量",String(n))}
    ${Yo("项目地址",Lo(a))}${Yo("项目说明",a.description,"is-description")}</dl></div>`}function Jl(e){return`<h3 class="catalog-section">项目<span class="catalog-badge">${e}</span></h3>`}function Pc(e,t,a){const n=[...e].sort((i,d)=>{const v=i.project.name.localeCompare(d.project.name,"zh-CN",{numeric:!0});return t==="name"?v*(a?1:-1):(i.buildings-d.buildings)*(a?1:-1)||v}),s=(i,d)=>`<th scope="col"${i===t?' aria-sort="'+(a?"ascending":"descending")+'"':""}><button class="pd-sort" type="button" data-sort="${i}" aria-label="按${d}${i===t&&a?"降序":"升序"}排列">${d}${Fe(i===t?"chevron-down":"chevrons-up-down",12)}</button></th>`,l=e.some(i=>i.partial)?"可见楼宇数量":"楼宇数量";return Jl(e.length)+`<div class="pd-tablebox"><table class="pd-table" aria-label="项目列表"><colgroup><col class="col-image"><col class="col-name"><col class="col-type"><col class="col-count"><col><col class="col-more"></colgroup>
    <thead><tr><th scope="col" aria-label="项目图片"></th>${s("name","项目名称")}<th scope="col">项目类型</th>${s("count",l)}<th scope="col">项目地址</th><th scope="col" aria-label="更多操作"></th></tr></thead>
    <tbody>${n.map(i=>{const d=i.project;return`<tr><td>${ri(d,!0)}</td><td>${Yl(d,"pd-row-name")}</td><td>${o(d.projectType||"未填写")}</td><td>${i.buildings}</td><td>${o(Lo(d)||"未填写")}</td><td>${ci(i,"row")}</td></tr>`}).join("")}</tbody></table>
    <ul class="pd-mobile-list" aria-label="项目列表">${n.map(i=>{const d=i.project;return`<li>${ri(d,!0)}<button type="button" class="pd-compact-open" data-open-project="${o(d.id)}"><span class="pd-compact-name">${o(d.name)}</span><span>${o(d.projectType||"类型未填写")}　${l} ${i.buildings}</span><span>${o(Lo(d)||"地址未填写")}</span></button>${ci(i,"compact")}</li>`}).join("")}</ul></div>`}function Rc(e){return Jl(e.length)+'<div class="catalog-grid">'+e.map(t=>`<article class="pd-card" aria-label="${o(t.project.name)}">${Xl(t,"card")}</article>`).join("")+"</div>"}function zc(e){return`<section id="catalog-panel" role="tabpanel" aria-labelledby="catalog-tab-${e}" class="catalog-panel pacom-project-directory" data-object-directory="项目" data-mode="${e}"></section>`}function Bc(e){const t=new AbortController,a={signal:t.signal};let n,s;function l(c=!1){n?.matches(":popover-open")&&n.hidePopover(),s?.setAttribute("aria-expanded","false"),c&&s?.isConnected&&s.focus({preventScroll:!0}),n=s=void 0}function i(){if(!n||!s)return;if(!s.isConnected)return l();const c=s.getBoundingClientRect(),{width:p,height:y}=n.getBoundingClientRect();n.style.left=Math.max(8,Math.min(innerWidth-p-8,c.right-p))+"px",n.style.top=Math.max(8,Math.min(innerHeight-y-8,c.bottom+y+14<innerHeight?c.bottom+6:c.top-y-6))+"px"}function d(){return Array.from(n?.querySelectorAll("[role=menuitem]:not(:disabled)")??[])}function v(c,p){l();const y=document.getElementById(c.getAttribute("aria-controls")??"");if(!y||!e.contains(y))return;n=y,s=c,c.setAttribute("aria-expanded","true"),n.showPopover(),i();const x=d();(p==="first"?x[0]:p==="last"?x.at(-1):n)?.focus({preventScroll:!0})}e.addEventListener("click",c=>{const p=c.target.closest("[data-project-more]");p?p===s?l(!0):v(p,c.detail===0?"first":void 0):c.target.closest("[role=menuitem]")&&l()},a);const k=c=>{const p=c.target;n&&!n.contains(p)&&!s?.contains(p)&&l()};return document.addEventListener("pointerdown",k,{...a,capture:!0}),document.addEventListener("focusin",k,a),e.addEventListener("keydown",c=>{const p=c.target.closest("[data-project-more]");if(p&&(c.key==="ArrowDown"||c.key==="ArrowUp")){c.preventDefault(),c.stopPropagation(),v(p,c.key==="ArrowUp"?"last":"first");return}if(!n)return;if(c.key==="Escape"){c.preventDefault(),c.stopPropagation(),l(!0);return}if(c.key==="Tab"){l(!0);return}const y=d(),x=y.indexOf(document.activeElement),g={ArrowDown:(x+1)%y.length,ArrowUp:x<=0?y.length-1:x-1,Home:0,End:y.length-1}[c.key];g!==void 0&&(c.preventDefault(),c.stopPropagation(),y[g]?.focus())},{...a,capture:!0}),window.addEventListener("resize",i,a),document.addEventListener("scroll",i,{...a,capture:!0}),{close:l,dispose:()=>{l(),t.abort()}}}const wo=38*Math.PI/180,Gs=(e,t,a)=>Math.min(Math.max(e,t),a);function xi(e){return 3*e.height}function di(e,t,a){if(!e.tilted)return{x:t,y:a};const n=xi(e),s=a/(Math.cos(wo)+a*Math.sin(wo)/n);return{x:t*(1-s*Math.sin(wo)/n),y:s}}function Oc(e,t,a){const n=(a.x-t.x)*t.scale,s=(a.y-t.y)*t.scale,l=e.tilted?1/(1-s*Math.sin(wo)/xi(e)):1;return{x:e.width/2+n*l,y:e.height/2+s*l*(e.tilted?Math.cos(wo):1)}}function So(e,t){const a=di(e,e.width/2,-e.height/2),n=di(e,e.width/2,e.height/2),s=Math.max(a.x,n.x),l=Math.max(2*s/e.imageWidth,(n.y-a.y)/e.imageHeight),i=Gs(t.scale,l,Math.max(l*6,3));return{scale:i,x:Gs(t.x,s/i,e.imageWidth-s/i),y:Gs(t.y,-a.y/i,e.imageHeight-n.y/i)}}function Nc(e,t){if(!t.length)return So(e,{x:e.imageWidth/2,y:e.imageHeight/2,scale:0});const a=t.map(k=>k.x),n=t.map(k=>k.y),s=Math.min(...a),l=Math.max(...a),i=Math.min(...n),d=Math.max(...n),v=Math.min(.65*e.width/Math.max(1,l-s),.53*e.height/Math.max(1,d-i),2);return So(e,{x:(s+l)/2,y:(i+d)/2,scale:v})}const Ql={GCJ02:"GCJ-02",WGS84:"WGS 84",CGCS2000:"CGCS2000"};function no(e){return!!e&&Object.hasOwn(Ql,e)}function Co(e){return no(e)?Ql[e]:e?"待核对":"未记录"}function Mo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<=90}function Qi(e){return Mo(e)?`经度 ${e.lng.toFixed(6)}°，纬度 ${e.lat.toFixed(6)}°`:null}function Ss(e,t){return!e||!t?!e&&!t:e.lng===t.lng&&e.lat===t.lat&&e.crs===t.crs}function ss(e){return{lng:String(e?.lng??""),lat:String(e?.lat??""),crs:e?.crs??"",confirmed:!1,open:!1}}function pi(e,t){if(e.badInput)return{changed:!0,valid:!1,point:null};if(e.lng===String(t?.lng??"")&&e.lat===String(t?.lat??"")&&e.crs===(t?.crs??""))return{changed:!1,valid:!0,point:t??null};if(!e.lng.trim()&&!e.lat.trim())return{changed:!!t,valid:!0,point:null};if(!e.lng.trim()||!e.lat.trim()||!no(e.crs))return{changed:!0,valid:!1,point:null};const a={lng:Number(e.lng),lat:Number(e.lat),crs:e.crs};return{changed:!Ss(a,t),valid:Mo(a),point:a}}function Uc(){return`<div class="reg-address-control"><input id="reg-address" class="pacom-input" name="pAddr" type="text" role="combobox" aria-autocomplete="list"
    aria-controls="reg-places" aria-expanded="false" autocomplete="off" placeholder="区县、街道门牌或地点名称">
    <button type="button" class="reg-map-toggle" data-map-toggle aria-label="地图选点" title="地图选点" aria-expanded="false" aria-controls="reg-map">${Fe("map-pin",16)}</button>
    <div id="reg-places" class="reg-places" role="listbox" aria-label="地点候选" hidden></div></div>
    <p class="reg-hint" data-search-status role="status" hidden></p>
    <section id="reg-map" class="reg-map" aria-label="核对项目位置" hidden>
      <div class="reg-map-view" tabindex="0" role="group" aria-label="地图选点，方向键移动，回车选择中心位置" data-map-canvas>
        <img data-map-image alt="" draggable="false" hidden><span class="reg-map-pin" hidden>${Fe("map-pin",20)}</span>
        <div class="reg-map-zoom"><button type="button" aria-label="放大地图" data-map-zoom="1">${Fe("plus",14)}</button><button type="button" aria-label="缩小地图" data-map-zoom="-1">${Fe("minus",14)}</button></div>
        <span class="reg-map-attribution" data-map-attribution hidden></span></div>
      <div class="reg-map-actions"><span role="status" data-map-status></span><button type="button" data-map-use-address hidden>填入详细地址</button>
        <button type="button" data-map-confirm>确认落点</button><button type="button" data-map-cancel>取消选点</button></div></section>
    <div class="reg-position" hidden><span data-position-text></span><button type="button" data-map-address-only>仅保留地址</button></div>`}const In=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),Hc=e=>(2*Math.atan(Math.exp(e))-Math.PI/2)*180/Math.PI;function Zn(e,t){const a=e.bounds;return{lng:a.west+t.x*(a.east-a.west),lat:Hc(In(a.north)+t.y*(In(a.south)-In(a.north))),crs:e.crs}}function Qn(e,t){const a=e.bounds;return{x:(t.lng-a.west)/(a.east-a.west),y:(In(t.lat)-In(a.north))/(In(a.south)-In(a.north))}}function Ua(e,t){if(!e||!qo(t)||t.crs!==e.crs)return!1;const{west:a,east:n,south:s,north:l}=e.bounds;return t.lng>=a&&t.lng<=n&&t.lat>=s&&t.lat<=l}function qo(e){return!!e&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180&&Number.isFinite(e.lat)&&Math.abs(e.lat)<85.1&&no(e.crs)}function ki(e){const t=e.bounds;if(!qo({lng:t.west,lat:t.north,crs:e.crs})||!qo({lng:t.east,lat:t.south,crs:e.crs})||t.west>=t.east||t.south>=t.north)throw Error("底图范围无效");const a=new URL(e.imageUrl,document.baseURI);if(a.origin!==location.origin||!/^https?:$/.test(a.protocol))throw Error("底图地址无效");return a.href}function Ii(e,t){const a=document.createElement("a");a.textContent=t.attribution,/^https:\/\//.test(t.attributionUrl)&&(a.href=t.attributionUrl,a.target="_blank",a.rel="noopener noreferrer"),e.replaceChildren(...t.extentLabel?[t.extentLabel+" · "]:[],a),e.hidden=!1}function Vc(e,t,a){const n=t.location,s=e.querySelector("img"),l=e.querySelector("figure"),i=e.querySelector("[role=status]"),d=l.querySelector(".reg-map-pin");let v;const k=async()=>{if(v?.abort(),!e.open||!l.hidden||!n?.confirmed)return;const c=v=new AbortController;i.textContent="正在读取地图…";try{const p=await a.frame({city:t.city,province:t.province,center:n},c.signal);if(c.signal.aborted)return;const y=ki(p);if(!Ua(p,n)){i.textContent=n.crs!==p.crs?"此底图与已保存位置的坐标系不同，暂时无法显示落点。":"已保存的位置超出此底图覆盖范围。";return}if(s.src=y,await s.decode(),c.signal.aborted)return;const x=Qn(p,n);d.style.left=x.x*100+"%",d.style.top=x.y*100+"%",Ii(l.querySelector("figcaption"),p),l.hidden=!1,i.textContent=""}catch{c.signal.aborted||(i.textContent="地图暂时无法加载，重新展开可重试。")}};return e.addEventListener("toggle",k),()=>{v?.abort(),e.removeEventListener("toggle",k)}}function Wc(e,t,a,n,s,l,i,d){const v=J=>e.querySelector(J),k=v("[name=pAddr]"),c=v("#reg-places"),p=v("#reg-map"),y=v("[data-map-canvas]"),x=v("[data-map-image]"),g=v(".reg-map-pin"),S=v("[data-map-attribution]"),f=v("[data-map-toggle]"),m=v("[data-map-status]"),b=v("[data-search-status]");let w=!1;const M=()=>d?d.preview():t.location;let Y,X=!1,ce=[],ae=-1,G,se,we,Oe,ge={x:.5,y:.5},Ie=1,Ve=0,ye=0,Le=1,R=1;const T=(J,fe,le)=>Math.max(fe,Math.min(le,J)),H=J=>{b.textContent=J,b.hidden=!J};function z(){clearTimeout(G),se?.abort(),ce=[],ae=-1,c.hidden=!0,k.setAttribute("aria-expanded","false"),k.removeAttribute("aria-activedescendant"),H("")}function Q(){if(!X||!Y||!t.open||!y.clientWidth||!x.naturalWidth)return;const J=y.clientWidth,fe=y.clientHeight,le=Math.max(J/x.naturalWidth,fe/x.naturalHeight)*Ie;Le=x.naturalWidth*le,R=x.naturalHeight*le,Ve=T(J/2-ge.x*Le,J-Le,0),ye=T(fe/2-ge.y*R,fe-R,0),ge={x:(J/2-Ve)/Le,y:(fe/2-ye)/R},Object.assign(x.style,{width:Le+"px",height:R+"px",left:Ve+"px",top:ye+"px"});const Re=t.pending??M();if(g.hidden=!Ua(Y,Re),Re&&!g.hidden){const je=Qn(Y,Re);g.style.left=Ve+je.x*Le+"px",g.style.top=ye+je.y*R+"px"}}function xe(){p.hidden=!t.open,f.setAttribute("aria-expanded",String(t.open)),v("[data-map-confirm]").disabled=!X||!Ua(Y,t.pending),v("[data-map-use-address]").hidden=!t.nearby||!Ua(Y,t.pending),t.open&&X&&t.pending&&!Ua(Y,t.pending)&&(m.textContent="落点未在当前底图内，请重新选点或仅保留地址。"),l()}async function _e(J){we?.abort(),Oe?.abort();const fe=we=new AbortController;Y=void 0,X=!1,x.hidden=!0,g.hidden=!0,S.hidden=!0,m.textContent="正在读取底图…",xe();try{if(!a)throw Error();const le=await a.frame({...n(),center:J,zoom:t.zoom},fe.signal);if(fe.signal.aborted||i.aborted)return;const Re=ki(le);if(Y=le,Ie=1,ge=J?.crs===le.crs?Qn(le,J):{x:.5,y:.5},x.src=Re,await x.decode(),fe.signal.aborted||i.aborted)return;X=!0,x.hidden=!1,Ii(S,le);const je=M();m.textContent=t.nearby||(t.pending?"请核对落点":je&&je.crs!==le.crs?`当前坐标为 ${Co(je.crs)}，此底图为 ${Co(le.crs)}。可重新选点。`:"点击地图选择位置"),Q(),xe()}catch{if(fe.signal.aborted||i.aborted)return;m.textContent="此范围的底图暂不可用，可保留手填地址。",xe()}}function Je(J){t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview},z(),t.open=!0,xe(),_e(J??t.pending??M())}function O(J){we?.abort(),Oe?.abort(),t.open=!1,J&&t.beforeMap&&(s.restore(t.beforeMap.fields),t.needsReview=t.beforeMap.needsReview),t.pending=void 0,t.nearby=void 0,t.beforeMap=void 0,xe(),f.focus({preventScroll:!0})}async function V(J,fe){t.pending=J,t.source=fe,t.nearby=void 0,m.textContent="落点待确认",Q(),xe(),Oe?.abort();const le=Oe=new AbortController;try{const Re=await a?.reverse(J,le.signal);if(le.signal.aborted||i.aborted)return;t.nearby=Re?.address??Re?.label,X&&Ua(Y,t.pending)&&(m.textContent=t.nearby?"附近："+t.nearby:"落点待确认"),xe()}catch{!le.signal.aborted&&!i.aborted&&(m.textContent=X&&Ua(Y,t.pending)?"附近地址暂不可用，可确认当前落点。":"附近地址暂不可用，可保留手填地址。")}}function qe(J){const fe=ce[J];fe&&(z(),qo(fe.point)&&(t.beforeMap??={fields:s.snapshot(),needsReview:t.needsReview}),s.apply(fe),t.needsReview=!!t.location,t.nearby=void 0,t.pending=void 0,qo(fe.point)?(Je(fe.point),V(fe.point,"search"),y.focus({preventScroll:!0})):(d?.invalidate(),t.open&&O(!1),xe(),k.focus()))}function me(){t.beforeMap=void 0,d?.invalidate(),z(),t.needsReview=!!t.location,t.pending=void 0,t.nearby=void 0,Oe?.abort(),t.open&&(we?.abort(),t.open=!1),xe()}k.addEventListener("compositionstart",()=>{w=!0,z()}),k.addEventListener("compositionend",()=>{w=!1,C()}),k.addEventListener("input",C);function C(){me();const J=k.value.trim();if(w||J.length<2||!a)return;const fe=se=new AbortController;G=setTimeout(async()=>{try{const le=await a.search(J,n(),fe.signal);if(fe.signal.aborted||i.aborted)return;ce=le.slice(0,8),c.replaceChildren(),ae=-1,ce.forEach((Re,je)=>{const Te=document.createElement("div");Te.id="reg-place-"+je,Te.dataset.place=String(je),Te.setAttribute("role","option"),Te.setAttribute("aria-selected","false"),Te.textContent=Re.label,c.append(Te)}),c.hidden=!ce.length,k.setAttribute("aria-expanded",String(!!ce.length)),H(ce.length?"":"未找到候选，可保留手填地址。")}catch{!fe.signal.aborted&&!i.aborted&&H("地址检索暂不可用，可保留手填地址。")}},250)}c.addEventListener("pointerdown",J=>J.preventDefault()),c.addEventListener("click",J=>{const fe=J.target.closest("[data-place]");fe&&qe(Number(fe.dataset.place))}),k.addEventListener("blur",()=>z()),k.addEventListener("keydown",J=>{if(w||J.isComposing||J.keyCode===229||!ce.length)return;if(J.key==="Enter"&&ae>=0){J.preventDefault(),qe(ae);return}if(!["ArrowDown","ArrowUp"].includes(J.key))return;J.preventDefault(),ae=T(ae+(J.key==="ArrowDown"?1:-1),0,ce.length-1),Array.from(c.children).forEach((le,Re)=>le.setAttribute("aria-selected",String(Re===ae)));const fe=c.children[ae];k.setAttribute("aria-activedescendant",fe.id),fe.scrollIntoView({block:"nearest"})}),f.onclick=()=>{t.open?O(!0):(Je(),y.focus({preventScroll:!0}))},v("[data-map-confirm]").onclick=()=>{if(!X||!t.pending||!Ua(Y,t.pending))return;const J=t.pending,fe=t.location;(!fe?.confirmed||!Ss(fe,J))&&(t.location={...J,confirmed:!0,source:t.source,confirmedAt:new Date().toISOString()}),d?.reset(),t.needsReview=!1,O(!1)},v("[data-map-cancel]").onclick=()=>O(!0),v("[data-map-address-only]").onclick=()=>{t.location=void 0,d?.reset(),t.needsReview=!1,O(!1),k.focus()},v("[data-map-use-address]").onclick=()=>{t.nearby&&(k.value=t.nearby,l())};function A(J){!Y||!X||(Y.extentLabel?(Ie=T(Ie*2**J,1,8),Q()):(t.zoom=T(t.zoom+J,3,18),_e(Zn(Y,ge))))}e.querySelectorAll("[data-map-zoom]").forEach(J=>J.onclick=()=>A(Number(J.dataset.mapZoom)));let K;y.addEventListener("pointerdown",J=>{!X||J.button!==0||J.target.closest("button,a")||(y.setPointerCapture(J.pointerId),K={id:J.pointerId,x:J.clientX,y:J.clientY,start:{...ge},moved:!1})}),y.addEventListener("pointermove",J=>{if(!K||J.pointerId!==K.id)return;const fe=J.clientX-K.x,le=J.clientY-K.y;Math.abs(fe)+Math.abs(le)>4&&(K.moved=!0),K.moved&&(ge={x:K.start.x-fe/Le,y:K.start.y-le/R},Q())}),y.addEventListener("pointercancel",()=>{K=void 0}),y.addEventListener("pointerup",J=>{if(!K||J.pointerId!==K.id||!Y||!X)return;const fe=K;if(K=void 0,fe.moved){if(!Y.extentLabel){const Re={x:fe.start.x-(J.clientX-fe.x)/Le,y:fe.start.y-(J.clientY-fe.y)/R};_e(Zn(Y,Re))}return}const le=y.getBoundingClientRect();V(Zn(Y,{x:T((J.clientX-le.left-Ve)/Le,0,1),y:T((J.clientY-le.top-ye)/R,0,1)}),"map")}),y.addEventListener("keydown",J=>{if(J.target!==y||!Y||!X)return;if(J.key==="Enter"||J.key===" "){J.preventDefault(),t.pending?v("[data-map-confirm]").focus():V(Zn(Y,ge),"map");return}const fe=+(J.key==="ArrowRight")-+(J.key==="ArrowLeft"),le=+(J.key==="ArrowDown")-+(J.key==="ArrowUp");if(fe||le){J.preventDefault();const Re=t.pending??M(),je=Re?.crs===Y.crs?Qn(Y,Re):ge,Te={x:T(je.x+fe*12/Le,0,1),y:T(je.y+le*12/R,0,1)};ge=Te,V(Zn(Y,Te),"map")}else(J.key==="+"||J.key==="-")&&(J.preventDefault(),A(J.key==="+"?1:-1))}),e.addEventListener("keydown",J=>{w||J.isComposing||J.keyCode===229||J.key!=="Escape"||c.hidden&&!t.open||(J.preventDefault(),J.stopPropagation(),c.hidden?O(!0):z())});const be=new ResizeObserver(Q);return be.observe(y),i.addEventListener("abort",()=>{z(),we?.abort(),Oe?.abort(),be.disconnect()},{once:!0}),t.open?Je():xe(),{regionChanged:me}}function Zc(e,t,a,n,s,l){const i=t.filter(({project:O})=>O.location?.confirmed&&Mo(O.location)&&no(O.location.crs)),d=(O,V,qe)=>`<button type="button" data-map-tool="${O}" aria-label="${V}" title="${V}">${qe}</button>`;e.innerHTML=`<figure class="catalog-map" aria-label="项目位置"><div class="map-ground"></div>
    <div class="map-gesture" tabindex="0" role="group" aria-label="项目地图，方向键平移，加减键缩放"></div><div class="map-markers"></div>
    <div class="map-display-tools"><div role="group" aria-label="底图图层">${d("street","标准地图","地图")}${d("satellite","卫星影像","卫星")}</div>
      <div role="group" aria-label="地图视角">${d("flat","二维俯视","2D")}${d("tilt","三维倾斜视角","3D")}</div></div>
    <div class="map-zoom-tools" role="group" aria-label="地图缩放">${d("fit","显示全部项目",Fe("scan"))}${d("in","放大",Fe("plus"))}${d("out","缩小",Fe("minus"))}</div>
    <div class="map-status"><span role="status"></span><button type="button" class="pacom-btn" data-map-retry hidden>重试</button></div><figcaption hidden></figcaption></figure>`;const v=e.querySelector("figure"),k=v.querySelector(".map-ground"),c=v.querySelector(".map-gesture"),p=v.querySelector(".map-markers"),y=v.querySelector("[role=status]"),x=v.querySelector("[data-map-retry]"),g=v.querySelector("figcaption"),S=new AbortController,f={signal:S.signal};let m,b,w,M,Y=!0,X,ce=[],ae,G,se=0,we=l;const Oe=O=>v.querySelector(`[data-map-tool="${O}"]`);function ge(){return{width:v.clientWidth,height:v.clientHeight,imageWidth:b?.naturalWidth??1,imageHeight:b?.naturalHeight??1,tilted:!!n.tilted}}function Ie(O=!1){clearTimeout(se);const V=G;ae?.remove(),ae=void 0,G=void 0,V?.setAttribute("aria-expanded","false"),O&&V?.isConnected&&V.focus({preventScroll:!0})}function Ve(){if(!ae||!G)return;const O=v.getBoundingClientRect(),V=G.getBoundingClientRect(),qe=Math.min(O.width-ae.offsetWidth-8,Math.max(8,V.left-O.left+V.width/2-ae.offsetWidth/2)),me=V.top-O.top-ae.offsetHeight-5;ae.style.left=Math.max(8,qe)+"px",ae.style.top=Math.max(8,Math.min(O.height-ae.offsetHeight-26,me>=8?me:V.bottom-O.top+5))+"px"}function ye(O,V,qe=!1){G!==O&&Ie(),clearTimeout(se),G=O,O.setAttribute("aria-expanded","true"),ae||(ae=document.createElement("aside"),ae.className="catalog-popup",ae.setAttribute("aria-label","项目摘要"),v.append(ae),ae.onpointerenter=()=>clearTimeout(se),ae.onpointerleave=me=>{me.pointerType==="mouse"&&Le()}),ae.innerHTML=(V.length===1?Xl(V[0],"map"):"<h4>同一位置的项目</h4>"+V.map(({project:me})=>`<button type="button" data-map-choice="${o(me.id)}">${o(me.name)}</button>`).join(""))+`<button type="button" class="map-close" aria-label="关闭项目摘要">${Fe("x",14)}</button>`,ae.querySelector(".map-close").onclick=()=>Ie(!0);for(const me of ae.querySelectorAll("[data-map-choice]"))me.onclick=()=>{const C=V.find(A=>A.project.id===me.dataset.mapChoice);C&&ye(O,[C],!0)};Ve(),qe&&ae.querySelector("button")?.focus({preventScroll:!0})}function Le(){clearTimeout(se),se=window.setTimeout(()=>{!ae?.matches(":hover,:focus-within")&&!G?.matches(":hover,:focus-visible")&&!ae?.querySelector(":popover-open")&&Ie()},220)}function R(){if(!b||!w)return;const O=ge();if(!O.width||!O.height)return;M=Y||!M?Nc(O,ce.map(C=>C.point)):So(O,M);const V=M;k.style.transform=O.tilted?`perspective(${xi(O)}px) rotateX(38deg)`:"none",b.style.width=O.imageWidth*V.scale+"px",b.style.height=O.imageHeight*V.scale+"px",b.style.left=O.width/2-V.x*V.scale+"px",b.style.top=O.height/2-V.y*V.scale+"px";const qe=v.getBoundingClientRect(),me=[...v.querySelectorAll(".map-display-tools,.map-zoom-tools,figcaption")].filter(C=>!C.hasAttribute("hidden")).map(C=>C.getBoundingClientRect());for(const C of ce){const{x:A,y:K}=Oc(O,V,C.point),be=C.pin;be.style.left=A+"px",be.style.top=K+"px",be.hidden=A<0||K<0||A>O.width||K>O.height,be.hidden||me.push(be.getBoundingClientRect())}for(const{pin:C}of ce){const A=C.querySelector(".map-marker-name");if(A.hidden=C.hidden,A.hidden)continue;let K=!1;for(const be of["right","left","above","below"]){A.dataset.side=be;const J=A.getBoundingClientRect();if(J.left>=qe.left+3&&J.right<=qe.right-3&&J.top>=qe.top+3&&J.bottom<=qe.bottom-3&&!me.some(fe=>J.left<fe.right&&J.right>fe.left&&J.top<fe.bottom&&J.bottom>fe.top)){me.push(J),K=!0;break}}A.hidden=!K}G?.hidden?Ie():Ve(),Oe("in").disabled=So(O,{...V,scale:V.scale*1.4}).scale-V.scale<1e-5,Oe("out").disabled=V.scale-So(O,{...V,scale:V.scale/1.4}).scale<1e-5}function T(){if(ce=[],p.replaceChildren(),!w||!b)return;const O=new Map;for(const V of i){const qe=V.project.location;if(!Ua(w,qe))continue;const me=qe.lng+","+qe.lat,C=O.get(me)??[];C.push(V),O.set(me,C)}for(const V of O.values()){const qe=V[0].project,me=Qn(w,qe.location),C=document.createElement("button");C.type="button",C.className="map-marker",C.dataset.pin=qe.id,C.setAttribute("aria-expanded","false"),C.setAttribute("aria-label","查看"+V.map(A=>A.project.name).join("、")+"的项目摘要"),C.innerHTML=Fe("map-pin",20)+`<span class="map-marker-name">${o(V.length===1?qe.name:V.length+" 个项目")}</span>`,C.onpointerenter=A=>{A.pointerType==="mouse"&&C!==G&&!ae?.matches(":focus-within")&&ye(C,V)},C.onpointerleave=A=>{A.pointerType==="mouse"&&Le()},C.onclick=A=>ye(C,V,A.detail===0),ce.push({items:V,pin:C,point:{x:me.x*b.naturalWidth,y:me.y*b.naturalHeight}}),p.append(C)}}function H(){for(const[O,V]of[["street",n.layer!=="satellite"],["satellite",n.layer==="satellite"],["flat",!n.tilted],["tilt",!!n.tilted]])Oe(O).setAttribute("aria-pressed",String(V))}async function z(){m?.abort();const O=m=new AbortController,V=n.layer??"street";w&&b&&M&&(X={frame:w,image:b,camera:{...M}});const qe=X?.frame,me=X?.image,C=X?.camera,A=i.find(K=>K.project.id===n.selectedId)??i[0];if(Ie(),ce=[],p.replaceChildren(),k.replaceChildren(),b=void 0,w=void 0,g.hidden=!0,x.hidden=!0,Oe("in").disabled=Oe("out").disabled=Oe("fit").disabled=!0,H(),!a||!A){y.textContent=i.length?"地图服务暂不可用，可在卡片或列表中查看项目。":"当前项目没有已确认的可用位置。";return}y.textContent="正在读取地图…";try{const K=A.project,be=i.map(Ce=>Ce.project.location).filter(Ce=>Ce.crs===K.location.crs),J=be.map(Ce=>Ce.lng),fe=be.map(Ce=>Ce.lat),le={west:Math.min(...J),east:Math.max(...J),south:Math.min(...fe),north:Math.max(...fe)},Re=await a.frame({province:K.province,city:K.city,center:K.location,bounds:le,purpose:"directory",layer:V},O.signal);if(O.signal.aborted)return;if((Re.layer??"street")!==V)throw Error("服务返回的图层与所选图层不符。");const je=new Image;if(je.alt=V==="satellite"?"项目卫星影像":"项目标准地图",je.draggable=!1,je.src=ki(Re),await je.decode(),O.signal.aborted)return;if(b=je,w=Re,k.replaceChildren(je),Ii(g,Re),!Y&&qe&&me&&C&&qe.crs===Re.crs){const Ce=Qn(Re,Zn(qe,{x:C.x/me.naturalWidth,y:C.y/me.naturalHeight}));M={x:Ce.x*je.naturalWidth,y:Ce.y*je.naturalHeight,scale:C.scale*me.naturalWidth/je.naturalWidth*(Re.bounds.east-Re.bounds.west)/(qe.bounds.east-qe.bounds.west)}}else Y=!0;T(),R(),Oe("fit").disabled=!1;const Te=ce.reduce((Ce,B)=>Ce+B.items.length,0),Se=Te===t.length?"显示全部项目":"复位当前地图";if(Oe("fit").setAttribute("aria-label",Se),Oe("fit").title=Se,y.textContent=Te===t.length?"":`此图显示 ${Te} / ${t.length} 个项目。其余项目可在卡片或列表中查看。`,we){const Ce=ce.find(B=>B.items.some(q=>q.project.id===we));Ce&&Ce.pin.focus({preventScroll:!0}),we=void 0}}catch{if(O.signal.aborted)return;y.textContent=V==="satellite"?"此范围的卫星影像暂不可用，可重试或切回地图。":"地图读取失败，可重试或切换视图。",x.hidden=!1}}function Q(O){M&&(M.scale*=O,Y=!1,R())}v.addEventListener("click",O=>{const V=O.target.closest("[data-map-tool]")?.dataset.mapTool;(V==="street"||V==="satellite")&&(n.layer??"street")!==V&&(n.layer=V,s(),z()),(V==="flat"||V==="tilt")&&(n.tilted=V==="tilt",s(),H(),R()),(V==="in"||V==="out")&&Q(V==="in"?1.35:1/1.35),V==="fit"&&(Y=!0,R())},f),x.onclick=()=>void z(),v.addEventListener("keydown",O=>{O.key==="Escape"&&ae&&(O.stopPropagation(),O.preventDefault(),Ie(!0))},f),c.onkeydown=O=>{if(!M)return;if(O.key==="+"||O.key==="="||O.key==="-"){O.preventDefault(),Q(O.key==="-"?1/1.35:1.35);return}const V=70/M.scale,qe={ArrowUp:[0,-V],ArrowDown:[0,V],ArrowLeft:[-V,0],ArrowRight:[V,0]}[O.key];qe&&(O.preventDefault(),M.x+=qe[0],M.y+=qe[1],Y=!1,R())};let xe;const _e=O=>{const V=c.getBoundingClientRect();return di(ge(),O.clientX-V.left-V.width/2,O.clientY-V.top-V.height/2)};c.onpointerdown=O=>{O.button!==0||!M||(Ie(),xe={id:O.pointerId,at:_e(O),camera:{...M}},c.setPointerCapture(O.pointerId))},c.onpointermove=O=>{if(!xe||O.pointerId!==xe.id)return;const V=_e(O),qe=xe.camera;Y=!1,M={...qe,x:qe.x+(xe.at.x-V.x)/qe.scale,y:qe.y+(xe.at.y-V.y)/qe.scale},R()},c.onlostpointercapture=()=>{xe=void 0};const Je=new ResizeObserver(R);return Je.observe(v),z(),()=>{m?.abort(),S.abort(),Je.disconnect(),Ie()}}function Gc(e,t,a,n,s,l){const i=e.querySelector(".catalog-switch"),d=[...i.querySelectorAll("[data-directory-mode]")],v=new AbortController,k={signal:v.signal},c=Bc(t);let p;const y=new Map(a.map(g=>[g.project.id,g]));function x(){p?.(),p=void 0,c.close();const g=d.find(f=>f.dataset.directoryMode===n.mode)??d[0],S=wi(i.parentElement);for(const f of d)f.setAttribute("aria-selected",String(f===g)),f.tabIndex=f===g?0:-1,f.querySelector(":scope > span:not(.pacom-pill-surface)").hidden=f!==g;if(jn(i.parentElement,S),t.dataset.mode=n.mode,t.setAttribute("aria-labelledby",g.id),n.mode==="map")p=Zc(t,a,s,n,l.remember,l.focusMarker),l.focusMarker=void 0;else if(n.mode==="list"){const[f,m]=n.sort.split("-");t.innerHTML=Pc(a,f==="count"?"count":"name",m!=="desc")}else t.innerHTML=Rc(a)}for(const g of d)g.addEventListener("click",()=>{const S=g.dataset.directoryMode;n.mode!==S&&(n.mode=S,l.remember(),x())},k);return t.addEventListener("click",g=>{const S=g.target.closest("button");if(!S)return;const f=S.dataset.sort;if(f){const b=n.sort===f+"-asc"||f==="name"&&n.sort==="default";n.sort=f+(b?"-desc":"-asc"),l.remember(),x(),t.querySelector('[data-sort="'+f+'"]')?.focus({preventScroll:!0});return}const m=S.dataset.openProject??S.dataset.editCatalogProject;if(!(!m||!y.has(m)))if(n.selectedId=m,n.scrollTop=e.querySelector("#deployment-content")?.scrollTop,l.remember(),S.hasAttribute("data-edit-catalog-project")){if(!y.get(m).editable)return;const b=CSS.escape(m),w=n.mode==="map"?`[data-pin="${b}"]`:`#catalog-panel [data-project-more="${b}"]`;l.edit(m,w)}else l.open(m)},k),x(),()=>{v.abort(),c.dispose(),p?.()}}function ui(e,t,a,n,s=!0,l=!0){return`<div><span class="reg-label" id="reg-image-label">${e==="project"?"项目图片":"楼宇图片"}</span><div class="reg-drop${a?" reg-has-image":""}" role="group" aria-labelledby="reg-image-label" data-reg-drop>
          <div data-object-preview><img alt="${e==="project"?"项目封面预览":"楼宇外观预览"}" ${a?`src="${o(a)}"`:"hidden"}></div>
          <div class="reg-drop-copy"><span data-image-caption>${o(n||"支持 JPG、PNG、WebP")}</span><span role="status" data-image-status></span></div>
          <label class="pacom-btn reg-upload">${Fe("upload",16)}<span data-upload-caption>${a?"更换图片":"上传图片"}</span>
          <input type="file" name="${t}" class="dep-file-input" accept="image/jpeg,image/png,image/webp" data-object-image="${e}" ${s?"":"disabled"} aria-label="${a?"更换图片":"上传图片"}"></label>
          <button type="button" class="reg-text-action" data-remove-photo ${l&&a?"":"hidden"}>${e==="project"?"移除图片":"撤销选图"}</button></div></div>`}function er(e,t,a){const n=e.querySelector("[data-object-image]"),s=e.querySelector("[data-reg-drop]"),l=e.querySelector("[data-image-status]");n.oncancel=()=>n.focus({preventScroll:!0}),n.onchange=()=>{const v=n.files?.[0];n.value="",n.focus({preventScroll:!0}),a(v)},s.onclick=v=>{!t()&&!v.target.closest("label,button,input")&&n.click()};let i=0;const d=()=>{i=0,s.classList.remove("reg-drag-over"),l.textContent=""};s.ondragenter=v=>{!v.dataTransfer?.types.includes("Files")||t()||(v.preventDefault(),++i,s.classList.add("reg-drag-over"),l.textContent="松开即可添加图片")},s.ondragover=v=>{v.dataTransfer?.types.includes("Files")&&(v.preventDefault(),v.dataTransfer.dropEffect=t()?"none":"copy")},s.ondragleave=()=>{--i<=0&&d()},s.ondrop=v=>{v.preventDefault(),d(),t()||a(v.dataTransfer?.files[0])}}function tr(e,t){const a=e.querySelector(".dep-modal-body");function n(){e.classList.toggle("reg-hidden-above",a.scrollTop>1),e.classList.toggle("reg-hidden-below",a.scrollHeight-a.clientHeight-a.scrollTop>1)}const s=new ResizeObserver(n);s.observe(a),s.observe(e.querySelector(".reg-fields")),a.addEventListener("scroll",n,{passive:!0,signal:t}),n(),t.addEventListener("abort",()=>s.disconnect(),{once:!0})}const Kc={cards:"卡片",list:"列表"};function Yc(e,t,a,n=""){const s=a==="list"?"list":"cards";return`<section class="pacom-project-directory dep-project-directory" data-object-directory="${e}" aria-label="可访问${e}">
    <header><h3 class="pacom-section-title">${e} <span data-dir-count>${t.length}</span></h3>${n}</header>
    <div class="dep-directory-tools"><label class="dep-directory-search">${Fe("search",16)}
      <input class="pacom-input" name="directorySearch" type="search" aria-label="搜索${e}" placeholder="搜索${e}"></label>
      <select class="pacom-select" name="directorySort" aria-label="${e}排序"><option value="default">默认排序</option><option value="name">名称升序</option><option value="reverse">名称降序</option></select>
      <div class="pacom-tabs" role="tablist" aria-label="${e}显示方式">${["cards","list"].map(l=>`<button type="button" class="pacom-tab" role="tab" id="dir-${l}" aria-controls="dir-results" aria-selected="${l===s}" tabindex="${l===s?0:-1}" data-directory-mode="${l}">${Kc[l]}</button>`).join("")}</div>
    </div><div id="dir-results" role="tabpanel" aria-labelledby="dir-${s}">
      <div class="dep-project-grid">${t.map(l=>`<article data-directory-entry="${o(l.id)}" data-name="${o(l.name)}" data-search="${o(l.search)}">${l.html}</article>`).join("")}</div>
      <p class="pacom-row-sub" data-dir-empty hidden>没有匹配的${e}。</p></div></section>`}function Xc(e,t,a){const n=[...e.querySelectorAll("[data-directory-mode]")],s=e.querySelector(".dep-project-grid"),l=e.querySelector("[role=tabpanel]"),i=e.querySelector("[name=directorySearch]"),d=e.querySelector("[name=directorySort]"),v=[...s.querySelectorAll("[data-directory-entry]")],k=new Intl.Collator("zh-CN",{numeric:!0}),c=x=>x.dataset.directoryEntry,p=x=>x.querySelector("[data-global-space-pick],[data-drill-building]");function y(){const x=n.find(b=>b.dataset.directoryMode===t.mode)??n[0];t.mode=x.dataset.directoryMode;for(const b of n)b.setAttribute("aria-selected",String(b===x)),b.tabIndex=b===x?0:-1;jn(e),l.setAttribute("aria-labelledby",x.id),e.dataset.mode=t.mode;const g=t.query.trim().toLocaleLowerCase(),S=[...v];t.sort!=="default"&&S.sort((b,w)=>k.compare(b.dataset.name,w.dataset.name)*(t.sort==="reverse"?-1:1));const f=S.filter(b=>b.dataset.search.toLocaleLowerCase().includes(g)),m=new Set(f);for(const b of S)b.hidden=!m.has(b),b.toggleAttribute("data-directory-current",c(b)===t.selectedId),s.append(b);e.querySelector("[data-dir-count]").textContent=g?`${f.length} / ${v.length}`:String(v.length),e.querySelector("[data-dir-empty]").hidden=!!f.length}i.value=t.query,d.value=t.sort,i.oninput=()=>{t.query=i.value,a(),y()},d.onchange=()=>{t.sort=d.value,a(),y()};for(const x of n)x.onclick=()=>{t.mode=x.dataset.directoryMode,a(),y()};for(const x of v){const g=c(x);p(x).addEventListener("click",()=>{t.selectedId=g,t.scrollTop=e.closest("#deployment-content")?.scrollTop,a()},{capture:!0})}y()}const ar=`<svg class="logo" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 220 50">
  <defs><style>.st0{fill:var(--pacom-brand);}</style></defs>
  <path class="st0" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon class="st0" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon class="st0" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path class="st0" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path class="st0" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,nn='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(0 -1.5)"><path d="M2 8a10.6 10.6 0 0 0 20 0"/><path d="m4 15 1.7-2"/><path d="m20 15-1.7-2"/><path d="m9 18 .7-3.2"/><path d="m15 18-.7-3.2"/></g></svg>',on='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',Jc='<svg class="ic ws-info-icon" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M13 7.5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"/><path fill-rule="evenodd" d="M21.75 12a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Zm-1.5 0a8.25 8.25 0 1 0-16.5 0 8.25 8.25 0 0 0 16.5 0Zm-9 4.5V11a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-1.5 0Z"/></svg>',tn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',Yn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',xo='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',Qc='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',ed='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',el='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/></svg>',tl='<svg class="au-sel-caret" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',al='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Ao=Fe("x",16),nr=Fe("check",14),td="北京市:北京市;天津市:天津市;河北省:石家庄市,唐山市,秦皇岛市,邯郸市,邢台市,保定市,张家口市,承德市,沧州市,廊坊市,衡水市;山西省:太原市,大同市,阳泉市,长治市,晋城市,朔州市,晋中市,运城市,忻州市,临汾市,吕梁市;内蒙古自治区:呼和浩特市,包头市,乌海市,赤峰市,通辽市,鄂尔多斯市,呼伦贝尔市,巴彦淖尔市,乌兰察布市,兴安盟,锡林郭勒盟,阿拉善盟;辽宁省:沈阳市,大连市,鞍山市,抚顺市,本溪市,丹东市,锦州市,营口市,阜新市,辽阳市,盘锦市,铁岭市,朝阳市,葫芦岛市;吉林省:长春市,吉林市,四平市,辽源市,通化市,白山市,松原市,白城市,延边朝鲜族自治州;黑龙江省:哈尔滨市,齐齐哈尔市,鸡西市,鹤岗市,双鸭山市,大庆市,伊春市,佳木斯市,七台河市,牡丹江市,黑河市,绥化市,大兴安岭地区;上海市:上海市;江苏省:南京市,无锡市,徐州市,常州市,苏州市,南通市,连云港市,淮安市,盐城市,扬州市,镇江市,泰州市,宿迁市;浙江省:杭州市,宁波市,温州市,嘉兴市,湖州市,绍兴市,金华市,衢州市,舟山市,台州市,丽水市;安徽省:合肥市,芜湖市,蚌埠市,淮南市,马鞍山市,淮北市,铜陵市,安庆市,黄山市,滁州市,阜阳市,宿州市,六安市,亳州市,池州市,宣城市;福建省:福州市,厦门市,莆田市,三明市,泉州市,漳州市,南平市,龙岩市,宁德市;江西省:南昌市,景德镇市,萍乡市,九江市,新余市,鹰潭市,赣州市,吉安市,宜春市,抚州市,上饶市;山东省:济南市,青岛市,淄博市,枣庄市,东营市,烟台市,潍坊市,济宁市,泰安市,威海市,日照市,临沂市,德州市,聊城市,滨州市,菏泽市;河南省:郑州市,开封市,洛阳市,平顶山市,安阳市,鹤壁市,新乡市,焦作市,濮阳市,许昌市,漯河市,三门峡市,南阳市,商丘市,信阳市,周口市,驻马店市,济源市;湖北省:武汉市,黄石市,十堰市,宜昌市,襄阳市,鄂州市,荆门市,孝感市,荆州市,黄冈市,咸宁市,随州市,恩施土家族苗族自治州,仙桃市,潜江市,天门市,神农架林区;湖南省:长沙市,株洲市,湘潭市,衡阳市,邵阳市,岳阳市,常德市,张家界市,益阳市,郴州市,永州市,怀化市,娄底市,湘西土家族苗族自治州;广东省:广州市,韶关市,深圳市,珠海市,汕头市,佛山市,江门市,湛江市,茂名市,肇庆市,惠州市,梅州市,汕尾市,河源市,阳江市,清远市,东莞市,中山市,潮州市,揭阳市,云浮市;广西壮族自治区:南宁市,柳州市,桂林市,梧州市,北海市,防城港市,钦州市,贵港市,玉林市,百色市,贺州市,河池市,来宾市,崇左市;海南省:海口市,三亚市,三沙市,儋州市,五指山市,琼海市,文昌市,万宁市,东方市,定安县,屯昌县,澄迈县,临高县,白沙黎族自治县,昌江黎族自治县,乐东黎族自治县,陵水黎族自治县,保亭黎族苗族自治县,琼中黎族苗族自治县;重庆市:重庆市;四川省:成都市,自贡市,攀枝花市,泸州市,德阳市,绵阳市,广元市,遂宁市,内江市,乐山市,南充市,眉山市,宜宾市,广安市,达州市,雅安市,巴中市,资阳市,阿坝藏族羌族自治州,甘孜藏族自治州,凉山彝族自治州;贵州省:贵阳市,六盘水市,遵义市,安顺市,毕节市,铜仁市,黔西南布依族苗族自治州,黔东南苗族侗族自治州,黔南布依族苗族自治州;云南省:昆明市,曲靖市,玉溪市,保山市,昭通市,丽江市,普洱市,临沧市,楚雄彝族自治州,红河哈尼族彝族自治州,文山壮族苗族自治州,西双版纳傣族自治州,大理白族自治州,德宏傣族景颇族自治州,怒江傈僳族自治州,迪庆藏族自治州;西藏自治区:拉萨市,日喀则市,昌都市,林芝市,山南市,那曲市,阿里地区;陕西省:西安市,铜川市,宝鸡市,咸阳市,渭南市,延安市,汉中市,榆林市,安康市,商洛市;甘肃省:兰州市,嘉峪关市,金昌市,白银市,天水市,武威市,张掖市,平凉市,酒泉市,庆阳市,定西市,陇南市,临夏回族自治州,甘南藏族自治州;青海省:西宁市,海东市,海北藏族自治州,黄南藏族自治州,海南藏族自治州,果洛藏族自治州,玉树藏族自治州,海西蒙古族自治州;宁夏回族自治区:银川市,石嘴山市,吴忠市,固原市,中卫市;新疆维吾尔自治区:乌鲁木齐市,克拉玛依市,吐鲁番市,哈密市,昌吉回族自治州,博尔塔拉蒙古自治州,巴音郭楞蒙古自治州,阿克苏地区,克孜勒苏柯尔克孜自治州,喀什地区,和田地区,伊犁哈萨克自治州,塔城地区,阿勒泰地区,石河子市,阿拉尔市,图木舒克市,五家渠市,北屯市,铁门关市,双河市,可克达拉市,昆玉市,胡杨河市,新星市,白杨市;台湾省:台北市,新北市,桃园市,台中市,台南市,高雄市,基隆市,新竹市,嘉义市,新竹县,苗栗县,彰化县,南投县,云林县,嘉义县,屏东县,宜兰县,花莲县,台东县,澎湖县;香港特别行政区:香港特别行政区;澳门特别行政区:澳门特别行政区",or=td.split(";").map(e=>{const[t="",a=""]=e.split(":");return[t,a.split(",")]});function nl(e){return or.find(([t])=>t===e)?.[1]??[]}const ad=[["+852",8],["+853",8],["+65",8],["+886",9],["+44",10]];function Ma(e){return Array.from(String(e??"")).length}function Rt(e){return String(e||"").replace(/[\uFF01-\uFF5E]/g,t=>String.fromCharCode(t.charCodeAt(0)-65248)).replace(/\u3000/g," ").trim()}function Xn(e){const t=Rt(e);if(t.length>254||/\s/.test(t))return!1;const a=t.split("@");if(a.length!==2)return!1;const[n,s]=a;if(!n||!s||n.length>64||!s.includes("."))return!1;const l=/^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(?:\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u.test(n),i=s.split(".").every(d=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(d));return l&&i}function xs(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return Xn(t)?"email":"bad";const a=t.replace(/[\s\-()]/g,"");if(/^1[3-9]\d{9}$/.test(a))return"cn";if(!/^\+[1-9]\d{7,14}$/.test(a)||a.startsWith("+1")&&!/^\+1\d{10}$/.test(a)||a.startsWith("+86")&&!/^\+861[3-9]\d{9}$/.test(a))return"bad";const n=ad.find(([s])=>a.startsWith(s));return n&&a.length-n[0].length!==n[1]?"bad":"phone"}function Ha(e){const t=Rt(e);if(!t)return"请输入有效的手机号码";const a=xs(t);if(a==="cn"||a==="phone")return"";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的手机号码"}function is(e){const t=Rt(e);if(!t)return"请输入电子邮箱或手机号码";const a=xs(t);if(a==="email"||a==="cn"||a==="phone")return"";if(t.includes("@"))return"请输入有效的电子邮箱";const n=t.replace(/[\s\-()]/g,"");return/^\d{8,10}$/.test(n)?"非中国大陆号码请包含国家或地区区号，如 +852 9123 4567。":"请输入有效的电子邮箱或手机号码"}function an(e){const t=Rt(e);if(!t)return"";if(t.includes("@"))return Xn(t)?t.replace(/^([^@])[^@]*(@.+)$/,"$1•••$2"):"••••";const a=t.replace(/[\s\-()]/g,""),n=/^(?:(\+86|0086))?(1\d{10})$/.exec(a);return n?`${n[1]?"+86 ":""}${n[2].slice(0,3)} •••• ${n[2].slice(-4)}`:xs(t)==="phone"?`${a.slice(0,4)} •••• ${a.slice(-4)}`:"••••"}function ol(e){return e.replace(/\D/g,"").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}function sl(e){const t=Rt(e),a=t.replace(/[\s-]/g,"");return/^1[3-9]\d{9}$/.test(a)?`${a.slice(0,3)} ${a.slice(3,7)} ${a.slice(7)}`:t}const mi=["至少 8 个字符","至少一个字母（a-z 或 A-Z）","至少一个数字（0-9）","至少一个符号，如 ! @ # $ %"],nd="!@#$%^&*()_-+={}[]|\\:;\"'<>,.?/~`";function fi(e){if(!e)return"请设置密码";const t=Ma(e);if(t<8)return"密码至少需要 8 个字符";if(t>64)return"密码不能超过 64 个字符";const a=e.normalize("NFKC"),n=/[A-Za-z]/.test(a),s=/[0-9]/.test(a),l=Array.from(e).some(i=>nd.includes(i));return!n||!s||!l?"密码需要包含字母、数字和英文符号":""}function sr(){return"https://docs.pacom.cn".trim()}function il(){const e=sr(),t=e.replace(/\/+$/,""),a="".trim()||e&&`${t}/policies/cookies-notice/privacy-notice`,n="".trim()||e&&`${t}/policies/terms-of-use`,s=(l,i)=>i?`<a class="au-consent-link" href="${o(i)}" target="_blank" rel="noopener noreferrer">${l}</a>`:`<span class="au-consent-unavailable">《${l}》（暂不可读）</span>`;return s("隐私保护声明",a)+`<span class="au-consent-last">和${s("使用条款",n)}</span>`}function ir(){const e=sr();return`
    <footer class="au-foot" aria-label="版权、法律与联系信息">
      <span class="au-copyright">© 2026 广州天环智能技术有限公司</span>
      <div class="au-foot-links">
        ${e?`<a href="${o(e)}" target="_blank" rel="noopener noreferrer">隐私和法律</a>`:""}
        <button type="button" data-act="open-contact">联系我们</button>
      </div>
    </footer>
  `}function lr(e){return`
    <div class="au-account-scrim" data-role="modal-scrim">
      <section class="au-account-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
        <div class="dh">
          <h2 id="au-dlg-title">联系我们</h2>
          <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Ao}</button>
        </div>
        <div class="db">
          <p class="au-dlead">如需账户协助、机构开通或现场部署技术支持，请通过官方支持邮箱联系 PACOM 团队。</p>
          <div class="au-contact-card">
            <div class="au-contact-main">
              <span class="au-contact-icon" aria-hidden="true">${Qc}</span>
              <div class="au-contact-meta">
                <span class="au-contact-label">支持邮箱</span>
                <span class="au-contact-value">support@pacom.cn</span>
              </div>
            </div>
            <button type="button" class="au-copy-btn " data-act="copy-support" aria-label="复制支持邮箱">
              ${`${xo}<span>复制</span>`}
            </button>
          </div>
          <p class="au-contact-note">工作日 09:00–18:00 响应</p>
        </div>
        <div class="df">
          <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">关闭</button>
          <a class="au-dlg-btn au-dlg-btn--primary" href="mailto:support@pacom.cn">${ed}<span>发送邮件</span></a>
        </div>
      </section>
    </div>
  `}function Gn(e,t,a){const n=a.length>1?a.map(s=>`<span class="au-info-l au-info-li">${o(s)}</span>`).join(""):o(a[0]??"");return`
    <span class="au-field-info-wrap">
      <button type="button" class="au-field-info-trigger" data-info-preview data-info-trigger="${o(e)}" aria-label="${o(t)}" aria-expanded="false" aria-haspopup="dialog" aria-controls="${o(e)}">
        ${Jc}
      </button>
      <span id="${o(e)}" class="pacom-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="${o(t)}" hidden>
        <span class="pacom-info-title">${o(t)}</span>
        <span class="ws-info-text">${n}</span>
      </span>
    </span>
  `}function rr(e){e.querySelectorAll("[data-space-resize]").forEach(t=>{t.dataset.resizeBound!=="1"&&(t.dataset.resizeBound="1",t.addEventListener("pointerdown",a=>{if(t.disabled)return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=a.clientY,i=s.getBoundingClientRect().height,d=parseFloat(getComputedStyle(s).minHeight)||72;try{t.setPointerCapture(a.pointerId)}catch{}const v=c=>{s.style.height=`${Math.max(d,Math.round(i+c.clientY-l))}px`},k=()=>{t.removeEventListener("pointermove",v),t.removeEventListener("pointerup",k),t.removeEventListener("pointercancel",k)};t.addEventListener("pointermove",v),t.addEventListener("pointerup",k),t.addEventListener("pointercancel",k)}),t.addEventListener("keydown",a=>{if(t.disabled||a.key!=="ArrowUp"&&a.key!=="ArrowDown")return;const n=t.dataset.spaceResize,s=n?document.getElementById(n):null;if(!(s instanceof HTMLTextAreaElement)||s.disabled)return;a.preventDefault();const l=parseFloat(getComputedStyle(s).minHeight)||72,i=Math.max(l,Math.round(s.getBoundingClientRect().height+(a.key==="ArrowDown"?16:-16)));s.style.height=`${i}px`}))})}function cr(e){const t=e.querySelector(".au-split"),a=e.querySelector(".au-left");if(!t||!a)return()=>{};const n=()=>{const i=a.scrollHeight-a.clientHeight-a.scrollTop;t.classList.toggle("has-scroll-more",i>6)};a.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n);const s=typeof ResizeObserver<"u"?new ResizeObserver(n):null;if(s){s.observe(a);const i=a.querySelector(".au-center");i&&s.observe(i)}n();const l=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(l),a.removeEventListener("scroll",n),window.removeEventListener("resize",n),s?.disconnect()}}function dr(e,t="support@pacom.cn"){const a=e.querySelector('[data-act="copy-support"]');if(!a)return()=>{};let n=null;const s=()=>{navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).catch(()=>{}),a.classList.add("is-copied"),a.innerHTML=`${nr}<span>已复制</span>`,n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{n=null,document.contains(a)&&(a.classList.remove("is-copied"),a.innerHTML=`${xo}<span>复制</span>`)},1800)};return a.addEventListener("click",s),()=>{a.removeEventListener("click",s),n!==null&&(window.clearTimeout(n),n=null)}}function pr(e){if(!e)return()=>{};const t='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',a=n=>{if(n.key!=="Tab")return;const s=Array.from(e.querySelectorAll(t)).filter(v=>!v.closest("[hidden]")&&v.offsetParent!==null);if(s.length===0){n.preventDefault(),e.focus();return}const l=s[0],i=s[s.length-1],d=document.activeElement;n.shiftKey?(!d||d===l||!e.contains(d))&&(n.preventDefault(),i.focus()):(!d||d===i||!e.contains(d))&&(n.preventDefault(),l.focus())};return e.addEventListener("keydown",a),()=>{e.removeEventListener("keydown",a)}}const hs={北京市:["北京市"],天津市:["天津市"],河北省:["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"],山西省:["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"],内蒙古自治区:["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"],辽宁省:["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"],吉林省:["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"],黑龙江省:["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"],上海市:["上海市"],江苏省:["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"],浙江省:["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"],安徽省:["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"],福建省:["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"],江西省:["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"],山东省:["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"],河南省:["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"],湖北省:["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"],湖南省:["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"],广东省:["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"],广西壮族自治区:["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"],海南省:["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"],重庆市:["重庆市"],四川省:["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"],贵州省:["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"],云南省:["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"],西藏自治区:["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"],陕西省:["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"],甘肃省:["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"],青海省:["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族自治州"],宁夏回族自治区:["银川市","石嘴山市","吴忠市","固原市","中卫市"],新疆维吾尔自治区:["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"],台湾省:["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县"],香港特别行政区:["香港特别行政区"],澳门特别行政区:["澳门特别行政区"]},od=["办公","商业","酒店","医疗","教育","科研","文化体育","住宅","工业","数据中心","混合用途","其他"],ur={"Asia/Shanghai":"中国标准时间（UTC+08:00）","Asia/Hong_Kong":"香港时间（UTC+08:00）","Asia/Macau":"澳门时间（UTC+08:00）","Asia/Taipei":"台北时间（UTC+08:00）",UTC:"协调世界时（UTC）"},sd=[...new Set([...Object.keys(ur),...Intl.supportedValuesOf?.("timeZone")??[]])],mr=e=>ur[e]??e;function id(e){return{香港特别行政区:"Asia/Hong_Kong",澳门特别行政区:"Asia/Macau",台湾省:"Asia/Taipei"}[e]??"Asia/Shanghai"}function Sa(e,t){return e==="online"?{label:"在线",cls:"pacom-badge--online",dot:"pacom-dot--online"}:e==="degraded"?{label:"信号降级",cls:"pacom-badge--warning",dot:"pacom-dot--warning"}:e==="unknown"?{label:t?"状态未知":"待入网",cls:"pacom-badge--neutral",dot:"pacom-dot--offline"}:{label:"离线",cls:"pacom-badge--critical",dot:"pacom-dot--critical"}}function ld(e){return{updateProject:!!e.updateProject,spatial:!!(e.createProject&&e.upsertFloor&&e.upsertZone),createBuilding:!!e.createBuildingWithFloors,createDevice:!!e.createDeploymentDevice,manageDevice:!!(e.updateDeploymentDevice&&e.deleteDeploymentDevice),lightMarkers:!!(e.addLightMarker&&e.deleteLightMarker),meshRoles:!!e.updateMeshRole,edgeSync:!!e.syncEdgeGateway,deviceParams:!!(e.getDeviceParams&&e.saveDeviceParams&&e.getFloorCurrentSignature),deviceGroups:!!(e.upsertDeviceGroup&&e.deleteDeviceGroup),floorDocs:!!e.attachFloorDoc,manageDocs:!!(e.deleteFloorDoc&&e.updateFloorDocCategory),manageConnections:!!(e.upsertConnection&&e.deleteConnection),restartEdge:!!e.restartEdgeService,stageSnapshot:!!e.saveDeliveryStageSnapshot,signOffDelivery:!!e.signOffDeliveryBatch,rejectDelivery:!!e.rejectDeliveryBatch,deferredFloors:!!e.toggleFloorDeferred}}function ca(e){return(e instanceof Error?e.message:String(e)).replace(/^\s*(?:400|401|403|404|409|500)\s+[A-Z_]+:\s*/i,"").trim()}const Bn={project_config:{title:"项目配置",subtitle:"管理项目、楼宇、楼层图和功能区。",granularity:"floor"},device_marking:{title:"设备标记",subtitle:"在楼层图上标记设备、灯点和回路，核对安装位置。",granularity:"floor"},device_list:{title:"设备清单",subtitle:"查看当前范围的设备、绑定关系和在线状态。",granularity:"floor"},device_groups:{title:"设备分组",subtitle:"维护端侧蓝牙 Mesh 自治联动组与云端业务分组，支持成员编排与群组试控。",granularity:"floor"},device_network:{title:"设备网络",subtitle:"查看无线蓝牙 Mesh 通信树与业务供能流向，执行网络体检与边缘网关同步。",granularity:"floor"},connections:{title:"系统接入",subtitle:"查看范围内的接入通道、端点和点位映射。",granularity:"floor"},acceptance:{title:"配置进度",subtitle:"核对本期楼层、待处理事项与交付记录。",granularity:"floor"}},ls={pending:{label:"待测通",cls:"pacom-badge--neutral"},connected:{label:"已连通",cls:"pacom-badge--online"},degraded:{label:"通信降级",cls:"pacom-badge--warning"},disconnected:{label:"已断开",cls:"pacom-badge--critical"}},ko={gateway:"网关 / 适配器",lighting:"照明回路",hvac:"暖通空调",sensor:"环境传感",meter:"智能电表"},Kn={lab:"实验区",office:"办公区",meeting:"会议室",corridor:"走廊 / 公区",utility:"机房 / 后勤",outdoor:"露台 / 活动区",unclassified:"未分类"},vi=[{key:"sensor",label:"智能传感器",category:"sensor",defaultProxy:!0,defaultRelay:!1,hint:"建议每层启用 2–3 个 Proxy，空旷 20–30m 按需开 Relay"},{key:"panel_3",label:"三控开关面板",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"建议关闭 Proxy/Relay 防止广播干扰，自动生成回路灯点"},{key:"driver",label:"调光驱动器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"支持亮度调光，自动生成 1 个回路灯点"},{key:"breaker",label:"智能断路器",category:"lighting",defaultProxy:!1,defaultRelay:!1,hint:"用于非调光照明回路改造"},{key:"adapter",label:"蓝牙适配器",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"Mesh 网络收发中心，默认关闭 Proxy/Relay"},{key:"gateway",label:"边缘网关",category:"gateway",defaultProxy:!1,defaultRelay:!1,hint:"承载云边同步与本地自治"},{key:"repeater",label:"纯中继器",category:"gateway",defaultProxy:!1,defaultRelay:!0,hint:"混凝土墙 / 拐角弱信号区专用中继，默认开启 Relay"},{key:"hvac",label:"空调内机",category:"hvac",defaultProxy:!1,defaultRelay:!1,hint:"经空调网关有线接入，不加入蓝牙 Mesh"},{key:"meter",label:"智能电表",category:"meter",defaultProxy:!1,defaultRelay:!1,hint:"经 485 / 通讯管理机有线接入"}],fr=[{key:"lab_std",label:"标准实验层",items:[{suffix:"东侧实验区",category:"lab"},{suffix:"西侧实验区",category:"lab"},{suffix:"核心走廊与管井",category:"corridor"}]},{key:"office_std",label:"标准办公层",items:[{suffix:"开放办公区",category:"office"},{suffix:"会议室",category:"meeting"},{suffix:"公共走廊与茶水区",category:"corridor"}]},{key:"lobby_1f",label:"首层大堂",items:[{suffix:"入口大堂与展厅",category:"corridor"},{suffix:"配电与后勤机房",category:"utility"}]},{key:"roof_plant",label:"屋面设备层",items:[{suffix:"空调主机区",category:"utility"},{suffix:"水泵与排风设备区",category:"utility"}]}],gi=["bacnet_ip","modbus_tcp","modbus_rtu","knx","mqtt","dali"],rd=new Set(["bacnet_ip","modbus_tcp","modbus_rtu","knx"]);function rn(e){return!(e.category==="hvac"||e.category==="meter"||e.category!=="gateway"&&e.hardwareBinding&&rd.has(e.hardwareBinding.protocol))}function vr(e){return`mesh-${e.replace(/[^a-z0-9]/gi,"").slice(-4).toLowerCase()||"01"}`}function Xo(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面")||t.includes("屋顶")||t.includes("天面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")||t.includes("地下")||t.includes("负")?-Math.abs(n):n}const ll={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12,十三:13,十四:14,十五:15,十六:16,十七:17,十八:18,十九:19,二十:20,二十一:21,二十二:22,二十三:23,二十四:24,二十五:25},bi={mesh_auto:["灯光联动组（传感-面板）","调光器群控组"],cloud_biz:["空调业务组","行政 / 标牌管控组","跨区综合管控组"]},cd=["竣工图纸","回路图纸","点位清单","设备手册","调试记录","其他资料"];function dd(e){const t=e.toLowerCase();return t.endsWith(".xlsx")||t.endsWith(".xls")||t.endsWith(".csv")?"点位清单":t.endsWith(".doc")||t.endsWith(".docx")?"设备手册":t.endsWith(".dwg")||t.endsWith(".dxf")||t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".jpeg")||t.endsWith(".webp")?"竣工图纸":t.endsWith(".pdf")?t.includes("手册")||t.includes("维保")?"设备手册":t.includes("回路")?"回路图纸":"竣工图纸":"其他资料"}function On(e){const a=e.trim().replace(/\.[a-z0-9]{1,6}$/i,""),n=a.toUpperCase();if(/(?:^|[^A-Z0-9])(RF|ROOF)(?:[^A-Z0-9]|$)/.test(n)||/屋面|屋顶|天面/.test(a))return"RF";const s=n.match(/(?:^|[^A-Z0-9])B0*(\d+)F?(?:[^A-Z0-9]|$)/);if(s)return`B${Number(s[1])}`;const l=a.match(/(?:地下|负)(0*\d+|[一二三四五六七八九十]+)(?:层|楼)?/);if(l){const k=/^\d+$/.test(l[1])?Number(l[1]):ll[l[1]];if(k)return`B${k}`}if(/首层|一层/.test(a))return"1F";const i=n.match(/(?:^|[^A-Z0-9])0*(\d+)F(?:[^A-Z0-9]|$)/);if(i)return`${Number(i[1])}F`;const d=n.match(/(?:^|[^A-Z0-9])F0*(\d+)(?:[^A-Z0-9]|$)/);if(d)return`${Number(d[1])}F`;const v=a.match(/(0*\d+|[一二三四五六七八九十]+)(?:层|楼)/);if(v){const k=/^\d+$/.test(v[1])?Number(v[1]):ll[v[1]];if(k)return`${k}F`}return null}function gr(e){return new Promise((t,a)=>{const n=new FileReader;n.onload=()=>typeof n.result=="string"?t(n.result):a(new Error("无法读取图片内容")),n.onerror=()=>a(new Error(`读取文件「${e.name}」失败`)),n.readAsDataURL(e)})}async function rs(e,t=1600,a=.82){if(!e.size||e.type&&!e.type.startsWith("image/"))throw new Error("请选择有效的楼层图或图片文件");const n=await gr(e);return typeof document>"u"?n:new Promise((s,l)=>{const i=new Image;i.onload=()=>{if(!i.naturalWidth||!i.naturalHeight){l(new Error("图片无法解码，请重新选择文件"));return}if(e.size<140*1024){s(n);return}try{const d=Math.min(1,t/Math.max(i.naturalWidth||1,i.naturalHeight||1)),v=Math.max(1,Math.round(i.naturalWidth*d)),k=Math.max(1,Math.round(i.naturalHeight*d)),c=document.createElement("canvas");c.width=v,c.height=k;const p=c.getContext("2d");if(!p){s(n);return}p.drawImage(i,0,0,v,k);const y=c.toDataURL("image/webp",a);s(y.length>0&&y.length<n.length?y:n)}catch{s(n)}},i.onerror=()=>l(new Error("图片无法解码，请移除后重新选择文件")),i.src=n})}function rl(e){const t=e.name.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.name.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.name.trim();return a.length>9?`${a.slice(0,8)}…`:a}function br(e,t,a){return e.status!=="frozen"?!1:!e.deviceCount||e.verifiedCount!==e.deviceCount||!t?!0:t.snapshotSource==="legacy_missing"||!t.configSignature||!t.fttPassedAt||!Vr(t.devices,e.deviceCount,a)}function pd(e,t){if(t.status!=="frozen")return!1;if(e.buildingDeliveries.some(l=>l.floorId===t.floorId&&l.id!==t.id&&l.status!=="draft"&&l.frozenAt>t.frozenAt)||e.planChangeAlerts[t.floorId]||e.edgeSyncByFloor[t.floorId]?.dirty)return!0;const n=e.deliverySnapshotMetaMap[t.id],s=e.floorCurrentSignatures[t.floorId];return!!(n&&n.snapshotSource!=="legacy_missing"&&s&&n.configSignature!==s)}function ji(e,t){const a=e.floorCurrentSignatures[t];if(!a||e.floorGateReadErrors?.[t]||e.planChangeAlerts[t]||e.edgeSyncByFloor[t]?.dirty)return null;for(const n of e.buildingDeliveries){if(n.floorId!==t||n.status==="draft")continue;const s=e.deliverySnapshotMetaMap[n.id];if(s&&s.snapshotSource!=="legacy_missing"&&s.devices.length>0&&s.configSignature===a&&(n.status==="delivered"||!br(n,s,e.isDemoMode?"demo":"live")))return{batch:n,status:n.status==="delivered"?"delivered":"frozen"}}return null}function sn(e,t,a){const n=a??e.deliverySnapshotMetaMap[t.id]??null,s=e.floorCurrentSignatures[t.floorId],l=pd(e,t)||t.status==="frozen"&&!!(s&&n?.configSignature&&s!==n.configSignature),i=!l&&br(t,n,e.isDemoMode?"demo":"live"),d=t.status==="draft"&&!!(n?.rejectedAt||n?.rejectReason),v=ji(e,t.floorId),k=v?.batch.versionTag??"—";if(t.status==="delivered")return{actionLabel:"已交付",badgeLabel:"已交付",badgeCls:"pacom-badge--online",validityLabel:v?.batch.id===t.id?"当前有效（已签收交付）":"历史已交付（后续已有新变更）",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:k};if(t.status==="draft")return{actionLabel:d?"已退回整改":"阶段留档",badgeLabel:d?"已退回":"阶段留档",badgeCls:d?"pacom-badge--critical":"pacom-badge--warning",validityLabel:d?"已退回整改（不可签收）":"施工过程留档（不可签收）",superseded:!1,missingEvidence:!1,isRejected:d,canSignOff:!1,latestEffectiveVersion:k};if(l)return{actionLabel:"已冻结",badgeLabel:"已过期",badgeCls:"pacom-badge--neutral",validityLabel:"已过期（现场已变更或被新版替代）",superseded:!0,missingEvidence:!1,isRejected:!1,canSignOff:!1,latestEffectiveVersion:k};if(i)return{actionLabel:"已冻结",badgeLabel:"缺证据",badgeCls:"pacom-badge--warning",validityLabel:"缺原始证据或核验不完整（仅限查阅）",superseded:!1,missingEvidence:!0,isRejected:!1,canSignOff:!1,latestEffectiveVersion:k};const c=e.tree.floors.find(S=>S.id===t.floorId),p=e.tree.buildings.find(S=>S.id===c?.buildingId),y=e.session.scope,x=!!(s&&n?.configSignature===s&&!e.floorGateReadErrors?.[t.floorId]),g=e.deferredFloorIds.has(t.floorId);return{actionLabel:"已冻结",badgeLabel:x?g?"已暂缓":"待签收":"待核实",badgeCls:"pacom-badge--accent",validityLabel:x?g?"本层已暂缓本期交付":"当前有效（待接收方签收）":"尚未核实当前配置与交付条件，请重新读取",superseded:!1,missingEvidence:!1,isRejected:!1,canSignOff:!!(x&&!g&&y.canReceiveDelivery&&!y.allowedZoneIds?.length&&p?.projectId===t.projectId&&y.allowedProjectIds.includes(t.projectId)&&y.allowedBuildingIds.includes(p.id)&&y.allowedFloorIds.includes(t.floorId)),latestEffectiveVersion:k}}function hr(e,t,a){const n=a??eo(e,t);if(n.deviceLoadState==="forbidden")return{label:"无权查看",cls:"pacom-badge--warning",currentVersionTag:"",curDelivery:null};if(n.deviceLoadState==="error")return{label:"读取失败",cls:"pacom-badge--critical",currentVersionTag:"",curDelivery:null};const s=e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]),l=n.deferred?null:ji(e,t),i=n.deferred?"本期不纳入":l?.status==="delivered"?"已交付":l?.status==="frozen"?"待签收":n.readyForFormalFreeze?"可正式冻结":n.planAlert?"换图待核对":s.length>0?!n.fttRecord&&!n.syncDirty&&n.placedCount===s.length&&n.boundVerifiedCount===s.length&&n.onlineCount===s.length?"待执行自检":"实施中":"待配置",d=n.deferred?"pacom-badge--neutral":l?.status==="delivered"||n.readyForFormalFreeze?"pacom-badge--online":l?.status==="frozen"?"pacom-badge--accent":s.length>0?"pacom-badge--warning":"pacom-badge--neutral";return{label:i,cls:d,currentVersionTag:l?.batch.versionTag??"",curDelivery:l}}function eo(e,t){const a=e.tree.floors.find(M=>M.id===t),n=e.floorDeviceLoadState?.[t],s=n?.state??"loaded",l=n?.message,i=s==="loaded"?e.buildingDevicesByFloor.get(t)??(t===e.activeFloorId?e.floorDevices:[]):[],d=e.deferredFloorIds.has(t),v=!!a?.plan,k=i.filter(M=>!!M.planPoint).length,c=i.filter(M=>M.physicalInstalled&&!!M.hardwareBinding).length,p=i.filter(M=>M.connectivity==="online").length,y=e.edgeSyncByFloor[t]??(t===e.activeFloorId?e.edgeSync:void 0),x=!y||y.dirty||!y.lastSyncedAt,g=e.planChangeAlerts[t]??null,S=Ln(a),f=e.floorFttRecords[t],m=f?.edgeSyncVersion!=null?f.edgeSyncVersion===y?.version:!!(f?.configSignature&&f.configSignature===e.floorCurrentSignatures?.[t]),b=!x&&!g&&!S&&m&&f?.floorId===t&&f.deviceCount===i.length&&Number.isFinite(Date.parse(f.passedAt))?f:null,w=[];return e.floorCurrentSignatures?.[t]||w.push("尚未读取楼层配置版本"),e.floorGateReadErrors?.[t]&&w.push(e.floorGateReadErrors[t]),e.session.scope.allowedZoneIds?.length&&w.push("全层验收需要完整楼层权限"),d||(s==="forbidden"?w.push(l||"无权查看本层设备（403）"):s==="error"?w.push(l||"设备列表加载失败"):(v||w.push("待上传平面底图"),i.length===0&&w.push("本层尚无登记设备"),i.length>0&&k<i.length&&w.push(`未标记 ${i.length-k} 台`),i.length>0&&c<i.length&&w.push(`待绑定或复核 ${i.length-c} 台`),i.length>0&&p<i.length&&w.push(`待入网或离线 ${i.length-p} 台`),x&&w.push("待同步边缘配置"),g&&w.push("换图后待核对点位"),S&&w.push("管理边界待复核"),a&&e.tree.zones.some(M=>M.floorId===t&&to(M,a))&&w.push("功能区轮廓待复核"),i.length>0&&!b&&w.push("尚未通过全层自检（FTT）"))),{hasPlan:v,deviceLoadState:s,deviceLoadError:l,deviceCount:i.length,placedCount:k,boundVerifiedCount:c,onlineCount:p,syncDirty:x,planAlert:g,fttRecord:b,deferred:d,blockers:w,readyForFormalFreeze:!d&&s==="loaded"&&i.length>0&&w.length===0}}function ud(e,t){return(e.pointMappings??[]).map(a=>{const n=t.find(i=>i.id===a.deviceId&&i.projectId===e.projectId&&(!e.floorId||i.floorId===e.floorId)),s=n?.telemetry[a.pointKey],l=!!s&&s.value!=null&&Number.isFinite(Date.parse(s.collectedAt));return{deviceId:n?.id??"",deviceName:n?.name??"设备资料不可用",pointName:s?.label??a.pointKey,value:l?`${s.value}${s.unit?" "+s.unit:""}`:"暂无采样",interval:"",lastSeen:l?s.collectedAt:"",quality:l?s.stale?"delayed":"online":"unknown"}})}function ks(e,t){if(e.managedFloorMode==="selected")return[];const a=new Set(t.map(s=>s.kind==="roof"?"RF":s.kind==="below"?`B${Math.abs(s.level)}`:`${s.level}F`)),n=[];for(let s=1;s<=e.aboveFloors;s+=1){const l=`${s}F`;a.has(l)||n.push({kind:"above",level:s,name:l})}for(let s=1;s<=e.belowFloors;s+=1){const l=`B${s}`;a.has(l)||n.push({kind:"below",level:-s,name:l})}return e.hasRoof&&!a.has("RF")&&n.push({kind:"roof",level:99,name:"RF"}),n}function En(e,t){return`<button type="button" class="dep-info-btn" data-info-note="${o(t)}" aria-haspopup="dialog" aria-label="${o(e)}" aria-expanded="false">${Fe("info",14)}</button>`}function md(e){const t=e.manual??ss(e.position.location),a=["CGCS2000","WGS84","GCJ02"];return`<details class="reg-coordinate-editor" data-manual-position ${t.open?"open":""}>
    <summary>手动输入坐标</summary>
    <div class="reg-region">
      <label><span class="reg-label">经度（°）</span><input class="pacom-input" type="number" step="any" min="-180" max="180" name="pLng" value="${o(t.lng)}"></label>
      <label><span class="reg-label">纬度（°）</span><input class="pacom-input" type="number" step="any" min="-90" max="90" name="pLat" value="${o(t.lat)}"></label>
    </div>
    <label><span class="reg-label">原始坐标系</span><select name="pCrs" class="pacom-select"><option value="">选择坐标来源</option>
      ${a.map(n=>`<option value="${n}" ${t.crs===n?"selected":""}>${Co(n)}</option>`).join("")}</select></label>
    <p class="reg-hint" data-coordinate-error role="status" hidden></p>
    <div class="reg-manual-actions"><label data-manual-confirm hidden><input type="checkbox" name="pConfirmLocation"><span></span></label>
      <button type="button" class="reg-text-action" data-reset-coordinates hidden>撤销坐标修改</button></div>
  </details>`}function fd(e,t,a){const n=e.querySelector("[data-manual-position]"),s=S=>n.querySelector(`[name="${S}"]`),l=s("pLng"),i=s("pLat"),d=s("pConfirmLocation"),v=n.querySelector("[name=pCrs]"),k=n.querySelector("[data-manual-confirm]"),c=n.querySelector("[data-coordinate-error]"),p=n.querySelector("[data-reset-coordinates]");function y(){const S=ss(t.position.location);t.manual={...S,open:n.open},l.value=S.lng,i.value=S.lat,v.value=S.crs,d.checked=!1}function x(){n.hidden=t.position.open;const S=t.manual,f=S&&pi(S,t.position.location);p.hidden=!f?.changed,k.hidden=!(f?.changed&&f.valid),d.checked=!k.hidden&&!!S?.confirmed,k.querySelector("span").textContent=f?.point?"确认使用这组坐标":"确认清除项目坐标",c.hidden=!f?.changed||f.valid,c.textContent=!S?.crs&&S?.lng&&S.lat?"请选择这组坐标的原始坐标系。":"请成对填写有效经纬度，或同时清空两项。"}const g=S=>{t.manual||(t.manual=ss(t.position.location));const f=t.manual;(f.lng!==l.value||f.lat!==i.value||f.crs!==v.value)&&(f.confirmed=!1),Object.assign(f,{lng:l.value,lat:i.value,crs:v.value,open:n.open,badInput:l.validity.badInput||i.validity.badInput}),S.target===d&&(f.confirmed=d.checked),x()};return n.addEventListener("input",g),n.addEventListener("change",g),n.addEventListener("toggle",()=>{n.isConnected&&((t.manual??=ss(t.position.location)).open=n.open)}),p.onclick=()=>{y(),x(),a(),l.focus()},x(),{sync:x,reset:y,invalidate(){t.manual&&(t.manual.confirmed=!1)},preview(){const S=t.manual&&pi(t.manual,t.position.location);return S?.changed&&S.valid&&t.manual?.confirmed?S.point??void 0:t.position.location}}}function Ks(e){return{requestId:crypto.randomUUID(),name:e?.name??"",projectType:e?.projectType??"",province:e?.province??"",city:e?.city??"",address:e?.address??"",timezone:e?e.timezone||"":"Asia/Shanghai",manualTimezone:!!e,description:e?.description??"",imageUrl:e?.imageUrl,position:{location:e?.location,needsReview:!1,open:!1,zoom:15}}}function vd(e){const t=e.name.trim();return!t||e.position.needsReview||e.position.pending?null:{name:t,requestId:e.requestId,projectType:e.projectType||void 0,province:e.province||void 0,city:e.city||void 0,address:e.address.trim()||void 0,timezone:e.timezone,description:e.description.trim()||void 0,imageUrl:e.imageUrl||void 0,location:e.position.location}}function yr(e,t,a){const{location:n,pending:s,needsReview:l,open:i}=e.position,d=e.manual&&pi(e.manual,n),v=(c,p)=>({status:c,reason:p,next:void 0});if(s)return v("落点待确认","请确认落点，或仅保留地址");if(d?.changed){if(i)return v("已保留手工坐标草稿，请确认或取消地图选点。","请确认或取消地图选点");if(!d.valid||!e.manual?.confirmed)return v("手工坐标待确认","请核对手工坐标");const c=d.point?{...d.point,confirmed:!0,confirmedAt:a}:null;return{status:c?`待保存 · ${Qi(c)} · 坐标系 ${Co(c.crs)}`:"保存后将清除项目坐标",reason:"",next:c}}if(l&&!(t?.location&&Ss(t.location,n)))return v("地址已更改，请重新核对落点","请确认落点，或仅保留地址");let k="";if(l)k="地址已更改，原落点将保留";else if(n){const c=Qi(n);k=c?`${n.confirmed?"已确认":"待核对"} · ${c} · 坐标系 ${Co(n.crs)}`:"坐标无效，请核对"}else t?.location&&(k="保存后将清除项目坐标");return{status:k,reason:"",next:n}}function cl(e,t,a){const{reason:n,next:s}=yr(e,t,a);if(!e.name.trim()||n)return null;const l={};for(const i of["name","projectType","province","city","address","timezone","description"]){const d=e[i].trim();d!==(t[i]??"").trim()&&(l[i]=d)}return(e.imageUrl||"")!==(t.imageUrl||"")&&(l.imageUrl=e.imageUrl||""),(!Ss(s,t.location)||s?.confirmed&&!t.location?.confirmed)&&(l.location=s??null),l}function go(e,t,a,n=s=>s){const s=t&&!e.includes(t)?[t,...e]:e;return(a===void 0?"":`<option value="">${o(a)}</option>`)+s.map(l=>`<option value="${o(l)}"${l===t?" selected":""}>${o(n(l))}</option>`).join("")}function dl(e,t,a){const n=a?"编辑项目":"创建项目",s=a?"保存更改":"创建项目";return`<dialog class="dep-modal-scrim reg-dialog" data-modal-scrim role="dialog" aria-modal="true" aria-label="${n}">
    <form class="dep-modal-card dep-object-form reg-form" ${a?`data-save-project="${o(a.project.id)}"`:"data-create-project"} novalidate>
      <header class="dep-modal-head"><div><h3 class="dep-modal-title">${n}</h3>
        ${t?`<p class="reg-org">所属机构　${o(t)}</p>`:""}</div>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Fe("x",16)}</button></header>
      <div class="dep-modal-body"><div class="reg-fields">
        <div class="dep-modal-error" role="alert" data-object-error>${o(e.saveError||a?.error||"")}</div>
        <div><label for="reg-name">项目名称</label><input class="pacom-input" name="pName" id="reg-name" required autofocus autocomplete="off"
          value="${o(e.name)}" aria-describedby="reg-name-error"><p id="reg-name-error" class="reg-error" hidden>请输入项目名称。</p></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        <div><label for="reg-type">项目类型</label><select id="reg-type" name="pType" class="pacom-select">${go(od,e.projectType,"选择主要用途")}</select></div>
        <div role="group" aria-labelledby="reg-region-label"><span id="reg-region-label" class="reg-label">项目所在地</span><div class="reg-region">
          <select name="pProvince" class="pacom-select" aria-label="省级地区">${go(Object.keys(hs),e.province,"省级地区")}</select>
          <select name="pCity" class="pacom-select" aria-label="城市" ${e.province?"":"disabled"}>${go(hs[e.province]??[],e.city,"城市")}</select></div></div>
        <div><label for="reg-address">详细地址</label>${Uc()}${a?md(e):""}</div>
        <div><label for="reg-tz">项目时区</label><select id="reg-tz" name="pTimezone" class="pacom-select">${go(sd,e.timezone,a&&!e.timezone?"尚未设置":void 0,mr)}</select></div>
        ${a?.profileOnly?"</fieldset>":""}
        <div><label for="reg-description">项目说明</label><div class="ws-textarea-shell"><textarea id="reg-description" name="pDescription" rows="2">${o(e.description)}</textarea>
          <button type="button" class="ws-resize" data-space-resize="reg-description" aria-controls="reg-description" aria-label="调整项目说明高度，使用上下方向键"></button></div></div>
        ${a?.profileOnly?"<fieldset hidden disabled>":""}
        ${ui("project",a?"projCoverUpload":"newProjCover",e.imageUrl,e.filename)}
        ${a?.profileOnly?"</fieldset>":""}
        ${a?.deleteSection??""}
      </div></div>
      <footer class="dep-modal-foot"><button type="button" class="pacom-btn dep-modal-cancel" data-close-modals>取消</button>
        <span class="reg-submit-wrap"><button type="submit" class="pacom-btn reg-primary" aria-disabled="true" ${a?"disabled":""} aria-describedby="reg-submit-reason">${s}</button><span role="tooltip" id="reg-submit-reason"></span></span></footer>
    </form></dialog>`}function gd(e,t,a,n,s){const l=ye=>e.querySelector(ye),i=l("[name=pName]"),d=l("[name=pType]"),v=l("[name=pProvince]"),k=l("[name=pCity]"),c=l("[name=pAddr]"),p=l("[name=pTimezone]"),y=l("[name=pDescription]"),x=l("[type=submit]"),g=l("[data-object-error]"),S=l("[data-reg-drop]"),f=l("[data-object-image]"),m=l("[data-object-preview] img");let b=!1,w=!1;const M=n.kind==="edit"?n.project:void 0,Y=M?fd(e,t,ae):void 0,X=l(".reg-position"),ce=l("[data-position-text]");c.value=t.address;function ae(){Object.assign(t,{name:i.value,projectType:d.value,province:v.value,city:k.value,address:c.value,timezone:p.value,description:y.value}),Y?.sync();const{status:ye,reason:Le}=yr(t,M);X.hidden=!ye,ce.textContent=ye;const R=M&&cl(t,M);let T="";b?T=M?"正在保存项目":"正在创建项目":t.imageRead?T="正在读取图片":t.name.trim()?Le?T=Le:R&&!Object.keys(R).length&&(T="尚无更改"):T="请先填写项目名称",x.setAttribute("aria-disabled",String(!!T)),x.disabled=M?!!T:b,l("#reg-submit-reason").textContent=T,x.textContent=M?b?"正在保存…":"保存更改":b?"正在创建…":"创建项目";const H=w&&!t.name.trim();l("#reg-name-error").hidden=!H,i.setAttribute("aria-invalid",String(H))}function G(ye,Le,R=!1){R&&ye&&!Array.from(v.options).some(H=>H.value===ye)&&v.add(new Option(ye,ye)),v.value=ye;const T=hs[ye]??[];k.innerHTML=go(T,R||T.includes(Le)?Le:T.length===1?T[0]:"","城市"),k.disabled=!ye,t.manualTimezone||(p.value=id(ye))}function se(ye){ye.province&&Object.hasOwn(hs,ye.province)&&G(ye.province,ye.city??""),ye.point?c.value=ye.address??ye.label:c.value="",ae()}const we=Wc(e,t.position,a,()=>({province:v.value,city:k.value}),{apply:se,snapshot:()=>({province:v.value,city:k.value,address:c.value,timezone:p.value}),restore:ye=>{G(ye.province,ye.city,!0),c.value=ye.address,t.manualTimezone||(p.value=ye.timezone)}},ae,s,Y);v.onchange=()=>{G(v.value,""),we.regionChanged(),ae()},k.onchange=()=>{we.regionChanged(),ae()},p.onchange=()=>{t.manualTimezone=!0,ae()},e.addEventListener("input",ae),e.addEventListener("change",ae),rr(e),tr(e,s);function Oe(){t.imageUrl?m.src=t.imageUrl:m.removeAttribute("src"),m.hidden=!t.imageUrl,l("[data-remove-photo]").hidden=!t.imageUrl,S.classList.toggle("reg-has-image",!!t.imageUrl);const ye=t.imageUrl?"更换图片":"上传图片";l("[data-upload-caption]").textContent=ye,f.setAttribute("aria-label",ye),l("[data-image-caption]").textContent=t.filename||"支持 JPG、PNG、WebP"}const ge=l("[data-image-status]");function Ie(){const ye=t.imageRead;ge.textContent=ye?"正在读取图片…":t.imageError||"",ye&&ye.then(()=>{s.aborted||t.imageRead||(Oe(),ge.textContent=t.imageError||"",ae())})}function Ve(ye){if(!(!ye||b)){if(t.imageRead=void 0,t.imageError="",!["image/jpeg","image/png","image/webp"].includes(ye.type))t.imageError="请选择 JPG、PNG 或 WebP 图片。";else{const Le=rs(ye,1400,.82).then(R=>{t.imageRead===Le&&(t.imageUrl=R,t.filename=ye.name)},R=>{t.imageRead===Le&&(t.imageError=R instanceof Error?R.message:"无法读取图片，请重新选择。")}).finally(()=>{t.imageRead===Le&&(t.imageRead=void 0)});t.imageRead=Le}Ie(),ae()}}er(e,()=>b,Ve),l("[data-remove-photo]").onclick=()=>{t.imageRead=void 0,t.imageError="",t.imageUrl=t.filename=void 0,Oe(),ge.textContent="",ae(),f.focus({preventScroll:!0})},e.onsubmit=async ye=>{if(ye.preventDefault(),b||t.imageRead)return;if(w=!0,ae(),x.getAttribute("aria-disabled")==="true"){t.name.trim()?t.position.open?l("[data-map-canvas]").focus():t.manual?l("[data-manual-position] > summary").focus():l("[data-map-toggle]").focus():i.focus();return}const Le=e.ownerDocument.activeElement;b=!0,t.saveError=g.textContent="",ae(),e.setAttribute("aria-busy","true"),e.inert=!0;try{if(n.kind==="edit"){const R=cl(t,n.project,new Date().toISOString());R&&Object.keys(R).length&&await n.save(R)}else{const R=vd(t);R&&await n.save(R)}}catch(R){s.aborted||(t.saveError=g.textContent=R instanceof Error?R.message:"提交失败，请重试。",g.scrollIntoView({block:"nearest"}))}finally{s.aborted||(b=!1,e.removeAttribute("aria-busy"),e.inert=!1,ae(),Le instanceof HTMLElement&&e.contains(Le)&&Le.focus({preventScroll:!0}))}},Oe(),Ie(),ae()}function $r(e,t){const a=e.viewScope.level==="all-projects"&&e.tree.projects.find(n=>n.id===t.projectId);return[a&&a.name,t.name].filter(Boolean).join(" / ")}function bd(e,t){const a=t==="device"?"新增设备":"新建分组",n=ws(e.tree,e.viewScope).map(s=>{const l=e.sortedBuildingFloors(s.id).reverse();return l.length?`<optgroup label="${o($r(e,s))}">
      ${l.map(i=>`<option value="${o(i.id)}">${o(s.name+" / "+i.name)}</option>`).join("")}
    </optgroup>`:""}).join("");return`<dialog class="dep-modal-scrim" data-modal-scrim aria-label="${a}">
    <form class="dep-modal-card dep-modal-card--sm" data-target-floor-form>
      <div class="dep-modal-head">
        <h3 class="dep-modal-title">${a}</h3>
        <button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Fe("x",16)}</button>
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
  </dialog>`}function hd(e,t){const a=ws(e.tree,e.viewScope),n=e.activeNav==="device_marking"?"选择楼层，在对应图纸上标记设备。":e.activeNav==="device_groups"?"选择楼层，查看设备分组。":"选择楼层，查看设备网络和同步状态。";function s(l){const i=e.buildingDevicesByFloor.get(l.id)??[];if(e.activeNav==="device_groups"){const d=t.get(l.id);return d===void 0?"分组信息未提供":`${d} 个分组`}if(e.activeNav==="device_network"){const d=i.filter(v=>v.category==="gateway").length;return i.length?`${d} 网关 · ${i.length-d} 末端`:"暂无设备"}return l.plan?i.length?`${i.filter(d=>d.planPoint).length} / ${i.length} 台已标记`:"已传图 · 暂无设备":"待上传楼层图"}return`<section class="dep-floor-directory" aria-label="按楼宇选择楼层"><h3>选择楼层</h3><p class="pacom-row-sub">${n}</p>
    ${a.map(l=>{const i=e.sortedBuildingFloors(l.id).reverse();return`<section class="dep-directory-building"><header><h4>${o($r(e,l))}</h4><span>${i.length} 个楼层</span></header>
        ${i.length?`<div class="dep-directory-floors">${i.map(d=>{const v=s(d);return`<button type="button" data-deploy-floor="${o(d.id)}" aria-label="${o(Wa(e.tree,d.id,!0))}，${o(v)}">
            <strong>${o(d.name)}</strong><small>${o(v)}</small></button>`}).join("")}</div>`:'<p class="pacom-row-sub">尚无可用楼层</p>'}</section>`}).join("")}
    ${a.length?"":'<p class="pacom-empty-state">当前范围尚无可用楼宇</p>'}</section>`}function wr(e,t,a){const n=(s,l)=>`<button type="button" data-rail-scroll="${s}" aria-label="${l}">${Fe("chevron-down",12)}</button>`;return`<nav class="dep-floor-rail" aria-label="楼层选择器">${n("up","向上滚动楼层")}<div class="dep-rail-scroll"><div class="dep-rail-list" role="group" aria-label="选择楼层">${e.map(s=>`<button type="button" data-${a}="${o(s.id)}" data-rail-pick aria-label="${o(s.name)}" aria-pressed="${s.id===t}" tabindex="${s.id===t?0:-1}">${o(s.name.replace(/^(\d+)F$/i,"$1"))}</button>`).join("")}</div></div>${n("down","向下滚动楼层")}</nav>`}function yd(e,t){const a=e.location;if(!a?.confirmed||!Mo(a)||!no(a.crs))return null;const n="".trim();if(!n)return null;const s=a.crs;if(n.includes("{lng}")||n.includes("{lat}"))return n.replaceAll("{lng}",encodeURIComponent(String(a.lng))).replaceAll("{lat}",encodeURIComponent(String(a.lat))).replaceAll("{name}",encodeURIComponent(e.name)).replaceAll("{crs}",encodeURIComponent(s));const l=n.includes("?")?"&":"?",i=new URLSearchParams({lng:String(a.lng),lat:String(a.lat),name:e.name,crs:s});return`${n}${l}${i}`}function pl(e,t,a=1){if(!e.naturalWidth||!e.naturalHeight||!t.clientHeight||!t.clientWidth)return;const n=.85*a*Math.min(t.clientWidth/e.naturalWidth,t.clientHeight/e.naturalHeight);e.style.width=`${e.naturalWidth*n}px`,e.style.height="auto",e.dataset.fitReady="true"}function $d(e,t){const a=e.querySelector(".dep-floor-workbench"),n=e.querySelector('[data-role="dep-stage"]'),s=e.querySelector(".dep-floor-rail"),l=s?.querySelector(".dep-rail-scroll"),i=Array.from(s?.querySelectorAll("[data-rail-pick]")??[]),d=i.find(g=>g.getAttribute("aria-pressed")==="true");if(!a&&!n&&!s)return()=>{};function v(){if(a){a.classList.toggle("is-detail-closed",!t.detail);const S=a.querySelector(".dep-fit-area");S&&a.querySelectorAll(".dep-zone-image img,.dep-boundary-map img").forEach(f=>pl(f,S,t.floorZoom))}const g=n?.querySelector(".pacom-plan-img");g&&n&&pl(g,n)}function k(g){if(!l)return;const S=l.getBoundingClientRect(),f=g.getBoundingClientRect();f.top<S.top?l.scrollTop+=f.top-S.top:f.bottom>S.bottom&&(l.scrollTop+=f.bottom-S.bottom)}s?.addEventListener("keydown",g=>{if(!(g.target instanceof HTMLButtonElement))return;const S=i.indexOf(g.target);if(S<0)return;const f={ArrowUp:S-1,ArrowDown:S+1,Home:0,End:i.length-1}[g.key];if(f===void 0)return;g.preventDefault();const m=i[Math.max(0,Math.min(f,i.length-1))];i.forEach(b=>{b.tabIndex=b===m?0:-1}),m.focus({preventScroll:!0}),k(m)}),s?.querySelectorAll("[data-rail-scroll]").forEach(g=>g.onclick=()=>l?.scrollBy({top:(g.dataset.railScroll==="up"?-1:1)*Math.max(44,(l?.clientHeight??88)-44),behavior:"smooth"})),e.querySelectorAll("[data-spatial-zoom]").forEach(g=>g.onclick=()=>{t.floorZoom=g.dataset.spatialZoom==="reset"?1:Math.min(3,Math.max(.4,Math.round((t.floorZoom+Number(g.dataset.spatialZoom))*10)/10)),v()});const c=a?.querySelector("[data-floor-inspector]"),p=()=>{c&&(c.textContent=t.detail?"收起详情":"展开详情",c.setAttribute("aria-expanded",String(t.detail)))};c&&(c.onclick=()=>{t.detail=!t.detail,p(),v()},p());const y=new ResizeObserver(v);[a,a?.querySelector(".dep-fit-area"),n,l].forEach(g=>{g&&y.observe(g)});const x=new MutationObserver(()=>v());return a&&x.observe(a,{childList:!0,subtree:!0}),e.addEventListener("load",v,!0),v(),d&&k(d),()=>{y.disconnect(),x.disconnect(),e.removeEventListener("load",v,!0)}}function wd(){return`<div class="dep-spatial-tools" aria-label="画布工具"><button type="button" data-spatial-zoom="reset" aria-label="复位视角">${Fe("rotate-ccw",16)}</button><i aria-hidden="true"></i><button type="button" data-spatial-zoom="0.2" aria-label="放大">${Fe("plus",16)}</button><button type="button" data-spatial-zoom="-0.2" aria-label="缩小">${Fe("minus",16)}</button></div>`}function cn(e,t,a="layers",n="deployment",s=e){const l=n==="home"?"data-go-create-first-project":"data-open-new-proj";return`<section class="dep-first-project" aria-label="项目空状态">
    <span class="dep-first-icon" aria-hidden="true">${Fe(a,20)}</span>
    <h3>${s?"尚无项目":"暂无可访问的项目"}</h3>
    <p>${e?"创建项目后，即可创建楼宇并配置楼层。":"请联系机构管理员开通项目访问权限。"}</p>
    ${e&&t?`<button type="button" class="pacom-btn" ${l}="1">${Fe("plus",16)} 创建项目</button>`:n==="home"&&!e?'<button type="button" class="pacom-btn" data-go-account>查看账号与权限</button>':""}
  </section>`}function Sr(e,t=e.floorDevices){if(!t.length)return'<p class="pacom-empty-state">当前范围没有匹配设备</p>';const a=new Map(e.floorDevices.map(l=>[l.id,l])),n=new Set(t.map(l=>l.category==="gateway"?l.id:l.hardwareBinding?.gatewayId??"")),s=l=>{const i=Sa(l.connectivity,!!l.hardwareBinding),d=l.hardwareBinding,v=[e.tree.projects.find(k=>k.id===l.projectId)?.name,e.tree.buildings.find(k=>k.id===l.buildingId)?.name,e.tree.floors.find(k=>k.id===l.floorId)?.name].filter(Boolean).join(" / ");return`<button type="button" class="dep-graph-node" data-topo-jump="${o(l.id)}"><strong>${o(l.name)}</strong>${l.category==="gateway"?`<small>${o(v)}</small>`:""}<span>${o(e.getZoneLabel(l.logicalZoneId))} · ${o(i.label)}</span><small>${o(d?[d.protocol.toUpperCase(),d.networkAddress,d.portOrChannel].filter(Boolean).join(" / "):"待绑定")}</small></button>`};return`<div class="dep-binding-graph" aria-label="当前设备硬件绑定">${[...n].map(l=>{const i=a.get(l),d=t.filter(v=>v.category!=="gateway"&&(v.hardwareBinding?.gatewayId??"")===l);return`<div class="dep-graph-branch"><div class="dep-graph-root">${i?s(i):'<span class="dep-unknown-node">上游网关待登记</span>'}</div><ul class="dep-graph-targets">${d.map(v=>`<li data-binding-to="${o(v.id)}" class="${v.connectivity==="offline"?"is-offline":""}">${s(v)}</li>`).join("")}</ul></div>`}).join("")}</div>`}function Is(e,t,a,n){return`<div class="dep-review-switch pacom-tabs" role="group" aria-label="${o(e)}">${a.map(([s,l])=>`<button type="button" class="pacom-tab" data-${t}="${o(s)}" aria-pressed="${s===n}">${o(l)}</button>`).join("")}</div>`}function ul(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Sd(e){const{tree:t,canEdit:a,caps:n,viewScope:s}=e;if(!t.projects.length)return cn(a,n.spatial,"plug");const l=Wn(e.connections,s,e.session.scope),i=s.level==="all-projects"?t.projects.length:1,d=i-e.unreadConnectionProjects,v=e.unreadConnectionProjects>0,k=v?`<div class="pacom-alert-banner" role="status">已读取 ${d} / ${i} 个项目的通道。${d?"下方为已读取项目的小计。":"当前无法确定通道和点位数量。"} <button type="button" class="pacom-btn" data-retry-connections>重新读取</button></div>`:"",c=G=>[t.projects.find(se=>se.id===G.projectId)?.name,t.buildings.find(se=>se.id===G.buildingId)?.name,t.floors.find(se=>se.id===G.floorId)?.name].filter(Boolean).join(" / "),p=G=>o(bc(G,s.level==="floor"?t.floors.find(se=>se.id===G.floorId)?.name:void 0)),y=e.connSearch.trim().toLowerCase(),x=l.filter(G=>(e.connStatusFilter==="all"||(e.connStatusFilter==="attention"?bs(G):e.connStatusFilter===G.status))&&[G.name,G.protocol,G.endpoint,c(G)].some(se=>se.toLowerCase().includes(y))),g=l.filter(bs),S=x.find(G=>G.id===e.expandedConnId),f=[...e.buildingDevicesByFloor.values()].flat(),m=ul(a,n.manageConnections,"接入服务尚未提供编辑能力"),b=ul(a,e.canDiagnose,"诊断服务尚未接通"),w=G=>{const se=ud(G,f);return se.length?se.map(we=>`<div class="pacom-setting-row"><div><strong>${o(we.pointName)}</strong><div>${o(we.deviceName)} · ${o(we.value)} · ${o(we.lastSeen||"暂无采样时间")}${we.quality==="delayed"?" · 过期":""}</div></div>${we.deviceId?`<button class="pacom-btn" data-conn-jump-dev="${o(we.deviceId)}" data-conn-jump-floor="${o(f.find(Oe=>Oe.id===we.deviceId)?.floorId??"")}">定位设备</button>`:""}</div>`).join(""):'<p class="pacom-row-sub">尚无点位映射</p>'},M=G=>`<div class="dep-conn-ops"><button type="button" class="pacom-btn" data-ping-conn="${o(G.id)}" ${b}>测通</button><button class="pacom-btn" data-toggle-conn-row-menu="${o(G.id)}" aria-label="更多通道操作" aria-expanded="${e.connMenuOpenId===G.id}">更多</button>${e.connMenuOpenId===G.id?`<div class="dep-conn-actions"><button class="pacom-btn" data-copy-endpoint="${o(G.id)}" data-endpoint-val="${o(G.endpoint)}">复制端点</button><button class="pacom-btn" data-edit-conn="${o(G.id)}" ${m}>编辑</button><button class="pacom-btn" data-del-conn="${o(G.id)}" ${m}>删除</button></div>`:""}</div>`,Y=G=>`<span class="pacom-badge ${ls[G.status]?.cls}">${ls[G.status]?.label??"未知"}</span>`,X=G=>l.reduce((se,we)=>se+we[G],0),ce=`<div class="pacom-table-wrap dep-conn-table-wrap"><table class="pacom-table"><thead><tr><th>通道</th><th>协议</th><th>端点</th><th>登记点数</th><th>状态</th><th>操作</th></tr></thead><tbody>${x.map(G=>`<tr><td><strong>${p(G)}</strong>${s.level!=="floor"?`<small>${o(c(G))}</small>`:""}</td><td>${o(G.protocol.toUpperCase())}</td><td>${o(G.endpoint)}</td><td>${G.collectedPoints} 采集 / ${G.calculatedPoints} 计算</td><td>${Y(G)}</td><td><button class="pacom-btn" data-expand-conn="${o(G.id)}" aria-expanded="${S?.id===G.id}">点位</button>${M(G)}</td></tr>${S?.id===G.id?`<tr class="pacom-table-detail-row"><td colspan="6">${w(G)}</td></tr>`:""}`).join("")}</tbody></table></div>`,ae=`<div class="dep-review-split"><div class="dep-connection-graph">${x.map(G=>{const se=f.find(we=>we.id===G.gatewayId);return`<div class="dep-channel-path" data-channel="${o(G.id)}" data-state="${o(G.status)}"><span class="dep-graph-node ${se?"":"is-unknown"}">${o(se?.name??"网关映射待建立")}</span><i></i><button class="dep-graph-node" data-select-topo-conn="${o(G.id)}" aria-pressed="${S?.id===G.id}"><strong>${p(G)}</strong><small>${o(G.protocol.toUpperCase())} · ${o(G.endpoint)}</small>${Y(G)}</button><i></i><span class="dep-graph-node ${G.pointMappings?.length?"":"is-unknown"}">${G.pointMappings?.length?`已映射 ${G.pointMappings.length} 个点位`:"点位映射待建立"}</span></div>`}).join("")}</div>${S?`<aside class="dep-review-detail"><button class="pacom-btn dep-close-detail" data-expand-conn="${o(S.id)}" aria-label="关闭通道详情">×</button><h3>${p(S)}</h3><p>${o(c(S))}</p><p>端点　${o(S.endpoint)}</p><p>最近心跳　${o(S.lastHeartbeatAt||"暂无记录")}</p>${w(S)}${M(S)}${a?"":"<p>只读权限，可查看通道和点位。</p>"}</aside>`:""}</div>`;return`${k}<div class="dep-summary-strip"><span>通道连通 <b>${d?`${l.filter(G=>G.status==="connected").length} / ${l.length}`:"未知"}</b></span><span>登记采集点 <b>${d?X("collectedPoints"):"未知"}</b></span><span>登记计算点 <b>${d?X("calculatedPoints"):"未知"}</b></span></div>
    ${g.length?`<div class="dep-issue-line">${g.length} 条连接需检查 <button class="pacom-btn" data-inspect-connection="${o(g[0].id)}">查看异常连接</button></div>`:""}
    <div class="dep-review-toolbar">${Is("接入视图","conn-view",[["list","清单"],["topology","拓扑"]],e.connViewMode)}<input class="pacom-input" type="search" data-conn-search placeholder="搜索通道或端点" aria-label="搜索通道或端点" value="${o(e.connSearch)}"><select class="pacom-select" data-conn-status-filter aria-label="通道状态">${["all","attention","connected","degraded","disconnected","pending"].map(G=>`<option value="${G}" ${e.connStatusFilter===G?"selected":""}>${G==="attention"?"异常（降级或断开）":ls[G]?.label??"全部状态"}</option>`).join("")}</select></div>
    ${x.length?e.connViewMode==="list"?ce:ae:`<div class="pacom-empty-state">${d?v?"已读取的结果中没有匹配通道":"当前范围没有匹配通道":"通道列表暂时不可用"}</div>`}`}function xn(e){const t=e.viewScope;return ws(e.tree,t).flatMap(n=>e.sortedBuildingFloors(n.id).slice().reverse()).filter(n=>e.session.scope.allowedFloorIds.includes(n.id)&&(t.level!=="floor"||n.id===t.floorId))}function ml(e){const t=e.viewScope;return t.level==="all-projects"?"全部授权项目":[e.tree.projects.find(a=>a.id===t.projectId)?.name,t.level!=="project"&&e.tree.buildings.find(a=>a.id===t.buildingId)?.name,t.level==="floor"&&e.tree.floors.find(a=>a.id===t.floorId)?.name].filter(Boolean).join(" / ")}function xd(e){const{tree:t,caps:a}=e,n=e.canEdit&&!e.session.scope.allowedZoneIds?.length;if(t.projects.length===0)return cn(n,a.spatial,"clipboard-check");const s=xn(e),l=T=>Wa(t,T,e.viewScope.level==="all-projects"),i=e.buildingDeliveries.filter(T=>s.some(H=>H.id===T.floorId)),d=new Map(s.map(T=>[T.id,eo(e,T.id)])),v=s.filter(T=>!d.get(T.id)?.deferred),k=s.length-v.length,c=v.filter(T=>!!T.plan).length,p=v.filter(T=>d.get(T.id)?.deviceLoadState==="loaded"),y=v.length-p.length,x=p.flatMap(T=>e.buildingDevicesByFloor.get(T.id)??[]),g=x.filter(T=>!!T.planPoint).length,S=x.filter(T=>T.connectivity==="online").length,f=x.filter(T=>T.physicalInstalled&&!!T.hardwareBinding).length,m=p.filter(T=>d.get(T.id)?.deviceCount),b=m.filter(T=>e.edgeSyncByFloor[T.id]?.lastSyncedAt&&!e.edgeSyncByFloor[T.id]?.dirty).length,w=m.filter(T=>!!d.get(T.id)?.fttRecord).length,M=p.filter(T=>!d.get(T.id)?.deviceCount),Y=`${m.length} 层已有登记设备 · ${M.length} 层待登记`,X=y?[p.length?`已读 ${p.length} 层中，${Y}`:"设备登记状态待核实",`${y} 层读取失败/无权`].join(" · "):Y,ce=new Map(s.map(T=>[T.id,hr(e,T.id,d.get(T.id))])),ae=v.filter(T=>ce.get(T.id)?.curDelivery?.status==="delivered").length,G=v.filter(T=>ce.get(T.id)?.curDelivery?.status==="frozen").length,se=v.filter(T=>d.get(T.id)?.readyForFormalFreeze&&!ce.get(T.id)?.curDelivery).length,we=[];se>0&&we.push(`待冻结 ${se} 层`),G>0&&we.push(`待签收 ${G} 层`),ae>0&&we.push(`已交付 ${ae} 层`);const Oe=e.acceptanceFilter,ge=Oe==="active"?m:Oe==="pending"?M:s,Ie=[["底图",c,v.length,"层"],["设备标记",g,x.length,"台"],["现场核验",f,x.length,"台"],["设备在线",S,x.length,"台"],["边缘同步",b,m.length,"层"],["全层自检",w,m.length,"层"],["签收交付",ae,v.length,"层"]],Ve=m.flatMap(T=>(e.buildingDevicesByFloor.get(T.id)??[]).flatMap(H=>{const z=H.planPoint?!H.hardwareBinding||!H.physicalInstalled?"待绑定或复核":H.connectivity!=="online"?"待恢复连接":"":"待标记";return z?[{floor:T,device:H,problem:z}]:[]})),ye=m.find(T=>!ce.get(T.id)?.curDelivery)??m.find(T=>ce.get(T.id)?.curDelivery?.status==="frozen")??v[0],Le=()=>{if(!ye)return"";const T=o(ye.id),H=(_e,Je)=>`<div class="dep-issue-line"><span>下一步 · ${o(l(ye.id))}</span><button class="pacom-btn pacom-btn--primary" ${Je}>${o(_e)}</button></div>`,z=d.get(ye.id),Q=ce.get(ye.id)?.curDelivery;if(z.deviceLoadState!=="loaded")return z.deviceLoadState==="forbidden"?'<p class="pacom-row-sub">当前账号无权读取设备，请联系项目管理员。</p>':H("重新读取设备",'data-refresh-dep="1"');if(Q?.status==="delivered")return"";if(Q)return H("查看交付快照",`data-open-snapshot="${o(Q.batch.id)}"`);if(!n)return"";if(!z.hasPlan||z.blockers.some(_e=>_e.includes("边界")||_e.includes("轮廓")))return H("查看楼层配置",`data-matrix-nav="project_config" data-matrix-floor="${T}"`);if(z.planAlert)return H("核对换图点位",`data-matrix-nav="device_marking" data-matrix-floor="${T}"`);const xe=Ve.find(_e=>_e.floor.id===ye.id);return xe?H(`处理 ${xe.device.name}`,`data-matrix-nav="device_marking" data-matrix-floor="${T}" data-matrix-device="${o(xe.device.id)}"`):z.deviceCount?z.syncDirty?H("检查边缘同步",`data-matrix-nav="device_network" data-matrix-floor="${T}"`):!z.fttRecord&&e.canDiagnose?H("执行全层自检",`data-floor-ftt="${T}"`):z.readyForFormalFreeze?H("冻结本层基线",`data-open-freeze-floor="${T}"`):"":H("登记设备",`data-matrix-nav="device_marking" data-matrix-floor="${T}"`)},R=e.batchFttResult&&s.some(T=>T.id===e.batchFttResult?.floorId)&&!e.planChangeAlerts[e.batchFttResult.floorId]&&!e.edgeSyncByFloor[e.batchFttResult.floorId]?.dirty&&(e.batchFttResult.failed>0||e.floorFttRecords[e.batchFttResult.floorId])?e.batchFttResult:null;return`
    <div class="dep-review-toolbar"><span class="dep-range-summary">楼宇数量 ${new Set(s.map(T=>T.buildingId)).size} · ${s.length} 个楼层</span>${Is("配置进度视图","progress-view",[["checks","配置进度"],["history","交付与签收"]],e.progressView)}</div>
    ${e.progressView==="checks"?`
    <div class="dep-progress-card"><h3>本期部署进度</h3><p class="pacom-row-sub">本期纳入 ${v.length} 层 · 暂缓 ${k} 层 · ${X}</p>
    <div class="dep-progress-steps">${Ie.map(([T,H,z,Q])=>{const xe=y>0&&T!=="底图",_e=xe?p.length&&z&&T!=="签收交付"?`已读 ${H} / ${z} ${Q} · 部分楼层未读取`:"数据未读全":z?`${H} / ${z} ${Q}`:"不适用";return`<div><span>${T}</span><strong>${_e}</strong>${z&&!xe?`<progress aria-label="${T}" value="${H}" max="${z}"></progress>`:""}</div>`}).join("")}</div>
    </div>
    ${e.viewScope.level==="floor"?Le():""}
    ${Ve.length?`<section class="dep-section-card"><h3>待处理设备 <span class="pacom-row-sub">${Ve.length} 台</span></h3>${Ve.map(({floor:T,device:H,problem:z})=>`<button class="dep-blocker-row" data-matrix-nav="device_marking" data-matrix-floor="${o(T.id)}" data-matrix-device="${o(H.id)}"><strong>${o(H.name)}</strong><span>${o(l(T.id))} · ${z}</span>${Fe("chevron-right",14)}</button>`).join("")}</section>`:""}
    ${R?`<div class="pacom-banner ${R.failed===0?"pacom-banner--ok":"pacom-banner--critical"}">
            <div class="pacom-banner-text">
              <span class="pacom-banner-title">最近全层自检（${e.isDemoMode?"演示模拟回读":"FTT"} ｜ ${o(R.floorName)} ｜ ${R.ranAt}）</span>
              <span class="pacom-banner-sub">通过 ${R.passed}/${R.total} 台${R.failedNames.length?` ｜ 异常：${o(R.failedNames.join("、"))}`:e.isDemoMode?" ｜ 演示环境验证通过，允许正式冻结":" ｜ 已完成状态回读与安全复位"}</span>
            </div>
            <button type="button" class="pacom-drawer-close" data-dismiss-ftt="1" aria-label="关闭自检提示">${Fe("x",14)}</button>
          </div>`:""}

    <section class="pacom-section">
      <div class="pacom-section-head">
        <div>
          <h2 class="pacom-section-title">楼层部署明细</h2>
          <span class="pacom-row-sub">${we.length>0?`当前验收进展：${we.join(" ｜ ")} ｜ `:""}选择楼层对应工序可继续配置。</span>
        </div>
        <div class="pacom-tabs" role="tablist" aria-label="验收楼层筛选">
          ${[["all","全部楼层",s.length],["active","已登记设备",m.length],["pending","待登记设备",M.length]].map(([T,H,z])=>{const Q=T==="all"||!y?z:p.length?`已读 ${z}`:"待核实";return`<button type="button" class="pacom-tab" role="tab" aria-selected="${Oe===T}" id="dep-accept-tab-${T}" aria-controls="dep-accept-floor-panel" data-acc-filter="${T}">${H} ${Q}</button>`}).join("")}
        </div>
      </div>

          <div class="pacom-table-card" role="tabpanel" id="dep-accept-floor-panel" aria-labelledby="dep-accept-tab-${Oe}">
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
                  ${ge.length===0?`<tr><td colspan="7"><div class="pacom-empty-state" style="padding:32px 16px;">${y&&Oe!=="all"?"<strong>已读范围内暂无匹配楼层</strong><span>切换至全部楼层可查看尚未核实的记录。</span>":"<strong>当前筛选无楼层</strong><span>可切换至全部楼层，或在项目配置中创建楼宇和楼层。</span>"}</div></td></tr>`:ge.map(T=>{const H=e.buildingDevicesByFloor.get(T.id)??[],z=t.zones.filter(A=>A.floorId===T.id),Q=d.get(T.id),xe=H.some(A=>A.connectivity!=="online"&&!rn(A)),_e=xe?"device_list":"device_network",Je=ce.get(T.id),O=Je.curDelivery,V=e.buildingDeliveries.find(A=>A.floorId===T.id&&A.status!=="draft"),qe=Je.label,me=Je.cls,C=a.deferredFloors&&!O;return`
                              <tr style="${Q.deferred?"opacity:0.65;":""}">
                                <td>
                                  <div class="dep-matrix-floor-head">
                                    <strong>${o(l(T.id))}</strong>
                                    <span class="pacom-row-sub">${T.areaSqm?`${T.areaSqm} m²`:"待补面积"}</span>
                                  </div>
                                  ${Je.currentVersionTag?`<div class="pacom-row-sub dep-nowrap">${o(Je.currentVersionTag)}</div>`:V?`<div class="pacom-row-sub dep-nowrap">历史 ${o(V.versionTag)}</div>`:""}
                                </td>
                                <td>
                                  <button type="button" class="dep-matrix-btn" data-matrix-nav="project_config" data-matrix-floor="${o(T.id)}">
                                    <span class="pacom-dot ${Q.planAlert?"pacom-dot--warning":Q.hasPlan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                    <span>${Q.planAlert?"换图待核对":Q.hasPlan?`已传图 ｜ ${z.length} 区`:"待传底图"}</span>
                                  </button>
                                </td>
                                <td>
                                  ${Q.deviceLoadState!=="loaded"?`<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">${Q.deviceLoadState==="forbidden"?"无权查看":"读取失败"}</span>`:`<button type="button" class="dep-matrix-btn" data-matrix-nav="device_marking" data-matrix-floor="${o(T.id)}">
                                        <span class="pacom-dot ${H.length>0&&Q.placedCount===H.length&&!Q.planAlert?"pacom-dot--online":H.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${H.length>0?`${Q.placedCount}/${H.length}`:n?"登记设备":"暂无设备"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Q.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${H.length?"":"disabled"} data-matrix-nav="${_e}" data-matrix-floor="${o(T.id)}" ${xe?'data-matrix-offline="1"':""}>
                                        <span class="pacom-dot ${H.length>0&&Q.onlineCount===H.length?"pacom-dot--online":H.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${H.length>0?`${Q.onlineCount}/${H.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  ${Q.deviceLoadState!=="loaded"?'<span class="pacom-row-sub">—</span>':`<button type="button" class="dep-matrix-btn" ${H.length?"":"disabled"} data-matrix-nav="device_list" data-matrix-floor="${o(T.id)}">
                                        <span class="pacom-dot ${H.length>0&&Q.boundVerifiedCount===H.length?"pacom-dot--online":H.length>0?"pacom-dot--warning":"pacom-dot--offline"}"></span>
                                        <span>${H.length>0?`${Q.boundVerifiedCount}/${H.length}`:"—"}</span>
                                      </button>`}
                                </td>
                                <td>
                                  <span class="pacom-badge ${me}" title="${o(Q.blockers.join("；"))}">${qe}</span>
                                </td>
                                <td>
                                  <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                    ${C?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-defer-floor="${o(T.id)}" data-defer-next="${Q.deferred?"0":"1"}" ${n?"":'disabled title="当前角色为只读权限"'}>${Q.deferred?"恢复纳入":"暂缓本期"}</button>`:""}
                                    ${!Q.deferred&&H.length>0?`
                                        <button type="button" class="pacom-btn pacom-btn--sm" data-floor-ftt="${o(T.id)}" ${!n||!e.canDiagnose||Q.blockers.some(A=>!A.includes("FTT"))?`disabled title="${o(Q.blockers.filter(A=>!A.includes("FTT")).join("、")||"当前无法执行自检")}"`:""}>自检</button>
                                        ${O?.status==="delivered"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(O.batch.id)}">查看交付</button>`:O?.status==="frozen"?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-snapshot="${o(O.batch.id)}">${sn(e,O.batch).canSignOff&&a.signOffDelivery?"去签收":"查看快照"}</button>`:`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-open-freeze-floor="${o(T.id)}" ${n?"":'disabled title="当前角色为只读权限"'}>${Q.readyForFormalFreeze?"冻结":"留档"}</button>`}`:""}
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
          ${En("冻结、留档与签收说明","存在待补项时仅可保存「阶段留档」；本期楼层完成底图、点位、绑定、连通、同步及逐台自检后可生成「已冻结」正式基线；正式基线可查看逐设备不可变快照并由接收方执行「签收交付（已交付）」。")}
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
              ${i.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:28px 16px;"><strong>当前范围暂无交付冻结或阶段留档记录</strong><span>完成设备核验与全层自检后，可从配置进度冻结当前楼层。</span></div></td></tr>':i.map(T=>{const H=l(T.floorId),z=sn(e,T),Q=e.deliverySnapshotMetaMap[T.id];return`
                          <tr style="${z.superseded?"opacity:0.72;":""}">
                            <td>
                              <div style="font-weight:450;">${o(T.versionTag)}</div>

                            </td>
                            <td>${o(H)}</td>
                            <td><strong>${T.verifiedCount}</strong> / ${T.deviceCount} 台</td>
                            <td>
                              <div>${o(T.frozenBy)}${z.isRejected&&Q?.rejectedBy?` → ${o(Q.rejectedBy)}退回`:""}</div>
                              <div class="pacom-row-sub">${o(T.note??"—")}</div>
                            </td>
                            <td><span class="pacom-badge ${z.badgeCls}">${z.badgeLabel}</span><div class="pacom-row-sub">${z.actionLabel} · ${o(z.validityLabel)}</div>${T.status==="frozen"&&(z.missingEvidence||z.superseded)?"<strong>历史冻结 · 当前不可签收</strong>":""}</td>
                            <td>
                              <div style="display:flex; justify-content:flex-end; gap:6px; white-space:nowrap;">
                                ${z.canSignOff&&a.signOffDelivery?`<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" data-open-snapshot="${o(T.id)}">去签收</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-open-snapshot="${o(T.id)}">${T.status==="delivered"?"查看交付":"查看快照"}</button>`}
                              </div>
                            </td>
                          </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`}
  `}function fl(e,t){if(!(t instanceof HTMLElement)||!e.contains(t))return;const a=[...t.attributes].find(s=>s.name==="name"||s.name.startsWith("data-"))??[...t.attributes].find(s=>["id","aria-label","type"].includes(s.name));if(!a)return;const n=`${t.localName}[${CSS.escape(a.name)}="${CSS.escape(a.value)}"]`;return{selector:n,index:[...e.querySelectorAll(n)].indexOf(t)}}function Ys(e,t){const a=t&&e.querySelectorAll(t.selector)[t.index];return!a||a.matches(":disabled")||!a.getClientRects().length?!1:(a.focus({preventScroll:!0}),a===document.activeElement)}function kd(e){const t=new Map,a=()=>[...e.querySelectorAll("dialog[data-modal-scrim], dialog[data-lightbox-scrim]")],n=s=>s?.getAttribute("aria-label")??"";return function(){const l=a().filter(x=>x.open),i=l.at(-1),d=document.activeElement,v=fl(i??e,d),k=d?.closest('[role="tab"]')?.closest('[role="tablist"]')?.getAttribute("aria-label"),c=d?.closest("[popover]")?.id,p=c?e.querySelector(`[popovertarget="${CSS.escape(c)}"]`):d?.closest('[role="menu"]')?.closest(".dep-l2-more-wrap")?.querySelector("[data-toggle-l2-more]"),y=fl(e,p??null);return function(){if(!e.isConnected)return;const g=a(),S=g.at(-1),f=i&&!g.some(b=>n(b)===n(i)),m=f?t.get(n(i)):void 0;for(const b of l)g.some(w=>n(w)===n(b))||t.delete(n(b));S&&!l.some(b=>n(b)===n(S))&&t.set(n(S),y??v);for(const b of g)l.some(w=>n(w)===n(b))&&b.setAttribute("data-redrawn",""),b.showModal();if(S){if(f&&Ys(S,m)||n(S)===n(i)&&Ys(S,v))return;(S.querySelector('[autofocus], input:not(:disabled):not([type="hidden"]):not([type="file"]):not([type="checkbox"]):not([type="radio"]), select:not(:disabled), textarea:not(:disabled)')??S.querySelector("button:not(:disabled)"))?.focus({preventScroll:!0})}else f?Ys(e,m)||(e.querySelector("[data-open-new-proj]:not(:disabled)")??e.querySelector("[data-project-config-heading]")??e.querySelector('.pacom-unified-item[aria-current="true"]'))?.focus({preventScroll:!0}):k&&e.querySelector(`[role="tablist"][aria-label="${CSS.escape(k)}"]`)?.querySelector('[role="tab"][aria-selected="true"]')?.focus({preventScroll:!0})}}}function Id(e,t){const a=[...t.querySelectorAll("dialog:modal")].at(-1);if(!a||e.key!=="Tab")return;const n=[...a.querySelectorAll("button, input, select, textarea, a[href], summary, [tabindex]")].filter(i=>i.tabIndex>=0&&!i.matches(":disabled")&&i.getClientRects().length&&getComputedStyle(i).visibility==="visible"),s=n[0],l=n.at(-1);(!a.contains(document.activeElement)||document.activeElement===(e.shiftKey?s:l))&&(e.preventDefault(),(e.shiftKey?l:s)?.focus())}function Jn(e,t){return e==="roof"?{kind:e,level:ta.roofLevel,name:"RF"}:e==="below"?{kind:e,level:-t,name:`B${t}`}:{kind:e,level:t,name:`${t}F`}}function vl(e){if(e==="RF")return Jn("roof",ta.roofLevel);const t=/^(\d+)F$/.exec(e),a=/^B(\d+)$/.exec(e),n=t??a;if(!n)return null;const s=Number(n[1]),l=t?"above":"below";return!Number.isSafeInteger(s)||s<1||s>ta[l]?null:Jn(l,s)}function ys(e){if(e.floorMode!=="whole"&&e.floorMode!=="selected")return{ok:!1,field:"floorMode",error:"请选择整栋或指定楼层。"};const t=[];if(e.floorMode==="whole"){const a=e.above.trim(),n=e.below.trim();if(!/^\d+$/.test(a)||Number(a)>ta.above)return{ok:!1,field:"above",error:`地上层数请填写 0–${ta.above} 的整数；仅管理地下楼层时填 0。`};if(n&&(!/^\d+$/.test(n)||Number(n)>ta.below))return{ok:!1,field:"below",error:`地下层数请填写 0–${ta.below} 的整数，未填写表示无地下楼层。`};for(let s=1;s<=Number(a);s+=1)t.push(Jn("above",s));for(let s=1;s<=Number(n);s+=1)t.push(Jn("below",s));if(e.hasRoof&&t.push(Jn("roof",ta.roofLevel)),!t.length)return{ok:!1,field:"above",error:"请至少设置一个地上、地下或屋顶楼层。"}}else{const a=e.selectedFloors.normalize("NFKC").trim().toUpperCase();if(!a)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"};if(a.length>4096)return{ok:!1,field:"selectedFloors",error:"楼层输入过长，请缩短后重试。"};const s=a.replace(/\s*[-~～—–至]\s*/g,"-").split(/[\s,，、;；]+/).filter(Boolean);if(s.length>ta.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ta.total} 个楼层。`};const l=new Set;for(const i of s){const d=i.split("-"),v=vl(d[0]??""),k=d.length===2?vl(d[1]??""):null;if(!v||d.length>2||d.length===2&&(!k||v.kind!==k.kind||v.kind==="roof"))return{ok:!1,field:"selectedFloors",error:`“${i}”不是有效楼层。支持 1F–${ta.above}F、B1–B${ta.below}、RF；范围请使用同类楼层，如 7F-9F。`};const c=[];if(k){const p=Math.min(Math.abs(v.level),Math.abs(k.level)),y=Math.max(Math.abs(v.level),Math.abs(k.level));for(let x=p;x<=y;x+=1)c.push(Jn(v.kind,x))}else c.push(v);for(const p of c){if(l.has(p.name))return{ok:!1,field:"selectedFloors",error:`楼层 ${p.name} 重复，请删除重复项或重叠范围。`};l.add(p.name),t.push(p)}if(t.length>ta.total)return{ok:!1,field:"selectedFloors",error:`一次最多创建 ${ta.total} 个楼层。`}}if(!t.length)return{ok:!1,field:"selectedFloors",error:"请填写需要管理的楼层，如 7F、9F。"}}return t.sort((a,n)=>a.level-n.level),{ok:!0,floors:t,aboveFloors:Math.max(0,...t.filter(a=>a.kind==="above").map(a=>a.level)),belowFloors:Math.max(0,...t.filter(a=>a.kind==="below").map(a=>-a.level)),hasRoof:t.some(a=>a.kind==="roof")}}function Ja(e){return e?`<div class="dep-modal-error" role="alert">${o(e)}</div>`:""}function gl(e,t){const a=e==="proj"?"项目":"楼宇";return`<section class="dep-object-danger" aria-label="危险操作">
    <div><strong class="dep-field-label">危险操作</strong><p id="dep-delete-reason-${e}" class="pacom-row-sub" data-delete-reason role="status" tabindex="-1"></p></div>
    <div><button type="button" class="pacom-btn" data-retry-object-inventory hidden>重新核查</button>
    <button type="button" class="pacom-btn pacom-btn--danger" data-delete-${e}="${o(t)}" aria-describedby="dep-delete-reason-${e}" disabled>删除${a}</button></div>
  </section>`}function xr(e){if(!e.floorMode)return'<span class="pacom-row-sub">选择管理范围后，预览将创建的楼层。</span>';const t=ys(e);return t.ok?`<span class="dep-field-label">将创建 ${t.floors.length} 个楼层</span>
    <div class="pacom-row-sub" style="overflow-wrap:anywhere; max-height:112px; overflow-y:auto;">${o(t.floors.map(a=>a.name).join("、"))}</div>`:`<span class="pacom-row-sub">${o(t.error)}</span>`}const bl=new WeakSet;function jd(e){if(!e.matches("[data-create-bld]")||bl.has(e))return;bl.add(e);const t=s=>e.querySelector(`[name="${s}"]`)?.value??"",a=()=>{const s=e.querySelector('[name="bFloorMode"]:checked')?.value,l=s==="whole"||s==="selected"?s:"",i=e.dataset.floorPlanReadonly==="true",d={floorMode:l,above:t("bAbove"),below:t("bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,selectedFloors:t("bSelectedFloors")};e.querySelectorAll("[data-project-floor-panel]").forEach(p=>{const y=p.dataset.projectFloorPanel===l;p.hidden=!y,p.querySelectorAll("input").forEach(x=>{x.disabled=i||!y,x.required=y&&(x.name==="bAbove"||x.name==="bSelectedFloors"),x.removeAttribute("aria-invalid")})});const v=ys(d);if(!v.ok&&l){const p={floorMode:"bFloorMode",above:"bAbove",below:"bBelow",selectedFloors:"bSelectedFloors"}[v.field];e.querySelector(`[name="${p}"]`)?.setAttribute("aria-invalid","true")}const k=e.querySelector("[data-project-floor-preview]"),c=xr(d);k&&k.innerHTML!==c&&(k.innerHTML=c)},n=s=>{s.target instanceof HTMLInputElement&&s.target.matches("[data-project-floor-input]")&&a()};e.addEventListener("input",n),e.addEventListener("change",n),a()}function Ed(e){const{tree:t,canEdit:a,caps:n}=e,s=[];let l="";const i=t.projects.find(c=>c.id===e.activeProjectId)??t.projects[0]??null,d=t.buildings.find(c=>c.id===e.activeBuildingId)??(i?t.buildings.find(c=>c.projectId===i.id):null)??null;e.showNewProjectModal&&e.registration&&s.push(dl(e.registration,e.organizationName??e.session.orgName??""));const v=e.editingProject;if(e.showEditProjectModal&&e.registration&&v&&s.push(dl(e.registration,e.organizationName??e.session.orgName??"",{project:v,profileOnly:!e.session.scope.canEditDeployment&&e.session.scope.projectProfileWriteIds?.includes(v.id),deleteSection:e.session.scope.canEditDeployment?gl("proj",v.id):"",error:e.modalError})),e.showNewBuildingModal&&i){const c=e.bldFormDraft,p={floorMode:c?.floorMode??"",above:c?.above??"",below:c?.below??"",hasRoof:c?.hasRoof??!1,selectedFloors:c?.selectedFloors??""},y=a&&n.createBuilding,x=y?"":"disabled",g=y&&p.floorMode==="whole"?"":"disabled",S=y&&p.floorMode==="selected"?"":"disabled";s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="创建楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-create-bld="${o(i.id)}" data-floor-plan-readonly="${!y}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">创建楼宇</h3><p class="reg-org">所属项目　${o(i.name)}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(c?.name??"")}" required ${x} /></label>
            </div>
            <fieldset style="border:0; margin:0; padding:0; min-width:0;">
              <legend class="dep-field-label" style="padding:0; margin-bottom:10px;">管理范围</legend>
              <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap; font-size:14px;">
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="whole" data-project-floor-input="1" ${p.floorMode==="whole"?"checked":""} required ${x} />整栋</label>
                <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;"><input type="radio" name="bFloorMode" value="selected" data-project-floor-input="1" ${p.floorMode==="selected"?"checked":""} required ${x} />指定楼层</label>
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
              <label class="dep-field"><span class="dep-field-label">管理楼层</span><input class="pacom-input" name="bSelectedFloors" value="${o(p.selectedFloors)}" placeholder="如：7F、9F 或 B1、7F-9F、RF" maxlength="4096" data-project-floor-input="1" aria-describedby="new-building-floor-format new-building-floor-preview" ${p.floorMode==="selected"?"required":""} ${S} /></label>
              <span id="new-building-floor-format" class="pacom-row-sub">多个楼层用顿号或逗号分隔，连续楼层可写为 7F-9F。只管理半层时，建档后在楼层图上圈定边界。</span>
            </div>
            <div id="new-building-floor-preview" data-project-floor-preview="1" role="status" aria-live="polite" aria-atomic="true" style="display:grid; gap:4px;">${xr(p)}</div>
<label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0.1" step="0.1" placeholder="填写实际建筑面积" value="${o(c?.area??"")}" ${x} /></label>
            <label class="dep-field"><span class="dep-field-label">地上标准层面积（m²）</span><input class="pacom-input" name="bStdFloorArea" type="number" min="0.1" step="0.1" placeholder="仅预填本次创建的地上楼层" value="${o(c?.stdFloorArea??"")}" ${x} /></label>
            ${ui("building","newBldImg",c?.imageUrl,void 0,y,!!c?.imageUrl)}
          </div></div>
          <div class="dep-modal-foot">
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              <button type="submit" class="pacom-btn reg-primary" data-project-floor-submit="1" disabled>创建楼宇</button>
            </div>
          </div>
        </form>
      </dialog>`)}const k=e.editingBuildingId?t.buildings.find(c=>c.id===e.editingBuildingId)??null:null;if(k){const c=e.bldFormDraft,p=e.sortedBuildingFloors(k.id),y=k.managedFloorMode==="selected",x=e.hasFullSpatialInventory&&k.managedFloorMode==="whole"?ks(k,p):[];s.push(`
      <dialog class="dep-modal-scrim reg-dialog" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="编辑楼宇">
        <form class="dep-modal-card dep-object-form reg-form dep-building-form" data-save-building="${o(k.id)}">
          <div class="dep-modal-head">
            <div><h3 class="dep-modal-title">编辑楼宇</h3><p class="reg-org">所属项目　${o(t.projects.find(g=>g.id===k.projectId)?.name??"")}</p></div>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body"><div class="reg-fields">
            <div class="dep-modal-error" data-object-error role="alert">${o(e.modalError)}</div>
            <div>
              <label class="dep-field"><span class="dep-field-label">楼宇名称</span><input class="pacom-input" name="bName" value="${o(c?.name??k.name)}" required ${a?"":"disabled"} /></label>
            </div>
            <div><span class="reg-label">管理范围</span><span class="pacom-row-sub">${y?"指定楼层":k.managedFloorMode==="whole"?"整栋":"管理范围待确认"} · ${y?o(p.map(g=>g.name).join("、")||"尚无已建楼层"):`地上 ${k.aboveFloors} 层 · 地下 ${k.belowFloors} 层${k.hasRoof?" · 含 RF":""}`}</span></div>
            <div class="dep-param-grid">
              ${y?"":`
                <label class="dep-field"><span class="dep-field-label">规划地上层数</span><input class="pacom-input" name="bAbove" type="number" min="0" max="${ta.above}" value="${o(c?.above??k.aboveFloors)}" ${a?"":"disabled"} /></label>
                <label class="dep-field"><span class="dep-field-label">规划地下层数</span><input class="pacom-input" name="bBelow" type="number" min="0" max="${ta.below}" value="${o(c?.below??k.belowFloors)}" ${a?"":"disabled"} /></label>
              `}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              ${y?'<span class="pacom-row-sub">指定楼层由本栋楼层清单维护。</span>':`<label style="display:inline-flex; align-items:center; gap:8px; font-size:14px; cursor:pointer;"><input type="checkbox" name="bRoof" ${c?.hasRoof??k.hasRoof?"checked":""} ${a?"":"disabled"} />含屋面层 (RF)</label>`}
              ${x.length>0?`<span class="pacom-row-sub">已建 ${p.length} 个楼层，待补齐 ${x.length} 层。</span>`:`<span class="pacom-row-sub">${e.hasFullSpatialInventory?"已建":"可见"} ${p.length} 个楼层</span>`}
            </div>
            <p class="reg-error" data-plan-impact role="status" hidden></p>
            <label class="dep-field"><span class="dep-field-label">总建筑面积（m²）</span><input class="pacom-input" name="bArea" type="number" min="0" step="any" value="${o(c?.area??k.areaSqm??"")}" ${a?"":"disabled"} /></label>
            ${ui("building","bldImgUpload",c?.imageUrl??k.imageUrl,void 0,a&&n.spatial,!!c?.imageUrl&&c.imageUrl!==k.imageUrl)}
            ${gl("building",k.id)}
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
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
      </dialog>`)}if(e.showBatchModal&&d){const c=e.sortedBuildingFloors(d.id),{counts:p,duplicates:y,missing:x,ready:g}=Gl(e.pendingBatchUploads,c),S=p.size,f=y.size>0,m=Array.from(p.keys()).filter(b=>!!c.find(w=>w.id===b)?.plan).length;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="批量导入平面底图">
        <div class="dep-modal-card dep-modal-card--wide">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">批量导入楼层图</h3><span class="pacom-row-sub">${o(e.tree.projects.find(b=>b.id===d.projectId)?.name??"")} / ${o(d.name)}</span>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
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
            ${f?`<div class="pacom-banner pacom-banner--critical" style="padding:10px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">检测到 ${y.size} 个目标楼层被多张文件重复匹配</span>
                       <span class="pacom-banner-sub">每个楼层仅允许导入 1 张底图，请移除重复项或指定其他楼层后再导入。</span>
                     </div>
                   </div>`:m>0?`<div class="pacom-banner" style="padding:10px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">其中 ${m} 个目标楼层已有底图，导入后将升级底图版本</span>
                         <span class="pacom-banner-sub">已关联设备的楼层将保留硬件绑定并标记「换图待核对」。</span>
                       </div>
                     </div>`:""}
            ${e.pendingBatchUploads.length>0?`<div style="display:flex; flex-direction:column; gap:8px;">
                    <div class="pacom-row-sub" role="status">已匹配 ${S} 层 · 待选 ${x} 张 · 重复 ${y.size} 层</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;">
                      ${e.pendingBatchUploads.map(b=>{const w=!!(b.matchedFloorId&&y.has(b.matchedFloorId)),M=b.matchedFloorId?!!c.find(Y=>Y.id===b.matchedFloorId)?.plan:!1;return`
                          <div class="pacom-receipt-item" style="padding:8px 10px; gap:8px; ${w?"box-shadow:inset 0 0 0 1px var(--pacom-status-critical);":""}">
                            <div style="min-width:0; flex:1;">
                              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px;" title="${o(b.file.name)}">${o(b.file.name)}</div>
                              ${w?'<span class="pacom-row-sub" style="color:var(--pacom-status-critical);">目标层重复，请改选或移除</span>':M?'<span class="pacom-row-sub">将覆盖已有底图</span>':b.matchedFloorId?"新底图":"待选目标楼层"}
                            </div>
                            <select class="pacom-select" name="overrideFloor_${o(b.id)}" style="width:104px; flex:none;" ${e.batchBusy?"disabled":""} data-batch-override-floor="${o(b.id)}" aria-label="指定目标楼层">
                              <option value="">未分配</option>
                              ${c.map(Y=>`<option value="${o(Y.id)}" ${b.matchedFloorId===Y.id?"selected":""}>${o(Y.name)}</option>`).join("")}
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
              <button type="button" class="pacom-btn pacom-btn--primary" data-confirm-batch-upload="1" ${!g||e.batchBusy||!a||!n.spatial?"disabled":""}>确认导入（${S} 层）</button>
            </div>
          </div>
        </div>
      </dialog>`)}if(e.copyZoneSourceFloorId&&d){const c=t.floors.find(y=>y.id===e.copyZoneSourceFloorId),p=e.sortedBuildingFloors(d.id).filter(y=>y.id!==e.copyZoneSourceFloorId);c&&p.length>0&&s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="复用功能区至其他楼层">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">复用 ${o(c.name)} 功能区至其他楼层</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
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
                ${p.map(y=>{const x=e.copyTargetFloorIds.has(y.id),g=t.zones.filter(S=>S.floorId===y.id).length;return`
                      <label class="pacom-btn pacom-btn--sm" style="cursor:pointer; ${x?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}">
                        <input type="checkbox" name="copyFloor_${o(y.id)}" data-copy-target-floor="${o(y.id)}" ${x?"checked":""} style="margin:0;" />
                        <span>${o(y.name)}${g>0?` (${g}区)`:""}</span>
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
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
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
                <select class="pacom-select" name="devPreset">${vi.map(p=>`<option value="${p.key}">${p.label}</option>`).join("")}</select>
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
      </dialog>`)}if(e.groupModal){const c=e.groupModal.mode==="edit"&&e.groupModal.groupId?e.groups.find(w=>w.id===e.groupModal.groupId)??null:null,p=e.groupModal.track,y=bi[p],x=y.includes(e.groupModal.draftType)?e.groupModal.draftType:y[0],g=new Set(e.groupModal.draftMemberIds),S=p==="mesh_auto"?e.floorDevices.filter(w=>w.category==="gateway"):[],f=new Set(S.map(w=>w.id));p==="mesh_auto"&&f.forEach(w=>g.add(w));const m=p==="mesh_auto"?e.floorDevices.filter(w=>rn(w)&&w.category!=="gateway"):e.floorDevices,b=p==="mesh_auto"&&x.includes("灯")&&!m.some(w=>w.category==="lighting"&&g.has(w.id));s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${c?"编辑设备分组":"新建设备分组"}">
        <form class="dep-modal-card" data-save-group="${o(c?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${c?"编辑设备分组":"新建设备分组"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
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
                  ${y.map(w=>`<option value="${w}" ${x===w?"selected":""}>${w}</option>`).join("")}
                </select>
              </label>
            </div>
            ${p==="mesh_auto"?`<div class="pacom-receipt-item" style="padding:8px 12px;">
                     <span style="font-size:13px;">
                       <strong>基础设施网关</strong>
                       <span class="pacom-row-sub"> ｜ ${S.length>0?o(S.map(w=>w.name).join("、")):"本层暂未登记边缘网关"}</span>
                     </span>
                     <span class="pacom-badge pacom-badge--accent">自动同步</span>
                     ${S.map(w=>`<input type="hidden" name="gMemberIds" value="${o(w.id)}" />`).join("")}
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
                  <span>选择末端成员（可选 ${m.length} 台）</span>
                  ${En("分组成员规则","端侧蓝牙 Mesh 自治组会自动将边缘网关纳入同步基础设施，此处只需勾选末端传感与执行设备；云端业务分组可自由混选本层所有设备。")}
                </span>
                ${p==="mesh_auto"&&m.some(w=>w.category==="lighting"||w.category==="sensor")?'<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-group-select-ls="1">一键勾选本层照明与传感</button>':""}
              </div>
              <div class="dep-check-list">
                ${m.length===0?'<div class="pacom-row-sub" style="padding:12px; text-align:center;">本层暂无可选末端设备，请先在「设备标记」或「设备列表」中新增设备。</div>':m.map(w=>{const M=g.has(w.id);return`
                            <label class="dep-check-item">
                              <span style="display:inline-flex; align-items:center; gap:8px; min-width:0;">
                                <input type="checkbox" name="gMemberIds" data-group-draft-member="1" value="${o(w.id)}" ${M?"checked":""} />
                                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${o(w.name)}</span>
                              </span>
                              <span class="pacom-badge pacom-badge--neutral">${ko[w.category]}</span>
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
      </dialog>`)}if(e.connModal){const c=e.connModal.mode==="edit"&&e.connModal.connectionId?e.connections.find(b=>b.id===e.connModal.connectionId)??null:null,p=e.connFormDraft,y=c?.projectId??p?.projectId??"",x=t.buildings.filter(b=>b.projectId===y),g=p?.buildingId??c?.buildingId??"",S=g?e.sortedBuildingFloors(g):[],f=p?.floorId??c?.floorId??"",m=p?.protocol??c?.protocol??"bacnet_ip";s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${c?"编辑接入通道":"新增接入通道"}">
        <form class="dep-modal-card" data-save-conn="${o(c?.id??"")}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${c?"编辑接入通道":"新增子系统接入通道"}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
            <label class="dep-field">
              <span class="dep-field-label">所属项目</span>
              ${c||e.viewScope.level!=="all-projects"?`<strong>${o(t.projects.find(b=>b.id===y)?.name??"")}</strong>`:`<select class="pacom-select" name="cProject" data-conn-project required><option value="">选择项目</option>${t.projects.map(b=>`<option value="${o(b.id)}" ${b.id===y?"selected":""}>${o(b.name)}</option>`).join("")}</select>`}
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
                  ${x.map(b=>`<option value="${o(b.id)}" ${g===b.id?"selected":""}>${o(b.name)}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">服务楼层</span>
                <select class="pacom-select" name="cFloor" ${g?"":"disabled"}>
                  <option value="">${g?"整栋 / 不限楼层":"全项目不限楼层"}</option>
                  ${S.map(b=>`<option value="${o(b.id)}" ${f===b.id?"selected":""}>${o(b.name)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">协议类型</span>
                <select class="pacom-select" name="cProto">
                  ${[["bacnet_ip","空调 / BACnet IP"],["modbus_tcp","电表 / Modbus TCP"],["modbus_rtu","RS485 / Modbus RTU"],["dali","照明 / DALI-2"],["mqtt","空气质量 / MQTT"],["knx","楼宇总线 / KNX"]].map(([b,w])=>`<option value="${b}" ${m===b?"selected":""}>${w}</option>`).join("")}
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
      </dialog>`)}if(e.showFreezeModal){const p=t.floors.find(w=>w.id===e.freezeTargetFloorId&&e.session.scope.allowedFloorIds.includes(w.id))?.id??"",y=t.floors.find(w=>w.id===p),x=p?eo(e,p):null,g=p&&!x?.deferred?ji(e,p):null,S=!x||x.deviceCount===0,f=!!x?.deferred,m=!!g,b=!!x?.readyForFormalFreeze&&!m;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="交付冻结与阶段留档">
        <form class="dep-modal-card" data-confirm-freeze="${o(p)}">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${b?"正式交付冻结":"交付冻结与阶段留档"}</span>
              ${En("正式冻结与阶段留档区别","仅当底图、点位标记、绑定复核、在线入网、边缘同步及最新全层自检（FTT）全部通过时，才允许生成「正式冻结」基线；参数或配置变更后必须重新同步并重测；存在待补项时仅支持保存「阶段留档（草稿）」。")}
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
            <div class="dep-field"><span class="dep-field-label">目标楼层</span><strong>${o(Wa(t,p,!0))}</strong></div>
            ${f?`<div class="pacom-banner" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">${o(y?.name??"")} 当前标为「本期不纳入」</span>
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
                       </div>`:b?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">${o(y?.name??"")} 已满足全部正式交付冻结门槛</span>
                             <span class="pacom-banner-sub">${x.deviceCount} 台设备均已完成底图标记、硬件绑定与物理复核、在线入网、最新边缘同步及全层自检。</span>
                           </div>
                         </div>`:`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">尚未满足正式冻结门槛（不可正式冻结）</span>
                             <span class="pacom-banner-sub">阻止项：${o(x.blockers.join(" ｜ "))}。可先保存为「阶段留档」记录当前施工进度。</span>
                           </div>
                         </div>`}
            ${S||f||m?"":`<label class="dep-field">
                     <span class="dep-field-label">基线 / 留档备注</span>
                     <input class="pacom-input" name="freezeNote" placeholder="如：首期调试验收基线冻结" value="${o(e.freezeNoteDraft??(b?"全层自检通过，正式交付冻结":"阶段性施工留档（待补齐剩余门控项后正式冻结）"))}" />
                   </label>`}
          </div>
          <div class="dep-modal-foot">
            <span></span>
            <div style="display:flex; gap:8px;">
              <button type="button" class="pacom-btn dep-modal-cancel" data-close-modals="1">取消</button>
              ${m&&g?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-snapshot="${o(g.batch.id)}">${g.status==="delivered"?"查看交付":sn(e,g.batch).canSignOff?"去签收":"查看快照"}</button>`:`
                    ${!S&&!f&&!b&&!e.session.scope.allowedZoneIds?.length&&n.stageSnapshot?`<button type="button" class="pacom-btn pacom-btn--primary" data-submit-stage-snapshot="${o(p)}" ${!a||e.writingSnapshot?"disabled":""}>保存阶段留档</button>`:""}
                    <button type="submit" class="pacom-btn ${b?"pacom-btn--primary":""}" ${!a||e.writingSnapshot||!b?'disabled title="需满足全部交付门控与最新自检后才可正式冻结"':""}>正式交付冻结</button>`}
            </div>
          </div>
        </form>
      </dialog>`)}if(e.snapshotDetailModal&&!e.snapshotDetailModal.meta){const{batch:c,error:p}=e.snapshotDetailModal;l=`<aside class="dep-evidence-dock" aria-label="交付证据"><div class="dep-evidence-card">
      <div class="dep-modal-head"><h3 class="dep-modal-title">${o(c.versionTag)}</h3><button type="button" class="pacom-drawer-close" data-close-modals aria-label="关闭">${Fe("x",16)}</button></div>
      <div class="dep-modal-body" role="status">${o(p||"正在读取交付证据…")}</div>
      <div class="dep-modal-foot">${p?'<button type="button" class="pacom-btn" data-retry-snapshot>重新读取</button>':""}</div>
    </div></aside>`}if(e.snapshotDetailModal?.meta){const{batch:c,meta:p}=e.snapshotDetailModal,y=sn(e,c,p),x=p.snapshotSource==="legacy_missing";l=`
      <aside class="dep-evidence-dock" aria-label="交付基线快照与签收"><div class="dep-evidence-card">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">
              <span>${o(c.versionTag)}</span>
              <span class="pacom-badge ${y.badgeCls}">${y.badgeLabel}</span>
            </h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
          </div>
          <div class="dep-modal-body">
            ${Ja(e.modalError)}
            <p class="pacom-row-sub">${o(y.actionLabel)} · ${o(y.validityLabel)}</p><p class="pacom-row-sub">签收账号 ${o(p.signedOffAccountName??"尚无授权账号回执")}</p>
            <div class="dep-snapshot-grid">
              <div class="dep-snapshot-kv"><span>所属楼层</span><strong>${o(p.floorName)}</strong></div>
              <div class="dep-snapshot-kv"><span>底图版本</span><strong>${p.planVersion>0?`v${p.planVersion}`:"无底图"}</strong></div>
              <div class="dep-snapshot-kv"><span>边缘基线</span><strong>${p.edgeSyncVersion?`v${p.edgeSyncVersion}`:"未记录"}</strong></div>
              <div class="dep-snapshot-kv"><span>核验设备</span><strong>${c.verifiedCount} / ${c.deviceCount} 台</strong></div>
            </div>
            <div class="pacom-row-sub">
              冻结人：${o(c.frozenBy)} ｜ 时间：${o(c.frozenAt.replace("T"," ").slice(0,19))}${p.fttPassedAt?` ｜ 自检凭证：${o(p.fttPassedAt.replace("T"," ").slice(0,19))}`:""}
            </div>
            ${x?`<div class="pacom-banner" style="padding:10px 14px;">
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
                          ${p.devices.length===0?'<tr><td colspan="5" style="text-align:center; padding:16px;" class="pacom-row-sub">无设备快照明细</td></tr>':p.devices.map(g=>{const S=Sa(g.connectivity,g.bound),f=g.placed&&g.planX!==void 0&&g.planY!==void 0?`${Math.round(g.planX*100)}% / ${Math.round(g.planY*100)}%`:g.placed?"已标记":"未标记";return`
                                      <tr>
                                        <td>
                                          <strong>${o(g.name)}</strong>
                                          <div class="pacom-row-sub">${o(g.zoneLabel)}</div>
                                        </td>
                                        <td style="white-space:nowrap;"><span class="pacom-row-sub">${f}</span></td>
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
            ${c.status==="delivered"?`<div class="pacom-banner pacom-banner--ok" style="padding:12px 14px;">
                     <div class="pacom-banner-text">
                       <span class="pacom-banner-title">已完成正式签收交付（签收人：${o(p.signedOffBy??"未记录")}）</span>
                       <span class="pacom-banner-sub">${p.signedOffAt?`签收时间：${o(p.signedOffAt.replace("T"," ").slice(0,19))} ｜ `:""}${o(p.signOffNote??"验收通过，正式移交运维")}</span>
                     </div>
                   </div>`:y.superseded?`<div class="pacom-banner" style="padding:12px 14px;">
                       <div class="pacom-banner-text">
                         <span class="pacom-banner-title">该冻结基线已过期，禁止签收旧版本</span>
                         <span class="pacom-banner-sub">现场设备配置、图纸、功能区、回路灯点或设备坐标已发生后续变更；请完成最新版本的核验与正式冻结后再执行签收。本历史快照仍可供查阅与导出。</span>
                       </div>
                     </div>`:y.missingEvidence?x?`<div class="pacom-row-sub">当前记录核验进度 ${c.verifiedCount}/${c.deviceCount} 且缺少冻结时刻完整逐设备证据，禁止直接签收或退回；请补齐现场核验与全层自检后重新冻结新版。</div>`:`<div class="pacom-banner" style="padding:12px 14px;">
                           <div class="pacom-banner-text">
                             <span class="pacom-banner-title">缺少原始逐设备证据或核验不完整，禁止直接签收</span>
                             <span class="pacom-banner-sub">当前记录核验进度 ${c.verifiedCount}/${c.deviceCount}，仅支持只读查阅与导出；请完成现场复核与全层自检后重新冻结新版。</span>
                           </div>
                         </div>`:y.canSignOff&&n.signOffDelivery?`<div style="display:flex; flex-direction:column; gap:10px;">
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
                         </div>`:y.isRejected?`<div class="pacom-banner pacom-banner--critical" style="padding:12px 14px;">
                             <div class="pacom-banner-text">
                               <span class="pacom-banner-title">已退回整改${p.rejectedBy?`（退回人：${o(p.rejectedBy)}）`:""}</span>
                               <span class="pacom-banner-sub">${p.rejectedAt?`时间：${o(p.rejectedAt.replace("T"," ").slice(0,19))} ｜ `:""}原因：${o(p.rejectReason??c.note??"需现场整改后重新冻结")}</span>
                             </div>
                           </div>`:`<span class="pacom-row-sub">${c.status==="frozen"?o(y.validityLabel+"。签收和退回需要完整楼层的接收权限。"):"阶段留档仅用于施工过程记录，需满足全部门控并正式冻结后才可签收交付。"}</span>`}
          </div>
          <div class="dep-modal-foot">
            <button type="button" class="pacom-btn" data-export-snapshot="${o(c.id)}">导出单批快照 CSV</button>
            <button type="button" class="pacom-btn" data-close-modals="1">关闭</button>
          </div>
        </div>
      </aside>`}if(e.planSwapReviewFloorId){const c=t.floors.find(S=>S.id===e.planSwapReviewFloorId),p=e.planChangeAlerts[e.planSwapReviewFloorId],x=(e.planSwapReviewFloorId===e.activeFloorId?e.floorDevices:e.buildingDevicesByFloor.get(e.planSwapReviewFloorId)??[]).filter(S=>!!S.planPoint),g=e.lightMarkers.filter(S=>S.floorId===e.planSwapReviewFloorId);if(c&&p){const S=Ln(c),f=a&&e.session.scope.allowedFloorIds.includes(c.id)&&!e.session.scope.allowedZoneIds?.length,m=S?"先回到该层配置，复核管理边界后再确认点位。":f?"":"确认全层点位需要该楼层的完整部署权限。",b=[...x.map(w=>({name:w.name,point:w.planPoint})),...g.map(w=>({name:w.label,point:w}))];s.push(`
        <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="换图影响核对清单">
          <div class="dep-modal-card">
            <div class="dep-modal-head">
              <h3 class="dep-modal-title">换图影响核对（${o(c.name)} ｜ v${p.previousVersion} → v${p.currentVersion}）</h3>
              <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
            </div>
            <div class="dep-modal-body">
              <div class="pacom-banner" style="padding:10px 12px;">
                <div class="pacom-banner-text">
                  <span class="pacom-banner-title">已保留全部硬件绑定与物理安装复核，需核对图纸落点是否偏移</span>
                  <span class="pacom-banner-sub">如有位移可直接在画布上拖拽设备点位微调；确认无误后仍须重新执行全层自检（FTT）方可冻结新版本。</span>
                </div>
              </div>
              <div class="pacom-row-sub">受影响已标记设备 ${x.length} 台 ｜ 关联回路灯点 ${g.length} 个</div>
              <div class="dep-check-list" style="max-height:200px;">
                ${b.length?b.map(({name:w,point:M})=>`<div class="dep-check-item">
                  <span>${o(w)}</span>
                  <span class="pacom-row-sub">${Math.round(M.x*100)}%, ${Math.round(M.y*100)}%</span>
                </div>`).join(""):'<div class="pacom-row-sub">本层尚无已标记的设备或灯点。</div>'}
              </div>
              ${m?`<p class="pacom-row-sub">${o(m)}</p>`:""}
            </div>
            <div class="dep-modal-foot">
              <button type="button" class="pacom-btn" data-close-modals="1">返回画布拖拽微调</button>
              <button type="button" class="pacom-btn pacom-btn--primary" data-clear-plan-alert="${o(c.id)}" ${m?"disabled":""}>确认点位核对无误</button>
            </div>
          </div>
        </dialog>`)}}if(e.confirmDialog){const c=e.confirmDialog;s.push(`
      <dialog class="dep-modal-scrim" data-modal-scrim="1" role="dialog" aria-modal="true" aria-label="${o(c.title)}">
        <div class="dep-modal-card dep-modal-card--sm">
          <div class="dep-modal-head">
            <h3 class="dep-modal-title">${o(c.title)}</h3>
            <button type="button" class="pacom-drawer-close" data-close-modals="1" aria-label="关闭">${Fe("x",16)}</button>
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
            <button type="button" class="pacom-drawer-close" data-close-lightbox="1" aria-label="关闭预览">${Fe("x",16)}</button>
          </div>
          <div class="dep-lightbox-body">
            <img src="${o(e.lightboxPlan.imageUrl)}" alt="${o(e.lightboxPlan.title)}" />
          </div>
        </div>
      </dialog>`),{dialogs:s.join(""),evidenceDock:l}}const hl={pdf:["application/pdf"],jpg:["image/jpeg"],jpeg:["image/jpeg"],png:["image/png"],webp:["image/webp"],txt:["text/plain"],csv:["text/csv","text/plain","application/vnd.ms-excel"],xls:["application/vnd.ms-excel"],xlsx:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],doc:["application/msword"],docx:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],dwg:["image/vnd.dwg","application/acad","application/x-acad","application/dwg","image/x-dwg"]},yl=4*1024*1024;function kr(e,t){const a=e.split(".").at(-1)?.toLowerCase()??"",n=Object.hasOwn(hl,a)?hl[a]:void 0;if(!n||t&&t!=="application/octet-stream"&&!n.includes(t.toLowerCase()))throw new Error("文件名或文件类型不受支持，请选择图片、工程图纸或文档。");return n[0]}async function Ir(e,t){const a=e.getFloorDocContent?(await e.getFloorDocContent(t.id))?.fileUrl:e.mode==="demo"?t.fileUrl:"";if(!a||a.length>Math.ceil(yl/3)*4+170)throw new Error("附件内容不可用或超过 4 MB。");const n=a.indexOf(","),s=/^data:([\w.+/-]*);base64$/i.exec(a.slice(0,n));if(!s||n<0)throw new Error("附件内容格式无效。");const l=kr(t.name,s[1]??""),i=atob(a.slice(n+1));if(!i.length||i.length>yl)throw new Error("请选择非空且不超过 4 MB 的附件。");return{type:l,url:`data:${l};base64,${a.slice(n+1)}`,blob:new Blob([Uint8Array.from(i,d=>d.charCodeAt(0))],{type:l})}}function jr(e,t){const a=URL.createObjectURL(t),n=document.createElement("a");n.href=a,n.download=e,document.body.append(n);try{n.click()}finally{n.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}}function cs(e,t,a,n,s,l){return!n||!a.canEditDeployment||!en(t,a,e)?"删除需要整个楼层的管理权限。":l?.state!=="loaded"||!s||s.some(i=>i.floorId!==e)?"整层设备清单尚未核实，请重新读取。":Bl(s)}function $l(e,t,a,n,s,l,i){const d=a.buildings.filter(m=>e==="project"?m.projectId===t:m.id===t),v=new Set(d.map(m=>m.id)),k=e==="project"?t:d[0]?.projectId,c=a.floors.filter(m=>v.has(m.buildingId)),p=s&&n.canEditDeployment&&k!==void 0&&a.projects.some(m=>m.id===k)&&n.allowedProjectIds.includes(k)&&d.every(m=>n.allowedBuildingIds.includes(m.id))&&c.every(m=>n.allowedFloorIds.includes(m.id))&&!n.allowedZoneIds?.length,y=new Map;for(const m of c){const b=l.get(m.id);p&&b&&i[m.id]?.state==="loaded"&&b.every(w=>w.floorId===m.id)&&y.set(m.id,b)}const x=new Map;let g=!1;function S(){if(!p)return{state:"blocked",reason:"删除需要整个对象的管理权限。"};if(!g&&x.size)return{state:"retry",reason:[...x.values()].some(w=>w==="forbidden")?"部分楼层的设备清单无权读取，暂时无法核实删除条件。":"楼层设备清单读取失败，暂时无法核实删除条件。"};if(y.size!==c.length)return{state:"checking",reason:"正在核对该对象的楼层设备清单…"};const m=Bl([...y.values()].flat());return{state:m?"blocked":"ready",reason:m}}async function f(m,b){if(g||!p)return;const w=c.filter(M=>!y.has(M.id));g=!0;try{for(let M=0;M<w.length&&b();M+=4)await Promise.all(w.slice(M,M+4).map(async Y=>{try{const X=await m(Y.id);if(X.some(ce=>ce.floorId!==Y.id))throw new Error("设备清单与楼层不符");y.set(Y.id,X),x.delete(Y.id)}catch(X){x.set(Y.id,wa(X).status)}}))}finally{g=!1}}return{kind:e,id:t,status:S,readMissing:f}}const Ld="button[data-info-trigger],button[data-info-note],button[data-info-hint]",Cd=600,qd=300,Ad=200;let Md=0;function Ei(e){const t=new AbortController;let a,n,s,l,i;function d(){clearTimeout(s),n=void 0}function v(){clearTimeout(l),a&&delete a.panel.dataset.exiting}function k(){if(v(),!a)return;const{trigger:M,panel:Y,placeholder:X}=a;a=void 0,M.hasAttribute("data-info-hint")||M.setAttribute("aria-expanded","false");const ce=(M.getAttribute("aria-describedby")??"").split(/\s+/).filter(ae=>ae&&ae!==Y.id);ce.length?M.setAttribute("aria-describedby",ce.join(" ")):M.removeAttribute("aria-describedby"),X||M.removeAttribute("aria-controls"),Y.popover==="manual"&&(Y.hidePopover(),Y.removeAttribute("popover")),Y.hidden=!0,X?.isConnected?X.replaceWith(Y):Y.remove()}function c(){d(),k()}function p(){if(!a)return;const{trigger:M,panel:Y}=a;if(!M.isConnected||!M.getClientRects().length)return c();const X=M.getBoundingClientRect(),ce=12,ae=Y.offsetWidth,G=Y.offsetHeight,se=(Ie,Ve)=>Math.max(ce,Math.min(Ie,Ve-ce));let we=se(X.left+(X.width-ae)/2,window.innerWidth-ae),Oe=X.top-G-4,ge="top";Oe<ce&&(ge="bottom",Oe=X.bottom+4),M.hasAttribute("data-info-hint")&&window.innerWidth>=961&&X.right+8+ae<=window.innerWidth-ce&&(ge="right",we=X.right+8,Oe=X.top+(X.height-G)/2),Y.dataset.side=ge,Y.style.left=Math.round(we)+"px",Y.style.top=Math.round(se(Oe,window.innerHeight-G))+"px"}function y(M,Y){if(!M.isConnected||!M.getClientRects().length)return;if(a?.trigger!==M){c();const ce=M.dataset.infoTrigger?document.getElementById(M.dataset.infoTrigger):null;if(M.dataset.infoTrigger&&!ce)return;const ae=ce??document.createElement("div"),G=ce?document.createComment("info"):void 0;if(G&&ae.replaceWith(G),!ce)if(ae.id="pacom-info-"+ ++Md,ae.className="pacom-info-popover",ae.textContent=M.dataset.infoHint??M.dataset.infoNote??"",M.hasAttribute("data-info-hint"))ae.dataset.menuHint="";else{const Oe=document.createElement("span");Oe.className="pacom-info-title",Oe.textContent=M.getAttribute("aria-label"),ae.prepend(Oe),M.setAttribute("aria-controls",ae.id)}const se=M.closest('dialog:modal,[aria-modal="true"]');(se??document.body).appendChild(ae),ae.tabIndex=-1,ae.hidden=!1,se&&typeof ae.showPopover=="function"&&(ae.popover="manual",ae.showPopover());const we=[M.getAttribute("aria-describedby"),ae.id].filter(Boolean).join(" ");M.setAttribute("aria-describedby",we),a={trigger:M,panel:ae,placeholder:G,display:Y}}const{panel:X}=a;v(),a.display=Y,X.dataset.display=Y,X.setAttribute("role",Y==="pinned"?"dialog":"tooltip"),Y==="pinned"?(X.setAttribute("aria-modal","false"),X.setAttribute("aria-label",M.getAttribute("aria-label")??M.textContent?.trim()??"")):(X.removeAttribute("aria-modal"),X.removeAttribute("aria-label")),M.hasAttribute("data-info-hint")||M.setAttribute("aria-expanded",String(Y==="pinned")),p()}function x(M){const Y=M instanceof Element?M.closest(Ld):null;return Y&&e.contains(Y)&&!Y.matches(":disabled")?Y:null}function g(M){return M instanceof Node&&a&&(a.trigger.contains(M)||a.panel.contains(M))}function S(M){return M.hasAttribute("data-info-preview")||M.hasAttribute("data-info-note")||M.hasAttribute("data-info-hint")}function f(){v(),l=window.setTimeout(()=>{if(a?.display==="preview"){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return k();a.panel.dataset.exiting="",l=window.setTimeout(k,Ad)}},qd)}function m(M){if(M.pointerType!=="mouse")return;const Y=i;if(Y&&(M.clientX<Y.left||M.clientX>=Y.right||M.clientY<Y.top||M.clientY>=Y.bottom)&&(i=void 0),g(M.target))return v();const X=x(M.target);X?.hasAttribute("data-info-hint")&&i||!X||M.relatedTarget instanceof Node&&X.contains(M.relatedTarget)||!S(X)||a?.display==="pinned"||(d(),n=X,s=window.setTimeout(()=>{n=void 0,a?.display!=="pinned"&&y(X,"preview")},X.hasAttribute("data-info-hint")?0:Cd))}function b(M){if(M.pointerType!=="mouse")return;const Y=M.relatedTarget instanceof Node?M.relatedTarget:null;n&&!n.contains(Y)&&d(),a?.display==="preview"&&g(M.target)&&!g(Y)&&!a.trigger.matches(":focus-visible")&&f()}const w={signal:t.signal};return document.addEventListener("pointerover",m,w),document.addEventListener("pointerout",b,w),document.addEventListener("click",M=>{const Y=x(M.target);Y?.hasAttribute("data-info-hint")&&(i=Y.matches(":hover")?Y.getBoundingClientRect():void 0,c())},{...w,capture:!0}),document.addEventListener("focusin",M=>{const Y=x(M.target);Y&&S(Y)&&Y.matches(":focus-visible")&&a?.display!=="pinned"&&(d(),y(Y,"preview"))},w),document.addEventListener("focusout",M=>{g(M.target)&&!g(M.relatedTarget)&&c()},w),document.addEventListener("pointerdown",M=>{a&&!g(M.target)?c():d()},{...w,capture:!0}),document.addEventListener("click",M=>{const Y=x(M.target);!Y||Y.hasAttribute("data-info-hint")||(M.preventDefault(),a?.trigger===Y&&a.display==="pinned"?c():y(Y,"pinned"))},w),document.addEventListener("keydown",M=>{if(i=void 0,M.key==="Tab"&&a?.panel.contains(document.activeElement)){a.trigger.focus({preventScroll:!0}),c();return}if(M.key!=="Escape"||(d(),!a))return;M.preventDefault(),M.stopImmediatePropagation(),(a.panel.contains(document.activeElement)?a.trigger:null)?.focus({preventScroll:!0}),c()},{...w,capture:!0}),window.addEventListener("resize",p,w),window.addEventListener("scroll",p,{...w,capture:!0}),{close:c,destroy(){t.abort(),c()}}}const Er={lighting:{title:"人感与光感自治参数",help:"保存后需重新同步边缘配置并执行全层自检。",fields:[["offDelayMin","自动关灯延时 (分)",1,180],["restoreMin","恢复自动延时 (分)",1,180],["luxOn","开灯光感门限 (lx)",10,2e3],["luxOff","关灯光感门限 (lx)",10,2e3]]},hvac:{title:"暖通温控与保护参数",help:"设定温度安全边界与无人节能回退。",fields:[["coolMinC","制冷下限 (°C)",16,30,.5],["heatMaxC","制热上限 (°C)",16,32,.5],["unoccupiedDelayMin","无人节能延时 (分)",1,240],["minCycleMin","防频繁启停 (分)",1,30]]},gateway:{title:"网关离线自治与心跳策略",help:"配置断网期间的本地联动与边缘缓存。",fields:[["heartbeatSec","心跳周期 (秒)",5,300],["offlineHoldMin","断网自治保持 (分)",5,1440],["cacheFlushSec","边缘缓存刷新间隔 (秒)",10,600]]},meter:{title:"智能电表计量采集参数",help:"配置轮询周期、互感器变比与需量统计窗口。",fields:[["pollSec","采集轮询周期 (秒)",5,300],["ctRatio","CT 变比倍率",1,1e3],["demandWindowMin","需量滑窗周期 (分)",5,60]]}},Fd=new Set(Object.values(Er).flatMap(e=>e.fields.map(([t])=>t)));function _d(e){if(e===null)return!0;if(!e||typeof e!="object"||Array.isArray(e))return!1;const t=Object.entries(e);return t.length>0&&t.every(([a,n])=>Fd.has(a)&&Number.isFinite(n))}function Lr(e){return Er[e==="hvac"||e==="gateway"||e==="meter"?e:"lighting"]}function Dd(e,t){if(t.category==="sensor")return'<div class="dep-drawer-section"><p role="status">该类设备暂无可编辑自治参数。</p></div>';const a=e.deviceParams.get(t.id);if(!a||a.state==="error")return`<div class="dep-drawer-section"><p role="status">${o(a?.message??"尚未读取设备参数。")}</p>
      <button type="button" class="pacom-btn" data-retry-device-params>重新读取参数</button></div>`;const{title:n,help:s,fields:l}=Lr(t.category),i=e.canEdit&&e.caps.deviceParams?"":"disabled";return`<form data-save-dev-params="${o(t.id)}" class="dep-drawer-section">
    <div><div class="dep-drawer-section-title">${n}</div><div class="pacom-row-sub">${a.values?s:"本设备尚未配置自治参数。"}</div></div>
    <div class="dep-param-grid">${l.map(([d,v,k,c,p],y)=>{const x=a.values?.[d];return`<label class="dep-field"${l.length===3&&y===2?' style="grid-column:span 2;"':""}><span class="dep-field-label">${v}</span>
        <input class="pacom-input" name="${d}" type="number" min="${k}" max="${c}" step="${p??1}" value="${Number.isFinite(x)?x:""}" ${i}></label>`}).join("")}</div>
    <button class="pacom-btn pacom-btn--primary" type="submit" disabled>保存设备参数</button>
  </form>`}function wl(e,t,a){if(t.category==="sensor")return null;const n={...a};let s=!1;for(const[l]of Lr(t.category).fields){const i=e.elements.namedItem(l);if(!(!i||i.value===i.defaultValue)){if(!i.value.trim()||!i.validity.valid||!Number.isFinite(i.valueAsNumber))return null;i.valueAsNumber!==a?.[l]&&(n[l]=i.valueAsNumber,s=!0)}}return s?n:null}function hi(e){return e.map(t=>`${t.x*1e3},${t.y*1e3}`).join(" ")}function Li(e,t,a={}){const n=e.managementBoundary,s=[],l=[];n?.mode==="partial"&&s.push(`<polygon class="plan-management-line${Ln(e)?" needs-review":""}" points="${hi(n.vertices)}"><title>${o(n.areaName)}</title></polygon>`);for(const i of t){if(i.floorId!==e.id||!i.outline||i.id===a.omitId)continue;const d=a.selectedId===i.id,v=to(i,e),k=a.action==="filter-zone"&&d?"all":i.id,c=a.action?` data-${a.action}="${o(k)}"`:"",p=a.detail?.(i),y=o(i.name+(v?" · 待复核":"")+(p?` · ${p}`:""));if(s.push(`<polygon class="plan-zone-shape${d?" is-selected":""}${v?" needs-review":""}" data-zone-shape="${o(i.id)}" points="${hi(i.outline.vertices)}"${c}><title>${y}</title></polygon>`),a.labels===!1)continue;const x=Wr(i.outline.vertices);if(!x)continue;const g=`left:${x.x*100}%;top:${x.y*100}%`;l.push(c?`<button type="button" class="plan-zone-label" style="${g}"${c} aria-pressed="${d}">${y}</button>`:`<span class="plan-zone-label" style="${g}">${y}</span>`)}return`<svg class="plan-area-layer" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>${l.join("")}`}function Io(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Cr(e,t,a){const n=o(e);return`<button type="button" class="pacom-square-icon-btn" popovertarget="${n}" data-object-actions="${n}" aria-label="${o(t)}的更多操作">${Fe("more-horizontal",16)}</button>
    <div popover="auto" id="${n}" class="dep-action-popover" role="group" aria-label="${o(t)}的操作">${a}</div>`}function qr(e,t=!1){if(!e.drawerOpen||e.activeNav!=="device_marking"&&e.activeNav!=="device_list")return"";const a=e.floorDevices.find(g=>g.id===e.selectedId)??null;if(!a)return"";const{canEdit:n,caps:s}=e,l=e.meshRoles[a.id]??{proxy:!1,relay:!1,meshUuid:vr(e.activeFloorId)},i=e.lightMarkers.filter(g=>g.deviceId===a.id),d=Sa(a.connectivity,!!a.hardwareBinding),v=Io(n,s.lightMarkers,"待后端回路灯点接口对接"),k=Io(n,s.meshRoles,"待后端蓝牙 Mesh 接口对接"),c=Io(n,s.manageDevice,"待后端设备管理接口对接"),p=e.tree.zones.filter(g=>g.floorId===e.activeFloorId),y=e.floorDevices.filter(g=>g.category==="gateway"),x=e.bindingDraft&&e.bindingDraft.deviceId===a.id?e.bindingDraft:{deviceId:a.id,gatewayId:a.hardwareBinding?.gatewayId??(a.category==="gateway"?a.id:y[0]?.id??""),protocol:a.hardwareBinding?.protocol??gi[0],networkAddress:a.hardwareBinding?.networkAddress??"",portOrChannel:a.hardwareBinding?.portOrChannel??"",modbusUnitId:String(a.hardwareBinding?.modbusUnitId??""),physicalInstalled:a.physicalInstalled};return`
    <aside class="dep-docked-drawer ${t?"dep-docked-drawer--sticky":""}" aria-label="设备配置抽屉">
      <div class="pacom-drawer-head">
        <div style="min-width:0; flex:1;">
          <div class="dep-drawer-title-row">
            <h3 class="pacom-drawer-title">${o(a.name)}</h3>
            <span class="pacom-badge ${d.cls}">${d.label}</span>
          </div>
          <div class="pacom-row-sub" style="margin-top:3px;">
            ${o(e.getZoneLabel(a.logicalZoneId))} ｜ ${o(ko[a.category])} ｜ v${a.version}
          </div>
        </div>
        <div style="display:inline-flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-toggle-edit-dev-meta="1" ${c}>${e.editingDeviceMeta?"收起":"编辑"}</button>
          <button type="button" class="pacom-drawer-close" data-close-sel="1" aria-label="收起抽屉">${Fe("x",16)}</button>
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
                  <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-add-light-marker="${o(a.id)}" ${v}>+ 添加灯点</button>
                </div>
                ${i.length===0?'<span class="pacom-row-sub">可切至画布「回路灯点」直接点图落点，或点右上角添加</span>':i.map(g=>`
                          <div class="pacom-receipt-item" style="padding:8px 10px;">
                            <span style="font-size:14px;"><strong>${o(g.channel)}</strong> ｜ ${o(g.label)}</span>
                            <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-del-light-marker="${o(g.id)}" ${v}>删除</button>
                          </div>`).join("")}
              </div>`:""}

          ${rn(a)?`
              <div class="dep-drawer-section">
                <div class="dep-drawer-section-head">
                  <span class="dep-drawer-section-title">
                    <span>蓝牙 Mesh 节点角色</span>
                    ${En("蓝牙 Mesh 角色说明","Proxy 代理建议每层启用 2–3 个供现场移动端接入；Relay 中继建议控制在总节点 10% 以内，面板默认关闭以避免广播风暴。")}
                  </span>
                  <code style="font-size:12px; color:var(--pacom-text-secondary);">${o(l.meshUuid)}</code>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Proxy 代理</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.proxy}" aria-label="切换 Proxy 代理" data-toggle-mesh-role="proxy" data-mesh-dev="${o(a.id)}" ${k}><span class="pacom-switch-thumb"></span></button>
                </div>
                <div class="dep-drawer-switch-row">
                  <span>Relay 中继</span>
                  <button type="button" class="pacom-switch" role="switch" aria-checked="${l.relay}" aria-label="切换 Relay 中继" data-toggle-mesh-role="relay" data-mesh-dev="${o(a.id)}" ${k}><span class="pacom-switch-thumb"></span></button>
                </div>
              </div>`:""}

          <form data-role="binding-form" class="dep-drawer-section">
            <span class="dep-drawer-section-title">硬件绑定与物理安装复核</span>
            ${a.category!=="gateway"?`
                <label class="dep-field">
                  <span class="dep-field-label">所属上游网关</span>
                  <select class="pacom-select" name="gatewayId" data-binding-field="gatewayId" ${n?"":"disabled"}>
                    ${y.length===0?'<option value="">本层暂未登记网关（请先添加边缘网关）</option>':`<option value="">请选择上游网关</option>${y.map(g=>`<option value="${o(g.id)}" ${x.gatewayId===g.id?"selected":""}>${o(g.name)}${g.connectivity==="offline"?"（离线）":""}</option>`).join("")}`}
                  </select>
                </label>`:`<input type="hidden" name="gatewayId" value="${o(a.id)}" />`}
            <div class="dep-param-grid">
              <label class="dep-field">
                <span class="dep-field-label">通信协议</span>
                <select class="pacom-select" name="protocol" data-binding-field="protocol" ${n?"":"disabled"}>
                  ${gi.map(g=>`<option value="${g}" ${x.protocol===g?"selected":""}>${g.toUpperCase()}</option>`).join("")}
                </select>
              </label>
              <label class="dep-field">
                <span class="dep-field-label">网络地址 / 主题</span>
                <input class="pacom-input" name="networkAddress" data-binding-field="networkAddress" placeholder="地址或主题" value="${o(x.networkAddress)}" ${n?"":"disabled"} />
              </label>
            </div>
            <label class="dep-field">
              <span class="dep-field-label">端口 / 回路</span>
              <input class="pacom-input" name="portOrChannel" data-binding-field="portOrChannel" placeholder="端口或回路" value="${o(x.portOrChannel)}" ${n?"":"disabled"} />
            </label>
            <label class="dep-field" data-modbus-unit ${x.protocol.startsWith("modbus_")?"":"hidden"}><span class="dep-field-label">Modbus 单元地址</span><input class="pacom-input" type="number" min="0" max="255" step="1" name="modbusUnitId" data-binding-field="modbusUnitId" placeholder="未登记" value="${o(x.modbusUnitId)}" ${n?"":"disabled"}></label>
            <div class="dep-drawer-switch-row">
              <span>现场物理安装已复核</span>
              <button type="button" class="pacom-switch" role="switch" aria-checked="${x.physicalInstalled}" aria-label="切换现场物理安装复核状态" data-toggle-phys="1" ${n?"":"disabled"}><span class="pacom-switch-thumb"></span></button>
            </div>
            <button class="pacom-btn pacom-btn--primary" type="submit" ${n?"":'disabled title="当前角色为只读权限"'}>保存绑定与复核（v${e.bindingDraftVersion??a.version}）</button>
            ${e.bindingDraftVersion!==void 0?'<button class="pacom-btn" type="button" data-discard-binding>舍弃草稿并载入当前绑定</button>':""}
          </form>`:Dd(e,a)}
      </div>
    </aside>
  `}function Td(e){const{tree:t,canEdit:a,caps:n}=e;if(t.projects.length===0)return`
      <div class="dep-work-row--canvas">
        <main class="pacom-spatial-stage" style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:24px;">
          <div style="max-width:480px; width:100%;">${cn(a,n.spatial,"map-pin")}</div>
        </main>
      </div>`;const s=e.activeBuildingId?e.sortedBuildingFloors(e.activeBuildingId):[],l=s.find(m=>m.id===e.activeFloorId)??s[0],i=e.floorDevices,d=t.zones.filter(m=>m.floorId===e.activeFloorId),v=e.drawerOpen?i.find(m=>m.id===e.selectedId)??null:null,k=e.canvasSearch.trim().toLowerCase(),c=i.filter(m=>!(e.deviceFilter==="unverified"&&m.physicalInstalled||e.deviceFilter==="unplaced"&&m.planPoint||k&&!`${m.name} ${e.getZoneLabel(m.logicalZoneId)}`.toLowerCase().includes(k))),p=i.filter(m=>!m.planPoint).length,y=e.planChangeAlerts[e.activeFloorId]??null,x=i.find(m=>m.category==="lighting")??null,g=e.canvasBrush==="light_marker"&&v?.category==="lighting"&&a&&n.lightMarkers,S=!!l?.plan,f=Io(a,n.spatial,"待后端空间建档接口对接");return`
    <div class="dep-work-row--canvas">
      <main class="pacom-spatial-stage" style="flex:1; min-width:0;">
        ${S?`
            <div class="pacom-hud-search-wrap dep-marking-search" data-open="${e.hudPoolOpen}">
              <button type="button" class="pacom-btn dep-open-compact-search" data-compact-search aria-label="搜索设备与打开设备池">${Fe("search",16)}</button>
              <div class="pacom-hud-bar" style="padding:0 6px 0 12px;">
                ${Fe("search",16)}
                <input class="pacom-hud-input" name="canvasSearch" data-dep-canvas-search placeholder="搜索本层设备或功能区…" value="${o(e.canvasSearch)}" aria-label="搜索本层设备" />
                <button type="button" class="pacom-hud-pill" style="${e.hudPoolOpen?"background:var(--pacom-selected-layer); color:var(--pacom-text-primary);":""}" data-toggle-hud-pool="1">设备池 ${i.length}${p>0?` ｜ 未标记 ${p}`:""}</button>
              </div>

              ${e.hudPoolOpen?`
                  <div class="pacom-hud-sheet">
                    <div class="pacom-hud-sheet-head">
                      <strong role="heading" aria-level="3" style="font-size:14px;">${o(l?.name??"当前楼层")} 设备池<span class="pacom-heading-count">（${c.length}）</span></strong>
                      <button type="button" class="pacom-drawer-close" data-close-hud-pool="1" aria-label="收起">${Fe("x",16)}</button>
                    </div>
                    <div class="pacom-pane-toolbar" style="padding:8px 10px;">
                      <div class="pacom-tabs" role="tablist" aria-label="设备池筛选">
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="all"}" data-dev-filter="all">全部 ${i.length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unverified"}" data-dev-filter="unverified">待复核 ${i.filter(m=>!m.physicalInstalled).length}</button>
                        <button type="button" class="pacom-tab" role="tab" aria-selected="${e.deviceFilter==="unplaced"}" data-dev-filter="unplaced">未标记 ${i.filter(m=>!m.planPoint).length}</button>
                      </div>
                    </div>
                    <div class="pacom-list" style="padding:6px;">
                      ${c.length===0?'<div class="pacom-row-sub" style="padding:20px; text-align:center;">本层暂无匹配设备</div>':c.map(m=>`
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
                 <button type="button" class="pacom-drawer-close" style="width:22px; height:22px;" data-dismiss-canvas-notice="1" aria-label="关闭提示">${Fe("x",12)}</button>
               </div>`:""}

        ${e.placingMode&&v?`<div class="dep-canvas-mode-pill" role="status">
                 <span>正在定位「${o(v.name)}」，请点击平面图落点</span>
                 <button type="button" class="dep-canvas-mode-cancel" data-toggle-place="1">取消</button>
               </div>`:g?`<div class="dep-canvas-mode-pill" role="status">
                   <span>回路灯点模式：点击平面图为「${o(v.name)}」布置灯点</span>
                   <button type="button" class="dep-canvas-mode-cancel" data-brush="device">退出</button>
                 </div>`:e.canvasBrush==="light_marker"?`<div class="dep-canvas-mode-pill" role="status">
                     <span>回路灯点模式：请先选择一台照明回路设备</span>
                     ${x?`<button type="button" class="dep-canvas-mode-cancel" data-pick-dev="${o(x.id)}">选中 ${o(rl(x))}</button>`:""}
                   </div>`:y?`<div class="dep-canvas-mode-pill" role="status">
                       <span>底图已更新至 v${y.currentVersion}，请核对本层 ${i.filter(m=>m.planPoint).length} 个点位</span>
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
                  ${Li(l,d,{labels:e.canvasBrush==="zone"})}
                  ${i.filter(m=>m.planPoint).map(m=>{const b=a&&e.canvasBrush==="device"&&!e.placingMode,w=m.connectivity==="online"&&!m.physicalInstalled?"pacom-dot--warning":Sa(m.connectivity,!!m.hardwareBinding).dot;return`
                        <button type="button" class="pacom-pin ${m.id===e.selectedId&&e.drawerOpen?"is-selected":""} ${m.connectivity==="offline"?"pacom-pin--offline":""} ${b?"is-draggable":""}"
                          style="left:${(m.planPoint.x*100).toFixed(2)}%; top:${(m.planPoint.y*100).toFixed(2)}%;"
                          data-pick-dev="${o(m.id)}" ${b?`data-drag-pin="${o(m.id)}"`:""}
                          title="${o(m.name)}${m.physicalInstalled?" ｜ 已复核":" ｜ 待复核"}${b?"（可直接拖拽调整坐标）":""}">
                          <span class="pacom-dot ${w}"></span>
                          <span>${o(rl(m))}</span>
                        </button>`}).join("")}
                  ${e.canvasBrush==="light_marker"?e.lightMarkers.filter(m=>i.some(b=>b.id===m.deviceId)).map(m=>`
                            <span class="dep-light-dot" style="left:${(m.x*100).toFixed(1)}%; top:${(m.y*100).toFixed(1)}%;" title="${o(m.label)}（${o(m.channel)}）">
                              ${Fe("sparkles",12)}<span>${o(m.label.slice(0,6))}</span>
                            </span>`).join(""):""}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" data-single-floor-drop="${o(e.activeFloorId)}" style="max-width:440px; width:100%;">
                    <div class="dep-empty-icon">${Fe("upload",20)}</div>
                    <strong class="dep-empty-title">${o(l?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">${a&&n.spatial?"可直接将平面底图拖拽至此，或点击下方按钮原地上传，上传后立即在此标记设备。":"当前角色为只读权限，请联系项目管理员先为本层上传平面底图。"}</span>
                    ${a&&n.spatial?`<div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                             <label class="pacom-btn pacom-btn--primary" style="cursor:pointer;">
                               <span>上传 ${o(l?.name??"本层")} 平面底图</span>
                               <input type="file" name="markingNoPlanUpload_${o(e.activeFloorId)}" accept="image/*" data-upload-floor="${o(e.activeFloorId)}" style="display:none;" ${f} />
                             </label>
                             <button type="button" class="pacom-btn" data-jump-floor-config="${o(e.activeFloorId)}">前往项目配置</button>
                           </div>`:""}
                  </div>
                </div>`}
        </div>

        ${wr(s,e.activeFloorId,"scrubber-floor")}

        ${S?`
            <div class="pacom-canvas-dock" role="toolbar" aria-label="标记图层与缩放">
              <div class="pacom-dock-modes" role="group" aria-label="标记工具">
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="device"}" data-brush="device">设备标记</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="light_marker"}" data-brush="light_marker">回路灯点</button>
                <button type="button" class="pacom-dock-btn" aria-pressed="${e.canvasBrush==="zone"}" data-brush="zone">功能区</button>
              </div>
              <span class="pacom-dock-sep" aria-hidden="true"></span>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="out" aria-label="缩小">${Fe("minus",16)}</button>
              <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-dep-zoom="reset" data-role="dep-zoom-label">${Math.round(e.zoom*100)}%</button>
              <button type="button" class="pacom-dock-icon" data-dep-zoom="in" aria-label="放大">${Fe("plus",16)}</button>
            </div>`:""}
      </main>
      ${qr(e,!1)}
    </div>
  `}function Pd(e){if(e.tree.projects.length===0)return cn(e.canEdit,e.caps.spatial,"list");const t=e.viewScope.level!=="floor",a=e.floorDevices,n=Wl(e),s=a.filter(S=>S.connectivity==="online").length,l=a.filter(S=>S.connectivity==="offline").length,i=a.filter(Si).length,d=!!(e.listSearch.trim()||e.listStatusFilter!=="all"||e.listCategoryFilter!=="all"),v=e.floorDeviceLoadState??{},k=t?Object.entries(v).filter(([,S])=>S.state!=="loaded"):e.activeFloorId&&v[e.activeFloorId]&&v[e.activeFloorId].state!=="loaded"?[[e.activeFloorId,v[e.activeFloorId]]]:[],c=k.length>0,p=S=>c?"":`（${S}）`,y=t?Object.values(v).filter(S=>S.state==="loaded").length:c?0:1,x=c&&k.every(([,S])=>S.state==="forbidden"),g=c?y===0?x?"当前范围无权查看设备列表（403）":"当前范围设备列表读取失败，暂无法统计数量":`筛选结果 ${n.length} 台 · 已读取 ${a.length} 台（已读 ${y} 层，另有 ${k.length} 个楼层读取失败或无权查看）`:`筛选结果 ${n.length} 台 · 当前范围 ${a.length} 台（${s} 在线、${l} 离线${i?`、${i} 待入网`:""}）`;return`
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
              <option value="unverified" ${e.listStatusFilter==="unverified"?"selected":""}>待物理复核${p(a.filter(S=>!S.physicalInstalled).length)}</option>
            </select>
            <select class="pacom-select" name="deviceCategoryFilter" data-list-cat-filter aria-label="按设备类别筛选">
              <option value="all" ${e.listCategoryFilter==="all"?"selected":""}>全部类别</option>
              ${Object.keys(ko).map(S=>`<option value="${S}" ${e.listCategoryFilter===S?"selected":""}>${ko[S]}</option>`).join("")}
            </select>
            <button type="button" class="pacom-square-icon-btn" data-refresh-dep="1" title="刷新设备列表" aria-label="刷新设备列表">${Fe("refresh-cw",16)}</button>
          </div>
          <span class="pacom-row-sub">${o(g)}</span>
        </div>

        ${e.inventoryView==="topology"?Sr(e,n):`<div class="pacom-table-card">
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
                ${n.length===0?a.length===0?c?`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>${x?"无权查看当前范围设备（403）":"设备列表读取失败"}</strong><span>${o(k.map(([,S])=>S.message).filter(Boolean).join("；")||"请刷新重试或联系管理员核对楼层权限。")}</span><button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-refresh-dep="1">重新加载</button></div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>当前范围暂无登记设备</strong><span>${t?"在设备标记中选择楼层后可登记设备。":"登记设备后可到楼层图上标记位置。"}</span>${!t&&e.canEdit&&e.caps.createDevice?'<button type="button" class="pacom-btn pacom-btn--primary pacom-btn--sm" style="margin-top:6px;" data-open-new-dev="1">+ 新增设备</button>':""}</div></td></tr>`:`<tr><td colspan="6"><div class="pacom-empty-state" style="padding:36px 16px;"><strong>暂无匹配筛选条件的设备</strong><span>可调整搜索关键词或清空状态与类别筛选条件。</span>${d?'<button type="button" class="pacom-btn pacom-btn--sm" style="margin-top:6px;" data-clear-list-filter="1">清空筛选</button>':""}</div></td></tr>`:n.map(S=>`
                          <tr style="${t?"":"cursor:pointer;"} ${S.id===e.selectedId&&e.drawerOpen?"background:var(--pacom-selected-layer);":""}" ${t?"":`data-open-dev-drawer="${o(S.id)}"`}>
                            <td>
                              <div style="font-weight:450;">${o(S.name)}</div>
                              <div class="pacom-row-sub">${t?o(Wa(e.tree,S.floorId,e.viewScope.level==="all-projects"))+" · ":""}${o(e.getZoneLabel(S.logicalZoneId))} ｜ ${o(ko[S.category])} ｜ v${S.version}</div>
                              <div class="dep-compact-meta">
                                <span class="pacom-badge ${S.hardwareBinding?"pacom-badge--neutral":"pacom-badge--warning"}">${S.hardwareBinding?S.hardwareBinding.protocol.toUpperCase():"未绑定"}</span>
                                <span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span>
                                ${S.planPoint?"":'<span class="pacom-badge pacom-badge--warning">未标记</span>'}
                              </div>
                            </td>
                            <td class="dep-col-secondary"><span class="${S.planPoint?"dep-coordinates":"pacom-badge pacom-badge--warning"}">${S.planPoint?`${Math.round(S.planPoint.x*100)}%, ${Math.round(S.planPoint.y*100)}%`:"未标记"}</span></td>
                            <td class="dep-col-secondary">${S.hardwareBinding?`<strong>${o(S.hardwareBinding.protocol.toUpperCase())} · ${o(S.hardwareBinding.networkAddress)}</strong><div class="pacom-row-sub">${o(S.hardwareBinding.portOrChannel||"通道待登记")}</div>`:"未绑定"}</td>
                            <td class="dep-col-secondary"><span class="pacom-badge ${S.physicalInstalled?"pacom-badge--online":"pacom-badge--warning"}">${S.physicalInstalled?"已复核":"待复核"}</span></td>
                            <td>${(()=>{const f=Sa(S.connectivity,!!S.hardwareBinding);return`<span class="pacom-badge ${f.cls}">${f.label}</span>`})()}</td>
                            <td class="dep-device-actions">
                              <div class="dep-object-actions">
                                ${t?`<button type="button" class="pacom-btn pacom-btn--sm" data-open-scoped-device="${o(S.id)}">查看设备</button>`:`<button type="button" class="pacom-btn pacom-btn--sm" data-view-binding="${o(S.id)}">查看绑定</button>
                                ${Cr("dep-device-"+S.id,S.name,`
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
      ${qr(e,!0)}
    </div>
  `}function Rd(e){if(e.tree.projects.length===0)return cn(e.canEdit,e.caps.spatial,"folder-kanban");const t=Io(e.canEdit,e.caps.deviceGroups,"待后端设备分组接口对接"),a=new Map(e.floorDevices.map(c=>[c.id,c])),n=e.groupSearch.trim().toLowerCase(),s=e.groups.filter(c=>[c.name,...c.deviceIds.map(p=>a.get(p)?.name??"")].some(p=>p.toLowerCase().includes(n))),l=s.filter(c=>c.track==="mesh_auto"),i=s.filter(c=>c.track==="cloud_biz"),d=s.find(c=>c.id===e.selectedGroupId)??s[0],v=c=>{const p=c.map(y=>a.get(y)?.name??y).slice(0,3);return p.length===0?"暂未编排成员设备":`${p.join("、")}${c.length>3?` 等 ${c.length} 台`:""}`},k=c=>{const p=c.deviceIds.map(x=>a.get(x)),y=c.track==="mesh_auto"&&c.groupType.includes("灯")&&!p.some(x=>x?.category==="lighting");return`
    <div class="pacom-setting-row dep-group-row" data-selected="${c.id===d?.id}">
      <div class="pacom-setting-meta" style="gap:4px;">
        <span class="pacom-setting-title" style="flex-wrap:wrap; row-gap:4px;">
          <button type="button" class="dep-text-button" data-select-group="${o(c.id)}" aria-expanded="${c.id===d?.id}">${o(c.name)}</button>
          <span class="pacom-badge pacom-badge--neutral" style="white-space:nowrap;">${o(c.groupType)}</span>
          ${y?'<span class="pacom-badge pacom-badge--warning" style="white-space:nowrap;">缺照明执行端</span>':""}
        </span>
        <span class="dep-group-desc">${c.deviceIds.length} 台成员 · ${p.filter(x=>!x||x.connectivity!=="online").length} 台待检查 ｜ ${o(v(c.deviceIds))}</span>
      </div>
      <div class="pacom-setting-control">
        <button type="button" class="pacom-btn pacom-btn--sm" data-test-group="${o(c.id)}" ${e.canEdit?"":'disabled title="需部署编辑权限"'}>组控测试</button>
        ${Cr("dep-group-"+c.id,c.name,`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-group="${o(c.id)}" ${t}>编辑</button>
        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-group="${o(c.id)}" ${t}>删除</button>`)}
      </div>
    </div>`};return`
    <input type="search" class="pacom-input" aria-label="搜索分组或成员" placeholder="搜索组名或成员" data-group-search value="${o(e.groupSearch)}">
    <div class="dep-group-columns">
      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>端侧蓝牙 Mesh 自治组（${l.length}）</span>
            ${En("端侧蓝牙 Mesh 自治组说明","用于照明与人感/光感本地自治联动，断网仍可端侧执行；系统会自动纳入本层蓝牙适配器或边缘网关以防状态漏报。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${l.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的端侧自治分组":"本层暂无端侧自治分组"}</span></div>`:l.map(k).join("")}
        </div>
      </section>

      <section class="pacom-section">
        <div class="pacom-section-head">
          <h2 class="pacom-section-title" style="display:inline-flex; align-items:center; gap:6px;">
            <span>云端业务分组（${i.length}）</span>
            ${En("云端业务分组说明","适用于空调、标牌或行政部门批控场景，无需依赖蓝牙 Mesh 配网，可供空间总览与智能策略复用。")}
          </h2>
        </div>
        <div class="pacom-settings-card">
          ${i.length===0?`<div class="pacom-setting-row"><span class="pacom-row-sub">${n?"没有匹配的云端业务分组":"本层暂无云端业务分组"}</span></div>`:i.map(k).join("")}
        </div>
      </section>
    </div>
    ${d?`<section class="dep-section-card"><h3>${o(d.name)} · 成员</h3>${d.deviceIds.map(c=>{const p=a.get(c);return p?`<div class="pacom-setting-row"><span>${o(p.name)} <small>${o(Sa(p.connectivity,!!p.hardwareBinding).label)}</small></span><button class="pacom-btn" data-topo-jump="${o(c)}">定位设备</button></div>`:"<p>成员资料不可用</p>"}).join("")||"<p>尚未添加成员</p>"}</section>`:""}
  `}function zd(e){if(e.tree.projects.length===0)return cn(e.canEdit,e.caps.spatial,"waypoints");const t=e.floorDevices,a=t.filter(s=>s.category==="gateway"),n=t.filter(s=>s.connectivity==="online");return`<div class="dep-summary-strip"><span>网关 <b>${a.length}</b></span><span>关联末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding).length}</b></span><span>无线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&rn(s)).length}</b> · 有线末端 <b>${t.filter(s=>s.category!=="gateway"&&s.hardwareBinding&&!rn(s)).length}</b></span><span>在线 <b>${n.length} / ${t.length}</b></span><span>基线 ${e.edgeSync.version>0?`v${e.edgeSync.version}`:"待建立"} · ${e.edgeSync.dirty||!e.edgeSync.lastSyncedAt?"待同步":"已同步"}<small>最近同步 ${o(e.edgeSync.lastSyncedAt||"暂无记录")}</small></span></div>
    ${Is("设备网络关系","topo-mode",[["mesh","硬件绑定"],["business","业务联动"]],e.topoMode)}
    ${e.meshFindings.length?`<div class="dep-section-card">${e.meshFindings.map(s=>`<p>${o(s.title)} ${s.deviceId?`<button class="pacom-btn" data-topo-jump="${o(s.deviceId)}">定位</button>`:""}</p>`).join("")}<button class="pacom-btn" data-clear-mesh-findings>清除结果</button></div>`:""}
    ${e.topoMode==="mesh"?Sr(e):`<div class="dep-binding-graph">${e.groups.map(s=>`<div class="dep-graph-branch"><strong class="dep-graph-root">${o(s.name)}<small>${o(s.groupType)}</small></strong><ul class="dep-graph-targets">${s.deviceIds.map(l=>{const i=t.find(d=>d.id===l);return i?`<li><button class="dep-graph-node" data-topo-jump="${o(l)}">${o(i.name)}</button></li>`:"<li>成员资料不可用</li>"}).join("")}</ul></div>`).join("")||"<p>尚未登记业务分组</p>"}</div>`}`}function ln(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Bd(e,t,a){const n=[e.projectType?.trim(),Lo(e)].filter(Boolean).join("　");return`<span class="dep-project-cover" aria-hidden="true">${e.imageUrl?`<img src="${o(e.imageUrl)}" alt="">`:Fe("building-2",20)}</span>
    <span class="dep-project-root-copy"><strong class="dep-project-root-name">${o(e.name)}</strong>
      ${n?`<span class="pacom-row-sub dep-project-address">${o(n)}</span>`:""}
      <span class="pacom-row-sub dep-project-count">${a?"楼宇数量":"可见楼宇数量"} ${t}</span></span>`}function Od(e,t,a,n="cards"){const{tree:s,canEdit:l,caps:i}=e;if(s.projects.length===0)return cn(l,i.spatial,"layers","deployment",e.hasFullSpatialInventory);const d=s.projects.find(k=>k.id===e.activeProjectId);if(e.viewScope.level==="all-projects"||!d)return zc(n);const v=s.buildings.filter(k=>k.projectId===d.id);if(e.projectDrill==="building"||e.projectDrill==="floor"){const k=v.find(c=>c.id===e.activeBuildingId)??v[0]??null;if(!k)return Sl(e,d,v,n);if(e.session.scope.deploymentAccess==="project-directory"){const c=e.sortedBuildingFloors(k.id),p=e.projectDrill==="floor"&&c.find(x=>x.id===e.activeFloorId),y=Ci(d.name,k.name,p?p.name:void 0);if(p){const x=s.zones.filter(g=>g.floorId===p.id);return y+'<h3 class="dep-project-root-name">功能区</h3>'+(x.length?'<ul class="pacom-list">'+x.map(g=>"<li>"+o(g.name)+"</li>").join("")+"</ul>":'<p class="pacom-row-sub">暂无可访问的功能区。</p>')}return y+'<h3 class="dep-project-root-name">楼层</h3>'+(c.length?c.map(x=>'<button type="button" class="dep-project-card" data-drill-floor-btn="'+o(x.id)+'">'+o(x.name)+"</button>").join(""):'<p class="pacom-row-sub">暂无可访问的楼层。</p>')}if(e.projectDrill==="floor"){const c=e.sortedBuildingFloors(k.id),p=c.find(y=>y.id===e.activeFloorId)??c[0]??null;if(p)return Ud(e,d,k,c,p,t,a)}return Nd(e,d,k)}return Sl(e,d,v,n)}function Ar(e,t,a){return a?e.managedFloorMode==="selected"?t.length?`指定楼层 · ${t.length>6?`${t.length} 个已建楼层`:t.map(n=>n.name).join("、")}`:"指定楼层 · 尚未添加":e.managedFloorMode?`整栋 · 地上 ${e.aboveFloors} 层${e.belowFloors>0?` · 地下 ${e.belowFloors} 层`:""}${e.hasRoof?" · 含 RF":""}`:`已建档 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""} · 管理范围待确认`:`可见 ${t.length} 层${t.some(n=>n.kind==="roof")?"（含 RF）":""}`}function Ci(e,t,a){return`<nav class="dep-project-location" aria-label="当前位置">
    <button type="button" class="dep-project-location-link" data-proj-drill="overview">${o(e)}</button>
    <span class="dep-project-location-sep" aria-hidden="true">›</span>
    ${a?`<button type="button" class="dep-project-location-link" data-proj-drill="building">${o(t)}</button><span class="dep-project-location-sep" aria-hidden="true">›</span><span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(a)}</span>`:`<span class="dep-project-location-current" data-project-location-current tabindex="-1" aria-current="page">${o(t)}</span>`}
  </nav>`}function Sl(e,t,a,n){const{canEdit:s,caps:l}=e,i=s||!!e.session.scope.projectProfileWriteIds?.includes(t.id),d=ln(i,l.updateProject,"待项目编辑接口对接"),v=ln(s,l.spatial,"待后端空间建档接口对接"),k=ln(s,l.createBuilding,"暂不支持创建楼宇与楼层"),c=yd(t),p=e.hasProjectMap&&t.location?.confirmed&&Mo(t.location)&&no(t.location.crs),y=Lo(t),x=e.hasFullSpatialInventory,g=!s||!l.createBuilding,S=t.description?.trim(),f=c?`<a href="${o(c)}" target="_blank" rel="noopener noreferrer">查看地图</a>`:p?`<details data-recorded-map><summary>查看地图</summary><span role="status"></span><figure hidden>
        <img alt="${o(t.name)}项目位置"><span aria-hidden="true" class="reg-map-pin">${Fe("map-pin",20)}</span>
        <figcaption class="reg-map-attribution"></figcaption></figure></details>`:"";return`
    <section class="dep-project-config dep-project-config--overview" aria-label="项目资料与楼宇">

      <div class="dep-project-strip">
        <div class="dep-project-summary-row"><div class="dep-project-strip-main">
          ${Bd(t,a.length,x)}
        </div>
        <button type="button" class="dep-project-location-link dep-directory-back" data-global-space-pick="all">${Fe("chevron-left",14)} 全部项目</button>
        ${i?`<button type="button" class="pacom-btn" data-open-edit-proj="1" ${d}>${Fe("pencil",16)} 编辑项目</button>`:""}
        </div>
        <details class="dep-project-record"><summary><span>项目资料</span>${Fe("chevron-down",16)}</summary>
          <dl>${y||f||t.location?`<dt>项目地址</dt><dd>${o(y)}${f}${t.location&&!t.location.confirmed?'<span class="pacom-row-sub">项目位置待核对</span>':""}</dd>`:""}
            <dt>项目时区</dt><dd>${t.timezone?o(mr(t.timezone)):"尚未设置"}</dd>
            ${S?`<dt>项目说明</dt><dd class="dep-project-description">${o(S)}</dd>`:""}
          </dl></details>
      </div>
      ${a.length===0?`<section class="dep-first-project dep-first-building">
            <span class="dep-first-icon" aria-hidden="true">${Fe("building-2",20)}</span>
            <h3>${x?"尚无楼宇":"暂无可访问的楼宇"}</h3>
            <p>${g?"请联系机构管理员核对楼宇访问范围。":x?"创建项目中的第一栋楼宇。":"可创建楼宇，或联系机构管理员核对现有楼宇的访问范围。"}</p>
            ${g?"":`<button type="button" class="pacom-btn" data-open-new-bld="1">${Fe("plus",16)} 创建楼宇</button>`}
          </section>`:Yc("楼宇",a.map(m=>{const b=e.sortedBuildingFloors(m.id),w=m.managedFloorMode==="whole"&&x?ks(m,b):[],M=Ar(m,b,x);return{id:m.id,name:m.name,search:[m.name,M].join(" "),html:`<button type="button" class="dep-project-card" data-drill-building="${o(m.id)}" aria-label="进入 ${o(m.name)} 楼层配置">
                <span class="dep-project-cover" aria-hidden="true">${m.imageUrl?`<img src="${o(m.imageUrl)}" alt="">`:Fe("building-2",20)}</span>
                <span class="dep-project-root-copy"><strong class="dep-project-root-name">${o(m.name)}</strong>
                <span class="pacom-row-sub dep-project-address">${o(M)}</span></span></button>
                ${s?`<div class="dep-directory-actions">${w.length?`<button type="button" class="pacom-btn pacom-btn--ghost" data-fill-missing-floors="${o(m.id)}" ${v}>补齐 ${w.length} 个规划楼层</button>`:""}
                <button type="button" class="pacom-btn pacom-btn--ghost" data-edit-building="${o(m.id)}" ${v}>编辑</button></div>`:""}`}}),n,s?`<button type="button" class="pacom-btn" data-open-new-bld ${k}>${Fe("plus",16)} 创建楼宇</button>`:"")}
    </section>
  `}function Nd(e,t,a){const{canEdit:n,caps:s}=e,l=ln(n,s.spatial,"待后端空间建档接口对接"),i=e.sortedBuildingFloors(a.id),d=i.filter(f=>!f.plan),v=d.length,k=v===1?d[0]:null,c=i.filter(f=>e.tree.zones.filter(m=>m.floorId===f.id).length===0).length,p=e.hasFullSpatialInventory&&a.managedFloorMode==="whole"?ks(a,i):[],y=i.filter(f=>!f.areaSqm),x=y.filter(f=>f.kind==="above"?!0:f.kind==="below"?e.batchAreaIncludeBelow:f.kind==="roof"?e.batchAreaIncludeRoof:!1),g=e.floorListSearch.trim().toLowerCase(),S=i.filter(f=>{if(e.floorListFilter==="missing_plan"&&f.plan||e.floorListFilter==="missing_zone"&&e.tree.zones.filter(m=>m.floorId===f.id).length>0)return!1;if(g){const m=e.tree.zones.filter(b=>b.floorId===f.id).map(b=>b.name).join(" ");if(!`${f.name} ${m}`.toLowerCase().includes(g))return!1}return!0});return`
    <div class="dep-project-config dep-project-config--building">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Ci(t.name,a.name)}
        <details class="dep-building-photo"><summary><span role="heading" aria-level="3">整栋楼宇图</span></summary>${a.imageUrl?`<img loading="lazy" src="${o(a.imageUrl)}" alt="${o(a.name)}整栋楼宇图">`:`<p class="pacom-row-sub">尚未上传楼宇图片。</p>${n&&s.spatial?`<button type="button" class="pacom-btn" data-edit-building="${o(a.id)}">上传楼宇图片</button>`:""}`}</details>
        <div class="dep-project-heading-meta">
        <span class="pacom-row-sub dep-project-managed-description">${o(Ar(a,i,e.hasFullSpatialInventory))}</span>
        </div>
      </div>
      <div class="pacom-unified-head-actions">
        <div class="dep-row-menu-wrap dep-l2-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-l2-more="1" aria-haspopup="menu" aria-expanded="${e.l2MoreOpen}" aria-label="更多楼宇操作" title="更多楼宇操作">
            ${Fe("more-horizontal",16)}
          </button>
          ${e.l2MoreOpen?`<div class="dep-row-menu" role="menu" style="min-width:148px;">
                   <button type="button" class="dep-row-menu-item" role="menuitem" data-edit-building="${o(a.id)}" ${l}>楼宇参数</button>
                   ${y.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-batch-fill-area="${o(a.id)}" ${l}>批量填面积</button>`:""}
                   ${i.length>0&&p.length>0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-fill-missing-floors="${o(a.id)}" ${l}>补齐缺失 ${p.length} 层</button>`:""}
                   ${i.length>0&&v===0?`<button type="button" class="dep-row-menu-item" role="menuitem" data-open-batch-modal="1" ${l}>批量替换底图</button>`:""}
                 </div>`:""}
        </div>
        ${i.length?`<button type="button" class="pacom-btn" data-open-new-floor="1" ${l}>新增楼层</button>`:""}
        ${k?`<label class="pacom-btn pacom-btn--primary dep-project-upload" style="opacity:${!n||!s.spatial?"0.45":"1"};">
                 <span>上传 ${o(k.name)} 底图</span>
                 <input type="file" class="dep-project-file-input" name="singleMissingPlan_${o(k.id)}" accept="image/*" data-upload-floor="${o(k.id)}" ${l} />
               </label>`:v>1?`<button type="button" class="pacom-btn pacom-btn--primary" data-open-batch-modal="1" ${l}>批量上传底图</button>`:""}
      </div>
    </div>

    ${i.length===0?`
        <div class="dep-empty-card">
          <div class="dep-empty-icon">${Fe("layers",20)}</div>
          <strong class="dep-empty-title">${o(a.name)} 暂无楼层</strong>
          <span class="pacom-row-sub">先添加需要管理的楼层，再上传对应的平面底图。</span>
          <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-floor="1" ${l}>新增楼层</button>
        </div>`:`
        <div class="pacom-log-toolbar">
          <div class="pacom-log-filters">
            <div class="pacom-tabs" role="tablist" aria-label="楼层筛选">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="all"}" data-floor-list-filter="all">全部 ${i.length}</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorListFilter==="missing_plan"}" data-floor-list-filter="missing_plan">缺底图 ${v}</button>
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
                     <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${x.length===0||!n||!s.spatial?"disabled":""}>应用至 ${x.length} 个空缺层</button>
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
                ${S.length===0?'<tr><td colspan="6"><div class="pacom-empty-state" style="padding:32px 16px;"><strong>当前筛选无匹配楼层</strong><span>可切换回「全部」查看已建楼层。</span></div></td></tr>':S.map(f=>{const m=e.tree.zones.filter(b=>b.floorId===f.id);return`
                            <tr style="cursor:pointer;" data-drill-floor="${o(f.id)}">
                              <td>
                                <div style="display:inline-flex; align-items:center; gap:8px;">
                                  <span class="pacom-dot ${f.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                                  <strong>${o(f.name)}</strong>
                                </div>
                              </td>
                              <td><span class="pacom-row-sub">${f.areaSqm?`${f.areaSqm} m²`:"—"}</span></td>
                              <td><div class="dep-project-boundary-summary">${f.managementBoundary?.mode==="partial"?`<span>部分区域</span><span class="pacom-row-sub">${o(f.managementBoundary.areaName)}</span>${Ln(f)?'<span class="pacom-badge pacom-badge--warning">边界待复核</span>':""}`:"<span>整层</span>"}</div></td>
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
                                ${m.length>0?`<span>${m.length} 区</span> <span class="pacom-row-sub" style="margin-left:4px;">${o(m.slice(0,2).map(b=>b.name.replace(new RegExp(`^${f.name}\\s*`,"i"),"")).join("、"))}${m.length>2?"…":""}</span>`:'<span class="pacom-row-sub">未划分</span>'}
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
            <span>显示 ${S.length} / ${i.length} 层 ｜ 已传底图 ${i.length-v} 层</span>
          </div>
        </div>`}
    </div>
  `}function Ud(e,t,a,n,s,l,i){const{canEdit:d,caps:v}=e,k=ln(d,v.spatial,"待后端空间建档接口对接"),c=ln(d,v.floorDocs,"待后端工程资料接口对接"),p=e.tree.zones.filter(b=>b.floorId===s.id),y=e.floorDocs.filter(b=>b.floorId===s.id),x=e.floorDevices.filter(b=>b.floorId===s.id),g=e.floorDeviceLoadState?.[s.id],S=cs(s.id,e.tree,e.session.scope,v.spatial,e.buildingDevicesByFloor.get(s.id),g),f=n.filter(b=>b.id!==s.id),m=d&&v.spatial;return`
    <div class="dep-project-config dep-project-config--floor">
    <div class="dep-drill-bar">
      <div class="dep-project-heading-copy">
        ${Ci(t.name,a.name,s.name)}
        <div class="dep-project-heading-meta">
          <span class="pacom-row-sub">${s.plan?`底图 v${s.plan.planVersion}`:"待上传底图"} · ${p.length} 个功能区</span>
        </div>
      </div>
      ${s.plan?`<div class="pacom-unified-head-actions">
        <button type="button" class="pacom-btn" data-jump-floor-marking="${o(s.id)}">前往设备标记 →</button>
      </div>`:""}
    </div>

    <div class="dep-floor-workbench">
      <div class="dep-fit-area"><button type="button" class="dep-whole-building" data-return-whole aria-label="返回整栋楼宇" title="整栋楼宇">${Fe("building-2",16)}</button>${wr(n,s.id,"drill-floor-btn")}${s.plan?wd():""}</div>
      <button type="button" data-floor-inspector class="pacom-btn dep-inspector-switch" aria-expanded="true">收起详情</button>
      ${s.plan?l(s):""}
    <div class="dep-plan-preview-box" ${m?`data-single-floor-drop="${o(s.id)}"`:""}>
      ${s.plan?`<div class="dep-plan-toolbar">
        <button type="button" class="dep-plan-tool-btn" data-open-lightbox="1" data-lb-title="${o(a.name)} ${o(s.name)} 平面底图" data-lb-src="${o(s.plan.imageUrl)}">查看大图</button>
        <label class="dep-plan-tool-btn dep-project-upload" style="opacity:${m?"1":"0.45"};">
          <span>替换底图</span>
          <input type="file" class="dep-project-file-input" name="floorPlanDrop_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${k} />
        </label>
        ${s.managementBoundary?.mode==="partial"||p.some(b=>b.outline)?"":`<button type="button" class="dep-plan-tool-btn" style="color:var(--pacom-status-critical);" data-clear-floor-plan="${o(s.id)}" ${k}>移除底图</button>`}
      </div>`:""}
      ${s.plan?i(s):`<div class="dep-plan-empty-drop">
               <div class="dep-empty-icon">${Fe("upload",20)}</div>
               <strong role="heading" aria-level="3" style="font-size:14px; color:var(--pacom-text-primary);">${o(s.name)} 尚未上传平面底图</strong>
               <span class="pacom-row-sub">${m?"拖拽图片到此处，或选择文件。支持 WebP / PNG / JPG。":d?"底图上传功能暂不可用。":"可由具有编辑权限的成员上传底图。"}</span>
               ${m?`<label class="pacom-btn pacom-btn--primary dep-project-upload">
                 <span>选择平面图文件</span>
                 <input type="file" class="dep-project-file-input" name="floorPlanEmpty_${o(s.id)}" accept="image/*" data-upload-floor="${o(s.id)}" ${k} />
               </label>`:""}
             </div>`}
    </div>

    ${s.plan?"":l(s)}
    </div>

    <section class="pacom-section">
      <div class="pacom-section-head">
        <h2 class="pacom-section-title">楼层属性与空间划分</h2>
        <span class="pacom-row-sub">${g?.state==="loaded"?`已关联 ${x.length} 台设备`:"设备清单待核实"} ｜ ${p.length} 个功能区</span>
      </div>
      <div class="pacom-settings-card">
        <div class="pacom-setting-row pacom-setting-row--end">
          <form data-save-floor="${o(s.id)}" style="display:flex; align-items:flex-end; gap:12px; flex-wrap:wrap; flex:1;">
            <label class="dep-field" style="width:120px;">
              <span class="dep-field-label">楼层名称</span>
              <input class="pacom-input" name="fName" value="${o(s.name)}" required ${k} />
            </label>
            <label class="dep-field" style="width:150px;">
              <span class="dep-field-label">建筑面积 (m²)</span>
              <input class="pacom-input" name="fArea" type="number" step="0.1" value="${o(s.areaSqm??"")}" placeholder="选填" ${k} />
            </label>
            <button type="submit" class="pacom-btn" ${k}>保存属性</button>
          </form>
          <button type="button" class="pacom-btn pacom-btn--danger" data-delete-floor="${o(s.id)}" ${S?`disabled title="${o(S)}"`:""}>删除楼层</button>
        </div>

        <div class="pacom-setting-row" style="justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="pacom-tabs" role="tablist" aria-label="楼层附属配置">
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="zones"}" data-floor-detail-tab="zones">功能区（${p.length}）</button>
              <button type="button" class="pacom-tab" role="tab" aria-selected="${e.floorDetailTab==="docs"}" data-floor-detail-tab="docs">工程资料（${y.length}）</button>
            </div>
            ${En("功能区与工程资料说明","功能区用于按办公区、实验区、会议室等逻辑范围归类设备与策略；跨楼层复用名称和类型，轮廓在各层图纸上分别绘制。")}
          </div>
          ${e.floorDetailTab==="zones"?p.length>0&&f.length>0?`<button type="button" class="pacom-btn" data-open-copy-zones="${o(s.id)}" ${k}>复用至其他层…</button>`:"":`<label class="pacom-btn" style="cursor:${!d||!v.floorDocs?"not-allowed":"pointer"}; opacity:${!d||!v.floorDocs?"0.45":"1"};">
                   <span>+ 关联文件</span>
                   <input type="file" name="attachDoc_${o(s.id)}" accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp,.txt" data-attach-doc="${o(s.id)}" style="display:none;" ${c} />
                 </label>`}
        </div>

        ${e.floorDetailTab==="zones"?`
              ${p.length===0?`
                  <div class="pacom-setting-row" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <span class="pacom-row-sub">可用模板批量添加功能区名称，再在图上绘制轮廓。</span>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                      ${fr.map(b=>`<button type="button" class="pacom-btn pacom-btn--sm" data-apply-zone-tpl="${o(b.key)}" data-tpl-floor="${o(s.id)}" ${k}>+ ${o(b.label)}</button>`).join("")}
                    </div>
                  </div>`:p.map(b=>e.editingZoneId===b.id?`
                            <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-save-edit-zone="${o(b.id)}" data-zone-floor="${o(s.id)}">
                              <label class="dep-field" style="width:220px;">
                                <span class="dep-field-label">功能区名称</span>
                                <input class="pacom-input" name="zName" maxlength="80" value="${o(b.name)}" required ${k} />
                              </label>
                              <label class="dep-field" style="width:140px;">
                                <span class="dep-field-label">空间类型</span>
                                <select class="pacom-select" name="zCat" ${k}>
                                  ${Object.keys(Kn).map(w=>`<option value="${w}" ${b.category===w?"selected":""}>${Kn[w]}</option>`).join("")}
                                </select>
                              </label>
                              <button type="submit" class="pacom-btn pacom-btn--primary" ${k}>保存</button>
                              <button type="button" class="pacom-btn" data-cancel-edit-zone="1">取消</button>
                            </form>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">${o(b.name)} <span class="pacom-badge pacom-badge--neutral">${o(Kn[b.category]??b.category)}</span></span><span class="pacom-row-sub">${b.outline?to(b,s)?"轮廓待复核":"已绘制轮廓":"待绘制"}</span>
                              </div>
                              <div class="pacom-setting-control">
                                ${s.plan?`<button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-zone-list-draw="${o(b.id)}" ${Ln(s)?'disabled title="请先复核管理边界"':k}>${b.outline?to(b,s)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>`:""}
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" data-edit-zone="${o(b.id)}" ${k}>编辑资料</button>
                                <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-zone="${o(b.id)}" ${k}>删除</button>
                              </div>
                            </div>`).join("")}
              <form class="pacom-setting-row" style="gap:10px; justify-content:flex-start; align-items:flex-end;" data-add-zone="${o(s.id)}">
                <label class="dep-field" style="width:240px;">
                  <span class="dep-field-label">新增功能区</span>
                  <input class="pacom-input" name="zoneName" maxlength="80" placeholder="如：${o(s.name)} 东侧实验区" required ${k} />
                </label>
                <label class="dep-field" style="width:140px;">
                  <span class="dep-field-label">空间类型</span>
                  <select class="pacom-select" name="zoneCat" ${k}>
                    ${Object.keys(Kn).map(b=>`<option value="${b}">${Kn[b]}</option>`).join("")}
                  </select>
                </label>
                <button type="submit" class="pacom-btn" ${k}>+ 添加功能区</button>
              </form>`:y.length===0?'<div class="pacom-setting-row"><span class="pacom-row-sub">本层暂无关联竣工图纸或设备手册，可点击右上角「+ 关联文件」挂载。</span></div>':y.map(b=>`
                    <div class="pacom-setting-row">
                      <div class="pacom-setting-meta">
                        <span class="pacom-setting-title">${o(b.name)}</span>
                        <span class="pacom-row-sub">${o(b.boundScope)} · ${b.planVersion?`关联底图 v${b.planVersion}`:"未记录底图版本"} ｜ ${o(b.size)} ｜ ${o(b.updatedAt)}</span>
                      </div>
                      <div class="pacom-setting-control">
                        <select class="pacom-select" name="docCat_${o(b.id)}" data-doc-category="${o(b.id)}" aria-label="资料分类" style="width:108px;" ${ln(d,v.manageDocs,"待后端资料分类接口对接")}>
                          ${cd.map(w=>`<option value="${w}" ${b.category===w?"selected":""}>${w}</option>`).join("")}
                        </select>
                        <button type="button" class="pacom-btn pacom-btn--sm" data-preview-doc="${o(b.id)}">${b.fileUrl?"打开":"查阅"}</button>
                        <button type="button" class="pacom-btn pacom-btn--ghost pacom-btn--sm" style="color:var(--pacom-status-critical);" data-del-doc="${o(b.id)}" ${ln(d,v.manageDocs,"待后端工程资料删除接口对接")}>删除</button>
                      </div>
                    </div>`).join("")}
      </div>
    </section>
    </div>
  `}function Jo(e,t,a){const n=e.projects.find(i=>i.id===t?.projectId);if(!n)return{level:"overview",projectId:(e.projects.find(d=>d.id===a)??e.projects[0])?.id??""};const s=e.buildings.find(i=>i.id===t?.buildingId&&i.projectId===n.id);if(!s||t?.level==="overview")return{level:"overview",projectId:n.id};const l=e.floors.find(i=>i.id===t?.floorId&&i.buildingId===s.id);return!l||t?.level!=="floor"?{level:"building",projectId:n.id,buildingId:s.id}:{level:"floor",projectId:n.id,buildingId:s.id,floorId:l.id}}function Nn(e,t){return e.querySelector(`[name="${t}"]`)?.value??""}function Hd(e,t){const a=e.querySelector('[name="bFloorMode"]:checked')?.value;return{name:Nn(e,"bName"),area:Nn(e,"bArea"),stdFloorArea:Nn(e,"bStdFloorArea"),above:Nn(e,"bAbove"),below:Nn(e,"bBelow"),hasRoof:e.querySelector('[name="bRoof"]')?.checked??!1,floorMode:a==="whole"||a==="selected"?a:"",selectedFloors:Nn(e,"bSelectedFloors"),imageUrl:t}}function xl(e,t){const a=e.name.trim(),n=e.area.trim()?Number(e.area):null;if(!a||n!==null&&(!Number.isFinite(n)||n<0))return null;const s={};if(a!==t.name.trim()&&(s.name=a),n!==(t.areaSqm??null)&&(s.areaSqm=n),e.imageUrl&&e.imageUrl!==t.imageUrl&&(s.imageUrl=e.imageUrl),t.managedFloorMode!=="selected"&&(e.above!==String(t.aboveFloors)||e.below!==String(t.belowFloors)||e.hasRoof!==t.hasRoof)){const l=Number(e.above),i=Number(e.below);if(!e.above.trim()||!e.below.trim()||!Number.isInteger(l)||l<0||l>ta.above||!Number.isInteger(i)||i<0||i>ta.below||!(l||i||e.hasRoof))return null;l!==t.aboveFloors&&(s.aboveFloors=l),i!==t.belowFloors&&(s.belowFloors=i),e.hasRoof!==t.hasRoof&&(s.hasRoof=e.hasRoof)}return s}function mo(e,t){e.selected=t,e.insertAfter=void 0;const a=e.vertices[t];a&&(e.cursor={...a})}function Vd(e,{floor:t,zones:a}){const n=a.find(s=>s.id===e.id);return(!e.id||!!n)&&e.revision===(n?.revision??0)&&e.planVersion===t.plan?.planVersion&&e.boundaryRevision===(t.managementBoundary?.revision??0)}const Un=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,Wd={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Qo=e=>`left:${e.x*100}%;top:${e.y*100}%`;function Zd(){const e=new Map,t=new Map;function a(l,i){if(!l.plan)return;const d=structuredClone(i?.outline?.vertices??[]);e.set(l.id,{id:i?.id,name:i?.name??"",category:i?.category??"office",revision:i?.revision??0,planVersion:l.plan.planVersion,boundaryRevision:l.managementBoundary?.revision??0,vertices:d,history:[],selected:-1,cursor:d.at(-1)??{x:.5,y:.5},saving:!1,error:""}),i&&t.set(l.id,i.id)}function n(l){const{floor:i,zones:d,devices:v,canWrite:k}=l;if(!i.plan)return"";const c=e.get(i.id),p=c&&k(c.id)?c:void 0,y=d.find(b=>b.id===t.get(i.id)),x=Ln(i),g=!!(p&&(p.conflict||!Vd(p,l))),S=!!p&&!g,f=d.filter(b=>b.outline).length,m=p?.saving?" disabled":"";return`<section class="dep-zone-studio" data-zone-workspace="${o(i.id)}" aria-label="楼层功能区图纸">
      <div class="dep-zone-tools">
        ${p?`<strong role="heading" aria-level="3">${p.id?"编辑功能区":"绘制功能区"}</strong>`:`${d.length>6?'<input class="pacom-input" type="search" placeholder="搜索功能区" aria-label="搜索本层功能区" data-zone-search>':""}<label class="dep-zone-choice">功能区
          <select class="pacom-select" data-zone-choice>
            <option value="">全部功能区（${d.length}）</option>
            ${d.map(b=>`<option value="${o(b.id)}"${b.id===y?.id?" selected":""}>${o(b.name)}${b.outline?to(b,i)?" · 待复核":"":" · 待绘制"}</option>`).join("")}
          </select></label>
          ${y&&k(y.id)?`<button type="button" class="pacom-btn" data-zone-edit${x?" disabled":""}>${y.outline?to(y,i)?"复核轮廓":"编辑轮廓":"绘制轮廓"}</button>
            <button type="button" class="pacom-btn pacom-btn--ghost" data-zone-remove>删除功能区</button>`:""}
          ${k()?`<button type="button" class="pacom-btn" data-zone-new${x?" disabled":""}>绘制功能区</button>`:""}`}
      </div>
      ${S?`<div class="dep-zone-tools">
        <label class="dep-boundary-field"><span>功能区名称</span><input class="pacom-input" maxlength="80" data-zone-name value="${o(p.name)}"${m}></label>
        <label class="dep-boundary-field"><span>空间类型</span><select class="pacom-select" data-zone-type${m}>${Object.entries(Kn).map(([b,w])=>`<option value="${b}"${p.category===b?" selected":""}>${w}</option>`).join("")}</select></label>
      </div>`:""}
      <div class="dep-zone-paper"><div class="dep-zone-image">
        <img src="${o(i.plan.imageUrl)}" alt="${o(i.name)} 平面底图" draggable="false">
        ${Li(i,d,{selectedId:y?.id,omitId:S?p.id:void 0,action:p?void 0:"pick-zone",labels:!p})}
        ${v.filter(b=>b.floorId===i.id&&b.planPoint).map(b=>`<span class="dep-zone-device" data-zone-device="${o(b.id)}" style="${Qo(b.planPoint)}" title="${o(b.name)}"></span>`).join("")}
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
          <button type="button" class="pacom-btn pacom-btn--primary" data-zone-save>${p.saving?"保存中…":"保存功能区"}</button></div>`:!g&&(x||f<d.length)?`<p class="pacom-row-sub">${x?"请先在管理边界中复核新图纸，再编辑功能区。":`本层有 ${d.length-f} 个功能区待绘制。`}</p>`:""}
    </section>`}function s(l,i,d){const{floor:v,zones:k}=i,c=l.querySelector("[data-zone-workspace]");if(!c||c.dataset.zoneWorkspace!==v.id)return;const p=H=>c.querySelector(H),y=H=>{c.isConnected&&(c.outerHTML=n(i),s(l,i,d),l.querySelector(H)?.focus())},x=H=>{t.set(v.id,H),y("[data-zone-choice]")};p("[data-zone-search]")?.addEventListener("input",H=>{const z=H.currentTarget.value.trim().toLowerCase();c.querySelectorAll("[data-zone-choice] option").forEach(Q=>{Q.hidden=!!Q.value&&!Q.text.toLowerCase().includes(z)})}),p("[data-zone-choice]")?.addEventListener("change",H=>x(H.currentTarget.value)),c.querySelectorAll("[data-pick-zone]").forEach(H=>H.addEventListener("click",()=>x(H.dataset.pickZone)));const g=k.find(H=>H.id===t.get(v.id));p("[data-zone-new]")?.addEventListener("click",()=>{a(v),y("[data-zone-name]")}),p("[data-zone-edit]")?.addEventListener("click",()=>{a(v,g),y("[data-zone-name]")}),p("[data-zone-remove]")?.addEventListener("click",()=>{g&&d.remove(g)}),p("[data-zone-cancel]")?.addEventListener("click",()=>{e.delete(v.id),y("[data-zone-choice]")}),p("[data-zone-reload]")?.addEventListener("click",async()=>{e.delete(v.id),await d.reload()});const S=e.get(v.id),f=p("[data-zone-canvas]");if(!S||!f)return;const m=S,b=p("[data-zone-vertex]"),w=p("[data-zone-save]"),M=p("[data-zone-name]"),Y=p("[data-zone-type]"),X=p("[data-zone-drop-vertex]"),ce=p("[data-zone-insert]"),ae=p("[data-zone-undo]"),G=p("[data-zone-handles]"),se=p("[data-zone-line]"),we=p("[data-zone-cursor]"),Oe=p("[data-zone-error]"),ge=p("[data-zone-count]");function Ie(H){se.setAttribute("points",hi(H)),G.innerHTML=H.map((z,Q)=>`<i class="dep-zone-handle${Q===m.selected?" is-selected":""}" style="${Qo(z)}"></i>`).join(""),we.style.cssText=Qo(m.cursor)}function Ve(){Ie(m.vertices);const H=m.insertAfter===void 0?"新增顶点":`在顶点 ${m.insertAfter+1} 后新增`;b.innerHTML=`<option value="-1">${H}</option>`+m.vertices.map((Q,xe)=>`<option value="${xe}">顶点 ${xe+1}</option>`).join(""),b.value=String(m.selected),X.disabled=m.saving||m.selected<0,ce.disabled=X.disabled||m.vertices.length>=yo,ae.disabled=m.saving||!m.history.length,ge.textContent=`${m.vertices.length} 个顶点`;const z=Zr(v,k,m.vertices,m.id);Oe.textContent=m.error||(m.vertices.length>=3?z:""),Oe.hidden=!Oe.textContent,w.disabled=m.saving||!m.name.trim()||!!z}function ye(H,z){m.history.push(m.vertices),m.vertices=H,mo(m,z),m.error="",Ve()}function Le(H){if(!m.saving)if(m.cursor=H,m.selected>=0){const z=m.vertices[m.selected];(z.x!==H.x||z.y!==H.y)&&ye(m.vertices.map((Q,xe)=>xe===m.selected?H:Q),m.selected)}else if(m.vertices.length<yo){const z=[...m.vertices];z.splice(m.insertAfter===void 0?z.length:m.insertAfter+1,0,H),ye(z,-1)}else m.error=`最多可绘制 ${yo} 个顶点。`,Ve()}const R=H=>{const z=f.getBoundingClientRect();return{x:Un((H.clientX-z.left)/z.width),y:Un((H.clientY-z.top)/z.height)}};let T;f.addEventListener("pointerdown",H=>{if(H.button!==0||m.saving||T)return;H.preventDefault(),f.focus({preventScroll:!0});const z=R(H),Q=f.getBoundingClientRect();let xe=-1,_e=H.pointerType==="touch"?13:8;m.vertices.forEach((Je,O)=>{const V=Math.hypot((z.x-Je.x)*Q.width,(z.y-Je.y)*Q.height);V<_e&&(xe=O,_e=V)}),xe>=0&&mo(m,xe),T={id:H.pointerId,vertex:xe,x:H.clientX,y:H.clientY},f.setPointerCapture(H.pointerId),Ve()}),f.addEventListener("pointermove",H=>{if(T?.id!==H.pointerId||T.vertex<0)return;const z=R(H);Ie(m.vertices.map((Q,xe)=>xe===T.vertex?z:Q))}),f.addEventListener("pointerup",H=>{if(T?.id!==H.pointerId)return;const z=Math.hypot(H.clientX-T.x,H.clientY-T.y)>2;T.vertex<0||z?Le(R(H)):Ve(),T=void 0}),f.addEventListener("pointercancel",()=>{T=void 0,Ve()}),f.addEventListener("keydown",H=>{if(m.saving)return;const z=Wd[H.key];if(z){H.preventDefault();const Q=H.shiftKey?.05:.01;m.cursor={x:Un(m.cursor.x+z[0]*Q),y:Un(m.cursor.y+z[1]*Q)},we.style.cssText=Qo(m.cursor)}else(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),Le({...m.cursor}))}),b.addEventListener("change",()=>{mo(m,Number(b.value)),Ve(),f.focus()}),M.addEventListener("input",()=>{m.name=M.value,Ve()}),Y.addEventListener("change",()=>{m.category=Y.value}),ce.addEventListener("click",()=>{const H=m.selected,z=m.vertices[H],Q=m.vertices[(H+1)%m.vertices.length];mo(m,-1),m.insertAfter=H,m.cursor={x:Un((z.x+Q.x)/2),y:Un((z.y+Q.y)/2)},Ve(),f.focus()}),X.addEventListener("click",()=>{ye(m.vertices.filter((H,z)=>z!==m.selected),-1),f.focus()}),ae.addEventListener("click",()=>{m.vertices=m.history.pop(),mo(m,-1),m.error="",Ve(),f.focus()}),w.addEventListener("click",async()=>{if(!(w.disabled||m.saving)){m.saving=!0;for(const H of c.querySelectorAll("input,select,button"))H.disabled=!0;w.textContent="保存中…";try{const H=await d.save({id:m.id,name:m.name.trim(),category:m.category,floorId:v.id,expectedRevision:m.revision,drawing:{vertices:structuredClone(m.vertices),expectedPlanVersion:m.planVersion,expectedBoundaryRevision:m.boundaryRevision}});e.get(v.id)===m&&e.delete(v.id),t.set(v.id,H.id),d.saved(H)}catch(H){m.saving=!1,m.conflict=[404,409,412].includes(Number(H?.status))||/^(404|409|412) /.test(String(H instanceof Error?H.message:H)),m.error=(H instanceof Error?H.message:String(H)).replace(/^\d{3} [A-Z_]+: /,""),c.isConnected?y(m.conflict?"[data-zone-reload]":"[data-zone-name]"):l.querySelector("[data-zone-workspace]")?.dataset.zoneWorkspace===v.id&&await d.reload()}}}),Ve()}return{render:n,bind:s,open(l,i){e.has(l.id)||a(l,i)},removed(l,i){e.get(l)?.id===i&&e.delete(l),t.get(l)===i&&t.delete(l)}}}const es=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4;function Mr(e,t){const a=e.map(({x:i,y:d})=>`${i*1e3},${d*1e3}`).join(" "),n=e.length>=3?`<polygon class="dep-boundary-outline" points="${a}"/>`:`<polyline class="dep-boundary-outline" points="${a}"/>`,s=e.map(({x:i,y:d})=>`<circle class="dep-boundary-vertex" cx="${i*1e3}" cy="${d*1e3}" r="7" />`).join(""),l=t?`<circle class="dep-boundary-cursor" cx="${t.x*1e3}" cy="${t.y*1e3}" r="12" />`:"";return n+s+l}function ds(e){return!e.saving&&(e.mode==="whole"||e.areaName.trim().length>0&&e.areaName.trim().length<=80&&ni(e.vertices))}function kl(e){const t=e.managementBoundary,a=t?.mode==="partial"?structuredClone(t.vertices):[];return{expectedPlanVersion:e.plan?.planVersion??0,expectedBoundaryRevision:t?.revision??0,mode:e.plan?"partial":"whole",areaName:t?.mode==="partial"?t.areaName:"",vertices:structuredClone(a),saving:!1,error:""}}function Fr(e,t){return t.expectedPlanVersion===(e.plan?.planVersion??0)&&t.expectedBoundaryRevision===(e.managementBoundary?.revision??0)}function Gd(e,t){if(!Fr(e,t))return`<div class="dep-boundary-editor">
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
          <svg data-boundary-canvas viewBox="0 0 1000 1000" preserveAspectRatio="none" tabindex="0" aria-label="管理边界图纸。方向键移动，回车添加顶点。">${Mr(t.vertices)}</svg>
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
      <button type="button" class="pacom-btn pacom-btn--primary" data-boundary-save${ds(t)?"":" disabled"}>${t.saving?"保存中…":"保存管理边界"}</button>
    </div>
  </div>`}function Kd(){const e=new Map;function t(n,s){const l=n.managementBoundary,i=s?e.get(n.id):void 0,d=Ln(n),v=l?.mode==="partial"?`${l.areaName} · 部分区域${d?" · 待复核":""}`:"整层";return`<section class="pacom-settings-card dep-boundary-panel" data-floor-management-boundary="${o(n.id)}" data-boundary-plan-version="${n.plan?.planVersion??0}" data-boundary-revision="${l?.revision??0}" aria-label="管理边界">
      <div class="dep-boundary-heading">
        <div>
          <h3>管理边界</h3>
          <p class="pacom-row-sub">${o(v)}</p>
        </div>
        ${!i&&s&&n.plan?`<button type="button" class="pacom-btn" data-boundary-open>${d?"复核边界":"设置边界"}</button>`:""}
      </div>
      ${n.plan?"":'<p class="pacom-row-sub">上传楼层图后可设置部分区域。</p>'}
      ${d&&!i?'<p class="pacom-row-sub">图纸已更换，复核前暂停设备与灯点落图。</p>':""}
      ${i?Gd(n,i):""}
    </section>`}function a(n,s,l,i){const d=n.querySelector("[data-floor-management-boundary]");if(!d||d.dataset.floorManagementBoundary!==s.id||!l)return;function v(M){d?.isConnected&&(d.outerHTML=t(s,l),a(n,s,l,i),M&&n.querySelector(M)?.focus())}d.querySelector("[data-boundary-open]")?.addEventListener("click",()=>{e.set(s.id,kl(s)),v("[data-boundary-mode]")}),d.querySelector("[data-boundary-reset]")?.addEventListener("click",()=>{e.set(s.id,kl(s)),v("[data-boundary-mode]")}),d.querySelector("[data-boundary-cancel]")?.addEventListener("click",()=>{e.delete(s.id),v("[data-boundary-open]")});const k=e.get(s.id);if(!k||!Fr(s,k))return;const c=k,p=d.querySelector("[data-boundary-canvas]"),y=d.querySelector("[data-boundary-save]"),x=d.querySelector("[data-boundary-undo]"),g=d.querySelector("[data-boundary-count]"),S=d.querySelector("[data-boundary-error]");let f=c.vertices.at(-1)??{x:.5,y:.5},m=!1;function b(){p&&(p.innerHTML=Mr(c.vertices,m?f:void 0)),y&&(y.disabled=!ds(c)),x&&(x.disabled=!c.vertices.length||c.saving),g&&(g.textContent=`${c.vertices.length} 个顶点`),S&&(S.textContent=c.error,S.hidden=!c.error)}function w(M){c.saving||(c.vertices.length>=yo?c.error=`边界最多可添加 ${yo} 个顶点。`:(c.vertices.push(M),c.error=c.vertices.length>=3&&!ni(c.vertices)?"边线交叉、重合或无法围成有效区域。请撤销上一步或继续调整。":""),b())}d.querySelector("[data-boundary-mode]")?.addEventListener("change",M=>{c.mode=M.currentTarget.value==="whole"?"whole":"partial",c.error="",v("[data-boundary-mode]")}),d.querySelector("[data-boundary-name]")?.addEventListener("input",M=>{c.areaName=M.currentTarget.value,y&&(y.disabled=!ds(c))}),d.querySelector("[data-boundary-redraw]")?.addEventListener("click",()=>{c.vertices=[],c.error="",b(),p?.focus()}),x?.addEventListener("click",()=>{c.vertices.pop(),c.error=c.vertices.length>=3&&!ni(c.vertices)?"请继续调整边界顶点。":"",b(),x.disabled&&p?.focus()}),p?.addEventListener("click",M=>{const Y=p.getBoundingClientRect();!Y.width||!Y.height||(f={x:es((M.clientX-Y.left)/Y.width),y:es((M.clientY-Y.top)/Y.height)},w(f))}),p?.addEventListener("focus",()=>{m=!0,b()}),p?.addEventListener("blur",()=>{m=!1,b()}),p?.addEventListener("keydown",M=>{if(c.saving)return;if(M.key==="Enter"||M.key===" "){M.preventDefault(),w({...f});return}const X={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[M.key];if(!X)return;M.preventDefault();const ce=M.shiftKey?.05:.01;f={x:es(f.x+X[0]*ce),y:es(f.y+X[1]*ce)},b()}),y?.addEventListener("click",async()=>{if(!ds(c))return;c.saving=!0,v();let M;try{M=await i({floorId:s.id,expectedPlanVersion:c.expectedPlanVersion,expectedBoundaryRevision:c.expectedBoundaryRevision,boundary:c.mode==="whole"?{mode:"whole"}:{mode:"partial",areaName:c.areaName.trim(),vertices:structuredClone(c.vertices)}}),e.get(s.id)===c&&e.delete(s.id)}catch(G){c.error=(G instanceof Error?G.message:String(G)).replace(/^\d{3} [A-Z_]+: /,""),c.saving=!1}const Y=n.querySelector("[data-floor-management-boundary]");if(!Y||Y.dataset.floorManagementBoundary!==s.id)return;const X=Number(Y.dataset.boundaryPlanVersion),ce=Number(Y.dataset.boundaryRevision);if(X!==c.expectedPlanVersion||ce!==c.expectedBoundaryRevision&&ce!==M?.managementBoundary?.revision)return;const ae=M??s;Y.outerHTML=t(ae,l),a(n,ae,l,i),n.querySelector(M?"[data-boundary-open]":"[data-boundary-save]")?.focus()})}return{render:t,bind:a}}function Il(e,t){const a=t?`${t}：`:"",{status:n,detail:s}=wa(e);return n==="forbidden"?{state:"forbidden",message:`${a}无权查看设备列表（403）`}:{state:"error",message:`${a}设备列表加载失败：${s}`}}function Qa(e,t,a){return e?t?"":`disabled title="${o(a)}"`:'disabled title="当前角色为只读权限"'}function Xs(){return{imageSequence:0,readingImage:!1,saving:!1}}const Yd="pacom.web.deployState.v2";function Xd(e){try{if(ia.tab){const t=ia.tab.getItem(e);if(t)return JSON.parse(t)}}catch{}return{}}async function Jd(e,t,a,n,s,l=new Map){let i=a;const d=ld(t),v=Ei(e),k=Kd(),c=Zd(),p=[Yd,t.mode,t.getActiveOrganizationId?.()||i.orgId||"",i.userId].map(encodeURIComponent).join(":"),y=Xd(p),x=new URLSearchParams(window.location.hash.split("?")[1]??""),g=x.get("sec"),S=x.get("floor");let f=g?g==="floorplan"||g==="devices"?"device_marking":g==="inventory"?"device_list":g==="groups"?"device_groups":g==="network"||g==="network_topo"?"device_network":g==="connections"?"connections":g==="overview"||g==="acceptance"?"acceptance":"project_config":y.activeNav??"project_config";const m=i.scope.deploymentAccess==="project-directory";m&&(f="project_config");let b=g==="floors"?"floor":g==="buildings"?"building":!g&&y.projectDrill?y.projectDrill:"overview",w=Ga();const M=ao();let Y;const X=new Map;for(const[j,L]of Object.entries(y.directories??{})){if(!L||!["cards","list","map"].includes(L.mode))continue;const Me=j==="all",ne=Me?["default","name-asc","name-desc","count-asc","count-desc"]:["default","name","reverse"],Ge=Me&&L.sort==="reverse"?"name-desc":L.sort;X.set(j,{mode:L.mode,query:!Me&&typeof L.query=="string"?L.query:"",sort:ne.includes(Ge)?Ge:"default",layer:L.layer==="satellite"?"satellite":"street",tilted:L.tilted===!0,selectedId:typeof L.selectedId=="string"?L.selectedId:void 0,scrollTop:Number.isFinite(L.scrollTop)?L.scrollTop:0})}let ce=!0,ae,G,se=!1,we=!0,Oe=f;const ge=[p,i.orgId??"","created-project"].map(encodeURIComponent).join(":");let Ie,Ve=!1,ye="";try{const j=JSON.parse(ia.tab.getItem(ge)??"null");typeof j?.id=="string"&&typeof j.name=="string"&&(Ie=j)}catch{}let Le=Ie?{projects:[],buildings:[],floors:[],zones:[]}:await t.getSpatialTree(),R=Za(Le,i.scope);function T(j,L){const{scope:Me}=i;if(m||i.role!=="org_admin"||Me.allowedZoneIds?.length)return!1;const ne=new Set(Me.allowedProjectIds),Ge=new Set(Me.allowedBuildingIds),ft=new Set(Me.allowedFloorIds);if(!j&&!L&&Le.projects.some(Ke=>!ne.has(Ke.id)))return!1;const bt=Le.buildings.filter(Ke=>(!j||Ke.id===j)&&(!L||Ke.projectId===L));if(bt.some(Ke=>!ne.has(Ke.projectId)||!Ge.has(Ke.id)))return!1;const Qe=new Set(bt.map(Ke=>Ke.id));return Le.floors.every(Ke=>!Qe.has(Ke.buildingId)||ft.has(Ke.id))}function H(){const j=new Set(R.floors.map(L=>L.id));for(const L of l.keys())(!i.scope.canEditDeployment||!j.has(L))&&l.delete(L)}H();let z=[];const Q=new Map;let xe={},_e={};const Je=new Map;let O=[],V={};const qe=()=>({version:0,dirty:!0,lastSyncedAt:null});let me=qe(),C={};const A=new Map,K=new Set,be=new Set,J=new Set;let fe=[],le=[],Re=[],je=new Set,Te=[],Se={},Ce={},B={},q={},pe=new Set;const _=new Map;let ee=0,ze=!1;const rt=x.get("scope"),et=ic()?w.level==="all-projects"?w:{level:"project",projectId:w.projectId}:void 0,nt=rt?$i(rt):et??y.workScope,$=nt&&nt.level!=="all-projects"&&!R.projects.some(j=>j.id===nt.projectId)?{level:"all-projects"}:nt;w=Xa(R,$,y.activeProjectId);const F=y.reviewScope,P=w.level!=="all-projects"&&F&&F.level!=="all-projects"&&F.projectId===w.projectId;let N=!rt&&P?Xa(R,F):w;(f==="connections"||f==="acceptance")&&(w=N),!rt&&!S&&f==="project_config"&&!g&&y.projectLocation?.projectId!==(w.level==="all-projects"?"":w.projectId)&&(b="overview");const re=w.level!=="all-projects"?w.projectId:"",Ee=w.level==="building"||w.level==="floor"?w.buildingId:"",Ne=w.level==="floor"?w.floorId:"",Ze=S?R.floors.find(j=>j.id===S):null,ct=Ze?R.buildings.find(j=>j.id===Ze.buildingId):null,ut=!!(S&&(!ct||!R.projects.some(j=>j.id===ct.projectId)));ut&&(f="project_config",b="overview");let Ae=ut?"":ct?.projectId??re,he=(ut?void 0:ct?.id)??(Ee&&R.buildings.some(j=>j.id===Ee&&j.projectId===Ae)?Ee:y.activeBuildingId&&R.buildings.some(j=>j.id===y.activeBuildingId&&j.projectId===Ae)?y.activeBuildingId:R.buildings.find(j=>j.projectId===Ae)?.id??""),He=(ut?void 0:Ze?.id)??(Ne&&R.floors.some(j=>j.id===Ne&&j.buildingId===he)?Ne:y.activeFloorId&&R.floors.some(j=>j.id===y.activeFloorId&&j.buildingId===he)&&b==="floor"&&f==="project_config"?y.activeFloorId:"");Ze&&ct&&!ut&&(w={level:"floor",projectId:ct.projectId,buildingId:ct.id,floorId:Ze.id},(f==="connections"||f==="acceptance")&&(N=w)),!ut&&typeof history<"u"&&history.state?.deploymentScopeRoute===window.location.hash&&Fa(w);let mt="all",wt="",aa=y.projectLocation;const Nt=new Map;let Jt,Ct,Pt=!1,pa=!1,La=!1,Ta=!1,zt=x.get("tab")==="docs"?"docs":"zones",Vt=null,Pa="device",Ca="",ba="",At="all",ua=!1,Bt=!1,na="binding",gt=null,Z=null;const $e=new Map;let ie=!1,oe=!1,te=1,h=0,E=0,U=x.get("tab")==="topology"?"topology":"list",de="",ue=null,Ue="",Ye="all",it="all",yt="mesh",ot=[],ve=x.get("tab")==="topology"?"topology":"list",at="",Xe="all",$t=null,ht=null,Ht=null,Qt=!1,dn=x.get("tab")==="history"?"history":"checks",qi="all",ma=null,Ot="",Kt=null,Cn=!Ie&&x.get("new")==="project"&&i.scope.canEditDeployment&&d.spatial;if(x.has("new")){const j=new URL(window.location.href);x.delete("new");const L=x.toString();j.hash="deployment"+(L?"?"+L:""),history.replaceState(history.state,"",j)}let pn=Cn?Ks():void 0,qn;Cn&&(f="project_config",b="overview");let It=Xs(),An=!1,Fo=!1,Ra=null,Ka=null,_o=!1,js=null,un=!1,oo=!1,ha=[],mn=!1,so=[];const io=y.markingOrigin;if(f==="device_marking"&&(!g||S===y.activeFloorId)&&io?.userId===i.userId&&io.orgId===t.getActiveOrganizationId?.()&&io.level==="floor"&&io.projectId===Ae){const j=Jo(R,io,Ae),L=R.floors.find(Me=>Me.id===j.floorId&&i.scope.allowedFloorIds.includes(Me.id));L&&(Kt={nav:"project_config",label:`${L.name} 配置`,projectOrigin:j})}let lo=null,za=new Set,Mn=null,Do=!1,Yt=null,ro=null,Fn=null,fn=!1,co="",Es=0,Ls,To;const Po=new Set,_n=new Set;let Ft=null,Dn=!1,po="",Ro=null,oa=null,Ba=null,St="",sa="",vn,Ya=null;function ea(j){sa="",Ya=null,f==="device_marking"?(ba=j,St=""):(St=j,ba="")}function kt(j,L=null){St="",ba="",sa=ca(j),Ya=L}let _t=!1,Cs;function qs(){if(f==="project_config"&&(aa=Ae?Jo(R,{level:b,projectId:Ae,buildingId:he,floorId:He},Ae):void 0),e.isConnected&&window.location.hash.split("?")[0]==="#deployment"&&typeof history<"u"){const j={project_config:b==="building"?"buildings":b==="floor"?"floors":"projects",device_marking:"floorplan",device_list:"inventory",device_groups:"groups",device_network:"network",connections:"connections",acceptance:"acceptance"},L=new URLSearchParams({sec:j[f]});w.level==="floor"?L.set("floor",w.floorId):L.set("scope",ra(w)),b==="floor"&&f==="project_config"&&zt==="docs"&&L.set("tab","docs"),(f==="device_list"&&U==="topology"||f==="connections"&&ve==="topology")&&L.set("tab","topology"),f==="acceptance"&&dn==="history"&&L.set("tab","history");const Me="#deployment?"+L;Me!==Cs&&Me!==window.location.hash&&(Cs?history.pushState({...history.state,deploymentScopeRoute:Me},"",Me):history.replaceState(history.state,"",Me)),Cs=Me}try{ia.tab&&ia.tab.setItem(p,JSON.stringify({directories:Object.fromEntries(X),activeNav:f,projectDrill:b,activeProjectId:Ae,activeBuildingId:he,activeFloorId:He,projectLocation:aa,workScope:w,reviewScope:N,markingOrigin:f==="device_marking"&&Kt?.projectOrigin?{...Kt.projectOrigin,userId:i.userId,orgId:t.getActiveOrganizationId?.()}:void 0}))}catch{}}function fa(j){if(!j){Z=null;return}const L=$e.get(j.id);if(L){Z={...L.draft};return}const Me=z.filter(ne=>ne.category==="gateway");Z={deviceId:j.id,gatewayId:j.hardwareBinding?.gatewayId??(j.category==="gateway"?j.id:Me[0]?.id??""),protocol:j.hardwareBinding?.protocol??gi[0],networkAddress:j.hardwareBinding?.networkAddress??"",portOrChannel:j.hardwareBinding?.portOrChannel??"",modbusUnitId:String(j.hardwareBinding?.modbusUnitId??""),physicalInstalled:j.physicalInstalled}}function xa(j){return[...R.floors.filter(L=>L.buildingId===j)].sort((L,Me)=>Xo(Me.name)-Xo(L.name))}function As(j){if(!j)return"未分配功能区";const L=R.zones.find(ne=>ne.id===j);if(!L)return j;const Me=R.floors.find(ne=>ne.id===L.floorId);return Me?L.name.replace(new RegExp(`^${Me.name}\\s*`,"i"),""):L.name}function Ai(){(e.querySelector("[data-open-batch-modal]")??e.querySelector("[data-toggle-l2-more], [data-project-building-more], [data-bld-more]"))?.focus()}function zo(){oa&&(An||Ka)?oa=null:vt()}function vt(){if(!(mn||It.saving)){if(Ft){const j=Ft.batch.id;queueMicrotask(()=>e.querySelector(`[data-open-snapshot="${CSS.escape(j)}"]`)?.focus({preventScroll:!0}))}An&&It.catalogOrigin&&(Ct={selector:It.catalogOrigin}),un&&(ha=[],so=[],queueMicrotask(Ai)),Ot="",Cn=!1,pn=void 0,It=Xs(),An=!1,Fo=!1,Ra=null,Ka=null,_o=!1,js=null,un=!1,lo=null,Mn=null,Do=!1,Yt=null,ro=null,Fn=null,fn=!1,Es++,Ls=void 0,Ft=null,Dn=!1,po="",Ro=null,oa=null}}function Dr(){return!!(Cn||An||Fo||Ka||_o||un||lo||Mn||Do||Yt||ro||fn||Ft||Ro||oa)}function Bo(){if(f==="connections"||f==="acceptance"){w=N=Xa(R,N,Ae);return}if(f==="project_config"){if(!Ae){w={level:"all-projects"},b="overview";return}const j=Jo(R,{level:b,projectId:Ae,buildingId:he,floorId:He},Ae);j.level==="floor"?w={level:"floor",projectId:j.projectId,buildingId:j.buildingId,floorId:j.floorId}:j.level==="building"?w={level:"building",projectId:j.projectId,buildingId:j.buildingId}:w=Xa(R,void 0,j.projectId)}else w=Xa(R,w,Ae)}function ka(j){const L=R.floors.find(Ge=>Ge.id===j);if(!L)return;He&&He!==L.id&&(gt?_.set(He,{selectedId:gt,drawerOpen:Bt,drawerTab:na}):_.delete(He)),He=L.id,he=L.buildingId;const Me=R.buildings.find(Ge=>Ge.id===L.buildingId);Me&&(Ae=Me.projectId,w={level:"floor",projectId:Me.projectId,buildingId:Me.id,floorId:L.id});const ne=_.get(L.id);ne?(gt=ne.selectedId,Bt=ne.drawerOpen,na=ne.drawerTab):(gt=null,Bt=!1),oe=!1,Vt=null,te=1,h=0,E=0}function uo(){if(f!=="project_config")return;const j=b==="building"?he:b==="overview"?Ae||"all":"",L=e.querySelector("#deployment-content");if(j&&L){Nt.set(j,L.scrollTop);const Me=X.get(ra(w));Me&&(Me.scrollTop=L.scrollTop)}}function Mi(j){if(!j&&w.level==="all-projects"){Ae=he=He="",b="overview";return}const L=Jo(R,j,Ae);Ae=L.projectId,he=L.buildingId??"",He=L.floorId??"",b=L.level,Ct=L.level==="floor"?{selector:"[data-jump-floor-marking]"}:L.level==="building"?{selector:"[data-project-location-current]",scrollTop:Nt.get(he)}:{selector:"[data-project-config-heading]",scrollTop:Nt.get(Ae)}}async function Et(){if(m)return;const j=++ee,L=He;if(!L){z=[],O=[],V={},me=qe(),fe=[],le=[];return}let Me=null;const ne=[],Ge=(Be,qt)=>{const{status:Dt,detail:Xt}=wa(qt);ne.push(Dt==="forbidden"?`无权查看${Be}（403）`:`${Be}加载失败：${Xt}`)},[ft,bt,Qe,Ke,st,dt,Mt,jt]=await Promise.all([t.getFloorDevices(L).catch(Be=>(Me=Be,null)),t.listLightMarkers?t.listLightMarkers(L).catch(Be=>(Ge("照明灯点",Be),[])):Promise.resolve([]),t.listMeshRoles?t.listMeshRoles(L).catch(Be=>(Ge("Mesh 角色",Be),{})):Promise.resolve({}),t.getEdgeSyncState?t.getEdgeSyncState(L).catch(Be=>(Ge("边缘同步",Be),qe())):Promise.resolve(qe()),t.listDeviceGroups?t.listDeviceGroups(L).catch(Be=>(Ge("设备分组",Be),[])):Promise.resolve([]),t.listFloorDocs?t.listFloorDocs(L).catch(Be=>(Ge("工程资料",Be),[])):Promise.resolve([]),t.getFloorFttRecord?t.getFloorFttRecord(L).catch(Be=>(Ge("全层自检",Be),null)):Promise.resolve(null),t.getFloorCurrentSignature?t.getFloorCurrentSignature(L).catch(Be=>(Ge("配置版本",Be),"")):Promise.resolve("")]);if(j!==ee||L!==He)return;if(Me!==null){const Be=Il(Me,Wa(R,L,!0));z=[],Q.delete(L),_e[L]=Be,kt(Be.message??"设备列表加载失败")}else z=Ea(ft??[],L,i.scope),Q.set(L,z),_e[L]={state:"loaded"},ne.length>0&&kt(ne.join("；"));const We=new Set(z.map(Be=>Be.id));if(O=bt.filter(Be=>We.has(Be.deviceId)&&Be.floorId===L),V=Object.fromEntries(Object.entries(Qe).filter(([Be])=>We.has(Be))),me=Ke,C[L]=Ke,fe=st.filter(Be=>Be.floorId===L).map(Be=>({...Be,deviceIds:Be.deviceIds.filter(qt=>We.has(qt))})).filter(Be=>!i.scope.allowedZoneIds?.length||Be.deviceIds.length>0),le=dt,jt?Ce[L]=jt:delete Ce[L],Mt?q[L]=Mt:delete q[L],A.clear(),t.getDeviceParams){const Be=t.getDeviceParams.bind(t);await Promise.all(z.map(async qt=>{try{if(!jt)throw new Error("尚未读到楼层配置版本，请重新读取。");const Dt=await Be(qt.id);if(!_d(Dt))throw new Error("参数响应格式无效");j===ee&&A.set(qt.id,{state:"loaded",values:Dt,signature:jt})}catch(Dt){j===ee&&A.set(qt.id,{state:"error",message:"设备参数读取失败。"+ca(Dt)})}}))}if(j!==ee||L!==He)return;gt&&!z.some(Be=>Be.id===gt)&&(gt=null,Bt=!1,ie=!1,Z=null);const lt=z.find(Be=>Be.id===gt);(!Z||Z.deviceId!==lt?.id)&&fa(lt)}let Oo=0,Ms=0;async function gn(){if(m)return;const j=++Ms,L=w.level==="all-projects"?R.projects.map(ne=>ne.id):[w.projectId].filter(Boolean),Me=await Promise.allSettled(L.map(ne=>t.listConnections(ne)));j===Ms&&(Re=[],je=new Set,Me.forEach((ne,Ge)=>{const ft=L[Ge];ne.status==="fulfilled"?Re.push(...ne.value.filter(bt=>bt.projectId===ft)):je.add(ft)}))}async function qa(){if(m)return;const j=++Oo,L=w,Me=ws(R,L),ne=Me.flatMap(We=>xa(We.id)).filter(We=>L.level!=="floor"||We.id===L.floorId),Ge=f==="acceptance"||L.level==="floor",ft=f==="device_groups"&&L.level!=="floor",bt=new Map;async function Qe(We,lt,Be){try{return await Be}catch(qt){const Dt=bt.get(We)??[];Dt.push(lt+"读取失败。"+ca(qt)),bt.set(We,Dt);return}}const Ke=await Promise.all(Me.map(async We=>{const[lt,Be,qt]=await Promise.all([Qe(We.id,"图纸变更",t.listPlanChangeAlerts?.(We.id)),Ge?Qe(We.id,"本期范围",t.listDeferredFloorIds?.(We.id)):void 0,Ge&&!i.scope.allowedZoneIds?.length?Qe(We.id,"交付证据",t.listDeliverySnapshotMeta?.(We.id)):void 0]);return{alerts:lt,deferred:Be??[],evidence:qt}})),st=async We=>{let lt=null;const[Be,qt,Dt,Xt,Gt,ga]=await Promise.all([t.getFloorDevices(We.id).catch(Aa=>(lt=Aa,null)),Ge?Qe(We.id,"边缘同步",t.getEdgeSyncState?.(We.id)):void 0,Ge?Qe(We.id,"全层自检",t.getFloorFttRecord?.(We.id)):void 0,Ge&&en(R,i.scope,We.id)?Qe(We.id,"交付批次",t.listDeliveryBatches(We.id)):void 0,Ge?Qe(We.id,"配置版本",t.getFloorCurrentSignature?.(We.id)):void 0,ft?Qe(We.id,"设备分组",t.listDeviceGroups?.(We.id)):void 0]);return{id:We.id,devices:Be,deviceError:lt,sync:qt,ftt:Dt,deliveries:Xt??[],signature:Gt,floorGroups:ga}},dt=[];for(let We=0;We<ne.length;We+=4){if(j!==Oo)return;dt.push(...await Promise.all(ne.slice(We,We+4).map(st)))}if(j!==Oo)return;Je.clear(),Q.clear(),_e={},C={},q={},B={},pe=new Set,Se={},Ce={};const Mt=new Map;for(const We of Ke){Object.assign(B,We.alerts),Object.assign(Se,We.evidence);for(const lt of We.deferred)pe.add(lt)}xe={};const jt=[];for(const We of ne){const lt=[...bt.get(We.buildingId)??[],...bt.get(We.id)??[]];lt.length&&(xe[We.id]=lt.join("；"),jt.push(Wa(R,We.id,!0)+"："+xe[We.id]))}for(const We of dt){if(We.deviceError!==null||We.devices===null){const lt=Il(We.deviceError,Wa(R,We.id,!0));_e[We.id]=lt,jt.push(lt.message??"设备列表加载失败")}else Q.set(We.id,Ea(We.devices,We.id,i.scope)),_e[We.id]={state:"loaded"};We.floorGroups&&Je.set(We.id,We.floorGroups.length),We.sync&&(C[We.id]=We.sync),We.ftt&&(q[We.id]=We.ftt),We.signature&&(Ce[We.id]=We.signature);for(const lt of We.deliveries)lt.floorId===We.id&&Mt.set(lt.id,lt)}jt.length>0&&kt(jt.join("；")),Te=[...Mt.values()].sort((We,lt)=>lt.frozenAt.localeCompare(We.frozenAt))}async function Zt(j,L,Me=!1,ne=!1){sa="",Ya=null;const Ge=L||ne?await t.getSession():await t.getSession().catch(()=>null);if((L||ne)&&!Ge)throw Error("当前机构授权尚未同步");if(Ge&&(Ge.userId!==i.userId||Ge.orgId!==i.orgId))throw Error("当前机构或会话已切换，请重新进入项目配置");const ft=await t.getSpatialTree(),bt=Za(ft,(Ge??i).scope);if(L&&!bt.projects.some(Qe=>Qe.id===L.id))throw Error("当前授权空间尚未返回新项目");if(Ge&&(i=Ge,(L||j||Me||ne)&&s?.(Ge)),Le=ft,R=bt,H(),L?(f="project_config",b="overview",Ae=L.id,he=He="",w=N=Fa({level:"project",projectId:L.id}),St=`已创建项目「${L.name}」。`,Ct={selector:"[data-open-new-bld]"}):ne&&(Ae=he=He="",w=Fa({level:"all-projects"}),f="project_config",b="overview",St="",Ct={selector:R.projects.length?".pacom-path-trigger":"[data-open-new-proj]"}),j?.kind==="project"&&j.fromCatalog){Ae=he=He="",w=Fa({level:"all-projects"});const Qe=Zs(va()),Ke=Qe[Math.min(j.index,Qe.length-1)],st=X.get("all");st&&(st.selectedId=Ke?.project.id),Ct={selector:Ke?Bs(Ke.project.id):"[data-open-new-proj]"}}else if(j?.kind==="project")Ae=R.projects[Math.min(j.index,R.projects.length-1)]?.id??"",Ct={selector:Ae?".pacom-path-trigger":"[data-open-new-proj]"};else if(j?.kind==="building"){const Qe=R.buildings.filter(st=>st.projectId===Ae),Ke=Qe[Math.min(j.index,Qe.length-1)];Ct={selector:Ke?`[data-drill-building="${CSS.escape(Ke.id)}"]`:"[data-open-new-bld]"}}if(R.projects.length===0)Ae="",he="",He="",b="overview";else{Ae&&!R.projects.some(st=>st.id===Ae)&&(Ae="",b="overview");const Qe=R.buildings.filter(st=>st.projectId===Ae);Qe.some(st=>st.id===he)||(he=Qe[0]?.id??"",b!=="overview"&&(b="overview"),He=""),(he?xa(he):[]).some(st=>st.id===He)||(He="",b==="floor"&&(b=he?"building":"overview"))}if(Bo(),await Promise.all([gn(),qa()]),await Et(),j&&(vn=void 0),L||ne){Ie=void 0;try{ia.tab.removeItem(ge)}catch{}}W()}async function No(j,L=!1){if(!Ve){Ve=!0,Ie={id:j.id,name:j.name},ye="正在读取当前机构的授权项目…";try{ia.tab.setItem(ge,JSON.stringify(Ie))}catch{}W();try{await Zt(void 0,L?void 0:j,!1,L)}catch{if(!e.isConnected)return;ye=L?"暂时无法读取可访问项目，请重试。":"尚未读到该项目的最新授权清单。"}finally{Ve=!1,e.isConnected&&Ie&&(St="",Ct={selector:"[data-reload-created]"},W())}}}async function Fs(j){try{await Zt(j)}catch{if(!e.isConnected)return;vn=j,Ct={selector:"[data-reload-after-deletion]"},W()}}const _s=j=>{if(!document.body.contains(e)){document.removeEventListener("keydown",_s),document.removeEventListener("click",Uo),Vo?.(),v.destroy();return}if(!(j.isComposing||j.keyCode===229)){if(j.key==="Escape"){const L=e.querySelector(".dep-action-popover:popover-open");if(L){j.preventDefault(),L.hidePopover(),e.querySelector(`[popovertarget="${CSS.escape(L.id)}"]`)?.focus();return}if(e.querySelector("dialog:modal")&&j.preventDefault(),It.saving)return;Ba?(Ba=null,W()):Dr()?(zo(),W()):Qt||ht||Pt?(Qt=!1,ht=null,Pt=!1,W()):se?(se=!1,W(),e.querySelector(".pacom-path-trigger")?.focus()):oe?(oe=!1,W()):Bt&&Oi();return}Id(j,e)}},Uo=j=>{if(!document.body.contains(e)){document.removeEventListener("click",Uo);return}const L=j.target;Qt&&!L?.closest(".dep-more-wrap")&&(Qt=!1,W()),ht&&!L?.closest(".dep-conn-ops")&&(ht=null,W()),Pt&&!L?.closest(".dep-l2-more-wrap")&&(Pt=!1,W()),se&&!L?.closest('[data-role="global-space-wrap"]')&&(se=!1,W())};function Ho(){const j=e.querySelector('[data-role="dep-viewport"]');j&&(j.style.transform=`translate(${h}px, ${E}px) scale(${te})`);const L=e.querySelector('[data-role="dep-zoom-label"]');L&&(L.textContent=`${Math.round(te*100)}%`)}let bn,Ds=!1;function hn(j){return j.kind==="connection_probe"?f==="connections"&&Wn(Re,w,i.scope).some(L=>L.id===j.objectId&&L.projectId===j.projectId):j.kind==="floor_test"&&f==="acceptance"?xn(va()).some(L=>L.id===j.floorId):Ae===j.projectId&&He===j.floorId}async function Tn(j,L,Me,ne,Ge=!1){if(Ds||!i.scope.canEditDeployment||!t.runDeploymentDiagnostic)return;const ft=j==="connection_probe"?Wn(Re,w,i.scope).find(Ke=>Ke.id===L):void 0;if(j==="connection_probe"&&!ft)return;const bt=ft?.projectId??R.buildings.find(Ke=>Ke.id===R.floors.find(st=>st.id===ne)?.buildingId)?.projectId;if(!bt||!i.scope.allowedProjectIds.includes(bt)||ne&&!i.scope.allowedFloorIds.includes(ne))return;const Qe=Ge?bn?.request:{requestId:crypto.randomUUID(),kind:j,objectId:L,projectId:bt,floorId:ne,deviceIds:Me};if(!(!Qe||!hn(Qe))){Ds=!0,Ge||(bn=void 0),sa="",St="",W();try{if(j==="floor_test"&&(!ne||!en(R,i.scope,ne)))throw new Error("全层自检需要完整楼层权限。");if(j==="floor_test"&&ne&&!Ge&&(Qe.configSignature=await t.getFloorCurrentSignature?.(ne),!Qe.configSignature))throw new Error("尚未读取楼层配置版本，请重新读取后再自检。");if(_t||!hn(Qe))return;const Ke=Ge&&t.getDeploymentDiagnostic?await t.getDeploymentDiagnostic(Qe.requestId,Qe):await t.runDeploymentDiagnostic(Qe),st=Zl(Qe,Ke,t.mode);if(hn(Qe)){bn={request:Qe,receipt:Ke};const Mt=`${t.mode==="demo"?"演示回执":"设备回执"}：${st.confirmed} 已确认、${st.waiting} 待回读、${st.failed} 失败。`;st.failed?kt(Mt):ea(Mt)}if(j==="floor_test"&&ne&&st.total&&st.confirmed===st.total&&t.recordFloorFttPass){if(_t||!hn(Qe))return;const dt=Qe.configSignature,Mt=await t.getFloorCurrentSignature?.(ne);if(!Mt||!dt)throw new Error("尚未读到本次自检的配置版本，请重新读取后再试。");if(_t||!hn(Qe))return;if(dt!==Mt)throw new Error("楼层配置已变化，请重新发起全层自检");const jt=await t.recordFloorFttPass(ne,st.total,{requestId:Qe.requestId,configSignature:dt});(xn(va()).some(We=>We.id===ne)||He===ne)&&(q[ne]=jt)}}catch(Ke){hn(Qe)&&kt(`未取得有效设备回执。${ca(Ke)}`)}finally{Ds=!1,W()}}}function Fi(j){Tn("device_test",j.id,[j.id],j.floorId)}async function _i(j){const L=Q.get(j)??[],Me=eo(va(),j);if(Me.deferred||Me.blockers.some(ne=>!ne.includes("FTT"))||!L.length||C[j]?.dirty||L.some(ne=>!ne.planPoint||!ne.physicalInstalled||!ne.hardwareBinding||ne.connectivity!=="online")){kt("请先完成本层标记、绑定、现场复核、入网与配置同步。"),W();return}await Tn("floor_test",j,L.map(ne=>ne.id),j)}function Tr(){const j=z.filter(rn),L=[],Me=j.filter(dt=>dt.connectivity==="offline"),ne=j.filter(Si),Ge=j.filter(dt=>dt.connectivity==="online"),ft=j.filter(dt=>!dt.planPoint),bt=j.filter(dt=>V[dt.id]?.proxy).length,Qe=j.filter(dt=>V[dt.id]?.relay).length,Ke=j.length?Qe/j.length:0;j.length===0?L.push({level:"warn",title:"本层暂无蓝牙 Mesh 无线节点",detail:"可在「设备标记」中新增网关、传感器或照明面板。"}):(Me.length>0&&Me.forEach(dt=>L.push({level:"fail",title:`无线节点不可达：${dt.name}`,detail:"建议核查供电及网关距离，必要时在遮挡拐角处增设中继器。",deviceId:dt.id})),ne.length>0&&L.push({level:"warn",title:`尚有 ${ne.length} 台无线节点待绑定入网`,detail:`${ne.map(dt=>dt.name).join("、")} 尚未完成硬件绑定，无法参与组网同步与心跳探测。`,deviceId:ne[0]?.id}),Me.length===0&&ne.length===0&&Ge.length>0&&L.push({level:"ok",title:"蓝牙 Mesh 节点全部在线可达",detail:`${Ge.length} 台已绑定无线节点均正常响应心跳。`})),j.length>0&&bt<1?L.push({level:"warn",title:"缺少代理节点（Proxy）",detail:"建议每层至少开启 1–3 个传感器的 Proxy 功能，便于移动端就近入网。"}):bt>0&&L.push({level:"ok",title:`代理节点配置合理（${bt} 个）`,detail:"满足现场移动端多区域快速接入要求。"}),Ke>.25&&j.length>=4&&L.push({level:"warn",title:`中继比例偏高（${Math.round(Ke*100)}%）`,detail:"建议将 Relay 中继控制在总节点 10% 左右，避免广播风暴。"}),ft.length>0&&L.push({level:"warn",title:`尚有 ${ft.length} 台无线节点未完成设备标记`,detail:"请前往「设备标记」补齐平面坐标以便现场施工定位。"}),ot=L;const st=L.filter(dt=>dt.level!=="ok").length;ea(`已完成无线蓝牙 Mesh 网络体检（检测 ${j.length} 台节点，在线 ${Ge.length} 台，待处理 ${st} 项）。`),W()}function Pr(){const j=va(),L=Ke=>Wa(R,Ke,!0);if(f==="acceptance"){if(xn(j).some(lt=>xe[lt.id])||i.scope.allowedZoneIds?.length){kt("完整交付清单需要完整楼层权限及已核实的本期范围和交付证据。"),W();return}const Ke=xn(j).filter(lt=>!j.deferredFloorIds.has(lt.id)),st=Ke.filter(lt=>_e[lt.id]&&_e[lt.id].state!=="loaded");if(st.length>0){const lt=st.map(Be=>_e[Be.id]?.message??`${L(Be.id)}：设备读取失败`).join("；");kt(`存在未成功读取设备的楼层，完整交付清单需等全部楼层数据齐全后再导出（${lt}）。`),W();return}const dt=[`[楼层部署汇总 - ${ml(j)}]`,["楼层","本期范围","底图状态","设备标记","绑定与物理复核","在线入网","边缘同步","自检FTT","当前交付状态","当前有效版本","阻止项"].join(","),...Ke.map(lt=>{const Be=eo(j,lt.id),qt=hr(j,lt.id,Be);return[L(lt.id),Be.deferred?"本期不纳入（暂缓）":"纳入本期",Be.planAlert?"换图待核对":Be.hasPlan?`已就绪(v${lt.plan?.planVersion??1})`:"待传底图",`${Be.placedCount}/${Be.deviceCount}`,`${Be.boundVerifiedCount}/${Be.deviceCount}`,`${Be.onlineCount}/${Be.deviceCount}`,Be.deferred?"本期不纳入":Be.deviceCount===0?"未部署":Be.syncDirty?"待同步":"已同步",Be.deferred?"不适用":Be.deviceCount===0?"未部署":Be.fttRecord?"已通过":"未自检",qt.label,qt.currentVersionTag||"—",Be.blockers.join(" / ")||"无"].map($a).join(",")}),"","[本期设备部署明细]",["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Ke.flatMap(lt=>(Q.get(lt.id)??[]).map(Be=>[L(lt.id),Be.name,Be.category,As(Be.logicalZoneId),Be.planPoint?`${Math.round(Be.planPoint.x*100)}%/${Math.round(Be.planPoint.y*100)}%`:"未标记",Be.hardwareBinding?`${Be.hardwareBinding.protocol} ${Be.hardwareBinding.networkAddress}`:"未绑定",Be.physicalInstalled?"已复核":"待复核",Sa(Be.connectivity,!!Be.hardwareBinding).label].map($a).join(","))),"","[交付冻结与阶段留档记录]",["版本标签","所属楼层","核验进度","原始动作状态","当前有效性","所属楼层当前有效版本","记录人","签收/退回人","时间","备注"].join(","),...Te.filter(lt=>Ke.some(Be=>Be.id===lt.floorId)).map(lt=>{const Be=sn(j,lt),qt=Se[lt.id],Dt=qt?.signedOffBy?`签收:${qt.signedOffBy}`:qt?.rejectedBy?`退回:${qt.rejectedBy}`:"—";return[lt.versionTag,L(lt.floorId),`${lt.verifiedCount}/${lt.deviceCount}`,Be.actionLabel,Be.validityLabel,Be.latestEffectiveVersion,lt.frozenBy,Dt,lt.frozenAt,lt.note??""].map($a).join(",")})],Mt=new Blob([`\uFEFF${dt.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),jt=URL.createObjectURL(Mt),We=document.createElement("a");We.href=jt,We.download=`pacom-deployment-checklist-${ml(j).replaceAll(" / ","-")}.csv`,We.click(),URL.revokeObjectURL(jt);return}const Me=f==="device_list"?Wl(j):z,ne=(f==="device_list"&&w.level!=="floor"?Object.entries(_e):He&&_e[He]?[[He,_e[He]]]:[]).filter(([,Ke])=>Ke.state!=="loaded");if(ne.length>0&&Me.length===0){kt(`当前范围设备列表读取失败或无权查看，无法导出：${ne.map(([,Ke])=>Ke.message).filter(Boolean).join("；")}`),W();return}const Ge=[["楼层","设备名称","类别","功能区","图上坐标","协议与地址","物理复核","在线状态"].join(","),...Me.map(Ke=>[Wa(R,Ke.floorId,!0),Ke.name,Ke.category,As(Ke.logicalZoneId),Ke.planPoint?`${Math.round(Ke.planPoint.x*100)}%/${Math.round(Ke.planPoint.y*100)}%`:"未标记",Ke.hardwareBinding?`${Ke.hardwareBinding.protocol} ${Ke.hardwareBinding.networkAddress}`:"未绑定",Ke.physicalInstalled?"已复核":"待复核",Sa(Ke.connectivity,!!Ke.hardwareBinding).label].map($a).join(",")),...ne.length>0?["","[缺失楼层说明（以下楼层未能成功读取设备，当前导出文件不含其明细）]",["楼层","状态","原因"].join(","),...ne.map(([Ke,st])=>[L(Ke),st.state==="forbidden"?"无权查看（403）":"读取失败",st.message??""].map($a).join(","))]:[]],ft=new Blob([`\uFEFF${Ge.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),bt=URL.createObjectURL(ft),Qe=document.createElement("a");Qe.href=bt,Qe.download="pacom-device-list.csv",Qe.click(),URL.revokeObjectURL(bt),ne.length>0&&(kt(`已导出已成功读取的设备，但以下楼层缺失并已在文件末尾标注：${ne.map(([Ke])=>L(Ke)).join("、")}`),W())}async function Rr(j){const L=R.buildings.find(ne=>ne.id===j);if(!L||!t.upsertFloor)return 0;if(!i.scope.canEditDeployment||!T(L.id)||L.managedFloorMode!=="whole")throw Error("需拥有完整的楼层清单后才能补齐规划楼层。");const Me=ks(L,xa(L.id));for(const ne of Me)await t.upsertFloor({buildingId:L.id,kind:ne.kind,level:ne.level,name:ne.name,expectedBuildingPlan:{aboveFloors:L.aboveFloors,belowFloors:L.belowFloors,hasRoof:L.hasRoof}});return Me.length}function zr(j,L){const Me=sn(va(),j,L),ne=[`[PACOM Station 单批交付快照 - ${j.versionTag}]`,["版本标签","原始动作状态","当前有效性","所属楼层当前有效版本","所属楼层","底图版本","边缘基线","核验进度","冻结人","冻结时间","签收人","签收时间","退回人","退回原因","备注"].join(","),[j.versionTag,Me.actionLabel,Me.validityLabel,Me.latestEffectiveVersion,L.floorName,L.planVersion>0?`v${L.planVersion}`:"无底图",`v${L.edgeSyncVersion}`,`${j.verifiedCount}/${j.deviceCount}`,j.frozenBy,j.frozenAt,L.signedOffBy??"—",L.signedOffAt??"—",L.rejectedBy??"—",L.rejectReason??"—",L.signOffNote??j.note??""].map($a).join(","),"","[逐设备核验快照]",...L.snapshotSource==="legacy_missing"?[$a("说明：历史种子基线不含冻结时刻的原始逐设备明细，不以当前实时设备冒充。")]:[["设备名称","类别","功能区","图上坐标","上游网关","硬件绑定协议与地址","端口/回路","自治参数摘要","物理复核","连通状态"].join(","),...L.devices.map(Qe=>[Qe.name,Qe.category,Qe.zoneLabel,Qe.placed&&Qe.planX!==void 0&&Qe.planY!==void 0?`${Math.round(Qe.planX*100)}%/${Math.round(Qe.planY*100)}%`:Qe.placed?"已标记":"未标记",Qe.gatewayName??"—",Qe.bound?`${(Qe.protocol??"").toUpperCase()} ${Qe.address??""}`:"未绑定",Qe.portOrChannel??"—",Qe.paramsSummary??"默认参数",Qe.physicalInstalled?"已复核":"待复核",Sa(Qe.connectivity,Qe.bound).label].map($a).join(","))]],Ge=new Blob([`\uFEFF${ne.join(`
`)}`],{type:"text/csv;charset=utf-8;"}),ft=URL.createObjectURL(Ge),bt=document.createElement("a");bt.href=ft,bt.download=`pacom-snapshot-${j.versionTag}.csv`,bt.click(),URL.revokeObjectURL(ft)}function Di(){return w.level==="all-projects"?je.size:Number(je.has(w.projectId))}function Br(){const j=Wn(Re,w,i.scope).filter(bs).length,L=Di(),ne=(j?`当前范围有 ${j} 条通信降级或断开的通道，打开可查看异常通道。`:"")+(L?`${L} 个项目的通道未能读取。`:""),Ge=(ft,bt,Qe,Ke)=>`
      <button type="button" class="pacom-unified-item" aria-current="${f===ft}" data-dep-nav="${ft}" ${Ke&&Qe?`data-info-hint="${o(Ke)}"`:""}>
        ${bt?Fe(bt,16):""}
        <span>${Bn[ft].title}</span>
        ${Qe?`<span class="dep-nav-meta" aria-hidden="true"><span class="dep-nav-pip dep-nav-pip--${Qe}"></span></span>`:""}
      </button>`;return`
      <nav class="pacom-unified-rail" aria-label="系统部署菜单" ${vn||Ie?'inert aria-disabled="true"':""}>
        ${Ge("project_config","layers")}
        ${m?"":`<div class="dep-device-menu">
          <div class="dep-device-parent">
            <button type="button" class="pacom-unified-item" data-device-entry aria-current="${f.startsWith("device_")&&!we}"><span>设备部署</span></button>
            <button type="button" class="dep-menu-disclosure" data-device-disclosure aria-expanded="${we}" aria-controls="dep-device-children" aria-label="${we?"收起":"展开"}设备部署子菜单">${Fe("network",16)}${Fe("chevron-down",16)}</button>
          </div>
          <div class="dep-device-children" id="dep-device-children" ${we?"":"hidden"}>
            ${Ge("device_marking")}
            ${Ge("device_list")}
            ${Ge("device_groups")}
            ${Ge("device_network",void 0,He&&w.level==="floor"&&me.dirty?"warn":void 0,"当前层有未同步的配置变更")}
          </div>
        </div>
        ${Ge("connections","plug",j?"crit":L?"warn":void 0,ne)}
        ${Ge("acceptance","clipboard-check")}`}
      </nav>
    `}function Ts(j){if(R.projects.length===0)return"";if(f==="project_config"){if(b!=="overview")return"";const L=Qa(j,d.spatial,"待后端空间建档接口对接");return j?`<button type="button" class="pacom-btn" data-open-new-proj="1" ${L}>${Fe("plus",16)}<span>创建项目</span></button>`:""}if(f.startsWith("device_")&&w.level!=="floor"){const L=f==="device_list"?'<button type="button" class="pacom-btn" data-export-inv>导出当前结果</button>':"";if(f==="device_network")return"";const Me=f==="device_groups",ne=xn(va()).length?Qa(j,Me?d.deviceGroups:d.createDevice,"服务暂不支持此操作"):'disabled title="请先添加楼层"';return L+'<button type="button" class="pacom-btn pacom-btn--primary" data-pick-target="'+(Me?"group":"device")+'" '+ne+">"+(Me?"+ 新建分组":"+ 新增设备")+"</button>"}if(f==="device_marking")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出标记表</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Qa(j,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(f==="device_list")return`
        <button type="button" class="pacom-btn" data-export-inv="1">导出当前结果</button>
        <button type="button" class="pacom-btn" data-batch-ftt="1" ${!j||z.length===0?`disabled title="${j?_e[He]?.state!=="loaded"?o(_e[He]?.message??"设备数据未读取"):"本层暂无设备":"当前角色为只读权限"}"`:""}>全层自检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-dev="1" ${Qa(j,d.createDevice,"待后端设备建档接口对接")}>+ 新增设备</button>
      `;if(f==="device_groups")return`<button type="button" class="pacom-btn pacom-btn--primary" data-open-new-group="1" ${Qa(j,d.deviceGroups,"待后端设备分组接口对接")}>+ 新建分组</button>`;if(f==="device_network")return`
        <button type="button" class="pacom-btn" data-run-mesh-check="1">网络体检</button>
        <button type="button" class="pacom-btn pacom-btn--primary" data-sync-edge="1" ${K.has(He)?"disabled":Qa(j&&en(R,i.scope,He),d.edgeSync,"待后端边缘同步接口对接")}>${me.dirty?"同步至边缘网关 *":"同步至边缘网关"}</button>
      `;if(f==="connections"){const L=Qa(j,d.restartEdge,"待后端边缘维护接口对接");return`
        <div class="dep-more-wrap">
          <button type="button" class="pacom-square-icon-btn" data-toggle-conn-more="1" aria-haspopup="menu" aria-expanded="${Qt}" aria-label="更多操作" title="更多操作">${Fe("more-horizontal",16)}</button>
          ${Qt?`<div class="dep-more-menu" role="menu">
                   <button type="button" class="dep-more-item dep-more-item--danger" role="menuitem" data-req-restart-edge="1" ${L}>
                     ${Fe("rotate-ccw",14)}
                     <span>重启边缘服务</span>
                   </button>
                 </div>`:""}
        </div>
        <button type="button" class="pacom-btn pacom-btn--primary" data-open-new-conn="1" ${Qa(j,d.manageConnections,"待后端系统接入写入接口对接")}>+ 新增接入通道</button>
      `}return'<button type="button" class="pacom-btn" data-export-inv="1">导出本期清单</button>'}function Ps(j){return{floor:j,zones:R.zones.filter(L=>L.floorId===j.id),devices:z.filter(L=>L.floorId===j.id),canWrite:L=>!!t.upsertZone&&i.scope.canEditDeployment&&i.scope.allowedFloorIds.includes(j.id)&&(!i.scope.allowedZoneIds?.length||!!(L&&i.scope.allowedZoneIds.includes(L)))}}function Ti(j){vt(),oa={title:`删除功能区「${j.name}」`,body:"名称和图上轮廓将一并删除。原归属设备转为未分配，保留图上点位、硬件绑定和安装记录。",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_zone",zoneId:j.id,revision:j.revision??0}},W()}function Pi(j){return!!t.saveFloorManagementBoundary&&i.scope.canEditDeployment&&!i.scope.allowedZoneIds?.length&&i.scope.allowedFloorIds.includes(j)}function va(){return{session:i,hasFullSpatialInventory:T(b==="building"||b==="floor"?he:void 0,w.level==="all-projects"?void 0:Ae),hasProjectMap:!!t.projectMap,canDiagnose:!!t.runDeploymentDiagnostic,canEdit:i.scope.canEditDeployment,isDemoMode:t.mode==="demo",caps:d,tree:R,activeNav:f,projectDrill:b,activeProjectId:Ae,activeBuildingId:he,activeFloorId:He,floorDevices:f==="device_list"&&w.level!=="floor"?[...Q.values()].flat():z,buildingDevicesByFloor:Q,floorDeviceLoadState:_e,floorGateReadErrors:xe,lightMarkers:O,meshRoles:V,edgeSync:me,edgeSyncByFloor:C,deviceParams:A,groups:fe,floorDocs:le,connections:Re,unreadConnectionProjects:Di(),buildingDeliveries:Te,deliverySnapshotMetaMap:Se,floorCurrentSignatures:Ce,planChangeAlerts:B,floorFttRecords:q,deferredFloorIds:pe,floorListFilter:mt,floorListSearch:wt,l2MoreOpen:Pt,batchAreaOpen:pa,batchAreaIncludeBelow:La,batchAreaIncludeRoof:Ta,floorDetailTab:zt,editingZoneId:Vt,canvasBrush:Pa,canvasSearch:Ca,canvasNotice:ba,deviceFilter:At,hudPoolOpen:ua,drawerOpen:Bt,drawerTab:na,selectedId:gt,bindingDraft:Z,bindingDraftVersion:gt?$e.get(gt)?.version:void 0,editingDeviceMeta:ie,placingMode:oe,zoom:te,panX:h,panY:E,listSearch:Ue,inventoryView:U,groupSearch:de,selectedGroupId:ue,listStatusFilter:Ye,listCategoryFilter:it,topoMode:yt,meshFindings:ot,connViewMode:ve,connSearch:at,connStatusFilter:Xe,expandedConnId:$t,selectedTopoConnId:$t,viewScope:w,connMenuOpenId:ht,copiedEndpointId:Ht,connMoreOpen:Qt,acceptanceFilter:qi,progressView:dn,batchFttResult:ma,modalError:Ot,returnTrail:Kt,showNewProjectModal:Cn,registration:pn,organizationName:n,showEditProjectModal:An,editingProject:It.project,showNewBuildingModal:Fo,bldFormDraft:Ra,editingBuildingId:Ka,showNewFloorModal:_o,floorFormDraft:js,showBatchModal:un,batchDropActive:oo,pendingBatchUploads:ha,batchBusy:mn,batchCompleted:so,copyZoneSourceFloorId:lo,copyTargetFloorIds:za,showNewDevModal:Do,groupModal:Yt,connModal:ro,connFormDraft:Fn,showFreezeModal:fn,freezeNoteDraft:Ls,writingSnapshot:Po.has(co),freezeTargetFloorId:co,snapshotDetailModal:Ft,snapshotRejectOpen:Dn,snapshotRejectReason:po,planSwapReviewFloorId:Ro,confirmDialog:oa,lightboxPlan:Ba,sortedBuildingFloors:xa,getZoneLabel:As}}const Ri=new Map;let Vo;const Or=kd(e);function Nr(j){const L=It;if(L.deletion&&(Pn(),j.querySelector("[data-retry-object-inventory]").onclick=()=>{Rs()}),pn&&j.matches("[data-create-project],[data-save-project]")){qn=new AbortController;const Ke=()=>L===It&&!_t&&e.isConnected,st=()=>Ke()&&!L.saving&&(i.scope.canEditDeployment||!!L.project&&!!i.scope.projectProfileWriteIds?.includes(L.project.id)),dt=L.project;if(j.matches("[data-save-project]")&&(!dt||j.dataset.saveProject!==dt.id))return;gd(j,pn,!i.scope.canEditDeployment&&dt&&i.scope.projectProfileWriteIds?.includes(dt.id)?void 0:t.projectMap,dt?{kind:"edit",project:dt,save:async Mt=>{if(!st()||!t.updateProject||!i.scope.allowedProjectIds.includes(dt.id))throw Error("当前账号无法修改此项目。");L.saving=!0;try{await t.updateProject(dt.id,Mt)}finally{L.saving=!1,Ke()&&Pn()}if(Ke()){vt(),St=`已保存项目「${Mt.name??dt.name}」信息。`;try{await Zt(void 0,void 0,!0)}catch{sa="已保存。页面加载失败，请刷新后继续。",W()}}}}:{kind:"create",save:async Mt=>{if(!st()||!t.createProject)throw Error("当前账号无法创建项目。");L.saving=!0;let jt;try{jt=await t.createProject(Mt)}finally{L.saving=!1}Ke()&&(vt(),await No(jt))}},qn.signal);return}const Me=j.matches("[data-create-bld]"),ne=L.building,Ge=()=>i.scope.canEditDeployment&&(Me?!!t.createBuildingWithFloors&&i.scope.allowedProjectIds.includes(j.dataset.createBld??""):!!t.updateBuilding&&!!ne&&i.scope.allowedBuildingIds.includes(ne.id));qn=new AbortController,tr(j,qn.signal),Me&&jd(j);const ft=()=>{const Ke=j.querySelector('button[type="submit"]'),st=Hd(j,Ra?.imageUrl);Ra=st;const dt=!Me&&ne?xl(st,ne):null,Mt=Me?!!st.name.trim()&&ys(st).ok:!!dt&&Object.keys(dt).length>0,jt=j.querySelector("[data-plan-impact]"),We=dt&&ne?Gr(ne,dt,R.floors,T(ne.id)):"";jt&&(jt.textContent=We,jt.hidden=!We),Ke.disabled=!Ge()||L.saving||L.readingImage||!Mt||!!We||j.matches(":invalid")};j.addEventListener("input",ft),j.addEventListener("change",ft),ft(),L.saving&&bt();function bt(){j.setAttribute("aria-busy","true"),j.querySelectorAll("input,button,select,textarea").forEach(Ke=>{Ke.disabled=!0})}const Qe=j.querySelector("[data-object-image]");j.querySelector("[data-remove-photo]").onclick=()=>{!Ge()||L.saving||(L.imageSequence++,L.readingImage=!1,Ra&&(Ra.imageUrl=void 0),W(),e.querySelector('[data-object-image="building"]')?.focus({preventScroll:!0}))},er(j,()=>!Ge()||L.saving,async Ke=>{if(!Ke||!Ge()||L.saving)return;const st=++L.imageSequence;L.readingImage=!0,Qe.value="",Qe.focus({preventScroll:!0}),Ot="",j.querySelector("[data-object-error]").textContent="",ft();try{if(!["image/jpeg","image/png","image/webp"].includes(Ke.type))throw Error("请选择 JPG、PNG 或 WebP 图片。");const dt=await rs(Ke,1200,.84);if(L!==It||st!==L.imageSequence||!e.isConnected)return;Ra&&(Ra.imageUrl=dt)}catch(dt){if(L!==It||st!==L.imageSequence)return;Ot=ca(dt)}finally{L===It&&st===L.imageSequence&&e.isConnected&&(L.readingImage=!1,W())}}),j.addEventListener("submit",async Ke=>{if(Ke.preventDefault(),L!==It||L.saving||L.readingImage||!Ge()||(ft(),j.querySelector('button[type="submit"]').disabled||!j.reportValidity()))return;const st=Ra;L.saving=!0,bt();let dt,Mt;try{if(st&&Me){const jt=ys(st);if(!jt.ok||!st.floorMode)throw new Error("请检查楼层范围。");const We={projectId:j.dataset.createBld,name:st.name.trim(),managedFloorMode:st.floorMode,aboveFloors:jt.aboveFloors,belowFloors:jt.belowFloors,hasRoof:jt.hasRoof,areaSqm:st.area?Number(st.area):null,imageUrl:st.imageUrl,floors:jt.floors.map(Dt=>({...Dt,areaSqm:Dt.kind==="above"&&st.stdFloorArea?Number(st.stdFloorArea):null}))},lt=JSON.stringify(We);L.createRequest?.key!==lt&&(L.createRequest={key:lt,id:crypto.randomUUID()});const Be=await t.createBuildingWithFloors({...We,requestId:L.createRequest.id});if(L!==It||!e.isConnected)return;uo(),he=Be.building.id;const qt=Be.floors.length===1?Be.floors[0]:void 0;He=qt?.id??"",b=qt?"floor":"building",zt="zones",mt="all",wt="",dt={selector:"[data-project-location-current]"},Mt=qt?`已创建「${Be.building.name}」，请上传 ${qt.name} 底图。`:`已创建「${Be.building.name}」及 ${Be.floors.length} 个楼层。`}else{const jt=xl(st,ne);await t.updateBuilding(ne.id,jt),Mt=`已保存楼宇「${st.name.trim()}」参数。`}}catch(jt){L===It&&e.isConnected&&(L.saving=!1,Ot=ca(jt),W());return}if(!(L!==It||!e.isConnected)){L.saving=!1,vt(),St=Mt,dt&&(Ct=dt);try{await Zt(void 0,void 0,!0)}catch{sa="已保存。页面加载失败，请刷新后继续。",W()}}})}function W(){if(fs(e,W)||se&&M.deferWhileComposing(W)||_t||It.saving&&pn&&e.querySelector("form.reg-form"))return;ae?.(),ae=void 0,G?.(),G=void 0,To?.(),qn?.abort();const j=Or();Vo?.(),f!==Oe&&f.startsWith("device_")&&(we=!0),Oe=f,qs(),v.close();const L=va(),{canEdit:Me}=L,ne=i.scope.activeOverrides.find(Xt=>Xt.module==="deployment"&&Xt.status==="active"),Ge=ne?`<div class="pacom-banner pacom-banner--ok">
          <div class="pacom-banner-text">
            <span class="pacom-banner-title">临时提权生效中（系统部署 ｜ ${ne.durationHours}h）</span>
            <span class="pacom-banner-sub">审批人：${o(ne.approvedBy)} ｜ 到期自动收回：${o(ne.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(ne.reason)}</span>
          </div>
        </div>`:"",ft=Bn[f],bt=!!R.projects.length&&w.level!=="floor"&&["device_marking","device_groups","device_network"].includes(f),Qe=f==="device_marking"&&!bt,Ke=R.projects.length?Ni():"",st=f==="project_config"&&Ke&&b==="overview",dt=st?`<div class="catalog-toolbar">${Ke}${w.level==="all-projects"?Tc(X.get(ra(w))?.mode??"cards"):""}${Ts(Me)}</div>`:Ke,Mt=Y?.nav===f&&Y.key===ra(w),jt=bn?.request,We=jt&&hn(jt)?bn:void 0,lt=We?.request.kind==="connection_probe"?[We.request.objectId]:We?.request.deviceIds??[],Be=We?`<details class="dep-receipts"><summary><span role="heading" aria-level="3">逐对象回执</span>（${We.receipt.results.length} / ${lt.length}）</summary>
      ${lt.map(Xt=>{const Gt=We.receipt.results.find(Aa=>Aa.targetId===Xt),ga=z.find(Aa=>Aa.id===Xt)?.name??Re.find(Aa=>Aa.id===Xt)?.name??Xt;return`<p>${o(ga)} · ${Gt?{queued:"已排队",confirmed:"已确认",failed:"失败"}[Gt.status]:"待回读"} ${Gt?`<time>${o(Gt.recordedAt)}</time> ${o(Gt.message??"")}`:""}</p>`}).join("")}<button type="button" class="pacom-btn" data-refresh-diagnostic>刷新回执</button></details>`:"",qt=(sa?`<div class="pacom-alert-banner" style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
           <span>${o(sa)}</span>
           ${Ya?`<button type="button" class="pacom-btn pacom-btn--sm" data-dep-nav="${Ya.nav}">${o(Ya.label)}</button>`:""}
         </div>`:"")+Be,Dt=Mn?{dialogs:bd(L,Mn),evidenceDock:""}:Ed(L);if(_a(e,"deployment",{scrollContext:[f,w,b,Ae,he,He,U,ve,dn],menu:Br(),status:!Me&&!i.scope.projectProfileWriteIds?.includes(Ae)?'<span class="pacom-badge pacom-badge--warning">只读</span>':ne?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"",dock:Dt.evidenceDock,dialogs:Dt.dialogs,body:`
          ${Ie?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                <p role="status">已创建「${o(Ie.name)}」，${o(ye)}</p>
                <button type="button" class="pacom-btn" data-reload-created ${Ve?"disabled":""}>重新读取项目</button>
                <button type="button" class="pacom-btn pacom-btn--ghost" data-return-projects ${Ve?"disabled":""}>返回可访问项目</button></div></section>`:vn?`<section class="pacom-unified-main"><div class="pacom-unified-inner">
                  <h2 class="pacom-unified-title dep-project-title">项目配置</h2>
                  <p role="status">${vn.kind==="project"?"项目":"楼宇"}已删除。空间清单加载失败，请重新加载。</p>
                  <div><button type="button" class="pacom-btn" data-reload-after-deletion>重新加载空间清单</button></div>
                </div></section>`:Mt?`<section class="pacom-unified-main"><div class="pacom-unified-inner"><h2 class="pacom-unified-title${f==="project_config"?" dep-project-title":""}">${ft.title}</h2>
                  ${Ke}<p role="status">正在读取所选范围…</p></div></section>`:Qe?`<div class="pacom-unified-main--canvas">
                  <div class="dep-canvas-topbar">
                    <div class="pacom-unified-head-copy">
                      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                        <h2 class="pacom-unified-title">${ft.title}</h2>
                        ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Fe("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                      </div>
                      ${f==="project_config"&&!R.projects.length?"":`<p class="pacom-unified-subtitle">${ft.subtitle}</p>`}
                    </div>
                    <div class="pacom-unified-head-actions">
                      ${Ts(Me)}
                    </div>
                  </div>
                  ${Ke}
                  ${Ge}
                  ${qt}
                  ${Td(L)}
                </div>`:`
              <div class="pacom-unified-main">
                <div class="pacom-unified-inner">
                  <div class="pacom-unified-head pacom-unified-head--split">
                          <div class="pacom-unified-head-copy">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                              <h2 class="pacom-unified-title${f==="project_config"?" dep-project-title":""}" ${f==="project_config"?'tabindex="-1" data-project-config-heading':""}>${ft.title}</h2>
                              ${Kt?`<button type="button" class="dep-return-pill" data-return-trail="1">${Fe("arrow-left",14)}<span>返回${o(Kt.label)}</span></button>`:""}
                            </div>
                            ${f==="project_config"&&!R.projects.length?"":`<p class="pacom-unified-subtitle">${ft.subtitle}</p>`}
                          </div>
                          <div class="pacom-unified-head-actions">
                            ${st?"":Ts(Me)}
                          </div>
                        </div>
                  ${dt}
                  ${Ge}
                  ${St?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(St)}</span></div>`:""}
                  ${qt}
                  ${bt?hd(L,Je):f==="project_config"?Od(L,Xt=>k.render(Xt,Pi(Xt.id)),Xt=>c.render(Ps(Xt)),X.get(ra(w))?.mode):f==="device_list"?Pd(L):f==="device_groups"?Rd(L):f==="device_network"?zd(L):f==="connections"?Sd(L):xd(L)}
                </div>
              </div>`}
      `}),Hr(),j(),Ct){const{selector:Xt,scrollTop:Gt}=Ct;Ct=void 0;const ga=e.querySelector("#deployment-content");ga&&Gt!==void 0&&(ga.scrollTop=Gt),([...e.querySelectorAll(Xt)].find(Zo=>Zo.getClientRects().length)??e.querySelector("[data-project-location-current]"))?.focus({preventScroll:Gt!==void 0})}}function zi(j,L){const Me=j==="project"?!!t.deleteProject:!!t.deleteBuilding;It.deletion=$l(j,L,Le,i.scope,Me,Q,_e)}function Pn(){const j=e.querySelector(".dep-object-danger"),L=It.deleteIssue??It.deletion?.status();if(!j||!L)return;const Me=j.querySelector("[data-delete-reason]"),ne=j.querySelector("[data-retry-object-inventory]"),Ge=j.querySelector("[data-delete-proj], [data-delete-building]");ne===document.activeElement&&L.state!=="retry"&&Me.focus({preventScroll:!0}),ne.hidden=L.state!=="retry",ne.disabled=It.saving,Ge.disabled=It.saving||L.state!=="ready",Me.textContent=L.reason||"删除后将同时移除所属空间配置，无法撤销。"}async function Rs(){const j=It;if(!j.deletion||j.saving||j.deleteIssue&&j.deleteIssue.state!=="retry")return;const L=()=>It===j&&e.isConnected;if(j.deleteIssue){const{kind:ne,id:Ge}=j.deletion;j.deleteIssue={state:"checking",reason:"正在重新核对权限和楼层清单…"},Pn();try{const[ft,bt]=await Promise.all([t.getSession(),t.getSpatialTree()]);if(!L())return;if(!ft)throw new Error("无权继续删除，请重新登录。");j.deletion=$l(ne,Ge,bt,ft.scope,!0,new Map,{}),j.deleteIssue=void 0}catch(ft){L()&&Bi(j,ft);return}}const Me=j.deletion.readMissing(ne=>t.getFloorDevices(ne),L);Pn(),await Me,L()&&Pn()}function Bi(j,L){const{status:Me,detail:ne}=wa(L);j.deleteIssue={state:Me==="forbidden"?"blocked":"retry",reason:ne||"删除未获确认，请重新核查。"},Pn()}function Wo(j,L){const Me=It.deletion;if(!i.scope.canEditDeployment||!Me||Me.id!==L||Me.kind!==j)return"无法核实该对象的删除权限。";const ne=It.deleteIssue??Me.status();return ne.state==="ready"?"":ne.reason}async function Ur(j){if(It.saving)return;const L=It,Me=j.kind==="delete_project"||j.kind==="delete_building";if(Me){L.saving=!0;const ne=e.querySelector("[data-confirm-dialog-ok]");ne&&(ne.disabled=!0)}try{if(j.kind==="delete_project"){const ne=R.projects.find(Qe=>Qe.id===j.projectId);if(!ne||!t.deleteProject)throw new Error("当前对象不可删除。");const Ge=Wo("project",ne.id);if(Ge)throw new Error(Ge);const ft=!!L.catalogOrigin,bt=ft?Zs(va()).findIndex(Qe=>Qe.project.id===ne.id):R.projects.indexOf(ne);if(await t.deleteProject(ne.id),L!==It||!e.isConnected)return;L.saving=!1,vt(),b="overview",St=`已删除项目「${ne?.name??j.projectId}」。`,await Fs({kind:"project",index:bt,fromCatalog:ft})}else if(j.kind==="delete_building"){const ne=R.buildings.find(bt=>bt.id===j.buildingId);if(!ne||!t.deleteBuilding)throw new Error("当前对象不可删除。");const Ge=Wo("building",ne.id);if(Ge)throw new Error(Ge);const ft=R.buildings.filter(bt=>bt.projectId===ne.projectId).indexOf(ne);if(await t.deleteBuilding(ne.id),L!==It||!e.isConnected)return;L.saving=!1,vt(),b="overview",St=`已删除楼宇「${ne?.name??j.buildingId}」。`,await Fs({kind:"building",index:ft})}else if(j.kind==="delete_floor"){const ne=R.floors.find(Ke=>Ke.id===j.floorId),Ge=t.deleteFloor?.bind(t),ft=cs(j.floorId,R,i.scope,!!Ge,Q.get(j.floorId),_e[j.floorId]);if(ft||!Ge)throw new Error(ft||"无法删除楼层。");const bt=await t.getFloorDevices(j.floorId),Qe=cs(j.floorId,R,i.scope,!0,bt,{state:"loaded"});if(Qe)throw new Error(Qe);if(_t||He!==j.floorId)return;await Ge(j.floorId),vt(),b="building",St=`已删除楼层「${ne?.name??j.floorId}」。`,await Zt()}else if(j.kind==="clear_floor_plan"){const ne=R.floors.find(Ge=>Ge.id===j.floorId);ne&&await t.upsertFloor?.({id:ne.id,buildingId:ne.buildingId,kind:ne.kind,level:ne.level,name:ne.name,areaSqm:ne.areaSqm,expectedPlanVersion:ne.plan?.planVersion??0,planImageUrl:null}),vt(),St=`已清空「${ne?.name??""}」平面底图。`,await Zt()}else if(j.kind==="delete_zone"){const ne=R.zones.find(Ge=>Ge.id===j.zoneId);await t.deleteZone?.(j.zoneId,j.revision),ne&&c.removed(ne.floorId,ne.id),Vt===j.zoneId&&(Vt=null),Ct={selector:"[data-zone-choice]"},vt(),St=`已删除功能区「${ne?.name??""}」。`,await Zt()}else if(j.kind==="delete_doc"){const ne=le.find(Ge=>Ge.id===j.docId);await t.deleteFloorDoc?.(j.docId),vt(),St=`已移除工程资料「${ne?.name??""}」。`,await Et(),W()}else if(j.kind==="delete_device"){const ne=z.find(Ge=>Ge.id===j.deviceId);await t.deleteDeploymentDevice?.(j.deviceId),gt===j.deviceId&&(gt=null,Bt=!1,ie=!1,Z=null),vt(),St=`已删除设备「${ne?.name??""}」（关联分组与灯点已同步清理）。`,await qa(),await Et(),W()}else if(j.kind==="delete_group"){const ne=fe.find(Ge=>Ge.id===j.groupId);await t.deleteDeviceGroup?.(j.groupId),vt(),St=`已删除设备分组「${ne?.name??""}」。`,await Et(),W()}else if(j.kind==="delete_connection"){const ne=Re.find(Ge=>Ge.id===j.connectionId);await t.deleteConnection?.(j.connectionId),vt(),St=`已删除接入通道「${ne?.name??""}」。`,await gn(),W()}else j.kind==="restart_edge"&&(await t.restartEdgeService?.(j.projectId),vt(),St="已下发「重启边缘服务」指令，边缘网关将在 5 秒内平滑重连。",W())}catch(ne){if(Me&&L===It&&e.isConnected){L.saving=!1,oa=null,Bi(L,ne),W(),(e.querySelector("[data-retry-object-inventory]:not([hidden])")??e.querySelector("[data-delete-reason]"))?.focus();return}if(Me)return;vt(),kt(ne),W()}}let zs="binding";function Oi(){if(Bt=!1,oe=!1,ie=!1,W(),!gt)return;const j=CSS.escape(gt);(f==="device_list"?e.querySelector(zs==="binding"?`[data-view-binding="${j}"]`:`[data-object-actions="dep-device-${j}"]`):e.querySelector(`button.pacom-pin[data-pick-dev="${j}"]`)??e.querySelector("[data-toggle-hud-pool]"))?.focus({preventScroll:!0})}function Ni(){return M.render({tree:R,session:i,scope:w,maxGranularity:Bn[f].granularity,isOpen:se,placement:"content"})}function Ui(j){M.bind(j,{onToggle:()=>{const L=e.querySelector('[data-role="global-space-wrap"]');if(!L)return;se=!se;const Me=document.createRange().createContextualFragment(Ni()),ne=Me.firstElementChild;L.replaceWith(Me),Ui(ne),ne.querySelector(se?"[data-global-space-search]":".pacom-path-trigger")?.focus({preventScroll:!0})},onDismiss:()=>{se=!1},onPick:Hi})}async function Hi(j){Ft&&vt();const L=Xa(R,j,Ae);if(f==="project_config"&&ra(w)===ra(L))return;St="",sa="",f==="project_config"&&(uo(),Pt=!1,(L.level!=="floor"||L.floorId!==He)&&(Vt=null),(L.level!=="building"&&L.level!=="floor"||L.buildingId!==he)&&(mt="all",wt="")),(f==="connections"||f==="acceptance"||L.level==="project"||L.level==="all-projects")&&(N=L),f==="connections"&&(Xe="all",at="",$t=null,ht=null),f==="project_config"&&L.level==="all-projects"&&Ae&&(Ct={selector:Bs(Ae),scrollTop:Nt.get("all")}),w=L,Ae=L.level==="all-projects"?"":L.projectId,L.level==="floor"?ka(L.floorId):(he=L.level==="building"?L.buildingId:"",He="",gt=null,Bt=!1,oe=!1),f==="project_config"&&(b=L.level==="floor"||L.level==="building"?L.level:"overview",zt="zones"),Kt=null;const Me=Y={nav:f,key:ra(L)};W();try{await Promise.all([qa(),gn(),Et()])}catch(Ge){!_t&&Y===Me&&f===Me.nav&&ra(w)===Me.key&&kt(Ge)}if(Y!==Me||(Y=void 0,_t||f!==Me.nav||ra(w)!==Me.key))return;const ne=document.activeElement?.matches("button.pacom-path-trigger")&&e.contains(document.activeElement);W(),ne&&e.querySelector("button.pacom-path-trigger")?.focus({preventScroll:!0})}function Bs(j){const L=CSS.escape(j);return`#catalog-panel [data-open-project="${L}"]:not([role]), #catalog-panel [data-pin="${L}"]`}function Vi(j,L){const Me=R.projects.find(ne=>ne.id===j);!Me||!t.updateProject||!d.updateProject||!i.scope.allowedProjectIds.includes(j)||!i.scope.canEditDeployment&&!i.scope.projectProfileWriteIds?.includes(j)||(vt(),It.project=Me,It.catalogOrigin=L,pn=Ks(Me),An=!0,i.scope.canEditDeployment&&zi("project",j),W(),It.deletion&&Rs())}function Hr(){const j=e.querySelector("[data-object-directory]");if(j){const r=ra(w),u=X.get(r)??{mode:"cards",query:"",sort:"default"};X.set(r,u);const I=j.id==="catalog-panel";I?ae=Gc(e,j,Zs(va()),u,t.projectMap,{remember:qs,open:D=>{R.projects.some(ke=>ke.id===D)&&Hi(Fa({level:"project",projectId:D}))},edit:Vi,focusMarker:Ct&&u.mode==="map"?u.selectedId:void 0}):Xc(j,u,qs),ce&&u.selectedId&&!Ct&&(Ct={selector:I?Bs(u.selectedId):`[data-directory-entry="${CSS.escape(u.selectedId)}"]:not([hidden]) .dep-project-card`,scrollTop:u.scrollTop}),ce=!1}const L=e.querySelector("[data-return-whole]");L&&(L.onclick=()=>st("building",!0));const Me=e.querySelector(".dep-building-photo");Me&&(Me.open=Jt===he,Me.ontoggle=()=>{Me.isConnected&&(Jt=Me.open?he:void 0)});const ne=e.querySelector("[data-recorded-map]"),Ge=ne&&R.projects.find(r=>r.id===Ae);ne&&Ge&&t.projectMap&&(G=Vc(ne,Ge,t.projectMap)),e.querySelector("[data-reload-created]")?.addEventListener("click",()=>{Ie&&No(Ie)}),e.querySelector("[data-return-projects]")?.addEventListener("click",()=>{Ie&&No(Ie,!0)}),e.querySelector("[data-reload-after-deletion]")?.addEventListener("click",r=>{vn&&(r.currentTarget.disabled=!0,Fs(vn))}),e.querySelectorAll(".dep-action-popover").forEach(r=>{r.addEventListener("toggle",()=>{if(!r.matches(":popover-open"))return;const u=e.querySelector(`[popovertarget="${CSS.escape(r.id)}"]`);if(u){if(!CSS.supports("position-area","bottom span-left")){const I=u.getBoundingClientRect();r.style.left=Math.max(8,Math.min(I.right-r.offsetWidth,innerWidth-r.offsetWidth-8))+"px",r.style.top=(I.bottom+r.offsetHeight+8<innerHeight?I.bottom+4:Math.max(8,I.top-r.offsetHeight-4))+"px"}r.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}})});const ft=he,bt=Ri.get(ft)??{floorZoom:1,detail:!0};if(Ri.set(ft,bt),Vo=$d(e,bt),e.querySelector("[data-refresh-diagnostic]")?.addEventListener("click",()=>{if(bn){const r=bn.request;Tn(r.kind,r.objectId,r.deviceIds,r.floorId,!0)}}),f==="project_config"&&b==="floor"){const r=R.floors.find(u=>u.id===He&&u.buildingId===he);r&&k.bind(e,r,Pi(r.id),async u=>{if(!t.saveFloorManagementBoundary||u.floorId!==He||f!=="project_config")throw new Error("请返回原楼层后再保存管理范围。");const I=await t.saveFloorManagementBoundary(u);return R={...R,floors:R.floors.map(D=>D.id===I.id?I:D)},f==="project_config"&&b==="floor"&&He===I.id&&W(),I}),r&&c.bind(e,Ps(r),{save:u=>{if(!t.upsertZone||f!=="project_config"||b!=="floor"||He!==u.floorId)throw new Error("请返回原楼层后保存功能区。");return t.upsertZone(u)},saved:u=>{R={...R,zones:R.zones.some(I=>I.id===u.id)?R.zones.map(I=>I.id===u.id?u:I):[...R.zones,u]},f==="project_config"&&b==="floor"&&He===u.floorId&&(ea(`已保存「${u.name}」的功能区轮廓。`),W(),e.querySelector("[data-zone-choice]")?.focus())},remove:Ti,reload:Zt})}Ui(e);const Qe=e.querySelector("[data-device-disclosure]");function Ke(r){we=r,e.querySelector("[data-device-entry]")?.setAttribute("aria-current",String(f.startsWith("device_")&&!r));const u=e.querySelector("#dep-device-children");u&&(u.hidden=!r),Qe?.setAttribute("aria-expanded",String(r)),Qe?.setAttribute("aria-label",r?"收起设备部署子菜单":"展开设备部署子菜单")}Qe?.addEventListener("click",()=>Ke(!we)),e.querySelector("[data-device-entry]")?.addEventListener("click",()=>{Ke(!0);const r=f.startsWith("device_")?f:"device_marking",u=e.querySelector(`.pacom-unified-rail [data-dep-nav="${r}"]`);r===f?u?.focus():u?.click()}),e.querySelector("[data-pick-target]")?.addEventListener("click",r=>{vt(),Mn=r.currentTarget.dataset.pickTarget==="group"?"group":"device",W()}),e.querySelector("[data-target-floor-form]")?.addEventListener("submit",async r=>{r.preventDefault();const u=Mn,I=String(new FormData(r.currentTarget).get("target")??"");if(!u||!i.scope.canEditDeployment||!xn(va()).some(ke=>ke.id===I))return;const D=w;vt(),ka(I),Kt={nav:f,label:Bn[f].title,scope:D,floorId:I},await Et(),W(),e.querySelector(u==="group"?"[data-open-new-group]":"[data-open-new-dev]")?.click()}),e.querySelectorAll("[data-deploy-floor]").forEach(r=>{r.onclick=async()=>{const u=r.dataset.deployFloor,I=w;R.floors.some(D=>D.id===u)&&(ka(u),Kt={nav:f,label:"楼层列表",scope:I,floorId:u},await Et(),W(),e.querySelector("[data-return-trail]")?.focus({preventScroll:!0}))}}),e.querySelectorAll("[data-dep-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.depNav??"project_config",I=!!r.closest(".pacom-unified-rail"),D=u==="connections"&&I;if(!(f===u&&I&&!D)){if(D&&(N=w,Xe=Wn(Re,w,i.scope).some(bs)?"attention":"all",at="",$t=null),u.startsWith("device_")&&(we=!0),uo(),Ft&&vt(),f=u,Bt=!1,oe=!1,Qt=!1,ht=null,Pt=!1,Kt=null,St="",ba="",sa="",Ya=null,u==="project_config"){Mi(aa),await Zt();return}if((u==="acceptance"||u==="connections")&&(w.level==="all-projects"?N=w:(N.level==="all-projects"||N.projectId!==Ae)&&(N=Xa(R,void 0,Ae)),w=N),w.level==="floor"?ka(w.floorId):(He="",he=w.level==="building"?w.buildingId:"",gt=null),Bo(),await Promise.all([qa(),gn()]),await Et(),W(),I){const ke=D&&Xe==="attention"?"[data-conn-status-filter]":`.pacom-unified-rail [data-dep-nav="${u}"]`;e.querySelector(ke)?.focus({preventScroll:!0})}}})}),e.querySelector("[data-return-trail]")?.addEventListener("click",async()=>{if(!Kt)return;const{nav:r,projectOrigin:u,scope:I,deviceId:D,floorId:ke}=Kt;if(I&&(w=Xa(R,I,Ae),(r==="connections"||r==="acceptance")&&(N=w),He=w.level==="floor"?w.floorId:"",he=w.level==="floor"||w.level==="building"?w.buildingId:"",w.level!=="all-projects"&&(Ae=w.projectId),Bt=!1,gt=null),Kt=null,f=r,St="",ba="",sa="",r==="project_config"){Mi(u),await Zt();return}await qa(),r==="connections"&&await gn(),await Et(),W(),ke&&e.querySelector(`[data-deploy-floor="${CSS.escape(ke)}"], [data-matrix-floor="${CSS.escape(ke)}"]`)?.focus(),D&&e.querySelector(`[data-open-scoped-device="${CSS.escape(D)}"], [data-topo-jump="${CSS.escape(D)}"], [data-matrix-device="${CSS.escape(D)}"]`)?.focus(),gt&&e.querySelector(`[data-topo-jump="${CSS.escape(gt)}"]`)?.focus({preventScroll:!0})}),e.querySelector("[data-dismiss-canvas-notice]")?.addEventListener("click",()=>{ba="",W()}),e.querySelector("[data-toggle-l2-more]")?.addEventListener("click",r=>{r.stopPropagation(),Pt=!Pt,W()}),e.querySelector("[data-batch-fill-area]")?.addEventListener("click",()=>{Pt=!1,pa=!pa,W()}),e.querySelectorAll("[data-batch-area-opt]").forEach(r=>{r.addEventListener("change",()=>{r.dataset.batchAreaOpt==="below"&&(La=r.checked),r.dataset.batchAreaOpt==="roof"&&(Ta=r.checked),W()})}),e.querySelector("[data-close-batch-area]")?.addEventListener("click",()=>{pa=!1,W()}),e.querySelector("[data-apply-batch-area]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,I=u.dataset.applyBatchArea,D=Number(new FormData(u).get("batchStdArea")??0);if(!Number.isFinite(D)||D<=0)return;const ke=xa(I).filter(Pe=>Pe.areaSqm?!1:Pe.kind==="above"?!0:Pe.kind==="below"?La:Pe.kind==="roof"?Ta:!1);if(ke.length===0){kt("当前勾选范围内没有空缺面积的楼层。"),W();return}try{for(const Pe of ke)await t.upsertFloor?.({id:Pe.id,buildingId:Pe.buildingId,kind:Pe.kind,level:Pe.level,name:Pe.name,areaSqm:D});pa=!1,ea(`已为 ${ke.length} 个楼层（${ke.map(Pe=>Pe.name).slice(0,4).join("、")}${ke.length>4?" 等":""}）批量填入面积 ${D} m²。`),await Zt()}catch(Pe){kt(Pe),W()}}),e.querySelectorAll("[data-drill-building]").forEach(r=>{const u=async()=>{const I=r.dataset.drillBuilding;if(!I)return;const D=R.buildings.find(ke=>ke.id===I);D&&(uo(),Ae=D.projectId,he=D.id,He="",gt=null,Bt=!1,oe=!1,Pt=!1,mt="all",wt="",b="building",Ct={selector:"[data-project-location-current]",scrollTop:Nt.get(D.id)},Bo(),await qa(),await Et(),W())};r.addEventListener("click",I=>{const D=I.target?.closest("button, label, input");D&&D!==r||u()}),r.addEventListener("keydown",I=>{!(r instanceof HTMLButtonElement)&&(I.key==="Enter"||I.key===" ")&&I.target===r&&(I.preventDefault(),u())})});function st(r,u=!1){u?(Jt=he,Ct={selector:".dep-building-photo summary",scrollTop:0}):(Jt=void 0,Ct=r==="building"?{selector:`[data-drill-floor-btn="${CSS.escape(He)}"]`,scrollTop:Nt.get(he)}:{selector:`[data-drill-building="${CSS.escape(he)}"]`,scrollTop:Nt.get(Ae)}),b=r,Bo(),Vt=null,Pt=!1,St="",sa="",Ya=null,W()}e.querySelectorAll("[data-proj-drill]").forEach(r=>{r.onclick=()=>st(r.dataset.projDrill??"overview")});const dt=async r=>{R.floors.some(u=>u.id===r&&u.buildingId===he)&&(uo(),ka(r),b="floor",Ct={selector:"[data-rail-pick][aria-pressed=true]"},await Et(),W())};e.querySelectorAll("[data-drill-floor]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button, label, input, [data-stop-row]"))return;const I=r.dataset.drillFloor;I&&dt(I)})}),e.querySelectorAll("[data-drill-floor-btn]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const I=r.dataset.drillFloorBtn;I&&dt(I).then(()=>{r.hasAttribute("data-rail-pick")&&e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0})})})}),e.querySelectorAll("[data-floor-list-filter]").forEach(r=>{r.addEventListener("click",()=>{mt=r.dataset.floorListFilter??"all",W()})}),Va(e.querySelector("[data-floor-list-search]"),r=>{wt=r.currentTarget.value,W();const u=e.querySelector("[data-floor-list-search]");u&&(u.focus(),u.setSelectionRange(wt.length,wt.length))}),e.querySelectorAll("[data-floor-detail-tab]").forEach(r=>{r.addEventListener("click",()=>{zt=r.dataset.floorDetailTab??"zones",W()})}),e.querySelectorAll("[data-jump-floor-marking]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const I=r.dataset.jumpFloorMarking,D=R.floors.find(ke=>ke.id===I&&ke.buildingId===he);D&&(Kt={nav:"project_config",label:`${D.name} 配置`,projectOrigin:{level:"floor",projectId:Ae,buildingId:he,floorId:D.id}},ka(D.id),f="device_marking",await Et(),W())})}),e.querySelector("[data-jump-floor-config]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.jumpFloorConfig;u&&ka(u),f="project_config",b=u?"floor":"overview",Kt=null,await Et(),W()}),e.querySelectorAll("dialog").forEach(r=>{r.addEventListener("cancel",u=>{u.target===r&&(u.preventDefault(),!It.saving&&(Ba?Ba=null:zo(),W()))})}),e.querySelectorAll("[data-close-modals]").forEach(r=>{r.addEventListener("click",()=>{It.saving||(zo(),W())})}),e.querySelectorAll("[data-modal-scrim]").forEach(r=>{r.addEventListener("click",u=>{u.target===r&&!It.saving&&(zo(),W())})}),e.querySelector("[data-confirm-dialog-ok]")?.addEventListener("click",()=>{oa&&Ur(oa.action)}),e.querySelectorAll("[data-open-new-proj]").forEach(r=>{r.addEventListener("click",()=>{vt(),Cn=!0,pn=Ks(),r.focus({preventScroll:!0}),W()})});const Mt=Ae;e.querySelector("[data-open-edit-proj]")?.addEventListener("click",()=>{Ae===Mt&&Vi(Mt)}),e.querySelectorAll("[data-open-new-bld]").forEach(r=>{r.addEventListener("click",()=>{Ae!==Mt||!i.scope.canEditDeployment||!d.createBuilding||!R.projects.some(u=>u.id===Mt)||(vt(),Fo=!0,W())})}),e.querySelectorAll("[data-edit-building]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),Pt=!1,vt(),Ka=r.dataset.editBuilding??null,It.building=R.buildings.find(I=>I.id===Ka),Ka&&zi("building",Ka),r.focus({preventScroll:!0}),W(),Rs()})}),e.querySelector("[data-open-new-floor]")?.addEventListener("click",()=>{vt(),_o=!0,W()}),e.querySelector("[data-open-batch-modal]")?.addEventListener("click",()=>{vt(),Pt=!1,un=!0,W()}),e.querySelectorAll("[data-open-new-dev]").forEach(r=>{r.addEventListener("click",()=>{vt(),Do=!0,W()})}),e.querySelector("[data-open-new-group]")?.addEventListener("click",()=>{vt(),Yt={mode:"create",track:"mesh_auto",draftName:"",draftType:bi.mesh_auto[0],draftMemberIds:[]},W()}),e.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const u=fe.find(I=>I.id===r.dataset.editGroup);u&&(vt(),Yt={mode:"edit",groupId:u.id,track:u.track,draftName:u.name,draftType:u.groupType,draftMemberIds:[...u.deviceIds]},W())})}),e.querySelector("[data-group-draft-name]")?.addEventListener("input",r=>{Yt&&(Yt.draftName=r.currentTarget.value)}),e.querySelector("[data-group-draft-type]")?.addEventListener("change",r=>{Yt&&(Yt.draftType=r.currentTarget.value)}),e.querySelectorAll("[data-group-draft-member]").forEach(r=>{r.addEventListener("change",()=>{if(!Yt)return;const u=new Set(Yt.draftMemberIds);r.checked?u.add(r.value):u.delete(r.value),Yt.draftMemberIds=Array.from(u),Ot="",W()})}),e.querySelector("[data-group-modal-track]")?.addEventListener("change",r=>{if(!Yt)return;const u=r.currentTarget.value??"mesh_auto",I=bi[u],D=I.includes(Yt.draftType)?Yt.draftType:I[0],ke=new Set((u==="mesh_auto"?z.filter(rn):z).map(Pe=>Pe.id));Yt={...Yt,track:u,draftType:D,draftMemberIds:Yt.draftMemberIds.filter(Pe=>ke.has(Pe))},W()}),e.querySelector("[data-open-new-conn]")?.addEventListener("click",()=>{vt(),Qt=!1,ht=null,ro={mode:"create"};const r=w;Fn={projectId:r.level==="all-projects"?"":r.projectId,name:"",protocol:"bacnet_ip",endpoint:"",buildingId:r.level==="building"||r.level==="floor"?r.buildingId:"",floorId:r.level==="floor"?r.floorId:""},W()}),e.querySelectorAll("[data-edit-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.editConn;u&&(vt(),ht=null,ro={mode:"edit",connectionId:u},W())})}),e.querySelectorAll("[data-open-freeze-floor]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openFreezeFloor??"";vt(),co=u||He,fn=!0,W()})});const jt=e.querySelector("form.dep-object-form");jt&&Nr(jt),e.querySelector("[data-delete-proj]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteProj,I=R.projects.find(D=>D.id===u);!u||!I||Wo("project",u)||(oa={title:`删除项目「${I.name}」`,body:"将同时移除该项目下的全部楼宇、楼层与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_project",projectId:u}},W())}),e.querySelector("[data-delete-building]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteBuilding,I=R.buildings.find(D=>D.id===u);!u||!I||Wo("building",u)||(oa={title:`删除楼宇「${I.name}」`,body:"将同步删除该楼宇下的全部楼层底图与功能区配置，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_building",buildingId:u}},W())}),e.querySelectorAll("[data-fill-missing-floors]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation(),Pt=!1;const I=r.dataset.fillMissingFloors;if(I)try{const D=await Rr(I);ea(D>0?"已核对并补齐规划楼层。":"当前楼宇楼层已完整。"),await Zt()}catch(D){kt(D),W()}})}),e.querySelector("[data-create-floor]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,I=u.dataset.createFloor,D=new FormData(u),ke=String(D.get("fName")??"").trim().toUpperCase(),Pe=String(D.get("fArea")??"").trim();if(js={name:ke,area:Pe},!ke)return;const tt=On(ke)??ke;if(xa(I).some(da=>(On(da.name)??da.name.toUpperCase())===tt)){Ot=`楼层「${ke}」已存在，请使用其他名称。`,W(),e.querySelector('[data-create-floor] input[name="fName"]')?.focus();return}const Tt=Xo(ke),Wt=Tt>=999?"roof":Tt<0?"below":"above",Lt=Tt>=999?99:Tt||1;try{const da=await t.upsertFloor?.({buildingId:I,kind:Wt,level:Lt,name:ke,areaSqm:Pe?Number(Pe):null});vt(),da&&(He=da.id),St=`已新增楼层「${ke}」，可继续添加楼层或点击行内「配置」进入单层底图工作台。`,await Zt()}catch(da){Ot=ca(da),W()}});const We=e.querySelector("[data-save-floor]");if(We&&d.spatial&&i.scope.canEditDeployment){const r=We.dataset.saveFloor,u=We.elements.namedItem("fName"),I=We.elements.namedItem("fArea"),D=l.get(r);D&&(u.value=D.name,I.value=D.area),We.addEventListener("input",()=>{l.set(r,{name:u.value,area:I.value})})}We?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,I=u.dataset.saveFloor,D=R.floors.find(la=>la.id===I);if(!D||!i.scope.canEditDeployment||!t.upsertFloor||!i.scope.allowedFloorIds.includes(I))return;const ke=l.get(I),Pe=new FormData(u),tt=String(Pe.get("fName")??"").trim()||D.name,xt=String(Pe.get("fArea")??"").trim(),Tt=On(tt)??tt.toUpperCase();if(xa(D.buildingId).some(la=>la.id!==D.id&&(On(la.name)??la.name.toUpperCase())===Tt)){sa=`楼层「${tt}」已存在，请避免重复命名。`,W();return}const Lt=Xo(tt),da=Lt>=999?"roof":Lt<0?"below":"above",Rn=Lt>=999?99:Lt||D.level;try{await t.upsertFloor({id:D.id,buildingId:D.buildingId,kind:da,level:Rn,name:tt,areaSqm:xt?Number(xt):null}),l.get(I)===ke&&l.delete(I),St=`已保存楼层「${tt}」属性。`,await Zt()}catch(la){kt(la),W()}}),e.querySelector("[data-delete-floor]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.deleteFloor,I=R.floors.find(ke=>ke.id===u);if(!u||!I)return;const D=cs(u,R,i.scope,!!t.deleteFloor,Q.get(u),_e[u]);if(D){kt(D),W();return}vt(),oa={title:`删除楼层「${I.name}」`,body:"将同时移除本层的平面底图与功能区划分，此操作不可撤销。确认继续吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_floor",floorId:u}},W()});async function lt(r,u){const I=R.floors.find(D=>D.id===r);if(I)try{const D=await rs(u,1800,.84);await t.upsertFloor?.({id:I.id,buildingId:I.buildingId,kind:I.kind,level:I.level,name:I.name,areaSqm:I.areaSqm,expectedPlanVersion:I.plan?.planVersion??0,planImageUrl:D}),ma?.floorId===I.id&&(ma=null),ea(`已更新「${I.name}」平面底图（${u.name}）。`),await Zt()}catch(D){kt(D),W()}}e.querySelectorAll("[data-upload-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.uploadFloor,I=r.files?.[0];u&&I&&lt(u,I)})});const Be=e.querySelector("[data-single-floor-drop]");Be&&i.scope.canEditDeployment&&d.spatial&&(Be.addEventListener("dragover",r=>{r.preventDefault(),Be.classList.add("is-drop-active")}),Be.addEventListener("dragleave",()=>{Be.classList.remove("is-drop-active")}),Be.addEventListener("drop",r=>{r.preventDefault(),Be.classList.remove("is-drop-active");const u=Be.dataset.singleFloorDrop,I=Array.from(r.dataTransfer?.files??[]).find(D=>D.type.startsWith("image/"));u&&I&&lt(u,I)})),e.querySelector("[data-clear-floor-plan]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.clearFloorPlan,I=R.floors.find(D=>D.id===u);!u||!I||(vt(),oa={title:`清空「${I.name}」平面底图`,body:"清空后本层将回到无图状态（不会删除已绑定的设备物理安装记录）。确认清空吗？",confirmLabel:"确认清空",danger:!0,action:{kind:"clear_floor_plan",floorId:u}},W())}),e.querySelectorAll("[data-open-lightbox]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const I=r.dataset.lbTitle??"平面底图预览",D=r.dataset.lbSrc??"";D&&(Ba={title:I,imageUrl:D},W())})}),e.querySelector("[data-close-lightbox]")?.addEventListener("click",()=>{Ba=null,W()}),e.querySelector("[data-lightbox-scrim]")?.addEventListener("click",r=>{r.target===r.currentTarget&&(Ba=null,W())});function qt(r,u){if(!r||u.length===0)return;const I=xa(r),D=new Map;I.forEach(ke=>{const Pe=On(ke.name)??ke.name.toUpperCase();D.set(Pe,D.has(Pe)?null:ke)}),!mn&&(ha.push(...u.map(ke=>{const Pe=On(ke.name),tt=Pe?D.get(Pe):void 0;return{id:crypto.randomUUID(),file:ke,matchedFloorId:tt?.id??null,error:ke.type&&!ke.type.startsWith("image/")?"文件不是图片，请移除后选择楼层图":void 0}})),Ot="",un=!0,W())}e.querySelector("[data-batch-upload-floors]")?.addEventListener("change",r=>{const u=r.currentTarget;qt(u.dataset.batchUploadFloors??"",Array.from(u.files??[]))});const Dt=e.querySelector("[data-batch-dropzone]");Dt&&i.scope.canEditDeployment&&d.spatial&&(Dt.addEventListener("dragover",r=>{r.preventDefault(),oo||(oo=!0,Dt.style.borderColor="var(--pacom-accent-solid)",Dt.style.background="var(--pacom-accent-soft)")}),Dt.addEventListener("dragleave",()=>{oo=!1,Dt.style.borderColor="",Dt.style.background=""}),Dt.addEventListener("drop",r=>{r.preventDefault(),oo=!1;const u=Array.from(r.dataTransfer?.files??[]);qt(Dt.dataset.batchDropzone??"",u)})),e.querySelectorAll("[data-batch-override-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=ha.find(I=>I.id===r.dataset.batchOverrideFloor);u&&(u.matchedFloorId=r.value||null,W())})}),e.querySelector("[data-cancel-batch-upload]")?.addEventListener("click",()=>{ha=[],W()}),e.querySelectorAll("[data-remove-batch-file]").forEach(r=>{r.onclick=()=>{mn||(ha=ha.filter(u=>u.id!==r.dataset.removeBatchFile),W())}}),e.querySelector("[data-confirm-batch-upload]")?.addEventListener("click",async()=>{if(mn||!i.scope.canEditDeployment||!t.upsertFloor)return;const r=xa(he);if(!Gl(ha,r).ready){Ot="请逐张选择不同的目标楼层，或移除不需要的文件。",W();return}const u=[...ha];mn=!0,Ot="",W();for(const I of u){const D=r.find(ke=>ke.id===I.matchedFloorId);try{if(!i.scope.allowedFloorIds.includes(D.id))throw new Error("当前账号无法更换该楼层图纸");const ke=await rs(I.file,1800,.84);await t.upsertFloor({id:D.id,buildingId:D.buildingId,kind:D.kind,level:D.level,name:D.name,areaSqm:D.areaSqm,expectedPlanVersion:D.plan?.planVersion??0,planImageUrl:ke}),ha=ha.filter(Pe=>Pe.id!==I.id),so.push(`${I.file.name} → ${D.name}`),ma?.floorId===D.id&&(ma=null)}catch(ke){I.error=ca(ke)}}mn=!1,ha.length?Ot="以下文件未导入。成功文件已单独记录，重试只处理剩余文件。":(St=`已导入 ${so.length} 张底图：${so.join("、")}。`,vt()),await Zt(),un||Ai()}),e.querySelectorAll("[data-apply-zone-tpl]").forEach(r=>{r.addEventListener("click",async()=>{const u=fr.find(D=>D.key===r.dataset.applyZoneTpl),I=R.floors.find(D=>D.id===r.dataset.tplFloor);if(!(!u||!I))try{for(const D of u.items)await t.upsertZone?.({floorId:I.id,name:`${I.name} ${D.suffix}`,category:D.category});St=`已按「${u.label}」模板为 ${I.name} 创建 ${u.items.length} 个功能区。`,await Zt()}catch(D){kt(D),W()}})}),e.querySelector("[data-attach-doc]")?.addEventListener("change",async r=>{const u=r.currentTarget,I=u.dataset.attachDoc,D=u.files?.[0],ke=R.floors.find(tt=>tt.id===I);if(!I||!D||!ke||!t.attachFloorDoc)return;const Pe=D.size>=1024*1024?`${(D.size/(1024*1024)).toFixed(1)} MB`:`${Math.max(1,Math.round(D.size/1024))} KB`;try{if(!D.size||D.size>4*1024*1024)throw new Error("请选择非空且不超过 4 MB 的工程资料。");kr(D.name,D.type);const tt=await gr(D);if(_t||He!==I)return;await t.attachFloorDoc({floorId:I,name:D.name,category:dd(D.name),boundScope:`${ke.name} ｜ 工程资料`,planVersion:ke.plan?.planVersion,updatedAt:new Date().toISOString().slice(0,10),size:Pe,fileUrl:tt,mimeType:D.type||void 0}),St=`已为 ${ke.name} 关联文档「${D.name}」。`,await Et(),W()}catch(tt){kt(tt),W()}}),e.querySelectorAll("[data-doc-category]").forEach(r=>{r.addEventListener("change",async()=>{const u=r.dataset.docCategory;if(!(!u||!t.updateFloorDocCategory))try{await t.updateFloorDocCategory(u,r.value),St=`已更新资料分类为「${r.value}」。`,await Et(),W()}catch(I){kt(I),W()}})}),e.querySelectorAll("[data-del-doc]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delDoc,I=le.find(D=>D.id===u);!u||!I||(vt(),oa={title:`移除工程资料「${I.name}」`,body:"移除后将不再在此楼层的工程资料列表中显示，确认移除吗？",confirmLabel:"确认移除",danger:!0,action:{kind:"delete_doc",docId:u}},W())})}),e.querySelectorAll("[data-preview-doc]").forEach(r=>{r.addEventListener("click",async()=>{const u=le.find(D=>D.id===r.dataset.previewDoc);if(!u)return;const I=ee;try{const D=await Ir(t,u);if(_t||I!==ee||He!==u.floorId||!le.some(ke=>ke.id===u.id))return;D.type.startsWith("image/")&&!u.name.toLowerCase().endsWith(".dwg")?Ba={title:u.name,imageUrl:D.url}:(jr(u.name,D.blob),St="已下载工程附件「"+u.name+"」。")}catch(D){if(_t||I!==ee)return;kt(D)}W()})}),e.querySelector("[data-add-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget.dataset.addZone,I=new FormData(r.currentTarget),D=String(I.get("zoneName")??"").trim(),ke=String(I.get("zoneCat")??"office");if(D)try{await t.upsertZone?.({floorId:u,name:D,category:ke}),St=`已添加功能区「${D}」。`,await Zt()}catch(Pe){kt(Pe),W()}}),e.querySelectorAll("[data-zone-list-draw]").forEach(r=>{r.addEventListener("click",()=>{const u=R.floors.find(D=>D.id===He),I=R.zones.find(D=>D.id===r.dataset.zoneListDraw&&D.floorId===He);!u||!I||!Ps(u).canWrite(I.id)||(c.open(u,I),W(),e.querySelector("[data-zone-name], [data-zone-reload]")?.focus())})}),e.querySelectorAll("[data-edit-zone]").forEach(r=>{r.addEventListener("click",()=>{Vt=r.dataset.editZone??null,W()})}),e.querySelector("[data-cancel-edit-zone]")?.addEventListener("click",()=>{Vt=null,W()}),e.querySelector("[data-save-edit-zone]")?.addEventListener("submit",async r=>{r.preventDefault();const u=r.currentTarget,I=new FormData(u),D=String(I.get("zName")??"").trim(),ke=String(I.get("zCat")??"office");if(D)try{await t.upsertZone?.({id:u.dataset.saveEditZone,floorId:u.dataset.zoneFloor,name:D,category:ke,expectedRevision:R.zones.find(Pe=>Pe.id===u.dataset.saveEditZone)?.revision??0}),Vt=null,St=`已更新功能区「${D}」。`,await Zt()}catch(Pe){kt(Pe),W()}}),e.querySelectorAll("[data-del-zone]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delZone,I=R.zones.find(D=>D.id===u);I&&Ti(I)})}),e.querySelectorAll("[data-open-copy-zones]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.openCopyZones??null;vt(),lo=u,za=new Set,W()})}),e.querySelectorAll("[data-copy-preset]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.copyPreset,I=xa(he).filter(D=>D.id!==lo);u==="empty"?za=new Set(I.filter(D=>D.kind==="above"&&R.zones.filter(ke=>ke.floorId===D.id).length===0).map(D=>D.id)):u==="above"?za=new Set(I.filter(D=>D.kind==="above").map(D=>D.id)):za.clear(),W()})}),e.querySelectorAll("[data-copy-target-floor]").forEach(r=>{r.addEventListener("change",()=>{const u=r.dataset.copyTargetFloor;u&&(r.checked?za.add(u):za.delete(u),W())})}),e.querySelector("[data-confirm-copy-zones]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.confirmCopyZones,I=Array.from(za);if(!(!u||I.length===0))try{const D=await t.copyZonesToFloors?.(u,I)??0;vt(),za.clear(),St=`已将当前层功能区复用至 ${I.length} 个目标楼层（共新增 ${D} 个功能区）。`,await Zt()}catch(D){kt(D),W()}}),e.querySelectorAll("[data-scrubber-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.scrubberFloor;u&&(ka(u),await Et(),W(),e.querySelector("[data-rail-pick][aria-pressed=true]")?.focus({preventScroll:!0}))})}),e.querySelector("[data-compact-search]")?.addEventListener("click",()=>{ua=!0,W(),e.querySelector("[data-dep-canvas-search]")?.focus()});const Xt=e.querySelector("[data-dep-canvas-search]");Xt?.addEventListener("focus",()=>{ua||(ua=!0,W(),e.querySelector("[data-dep-canvas-search]")?.focus())}),Va(Xt,r=>{Ca=r.currentTarget.value,ua=!0,W();const u=e.querySelector("[data-dep-canvas-search]");u&&(u.focus(),u.setSelectionRange(Ca.length,Ca.length))}),e.querySelector("[data-toggle-hud-pool]")?.addEventListener("click",()=>{ua=!ua,W()}),e.querySelector("[data-close-hud-pool]")?.addEventListener("click",()=>{ua=!1,W();const r=e.querySelector("[data-compact-search]");(r?.getClientRects().length?r:e.querySelector("[data-toggle-hud-pool]"))?.focus()}),e.querySelectorAll("[data-dev-filter]").forEach(r=>{r.addEventListener("click",()=>{At=r.dataset.devFilter??"all",W()})}),e.querySelectorAll("[data-brush]").forEach(r=>{r.addEventListener("click",()=>{Pa=r.dataset.brush??"device",W()})}),e.querySelectorAll("[data-dep-zoom]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.depZoom;u==="in"?te=Math.min(2.6,Number((te+.2).toFixed(2))):u==="out"?te=Math.max(.6,Number((te-.2).toFixed(2))):(te=1,h=0,E=0),Ho()})});const Gt=e.querySelector('[data-role="dep-stage"]');if(Gt&&!oe){let r=!1,u=0,I=0,D=0,ke=0;Gt.addEventListener("pointerdown",tt=>{tt.target?.closest("button, input, select, .pacom-hud-search-wrap, .dep-canvas-mode-pill, .dep-canvas-toast")||(r=!0,u=tt.clientX,I=tt.clientY,D=h,ke=E,Gt.classList.add("is-panning"),Gt.setPointerCapture?.(tt.pointerId))}),Gt.addEventListener("pointermove",tt=>{r&&(h=D+(tt.clientX-u),E=ke+(tt.clientY-I),Ho())});const Pe=()=>{r&&(r=!1,Gt.classList.remove("is-panning"))};Gt.addEventListener("pointerup",Pe),Gt.addEventListener("pointercancel",Pe),Gt.addEventListener("wheel",tt=>{tt.preventDefault();const xt=tt.deltaY<0?.12:-.12;te=Math.max(.6,Math.min(2.6,Number((te+xt).toFixed(2)))),Ho()},{passive:!1}),Gt.addEventListener("dblclick",tt=>{tt.target?.closest("button")||(te=1,h=0,E=0,Ho())})}e.querySelectorAll("[data-drag-pin]").forEach(r=>{r.addEventListener("pointerdown",u=>{if(u.button!==0||oe||Pa!=="device"||!i.scope.canEditDeployment)return;const I=e.querySelector('[data-role="deploy-plan"]');if(!I)return;const D=r.dataset.dragPin,ke=r.style.left,Pe=r.style.top,tt=u.clientX,xt=u.clientY;let Tt=!1,Wt=.5,Lt=.5;const da=ya=>{const $n=Math.hypot(ya.clientX-tt,ya.clientY-xt);if(!Tt&&$n<5)return;Tt=!0,r.classList.add("is-dragging");const zn=I.getBoundingClientRect();Wt=Math.max(.02,Math.min(.98,(ya.clientX-zn.left)/zn.width)),Lt=Math.max(.02,Math.min(.98,(ya.clientY-zn.top)/zn.height)),r.style.left=`${(Wt*100).toFixed(2)}%`,r.style.top=`${(Lt*100).toFixed(2)}%`},Rn=()=>{To=void 0,window.removeEventListener("pointermove",da),window.removeEventListener("pointerup",Zi),window.removeEventListener("pointercancel",la),r.classList.remove("is-dragging")},la=()=>{Rn(),r.style.left=ke,r.style.top=Pe};To=la;const Zi=async()=>{if(Rn(),_t||!Tt)return;ze=!0,window.setTimeout(()=>{ze=!1},120);const ya=z.find($n=>$n.id===D);if(ya){if(ya.planPoint&&Math.abs(ya.planPoint.x-Wt)<.001&&Math.abs(ya.planPoint.y-Lt)<.001){r.style.left=ke,r.style.top=Pe;return}try{const $n=R.floors.find(zn=>zn.id===He)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:ya.id,floorId:He,planVersion:$n,x:Wt,y:Lt,expectedVersion:ya.version}),ea(`已拖拽微调「${ya.name}」坐标（硬件绑定与物理复核保持不变）。`),await Et(),W()}catch($n){r.style.left=ke,r.style.top=Pe,kt($n),W()}}};window.addEventListener("pointermove",da),window.addEventListener("pointerup",Zi),window.addEventListener("pointercancel",la)})}),Va(e.querySelector("[data-list-search]"),r=>{Ue=r.currentTarget.value,W();const u=e.querySelector("[data-list-search]");u&&(u.focus(),u.setSelectionRange(Ue.length,Ue.length))}),e.querySelector("[data-list-filter]")?.addEventListener("change",r=>{Ye=r.currentTarget.value??"all",W()}),e.querySelector("[data-list-cat-filter]")?.addEventListener("change",r=>{it=r.currentTarget.value??"all",W()}),e.querySelector("[data-clear-list-filter]")?.addEventListener("click",()=>{Ue="",Ye="all",it="all",W()}),e.querySelectorAll("[data-refresh-dep]").forEach(r=>{r.addEventListener("click",async()=>{await Zt(),e.querySelector("[data-refresh-dep]")?.focus({preventScroll:!0})})}),e.querySelector("[data-create-dev]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.createDeploymentDevice)return;const u=new FormData(r.currentTarget),I=String(u.get("devName")??"").trim(),D=String(u.get("devPreset")??"sensor"),ke=String(u.get("devZone")??"")||null,Pe=vi.find(tt=>tt.key===D)??vi[0];if(!(!I||!He))try{const tt=await t.createDeploymentDevice({projectId:Ae,buildingId:he,floorId:He,logicalZoneId:ke,name:I,category:Pe.category,defaultProxy:Pe.defaultProxy,defaultRelay:Pe.defaultRelay});vt(),gt=tt.id,Bt=!0,na="binding",ie=!1;const xt=!!R.floors.find(Tt=>Tt.id===He)?.plan;oe=f==="device_marking"&&xt,!xt&&f==="device_marking"&&(ua=!0),ea(oe?`已新增「${I}」（待入网 ｜ 未标记），请点击平面图落点。`:`已新增「${I}」（待入网 ｜ 未标记，${Pe.hint}）。`),await Et(),fa(z.find(Tt=>Tt.id===tt.id)),W()}catch(tt){Ot=ca(tt),W()}}),e.querySelectorAll("[data-pick-dev]").forEach(r=>{r.addEventListener("click",u=>{if(u.stopPropagation(),ze)return;gt=r.dataset.pickDev??null,Bt=!0,na="binding",ie=!1;const I=z.find(D=>D.id===gt);fa(I),W()})}),e.querySelectorAll("[data-open-dev-drawer]").forEach(r=>{r.addEventListener("click",u=>{if(u.target?.closest("button"))return;gt=r.dataset.openDevDrawer??null,Bt=!0,na="binding",ie=!1;const I=z.find(D=>D.id===gt);fa(I),W()})}),e.querySelectorAll("[data-open-dev-params]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation(),zs="more",gt=r.dataset.openDevParams??null,Bt=!0,na="params",ie=!1;const I=z.find(D=>D.id===gt);fa(I),W()})}),e.querySelectorAll("[data-quick-verify-dev]").forEach(r=>{r.addEventListener("click",async u=>{u.stopPropagation();const I=z.find(D=>D.id===r.dataset.quickVerifyDev);if(!(!I||!I.hardwareBinding))try{await t.updateDeviceHardwareBinding({deviceId:I.id,gatewayId:I.hardwareBinding.gatewayId,protocol:I.hardwareBinding.protocol,networkAddress:I.hardwareBinding.networkAddress,portOrChannel:I.hardwareBinding.portOrChannel,modbusUnitId:I.hardwareBinding.modbusUnitId,physicalInstalled:!0,expectedVersion:I.version}),St=`已完成「${I.name}」现场物理安装一键复核。`,await Et(),gt===I.id&&fa(z.find(D=>D.id===I.id)),W()}catch(D){kt(D),W()}})}),e.querySelectorAll("[data-toggle-edit-dev-meta]").forEach(r=>{r.addEventListener("click",()=>{ie=!ie,W()})}),e.querySelector("[data-save-dev-meta]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.updateDeploymentDevice)return;const u=r.currentTarget,I=u.dataset.saveDevMeta,D=new FormData(u),ke=String(D.get("editDevName")??"").trim(),Pe=String(D.get("editDevZone")??"")||null;if(ke)try{await t.updateDeploymentDevice(I,{name:ke,logicalZoneId:Pe}),ie=!1,St=`已更新设备基础信息「${ke}」。`,await Et(),W()}catch(tt){kt(tt),W()}}),e.querySelector("[data-del-dev]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.delDev,I=z.find(D=>D.id===u);!u||!I||(vt(),oa={title:`删除设备「${I.name}」`,body:"将同步移除该设备的平面坐标、硬件绑定、关联灯点及分组成员引用，此操作不可撤销。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_device",deviceId:u}},W())}),e.querySelector("[data-open-plan-swap-review]")?.addEventListener("click",r=>{const u=r.currentTarget.dataset.openPlanSwapReview??He;vt(),Ro=u,W()}),e.querySelector("[data-clear-plan-alert]")?.addEventListener("click",async r=>{const u=r.currentTarget.dataset.clearPlanAlert;if(!(!u||!t.clearPlanChangeAlert))try{const I=B[u];if(!I||u!==He)return;await t.clearPlanChangeAlert(u,{expectedPlanVersion:I.currentVersion,devices:z.filter(D=>D.floorId===u&&D.planPoint).map(D=>({deviceId:D.id,version:D.version})),lightMarkers:O.filter(D=>D.floorId===u).map(({id:D,x:ke,y:Pe})=>({id:D,x:ke,y:Pe}))}),await Et(),delete B[u],vt(),ea("已确认换图后的设备点位无误，请前往「交付验收」重新执行全层自检后方可冻结新版本。"),W()}catch(I){kt(I),W()}}),e.querySelectorAll("[data-drawer-tab]").forEach(r=>{r.addEventListener("click",()=>{na=r.dataset.drawerTab??"binding",W()})}),e.querySelector("[data-close-sel]")?.addEventListener("click",Oi),e.querySelectorAll("[data-toggle-place]").forEach(r=>{r.addEventListener("click",()=>{f!=="device_marking"?(f="device_marking",oe=!0):oe=!oe,W()})}),e.querySelectorAll("[data-binding-field]").forEach(r=>{const u=()=>{const I=z.find(ke=>ke.id===gt);if(!I||((!Z||Z.deviceId!==I.id)&&fa(I),!Z))return;const D=r.dataset.bindingField;if(D==="protocol"?Z.protocol=r.value:D==="gatewayId"?Z.gatewayId=r.value:D==="networkAddress"?Z.networkAddress=r.value:D==="portOrChannel"?Z.portOrChannel=r.value:D==="modbusUnitId"&&(Z.modbusUnitId=r.value),D==="protocol"){const ke=e.querySelector("[data-modbus-unit]");ke&&(ke.hidden=!r.value.startsWith("modbus_"))}$e.set(I.id,{draft:{...Z},version:$e.get(I.id)?.version??I.version})};r.addEventListener("input",u),r.addEventListener("change",u)}),e.querySelector("[data-toggle-phys]")?.addEventListener("click",()=>{const r=z.find(u=>u.id===gt);r&&((!Z||Z.deviceId!==r.id)&&fa(r),Z&&(Z.physicalInstalled=!Z.physicalInstalled,$e.set(r.id,{draft:{...Z},version:$e.get(r.id)?.version??r.version})),W())}),e.querySelectorAll("[data-ping-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const I=z.find(D=>D.id===r.dataset.pingDev);I&&Tn("identify",I.id,[I.id],I.floorId)})}),e.querySelector("[data-add-light-marker]")?.addEventListener("click",async r=>{if(!t.addLightMarker)return;const u=r.currentTarget.dataset.addLightMarker,I=O.filter(D=>D.deviceId===u).length+1;try{await t.addLightMarker({deviceId:u,floorId:He,channel:`回路 ${I}`,label:`照明点位 ${I}`,x:Math.min(.86,.35+I*.1),y:.42}),Pa="light_marker",ea(`已新增「回路 ${I}」可视化灯点。`),await Et(),W()}catch(D){kt(D),W()}}),e.querySelectorAll("[data-del-light-marker]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.deleteLightMarker)return;const u=r.dataset.delLightMarker;if(u)try{await t.deleteLightMarker(u),await Et(),W()}catch(I){kt(I),W()}})}),e.querySelectorAll("[data-toggle-mesh-role]").forEach(r=>{r.addEventListener("click",async()=>{if(!t.updateMeshRole)return;const u=r.dataset.meshDev,I=r.dataset.toggleMeshRole,D=V[u]??{proxy:!1,relay:!1,meshUuid:vr(He)};try{await t.updateMeshRole(u,He,{[I]:!D[I]}),ma?.floorId===He&&(ma=null),ea(`已更新节点 ${I.toUpperCase()} 状态，请前往「设备网络」重新同步边缘。`),await Et(),W()}catch(ke){kt(ke),W()}})}),e.querySelector('[data-role="deploy-plan"]')?.addEventListener("click",async r=>{if(ze)return;const u=z.find(Pe=>Pe.id===gt),I=r.currentTarget.getBoundingClientRect(),D=Math.max(.02,Math.min(.98,(r.clientX-I.left)/I.width)),ke=Math.max(.02,Math.min(.98,(r.clientY-I.top)/I.height));if(oe&&u){try{const Pe=R.floors.find(tt=>tt.id===He)?.plan?.planVersion??1;await t.updateDevicePlanPoint({deviceId:u.id,floorId:He,planVersion:Pe,x:D,y:ke,expectedVersion:u.version}),oe=!1,ea(`已更新「${u.name}」图上坐标（硬件绑定与物理复核保持不变）。`),await Et(),W()}catch(Pe){kt(Pe),W()}return}if(Pa==="light_marker"&&u?.category==="lighting"&&i.scope.canEditDeployment&&t.addLightMarker){const Pe=O.filter(tt=>tt.deviceId===u.id).length+1;try{await t.addLightMarker({deviceId:u.id,floorId:He,channel:`回路 ${Pe}`,label:`灯点 ${Pe}`,x:Number(D.toFixed(4)),y:Number(ke.toFixed(4))}),ea(`已为「${u.name}」布置「回路 ${Pe}」可视化灯点。`),await Et(),W()}catch(tt){kt(tt),W()}}}),e.querySelector("[data-discard-binding]")?.addEventListener("click",async()=>{const r=gt;r&&($e.delete(r),await Et(),fa(z.find(u=>u.id===r)),W(),e.querySelector('[data-binding-field="networkAddress"]')?.focus())}),e.querySelector('[data-role="binding-form"]')?.addEventListener("submit",async r=>{r.preventDefault();const u=z.find(tt=>tt.id===gt);if(!u)return;const I=new FormData(r.currentTarget),D=String(I.get("gatewayId")??"").trim(),ke=String(I.get("networkAddress")??"").trim(),Pe=String(I.get("portOrChannel")??"").trim();if(u.category!=="gateway"&&!D){sa="请先为本层登记并选择所属上游网关，再保存硬件绑定。",W();return}if(!ke){sa="请填写设备网络地址或通信主题后再保存硬件绑定。",W();return}try{await t.updateDeviceHardwareBinding({deviceId:u.id,gatewayId:u.category==="gateway"?u.id:D,protocol:String(I.get("protocol")),networkAddress:ke,portOrChannel:Pe,modbusUnitId:String(I.get("protocol")).startsWith("modbus_")&&I.get("modbusUnitId")?Number(I.get("modbusUnitId")):void 0,physicalInstalled:Z?.deviceId===u.id?Z.physicalInstalled:u.physicalInstalled,expectedVersion:$e.get(u.id)?.version??u.version}),$e.delete(u.id),sa="",ma?.floorId===He&&(ma=null),ea(`已保存「${u.name}」硬件绑定与物理复核状态。`),await Et(),gt===u.id&&fa(z.find(tt=>tt.id===u.id)),W()}catch(tt){kt(tt),W()}}),e.querySelector("[data-retry-device-params]")?.addEventListener("click",async()=>{await Et(),W()});const ga=e.querySelector("[data-save-dev-params]");if(ga){const r=ga.dataset.saveDevParams,u=z.find(ke=>ke.id===r),I=A.get(r),D=ga.querySelector("[type=submit]");if(u&&I?.state==="loaded"&&i.scope.canEditDeployment&&t.saveDeviceParams){const ke=t.saveDeviceParams.bind(t);ga.addEventListener("input",()=>{D.disabled=be.has(r)||!wl(ga,u,I.values)}),ga.addEventListener("submit",async Pe=>{Pe.preventDefault();const tt=wl(ga,u,I.values);if(!(!tt||be.has(r)||!i.scope.canEditDeployment||He!==u.floorId||A.get(r)!==I)){D.disabled=!0,be.add(r);try{if(await ke(r,u.floorId,tt,I.signature),_t||He!==u.floorId)return;ma?.floorId===u.floorId&&(ma=null),ea("已保存设备自治参数，请重新同步边缘配置并执行全层自检。"),await Et()}catch(xt){!_t&&He===u.floorId&&(A.set(r,{state:"error",message:"参数未确认保存，请重新读取。"+ca(xt)}),kt(xt))}finally{be.delete(r),!_t&&He===u.floorId&&W()}}})}}e.querySelector("[data-ftt-test]")?.addEventListener("click",()=>{const r=z.find(u=>u.id===gt);r&&Fi(r)}),e.querySelectorAll("[data-ftt-dev]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const I=z.find(D=>D.id===r.dataset.fttDev);I&&Fi(I)})}),e.querySelectorAll("[data-batch-ftt]").forEach(r=>{r.addEventListener("click",()=>void _i(He))}),e.querySelectorAll("[data-floor-ftt]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.floorFtt;u&&_i(u)})}),e.querySelector("[data-dismiss-ftt]")?.addEventListener("click",()=>{ma=null,W()}),e.querySelectorAll("[data-export-inv]").forEach(r=>{r.addEventListener("click",()=>Pr())}),e.querySelector("[data-group-select-ls]")?.addEventListener("click",()=>{if(!Yt)return;const r=z.filter(I=>rn(I)&&(I.category==="lighting"||I.category==="sensor")).map(I=>I.id),u=new Set([...Yt.draftMemberIds,...r]);Yt.draftMemberIds=Array.from(u),Ot="",W()}),e.querySelector("[data-save-group]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertDeviceGroup)return;const u=r.currentTarget,I=u.dataset.saveGroup||void 0,D=new FormData(u),ke=String(D.get("gName")??"").trim(),Pe=D.get("gTrack")??"mesh_auto",tt=String(D.get("gType")??"灯光联动组"),xt=Array.from(new Set(D.getAll("gMemberIds").map(Wt=>String(Wt)).filter(Boolean)));if(!ke)return;const Tt=xt.map(Wt=>z.find(Lt=>Lt.id===Wt)).filter(Wt=>!!(Wt&&Wt.category!=="gateway"));if(Pe==="mesh_auto"&&tt.includes("灯")&&!Tt.some(Wt=>Wt.category==="lighting")){Ot="端侧灯光联动组至少需勾选 1 台照明执行设备（驱动器 / 开关面板），不可创建仅含网关或传感器的空壳组；可点击上方「一键勾选本层照明与传感」。",W();return}if(Tt.length===0){Ot="请至少选择 1 台受控末端或传感器设备，不可创建空壳分组。",W();return}try{await t.upsertDeviceGroup({id:I,track:Pe,groupType:tt,name:ke,floorId:He,includesAdapter:Pe==="mesh_auto",deviceIds:xt}),vt(),ea(`${I?"已更新":"已新建"}${Pe==="mesh_auto"?"端侧蓝牙 Mesh 自治组":"云端业务分组"}「${ke}」（${xt.length} 台成员）。`),await Et(),W()}catch(Wt){Ot=ca(Wt),W()}}),e.querySelectorAll("[data-del-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delGroup,I=fe.find(D=>D.id===u);!u||!I||(vt(),oa={title:`删除设备分组「${I.name}」`,body:"删除分组不会移除成员设备，但会解除该群组的批量联动配置。确认删除吗？",confirmLabel:"确认删除",danger:!0,action:{kind:"delete_group",groupId:u}},W())})}),e.querySelectorAll("[data-test-group]").forEach(r=>{r.addEventListener("click",()=>{const u=fe.find(D=>D.id===r.dataset.testGroup);if(!u)return;const I=z.filter(D=>u.deviceIds.includes(D.id)&&D.category!=="gateway");I.length&&Tn("group_test",u.id,I.map(D=>D.id),He)})}),e.querySelector("[data-run-mesh-check]")?.addEventListener("click",()=>Tr()),e.querySelector("[data-clear-mesh-findings]")?.addEventListener("click",()=>{ot=[],W()}),e.querySelector("[data-sync-edge]")?.addEventListener("click",async()=>{if(!t.syncEdgeGateway||!He){kt("当前未选中可同步的楼层或后端同步接口未就绪。"),W();return}const r=He;if(!i.scope.canEditDeployment||!en(R,i.scope,r)||K.has(r))return;const u=C[r]??me;K.add(r),W();try{const I=await t.syncEdgeGateway(r);if(_t)return;C[r]=I;const D=u.dirty||I.version!==u.version;D&&(delete q[r],ma?.floorId===r&&(ma=null)),He===r&&(me=I,f==="device_network"&&ea(D?`已同步边缘基线 v${I.version}，请重新执行全层自检。`:`本层已是最新边缘基线 v${I.version}。`))}catch(I){!_t&&He===r&&kt(I,{label:"前往设备标记绑定网关 →",nav:"device_marking"})}finally{K.delete(r),!_t&&He===r&&W()}}),e.querySelectorAll("[data-topo-mode]").forEach(r=>{r.addEventListener("click",()=>{yt=r.dataset.topoMode??"mesh",W()})}),e.querySelectorAll("[data-inventory-view]").forEach(r=>{r.onclick=()=>{U=r.dataset.inventoryView==="topology"?"topology":"list",W(),e.querySelector(`[data-inventory-view="${U}"]`)?.focus()}});const Aa=e.querySelector("[data-group-search]");Va(Aa,r=>{de=r.currentTarget.value,W(),e.querySelector("[data-group-search]")?.focus()}),e.querySelectorAll("[data-select-group]").forEach(r=>{r.onclick=()=>{ue=r.dataset.selectGroup??null,W(),e.querySelector(`[data-select-group="${CSS.escape(ue??"")}"]`)?.focus()}}),e.querySelectorAll("[data-view-binding]").forEach(r=>{r.onclick=()=>{zs="binding",gt=r.dataset.viewBinding??null,Bt=!0,na="binding",fa(z.find(u=>u.id===gt)),W()}});async function Zo(r,u){const I=[...Q.values()].flat().find(Pe=>Pe.id===r);if(!I||!i.scope.allowedFloorIds.includes(I.floorId))return;const D=w,ke=f;f=u,ka(I.floorId),await Et(),!(He!==I.floorId||!z.some(Pe=>Pe.id===r))&&(gt=r,Bt=!0,na="binding",Kt={nav:ke,label:Bn[ke].title,scope:D,deviceId:r},fa(I),W(),e.querySelector('[data-drawer-tab="binding"]')?.focus({preventScroll:!0}))}e.querySelectorAll("[data-open-scoped-device]").forEach(r=>{r.onclick=()=>{Zo(r.dataset.openScopedDevice,"device_list")}}),e.querySelectorAll("[data-topo-jump]").forEach(r=>{r.addEventListener("click",()=>{if(w.level!=="floor"){Zo(r.dataset.topoJump,"device_marking");return}gt=r.dataset.topoJump??null,Bt=!0,na="binding",ie=!1,Kt={nav:f,label:Bn[f].title},f="device_marking";const u=z.find(I=>I.id===gt);fa(u),W()})}),e.querySelector("[data-retry-connections]")?.addEventListener("click",async r=>{r.currentTarget.disabled=!0,await gn(),W(),(e.querySelector("[data-retry-connections]")??e.querySelector("[data-conn-status-filter]"))?.focus()}),e.querySelector("[data-inspect-connection]")?.addEventListener("click",r=>{$t=r.currentTarget.dataset.inspectConnection??null,Xe="attention",at="",W(),$t&&e.querySelector(`[data-select-topo-conn="${CSS.escape($t)}"],[data-expand-conn="${CSS.escape($t)}"]`)?.focus()}),e.querySelector("[data-toggle-conn-more]")?.addEventListener("click",r=>{r.stopPropagation(),Qt=!Qt,ht=null,W()}),e.querySelectorAll("[data-toggle-conn-row-menu]").forEach(r=>{r.addEventListener("click",u=>{u.stopPropagation();const I=r.dataset.toggleConnRowMenu??null;ht=ht===I?null:I,Qt=!1,W()})}),e.querySelectorAll("[data-select-topo-conn]").forEach(r=>{r.addEventListener("click",()=>{$t=r.dataset.selectTopoConn??null,W()})}),e.querySelectorAll("[data-conn-jump-dev]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.connJumpDev??null,I=r.dataset.connJumpFloor??"",D=w;I&&ka(I),gt=u,Bt=!0,na="binding",Kt={nav:"connections",label:"系统接入",scope:D},f="device_list",await Et(),fa(z.find(ke=>ke.id===u)),W()})}),e.querySelector("[data-req-restart-edge]")?.addEventListener("click",()=>{Qt=!1,vt(),oa={title:"确认重启边缘服务",body:"重启将导致当前项目边缘网关通信短暂中断约 5 秒，正在进行的实时采集将自动重连。确认执行重启吗？",confirmLabel:"确认重启",danger:!0,action:{kind:"restart_edge",projectId:Ae}},W()}),e.querySelectorAll("[data-conn-view]").forEach(r=>{r.addEventListener("click",()=>{ve=r.dataset.connView??"list",W()})}),Va(e.querySelector("[data-conn-search]"),r=>{at=r.currentTarget.value,W();const u=e.querySelector("[data-conn-search]");u&&(u.focus(),u.setSelectionRange(at.length,at.length))}),e.querySelector("[data-conn-status-filter]")?.addEventListener("change",r=>{Xe=r.currentTarget.value??"all",W()}),e.querySelector("[data-conn-project]")?.addEventListener("change",r=>{const u=r.currentTarget.value,I=e.querySelector("[data-save-conn]"),D=new FormData(I);Fn={projectId:u,buildingId:"",floorId:"",name:String(D.get("cName")??""),protocol:String(D.get("cProto")??"bacnet_ip"),endpoint:String(D.get("cEndpoint")??"")},W(),e.querySelector("[data-conn-project]")?.focus()}),e.querySelector("[data-conn-bld-select]")?.addEventListener("change",r=>{const u=r.currentTarget.value,I=e.querySelector('[data-save-conn] select[name="cFloor"]');if(!I)return;if(!u){I.disabled=!0,I.innerHTML='<option value="">全项目不限楼层</option>';return}I.disabled=!1;const D=xa(u);I.innerHTML=`<option value="">整栋 / 不限楼层</option>${D.map(ke=>`<option value="${o(ke.id)}">${o(ke.name)}</option>`).join("")}`}),e.querySelector("[data-save-conn]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.upsertConnection)return;const u=r.currentTarget,I=u.dataset.saveConn||void 0,D=new FormData(u),ke=String(D.get("cName")??"").trim(),Pe=String(D.get("cProto")??"bacnet_ip"),tt=String(D.get("cEndpoint")??"").trim(),xt=String(D.get("cBuilding")??"").trim(),Tt=String(D.get("cFloor")??"").trim(),Wt=Re.find(Lt=>Lt.id===I)?.projectId??String(D.get("cProject")??Fn?.projectId??"");if(Fn={projectId:Wt,name:ke,buildingId:xt,floorId:Tt,protocol:Pe,endpoint:tt},!ke||!tt||!R.projects.some(Lt=>Lt.id===Wt)||xt&&!R.buildings.some(Lt=>Lt.id===xt&&Lt.projectId===Wt)||Tt&&!R.floors.some(Lt=>Lt.id===Tt&&Lt.buildingId===xt)){Ot="请选择有效的项目和服务范围。",W();return}try{const Lt=await t.upsertConnection({id:I,projectId:Wt,buildingId:xt,floorId:Tt,name:ke,protocol:Pe,endpoint:tt});vt(),sa="";const da=Wn([Lt],w,i.scope).length>0;if(St=`已保存通道「${ke}」。${ls[Lt.status]?.label??""}`,da)at="",Xe="all",$t=Lt.id;else{const Rn=[R.projects.find(la=>la.id===Lt.projectId)?.name,R.buildings.find(la=>la.id===Lt.buildingId)?.name,R.floors.find(la=>la.id===Lt.floorId)?.name].filter(Boolean).join(" / ");St+=` · 归属 ${Rn}，超出当前查看范围。`}await gn(),W(),da&&e.querySelector(`[data-expand-conn="${CSS.escape(Lt.id)}"],[data-select-topo-conn="${CSS.escape(Lt.id)}"]`)?.focus()}catch(Lt){Ot=ca(Lt),W(),e.querySelector('[data-save-conn] input[name="cEndpoint"]')?.focus()}}),e.querySelectorAll("[data-del-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.delConn,I=Re.find(D=>D.id===u);!u||!I||(vt(),ht=null,oa={title:`删除接入通道「${I.name}」`,body:`删除后将停止对端点 ${I.endpoint} 的数据采集与控制下发，此操作不可撤销。确认删除吗？`,confirmLabel:"确认删除",danger:!0,action:{kind:"delete_connection",connectionId:u}},W())})}),e.querySelectorAll("[data-expand-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.expandConn??null;$t=$t===u?null:u,W()})}),e.querySelectorAll("[data-ping-conn]").forEach(r=>{r.addEventListener("click",()=>{const u=Re.find(I=>I.id===r.dataset.pingConn);u&&Tn("connection_probe",u.id,[],u.floorId||void 0)})}),e.querySelectorAll("[data-copy-endpoint]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.endpointVal??"",I=r.dataset.copyEndpoint??null;ht=null;try{await navigator.clipboard.writeText(u),Ht=I,St=`已复制接入端点：${u}`,W(),window.setTimeout(()=>{Ht=null,W()},1600)}catch{}})}),e.querySelectorAll("[data-acc-filter]").forEach(r=>{r.addEventListener("click",()=>{qi=r.dataset.accFilter??"all",W()})}),e.querySelectorAll("[data-toggle-defer-floor]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.toggleDeferFloor,I=r.dataset.deferNext==="1";if(!(!u||!t.toggleFloorDeferred||!i.scope.canEditDeployment||!en(R,i.scope,u)||J.has(u))){J.add(u);try{const D=await t.toggleFloorDeferred(u,I);if(_t)return;if(D.includes(u)!==I)throw new Error("本期范围未确认，请重新读取。");if(I?pe.add(u):pe.delete(u),delete Ce[u],await qa(),_t)return;const ke=R.floors.find(Pe=>Pe.id===u)?.name??u;St=I?`已将「${ke}」标为本期不纳入（预留），不再计入缺项与同步分母。`:`已将「${ke}」恢复纳入本期交付范围。`,W()}catch(D){kt(D),W()}finally{J.delete(u)}}})});async function Os(r){const u={batch:r,meta:null};Ft=u,W();try{if(!en(R,i.scope,r.floorId))throw new Error("完整交付证据需要整层查看权限。");if(!t.getDeliverySnapshotMeta)throw new Error("交付证据接口尚未接入");const I=await t.getDeliverySnapshotMeta(r.id);if(I&&(I.batchId!==r.id||I.floorId!==r.floorId))throw new Error("返回的证据与当前批次或楼层不匹配");u.meta=I??{batchId:r.id,floorId:r.floorId,floorName:R.floors.find(D=>D.id===r.floorId)?.name??r.floorId,snapshotSource:"legacy_missing",planVersion:0,edgeSyncVersion:0,configSignature:"",fttPassedAt:null,devices:[]}}catch(I){u.error="交付证据读取失败。"+ca(I)}!_t&&Ft===u&&W()}e.querySelectorAll("[data-open-snapshot]").forEach(r=>{r.onclick=()=>{const u=Te.find(I=>I.id===r.dataset.openSnapshot&&i.scope.allowedFloorIds.includes(I.floorId));u&&(vt(),Os(u))}}),e.querySelector("[data-retry-snapshot]")?.addEventListener("click",()=>{Ft&&Os(Ft.batch)}),e.querySelector("[data-sign-off-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.signOffDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=r.currentTarget,I=u.dataset.signOffDelivery,D=new FormData(u),ke=String(D.get("signRecipient")??"").trim(),Pe=String(D.get("signNote")??"").trim();if(!ke){Ot="请填写接收方签收人姓名与部门后再确认签收。",W();return}if(_n.has(I))return;const tt=Ft;_n.add(I);try{const xt=Ft?.meta;if(!xt||xt.batchId!==I||!xt.configSignature||!Ft||!sn(va(),Ft.batch,xt).canSignOff)throw new Error("签收证据或授权已变化，请重新核对当前基线");const Tt=await t.signOffDeliveryBatch(I,ke,Pe,xt.configSignature);if(Tt.id!==I||Tt.floorId!==xt.floorId||Tt.versionTag!==tt?.batch.versionTag||Tt.status!=="delivered")throw new Error("尚未收到当前批次的签收确认。");if(await qa(),_t||Ft!==tt)return;Ot="",ea(`交付基线 ${Tt.versionTag} 已由「${ke}」正式签收交付（状态：已交付）。`),await Os(Tt)}catch(xt){!_t&&Ft===tt&&(Ot=ca(xt),W())}finally{_n.delete(I)}}),e.querySelector("[data-open-reject-form]")?.addEventListener("click",()=>{Dn=!Dn,Ot="",W(),Dn&&e.querySelector("[data-reject-reason-input]")?.focus()}),e.querySelector("[data-cancel-reject-form]")?.addEventListener("click",()=>{Dn=!1,po="",Ot="",W()}),e.querySelector("[data-reject-reason-input]")?.addEventListener("input",r=>{po=r.currentTarget.value}),e.querySelector("[data-confirm-reject-delivery]")?.addEventListener("submit",async r=>{if(r.preventDefault(),!t.rejectDeliveryBatch||!i.scope.canReceiveDelivery)return;const u=r.currentTarget,I=u.dataset.confirmRejectDelivery,D=String(new FormData(u).get("rejectReason")??"").trim();if(po=D,!D){Ot="请填写具体退回整改原因后再确认退回。",W(),e.querySelector("[data-reject-reason-input]")?.focus();return}if(_n.has(I))return;const ke=Ft;_n.add(I);try{if(!Ft?.meta||!sn(va(),Ft.batch,Ft.meta).canSignOff||Ft.batch.id!==I||Ft.batch.status!=="frozen")throw new Error("交付批次状态已变化，请重新打开快照后再退回");if(u.inert)return;u.inert=!0;const Pe=Ft.batch,tt=Ft.meta?.configSignature;if(!tt)throw new Error("缺少冻结版本，请刷新交付记录。");const xt=await t.rejectDeliveryBatch(I,D,tt);if(xt.id!==Pe.id||xt.floorId!==Pe.floorId||xt.projectId!==Pe.projectId||xt.versionTag!==Pe.versionTag||xt.status!=="draft")throw new Error("未收到当前批次的退回状态。");if(await qa(),_t||Ft!==ke)return;vt(),ea(`基线 ${xt.versionTag} 已退回整改（原因：${D}）。`),W()}catch(Pe){!_t&&Ft===ke&&(Ot=ca(Pe),W())}finally{_n.delete(I)}}),e.querySelector("[data-export-snapshot]")?.addEventListener("click",()=>{Ft?.meta&&zr(Ft.batch,Ft.meta)}),e.querySelectorAll("[data-progress-view]").forEach(r=>r.onclick=()=>{dn=r.dataset.progressView==="history"?"history":"checks",W(),e.querySelector(`[data-progress-view="${dn}"]`)?.focus({preventScroll:!0})}),e.querySelectorAll("[data-matrix-nav]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.matrixFloor,I=r.dataset.matrixNav??"device_marking",D=r.dataset.matrixOffline==="1",ke=w;vt(),f=I,u&&ka(u),Kt={nav:"acceptance",label:"配置进度",scope:ke,deviceId:r.dataset.matrixDevice,floorId:u},gt=r.dataset.matrixDevice||null,Bt=!!gt,gt&&(na="binding"),I==="project_config"&&(b=u?"floor":"overview"),I==="device_list"&&D&&(Ye="offline"),await Et(),W()})});const yn=e.querySelector("[data-confirm-freeze]");yn?.querySelector("[name=freezeNote]")?.addEventListener("input",r=>{Ls=r.currentTarget.value});async function Wi(r){const u=yn?.dataset.confirmFreeze;if(!yn||!u||!i.scope.canEditDeployment||!en(R,i.scope,u)||Po.has(u))return;const I=Es,D=()=>!_t&&I===Es&&fn&&u===co,ke=String(new FormData(yn).get("freezeNote")??"").trim();Po.add(u),yn.querySelectorAll("[type=submit],[data-submit-stage-snapshot]").forEach(Pe=>{Pe.disabled=!0});try{let Pe;if(r){if(!t.saveDeliveryStageSnapshot)throw new Error("阶段留档服务不可用。");Pe=await t.saveDeliveryStageSnapshot(u,ke||"阶段性施工留档")}else{const tt=Ce[u];if(!tt||!eo(va(),u).readyForFormalFreeze)throw new Error("当前楼层的版本或验收条件已变化，请重新核对。");Pe=await t.freezeDeliveryBatch(u,ke||"全层自检通过，正式交付冻结",tt)}if(_t)return;D()&&(vt(),ea(r?`已保存阶段留档 ${Pe.versionTag}（已核验 ${Pe.verifiedCount}/${Pe.deviceCount} 台，状态：阶段留档）。`:`已生成正式交付冻结基线 ${Pe.versionTag}（核验 ${Pe.verifiedCount}/${Pe.deviceCount}），可在下方记录中执行「去签收」。`)),f==="acceptance"&&!fn&&await qa()}catch(Pe){D()&&(Ot=ca(Pe))}finally{Po.delete(u),!_t&&(!fn||co===u)&&W()}}yn?.querySelector("[data-submit-stage-snapshot]")?.addEventListener("click",()=>{Wi(!0)}),yn?.addEventListener("submit",r=>{r.preventDefault(),Wi(!1)})}return Ie?await No(Ie):await Zt(),document.addEventListener("keydown",_s),document.addEventListener("click",Uo),ut&&(sa="该楼层不存在或当前账户无法访问。请从项目配置选择可访问的楼宇。",W()),()=>{_t=!0,ae?.(),ae=void 0,G?.(),ee+=1,Oo+=1,Ms+=1,document.removeEventListener("keydown",_s),document.removeEventListener("click",Uo),It=Xs(),qn?.abort(),To?.(),Vo?.(),v.destroy()}}const jl="pacom.web.home.list-width",El=400,Hn=320,Qd=12;function ep(){let e=El;try{const a=ia.persistent.getItem(jl),n=Number(a);Number.isFinite(n)&&n>=Hn&&(e=n)}catch{}let t;return{disconnect(){t?.disconnect()},bind(a){t?.disconnect();const n=a.querySelector(".pacom-home-split"),s=n?.querySelector('[role="separator"]');if(!n||!s)return;let l,i=El,d=e;const v=p=>{d=Math.max(Hn,Math.min(i,Math.round(p))),n.style.setProperty("--home-list-width",d+"px"),s.setAttribute("aria-valuenow",String(d)),s.setAttribute("aria-valuetext",d+" 像素")},k=()=>{const p=n.clientWidth;i=Math.max(Hn,Math.floor(Math.min(p*.7,p-Hn-Qd))),s.setAttribute("aria-valuemin",String(Hn)),s.setAttribute("aria-valuemax",String(i)),v(l?d:e)};function c(){e=d;try{ia.persistent.setItem(jl,String(e))}catch{}}k(),t=new ResizeObserver(k),t.observe(n),s.addEventListener("pointerdown",p=>{p.button!==0||!p.isPrimary||(l={id:p.pointerId,initial:d,offset:p.clientX-n.getBoundingClientRect().left-d},s.setPointerCapture(p.pointerId),s.classList.add("is-dragging"))}),s.addEventListener("pointermove",p=>{p.pointerId===l?.id&&v(p.clientX-n.getBoundingClientRect().left-l.offset)}),s.addEventListener("pointerup",p=>{p.pointerId===l?.id&&(v(p.clientX-n.getBoundingClientRect().left-l.offset),d!==l.initial&&c(),l=void 0,s.classList.remove("is-dragging"))}),s.addEventListener("lostpointercapture",()=>{l=void 0,s.classList.remove("is-dragging"),v(e)}),s.addEventListener("keydown",p=>{if(p.altKey||p.ctrlKey||p.metaKey)return;const y=p.shiftKey?32:16,x={ArrowLeft:d-y,ArrowRight:d+y,Home:Hn,End:i};if(!Object.hasOwn(x,p.key))return;p.preventDefault();const g=d;v(x[p.key]),d!==g&&c()})}}}function Ll(e){const t=new URLSearchParams;switch(e.level){case"all-projects":t.set("scope","all");break;case"project":t.set("project",e.projectId);break;case"building":t.set("building",e.buildingId);break;case"floor":t.set("floor",e.floorId);break}return"#home?"+t}function tp(e){const t=e.match(/\b((?:FCU|VAV|AHU|PAU|GW|AP|SW|DM)-\d+)\b/i);if(t?.[1])return t[1].toUpperCase();const a=e.replace(/^[A-Z]?\d+F\s*|[A-Z]?RF\s*|[A-Z]?B\d+\s*/i,"").trim()||e.trim();return a.length>8?`${a.slice(0,7)}…`:a}function ps(e,t){const a=e.telemetry[t];return!a||a.stale||e.connectivity!=="online"||a.value===null||typeof a.value=="number"&&!Number.isFinite(a.value)?null:a.value}function Ia(e,t){if(t==="device.restore_auto")return e.category==="lighting"||e.category==="hvac";const[a,n]=t.split(".");return e.category===a&&!!(n&&e.telemetry[n]?.writable)}function Cl(e){const t=tp(e.name);if(e.connectivity==="offline")return`${t} 离线`;const a=e.category==="lighting"?"dimming":e.category==="hvac"?"setpoint":"temp",n=ps(e,a);return n!==null?`${t} ${n}${e.telemetry[a]?.unit??(a==="dimming"?"%":"°C")}`:t}const ql={gateway:"网关",lighting:"照明",hvac:"暖通空调",sensor:"环境传感",meter:"计量表"},ap={queued:{text:"已排队",badge:"pacom-badge--neutral"},dispatched:{text:"已下发网关",badge:"pacom-badge--accent"},verified_success:{text:"回读已确认",badge:"pacom-badge--online"},timeout:{text:"回读超时",badge:"pacom-badge--critical"},rejected:{text:"设备拒绝",badge:"pacom-badge--warning"},failed:{text:"执行失败",badge:"pacom-badge--critical"}},np=Fe("chevron-down",12);function De(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Al(e){const t=e.trim().toUpperCase();if(t==="RF"||t==="R"||t==="ROOF"||t.includes("屋面"))return 999;const a=t.match(/(-?\d+)/);if(!a)return 0;const n=Number(a[1]);return t.startsWith("B")?-Math.abs(n):n}async function op(e,t,a){const n=Za(await t.getSpatialTree(),a.scope),s=a.scope.canControlDevices,l=a.scope.canManageAlarms,i=a.scope.allowedZoneIds?.length?a.scope.allowedZoneIds:null,d=Z=>a.scope.allowedFloorIds.includes(Z),v=n.floors.filter(Z=>d(Z.id)),k=i||n.projects.length<=1&&n.buildings.length<=1&&v.length<=1?"floors-only":n.projects.length>1?"multi-project":n.buildings.length>1?"single-project-multi-building":"single-building",c=k!=="floors-only",p=k==="floors-only"&&v.length<=1;let y=Ga(),x="devices";const g=ep(),S=ao();let f=!1,m="",b="all",w="all";const M=new URLSearchParams(window.location.hash.split("?")[1]??"");M.get("scope")==="all"&&(y={level:"all-projects"});const Y=v.find(Z=>Z.id===M.get("floor")),X=n.buildings.find(Z=>Z.id===(Y?.buildingId??M.get("building"))),ce=n.projects.find(Z=>Z.id===M.get("project"));ce&&(y={level:"project",projectId:ce.id}),X&&(y={level:"building",projectId:X.projectId,buildingId:X.id}),Y&&X&&(y={level:"floor",projectId:X.projectId,buildingId:X.id,floorId:Y.id});const ae=M.get("device"),G=M.get("zone");let se=ae,we=!!ae,Oe,ge=ae||Y&&!G?"canvas":"list",Ie="control",Ve="",ye=!1,Le="today",R="devices";const T=t.mode==="demo",H=new Set,z=new Set;let Q=[],xe=[],_e=[],Je=[],O=null,V=null,qe=null,me=null,C=[],A=0,K="",be=!1,J="",fe="",le=!1,Re=0;const je=new Map,Te=new Map;let Se=[],Ce=[];function B(Z){const $e=_(Z,Q,Se,Ce);xe=$e.alarms,_e=$e.orders}const q={devices:new Set,alarms:new Set,orders:new Set};function pe(Z,$e){const ie=q[Z].size;if(!ie)return String($e);const oe=Ne(y).length;return ie>=oe?"暂无数据":`${$e}（已读 ${oe-ie}/${oe} 层）`}function _(Z,$e,ie,oe){return yi(Z,a.scope,$e,ie,oe)}let ee=1,ze=0,rt=0,et=!1,nt=null,$=!1;function F(Z,$e){const ie=wa(Z);return ie.status==="forbidden"?`当前账号无权查看${$e}（403）`:`${$e}加载失败：${ie.detail}`}function P(Z,$e){if($e<=1)return{left:50,top:48};if($e===2)return Z===0?{left:56,top:44}:{left:34,top:60};const ie=Math.min(3,Math.ceil(Math.sqrt($e))),oe=Math.ceil($e/ie),te=Z%ie,h=Math.floor(Z/ie),E=ie===1?50:20+60/(ie-1)*te,U=oe===1?48:24+52/(oe-1)*h;return{left:Math.round(E),top:Math.round(U)}}function N(){return n.zones.filter(Z=>!(y.level==="floor"&&Z.floorId!==y.floorId||i&&!i.includes(Z.id)))}function re(Z){return[...n.floors.filter(ie=>ie.buildingId!==Z?!1:k==="floors-only"?a.scope.allowedFloorIds.includes(ie.id):!0)].sort((ie,oe)=>Al(oe.name)-Al(ie.name))}function Ee(Z){const $e=re(Z),ie=$e.filter(h=>h.kind==="above").sort((h,E)=>h.level-E.level),oe=ie.find(h=>!!h.plan),te=ie.find(h=>h.level===1)??ie[0];return oe??te??$e.find(h=>!!h.plan)??$e[0]??null}function Ne(Z){if(Z.level==="floor")return v.filter($e=>$e.id===Z.floorId);if(Z.level==="building")return re(Z.buildingId).filter($e=>d($e.id));if(Z.level==="project"){const $e=new Set(n.buildings.filter(ie=>ie.projectId===Z.projectId).map(ie=>ie.id));return v.filter(ie=>$e.has(ie.buildingId))}return v}function Ze(Z){if(Z.level==="all-projects")return"全部项目";const $e=n.projects.find(te=>te.id===Z.projectId);if(Z.level==="project")return $e?.name??"当前项目";const ie=n.buildings.find(te=>te.id===Z.buildingId);if(Z.level==="building")return[$e?.name,ie?.name].filter(Boolean).join(" ")||"当前楼宇";const oe=n.floors.find(te=>te.id===Z.floorId);return[$e?.name,ie?.name,oe?.name].filter(Boolean).join(" ")||"当前楼层"}function ct(Z){const $e=new Set(re(Z).map(ie=>ie.id));return xe.some(ie=>$e.has(ie.floorId)&&ie.status==="active")}function ut(Z){return xe.some($e=>$e.floorId===Z&&$e.status==="active")}function Ae(Z){const $e=n.projects[0];if(!$e)return{level:"all-projects"};let ie=Z;if(ie.level==="floor"){const oe=ie.floorId,te=n.floors.find(E=>E.id===oe&&d(E.id)),h=te?n.buildings.find(E=>E.id===te.buildingId):null;te&&h?ie={level:"floor",projectId:h.projectId,buildingId:h.id,floorId:te.id}:ie={level:"all-projects"}}else if(ie.level==="building"){const oe=ie.buildingId,te=n.buildings.find(h=>h.id===oe);te?ie={level:"building",projectId:te.projectId,buildingId:te.id}:ie={level:"all-projects"}}else if(ie.level==="project"){const oe=ie.projectId;n.projects.find(h=>h.id===oe)||(ie={level:"all-projects"})}if(Z.level!=="all-projects"&&ie.level==="all-projects"&&n.projects.length===1){const oe=k==="floors-only"?v[0]:void 0;return oe?{level:"floor",projectId:$e.id,buildingId:oe.buildingId,floorId:oe.id}:{level:"project",projectId:$e.id}}return ie}async function he(Z,$e="navigation"){const ie=$e==="initial";$e!=="picker"&&(f=!1);const oe=++A;if(n.projects.length===0){y={level:"all-projects"},Fa(y),Q=[],xe=[],_e=[],Je=[],V=null,qe=null,me=null,C=[],At();return}const te=Ae(Z),[h,E=""]=window.location.hash.replace(/^#\/?/,"").split("?");if(!ie&&typeof history<"u"&&h==="home"){const U=Ll(y),de=Ll(te);if(U!==de){const ue=new URLSearchParams(E);if(!["scope","project","building","floor"].some(Ue=>ue.has(Ue))){for(const[Ue,Ye]of new URLSearchParams(U.slice(U.indexOf("?")+1)))ue.set(Ue,Ye);history.replaceState(history.state,"","#home?"+ue)}history.pushState(history.state,"",de)}}if(m="",b="all",Oe=void 0,K="",le=!1,et=!1,O=null,je.clear(),Se=[],Ce=[],J="",fe="",Object.values(q).forEach(U=>U.clear()),Q=[],xe=[],_e=[],se=ie?ae:null,we=!1,be=!0,y=te,Fa(te),V=null,qe=null,me=null,C=[],Je=[],Ve="",w=ie&&G?G:"all",ye=!1,z.clear(),ee=1,ze=0,rt=0,nt&&(nt(),nt=null),At(),y.level==="floor"){const U=y.floorId,[de,ue,Ue,Ye]=await Promise.allSettled([t.getFloorDevices(U),t.listAlarms(U),t.listWorkOrders(U),t.listFloorDocs?t.listFloorDocs(U):Promise.resolve([])]);if($||oe!==A||y.level!=="floor"||y.floorId!==U)return;de.status==="fulfilled"?(Q=Ea(de.value,U,a.scope),K=U):(Q=[],se=null,we=!1,q.devices.add(U),V=F(de.reason,"该楼层设备")),ue.status==="fulfilled"?Se=ue.value:(xe=[],q.alarms.add(U),qe=F(ue.reason,"该楼层告警")),Ue.status==="fulfilled"?Ce=Ue.value:(_e=[],q.orders.add(U),me=F(Ue.reason,"该楼层工单")),B(U),i&&de.status==="rejected"&&(q.alarms.add(U),q.orders.add(U)),Je=Ye.status==="fulfilled"?Ye.value:[],fe=Ye.status==="rejected"?F(Ye.reason,"楼层文档"):"",V||(Q.some(ve=>ve.id===se)?ie&&ae&&(we=!0,ge="canvas"):(se=Q[1]?.id??Q[0]?.id??null,we=!1));const it=()=>!$&&oe===A,yt={device:0,alarm:0,receipt:0,order:0},ot=async ve=>{if(!it())return;const at=ve.type==="control.receipt.updated"?"receipt":ve.type==="alarm.changed"?"alarm":ve.type==="telemetry.updated"||ve.type==="device.connectivity"?"device":null;if(!at)return;const Xe=ve.type==="control.receipt.updated"?je.get(ve.batchId):void 0;if(at==="receipt"&&(!Xe||Xe.complete))return;const $t=Xe?++Xe.revision:++yt[at],ht=()=>it()&&(Xe?Xe.revision:yt[at])===$t;try{if(ve.type==="control.receipt.updated"){const Ht=await t.getControlBatch(ve.batchId);ht()&&Xe&&Ht.batchId===ve.batchId&&aa(Ht,Xe)}else if(at==="device"){const Ht=await t.getFloorDevices(U);if(!ht())return;Q=Ea(Ht,U,a.scope),K=U,q.devices.delete(U),V=null,i&&(qe||q.alarms.delete(U),me||q.orders.delete(U)),B(U)}else{const Ht=await t.listAlarms(U);if(!ht())return;Se=Ht,B(U),qe=null,(!i||!V)&&q.alarms.delete(U)}}catch(Ht){if(!ht())return;at==="device"?(Q=[],K="",we=!1,i&&(xe=[],_e=[],q.alarms.add(U),q.orders.add(U)),q.devices.add(U),V=F(Ht,"该楼层设备")):at==="alarm"?(Se=[],B(U),q.alarms.add(U),qe=F(Ht,"该楼层告警")):J=F(Ht,"控制回执")}ht()&&Jt()};nt=t.subscribeFloorEvents(U,ot,async()=>{if(!it())return;et=!1;const[ve,at,Xe]=[++yt.device,++yt.alarm,++yt.order],$t=[...je.keys()].map(dn=>wt(dn,oe)),[ht,Ht,Qt]=await Promise.allSettled([t.getFloorDevices(U),t.listAlarms(U),t.listWorkOrders(U)]);it()&&(ve===yt.device&&(Q=ht.status==="fulfilled"?Ea(ht.value,U,a.scope):[],K=ht.status==="fulfilled"?U:"",V=ht.status==="rejected"?F(ht.reason,"该楼层设备"):null,V?q.devices.add(U):q.devices.delete(U)),at===yt.alarm&&(Se=Ht.status==="fulfilled"?Ht.value:[],qe=Ht.status==="rejected"?F(Ht.reason,"该楼层告警"):null),Xe===yt.order&&(Ce=Qt.status==="fulfilled"?Qt.value:[],me=Qt.status==="rejected"?F(Qt.reason,"该楼层工单"):null),qe||i&&V?q.alarms.add(U):q.alarms.delete(U),me||i&&V?q.orders.add(U):q.orders.delete(U),B(U),Jt(),await Promise.all($t))},()=>{it()&&(et=!0,Jt())})}else{we=!1;const U=Ne(y);if(U.length===0)Q=[],xe=[],_e=[];else{const de=[],ue=[],Ue=[],Ye=[];for(let it=0;it<U.length;it+=4){const yt=await Promise.all(U.slice(it,it+4).map(async ot=>{const[ve,at,Xe]=await Promise.allSettled([t.getFloorDevices(ot.id),t.listAlarms(ot.id),t.listWorkOrders(ot.id)]);return{fl:ot,dRes:ve,aRes:at,wRes:Xe}}));if(oe!==A)return;for(const{fl:ot,dRes:ve,aRes:at,wRes:Xe}of yt){const ht=[n.buildings.find(Qt=>Qt.id===ot.buildingId)?.name??"",ot.name].filter(Boolean).join(" ")||ot.id,Ht=_(ot.id,ve.status==="fulfilled"?ve.value:[],at.status==="fulfilled"?at.value:[],Xe.status==="fulfilled"?Xe.value:[]);i&&ve.status==="rejected"&&(q.alarms.add(ot.id),q.orders.add(ot.id)),ve.status==="fulfilled"?de.push(...Ea(ve.value,ot.id,a.scope)):(q.devices.add(ot.id),Ye.push(`${ht} 设备：${F(ve.reason,"设备")}`)),at.status==="fulfilled"?ue.push(...Ht.alarms):(q.alarms.add(ot.id),Ye.push(`${ht} 告警：${F(at.reason,"告警")}`)),Xe.status==="fulfilled"?Ue.push(...Ht.orders):(q.orders.add(ot.id),Ye.push(`${ht} 工单：${F(Xe.reason,"工单")}`))}}if(oe!==A)return;Q=de,xe=ue,_e=Ue,C=Ye}}be=!1,At()}function He(Z){return Z?n.zones.find($e=>$e.id===Z)?.name??Z:"未分配逻辑区"}function mt(){const Z=m.trim().toLowerCase();return Q.filter($e=>w!=="all"&&$e.logicalZoneId!==w||b!=="all"&&$e.category!==b?!1:Z?$e.name.toLowerCase().includes(Z)||$e.id.toLowerCase().includes(Z)||He($e.logicalZoneId).toLowerCase().includes(Z):!0)}async function wt(Z,$e){const ie=je.get(Z);if(!ie||ie.complete)return;const oe=++ie.revision,te=()=>!$&&$e===A&&ie.revision===oe;try{const h=await t.getControlBatch(Z);if(!te())return;if(h.batchId!==Z)throw new Error("回执批次不匹配。");aa(h,ie)}catch(h){te()&&(J=F(h,"控制回执"))}te()&&Jt()}function aa(Z,$e){if(y.level!=="floor"||Z.floorId!==y.floorId)throw new Error("回执范围不一致，请重新核对。");const ie=new Set(Z.receipts.map(oe=>oe.deviceId));if(ie.size!==Z.receipts.length||Z.receipts.some(oe=>!$e.ids.has(oe.deviceId)||oe.command!==$e.command||oe.targetValue!==$e.value))throw new Error("控制回执与下发对象不一致。");$e.complete=ie.size===$e.ids.size&&Z.receipts.every(oe=>["verified_success","rejected","timeout","failed"].includes(oe.status)),(!O||(je.get(O.batchId)?.sequence??0)<=$e.sequence)&&(O=Z,$e.sequence===Re&&(J=$e.complete?"":"已提交，等待逐设备回执。"));for(const oe of Z.receipts)oe.status!=="verified_success"||!Q.some(te=>te.id===oe.deviceId)||(Te.get(oe.deviceId)??0)>$e.sequence||(Te.set(oe.deviceId,$e.sequence),oe.command==="device.restore_auto"?H.delete(oe.deviceId):H.add(oe.deviceId))}async function Nt(Z,$e,ie){if($||le||y.level!=="floor"||K!==y.floorId||!s||!Z.length)return;const oe=[...new Set(Z)];if(oe.map(U=>Q.find(de=>de.floorId===K&&de.id===U)).some(U=>!U||!Ia(U,$e))){J="所选设备未全部开放此控制项。",Jt();return}const h=A,E={sequence:++Re,ids:new Set(oe),command:$e,value:ie,revision:0,complete:!1};le=!0,J="正在提交设备控制…",Jt();try{const U=await t.dispatchControlBatch({floorId:K,idempotencyKey:crypto.randomUUID(),targets:oe.map(de=>({deviceId:de,command:$e,targetValue:ie}))});if($||h!==A)return;if(!U.batchId)throw new Error("缺少控制批次号。");aa(U,E),je.set(U.batchId,E),E.complete||wt(U.batchId,h)}catch(U){if($||h!==A)return;J=U instanceof Error?`控制未确认：${U.message}`:"控制未确认，请核对设备状态。"}finally{!$&&h===A&&(le=!1,Jt())}}function Jt(){if(fs(e,Jt))return;const Z=document.activeElement,$e=Z?.dataset?.role,ie=Z&&"selectionStart"in Z?Z.selectionStart:null,oe=Z&&"selectionEnd"in Z?Z.selectionEnd:null,te=e.querySelector(".pacom-list")?.scrollTop??0;At();const h=e.querySelector(".pacom-list");if(h&&(h.scrollTop=te),$e==="search"||$e==="space-search"){const E=e.querySelector(`[data-role="${$e}"]`);E&&(E.focus(),ie!==null&&oe!==null&&E.setSelectionRange(ie,oe))}}function Ct(){const Z=e.querySelector('[data-role="canvas-viewport"]');Z&&(Z.style.transform=`translate(${ze}px, ${rt}px) scale(${ee})`);const $e=e.querySelector('[data-role="zoom-label"]');$e&&($e.textContent=`${Math.round(ee*100)}%`)}function Pt(Z,$e){return`<div class="pacom-directory-empty"><span>${$e?"没有匹配的":"暂无"}${Z}</span>${$e?'<button type="button" class="pacom-btn" data-clear-directory>清除搜索</button>':""}</div>`}function pa(){const Z=y;if(Z.level==="all-projects"){const oe=m.trim().toLowerCase(),te=n.projects.filter(h=>!oe||h.name.toLowerCase().includes(oe));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">项目<span class="pacom-heading-count">（${te.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:6px; padding:8px;">
          ${te.map(h=>{const E=n.buildings.filter(U=>U.projectId===h.id).length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="project:${De(h.id)}">
                  <div>
                    <div class="pacom-row-title">${De(h.name)}</div>
                    <div class="pacom-row-sub">${De(h.city??"")} ｜ 楼宇数量 ${E}</div>
                  </div>
                  <span class="pacom-badge pacom-badge--accent">进入 →</span>
                </button>`}).join("")}
          ${te.length?"":Pt("项目",!!oe)}
        </div>
      `}if(Z.level==="project"){const oe=m.trim().toLowerCase(),te=n.buildings.filter(h=>h.projectId===Z.projectId&&(!oe||h.name.toLowerCase().includes(oe)));return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">楼宇<span class="pacom-heading-count">（${te.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${te.map(h=>{const E=new Set(re(h.id).map(Ye=>Ye.id)),U=Q.filter(Ye=>E.has(Ye.floorId)),de=U.filter(Ye=>Ye.connectivity==="online").length,ue=ct(h.id),Ue=U.length?Math.round(de/U.length*100):null;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left;" data-nav-scope="building:${De(h.projectId)}:${De(h.id)}">
                  <div style="display:flex; align-items:center; gap:8px; min-width:0;">
                    <span class="pacom-dot ${ue?"pacom-dot--warning":de>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${De(h.name)}</div>
                      <div class="pacom-row-sub">地上 ${h.aboveFloors} 层 ｜ ${h.areaSqm??"-"} m²</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${Ue!==null?"pacom-badge--accent":"pacom-badge--neutral"}">${Ue!==null?`在线 ${Ue}%`:"暂无设备"}</span>
                </button>`}).join("")}
          ${te.length?"":Pt("楼宇",!!oe)}
        </div>
      `}if(Z.level==="building"){const oe=m.trim().toLowerCase(),te=re(Z.buildingId).filter(E=>!oe||E.name.toLowerCase().includes(oe)),h=n.buildings.find(E=>E.id===Z.buildingId);return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">${De(h?.name??"楼宇")} 楼层导览<span class="pacom-heading-count">（${te.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:4px; padding:8px;">
          ${te.map(E=>{const U=d(E.id),de=xe.filter(ue=>ue.floorId===E.id&&ue.status==="active").length;return`
                <button type="button" class="pacom-row" style="width:100%; background:transparent; text-align:left; ${U?"":"opacity:0.6;"}" data-nav-scope="floor:${De(Z.projectId)}:${De(Z.buildingId)}:${De(E.id)}">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span class="pacom-dot ${de>0?"pacom-dot--warning":E.plan?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <div>
                      <div class="pacom-row-title">${De(h?.name??"")} ${De(E.name)}</div>
                      <div class="pacom-row-sub">${E.plan?"2D 平面控图就绪":"暂未上传平面图"}${de>0?` ｜ ${de} 告警`:""}</div>
                    </div>
                  </div>
                  <span class="pacom-badge ${U&&E.plan?"pacom-badge--online":"pacom-badge--neutral"}">${U?E.plan?"进入 →":"待部署":"未授权"}</span>
                </button>`}).join("")}
          ${te.length?"":Pt("楼层",!!oe)}
        </div>
      `}if(x==="devices"){const oe=mt(),te=N(),h=Q.filter(E=>z.has(E.id)&&Ia(E,"lighting.power")).map(E=>E.id);return`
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
            <span style="font-size:12px; color:var(--pacom-text-secondary);">可见 ${oe.length} 台${s&&h.length?` ｜ 已选 ${h.length}`:""}</span>
          </div>
          ${te.length>0&&!V?`<div class="pacom-zone-pills" role="group" aria-label="按功能区筛选">
                  <button type="button" class="pacom-zone-pill ${w==="all"?"is-active":""}" data-filter-zone="all">全部区域</button>
                  ${te.map(E=>`<button type="button" class="pacom-zone-pill ${w===E.id?"is-active":""}" data-filter-zone="${De(E.id)}">${De(E.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</button>`).join("")}
                </div>`:""}
        </div>
        <div class="pacom-list" style="padding:6px;">
          ${V?`<div class="pacom-alert-banner">${De(V)}</div>`:oe.length===0?Pt("设备",!!m.trim()):oe.map(E=>{const U=E.id===se&&we,de=z.has(E.id),ue=Sa(E.connectivity,!!E.hardwareBinding),Ue=E.connectivity!=="online"?ue.label:E.category==="lighting"?`${E.telemetry.dimming?.value??"--"}%`:E.category==="hvac"?`${E.telemetry.setpoint?.value??"--"}°C`:E.category==="sensor"?`${E.telemetry.temp?.value??"--"}°C`:"在线";return`
                        <div class="pacom-row pacom-device-row ${U?"is-selected":""}">
                          ${s&&Ia(E,"lighting.power")?`<input type="checkbox" name="devCheck-${De(E.id)}" data-check-device="${De(E.id)}" ${de?"checked":""} aria-label="勾选 ${De(E.name)}" />`:""}
                          <button type="button" class="pacom-device-open" data-select-device="${De(E.id)}">
                            <span class="pacom-device-copy">
                              <span class="pacom-row-title">${De(E.name)}</span>
                              <span class="pacom-row-sub">${De(He(E.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))} ｜ ${De(ql[E.category])}</span>
                            </span>
                            <span class="pacom-badge ${ue.cls}">
                              <span class="pacom-dot ${ue.dot}"></span>${De(Ue)}
                            </span>
                          </button>
                        </div>`}).join("")}
        </div>
        ${s&&h.length>0?`
            <div class="pacom-batch-bar" style="padding:8px 12px;">
              <span style="font-size:12px;">已选 <strong>${h.length} 台</strong></span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="true">批量开启</button>
                <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-batch-cmd="lighting.power" data-batch-val="false">批量关闭</button>
              </div>
            </div>`:""}
      `}const $e=m.trim().toLowerCase();if(x==="zones"){const oe=N().filter(h=>h.name.toLowerCase().includes($e)),te={"zone-e7f-lab-east":{temp:"23.2°C",occ:"有人 74%"},"zone-e7f-office-west":{temp:"24.1°C",occ:"有人 52%"},"zone-e7f-meeting-702":{temp:"22.8°C",occ:"会议中"},"zone-e7f-corridor":{temp:"23.9°C",occ:"通行区"}};return`
        <div class="pacom-hud-sheet-head">
          <strong role="heading" aria-level="2" style="font-size:13px;">功能区快控<span class="pacom-heading-count">（${oe.length}）</span></strong>
        </div>
        <div class="pacom-list" style="gap:8px; padding:10px;">
          ${oe.map(h=>{const E=Q.filter(Ye=>Ye.logicalZoneId===h.id),U=E.filter(Ye=>Ye.connectivity==="online").length,de=E.filter(Ye=>Ye.category==="lighting"||Ye.category==="hvac").length,ue=w===h.id,Ue=te[h.id]??{temp:"23.4°C",occ:"正常"};return`
                <div class="pacom-control-box" style="background:var(--pacom-surface-card); cursor:pointer; ${ue?"box-shadow:0 0 0 1.5px var(--pacom-accent-solid);":""}" data-filter-zone="${De(ue?"all":h.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <strong role="heading" aria-level="3" style="font-size:13px;">${De(h.name.replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</strong>
                    <span class="pacom-badge pacom-badge--online">在线 ${U}/${E.length}</span>
                  </div>
                  <div class="pacom-row-sub">实时 ${Ue.temp} ｜ ${Ue.occ}</div>
                  ${de>0?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-zone-power="${De(h.id)}" data-zone-val="true" ${s?"":"disabled"}>区域全开</button>
                        <button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-zone-power="${De(h.id)}" data-zone-val="false" ${s?"":"disabled"}>区域全关</button>
                      </div>`:'<div class="pacom-row-sub">弱电 / 网关基础区</div>'}
                </div>`}).join("")}
          ${oe.length?"":Pt("功能区",!!$e)}
        </div>
      `}const ie=xe.filter(oe=>(oe.title+" "+oe.message).toLowerCase().includes($e));return`
      <div class="pacom-hud-sheet-head">
        <strong role="heading" aria-level="2" style="font-size:13px;">本层告警<span class="pacom-heading-count">（${ie.length}）</span></strong>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
        </div>
      </div>
      <div class="pacom-list" style="gap:8px; padding:10px;">
        ${qe?`<div class="pacom-alert-banner">${De(qe)}</div>`:ie.length===0?Pt("告警",!!$e):ie.map(oe=>`
                  <div class="pacom-control-box" style="background:var(--pacom-surface-card);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong role="heading" aria-level="3" style="font-size:13px;">${De(oe.title)}</strong>
                      <span class="pacom-badge ${oe.status==="active"?"pacom-badge--warning":"pacom-badge--online"}">${oe.status==="active"?"待处理":"已确认"}</span>
                    </div>
                    <div class="pacom-row-sub">${De(oe.message)}</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="pacom-btn" style="height:28px; font-size:12px;" data-locate-device="${De(oe.deviceId)}">定位设备</button>
                      ${oe.status==="active"?`<button type="button" class="pacom-btn pacom-btn--primary" style="height:28px; font-size:12px;" data-ack-alarm="${De(oe.id)}" ${l?"":'disabled title="当前角色无告警处理权限"'}>快速确认</button>`:""}
                    </div>
                  </div>`).join("")}
      </div>
    `}function La(Z){const $e=y,ie=N().length,oe=$e.level==="floor"?{devices:"搜索设备或区域…",zones:"搜索功能区…",alarms:"搜索告警…"}[x]:$e.level==="building"?"搜索楼层…":$e.level==="project"?"搜索楼宇…":"搜索项目…",te=$e.level==="floor"?`<div class="pacom-home-list-tabs pacom-tabs" role="group" aria-label="楼层列表内容">
          ${[["devices","设备",pe("devices",Q.length)],["zones","区域",ie],["alarms","告警",pe("alarms",Z)]].map(([h,E,U])=>`<button type="button" class="pacom-tab" aria-pressed="${x===h}" data-hud-tab="${h}">${E} ${U}</button>`).join("")}
        </div>`:($e.level==="project"||$e.level==="building")&&Z>0?`<button type="button" class="pacom-hud-pill pacom-hud-pill--alert" data-go-alarms>告警 ${pe("alarms",Z)}</button>`:"";return`
      <aside class="pacom-home-directory" id="home-directory" aria-label="空间列表">
        <div class="pacom-home-search">
          <label class="pacom-home-search-field">
            ${Fe("search",16)}
            <input class="pacom-input" name="spatialSearch" data-role="search" placeholder="${oe}" value="${De(m)}" aria-label="${oe}" />
          </label>
          ${te}
        </div>
        <div class="pacom-home-directory-body" data-role="hud-sheet">${pa()}</div>
      </aside>
    `}function Ta(Z){if(p||y.level!=="building"&&y.level!=="floor")return"";const $e=y.buildingId,ie=y.projectId,oe=re($e);return!c&&oe.length<=1?"":`
      <nav class="pacom-elevation-scrubber" aria-label="建筑标高楼层切换" data-role="elevation-scrubber">
        ${c?`<button type="button" class="pacom-elev-item ${y.level==="building"?"is-active":""}" data-nav-scope="building:${De(ie)}:${De($e)}" title="查看整栋视图">
                <span>栋</span>
                <span class="pacom-elev-tick"></span>
              </button>`:""}
        ${oe.map(te=>{const h=d(te.id),E=y.level==="floor"&&y.floorId===te.id,U=xe.filter(ue=>ue.floorId===te.id&&ue.status==="active").length,de=U>0;return`
              <button type="button" class="pacom-elev-item ${E?"is-active":""} ${h?"":"is-locked"}"
                data-nav-scope="floor:${De(ie)}:${De($e)}:${De(te.id)}"
                title="${De(te.name)}${h?de?` ｜ ${U} 条告警`:"":"（无权限）"}">
                ${de?'<span class="pacom-elev-dot" aria-hidden="true"></span>':""}
                <span>${De(te.name)}</span>
                <span class="pacom-elev-tick"></span>
              </button>`}).join("")}
      </nav>
    `}function zt(Z,$e){const ie=y;if(ie.level==="floor")return V?"":`
        <div class="pacom-canvas-dock" role="toolbar" aria-label="平面图图层与缩放控制">
          <div class="pacom-dock-modes" role="group" aria-label="楼层图层">
            <button type="button" class="pacom-dock-btn" aria-pressed="${R==="devices"}" data-canvas-layer="devices">设备点位</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${R==="temp"}" data-canvas-layer="temp">温度热力</button>
            <button type="button" class="pacom-dock-btn" aria-pressed="${R==="occupancy"}" data-canvas-layer="occupancy">占用状态</button>
          </div>
          <span class="pacom-dock-sep" aria-hidden="true"></span>
          <button type="button" class="pacom-dock-icon" data-zoom="out" title="缩小" aria-label="缩小">${Fe("minus",14)}</button>
          <button type="button" class="pacom-dock-btn" style="padding:0 8px; font-variant-numeric:tabular-nums;" data-zoom="reset" data-role="zoom-label" title="点击复位 100%">${Math.round(ee*100)}%</button>
          <button type="button" class="pacom-dock-icon" data-zoom="in" title="放大" aria-label="放大">${Fe("plus",14)}</button>
        </div>
      `;const oe=Q.length>0?Math.round(Z/Q.length*100):null,te=T?ie.level==="building"?"418 kWh":"1,248 kWh":"暂无数据",h=T?"96.2%":"暂无数据",E=T?String(Math.round(96.2*.45+93.6*.35+(oe??100)*.2)):oe!==null?`${oe}%`:"暂无数据",U=T?"健康":"在线率",de=ie.level==="building"?Ee(ie.buildingId):null;return`
      <div class="pacom-canvas-dock" role="region" aria-label="空间运行态势">
        <button type="button" class="pacom-dock-metric" data-go-analysis="health">
          <span class="pacom-dot ${oe!==null&&oe>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
          <span>${U} <strong>${E}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="environment">
          <span>舒适度 <strong>${h}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-analysis="energy">
          <span>今日能耗 <strong>${te}</strong></span>
        </button>
        <span class="pacom-dock-sep" aria-hidden="true"></span>
        <button type="button" class="pacom-dock-metric" data-go-alarms="1">
          <span class="pacom-dot ${$e>0||q.alarms.size?"pacom-dot--warning":"pacom-dot--online"}"></span>
          <span>告警 <strong>${pe("alarms",$e)}</strong></span>
        </button>
        ${ie.level==="building"&&de?`<span class="pacom-dock-sep" aria-hidden="true"></span>
               <button type="button" class="pacom-dock-btn" aria-pressed="true" data-nav-scope="floor:${De(ie.projectId)}:${De(ie.buildingId)}:${De(de.id)}">进入 ${De(de.name)} 平面图 →</button>`:""}
      </div>
    `}function Vt(Z,$e){const ie=y;if(ie.level==="all-projects")return`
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
            ${n.projects.map((E,U)=>{const de=new Set(n.buildings.filter(ve=>ve.projectId===E.id).map(ve=>ve.id)),ue=new Set(n.floors.filter(ve=>de.has(ve.buildingId)).map(ve=>ve.id)),Ue=Q.filter(ve=>ue.has(ve.floorId)),Ye=Ue.filter(ve=>ve.connectivity==="online").length,it=xe.filter(ve=>ue.has(ve.floorId)&&ve.status==="active").length,yt=[...ue].some(ve=>q.devices.has(ve))?"设备数据不完整":Ue.length>0?`在线 ${Math.round(Ye/Ue.length*100)}%${it>0?` ｜ 告警 ${it}`:""}`:"暂无设备",ot=P(U,n.projects.length);return`
                <button type="button" class="pacom-pin ${U===0?"is-selected":""}" style="left:${ot.left}%; top:${ot.top}%; padding:0 12px; height:32px; font-size:12px;" data-nav-scope="project:${De(E.id)}">
                  <span class="pacom-dot ${it>0||[...ue].some(ve=>q.alarms.has(ve)||q.devices.has(ve))?"pacom-dot--warning":Ye>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                  <span>${De(E.name)} ｜ ${yt}</span>
                </button>`}).join("")}
          </div>
        </div>
      `;if(ie.level==="project"){const E=n.projects.find(ue=>ue.id===ie.projectId)??n.projects[0],U=n.buildings.filter(ue=>!E||ue.projectId===E.id),de=U.map((ue,Ue)=>{const Ye=new Set(re(ue.id).map(Xe=>Xe.id)),it=Q.filter(Xe=>Ye.has(Xe.floorId)),yt=it.filter(Xe=>Xe.connectivity==="online").length,ot=xe.filter(Xe=>Ye.has(Xe.floorId)&&Xe.status==="active").length,ve=[...Ye].some(Xe=>q.devices.has(Xe))?"设备数据不完整":it.length>0?`在线 ${Math.round(yt/it.length*100)}%${ot>0?` ｜ 告警 ${ot}`:""}`:"暂无设备",at=P(Ue,U.length);return`
            <button type="button" class="pacom-pin ${Ue===0?"is-selected":""}" style="left:${at.left}%; top:${at.top}%; height:30px; padding:0 11px;" data-nav-scope="building:${De(ue.projectId)}:${De(ue.id)}">
              <span class="pacom-dot ${ot>0||[...Ye].some(Xe=>q.alarms.has(Xe)||q.devices.has(Xe))?"pacom-dot--warning":yt>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
              <span>${De(ue.name)} ｜ ${ve}</span>
            </button>`}).join("");return E?.imageUrl?`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
          <div style="position:relative; width:min(940px, 92%); border-radius:16px; overflow:hidden; box-shadow:0 14px 36px color-mix(in oklch, var(--pacom-brand) 12%, transparent); background:var(--pacom-surface-card);">
            <img src="${De(E.imageUrl)}" alt="${De(E.name)}俯瞰" style="width:100%; max-height:72vh; object-fit:cover; display:block;" />
            ${de}
          </div>
        </div>
      `:`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 24px 72px; cursor:default;">
            <div class="dep-empty-card" style="max-width:560px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Fe("building-2",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${De(E?.name??"当前项目")}</strong>
              <span class="pacom-row-sub">暂未上传园区俯瞰图，可直接选择下方楼宇进入实时空间视图。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${U.map(ue=>`<button type="button" class="pacom-btn" data-nav-scope="building:${De(ue.projectId)}:${De(ue.id)}">${De(ue.name)} →</button>`).join("")}
              </div>
            </div>
          </div>
        `}if(ie.level==="building"){const E=n.buildings.find(it=>it.id===ie.buildingId),U=Ee(ie.buildingId),de=re(ie.buildingId);if(!E?.imageUrl)return`
          <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
            <div class="dep-empty-card" style="max-width:520px; width:100%; background:var(--pacom-surface-card);">
              <div class="dep-empty-icon">${Fe("layers",20)}</div>
              <strong role="heading" aria-level="2" style="font-size:16px; color:var(--pacom-text-primary);">${De(E?.name??"当前楼宇")}</strong>
              <span class="pacom-row-sub">暂未上传楼宇外观图，请通过右侧标高尺或下方入口切换楼层。</span>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">
                ${de.slice(0,6).map(it=>`<button type="button" class="pacom-btn" data-nav-scope="floor:${De(ie.projectId)}:${De(ie.buildingId)}:${De(it.id)}">${De(it.name)}</button>`).join("")}
              </div>
            </div>
          </div>
        `;const ue=U?Q.filter(it=>it.floorId===U.id):[],Ue=ue.filter(it=>it.connectivity==="online").length,Ye=U&&q.devices.has(U.id)?"设备数据不完整":ue.length>0?`在线 ${Ue}/${ue.length}`:"暂无设备";return`
        <div class="pacom-canvas-stage" style="display:flex; align-items:center; justify-content:center; padding:48px 68px 72px 24px; cursor:default;">
          <div style="position:relative; display:inline-block;">
            <img class="pacom-plan-img" src="${De(E.imageUrl)}" alt="${De(E.name)} 整栋实景图" style="max-height:74vh;" />
            ${U?`<button type="button" class="pacom-pin is-selected" style="left:52%; top:38%; height:30px; padding:0 11px;" data-nav-scope="floor:${De(ie.projectId)}:${De(ie.buildingId)}:${De(U.id)}">
                    <span class="pacom-dot ${ut(U.id)||q.devices.has(U.id)||q.alarms.has(U.id)?"pacom-dot--warning":Ue>0?"pacom-dot--online":"pacom-dot--offline"}"></span>
                    <span>${De(E.name)} ${De(U.name)} ｜ ${Ye}</span>
                  </button>`:""}
          </div>
        </div>
      `}const oe=n.floors.find(E=>E.id===ie.floorId),te=n.buildings.find(E=>E.id===ie.buildingId),h=N();return`
      <div class="pacom-canvas-stage" data-role="canvas-stage">
        ${V?`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                <div class="pacom-alert-banner">${De(V)}（已严格保留当前楼层上下文，不静默跳转到其他楼层）</div>
              </div>`:oe?.plan?.imageUrl?`<div class="pacom-canvas-viewport" data-role="canvas-viewport" style="transform: translate(${ze}px, ${rt}px) scale(${ee});">
                <div class="pacom-plan-wrap">
                  <img class="pacom-plan-img" src="${De(oe.plan.imageUrl)}" alt="${De(te?.name??"楼宇")} ${De(oe.name)} 平面图" />
                  ${Li(oe,h,{selectedId:w,action:"filter-zone",detail:E=>{if(R==="devices")return"";const U=Q.filter(ue=>ue.floorId===oe.id&&ue.logicalZoneId===E.id).map(ue=>ue.telemetry[R]).filter(ue=>ue&&!ue.stale);if(R==="temp"){const ue=U.flatMap(Ue=>typeof Ue.value=="number"&&Ue.unit==="°C"?[Ue.value]:[]);return ue.length?`${(ue.reduce((Ue,Ye)=>Ue+Ye,0)/ue.length).toFixed(1)} °C`:"暂无温度数据"}const de=U.flatMap(ue=>typeof ue.value=="boolean"?[ue.value]:[]);return de.length?de.some(Boolean)?"有人":"无人":"暂无占用数据"}})}
                  ${Q.filter(E=>E.planPoint).map(E=>{const U=xe.some(it=>it.deviceId===E.id&&it.status==="active"),de=x==="alarms",ue=w!=="all"&&E.logicalZoneId!==w||de&&!U,Ue=de&&U?"background:var(--pacom-status-critical);":"",Ye=E.planPoint.y*100;return`
                        <button type="button" class="pacom-pin ${E.id===se&&we?"is-selected":""} ${E.connectivity==="offline"?"pacom-pin--offline":""} ${ue?"pacom-pin--dimmed":""}"
                          style="left:${(E.planPoint.x*100).toFixed(2)}%; top:${Ye.toFixed(2)}%; ${Ue}"
                          data-pin-device="${De(E.id)}" title="${De(E.name)}">
                          <span class="pacom-dot ${U?"pacom-dot--critical":Sa(E.connectivity,!!E.hardwareBinding).dot}"></span>
                          <span>${De(Cl(E))}</span>
                        </button>`}).join("")}
                </div>
              </div>`:`<div style="height:100%; display:flex; align-items:center; justify-content:center; padding:24px;">
                  <div class="dep-empty-card" style="max-width:440px;">
                    <div class="dep-empty-icon">${Fe("layers",20)}</div>
                    <strong role="heading" aria-level="2" style="font-size:16px; line-height:24px; color:var(--pacom-text-primary);">${De(te?.name??"")} ${De(oe?.name??"当前楼层")} 暂未上传 2D 平面底图</strong>
                    <span class="pacom-row-sub">完成底图上传与设备标记后，即可在此实时查看点位与控制设备。</span>
                    ${a.scope.visibleModules.includes("deployment")?`<a class="pacom-btn pacom-btn--primary" style="text-decoration:none;" href="#deployment?sec=floors&floor=${encodeURIComponent(oe?.id??"")}">前往系统部署上传底图 →</a>`:""}
                  </div>
                </div>`}
      </div>
    `}function Pa(){if(y.level!=="floor"||!we)return"";const Z=Q.find(ve=>ve.id===se);if(!Z)return"";const $e=Z.category==="lighting",ie=Z.category==="hvac",oe=ps(Z,"dimming"),te=typeof oe=="number"?oe:50,h=ps(Z,"setpoint"),E=typeof h=="number"?h:24,U=H.has(Z.id),de=xe.filter(ve=>ve.deviceId===Z.id&&ve.status==="active"),ue=_e.filter(ve=>ve.deviceId===Z.id&&ve.status!=="closed"),Ue=Z.hardwareBinding?.gatewayId,Ye=Ue?Q.find(ve=>ve.id===Ue)?.name??`已绑定网关（${Ue}，详情不可见）`:"未绑定上游网关",it=Je,yt=Sa(Z.connectivity,!!Z.hardwareBinding),ot=T?$e?[{label:"当前开关",value:te>0?"开启":"关闭"},{label:"当前亮度",value:`${te}%`},{label:"实时功率",value:te>0?`${Math.round(te*1.4)} W`:"0 W"},{label:"运行模式",value:U?"人工覆盖":"自动策略"}]:ie?[{label:"室内温度",value:`${Z.telemetry.temp?.value??"23.8"}°C`},{label:"设定温度",value:`${E.toFixed(1)}°C`},{label:"运行工况",value:Z.connectivity==="online"?"制冷运行":"通信离线"},{label:"控制模式",value:U?"人工覆盖":"自动策略"}]:Z.category==="sensor"?[{label:"实时温度",value:`${Z.telemetry.temp?.value??"23.4"}°C`},{label:"相对湿度",value:`${Z.telemetry.humidity?.value??"52"}%`},{label:"CO₂ 浓度",value:`${Z.telemetry.co2?.value??"485"} ppm`},{label:"采集状态",value:Z.connectivity==="online"?"正常上报":"断流异常"}]:[{label:"通信状态",value:Z.connectivity==="online"?"已连通":"离线"},{label:"通信协议",value:Z.hardwareBinding?.protocol.toUpperCase()??"BACNET"},{label:"网络地址",value:Z.hardwareBinding?.networkAddress??"-"},{label:"心跳延迟",value:Z.connectivity==="online"?"18 ms":"--"}]:Object.values(Z.telemetry).map(ve=>({label:ve.label||ve.key,value:ps(Z,ve.key)===null?"暂无数据":`${ve.value}${ve.unit??""}`}));return`
      <aside class="pacom-drawer" aria-label="设备详情与控制">
        <div class="pacom-drawer-head">
          <div style="min-width:0;">
            <h2 class="pacom-drawer-title">${De(Z.name)}</h2>
            <div class="pacom-row-sub">${De(He(Z.logicalZoneId))} ｜ ${De(ql[Z.category])}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pacom-badge ${yt.cls}">
              ${yt.label}
            </span>
            <button type="button" class="pacom-drawer-close" data-role="close-drawer" aria-label="关闭设备详情" title="关闭（Esc）">
              ${Fe("x",16)}
            </button>
          </div>
        </div>

        <div class="pacom-tabs" role="tablist" aria-label="设备档案分页" style="width:100%; justify-content:space-between;">
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ie==="control"}" data-drawer-tab="control">控制与工况</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ie==="trend"}" data-drawer-tab="trend">趋势与告警${de.length>0?` (${de.length})`:""}</button>
          <button type="button" class="pacom-tab" style="flex:1; justify-content:center; font-size:12px;" role="tab" aria-selected="${Ie==="profile"}" data-drawer-tab="profile">档案与图纸</button>
        </div>

        ${Ie==="control"?`
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
              ${ot.length?"":'<p class="pacom-row-sub">暂无遥测数据</p>'}
              ${ot.map(ve=>`
                  <div class="pacom-control-box" style="padding:8px 10px; gap:2px;">
                    <span class="pacom-row-sub">${De(ve.label)}</span>
                    <strong style="font-size:13px; font-weight:500;">${De(ve.value)}</strong>
                  </div>`).join("")}
            </div>

            ${ie&&T?`
                <div class="pacom-schematic-strip" aria-label="暖通工况简图">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px;">
                    <span role="heading" aria-level="3" style="color:var(--pacom-text-primary);">实时气流工况示意</span>
                    <span class="pacom-row-sub">${Z.connectivity==="online"?"制冷运转":"通信离线"}</span>
                  </div>
                  <svg viewBox="0 0 300 44" style="width:100%; height:44px; display:block;">
                    <line x1="10" y1="22" x2="290" y2="22" stroke="var(--pacom-stroke-light)" stroke-width="2" stroke-dasharray="4 3" />
                    <rect x="12" y="10" width="46" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-stroke-light)" />
                    <text x="35" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-secondary)">回风 ${De(Z.telemetry.temp?.value??"23.8")}°</text>
                    <rect x="80" y="8" width="54" height="28" rx="6" fill="${Z.connectivity==="online"?"var(--pacom-surface-primary)":"var(--pacom-surface-recessed)"}" stroke="${Z.connectivity==="online"?"var(--pacom-status-online)":"var(--pacom-stroke-light)"}" />
                    <text x="107" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">${Z.connectivity==="online"?"冷盘管 开":"盘管 离线"}</text>
                    <circle cx="172" cy="22" r="13" fill="var(--pacom-surface-card)" stroke="${Z.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-stroke-light)"}" stroke-width="1.5" />
                    <text x="172" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">风机</text>
                    <rect x="208" y="10" width="78" height="24" rx="6" fill="var(--pacom-surface-card)" stroke="var(--pacom-accent-solid)" />
                    <text x="247" y="25" text-anchor="middle" font-size="10" fill="var(--pacom-text-primary)">送风 ${E.toFixed(1)}°C</text>
                  </svg>
                </div>`:""}

            ${$e||ie?`
                <div class="pacom-control-box">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span role="heading" aria-level="3" style="font-size:13px;">实时控制（网关逐设备回读）</span>
                    ${U&&s?`<button type="button" class="pacom-btn pacom-btn--ghost" style="height:24px; padding:0 8px; font-size:12px;" data-release-override="${De(Z.id)}">恢复自动策略</button>`:s?"":'<span class="pacom-badge pacom-badge--neutral">只读</span>'}
                  </div>
                  ${Z.connectivity==="offline"?'<div class="pacom-row-sub" style="color:var(--pacom-status-warning);">当前设备离线，下发后将返回网关回读超时回执。</div>':""}
                  ${$e?`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="true" ${s&&Ia(Z,"lighting.power")&&!le?"":"disabled"}>开灯</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="lighting.power" data-ctrl-val="false" ${s&&Ia(Z,"lighting.power")&&!le?"":"disabled"}>关灯</button>
                      </div>
                      <label style="font-size:12px; display:flex; flex-direction:column; gap:4px;">
                        亮度目标：<strong>${oe===null&&!T?"待选择":`${te}%`}</strong>
                        <input type="range" name="ctrlDimming" min="0" max="100" step="10" value="${te}" data-ctrl-slider="lighting.dimming" ${s&&Ia(Z,"lighting.dimming")&&!le?"":"disabled"} />
                      </label>`:`
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="true" ${s&&Ia(Z,"hvac.power")&&!le?"":"disabled"}>开机</button>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.power" data-ctrl-val="false" ${s&&Ia(Z,"hvac.power")&&!le?"":"disabled"}>关机</button>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:12px;">设定温度：</span>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${E-.5}" ${s&&Ia(Z,"hvac.setpoint")&&typeof h=="number"&&!le?"":"disabled"}>-0.5°C</button>
                        <strong>${E.toFixed(1)}°C</strong>
                        <button type="button" class="pacom-btn" data-ctrl-cmd="hvac.setpoint" data-ctrl-val="${E+.5}" ${s&&Ia(Z,"hvac.setpoint")&&typeof h=="number"&&!le?"":"disabled"}>+0.5°C</button>
                      </div>`}
                </div>`:""}

            ${O?`
                <div class="pacom-control-box">
                  <div style="font-size:12px; font-weight:500;">最近批次：<code>${De(O.batchId)}</code></div>
                  <div class="pacom-receipt-list">
                    ${O.receipts.map(ve=>{const at=ap[ve.status]??{text:ve.status,badge:"pacom-badge--neutral"};return`
                          <div class="pacom-receipt-item">
                            <div>
                              <div><strong>${De(ve.deviceId)}</strong> ｜ ${De(ve.command)} → ${De(ve.targetValue)}</div>
                              ${ve.errorMessage?`<div style="color:var(--pacom-status-critical);">${De(ve.errorMessage)}</div>`:""}
                            </div>
                            <span class="pacom-badge ${at.badge}">${at.text}</span>
                          </div>`}).join("")}
                  </div>
                </div>`:""}`:Ie==="trend"?`
              <div class="pacom-control-box" style="padding:10px 12px; gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pacom-row-sub">近 24 小时趋势（${$e?"亮度 %":ie?"温度 °C":Z.category==="sensor"?"室内温度 °C":"链路延迟 ms"}）</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-timeseries="${De(Z.id)}">查看完整时序 →</button>
                </div>
                ${T?`<svg viewBox="0 0 280 48" style="width:100%; height:48px; display:block;">
                  <line x1="0" y1="24" x2="280" y2="24" stroke="var(--pacom-stroke-light)" stroke-dasharray="3 3" />
                  <polyline fill="none" stroke="${Z.connectivity==="online"?"var(--pacom-accent-solid)":"var(--pacom-status-offline)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${$e?"0,38 40,38 80,16 120,12 160,14 200,20 240,14 280,16":ie?"0,28 40,30 80,25 120,20 160,18 200,22 240,24 280,20":"0,24 40,25 80,23 120,21 160,20 200,22 240,21 280,22"}" />
                </svg>`:'<span class="pacom-row-sub">暂无已接入的历史趋势</span>'}
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span role="heading" aria-level="3" style="font-size:12px;">本机活跃告警与未结工单</span>
                  <button type="button" class="pacom-btn pacom-btn--ghost" style="height:22px; padding:0 6px; font-size:12px;" data-go-alarms="1">告警工单 →</button>
                </div>
                ${de.length===0&&ue.length===0?`<div class="pacom-row-sub">${qe||me?"告警或工单读取不完整":"当前设备没有未处理告警或未结工单。"}</div>`:`${de.map(ve=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${De(ve.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${De(ve.title)}</span>
                            <span class="pacom-badge pacom-badge--warning">去诊断 →</span>
                          </button>`).join("")}${ue.map(ve=>`
                          <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-wo-id="${De(ve.id)}">
                            <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${De(ve.title)}</span>
                            <span class="pacom-badge pacom-badge--accent">查看工单 →</span>
                          </button>`).join("")}`}
              </div>`:`
              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">上下游拓扑关系（Twin Relationships）</span>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:12px;">
                  <span class="pacom-badge pacom-badge--neutral">${De(Ye)}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--accent">${De(Cl(Z))}</span>
                  <span class="pacom-row-sub">→</span>
                  <span class="pacom-badge pacom-badge--online">${De(He(Z.logicalZoneId).replace(/^(?:\d+F|B\d+|RF)\s*/i,""))}</span>
                </div>
              </div>

              <div class="pacom-control-box" style="gap:6px;">
                <span role="heading" aria-level="3" style="font-size:12px;">关联竣工图纸与设备手册</span>
                ${Ve?`<div class="pacom-info-banner">${De(Ve)}</div>`:""}
                ${it.length===0?`<div class="pacom-row-sub">${fe?De(fe):"当前楼层尚未上传竣工图纸或设备手册。"}</div>`:it.map(ve=>`
                          <div class="pacom-receipt-item">
                            <span style="font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${De(ve.name)}">${De(ve.name)}</span>
                            <button type="button" class="pacom-btn" style="height:24px; padding:0 8px; font-size:11px;" data-drawer-doc-id="${De(ve.id)}">查阅</button>
                          </div>`).join("")}
              </div>

              <details class="pacom-tech-details" open>
                <summary><span>技术标识与硬件绑定</span>${Fe("chevron-down",12)}</summary>
                <div class="pacom-kv-grid">
                  <span class="pacom-kv-label">设备编号</span><span><code>${De(Z.id)}</code> ｜ v${Z.version}</span>
                  <span class="pacom-kv-label">图上点位</span><span>${Z.planPoint?`x=${Z.planPoint.x.toFixed(2)}, y=${Z.planPoint.y.toFixed(2)} (图 v${Z.planPoint.planVersion})`:"未标记"}</span>
                  <span class="pacom-kv-label">物理安装</span><span>${Z.physicalInstalled?"现场已确认":"待现场复核"}</span>
                  <span class="pacom-kv-label">硬件绑定</span><span>${Z.hardwareBinding?`${Z.hardwareBinding.protocol.toUpperCase()} ｜ ${Z.hardwareBinding.networkAddress}`:"未绑定"}</span>
                </div>
              </details>`}
      </aside>
    `}function Ca(Z,$e){const ie=Le==="week",oe=Q.flatMap(h=>{const E=h.telemetry.temp;return h.connectivity==="online"&&E&&!E.stale&&(!E.unit||["°C","℃","C"].includes(E.unit))&&typeof E.value=="number"&&Number.isFinite(E.value)?[E.value]:[]}),te=oe.length?`${Number((oe.reduce((h,E)=>h+E,0)/oe.length).toFixed(1))}°C`:"暂无数据";return{isWeek:ie,periodTitle:ie?"本周运行汇总简报":"今日值班晨报",filename:ie?"pacom-weekly-briefing.txt":"pacom-daily-briefing.txt",weatherLine:T?"广州 26°C 多云 ｜ 湿度 64% ｜ 舒适度达标 96.2%":"室外气象：暂无数据 ｜ 舒适度：暂无数据",energyLabel:ie?"本周累计节能":"昨日能耗偏差",energyValue:T?ie?"-7.1%（省 ¥342）":"-6.4%（省 ¥48）":"暂无数据",tempDisplay:te,onlineDisplay:pe("devices",`${Z}/${Q.length}`),alarmDisplay:pe("alarms",$e),offlineCount:pe("devices",Q.filter(h=>h.connectivity==="offline").length),overrideCount:Q.filter(h=>H.has(h.id)).length,openWorkOrderCount:pe("orders",_e.filter(h=>h.status!=="closed").length)}}function ba(Z,$e){if(!ye)return"";const ie=Ca(Z,$e),oe=xe.filter(te=>te.status==="active").slice(0,2);return`
      <div class="pacom-briefing-pop" style="width:420px; top:48px; right:20px;" role="dialog" aria-label="运行简报" data-role="briefing-pop">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <strong role="heading" aria-level="2" style="font-size:14px;">${De(Ze(y))} ${ie.periodTitle}</strong>
            <div class="pacom-row-sub">${De(ie.weatherLine)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <div class="pacom-tabs" role="group" aria-label="值班简报期间">
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${!ie.isWeek}" data-briefing-period="today">今日值班</button>
              <button type="button" class="pacom-tab" style="height:24px; padding:0 8px; font-size:12px;" aria-pressed="${ie.isWeek}" data-briefing-period="week">本周汇总</button>
            </div>
            <button type="button" class="pacom-drawer-close" data-toggle-briefing="1" aria-label="关闭简报">${Fe("x",16)}</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">${ie.energyLabel}</span><strong style="color:${T?"var(--pacom-status-online)":"var(--pacom-text-secondary)"};">${De(ie.energyValue)}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">当前测点均温 / 在线设备</span><strong>${De(ie.tempDisplay)} ｜ ${ie.onlineDisplay}</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">待处理告警 / 离线</span><strong style="color:var(--pacom-status-warning);">${ie.alarmDisplay} 告警 ｜ ${ie.offlineCount} 离线</strong></div>
          <div class="pacom-control-box" style="padding:8px 10px; gap:2px;"><span class="pacom-row-sub">本次确认覆盖 / 未结工单</span><strong>${ie.overrideCount} 覆盖 ｜ ${ie.openWorkOrderCount} 工单</strong></div>
        </div>
        ${oe.length>0?`<div style="display:flex; flex-direction:column; gap:5px;">
                <span class="pacom-row-sub" role="heading" aria-level="3">优先关注事项（点击直达）</span>
                ${oe.map(te=>`
                    <button type="button" class="pacom-receipt-item" style="border:0; width:100%; text-align:left; cursor:pointer;" data-go-alarm-id="${De(te.id)}">
                      <span style="font-size:12px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${De(te.title)}</span>
                      <span class="pacom-badge pacom-badge--warning">去处置 →</span>
                    </button>`).join("")}
              </div>`:""}
        <div style="display:flex; justify-content:space-between; gap:8px;">
          <button type="button" class="pacom-btn" data-export-briefing="1">导出简报 (.txt)</button>
          <button type="button" class="pacom-btn pacom-btn--primary" data-go-alarms="1">进入告警工单 →</button>
        </div>
      </div>
    `}function At(){if(fs(e,At)||f&&S.deferWhileComposing(At))return;if(g.disconnect(),be){_a(e,"home",{scrollContext:[y],body:`<div class="pacom-workspace-tools">${S.render({placement:"content",tree:n,session:a,scope:y,isOpen:f})}</div><p class="pacom-empty" role="status">正在读取当前空间…</p>`}),ua();return}if(n.projects.length===0){const h=a.scope.canEditDeployment&&a.scope.visibleModules.includes("deployment");_a(e,"home",{scrollContext:[y],body:cn(h,!!t.createProject,"layers","home")}),e.querySelector("[data-go-create-first-project]")?.addEventListener("click",()=>{window.location.hash="#deployment?sec=projects&new=project"}),e.querySelector("[data-go-account]")?.addEventListener("click",()=>{window.location.hash="#account"});return}const Z=xe.filter(h=>h.status==="active").length,$e=Q.filter(h=>h.connectivity==="online").length,ie=Ca($e,Z),oe=[];qe&&oe.push(qe),me&&oe.push(me),C.length>0&&oe.push(...C);const te=ie.tempDisplay!=="暂无数据"?`${ie.onlineDisplay} 在线 ｜ ${ie.tempDisplay} ｜ 简报`:`${ie.onlineDisplay} 在线 ｜ 简报`;_a(e,"home",{scrollContext:[y],body:`
          <div class="pacom-workspace-tools">
            ${S.render({placement:"content",tree:n,session:a,scope:y,alarmFloorIds:Array.from(new Set(xe.filter(h=>h.status==="active").map(h=>h.floorId))),isOpen:f})}
            <div class="pacom-workspace-actions">
              ${V?'<span class="pacom-badge pacom-badge--warning"><span class="pacom-dot pacom-dot--warning"></span>设备数据异常</span>':`<button type="button" class="pacom-pulse-btn" data-toggle-briefing="1" aria-expanded="${ye}" title="点击查看运行简报">
                      <span class="pacom-dot ${oe.length>0?"pacom-dot--warning":"pacom-dot--online"}"></span>
                      <span>${De(te)}</span>
                      <span style="display:inline-flex; color:var(--pacom-text-secondary);">${np}</span>
                    </button>`}
            </div>
            ${ba($e,Z)}
          </div>

        ${et?'<p class="pacom-info-banner" role="status">实时连接已中断，重连后将重新读取设备和回执。</p>':""}
        ${J?`<p class="pacom-info-banner" role="status">${De(J)}</p>`:""}

        <div class="pacom-home-pane-switch pacom-tabs" role="group" aria-label="首页视图">
          <button type="button" class="pacom-tab" data-home-pane="list" aria-pressed="${ge==="list"}">列表</button>
          <button type="button" class="pacom-tab" data-home-pane="canvas" aria-pressed="${ge==="canvas"}">${y.level==="floor"?"楼层图":y.level==="building"?"楼宇图":"地图"}</button>
        </div>
        <div class="pacom-home-split" data-pane="${ge}">
          ${La(Z)}
          <div class="pacom-splitter" role="separator" tabindex="0" aria-controls="home-directory" aria-label="调整首页列表宽度" aria-orientation="vertical"></div>
          <section class="pacom-spatial-stage">
          ${oe.length>0?`<div class="pacom-alert-banner" data-role="partial-load-banner" style="position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:22; max-width:min(760px, 90%);">
                  部分数据读取受限或失败：${De(oe.slice(0,3).join("；"))}${oe.length>3?` 等 ${oe.length} 项`:""}
                </div>`:""}
          ${Vt()}
          ${Ta()}
          ${zt($e,Z)}
          ${Pa()}
          </section>
        </div>
    `}),na()}function ua(){S.bind(e,{onToggle:()=>{f=!f,f&&(ye=!1),At(),f&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{f=!1},onPick:Z=>{he(Z,"picker")}})}function Bt(){we=!1,Oe&&(ge=Oe.pane),At();const Z=e.querySelector(".pacom-list");Z&&Oe&&(Z.scrollTop=Oe.scrollTop);const $e=Oe?.attribute??"data-pin-device",ie=Oe?.value??se,oe=[...e.querySelectorAll("["+$e+"]")].find(h=>h.getAttribute($e)===ie),te=e.querySelector("button.pacom-path-trigger")??e.querySelector("#home-content");(oe?.getClientRects().length?oe:te)?.focus({preventScroll:!0}),Oe=void 0}function na(){ua(),e.querySelectorAll("[data-nav-scope]").forEach(te=>{te.addEventListener("click",h=>{if(h.stopPropagation(),te.dataset.navScope){const E=$i(te.dataset.navScope);E.level==="floor"&&(ge="canvas"),he(E)}})}),g.bind(e),e.querySelectorAll("[data-home-pane]").forEach(te=>{te.addEventListener("click",()=>{ge=te.dataset.homePane==="canvas"?"canvas":"list",At(),e.querySelector(`[data-home-pane="${ge}"]`)?.focus({preventScroll:!0})})}),e.querySelectorAll("[data-hud-tab]").forEach(te=>{te.addEventListener("click",()=>{x=te.dataset.hudTab,m="",At(),e.querySelector(`[data-hud-tab="${x}"]`)?.focus({preventScroll:!0})})}),e.querySelector("[data-clear-directory]")?.addEventListener("click",()=>{m="",At(),e.querySelector('[data-role="search"]')?.focus()});const Z=e.querySelector('[data-role="search"]');Va(Z,te=>{m=te.currentTarget.value,Jt()}),e.querySelector('[data-role="category"]')?.addEventListener("change",te=>{b=te.currentTarget.value,At()}),e.querySelectorAll("[data-filter-zone]").forEach(te=>{te.addEventListener("click",h=>{h.stopPropagation(),w=te.dataset.filterZone??"all",At()})});for(const te of["data-select-device","data-pin-device","data-locate-device"])e.querySelectorAll("["+te+"]").forEach(h=>{h.addEventListener("click",E=>{const U=h.getAttribute(te);!U||!Q.some(de=>de.id===U)||(E.stopPropagation(),Oe={attribute:te,value:U,pane:te==="data-pin-device"?"canvas":"list",scrollTop:e.querySelector(".pacom-list")?.scrollTop??0},se=U,we=!0,ge="canvas",f=!1,ye=!1,At(),e.querySelector('[data-role="close-drawer"]')?.focus({preventScroll:!0}))})});e.querySelectorAll("[data-check-device]").forEach(te=>{te.addEventListener("change",()=>{const h=te.dataset.checkDevice;h&&(te.checked&&Q.some(E=>E.id===h&&Ia(E,"lighting.power"))?z.add(h):z.delete(h),At(),[...e.querySelectorAll("[data-check-device]")].find(E=>E.dataset.checkDevice===h)?.focus({preventScroll:!0}))})}),e.querySelector('[data-role="close-drawer"]')?.addEventListener("click",Bt),e.querySelectorAll("[data-drawer-tab]").forEach(te=>{te.addEventListener("click",()=>{Ie=te.dataset.drawerTab??"control",Ve="",At()})}),e.querySelectorAll("[data-drawer-doc-id]").forEach(te=>{te.addEventListener("click",async()=>{const h=te.dataset.drawerDocId??"",E=Je.find(Ue=>Ue.id===h);if(!E)return;const U=A,de=se,ue=()=>!$&&U===A&&we&&Ie==="profile"&&se===de;try{const Ue=await Ir(t,E);if(!ue())return;jr(E.name,Ue.blob),Ve="已下载「"+E.name+"」。"}catch(Ue){if(!ue())return;Ve="附件读取失败。"+(Ue instanceof Error?Ue.message:String(Ue))}At()})}),e.querySelectorAll("[data-briefing-period]").forEach(te=>{te.addEventListener("click",()=>{Le=te.dataset.briefingPeriod??"today",At()})}),e.querySelectorAll("[data-go-alarm-id]").forEach(te=>{te.addEventListener("click",()=>{const h=te.dataset.goAlarmId??"",E=xe.find(U=>U.id===h)?.floorId;window.location.hash=h&&E?"#alarms?"+new URLSearchParams({alarm:h,floor:E}):"#alarms"})}),e.querySelectorAll("[data-go-wo-id]").forEach(te=>{te.addEventListener("click",()=>{const h=te.dataset.goWoId??"",E=_e.find(U=>U.id===h)?.floorId;window.location.hash=h&&E?"#alarms?"+new URLSearchParams({wo:h,floor:E}):"#alarms"})}),e.querySelector("[data-release-override]")?.addEventListener("click",te=>{const h=te.currentTarget.dataset.releaseOverride;h&&Nt([h],"device.restore_auto",!0)}),e.querySelectorAll("[data-zone-power]").forEach(te=>{te.addEventListener("click",h=>{h.stopPropagation();const E=te.dataset.zonePower,U=te.dataset.zoneVal==="true";if(!E)return;const de=Q.filter(Ue=>Ue.logicalZoneId===E&&Ue.category==="lighting").map(Ue=>Ue.id),ue=Q.filter(Ue=>Ue.logicalZoneId===E&&Ue.category==="hvac").map(Ue=>Ue.id);de.length?Nt(de,"lighting.power",U):ue.length&&Nt(ue,"hvac.power",U)})}),e.querySelectorAll("[data-go-alarms]").forEach(te=>{te.addEventListener("click",()=>{window.location.hash="#alarms"})}),e.querySelectorAll("[data-go-analysis]").forEach(te=>{te.addEventListener("click",()=>{const h=te.dataset.goAnalysis||"energy";window.location.hash=`#analysis?cat=${encodeURIComponent(h)}`})}),e.querySelectorAll("[data-go-timeseries]").forEach(te=>{te.addEventListener("click",()=>{const h=te.dataset.goTimeseries||"";window.location.hash=`#analysis?tab=timeseries&device=${encodeURIComponent(h)}`})}),e.querySelectorAll("[data-toggle-briefing]").forEach(te=>{te.addEventListener("click",h=>{h.stopPropagation(),ye=!ye,ye&&(f=!1),At()})}),e.querySelector("[data-export-briefing]")?.addEventListener("click",()=>{const te=Q.filter(Ye=>Ye.connectivity==="online").length,h=xe.filter(Ye=>Ye.status==="active").length,E=Ca(te,h),U=[`PACOM Station ${E.periodTitle}（${Ze(y)}）`,`生成时间：${new Date().toLocaleString("zh-CN")}`,E.weatherLine,`${E.energyLabel}：${E.energyValue}`,`当前有效测点均温：${E.tempDisplay}`,`设备在线：${E.onlineDisplay}（离线 ${E.offlineCount} 台）`,`待处理告警：${E.alarmDisplay}`,`本次确认人工覆盖：${E.overrideCount} 台 ｜ 未结工单：${E.openWorkOrderCount} 项`].join(`
`),de=new Blob([U],{type:"text/plain;charset=utf-8;"}),ue=URL.createObjectURL(de),Ue=document.createElement("a");Ue.href=ue,Ue.download=E.filename,Ue.click(),URL.revokeObjectURL(ue)}),e.querySelectorAll("[data-ctrl-cmd]").forEach(te=>{te.addEventListener("click",()=>{if(!se||!te.dataset.ctrlCmd)return;const h=te.dataset.ctrlVal??"",E=h==="true"?!0:h==="false"?!1:Number(h);Nt([se],te.dataset.ctrlCmd,E)})});const $e=e.querySelector("[data-ctrl-slider]");dc($e),$e?.addEventListener("change",te=>{const h=te.currentTarget;!se||!h.dataset.ctrlSlider||Nt([se],h.dataset.ctrlSlider,Number(h.value))}),e.querySelectorAll("[data-batch-cmd]").forEach(te=>{te.addEventListener("click",()=>{const h=Array.from(z),E=te.dataset.batchVal??"",U=E==="true"?!0:E==="false"?!1:E;Nt(h,te.dataset.batchCmd,U)})}),e.querySelectorAll("[data-ack-alarm]").forEach(te=>{te.addEventListener("click",async()=>{if(!te.dataset.ackAlarm||y.level!=="floor"||!l||!xe.some(de=>de.id===te.dataset.ackAlarm)||te.disabled)return;te.disabled=!0;const h=y.floorId,E=A;let U=!1;try{await t.acknowledgeAlarm(te.dataset.ackAlarm,"首页快速确认"),U=!0;const de=await t.listAlarms(h);if($||E!==A||y.level!=="floor"||y.floorId!==h)return;Se=de,B(h),J="",q.alarms.delete(h),qe=null,At()}catch(de){if($||E!==A)return;U&&(qe=F(de,"告警列表"),q.alarms.add(h)),J=U?"已确认，告警列表刷新失败。":F(de,"告警确认"),At()}})}),e.querySelectorAll("[data-canvas-layer]").forEach(te=>{te.addEventListener("click",()=>{const h=te.dataset.canvasLayer;h&&(R=h,At())})}),e.querySelectorAll("[data-zoom]").forEach(te=>{te.addEventListener("click",()=>{const h=te.dataset.zoom;h==="in"?ee=Math.min(2.6,Number((ee+.2).toFixed(2))):h==="out"?ee=Math.max(.6,Number((ee-.2).toFixed(2))):(ee=1,ze=0,rt=0),Ct()})}),e.querySelector('[data-role="elevation-scrubber"]')?.addEventListener("wheel",te=>{te.preventDefault();const h=y;if(h.level!=="building"&&h.level!=="floor")return;const E=re(h.buildingId),U=[...c?[{level:"building",projectId:h.projectId,buildingId:h.buildingId}]:[],...E.map(Ue=>({level:"floor",projectId:h.projectId,buildingId:h.buildingId,floorId:Ue.id}))],de=U.findIndex(Ue=>Ue.level==="building"?h.level==="building":Ue.level==="floor"&&h.level==="floor"&&Ue.floorId===h.floorId);if(de<0)return;const ue=Math.max(0,Math.min(U.length-1,de+(te.deltaY>0?1:-1)));ue!==de&&U[ue]&&he(U[ue])},{passive:!1});const oe=e.querySelector('[data-role="canvas-stage"]');if(oe&&!V){let te=!1,h=!1,E=0,U=0,de=0,ue=0;oe.addEventListener("pointerdown",Ye=>{Ye.target?.closest("button, [data-filter-zone], input, select, .pacom-drawer")||(te=!0,h=!1,E=Ye.clientX,U=Ye.clientY,de=ze,ue=rt,oe.classList.add("is-panning"),oe.setPointerCapture?.(Ye.pointerId))}),oe.addEventListener("pointermove",Ye=>{if(!te)return;const it=Ye.clientX-E,yt=Ye.clientY-U;(Math.abs(it)>3||Math.abs(yt)>3)&&(h=!0),ze=de+it,rt=ue+yt,Ct()});const Ue=()=>{te&&(te=!1,oe.classList.remove("is-panning"),!h&&(f||ye)&&(f=!1,ye=!1,At()))};oe.addEventListener("pointerup",Ue),oe.addEventListener("pointercancel",Ue),oe.addEventListener("wheel",Ye=>{Ye.preventDefault();const it=Ye.deltaY<0?.12:-.12;ee=Math.max(.6,Math.min(2.6,Number((ee+it).toFixed(2)))),Ct()},{passive:!1}),oe.addEventListener("dblclick",Ye=>{Ye.target?.closest("button")||(ee=1,ze=0,rt=0,Ct())})}else e.querySelector(".pacom-spatial-stage")?.addEventListener("click",te=>{te.target?.closest("button, [data-filter-zone], input, select, .pacom-space-popover, .pacom-briefing-pop")||(f||ye)&&(f=!1,ye=!1,At())})}const gt=Z=>{if(Z.key==="Escape")if(f||ye){const $e=f?"button.pacom-path-trigger":"[data-toggle-briefing]";f=!1,ye=!1,At(),e.querySelector($e)?.focus({preventScroll:!0})}else we&&Bt()};return e.addEventListener("keydown",gt),await he(y,"initial"),()=>{$=!0,g.disconnect(),A+=1,nt&&(nt(),nt=null),e.removeEventListener("keydown",gt)}}const sp=new Set(["lighting","hvac","alarm_rules"]),Ml={lighting:"照明",hvac:"暖通",alarm_rules:"告警",cbm:"工时维保"},ts=[{id:"comfort",title:"舒适优先",badge:"100% 准点达温",desc:"所有功能区在入驻时刻前全部达到设定温度，适合重要接待与精密实验时段。",estSaving:"预计节能 4%–6%",predictedStart:"08:02（提前 28 分钟）",savedHours:"2.4 小时"},{id:"balanced",title:"均衡节能（推荐）",badge:"动态预冷/预热",desc:"结合室外气象与历史热特性智能推迟开机，兼顾实验与办公舒适度。",estSaving:"预计节能 10%–14%",predictedStart:"08:12（推迟 18 分钟）",savedHours:"6.5 小时"},{id:"savings",title:"极致节能",badge:"无人区零新风",desc:"优先保障核心有人员区域，非占用区自动切入值守温区并降低新风负荷。",estSaving:"预计节能 16%–22%",predictedStart:"08:21（推迟 27 分钟）",savedHours:"10.8 小时"}];function ip(e){const t=new Set;for(const a of e.actions)a.command.startsWith("lighting")?t.add("照明"):a.command.startsWith("hvac")?t.add("暖通"):t.add("综合");return Array.from(t)}function lp(e,t,a){const n=a?"var(--pacom-accent-solid)":"var(--pacom-text-muted)";return`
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
  `}function Fl(e,t){return e?t.startsWith("lighting.")&&e.category!=="lighting"?{ok:!1,error:`设备「${e.name}」不支持照明指令（${t}）。`}:t.startsWith("hvac.")&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」不支持暖通空调指令（${t}）。`}:e.category!=="lighting"&&e.category!=="hvac"?{ok:!1,error:`设备「${e.name}」为只读或基础设施类型，不支持场景控制指令。`}:{ok:!0}:{ok:!1,error:"目标设备不存在或不属于当前目标楼层。"}}function _r(e){return e?.category==="hvac"?[{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]:e?.category==="lighting"?[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"}]:[{value:"lighting.dimming",label:"照明调光 (%)",defaultVal:"60"},{value:"lighting.power",label:"照明开关 (true/false)",defaultVal:"true"},{value:"hvac.setpoint",label:"空调设温 (°C)",defaultVal:"24"}]}function as(e){const a=_r(e)[0];return{deviceId:e?.id??"",command:a.value,targetValue:a.defaultVal}}function rp(e){return e.receipts.length?e.receipts.some(t=>t.status==="timeout"||t.status==="failed"||t.status==="rejected")?"timeout":e.receipts.every(t=>t.status==="verified_success")?"verified":"pending":"pending"}function _l(e,t){if(!e.batchId||e.floorId!==t.floorId)throw new Error("场景回执范围不一致。");const a=[...t.actions];for(const n of e.receipts){const s=a.findIndex(l=>l.deviceId===n.deviceId&&l.command===n.command&&l.targetValue===n.targetValue);if(s<0)throw new Error("场景回执的设备、指令或目标值不一致。");a.splice(s,1)}return a.length||e.receipts.some(n=>!["verified_success","timeout","failed","rejected"].includes(n.status))?"pending":rp(e)}function cp(e,t){const a=t.trim();if(e==="lighting.power"){const s=a.toLowerCase();return s==="true"?{ok:!0,value:!0}:s==="false"?{ok:!0,value:!1}:{ok:!1,error:"照明开关目标值仅支持 true 或 false。"}}if(e==="lighting.dimming"){if(!a)return{ok:!1,error:"照明调光目标值不能为空，请输入 0–100 的数值。"};const s=Number(a);return Number.isFinite(s)?s<0||s>100?{ok:!1,error:`照明调光目标值 ${s} 超出允许范围（0–100%）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的照明调光目标值「${a}」，请输入 0–100 的数值。`}}if(e==="hvac.setpoint"){if(!a)return{ok:!1,error:"空调设定温度不能为空，请输入 16–32°C 的数值。"};const s=Number(a);return Number.isFinite(s)?s<16||s>32?{ok:!1,error:`空调设定温度 ${s}°C 超出允许范围（16–32°C）。`}:{ok:!0,value:s}:{ok:!1,error:`无效的空调设定温度「${a}」，请输入 16–32°C 的数值。`}}if(!a)return{ok:!1,error:`指令 ${e} 的目标值不能为空。`};const n=Number(a);return Number.isFinite(n)?{ok:!0,value:n}:{ok:!1,error:`指令 ${e} 的目标值「${a}」无效。`}}function dp(e,t){const a=e.floors.find(l=>l.id===t);if(!a)return t;const n=e.buildings.find(l=>l.id===a.buildingId);return[(n?e.projects.find(l=>l.id===n.projectId):void 0)?.name,n?.name,a.name].filter(Boolean).join(" / ")}function pp(e,t){const a=e.floors.find(s=>s.id===t);return a?e.buildings.find(s=>s.id===a.buildingId)?.projectId??"":""}function Dl(e,t){if(t.level==="floor"&&e.floors.some(n=>n.id===t.floorId)){const n=e.floors.find(i=>i.id===t.floorId),s=e.buildings.find(i=>i.id===n.buildingId);return{projectId:s?.projectId??"",scopeFloorIds:[n.id],defaultCreateFloorId:n.id,scopeLabel:[s?.name,n.name].filter(Boolean).join(" ")||n.name}}if(t.level==="building"&&e.buildings.some(n=>n.id===t.buildingId)){const n=e.buildings.find(l=>l.id===t.buildingId),s=e.floors.filter(l=>l.buildingId===n.id).map(l=>l.id);return{projectId:n.projectId,scopeFloorIds:s,defaultCreateFloorId:s[0]??"",scopeLabel:n.name}}if(t.level==="project"&&e.projects.some(n=>n.id===t.projectId)){const n=e.projects.find(i=>i.id===t.projectId),s=new Set(e.buildings.filter(i=>i.projectId===n.id).map(i=>i.id)),l=e.floors.filter(i=>s.has(i.buildingId)).map(i=>i.id);return{projectId:n.id,scopeFloorIds:l,defaultCreateFloorId:l[0]??"",scopeLabel:n.name}}return{projectId:"",scopeFloorIds:e.floors.map(n=>n.id),defaultCreateFloorId:"",scopeLabel:"全部项目"}}const ns={projectId:"",calendar:{projectId:"",version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]};async function up(e,t,a){let n=Ga();const s=ao();let l=!1;const i=await t.getSpatialTree(),d=Za(i,a.scope);let v=Dl(d,n),k=v.projectId,c=v.scopeFloorIds,p=v.defaultCreateFloorId,y=v.scopeLabel,x=[],g=ns,S=[];const f=new Map,m=new Set,b=new Map;function w(){m.clear(),b.forEach(je=>je()),b.clear()}let M=0,Y=!1,X=!1,ce="",ae="manual",G="balanced",se="all",we=null,Oe="",ge=!1,Ie="",Ve="",ye=!1,Le=!1,R="all",T=null,H="",z="";const Q=t.mode==="demo",xe=new Set,_e=new Map;let Je=0,O="",V=Q?[{id:"ov-hvac-01",name:"东侧实验区 FCU-01",reason:"现场手动设为 22.5°C（剩 2h 18m 自动释放）"}]:[];const qe=Q?[{id:"cmd-1",at:"今日 12:15",source:"自动排程",device:"西侧办公区主照明",action:"调光 → 50%",status:"verified"},{id:"cmd-2",at:"今日 10:42",source:"条件联动",device:"东侧实验区 FCU-01",action:"节能设定 → 24.5°C",status:"overridden"},{id:"cmd-3",at:"今日 08:12",source:"自动排程",device:"当前楼层空调机组",action:"OSS 动态预冷启动",status:"verified"},{id:"cmd-4",at:"昨日 21:30",source:"自动排程",device:"西侧办公区 VAV-02",action:"夜间关停",status:"timeout"}]:[],me=Q?[{id:"cbm-fcu-01",name:"FCU 滤网清洗与风机轴承检查",equipment:"东侧实验区 FCU-01",runtimeHours:482,thresholdHours:500,enabled:!0,lastReset:"2026-09-14（CMMS 关单自动重置）"},{id:"cbm-vav-02",name:"VAV 执行器行程标定与风阀巡检",equipment:"西侧办公区 VAV-02",runtimeHours:310,thresholdHours:600,enabled:!0,lastReset:"2026-10-02（CMMS 关单自动重置）"}]:[];let C=[];function A(){return p?f.get(p)??[]:[]}function K(){return Q?[{id:"sch-morning",name:"工作日早间预冷与公区启动",windowLabel:`周一至周五 ｜ ${g.calendar.workdayStart} – ${g.calendar.workdayEnd}（节假日跳过）`,scope:`${y} 全部空调与公区照明`,ossManaged:!0,startHour:8.5,endHour:18.5,enabled:!0},{id:"sch-noon",name:"午间办公区柔光节能（50%）",windowLabel:"周一至周五 ｜ 12:15 – 13:45",scope:`${y} 开放办公区照明`,ossManaged:!1,startHour:12.25,endHour:13.75,enabled:!0},{id:"sch-night",name:"夜间值守巡检与非必要回路关闭",windowLabel:`每日 ｜ ${g.calendar.nightGuardStart} – 次日 ${g.calendar.nightGuardEnd}`,scope:`${y} 非实验室区域`,ossManaged:!1,startHour:21.5,endHour:6.5,enabled:!0}]:[]}let be=[];async function J(){const je=++M,Te=[...c],Se=k;X=!0,w();let Ce=!1;const[B,q,pe]=await Promise.all([Promise.allSettled(Te.map(et=>t.listScenes(et))),Se?t.getRuntimeSettings(Se).catch(()=>(Ce=!0,ns)):Promise.resolve(ns),Promise.allSettled(Te.map(et=>t.getFloorDevices(et)))]);if(Y||je!==M)return;xe.clear();const _=[];Se&&(q.projectId!==Se||q.rules.some(et=>et.projectId!==Se))&&(Ce=!0),Je=B.filter(et=>et.status==="rejected").length,Ce&&_.push("项目策略读取失败");const ee=new Map;B.forEach((et,nt)=>{const $=Te[nt];et.status==="fulfilled"&&a.scope.allowedZoneIds?.length&&pe[nt]?.status==="rejected"&&Je++,et.status==="rejected"&&_.push(`${d.floors.find(N=>N.id===$)?.name??$} 场景读取失败`);const F=pe[nt],P=new Set(Ea(F?.status==="fulfilled"?F.value:[],$,a.scope).map(N=>N.id));if(et.status==="fulfilled")for(const N of et.value)N.floorId!==$||a.scope.allowedZoneIds?.length&&!N.actions.every(re=>P.has(re.deviceId))||ee.has(N.id)||ee.set(N.id,N)}),x=Array.from(ee.values()),g=Ce?ns:q,ce=Ce?"":Se,f.clear();const ze=[];Te.forEach((et,nt)=>{const $=pe[nt];$?.status!=="fulfilled"&&(xe.add(et),_.push(`${d.floors.find(P=>P.id===et)?.name??et} 设备读取失败`));const F=$?.status==="fulfilled"?Ea($.value,et,a.scope):[];f.set(et,F),ze.push(...F)}),S=ze,O=_.join("；"),(!p||!Te.includes(p))&&(p=v.defaultCreateFloorId);const rt=A();C=[as(rt[0])],be=K(),X=!1;for(const[et,nt]of _e)Te.includes(nt.scene.floorId)?fe(et,nt.scene.floorId,je):_e.delete(et)}function fe(je,Te,Se){const Ce=async B=>{const q=_e.get(B);if(Y||Se!==M||!q||q.scene.floorId!==Te)return;const pe=++q.revision,_=()=>!Y&&Se===M&&_e.get(B)===q&&q.revision===pe;try{const ee=await t.getControlBatch(B);if(!_())return;if(ee.batchId!==B)throw new Error("返回的回执批次不一致。");const ze=_l(ee,q.scene),rt=qe.find(et=>et.batchId===B);rt&&(rt.status=ze),we?.batchId===B&&(we=ee),ze!=="pending"&&(_e.delete(B),[..._e.values()].some(et=>et.scene.floorId===Te)||(b.get(Te)?.(),b.delete(Te),m.delete(Te)))}catch(ee){if(!_())return;z=ee instanceof Error?ee.message:"回执读取失败。"}le()};if(!b.has(Te)){const B=t.subscribeFloorEvents(Te,q=>{q.type==="control.receipt.updated"&&Ce(q.batchId)},()=>{m.delete(Te);for(const[q,pe]of _e)pe.scene.floorId===Te&&Ce(q)},()=>{!Y&&Se===M&&(m.add(Te),le())});b.set(Te,B)}Ce(je)}await J();function le(){if(fs(e,le)||l&&s.deferWhileComposing(le))return;const je=Oe.trim().toLowerCase(),Te=je?x.filter($=>`${$.name} ${$.description}`.toLowerCase().includes(je)):x,Se=g.rules.filter($=>sp.has($.category)),Ce=se==="all"?Se:se==="cbm"?[]:Se.filter($=>$.category===se),B=se==="all"||se==="cbm",q=R==="issues"?qe.filter($=>$.status!=="verified"):qe,pe=ts.find($=>$.id===G)??ts[1],_=a.scope.canControlDevices,ee=a.scope.canEditScenes,ze=a.scope.canEditSettings,rt=a.scope.activeOverrides.find($=>$.module==="settings"&&$.status==="active");_a(e,"scenes",{scrollContext:[ae,n],body:`
          <div class="pacom-workspace-tools">
            ${s.render({placement:"content",tree:d,session:a,scope:n,isOpen:l})}
            <div class="pacom-workspace-actions">
              ${ae==="rules"?ze?rt?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>':""}
              ${Q?`<button type="button" class="pacom-badge ${V.length>0?"pacom-badge--warning":"pacom-badge--online"}" style="border:0; cursor:pointer; height:26px; padding:0 10px;" data-toggle-overrides="1" title="安全优先级：人工覆盖 > 快捷场景 > 条件联动 > 排程与节能">
                ${V.length>0?`人工覆盖中：${V.length} 台 ${Fe("chevron-down",12)}`:`全部自动托管 ${Fe("check",12)}`}
              </button>`:""}
              <button type="button" class="pacom-btn ${Le?"pacom-btn--primary":""}" data-toggle-cmdlog="1">执行日志（${qe.length}）</button>
              ${ae==="manual"?`<button class="pacom-btn pacom-btn--primary" data-toggle-create="1" ${ee?"":"disabled"}>${ge?"收起表单":"+ 新建场景"}</button>`:ae==="schedule_oss"?'<button class="pacom-btn" data-go-settings="1">调整工作日历 →</button>':""}
            </div>
        ${ye?`
            <div class="pacom-briefing-pop" style="width:380px;" role="dialog" aria-label="人工覆盖设备管理">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:14px;">人工覆盖中设备<span class="pacom-heading-count">（${V.length}）</span></strong>
                  <div class="pacom-row-sub">自动排程与节能策略已暂停，释放后恢复托管</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-overrides="1" aria-label="关闭">${Fe("x",16)}</button>
              </div>
              ${V.length===0?'<div class="pacom-info-banner">当前无人工覆盖设备，所有可控设备均按自动策略运行。</div>':V.map($=>`
                        <div class="pacom-receipt-item">
                          <div>
                            <div style="font-weight:500; font-size:13px;">${o($.name)}</div>
                            <div class="pacom-row-sub">${o($.reason)}</div>
                          </div>
                          <button type="button" class="pacom-btn" data-release-one="${o($.id)}" ${_?"":"disabled"}>恢复自动</button>
                        </div>`).join("")}
              ${V.length>0?`<button type="button" class="pacom-btn pacom-btn--primary" data-release-all-overrides="1" ${_?"":"disabled"}>一键全部恢复自动策略</button>`:""}
            </div>`:""}

          </div>
          <nav class="pacom-subnav" role="tablist" aria-label="场景分类">
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ae==="manual"}" data-scene-tab="manual">快捷场景${Je===0?`（${x.length}）`:Je<c.length?`（已读 ${x.length}）`:""}</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ae==="schedule_oss"}" data-scene-tab="schedule_oss">排程与节能</button>
            <button type="button" class="pacom-subnav-tab" role="tab" aria-selected="${ae==="rules"}" data-scene-tab="rules">条件联动（${Se.length+me.length}）</button>
          </nav>

        ${Le?`
            <aside class="pacom-drawer-side" role="dialog" aria-label="策略指令执行流水">
              <div style="padding:14px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div>
                  <strong role="heading" aria-level="2" style="font-size:15px;">策略执行日志（Viewing Commands）</strong>
                  <div class="pacom-row-sub">自动排程、联动与场景下发的实时回读流水</div>
                </div>
                <button type="button" class="pacom-drawer-close" data-toggle-cmdlog="1" aria-label="关闭执行日志">${Fe("x",16)}</button>
              </div>
              <div style="padding:10px 18px; border-bottom:var(--hw) solid var(--pacom-border-subtle); display:flex; justify-content:space-between; align-items:center;">
                <div class="pacom-tabs" role="group" aria-label="场景日志筛选">
                  <button class="pacom-tab" aria-pressed="${R==="all"}" data-log-filter="all">全部（${qe.length}）</button>
                  <button class="pacom-tab" aria-pressed="${R==="issues"}" data-log-filter="issues">异常与被覆盖</button>
                </div>
                <span class="pacom-row-sub">共 ${q.length} 条</span>
              </div>
              ${!Q&&!q.length?'<p class="pacom-row-sub">本次访问尚无符合条件的执行记录。</p>':""}
              <div style="flex:1; overflow-y:auto; padding:12px 18px; display:flex; flex-direction:column; gap:8px;">
                ${q.map($=>`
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
          ${H?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(H)}</span></div>`:""}
          ${m.size?'<div class="pacom-alert-banner" role="status">场景回执连接已中断，重连后核对未完成的设备。</div>':""}
          ${O?`<div class="pacom-alert-banner" role="status">${o(O)} <button class="pacom-btn" data-retry-scenes>重新读取</button></div>`:""}
          ${z?`<div class="pacom-alert-banner">${o(z)}</div>`:""}

          ${ae==="manual"?`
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

              ${ge?(()=>{const $=A();return`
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
                              <select class="pacom-select" name="createFloorId" data-create-floor aria-label="目标楼层" ${X?"disabled":""}>
                                <option value="" disabled ${p?"":"selected"}>选择目标楼层</option>
                                ${c.map(F=>`<option value="${o(F)}" ${F===p?"selected":""}>${o(dp(d,F))}</option>`).join("")}
                              </select>
                            </div>
                          </div>`:""}
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">场景名称与说明</span>
                          <span class="pacom-setting-desc">例如「实验区午休调光」「重要来访接待模式」</span>
                        </div>
                        <div class="pacom-setting-control" style="width:min(460px,100%); gap:8px;">
                          <input class="pacom-input" name="name" value="${o(Ie)}" placeholder="场景名称" required />
                          <input class="pacom-input" name="description" value="${o(Ve)}" placeholder="联动效果说明" required />
                        </div>
                      </div>
                      <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <span class="pacom-setting-title">联动动作列表（${C.length} 条）</span>
                          <button type="button" class="pacom-btn" data-add-draft-action="1" ${X||$.length===0?"disabled":""}>+ 添加动作行</button>
                        </div>
                        ${$.length===0?'<div class="pacom-info-banner">当前目标楼层暂无可控设备，无法添加场景动作。</div>':C.map((F,P)=>{const N=$.find(Ee=>Ee.id===F.deviceId)??$[0],re=_r(N);return`
                            <div class="pacom-scene-action-fields">
                              <select class="pacom-select" name="draftDevice-${P}" data-draft-dev="${P}" aria-label="目标设备" ${X?"disabled":""}>
                                ${$.map(Ee=>`<option value="${o(Ee.id)}" ${Ee.id===F.deviceId?"selected":""}>${o(Ee.name)}</option>`).join("")}
                              </select>
                              <select class="pacom-select" name="draftCommand-${P}" data-draft-cmd="${P}" aria-label="执行指令" ${X?"disabled":""}>
                                ${re.map(Ee=>`<option value="${Ee.value}" ${F.command===Ee.value?"selected":""}>${o(Ee.label)}</option>`).join("")}
                              </select>
                              <input class="pacom-input" name="draftTargetValue-${P}" data-draft-val="${P}" value="${o(F.targetValue)}" placeholder="目标值" aria-label="目标值" ${X?"disabled":""} />
                              <button type="button" class="pacom-btn pacom-btn--ghost" data-del-draft-action="${P}" ${C.length<=1?"disabled":""}>移除</button>
                            </div>`}).join("")}
                      </div>
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" type="button" data-toggle-create="1">取消</button>
                        <button class="pacom-btn pacom-btn--primary" type="submit" ${!ee||X||!p||$.length===0?"disabled":""}>保存场景</button>
                      </div>
                    </form>
                  </section>`})():""}

              <div class="pacom-table-toolbar" style="padding:0; border:0;">
                <input class="pacom-input" name="sceneSearch" style="max-width:300px;" data-scene-search placeholder="搜索快捷场景名称或说明…" value="${o(Oe)}" aria-label="搜索快捷场景" />
                <span class="pacom-row-sub">${Je?"已读取的场景":`共 ${Te.length} 个一键场景`}</span>
              </div>

              <div class="pacom-scene-grid">
                ${Te.length===0?`<div class="pacom-card" style="grid-column:1/-1;"><div class="pacom-empty-state"><strong>${Je?"当前范围的场景尚未读全":"暂无匹配场景"}</strong><span>可清空搜索条件或点击右上角新建快捷场景。</span></div></div>`:Te.map($=>{const F=ip($),P=$.actions.slice(0,3).map(N=>{const re=S.find(Ne=>Ne.id===N.deviceId)?.name.replace(/^东侧实验区\s*|^西侧办公区\s*/,"")??N.deviceId,Ee=N.command==="lighting.dimming"?`亮度 ${N.targetValue}%`:N.command==="hvac.setpoint"?`设温 ${N.targetValue}°C`:N.targetValue?"开启":"关闭";return`<span class="pacom-badge pacom-badge--neutral">${o(re)} → ${o(Ee)}</span>`}).join("");return`
                            <section class="pacom-card" style="gap:10px;">
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong role="heading" aria-level="2" style="font-size:15px;">${o($.name)}</strong>
                                <div style="display:flex; gap:4px; flex-wrap:wrap;">
                                  ${F.map(N=>`<span class="pacom-badge pacom-badge--accent">${o(N)}</span>`).join("")}
                                  <span class="pacom-badge pacom-badge--neutral">${$.actions.length} 动作</span>
                                </div>
                              </div>
                              <p style="margin:0; font-size:13px; color:var(--pacom-text-secondary); line-height:20px;">${o($.description)}</p>
                              <div style="display:flex; gap:6px; flex-wrap:wrap;">${P}</div>
                              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:8px; border-top:var(--hw) solid var(--pacom-border-subtle); margin-top:auto;">
                                <div class="pacom-row-sub">
                                  最近执行：${o($.lastExecutedAt?$.lastExecutedAt.slice(5,16).replace("T"," "):"尚未执行")}
                                </div>
                                <button class="pacom-btn pacom-btn--primary" data-exec-scene="${o($.id)}" ${_?"":"disabled"}>一键执行</button>
                              </div>
                            </section>`}).join("")}
              </div>`:ae==="schedule_oss"?Q?`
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
                    <span class="pacom-kpi-delta">当前人工覆盖挂起：${V.length} 台</span>
                  </div>
                </div>

                <section class="pacom-section">
                  <div class="pacom-section-head">
                    <h2 class="pacom-section-title">智能启停节能策略（OSS）</h2>
                    <span class="pacom-row-sub">作用于下方标记为「OSS 托管」的排程</span>
                  </div>
                  <div class="pacom-mode-grid">
                    ${ts.map($=>`
                      <button type="button" class="pacom-mode-card" aria-pressed="${G===$.id}" data-oss-mode="${$.id}" ${_?"":"disabled"}>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                          <strong role="heading" aria-level="3" style="font-size:15px;">${$.title}</strong>
                          <span class="pacom-badge ${G===$.id?"pacom-badge--online":"pacom-badge--neutral"}">${G===$.id?"当前生效":$.badge}</span>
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
                          ${be.map($=>`
                              <tr>
                                <td>
                                  <div style="font-weight:500; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <span>${o($.name)}</span>
                                    ${$.ossManaged?'<span class="pacom-badge pacom-badge--accent">OSS 托管</span>':""}
                                  </div>
                                  <div class="pacom-row-sub">${o($.windowLabel)}</div>
                                </td>
                                <td>${lp($.startHour,$.endHour,$.enabled)}</td>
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
                      ${["all","lighting","hvac","alarm_rules","cbm"].map($=>{const F=$==="all"?"全部":Ml[$]??$,P=$==="all"?Se.length+me.length:$==="cbm"?me.length:Se.filter(N=>N.category===$).length;return`
                            <button type="button" class="pacom-tab" aria-pressed="${se===$}" data-rule-cat="${$}">
                              <span>${F}</span><span class="pacom-count-num">${P}</span>
                            </button>`}).join("")}
                    </div>
                  </div>
                  <div class="pacom-settings-card">
                    ${Ce.map($=>{const F=T===$.id;return`
                          <div class="pacom-setting-row" style="flex-direction:column; align-items:stretch; gap:10px;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">
                                  <span class="pacom-badge pacom-badge--accent">${o(Ml[$.category]??$.category)}</span>
                                  <span>${o($.name)}</span>
                                  <span class="pacom-badge pacom-badge--neutral">v${$.version}</span>
                                </span>
                                <span class="pacom-setting-desc">${o($.summary)} ｜ 范围：${o($.scopeLabel)} ｜ 回执：${o($.receiptSummary??"暂无回执")}</span>
                              </div>
                              <div class="pacom-setting-control">
                                <button type="button" class="pacom-btn pacom-btn--ghost" data-expand-rule="${o($.id)}">${F?"收起逻辑":"查看逻辑"}</button>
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
                                  ${ze?"":"disabled"}
                                >
                                  <span class="pacom-switch-thumb"></span>
                                </button>
                              </div>
                            </div>
                            ${F?`
                                <div class="pacom-control-box" style="gap:6px; font-size:12px;">
                                  ${Q?`<div><strong>IF 触发条件：</strong>${$.category==="hvac"?"室外气象/室内 CO₂ 连续 10 分钟超出舒适基线":$.category==="lighting"?"功能区连续 15 分钟无人占用且照度 > 350 lx":"监测点连续 3 个心跳周期越限或断流"}</div>
                                  <div><strong>THEN 执行动作：</strong>自动下发边界内节能指令并等待网关逐设备回读（人工覆盖状态自动跳过）</div>`:`<div>${o($.summary)}</div>`}
                                  <div class="pacom-row-sub">作用范围：${o($.scopeLabel)} ｜ 当前版本：v${$.version} ｜ 最近同步：${o($.receiptSummary??"暂无回执")}</div>
                                </div>`:""}
                          </div>`}).join("")}
                    ${B?me.map($=>{const F=Math.min(100,Math.round($.runtimeHours/$.thresholdHours*100));return`
                                <div class="pacom-setting-row">
                                  <div class="pacom-setting-meta" style="gap:6px;">
                                    <span class="pacom-setting-title">
                                      <span class="pacom-badge pacom-badge--online">工时维保 CBM</span>
                                      <span>${o($.name)}</span>
                                      <span class="pacom-badge ${F>=90?"pacom-badge--warning":"pacom-badge--neutral"}">${$.runtimeHours} / ${$.thresholdHours} h（${F}%）</span>
                                    </span>
                                    <div class="pacom-progress-track" style="max-width:340px;">
                                      <div class="pacom-progress-fill" style="width:${F}%; background:${F>=90?"var(--pacom-status-warning)":"var(--pacom-status-online)"};"></div>
                                    </div>
                                    <span class="pacom-setting-desc">绑定设备：${o($.equipment)} ｜ 上次重置：${o($.lastReset)}</span>
                                  </div>
                                  <div class="pacom-setting-control">
                                    <span class="pacom-row-sub">${$.enabled?"监测中":"已停用"}</span>
                                    <button type="button" class="pacom-switch" role="switch" aria-checked="${$.enabled}" data-toggle-cbm="${o($.id)}" aria-label="切换 ${o($.name)}" ${ze?"":"disabled"}>
                                      <span class="pacom-switch-thumb"></span>
                                    </button>
                                  </div>
                                </div>`}).join(""):""}
                  </div>
                </section>`}
        </div>
    `}),s.bind(e,{onToggle:()=>{l=!l,le(),l&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{l=!1},onPick:$=>{n=$,v=Dl(d,$),k=v.projectId,c=v.scopeFloorIds,p=v.defaultCreateFloorId,y=v.scopeLabel,we=null,Q||(qe.length=0),_e.clear(),O="",H="",z="",X=!0,le(),J().then(()=>le())}}),e.querySelectorAll("[data-scene-tab]").forEach($=>{$.addEventListener("click",()=>{ae=$.dataset.sceneTab??"manual",H="",le()})}),e.querySelectorAll("[data-toggle-overrides]").forEach($=>{$.addEventListener("click",()=>{ye=!ye,le()})}),e.querySelector("[data-release-all-overrides]")?.addEventListener("click",()=>{_&&(V=[],H="已释放全部人工覆盖设备，自动节能策略已恢复托管。",le())}),e.querySelectorAll("[data-release-one]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const F=$.dataset.releaseOne;V=V.filter(P=>P.id!==F),H="已恢复该设备的自动策略托管。",le()})}),e.querySelectorAll("[data-toggle-cmdlog]").forEach($=>{$.addEventListener("click",()=>{Le=!Le,le()})}),e.querySelectorAll("[data-log-filter]").forEach($=>{$.addEventListener("click",()=>{R=$.dataset.logFilter??"all",le()})}),e.querySelector("[data-close-batch]")?.addEventListener("click",()=>{we=null,le()}),e.querySelector("[data-go-settings]")?.addEventListener("click",()=>{window.location.hash="#settings"}),e.querySelectorAll("[data-oss-mode]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const F=$.dataset.ossMode;if(!F)return;G=F;const P=ts.find(N=>N.id===F);H=`已切换至「${P?.title??F}」模式（明日预测启动 ${P?.predictedStart??""}）。`,le()})}),e.querySelectorAll("[data-toggle-schedule]").forEach($=>{$.addEventListener("click",()=>{if(!_)return;const F=$.dataset.toggleSchedule,P=be.find(N=>N.id===F);P&&(P.enabled=!P.enabled,H=`排程「${P.name}」已${P.enabled?"恢复启用":"临时暂停"}。`,le())})}),e.querySelectorAll("[data-rule-cat]").forEach($=>{$.addEventListener("click",()=>{se=$.dataset.ruleCat??"all",le()})}),e.querySelectorAll("[data-expand-rule]").forEach($=>{$.addEventListener("click",()=>{const F=$.dataset.expandRule??null;T=T===F?null:F,le()})}),e.querySelectorAll("[data-toggle-cbm]").forEach($=>{$.addEventListener("click",()=>{if(!ze)return;const F=me.find(P=>P.id===$.dataset.toggleCbm);F&&(F.enabled=!F.enabled,H=`工时维保规则「${F.name}」已${F.enabled?"启用":"停用"}。`,le())})}),e.querySelectorAll("[data-toggle-strategy-rule]").forEach($=>{$.addEventListener("click",async()=>{const F=k,P=M,N=$.dataset.toggleStrategyRule,re=g.rules.find(Ee=>Ee.id===N&&Ee.projectId===F);if(!(!ze||!re||X||ce!==F||n.level==="all-projects")){z="";try{if(await t.toggleRuntimeRule(re.id,$.dataset.ruleNext==="true",re.version),Y||P!==M)return;const Ee=await t.getRuntimeSettings(F);if(Y||P!==M)return;if(Ee.projectId!==F||Ee.rules.some(Ne=>Ne.projectId!==F))throw new Error("返回的规则范围与当前项目不一致。");g=Ee,H="条件联动规则已更新。"}catch(Ee){if(Y||P!==M)return;z=Ee instanceof Error?Ee.message:String(Ee)}le()}})}),e.querySelectorAll("[data-toggle-create]").forEach($=>{$.addEventListener("click",()=>{!ee&&!ge||(ge=!ge,le())})}),e.querySelector("[data-create-floor]")?.addEventListener("change",$=>{const F=$.currentTarget.value;if(c.includes(F)){p=F;const P=A();C=[as(P[0])],z="",le()}});const et=e.querySelector('[data-role="new-scene-form"]');et?.querySelector('input[name="name"]')?.addEventListener("input",$=>{Ie=$.currentTarget.value}),et?.querySelector('input[name="description"]')?.addEventListener("input",$=>{Ve=$.currentTarget.value}),e.querySelector("[data-add-draft-action]")?.addEventListener("click",()=>{if(!ee||X)return;const $=A();C.push(as($[0])),le()}),e.querySelectorAll("[data-del-draft-action]").forEach($=>{$.addEventListener("click",()=>{if(!ee)return;const F=Number($.dataset.delDraftAction);C.length>1&&(C.splice(F,1),le())})}),e.querySelectorAll("[data-draft-dev]").forEach($=>{$.addEventListener("change",()=>{if(!ee)return;const F=C[Number($.dataset.draftDev)];if(!F)return;F.deviceId=$.value;const P=A().find(N=>N.id===$.value);if(P&&!Fl(P,F.command).ok){const N=as(P);F.command=N.command,F.targetValue=N.targetValue}le()})}),e.querySelectorAll("[data-draft-cmd]").forEach($=>{$.addEventListener("change",()=>{if(!ee)return;const F=C[Number($.dataset.draftCmd)];F&&(F.command=$.value)})}),e.querySelectorAll("[data-draft-val]").forEach($=>{$.addEventListener("change",()=>{if(!ee)return;const F=C[Number($.dataset.draftVal)];F&&(F.targetValue=$.value)})});const nt=e.querySelector("[data-scene-search]");Va(nt,$=>{const F=$.currentTarget,P=F.selectionStart??F.value.length;Oe=F.value,le();const N=e.querySelector("[data-scene-search]");N&&(N.focus(),N.setSelectionRange(P,P))}),e.querySelector("[data-retry-scenes]")?.addEventListener("click",()=>void J().then(le)),e.querySelectorAll("[data-exec-scene]").forEach($=>{$.addEventListener("click",async()=>{if(!_)return;z="";const F=x.find(N=>N.id===$.dataset.execScene),P=M;try{if(!F||X||xe.has(F.floorId)||$.disabled)return;$.disabled=!0;const N=await t.executeScene(F.id);if(Y||P!==M)return;const re=_l(N,F);re==="pending"&&(_e.set(N.batchId,{scene:F,revision:0}),fe(N.batchId,F.floorId,P)),we=N,F.lastExecutedAt=N.createdAt,qe.unshift({id:`cmd-${Date.now()}`,batchId:we.batchId,at:"刚刚",source:"快捷场景",device:F?.name??"快捷场景",action:`${we.receipts.length} 台设备联动下发`,status:re}),le()}catch(N){if(Y||P!==M)return;z=N instanceof Error?N.message:String(N),le()}})}),e.querySelector('[data-role="new-scene-form"]')?.addEventListener("submit",async $=>{if($.preventDefault(),!ee||X)return;const F=new FormData($.currentTarget);Ie=String(F.get("name")??Ie),Ve=String(F.get("description")??Ve),z="";const P=p,N=P?pp(d,P):"";if(!N||!P||!c.includes(P)){z="当前无可用的已授权项目或楼层，无法创建场景。",le();return}const re=A(),Ee=[];for(let Ne=0;Ne<C.length;Ne++){const Ze=C[Ne];if(!Ze.deviceId){z=`第 ${Ne+1} 条动作未选择有效目标设备。`,le();return}const ct=re.find(he=>he.id===Ze.deviceId);if(!ct||ct.floorId&&ct.floorId!==P){z=`第 ${Ne+1} 条动作的目标设备不属于当前目标楼层，请重新选择。`,le();return}const ut=Fl(ct,Ze.command);if(!ut.ok){z=`第 ${Ne+1} 条动作指令与设备能力不匹配：${ut.error}`,le();return}const Ae=cp(Ze.command,Ze.targetValue);if(!Ae.ok){z=`第 ${Ne+1} 条动作参数无效：${Ae.error}`,le();return}Ee.push({deviceId:Ze.deviceId,command:Ze.command,targetValue:Ae.value})}try{await t.createScene({projectId:N,floorId:P,name:Ie,description:Ve,actions:Ee}),Ie="",Ve="",await J(),ge=!1,H=`快捷场景已保存（共绑定 ${Ee.length} 条联动动作）。`,le()}catch(Ne){z=Ne instanceof Error?Ne.message:String(Ne),le()}})}le();const Re=()=>{Y||(Y=!0,window.removeEventListener("hashchange",Re),M+=1,w())};return window.addEventListener("hashchange",Re,{once:!0}),Re}function mp(e){return`<section class="pacom-settings-card pacom-project-directory" aria-label="可访问项目">
    <h3 class="pacom-section-title">项目 <span>${e.projects.length}</span></h3>
    ${e.projects.map(t=>{const a=e.buildings.filter(n=>n.projectId===t.id);return`<button type="button" class="pacom-project-directory-row" data-global-space-pick="project:${o(t.id)}">
        <span><strong>${o(t.name)}</strong><small>${o([...new Set([t.province,t.city].filter(Boolean))].join(""))}</small></span>
        <span>可见楼宇数量 ${a.length} ${Fe("chevron-right",16)}</span></button>`}).join("")}
  </section>`}const Tl={calendar:{label:"工作时间",icon:"calendar",subtitle:"配置工作日作息时段、夜间值守窗口、法定节假日跳过与特殊例外日期。"},energy_weather:{label:"能耗计费",icon:"zap",subtitle:"维护室外气象数据源、计费与能效面积、电价计费模式及区域电网碳排放因子。"},guardrails:{label:"控制参数",icon:"shield-check",subtitle:"设定空调温区安全限值、人工覆盖自动释放时长、指令回读超时及默认参数模板。"},notifications:{label:"消息通知",icon:"bell",subtitle:"管理每日晨间简报、夜间静默免打扰、按工作组分流推送及超时自动派单规则。"}};function fo(e,t){return e.length===0?'<div class="pacom-empty-state"><strong>暂无关联策略项</strong><span>当前分类下尚未绑定后台规则。</span></div>':e.map(a=>`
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
      </div>`).join("")}async function fp(e,t,a){let n="calendar",s=Ga();const l=ao();let i=!1;const d=Za(await t.getSpatialTree(),a.scope);function v(R){return R.level!=="all-projects"&&d.projects.some(T=>T.id===R.projectId)?R.projectId:""}function k(R=""){return{projectId:R,calendar:{projectId:R,version:1,workdayStart:"08:30",workdayEnd:"18:30",workdays:[1,2,3,4,5],nightGuardStart:"21:30",nightGuardEnd:"06:30",updatedAt:""},rules:[]}}function c(R){const T=d.projects.find(Je=>Je.id===R)?.name??"当前项目",z=d.buildings.filter(Je=>Je.projectId===R)[0],Q=z?d.floors.find(Je=>Je.buildingId===z.id):void 0,xe=z?`${T} / ${z.name}`:T,_e=z&&Q?`${z.name} ${Q.name}`:xe;return[{id:"nr-1",groupName:"暖通运维组",scope:xe,severity:"严重与重要",channels:"短信 + 站内",enabled:!0},{id:"nr-2",groupName:"强电照明组",scope:_e,severity:"仅严重告警",channels:"站内 + 邮件",enabled:!0},{id:"nr-3",groupName:"园区物业值班组",scope:`${T}（全项目）`,severity:"全部告警",channels:"站内横幅",enabled:!0}]}let p=v(s),y="",x=0,g=!1,S="",f=k(""),m=f.calendar.workdayStart,b=f.calendar.workdayEnd,w=!0,M=[];const Y=[{id:"sd-1",date:"2026-11-28",label:"实验室周末科研加班",mode:"保持工作日工况"}];let X="flat";const ce=t.mode!=="demo",ae={weatherSource:"regional_station",billingArea:"34656.3",tariffYuan:"0.86",tariffPeak:"1.18",tariffFlat:"0.78",tariffValley:"0.36",carbonFactor:"0.5271"},G={minTemp:"20",maxTemp:"27",overrideAutoRelease:"4h",readbackTimeoutSec:"10"},se={enabled:!0,delayMin:"15",defaultGroup:"暖通运维组",deduplicate:!0},we={dailyDigest:!0,dailyDigestTime:"08:30",quietHours:!0};let Oe=c(p),ge="",Ie="";async function Ve(R,T=!0){const H=++x;if(p=R,y="",g=!!R,S="",M=[],ge="",Ie="",Oe=c(R),!R){f=k(""),m=f.calendar.workdayStart,b=f.calendar.workdayEnd,g=!1,Le();return}T&&Le();try{const z=await t.getRuntimeSettings(R);if(H!==x||p!==R)return;f={...z,projectId:R,calendar:{...z.calendar,projectId:R}},y=R,m=f.calendar.workdayStart,b=f.calendar.workdayEnd,g=!1,Le()}catch(z){if(H!==x||p!==R)return;const Q=wa(z);y="",f=k(""),g=!1,S=Q.status==="forbidden"?"当前账号无权查看该项目运行设置（403）":`运行设置加载失败：${Q.detail}`,Le()}}function ye(){return`
      <nav class="pacom-unified-rail" aria-label="运行设置菜单">
          ${["calendar","energy_weather","guardrails","notifications"].map(T=>{const H=Tl[T];return`
                <button type="button" class="pacom-unified-item" aria-current="${n===T}" data-stab="${T}">
                  ${Fe(H.icon,16)}
                  <span>${H.label}</span>
                </button>`}).join("")}
      </nav>
    `}function Le(){if(i&&l.deferWhileComposing(Le))return;const R=!!p&&!g&&!S&&y===p&&f.projectId===p,T=a.scope.canEditSettings&&R,H=a.scope.activeOverrides.find(O=>O.module==="settings"&&O.status==="active"),z=d.projects.find(O=>O.id===p)?.name??"当前项目",Q=R?f.rules.filter(O=>O.category==="weather_area"):[],xe=R?f.rules.filter(O=>O.category==="metering_carbon"):[],_e=R?f.rules.filter(O=>O.category==="templates"):[],Je=Tl[n];_a(e,"settings",{scrollContext:[n,p,s],menu:ye(),status:g?'<span class="pacom-badge pacom-badge--neutral">正在加载…</span>':a.scope.canEditSettings?H?'<span class="pacom-badge pacom-badge--accent">限时提权中</span>':"":'<span class="pacom-badge pacom-badge--warning">只读</span>',body:`
          <div class="pacom-unified-main">
            <div class="pacom-unified-inner">
              <div class="pacom-unified-head">
                <h2 class="pacom-unified-title">${Je.label}</h2>
                <p class="pacom-unified-subtitle">${Je.subtitle}</p>
              </div>
              ${l.render({placement:"content",tree:d,session:a,scope:s,maxGranularity:"project",isOpen:i})}
              ${H?`<div class="pacom-banner pacom-banner--ok">
                      <div class="pacom-banner-text">
                        <span class="pacom-banner-title">临时提权生效中（运行设置 ｜ ${H.durationHours}h）</span>
                        <span class="pacom-banner-sub">审批人：${o(H.approvedBy)} ｜ 到期自动收回：${o(H.expiresAt.slice(0,16).replace("T"," "))} ｜ 事由：${o(H.reason)}</span>
                      </div>
                    </div>`:""}
              ${ge?`<div class="pacom-banner pacom-banner--ok"><span class="pacom-banner-title">${o(ge)}</span></div>`:""}
              ${S?`<div class="pacom-alert-banner">${o(S)}</div>`:""}
              ${Ie?`<div class="pacom-alert-banner">${o(Ie)}</div>`:""}

              ${p?n==="calendar"?`
                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">工作时间与夜间值守基准</h2>
                      <span class="pacom-badge pacom-badge--neutral">${R?`版本 v${f.calendar.version}`:g?"加载中…":"未就绪"}</span>
                    </div>
                    <div class="pacom-settings-card">
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">工作日上班 / 下班时间</span>
                          <span class="pacom-setting-desc">驱动「场景 → 排程与节能」早间预冷及公区照明启停；晚于 21:30 将自动提示交叠冲突</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calWorkdayStart" style="width:116px;" type="time" data-cal-start value="${o(m)}" aria-label="工作日上班时间" ${T?"":"disabled"} />
                          <span class="pacom-row-sub">至</span>
                          <input class="pacom-input" name="calWorkdayEnd" style="width:116px;" type="time" data-cal-end value="${o(b)}" aria-label="工作日下班时间" ${T?"":"disabled"} />
                        </div>
                      </div>
                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">夜间值守巡检窗口（服务端下发）</span>
                          <span class="pacom-setting-desc">当前日历接口仅保存工作日起止时间，夜间值守窗口按服务端回读展示。</span>
                        </div>
                        <div class="pacom-setting-control">
                          <input class="pacom-input" name="calNightGuardStart" style="width:116px;" type="time" data-night-start value="${o(f.calendar.nightGuardStart)}" aria-label="夜间值守开始" disabled />
                          <span class="pacom-row-sub">至次日</span>
                          <input class="pacom-input" name="calNightGuardEnd" style="width:116px;" type="time" data-night-end value="${o(f.calendar.nightGuardEnd)}" aria-label="夜间值守结束" disabled />
                        </div>
                      </div>
${ce?'<div class="pacom-row-sub">节假日与例外日期尚未接入。</div>':`                      <div class="pacom-setting-row">
                        <div class="pacom-setting-meta">
                          <span class="pacom-setting-title">自动跳过中国法定节假日</span>
                          <span class="pacom-setting-desc">节假日期间自动挂起工作日早间启动排程，避免无人空转耗能</span>
                        </div>
                        <div class="pacom-setting-control">
                          <span class="pacom-row-sub">${w?"已开启":"已关闭"}</span>
                          <button type="button" class="pacom-switch" role="switch" aria-checked="${w}" data-toggle-holiday="1" aria-label="自动跳过法定节假日" ${T?"":"disabled"}>
                            <span class="pacom-switch-thumb"></span>
                          </button>
                        </div>
                      </div>
`}
                      <div class="pacom-setting-row" style="justify-content:flex-end;">
                        <button class="pacom-btn" data-preview-impact="1" ${R?"":"disabled"}>预览受影响规则</button>
                        <button class="pacom-btn pacom-btn--primary" data-save-cal="1" ${T?"":"disabled"}>保存并校验版本</button>
                      </div>
                    </div>
                  </section>

${ce?"":`                  <section class="pacom-section">
                    <div class="pacom-section-head">
                      <h2 class="pacom-section-title">特殊例外日期（加班 / 接待覆盖默认日历）</h2>
                      <span class="pacom-row-sub">共 ${Y.length} 条</span>
                    </div>
                    <div class="pacom-settings-card">
                      ${Y.map(O=>`
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title"><span>${o(O.date)}</span><span class="pacom-badge pacom-badge--accent">${o(O.mode)}</span></span>
                              <span class="pacom-setting-desc">${o(O.label)}</span>
                            </div>
                            <button type="button" class="pacom-btn pacom-btn--ghost" data-del-sd="${o(O.id)}" ${T?"":"disabled"}>移除</button>
                          </div>`).join("")}
                      <form data-add-sd-form class="pacom-setting-row pacom-calendar-exception">
                        <input class="pacom-input" name="date" type="date" required ${T?"":"disabled"} />
                        <input class="pacom-input" name="label" placeholder="说明（如：重要接待日 / 实验加班）" required ${T?"":"disabled"} />
                        <select class="pacom-select" name="mode" ${T?"":"disabled"}>
                          <option value="保持工作日工况">保持工作日工况</option>
                          <option value="全天节能值守">全天节能值守</option>
                        </select>
                        <button class="pacom-btn" type="submit" ${T?"":"disabled"}>+ 添加例外</button>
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
                                ${M.map(O=>`
                                    <tr>
                                      <td>
                                        <div style="font-weight:450;">${o(O.ruleName)}</div>
                                        ${O.conflictWarning?`<div class="pacom-row-sub" style="color:var(--pacom-status-critical);">${o(O.conflictWarning)}</div>`:""}
                                      </td>
                                      <td>${o(O.beforeWindow)}</td>
                                      <td><strong>${o(O.afterWindow)}</strong></td>
                                      <td>
                                        <span class="pacom-badge ${O.conflictWarning?"pacom-badge--critical":"pacom-badge--accent"}">
                                          ${O.conflictWarning?"交叠警告":"自动跟随"}
                                        </span>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:""}`:ce?`<section class="pacom-section"><p class="pacom-empty-state" role="status">${n==="energy_weather"?"计费、气象基准参数尚未接入。":n==="guardrails"?"控制保护参数尚未接入。":"通知路由尚未接入。"}</p>${n==="energy_weather"?fo([...Q,...xe],T):n==="guardrails"?fo(_e,T):""}</section>`:n==="energy_weather"?`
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
                            <select class="pacom-select" name="energyWeatherSource" data-energy-field="weatherSource" aria-label="室外气象数据源" ${!T||ce?"disabled":""}>
                              <option value="regional_station" ${ae.weatherSource==="regional_station"?"selected":""}>区域气象站实况</option>
                              <option value="campus_sensor" ${ae.weatherSource==="campus_sensor"?"selected":""}>园区屋顶自建气象站</option>
                            </select>
                          </div>
                        </div>
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">${o(z)}计费与能效面积（m²）</span>
                            <span class="pacom-setting-desc">用于计算单位面积能耗（EUI，kWh/m²）</span>
                          </div>
                          <div class="pacom-setting-control">
                            <input class="pacom-input" name="energyBillingArea" style="width:150px;" type="number" step="0.1" data-energy-field="billingArea" value="${o(ae.billingArea)}" aria-label="计费面积" ${T?"":"disabled"} />
                          </div>
                        </div>
                        ${fo(Q,T)}
                      </div>
                    </section>

                    <section class="pacom-section">
                      <div class="pacom-section-head">
                        <h2 class="pacom-section-title">电价与碳排口径</h2>
                        <div class="pacom-tabs" role="group" aria-label="电价方式">
                          <button class="pacom-tab" aria-pressed="${X==="flat"}" data-tariff-mode="flat">单一综合电价</button>
                          <button class="pacom-tab" aria-pressed="${X==="tou"}" data-tariff-mode="tou">峰平谷分时电价</button>
                        </div>
                      </div>
                      <div class="pacom-settings-card">
                        ${X==="flat"?`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">综合电价参考（元 / kWh）</span>
                                <span class="pacom-setting-desc">用于数据分析中的月度节能金额估算</span>
                              </div>
                              <div class="pacom-setting-control">
                                <input class="pacom-input" name="energyTariffYuan" style="width:120px;" type="number" step="0.01" data-energy-field="tariffYuan" value="${o(ae.tariffYuan)}" aria-label="综合电价" ${T?"":"disabled"} />
                              </div>
                            </div>`:`
                            <div class="pacom-setting-row">
                              <div class="pacom-setting-meta">
                                <span class="pacom-setting-title">峰 / 平 / 谷分时电价（元 / kWh）</span>
                                <span class="pacom-setting-desc">峰段 10:00–12:00 / 14:00–19:00 ｜ 谷段 00:00–08:00，同步支撑峰谷负荷测算</span>
                              </div>
                              <div class="pacom-setting-control" style="gap:6px;">
                                <span class="pacom-row-sub">峰</span><input class="pacom-input" name="energyTariffPeak" style="width:74px;" type="number" step="0.01" data-energy-field="tariffPeak" value="${o(ae.tariffPeak)}" aria-label="峰段电价" ${T?"":"disabled"} />
                                <span class="pacom-row-sub">平</span><input class="pacom-input" name="energyTariffFlat" style="width:74px;" type="number" step="0.01" data-energy-field="tariffFlat" value="${o(ae.tariffFlat)}" aria-label="平段电价" ${T?"":"disabled"} />
                                <span class="pacom-row-sub">谷</span><input class="pacom-input" name="energyTariffValley" style="width:74px;" type="number" step="0.01" data-energy-field="tariffValley" value="${o(ae.tariffValley)}" aria-label="谷段电价" ${T?"":"disabled"} />
                              </div>
                            </div>`}
                        <div class="pacom-setting-row">
                          <div class="pacom-setting-meta">
                            <span class="pacom-setting-title">区域电网碳排放因子</span>
                            <span class="pacom-setting-desc">按所选电网最新公布系数自动换算 kgCO₂e</span>
                          </div>
                          <div class="pacom-setting-control">
                            <select class="pacom-select" name="energyCarbonFactor" data-energy-field="carbonFactor" aria-label="电网碳排放因子" ${T?"":"disabled"}>
                              <option value="0.5271" ${ae.carbonFactor==="0.5271"?"selected":""}>南方电网 0.5271 kgCO₂/kWh</option>
                              <option value="0.5703" ${ae.carbonFactor==="0.5703"?"selected":""}>全国电网均值 0.5703 kgCO₂/kWh</option>
                            </select>
                          </div>
                        </div>
                        ${fo(xe,T)}
                        <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                          ${ce?'<span class="pacom-row-sub">口径参数待后端持久化接口对接，当前只读</span>':""}
                          <button class="pacom-btn pacom-btn--primary" data-save-energy="1" ${!T||ce?"disabled":""}>保存口径参数</button>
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
                              <input class="pacom-input" name="guardMinTemp" style="width:72px;" type="number" data-guard-field="minTemp" value="${o(G.minTemp)}" aria-label="最低设定温度" ${T?"":"disabled"} />
                              <span class="pacom-row-sub">至</span>
                              <input class="pacom-input" name="guardMaxTemp" style="width:72px;" type="number" data-guard-field="maxTemp" value="${o(G.maxTemp)}" aria-label="最高设定温度" ${T?"":"disabled"} />
                              <span class="pacom-row-sub">°C</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">人工覆盖自动释放时长</span>
                              <span class="pacom-setting-desc">手动控设备进入「人工覆盖」后，到达时长自动交回自动策略，避免整周忘关</span>
                            </div>
                            <div class="pacom-setting-control">
                              <select class="pacom-select" name="guardOverrideAutoRelease" data-guard-field="overrideAutoRelease" aria-label="人工覆盖自动释放时长" ${T?"":"disabled"}>
                                <option value="2h" ${G.overrideAutoRelease==="2h"?"selected":""}>2 小时后自动释放</option>
                                <option value="4h" ${G.overrideAutoRelease==="4h"?"selected":""}>4 小时后自动释放（推荐）</option>
                                <option value="eod" ${G.overrideAutoRelease==="eod"?"selected":""}>当日下班自动释放</option>
                                <option value="permanent" ${G.overrideAutoRelease==="permanent"?"selected":""}>仅手动释放（永久覆盖）</option>
                              </select>
                            </div>
                          </div>
                          <div class="pacom-setting-row">
                            <div class="pacom-setting-meta">
                              <span class="pacom-setting-title">控制指令回读超时阈值（秒）</span>
                              <span class="pacom-setting-desc">边缘网关在规定时间内未收到硬件状态确认即标记超时并告警</span>
                            </div>
                            <div class="pacom-setting-control">
                              <input class="pacom-input" name="guardReadbackTimeoutSec" style="width:90px;" type="number" min="3" max="60" data-guard-field="readbackTimeoutSec" value="${o(G.readbackTimeoutSec)}" aria-label="回读超时阈值" ${T?"":"disabled"} />
                              <span class="pacom-row-sub">秒</span>
                            </div>
                          </div>
                          <div class="pacom-setting-row" style="justify-content:flex-end; gap:10px;">
                            ${ce?'<span class="pacom-row-sub">保护参数待后端持久化接口对接，当前只读</span>':""}
                            <button class="pacom-btn pacom-btn--primary" data-save-guard="1" ${!T||ce?"disabled":""}>保存控制参数</button>
                          </div>
                        </div>
                      </section>

                      <section class="pacom-section">
                        <div class="pacom-section-head">
                          <h2 class="pacom-section-title">标准设备参数模板</h2>
                          <span class="pacom-row-sub">新设备入网时一键套用统一控制口径</span>
                        </div>
                        <div class="pacom-settings-card">
                          ${fo(_e,T)}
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
                              <input class="pacom-input" name="dailyDigestTime" style="width:116px;" type="time" data-digest-time value="${o(we.dailyDigestTime)}" aria-label="每日简报发送时间" ${T?"":"disabled"} />
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${we.dailyDigest}" data-notify-key="dailyDigest" aria-label="每日运行简报" ${T?"":"disabled"}>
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
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${we.quietHours}" data-notify-key="quietHours" aria-label="夜间静默免打扰" ${T?"":"disabled"}>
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
                              <input class="pacom-input" name="autoWoDelayMin" style="width:72px;" type="number" data-auto-wo="delayMin" value="${o(se.delayMin)}" aria-label="自动派单延迟分钟数" ${T?"":"disabled"} />
                              <span class="pacom-row-sub">分钟</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${se.enabled}" data-toggle-autowo="enabled" aria-label="开启严重告警自动转工单" ${T?"":"disabled"}>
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
                              <select class="pacom-select" name="autoWoDefaultGroup" data-auto-wo="defaultGroup" aria-label="默认处理组" ${T?"":"disabled"}>
                                <option value="暖通运维组" ${se.defaultGroup==="暖通运维组"?"selected":""}>暖通运维组</option>
                                <option value="强电照明组" ${se.defaultGroup==="强电照明组"?"selected":""}>强电照明组</option>
                                <option value="园区物业值班组" ${se.defaultGroup==="园区物业值班组"?"selected":""}>园区物业值班组</option>
                              </select>
                              <span class="pacom-row-sub">防重</span>
                              <button type="button" class="pacom-switch" role="switch" aria-checked="${se.deduplicate}" data-toggle-autowo="deduplicate" aria-label="已有未结工单不重复建单" ${T?"":"disabled"}>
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
                                ${Oe.map(O=>`
                                    <tr>
                                      <td><strong>${o(O.groupName)}</strong></td>
                                      <td>${o(O.scope)}</td>
                                      <td><span class="pacom-badge pacom-badge--neutral">${o(O.severity)}</span></td>
                                      <td><span class="pacom-badge pacom-badge--accent">${o(O.channels)}</span></td>
                                      <td style="text-align:right;">
                                        <button type="button" class="pacom-switch" role="switch" aria-checked="${O.enabled}" data-toggle-nr="${o(O.id)}" aria-label="切换 ${o(O.groupName)} 通知规则" ${T?"":"disabled"}>
                                          <span class="pacom-switch-thumb"></span>
                                        </button>
                                      </td>
                                    </tr>`).join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </section>`:d.projects.length?mp(d):'<p class="pacom-empty">暂无可访问的项目</p>'}
            </div>
          </div>`}),l.bind(e,{onToggle:()=>{i=!i,Le(),i&&e.querySelector("[data-global-space-search]")?.focus()},onDismiss:()=>{i=!1},onPick:O=>{s=O;const V=v(O);if(V!==p||!R){Ve(V,!0);return}Le()}}),e.querySelectorAll("[data-stab]").forEach(O=>{O.addEventListener("click",()=>{n=O.dataset.stab??"calendar",ge="",Ie="",Le()})}),e.querySelector("[data-toggle-holiday]")?.addEventListener("click",()=>{!T||ce||(w=!w,ge=`法定节假日自动跳过已${w?"开启":"关闭"}。`,Le())}),e.querySelector("[data-add-sd-form]")?.addEventListener("submit",O=>{if(O.preventDefault(),!T||ce)return;const V=new FormData(O.currentTarget);Y.push({id:`sd-${Date.now()}`,date:String(V.get("date")??""),label:String(V.get("label")??""),mode:String(V.get("mode")??"保持工作日工况")}),ge="已添加特殊例外日期，当日自动覆盖默认节假日排程。",Le()}),e.querySelectorAll("[data-del-sd]").forEach(O=>{O.addEventListener("click",()=>{if(!T||ce)return;const V=Y.findIndex(qe=>qe.id===O.dataset.delSd);V>=0&&Y.splice(V,1),Le()})}),e.querySelectorAll("[data-tariff-mode]").forEach(O=>{O.addEventListener("click",()=>{X=O.dataset.tariffMode??"flat",Le()})}),e.querySelectorAll("[data-energy-field]").forEach(O=>{O.addEventListener("change",()=>{if(!T||ce)return;const V=O.dataset.energyField;V&&(ae[V]=O.value)})}),e.querySelector("[data-save-energy]")?.addEventListener("click",()=>{!T||ce||(ge=X==="flat"?`能耗计费与气象口径已保存（面积 ${ae.billingArea} m² ｜ 综合电价 ¥${ae.tariffYuan}/kWh ｜ 因子 ${ae.carbonFactor}）。`:`峰平谷分时电价已保存（峰 ¥${ae.tariffPeak} / 平 ¥${ae.tariffFlat} / 谷 ¥${ae.tariffValley}）。`,Le())}),e.querySelectorAll("[data-guard-field]").forEach(O=>{O.addEventListener("change",()=>{if(!T||ce)return;const V=O.dataset.guardField;V&&(G[V]=O.value)})}),e.querySelector("[data-save-guard]")?.addEventListener("click",()=>{!T||ce||(ge=`控制保护参数已保存（温区 ${G.minTemp}–${G.maxTemp}°C ｜ 超时 ${G.readbackTimeoutSec}s）。`,Le())}),e.querySelectorAll("[data-auto-wo]").forEach(O=>{O.addEventListener("change",()=>{if(!T)return;const V=O.dataset.autoWo;V&&(se[V]=O.value),ge="超时自动派单配置已更新。",Le()})}),e.querySelectorAll("[data-toggle-autowo]").forEach(O=>{O.addEventListener("click",()=>{if(!T)return;const V=O.dataset.toggleAutowo;V&&(se[V]=!se[V],ge="自动派单保护策略已更新。",Le())})}),e.querySelector("[data-digest-time]")?.addEventListener("change",O=>{T&&(we.dailyDigestTime=O.currentTarget.value,ge=`每日晨间简报发送时刻已更新为 ${we.dailyDigestTime}。`,Le())}),e.querySelectorAll("[data-notify-key]").forEach(O=>{O.addEventListener("click",()=>{if(!T)return;const V=O.dataset.notifyKey;V&&(we[V]=!we[V],ge="消息通知偏好已更新。",Le())})}),e.querySelectorAll("[data-toggle-nr]").forEach(O=>{O.addEventListener("click",()=>{if(!T)return;const V=Oe.find(qe=>qe.id===O.dataset.toggleNr);V&&(V.enabled=!V.enabled,ge=`工作组「${V.groupName}」的分流推送规则已${V.enabled?"启用":"停用"}。`,Le())})}),e.querySelector("[data-cal-start]")?.addEventListener("change",O=>{T&&(m=O.currentTarget.value)}),e.querySelector("[data-cal-end]")?.addEventListener("change",O=>{T&&(b=O.currentTarget.value)}),e.querySelector("[data-preview-impact]")?.addEventListener("click",async()=>{if(!R||!p)return;const O=x,V=p;Ie="";try{const qe=await t.previewCalendarImpact(V,m,b);if(O!==x||p!==V)return;M=qe,Le()}catch(qe){if(O!==x||p!==V)return;Ie=qe instanceof Error?qe.message:String(qe),Le()}}),e.querySelector("[data-save-cal]")?.addEventListener("click",async()=>{if(!T||!p||y!==p||f.projectId!==p)return;const O=x,V=p,qe=f.calendar.version;Ie="";try{const me=await t.saveWorkCalendar(V,m,b,qe);if(O!==x||p!==V)return;f={...f,calendar:{...me,projectId:V}},m=me.workdayStart,b=me.workdayEnd,ge=`工作时间配置已保存至 v${me.version}（工作日 ${me.workdayStart}–${me.workdayEnd}）`,M=[],Le()}catch(me){if(O!==x||p!==V)return;Ie=me instanceof Error?me.message:String(me),Le()}}),e.querySelectorAll("[data-toggle-rule]").forEach(O=>{O.addEventListener("click",async()=>{if(!T||!p||y!==p||f.projectId!==p)return;const V=O.dataset.toggleRule,qe=f.rules.find(A=>A.id===V);if(!qe)return;const me=x,C=p;Ie="";try{if(await t.toggleRuntimeRule(V,O.dataset.ruleNext==="true",qe.version),me!==x||p!==C)return;const A=await t.getRuntimeSettings(C);if(me!==x||p!==C)return;f={...A,projectId:C,calendar:{...A.calendar,projectId:C}},y=C,ge="策略状态与版本回执已更新。",Le()}catch(A){if(me!==x||p!==C)return;Ie=A instanceof Error?A.message:String(A),Le()}})})}await Ve(p,!1)}const Pl="pacom.web.sidebar.collapsed",vp=`<svg class="pacom-logo-wordmark" role="img" aria-label="PACOM" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 50">
  <path fill="var(--pacom-brand)" d="M45,17C45,7.61,37.39,0,28,0H0l5,10h23c3.87,0,7,3.13,7,7s-3.13,7-7,7H0v26h10v-16h18c9.39,0,17-7.61,17-17Z"/>
  <polygon fill="var(--pacom-brand)" points="32.25 50 43.66 50 59.75 20.75 75.84 50 87.25 50 59.75 0 32.25 50"/>
  <polygon fill="var(--pacom-brand)" points="208.59 0 192.5 29.25 176.41 0 165 0 192.5 50 210 18.18 210 50 220 50 220 0 208.59 0"/>
  <path fill="var(--pacom-brand)" d="M146.75,0c-13.81,0-25,11.19-25,25s11.19,25,25,25,25-11.19,25-25S160.56,0,146.75,0ZM146.75,40c-8.28,0-15-6.72-15-15s6.72-15,15-15,15,6.72,15,15-6.72,15-15,15Z"/>
  <path fill="var(--pacom-brand)" d="M105.25,40c-8.28,0-15-6.72-15-15s6.72-15,15-15c6.06,0,11.44,2.36,14.81,6.01,1.16-3.28,2.94-6.26,5.19-8.82-5.15-4.45-12.21-7.19-20-7.19-13.81,0-25,11.19-25,25s11.19,25,25,25c7.79,0,14.85-2.74,20-7.19-2.25-2.56-4.03-5.54-5.19-8.82-3.37,3.65-8.75,6.01-14.81,6.01Z"/>
</svg>`,Js=[{id:"home",label:ja.home,icon:"building-2"},{id:"analysis",label:ja.analysis,icon:"chart-column"},{id:"alarms",label:ja.alarms,icon:"triangle-alert"},{id:"scenes",label:ja.scenes,icon:"sparkles"},{id:"settings",label:ja.settings,icon:"settings-2"},{id:"deployment",label:ja.deployment,icon:"network"}];function Qs(){const e=window.location.hash.replace(/^#\/?/,"").split("?")[0]??"";return Object.hasOwn(ja,e)?e:"home"}function Ut(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}const kn=new WeakMap;function $p(e){kn.get(e)?.()}async function wp(e,t,a,n,s,l){kn.get(e)?.(),e.classList.remove("bare-login");const{adapter:i,clear:d}=cc(t);let v=a;const k=new Map;let c=Qs(),p=ia.persistent.getItem(Pl)==="1";const y=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl K",x=window.matchMedia("(max-width: 850px)");let g=!1,S=!1,f=!1,m="",b=!1,w=!1,M=!1;kn.set(e,()=>{M=!0,d(),kn.delete(e)});function Y(F){return v.orgId||v.orgName?[{id:v.orgId??"org-current",name:v.orgName??"当前机构",projectCount:F}]:v.scope.deploymentAccess==="project-directory"||F===0&&v.scope.allowedProjectIds.length===0?[]:[{id:"org-current",name:"当前机构",projectCount:F}]}const X=()=>v.scope.deploymentAccess==="project-directory";let ce=!X()&&i.listOrganizations?await i.listOrganizations().catch(()=>Y(v.scope.allowedProjectIds.length)):Y(v.scope.allowedProjectIds.length);if(M)return;let ae=i.getActiveOrganizationId?.()||ce[0]?.id||"",G="",se=!1,we=null,Oe=0,ge={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};function Ie(F){return v.scope.visibleModules.includes(F)}function Ve(){if(Ie(c))return;const F=Js.find(P=>Ie(P.id));if(!F&&!Ie("account"))throw new Error("当前账号没有可访问的工作区。");c=F?.id??"account",history.replaceState(null,"","#"+c)}Ve();function ye(){return ce.find(F=>F.id===ae)??ce[0]??{id:v.orgId??"",name:v.orgName??"暂无机构信息",projectCount:0}}function Le(F){if(i.mode==="demo"&&F.id==="org-gzlab")return'<span class="pacom-org-mark" aria-hidden="true"><img src="./media/gzlab-mark.svg" alt="" /></span>';const P=F.name.slice(0,1)||"机";return`<span class="pacom-pop-avatar" style="width:24px; height:24px; font-size:12px; border-radius:6px;" aria-hidden="true">${Ut(P)}</span>`}async function R(F,P=T){if(!X()&&i.listOrganizations){const N=await i.listOrganizations().catch(()=>Y(F??v.scope.allowedProjectIds.length));if(P!==T||w||M)return;ce=N,ae=i.getActiveOrganizationId?.()||ce[0]?.id||""}else ce=Y(F??v.scope.allowedProjectIds.length),ae=ce[0]?.id??""}let T=0,H="loading",z=[],Q=[],xe=new Map;async function _e(){if(w||M)return;const F=++T;H="loading";let P=!1;const N=re=>re.catch(()=>(P=!0,[]));z=[],Q=[],xe=new Map,ge={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]};try{const re=Za(await i.getSpatialTree(),v.scope);if(F!==T)return;const Ee=new Map(re.projects.map(mt=>[mt.id,mt.name])),Ne=new Map(re.buildings.map(mt=>[mt.id,[Ee.get(mt.projectId),mt.name].join(" / ")]));if(X()){const mt=(wt,aa,Nt,Jt,Ct)=>({id:wt,title:aa,category:Nt,hash:"#deployment?sec="+Jt+"&scope="+encodeURIComponent(Ct)});Q=[...re.projects.map(wt=>mt(wt.id,wt.name,"项目","projects","project:"+wt.id)),...re.buildings.map(wt=>mt(wt.id,Ne.get(wt.id),"楼宇","buildings","building:"+wt.projectId+":"+wt.id)),...re.floors.map(wt=>{const aa=re.buildings.find(Nt=>Nt.id===wt.buildingId);return mt(wt.id,Ne.get(aa.id)+" / "+wt.name,"楼层","floors","floor:"+aa.projectId+":"+aa.id+":"+wt.id)})];return}Q=[...re.projects.map(mt=>({id:mt.id,title:mt.name,category:"项目",hash:"#home?project="+encodeURIComponent(mt.id)})),...re.buildings.map(mt=>({id:mt.id,title:Ne.get(mt.id),category:"楼宇",hash:"#home?building="+encodeURIComponent(mt.id)})),...re.floors.map(mt=>({id:mt.id,title:[Ne.get(mt.buildingId),mt.name].join(" / "),category:"楼层",hash:"#home?floor="+encodeURIComponent(mt.id)}))],V(),await R(re.projects.length,F);const Ze=[],ct=[],ut=[],Ae=[],he=new Map,He=[];for(let mt=0;mt<re.floors.length;mt+=6){if(F!==T)return;await Promise.all(re.floors.slice(mt,mt+6).map(async wt=>{const[aa,Nt,Jt,Ct]=await Promise.all([N(i.getFloorDevices(wt.id)),Ie("alarms")?N(i.listAlarms(wt.id)):[],Ie("alarms")?N(i.listWorkOrders(wt.id)):[],Ie("scenes")?N(i.listScenes(wt.id)):[]]),Pt=re.buildings.find(zt=>zt.id===wt.buildingId),pa=[re.projects.find(zt=>zt.id===Pt?.projectId)?.name,Pt?.name,wt.name].filter(Boolean).join(" / ");if(Ie("deployment")){const zt="#deployment?sec=floors&floor="+encodeURIComponent(wt.id);wt.plan&&He.push({id:wt.id,title:pa+" · 楼层图",category:"图纸",hash:zt});for(const Vt of i.listFloorDocs?await N(i.listFloorDocs(wt.id)):[])He.push({id:Vt.id,title:pa+" · "+Vt.name,category:Vt.category,hash:zt+"&tab=docs"})}for(const zt of aa)zt.floorId===wt.id&&(!v.scope.allowedZoneIds?.length||v.scope.allowedZoneIds.includes(zt.logicalZoneId??""))&&(Ze.push(zt),he.set(zt.id,pa));const La=yi(wt.id,v.scope,aa,Nt,Jt);ct.push(...La.alarms),ut.push(...La.orders);const Ta=new Set(Ze.map(zt=>zt.id));Ae.push(...Ct.filter(zt=>zt.floorId===wt.id&&(!v.scope.allowedZoneIds?.length||zt.actions.every(Vt=>Ta.has(Vt.deviceId)))))}))}if(F!==T)return;z=He.sort((mt,wt)=>mt.title.localeCompare(wt.title,"zh-CN",{numeric:!0})),xe=he,ge={devices:Ze,zones:re.zones,alarms:ct,workOrders:ut,scenes:Ae},Oe=ct.filter(mt=>mt.status==="active").length,B()}catch{P=!0}finally{F===T&&(H=P?"partial":"ready",V())}}function Je(){const F=Js.filter(N=>Ie(N.id));let P=!1;return F.map(N=>`
        ${(N.id==="settings"||N.id==="deployment")&&!P?(P=!0,'<div class="pacom-nav-group-title">配置</div>'):""}
        <a class="pacom-nav-item" href="#${N.id}" data-route="${N.id}" aria-current="${c===N.id?"page":"false"}" aria-label="${N.label}" title="${N.label}">
          ${Fe(N.icon,16,"pacom-nav-icon")}
          <span class="pacom-nav-label">${N.label}</span>
          ${N.id==="alarms"&&Oe>0?`<span class="pacom-nav-count" title="待处理告警 ${Oe} 条">${Oe}</span>`:""}
        </a>`).join("")}function O(){const F=G.trim().toLowerCase(),P=Js.filter(he=>Ie(he.id)),N=F?P.filter(he=>he.label.toLowerCase().includes(F)).slice(0,4):P,re=F?ge.devices.filter(he=>`${he.name} ${he.id} ${he.category} ${xe.get(he.id)??""}`.toLowerCase().includes(F)).slice(0,5):ge.devices.slice(0,3),Ee=F?ge.zones.filter(he=>he.name.toLowerCase().includes(F)).slice(0,3):[],Ne=Ie("alarms")?F?ge.alarms.filter(he=>`${he.title} ${he.message} ${he.id}`.toLowerCase().includes(F)).slice(0,4):ge.alarms.filter(he=>he.status==="active").slice(0,2):[],Ze=Ie("alarms")?F?ge.workOrders.filter(he=>`${he.title} ${he.id}`.toLowerCase().includes(F)).slice(0,3):[]:[],ct=Ie("scenes")?F?ge.scenes.filter(he=>`${he.name} ${he.description}`.toLowerCase().includes(F)).slice(0,3):[]:[],ut=Ie("deployment")?F?z.filter(he=>`${he.title} ${he.category}`.toLowerCase().includes(F)).slice(0,4):z.slice(0,2):[],Ae=[];if(F){const he=F.split(/\s+/),He=Q.filter(mt=>he.every(wt=>mt.title.toLowerCase().includes(wt))).slice(0,6);He.length&&Ae.push('<div class="pacom-search-group">项目、楼宇与楼层</div>'+He.map(mt=>`<button type="button" class="pacom-search-hit" data-search-hash="${Ut(mt.hash)}"><span>${Ut(mt.title)}</span><span class="pacom-badge pacom-badge--neutral">${mt.category}</span></button>`).join(""))}return re.length&&Ae.push(`<div class="pacom-search-group">${F?"设备（首页）":"常用设备直达"}</div>`+re.map(he=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(he.floorId)}&amp;device=${encodeURIComponent(he.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(he.name)}<small class="pacom-row-sub" style="display:block">${Ut(xe.get(he.id)??"")}</small></span><span class="pacom-badge ${he.connectivity==="online"?"pacom-badge--online":"pacom-badge--critical"}">${he.connectivity==="online"?"在线":"离线"}</span></button>`).join("")),Ee.length&&Ae.push('<div class="pacom-search-group">功能区</div>'+Ee.map(he=>`<button type="button" class="pacom-search-hit" data-search-hash="#home?floor=${encodeURIComponent(he.floorId)}&amp;zone=${encodeURIComponent(he.id)}"><span>${Ut(he.name)}</span><span class="pacom-badge pacom-badge--neutral">区域</span></button>`).join("")),Ne.length&&Ae.push(`<div class="pacom-search-group">${F?"告警":"待处理告警"}</div>`+Ne.map(he=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?alarm=${encodeURIComponent(he.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(he.title)}</span><span class="pacom-badge pacom-badge--warning">${he.status==="active"?"待处理":"已确认"}</span></button>`).join("")),Ze.length&&Ae.push('<div class="pacom-search-group">运维工单</div>'+Ze.map(he=>`<button type="button" class="pacom-search-hit" data-search-hash="#alarms?wo=${encodeURIComponent(he.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(he.title)}</span><span class="pacom-badge pacom-badge--accent">工单</span></button>`).join("")),ct.length&&Ae.push('<div class="pacom-search-group">场景</div>'+ct.map(he=>`<button type="button" class="pacom-search-hit" data-search-hash="#scenes"><span>${Ut(he.name)}</span><span class="pacom-badge pacom-badge--neutral">场景</span></button>`).join("")),ut.length&&Ae.push('<div class="pacom-search-group">图纸与工程文档</div>'+ut.map(he=>`<button type="button" class="pacom-search-hit" data-search-hash="${he.hash}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ut(he.title)}</span><span class="pacom-badge pacom-badge--neutral">${Ut(he.category)}</span></button>`).join("")),N.length&&Ae.push('<div class="pacom-search-group">工作区</div>'+N.map(he=>`<button type="button" class="pacom-search-hit" data-search-hash="#${he.id}"><span style="display:inline-flex; align-items:center; gap:8px;">${Fe(he.icon,14)}${Ut(he.label)}</span><span class="pacom-badge pacom-badge--neutral">前往</span></button>`).join("")),H!=="ready"&&Ae.push(`<div class="pacom-nav-empty" role="status">${H==="loading"?"正在读取可访问的对象…":"部分搜索数据未能读取，仅显示已取得的结果。"}</div>`),Ae.length?Ae.join(""):`<div class="pacom-nav-empty">未找到与「${Ut(G)}」匹配的设备、区域、告警、工单或图纸</div>`}function V(){const F=e.querySelector('[data-role="cmd-body"]');if(!se||!F)return;const P=document.activeElement,N=P&&F.contains(P)?P.dataset.searchHash:void 0;F.innerHTML=O(),qe(F),N&&(F.querySelector(`[data-search-hash="${CSS.escape(N)}"]`)??e.querySelector("[data-role=cmd-input]"))?.focus({preventScroll:!0})}function qe(F){F.querySelectorAll("[data-search-hash]").forEach(P=>{P.addEventListener("click",()=>{const N=P.dataset.searchHash||"#home";se=!1,G="",A(),g=!1,window.location.hash===N?(c=Qs(),ee(!0)):window.location.hash=N})})}function me(){se=!1,A();const F=x.matches&&!g?"mobile-menu-btn":"open-cmd";(we?.isConnected?we:e.querySelector(`[data-role="${F}"]`))?.focus(),we=null}function C(){const F=document.activeElement;we=F instanceof HTMLElement&&F!==document.body?F:null,S=!1,q(),se=!0,A()}function A(){if(e.querySelector('[data-role="cmd-scrim"]')?.remove(),!se)return;const F=document.createElement("div");F.className="pacom-cmd-scrim",F.dataset.role="cmd-scrim",F.innerHTML=`
      <div class="pacom-cmd-modal" role="dialog" aria-modal="true" aria-label="全局快速搜索">
        <div class="pacom-cmd-head">
          ${Fe("search",16)}
          <input class="pacom-cmd-input" name="cmdSearch" data-role="cmd-input" type="search" placeholder="搜索设备、空间、告警、工单、图纸或工作区…" value="${Ut(G)}" autocomplete="off" />
          <kbd class="pacom-kbd">Esc</kbd>
        </div>
        <div class="pacom-cmd-body" data-role="cmd-body">
          ${O()}
        </div>
      </div>
    `,e.appendChild(F),F.addEventListener("click",re=>{re.target===F&&me()});const P=F.querySelector('[data-role="cmd-input"]'),N=F.querySelector('[data-role="cmd-body"]');N&&qe(N),F.addEventListener("keydown",re=>{if(re.isComposing||re.keyCode===229)return;const Ee=Array.from(F.querySelectorAll("[data-search-hash]")),Ne=Ee.indexOf(document.activeElement);if(Ee.length&&(re.key==="ArrowDown"||re.key==="ArrowUp"))re.preventDefault(),Ee[re.key==="ArrowDown"?(Ne+1)%Ee.length:Ne<=0?Ee.length-1:Ne-1]?.focus();else if(re.key==="Tab"){const Ze=Ee.at(-1)??P;re.shiftKey&&document.activeElement===P?(re.preventDefault(),Ze?.focus()):!re.shiftKey&&document.activeElement===Ze&&(re.preventDefault(),P?.focus())}}),P?.focus(),P?.addEventListener("input",re=>{G=re.currentTarget.value,V()})}function K(){return!X()&&v.role==="org_admin"&&!!i.createOrganization}function be(){if(!S)return"";const F=v.displayName.slice(0,1)||"U",P=K();return`
      <div class="pacom-org-popover ${p?"is-collapsed-anchor":""}" role="menu" aria-label="机构与账户" data-role="org-popover">
        <div class="pacom-pop-section-label">切换机构</div>
        ${m?`<div class="pacom-alert-banner" role="alert" data-role="org-action-error" style="margin:6px 8px; padding:6px 8px; font-size:12px;">${Ut(m)}</div>`:""}
        ${ce.length===0?'<div class="pacom-row-sub" style="padding:8px 10px;">当前会话未返回机构信息</div>':ce.map(N=>{const re=N.id===ae;return`
                  <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitemradio" aria-checked="${re}" data-pop-org="${Ut(N.id)}" ${b?"disabled":""}>
                    ${Le(N)}
                    <span class="pacom-pop-text">
                      <b>${Ut(N.name)}</b>
                      <small>${N.projectCount>0?`${N.projectCount} 个项目`:"暂无项目"}</small>
                    </span>
                    ${re?Fe("check",16,"pacom-pop-check"):""}
                  </button>`}).join("")}
        ${P?f?`
                <form data-create-org-form="1" style="padding:6px 8px; display:flex; gap:6px; align-items:center;">
                  <input class="pacom-input" name="orgName" placeholder="输入机构名称" style="height:30px; font-size:13px; flex:1; min-width:0;" required />
                  <button type="submit" class="pacom-btn pacom-btn--primary pacom-btn--sm" ${b?"disabled":""}>创建</button>
                </form>`:`
                <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="toggle-new-org">
                  <span class="pacom-pop-icon" aria-hidden="true">${Fe("plus",16)}</span>
                  <span class="pacom-pop-text">新建机构</span>
                </button>`:""}

        <button type="button" class="pacom-pop-item" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-icon" aria-hidden="true">${Fe("settings",16)}</span>
          <span class="pacom-pop-text">机构与权限</span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--tall" role="menuitem" data-pop-act="go-account">
          <span class="pacom-pop-avatar" aria-hidden="true">${Ut(F)}</span>
          <span class="pacom-pop-text">
            <b>${Ut(v.displayName)}</b>
            <small>${Ut(v.roleLabel)}</small>
          </span>
        </button>

        <hr class="pacom-pop-hr" />

        <button type="button" class="pacom-pop-item pacom-pop-item--danger" role="menuitem" data-pop-act="logout">
          <span class="pacom-pop-icon" aria-hidden="true">${Fe("log-out",16)}</span>
          <span class="pacom-pop-text">退出登录</span>
        </button>
      </div>
    `}let J=null,fe=0,le=null;function Re(){const F=e.querySelector(".pacom-skip-to-content");F&&(F.hidden=!le);const P=x.matches&&le?e.querySelector(".pacom-mobile-bar"):le;l?.(P)}function je(F){F.target instanceof HTMLElement&&(le=F.target,Re())}function Te(){fe++,le=null,Re(),J?.(),J=null}async function Se(F){Te(),c!=="deployment"&&k.clear();const P=fe,N=new Proxy(i,{get(Ee,Ne){const Ze=Reflect.get(Ee,Ne);if(typeof Ze!="function")return Ze;const ct=()=>{if(P!==fe)throw new DOMException("工作区已关闭","AbortError")};return(...ut)=>{ct();const Ae=Ze.apply(Ee,ut);return Ae instanceof Promise?Ae.then(he=>(ct(),he)):Ae}}}),re=Ee=>{P===fe?J=Ee??null:Ee?.()};Ve(),document.title=`${ja[c]} ｜ PACOM Station`;try{switch(c){case"home":re(await op(F,N,v));return;case"analysis":await _c(F,N,v);return;case"alarms":await Sc(F,N,v);return;case"scenes":re(await up(F,N,v));return;case"settings":await fp(F,N,v);return;case"deployment":re(await Jd(F,N,v,ye().name,Ee=>{P!==fe||M||w||(v=Ee,s?.(Ee),B(),_e())},k));return;case"account":await gc(F,N,v,Ee=>{P===fe&&(v=Ee,s?.(Ee),B(),q())},Ce);return}}catch(Ee){if(P===fe)throw Ee}}async function Ce(){S=!1,g=!1,se=!1,Ki(),$();try{await i.logout()}finally{window.location.hash="#login",n()}}function B(){const F=e.querySelector('[data-role="nav-list"]');if(!F)return;const P=document.activeElement,N=P instanceof HTMLElement&&F.contains(P)?P.dataset.route:void 0;F.innerHTML=Je(),N&&F.querySelector(`[data-route="${CSS.escape(N)}"]`)?.focus({preventScroll:!0})}function q(){e.querySelector('[data-role="org-popover"]')?.remove();const F=e.querySelector('[data-role="org-menu-btn"]');if(F&&F.setAttribute("aria-expanded",String(S)),!S)return;const P=document.createElement("div");P.innerHTML=be().trim();const N=P.firstElementChild;N&&(e.appendChild(N),_())}async function pe(F){if(!i.switchOrganization||b)return;b=!0,m="";const P=Ga();let N=!1;w=!0,k.clear(),s?.(null),T++,Te(),d(),S=!1,se=!1,Oe=0,z=[],Q=[],xe.clear(),ge={devices:[],zones:[],alarms:[],workOrders:[],scenes:[]},Ki();const re=(Ne,Ze=!1)=>{M||(e.innerHTML=`<main class="pacom-shell" aria-label="切换机构"><p role="status">${Ut(Ne)}</p>${Ze?'<button class="pacom-btn" data-retry-session>重新读取机构权限</button><button class="pacom-btn" data-exit-session>退出登录</button>':""}</main>`,e.querySelector("[data-retry-session]")?.addEventListener("click",()=>void Ee()),e.querySelector("[data-exit-session]")?.addEventListener("click",()=>void Ce()))},Ee=async()=>{re("正在确认机构和访问范围…");try{const Ne=await i.getSession();if(M)return;if(!Ne){$(),window.location.hash="#login",n();return}if(N&&(Ne.orgId??(i.mode==="demo"?i.getActiveOrganizationId?.():""))!==F)throw new Error("会话尚未确认目标机构，请重新读取。");const[Ze,ct]=await Promise.all([i.getSpatialTree(),i.listOrganizations?.()]);if(M)return;v=Ne,s?.(Ne),ce=ct??Y(Ze.projects.length),ae=Ne.orgId??i.getActiveOrganizationId?.()??"",Fa({level:"all-projects"}),w=!1,b=!1,g=!1,f=!1,c="home",history.replaceState(null,"","#home"),await ee(!0),_e()}catch(Ne){re(Ne instanceof Error?Ne.message:"机构权限加载失败。",!0)}};re("正在切换机构…");try{await i.switchOrganization(F),N=!0,M||await Ee()}catch(Ne){if(M)return;typeof Ne=="object"&&Ne!==null&&"status"in Ne&&Ne.status===403?(w=!1,b=!1,S=!0,m=Ne instanceof Error?Ne.message:"无权切换机构",s?.(v),Fa(P),await ee(!0),_e()):re(Ne instanceof Error?Ne.message:"未能确认机构切换结果。",!0)}}function _(){e.querySelectorAll("[data-pop-org]").forEach(F=>{F.addEventListener("click",()=>{const P=F.dataset.popOrg;if(P){if(P===ae){S=!1,m="",q();return}pe(P)}})}),e.querySelector('[data-pop-act="toggle-new-org"]')?.addEventListener("click",F=>{F.stopPropagation(),m="",f=!f,q(),f&&e.querySelector('[data-create-org-form] input[name="orgName"]')?.focus()}),e.querySelector("[data-create-org-form]")?.addEventListener("submit",async F=>{if(F.preventDefault(),!K()||!i.createOrganization||b)return;const P=new FormData(F.currentTarget),N=String(P.get("orgName")??"").trim();if(!N)return;b=!0,m="",q();let re;try{re=await i.createOrganization(N)}catch(Ee){b=!1,m=Ee instanceof Error&&Ee.message.trim()?Ee.message.trim():"新建机构失败，请稍后重试。",q();return}b=!1,await pe(re.id)}),e.querySelectorAll('[data-pop-act="go-account"]').forEach(F=>{F.addEventListener("click",()=>{S=!1,f=!1,g=!1,c="account",window.location.hash==="#account"?ee(!0):window.location.hash="#account"})}),e.querySelector('[data-pop-act="logout"]')?.addEventListener("click",()=>{Ce()})}async function ee(F){if(w||M)return;const P=e.querySelector('[data-role="main-stage"]');if(!F&&P){const re=e.querySelector(".pacom-nav-rail");re&&(re.classList.toggle("is-collapsed",p&&!x.matches),re.classList.toggle("is-mobile-open",g),re.inert=x.matches&&!g);const Ee=e.querySelector('[data-role="mobile-scrim"]');Ee&&Ee.classList.toggle("is-open",g),e.querySelector('[data-role="mobile-menu-btn"]')?.setAttribute("aria-expanded",String(g)),q();return}e.innerHTML=`
      <div class="pacom-app-frame">
        <a class="pacom-skip-to-content" href="#${c}-content" hidden>跳至${c==="deployment"?"部署":ja[c]}正文</a>
        <header class="pacom-mobile-bar">
          <button type="button" class="pacom-mobile-menu-btn" data-role="mobile-menu-btn" aria-controls="pacom-primary-nav" aria-expanded="${g}" aria-label="打开导航菜单">
            ${Fe("menu",20)}
          </button>
          <h1 class="pacom-mobile-title">${ja[c]}</h1>
          <span class="pacom-badge pacom-badge--neutral">${Ut(v.roleLabel)}</span>
        </header>

        <div class="pacom-mobile-scrim ${g?"is-open":""}" data-role="mobile-scrim"></div>

        <aside id="pacom-primary-nav" class="pacom-nav-rail ${p&&!x.matches?"is-collapsed":""} ${g?"is-mobile-open":""}" aria-label="主导航" ${x.matches&&!g?"inert":""}>
          <div class="pacom-nav-brand">
            <div class="pacom-nav-logo">${vp}</div>
            <button type="button" class="pacom-collapse-btn" data-role="toggle-sidebar" title="${p?"展开侧栏":"收起侧栏"}" aria-label="${p?"展开侧栏":"收起侧栏"}">
              ${Fe("panel-left",16)}
            </button>
          </div>

          <button type="button" class="pacom-search-trigger" data-role="open-cmd" title="全局快速搜索（${y}）" aria-keyshortcuts="Meta+K Control+K" aria-label="打开全局快速搜索">
            ${Fe("search",16,"pacom-nav-icon")}
            <span class="pacom-search-trigger-label">搜索</span>
            <kbd class="pacom-kbd">${y}</kbd>
          </button>

          <nav class="pacom-nav-list" data-role="nav-list">
            ${Je()}
          </nav>

          <div class="pacom-nav-footer">
            <button type="button" class="pacom-org-btn ${c==="account"?"is-active":""}" data-role="org-menu-btn" aria-haspopup="menu" aria-expanded="${S}" aria-label="${Ut(ye().name)}，机构与账户" title="${Ut(ye().name)} ｜ ${Ut(v.displayName)}">
              ${Le(ye())}
              <span class="pacom-org-name">${Ut(ye().name)}</span>
              ${Fe("chevrons-up-down",14,"pacom-org-arrows")}
            </button>
          </div>
        </aside>

        <div class="pacom-main-stage" data-role="main-stage"></div>
      </div>
    `,e.querySelector('[data-role="toggle-sidebar"]')?.addEventListener("click",()=>{p=!p,S=!1,ia.persistent.setItem(Pl,p?"1":"0");const re=e.querySelector(".pacom-nav-rail"),Ee=e.querySelector('[data-role="toggle-sidebar"]');re&&re.classList.toggle("is-collapsed",p),Ee&&(Ee.title=p?"展开侧栏":"收起侧栏",Ee.setAttribute("aria-label",Ee.title),Ee.innerHTML=Fe("panel-left",16)),q()}),e.querySelector('[data-role="open-cmd"]')?.addEventListener("click",C),e.querySelector('[data-role="mobile-menu-btn"]')?.addEventListener("click",()=>{g=!g,ee(!1)}),e.querySelector('[data-role="mobile-scrim"]')?.addEventListener("click",()=>{g=!1,S=!1,ee(!1)}),e.querySelector('[data-role="org-menu-btn"]')?.addEventListener("click",re=>{re.stopPropagation(),S=!S,S||(m=""),q()}),e.querySelector('[data-role="nav-list"]')?.addEventListener("click",re=>{if(re.button!==0||re.ctrlKey||re.metaKey||re.shiftKey||re.altKey)return;const Ee=re.target instanceof Element?re.target.closest("a[data-route]"):null;Ee?.dataset.route===c&&(g&&Ee.hash!==window.location.hash||(re.preventDefault(),g&&(g=!1,ee(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus())))}),e.querySelector(".pacom-skip-to-content")?.addEventListener("click",re=>{re.preventDefault(),g&&(g=!1,ee(!1));const Ee=e.querySelector(".pacom-workspace-content");Ee&&(Ee.scrollTop=0,Ee.focus())}),q(),A();const N=e.querySelector('[data-role="main-stage"]');N&&await Se(N)}const ze=F=>{const P=F.target;S&&!P?.closest('[data-role="org-popover"]')&&!P?.closest('[data-role="org-menu-btn"]')&&(S=!1,m="",q())},rt=F=>{if(F.isComposing||F.keyCode===229||w||M)return;const P=(F.metaKey||F.ctrlKey)&&F.key.toLowerCase()==="k";if(document.querySelector("dialog:modal")){P&&F.preventDefault();return}if(P){F.preventDefault(),se?me():C();return}F.key==="Escape"&&(se?(F.preventDefault(),F.stopImmediatePropagation(),me()):S?(F.preventDefault(),F.stopImmediatePropagation(),S=!1,m="",q(),e.querySelector('[data-role="org-menu-btn"]')?.focus()):g&&(F.preventDefault(),F.stopImmediatePropagation(),g=!1,ee(!1),e.querySelector('[data-role="mobile-menu-btn"]')?.focus()))},et=()=>{if(w||M)return;d(),c=Qs(),S=!1,g=!1,se=!1,ee(!0),_e()},nt=()=>{g=!1,Re(),ee(!1)};function $(){M=!0,k.clear(),T++,Te(),d(),e.removeEventListener("pacom-workspace-header",je),document.removeEventListener("click",ze),document.removeEventListener("keydown",rt,!0),x.removeEventListener("change",nt),window.removeEventListener("hashchange",et),kn.get(e)===$&&kn.delete(e)}kn.set(e,$),e.addEventListener("pacom-workspace-header",je),document.addEventListener("click",ze),document.addEventListener("keydown",rt,!0),x.addEventListener("change",nt),window.addEventListener("hashchange",et),await ee(!0),_e()}const Oa=["password","sms"];function ei(e){return/^[^\s@]+@[^\s@]+$/.test(Rt(e))}function ti(e){const t=xs(e);return t==="cn"||t==="phone"}const bo=new WeakMap;function Sp(e){bo.get(e)?.()}function xp(e,t,a,n){bo.get(e)?.(),e.classList.add("bare-login"),document.title="登录 ｜ PACOM Station";const s=t.authCapabilities,l=s.has("password-phone"),i=s.has("password-username"),d=s.has("password-email"),v=d&&!l&&!i,k=l&&!d&&!i,c=Jr(s),p=c??"登录账号",y=typeof a=="function"?void 0:a.reconnect;let x=!1,g=!1;const S=(n?.prefillAccount??"").trim();let f=v&&!ei(S)?"":S,m="",b=ti(S)?S:"",w="",M=!1,Y=(n?.notice??"").trim(),X={},ce="",ae=!1,G="",se=0,we=null,Oe=0,ge=null,Ie=1,Ve="",ye="",Le="",R="",T=!1,H=!1,z={},Q="",xe=0,_e=null,Je=0,O=null,V=null,qe=null,me=null,C=!1;const A=Ei(e);function K(P){P.key==="Escape"&&ge&&(P.preventDefault(),ee())}function be(){se=0,we!==null&&(window.clearInterval(we),we=null)}function J(){xe=0,_e!==null&&(window.clearInterval(_e),_e=null)}function fe(){V?.(),V=null,qe?.(),qe=null}function le(){C=!0,me?.(),me=null,fe(),A.destroy(),be(),J(),document.removeEventListener("keydown",K),e.classList.remove("bare-login"),bo.get(e)===le&&bo.delete(e)}document.addEventListener("keydown",K),bo.set(e,le);function Re(P=60){be(),se=P,we=window.setInterval(()=>{se-=1,se<=0&&be();const N=e.querySelector('[data-act="send-sms"]');N&&(N.disabled=se>0,N.textContent=se>0?`${se} 秒后重发`:G?"重新获取":"获取验证码")},1e3)}function je(P=60){J(),xe=P,_e=window.setInterval(()=>{xe-=1,xe<=0&&J();const N=e.querySelector('[data-act="reset-resend"]');N&&(N.disabled=xe>0||H,N.textContent=xe>0?`${xe} 秒后重发`:"重新获取")},1e3)}function Te(P){Y=P.trim();const N=e.querySelector('[data-role="login-notice"]');if(!Y){N?.remove();return}if(N){const Ee=N.querySelector("span");Ee&&(Ee.textContent=Y);return}const re=e.querySelector(".au-h1");re&&re.insertAdjacentHTML("afterend",`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Yn}<span>${o(Y)}</span></div>`)}function Se(){const P=e.querySelector("#au-login-ferr");if(P)if(ce){P.hidden=!1;const N=P.querySelector('[data-role="ferr-text"]');N&&(N.textContent=ce)}else P.hidden=!0}function Ce(P){const N=e.querySelector(`.au-field[data-f="${P}"]`),re=e.querySelector(`#au-${P}`),Ee=e.querySelector(`#au-${P}-err`),Ne=X[P]??"";N?.classList.toggle("bad",!!Ne),re?.setAttribute("aria-invalid",Ne?"true":"false"),Ee&&(Ee.textContent=Ne)}function B(P,N){const re=P.querySelector(`.au-field[data-f="${N}"]`),Ee=P.querySelector(`#au-${N}`),Ne=P.querySelector(`#au-${N}-err`),Ze=z[N]??"";re?.classList.toggle("bad",!!Ze),Ee?.setAttribute("aria-invalid",Ze?"true":"false"),Ne&&(Ne.textContent=Ze)}function q(P){const N=P.querySelector("#au-rs-ferr");if(N)if(Q){N.hidden=!1;const re=N.querySelector('[data-role="rs-ferr-text"]');re&&(re.textContent=Q)}else N.hidden=!0}function pe(){const P=e.querySelector('form[data-form="login"] fieldset'),N=e.querySelector('form[data-form="login"] button[type="submit"]');P&&(P.disabled=ae),N&&(N.disabled=ae,N.innerHTML=ae?'<span class="au-spinner" aria-hidden="true"></span><span>正在登录…</span>':"<span>登录</span>")}function _(P,N){A.close(),O=N??(document.activeElement instanceof HTMLElement?document.activeElement:null),ge=P,et(),P==="reset"?e.querySelector(Ie===1?"#au-rs_id":"#au-rs_code")?.focus():e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function ee(P=!0){if(!ge)return;A.close(),ge=null,Je+=1,H=!1,J(),fe(),et();const N=O;O=null,P&&N&&document.contains(N)&&N.focus({preventScroll:!0})}function ze(P){const N=P?"au-account-scrim is-no-anim":"au-account-scrim";if(Ie===1){const Ee=Ve.trim().length>0&&!H;return`
        <div class="${N}" data-role="modal-scrim">
          <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
            <div class="dh">
              <h2 id="au-dlg-title">重置密码</h2>
              <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Ao}</button>
            </div>
            <div class="db">
              <p class="au-dlead">${s.has("password-reset")?"输入注册时使用的电子邮箱或手机号码，验证后即可设置新密码。":us["password-reset"]}</p>
              <form id="au-reset-form" novalidate>
                <fieldset ${H?"disabled":""}>
                  <div class="au-field ${z.rs_id?"bad":""}" data-f="rs_id">
                    <div class="au-lab"><label for="au-rs_id">电子邮箱或手机号码</label></div>
                    <div class="au-ctl">
                      <input id="au-rs_id" name="rs_id" class="au-in" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ve)}" aria-invalid="${z.rs_id?"true":"false"}" />
                    </div>
                    <p class="au-err" id="au-rs_id-err" aria-live="polite">${o(z.rs_id??"")}</p>
                  </div>
                  <div class="au-ferr" id="au-rs-ferr" role="alert" ${Q?"":"hidden"}>
                    ${tn}
                    <span data-role="rs-ferr-text">${o(Q)}</span>
                  </div>
                </fieldset>
              </form>
            </div>
            <div class="df">
              <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
              <button type="submit" form="au-reset-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-submit" ${Ee?"":"disabled"}>
                ${H?'<span class="au-spinner" aria-hidden="true"></span><span>发送中…</span>':"<span>发送验证码</span>"}
              </button>
            </div>
          </section>
        </div>
      `}return`
      <div class="${N}" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="dialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">重置密码</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Ao}</button>
          </div>
          <div class="db">
            <div class="au-notice-soft au-reset-step-notice" role="status" aria-live="polite">
              <span class="au-notice-main">${Yn}<span>如该账户已注册，验证码已发送至 ${o(ye)}</span></span>
              <button type="button" class="au-notice-action" data-act="reset-back-step1" ${H?"disabled":""}>更换账户</button>
            </div>
            <form id="au-reset-confirm-form" novalidate>
              <fieldset ${H?"disabled":""}>
                <div class="au-field ${z.rs_code?"bad":""}" data-f="rs_code">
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
                    <input id="au-rs_code" name="rs_code" class="au-in has-code-btn" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Le)}" aria-invalid="${z.rs_code?"true":"false"}" />
                    <button type="button" class="au-suffix au-getcode" data-act="reset-resend" ${xe>0||H?"disabled":""}>
                      ${xe>0?`${xe} 秒后重发`:"重新获取"}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_code-err" aria-live="polite">${o(z.rs_code??"")}</p>
                </div>

                <div class="au-field ${z.rs_pwd?"bad":""}" data-f="rs_pwd">
                  <div class="au-lab">
                    <span class="au-lab-group">
                      <label for="au-rs_pwd">设置新密码</label>
                      ${Gn("au-rs-pwd-info","设置新密码说明",mi)}
                    </span>
                  </div>
                  <div class="au-ctl">
                    <input id="au-rs_pwd" name="rs_pwd" class="au-in has-suffix" type="${T?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(R)}" aria-invalid="${z.rs_pwd?"true":"false"}" />
                    <button type="button" class="au-suffix au-eye" data-act="reset-toggle-eye" aria-controls="au-rs_pwd" aria-label="${T?"隐藏密码":"显示密码"}">
                      ${T?on:nn}
                    </button>
                  </div>
                  <p class="au-err" id="au-rs_pwd-err" aria-live="polite">${o(z.rs_pwd??"")}</p>
                </div>

                <div class="au-ferr" id="au-rs-ferr" role="alert" ${Q?"":"hidden"}>
                  ${tn}
                  <span data-role="rs-ferr-text">${o(Q)}</span>
                </div>
              </fieldset>
            </form>
          </div>
          <div class="df">
            <button type="button" class="au-dlg-btn au-dlg-btn--ghost" data-act="close-modal">取消</button>
            <button type="submit" form="au-reset-confirm-form" class="au-dlg-btn au-dlg-btn--primary" data-role="reset-confirm" ${H?"disabled":""}>
              ${H?'<span class="au-spinner" aria-hidden="true"></span><span>正在重置…</span>':"<span>确认重置</span>"}
            </button>
          </div>
        </section>
      </div>
    `}function rt(P){return ge?ge==="reset"?ze(P):ge==="contact"?lr():"":""}function et(){const P=e.querySelector('[data-role="modal-host"]');if(!P)return;const N=P.childElementCount>0;if(fe(),A.close(),P.innerHTML=rt(N),!ge)return;V=pr(P.querySelector(".au-account-dlg")),qe=dr(P),P.querySelectorAll('[data-act="close-modal"]').forEach(ct=>{ct.addEventListener("click",()=>ee())}),P.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",ct=>{ct.target===ct.currentTarget&&ee()});const re=P.querySelector("#au-rs_id"),Ee=P.querySelector('[data-role="reset-submit"]');re?.addEventListener("input",()=>{Ve=re.value,Ee&&(Ee.disabled=Ve.trim().length===0||H),(z.rs_id||Q)&&(delete z.rs_id,Q="",B(P,"rs_id"),q(P))}),P.querySelector("#au-reset-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),H)return;z={},Q="";const ut=Rt(re?.value??Ve);Ve=ut;const Ae=is(ut);if(Ae){z.rs_id=Ae,B(P,"rs_id"),re?.focus({preventScroll:!0});return}const he=++Je;H=!0,et();try{const He=await t.sendVerificationCode({target:ut,purpose:"reset"});if(C||ge!=="reset"||he!==Je)return;H=!1,ye=He.maskedTarget||an(ut),Le="",R="",z={},Q="",Ie=2,je(He.cooldownSeconds||60),et(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}catch(He){if(C||ge!=="reset"||he!==Je)return;H=!1,Q=He instanceof Error?He.message:"暂时无法发送验证码，请稍后再试。",et(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0})}}),P.querySelector('[data-act="reset-back-step1"]')?.addEventListener("click",()=>{H||(Je+=1,J(),Ie=1,Le="",R="",z={},Q="",et(),e.querySelector("#au-rs_id")?.focus({preventScroll:!0}))});const Ne=P.querySelector("#au-rs_code"),Ze=P.querySelector("#au-rs_pwd");Ne?.addEventListener("input",()=>{Le=Ne.value.replace(/\D/g,"").slice(0,6),Ne.value=Le,(z.rs_code||Q)&&(delete z.rs_code,Q="",B(P,"rs_code"),q(P))}),Ze?.addEventListener("input",()=>{R=Ze.value,(z.rs_pwd||Q)&&(delete z.rs_pwd,Q="",B(P,"rs_pwd"),q(P))}),P.querySelector('[data-act="reset-toggle-eye"]')?.addEventListener("click",ct=>{T=!T;const ut=ct.currentTarget;if(Ze){const Ae=Ze.selectionStart,he=Ze.selectionEnd;Ze.type=T?"text":"password",Ze.focus({preventScroll:!0}),Ae!==null&&he!==null&&Ze.setSelectionRange(Ae,he)}ut.setAttribute("aria-label",T?"隐藏密码":"显示密码"),ut.innerHTML=T?on:nn}),P.querySelector('[data-act="reset-resend"]')?.addEventListener("click",async()=>{if(xe>0||H)return;const ct=Rt(Ve),ut=++Je,Ae=P.querySelector('[data-act="reset-resend"]');Ae&&(Ae.disabled=!0,Ae.textContent="发送中…"),Q="",q(P);try{const he=await t.sendVerificationCode({target:ct,purpose:"reset"});if(C||ge!=="reset"||Ie!==2||ut!==Je)return;ye=he.maskedTarget||an(ct),je(he.cooldownSeconds||60),Ae&&(Ae.disabled=!0,Ae.textContent=`${xe} 秒后重发`),Ne?.focus({preventScroll:!0})}catch(he){if(C||ge!=="reset"||Ie!==2||ut!==Je)return;Ae&&(Ae.disabled=!1,Ae.textContent="重新获取"),Q=he instanceof Error?he.message:"暂时无法发送验证码，请稍后再试。",q(P)}}),P.querySelector("#au-reset-confirm-form")?.addEventListener("submit",async ct=>{if(ct.preventDefault(),H)return;z={},Q="",/^\d{6}$/.test(Le.trim())||(z.rs_code="请输入 6 位验证码");const ut=fi(R);if(ut&&(z.rs_pwd=ut),B(P,"rs_code"),B(P,"rs_pwd"),q(P),Object.keys(z).length>0){const he=Object.keys(z)[0];P.querySelector(`#au-${he}`)?.focus({preventScroll:!0});return}const Ae=Rt(Ve);H=!0,et();try{if(await t.confirmPasswordReset({account:Ae,verificationCode:Le.trim(),newPassword:R}),C)return;ee(!1),f=v&&!ei(Ae)?"":Ae,m="",ti(Ae)&&(b=Ae),ce="",X={},x?$("password",!1):(nt(),Se()),Te("密码已重置，请使用新密码登录"),e.querySelector(f?"#au-pwd":"#au-id")?.focus({preventScroll:!0})}catch(he){if(C||ge!=="reset")return;H=!1,Q=he instanceof Error?he.message:"验证码不正确或已过期，请检查后重试。",et(),e.querySelector("#au-rs_code")?.focus({preventScroll:!0})}})}function nt(){A.close();const P=`
      <span data-role="login-novcode-wrap" ${G?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-login-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-login-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-login-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `,N=x?`
        <div class="au-field ${X.sphone?"bad":""}" data-f="sphone">
          <div class="au-lab"><label for="au-sphone">手机号码</label></div>
          <div class="au-ctl">
            <input id="au-sphone" name="sphone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(b)}" aria-invalid="${X.sphone?"true":"false"}" />
            <button type="button" class="au-suffix au-getcode" data-act="send-sms" ${se>0?"disabled":""}>
              ${se>0?`${se} 秒后重发`:G?"重新获取":"获取验证码"}
            </button>
          </div>
          <p class="au-err" id="au-sphone-err" aria-live="polite">${o(X.sphone??"")}</p>
          <p class="au-hint" id="au-sphone-hint" role="status" aria-live="polite">${!s.has("sms-login")&&!y?us["sms-login"]:G?`验证码已发送至 ${o(G)}`:""}</p>
        </div>
      `:`
        <div class="au-field ${X.id?"bad":""}" data-f="id">
          <div class="au-lab"><label for="au-id">${p}</label></div>
          <div class="au-ctl">
            <input id="au-id" name="id" class="au-in" type="${v?"email":k?"tel":"text"}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(f)}" aria-invalid="${X.id?"true":"false"}" />
          </div>
          ${c?"":`<p class="au-hint" role="status">${Yr}</p>`}
          <p class="au-err" id="au-id-err" aria-live="polite">${o(X.id??"")}</p>
        </div>
      `,re=x?`
        <div class="au-field ${X.scode?"bad":""}" data-f="scode">
          <div class="au-lab">
            <label for="au-scode">短信验证码</label>
            ${P}
          </div>
          <div class="au-ctl">
            <input id="au-scode" name="scode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(w)}" aria-invalid="${X.scode?"true":"false"}" />
          </div>
          <p class="au-err" id="au-scode-err" aria-live="polite">${o(X.scode??"")}</p>
        </div>
      `:`
        <div class="au-field ${X.pwd?"bad":""}" data-f="pwd">
          <div class="au-lab">
            <label for="au-pwd">密码</label>
            <button type="button" class="au-textbtn au-login-forgot" data-act="open-reset"><span>忘记密码？</span></button>
          </div>
          <div class="au-ctl">
            <input id="au-pwd" name="pwd" class="au-in has-suffix" type="${g?"text":"password"}" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(m)}" aria-invalid="${X.pwd?"true":"false"}" />
            <button type="button" class="au-suffix au-eye" data-act="toggle-eye" aria-controls="au-pwd" aria-label="${g?"隐藏密码":"显示密码"}">
              ${g?on:nn}
            </button>
          </div>
          <p class="au-err" id="au-pwd-err" aria-live="polite">${o(X.pwd??"")}</p>
        </div>
      `,Ee=e.querySelector('[data-role="fields-host"]');if(Ee){if(Ee.setAttribute("aria-labelledby",x?"au-tab-sms":"au-tab-password"),Ee.innerHTML=`${N}${re}`,y){Ee.querySelectorAll("input").forEach(Ne=>{Ne.readOnly=!0}),Ee.querySelectorAll("button").forEach(Ne=>{Ne.disabled=!0});return}F(Ee)}}function $(P,N=!1){const re=P==="sms";x===re||ae||(re&&!b.trim()&&ti(f)?b=f.trim():!re&&l&&!f.trim()&&b.trim()&&(f=b.trim()),x=re,X={},ce="",e.querySelectorAll('[data-act="switch-mode"]').forEach(Ee=>{const Ne=Ee.dataset.mode===P;Ee.setAttribute("aria-selected",String(Ne)),Ee.tabIndex=Ne?0:-1,Ne&&N&&Ee.focus({preventScroll:!0})}),jn(e),nt(),Se(),N||(x?G?e.querySelector("#au-scode")?.focus({preventScroll:!0}):b.trim()?e.querySelector('[data-act="send-sms"]')?.focus({preventScroll:!0}):e.querySelector("#au-sphone")?.focus({preventScroll:!0}):e.querySelector(f.trim()?"#au-pwd":"#au-id")?.focus({preventScroll:!0})))}function F(P){const N=P.querySelector("#au-id"),re=P.querySelector("#au-pwd"),Ee=P.querySelector("#au-sphone"),Ne=P.querySelector("#au-scode");N?.addEventListener("input",()=>{f=N.value,(X.id||ce)&&(delete X.id,ce="",Ce("id"),Se())}),re?.addEventListener("input",()=>{m=re.value,(X.pwd||ce)&&(delete X.pwd,ce="",Ce("pwd"),Se())}),Ee?.addEventListener("input",()=>{if(b=Ee.value,Oe+=1,G||se>0){G="",be();const Ze=P.querySelector("#au-sphone-hint");Ze&&(Ze.textContent="");const ct=P.querySelector('[data-role="login-novcode-wrap"]');ct&&(ct.hidden=!0),A.close();const ut=P.querySelector('[data-act="send-sms"]');ut&&(ut.disabled=!1,ut.textContent="获取验证码")}(X.sphone||ce)&&(delete X.sphone,ce="",Ce("sphone"),Se())}),Ne?.addEventListener("input",()=>{w=Ne.value.replace(/\D/g,"").slice(0,6),Ne.value=w,(X.scode||ce)&&(delete X.scode,ce="",Ce("scode"),Se())}),P.querySelector('[data-act="toggle-eye"]')?.addEventListener("click",Ze=>{g=!g;const ct=Ze.currentTarget,ut=P.querySelector("#au-pwd");if(ut){const Ae=ut.selectionStart,he=ut.selectionEnd;ut.type=g?"text":"password",ut.focus({preventScroll:!0}),Ae!==null&&he!==null&&ut.setSelectionRange(Ae,he)}ct.setAttribute("aria-label",g?"隐藏密码":"显示密码"),ct.innerHTML=g?on:nn}),P.querySelector('[data-act="send-sms"]')?.addEventListener("click",async()=>{const Ze=Ha(b);if(Ze){X={...X,sphone:Ze},Ce("sphone"),P.querySelector("#au-sphone")?.focus({preventScroll:!0});return}delete X.sphone,Ce("sphone");const ct=Rt(b),ut=++Oe,Ae=P.querySelector('[data-act="send-sms"]');Ae&&(Ae.disabled=!0,Ae.textContent="发送中…");try{const he=await t.sendVerificationCode({target:ct,purpose:"login"});if(C||ut!==Oe||Rt(b)!==ct)return;G=he.maskedTarget||an(ct);const He=P.querySelector("#au-sphone-hint");He&&(He.textContent=`验证码已发送至 ${G}`);const mt=P.querySelector('[data-role="login-novcode-wrap"]');mt&&(mt.hidden=!1),Re(he.cooldownSeconds||60),Ae&&(Ae.disabled=!0,Ae.textContent=`${se} 秒后重发`),P.querySelector("#au-scode")?.focus({preventScroll:!0})}catch(he){if(C||ut!==Oe||Rt(b)!==ct)return;Ae&&(Ae.disabled=!1,Ae.textContent=G?"重新获取":"获取验证码"),ce=he instanceof Error?he.message:"暂时无法发送验证码，请稍后再试。",Se()}}),P.querySelector('[data-act="open-reset"]')?.addEventListener("click",Ze=>{Ie=1,Ve=(x?b:f).trim(),ye="",Le="",R="",T=!1,H=!1,z={},Q="",J(),_("reset",Ze.currentTarget)})}e.innerHTML=`
    <div class="au au-split">
      <section class="au-left">
        <div class="au-center">
          <main class="au-group">
            <div class="au-logo">${ar}</div>
            <h1 class="au-h1">登录</h1>
            ${y?`<div class="au-notice-soft au-reset-step-notice" data-role="auth-unavailable">
              <span class="au-notice-main" role="status">${Yn}<span>认证服务暂不可用，请重新连接后登录。</span></span>
              <button type="button" class="au-notice-action" data-act="reconnect-auth">重新连接</button>
            </div>`:""}
            ${Y?`<div class="au-notice-soft au-login-notice" data-role="login-notice" role="status">${Yn}<span>${o(Y)}</span></div>`:""}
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
        ${ir()}
      </section>
      <aside class="au-art" aria-hidden="true">
        <div class="au-art-frame">
          <img src="./media/auth-hero.webp" alt="" />
        </div>
      </aside>
    </div>
    <div data-role="modal-host"></div>
  `,y&&e.querySelector('[data-act="reconnect-auth"]')?.addEventListener("click",y,{once:!0}),e.querySelector('input[name="keep"]')?.addEventListener("change",P=>{M=P.currentTarget.checked}),e.querySelector('form[data-form="login"]')?.addEventListener("submit",async P=>{if(P.preventDefault(),!(ae||typeof a!="function")){if(X={},ce="",x){const N=Ha(b);N&&(X.sphone=N),/^\d{6}$/.test(w.trim())||(X.scode="请输入 6 位验证码"),Ce("sphone"),Ce("scode")}else{if(!f.trim())X.id="请输入"+p;else if(v&&!ei(f))X.id="请输入有效的电子邮箱";else if(k){const N=Ha(f);N&&(X.id=N)}m||(X.pwd="请输入密码"),Ce("id"),Ce("pwd")}if(Se(),Object.keys(X).length>0){const N=Object.keys(X)[0];e.querySelector(`#au-${N}`)?.focus({preventScroll:!0});return}ae=!0,pe();try{const N=await t.login({method:x?"sms":"password",account:Rt(x?b:f),...x?{smsCode:w.trim()}:{password:m},rememberMe:M});if(C)return;le(),a(N)}catch(N){if(C)return;ae=!1,ce=N instanceof Error?N.message:x?"验证码不正确或已过期":"账户或密码不正确",pe(),Se()}}}),e.querySelector('[data-act="open-register"]')?.addEventListener("click",()=>{y||(n?.onOpenRegister?(le(),n.onOpenRegister()):window.location.hash="#register")}),e.querySelectorAll('[data-act="switch-mode"]').forEach(P=>{P.addEventListener("click",()=>{const N=P.dataset.mode;N&&$(N,!1)}),P.addEventListener("keydown",N=>{const re=x?"sms":"password",Ee=Oa.indexOf(re);N.key==="ArrowRight"?(N.preventDefault(),$(Oa[(Ee+1)%Oa.length],!0)):N.key==="ArrowLeft"?(N.preventDefault(),$(Oa[(Ee-1+Oa.length)%Oa.length],!0)):N.key==="Home"?(N.preventDefault(),$(Oa[0],!0)):N.key==="End"&&(N.preventDefault(),$(Oa[Oa.length-1],!0))})}),e.querySelector('[data-act="open-contact"]')?.addEventListener("click",P=>{_("contact",P.currentTarget)}),nt(),jn(e),me=cr(e),f.trim()&&e.querySelector("#au-pwd")?.focus({preventScroll:!0})}const ai="请阅读并同意《隐私保护声明》和《使用条款》。",Na=["join","apply"],Sn=1e3,Vn=50,os=60,Rl=110,ho=new WeakMap;function gp(e,t){if(!e||e.kind!=="member"&&e.kind!=="owner"||e.token!==void 0&&e.token!==t)return!1;const a=s=>typeof s=="string"&&s.trim().length>0,n=s=>s==="email"||s==="phone";if([e.organizationName,e.inviterName,e.roleLabel,e.prefillName,e.verifiedSecondaryMasked].some(s=>s!=null&&typeof s!="string"))return!1;switch(e.status){case"expired":case"revoked":return!0;case"accepted":return a(e.organizationName);case"pending":return e.token===t&&a(e.organizationName)&&a(e.expiresAt)&&n(e.targetChannel)&&a(e.targetValue)&&(e.role===void 0||Object.hasOwn(vo,e.role))&&(e.accountExists===void 0||typeof e.accountExists=="boolean")&&(e.requiredSecondaryChannel==null||n(e.requiredSecondaryChannel));default:return!1}}function kp(e){ho.get(e)?.()}function Ip(e,t,a){ho.get(e)?.(),e.classList.add("bare-login");let n=!1,s=a.initialMode??"join",l=null,i=null,d=null,v=null,k=null,c=a.initialJoinReceipt??null,p=a.initialApplyReceipt??null,y="",x=!1,g=null;const S=(a.inviteToken??"").trim(),f=!!(a.isInviteRoute||S),m=a.currentSession??null;let b=!1,w=null,M=null,Y="",X="",ce="",ae="",G=0,se=null,we=0,Oe="",ge=!1,Ie=!1,Ve=ol(a.prefillCode??""),ye="",Le=!1,R=0,T="",H="",z="",Q="",xe="",_e=!1,Je=!1,O="",V=0,qe=null,me=0,C="",A="",K="",be="",J="",fe="",le="",Re="",je="",Te=!1,Se="",Ce=0,B=null,q=0,pe=null,_={},ee="",ze=!1;const rt=Ei(e);function et(h){h.key==="Escape"&&l&&(h.preventDefault(),Ae())}function nt(){V=0,qe!==null&&(window.clearInterval(qe),qe=null)}function $(){Ce=0,B!==null&&(window.clearInterval(B),B=null)}function F(){G=0,se!==null&&(window.clearInterval(se),se=null)}function P(){v?.(),v=null,k?.(),k=null}function N(){n=!0,g?.(),g=null,P(),rt.destroy(),nt(),$(),F(),pe!==null&&(window.clearTimeout(pe),pe=null),document.removeEventListener("keydown",et),e.classList.remove("bare-login"),ho.get(e)===N&&ho.delete(e)}document.addEventListener("keydown",et),ho.set(e,N);function re(h){nt(),V=h,qe=window.setInterval(()=>{V-=1,V<=0&&nt();const E=e.querySelector('[data-act="jn-send-code"]');E&&(E.disabled=V>0,E.textContent=V>0?`${V} 秒后重发`:O?"重新获取":"获取验证码")},1e3)}function Ee(h){$(),Ce=h,B=window.setInterval(()=>{Ce-=1,Ce<=0&&$();const E=e.querySelector('[data-act="ap-send-code"]');E&&(E.disabled=Ce>0,E.textContent=Ce>0?`${Ce} 秒后重发`:Se?"重新获取":"获取验证码")},1e3)}function Ne(){const h=e.querySelector("#au-reg-ferr");if(h)if(ee){h.hidden=!1;const E=h.querySelector('[data-role="ferr-text"]');E&&(E.textContent=ee)}else h.hidden=!0}function Ze(h){const E=e.querySelector(`.au-field[data-f="${h}"]`),U=e.querySelector(`#au-${h}`),de=e.querySelector(`#au-${h}-err`),ue=_[h]??"";E?.classList.toggle("bad",!!ue),U?.setAttribute("aria-invalid",ue?"true":"false"),de&&(de.textContent=ue)}function ct(h,E){const U=e.querySelector("form[data-reg-form] fieldset"),de=e.querySelector('form[data-reg-form] button[type="submit"]');U&&(U.disabled=ze),de&&(de.disabled=ze,de.innerHTML=ze?`<span class="au-spinner" aria-hidden="true"></span><span>${o(h)}</span>`:`<span>${o(E)}</span>`)}function ut(h,E){rt.close(),i=E??(document.activeElement instanceof HTMLElement?document.activeElement:null),l=h,mt(),e.querySelector('[data-role="modal-host"] .au-account-dlg')?.focus()}function Ae(){if(!l)return;l=null,d=null,P(),mt();const h=i;i=null,h&&document.contains(h)&&h.focus({preventScroll:!0})}function he(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">请阅读并同意</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Ao}</button>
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
    `}function He(){return`
      <div class="au-account-scrim" data-role="modal-scrim">
        <section class="au-account-dlg au-reset-dlg" role="alertdialog" aria-modal="true" aria-labelledby="au-dlg-title" tabindex="-1">
          <div class="dh">
            <h2 id="au-dlg-title">撤回加入申请</h2>
            <button type="button" class="au-dlg-close" data-act="close-modal" aria-label="关闭">${Ao}</button>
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
    `}function mt(){const h=e.querySelector('[data-role="modal-host"]');if(h){if(P(),!l){h.innerHTML="";return}h.innerHTML=l==="contact"?lr():l==="withdraw_confirm"?He():he(),v=pr(h.querySelector(".au-account-dlg")),k=dr(h),h.querySelectorAll('[data-act="close-modal"]').forEach(E=>{E.addEventListener("click",()=>Ae())}),h.querySelector('[data-role="modal-scrim"]')?.addEventListener("click",E=>{E.target===E.currentTarget&&Ae()}),h.querySelector('[data-act="consent-confirm"]')?.addEventListener("click",()=>{const E=d;d=null,l=null,P(),mt(),E?.()}),h.querySelector('[data-act="withdraw-confirm"]')?.addEventListener("click",async()=>{if(!(!c||!t.withdrawJoinApplication||x)){l=null,P(),mt(),x=!0,ee="",ie();try{if(await t.withdrawJoinApplication(c.requestId,c.withdrawToken),n)return;x=!1,c=null,Q="",O="",me+=1,nt(),y="申请已撤回，修改信息并重新验证后即可再次提交。",ie()}catch(E){if(n)return;x=!1,ee=E instanceof Error?E.message:"暂时无法撤回申请，请稍后再试。",ie()}}})}}function wt(h,E,U,de){return`
      <div class="au-field au-consent-field ${_[de]?"bad":""}" data-f="${de}">
        <div class="au-check au-consent-row">
          <input id="${h}" type="checkbox" name="${E}" aria-labelledby="${h}-text" aria-describedby="au-${de}-err" ${U?"checked":""} aria-invalid="${_[de]?"true":"false"}" />
          <span class="au-consent-text" id="${h}-text">
            <label class="au-consent-label" for="${h}">我已阅读并同意 PACOM </label>${il()}
          </span>
        </div>
        <p class="au-err" id="au-${de}-err" aria-live="polite">${o(_[de]??"")}</p>
      </div>
    `}async function aa(h){const E=h.replace(/\D/g,"");if(E.length!==9){ye="",Le=!1,Nt();return}const U=++R;Le=!0,ye="",Nt();try{const de=await t.resolveInviteCode(E);if(n||U!==R)return;Le=!1,de.valid&&de.organizationName?(ye=de.organizationName,delete _.jn_code):(ye="",_.jn_code=de.message??"邀请码不正确或已失效，请向机构管理员确认。"),Ze("jn_code"),Nt()}catch(de){if(n||U!==R)return;Le=!1,ye="",_.jn_code=de instanceof Error?de.message:"暂时无法核验邀请码，请稍后再试。",Ze("jn_code"),Nt()}}function Nt(){const h=e.querySelector('[data-role="jn-code-match"]'),E=e.querySelector('[data-role="jn-nocode-wrap"]');h&&(ye?(h.hidden=!1,h.innerHTML=`${el}<span>目标机构：${o(ye)}</span>`):(h.hidden=!0,h.innerHTML="")),E&&(E.hidden=!!ye)}function Jt(){const h=`
      <span data-role="jn-nocode-wrap" ${ye?"hidden":""}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-nocode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-nocode-pop"><span>没有邀请码？</span></button>
        <span id="au-jn-nocode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="没有邀请码说明" hidden>
          <span class="ws-info-text">请向所在机构的管理员获取 9 位邀请码；如需为新企业开通，请切换上方「申请开通机构」。</span>
        </span>
      </span>
    `,E=`
      <span data-role="jn-novcode-wrap" ${O?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-jn-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-jn-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-jn-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认邮箱或手机号码无误，检查垃圾邮件或短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">填写机构 9 位邀请码，管理员批准后即可访问。</p>
      ${y?`<div class="au-notice-soft au-form-notice" data-role="jn-form-notice" role="status">${Yn}<span>${o(y)}</span></div>`:""}
      <form class="au-reg-form" data-reg-form="join" novalidate>
        <fieldset ${ze?"disabled":""}>
          <div class="au-field ${_.jn_code?"bad":""}" data-f="jn_code">
            <div class="au-lab">
              <label for="au-jn_code">机构邀请码</label>
              ${h}
            </div>
            <div class="au-ctl">
              <input id="au-jn_code" name="jn_code" class="au-in" type="text" inputmode="numeric" autocomplete="off" maxlength="11" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Ve)}" aria-invalid="${_.jn_code?"true":"false"}" />
            </div>
            <div class="au-code-match" data-role="jn-code-match" role="status" aria-live="polite" ${ye?"":"hidden"}>
              ${ye?`${el}<span>目标机构：${o(ye)}</span>`:""}
            </div>
            <p class="au-err" id="au-jn_code-err" aria-live="polite">${o(_.jn_code??"")}</p>
          </div>

          <div class="au-field ${_.jn_name?"bad":""}" data-f="jn_name">
            <div class="au-lab"><label for="au-jn_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-jn_name" name="jn_name" class="au-in" type="text" autocomplete="name" value="${o(T)}" aria-invalid="${_.jn_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_name-err" aria-live="polite">${o(_.jn_name??"")}</p>
          </div>

          <div class="au-field ${_.jn_dept?"bad":""}" data-f="jn_dept">
            <div class="au-lab"><label for="au-jn_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-jn_dept" name="jn_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(H)}" aria-invalid="${_.jn_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_dept-err" aria-live="polite">${o(_.jn_dept??"")}</p>
          </div>

          <div class="au-field ${_.jn_account?"bad":""}" data-f="jn_account">
            <div class="au-lab"><label for="au-jn_account">电子邮箱或手机号码</label></div>
            <div class="au-ctl">
              <input id="au-jn_account" name="jn_account" class="au-in has-code-btn" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(z)}" aria-invalid="${_.jn_account?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="jn-send-code" ${V>0?"disabled":""}>
                ${V>0?`${V} 秒后重发`:O?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-jn_account-err" aria-live="polite">${o(_.jn_account??"")}</p>
            <p class="au-hint" id="au-jn_account-hint" role="status" aria-live="polite">${O?`验证码已发送至 ${o(O)}`:""}</p>
          </div>

          <div class="au-field ${_.jn_vcode?"bad":""}" data-f="jn_vcode">
            <div class="au-lab">
              <label for="au-jn_vcode">验证码</label>
              ${E}
            </div>
            <div class="au-ctl">
              <input id="au-jn_vcode" name="jn_vcode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Q)}" aria-invalid="${_.jn_vcode?"true":"false"}" />
            </div>
            <p class="au-err" id="au-jn_vcode-err" aria-live="polite">${o(_.jn_vcode??"")}</p>
          </div>

          <div class="au-field ${_.jn_pwd?"bad":""}" data-f="jn_pwd">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-jn_pwd">设置密码</label>
                ${Gn("au-jn-pwd-info","设置密码说明",mi)}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-jn_pwd" name="jn_pwd" class="au-in has-suffix" type="${_e?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(xe)}" aria-invalid="${_.jn_pwd?"true":"false"}" />
              <button type="button" class="au-suffix au-eye" data-act="jn-toggle-eye" aria-controls="au-jn_pwd" aria-label="${_e?"隐藏密码":"显示密码"}">
                ${_e?on:nn}
              </button>
            </div>
            <p class="au-err" id="au-jn_pwd-err" aria-live="polite">${o(_.jn_pwd??"")}</p>
          </div>

          ${wt("au-jn_consent","jn_consent",Je,"jn_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
            ${tn}
            <span data-role="ferr-text">${o(ee)}</span>
          </div>

          <button type="submit" class="au-primary" ${ze?"disabled":""}>
            ${ze?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>注册并申请加入</span>"}
          </button>
        </fieldset>
      </form>
    `}function Ct(){const h=nl(A),E=Ma(je),U=E>=Sn*.8?`${E} / ${Sn}`:"",de=`
      <span data-role="ap-novcode-wrap" ${Se?"":"hidden"}>
        <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-ap-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-ap-novcode-pop"><span>收不到验证码？</span></button>
        <span id="au-ap-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
          <span class="ws-info-text">请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。</span>
        </span>
      </span>
    `;return`
      <p class="au-lead">提交企业信息，经 PACOM 审核通过后开通机构。</p>
      <form class="au-reg-form" data-reg-form="apply" novalidate>
        <fieldset ${ze?"disabled":""}>
          <div class="au-field ${_.ap_org?"bad":""}" data-f="ap_org">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_org">机构名称</label>
                ${Gn("au-ap-org-info","机构名称说明",["请填写营业执照等登记证书上的完整名称。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_org" name="ap_org" class="au-in" type="text" autocomplete="organization" value="${o(C)}" aria-invalid="${_.ap_org?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_org-err" aria-live="polite">${o(_.ap_org??"")}</p>
          </div>

          <div class="au-field ${_.ap_region?"bad":""}" data-f="ap_region">
            <div class="au-lab"><label for="au-ap_prov">所在地区</label></div>
            <div class="au-row-eq">
              <div class="au-select-wrap">
                <select id="au-ap_prov" name="ap_prov" class="au-select ${A?"":"is-placeholder"}" aria-label="省份" aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${A?"":"selected"}>省份</option>
                  ${or.map(([ue])=>`<option value="${o(ue)}" ${A===ue?"selected":""}>${o(ue)}</option>`).join("")}
                </select>
                ${tl}
              </div>
              <div class="au-select-wrap">
                <select id="au-ap_city" name="ap_city" class="au-select ${K?"":"is-placeholder"}" aria-label="城市" ${A?"":"disabled"} aria-invalid="${_.ap_region?"true":"false"}">
                  <option value="" ${K?"":"selected"}>城市</option>
                  ${h.map(ue=>`<option value="${o(ue)}" ${K===ue?"selected":""}>${o(ue)}</option>`).join("")}
                </select>
                ${tl}
              </div>
            </div>
            <p class="au-err" id="au-ap_region-err" aria-live="polite">${o(_.ap_region??"")}</p>
          </div>

          <div class="au-field ${_.ap_name?"bad":""}" data-f="ap_name">
            <div class="au-lab"><label for="au-ap_name">姓名</label></div>
            <div class="au-ctl">
              <input id="au-ap_name" name="ap_name" class="au-in" type="text" autocomplete="name" value="${o(be)}" aria-invalid="${_.ap_name?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_name-err" aria-live="polite">${o(_.ap_name??"")}</p>
          </div>

          <div class="au-field ${_.ap_dept?"bad":""}" data-f="ap_dept">
            <div class="au-lab"><label for="au-ap_dept">部门 / 职务<span class="fld-opt">选填</span></label></div>
            <div class="au-ctl">
              <input id="au-ap_dept" name="ap_dept" class="au-in" type="text" autocomplete="organization-title" value="${o(J)}" aria-invalid="${_.ap_dept?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_dept-err" aria-live="polite">${o(_.ap_dept??"")}</p>
          </div>

          <div class="au-field ${_.ap_email?"bad":""}" data-f="ap_email">
            <div class="au-lab">
              <span class="au-lab-group">
                <label for="au-ap_email">电子邮箱</label>
                ${Gn("au-ap-email-info","电子邮箱说明",["审核结果与机构开通链接将发送至此邮箱，请填写常用工作邮箱。"])}
              </span>
            </div>
            <div class="au-ctl">
              <input id="au-ap_email" name="ap_email" class="au-in" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(fe)}" aria-invalid="${_.ap_email?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_email-err" aria-live="polite">${o(_.ap_email??"")}</p>
          </div>

          <div class="au-field ${_.ap_phone?"bad":""}" data-f="ap_phone">
            <div class="au-lab"><label for="au-ap_phone">手机号码</label></div>
            <div class="au-ctl">
              <input id="au-ap_phone" name="ap_phone" class="au-in has-code-btn" type="tel" inputmode="tel" autocomplete="tel" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(le)}" aria-invalid="${_.ap_phone?"true":"false"}" />
              <button type="button" class="au-suffix au-getcode" data-act="ap-send-code" ${Ce>0?"disabled":""}>
                ${Ce>0?`${Ce} 秒后重发`:Se?"重新获取":"获取验证码"}
              </button>
            </div>
            <p class="au-err" id="au-ap_phone-err" aria-live="polite">${o(_.ap_phone??"")}</p>
            <p class="au-hint" id="au-ap_phone-hint" role="status" aria-live="polite">${Se?`验证码已发送至 ${o(Se)}`:""}</p>
          </div>

          <div class="au-field ${_.ap_sms?"bad":""}" data-f="ap_sms">
            <div class="au-lab">
              <label for="au-ap_sms">短信验证码</label>
              ${de}
            </div>
            <div class="au-ctl">
              <input id="au-ap_sms" name="ap_sms" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Re)}" aria-invalid="${_.ap_sms?"true":"false"}" />
            </div>
            <p class="au-err" id="au-ap_sms-err" aria-live="polite">${o(_.ap_sms??"")}</p>
          </div>

          <div class="au-field ${_.ap_overview?"bad":""}" data-f="ap_overview">
            <div class="au-lab"><label for="au-ap_overview">项目概况<span class="fld-opt">选填</span></label></div>
            <div class="ws-textarea-shell au-note-shell">
              <textarea id="au-ap_overview" name="ap_overview" class="au-in au-ta au-ta-std" rows="3" aria-invalid="${_.ap_overview?"true":"false"}">${o(je)}</textarea>
              <button type="button" class="ws-resize" data-space-resize="au-ap_overview" aria-label="调整项目概况输入框高度；按上下方向键调整"></button>
            </div>
            <p class="au-err" id="au-ap_overview-err" aria-live="polite">${o(_.ap_overview??"")}</p>
            <p class="au-hint au-char-count" id="au-ap_overview-count" ${U?"":"hidden"}>${o(U)}</p>
          </div>

          ${wt("au-ap_consent","ap_consent",Te,"ap_consent")}

          <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
            ${tn}
            <span data-role="ferr-text">${o(ee)}</span>
          </div>

          <button type="submit" class="au-primary" ${ze?"disabled":""}>
            ${ze?'<span class="au-spinner" aria-hidden="true"></span><span>正在提交…</span>':"<span>提交开通申请</span>"}
          </button>
        </fieldset>
      </form>
    `}async function Pt(){const h=is(z);if(h){_.jn_account=h,Ze("jn_account"),e.querySelector("#au-jn_account")?.focus({preventScroll:!0});return}delete _.jn_account,Ze("jn_account");const E=Rt(z),U=++me,de=e.querySelector('[data-act="jn-send-code"]');de&&(de.disabled=!0,de.textContent="发送中…");try{const ue=await t.sendVerificationCode({target:E,purpose:"register_join",consentAcceptedAt:new Date().toISOString()});if(n||U!==me||Rt(z)!==E)return;O=ue.maskedTarget||an(E);const Ue=e.querySelector("#au-jn_account-hint");Ue&&(Ue.textContent=`验证码已发送至 ${O}`);const Ye=e.querySelector('[data-role="jn-novcode-wrap"]');Ye&&(Ye.hidden=!1),re(ue.cooldownSeconds||60),de&&(de.disabled=!0,de.textContent=`${V} 秒后重发`),e.querySelector("#au-jn_vcode")?.focus({preventScroll:!0})}catch(ue){if(n||U!==me||Rt(z)!==E)return;de&&(de.disabled=!1,de.textContent=O?"重新获取":"获取验证码"),ee=ue instanceof Error?ue.message:"暂时无法发送验证码，请稍后再试。",Ne()}}async function pa(){const h=Ha(le);if(h){_.ap_phone=h,Ze("ap_phone"),e.querySelector("#au-ap_phone")?.focus({preventScroll:!0});return}delete _.ap_phone,Ze("ap_phone");const E=Rt(le),U=++q,de=e.querySelector('[data-act="ap-send-code"]');de&&(de.disabled=!0,de.textContent="发送中…");try{const ue=await t.sendVerificationCode({target:E,purpose:"org_apply",consentAcceptedAt:new Date().toISOString()});if(n||U!==q||Rt(le)!==E)return;Se=ue.maskedTarget||an(E);const Ue=e.querySelector("#au-ap_phone-hint");Ue&&(Ue.textContent=`验证码已发送至 ${Se}`);const Ye=e.querySelector('[data-role="ap-novcode-wrap"]');Ye&&(Ye.hidden=!1),Ee(ue.cooldownSeconds||60),de&&(de.disabled=!0,de.textContent=`${Ce} 秒后重发`),e.querySelector("#au-ap_sms")?.focus({preventScroll:!0})}catch(ue){if(n||U!==q||Rt(le)!==E)return;de&&(de.disabled=!1,de.textContent=Se?"重新获取":"获取验证码"),ee=ue instanceof Error?ue.message:"暂时无法发送验证码，请稍后再试。",Ne()}}function La(h){const E=h.querySelector("#au-jn_code"),U=h.querySelector("#au-jn_name"),de=h.querySelector("#au-jn_dept"),ue=h.querySelector("#au-jn_account"),Ue=h.querySelector("#au-jn_vcode"),Ye=h.querySelector("#au-jn_pwd"),it=h.querySelector("#au-jn_consent");E?.addEventListener("input",()=>{Ve=ol(E.value),E.value=Ve,(_.jn_code||ee)&&(delete _.jn_code,ee="",Ze("jn_code"),Ne()),aa(Ve)}),U?.addEventListener("input",()=>{T=U.value,(_.jn_name||ee)&&(delete _.jn_name,ee="",Ze("jn_name"),Ne())}),de?.addEventListener("input",()=>{H=de.value,_.jn_dept&&(delete _.jn_dept,Ze("jn_dept"))}),ue?.addEventListener("input",()=>{if(z=ue.value,me+=1,O||V>0){O="",nt();const yt=h.querySelector("#au-jn_account-hint");yt&&(yt.textContent="");const ot=h.querySelector('[data-role="jn-novcode-wrap"]');ot&&(ot.hidden=!0),rt.close();const ve=h.querySelector('[data-act="jn-send-code"]');ve&&(ve.disabled=!1,ve.textContent="获取验证码")}(_.jn_account||ee)&&(delete _.jn_account,ee="",Ze("jn_account"),Ne())}),Ue?.addEventListener("input",()=>{Q=Ue.value.replace(/\D/g,"").slice(0,6),Ue.value=Q,(_.jn_vcode||ee)&&(delete _.jn_vcode,ee="",Ze("jn_vcode"),Ne())}),Ye?.addEventListener("input",()=>{xe=Ye.value,(_.jn_pwd||ee)&&(delete _.jn_pwd,ee="",Ze("jn_pwd"),Ne())}),it?.addEventListener("change",()=>{Je=it.checked,Je&&_.jn_consent&&(delete _.jn_consent,Ze("jn_consent"))}),h.querySelector('[data-act="jn-toggle-eye"]')?.addEventListener("click",yt=>{_e=!_e;const ot=yt.currentTarget;if(Ye){const ve=Ye.selectionStart,at=Ye.selectionEnd;Ye.type=_e?"text":"password",Ye.focus({preventScroll:!0}),ve!==null&&at!==null&&Ye.setSelectionRange(ve,at)}ot.setAttribute("aria-label",_e?"隐藏密码":"显示密码"),ot.innerHTML=_e?on:nn}),h.querySelector('[data-act="jn-send-code"]')?.addEventListener("click",yt=>{const ot=is(z);if(ot){_.jn_account=ot,Ze("jn_account"),ue?.focus({preventScroll:!0});return}if(!Je){d=()=>{Je=!0,it&&(it.checked=!0),delete _.jn_consent,Ze("jn_consent"),Pt()},ut("consent_ask",yt.currentTarget);return}Pt()}),h.querySelector('form[data-reg-form="join"]')?.addEventListener("submit",async yt=>{if(yt.preventDefault(),ze)return;_={},ee="",y&&(y="",h.querySelector('[data-role="jn-form-notice"]')?.remove());const ot=Ve.replace(/\D/g,"");if(ot.length!==9)_.jn_code="请输入 9 位机构邀请码";else if(!ye){const Xe=++R;Le=!0;try{const $t=await t.resolveInviteCode(ot);if(n||Xe!==R)return;Le=!1,$t.valid&&$t.organizationName?(ye=$t.organizationName,Nt()):_.jn_code=$t.message??"邀请码不正确或已失效，请向机构管理员确认。"}catch($t){if(n||Xe!==R)return;Le=!1,_.jn_code=$t instanceof Error?$t.message:"暂时无法核验邀请码，请稍后再试。"}}T.trim()?Ma(T.trim())>Vn&&(_.jn_name=`姓名不超过 ${Vn} 个字`):_.jn_name="请输入姓名",Ma(H.trim())>os&&(_.jn_dept=`部门 / 职务不超过 ${os} 个字`);const ve=is(z);ve&&(_.jn_account=ve),/^\d{6}$/.test(Q.trim())||(_.jn_vcode="请输入 6 位验证码");const at=fi(xe);at&&(_.jn_pwd=at),Je||(_.jn_consent=ai);for(const Xe of["jn_code","jn_name","jn_dept","jn_account","jn_vcode","jn_pwd","jn_consent"])Ze(Xe);if(Ne(),Object.keys(_).length>0){const Xe=Object.keys(_)[0];h.querySelector(`#au-${Xe}`)?.focus({preventScroll:!0});return}ze=!0,ct("正在提交…","注册并申请加入");try{if(c=await t.registerAndJoin({inviteCode:ot,displayName:T.trim(),departmentTitle:H.trim()||void 0,account:Rt(z),verificationCode:Q.trim(),password:xe,consentAcceptedAt:new Date().toISOString()}),n)return;ze=!1,ie()}catch(Xe){if(n)return;ze=!1,ee=Xe instanceof Error?Xe.message:"暂时无法提交申请，请稍后再试。",ct("正在提交…","注册并申请加入"),Ne()}})}function Ta(h){rr(h);const E=h.querySelector("#au-ap_org"),U=h.querySelector("#au-ap_prov"),de=h.querySelector("#au-ap_city"),ue=h.querySelector("#au-ap_name"),Ue=h.querySelector("#au-ap_dept"),Ye=h.querySelector("#au-ap_email"),it=h.querySelector("#au-ap_phone"),yt=h.querySelector("#au-ap_sms"),ot=h.querySelector("#au-ap_overview"),ve=h.querySelector("#au-ap_overview-count"),at=h.querySelector("#au-ap_consent");E?.addEventListener("input",()=>{C=E.value,(_.ap_org||ee)&&(delete _.ap_org,ee="",Ze("ap_org"),Ne())}),U?.addEventListener("change",()=>{A=U.value,U.classList.toggle("is-placeholder",!A);const Xe=nl(A);K=Xe.length===1?Xe[0]:"",de&&(de.disabled=!A,de.innerHTML=`<option value="" ${K?"":"selected"}>城市</option>`+Xe.map($t=>`<option value="${o($t)}" ${K===$t?"selected":""}>${o($t)}</option>`).join(""),de.classList.toggle("is-placeholder",!K)),A&&K&&_.ap_region&&(delete _.ap_region,Ze("ap_region"))}),de?.addEventListener("change",()=>{K=de.value,de.classList.toggle("is-placeholder",!K),A&&K&&_.ap_region&&(delete _.ap_region,Ze("ap_region"))}),ue?.addEventListener("input",()=>{be=ue.value,(_.ap_name||ee)&&(delete _.ap_name,ee="",Ze("ap_name"),Ne())}),Ue?.addEventListener("input",()=>{J=Ue.value,_.ap_dept&&(delete _.ap_dept,Ze("ap_dept"))}),Ye?.addEventListener("input",()=>{fe=Ye.value,(_.ap_email||ee)&&(delete _.ap_email,ee="",Ze("ap_email"),Ne())}),it?.addEventListener("input",()=>{if(le=it.value,q+=1,Se||Ce>0){Se="",$();const Xe=h.querySelector("#au-ap_phone-hint");Xe&&(Xe.textContent="");const $t=h.querySelector('[data-role="ap-novcode-wrap"]');$t&&($t.hidden=!0),rt.close();const ht=h.querySelector('[data-act="ap-send-code"]');ht&&(ht.disabled=!1,ht.textContent="获取验证码")}(_.ap_phone||ee)&&(delete _.ap_phone,ee="",Ze("ap_phone"),Ne())}),yt?.addEventListener("input",()=>{Re=yt.value.replace(/\D/g,"").slice(0,6),yt.value=Re,(_.ap_sms||ee)&&(delete _.ap_sms,ee="",Ze("ap_sms"),Ne())}),ot?.addEventListener("input",()=>{je=ot.value;const Xe=Ma(je);ve&&(Xe>=Sn*.8?(ve.textContent=`${Xe} / ${Sn}`,ve.hidden=!1):ve.hidden=!0),_.ap_overview&&Xe<=Sn&&(delete _.ap_overview,Ze("ap_overview"))}),at?.addEventListener("change",()=>{Te=at.checked,Te&&_.ap_consent&&(delete _.ap_consent,Ze("ap_consent"))}),h.querySelector('[data-act="ap-send-code"]')?.addEventListener("click",Xe=>{const $t=Ha(le);if($t){_.ap_phone=$t,Ze("ap_phone"),it?.focus({preventScroll:!0});return}if(!Te){d=()=>{Te=!0,at&&(at.checked=!0),delete _.ap_consent,Ze("ap_consent"),pa()},ut("consent_ask",Xe.currentTarget);return}pa()}),h.querySelector('form[data-reg-form="apply"]')?.addEventListener("submit",async Xe=>{if(Xe.preventDefault(),ze)return;_={},ee="",C.trim()?Ma(C.trim())>Rl&&(_.ap_org=`机构名称不超过 ${Rl} 个字`):_.ap_org="请输入机构名称",(!A||!K)&&(_.ap_region="请选择所在地区"),be.trim()?Ma(be.trim())>Vn&&(_.ap_name=`姓名不超过 ${Vn} 个字`):_.ap_name="请输入姓名",Ma(J.trim())>os&&(_.ap_dept=`部门 / 职务不超过 ${os} 个字`),Xn(fe)||(_.ap_email="请输入有效的电子邮箱");const $t=Ha(le);$t&&(_.ap_phone=$t),/^\d{6}$/.test(Re.trim())||(_.ap_sms="请输入 6 位短信验证码"),Ma(je)>Sn&&(_.ap_overview=`项目概况不超过 ${Sn} 个字`),Te||(_.ap_consent=ai);for(const ht of["ap_org","ap_region","ap_name","ap_dept","ap_email","ap_phone","ap_sms","ap_overview","ap_consent"])Ze(ht);if(Ne(),Object.keys(_).length>0){const ht=Object.keys(_)[0],Ht=ht==="ap_region"?A?"au-ap_city":"au-ap_prov":`au-${ht}`;h.querySelector(`#${Ht}`)?.focus({preventScroll:!0});return}ze=!0,ct("正在提交…","提交开通申请");try{if(p=await t.submitOrgApplication({organizationName:C.trim(),province:A,city:K,contactName:be.trim(),departmentTitle:J.trim()||void 0,email:Rt(fe),phone:Rt(le),smsCode:Re.trim(),projectOverview:je.trim()||void 0,consentAcceptedAt:new Date().toISOString()}),n)return;ze=!1,ie()}catch(ht){if(n)return;ze=!1,ee=ht instanceof Error?ht.message:"暂时无法提交开通申请，请稍后再试。",ct("正在提交…","提交开通申请"),Ne()}})}function zt(){rt.close();const h=e.querySelector('[data-role="reg-body-host"]');if(!h)return;h.setAttribute("aria-labelledby","au-tab-"+s);const E=s==="join"?"register-join":"org-application",U=t.authCapabilities.has(E)?"":`<div class="au-notice-soft au-form-notice" role="status">${Yn}<span>${us[E]}</span></div>`;s==="join"?(h.innerHTML=U+Jt(),La(h)):(h.innerHTML=U+Ct(),Ta(h))}function Vt(h,E=!1){s===h||ze||(s=h,_={},ee="",y="",e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(U=>{const de=U.dataset.tab===h;U.setAttribute("aria-selected",String(de)),U.tabIndex=de?0:-1,de&&E&&U.focus({preventScroll:!0})}),jn(e),zt(),e.querySelector(".au-left")?.scrollTo({top:0}))}function Pa(){if(p)return{title:"开通申请已提交 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">开通申请已提交</h1>
          <p class="au-lead">预计在 1 至 2 个工作日内完成审核。审核通过后，我们会将开通链接发送至你的邮箱。</p>
          <div class="au-summary-card">
            <div class="au-summary-row">
              <span class="au-summary-k">申请单号</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(p.applicationId)}</span>
                <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(p.applicationId)}" aria-label="复制申请单号" title="复制申请单号">${xo}</button>
              </span>
            </div>
            <div class="au-summary-row"><span class="au-summary-k">申请机构</span><span class="au-summary-v">${o(p.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">通知邮箱</span><span class="au-summary-v is-tabular">${o(p.maskedEmail)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待审核</span></div>
          </div>
          <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        `};const h=c;return{title:"加入申请已提交 ｜ PACOM Station",bodyHtml:`
        <h1 class="au-h1">加入申请已提交</h1>
        <p class="au-lead">已提交至<b>${o(h.organizationName)}</b>，管理员批准后将发送登录通知。</p>
        <div class="au-summary-card">
          <div class="au-summary-row">
            <span class="au-summary-k">申请单号</span>
            <span class="au-summary-v au-summary-v-copy is-tabular">
              <span>${o(h.requestId)}</span>
              <button type="button" class="au-summary-copy-btn" data-act="copy-receipt" data-copy-val="${o(h.requestId)}" aria-label="复制申请单号" title="复制申请单号">${xo}</button>
            </span>
          </div>
          <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(h.organizationName)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">登录账户</span><span class="au-summary-v is-tabular">${o(h.maskedAccount)}</span></div>
          <div class="au-summary-row"><span class="au-summary-k">当前状态</span><span class="au-status-pill au-status-pill--pending">待管理员审批</span></div>
        </div>
        <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
          ${tn}
          <span data-role="ferr-text">${o(ee)}</span>
        </div>
        <button type="button" class="au-secondary" data-act="back-login"><span>返回登录</span></button>
        ${t.withdrawJoinApplication?`
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="ask-withdraw" ${x?"disabled":""}>${x?"正在撤回…":"撤回申请"}</button>
          </div>`:""}
      `}}function Ca(h){F(),G=h,se=window.setInterval(()=>{G-=1,G<=0&&F();const E=e.querySelector('[data-act="iv-send-sec"]');E&&(E.disabled=G>0,E.textContent=G>0?`${G} 秒后重发`:ae?"重新获取":"获取验证码")},1e3)}function ba(h){return h.requiredSecondaryChannel!==void 0?h.requiredSecondaryChannel:Kr(h.kind,h.role,h.targetChannel)}function At(h){return Rt(h).toLowerCase().replace(/[\s\-()]/g,"")}function ua(h,E){if(!h)return!1;const U=At(E.targetValue);if(!U)return!1;const de=E.targetChannel==="email"?h.email:h.phone;return!!de&&At(de)===U}async function Bt(h){const E=h==="phone"?Ha(X):Xn(X)?"":"请输入有效的电子邮箱";if(E){_.iv_sec=E,Ze("iv_sec"),e.querySelector("#au-iv_sec")?.focus({preventScroll:!0});return}delete _.iv_sec,Ze("iv_sec");const U=Rt(X),de=++we,ue=e.querySelector('[data-act="iv-send-sec"]');ue&&(ue.disabled=!0,ue.textContent="发送中…");try{const Ue=await t.sendVerificationCode({target:U,purpose:"bind",consentAcceptedAt:new Date().toISOString()});if(n||de!==we||Rt(X)!==U)return;ae=Ue.maskedTarget||an(U);const Ye=e.querySelector("#au-iv_sec-hint");Ye&&(Ye.textContent=`验证码已发送至 ${ae}`);const it=e.querySelector('[data-role="iv-novcode-wrap"]');it&&(it.hidden=!1),Ca(Ue.cooldownSeconds||60),ue&&(ue.disabled=!0,ue.textContent=`${G} 秒后重发`),e.querySelector("#au-iv_seccode")?.focus({preventScroll:!0})}catch(Ue){if(n||de!==we||Rt(X)!==U)return;ue&&(ue.disabled=!1,ue.textContent=ae?"重新获取":"获取验证码"),ee=Ue instanceof Error?Ue.message:"暂时无法发送验证码，请稍后再试。",Ne()}}function na(){if(b)return{title:"核验链接 ｜ PACOM Station",bodyHtml:`
          <div class="au-loading-state" role="status" aria-live="polite">
            <span class="au-spinner au-spinner--muted" aria-hidden="true"></span>
            <span>正在核验链接…</span>
          </div>
        `};if(w&&w.status==="accepted"){const ve=w.kind==="owner",at=ve?"机构已完成开通":"邀请已被接受",Xe=m?`该${ve?"开通":"邀请"}链接已完成激活，你可以直接进入工作区访问<b>${o(w.organizationName)}</b>。`:`该${ve?"开通":"邀请"}链接已完成激活，你可以直接登录访问<b>${o(w.organizationName)}</b>。`;return{title:`${at} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${at}</h1>
          <p class="au-lead">${Xe}</p>
          <button type="button" class="au-secondary" data-act="${m?"iv-back-ws":"back-login"}"><span>${m?"进入工作区":"前往登录"}</span></button>
        `}}if(M||!w||w.status!=="pending"){const ve=w?.kind==="owner",at=w?.organizationName?o(w.organizationName):"",Xe=w?.inviterName?o(w.inviterName):"机构管理员";let $t="邀请链接已失效",ht="此链接无效或已过期，请联系邀请人或机构管理员重新发送。";return M==="unavailable"?($t="暂时无法核验邀请",ht=o(us.invitation)):M==="temporary"?($t="暂时无法核验链接",ht="暂时无法读取邀请信息，请稍后重试。"):w?.status==="expired"?($t=ve?"开通链接已过期":"邀请链接已过期",ht=ve?`开通${at?`<b>${at}</b>的`:""}链接已过期，请联系支持团队重新发送。`:`加入${at?`<b>${at}</b>的`:""}邀请链接已过期，请联系${Xe}重新发送。`):w?.status==="revoked"&&($t=ve?"开通链接已撤销":"邀请已撤销",ht=ve?`开通${at?`<b>${at}</b>的`:""}链接已被撤销，请联系支持团队重新发送。`:`加入${at?`<b>${at}</b>的`:""}邀请已被撤销，如需加入请联系${Xe}重新发送。`),{title:`${$t} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${$t}</h1>
          <p class="au-lead">${ht}</p>
          ${M==="temporary"?'<button type="button" class="au-primary" data-act="iv-retry">重试</button>':""}
          <button type="button" class="au-secondary" data-act="${m?"iv-back-ws":"back-login"}"><span>${m?"返回工作区":"返回登录"}</span></button>
        `}}const h=w,E=h.kind==="owner",U=E?"开通机构":"加入机构",de=h.targetChannel==="phone"?"受邀手机号码":"受邀电子邮箱",ue=h.targetChannel==="phone"?sl(h.targetValue):h.targetValue;if(m){if(ua(m,h)){const $t=E?`<b>${o(h.organizationName)}</b>已审核通过，确认后即以机构管理员身份完成开通。<span class="au-lead-meta">有效期至 ${o(h.expiresAt)}</span>`:`${o(h.inviterName||"机构管理员")}邀请你以${o(h.roleLabel||"成员")}身份加入<b>${o(h.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(h.expiresAt)}</span>`;return{title:`${U} ｜ PACOM Station`,bodyHtml:`
            <h1 class="au-h1">${U}</h1>
            <p class="au-lead">${$t}</p>
            <div class="au-summary-card">
              <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(h.organizationName)}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(h.roleLabel||(E?"机构管理员":"成员"))}</span></div>
              <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(m.displayName)} ｜ ${o(ue)}</span></div>
            </div>
            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
              ${tn}
              <span data-role="ferr-text">${o(ee)}</span>
            </div>
            <button type="button" class="au-primary" data-act="iv-confirm-join" ${ze?"disabled":""}>
              ${ze?'<span class="au-spinner" aria-hidden="true"></span><span>正在处理…</span>':`<span>${E?"确认开通":"确认加入"}</span>`}
            </button>
            <div class="au-quiet-action">
              <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
            </div>
          `}}const ve=an(h.targetValue),at=m.email||(m.phone?sl(m.phone):"");return{title:"请切换至受邀账户 ｜ PACOM Station",bodyHtml:`
          <h1 class="au-h1">请切换至受邀账户</h1>
          <p class="au-lead">${E?`该开通链接面向 <b>${o(ve)}</b> 开通${o(h.organizationName)}，与当前登录账户不一致。`:`该邀请面向 <b>${o(ve)}</b> 加入${o(h.organizationName)}，与当前登录账户不一致。`}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">当前账户</span><span class="au-summary-v is-tabular">${o(m.displayName)}${at?` ｜ ${o(at)}`:""}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">受邀账户</span><span class="au-summary-v is-tabular">${o(ve)}</span></div>
          </div>
          <button type="button" class="au-primary" data-act="iv-switch-account"><span>切换账户登录</span></button>
          <div class="au-quiet-action">
            <button type="button" class="au-quiet-btn" data-act="iv-back-ws">返回工作区</button>
          </div>
        `}}if(h.accountExists){const ve=E?`<b>${o(h.organizationName)}</b>已审核通过，请先登录已有账户完成开通。<span class="au-lead-meta">有效期至 ${o(h.expiresAt)}</span>`:`${o(h.inviterName||"机构管理员")}邀请你以${o(h.roleLabel||"成员")}身份加入<b>${o(h.organizationName)}</b>，请先登录已有账户完成确认。<span class="au-lead-meta">有效期至 ${o(h.expiresAt)}</span>`;return{title:`${U} ｜ PACOM Station`,bodyHtml:`
          <h1 class="au-h1">${U}</h1>
          <p class="au-lead">${ve}</p>
          <div class="au-summary-card">
            <div class="au-summary-row"><span class="au-summary-k">目标机构</span><span class="au-summary-v">${o(h.organizationName)}</span></div>
            <div class="au-summary-row"><span class="au-summary-k">授予角色</span><span class="au-summary-v">${o(h.roleLabel||(E?"机构管理员":"成员"))}</span></div>
            <div class="au-summary-row">
              <span class="au-summary-k">受邀账户</span>
              <span class="au-summary-v au-summary-v-copy is-tabular">
                <span>${o(ue)}</span>
                <span class="au-status-pill au-status-pill--neutral">已注册</span>
              </span>
            </div>
          </div>
          <button type="button" class="au-primary" data-act="iv-go-login"><span>${E?"登录并开通":"登录并加入"}</span></button>
        `}}const Ue=E?`<b>${o(h.organizationName)}</b>已审核通过，设置密码后即以机构管理员身份开通。<span class="au-lead-meta">有效期至 ${o(h.expiresAt)}</span>`:`${o(h.inviterName||"机构管理员")}邀请你以${o(h.roleLabel||"成员")}身份加入<b>${o(h.organizationName)}</b>。<span class="au-lead-meta">有效期至 ${o(h.expiresAt)}</span>`,Ye=E?"完成开通":"注册并加入",it=ba(h),yt=E?`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">管理员账户</span>
            <span class="au-lab-status">${al}<span>已核验</span></span>
          </div>
          <div class="au-verified-card">
            <div class="au-verified-row">
              <span class="au-verified-k">${h.targetChannel==="phone"?"手机号码":"电子邮箱"}</span>
              <span class="au-verified-v">${o(ue)}</span>
            </div>
            ${h.verifiedSecondaryMasked?`
              <div class="au-verified-row">
                <span class="au-verified-k">${h.targetChannel==="phone"?"电子邮箱":"手机号码"}</span>
                <span class="au-verified-v">${o(h.verifiedSecondaryMasked)}</span>
              </div>`:""}
          </div>
        </div>`:`
        <div class="au-field">
          <div class="au-lab">
            <span class="au-lab-t">${de}</span>
            <span class="au-lab-status">${al}<span>已核验</span></span>
          </div>
          <div class="au-locked-card">
            <span class="au-locked-val">${o(ue)}</span>
          </div>
        </div>`,ot=it?(()=>{const ve=it==="phone",at=ve?"手机号码":"电子邮箱",Xe=ve?"用于新设备登录、敏感操作与重置密码时的身份验证。":"机构管理员须绑定电子邮箱，用于接收订单、续费与安全通知。",$t=ve?"短信验证码":"邮件验证码",ht=ve?"请确认手机号码无误并检查短信拦截记录；如仍未收到，可点击页脚「联系我们」获取协助。":"请确认电子邮箱无误并检查垃圾邮件箱；如仍未收到，可点击页脚「联系我们」获取协助。";return`
            <div class="au-field ${_.iv_sec?"bad":""}" data-f="iv_sec">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_sec">${at}</label>
                  ${Gn("au-iv-sec-info",`${at}说明`,[Xe])}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_sec" name="iv_sec" class="au-in has-code-btn" type="${ve?"tel":"email"}" inputmode="${ve?"tel":"email"}" autocomplete="${ve?"tel":"email"}" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(X)}" aria-invalid="${_.iv_sec?"true":"false"}" />
                <button type="button" class="au-suffix au-getcode" data-act="iv-send-sec" ${G>0?"disabled":""}>
                  ${G>0?`${G} 秒后重发`:ae?"重新获取":"获取验证码"}
                </button>
              </div>
              <p class="au-err" id="au-iv_sec-err" aria-live="polite">${o(_.iv_sec??"")}</p>
              <p class="au-hint" id="au-iv_sec-hint" role="status" aria-live="polite">${ae?`验证码已发送至 ${o(ae)}`:""}</p>
            </div>

            <div class="au-field ${_.iv_seccode?"bad":""}" data-f="iv_seccode">
              <div class="au-lab">
                <label for="au-iv_seccode">${$t}</label>
                <span data-role="iv-novcode-wrap" ${ae?"":"hidden"}>
                  <button type="button" class="au-textbtn au-login-forgot" data-info-trigger="au-iv-novcode-pop" aria-expanded="false" aria-haspopup="dialog" aria-controls="au-iv-novcode-pop"><span>收不到验证码？</span></button>
                  <span id="au-iv-novcode-pop" class="ws-info-popover" role="dialog" aria-modal="false" tabindex="-1" aria-label="收不到验证码说明" hidden>
                    <span class="ws-info-text">${ht}</span>
                  </span>
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_seccode" name="iv_seccode" class="au-in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(ce)}" aria-invalid="${_.iv_seccode?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_seccode-err" aria-live="polite">${o(_.iv_seccode??"")}</p>
            </div>
          `})():"";return{title:`${U} ｜ PACOM Station`,bodyHtml:`
        <h1 class="au-h1">${U}</h1>
        <p class="au-lead">${Ue}</p>
        <form class="au-reg-form" data-reg-form="invite" novalidate>
          <fieldset ${ze?"disabled":""}>
            ${yt}

            <div class="au-field ${_.iv_name?"bad":""}" data-f="iv_name">
              <div class="au-lab"><label for="au-iv_name">姓名</label></div>
              <div class="au-ctl">
                <input id="au-iv_name" name="iv_name" class="au-in" type="text" autocomplete="name" value="${o(Y)}" aria-invalid="${_.iv_name?"true":"false"}" />
              </div>
              <p class="au-err" id="au-iv_name-err" aria-live="polite">${o(_.iv_name??"")}</p>
            </div>

            ${ot}

            <div class="au-field ${_.iv_pwd?"bad":""}" data-f="iv_pwd">
              <div class="au-lab">
                <span class="au-lab-group">
                  <label for="au-iv_pwd">设置密码</label>
                  ${Gn("au-iv-pwd-info","设置密码说明",mi)}
                </span>
              </div>
              <div class="au-ctl">
                <input id="au-iv_pwd" name="iv_pwd" class="au-in has-suffix" type="${ge?"text":"password"}" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" value="${o(Oe)}" aria-invalid="${_.iv_pwd?"true":"false"}" />
                <button type="button" class="au-suffix au-eye" data-act="iv-toggle-eye" aria-controls="au-iv_pwd" aria-label="${ge?"隐藏密码":"显示密码"}">
                  ${ge?on:nn}
                </button>
              </div>
              <p class="au-err" id="au-iv_pwd-err" aria-live="polite">${o(_.iv_pwd??"")}</p>
            </div>

            ${wt("au-iv_consent","iv_consent",Ie,"iv_consent")}

            <div class="au-ferr" id="au-reg-ferr" role="alert" ${ee?"":"hidden"}>
              ${tn}
              <span data-role="ferr-text">${o(ee)}</span>
            </div>

            <button type="submit" class="au-primary" ${ze?"disabled":""}>
              ${ze?`<span class="au-spinner" aria-hidden="true"></span><span>${E?"正在开通…":"正在提交…"}</span>`:`<span>${Ye}</span>`}
            </button>
          </fieldset>
        </form>
      `}}function gt(){e.querySelector('[data-act="iv-retry"]')?.addEventListener("click",()=>{te(!0)}),e.querySelector('[data-act="iv-back-ws"]')?.addEventListener("click",()=>{N(),a.onBackToWorkspace?a.onBackToWorkspace():a.onBackToLogin()}),e.querySelector('[data-act="iv-go-login"]')?.addEventListener("click",()=>{if(!w)return;const ot=`#invite?token=${encodeURIComponent(w.token)}`,ve=w.kind==="owner"?`登录后即可开通${w.organizationName}`:`登录后即可加入${w.organizationName}`;N(),a.onGoLoginForInvite?a.onGoLoginForInvite(w.targetValue,ve,ot):a.onBackToLogin()}),e.querySelector('[data-act="iv-switch-account"]')?.addEventListener("click",()=>{if(!w)return;const ot=`#invite?token=${encodeURIComponent(w.token)}`,at=`请使用 ${an(w.targetValue)} 登录以${w.kind==="owner"?"开通机构":"接受邀请"}`;N(),a.onSwitchAccountForInvite?a.onSwitchAccountForInvite(ot,at):a.onBackToLogin()}),e.querySelector('[data-act="iv-confirm-join"]')?.addEventListener("click",async()=>{if(!(ze||!w)){ze=!0,ee="",ie();try{const ot=await t.acceptInvitation({token:w.token});if(n)return;N(),a.onAuthenticated(ot)}catch(ot){if(n)return;ze=!1,ee=ot instanceof Error?ot.message:"暂时无法确认加入，请稍后再试。",ie()}}});const h=e.querySelector('form[data-reg-form="invite"]');if(!h||!w)return;const E=e.querySelector("#au-iv_name"),U=e.querySelector("#au-iv_sec"),de=e.querySelector("#au-iv_seccode"),ue=e.querySelector("#au-iv_pwd"),Ue=e.querySelector("#au-iv_consent"),Ye=w.kind==="owner",it=Ye?"完成开通":"注册并加入",yt=ba(w);E?.addEventListener("input",()=>{Y=E.value,(_.iv_name||ee)&&(delete _.iv_name,ee="",Ze("iv_name"),Ne())}),U?.addEventListener("input",()=>{if(X=U.value,we+=1,ae||G>0){ae="",F();const ot=e.querySelector("#au-iv_sec-hint");ot&&(ot.textContent="");const ve=e.querySelector('[data-role="iv-novcode-wrap"]');ve&&(ve.hidden=!0),rt.close();const at=e.querySelector('[data-act="iv-send-sec"]');at&&(at.disabled=!1,at.textContent="获取验证码")}(_.iv_sec||ee)&&(delete _.iv_sec,ee="",Ze("iv_sec"),Ne())}),de?.addEventListener("input",()=>{ce=de.value.replace(/\D/g,"").slice(0,6),de.value=ce,(_.iv_seccode||ee)&&(delete _.iv_seccode,ee="",Ze("iv_seccode"),Ne())}),ue?.addEventListener("input",()=>{Oe=ue.value,(_.iv_pwd||ee)&&(delete _.iv_pwd,ee="",Ze("iv_pwd"),Ne())}),Ue?.addEventListener("change",()=>{Ie=Ue.checked,Ie&&_.iv_consent&&(delete _.iv_consent,Ze("iv_consent"))}),e.querySelector('[data-act="iv-send-sec"]')?.addEventListener("click",ot=>{if(!yt)return;const ve=yt==="phone"?Ha(X):Xn(X)?"":"请输入有效的电子邮箱";if(ve){_.iv_sec=ve,Ze("iv_sec"),U?.focus({preventScroll:!0});return}if(!Ie){d=()=>{Ie=!0,Ue&&(Ue.checked=!0),delete _.iv_consent,Ze("iv_consent"),Bt(yt)},ut("consent_ask",ot.currentTarget);return}Bt(yt)}),e.querySelector('[data-act="iv-toggle-eye"]')?.addEventListener("click",ot=>{ge=!ge;const ve=ot.currentTarget;if(ue){const at=ue.selectionStart,Xe=ue.selectionEnd;ue.type=ge?"text":"password",ue.focus({preventScroll:!0}),at!==null&&Xe!==null&&ue.setSelectionRange(at,Xe)}ve.setAttribute("aria-label",ge?"隐藏密码":"显示密码"),ve.innerHTML=ge?on:nn}),h.addEventListener("submit",async ot=>{if(ot.preventDefault(),ze||!w)return;if(_={},ee="",Y.trim()?Ma(Y.trim())>Vn&&(_.iv_name=`姓名不超过 ${Vn} 个字`):_.iv_name="请输入姓名",yt){const Xe=yt==="phone"?Ha(X):Xn(X)?"":"请输入有效的电子邮箱";Xe&&(_.iv_sec=Xe),/^\d{6}$/.test(ce.trim())||(_.iv_seccode=yt==="phone"?"请输入 6 位短信验证码":"请输入 6 位邮件验证码")}const ve=fi(Oe);ve&&(_.iv_pwd=ve),Ie||(_.iv_consent=ai);const at=yt?["iv_name","iv_sec","iv_seccode","iv_pwd","iv_consent"]:["iv_name","iv_pwd","iv_consent"];for(const Xe of at)Ze(Xe);if(Ne(),Object.keys(_).length>0){const Xe=Object.keys(_)[0];e.querySelector(`#au-${Xe}`)?.focus({preventScroll:!0});return}ze=!0,ct(Ye?"正在开通…":"正在提交…",it);try{const Xe=await t.acceptInvitation({token:w.token,displayName:Y.trim(),password:Oe,consentAcceptedAt:new Date().toISOString(),...yt?{secondaryContact:Rt(X),secondaryVerificationCode:ce.trim()}:{}});if(n)return;N(),a.onAuthenticated(Xe)}catch(Xe){if(n)return;ze=!1,ee=Xe instanceof Error?Xe.message:"暂时无法完成激活，请稍后再试。",ct(Ye?"正在开通…":"正在提交…",it),Ne()}})}function Z(h){h.querySelectorAll('[data-act="back-login"]').forEach(E=>{E.addEventListener("click",()=>{N(),a.onBackToLogin()})})}function $e(h){return`<div class="au-logo">${ar}</div>${h}`}function ie(){g?.(),g=null,rt.close();let h="";if(c||p){const E=Pa();document.title=E.title,h=E.bodyHtml}else if(f){const E=na();document.title=E.title,h=E.bodyHtml}else document.title="注册 ｜ PACOM Station",h=`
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
            <main class="au-group">${$e(h)}</main>
          </div>
          ${ir()}
        </section>
        <aside class="au-art" aria-hidden="true">
          <div class="au-art-frame">
            <img src="./media/auth-hero.webp" alt="" />
          </div>
        </aside>
      </div>
      <div data-role="modal-host"></div>
    `,Z(e),e.querySelectorAll('[data-act="open-contact"]').forEach(E=>{E.addEventListener("click",U=>{ut("contact",U.currentTarget)})}),e.querySelector('[data-act="ask-withdraw"]')?.addEventListener("click",E=>{!c||!t.withdrawJoinApplication||x||ut("withdraw_confirm",E.currentTarget)}),e.querySelectorAll('[data-act="copy-receipt"]').forEach(E=>{E.addEventListener("click",()=>{const U=E.dataset.copyVal??"";U&&(navigator.clipboard?.writeText&&navigator.clipboard.writeText(U).catch(()=>{}),E.classList.add("is-copied"),E.setAttribute("aria-label","已复制申请单号"),E.innerHTML=nr,pe!==null&&window.clearTimeout(pe),pe=window.setTimeout(()=>{pe=null,E.classList.remove("is-copied"),E.setAttribute("aria-label","复制申请单号"),E.innerHTML=xo},1800))})}),!c&&!p&&!f?(e.querySelectorAll('[data-act="switch-reg-tab"]').forEach(E=>{E.addEventListener("click",()=>{const U=E.dataset.tab;U&&Vt(U,!1)}),E.addEventListener("keydown",U=>{const de=Na.indexOf(s);U.key==="ArrowRight"?(U.preventDefault(),Vt(Na[(de+1)%Na.length],!0)):U.key==="ArrowLeft"?(U.preventDefault(),Vt(Na[(de-1+Na.length)%Na.length],!0)):U.key==="Home"?(U.preventDefault(),Vt(Na[0],!0)):U.key==="End"&&(U.preventDefault(),Vt(Na[Na.length-1],!0))})}),zt(),jn(e)):f&&!b&&gt(),g=cr(e)}function oe(){const h=e.querySelector("main.au-group");if(!h)return;const E=na();document.title=E.title,h.innerHTML=$e(E.bodyHtml),Z(h),b||gt()}async function te(h=!1){if(!(n||b)){b=!0,w=null,M=null,h?oe():ie();try{const E=await t.getInvitationPreview(S);if(n)return;gp(E,S)?(w=E,Y=E.prefillName??""):M="temporary"}catch(E){if(n)return;if(!t.authCapabilities.has("invitation"))M="unavailable";else{const U=E&&typeof E=="object"&&"status"in E?E.status:void 0,de=E&&typeof E=="object"&&"code"in E?E.code:void 0;M=U===410||U===404&&de==="NOT_FOUND"?"invalid":"temporary"}}if(b=!1,oe(),!(l||e.querySelector("footer")?.contains(document.activeElement))){if(!m&&w?.status==="pending"&&!w.accountExists){const E=ba(w),U=Y.trim()?E?"#au-iv_sec":"#au-iv_pwd":"#au-iv_name";e.querySelector(U)?.focus({preventScroll:!0})}else if(h){const E=e.querySelector('[data-act="iv-retry"]')??e.querySelector("main h1");E?.tagName==="H1"&&(E.tabIndex=-1),E?.focus({preventScroll:!0})}}}}f&&S&&!c&&!p?te():(ie(),!f&&!c&&!p&&Ve.replace(/\D/g,"").length===9&&(aa(Ve),e.querySelector("#au-jn_name")?.focus({preventScroll:!0})))}function jp(e){const t=e.replace(/^#\/?/,"").split("?")[0]??"";return t==="login"||t==="register"||t==="join"||t==="apply"||t==="invite"}function Ep(e){const t=e.replace(/^#\/?/,""),[a="",n=""]=t.split("?"),s=new URLSearchParams(n);if(a==="invite")return{kind:"invite",inviteToken:(s.get("token")??"").trim()};if(a==="register"||a==="join"||a==="apply"){const l=s.get("tab");return{kind:"register",initialMode:a==="apply"||l==="apply"?"apply":"join",prefillCode:s.get("code")??void 0}}return{kind:"login"}}export{us as A,Qr as F,Yr as P,Za as a,$p as b,Sp as c,kp as d,xp as e,wp as f,Fe as g,en as h,jp as i,hp as j,Jr as k,Ki as l,Ip as m,Ep as p,Bl as r,Fa as s,yp as u,ia as w};
